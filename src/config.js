import fs from 'node:fs';
import path from 'node:path';

export const ROOT_DIR = path.resolve(import.meta.dirname, '..');

/**
 * Parse a simple KEY=VALUE .env file without overriding variables already present in process.env.
 * @param {string} [envPath]
 * @returns {Record<string, string>}
 */
export function loadDotEnv(envPath = path.join(ROOT_DIR, '.env')) {
  const loaded = {};
  if (!fs.existsSync(envPath)) {
    return loaded;
  }
  const raw = fs.readFileSync(envPath, 'utf8');
  for (const rawLine of raw.split(/\r?\n/u)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eqIndex = line.indexOf('=');
    if (eqIndex <= 0) continue;
    const key = line.slice(0, eqIndex).trim();
    if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(key)) continue;
    let value = line.slice(eqIndex + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"') && value.length >= 2) ||
      (value.startsWith("'") && value.endsWith("'") && value.length >= 2)
    ) {
      value = value.slice(1, -1);
    }
    loaded[key] = value;
    if (process.env[key] === undefined) {
      process.env[key] = value;
    }
  }
  return loaded;
}

const dotEnv = loadDotEnv();

function resolvePort(rawValue, fallback = 4630) {
  const parsed = Number.parseInt(String(rawValue ?? ''), 10);
  if (Number.isInteger(parsed) && parsed >= 1 && parsed <= 65535) {
    return parsed;
  }
  return fallback;
}

export const DATA_DIR = path.join(ROOT_DIR, 'data');
export const RESEARCH_LAB_DIR = path.join(DATA_DIR, 'research-lab');
export const CONTENT_DIR = path.join(ROOT_DIR, 'content');
export const PAGE_DIR = path.join(CONTENT_DIR, 'page');
export const REVIEW_DIR = path.join(CONTENT_DIR, 'review');
export const IMAGES_DIR = path.join(CONTENT_DIR, 'images');
export const INDEX_BLOCKS_DIR = path.join(CONTENT_DIR, 'index_blocks');
export const KEYWORD_DIR = path.join(CONTENT_DIR, 'keyword');
export const IMPORTS_DIR = path.join(CONTENT_DIR, 'raw', 'imports');

export const CACHE_DIR = path.join(ROOT_DIR, 'cache');
export const READER_CACHE_DIR = path.join(CACHE_DIR, 'reader');
export const STRUCTURE_CACHE_DIR = path.join(CACHE_DIR, 'structures');

export const PY_DIR = path.join(ROOT_DIR, 'py');
export const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
export const KATEX_DIST_DIR = path.join(ROOT_DIR, 'node_modules', 'katex', 'dist');

export const DB_PATHS = Object.freeze({
  molecules: path.join(DATA_DIR, 'molecules.sqlite3'),
  literature: path.join(DATA_DIR, 'literature.sqlite3'),
  desk8: path.join(RESEARCH_LAB_DIR, 'desk8.sqlite3')
});

export const MRTADF_PDF_FALLBACK =
  process.env.MRTADF_PDF_FALLBACK || dotEnv.MRTADF_PDF_FALLBACK || path.join(ROOT_DIR, 'local', 'MRTADF', 'PDFs');

export const PYTHON_BIN =
  process.env.CHEMWIKI_PYTHON || dotEnv.CHEMWIKI_PYTHON || (process.platform === 'win32' ? 'python' : 'python3');

export const HOST = process.env.HOST || dotEnv.HOST || '127.0.0.1';
export const PORT = resolvePort(process.env.PORT ?? dotEnv.PORT, 4630);

export const config = Object.freeze({
  ROOT_DIR,
  DATA_DIR,
  RESEARCH_LAB_DIR,
  CONTENT_DIR,
  PAGE_DIR,
  REVIEW_DIR,
  IMAGES_DIR,
  INDEX_BLOCKS_DIR,
  KEYWORD_DIR,
  IMPORTS_DIR,
  CACHE_DIR,
  READER_CACHE_DIR,
  STRUCTURE_CACHE_DIR,
  PY_DIR,
  PUBLIC_DIR,
  KATEX_DIST_DIR,
  DB_PATHS,
  MRTADF_PDF_FALLBACK,
  PYTHON_BIN,
  HOST,
  PORT
});

export default config;
