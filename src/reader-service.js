import crypto from 'node:crypto';
import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import { execFile } from 'node:child_process';
import {
  IMPORTS_DIR,
  MRTADF_PDF_FALLBACK,
  PY_DIR,
  PYTHON_BIN,
  READER_CACHE_DIR
} from './config.js';
import { getDirectory, getLiteratureCatalog, getSourceMap } from './data-loader.js';

const PAGE_RENDER_SCRIPT = path.join(PY_DIR, 'page_render.py');
const MAX_RENDER_CONCURRENCY = 3;
const MAX_META_CACHE = 400;

const MIME_TYPES = Object.freeze({
  '.pdf': 'application/pdf',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml; charset=utf-8',
  '.webp': 'image/webp',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.cif': 'text/plain; charset=utf-8',
  '.xyz': 'text/plain; charset=utf-8',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.html': 'text/html; charset=utf-8'
});

/** @type {Map<string, any>} */
const metaLru = new Map();
/** @type {Map<string, Promise<any>>} */
const inflightRenders = new Map();
/** @type {Array<() => void>} */
const waitQueue = [];
let activeRenders = 0;

/** @type {{ ref: any, byId: Map<string, any>, byPath: Map<string, any> } | null} */
let catalogLookupCache = null;

function getCatalogLookup() {
  const catalog = getLiteratureCatalog();
  if (catalogLookupCache && catalogLookupCache.ref === catalog) {
    return catalogLookupCache;
  }
  const byId = new Map();
  const byPath = new Map();
  for (const item of catalog?.files || []) {
    if (item?.id) byId.set(String(item.id), item);
    if (item?.path) byPath.set(String(item.path), item);
  }
  catalogLookupCache = { ref: catalog, byId, byPath };
  return catalogLookupCache;
}

function lruGet(key) {
  const hit = metaLru.get(key);
  if (!hit) return null;
  metaLru.delete(key);
  metaLru.set(key, hit);
  return hit;
}

function lruSet(key, val) {
  if (metaLru.has(key)) metaLru.delete(key);
  metaLru.set(key, val);
  while (metaLru.size > MAX_META_CACHE) {
    const oldest = metaLru.keys().next().value;
    if (oldest !== undefined) metaLru.delete(oldest);
    else break;
  }
}

function sanitizeAssetFilename(filename) {
  const raw = String(filename ?? '').trim();
  if (!raw || raw.includes('/') || raw.includes('\\') || raw.includes('..') || /[\x00-\x1f]/.test(raw)) {
    return null;
  }
  return path.basename(raw);
}

function isConfinedPath(candidateRealPath, rootRealPath) {
  const normCandidate = process.platform === 'win32' ? candidateRealPath.toLowerCase() : candidateRealPath;
  const normRoot = process.platform === 'win32' ? rootRealPath.toLowerCase() : rootRealPath;
  return normCandidate !== normRoot && normCandidate.startsWith(normRoot + path.sep);
}

async function resolveConfinedFile(rootDir, relativePath) {
  try {
    const rootReal = await fsp.realpath(rootDir);
    const candidate = path.resolve(rootReal, relativePath);
    const candidateReal = await fsp.realpath(candidate);
    if (!isConfinedPath(candidateReal, rootReal)) return null;
    const st = await fsp.stat(candidateReal);
    if (!st.isFile()) return null;
    return { realPath: candidateReal, size: st.size, mtimeMs: st.mtimeMs };
  } catch {
    return null;
  }
}

/**
 * Resolve an asset under content/raw/imports/(papers|topics|molecular-sources),
 * with strict read-only realpath-confined fallback to MRTADF_PDF_FALLBACK for cataloged PDFs.
 * @param {'papers' | 'topics' | 'molecular-sources'} folder
 * @param {string} filename
 */
