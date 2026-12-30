import { escapeHtml, formatShortId, getIdentityBadgeInfo, renderLayout } from './layout.js';

function renderSplitReaderTrigger({ file, folder = 'papers', page = 1, label, className = 'page-ref-btn' }) {
  if (!file) return '';
  const p = Number(page) > 0 ? Number(page) : 1;
  const text = label || `#page=${p}`;
  return `<a href="/reader?file=${encodeURIComponent(file)}&folder=${encodeURIComponent(folder || 'papers')}&page=${p}"
    class="${escapeHtml(className)}"
    data-reader-file="${escapeHtml(file)}"
    data-reader-folder="${escapeHtml(folder || 'papers')}"
    data-reader-page="${p}">${escapeHtml(text)}</a>`;
}

function getCategoryLabel(category) {
  switch (category) {
    case 'paper':
      return '论文百科';
    case 'topic':
      return '跨文献专题';
    case 'concept':
      return '核心概念';
    case 'data':
      return '结构化数据';
    default:
      return '科研词条';
  }
}

/**
 * Render a single molecule card inside an Article Page.
 */
function renderArticleMoleculeCard(mol, { group = 'related', fallbackFile = '', fallbackFolder = 'papers' } = {}) {
  const isConflict = group === 'conflict';
  const isCheckedHere = group === 'checked_here';
  const isCrossChecked = Boolean(mol.is_cross_paper_checked) || (!isCheckedHere && mol.identity_status === 'source_figure_checked');

  const badge = getIdentityBadgeInfo(mol.identity_status, isCheckedHere);
  const badgeLabel = isCheckedHere
    ? mol.evidence?.page
      ? `已核原图 · 电子页 ${mol.evidence.page}`
      : '已核原图'
    : isCrossChecked
      ? '已在他篇核图（本篇待核）'
      : mol.status_label || badge.label;
  const badgeCls = isCheckedHere ? 'badge-checked' : isCrossChecked ? 'badge-other-checked' : badge.cls;

  const molHref = `/molecules/${encodeURIComponent(mol.id)}`;
  const shortId = mol.shortId || formatShortId(mol.id);
  const evFile = mol.evidence?.file || fallbackFile;
  const evFolder = mol.evidence?.folder || fallbackFolder || 'papers';
  const evPage = mol.evidence?.page || 1;
  const evFigure = mol.evidence?.figure || '';

  const metricsPreview = Array.isArray(mol.metrics_preview) ? mol.metrics_preview : [];

  return `
  <article class="mol-card ${isCheckedHere ? 'is-checked-here' : isConflict ? 'is-conflict' : ''}" data-molecule-id="${escapeHtml(mol.id)}">
    <div class="mol-card-top">
      <a href="${molHref}" class="mol-card-svg" title="查看 ${escapeHtml(mol.name)} 详情">
        ${
          mol.has_structure !== false && mol.svg_url
            ? `<img src="${escapeHtml(mol.svg_url)}" alt="${escapeHtml(mol.name)} 2D 结构" loading="lazy">`
            : '<span style="font-size:0.74rem; color:var(--ink-subtle);">无 2D 结构</span>'
        }
      </a>
      <div style="min-width:0; flex:1;">
        <div style="display:flex; flex-wrap:wrap; align-items:center; gap:6px;">
          <a href="${molHref}" style="font-weight:700; font-size:0.98rem;">${escapeHtml(mol.name || mol.id)}</a>
          <span class="badge ${badgeCls}">${escapeHtml(badgeLabel)}</span>
        </div>
        <div class="mol-card-tags">
          <span class="badge badge-neutral mono" title="短 ID 消歧标识">${escapeHtml(shortId)}</span>
          ${mol.source_relation_label ? `<span class="badge badge-neutral">${escapeHtml(mol.source_relation_label)}</span>` : ''}
          ${mol.is_same_name_ambiguous ? '<span class="badge badge-pending">同名多 ID 待区分</span>' : ''}
          ${mol.formula_html ? `<span class="badge badge-neutral">${mol.formula_html}</span>` : ''}
          ${mol.record_count ? `<span class="badge badge-neutral tabular-nums">${Number(mol.record_count).toLocaleString('en-US')} 条记录</span>` : ''}
        </div>
      </div>
    </div>

    ${
      isCheckedHere && evFile
        ? `<div style="display:flex; align-items:center; flex-wrap:wrap; gap:6px; font-size:0.81rem;">
            <span style="color:var(--teal); font-weight:600;">原图核验：${evFigure ? `${escapeHtml(evFigure)} · ` : ''}电子页 ${evPage}</span>
            ${renderSplitReaderTrigger({ file: evFile, folder: evFolder, page: evPage, label: `#page=${evPage} 核原图` })}
           </div>`
        : ''
    }

    ${
      mol.cross_doi_warning
        ? `<div style="font-size:0.8rem; color:var(--amber); background:var(--amber-soft); border:1px solid var(--amber-border); border-radius:4px; padding:5px 8px;">
            ${escapeHtml(mol.cross_doi_warning)}
           </div>`
        : ''
    }

    ${
      isConflict
        ? `<div style="font-size:0.82rem; color:var(--red); line-height:1.45;">
            <div style="margin-bottom:4px;"><span class="badge badge-conflict">已隔离 · 不混入统计</span></div>
            ${mol.identity_review ? `<div><strong>冲突原因：</strong>${escapeHtml(mol.identity_review)}</div>` : ''}
           </div>`
        : ''
    }

    ${
      metricsPreview.length
        ? `<div style="font-size:0.8rem; color:var(--ink-muted); border-top:1px solid var(--border-soft); padding-top:6px;">
            ${metricsPreview.slice(0, 3).map((m) => `<span style="margin-right:10px;">${escapeHtml(m)}</span>`).join('')}
           </div>`
        : ''
    }

    <div style="margin-top:auto; display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap; font-size:0.8rem;">
      <a href="${molHref}">分子与光谱曲线 →</a>
      ${!isCheckedHere && evFile ? renderSplitReaderTrigger({ file: evFile, folder: evFolder, page: evPage, label: `原件 #page=${evPage}` }) : ''}
    </div>
  </article>`;
}

/**
 * Render Paper or Topic/Concept/Data Encyclopedia Page (/papers/:slug, /topics/:slug).
 */
export function renderArticlePage({
  article = {},
  rendered = {},
  molecules = {},
  relations = {},
  navboxes = [],
  auditMeta = {},
  directoryEntry = null
}) {
  const slug = article.slug || directoryEntry?.slug || '';
  const category = article.category || directoryEntry?.category || 'paper';
  const title = article.title || directoryEntry?.title || slug;
  const doi = article.doi || directoryEntry?.doi || '';
  const pdf = article.pdf || directoryEntry?.pdf || '';
  const pdfFolder = article.pdfFolder || (category === 'topic' ? 'topics' : 'papers');
  const canonicalPath =
    article.canonicalPath ||
    (category === 'topic' || category === 'concept' || category === 'data'
      ? `/topics/${encodeURIComponent(slug)}`
      : `/papers/${encodeURIComponent(slug)}`);

  const checkedHere = Array.isArray(molecules.checked_here) ? molecules.checked_here : [];
  const relatedAndCandidates = Array.isArray(molecules.related_and_candidates)
    ? molecules.related_and_candidates
    : [];
  const textMentions = Array.isArray(molecules.text_mentions) ? molecules.text_mentions : [];
  const isolatedConflicts = Array.isArray(molecules.isolated_conflicts) ? molecules.isolated_conflicts : [];
  const excludedConflictCount = molecules.excluded_conflict_count ?? isolatedConflicts.length;

  // Infobox Core Material 2D SVG Thumbnails (strictly exclude conflicts)
  const infoboxMols = [...checkedHere, ...relatedAndCandidates.filter((m) => m.has_structure !== false && m.svg_url)]
    .filter((m) => m.identity_status !== 'conflict' && m.identity_status !== 'invalid_structure' && m.svg_url)
    .slice(0, 4);

  const infoboxThumbsHtml = infoboxMols.length
    ? `<div class="wiki-infobox-thumbs">
        ${infoboxMols
          .map(
            (m) => `
          <a href="/molecules/${encodeURIComponent(m.id)}" class="wiki-infobox-thumb-item" style="text-decoration:none;">
            <img src="${escapeHtml(m.svg_url)}" alt="${escapeHtml(m.name)} 2D 结构" loading="lazy">
            <div class="wiki-infobox-thumb-name">${escapeHtml(m.name)}</div>
          </a>`
          )
          .join('')}
       </div>`
    : '';

  // Deduplicate infobox rows against structured DOI / PageCount / Journal rows
  const skipLabels = new Set(['doi', '原文篇幅', '篇幅']);
  const extraInfoboxRows = (Array.isArray(rendered.infoboxRows) ? rendered.infoboxRows : []).filter(
    (row) => !skipLabels.has(String(row.label || '').trim().toLowerCase())
  );

  const infoboxRowsHtml = `
    ${
      article.journal || article.year
        ? `<tr><th>期刊／年份</th><td>${escapeHtml([article.journal, article.year].filter(Boolean).join(' · '))}</td></tr>`
        : ''
    }
    ${
      doi
        ? `<tr>
            <th>DOI</th>
            <td>
              <div style="display:flex; flex-direction:column; gap:4px;">
                <a href="https://doi.org/${encodeURIComponent(doi)}" target="_blank" rel="noopener" class="mono" style="font-size:0.78rem; word-break:break-all;">${escapeHtml(doi)}</a>
                <div>
                  <button type="button" class="btn-copy" data-copy="${escapeHtml(doi)}">复制 DOI</button>
                </div>
              </div>
            </td>
           </tr>`
        : ''
    }
    ${
      article.pageCount || pdf
        ? `<tr>
            <th>原文 PDF</th>
            <td>
              <div style="display:flex; flex-wrap:wrap; align-items:center; gap:6px;">
                ${article.pageCount ? `<span class="tabular-nums">${escapeHtml(article.pageCount)} 页</span>` : ''}
                ${pdf ? renderSplitReaderTrigger({ file: pdf, folder: pdfFolder, page: 1, label: '分屏阅读 #page=1' }) : ''}
                ${pdf ? `<a href="/assets/${encodeURIComponent(pdfFolder)}/${encodeURIComponent(pdf)}" target="_blank" rel="noopener" class="btn btn-sm">下载/原 PDF</a>` : ''}
              </div>
            </td>
           </tr>`
        : ''
    }
    ${extraInfoboxRows
      .map(
        (r) =>
          `<tr><th>${escapeHtml(r.label)}</th><td>${r.valueHtml || escapeHtml(r.valueText || '')}</td></tr>`
      )
      .join('')}
  `;

  const infoboxHtml = `
  <aside class="wiki-infobox" aria-label="文献与材料信息盒">
    <div class="wiki-infobox-title">
      <span>${escapeHtml(getCategoryLabel(category))}信息盒</span>
      <span class="badge badge-neutral">${escapeHtml(category)}</span>
    </div>
    ${infoboxThumbsHtml}
    <table class="wiki-infobox-table">
      <tbody>
        ${infoboxRowsHtml || '<tr><td colspan="2" style="color:var(--ink-subtle);">暂无额外结构化信息</td></tr>'}
      </tbody>
    </table>
  </aside>`;

  // Shizu 2022 explicit context attribution banner
  const isShizu = Boolean(article.isShizu2022) || slug === 'shizu-2022';
  const attributionBannerHtml =
    article.attributionNotice || isShizu
      ? `<div class="wiki-banner wiki-banner-info">
          <div class="wiki-banner-title">
            <span class="badge badge-accent">实验来源归属提示</span>
            <span>${escapeHtml(article.attributionNotice || '实验参照来自：Hatakeyama 2016（非本篇新实验）')}</span>
          </div>
          <div style="font-size:0.84rem; color:var(--ink-muted);">
            结构归属：待核（候选母体 <a href="/molecules/LIB-A501B12F12E27B46"><code>LIB-A501B12F12E27B46</code></a> · DABNA-1 中性结构）；本文主要为激发态动力学理论计算与修正。
          </div>
        </div>`
      : '';

  // Molecules section (3 strict groups)
  const hasAnyMolecules =
    checkedHere.length || relatedAndCandidates.length || textMentions.length || isolatedConflicts.length;

  const moleculesSectionHtml = `
  <section id="sec-molecules" class="mol-section-block">
    <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px;">
      <h2 style="margin:0;">相关分子与性质</h2>
      ${
        excludedConflictCount > 0
          ? `<span class="badge badge-conflict">已隔离 ${excludedConflictCount} 条冲突条目（不计入聚合统计）</span>`
          : ''
      }
    </div>
    ${
      !hasAnyMolecules
        ? '<p style="color:var(--ink-subtle); font-size:0.9rem; margin-top:10px;">本页暂未关联分子库条目。</p>'
        : ''
    }
    ${
      checkedHere.length
        ? `<div class="mol-group-heading">
            <span class="badge badge-checked">Group 1 · 本篇已核原图 (${checkedHere.length})</span>
            <span style="font-size:0.82rem; font-weight:400; color:var(--ink-muted);">与原文 Scheme / Figure 一一核对</span>
           </div>
           <div class="mol-card-grid">
            ${checkedHere.map((m) => renderArticleMoleculeCard(m, { group: 'checked_here', fallbackFile: pdf, fallbackFolder: pdfFolder })).join('')}
           </div>`
        : ''
    }
    ${
      relatedAndCandidates.length
        ? `<div class="mol-group-heading">
            <span class="badge badge-neutral">Group 2 · 相关材料与待核候选 (${relatedAndCandidates.length})</span>
           </div>
           <div class="mol-card-grid">
            ${relatedAndCandidates.map((m) => renderArticleMoleculeCard(m, { group: 'related', fallbackFile: pdf, fallbackFolder: pdfFolder })).join('')}
           </div>`
        : ''
    }
    ${
      textMentions.length
        ? `<div class="wiki-banner wiki-banner-warning" style="margin-top:16px;">
            <div class="wiki-banner-title">
              <span class="badge badge-pending">正文提及的候选结构（待核归属）</span>
              <span>仅按正文名称匹配，绝不盲目归入本篇实测</span>
            </div>
            <div style="font-size:0.83rem; color:var(--ink-muted); margin-bottom:10px;">
              以下结构在正文/摘要中提及但未建立本篇直接分子归属，其分子库内现有数值可能来自其他 DOI（例如 <code>10.1016/j.cclet.2025.111967</code>），请先对照原件核图：
            </div>
            <div class="mol-card-grid">
              ${textMentions.map((m) => renderArticleMoleculeCard(m, { group: 'text_mention', fallbackFile: pdf, fallbackFolder: pdfFolder })).join('')}
            </div>
           </div>`
        : ''
    }
    ${
      isolatedConflicts.length
        ? `<div class="mol-conflict-zone">
            <div class="mol-conflict-zone-header">
              <span>⚠ Group 3 · 来源冲突／已隔离条目（默认不计入聚合统计）</span>
              <span class="badge badge-conflict">${isolatedConflicts.length} 条已隔离</span>
            </div>
            <p style="font-size:0.83rem; color:var(--red); margin:0 0 10px;">
              以下条目存在形式电荷或化学身份冲突，已从上方核图与统计中严格剥离，点击前即可辨别：
            </p>
            <div class="mol-card-grid">
              ${isolatedConflicts.map((m) => renderArticleMoleculeCard(m, { group: 'conflict', fallbackFile: pdf, fallbackFolder: pdfFolder })).join('')}
            </div>
           </div>`
        : ''
    }
  </section>`;

  // P2 Bidirectional Relations Footer (visible, never collapsed)
  const relationGroups = Array.isArray(relations.groups) ? relations.groups : [];
  const relationsTotal = relations.total ?? relationGroups.reduce((acc, g) => acc + (g.items?.length || 0), 0);

  const relationsFooterHtml = `
  <section id="sec-relations" class="relations-footer">
    <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px;">
      <h2 style="margin:0;">论文双向关系与原文证据 (${relationsTotal})</h2>
      <span style="font-size:0.82rem; color:var(--ink-subtle);">同步自 <code>paper-relations.yml</code> 7 类双向边</span>
    </div>
    ${
      relationGroups.length
        ? `<div class="relations-grid">
            ${relationGroups
              .map(
                (grp) => `
              <div class="relation-group-card">
                <div class="relation-group-title">
                  <span>${escapeHtml(grp.label || grp.kind)}</span>
                  <span class="badge badge-neutral tabular-nums">${grp.items?.length || 0}</span>
                </div>
                ${(grp.items || [])
                  .map((item) => {
                    const targetHref = item.targetRoute || `/papers/${encodeURIComponent(item.targetSlug)}`;
                    const evList = Array.isArray(item.evidence) ? item.evidence : [];
                    const firstEvPage = item.evidencePage || evList[0]?.page;
                    const firstEvFile = item.evidenceFile || evList[0]?.file || pdf;
                    const firstEvFolder = item.evidenceFolder || evList[0]?.folder || pdfFolder;
                    const isOutgoing = item.direction === 'outgoing' || item.direction === 'out';
                    return `
                    <div class="relation-item">
                      <div style="display:flex; flex-wrap:wrap; align-items:center; gap:6px;">
                        <span class="badge ${isOutgoing ? 'badge-accent' : 'badge-neutral'}">${escapeHtml(item.directionLabel || (isOutgoing ? '本篇 → 对方' : '对方 → 本篇'))}</span>
                        <a href="${escapeHtml(targetHref)}" style="font-weight:600;">${escapeHtml(item.targetTitle || item.targetSlug)}</a>
                      </div>
                      ${item.note ? `<div style="color:var(--ink-muted); margin-top:3px;">${escapeHtml(item.note)}</div>` : ''}
                      ${
                        firstEvFile && firstEvPage
                          ? `<div style="margin-top:4px; display:flex; flex-wrap:wrap; gap:4px;">
                              ${
                                evList.length
                                  ? evList
                                      .slice(0, 3)
                                      .map((ev) =>
                                        ev.file && ev.page
                                          ? renderSplitReaderTrigger({
                                              file: ev.file,
                                              folder: ev.folder || 'papers',
                                              page: ev.page,
                                              label: `#page=${ev.page}${ev.section ? ` · ${ev.section}` : ''}`
                                            })
                                          : ''
                                      )
                                      .join('')
                                  : renderSplitReaderTrigger({
                                      file: firstEvFile,
                                      folder: firstEvFolder,
                                      page: firstEvPage,
                                      label: `#page=${firstEvPage}`
                                    })
                              }
                             </div>`
                          : ''
                      }
                    </div>`;
                  })
                  .join('')}
              </div>`
              )
              .join('')}
           </div>`
        : '<p style="color:var(--ink-subtle); font-size:0.9rem; margin-top:10px;">本篇暂无关系网络边记录。</p>'
    }
  </section>`;

  // Bottom Skeleton Navbox (nav.wiki-navbox)
  const navboxList = Array.isArray(navboxes) ? navboxes : [];
  const navboxesHtml = navboxList.length
    ? navboxList
        .map((nb) => {
          const titleHref = nb.titleRoute || (nb.titleSlug ? `/topics/${encodeURIComponent(nb.titleSlug)}` : '');
          const groups = Array.isArray(nb.groups) ? nb.groups : [];
          return `
          <nav class="wiki-navbox" aria-label="${escapeHtml(nb.title || '骨架与专题导航')}">
            <div class="wiki-navbox-title">
              ${titleHref ? `<a href="${escapeHtml(titleHref)}">${escapeHtml(nb.title)}</a>` : escapeHtml(nb.title)}
            </div>
            ${groups
              .map(
                (g) => `
              <div class="wiki-navbox-row">
                ${g.label ? `<strong style="min-width:110px;">${escapeHtml(g.label)}</strong>` : ''}
                ${(g.members || [])
                  .map((m) =>
                    m.active
                      ? `<span class="wiki-navbox-item is-current">${escapeHtml(m.title || m.slug)}</span>`
                      : `<a href="${escapeHtml(m.route || `/papers/${encodeURIComponent(m.slug)}`)}" class="wiki-navbox-item">${escapeHtml(m.title || m.slug)}</a>`
                  )
                  .join(' · ')}
              </div>`
              )
              .join('')}
          </nav>`;
        })
        .join('')
    : '';

  // Sticky Left TOC
  const tocItems = [
    ...(Array.isArray(rendered.toc) ? rendered.toc : []),
    { id: 'sec-molecules', text: '相关分子与性质', level: 2 },
    { id: 'sec-relations', text: `论文双向关系 (${relationsTotal})`, level: 2 }
  ];

  const tocHtml = `
  <aside class="wiki-toc" id="wiki-toc" aria-label="页面目录">
    <div class="wiki-toc-header">
      <span>目录</span>
      <button type="button" class="btn btn-sm wiki-toc-mobile-btn" id="toc-mobile-toggle" aria-expanded="true">展开/收起</button>
    </div>
    <ul class="wiki-toc-list">
      ${tocItems
        .map(
          (item) => `
        <li class="toc-level-${item.level || 2}">
          <a href="#${escapeHtml(item.id)}" data-toc-target="${escapeHtml(item.id)}">${escapeHtml(item.text)}</a>
        </li>`
        )
        .join('')}
    </ul>
  </aside>`;

  const aliases = Array.isArray(article.aliases) ? article.aliases : [];
  const keywords = Array.isArray(article.keywords) ? article.keywords : [];
  const revCount = auditMeta?.revisionCount ?? 0;

  const bodyHtml = `
  <div class="wiki-article-shell">
    ${tocHtml}

    <article class="wiki-article">
      <div class="wiki-article-header">
        <div>
          <div class="wiki-article-meta">
            <span class="badge badge-accent">${escapeHtml(getCategoryLabel(category))}</span>
            ${doi ? `<span class="badge badge-neutral mono">${escapeHtml(doi)}</span>` : ''}
            ${keywords.slice(0, 6).map((kw) => `<span class="badge badge-neutral">${escapeHtml(kw)}</span>`).join('')}
          </div>
          <h1>${escapeHtml(title)}</h1>
          ${
            aliases.length
              ? `<div style="font-size:0.82rem; color:var(--ink-subtle);">别名：${escapeHtml(aliases.slice(0, 5).join(' · '))}</div>`
              : ''
          }
        </div>
        <div style="display:flex; flex-direction:column; align-items:flex-end; gap:6px; flex-shrink:0;">
          <button
            type="button"
            class="btn btn-sm"
            id="open-audit-drawer-btn"
            data-audit-slug="${escapeHtml(slug)}"
            aria-expanded="false"
            aria-controls="audit-drawer"
          >
            审计与修订历史${revCount ? ` (${revCount})` : ''}
          </button>
          ${pdf ? renderSplitReaderTrigger({ file: pdf, folder: pdfFolder, page: 1, label: '打开原文分屏对照', className: 'btn btn-sm btn-primary' }) : ''}
        </div>
      </div>

      ${attributionBannerHtml}

      <div class="wiki-clearfix">
        ${infoboxHtml}

        ${rendered.introHtml ? `<div class="wiki-intro">${rendered.introHtml}</div>` : ''}

        <div class="wiki-prose">
          ${rendered.bodyHtml || ''}
        </div>

        ${rendered.relatedHtml ? `<div class="wiki-related-box">${rendered.relatedHtml}</div>` : ''}

        ${rendered.sourcesHtml ? `<div id="sec-sources" class="wiki-sources">${rendered.sourcesHtml}</div>` : ''}
      </div>

      ${moleculesSectionHtml}
      ${relationsFooterHtml}
      ${navboxesHtml}
    </article>
  </div>`;

  return renderLayout({
    title,
    activeNav: category === 'paper' ? 'papers' : 'topics',
    canonicalPath,
    bodyHtml
  });
}

export default {
  renderArticlePage
};
