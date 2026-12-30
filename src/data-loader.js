import fs from 'node:fs';
import path from 'node:path';
import { parse as parseYaml } from 'yaml';
import {
  DATA_DIR,
  INDEX_BLOCKS_DIR,
  KEYWORD_DIR,
  PAGE_DIR,
  RESEARCH_LAB_DIR,
  REVIEW_DIR
} from './config.js';

/** @type {Map<string, { mtimeMs: number, size: number, value: any }>} */
const fileCache = new Map();

/** @type {{ stamp: string, value: any } | null} */
let indexBlocksCache = null;

/** @type {Map<string, { stamp: string, value: any }>} */
const auditCache = new Map();

function readCachedFile(filePath, parser) {
  const stat = fs.statSync(filePath);
  const cached = fileCache.get(filePath);
  if (cached && cached.mtimeMs === stat.mtimeMs && cached.size === stat.size) {
    return cached.value;
  }
  const raw = fs.readFileSync(filePath, 'utf8');
  const value = parser(raw, filePath);
  fileCache.set(filePath, { mtimeMs: stat.mtimeMs, size: stat.size, value });
  return value;
}

function readJson(filePath) {
  return readCachedFile(filePath, (raw) => JSON.parse(raw));
}

function readYaml(filePath) {
  return readCachedFile(filePath, (raw) => parseYaml(raw));
}

/**
 * Normalize DOI strings for canonical lookups.
 * @param {string} doi
 * @returns {string}
 */
export function normalizeDoi(doi) {
  return String(doi ?? '')
    .trim()
    .replace(/^https?:\/\/(?:dx\.)?doi\.org\//i, '')
    .replace(/^doi\s*[:：]\s*/i, '')
    .replace(/[.,;)\]]+$/u, '')
    .toLowerCase();
}

/**
 * Resolve a slug to its canonical Wiki route using directory.json category map.
 * @param {string} slug
 * @param {Map<string, string>} [categoryMap]
 * @returns {string}
 */
export function canonicalArticlePath(slug, categoryMap) {
  const cleanSlug = String(slug ?? '').replace(/\.md$/i, '');
  const map = categoryMap ?? getDirectory().categoryMap;
  const category = map?.get(cleanSlug);
  const prefix =
    category === 'topic' || category === 'concept' || category === 'data'
      ? '/topics/'
      : '/papers/';
  return prefix + encodeURIComponent(cleanSlug);
}

/**
 * Rewrite all legacy /moegirl-demo and relative raw-asset URLs to canonical VeronicaChemWiki routes.
 * @param {string} text
 * @param {Map<string, string>} [categoryMap]
 * @returns {string}
 */
