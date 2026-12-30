import crypto from 'node:crypto';
import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import readline from 'node:readline';
import { spawn } from 'node:child_process';
import {
  PY_DIR,
  PYTHON_BIN,
  STRUCTURE_CACHE_DIR
} from './config.js';
import {
  canonicalArticlePath,
  getDirectory,
  getMolecularOverrides,
  getPageMarkdown,
  getPaperMolecules,
  getResearchProfiles,
  getSourceMap
} from './data-loader.js';
import { queryAll, queryOne } from './db.js';
import { getArticleDataAttribution } from './relations-service.js';

const CHEM_WORKER_SCRIPT = path.join(PY_DIR, 'chem_worker.py');
const MAX_PROP_CACHE = 4000;
const MAX_SVG_MEM_CACHE = 800;

export const IDENTITY_STATUS_META = Object.freeze({
  source_figure_checked: { label: '已核原图', tone: 'green' },
  valid: { label: 'SMILES 可解析', tone: 'blue' },
  indexed: { label: '结构已索引', tone: 'neutral' },
  structure_pending: { label: '结构待核', tone: 'amber' },
  inferred: { label: '来源推断 · 待核', tone: 'amber' },
  invalid_structure: { label: '源表结构无效', tone: 'red' },
  conflict: { label: '身份冲突 · 已隔离', tone: 'red' }
});

export function isConflictStatus(status) {
  return status === 'conflict' || status === 'invalid_structure';
}

export function getStatusLabel(status) {
  return IDENTITY_STATUS_META[status]?.label || status || '待核';
}

export function formatShortId(id) {
  const s = String(id || '');
  if (s.length <= 14) return s;
  return `${s.slice(0, 10)}…${s.slice(-4)}`;
}

// ============================================================================
// Persistent Python RDKit Worker Pool + Disk/Memory Caching
// ============================================================================

/** @type {Map<string, any>} */
const rdkitPropCache = new Map();
/** @type {Map<string, string>} */
const svgMemCache = new Map();

function lruSet(map, key, val, limit) {
  if (map.has(key)) map.delete(key);
  map.set(key, val);
  while (map.size > limit) {
    const oldest = map.keys().next().value;
    if (oldest !== undefined) map.delete(oldest);
    else break;
  }
}

class ChemWorkerClient {
  constructor() {
    this.proc = null;
    this.rl = null;
    this.pending = [];
    this.busy = false;
    this.queue = [];
  }

  _ensureProcess() {
    if (this.proc && !this.proc.killed && this.proc.exitCode === null) {
      return;
    }
    const child = spawn(PYTHON_BIN, [CHEM_WORKER_SCRIPT, '--server'], {
      stdio: ['pipe', 'pipe', 'pipe'],
      windowsHide: true
    });
    const rl = readline.createInterface({ input: child.stdout, crlfDelay: Infinity });
    rl.on('line', (line) => {
      const waiter = this.pending.shift();
      if (!waiter) return;
      clearTimeout(waiter.timer);
      try {
        waiter.resolve(JSON.parse(line));
      } catch (err) {
        waiter.reject(err);
      }
    });
    const cleanup = (reason) => {
      if (this.proc === child) {
        this.proc = null;
        this.rl = null;
      }
      try {
        rl.close();
      } catch {
        // ignore
      }
      while (this.pending.length) {
        const w = this.pending.shift();
        clearTimeout(w.timer);
        w.reject(new Error(reason || 'chem_worker_exited'));
      }
    };
    child.on('exit', () => cleanup('chem_worker_exited'));
    child.on('error', (err) => cleanup(err.message));
    this.proc = child;
    this.rl = rl;
  }

  async request(payload) {
    return new Promise((resolve, reject) => {
      this.queue.push({ payload, resolve, reject });
      this._drain();
    });
  }

  async _drain() {
    if (this.busy || !this.queue.length) return;
    this.busy = true;
    while (this.queue.length) {
      const item = this.queue.shift();
      try {
        this._ensureProcess();
        const res = await new Promise((resolve, reject) => {
          const timer = setTimeout(() => {
            const idx = this.pending.findIndex((p) => p.resolve === resolve);
            if (idx !== -1) this.pending.splice(idx, 1);
            try {
              this.proc?.kill();
            } catch {
              // ignore
            }
            reject(new Error('chem_worker_timeout'));
          }, 15000);
          this.pending.push({ resolve, reject, timer });
          this.proc.stdin.write(JSON.stringify(item.payload) + '\n');
        });
        item.resolve(res);
      } catch (err) {
        item.reject(err);
      }
    }
    this.busy = false;
  }

  close() {
    try {
      this.proc?.kill();
    } catch {
      // ignore
    }
    this.proc = null;
  }
}

const chemWorker = new ChemWorkerClient();
process.once('exit', () => chemWorker.close());

export function closeChemWorker() {
  chemWorker.close();
}

function smilesCacheKey(smiles, width = 720, height = 420) {
  return crypto.createHash('sha1').update(`${smiles}|${width}x${height}`).digest('hex');
}

/**
 * Compute RDKit properties (formula, MW, exact mass, charge, canonical SMILES) with LRU cache.
 */
export async function analyzeSmilesProps(smiles) {
  const raw = String(smiles || '').trim();
  if (!raw) return { valid: false, error: 'missing_smiles' };
  const hit = rdkitPropCache.get(raw);
  if (hit) return hit;
  try {
    const res = await chemWorker.request({ action: 'props', smiles: raw, svg: false });
    if (res && typeof res === 'object') {
      lruSet(rdkitPropCache, raw, res, MAX_PROP_CACHE);
    }
    return res;
  } catch (err) {
    return { valid: false, error: err.message };
  }
}

/**
 * Render or retrieve cached 2D SVG for a molecule ID.
 */
export async function getMoleculeStructureSvg(id, { width = 720, height = 420 } = {}) {
  const row = queryOne(
    'molecules',
    'SELECT id, name, smiles, identity_status FROM molecules WHERE id = ?',
    String(id || '').trim()
  );
  if (!row || !row.smiles || row.identity_status === 'invalid_structure') {
    return null;
  }

  const key = `${row.id}_${smilesCacheKey(row.smiles, width, height).slice(0, 12)}`;
  const memHit = svgMemCache.get(key);
  if (memHit) return memHit;

  const diskPath = path.join(STRUCTURE_CACHE_DIR, `${key}.svg`);
  if (fs.existsSync(diskPath)) {
    try {
      const svg = await fsp.readFile(diskPath, 'utf8');
      if (svg.includes('<svg')) {
        lruSet(svgMemCache, key, svg, MAX_SVG_MEM_CACHE);
        return svg;
      }
    } catch {
      // regenerate
    }
  }

  const res = await chemWorker.request({
    action: 'depict',
    smiles: row.smiles,
    svg: true,
    width,
    height
  });
  if (!res?.valid || !res?.svg) {
    return null;
  }

  lruSet(svgMemCache, key, res.svg, MAX_SVG_MEM_CACHE);
  lruSet(
    rdkitPropCache,
    row.smiles.trim(),
    {
      valid: true,
      canonical_smiles: res.canonical_smiles,
      formula: res.formula,
      formula_html: res.formula_html,
      formula_unicode: res.formula_unicode,
      exact_mass: res.exact_mass,
      molecular_weight: res.molecular_weight,
      formal_charge: res.formal_charge,
      atom_count: res.atom_count
    },
    MAX_PROP_CACHE
  );

  try {
    await fsp.mkdir(STRUCTURE_CACHE_DIR, { recursive: true });
    await fsp.writeFile(diskPath, res.svg, 'utf8');
  } catch {
    // Non-fatal cache write
  }

  return res.svg;
}

// ============================================================================
// Compound-Code Eligibility & Text-Mention Candidate Discovery (P1)
// ============================================================================

const EXCLUDED_CHEMICAL_STOPWORDS = new Set([
  'OLED', 'OLEDS', 'TADF', 'MR-TADF', 'RISC', 'PLQY', 'FWHM', 'FWTM', 'EQE',
  'LT50', 'LT70', 'LT80', 'LT90', 'LT95', 'MCBP', 'MCP', 'TPSS', 'TPSSH',
  'PMMA', 'DFT', 'TDDFT', 'EOM-CCSD', 'HOMO', 'LUMO', 'SMILES', 'DOI', 'THF',
  'DCM', 'ETOH', 'MECN', 'MADN', 'DPEPO', 'TSPO1', 'TMPYPB', 'TPBI', 'HATCN',
  'HAT-CN', 'TAPC', 'MOO3', 'ALQ3', 'PEDOT', 'PSS', 'BT.2020', 'CIE', 'STOKES',
  'TABLE', 'SCHEME', 'FIGURE', 'METHODS', 'CONCLUSION', 'SUMMARY', 'ADVANCED',
  'MATERIALS', 'CHEMISTRY', 'COMMUNICATIONS', 'NATURE', 'ANJOU', 'ANGEW',
  'HF-1', 'HF-2', 'CIE-X', 'CIE-Y', 'S1-T1', 'T1-T2', 'T2-S1', 'B-N', 'C-N'
]);

const CHEMICAL_CODE_RE = /^(?:[A-Za-z0-9α-ωΑ-Ω]{1,}[-\/][A-Za-z0-9α-ωΑ-Ω-]+|(?=.*[A-Z])(?=.*[a-z0-9])[A-Za-z0-9-]{4,})$/;