export async function resolveImportAsset(folder, filename) {
  const allowedFolders = new Set(['papers', 'topics', 'molecular-sources']);
  const safeFolder = allowedFolders.has(folder) ? folder : 'papers';
  const safeName = sanitizeAssetFilename(filename);
  if (!safeName) return null;

  const localRoot = path.join(IMPORTS_DIR, safeFolder);
  const localFound = await resolveConfinedFile(localRoot, safeName);
  if (localFound) {
    return {
      ...localFound,
      fileName: safeName,
      folder: safeFolder,
      source: 'local',
      litItem: getCatalogLookup().byPath.get(safeName) || null
    };
  }

  // Fallback for papers PDFs: check cataloged literature.json path inside MRTADF_PDF_FALLBACK
  if (safeFolder === 'papers' && safeName.toLowerCase().endsWith('.pdf') && MRTADF_PDF_FALLBACK) {
    const lookup = getCatalogLookup();
    let litItem = lookup.byPath.get(safeName) || null;
    if (!litItem) {
      // Check if safeName is an alias slug.pdf mapped via source-map.json
      const slug = safeName.replace(/\.pdf$/i, '');
      const src = getSourceMap()?.[slug];
      if (src?.original_name) {
        litItem = lookup.byPath.get(src.original_name) || { path: src.original_name };
      }
    }
    if (litItem?.path) {
      const fbFound = await resolveConfinedFile(MRTADF_PDF_FALLBACK, litItem.path);
      if (fbFound) {
        return {
          ...fbFound,
          fileName: safeName,
          folder: safeFolder,
          source: 'fallback',
          litItem
        };
      }
    }
  }

  return null;
}

/**
 * Resolve a PDF target from either ?id=<literature_id> or ?file=<filename>&folder=<papers|topics>.
 */
export async function resolveReaderTarget({ id = '', file = '', folder = 'papers' } = {}) {
  const lookup = getCatalogLookup();
  let litItem = null;
  if (id) {
    litItem = lookup.byId.get(String(id).trim()) || null;
    if (litItem?.path) {
      // First check if source-map maps this original_name to a local slug.pdf
      const sourceMap = getSourceMap();
      for (const [slug, src] of Object.entries(sourceMap || {})) {
        if (src?.original_name === litItem.path && src?.file) {
          const found = await resolveImportAsset('papers', src.file);
          if (found) return { ...found, litItem, matchedSlug: slug };
        }
      }
      // Otherwise check local imports/papers/<litItem.path> or fallback
      const localDirect = await resolveImportAsset('papers', path.basename(litItem.path));
      if (localDirect) return { ...localDirect, litItem };
      if (MRTADF_PDF_FALLBACK) {
        const fbFound = await resolveConfinedFile(MRTADF_PDF_FALLBACK, litItem.path);
        if (fbFound) {
          return {
            ...fbFound,
            fileName: path.basename(litItem.path),
            folder: 'papers',
            source: 'fallback',
            litItem,
            litId: litItem.id
          };
        }
      }
    }
  }

  const cleanFile = String(file || '').trim();
  if (!cleanFile) return null;

  const safeFolder = folder === 'topics' ? 'topics' : 'papers';
  const primary = await resolveImportAsset(safeFolder, cleanFile);
  if (primary) return primary;

  // Cross-folder convenience fallback (topics <-> papers)
  const altFolder = safeFolder === 'topics' ? 'papers' : 'topics';
  const secondary = await resolveImportAsset(altFolder, cleanFile);
  if (secondary) return secondary;

  // Check if directory.json knows a folder for slug.pdf
  const slug = cleanFile.replace(/\.pdf$/i, '');
  const entry = getDirectory().bySlug.get(slug);
  if (entry?.pdf && entry.pdf !== cleanFile) {
    const byDir = await resolveImportAsset(safeFolder, entry.pdf);
    if (byDir) return byDir;
  }

  return null;
}

function acquireRenderSlot() {
  if (activeRenders < MAX_RENDER_CONCURRENCY) {
    activeRenders++;
    return Promise.resolve();
  }
  return new Promise((resolve) => {
    waitQueue.push(() => {
      activeRenders++;
      resolve();
    });
  });
}