export function rewriteLegacyLinks(text, categoryMap) {
  if (typeof text !== 'string' || !text) {
    return text ?? '';
  }
  let out = text;
  const hasMoegirl = out.includes('/moegirl-demo');
  const hasRelative = out.includes('../raw/imports/') || out.includes('../images/');
  if (!hasMoegirl && !hasRelative && !out.includes('/literature.html')) {
    return out;
  }

  let catMap = categoryMap;
  const ensureCatMap = () => {
    if (!catMap) {
      catMap = getDirectory().categoryMap;
    }
    return catMap;
  };

  if (hasMoegirl) {
    // 1. /moegirl-demo/raw-assets/(papers|topics)/<file>(#page=N) -> /assets/$1/<file>$3
    //    /moegirl-demo/resources/raw/imports/(papers|topics)/<file>(#page=N) -> /assets/$1/<file>$3
    out = out.replace(
      /\/moegirl-demo\/(?:raw-assets|resources\/raw\/imports)\/(papers|topics)\/([^/#"'<>?\s]+)(#page=\d+)?/gi,
      (_match, folder, filePart, hash = '') => `/assets/${folder.toLowerCase()}/${filePart}${hash}`
    );

    // 2. /moegirl-demo/(raw-assets|resources/raw/imports)/molecular-sources/<file> -> /assets/molecular-sources/<file>
    out = out.replace(
      /\/moegirl-demo\/(?:raw-assets|resources\/raw\/imports)\/molecular-sources\/([^/#"'<>?\s]+)/gi,
      (_match, filePart) => `/assets/molecular-sources/${filePart}`
    );

    // 3. /moegirl-demo/research/reader?query -> /reader?query
    out = out.replace(/\/moegirl-demo\/research\/reader(\?[^"'<>?\s]*)?/gi, (_m, qs = '') => `/reader${qs}`);

    // 4. /moegirl-demo/literature.html -> /topics/literature
    out = out.replace(/\/moegirl-demo\/(?:article\/)?literature\.html\b/gi, '/topics/literature');

    // 5. /moegirl-demo/article/<slug> -> /papers/:slug or /topics/:slug
    out = out.replace(
      /\/moegirl-demo\/article\/([^/#"'<>?\s]+)(#[^"'<>\s]*)?/gi,
      (_match, rawSlug, hash = '') => {
        let decoded = rawSlug;
        try {
          decoded = decodeURIComponent(rawSlug);
        } catch {
          // keep rawSlug if malformed percent-encoding
        }
        if (decoded.toLowerCase() === 'literature.html') {
          return `/topics/literature${hash}`;
        }
        return `${canonicalArticlePath(decoded, ensureCatMap())}${hash}`;
      }
    );

    // 6. /moegirl-demo/research(?query) -> /desk(?query)
    out = out.replace(/\/moegirl-demo\/research(\?[^"'<>?\s]*)?/gi, (_m, qs = '') => `/desk${qs}`);

    // 7. Any remaining /moegirl-demo/... fallback
    out = out.replace(/\/moegirl-demo(\/[^"'<>\s]*)?/gi, (_m, rest = '') => rest || '/');
  }

  out = out.replace(/(?<=^|["'(\s])\/literature\.html\b/gi, '/topics/literature');

  if (hasRelative) {
    out = out.replace(
      /\.\.\/raw\/imports\/(papers|topics|molecular-sources)\/([^)#"'\s]+)(#page=\d+)?/gi,
      (_m, folder, filePart, hash = '') => `/assets/${folder.toLowerCase()}/${filePart}${hash}`
    );
    out = out.replace(/\.\.\/images\/([^)#"'\s]+)/gi, (_m, filePart) => `/assets/images/${filePart}`);
  }

  return out;
}

/**
 * Load directory.json and build lookup maps by slug, category, and DOI.
 */
export function getDirectory() {
  const filePath = path.join(DATA_DIR, 'directory.json');
  return readCachedFile(filePath, (raw) => {
    const entries = JSON.parse(raw);
    /** @type {Map<string, any>} */
    const bySlug = new Map();
    /** @type {Map<string, string>} */
    const categoryMap = new Map();
    /** @type {Map<string, any[]>} */
    const byDoi = new Map();

    for (const entry of entries) {
      const slug = String(entry.page_id || '').replace(/\.md$/i, '');
      if (!slug) continue;
      const normalized = { ...entry, slug };
      bySlug.set(slug, normalized);
      categoryMap.set(slug, entry.category || 'other');
      if (entry.doi) {
        const key = normalizeDoi(entry.doi);
        if (key) {
          if (!byDoi.has(key)) byDoi.set(key, []);
          byDoi.get(key).push(normalized);
        }
      }
    }
    return { entries, bySlug, categoryMap, byDoi };
  });
}

export function getPaperRelations() {
  return readYaml(path.join(DATA_DIR, 'paper-relations.yml'));
}

export function getVersionRelations() {
  return readYaml(path.join(DATA_DIR, 'relations.yml'));
}

export function getPaperMolecules() {
  return readJson(path.join(DATA_DIR, 'paper-molecules.json'));
}

export function getMolecularOverrides() {
  return readJson(path.join(DATA_DIR, 'molecular-identity-overrides.json'));
}

export function getMolecularPublication() {
  return readJson(path.join(DATA_DIR, 'molecular-publication.json'));
}

export function getLiteratureCatalog() {
  return readJson(path.join(DATA_DIR, 'literature.json'));
}

export function getBundledPdfs() {
  return readJson(path.join(DATA_DIR, 'bundled-pdfs.json'));
}

export function getSourceMap() {
  return readJson(path.join(DATA_DIR, 'source-map.json'));
}

/**
 * Load views.json and rewrite all legacy /moegirl-demo links across every row/cell.
 * Cache invalidates automatically when either views.json or directory.json changes.
 */
export function getViews() {
  const viewsPath = path.join(DATA_DIR, 'views.json');
  const dirPath = path.join(DATA_DIR, 'directory.json');
  const vStat = fs.statSync(viewsPath);
  const dStat = fs.statSync(dirPath);
  const compositeKey = `${viewsPath}|${dStat.mtimeMs}:${dStat.size}`;
  const cached = fileCache.get(compositeKey);
  if (cached && cached.mtimeMs === vStat.mtimeMs && cached.size === vStat.size) {
    return cached.value;
  }

  const { categoryMap } = getDirectory();
  const rawObj = JSON.parse(fs.readFileSync(viewsPath, 'utf8'));
  const normalized = {};
  for (const [groupName, table] of Object.entries(rawObj)) {
    if (!table || typeof table !== 'object') {
      normalized[groupName] = table;
      continue;
    }
    const columns = Array.isArray(table.columns)
      ? table.columns.map((c) => (typeof c === 'string' ? rewriteLegacyLinks(c, categoryMap) : c))
      : [];
    const rows = Array.isArray(table.rows)
      ? table.rows.map((row) =>
          Array.isArray(row)
            ? row.map((cell) => (typeof cell === 'string' ? rewriteLegacyLinks(cell, categoryMap) : cell))
            : row
        )
      : [];
    normalized[groupName] = { ...table, columns, rows };
  }
  fileCache.set(compositeKey, { mtimeMs: vStat.mtimeMs, size: vStat.size, value: normalized });
  return normalized;
}

export function getView(groupName) {
  const views = getViews();
  return Object.hasOwn(views, groupName) ? views[groupName] : null;
}

export function getInventory() {
  return readJson(path.join(DATA_DIR, 'inventory.json'));
}

export function getCurationProvenance() {
  return readJson(path.join(DATA_DIR, 'curation-provenance.json'));
}

export function getResearchProfiles() {
  return readJson(path.join(RESEARCH_LAB_DIR, 'profiles.json'));
}

export function getResearchOverview() {
  return readJson(path.join(RESEARCH_LAB_DIR, 'overview.json'));
}

export function getKeywords() {
  return readJson(path.join(KEYWORD_DIR, 'keyword.json'));
}

/**
 * Load all content/index_blocks/*.json files, cached by combined filename+mtime+size stamp.
 */
export function getIndexBlocks() {
  if (!fs.existsSync(INDEX_BLOCKS_DIR)) {
    return { blocks: [], byId: new Map() };
  }
  const files = fs
    .readdirSync(INDEX_BLOCKS_DIR)
    .filter((f) => f.endsWith('.json'))
    .sort();
  const stamp = files
    .map((f) => {
      const s = fs.statSync(path.join(INDEX_BLOCKS_DIR, f));
      return `${f}:${s.mtimeMs}:${s.size}`;
    })
    .join('|');

  if (indexBlocksCache && indexBlocksCache.stamp === stamp) {
    return indexBlocksCache.value;
  }

  const blocks = [];
  const byId = new Map();
  for (const file of files) {
    const id = file.replace(/\.json$/i, '');
    const data = JSON.parse(fs.readFileSync(path.join(INDEX_BLOCKS_DIR, file), 'utf8'));
    const entry = { id, ...data };
    blocks.push(entry);
    byId.set(id, entry);
  }
  const value = { blocks, byId };
  indexBlocksCache = { stamp, value };
  return value;
}

function assertSafeSlug(slug) {
  const clean = String(slug ?? '').trim();
  if (!clean || clean.includes('/') || clean.includes('\\') || clean.includes('..') || /[\x00-\x1f]/.test(clean)) {
    return null;
  }
  return clean;
}

/**
 * Read a Markdown page from content/page/<slug>.md with mtime cache.
 * @param {string} slug
 * @returns {{ slug: string, path: string, mtimeMs: number, markdown: string } | null}
 */
export function getPageMarkdown(slug) {
  const safeSlug = assertSafeSlug(slug);
  if (!safeSlug) return null;
  const filePath = path.join(PAGE_DIR, `${safeSlug}.md`);
  if (!fs.existsSync(filePath)) return null;
  return readCachedFile(filePath, (raw) => {
    const stat = fs.statSync(filePath);
    return {
      slug: safeSlug,
      path: filePath,
      mtimeMs: stat.mtimeMs,
      markdown: raw
    };
  });
}

/**
 * Read base.md and 0001.json..NNNN.json revision audit data from content/review/<slug>/.
 * @param {string} slug
 */
export function getPageAudit(slug) {
  const safeSlug = assertSafeSlug(slug);
  if (!safeSlug) return null;
  const dirPath = path.join(REVIEW_DIR, safeSlug);
  if (!fs.existsSync(dirPath)) return null;

  const entries = fs.readdirSync(dirPath).sort();
  const stamp = entries
    .map((f) => {
      const s = fs.statSync(path.join(dirPath, f));
      return `${f}:${s.mtimeMs}:${s.size}`;
    })
    .join('|');

  const cached = auditCache.get(safeSlug);
  if (cached && cached.stamp === stamp) {
    return cached.value;
  }

  let baseMarkdown = '';
  const basePath = path.join(dirPath, 'base.md');
  if (fs.existsSync(basePath)) {
    baseMarkdown = fs.readFileSync(basePath, 'utf8');
  }

  const revisions = [];
  for (const name of entries) {
    if (!/^\d{4}\.json$/i.test(name)) continue;
    const revData = JSON.parse(fs.readFileSync(path.join(dirPath, name), 'utf8'));
    revisions.push({
      revision: name.replace(/\.json$/i, ''),
      ...revData
    });
  }

  const value = {
    slug: safeSlug,
    baseMarkdown,
    revisions,
    revisionCount: revisions.length,
    latestSha256: revisions.length ? revisions[revisions.length - 1].after_sha256 || null : null
  };
  auditCache.set(safeSlug, { stamp, value });
  return value;
}

export function clearLoaderCaches() {
  fileCache.clear();
  indexBlocksCache = null;
  auditCache.clear();
}
