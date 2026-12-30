import MarkdownIt from 'markdown-it';
import katex from 'katex';
import { parse as parseYaml } from 'yaml';
import {
  canonicalArticlePath,
  getDirectory,
  getLiteratureCatalog,
  getPageAudit,
  getPageMarkdown,
  getSourceMap,
  getVersionRelations,
  getView,
  rewriteLegacyLinks
} from './data-loader.js';
import { getAllPaperRelations, RELATION_KIND_META } from './relations-service.js';

const md = new MarkdownIt({
  html: false,
  linkify: true,
  typographer: false
});

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function headingAnchor(text) {
  return String(text ?? '')
    .trim()
    .toLowerCase()
    .replace(/<[^>]+>/g, '')
    .replace(/[^\p{L}\p{N}\s_-]+/gu, '')
    .replace(/\s+/g, '-')
    .replace(/^-+|-+$/g, '') || 'section';
}

/**
 * Parse YAML frontmatter from Markdown.
 */
export function parseFrontmatter(rawMarkdown) {
  const raw = String(rawMarkdown ?? '').replace(/^\uFEFF/, '');
  const lines = raw.split(/\r?\n/);
  if (lines[0]?.trim() !== '---') {
    return { frontmatter: {}, body: raw };
  }
  let endIdx = -1;
  for (let i = 1; i < lines.length; i++) {
    if (lines[i].trim() === '---') {
      endIdx = i;
      break;
    }
  }
  if (endIdx === -1) {
    return { frontmatter: {}, body: raw };
  }
  const yamlText = lines.slice(1, endIdx).join('\n');
  let frontmatter = {};
  try {
    const parsed = parseYaml(yamlText);
    if (parsed && typeof parsed === 'object') frontmatter = parsed;
  } catch {
    frontmatter = {};
  }
  return {
    frontmatter,
    body: lines.slice(endIdx + 1).join('\n')
  };
}

/**
 * Extract and strip the 4 verified ::: wiki-{intro,infobox,related,sources} fences.
 */
