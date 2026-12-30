import {
  canonicalArticlePath,
  getDirectory,
  getLiteratureCatalog,
  getSourceMap,
  normalizeDoi
} from './data-loader.js';
import { existsSync } from 'node:fs';
import { DB_PATHS } from './config.js';
import { queryAll, queryOne } from './db.js';
import { getDeskRecords } from './desk-service.js';
import {
  analyzeSmilesProps,
  formatShortId,
  getStatusLabel,
  isConflictStatus
} from './molecule-service.js';

const DASH_RE = /[‐‑‒–—−﹣]/g;

/**
 * Normalize NFKC + unify Unicode dashes to ASCII hyphen.
 */
export function normalizeText(str) {
  return String(str ?? '')
    .normalize('NFKC')
    .replace(DASH_RE, '-')
    .trim();
}

/**
 * Detect whether a query looks like a DOI (with or without URL/prefix).
 */
export function extractDoiFromQuery(query) {
  const cleaned = normalizeText(query);
  const norm = normalizeDoi(cleaned);
  if (/^10\.\d{4,9}\/[-._;()/:a-z0-9]+$/i.test(norm)) {
    return norm;
  }
  return null;
}

const TOKEN_VARIANT_RULES = [
  {
    match: /^(?:ν|v|nu)-?dabna$/i,
    variants: ['ν-dabna', 'v-dabna', 'nu-dabna'],
    notice: '已自动归一化 ν-DABNA / v-DABNA / nu-DABNA 变体（注意区分希腊字母 ν-DABNA 与部分文献中的拉丁字母 V-DABNA 衍生物）。'
  },
  {
    match: /^(?:k_?risc|k-?risc|反向系间窜越速率)$/i,
    variants: ['k_risc', 'krisc', 'k-risc', '反向系间窜越速率']
  },
  {
    match: /^(?:δe_?st|δest|Δe_?st|Δest|deltae_?st|单三重态能隙)$/i,
    variants: ['Δe_st', 'Δest', 'deltaest', 'Δe st', '单三重态能隙']
  },
  {
    match: /^(?:eqe|外量子效率)$/i,
    variants: ['eqe', '外量子效率']
  },
  {
    match: /^(?:fwhm|半峰全宽|半峰宽)$/i,
    variants: ['fwhm', '半峰全宽', '半峰宽']
  },
  {
    match: /^(?:plqy|光致发光量子产率)$/i,
    variants: ['plqy', '光致发光量子产率']
  }
];

function expandTokenVariants(token) {
  const norm = normalizeText(token);
  const lower = norm.toLowerCase();
  const variants = new Set([lower]);
  let notice = null;

  for (const rule of TOKEN_VARIANT_RULES) {
    if (rule.match.test(lower)) {
      for (const v of rule.variants) variants.add(v.toLowerCase());
      if (rule.notice) notice = rule.notice;
    }
  }

  // Subscript-like underscore or space-free variant for metrics (without merging distinct chemical suffixes like 5CzBN vs 5Cz-BN)
  if (/^[a-z]+_[a-z0-9]+$/i.test(lower)) {
    variants.add(lower.replace(/_/g, ''));
  }

  // Also expand compound prefix inside longer tokens like `CO-v-DABNA` or `ν-DABNA-O`
  if (lower.includes('nu-dabna')) variants.add(lower.replace(/nu-dabna/g, 'ν-dabna'));
  if (lower.includes('v-dabna')) variants.add(lower.replace(/v-dabna/g, 'ν-dabna'));
  if (lower.includes('ν-dabna')) {
    variants.add(lower.replace(/ν-dabna/g, 'v-dabna'));
    variants.add(lower.replace(/ν-dabna/g, 'nu-dabna'));
    notice = notice || '已自动归一化 ν-DABNA / v-DABNA / nu-DABNA 变体。';
  }

  const list = [...variants];
  return {
    exact: lower,
    variants: list.filter((v) => v !== lower),
    all: list,
    notice
  };
}

/** @type {Array<any> | null} */
let pageSearchCache = null;