export function isEligibleCompoundToken(token) {
  const clean = String(token || '').trim().replace(/^[([{"'“]+|[)\]}"'”.,;:!?]+$/g, '');
  if (clean.length < 4 || clean.length > 48) return false;
  if (/^\d+(?:\.\d+)?$/.test(clean)) return false;
  if (EXCLUDED_CHEMICAL_STOPWORDS.has(clean.toUpperCase())) return false;
  if (/^10\.\d{4,}/.test(clean)) return false;
  return CHEMICAL_CODE_RE.test(clean);
}

/** @type {{ bySlug: Map<string, Array<any>>, byMolId: Map<string, Array<any>> } | null} */
let textMentionIndex = null;

function buildTextMentionIndex() {
  if (textMentionIndex) return textMentionIndex;

  const { bySlug, categoryMap } = getDirectory();
  const paperMols = getPaperMolecules();
  const bySlugMap = new Map();
  const byMolId = new Map();

  // Collect candidate tokens from paper title, aliases, keywords, and wiki-intro
  const tokenToSlugs = new Map();

  for (const entry of bySlug.values()) {
    if (entry.category !== 'paper') continue;
    const slug = entry.slug;
    const md = getPageMarkdown(slug)?.markdown || '';
    const introMatch = md.match(/::: wiki-intro\s*([\s\S]*?)\s*:::/);
    const introText = introMatch ? introMatch[1] : '';
    const frontAliases = [];
    const fmMatch = md.match(/^---\s*\n([\s\S]*?)\n---/);
    if (fmMatch) {
      for (const line of fmMatch[1].split(/\r?\n/)) {
        const m = line.match(/^\s*-\s+(.+)$/);
        if (m) frontAliases.push(m[1].trim());
      }
    }
    const textPool = [entry.title || '', introText, ...frontAliases].join(' ');
    // Split preserving hyphenated chemical codes & Greek chars
    const rawTokens = textPool.split(/[\s，。、；：！？（）()【】\[\]《》"'“”‘’*`~]+/u);
    const directIds = new Set((paperMols?.[slug] || []).map((x) => x.id));
    const directNames = new Set((paperMols?.[slug] || []).map((x) => String(x.name || '').toLowerCase()));

    for (const rawTok of rawTokens) {
      const tok = rawTok.replace(/^[([{"'“]+|[)\]}"'”.,;:!?]+$/g, '');
      if (!isEligibleCompoundToken(tok)) continue;
      const lower = tok.toLowerCase();
      if (directNames.has(lower)) continue; // already linked in paper-molecules.json
      if (!tokenToSlugs.has(lower)) tokenToSlugs.set(lower, { display: tok, slugs: new Set(), directIdsBySlug: new Map() });
      const rec = tokenToSlugs.get(lower);
      rec.slugs.add(slug);
      rec.directIdsBySlug.set(slug, directIds);
    }
  }

  // Batch lookup all candidate names against molecules.sqlite3 using exact COLLATE NOCASE / LOWER(name)
  // Chunk IN queries to stay fast (<50ms total)
  const tokenList = [...tokenToSlugs.keys()];
  const matchedByLower = new Map();
  const chunkSize = 250;
  for (let i = 0; i < tokenList.length; i += chunkSize) {
    const chunk = tokenList.slice(i, i + chunkSize);
    const placeholders = chunk.map(() => '?').join(',');
    const rows = queryAll(
      'molecules',
      `SELECT m.id, m.name, m.smiles, m.identity_status, m.entity_kind, m.classification,
              (SELECT COUNT(*) FROM observations o WHERE o.molecule_id = m.id) AS record_count,
              (SELECT GROUP_CONCAT(DISTINCT o.doi) FROM observations o WHERE o.molecule_id = m.id AND o.doi IS NOT NULL AND o.doi <> '') AS obs_dois
       FROM molecules m
       WHERE LOWER(m.name) IN (${placeholders})
         AND m.identity_status NOT IN ('conflict', 'invalid_structure')`,
      ...chunk
    );
    for (const row of rows) {
      const lower = String(row.name || '').toLowerCase();
      if (!matchedByLower.has(lower)) matchedByLower.set(lower, []);
      matchedByLower.get(lower).push(row);
    }
  }

  for (const [lower, molRows] of matchedByLower.entries()) {
    // Rank best candidate per name (source_figure_checked > valid with smiles > record_count)
    molRows.sort((a, b) => {
      const score = (r) =>
        (r.identity_status === 'source_figure_checked' ? 1000 : r.identity_status === 'valid' ? 500 : 100) +
        (r.smiles ? 50 : 0) +
        Math.min(40, r.record_count || 0);
      return score(b) - score(a);
    });
    const best = molRows[0];
    if (!best) continue;

    const info = tokenToSlugs.get(lower);
    const dois = String(best.obs_dois || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    for (const slug of info.slugs) {
      const directIds = info.directIdsBySlug.get(slug);
      if (directIds?.has(best.id)) continue;
      const dirEntry = getDirectory().bySlug.get(slug);
      const paperDoi = String(dirEntry?.doi || '').toLowerCase();
      const otherDois = dois.filter((d) => d.toLowerCase() !== paperDoi);
      const crossDoiWarning = otherDois.length
        ? `仅按正文名称匹配候选结构，其库内现有数值来自其他 DOI（如 ${otherDois.slice(0, 3).join('、')}），绝不自动归入本篇实测。`
        : '仅按正文名称匹配候选结构，尚未与本篇原文附图建立一对一结构归属。';

      const candidateObj = {
        id: best.id,
        shortId: formatShortId(best.id),
        name: best.name,
        identity_status: best.identity_status,
        status_label: '正文提及候选（待核归属）',
        is_cross_paper_checked: best.identity_status === 'source_figure_checked',
        relation: 'text_mention',
        source_relation_label: '正文提及 · 待核归属',
        evidence: {
          paper: slug,
          figure: '正文 / 简介提及',
          page: 1,
          file: dirEntry?.pdf || `${slug}.pdf`,
          folder: 'papers'
        },
        svg_url: best.smiles ? `/api/molecules/${encodeURIComponent(best.id)}/structure.svg` : null,
        has_structure: Boolean(best.smiles),
        smiles: best.smiles || '',
        formula_html: '',
        identity_review: '',
        is_same_name_ambiguous: molRows.length > 1,
        cross_doi_warning: crossDoiWarning,
        other_dois: otherDois,
        record_count: best.record_count || 0,
        metrics_preview: []
      };

      if (!bySlugMap.has(slug)) bySlugMap.set(slug, []);
      if (!bySlugMap.get(slug).some((x) => x.id === best.id)) {
        bySlugMap.get(slug).push(candidateObj);
      }

      if (!byMolId.has(best.id)) byMolId.set(best.id, []);
      if (!byMolId.get(best.id).some((x) => x.slug === slug)) {
        byMolId.get(best.id).push({
          slug,
          title: dirEntry?.title || slug,
          route: canonicalArticlePath(slug, categoryMap),
          doi: dirEntry?.doi || '',
          file: dirEntry?.pdf || `${slug}.pdf`,
          folder: 'papers',
          page: 1,
          matched_name: best.name,
          notice: crossDoiWarning
        });
      }
    }
  }

  textMentionIndex = { bySlug: bySlugMap, byMolId };
  return textMentionIndex;
}

// ============================================================================
// Overrides & Paper Molecules Grouping (P0 Conflict Isolation + P1 Candidates)
// ============================================================================

/** @type {{ ref: any, byId: Map<string, any> } | null} */
let overrideMapCache = null;

function getOverrideMap() {
  const raw = getMolecularOverrides();
  if (overrideMapCache && overrideMapCache.ref === raw) {
    return overrideMapCache.byId;
  }
  const byId = new Map();
  const entities = raw?.entities;
  if (Array.isArray(entities)) {
    for (const item of entities) {
      if (item?.id) byId.set(item.id, item);
    }
  } else if (entities && typeof entities === 'object') {
    for (const [k, v] of Object.entries(entities)) {
      const id = v?.id || k;
      if (id) byId.set(id, { id, ...v });
    }
  }
  overrideMapCache = { ref: raw, byId };
  return byId;
}

function sourceRelationLabel(relation, status, isHereChecked, isCrossChecked) {
  if (isHereChecked) return '本篇原图核验';
  if (isCrossChecked) return '已在他篇核图（本篇待核）';
  if (relation === 'wiki_evidence' || status === 'curated_locator') return '本文实测 / 词条证据';
  if (relation === 'source_doi' || status === 'source_match_unreviewed') return 'DOI 匹配（待核）';
  if (relation === 'figure_mention') return '原图提及参考';
  return '相关结构记录';
}

function getMetricsPreviewForMolecule(mid, slug) {
  const rows = queryAll(
    'desk8',
    `SELECT r.metric, r.raw, r.unit, r.conditions
     FROM record r
     JOIN link l ON l.rid = r.rid
     WHERE r.mid = ? AND l.slug = ?
     LIMIT 4`,
    mid,
    slug
  );
  return rows.map((r) => `${r.metric}: ${r.raw}${r.unit ? ' ' + r.unit : ''}`);
}

/**
 * Group molecules for a paper page into strict P0/P1 buckets:
 * 1. checked_here (ONLY relation === 'source_figure' && evidence.paper === slug)
 * 2. related_and_candidates (including cross-paper source_figure_checked labeled 已在他篇核图（本篇待核）)
 * 3. text_mentions (unlinked compound codes named in text, e.g. BpIC-DPA / BpIC-Cz)
 * 4. isolated_conflicts (conflict / invalid_structure excluded from stats and Group 1/2)
 */
export async function getPaperMoleculesGrouped(slug) {
  const cleanSlug = String(slug || '').trim().replace(/\.md$/i, '');
  const paperMols = getPaperMolecules();
  const overrides = getOverrideMap();
  const sourceMap = getSourceMap();
  const { bySlug } = getDirectory();

  const rawEntries = Array.isArray(paperMols?.[cleanSlug]) ? [...paperMols[cleanSlug]] : [];

  // Also include figure_mentions from molecular-identity-overrides.json if targeted at this paper
  const rawOverridesObj = getMolecularOverrides();
  for (const fm of rawOverridesObj?.figure_mentions || []) {
    if (fm?.paper === cleanSlug && fm?.molecule_id) {
      rawEntries.push({
        id: fm.molecule_id,
        name: fm.name || fm.molecule_id,
        smiles: fm.expected_smiles || '',
        identity_status: 'source_figure_checked',
        record_count: fm.expected_wiki_records || 0,
        relation: 'figure_mention',
        status: 'figure_mention',
        evidence: fm.evidence || { paper: cleanSlug, page: 1, figure: '' }
      });
    }
  }

  // Collapse duplicate rows for the same molecule ID within the paper, keeping highest-priority evidence
  const byId = new Map();
  const priorityOf = (e) => {
    if (e.relation === 'source_figure' && e.evidence?.paper === cleanSlug) return 100;
    if (e.relation === 'wiki_evidence' || e.status === 'curated_locator') return 80;
    if (e.relation === 'figure_mention') return 60;
    if (e.relation === 'source_doi') return 40;
    return 20;
  };

  for (const entry of rawEntries) {
    if (!entry?.id) continue;
    const prev = byId.get(entry.id);
    if (!prev) {
      byId.set(entry.id, { ...entry, total_record_count: entry.record_count || 0 });
    } else {
      const merged = priorityOf(entry) > priorityOf(prev) ? { ...entry } : { ...prev };
      merged.total_record_count = Math.max(prev.total_record_count || 0, entry.record_count || 0);
      if (!merged.evidence && prev.evidence) merged.evidence = prev.evidence;
      if (!merged.evidence && entry.evidence) merged.evidence = entry.evidence;
      byId.set(entry.id, merged);
    }
  }

  // Enrich with authoritative molecules.sqlite3 rows
  const ids = [...byId.keys()];
  const dbMolMap = new Map();
  if (ids.length) {
    const placeholders = ids.map(() => '?').join(',');
    const dbRows = queryAll(
      'molecules',
      `SELECT id, name, smiles, identity_status, identity_review, entity_kind, classification
       FROM molecules WHERE id IN (${placeholders})`,
      ...ids
    );
    for (const r of dbRows) dbMolMap.set(r.id, r);
  }

  // Detect same-name ambiguity across distinct IDs on this paper
  const nameCounts = new Map();
  for (const item of byId.values()) {
    const dbRow = dbMolMap.get(item.id);
    const nameKey = String(dbRow?.name || item.name || '').trim().toLowerCase();
    if (nameKey) nameCounts.set(nameKey, (nameCounts.get(nameKey) || 0) + 1);
  }

  const checked_here = [];
  const related_and_candidates = [];
  const isolated_conflicts = [];

  const pdfFile = sourceMap?.[cleanSlug]?.file || bySlug.get(cleanSlug)?.pdf || `${cleanSlug}.pdf`;
  const pdfFolder =
    bySlug.get(cleanSlug)?.category === 'topic' ||
    bySlug.get(cleanSlug)?.category === 'concept' ||
    bySlug.get(cleanSlug)?.category === 'data'
      ? 'topics'
      : 'papers';

  for (const item of byId.values()) {
    const dbRow = dbMolMap.get(item.id);
    const ov = overrides.get(item.id);
    const status = dbRow?.identity_status || item.identity_status || 'valid';
    const smiles = dbRow?.smiles ?? item.smiles ?? '';
    const name = dbRow?.name || item.name || item.id;
    const review = dbRow?.identity_review || ov?.review || '';
    const nameKey = String(name).trim().toLowerCase();
    const isSameNameAmbiguous = (nameCounts.get(nameKey) || 0) > 1;

    const evPaper = item.evidence?.paper || ov?.evidence?.paper || '';
    const evPage = item.evidence?.page || ov?.evidence?.page || 1;
    const evFigure = item.evidence?.figure || ov?.evidence?.figure || '';

    const isHereChecked =
      status === 'source_figure_checked' &&
      item.relation === 'source_figure' &&
      evPaper === cleanSlug;

    const isCrossChecked =
      status === 'source_figure_checked' && !isHereChecked;

    const evSourcePdf = sourceMap?.[evPaper || cleanSlug]?.file || pdfFile;
    const hasValidStructure = Boolean(smiles) && status !== 'invalid_structure';

    let formula_html = '';
    if (hasValidStructure) {
      const props = await analyzeSmilesProps(smiles);
      if (props?.valid) formula_html = props.formula_html || '';
    }

    const card = {
      id: item.id,
      shortId: formatShortId(item.id),
      name,
      identity_status: status,
      status_label: isHereChecked
        ? '已核原图'
        : isCrossChecked
          ? '已在他篇核图（本篇待核）'
          : getStatusLabel(status),
      is_here_checked: isHereChecked,
      is_cross_paper_checked: isCrossChecked,
      relation: item.relation || '',
      source_relation_label: sourceRelationLabel(item.relation, item.status, isHereChecked, isCrossChecked),
      evidence: {
        paper: evPaper || cleanSlug,
        page: evPage,
        figure: evFigure,
        file: evSourcePdf,
        folder: pdfFolder
      },
      svg_url: hasValidStructure ? `/api/molecules/${encodeURIComponent(item.id)}/structure.svg` : null,
      has_structure: hasValidStructure,
      smiles,
      formula_html,
      identity_review: review,
      is_same_name_ambiguous: isSameNameAmbiguous,
      cross_doi_warning: '',
      record_count: item.total_record_count || 0,
      metrics_preview: getMetricsPreviewForMolecule(item.id, cleanSlug)
    };

    if (isConflictStatus(status)) {
      isolated_conflicts.push(card);
    } else if (isHereChecked) {
      checked_here.push(card);
    } else {
      related_and_candidates.push(card);
    }
  }

  // Sort Group 2: curated_locator/wiki_evidence > valid > cross-checked > source_doi > structure_pending
  const group2Weight = (c) => {
    let w = 0;
    if (c.relation === 'wiki_evidence') w += 100;
    if (c.has_structure) w += 40;
    if (c.is_cross_paper_checked) w += 20;
    if (c.identity_status === 'valid') w += 30;
    if (c.identity_status === 'structure_pending') w -= 10;
    return w + Math.min(20, c.record_count || 0);
  };
  related_and_candidates.sort((a, b) => group2Weight(b) - group2Weight(a) || a.name.localeCompare(b.name));

  // Text-mentioned candidate discovery for papers missing links or named compounds (e.g. BpIC-DPA, BpIC-Cz)
  const textMentionsRaw = buildTextMentionIndex().bySlug.get(cleanSlug) || [];
  const text_mentions = [];
  for (const tm of textMentionsRaw) {
    if (byId.has(tm.id)) continue;
    let formula_html = '';
    if (tm.has_structure && tm.smiles) {
      const props = await analyzeSmilesProps(tm.smiles);
      if (props?.valid) formula_html = props.formula_html || '';
    }
    text_mentions.push({ ...tm, formula_html });
  }

  const attribution = getArticleDataAttribution(cleanSlug);

  return {
    checked_here,
    related_and_candidates,
    text_mentions,
    isolated_conflicts,
    excluded_conflict_count: isolated_conflicts.length,
    hasSameNameAmbiguity: [...nameCounts.values()].some((c) => c > 1),
    attributionNotice: attribution?.notice || null,
    attributionTarget: attribution
      ? { slug: attribution.targetSlug, title: attribution.targetTitle, route: attribution.targetRoute }
      : null
  };
}

// ============================================================================
// Molecules Directory Search (/api/molecules & /molecules)
// ============================================================================

function normalizeSearchQuery(raw) {
  return String(raw ?? '')
    .normalize('NFKC')
    .replace(/[‐‑‒–—−﹣]/g, '-')
    .trim();
}

function expandMoleculeQueryTerms(q) {
  const norm = normalizeSearchQuery(q);
  if (!norm) return [];
  const lower = norm.toLowerCase();
  const terms = new Set([norm]);
  if (/^(?:ν|v|nu)-?dabna$/i.test(lower) || lower.includes('nu-dabna') || lower.includes('ν-dabna') || lower.includes('v-dabna')) {
    terms.add(lower.replace(/(?:ν|v|nu)-?dabna/g, 'ν-dabna'));
    terms.add(lower.replace(/(?:ν|v|nu)-?dabna/g, 'v-dabna'));
    terms.add(lower.replace(/(?:ν|v|nu)-?dabna/g, 'nu-dabna'));
  }
  if (/^(?:k_?risc|k-?risc)$/i.test(lower)) {
    terms.add('k_RISC');
    terms.add('kRISC');
  }
  if (/^(?:δe_?st|δest|Δe_?st|Δest|deltae_?st)$/i.test(lower)) {
    terms.add('ΔE_ST');
    terms.add('ΔEST');
  }
  return [...terms];
}

function escapeRegExp(str) {
  return String(str).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function searchMolecules(params = {}) {
  const qRaw = String(params.q || '').trim();
  const q = normalizeSearchQuery(qRaw);
  const scope = params.scope || (q ? 'all' : 'mr');
  const identity = String(params.identity || '').trim();
  const kindCategory = String(params.kind_category || '').trim();
  const metric = String(params.metric || '').trim();
  const unit = String(params.unit || '').trim();
  const minVal = params.min !== undefined && params.min !== '' ? Number(params.min) : null;
  const maxVal = params.max !== undefined && params.max !== '' ? Number(params.max) : null;
  const curveType = String(params.curve_type || '').trim();
  const paper = String(params.paper || '').trim();
  const pageSize = Math.max(10, Math.min(100, Number.parseInt(String(params.limit || params.pageSize || 36), 10) || 36));
  const page = Math.max(1, Number.parseInt(String(params.page || 1), 10) || 1);
  const offset = (page - 1) * pageSize;

  const where = [];
  const args = [];

  if (scope === 'mr') {
    where.push(
      `(m.classification IN ('mr_literature_reference','mr_specialized_reference','mr_related_by_structure') OR m.identity_status IN ('source_figure_checked','conflict','structure_pending') OR m.entity_kind = 'material')`
    );
  }

  if (identity) {
    where.push('m.identity_status = ?');
    args.push(identity);
  }

  const qTerms = expandMoleculeQueryTerms(q);
  const exactLabelIds = new Set();
  const labelSubstrIds = new Set();
  const keyOnlyIds = new Set();

  if (qTerms.length) {
    const qOrClauses = [];
    const extraIdSet = new Set();

    for (const term of qTerms) {
      const like = `%${term}%`;
      for (const si of queryAll(
        'molecules',
        `SELECT DISTINCT molecule_id, source_code FROM structure_identifiers WHERE source_code LIKE ? COLLATE NOCASE LIMIT 100`,
        like
      )) {
        if (si.molecule_id) {
          extraIdSet.add(si.molecule_id);
          if (String(si.source_code || '').toLowerCase() === term.toLowerCase()) {
            exactLabelIds.add(si.molecule_id);
          } else {
            labelSubstrIds.add(si.molecule_id);
          }
        }
      }
      for (const al of queryAll(
        'desk8',
        `SELECT DISTINCT mid, label FROM alias WHERE label LIKE ? LIMIT 100`,
        like
      )) {
        if (al.mid) {
          extraIdSet.add(al.mid);
          if (String(al.label || '').toLowerCase() === term.toLowerCase()) {
            exactLabelIds.add(al.mid);
          } else {
            labelSubstrIds.add(al.mid);
          }
        }
      }
      // Fallback on punctuation-stripped alias.key (demoted below exact/label/name matches)
      const stripped = term.toLowerCase().replace(/[^a-z0-9\u0370-\u03ff\u4e00-\u9fff]/g, '');
      if (stripped.length >= 2) {
        for (const al of queryAll(
          'desk8',
          `SELECT DISTINCT mid FROM alias WHERE key LIKE ? LIMIT 100`,
          `%${stripped}%`
        )) {
          if (al.mid && !exactLabelIds.has(al.mid) && !labelSubstrIds.has(al.mid)) {
            extraIdSet.add(al.mid);
            keyOnlyIds.add(al.mid);
          }
        }
      }

      qOrClauses.push('m.id = ? OR m.id LIKE ? OR m.name LIKE ? COLLATE NOCASE OR m.smiles = ?');
      args.push(term, `${term}%`, like, term);
    }

    if (extraIdSet.size) {
      const extraIds = [...extraIdSet];
      qOrClauses.push(`m.id IN (${extraIds.map(() => '?').join(',')})`);
      args.push(...extraIds);
    }
    where.push(`(${qOrClauses.join(' OR ')})`);
  }

  if (kindCategory) {
    where.push(`EXISTS (SELECT 1 FROM observations o WHERE o.molecule_id = m.id AND o.kind = ?)`);
    args.push(kindCategory);
  }

  if (metric || unit || minVal !== null || maxVal !== null) {
    const obsConds = ['o.molecule_id = m.id'];
    if (metric) {
      obsConds.push('o.metric LIKE ? COLLATE NOCASE');
      args.push(`%${metric}%`);
    }
    if (unit) {
      obsConds.push('o.unit = ?');
      args.push(unit);
    }
    if (minVal !== null && Number.isFinite(minVal)) {
      obsConds.push('o.value_num >= ?');
      args.push(minVal);
    }
    if (maxVal !== null && Number.isFinite(maxVal)) {
      obsConds.push('o.value_num <= ?');
      args.push(maxVal);
    }
    where.push(`EXISTS (SELECT 1 FROM observations o WHERE ${obsConds.join(' AND ')})`);
  }

  if (curveType) {
    where.push(`EXISTS (SELECT 1 FROM curve_series cs WHERE cs.molecule_id = m.id AND cs.metric LIKE ? COLLATE NOCASE)`);
    args.push(`%${curveType}%`);
  }

  if (paper) {
    where.push(
      `(EXISTS (SELECT 1 FROM molecule_evidence me WHERE me.molecule_id = m.id AND me.paper_id = ?) OR EXISTS (SELECT 1 FROM record_papers rp JOIN observations o ON o.id = rp.record_id WHERE o.molecule_id = m.id AND rp.paper_id = ?))`
    );
    args.push(paper, paper);
  }

  const whereSql = where.length ? `WHERE ${where.join(' AND ')}` : '';
  const normalWhereSql = where.length
    ? `WHERE m.identity_status NOT IN ('conflict', 'invalid_structure') AND (${where.join(' AND ')})`
    : `WHERE m.identity_status NOT IN ('conflict', 'invalid_structure')`;

  // Fetch isolated conflicts matching the filter (unless identity specifically filters to non-conflict)
  const conflictSql = where.length
    ? `WHERE m.identity_status IN ('conflict', 'invalid_structure') AND (${where.join(' AND ')})`
    : `WHERE m.identity_status IN ('conflict', 'invalid_structure')`;

  const conflictRows =
    identity && !isConflictStatus(identity)
      ? []
      : queryAll(
          'molecules',
          `SELECT m.id, m.name, m.smiles, m.identity_status, m.identity_review, m.entity_kind, m.classification
           FROM molecules m ${conflictSql}
           ORDER BY CASE m.identity_status WHEN 'conflict' THEN 0 ELSE 1 END, m.name ASC
           LIMIT 50`,
          ...args
        );

  const countRow = queryOne(
    'molecules',
    `SELECT COUNT(*) AS cnt FROM molecules m ${identity && isConflictStatus(identity) ? whereSql : normalWhereSql}`,
    ...args
  );
  const total = countRow?.cnt || 0;

  const targetWhere = identity && isConflictStatus(identity) ? whereSql : normalWhereSql;

  let rows;
  if (q && total <= 500) {
    // Fetch matching rows and rank in JS so exact/token/label precision outranks key-only stripped matches (e.g. 5CzBN vs 5Cz-BN/5Cz-BNO)
    const allMatched = queryAll(
      'molecules',
      `SELECT m.id, m.name, m.smiles, m.identity_status, m.identity_review, m.entity_kind, m.classification
       FROM molecules m
       ${targetWhere}`,
      ...args
    );
    const qLower = q.toLowerCase();
    const tokenBoundaryRe = new RegExp(`(?<![A-Za-z0-9-])${escapeRegExp(q)}(?![A-Za-z0-9-])`, 'i');
    const variantBoundaryRes = qTerms.map((t) => new RegExp(`(?<![A-Za-z0-9-])${escapeRegExp(t)}(?![A-Za-z0-9-])`, 'i'));
    const statusWeight = (s) =>
      s === 'source_figure_checked' ? 40 : s === 'valid' ? 30 : s === 'indexed' ? 20 : s === 'structure_pending' ? 10 : 0;

    allMatched.sort((a, b) => {
      const precisionTier = (r) => {
        const nameLower = String(r.name || '').toLowerCase();
        if (nameLower === qLower || exactLabelIds.has(r.id)) return 0;
        if (tokenBoundaryRe.test(r.name || '')) return 1;
        if (variantBoundaryRes.some((re) => re.test(r.name || ''))) return 2;
        if (qTerms.some((t) => nameLower.includes(t.toLowerCase())) || labelSubstrIds.has(r.id)) return 3;
        if (keyOnlyIds.has(r.id)) return 5;
        return 4;
      };
      const ta = precisionTier(a);
      const tb = precisionTier(b);
      if (ta !== tb) return ta - tb;
      const sa = statusWeight(a.identity_status);
      const sb = statusWeight(b.identity_status);
      if (sa !== sb) return sb - sa;
      return String(a.name || '').localeCompare(String(b.name || ''));
    });

    const sliced = allMatched.slice(offset, offset + pageSize);
    if (sliced.length) {
      const ph = sliced.map(() => '?').join(',');
      const cntMap = new Map();
      for (const c of queryAll(
        'molecules',
        `SELECT molecule_id, COUNT(*) AS c FROM observations WHERE molecule_id IN (${ph}) GROUP BY molecule_id`,
        ...sliced.map((r) => r.id)
      )) {
        cntMap.set(c.molecule_id, c.c);
      }
      rows = sliced.map((r) => ({ ...r, record_count: cntMap.get(r.id) || 0 }));
    } else {
      rows = [];
    }
  } else {
    const orderSql = `
      ORDER BY
        CASE WHEN m.name = ? COLLATE NOCASE THEN 0 ELSE 1 END,
        CASE m.identity_status
          WHEN 'source_figure_checked' THEN 0
          WHEN 'valid' THEN 1
          WHEN 'indexed' THEN 2
          WHEN 'structure_pending' THEN 3
          ELSE 4
        END,
        CASE m.classification
          WHEN 'mr_literature_reference' THEN 0
          WHEN 'mr_specialized_reference' THEN 1
          WHEN 'mr_related_by_structure' THEN 2
          ELSE 3
        END,
        m.name ASC
    `;
    rows = queryAll(
      'molecules',
      `SELECT m.id, m.name, m.smiles, m.identity_status, m.identity_review, m.entity_kind, m.classification,
              (SELECT COUNT(*) FROM observations o WHERE o.molecule_id = m.id) AS record_count
       FROM molecules m
       ${targetWhere}
       ${orderSql}
       LIMIT ? OFFSET ?`,
      ...args,
      q,
      pageSize,
      offset
    );
  }

  // Check curve count per returned molecule in desk8
  const allReturnedIds = [...rows, ...conflictRows].map((r) => r.id);
  const curveCountMap = new Map();
  if (allReturnedIds.length) {
    const ph = allReturnedIds.map(() => '?').join(',');
    for (const cRow of queryAll(
      'desk8',
      `SELECT mid, COUNT(*) AS c FROM curve WHERE mid IN (${ph}) GROUP BY mid`,
      ...allReturnedIds
    )) {
      curveCountMap.set(cRow.mid, cRow.c);
    }
  }

  const mapItem = (r) => {
    const hasStruct = Boolean(r.smiles) && r.identity_status !== 'invalid_structure';
    return {
      id: r.id,
      shortId: formatShortId(r.id),
      name: r.name,
      smiles: r.smiles || '',
      identity_status: r.identity_status,
      status_label: getStatusLabel(r.identity_status),
      identity_review: r.identity_review || '',
      entity_kind: r.entity_kind || 'molecule',
      classification: r.classification || '',
      has_structure: hasStruct,
      svg_url: hasStruct ? `/api/molecules/${encodeURIComponent(r.id)}/structure.svg` : null,
      record_count: r.record_count || 0,
      curve_count: curveCountMap.get(r.id) || 0
    };
  };

  return {
    total,
    page,
    pageSize,
    totalPages: Math.max(1, Math.ceil(total / pageSize)),
    items: rows.map(mapItem),
    conflictItems: conflictRows.map(mapItem),
    facets: {
      identities: [
        { key: '', label: '全部非冲突状态' },
        { key: 'source_figure_checked', label: '已核原图 (108)' },
        { key: 'valid', label: 'SMILES 可解析' },
        { key: 'structure_pending', label: '结构待核' },
        { key: 'conflict', label: '身份冲突 · 已隔离 (16)' },
        { key: 'invalid_structure', label: '源表结构无效 (50)' }
      ]
    }
  };
}

// ============================================================================
// Molecule Detail, Bidirectional Candidates & Records (/molecules/:id)
// ============================================================================

export async function getMoleculeDetail(id) {
  let cleanId = String(id || '').trim();
  if (!cleanId) return null;

  let mol = queryOne('molecules', 'SELECT * FROM molecules WHERE id = ?', cleanId);
  if (!mol) {
    // Check identity_redirects
    const redir = queryOne(
      'molecules',
      'SELECT target_id FROM identity_redirects WHERE source_id = ?',
      cleanId
    );
    if (redir?.target_id) {
      mol = queryOne('molecules', 'SELECT * FROM molecules WHERE id = ?', redir.target_id);
    }
  }
  if (!mol) return null;

  const { bySlug, categoryMap } = getDirectory();
  const sourceMap = getSourceMap();
  const overrides = getOverrideMap();
  const ov = overrides.get(mol.id);

  let aliases = [];
  try {
    const parsed = JSON.parse(mol.aliases_json || '[]');
    if (Array.isArray(parsed)) aliases = parsed.filter((a) => a && a !== mol.name);
  } catch {
    aliases = [];
  }

  const hasStruct = Boolean(mol.smiles) && mol.identity_status !== 'invalid_structure';
  const rdProps = hasStruct ? await analyzeSmilesProps(mol.smiles) : null;

  // Source paper / figure evidence (from override or molecule_evidence)
  let sourcePaper = null;
  if (ov?.evidence?.paper) {
    const pSlug = ov.evidence.paper;
    const pEntry = bySlug.get(pSlug);
    sourcePaper = {
      slug: pSlug,
      title: pEntry?.title || pSlug,
      route: canonicalArticlePath(pSlug, categoryMap),
      page: ov.evidence.page || 1,
      figure: ov.evidence.figure || '',
      file: sourceMap?.[pSlug]?.file || pEntry?.pdf || `${pSlug}.pdf`,
      folder: 'papers'
    };
  } else {
    const figRow = queryOne('desk8', 'SELECT slug, info FROM figure WHERE mid = ? LIMIT 1', mol.id);
    if (figRow) {
      let info = {};
      try {
        info = JSON.parse(figRow.info || '{}');
      } catch {
        info = {};
      }
      const pSlug = figRow.slug;
      const pEntry = bySlug.get(pSlug);
      sourcePaper = {
        slug: pSlug,
        title: pEntry?.title || pSlug,
        route: canonicalArticlePath(pSlug, categoryMap),
        page: info.page || 1,
        figure: info.evidence ? info.evidence.slice(0, 60) : '原图核对',
        file: info.file || sourceMap?.[pSlug]?.file || pEntry?.pdf || `${pSlug}.pdf`,
        folder: 'papers'
      };
    }
  }

  // Bidirectional identity_candidates (WHERE molecule_id = ? OR candidate_id = ?) + profiles.json['may']
  const candRows = queryAll(
    'molecules',
    `SELECT molecule_id, candidate_id, reason, status
     FROM identity_candidates
     WHERE molecule_id = ? OR candidate_id = ?`,
    mol.id,
    mol.id
  );
  const candIds = new Set();
  const candReasonMap = new Map();
  for (const r of candRows) {
    const peerId = r.molecule_id === mol.id ? r.candidate_id : r.molecule_id;
    if (peerId && peerId !== mol.id) {
      candIds.add(peerId);
      candReasonMap.set(peerId, { reason: r.reason, status: r.status, direction: r.molecule_id === mol.id ? 'outgoing' : 'incoming' });
    }
  }

  const profiles = getResearchProfiles();
  for (const mayPeer of profiles?.may?.[mol.id] || []) {
    if (mayPeer && mayPeer !== mol.id) {
      candIds.add(mayPeer);
      if (!candReasonMap.has(mayPeer)) {
        candReasonMap.set(mayPeer, { reason: 'desk_may_match', status: 'unreviewed', direction: 'bidirectional' });
      }
    }
  }
  // Reverse lookup in profiles.may
  for (const [k, list] of Object.entries(profiles?.may || {})) {
    if (k !== mol.id && Array.isArray(list) && list.includes(mol.id)) {
      candIds.add(k);
      if (!candReasonMap.has(k)) {
        candReasonMap.set(k, { reason: 'desk_may_match', status: 'unreviewed', direction: 'bidirectional' });
      }
    }
  }

  // Case-insensitive exact-name collisions (excluding self)
  const collisionRows = mol.name
    ? queryAll(
        'molecules',
        `SELECT id, name, smiles, identity_status, identity_review, entity_kind
         FROM molecules
         WHERE LOWER(name) = LOWER(?) AND id <> ?
         LIMIT 30`,
        mol.name,
        mol.id
      )
    : [];

  // Fetch details + desk8 record counts & linked papers for all candidate IDs
  const allPeerIds = [...new Set([...candIds, ...collisionRows.map((c) => c.id)])];
  const peerDetailsMap = new Map();
  if (allPeerIds.length) {
    const ph = allPeerIds.map(() => '?').join(',');
    const pRows = queryAll(
      'molecules',
      `SELECT id, name, smiles, identity_status, identity_review, entity_kind
       FROM molecules WHERE id IN (${ph})`,
      ...allPeerIds
    );
    const recCounts = new Map();
    for (const rc of queryAll(
      'desk8',
      `SELECT mid, COUNT(*) AS c FROM record WHERE mid IN (${ph}) GROUP BY mid`,
      ...allPeerIds
    )) {
      recCounts.set(rc.mid, rc.c);
    }
    const peerLinks = new Map();
    for (const pl of queryAll(
      'desk8',
      `SELECT r.mid, l.slug, l.pdf, MIN(l.pg) AS pg, COUNT(*) AS c
       FROM record r JOIN link l ON l.rid = r.rid
       WHERE r.mid IN (${ph})
       GROUP BY r.mid, l.slug
       ORDER BY c DESC`,
      ...allPeerIds
    )) {
      if (!peerLinks.has(pl.mid)) peerLinks.set(pl.mid, []);
      const pEntry = bySlug.get(pl.slug);
      peerLinks.get(pl.mid).push({
        slug: pl.slug,
        title: pEntry?.title || pl.slug,
        route: canonicalArticlePath(pl.slug, categoryMap),
        file: pl.pdf || sourceMap?.[pl.slug]?.file || `${pl.slug}.pdf`,
        folder: 'papers',
        page: pl.pg || 1,
        record_count: pl.c
      });
    }

    for (const r of pRows) {
      const pHasStruct = Boolean(r.smiles) && r.identity_status !== 'invalid_structure';
      peerDetailsMap.set(r.id, {
        id: r.id,
        shortId: formatShortId(r.id),
        name: r.name,
        identity_status: r.identity_status,
        status_label: getStatusLabel(r.identity_status),
        has_structure: pHasStruct,
        svg_url: pHasStruct ? `/api/molecules/${encodeURIComponent(r.id)}/structure.svg` : null,
        smiles: r.smiles || '',
        identity_review: r.identity_review || '',
        record_count: recCounts.get(r.id) || 0,
        linked_papers: peerLinks.get(r.id) || []
      });
    }
  }

  const identity_candidates = [...candIds]
    .map((cid) => {
      const d = peerDetailsMap.get(cid);
      if (!d) return null;
      const meta = candReasonMap.get(cid) || {};
      const primaryPaper = d.linked_papers?.[0] || null;
      return {
        ...d,
        paper_slug: primaryPaper?.slug || '',
        paper_title: primaryPaper?.title || '',
        file: primaryPaper?.file || '',
        folder: primaryPaper?.folder || 'papers',
        page: primaryPaper?.page || 1,
        reason: meta.reason || 'candidate',
        candidate_status: meta.status || 'unreviewed'
      };
    })
    .filter(Boolean);

  const name_collisions = collisionRows
    .map((c) => peerDetailsMap.get(c.id))
    .filter(Boolean);

  // Neutral / source_figure_checked mate if current molecule is conflict (e.g. LIB-926C264D70B606CB -> LIB-A501B12F12E27B46)
  let conflict_neutral_mate = null;
  if (isConflictStatus(mol.identity_status)) {
    const mate =
      name_collisions.find((c) => c.identity_status === 'source_figure_checked') ||
      name_collisions.find((c) => !isConflictStatus(c.identity_status) && c.has_structure) ||
      null;
    if (mate) {
      conflict_neutral_mate = {
        id: mate.id,
        name: mate.name,
        route: `/molecules/${encodeURIComponent(mate.id)}`,
        status_label: mate.status_label
      };
    }
  }

  // Linked papers from record_papers + molecule_evidence + paper-molecules.json
  const papersMap = new Map();
  const paperMolsJson = getPaperMolecules();
  const dbPapers = queryAll(
    'molecules',
    `SELECT mp.paper_id, mp.title, mp.doi, SUM(mp.record_count) AS record_count,
            MAX(CASE WHEN mp.relation = 'source_figure' THEN 1 ELSE 0 END) AS is_source_figure,
            GROUP_CONCAT(DISTINCT mp.relation) AS relations
     FROM molecule_papers mp
     WHERE mp.molecule_id = ?
     GROUP BY mp.paper_id`,
    mol.id
  );
  for (const p of dbPapers) {
    const dEntry = bySlug.get(p.paper_id);
    const rels = String(p.relations || '').split(',').filter(Boolean);
    const isSourceFig = Boolean(p.is_source_figure);
    const pmEntries = Array.isArray(paperMolsJson?.[p.paper_id]) ? paperMolsJson[p.paper_id] : [];
    const pmEv =
      pmEntries.find((x) => x.id === mol.id && x.relation === 'source_figure')?.evidence ||
      pmEntries.find((x) => x.id === mol.id && x.evidence)?.evidence ||
      (ov?.evidence?.paper === p.paper_id ? ov.evidence : null);

    const relation = isSourceFig ? 'source_figure' : (rels[0] || 'linked');
    const relation_label = isSourceFig
      ? '已核原图'
      : mol.identity_status === 'source_figure_checked'
        ? '他篇已核原图'
        : rels.includes('wiki_evidence')
          ? '本文实测'
          : rels.includes('source_doi')
            ? 'DOI 匹配'
            : '文献关联';

    papersMap.set(p.paper_id, {
      slug: p.paper_id,
      title: dEntry?.title || p.title || p.paper_id,
      route: canonicalArticlePath(p.paper_id, categoryMap),
      doi: dEntry?.doi || p.doi || '',
      record_count: p.record_count || 0,
      is_source_figure: isSourceFig,
      checked_here: isSourceFig,
      relation,
      relation_label,
      relations: rels,
      figure: pmEv?.figure || '',
      page: pmEv?.page || 1,
      file: sourceMap?.[p.paper_id]?.file || dEntry?.pdf || `${p.paper_id}.pdf`,
      folder: 'papers'
    });
  }

  // Text-mention papers (e.g. LIB-F4E4A98FFE6A5706 / LIB-AE5BB56597FC4035 -> bpic-2024-green-sensitized-architectures)
  const text_mention_papers = (buildTextMentionIndex().byMolId.get(mol.id) || []).filter(
    (tp) => !papersMap.has(tp.slug)
  );

  // Structural relations from DB + overrides
  const dbMolRels = queryAll(
    'molecules',
    `SELECT r.from_id, r.to_id, r.relation, r.description,
            mf.name AS from_name, mt.name AS to_name
     FROM molecule_relations r
     LEFT JOIN molecules mf ON mf.id = r.from_id
     LEFT JOIN molecules mt ON mt.id = r.to_id
     WHERE r.from_id = ? OR r.to_id = ?`,
    mol.id,
    mol.id
  );
  const structural_relations = dbMolRels.map((r) => {
    const isOut = r.from_id === mol.id;
    const targetId = isOut ? r.to_id : r.from_id;
    const targetName = (isOut ? r.to_name : r.from_name) || targetId;
    const note = r.description || '';
    return {
      direction: isOut ? 'outgoing' : 'incoming',
      target_id: targetId,
      target_name: targetName,
      relation_type: r.relation,
      note,
      targetId,
      targetName,
      targetRoute: `/molecules/${encodeURIComponent(targetId)}`,
      relation: r.relation,
      description: note
    };
  });

  // Observations & curves counts
  const obsCount = queryOne('molecules', 'SELECT COUNT(*) AS c FROM observations WHERE molecule_id = ?', mol.id)?.c || 0;
  const curveRows = queryAll('desk8', 'SELECT cid FROM curve WHERE mid = ?', mol.id);
  const handoffStruct = queryOne('molecules', 'SELECT * FROM handoff_structures WHERE molecule_id = ?', mol.id);
  const exceptions = queryAll('molecules', 'SELECT * FROM handoff_exceptions WHERE molecule_id = ?', mol.id);

  let provenance = null;
  if (handoffStruct) {
    provenance = {
      primary_group: handoffStruct.primary_group,
      all_groups: handoffStruct.all_groups,
      decision: handoffStruct.decision,
      source_structure_ids: handoffStruct.source_structure_ids,
      source_locations: JSON.parse(handoffStruct.source_locations_json || '[]'),
      property_tables: JSON.parse(handoffStruct.property_tables_json || '{}')
    };
  }

  return {
    id: mol.id,
    shortId: formatShortId(mol.id),
    name: mol.name,
    identity_status: mol.identity_status,
    status_label: getStatusLabel(mol.identity_status),
    identity_review: mol.identity_review || ov?.review || '',
    entity_kind: mol.entity_kind || 'molecule',
    classification: mol.classification || '',
    smiles: mol.smiles || '',
    canonical_smiles: rdProps?.canonical_smiles || mol.smiles || '',
    formula_html: rdProps?.formula_html || '',
    formula_text: rdProps?.formula_unicode || rdProps?.formula || '',
    molecular_weight: rdProps?.molecular_weight ?? null,
    exact_mass: rdProps?.exact_mass ?? null,
    formal_charge: rdProps?.formal_charge ?? null,
    has_structure: hasStruct,
    svg_url: hasStruct ? `/api/molecules/${encodeURIComponent(mol.id)}/structure.svg` : null,
    aliases,
    source_paper: sourcePaper,
    conflict_neutral_mate,
    identity_candidates,
    name_collisions,
    text_mention_papers,
    papers: [...papersMap.values()],
    structural_relations,
    counts: {
      observations: obsCount,
      papers: papersMap.size,
      curves: curveRows.length,
      duplicate_curve_groups: 0
    },
    excluded_conflict_count: name_collisions.filter((c) => isConflictStatus(c.identity_status)).length,
    review_flags: handoffStruct?.review_flags || '',
    exceptions,
    provenance
  };
}

export function getMoleculeRecords(id, params = {}) {
  const cleanId = String(id || '').trim();
  const limit = Math.max(10, Math.min(500, Number.parseInt(String(params.limit || 200), 10) || 200));
  const offset = Math.max(0, Number.parseInt(String(params.offset || 0), 10) || 0);
  const { bySlug, categoryMap } = getDirectory();
  const sourceMap = getSourceMap();

  const total = queryOne('molecules', 'SELECT COUNT(*) AS c FROM observations WHERE molecule_id = ?', cleanId)?.c || 0;
  const rows = queryAll(
    'molecules',
    `SELECT o.id, o.kind, o.metric, o.value, o.value_num, o.unit, o.conditions, o.method,
            o.doi, o.locator, o.review, rp.paper_id, rp.relation, rp.status
     FROM observations o
     LEFT JOIN record_papers rp ON rp.record_id = o.id
     WHERE o.molecule_id = ?
     ORDER BY CASE WHEN rp.paper_id IS NOT NULL THEN 0 ELSE 1 END, o.kind ASC, o.metric ASC
     LIMIT ? OFFSET ?`,
    cleanId,
    limit,
    offset
  );

  // Also check desk8 link page numbers by record id or slug
  const d8Links = new Map();
  for (const l of queryAll(
    'desk8',
    `SELECT l.rid, l.slug, l.pdf, l.pg, r.state FROM link l JOIN record r ON r.rid = l.rid WHERE r.mid = ?`,
    cleanId
  )) {
    d8Links.set(`${l.slug}|${l.rid}`, l);
    if (!d8Links.has(l.slug)) d8Links.set(l.slug, l);
  }

  const items = rows.map((r) => {
    const slug = r.paper_id || '';
    const dEntry = slug ? bySlug.get(slug) : null;
    const pageMatch = String(r.locator || '').match(/(?:电子页|page|e\.?)\s*(\d+)/i);
    const linkFallback = slug ? d8Links.get(slug) : null;
    const page = pageMatch ? Number.parseInt(pageMatch[1], 10) : (linkFallback?.pg || 1);
    const file = slug ? (sourceMap?.[slug]?.file || dEntry?.pdf || `${slug}.pdf`) : '';
    return {
      id: r.id,
      slug,
      paperTitle: dEntry?.title || (r.doi ? `DOI ${r.doi}` : '汇编文献记录'),
      paperRoute: slug ? canonicalArticlePath(slug, categoryMap) : (r.doi ? `https://doi.org/${encodeURIComponent(r.doi)}` : null),
      kind: r.kind,
      metric: r.metric,
      value: r.value,
      unit: r.unit || '',
      conditions: r.conditions || '',
      method: r.method || '',
      state: r.status || (slug ? 'clue' : 'dataset'),
      locator: r.locator || '',
      page,
      file,
      folder: 'papers',
      doi: r.doi || ''
    };
  });

  return { total, items };
}

// ============================================================================
// Spectral Curves: Primary desk8.curve + molecules.curve_series + Dedup + Split Conditions (P1)
// ============================================================================

function normalizeMetricGroup(metric, signal) {
  const m = String(signal || metric || '').trim().toLowerCase();
  if (m === 'spectra' || m === 'pl' || m === 'fluorescence' || m === 'photoluminescence intensity') return 'pl_spectra';
  if (m === 'phos' || m === 'phosphorescence') return 'phosphorescence';
  if (m === 'abs' || m === 'absorption' || m === 'uv-vis absorbance') return 'absorption';
  if (m.includes('el')) return 'el_spectra';
  if (m.includes('eqe')) return 'eqe';
  if (m.includes('decay') || m.includes('trpl')) return 'decay';
  return m || 'other';
}

/**
 * Parse split condition fields strictly from stated condition/source/label strings without fabricating unstated fields.
 */
export function parseSplitCurveConditions(rawConditions, info = {}, originalJson = {}) {
  const text = String(rawConditions || '').trim();
  const label = String(info.label || '').trim();
  const source = String(info.source || '').trim();

  let medium = '';
  let temperature = '';
  let concentration = '';
  let host = '';
  let excitation_wavelength = '';
  let measurement_type = String(info.signal || info.metric || originalJson.curve_type || '').trim();
  const condition_source = text ? 'curve_conditions' : (originalJson.source_sheet || source ? 'source_label_only' : 'unstated');

  // Temperature extraction
  if (/temperature not labelled/i.test(text)) {
    temperature = '未标注';
  } else if (/room temperature|\brt\b|室温/i.test(text)) {
    temperature = '室温 (RT)';
  } else {
    const tempMatch = text.match(/(?:T\s*=\s*)?(\d+(?:\.\d+)?)\s*K\b/i);
    if (tempMatch) temperature = `${tempMatch[1]} K`;
  }

  // Concentration extraction
  const concMatch = text.match(/(\d+(?:\.\d+)?\s*(?:µM|uM|mM|M|wt%))/i);
  if (concMatch) {
    concentration = concMatch[1].replace(/uM/i, 'µM');
  }

  // Excitation wavelength
  const exMatch = text.match(/excitation\s*(\d+(?:\.\d+)?\s*nm)/i);
  if (exMatch) {
    excitation_wavelength = exMatch[1];
  }

  // Medium / Solvent / Film / Host extraction
  const solventMatch = text.match(/\b(toluene|hexane|chloroform|thf|dcm|ch2cl2|acetone|ethanol|etoh|mecn|dmf)\b/i);
  if (solventMatch) {
    medium = solventMatch[1];
  }
  const hostFilmMatch = text.match(/\/\s*([A-Za-z0-9-]+)\s+film/i) || text.match(/\b([A-Za-z0-9-]+)\s+film\b/i);
  if (hostFilmMatch) {
    host = hostFilmMatch[1];
    medium = medium || 'film';
  } else if (/\bfilm\b|薄膜/i.test(text)) {
    medium = medium || 'film';
  }

  if (!medium && /in\s+(air|ar|n2|vacuum)/i.test(text)) {
    const atm = text.match(/in\s+(air|ar|n2|vacuum)/i);
    if (atm) medium = atm[0];
  }

  // Notice label-level distinction like PSTADF vs TADF
  if (!host && /^(?:PSTADF|TADF)\s*:/i.test(text)) {
    measurement_type = text.split(':')[0].trim() + (measurement_type ? ` (${measurement_type})` : '');
  }
  if (!measurement_type && label) measurement_type = label;

  return {
    medium,
    temperature,
    concentration,
    host,
    excitation_wavelength,
    measurement_type,
    condition_source
  };
}

/** @type {{ byCidHash: Map<string, string>, groupsByHash: Map<string, Array<any>>, unlinkedDois: Array<any> } | null} */
let curveDedupIndex = null;

function buildCurveDedupIndex() {
  if (curveDedupIndex) return curveDedupIndex;

  const rows = queryAll('desk8', 'SELECT cid, mid, slug, info, points FROM curve');
  const byCidHash = new Map();
  const groupsByHash = new Map();
  const unlinkedMap = new Map();

  for (const r of rows) {
    let info = {};
    try {
      info = JSON.parse(r.info || '{}');
    } catch {
      info = {};
    }
    if (!r.slug && info.doi) {
      const doi = String(info.doi).trim();
      if (!unlinkedMap.has(doi)) unlinkedMap.set(doi, { doi, count: 0 });
      unlinkedMap.get(doi).count++;
    }

    let pts = [];
    try {
      pts = JSON.parse(r.points || '[]');
    } catch {
      pts = [];
    }
    const metricGroup = normalizeMetricGroup(info.metric, info.signal);
    const xUnit = String(info.xunit || '').trim().toLowerCase();
    const yUnit = String(info.yunit || '').trim().toLowerCase();

    const h = crypto.createHash('sha256');
    h.update(`${r.mid}|${metricGroup}|${xUnit}|${yUnit}|${pts.length}|`);
    for (const pair of pts) {
      if (Array.isArray(pair) && pair.length >= 2) {
        h.update(`${Number(pair[0])},${Number(pair[1])};`);
      }
    }
    const digest = h.digest('hex').slice(0, 20);
    byCidHash.set(r.cid, digest);

    if (!groupsByHash.has(digest)) groupsByHash.set(digest, []);
    groupsByHash.get(digest).push({
      cid: r.cid,
      mid: r.mid,
      slug: r.slug || '',
      label: info.label || r.cid,
      source: info.source || info.file || '',
      pointCount: pts.length
    });
  }

  curveDedupIndex = {
    byCidHash,
    groupsByHash,
    unlinkedDois: [...unlinkedMap.values()]
  };
  return curveDedupIndex;
}

/**
 * Primary source: desk8.sqlite3.curve (all 609 curves), enriched by molecules.sqlite3.curve_series.
 */
export function getMoleculeCurves(id, { summary = false } = {}) {
  const cleanId = String(id || '').trim();
  const rows = queryAll(
    'desk8',
    'SELECT cid, mid, slug, info, points, lines, flags FROM curve WHERE mid = ? ORDER BY cid ASC',
    cleanId
  );

  if (!rows.length) {
    return {
      molecule_id: cleanId,
      total: 0,
      duplicateGroupCount: 0,
      unlinkedDois: [],
      series: []
    };
  }

  // Enrich with molecules.sqlite3.curve_series where cid matches
  const cids = rows.map((r) => r.cid);
  const ph = cids.map(() => '?').join(',');
  const molCurveMap = new Map();
  for (const mc of queryAll(
    'molecules',
    `SELECT id, conditions, dataset_doi, source_url, original_json, point_count, flagged_count, reused_count
     FROM curve_series WHERE id IN (${ph})`,
    ...cids
  )) {
    molCurveMap.set(mc.id, mc);
  }

  const { bySlug, categoryMap } = getDirectory();
  const dedup = buildCurveDedupIndex();
  const seenDupHashes = new Set();
  const unlinkedDoiMap = new Map();

  const series = rows.map((r) => {
    let info = {};
    try {
      info = JSON.parse(r.info || '{}');
    } catch {
      info = {};
    }
    const mc = molCurveMap.get(r.cid);
    let origJson = {};
    try {
      origJson = mc?.original_json ? JSON.parse(mc.original_json) : {};
    } catch {
      origJson = {};
    }

    const pts = summary ? [] : JSON.parse(r.points || '[]');
    const flags = JSON.parse(r.flags || '[]');
    const lines = JSON.parse(r.lines || '[]');

    const rawCond = info.conditions || mc?.conditions || '';
    const split_conditions = parseSplitCurveConditions(rawCond, info, origJson);

    const hash = dedup.byCidHash.get(r.cid);
    const groupPeers = dedup.groupsByHash.get(hash) || [];
    const others = groupPeers.filter((p) => p.cid !== r.cid);
    let duplicate_group = null;
    if (others.length > 0) {
      seenDupHashes.add(hash);
      const firstPeer = others[0];
      const nPts = info.n || groupPeers[0]?.pointCount || pts.length;
      duplicate_group = {
        hash,
        is_duplicate: true,
        notice: `数值相同，来自两处图表：与 ${firstPeer.cid} (${firstPeer.source}) 逐点一致（共 ${nPts} 点），不计为独立重复实验`,
        peers: others.map((p) => ({ cid: p.cid, source: p.source, label: p.label }))
      };
    }

    const slug = r.slug || '';
    const dEntry = slug ? bySlug.get(slug) : null;
    const articleDoi = info.doi || '';
    if (!slug && articleDoi) {
      if (!unlinkedDoiMap.has(articleDoi)) unlinkedDoiMap.set(articleDoi, { doi: articleDoi, count: 0 });
      unlinkedDoiMap.get(articleDoi).count++;
    }

    return {
      cid: r.cid,
      mid: r.mid,
      slug,
      paperTitle: dEntry?.title || (articleDoi ? `未建词条文献 · DOI ${articleDoi}` : '独立数据集'),
      paperRoute: slug ? canonicalArticlePath(slug, categoryMap) : null,
      article_doi: articleDoi,
      dataset_doi: info.dataset || mc?.dataset_doi || '',
      label: info.label || r.cid,
      metric: info.metric || '',
      signal: info.signal || info.metric || '',
      category: info.category || '',
      source: info.source || '',
      file: info.file || '',
      url: info.url || mc?.source_url || '',
      x_label: info.xlabel || '',
      y_label: info.ylabel || '',
      x_unit: info.xunit || '',
      y_unit: info.yunit || '',
      point_count: info.n ?? mc?.point_count ?? pts.length,
      flagged_count: info.flags ?? mc?.flagged_count ?? 0,
      reused_count: info.reused ?? mc?.reused_count ?? 0,
      peak: info.peak ?? null,
      width: info.width ?? null,
      quality: info.quality || '',
      conditions_raw: rawCond,
      split_conditions,
      duplicate_group,
      lines,
      flags: summary ? [] : flags,
      points: pts
    };
  });

  return {
    molecule_id: cleanId,
    total: series.length,
    duplicateGroupCount: seenDupHashes.size,
    unlinkedDois: [...unlinkedDoiMap.values()],
    series
  };
}

function csvCell(val) {
  const s = String(val ?? '');
  if (/[",\r\n]/.test(s)) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

/**
 * Export molecule curves as CSV in 'by_source' or 'deduplicated' mode.
 */
export function exportMoleculeCurvesCsv(id, mode = 'by_source') {
  const data = getMoleculeCurves(id, { summary: false });
  const cleanMode = mode === 'deduplicated' ? 'deduplicated' : 'by_source';

  if (cleanMode === 'deduplicated') {
    const header = [
      'canonical_series_id',
      'merged_series_ids',
      'all_sources',
      'metric',
      'label',
      'medium',
      'temperature',
      'concentration',
      'host',
      'excitation_wavelength',
      'x_unit',
      'y_unit',
      'x',
      'y'
    ];
    const lines = [header.join(',')];
    const seenGroups = new Set();

    for (const s of data.series) {
      const hash = s.duplicate_group?.hash;
      if (hash && seenGroups.has(hash)) continue;
      if (hash) seenGroups.add(hash);

      const peerCids = s.duplicate_group ? [s.cid, ...s.duplicate_group.peers.map((p) => p.cid)] : [s.cid];
      const allSources = s.duplicate_group
        ? [s.source, ...s.duplicate_group.peers.map((p) => p.source)].filter(Boolean)
        : [s.source].filter(Boolean);

      for (const [x, y] of s.points) {
        lines.push(
          [
            s.cid,
            peerCids.join(' | '),
            allSources.join(' | '),
            s.metric,
            s.label,
            s.split_conditions.medium,
            s.split_conditions.temperature,
            s.split_conditions.concentration,
            s.split_conditions.host,
            s.split_conditions.excitation_wavelength,
            s.x_unit,
            s.y_unit,
            x,
            y
          ]
            .map(csvCell)
            .join(',')
        );
      }
    }
    return '\uFEFF' + lines.join('\r\n');
  }

  // by_source mode
  const header = [
    'series_id',
    'source_figure',
    'paper_slug',
    'article_doi',
    'metric',
    'label',
    'medium',
    'temperature',
    'concentration',
    'host',
    'excitation_wavelength',
    'duplicate_of',
    'x_unit',
    'y_unit',
    'x',
    'y'
  ];
  const lines = [header.join(',')];
  for (const s of data.series) {
    const dupOf = s.duplicate_group ? s.duplicate_group.peers.map((p) => p.cid).join(' | ') : '';
    for (const [x, y] of s.points) {
      lines.push(
        [
          s.cid,
          s.source,
          s.slug,
          s.article_doi,
          s.metric,
          s.label,
          s.split_conditions.medium,
          s.split_conditions.temperature,
          s.split_conditions.concentration,
          s.split_conditions.host,
          s.split_conditions.excitation_wavelength,
          dupOf,
          s.x_unit,
          s.y_unit,
          x,
          y
        ]
          .map(csvCell)
          .join(',')
      );
    }
  }
  return '\uFEFF' + lines.join('\r\n');
}

/**
 * Desk curve overview for /desk?tab=curves and Home review dashboard.
 */
export function getCurvesOverview() {
  const dedup = buildCurveDedupIndex();
  const dupMids = [];
  for (const [, peers] of dedup.groupsByHash.entries()) {
    if (peers.length > 1) dupMids.push(peers[0].mid);
  }
  const molNameMap = new Map();
  if (dupMids.length) {
    const ph = dupMids.map(() => '?').join(',');
    for (const e of queryAll('desk8', `SELECT mid, name FROM entity WHERE mid IN (${ph})`, ...dupMids)) {
      molNameMap.set(e.mid, e.name);
    }
  }

  const duplicateGroups = [];
  for (const [hash, peers] of dedup.groupsByHash.entries()) {
    if (peers.length > 1) {
      const mid = peers[0].mid;
      const name = molNameMap.get(mid) || mid;
      const peerDesc = peers.map((p) => `${p.cid}${p.source ? ` (${p.source})` : ''}`).join(' 与 ');
      duplicateGroups.push({
        hash,
        mid,
        name,
        pointCount: peers[0].pointCount,
        description: `数值相同，来自两处图表：${peerDesc} 逐点一致（共 ${peers[0].pointCount} 点），不计为独立重复实验`,
        peers
      });
    }
  }
  const sampleRows = queryAll('desk8', 'SELECT cid, mid, slug, info FROM curve LIMIT 40');
  const { bySlug, categoryMap } = getDirectory();
  const recentCurves = sampleRows.map((r) => {
    const info = JSON.parse(r.info || '{}');
    const dEntry = r.slug ? bySlug.get(r.slug) : null;
    const pts = info.n || 0;
    return {
      cid: r.cid,
      mid: r.mid,
      moleculeName: info.name || r.mid,
      slug: r.slug || '',
      paperTitle: dEntry?.title || (info.doi ? `DOI ${info.doi}` : ''),
      paperRoute: r.slug ? canonicalArticlePath(r.slug, categoryMap) : null,
      articleDoi: info.doi || '',
      metric: info.metric || '',
      label: info.label || '',
      source: info.source || '',
      pointCount: pts,
      point_count: pts,
      conditions: info.conditions || ''
    };
  });

  return {
    curvesTotal: dedup.byCidHash.size,
    duplicateGroups,
    unlinkedDois: dedup.unlinkedDois,
    recentCurves
  };
}