function extractWikiFences(markdown) {
  const lines = String(markdown ?? '').split(/\r?\n/);
  const introLines = [];
  const infoboxLines = [];
  const relatedLines = [];
  const sourcesLines = [];
  const bodyLines = [];

  let activeFence = null;
  let codeFence = null;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const codeMatch = line.match(/^ {0,3}(`{3,}|~{3,})(.*)$/);
    if (!activeFence && codeFence) {
      if (
        codeMatch &&
        codeMatch[1][0] === codeFence[0] &&
        codeMatch[1].length >= codeFence.length &&
        !codeMatch[2].trim()
      ) {
        codeFence = null;
      }
      bodyLines.push(line);
      continue;
    }
    if (!activeFence && codeMatch) {
      codeFence = codeMatch[1];
      bodyLines.push(line);
      continue;
    }

    if (!activeFence) {
      const open = line.match(/^ {0,3}:::[ \t]+(wiki-intro|wiki-infobox|wiki-related|wiki-sources)[ \t]*$/);
      if (open) {
        activeFence = open[1];
        continue;
      }
      bodyLines.push(line);
    } else {
      if (/^ {0,3}:::[ \t]*$/.test(line)) {
        activeFence = null;
        continue;
      }
      if (activeFence === 'wiki-intro') introLines.push(line);
      else if (activeFence === 'wiki-infobox') infoboxLines.push(line);
      else if (activeFence === 'wiki-related') relatedLines.push(line);
      else if (activeFence === 'wiki-sources') sourcesLines.push(line);
    }
  }

  return {
    introRaw: introLines.join('\n').trim(),
    infoboxRaw: infoboxLines.join('\n').trim(),
    relatedRaw: relatedLines.join('\n').trim(),
    sourcesRaw: sourcesLines.join('\n').trim(),
    bodyRaw: bodyLines.join('\n')
  };
}

/**
 * Strip top-level duplicate `# Title` and empty `## 简介` heading if its content moved to introHtml/infobox.
 */
function cleanBodyMarkdown(bodyRaw) {
  const lines = bodyRaw.split(/\r?\n/);
  // Remove leading blank lines and single top `# Heading`
  let idx = 0;
  while (idx < lines.length && !lines[idx].trim()) idx++;
  if (idx < lines.length && /^#\s+/.test(lines[idx])) {
    lines.splice(idx, 1);
  }
  // Remove `## 简介` if followed only by blank lines before next `## ` or EOF
  const out = [];
  for (let i = 0; i < lines.length; i++) {
    if (/^##\s+简介\s*$/.test(lines[i].trim())) {
      let j = i + 1;
      while (j < lines.length && !lines[j].trim()) j++;
      if (j === lines.length || /^##\s+/.test(lines[j].trim())) {
        continue;
      }
    }
    out.push(lines[i]);
  }
  return out.join('\n').trim();
}

/**
 * Build directory title/alias resolver for [[slug|label]] wikilinks.
 */
function buildDirectoryResolver() {
  const { entries, bySlug, categoryMap } = getDirectory();
  const byTitle = new Map();
  const byAlias = new Map();
  for (const e of entries) {
    if (e.title) {
      if (!byTitle.has(e.title)) byTitle.set(e.title, []);
      byTitle.get(e.title).push(e);
    }
  }
  return {
    bySlug,
    categoryMap,
    resolve(targetName) {
      const clean = String(targetName ?? '').trim().replace(/\.md$/i, '');
      if (!clean) return null;
      if (bySlug.has(clean)) return bySlug.get(clean);
      const tHits = byTitle.get(clean);
      if (tHits?.length === 1) return tHits[0];
      if (byAlias.has(clean)) return byAlias.get(clean);
      return null;
    }
  };
}

/**
 * Replace [[slug#anchor|label]] and Math blocks before markdown-it rendering, restoring safely afterwards.
 */
function renderMarkdownSegment(rawText, { currentSlug, footnotePdfMap, tocOut, resolver }) {
  if (!rawText || !rawText.trim()) return '';
  let source = rewriteLegacyLinks(rawText, resolver.categoryMap);

  // Protect display math $$...$$ and \[...\] and inline \(...\)
  const mathTokens = [];
  const pushMath = (tex, displayMode) => {
    const idx = mathTokens.length;
    try {
      mathTokens.push(
        katex.renderToString(tex.trim(), {
          displayMode,
          throwOnError: false,
          strict: false,
          trust: false
        })
      );
    } catch {
      mathTokens.push(`<code>${escapeHtml(tex)}</code>`);
    }
    return `WIKIMATH${idx}TOKEN`;
  };

  source = source.replace(/\$\$([\s\S]+?)\$\$/g, (_m, tex) => pushMath(tex, true));
  source = source.replace(/\\\[([\s\S]+?)\\\]/g, (_m, tex) => pushMath(tex, true));
  source = source.replace(/\\\((.+?)\\\)/g, (_m, tex) => pushMath(tex, false));

  // Protect [[slug#anchor|label]] wikilinks
  const linkTokens = [];
  source = source.replace(/\[\[([^|\]]*)(?:\|([^\]]+))?\]\]/g, (match, targetRaw, labelRaw) => {
    const [targetName, ...fragParts] = String(targetRaw || '').trim().split('#');
    const cleanTarget = targetName.trim();
    const resolved = cleanTarget ? resolver.resolve(cleanTarget) : resolver.bySlug.get(currentSlug);
    if (!resolved && cleanTarget) {
      // Unresolved link: keep readable label text
      return labelRaw || cleanTarget;
    }
    const targetSlug = resolved ? resolved.slug : currentSlug;
    const hrefBase = canonicalArticlePath(targetSlug, resolver.categoryMap);
    const fragment = fragParts.length ? `#${encodeURIComponent(headingAnchor(fragParts.join('#'))) }` : '';
    const label = (labelRaw || resolved?.title || targetRaw).trim();
    const idx = linkTokens.length;
    linkTokens.push(
      `<a href="${escapeHtml(hrefBase + fragment)}" class="wiki-link" data-preview-slug="${escapeHtml(targetSlug)}">${escapeHtml(label)}</a>`
    );
    return `WIKILINK${idx}TOKEN`;
  });

  // Protect inline footnote refs [^id] (but not definitions `[^id]:` at line start)
  const citeTokens = [];
  source = source.replace(/(?<!^)\[\^([^\]\s]+)\](?!:)/gm, (_m, citeId) => {
    const idx = citeTokens.length;
    const pdfInfo = footnotePdfMap?.get(citeId) || null;
    const dataAttrs = pdfInfo
      ? ` data-reader-file="${escapeHtml(pdfInfo.file)}" data-reader-folder="${escapeHtml(pdfInfo.folder)}" data-reader-page="${escapeHtml(String(pdfInfo.page))}"`
      : '';
    const titleAttr = pdfInfo
      ? ` title="查看引注 ${escapeHtml(citeId)}（点击对照原件电子页 ${pdfInfo.page}）"`
      : ` title="查看引注 ${escapeHtml(citeId)}"`;
    citeTokens.push(
      `<sup class="wiki-note-ref" id="wiki-ref-${escapeHtml(citeId)}"><a href="#wiki-note-${escapeHtml(citeId)}" class="wiki-cite-badge${pdfInfo ? ' reader-trigger' : ''}" data-citation-id="${escapeHtml(citeId)}"${dataAttrs}${titleAttr}>[${escapeHtml(citeId)}]</a></sup>`
    );
    return `WIKICITE${idx}TOKEN`;
  });

  // Render with markdown-it
  let html = md.render(source);

  // Restore math, wikilinks, and citations
  html = html.replace(/WIKIMATH(\d+)TOKEN/g, (_m, n) => mathTokens[Number(n)] ?? '');
  html = html.replace(/WIKILINK(\d+)TOKEN/g, (_m, n) => linkTokens[Number(n)] ?? '');
  html = html.replace(/WIKICITE(\d+)TOKEN/g, (_m, n) => citeTokens[Number(n)] ?? '');

  // Add stable IDs to h2/h3/h4 headings and collect TOC
  const usedIds = new Set();
  html = html.replace(/<(h[2-4])>([\s\S]*?)<\/\1>/gi, (_m, tag, innerHtml) => {
    const level = Number(tag.slice(1));
    const plainText = innerHtml.replace(/<[^>]+>/g, '').trim();
    let id = headingAnchor(plainText);
    let suffix = 2;
    while (usedIds.has(id)) {
      id = `${headingAnchor(plainText)}-${suffix++}`;
    }
    usedIds.add(id);
    if (tocOut && plainText) {
      tocOut.push({ id, text: plainText, level });
    }
    return `<${tag} id="${escapeHtml(id)}">${innerHtml}</${tag}>`;
  });

  // Transform #page=N PDF links into split-reader triggers and annotate internal article/molecule links for Hover Preview
  html = enhanceLinksHtml(html, resolver);

  // Sanitize any stray raw 64-hex SHA-256 strings in prose (outside URLs/attributes)
  html = sanitizeAuditStringsInHtml(html);

  return html;
}