function getPageSearchIndex() {
  if (pageSearchCache) return pageSearchCache;

  const { bySlug, categoryMap } = getDirectory();
  const sourceMap = getSourceMap();
  const rows = queryAll(
    'desk8',
    'SELECT slug, title, category, doi, pdf, description, original, aliases, keywords, summary, fulltext FROM page'
  );

  pageSearchCache = rows.map((r) => {
    const dir = bySlug.get(r.slug);
    const cat = r.category || dir?.category || 'paper';
    const folder = cat === 'topic' || cat === 'concept' || cat === 'data' ? 'topics' : 'papers';
    const pdf = r.pdf || dir?.pdf || sourceMap?.[r.slug]?.file || '';
    const titleNorm = normalizeText(r.title || '').toLowerCase();
    const origNorm = normalizeText(r.original || '').toLowerCase();
    const aliasNorm = normalizeText(r.aliases || '').toLowerCase();
    const kwNorm = normalizeText(r.keywords || '').toLowerCase();
    const descNorm = normalizeText(r.description || '').toLowerCase();
    const fullNorm = normalizeText(r.fulltext || '').toLowerCase();
    const doiNorm = normalizeDoi(r.doi || dir?.doi || '');

    return {
      slug: r.slug,
      category: cat,
      title: r.title || dir?.title || r.slug,
      route: canonicalArticlePath(r.slug, categoryMap),
      description: r.description || dir?.description || '',
      doi: r.doi || dir?.doi || '',
      doiNorm,
      pdf,
      pdfFolder: folder,
      rank: dir?.rank ?? 999,
      titleNorm,
      metaNorm: `${titleNorm} ${origNorm} ${aliasNorm} ${kwNorm} ${r.slug.toLowerCase()}`,
      bodyNorm: `${descNorm} ${normalizeText(r.summary || '').toLowerCase()} ${fullNorm}`
    };
  });

  return pageSearchCache;
}

/** @type {Map<string, any> | null} */
let catalogByLitIdCache = null;

function getCatalogIndex() {
  if (catalogByLitIdCache) return catalogByLitIdCache;
  const catalog = getLiteratureCatalog();
  const sourceMap = getSourceMap();
  const { bySlug, categoryMap } = getDirectory();

  const byOrigName = new Map();
  for (const [slug, src] of Object.entries(sourceMap || {})) {
    if (src?.original_name) byOrigName.set(src.original_name, { slug, file: src.file });
  }

  const map = new Map();
  for (const f of catalog?.files || []) {
    const mapped = byOrigName.get(f.path);
    const slug = mapped?.slug || null;
    const dEntry = slug ? bySlug.get(slug) : null;
    map.set(f.id, {
      id: f.id,
      title: f.title || f.path,
      path: f.path,
      slug,
      articleRoute: slug ? canonicalArticlePath(slug, categoryMap) : null,
      file: mapped?.file || f.path,
      folder: dEntry?.category === 'topic' || dEntry?.category === 'concept' || dEntry?.category === 'data' ? 'topics' : 'papers',
      doi_candidates: Array.isArray(f.doi_candidates) ? f.doi_candidates : []
    });
  }
  catalogByLitIdCache = map;
  return map;
}

