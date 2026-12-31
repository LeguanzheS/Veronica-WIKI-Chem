import fs from 'node:fs';
import fsp from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import {
  HOST,
  IMAGES_DIR,
  KATEX_DIST_DIR,
  PORT,
  PUBLIC_DIR
} from './config.js';
import {
  canonicalArticlePath,
  getDirectory,
  getLiteratureCatalog,
  getSourceMap
} from './data-loader.js';
import { closeAllDbs, queryOne } from './db.js';
import { getDeskRecords, getDeskRecipes, getDeskTotals } from './desk-service.js';
import {
  getDiscoverMmp,
  getDiscoverOverview,
  getDiscoverPareto,
  getDiscoverWhitespace
} from './discover-service.js';
import { getArticleAuditPayload, renderArticleMarkdown } from './markdown-renderer.js';
import {
  closeChemWorker,
  exportMoleculeCurvesCsv,
  getCurvesOverview,
  getMoleculeCurves,
  getMoleculeDetail,
  getMoleculeRecords,
  getMoleculeStructureSvg,
  getPaperMoleculesGrouped,
  searchMolecules
} from './molecule-service.js';
import {
  renderReaderPage as renderReaderPageData,
  resolveImportAsset,
  streamFileWithRanges
} from './reader-service.js';
import {
  getArticleDataAttribution,
  getArticleNavboxes,
  getArticleRelations
} from './relations-service.js';
import {
  getHoverPreviewForArticle,
  getHoverPreviewForMolecule,
  unifiedSearch
} from './search-service.js';

import { renderArticlePage } from './views/article.js';
import { renderDeskPage } from './views/desk.js';
import { renderHomePage, renderSearchPage } from './views/home.js';
import { escapeHtml, renderLayout } from './views/layout.js';
import { renderMoleculeDetailPage, renderMoleculesIndexPage } from './views/molecule.js';
import { renderReaderPage } from './views/reader.js';

let discoverViewLoader = null;
async function loadDiscoverView() {
  if (!discoverViewLoader) {
    discoverViewLoader = import('./views/discover.js').catch((err) => {
      discoverViewLoader = null;
      throw err;
    });
  }
  return discoverViewLoader;
}

function sendHtml(res, status, html) {
  res.writeHead(status, {
    'Content-Type': 'text/html; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff'
  });
  res.end(html);
}

function sendJson(res, status, obj) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff'
  });
  res.end(JSON.stringify(obj));
}

function sendNotFound(res, message = '未找到请求的页面或资源') {
  const bodyHtml = `
  <section class="wiki-card" style="max-width:640px; margin:40px auto; text-align:center;">
    <h1 style="margin:0 0 8px; font-size:1.5rem;">404 · 页面未找到</h1>
    <p style="color:var(--ink-muted);">${escapeHtml(message)}</p>
    <div style="margin-top:16px; display:flex; justify-content:center; gap:10px;">
      <a href="/" class="btn btn-primary">返回首页</a>
      <a href="/desk" class="btn">研究检索台</a>
      <a href="/molecules" class="btn">分子库</a>
    </div>
  </section>`;
  sendHtml(res, 404, renderLayout({ title: '404 未找到', bodyHtml }));
}

function safeDecode(str) {
  try {
    return decodeURIComponent(str);
  } catch {
    return str;
  }
}

function isConfined(candidate, root) {
  const c = process.platform === 'win32' ? candidate.toLowerCase() : candidate;
  const r = process.platform === 'win32' ? root.toLowerCase() : root;
  return c !== r && c.startsWith(r + path.sep);
}

async function serveStaticFromRoot(req, res, rootDir, relSegments) {
  try {
    const rootReal = await fsp.realpath(rootDir);
    const cleaned = relSegments
      .map((s) => safeDecode(s))
      .filter((s) => s && s !== '.' && s !== '..' && !s.includes('\\') && !s.includes('\0'));
    if (!cleaned.length) {
      sendJson(res, 404, { error: 'not_found' });
      return;
    }
    const candidate = path.resolve(rootReal, ...cleaned);
    const real = await fsp.realpath(candidate);
    if (!isConfined(real, rootReal)) {
      sendJson(res, 403, { error: 'forbidden' });
      return;
    }
    await streamFileWithRanges(req, res, real);
  } catch {
    sendJson(res, 404, { error: 'not_found' });
  }
}