function releaseRenderSlot() {
  activeRenders = Math.max(0, activeRenders - 1);
  const next = waitQueue.shift();
  if (next) next();
}

function runPageRender(pdfRealPath, pageNum, outJpgPath, dpi) {
  return new Promise((resolve, reject) => {
    execFile(
      PYTHON_BIN,
      [
        PAGE_RENDER_SCRIPT,
        '--pdf',
        pdfRealPath,
        '--page',
        String(pageNum),
        '--out',
        outJpgPath,
        '--dpi',
        String(dpi),
        '--cache-root',
        READER_CACHE_DIR
      ],
      { windowsHide: true, timeout: 45000, maxBuffer: 4 * 1024 * 1024 },
      (err, stdout, stderr) => {
        let parsed = null;
        try {
          parsed = stdout ? JSON.parse(stdout) : null;
        } catch {
          parsed = null;
        }
        if (parsed && typeof parsed === 'object') {
          if (parsed.error) {
            const e = new Error(parsed.error);
            e.renderResult = parsed;
            reject(e);
            return;
          }
          resolve(parsed);
          return;
        }
        if (err) {
          reject(new Error(stderr?.trim() || err.message));
          return;
        }
        reject(new Error('Empty response from page_render.py'));
      }
    );
  });
}

/**
 * Render (or retrieve from cache) a PDF page at 300 DPI + extract text.
 */
export async function renderReaderPage({ file = '', folder = 'papers', id = '', page = 1, dpi = 300 } = {}) {
  const target = await resolveReaderTarget({ id, file, folder });
  if (!target) {
    return { error: 'PDF 未随仓库分发，请先配置本地原文。', status: 404 };
  }

  const pageNum = Math.max(1, Number.parseInt(String(page ?? '1'), 10) || 1);
  const rawDpi = Number.parseInt(String(dpi ?? '300'), 10);
  // Whitelist discrete DPI steps to prevent cache/reader disk-cache spamming via arbitrary dpi query params
  const clampedDpi = rawDpi === 150 ? 150 : 300;

  const docHash = crypto
    .createHash('sha1')
    .update(`${target.realPath}|${target.size}|${target.mtimeMs}`)
    .digest('hex')
    .slice(0, 16);

  const lruKey = `${docHash}:p${pageNum}:d${clampedDpi}`;
  const cachedMem = lruGet(lruKey);
  if (cachedMem && fs.existsSync(cachedMem.imagePath)) {
    return {
      ...cachedMem,
      file: target.fileName,
      folder: target.folder,
      litId: target.litItem?.id || id || ''
    };
  }

  const docCacheDir = path.join(READER_CACHE_DIR, docHash);
  const jpgPath = path.join(docCacheDir, `p${pageNum}_d${clampedDpi}.jpg`);
  const metaPath = path.join(docCacheDir, `p${pageNum}_d${clampedDpi}.meta.json`);

  // Check disk cache
  if (fs.existsSync(jpgPath) && fs.existsSync(metaPath)) {
    try {
      const diskMeta = JSON.parse(await fsp.readFile(metaPath, 'utf8'));
      const entry = {
        page: pageNum,
        total: diskMeta.total,
        width: diskMeta.width,
        height: diskMeta.height,
        text: diskMeta.text || '',
        imagePath: jpgPath
      };
      lruSet(lruKey, entry);
      return {
        ...entry,
        file: target.fileName,
        folder: target.folder,
        litId: target.litItem?.id || id || ''
      };
    } catch {
      // Re-render if sidecar is corrupt
    }
  }

  // Deduplicate concurrent renders for identical page
  if (inflightRenders.has(lruKey)) {
    const shared = await inflightRenders.get(lruKey);
    return {
      ...shared,
      file: target.fileName,
      folder: target.folder,
      litId: target.litItem?.id || id || ''
    };
  }

  const renderPromise = (async () => {
    await acquireRenderSlot();
    try {
      await fsp.mkdir(docCacheDir, { recursive: true });
      const res = await runPageRender(target.realPath, pageNum, jpgPath, clampedDpi);
      const entry = {
        page: res.page,
        total: res.total,
        width: res.width,
        height: res.height,
        text: res.text || '',
        imagePath: jpgPath
      };
      // Store lightweight metadata sidecar inside cache/reader/<docHash>/
      try {
        await fsp.writeFile(
          metaPath,
          JSON.stringify({ total: entry.total, width: entry.width, height: entry.height, text: entry.text }),
          'utf8'
        );
      } catch {
        // Non-fatal
      }
      lruSet(lruKey, entry);
      return entry;
    } finally {
      releaseRenderSlot();
      inflightRenders.delete(lruKey);
    }
  })();

  inflightRenders.set(lruKey, renderPromise);
  try {
    const done = await renderPromise;
    return {
      ...done,
      file: target.fileName,
      folder: target.folder,
      litId: target.litItem?.id || id || ''
    };
  } catch (err) {
    if (err.message === 'page_out_of_range' && err.renderResult) {
      return {
        error: 'page_out_of_range',
        status: 400,
        page: pageNum,
        total: err.renderResult.total || 0,
        file: target.fileName,
        folder: target.folder
      };
    }
    throw err;
  }
}