/**
 * Enhance rendered HTML links with split-reader triggers (#page=N) and Hover Preview attributes.
 */
export function enhanceLinksHtml(html, resolver = buildDirectoryResolver()) {
  return String(html ?? '').replace(/<a\s+([^>]*href="([^"]*)"[^>]*)>([\s\S]*?)<\/a>/gi, (full, attrs, href, inner) => {
    if (attrs.includes('data-reader-file') || attrs.includes('data-preview-slug') || attrs.includes('data-preview-molecule')) {
      return full;
    }

    // 1. /assets/(papers|topics)/<file>#page=<n>
    const pdfMatch = href.match(/^\/assets\/(papers|topics)\/([^#?]+)#page=(\d+)/i);
    if (pdfMatch) {
      const folder = pdfMatch[1].toLowerCase();
      let file = pdfMatch[2];
      try {
        file = decodeURIComponent(file);
      } catch {
        // keep encoded
      }
      const page = pdfMatch[3];
      return `<a ${attrs} class="pdf-page-link reader-trigger" data-reader-file="${escapeHtml(file)}" data-reader-folder="${escapeHtml(folder)}" data-reader-page="${escapeHtml(page)}">${inner}</a>`;
    }

    // 2. /reader?id=<id>&page=<n> or /reader?file=<file>&page=<n>
    const readerMatch = href.match(/^\/reader\?([^#]+)/i);
    if (readerMatch) {
      const params = new URLSearchParams(readerMatch[1].replace(/&amp;/g, '&'));
      const rId = params.get('id') || '';
      const rFile = params.get('file') || '';
      const rFolder = params.get('folder') || 'papers';
      const rPage = params.get('page') || '1';
      return `<a ${attrs} class="pdf-page-link reader-trigger" data-reader-id="${escapeHtml(rId)}" data-reader-file="${escapeHtml(rFile)}" data-reader-folder="${escapeHtml(rFolder)}" data-reader-page="${escapeHtml(rPage)}">${inner}</a>`;
    }

    // 3. /papers/:slug or /topics/:slug -> add data-preview-slug
    const artMatch = href.match(/^\/(?:papers|topics)\/([^#?]+)/i);
    if (artMatch) {
      let slug = artMatch[1];
      try {
        slug = decodeURIComponent(slug);
      } catch {
        // keep
      }
      return `<a ${attrs} class="wiki-link" data-preview-slug="${escapeHtml(slug)}">${inner}</a>`;
    }

    // 4. /molecules/:id -> add data-preview-molecule
    const molMatch = href.match(/^\/molecules\/([A-Za-z0-9_-]+)/i);
    if (molMatch) {
      return `<a ${attrs} class="molecule-link" data-preview-molecule="${escapeHtml(molMatch[1])}">${inner}</a>`;
    }

    // External link -> open in new tab safely
    if (/^https?:\/\//i.test(href)) {
      return `<a ${attrs} target="_blank" rel="noopener noreferrer">${inner}</a>`;
    }

    return full;
  });
}

function sanitizeAuditStringsInHtml(html) {
  // Only strip bare 64-char SHA-256 hex tokens in text nodes (not inside tag attributes)
  return String(html).replace(/(>[^<]*)\b[a-f0-9]{64}\b([^<]*<)/gi, '$1[sha256-hidden]$2');
}

/**
 * Parse ::: wiki-sources lines into structured footnote list AND extract primary PDF page info per footnote ID.
 */
function parseSourcesBlock(sourcesRaw, currentSlug, resolver) {
  const footnotePdfMap = new Map();
  if (!sourcesRaw) {
    return { sourcesHtml: '', footnotePdfMap };
  }
  const rewritten = rewriteLegacyLinks(sourcesRaw, resolver.categoryMap);
  const items = [];
  for (const line of rewritten.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    const fnMatch = trimmed.match(/^\[\^([^\]\s]+)\]:\s*(.*)$/);
    if (fnMatch) {
      const id = fnMatch[1];
      const text = fnMatch[2];
      // Find first #page=N PDF link
      const pdfMatch = text.match(/\/assets\/(papers|topics)\/([^#)\s]+)#page=(\d+)/i);
      if (pdfMatch) {
        let file = pdfMatch[2];
        try {
          file = decodeURIComponent(file);
        } catch {
          // keep
        }
        footnotePdfMap.set(id, {
          folder: pdfMatch[1].toLowerCase(),
          file,
          page: Number.parseInt(pdfMatch[3], 10) || 1
        });
      }
      const renderedText = renderMarkdownSegment(text, {
        currentSlug,
        footnotePdfMap: null,
        tocOut: null,
        resolver
      });
      items.push(
        `<li id="wiki-note-${escapeHtml(id)}" class="wiki-source-item">` +
          `<span class="wiki-note-label">[${escapeHtml(id)}]</span> ` +
          `<span class="wiki-note-body">${renderedText}</span> ` +
          `<a class="wiki-note-back" href="#wiki-ref-${escapeHtml(id)}" title="返回正文引用">↩</a>` +
          `</li>`
      );
    } else {
      const renderedLine = renderMarkdownSegment(trimmed, {
        currentSlug,
        footnotePdfMap: null,
        tocOut: null,
        resolver
      });
      items.push(`<li class="wiki-source-item">${renderedLine}</li>`);
    }
  }

  const sourcesHtml = items.length ? `<ol class="wiki-sources-list">${items.join('')}</ol>` : '';
  return { sourcesHtml, footnotePdfMap };
}

/**
 * Parse ::: wiki-infobox lines into structured { label, valueHtml, valueText } rows.
 */
function parseInfoboxRows(infoboxRaw, currentSlug, footnotePdfMap, resolver) {
  if (!infoboxRaw) return [];
  const rows = [];
  for (const line of infoboxRaw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    const m = trimmed.match(/^[-*]\s+([^:：]+)[:：]\s*(.+)$/);
    if (!m) continue;
    const label = m[1].trim();
    const rawVal = m[2].trim();
    const valueHtml = renderMarkdownSegment(rawVal, {
      currentSlug,
      footnotePdfMap,
      tocOut: null,
      resolver
    }).replace(/^<p>|<\/p>$/g, '');
    const valueText = rawVal.replace(/\[\^[^\]]+\]/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').trim();
    rows.push({ label, valueHtml, valueText });
  }
  return rows;
}

/**
 * Expand {{records:<group>}} macro from views.json.
 */
function renderRecordsMacroHtml(groupName, resolver) {
  const table = getView(groupName);
  if (!table || !Array.isArray(table.rows)) {
    return `<div class="wiki-macro-empty">数据表 <code>${escapeHtml(groupName)}</code> 暂无记录</div>`;
  }
  const cols = [...(table.columns || [])];
  const thead = `<thead><tr>${cols.map((c) => `<th>${escapeHtml(c)}</th>`).join('')}</tr></thead>`;
  const tbodyRows = table.rows.map((row) => {
    const c0 = escapeHtml(row[0] ?? '');
    const c1 = escapeHtml(row[1] ?? '');
    const c2 = escapeHtml(row[2] ?? '');
    const c3 = escapeHtml(row[3] ?? '');
    const href = String(row[4] ?? '');
    const linkText = String(row[5] ?? '原文');
    let linkHtml = escapeHtml(linkText);
    if (href) {
      linkHtml = enhanceLinksHtml(
        `<a href="${escapeHtml(rewriteLegacyLinks(href, resolver.categoryMap))}">${escapeHtml(linkText)}</a>`,
        resolver
      );
    }
    return `<tr><td>${c0}</td><td>${c1}</td><td>${c2}</td><td>${c3}</td><td>${linkHtml}</td></tr>`;
  });

  return (
    `<div class="wiki-macro-table-wrap" data-macro="records" data-group="${escapeHtml(groupName)}">` +
    `<div class="wiki-macro-toolbar"><input type="search" class="macro-filter-input" placeholder="筛选本表（材料、指标、条件）…" aria-label="筛选数据表">` +
    `<span class="macro-count-badge">共 ${table.rows.length} 条记录</span></div>` +
    `<div class="table-scroll"><table class="wiki-data-table">${thead}<tbody>${tbodyRows.join('')}</tbody></table></div>` +
    `</div>`
  );
}

/**
 * Expand {{catalog}} macro from literature.json + source-map.json + relations.yml.
 */
function renderCatalogMacroHtml(resolver) {
  const catalog = getLiteratureCatalog();
  const sourceMap = getSourceMap();
  const versionYaml = getVersionRelations();

  const byOrigName = new Map();
  for (const [slug, src] of Object.entries(sourceMap || {})) {
    if (src?.original_name) byOrigName.set(src.original_name, { slug, src });
  }
  const versionSet = new Set();
  for (const v of Array.isArray(versionYaml) ? versionYaml : []) {
    if (v?.from) versionSet.add(String(v.from).padStart(4, '0'));
    if (v?.to) versionSet.add(String(v.to).padStart(4, '0'));
  }

  const STATUS_LABELS = {
    indexed: '已提取 PDF 文本',
    'partial-text': '部分页文本偏少',
    'needs-ocr': '待识别文字',
    'ocr-indexed': '已用 OCR 提取',
    'ocr-partial': '部分页已 OCR',
    failed: '待核文件'
  };

  const rowsHtml = (catalog?.files || []).map((file) => {
    const mapped = byOrigName.get(file.path);
    const slug = mapped?.slug || null;
    const entry = slug ? resolver.bySlug.get(slug) : null;
    const titleHtml = slug
      ? `<a href="${escapeHtml(canonicalArticlePath(slug, resolver.categoryMap))}" class="wiki-link" data-preview-slug="${escapeHtml(slug)}">${escapeHtml(entry?.title || file.title)}</a>`
      : escapeHtml(file.title);
    const reviewState = slug ? '已整理 Wiki' : '待精读';
    const textState = STATUS_LABELS[file.status] || file.status || '';
    const pdfPage = file.abstract_page || file.reading_excerpt?.page || 1;
    const pdfFile = mapped?.src?.file || file.path;
    const dois = Array.isArray(file.doi_candidates) ? file.doi_candidates.slice(0, 2) : [];
    const inv = String(file.path || '').match(/^(\d{4})\s+-\s/)?.[1];
    const hasVer = inv && versionSet.has(inv);

    const readerBtn = `<a href="/reader?id=${encodeURIComponent(file.id)}&page=${pdfPage}" class="pdf-page-link reader-trigger" data-reader-id="${escapeHtml(file.id)}" data-reader-file="${escapeHtml(pdfFile)}" data-reader-folder="papers" data-reader-page="${pdfPage}">PDF · 第 ${pdfPage} 页</a>`;
    const metaParts = [
      ...dois.map((d) => `<a href="https://doi.org/${encodeURIComponent(d)}" target="_blank" rel="noopener noreferrer">${escapeHtml(d)}</a>`),
      hasVer ? '<span class="badge-chip">有版本关联</span>' : ''
    ].filter(Boolean);

    return `<tr data-state="${slug ? 'reviewed' : 'pending'}"><td>${titleHtml}</td><td>${reviewState}</td><td>${escapeHtml(textState)}</td><td>${file.pages ?? ''}</td><td>${readerBtn}</td><td>${metaParts.join(' · ') || '—'}</td></tr>`;
  });

  return (
    `<div class="wiki-macro-table-wrap" data-macro="catalog">` +
    `<div class="wiki-macro-toolbar"><input type="search" class="macro-filter-input" placeholder="筛选题名、DOI 或文件编号…" aria-label="筛选论文目录">` +
    `<span class="macro-count-badge">共 ${catalog?.files?.length || 0} 份本地文献</span></div>` +
    `<div class="table-scroll"><table class="wiki-data-table"><thead><tr><th>题名</th><th>整理状态</th><th>文本状态</th><th>页数</th><th>原文</th><th>DOI / 版本</th></tr></thead><tbody>${rowsHtml.join('')}</tbody></table></div>` +
    `</div>`
  );
}

/**
 * Expand {{paper_network}} macro from paper-relations.yml.
 */
function renderPaperNetworkMacroHtml() {
  const rows = getAllPaperRelations();
  const rowsHtml = rows.map((r) => {
    const evLinks = r.evidence
      .slice(0, 3)
      .map((ev) => {
        const label = `${ev.title} · e.${ev.page}`;
        if (ev.file) {
          return `<a href="/reader?file=${encodeURIComponent(ev.file)}&folder=${encodeURIComponent(ev.folder)}&page=${ev.page}" class="pdf-page-link reader-trigger" data-reader-file="${escapeHtml(ev.file)}" data-reader-folder="${escapeHtml(ev.folder)}" data-reader-page="${ev.page}">${escapeHtml(label)}</a>`;
        }
        return escapeHtml(label);
      })
      .join('<br>');

    return `<tr data-kind="${escapeHtml(r.kind)}"><td><a href="${escapeHtml(r.fromRoute)}" class="wiki-link" data-preview-slug="${escapeHtml(r.from)}">${escapeHtml(r.fromTitle)}</a></td><td><a href="${escapeHtml(r.toRoute)}" class="wiki-link" data-preview-slug="${escapeHtml(r.to)}">${escapeHtml(r.toTitle)}</a></td><td><span class="rel-kind-pill rel-kind-${escapeHtml(r.kind)}">${escapeHtml(r.kindLabel)}</span></td><td>${escapeHtml(r.note)}</td><td>${evLinks || '—'}</td></tr>`;
  });

  const kindChips = Object.entries(RELATION_KIND_META)
    .map(([k, m]) => `<button type="button" class="macro-kind-filter" data-filter-kind="${escapeHtml(k)}">${escapeHtml(m.label)}</button>`)
    .join('');

  return (
    `<div class="wiki-macro-table-wrap" data-macro="paper_network">` +
    `<div class="wiki-macro-toolbar"><input type="search" class="macro-filter-input" placeholder="筛选论文题名、关系说明…" aria-label="筛选论文关系">` +
    `<div class="macro-kind-pills"><button type="button" class="macro-kind-filter active" data-filter-kind="">全部 (${rows.length})</button>${kindChips}</div></div>` +
    `<div class="table-scroll"><table class="wiki-data-table"><thead><tr><th>起点论文</th><th>终点论文</th><th>关系类型</th><th>说明</th><th>原文证据</th></tr></thead><tbody>${rowsHtml.join('')}</tbody></table></div>` +
    `</div>`
  );
}

/**
 * Render an article Markdown file completely into structured HTML sections + TOC + Infobox rows.
 * @param {string} slug
 */
export function renderArticleMarkdown(slug) {
  const pageData = getPageMarkdown(slug);
  if (!pageData) return null;

  const resolver = buildDirectoryResolver();
  const { frontmatter, body } = parseFrontmatter(pageData.markdown);
  const { introRaw, infoboxRaw, relatedRaw, sourcesRaw, bodyRaw } = extractWikiFences(body);

  const { sourcesHtml, footnotePdfMap } = parseSourcesBlock(sourcesRaw, slug, resolver);
  const infoboxRows = parseInfoboxRows(infoboxRaw, slug, footnotePdfMap, resolver);

  const introHtml = introRaw
    ? renderMarkdownSegment(introRaw, { currentSlug: slug, footnotePdfMap, tocOut: null, resolver })
    : '';

  const relatedHtml = relatedRaw
    ? renderMarkdownSegment(relatedRaw, { currentSlug: slug, footnotePdfMap, tocOut: null, resolver })
    : '';

  // Protect macros before markdown-it rendering so HTML tables aren't escaped
  const macroTokens = [];
  let cleanedBody = cleanBodyMarkdown(bodyRaw);
  cleanedBody = cleanedBody.replace(/\{\{(catalog|paper_network|records:([A-Za-z0-9_-]+))\}\}/g, (_m, fullKey, recGroup) => {
    const idx = macroTokens.length;
    if (fullKey === 'catalog') {
      macroTokens.push(renderCatalogMacroHtml(resolver));
    } else if (fullKey === 'paper_network') {
      macroTokens.push(renderPaperNetworkMacroHtml());
    } else if (recGroup) {
      macroTokens.push(renderRecordsMacroHtml(recGroup, resolver));
    } else {
      macroTokens.push('');
    }
    return `\n\nWIKIMACRO${idx}TOKEN\n\n`;
  });

  const toc = [];
  let bodyHtml = renderMarkdownSegment(cleanedBody, {
    currentSlug: slug,
    footnotePdfMap,
    tocOut: toc,
    resolver
  });

  bodyHtml = bodyHtml.replace(/(?:<p>)?WIKIMACRO(\d+)TOKEN(?:<\/p>)?/g, (_m, n) => macroTokens[Number(n)] ?? '');

  return {
    slug,
    frontmatter,
    introHtml,
    bodyHtml,
    relatedHtml,
    sourcesHtml,
    infoboxRows,
    toc
  };
}

/**
 * Expose audit & revision history payload for /api/article/:slug/audit.
 */
export function getArticleAuditPayload(slug) {
  const audit = getPageAudit(slug);
  if (!audit) {
    return {
      slug,
      revisionCount: 0,
      latestSha256: null,
      baseMarkdown: '',
      revisions: []
    };
  }
  return audit;
}