// ============================================================================
// Home Page Data Builder
// ============================================================================

let homeStaticCache = null;

function buildHomeData() {
  if (homeStaticCache) return homeStaticCache;

  const { entries, bySlug, categoryMap } = getDirectory();
  const counts = { paper: 0, topic: 0, concept: 0, data: 0 };
  for (const e of entries) {
    if (Object.hasOwn(counts, e.category)) counts[e.category]++;
  }

  const molTotal = queryOne('molecules', 'SELECT COUNT(*) AS c FROM molecules')?.c || 338035;
  const curveTotal = queryOne('desk8', 'SELECT COUNT(*) AS c FROM curve')?.c || 609;
  const deskTotals = getDeskTotals();

  const stats = {
    papers: counts.paper,
    topics: counts.topic,
    concepts: counts.concept,
    dataPages: counts.data,
    molecules: molTotal,
    curves: curveTotal,
    records: deskTotals.records,
    recipes: deskTotals.recipes
  };

  const hotScaffolds = [
    {
      id: 'LIB-A501B12F12E27B46',
      name: 'DABNA-1',
      subtitle: '中性核图母体 · Hatakeyama 2016',
      slug: 'hatakeyama-2016',
      identityStatus: 'source_figure_checked',
      tags: ['深蓝 MR-TADF', 'FWHM 28 nm', '电子页 3 Scheme 1']
    },
    {
      id: 'LIB-5512FEB79E823C50',
      name: 'DABNA-2',
      subtitle: 'EQE 20.2% (3.2 cd/m²) / 13.4% (100 cd/m²)',
      slug: 'hatakeyama-2016',
      identityStatus: 'source_figure_checked',
      tags: ['蓝光 MR-TADF', '1 wt% / 5 wt% mCBP']
    },
    {
      id: 'LIB-825A000A545C13BC',
      name: 'ν-DABNA',
      subtitle: '双硼超窄带蓝光终端 · 多文献敏化对照',
      slug: 'vdabna-research-map',
      identityStatus: 'source_figure_checked',
      tags: ['BT.2020 蓝光', '超荧光终端', 'ν/v/nu 归一化']
    },
    {
      id: 'LIB-8BFA31DD6208598A',
      name: 'DiKTa / QAO',
      subtitle: '双羰基刚性骨架母核',
      slug: 'dikta-materials',
      identityStatus: 'source_figure_checked',
      tags: ['羰基-氮体系', '高稳定性骨架']
    },
    {
      id: 'LIB-A878D9965E6B30F5',
      name: '5Cz-BN',
      subtitle: 'An 2025 · 10 wt% LT70=735h vs HF-2 LT70=1,150h',
      slug: 'an-2025-5cz-bn',
      identityStatus: 'valid',
      tags: ['双向候选 WIKI-706F', '抗浓度猝灭']
    },
    {
      id: 'LIB-5BCFBFADA7F968B5',
      name: 'tCzphB-Ph',
      subtitle: '多重锁定绿光 · 含 15 条光谱与衰减曲线',
      slug: 'liu-2022-multilock-green',
      identityStatus: 'source_figure_checked',
      tags: ['绿光 BT.2020', '重复曲线出处标注']
    },
    {
      id: 'LIB-9A118178D37F4C34',
      name: 'BNSeSe',
      subtitle: '含硒重原子快 RISC · 14 条光谱/器件曲线',
      slug: 'hu-2022-bnsese-preprint',
      identityStatus: 'valid',
      tags: ['含硒 MR-TADF', '曲线条件拆分']
    },
    {
      id: 'LIB-F4E4A98FFE6A5706',
      name: 'BpIC-DPA',
      subtitle: '正文提及候选 · 跨 DOI 来源提醒',
      slug: 'bpic-2024-green-sensitized-architectures',
      identityStatus: 'valid',
      tags: ['BpIC 绿光对照', '正文候选关联']
    }
  ].map((s) => ({
    ...s,
    route: canonicalArticlePath(s.slug, categoryMap),
    svgUrl: `/api/molecules/${encodeURIComponent(s.id)}/structure.svg`
  }));

  const reviewQueue = {
    conflictCount: 16,
    sameNamePapersCount: 26,
    sameNameGroupsCount: 33,
    duplicateCurvesCount: 3,
    priorityReviewCount: 97,
    items: [
      {
        severity: 'conflict',
        title: 'P0 电荷冲突隔离：DABNA-1 (LIB-926C264D70B606CB)',
        summary: 'Firefly 源 −1 阴离子冲突条目已在 hatakeyama-2016 页面与聚合统计中显式标红隔离，中性核图母体 LIB-A501B12F12E27B46 置顶展示。',
        href: '/papers/hatakeyama-2016',
        actionLabel: '查看 Hatakeyama 2016 隔离效果'
      },
      {
        severity: 'amber',
        title: 'P1 双向候选关联：5Cz-BN (LIB-A878D9965E6B30F5 ↔ WIKI-706FC3480D34A8684311)',
        summary: '可从分子页与论文页双向跳转 An 2025 的 24 条器件记录及 Table 1 原页 #page=5 核验，不盲目合并。',
        href: '/molecules/LIB-A878D9965E6B30F5',
        actionLabel: '查看 5Cz-BN 双向候选'
      },
      {
        severity: 'amber',
        title: 'P1 正文提及候选：BpIC-DPA / BpIC-Cz (BpIC 2024)',
        summary: '论文页展示正文名称候选并标注库内数值来自其他 DOI（10.1016/j.cclet.2025.111967），绝不误归本篇实测。',
        href: '/papers/bpic-2024-green-sensitized-architectures',
        actionLabel: '查看 BpIC 2024 候选'
      },
      {
        severity: 'amber',
        title: 'P1 重复光谱曲线标注：tCzphB-Ph / tCzphB-Fl / BNSeSe',
        summary: '3 组逐点一致曲线保留全部出处，醒目标注“数值相同，来自两处图表”，并支持按来源与去重分组 CSV 导出。',
        href: '/molecules/LIB-5BCFBFADA7F968B5',
        actionLabel: '查看 tCzphB-Ph 光谱曲线'
      }
    ]
  };

  const featuredTopicSlugs = [
    'vdabna-research-map',
    'oled-stability',
    'oled-rank-reversal',
    'dabna',
    'dikta-materials',
    'dabna-data',
    'literature',
    'paper-network'
  ];
  const recentTopics = featuredTopicSlugs
    .map((slug) => bySlug.get(slug))
    .filter(Boolean)
    .map((e) => ({
      slug: e.slug,
      title: e.title,
      description: e.description || '',
      category: e.category,
      route: canonicalArticlePath(e.slug, categoryMap)
    }));

  homeStaticCache = { stats, hotScaffolds, reviewQueue, recentTopics };
  return homeStaticCache;
}

