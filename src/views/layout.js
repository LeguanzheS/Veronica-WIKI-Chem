/**
 * Mature Scientific Wiki Shell Layout (Wikipedia Vector 2022 + PubChem + Wiki.js inspired)
 */

/**
 * Escape HTML special characters safely.
 * @param {any} value
 * @returns {string}
 */
export function escapeHtml(value) {
  if (value === null || value === undefined) return '';
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Format short 8-char or truncated ID for clean display without dumping raw 16-char hashes into prose.
 * @param {string} id
 * @returns {string}
 */
export function formatShortId(id) {
  const s = String(id ?? '').trim();
  if (!s) return '';
  if (s.length <= 12) return s;
  const dash = s.indexOf('-');
  if (dash > 0 && dash <= 10) {
    return `${s.slice(0, dash + 5)}…`;
  }
  return `${s.slice(0, 10)}…`;
}

/**
 * Map identity_status to standardized Chinese label & CSS badge class.
 * @param {string} status
 * @param {boolean} [checkedHere=true]
 */
export function getIdentityBadgeInfo(status, checkedHere = true) {
  switch (status) {
    case 'source_figure_checked':
      if (!checkedHere) {
        return { label: '已在他篇核图（本篇待核）', cls: 'badge-other-checked' };
      }
      return { label: '已核原图', cls: 'badge-checked' };
    case 'conflict':
      return { label: '身份冲突 · 已隔离', cls: 'badge-conflict' };
    case 'invalid_structure':
      return { label: '源表结构无效', cls: 'badge-invalid' };
    case 'structure_pending':
      return { label: '结构待核', cls: 'badge-pending' };
    case 'inferred':
      return { label: '来源推断 · 待核', cls: 'badge-pending' };
    case 'valid':
      return { label: 'SMILES 可解析', cls: 'badge-valid' };
    case 'indexed':
      return { label: '结构已索引', cls: 'badge-neutral' };
    default:
      return { label: status || '待核', cls: 'badge-neutral' };
  }
}

/**
 * Render the complete HTML document shell.
 * @param {object} opts
 * @param {string} opts.title
 * @param {string} [opts.activeNav]
 * @param {string} [opts.query]
 * @param {string} [opts.canonicalPath]
 * @param {string} opts.bodyHtml
 * @param {string} [opts.headExtra]
 * @param {string[]} [opts.scripts]
 * @returns {string}
 */
export function renderLayout({
  title,
  activeNav = 'home',
  query = '',
  canonicalPath = '/',
  bodyHtml = '',
  headExtra = '',
  scripts = []
}) {
  const safeTitle = escapeHtml(title ? `${title} — MR-TADF ChemWiki` : 'MR-TADF ChemWiki — 化学科研百科与结构化证据平台');
  const safeQuery = escapeHtml(query ?? '');
  const safeCanonical = escapeHtml(canonicalPath ?? '/');

  const navItems = [
    { key: 'home', href: '/', label: '首页' },
    { key: 'topics', href: '/topics/literature', label: '文献与专题' },
    { key: 'molecules', href: '/molecules', label: '分子库' },
    { key: 'desk', href: '/desk', label: '研究台' },
    { key: 'discover', href: '/discover', label: '科研发现台' },
    { key: 'reader', href: '/reader', label: '原页阅读器' }
  ];

  const navHtml = navItems
    .map((item) => {
      const isActive =
        activeNav === item.key ||
        (item.key === 'topics' && (activeNav === 'papers' || activeNav === 'articles'));
      return `<a href="${item.href}" class="${isActive ? 'is-active' : ''}">${escapeHtml(item.label)}</a>`;
    })
    .join('');

  const extraScriptsHtml = (Array.isArray(scripts) ? scripts : [])
    .filter(Boolean)
    .map((src) => `<script src="${escapeHtml(src)}" defer></script>`)
    .join('\n  ');

  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${safeTitle}</title>
  <link rel="canonical" href="${safeCanonical}">
  <link rel="stylesheet" href="/assets/katex/katex.min.css">
  <link rel="stylesheet" href="/public/css/wiki.css">
  <script>
    (function () {
      try {
        var saved = localStorage.getItem('chemwiki-theme');
        if (saved === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
      } catch (e) {}
    })();
  </script>
  ${headExtra || ''}
</head>
<body>
  <header class="wiki-topbar">
    <div class="wiki-topbar-inner">
      <a href="/" class="wiki-brand">
        <span class="wiki-brand-mark" aria-hidden="true">BN</span>
        <span>MR-TADF ChemWiki</span>
      </a>
      <nav class="wiki-nav" aria-label="主导航">
        ${navHtml}
      </nav>
      <div class="wiki-search-wrap">
        <form class="wiki-search-form" action="/search" method="get" role="search">
          <label for="global-search-input" class="sr-only">全局聚合检索</label>
          <input
            id="global-search-input"
            name="q"
            type="search"
            value="${safeQuery}"
            placeholder="输入材料名、DOI、指标 (如 5Cz-BN LT70 / ν-DABNA) 或 SMILES…"
            autocomplete="off"
          >
          <button type="submit">检索</button>
        </form>
        <div id="global-search-dropdown" class="search-dropdown" hidden aria-live="polite"></div>
      </div>
      <button type="button" id="theme-toggle" class="theme-toggle-btn" aria-label="切换浅色/深色阅读模式">
        深色模式
      </button>
    </div>
  </header>

  <main class="wiki-main">
    ${bodyHtml}
  </main>

  <!-- Hover Preview Floating Card -->
  <div id="hover-preview-card" class="hover-preview-card" hidden role="tooltip"></div>

  <!-- Docked Right Slide-Out #page=N Split-Screen Original Page Reader Drawer -->
  <aside id="split-reader-drawer" class="split-reader-drawer" hidden aria-label="原文分屏对照阅读器">
    <div class="reader-toolbar">
      <div style="min-width:0; flex:1 1 200px;">
        <strong id="sr-title" style="display:block; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">原文对照阅读器</strong>
        <span id="sr-meta" style="font-size:0.76rem; color:var(--ink-subtle);"></span>
      </div>
      <div class="reader-nav-controls">
        <button type="button" class="btn btn-sm" id="sr-prev">上一页</button>
        <span class="tabular-nums">第 <input id="sr-page-input" class="reader-page-input" type="number" min="1" value="1"> / <span id="sr-total">?</span> 页</span>
        <button type="button" class="btn btn-sm" id="sr-next">下一页</button>
      </div>
      <div class="reader-nav-controls">
        <button type="button" class="btn btn-sm btn-primary" id="sr-mode-image" data-mode="image">高清页图 (300 DPI)</button>
        <button type="button" class="btn btn-sm" id="sr-mode-pdf" data-mode="pdf">电子 PDF 原页</button>
        <a id="sr-open-tab" href="/reader" target="_blank" rel="noopener" class="btn btn-sm">新标签打开 /reader</a>
        <button type="button" class="btn btn-sm" id="sr-close" aria-label="关闭分屏阅读器">✕</button>
      </div>
    </div>
    <div class="reader-body">
      <div id="sr-image-pane">
        <div class="reader-image-frame">
          <img id="sr-page-img" src="" alt="PDF 原文页图">
        </div>
        <details style="margin-top:10px;">
          <summary style="cursor:pointer; font-size:0.84rem; font-weight:600;">展开本页可复制提取文本</summary>
          <div id="sr-page-text" class="reader-text-box" style="margin-top:6px;">加载中…</div>
        </details>
      </div>
      <iframe id="sr-pdf-frame" class="reader-pdf-frame" title="电子 PDF 原页" hidden></iframe>
    </div>
  </aside>

  <!-- Collapsible Audit & Revision History Drawer (Hidden by Default) -->
  <aside id="audit-drawer" class="audit-drawer" hidden aria-label="审计与修订历史">
    <div class="audit-drawer-head">
      <div>
        <strong id="audit-drawer-title">审计与修订历史</strong>
        <div id="audit-drawer-sub" style="font-size:0.78rem; color:var(--ink-subtle);">内部 ID、SHA-256 哈希链与修订 diff</div>
      </div>
      <button type="button" class="btn btn-sm" id="audit-drawer-close" aria-label="关闭审计抽屉">关闭 ✕</button>
    </div>
    <div id="audit-drawer-body" class="audit-drawer-body">
      <p style="color:var(--ink-subtle);">点击页面右上角“审计与修订历史”加载完整修订链。</p>
    </div>
  </aside>

  <script src="/public/js/app.js" defer></script>
  <script src="/public/js/split-reader.js" defer></script>
  ${extraScriptsHtml}
</body>
</html>`;
}

export default {
  escapeHtml,
  formatShortId,
  getIdentityBadgeInfo,
  renderLayout
};