function searchPages({ rawQuery, doiDetected, tokenSpecs, limit }) {
  const index = getPageSearchIndex();
  const { byDoi } = getDirectory();

  if (doiDetected) {
    const hits = [];
    const seen = new Set();

    // 1. Direct match in desk8.page.doi & directory.byDoi
    for (const p of index) {
      if (p.doiNorm === doiDetected) {
        seen.add(p.slug);
        hits.push({
          slug: p.slug,
          category: p.category,
          title: p.title,
          route: p.route,
          description: p.description,
          doi: p.doi,
          pdf: p.pdf,
          pdfFolder: p.pdfFolder,
          hit_reason: 'DOI 精确匹配',
          is_variant: false,
          score: 10000 - p.rank
        });
      }
    }

    for (const d of byDoi.get(doiDetected) || []) {
      if (!seen.has(d.slug)) {
        seen.add(d.slug);
        hits.push({
          slug: d.slug,
          category: d.category,
          title: d.title,
          route: canonicalArticlePath(d.slug),
          description: d.description || '',
          doi: d.doi || doiDetected,
          pdf: d.pdf || '',
          pdfFolder: 'papers',
          hit_reason: 'DOI 精确匹配',
          is_variant: false,
          score: 9500
        });
      }
    }

    // 2. Also check desk8.link.doi and literature.json doi_candidates if not yet matched
    if (!hits.length) {
      const linkHits = queryAll(
        'desk8',
        'SELECT DISTINCT slug FROM link WHERE LOWER(doi) = ?',
        doiDetected
      );
      for (const lh of linkHits) {
        if (!lh.slug || seen.has(lh.slug)) continue;
        const p = index.find((x) => x.slug === lh.slug);
        if (p) {
          seen.add(p.slug);
          hits.push({
            slug: p.slug,
            category: p.category,
            title: p.title,
            route: p.route,
            description: p.description,
            doi: p.doi || doiDetected,
            pdf: p.pdf,
            pdfFolder: p.pdfFolder,
            hit_reason: 'DOI 精确匹配',
            is_variant: false,
            score: 8000
          });
        }
      }
    }

    if (!hits.length) {
      for (const lit of getCatalogIndex().values()) {
        if (lit.slug && !seen.has(lit.slug) && lit.doi_candidates.some((d) => normalizeDoi(d) === doiDetected)) {
          const p = index.find((x) => x.slug === lit.slug);
          if (p) {
            seen.add(p.slug);
            hits.push({
              slug: p.slug,
              category: p.category,
              title: p.title,
              route: p.route,
              description: p.description,
              doi: p.doi || doiDetected,
              pdf: p.pdf,
              pdfFolder: p.pdfFolder,
              hit_reason: 'DOI 精确匹配',
              is_variant: false,
              score: 7500
            });
          }
        }
      }
    }

    hits.sort((a, b) => b.score - a.score);
    return hits.slice(0, limit);
  }

  if (!tokenSpecs.length) return [];

  const qNormLower = normalizeText(rawQuery).toLowerCase();
  const results = [];

  for (const p of index) {
    let allMatched = true;
    let usedVariant = false;
    let score = 0;

    for (const spec of tokenSpecs) {
      // Check exact token first
      const inTitleExact = p.titleNorm.includes(spec.exact);
      const inMetaExact = p.metaNorm.includes(spec.exact);
      const inBodyExact = p.bodyNorm.includes(spec.exact);

      if (inTitleExact || inMetaExact || inBodyExact) {
        if (inTitleExact) score += 200;
        else if (inMetaExact) score += 120;
        else score += 40;
        // Strict precision bonus: exact word boundary vs prefix (e.g. 5Cz-BN vs 5Cz-BNO)
        const boundaryRe = new RegExp(`(^|[^a-z0-9])${spec.exact.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([^a-z0-9]|$)`, 'i');
        if (boundaryRe.test(p.titleNorm)) score += 150;
        else if (boundaryRe.test(p.metaNorm)) score += 90;
        else if (boundaryRe.test(p.bodyNorm)) score += 30;
        continue;
      }

      // Try normalized variant tokens
      let matchedVar = false;
      for (const v of spec.variants) {
        if (p.titleNorm.includes(v)) {
          score += 110;
          matchedVar = true;
          break;
        }
        if (p.metaNorm.includes(v)) {
          score += 70;
          matchedVar = true;
          break;
        }
        if (p.bodyNorm.includes(v)) {
          score += 25;
          matchedVar = true;
          break;
        }
      }
      if (!matchedVar) {
        allMatched = false;
        break;
      }
      usedVariant = true;
    }

    if (!allMatched) continue;

    if (p.titleNorm === qNormLower) score += 500;
    if (p.slug === qNormLower) score += 500;
    score += Math.max(0, 50 - Math.min(50, p.rank));

    results.push({
      slug: p.slug,
      category: p.category,
      title: p.title,
      route: p.route,
      description: p.description,
      doi: p.doi,
      pdf: p.pdf,
      pdfFolder: p.pdfFolder,
      hit_reason: usedVariant ? '别名归一化' : '直接命中',
      is_variant: usedVariant,
      score
    });
  }

  results.sort((a, b) => b.score - a.score || a.title.localeCompare(b.title, 'zh-Hans-CN'));
  return results.slice(0, limit);
}

/** @type {{ entities: Array<any>, byExactName: Map<string, Array<any>>, aliases: Array<any> } | null} */
let entitySearchCache = null;