// ============================================================================
// Article Metadata Extractor
// ============================================================================

function parseArticleMetadata(slug, dirEntry, rendered) {
  const sourceMap = getSourceMap();
  const src = sourceMap?.[slug] || null;
  const catalog = getLiteratureCatalog();
  const litFile = src?.original_name
    ? catalog?.files?.find((f) => f.path === src.original_name)
    : null;

  const pageCount =
    src?.pdf_pages ||
    litFile?.pages ||
    (() => {
      const row = rendered.infoboxRows?.find((r) => r.label.includes('篇幅'));
      const m = row?.valueText?.match(/(\d+)\s*页/);
      return m ? Number(m[1]) : null;
    })();

  // Extract year from slug or sources text (e.g. `hatakeyama-2016`, `(2025)`)
  let year = '';
  const slugYear = slug.match(/-(19\d\d|20\d\d)(?:-|$)/)?.[1];
  if (slugYear) year = slugYear;
  else {
    const srcYear = rendered.sourcesHtml?.match(/[（(](20\d\d)[)）]/)?.[1];
    if (srcYear) year = srcYear;
  }

  // Extract journal name from first citation italic tag in sourcesHtml and decode HTML entities
  let journal = '';
  const emMatch = rendered.sourcesHtml?.match(/<em>([^<]{3,80})<\/em>/i);
  if (emMatch) {
    journal = emMatch[1]
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .trim();
  }

  const cat = dirEntry?.category || 'paper';
  const pdfFolder = cat === 'topic' || cat === 'concept' || cat === 'data' ? 'topics' : 'papers';
  const pdf = dirEntry?.pdf || src?.file || '';

  return {
    slug,
    category: cat,
    title: dirEntry?.title || rendered.frontmatter?.title || slug,
    description: dirEntry?.description || '',
    doi: dirEntry?.doi || src?.doi || '',
    pdf,
    pdfFolder,
    journal,
    year,
    pageCount,
    aliases: Array.isArray(rendered.frontmatter?.aliases) ? rendered.frontmatter.aliases : [],
    keywords: Array.isArray(rendered.frontmatter?.keywords) ? rendered.frontmatter.keywords : [],
    canonicalPath: canonicalArticlePath(slug)
  };
}