export function getMimeType(filePath) {
  const ext = path.extname(String(filePath)).toLowerCase();
  return MIME_TYPES[ext] || 'application/octet-stream';
}

/**
 * Stream a local file with HTTP 206 Partial Content byte-range & HEAD support.
 */
export async function streamFileWithRanges(req, res, filePath, { cacheControl = 'public, max-age=3600' } = {}) {
  const st = await fsp.stat(filePath);
  if (!st.isFile()) {
    res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ error: 'not_found' }));
    return;
  }

  const size = st.size;
  const contentType = getMimeType(filePath);
  const baseHeaders = {
    'Content-Type': contentType,
    'Accept-Ranges': 'bytes',
    'Cache-Control': cacheControl,
    'X-Content-Type-Options': 'nosniff'
  };

  const rangeHeader = req.headers.range;
  if (rangeHeader && /^bytes=/i.test(rangeHeader)) {
    const spec = rangeHeader.replace(/^bytes=/i, '').split(',')[0].trim();
    const dashIdx = spec.indexOf('-');
    if (dashIdx !== -1) {
      const startStr = spec.slice(0, dashIdx).trim();
      const endStr = spec.slice(dashIdx + 1).trim();
      let start;
      let end;
      if (startStr === '') {
        const suffixLen = Number.parseInt(endStr, 10);
        if (!Number.isFinite(suffixLen) || suffixLen <= 0) {
          res.writeHead(416, { 'Content-Range': `bytes */${size}` });
          res.end();
          return;
        }
        start = Math.max(0, size - suffixLen);
        end = size - 1;
      } else {
        start = Number.parseInt(startStr, 10);
        end = endStr === '' ? size - 1 : Number.parseInt(endStr, 10);
      }

      if (!Number.isFinite(start) || !Number.isFinite(end) || start < 0 || start > end || start >= size) {
        res.writeHead(416, { 'Content-Range': `bytes */${size}` });
        res.end();
        return;
      }
      end = Math.min(end, size - 1);
      const chunkLength = end - start + 1;

      res.writeHead(206, {
        ...baseHeaders,
        'Content-Range': `bytes ${start}-${end}/${size}`,
        'Content-Length': String(chunkLength)
      });
      if (req.method === 'HEAD') {
        res.end();
        return;
      }
      const stream = fs.createReadStream(filePath, { start, end });
      stream.on('error', () => {
        if (!res.headersSent) res.writeHead(500);
        res.end();
      });
      stream.pipe(res);
      return;
    }
  }

  res.writeHead(200, {
    ...baseHeaders,
    'Content-Length': String(size)
  });
  if (req.method === 'HEAD') {
    res.end();
    return;
  }
  const stream = fs.createReadStream(filePath);
  stream.on('error', () => {
    if (!res.headersSent) res.writeHead(500);
    res.end();
  });
  stream.pipe(res);
}
