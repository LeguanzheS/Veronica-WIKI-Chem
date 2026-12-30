import { escapeHtml, renderLayout } from './layout.js';

/**
 * Render Full-Page Dual-Mode Original PDF / 300 DPI Page Reader (/reader).
 */
export function renderReaderPage({
  file = '',
  folder = 'papers',
  page = 1,
  total = 1,
  width = 0,
  height = 0,
  text = '',
  imageUrl = '',
  pdfUrl = '',
  fromSlug = '',
  fromTitle = '',
  initialMode = 'image'
} = {}) {
  const safeFolder = folder === 'topics' ? 'topics' : 'papers';
  const curPage = Math.max(1, Number(page) || 1);
  const totalPages = Math.max(curPage, Number(total) || 1);
  const mode = initialMode === 'pdf' ? 'pdf' : 'image';

  if (!file) {
    const bodyHtml = `
    <section class="wiki-card" style="max-width:860px; margin:0 auto;">
      <h1 style="margin:0 0 8px; font-size:1.45rem;">原文 PDF / 300 DPI 高清页图对照阅读器</h1>
      <p style="color:var(--ink-muted); font-size:0.92rem;">
        在任意论文页、分子页或研究台点击 <code>#page=N</code> 脚注徽章即可在右侧滑出分屏抽屉并定位到对应电子页；也可以直接从以下示例进入全屏对照阅读：
      </p>
      <div style="display:flex; flex-wrap:wrap; gap:10px; margin-top:14px;">
        <a href="/reader?file=hatakeyama-2016.pdf&folder=papers&page=3&from=hatakeyama-2016" class="btn btn-primary">Hatakeyama 2016 · 电子页 3 (Scheme 1 & Table 1)</a>
        <a href="/reader?file=an-2025-5cz-bn.pdf&folder=papers&page=5&from=an-2025-5cz-bn" class="btn">An 2025 · 电子页 5 (5Cz-BN Table 1)</a>
        <a href="/reader?file=shizu-2022.pdf&folder=papers&page=3&from=shizu-2022" class="btn">Shizu 2022 · 电子页 3 (Table 1)</a>
        <a href="/reader?file=bpic-2024-green-sensitized-architectures.pdf&folder=papers&page=7&from=bpic-2024-green-sensitized-architectures" class="btn">BpIC 2024 · 电子页 7</a>
      </div>
    </section>`;

    return renderLayout({
      title: '原文页图阅读器',
      activeNav: 'reader',
      canonicalPath: '/reader',
      bodyHtml
    });
  }

  const prevPage = Math.max(1, curPage - 1);
  const nextPage = Math.min(totalPages, curPage + 1);
  const baseParams = `file=${encodeURIComponent(file)}&folder=${encodeURIComponent(safeFolder)}${fromSlug ? `&from=${encodeURIComponent(fromSlug)}` : ''}`;
  const computedImageUrl =
    imageUrl || `/api/reader/image?file=${encodeURIComponent(file)}&folder=${encodeURIComponent(safeFolder)}&page=${curPage}&dpi=300`;
  const computedPdfUrl =
    pdfUrl || `/assets/${encodeURIComponent(safeFolder)}/${encodeURIComponent(file)}#page=${curPage}`;
  const fromHref = fromSlug ? `/papers/${encodeURIComponent(fromSlug)}` : '';

  const bodyHtml = `
  <section class="wiki-card" style="padding:0; overflow:hidden;">
    <div class="reader-toolbar">
      <div style="display:flex; flex-wrap:wrap; align-items:center; gap:10px;">
        ${fromHref ? `<a href="${escapeHtml(fromHref)}" class="btn btn-sm">← 返回 ${escapeHtml(fromTitle || fromSlug)}</a>` : ''}
        <div>
          <strong style="font-size:0.95rem;">${escapeHtml(file)}</strong>
          <span style="font-size:0.78rem; color:var(--ink-subtle); margin-left:6px;">
            目录：${escapeHtml(safeFolder)} ${width && height ? `· ${escapeHtml(width)}×${escapeHtml(height)} px` : ''}
          </span>
        </div>
      </div>

      <form action="/reader" method="get" class="reader-nav-controls">
        <input type="hidden" name="file" value="${escapeHtml(file)}">
        <input type="hidden" name="folder" value="${escapeHtml(safeFolder)}">
        ${fromSlug ? `<input type="hidden" name="from" value="${escapeHtml(fromSlug)}">` : ''}
        <input type="hidden" name="mode" value="${escapeHtml(mode)}">
        <a href="/reader?${baseParams}&page=${prevPage}&mode=${mode}" class="btn btn-sm ${curPage <= 1 ? 'disabled' : ''}">← 上一页</a>
        <span class="tabular-nums">第 <input name="page" class="reader-page-input" type="number" min="1" max="${totalPages}" value="${curPage}"> / ${totalPages} 页</span>
        <button type="submit" class="btn btn-sm">跳转</button>
        <a href="/reader?${baseParams}&page=${nextPage}&mode=${mode}" class="btn btn-sm ${curPage >= totalPages ? 'disabled' : ''}">下一页 →</a>
      </form>

      <div class="reader-nav-controls">
        <a href="/reader?${baseParams}&page=${curPage}&mode=image" class="btn btn-sm ${mode === 'image' ? 'btn-primary' : ''}">高清页图 (300 DPI)</a>
        <a href="/reader?${baseParams}&page=${curPage}&mode=pdf" class="btn btn-sm ${mode === 'pdf' ? 'btn-primary' : ''}">电子 PDF 原页</a>
        <a href="${escapeHtml(computedPdfUrl)}" target="_blank" rel="noopener" class="btn btn-sm">原 PDF</a>
      </div>
    </div>

    <div style="display:grid; grid-template-columns:minmax(0, 1fr) 360px; gap:16px; padding:16px; background:var(--bg-muted);" id="standalone-reader-grid">
      <div style="min-width:0;">
        ${
          mode === 'pdf'
            ? `<iframe src="${escapeHtml(computedPdfUrl)}" class="reader-pdf-frame" style="min-height:80vh;" title="${escapeHtml(file)} 第 ${curPage} 页"></iframe>`
            : `<div class="reader-image-frame">
                <img id="standalone-reader-img" src="${escapeHtml(computedImageUrl)}" alt="${escapeHtml(file)} 第 ${curPage} 页高清图">
               </div>`
        }
      </div>
      <aside class="wiki-card" style="padding:14px; align-self:start; max-height:80vh; overflow-y:auto;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
          <strong style="font-size:0.92rem;">第 ${curPage} 页可提取文本</strong>
          ${text ? `<button type="button" class="btn-copy" data-copy="${escapeHtml(text)}">复制本页文本</button>` : ''}
        </div>
        <div class="reader-text-box" style="max-height:none;">${text ? escapeHtml(text) : '（本页无可提取文本或为纯扫描图像页）'}</div>
      </aside>
    </div>
  </section>
  <style>
    @media (max-width: 1020px) {
      #standalone-reader-grid { grid-template-columns: 1fr !important; }
    }
  </style>`;

  return renderLayout({
    title: `${file} · 第 ${curPage} 页`,
    activeNav: 'reader',
    canonicalPath: `/reader?file=${encodeURIComponent(file)}&folder=${encodeURIComponent(safeFolder)}&page=${curPage}`,
    bodyHtml
  });
}

export default {
  renderReaderPage
};