// ============================================================================
// HTTP Request Router
// ============================================================================

async function handleRequest(req, res) {
  const url = new URL(req.url || '/', `http://${req.headers.host || `${HOST}:${PORT}`}`);
  const pathname = url.pathname;
  const method = req.method || 'GET';

  if (method !== 'GET' && method !== 'HEAD') {
    sendJson(res, 405, { error: 'method_not_allowed' });
    return;
  }

  // Healthcheck
  if (pathname === '/health') {
    sendJson(res, 200, { ok: true, port: PORT });
    return;
  }

  // --------------------------------------------------------------------------
  // Static Assets & Byte-Range PDF Streaming
  // --------------------------------------------------------------------------
  if (pathname.startsWith('/public/')) {
    const rel = pathname.slice('/public/'.length).split('/');
    await serveStaticFromRoot(req, res, PUBLIC_DIR, rel);
    return;
  }

  if (pathname.startsWith('/assets/katex/')) {
    const rel = pathname.slice('/assets/katex/'.length).split('/');
    await serveStaticFromRoot(req, res, KATEX_DIST_DIR, rel);
    return;
  }

  if (pathname.startsWith('/assets/images/')) {
    const rel = pathname.slice('/assets/images/'.length).split('/');
    await serveStaticFromRoot(req, res, IMAGES_DIR, rel);
    return;
  }

  const assetImportMatch = pathname.match(/^\/assets\/(papers|topics|molecular-sources)\/([^/]+)$/);
  if (assetImportMatch) {
    const folder = assetImportMatch[1];
    const fileName = safeDecode(assetImportMatch[2]);
    const resolved = await resolveImportAsset(folder, fileName);
    if (!resolved) {
      sendJson(res, 404, { error: 'asset_not_found' });
      return;
    }
    await streamFileWithRanges(req, res, resolved.realPath);
    return;
  }

  // --------------------------------------------------------------------------
  // JSON & SVG & CSV API Endpoints
  // --------------------------------------------------------------------------
  if (pathname === '/api/search') {
    const q = url.searchParams.get('q') || '';
    const limit = url.searchParams.get('limit') || '20';
    const offset = url.searchParams.get('offset') || '0';
    const result = unifiedSearch({ query: q, limit, offset });
    sendJson(res, 200, result);
    return;
  }

  // Must check /api/preview/molecule/:id before /api/preview/:slug
  const previewMolMatch = pathname.match(/^\/api\/preview\/molecule\/([^/]+)$/);
  if (previewMolMatch) {
    const id = safeDecode(previewMolMatch[1]);
    const preview = await getHoverPreviewForMolecule(id);
    if (!preview) {
      sendJson(res, 404, { error: 'molecule_not_found' });
      return;
    }
    sendJson(res, 200, preview);
    return;
  }

  const previewArtMatch = pathname.match(/^\/api\/preview\/([^/]+)$/);
  if (previewArtMatch) {
    const slug = safeDecode(previewArtMatch[1]);
    const preview = getHoverPreviewForArticle(slug);
    if (!preview) {
      sendJson(res, 404, { error: 'article_not_found' });
      return;
    }
    sendJson(res, 200, preview);
    return;
  }

  if (pathname === '/api/molecules') {
    const params = Object.fromEntries(url.searchParams.entries());
    sendJson(res, 200, searchMolecules(params));
    return;
  }

  const molSvgMatch = pathname.match(/^\/api\/molecules\/([^/]+)\/structure\.svg$/);
  if (molSvgMatch) {
    const id = safeDecode(molSvgMatch[1]);
    const rawW = Number.parseInt(url.searchParams.get('w') || '720', 10) || 720;
    // Snap dimensions to discrete preset steps to bound cache/structures disk cache
    let width = 720;
    let height = 420;
    if (rawW <= 480) {
      width = 360;
      height = 210;
    } else if (rawW >= 960) {
      width = 1080;
      height = 630;
    }
    const svg = await getMoleculeStructureSvg(id, { width, height });
    if (!svg) {
      sendJson(res, 404, { error: 'structure_unavailable', id });
      return;
    }
    res.writeHead(200, {
      'Content-Type': 'image/svg+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=86400',
      'X-Content-Type-Options': 'nosniff'
    });
    res.end(svg);
    return;
  }

  const molRecordsMatch = pathname.match(/^\/api\/molecules\/([^/]+)\/records$/);
  if (molRecordsMatch) {
    const id = safeDecode(molRecordsMatch[1]);
    const params = Object.fromEntries(url.searchParams.entries());
    sendJson(res, 200, getMoleculeRecords(id, params));
    return;
  }

  const molCurvesExportMatch = pathname.match(/^\/api\/molecules\/([^/]+)\/curves\/export$/);
  if (molCurvesExportMatch) {
    const id = safeDecode(molCurvesExportMatch[1]);
    const mode = url.searchParams.get('mode') === 'deduplicated' ? 'deduplicated' : 'by_source';
    const csv = exportMoleculeCurvesCsv(id, mode);
    const safeFile = id.replace(/[^A-Za-z0-9_-]+/g, '_');
    res.writeHead(200, {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="${safeFile}_curves_${mode}.csv"`,
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff'
    });
    res.end(csv);
    return;
  }

  const molCurvesMatch = pathname.match(/^\/api\/molecules\/([^/]+)\/curves$/);
  if (molCurvesMatch) {
    const id = safeDecode(molCurvesMatch[1]);
    const summary = url.searchParams.get('summary') === '1';
    sendJson(res, 200, getMoleculeCurves(id, { summary }));
    return;
  }

  const molDetailMatch = pathname.match(/^\/api\/molecules\/([^/]+)$/);
  if (molDetailMatch) {
    const id = safeDecode(molDetailMatch[1]);
    const detail = await getMoleculeDetail(id);
    if (!detail) {
      sendJson(res, 404, { error: 'molecule_not_found' });
      return;
    }
    const curvesSummary = getMoleculeCurves(detail.id, { summary: true });
    detail.counts.duplicate_curve_groups = curvesSummary.duplicateGroupCount;
    sendJson(res, 200, detail);
    return;
  }

  if (pathname === '/api/desk/recipes') {
    const params = Object.fromEntries(url.searchParams.entries());
    sendJson(res, 200, getDeskRecipes(params));
    return;
  }

  if (pathname === '/api/desk/records') {
    const params = Object.fromEntries(url.searchParams.entries());
    sendJson(res, 200, getDeskRecords(params));
    return;
  }

  if (pathname === '/api/discover/overview') {
    sendJson(res, 200, getDiscoverOverview());
    return;
  }

  if (pathname === '/api/discover/pareto') {
    const band = url.searchParams.get('band') || 'all';
    sendJson(res, 200, getDiscoverPareto(band));
    return;
  }

  if (pathname === '/api/discover/mmp') {
    sendJson(res, 200, getDiscoverMmp());
    return;
  }

  if (pathname === '/api/discover/whitespace') {
    sendJson(res, 200, getDiscoverWhitespace());
    return;
  }

  if (pathname === '/api/reader/page') {
    const file = url.searchParams.get('file') || '';
    const folder = url.searchParams.get('folder') || 'papers';
    const id = url.searchParams.get('id') || '';
    const page = url.searchParams.get('page') || '1';
    const dpi = url.searchParams.get('dpi') || '300';

    const result = await renderReaderPageData({ file, folder, id, page, dpi });
    if (result.error) {
      sendJson(res, result.status || 404, result);
      return;
    }
    const safeFile = result.file;
    const safeFolder = result.folder;
    sendJson(res, 200, {
      file: safeFile,
      folder: safeFolder,
      litId: result.litId || '',
      page: result.page,
      total: result.total,
      width: result.width,
      height: result.height,
      text: result.text,
      image_url: `/api/reader/image?file=${encodeURIComponent(safeFile)}&folder=${encodeURIComponent(safeFolder)}&page=${result.page}&dpi=${dpi}`,
      pdf_url: `/assets/${encodeURIComponent(safeFolder)}/${encodeURIComponent(safeFile)}#page=${result.page}`
    });
    return;
  }

  if (pathname === '/api/reader/image') {
    const file = url.searchParams.get('file') || '';
    const folder = url.searchParams.get('folder') || 'papers';
    const id = url.searchParams.get('id') || '';
    const page = url.searchParams.get('page') || '1';
    const dpi = url.searchParams.get('dpi') || '300';

    const result = await renderReaderPageData({ file, folder, id, page, dpi });
    if (result.error || !result.imagePath) {
      sendJson(res, result.status || 404, { error: result.error || 'render_failed' });
      return;
    }
    await streamFileWithRanges(req, res, result.imagePath, { cacheControl: 'public, max-age=86400' });
    return;
  }

  const auditMatch = pathname.match(/^\/api\/article\/([^/]+)\/audit$/);
  if (auditMatch) {
    const slug = safeDecode(auditMatch[1]);
    sendJson(res, 200, getArticleAuditPayload(slug));
    return;
  }

  // --------------------------------------------------------------------------
  // HTML Page Routes
  // --------------------------------------------------------------------------
  if (pathname === '/') {
    const homeData = buildHomeData();
    sendHtml(res, 200, renderHomePage(homeData));
    return;
  }

  if (pathname === '/search') {
    const q = url.searchParams.get('q') || '';
    const searchResult = unifiedSearch({ query: q, limit: 25, offset: 0 });
    sendHtml(res, 200, renderSearchPage({ searchResult }));
    return;
  }

  const articleMatch = pathname.match(/^\/(papers|topics)\/([^/]+)$/);
  if (articleMatch) {
    const routePrefix = articleMatch[1];
    const slug = safeDecode(articleMatch[2]).replace(/\.md$/i, '');
    const { bySlug, categoryMap } = getDirectory();
    const dirEntry = bySlug.get(slug) || null;
    const cat = dirEntry?.category || 'paper';
    const expectedPrefix =
      cat === 'topic' || cat === 'concept' || cat === 'data' ? 'topics' : 'papers';

    if (dirEntry && routePrefix !== expectedPrefix) {
      const target = canonicalArticlePath(slug, categoryMap) + (url.search || '');
      res.writeHead(302, { Location: target });
      res.end();
      return;
    }

    const rendered = renderArticleMarkdown(slug);
    if (!rendered) {
      sendNotFound(res, `词条 "${slug}" 不存在。`);
      return;
    }

    const article = parseArticleMetadata(slug, dirEntry, rendered);
    const attribution = getArticleDataAttribution(slug);
    article.isShizu2022 = slug === 'shizu-2022';
    if (attribution?.notice) {
      article.attributionNotice = attribution.notice;
    }

    const molecules = await getPaperMoleculesGrouped(slug);
    const relations = getArticleRelations(slug);
    const navboxes = getArticleNavboxes(slug);
    const auditFull = getArticleAuditPayload(slug);
    const auditMeta = {
      slug,
      revisionCount: auditFull.revisionCount,
      latestSha256: auditFull.latestSha256
    };

    sendHtml(
      res,
      200,
      renderArticlePage({
        article,
        rendered,
        molecules,
        relations,
        navboxes,
        auditMeta,
        directoryEntry: dirEntry
      })
    );
    return;
  }

  if (pathname === '/molecules') {
    const params = Object.fromEntries(url.searchParams.entries());
    const filters = {
      q: params.q || '',
      scope: params.scope || (params.q ? 'all' : 'mr'),
      identity: params.identity || '',
      metric: params.metric || '',
      unit: params.unit || '',
      min: params.min || '',
      max: params.max || '',
      kind_category: params.kind_category || '',
      curve_type: params.curve_type || '',
      paper: params.paper || '',
      page: Number.parseInt(params.page || '1', 10) || 1
    };
    const result = searchMolecules({ ...filters, limit: 24 });
    sendHtml(res, 200, renderMoleculesIndexPage({ query: filters.q, filters, result }));
    return;
  }

  const molPageMatch = pathname.match(/^\/molecules\/([^/]+)$/);
  if (molPageMatch) {
    const id = safeDecode(molPageMatch[1]);
    const detail = await getMoleculeDetail(id);
    if (!detail) {
      sendNotFound(res, `分子条目 "${id}" 不存在。`);
      return;
    }
    const records = getMoleculeRecords(detail.id, { limit: 200 });
    const curvesSummary = getMoleculeCurves(detail.id, { summary: true });
    detail.counts.duplicate_curve_groups = curvesSummary.duplicateGroupCount;

    sendHtml(
      res,
      200,
      renderMoleculeDetailPage({
        detail,
        records,
        curvesSummary
      })
    );
    return;
  }

  if (pathname === '/discover') {
    const { renderDiscoverPage } = await loadDiscoverView();
    const overview = getDiscoverOverview();
    const pareto = getDiscoverPareto('all');
    const mmp = getDiscoverMmp();
    const whitespace = getDiscoverWhitespace();
    sendHtml(res, 200, renderDiscoverPage({ overview, pareto, mmp, whitespace }));
    return;
  }

  if (pathname === '/desk') {
    const params = Object.fromEntries(url.searchParams.entries());
    const initialTab = params.tab || 'recipes';
    const filters = {
      q: params.q || '',
      page: params.page || '',
      mid: params.mid || '',
      state: params.state || '',
      arch: params.arch || '',
      lt_basis: params.lt_basis || '',
      lum_basis: params.lum_basis || '',
      metric: params.metric || '',
      unit: params.unit || '',
      min: params.min ?? '',
      max: params.max ?? ''
    };
    const recipesResult = getDeskRecipes({ ...filters, limit: 50, offset: 0 });
    const recordsResult = getDeskRecords({ ...filters, limit: 50, offset: 0 });
    const overview = getCurvesOverview();

    sendHtml(
      res,
      200,
      renderDeskPage({
        initialTab,
        filters,
        recipesResult,
        recordsResult,
        overview
      })
    );
    return;
  }

  if (pathname === '/reader') {
    const file = url.searchParams.get('file') || '';
    const folder = url.searchParams.get('folder') || 'papers';
    const id = url.searchParams.get('id') || '';
    const page = Number.parseInt(url.searchParams.get('page') || '1', 10) || 1;
    const fromSlug = url.searchParams.get('from') || '';
    const initialMode = url.searchParams.get('mode') === 'pdf' ? 'pdf' : 'image';

    if (!file && !id) {
      sendHtml(res, 200, renderReaderPage({ initialMode }));
      return;
    }

    const rendered = await renderReaderPageData({ file, folder, id, page, dpi: 300 });
    if (rendered.error) {
      sendNotFound(res, `无法打开原件页图（${rendered.error}）：${file || id}`);
      return;
    }

    const { bySlug } = getDirectory();
    const fromTitle = fromSlug ? bySlug.get(fromSlug)?.title || fromSlug : '';

    sendHtml(
      res,
      200,
      renderReaderPage({
        file: rendered.file,
        folder: rendered.folder,
        page: rendered.page,
        total: rendered.total,
        width: rendered.width,
        height: rendered.height,
        text: rendered.text,
        imageUrl: `/api/reader/image?file=${encodeURIComponent(rendered.file)}&folder=${encodeURIComponent(rendered.folder)}&page=${rendered.page}&dpi=300`,
        pdfUrl: `/assets/${encodeURIComponent(rendered.folder)}/${encodeURIComponent(rendered.file)}#page=${rendered.page}`,
        fromSlug,
        fromTitle,
        initialMode
      })
    );
    return;
  }

  sendNotFound(res);
}

export function createChemWikiServer() {
  return http.createServer((req, res) => {
    handleRequest(req, res).catch((err) => {
      console.error('[server error]', req.url, err);
      if (!res.headersSent) {
        sendJson(res, 500, { error: 'internal_server_error', message: err.message });
      } else {
        res.end();
      }
    });
  });
}

// Start server when run as entrypoint
const isMain = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(import.meta.filename);
if (isMain) {
  const server = createChemWikiServer();
  server.listen(PORT, HOST, () => {
    console.log(`MR-TADF ChemWiki listening at http://${HOST}:${PORT}/`);
  });

  const shutdown = () => {
    closeChemWorker();
    server.close(() => {
      closeAllDbs();
      process.exit(0);
    });
  };
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}