function getEntitySearchIndex() {
  if (entitySearchCache) return entitySearchCache;

  const statusRank = (s) =>
    s === 'source_figure_checked' ? 0 : s === 'valid' ? 1 : s === 'conflict' ? 2 : s === 'indexed' ? 3 : 4;

  const entitiesRaw = queryAll('desk8', 'SELECT mid, name, status, weight FROM entity');
  const byExactName = new Map();
  const entities = entitiesRaw.map((e) => {
    const nameLower = String(e.name || '').toLowerCase();
    const item = {
      mid: e.mid,
      name: e.name,
      nameLower,
      status: e.status,
      statusRank: statusRank(e.status),
      weight: e.weight || 0
    };
    if (nameLower) {
      if (!byExactName.has(nameLower)) byExactName.set(nameLower, []);
      byExactName.get(nameLower).push(item);
    }
    return item;
  });
  // Sort entities once so source_figure_checked and high-weight entries always come first
  entities.sort((a, b) => a.statusRank - b.statusRank || b.weight - a.weight);
  const entityByMid = new Map(entities.map((e) => [e.mid, e]));

  const aliasesRaw = queryAll('desk8', 'SELECT mid, label FROM alias');
  const aliases = aliasesRaw.map((a) => ({
    mid: a.mid,
    labelLower: String(a.label || '').toLowerCase()
  }));

  entitySearchCache = { entities, entityByMid, byExactName, aliases };
  return entitySearchCache;
}

function searchMoleculesUnified({ rawQuery, tokenSpecs, limit }) {
  const clean = normalizeText(rawQuery);
  if (!clean) return { normal: [], conflicts: [] };

  const searchTerms = new Set([clean]);
  if (tokenSpecs.length === 1) {
    for (const v of tokenSpecs[0].all) searchTerms.add(v);
  }
  const termsArr = [...searchTerms].slice(0, 6);
  const { entities, entityByMid, byExactName, aliases } = getEntitySearchIndex();

  // Map mid -> { is_exact, is_variant }
  const candidateMeta = new Map();
  const markCandidate = (mid, isExact, isVariant) => {
    const prev = candidateMeta.get(mid);
    if (!prev) {
      candidateMeta.set(mid, { is_exact: isExact, is_variant: isVariant });
    } else {
      if (isExact) prev.is_exact = true;
      if (!isVariant) prev.is_variant = false;
    }
  };

  // Direct ID / SMILES match in molecules.sqlite3 (instant PK / unique index)
  for (const r of queryAll(
    'molecules',
    `SELECT id FROM molecules WHERE id = ? OR smiles = ? LIMIT 20`,
    clean,
    clean
  )) {
    markCandidate(r.id, true, false);
  }

  for (const term of termsArr) {
    const termLower = term.toLowerCase();
    const isVariant = termLower !== clean.toLowerCase();

    // 1. O(1) exact name hits
    for (const e of byExactName.get(termLower) || []) {
      markCandidate(e.mid, true, isVariant);
    }

    // 2. Full sorted entity scan (entities already sorted by statusRank then weight; cap partial hits after checked/valid)
    let partialCount = 0;
    for (let i = 0; i < entities.length; i++) {
      const e = entities[i];
      if (e.nameLower.includes(termLower) || e.mid.toLowerCase().startsWith(termLower)) {
        const isExact = e.nameLower === termLower;
        markCandidate(e.mid, isExact, isVariant);
        if (!isExact && e.statusRank > 2) {
          partialCount++;
          if (partialCount >= 120) break;
        }
      }
    }

    // 3. Alias substring scan (exact label matches first, cap non-exact aliases)
    let aliasCount = 0;
    for (let i = 0; i < aliases.length; i++) {
      const al = aliases[i];
      if (al.labelLower.includes(termLower)) {
        const isExact = al.labelLower === termLower;
        markCandidate(al.mid, isExact, isVariant);
        if (!isExact) {
          aliasCount++;
          if (aliasCount >= 100) break;
        }
      }
    }
  }

  if (!candidateMeta.size) {
    return { normal: [], conflicts: [] };
  }

  const candIds = [...candidateMeta.keys()]
    .sort((a, b) => {
      const ma = candidateMeta.get(a);
      const mb = candidateMeta.get(b);
      if (ma.is_exact !== mb.is_exact) return mb.is_exact ? 1 : -1;
      if (ma.is_variant !== mb.is_variant) return ma.is_variant ? 1 : -1;
      const ea = entityByMid.get(a);
      const eb = entityByMid.get(b);
      const ra = ea?.statusRank ?? 5;
      const rb = eb?.statusRank ?? 5;
      if (ra !== rb) return ra - rb;
      return (eb?.weight ?? 0) - (ea?.weight ?? 0);
    })
    .slice(0, 120);
  const ph = candIds.map(() => '?').join(',');
  const dbRows = queryAll(
    'molecules',
    `SELECT m.id, m.name, m.smiles, m.identity_status, m.identity_review, m.classification,
            (SELECT COUNT(*) FROM observations o WHERE o.molecule_id = m.id) AS record_count
     FROM molecules m
     WHERE m.id IN (${ph})`,
    ...candIds
  );

  const normal = [];
  const conflicts = [];

  for (const r of dbRows) {
    const meta = candidateMeta.get(r.id) || { is_exact: false, is_variant: false };
    const hasStruct = Boolean(r.smiles) && r.identity_status !== 'invalid_structure';
    const item = {
      id: r.id,
      shortId: formatShortId(r.id),
      name: r.name,
      identity_status: r.identity_status,
      status_label: getStatusLabel(r.identity_status),
      has_structure: hasStruct,
      svg_url: hasStruct ? `/api/molecules/${encodeURIComponent(r.id)}/structure.svg` : null,
      smiles: r.smiles || '',
      identity_review: r.identity_review || '',
      record_count: r.record_count || 0,
      hit_reason: meta.is_variant ? '别名归一化' : '分子库命中',
      is_variant: meta.is_variant,
      _score:
        (meta.is_exact ? 1000 : 0) +
        (r.name?.toLowerCase() === clean.toLowerCase() ? 500 : 0) +
        (!meta.is_variant ? 200 : 0) +
        (r.identity_status === 'source_figure_checked' ? 300 : r.identity_status === 'valid' ? 100 : 0) +
        Math.min(50, r.record_count || 0)
    };

    if (isConflictStatus(r.identity_status)) {
      conflicts.push(item);
    } else {
      normal.push(item);
    }
  }

  normal.sort((a, b) => b._score - a._score || a.name.localeCompare(b.name));
  conflicts.sort((a, b) => b._score - a._score || a.name.localeCompare(b.name));

  return {
    normal: normal.slice(0, limit).map(({ _score, ...rest }) => rest),
    conflicts: conflicts.slice(0, limit).map(({ _score, ...rest }) => rest)
  };
}

function makeSnippet(body, terms) {
  const text = String(body || '').replace(/\s+/g, ' ').trim();
  if (!text) return '';
  const lower = text.toLowerCase();
  let pos = -1;
  for (const t of terms) {
    const idx = lower.indexOf(t.toLowerCase());
    if (idx !== -1) {
      pos = idx;
      break;
    }
  }
  if (pos === -1) return text.slice(0, 180) + (text.length > 180 ? '…' : '');
  const start = Math.max(0, pos - 60);
  const end = Math.min(text.length, pos + 140);
  return (start > 0 ? '…' : '') + text.slice(start, end) + (end < text.length ? '…' : '');
}

function searchPdfFulltext({ rawQuery, doiDetected, tokenSpecs, limit }) {
  const catalogIdx = getCatalogIndex();
  const terms = [];

  if (doiDetected) {
    terms.push(doiDetected);
  } else {
    for (const spec of tokenSpecs) {
      // Trigram requires length >= 3
      const validTerms = spec.all.filter((t) => [...t].length >= 3);
      if (validTerms.length) terms.push(validTerms);
    }
  }

  if (!terms.length) return [];

  let matchExpr = '';
  const flatTerms = [];
  if (doiDetected) {
    const escaped = doiDetected.replace(/"/g, '""');
    matchExpr = `"${escaped}"`;
    flatTerms.push(doiDetected);
  } else {
    const clauses = [];
    for (const group of terms) {
      const ors = group.map((t) => {
        flatTerms.push(t);
        return `"${t.replace(/"/g, '""')}"`;
      });
      clauses.push(ors.length > 1 ? `(${ors.join(' OR ')})` : ors[0]);
    }
    matchExpr = clauses.join(' AND ');
  }

  let rows = [];
  try {
    rows = !existsSync(DB_PATHS.literature) ? [] : queryAll(
      'literature',
      `SELECT p.file_id, p.number AS page, p.body, f.title, f.path
       FROM pages p
       JOIN files f ON f.id = p.file_id
       WHERE pages MATCH ?
       LIMIT ?`,
      matchExpr,
      limit * 2
    );
  } catch {
    rows = [];
  }

  const hits = [];
  const seenFilePage = new Set();
  for (const r of rows) {
    const key = `${r.file_id}:${r.page}`;
    if (seenFilePage.has(key)) continue;
    seenFilePage.add(key);

    const cat = catalogIdx.get(r.file_id);
    hits.push({
      file_id: r.file_id,
      title: cat?.title || r.title || r.path,
      slug: cat?.slug || null,
      articleRoute: cat?.articleRoute || null,
      file: cat?.file || r.path,
      folder: cat?.folder || 'papers',
      page: r.page || 1,
      snippet: makeSnippet(r.body, flatTerms),
      doi_candidates: cat?.doi_candidates || [],
      hit_reason: 'PDF 全文命中'
    });
    if (hits.length >= limit) break;
  }
  return hits;
}

/**
 * Unified Multi-Source Aggregation Search (P0).
 */
export function unifiedSearch({ query = '', limit = 20, offset = 0 } = {}) {
  const rawQuery = String(query ?? '').trim().slice(0, 200);
  const clampedLimit = Math.max(1, Math.min(50, Number.parseInt(String(limit ?? 20), 10) || 20));
  const clampedOffset = Math.max(0, Number.parseInt(String(offset ?? 0), 10) || 0);

  if (!rawQuery) {
    return {
      query: '',
      normalized: '',
      doi_detected: null,
      hit_reasons: [],
      notice: '',
      fallback_triggered: false,
      counts: { pages: 0, desk_records: 0, molecules_normal: 0, molecules_conflicts: 0, pdf_hits: 0 },
      pages: [],
      desk_records: [],
      molecules: { normal: [], conflicts: [] },
      pdf_hits: []
    };
  }

  const normalized = normalizeText(rawQuery);
  const doiDetected = extractDoiFromQuery(normalized);
  const rawTokens = normalized.split(/\s+/u).filter(Boolean);
  const tokenSpecs = rawTokens.map(expandTokenVariants);

  const notices = tokenSpecs.map((s) => s.notice).filter(Boolean);

  // (a) Wiki pages
  const pages = searchPages({
    rawQuery: normalized,
    doiDetected,
    tokenSpecs,
    limit: clampedLimit + clampedOffset
  }).slice(clampedOffset, clampedOffset + clampedLimit);

  // (b) Desk structured records (supporting variant expansion)
  const deskVariantsQuery = tokenSpecs.map((s) => s.exact).join(' ');
  let deskRes = getDeskRecords({ q: deskVariantsQuery, limit: clampedLimit, offset: 0 });
  if (!deskRes.items.length && tokenSpecs.some((s) => s.variants.length > 0)) {
    const altQuery = tokenSpecs.map((s) => s.variants[0] || s.exact).join(' ');
    const altRes = getDeskRecords({ q: altQuery, limit: clampedLimit, offset: 0 });
    if (altRes.items.length) deskRes = altRes;
  }
  const desk_records = deskRes.items.map((d) => ({
    ...d,
    hit_reason: '研究台条件命中'
  }));

  // Keep pages bucket strictly scoped to Wiki page hits so fallback_triggered accurately reflects zero-hit Wiki queries

  // (c) Molecules (normal vs isolated conflicts)
  const molecules = doiDetected
    ? { normal: [], conflicts: [] }
    : searchMoleculesUnified({ rawQuery: normalized, tokenSpecs, limit: clampedLimit });

  // (d) PDF fulltext FTS5 trigram
  const pdf_hits = searchPdfFulltext({
    rawQuery: normalized,
    doiDetected,
    tokenSpecs,
    limit: clampedLimit
  });

  const hasSecondaryHits =
    desk_records.length > 0 ||
    molecules.normal.length > 0 ||
    molecules.conflicts.length > 0 ||
    pdf_hits.length > 0;
  const fallback_triggered = pages.length === 0 && hasSecondaryHits;

  if (fallback_triggered) {
    notices.unshift('词条正文未直接命中，已自动展开研究台条件记录、分子库与 PDF 全文结果。');
  }

  const hit_reasons = [
    ...new Set([
      ...pages.map((p) => p.hit_reason),
      ...desk_records.map((d) => d.hit_reason),
      ...molecules.normal.map((m) => m.hit_reason),
      ...molecules.conflicts.map((m) => m.hit_reason),
      ...pdf_hits.map((h) => h.hit_reason)
    ])
  ];

  return {
    query: rawQuery,
    normalized,
    doi_detected: doiDetected,
    hit_reasons,
    notice: notices.join(' '),
    fallback_triggered,
    counts: {
      pages: pages.length,
      desk_records: deskRes.total,
      molecules_normal: molecules.normal.length,
      molecules_conflicts: molecules.conflicts.length,
      pdf_hits: pdf_hits.length
    },
    pages,
    desk_records,
    molecules,
    pdf_hits
  };
}

/**
 * Hover Preview payload for /api/preview/:slug.
 */
export function getHoverPreviewForArticle(slug) {
  const cleanSlug = String(slug || '').trim().replace(/\.md$/i, '');
  const { bySlug, categoryMap } = getDirectory();
  const entry = bySlug.get(cleanSlug);
  if (!entry) return null;

  const pageRow = queryOne(
    'desk8',
    'SELECT title, category, doi, pdf, description, summary, keywords FROM page WHERE slug = ?',
    cleanSlug
  );
  const sourceMap = getSourceMap();
  const pdf = pageRow?.pdf || entry.pdf || sourceMap?.[cleanSlug]?.file || '';
  const cat = entry.category || pageRow?.category || 'paper';
  const pdfFolder = cat === 'topic' || cat === 'concept' || cat === 'data' ? 'topics' : 'papers';

  const metricsRows = queryAll(
    'desk8',
    `SELECT r.name, r.metric, r.raw, r.unit
     FROM record r JOIN link l ON l.rid = r.rid
     WHERE l.slug = ?
     LIMIT 4`,
    cleanSlug
  );

  return {
    slug: cleanSlug,
    category: cat,
    title: entry.title || pageRow?.title || cleanSlug,
    lead: pageRow?.description || entry.description || pageRow?.summary || '',
    doi: entry.doi || pageRow?.doi || '',
    pdf,
    pdfFolder,
    route: canonicalArticlePath(cleanSlug, categoryMap),
    badges: [cat === 'paper' ? '论文' : cat === 'topic' ? '专题' : cat === 'concept' ? '知识点' : '数据页'],
    metrics_preview: metricsRows.map((m) => `${m.name} · ${m.metric}: ${m.raw}${m.unit ? ' ' + m.unit : ''}`)
  };
}

/**
 * Hover Preview payload for /api/preview/molecule/:id.
 */
export async function getHoverPreviewForMolecule(id) {
  const cleanId = String(id || '').trim();
  const mol = queryOne(
    'molecules',
    'SELECT id, name, smiles, identity_status, identity_review FROM molecules WHERE id = ?',
    cleanId
  );
  if (!mol) return null;

  const hasStruct = Boolean(mol.smiles) && mol.identity_status !== 'invalid_structure';
  const props = hasStruct ? await analyzeSmilesProps(mol.smiles) : null;
  const recCount = queryOne('molecules', 'SELECT COUNT(*) AS c FROM observations WHERE molecule_id = ?', mol.id)?.c || 0;

  return {
    id: mol.id,
    shortId: formatShortId(mol.id),
    name: mol.name,
    identity_status: mol.identity_status,
    status_label: getStatusLabel(mol.identity_status),
    formula: props?.formula_unicode || props?.formula || '',
    formula_html: props?.formula_html || '',
    mw: props?.molecular_weight ?? null,
    has_structure: hasStruct,
    svg_url: hasStruct ? `/api/molecules/${encodeURIComponent(mol.id)}/structure.svg` : null,
    smiles: mol.smiles || '',
    record_count: recCount,
    conflict_warning: isConflictStatus(mol.identity_status) ? (mol.identity_review || '身份冲突，已隔离') : ''
  };
}
