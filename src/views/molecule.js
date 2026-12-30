import { escapeHtml, formatShortId, getIdentityBadgeInfo, renderLayout } from './layout.js';

function renderSplitReaderBtn({ file, folder = 'papers', page = 1, label }) {
  if (!file) return '';
  const p = Number(page) > 0 ? Number(page) : 1;
  const text = label || `#page=${p}`;
  return `<a href="/reader?file=${encodeURIComponent(file)}&folder=${encodeURIComponent(folder || 'papers')}&page=${p}"
    class="page-ref-btn"
    data-reader-file="${escapeHtml(file)}"
    data-reader-folder="${escapeHtml(folder || 'papers')}"
    data-reader-page="${p}">${escapeHtml(text)}</a>`;
}

function renderNumber(n) {
  const num = Number(n);
  if (!Number.isFinite(num)) return '0';
  return num.toLocaleString('en-US');
}

function renderIndexCard(item, isConflict = false) {
  const badge = getIdentityBadgeInfo(item.identity_status, true);
  const href = `/molecules/${encodeURIComponent(item.id)}`;
  const shortId = item.shortId || formatShortId(item.id);
  const svgUrl = item.svg_url || (item.has_structure !== false && item.smiles ? `/api/molecules/${encodeURIComponent(item.id)}/structure.svg` : '');

  return `
  <article class="mol-card ${isConflict ? 'is-conflict' : item.identity_status === 'source_figure_checked' ? 'is-checked-here' : ''}">
    <div class="mol-card-top">
      <a href="${href}" class="mol-card-svg">
        ${
          svgUrl
            ? `<img src="${escapeHtml(svgUrl)}" alt="${escapeHtml(item.name || item.id)} 2D 结构" loading="lazy">`
            : '<span style="font-size:0.74rem; color:var(--ink-subtle);">无 2D 结构</span>'
        }
      </a>
      <div style="min-width:0; flex:1;">
        <div style="display:flex; flex-wrap:wrap; align-items:center; gap:6px;">
          <a href="${href}" style="font-weight:700; font-size:0.98rem;">${escapeHtml(item.name || item.id)}</a>
          <span class="badge ${badge.cls}">${escapeHtml(item.status_label || badge.label)}</span>
        </div>
        <div class="mol-card-tags">
          <span class="badge badge-neutral mono">${escapeHtml(shortId)}</span>
          ${item.formula_html ? `<span class="badge badge-neutral">${item.formula_html}</span>` : ''}
          ${item.record_count ? `<span class="badge badge-neutral tabular-nums">${renderNumber(item.record_count)} 条记录</span>` : ''}
          ${item.curve_count ? `<span class="badge badge-accent tabular-nums">${renderNumber(item.curve_count)} 条曲线</span>` : ''}
        </div>
      </div>
    </div>
    ${
      isConflict && item.identity_review
        ? `<div style="font-size:0.82rem; color:var(--red); line-height:1.45;">
            <div style="margin-bottom:4px;"><span class="badge badge-conflict">已隔离 · 不混入统计</span></div>
            ${escapeHtml(item.identity_review)}
           </div>`
        : ''
    }
    ${
      item.smiles
        ? `<div class="mono" style="font-size:0.74rem; color:var(--ink-subtle); overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${escapeHtml(item.smiles)}</div>`
        : ''
    }
  </article>`;
}

/**
 * Render Molecule Database Browser (/molecules).
 */
export function renderMoleculesIndexPage({ query = '', filters = {}, result = {} }) {
  const q = filters.q ?? query ?? '';
  const scope = filters.scope ?? 'mr';
  const identity = filters.identity ?? '';
  const metric = filters.metric ?? '';
  const unit = filters.unit ?? '';
  const min = filters.min ?? '';
  const max = filters.max ?? '';
  const kindCategory = filters.kind_category ?? '';
  const curveType = filters.curve_type ?? '';
  const paper = filters.paper ?? '';
  const page = Number(result.page || filters.page || 1);
  const pageSize = Number(result.pageSize || 24);
  const total = Number(result.total || 0);
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  const rawItems = Array.isArray(result.items) ? result.items : [];
  const explicitConflicts = Array.isArray(result.conflictItems) ? result.conflictItems : [];
  const normalItems = rawItems.filter(
    (m) => m.identity_status !== 'conflict' && m.identity_status !== 'invalid_structure'
  );
  const conflictItems =
    explicitConflicts.length > 0
      ? explicitConflicts
      : rawItems.filter((m) => m.identity_status === 'conflict' || m.identity_status === 'invalid_structure');

  const identityOptions = [
    { val: '', label: '全部状态' },
    { val: 'source_figure_checked', label: '已核原图 (checked)' },
    { val: 'valid', label: 'SMILES 可解析 (valid)' },
    { val: 'structure_pending', label: '结构待核 (pending)' },
    { val: 'conflict', label: '身份冲突 · 已隔离 (conflict)' },
    { val: 'invalid_structure', label: '源表结构无效 (invalid)' }
  ];

  function buildPageHref(targetPage) {
    const params = new URLSearchParams();
    if (q) params.set('q', q);
    if (scope) params.set('scope', scope);
    if (identity) params.set('identity', identity);
    if (metric) params.set('metric', metric);
    if (unit) params.set('unit', unit);
    if (min !== '') params.set('min', String(min));
    if (max !== '') params.set('max', String(max));
    if (kindCategory) params.set('kind_category', kindCategory);
    if (curveType) params.set('curve_type', curveType);
    if (paper) params.set('paper', paper);
    params.set('page', String(targetPage));
    return `/molecules?${params.toString()}`;
  }

  const conflictSectionHtml = conflictItems.length
    ? `<section class="mol-conflict-zone" style="margin-bottom:20px;">
        <div class="mol-conflict-zone-header">
          <span>⚠ 来源冲突／已隔离条目（点击前即可辨别身份，默认不计入聚合统计）</span>
          <span class="badge badge-conflict">${conflictItems.length} 条隔离</span>
        </div>
        <div class="mol-card-grid">
          ${conflictItems.map((m) => renderIndexCard(m, true)).join('')}
        </div>
      </section>`
    : '';

  const normalSectionHtml = normalItems.length
    ? `<div class="mol-card-grid">${normalItems.map((m) => renderIndexCard(m, false)).join('')}</div>`
    : !conflictItems.length
      ? '<div class="wiki-card">未找到符合条件的分子条目，请尝试放宽过滤条件。</div>'
      : '';

  const bodyHtml = `
  <section class="wiki-card" style="margin-bottom:18px;">
    <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px; margin-bottom:12px;">
      <div>
        <h1 style="margin:0 0 4px; font-size:1.45rem;">MR-TADF 分子与材料结构库</h1>
        <div style="font-size:0.86rem; color:var(--ink-muted);">
          共匹配 <strong class="tabular-nums">${renderNumber(total)}</strong> 条记录；优先展示 <code>已核原图</code> 结构，冲突条目显式隔离。
        </div>
      </div>
      <div style="display:flex; gap:8px; flex-wrap:wrap;">
        <a href="/molecules?identity=source_figure_checked" class="btn btn-sm ${identity === 'source_figure_checked' ? 'btn-primary' : ''}">只看已核原图</a>
        <a href="/molecules?identity=conflict" class="btn btn-sm ${identity === 'conflict' ? 'btn-primary' : ''}">查看冲突隔离队列</a>
      </div>
    </div>

    <form action="/molecules" method="get" class="desk-controls-row">
      <div class="desk-field" style="flex:1 1 210px;">
        <label for="mol-q">名称 / 别名 / ID / SMILES</label>
        <input id="mol-q" name="q" type="text" value="${escapeHtml(q)}" placeholder="例如 DABNA-1 / 5Cz-BN / ν-DABNA">
      </div>
      <div class="desk-field">
        <label for="mol-scope">库范围</label>
        <select id="mol-scope" name="scope">
          <option value="mr" ${scope === 'mr' ? 'selected' : ''}>MR-TADF 核心库</option>
          <option value="all" ${scope === 'all' ? 'selected' : ''}>全量扩展库 (338k+)</option>
        </select>
      </div>
      <div class="desk-field">
        <label for="mol-identity">核图与身份状态</label>
        <select id="mol-identity" name="identity">
          ${identityOptions.map((o) => `<option value="${escapeHtml(o.val)}" ${identity === o.val ? 'selected' : ''}>${escapeHtml(o.label)}</option>`).join('')}
        </select>
      </div>
      <div class="desk-field">
        <label for="mol-metric">指标名</label>
        <input id="mol-metric" name="metric" type="text" value="${escapeHtml(metric)}" placeholder="例如 EQE / PL / FWHM">
      </div>
      <div class="desk-field">
        <label for="mol-unit">单位</label>
        <input id="mol-unit" name="unit" type="text" value="${escapeHtml(unit)}" placeholder="nm / % / h" style="width:82px;">
      </div>
      <div class="desk-field">
        <label for="mol-min">最小值</label>
        <input id="mol-min" name="min" type="number" step="any" value="${escapeHtml(min)}" style="width:82px;">
      </div>
      <div class="desk-field">
        <label for="mol-max">最大值</label>
        <input id="mol-max" name="max" type="number" step="any" value="${escapeHtml(max)}" style="width:82px;">
      </div>
      <div class="desk-field">
        <label for="mol-curve">曲线类型</label>
        <input id="mol-curve" name="curve_type" type="text" value="${escapeHtml(curveType)}" placeholder="PL / EL / decay" style="width:110px;">
      </div>
      <input type="hidden" name="kind_category" value="${escapeHtml(kindCategory)}">
      <input type="hidden" name="paper" value="${escapeHtml(paper)}">
      <button type="submit" class="btn btn-primary">筛选分子</button>
      <a href="/molecules" class="btn">重置</a>
    </form>
  </section>

  ${conflictSectionHtml}
  ${normalSectionHtml}

  <div style="display:flex; justify-content:space-between; align-items:center; margin-top:20px; font-size:0.86rem;">
    <span class="tabular-nums" style="color:var(--ink-muted);">第 ${page} / ${totalPages} 页</span>
    <div style="display:flex; gap:8px;">
      ${page > 1 ? `<a href="${escapeHtml(buildPageHref(page - 1))}" class="btn btn-sm">← 上一页</a>` : ''}
      ${page < totalPages ? `<a href="${escapeHtml(buildPageHref(page + 1))}" class="btn btn-sm">下一页 →</a>` : ''}
    </div>
  </div>
  `;

  return renderLayout({
    title: q ? `分子库：${q}` : '分子库',
    activeNav: 'molecules',
    query: q,
    canonicalPath: '/molecules',
    bodyHtml
  });
}

/**
 * Render Molecule & Properties Encyclopedia Detail Page (/molecules/:id).
 */
export function renderMoleculeDetailPage({ detail = {}, records = {}, curvesSummary = {} }) {
  const id = detail.id || '';
  const name = detail.name || id;
  const status = detail.identity_status || 'valid';
  const badge = getIdentityBadgeInfo(status, true);
  const isConflict = status === 'conflict' || status === 'invalid_structure';

  const aliases = Array.isArray(detail.aliases) ? detail.aliases : [];
  const candidates = Array.isArray(detail.identity_candidates) ? detail.identity_candidates : [];
  const nameCollisions = Array.isArray(detail.name_collisions) ? detail.name_collisions : [];
  const textMentionPapers = Array.isArray(detail.text_mention_papers) ? detail.text_mention_papers : [];
  const linkedPapers = Array.isArray(detail.papers) ? detail.papers : [];
  const structuralRelations = Array.isArray(detail.structural_relations) ? detail.structural_relations : [];
  const recordItems = Array.isArray(records.items) ? records.items : [];
  const obsTotal = records.total ?? detail.counts?.observations ?? recordItems.length;

  const sourcePaper = detail.source_paper || null;
  const neutralMate = detail.conflict_neutral_mate || null;
  const excludedConflictCount = detail.excluded_conflict_count ?? 0;

  // Conflict Isolation Banner (P0)
  const conflictBannerHtml = isConflict
    ? `<div class="wiki-banner wiki-banner-conflict">
        <div class="wiki-banner-title">
          <span class="badge badge-conflict">${escapeHtml(detail.status_label || badge.label)}</span>
          <span>P0 来源冲突已隔离 · 默认不计入聚合统计</span>
        </div>
        ${detail.identity_review ? `<p style="margin:6px 0; font-size:0.88rem;">${escapeHtml(detail.identity_review)}</p>` : ''}
        ${
          neutralMate
            ? `<div style="margin-top:8px; display:flex; align-items:center; flex-wrap:wrap; gap:8px;">
                <span>对应中性／已核原图母体：</span>
                <a href="${escapeHtml(neutralMate.route || `/molecules/${encodeURIComponent(neutralMate.id)}`)}" class="btn btn-sm btn-primary">
                  ${escapeHtml(neutralMate.name || neutralMate.id)} (${escapeHtml(neutralMate.id)})
                </a>
               </div>`
            : ''
        }
      </div>`
    : '';

  // P1 Bidirectional Candidate Hints
  const hasCandidateHints = candidates.length || nameCollisions.length || textMentionPapers.length;
  const candidateHintsHtml = hasCandidateHints
    ? `<section class="wiki-banner wiki-banner-warning" aria-label="同名待核候选关联">
        <div class="wiki-banner-title">
          <span class="badge badge-pending">P1 同名待核候选关联</span>
          <span>存在同名但未并入同一分子实体的候选项，请并排跳转核图（不自动合并其他 DOI 数值）</span>
        </div>
        ${
          candidates.length
            ? `<div style="margin-top:8px; display:flex; flex-direction:column; gap:8px;">
                ${candidates
                  .map((c) => {
                    const targetId = c.target_id || c.id || '';
                    const targetRoute = c.route || `/molecules/${encodeURIComponent(targetId)}`;
                    const recCount = c.record_count ?? 0;
                    const linkedSlug = c.paper_slug || c.slug || '';
                    const linkedTitle = c.paper_title || linkedSlug;
                    const evFile = c.file || '';
                    const evPage = c.page || 1;
                    return `
                    <div style="background:var(--bg-surface); border:1px solid var(--amber-border); border-radius:var(--radius); padding:10px 12px; display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px;">
                      <div>
                        <div>
                          <strong>${escapeHtml(c.name || name)}</strong>
                          <code style="margin-left:6px;">${escapeHtml(targetId)}</code>
                          ${c.status_label ? `<span class="badge badge-pending" style="margin-left:6px;">${escapeHtml(c.status_label)}</span>` : ''}
                        </div>
                        <div style="font-size:0.82rem; color:var(--ink-muted); margin-top:3px;">
                          ${recCount ? `关联 <strong>${renderNumber(recCount)}</strong> 条研究台记录` : '候选关联记录'}
                          ${linkedTitle ? ` · 来自论文 <a href="/papers/${encodeURIComponent(linkedSlug)}">${escapeHtml(linkedTitle)}</a>` : ''}
                          ${c.reason ? ` · ${escapeHtml(c.reason)}` : ''}
                        </div>
                      </div>
                      <div style="display:flex; gap:6px; flex-wrap:wrap;">
                        <a href="${escapeHtml(targetRoute)}" class="btn btn-sm btn-primary">并排查看候选条目</a>
                        ${evFile ? renderSplitReaderBtn({ file: evFile, folder: c.folder || 'papers', page: evPage, label: `核原图 #page=${evPage}` }) : ''}
                      </div>
                    </div>`;
                  })
                  .join('')}
               </div>`
            : ''
        }
        ${
          nameCollisions.length
            ? `<div style="margin-top:8px; font-size:0.83rem;">
                <strong>库内同名条目（不同化学身份或待复核）：</strong>
                ${nameCollisions
                  .map((nc) => {
                    const ncBadge = getIdentityBadgeInfo(nc.identity_status, true);
                    return `<a href="/molecules/${encodeURIComponent(nc.id)}" class="btn btn-sm" style="margin:3px 4px 0 0;">
                      ${escapeHtml(nc.name || nc.id)} (${escapeHtml(formatShortId(nc.id))}) · ${escapeHtml(ncBadge.label)}
                    </a>`;
                  })
                  .join('')}
               </div>`
            : ''
        }
        ${
          textMentionPapers.length
            ? `<div style="margin-top:10px; font-size:0.84rem; border-top:1px solid var(--amber-border); padding-top:8px;">
                <strong>正文提及此名称但尚未建立结构归属的论文：</strong>
                <div style="display:flex; flex-wrap:wrap; gap:8px; margin-top:6px;">
                  ${textMentionPapers
                    .map(
                      (tp) => `
                    <div style="background:var(--bg-surface); border:1px solid var(--border); border-radius:4px; padding:6px 10px;">
                      <a href="${escapeHtml(tp.route || `/papers/${encodeURIComponent(tp.slug)}`)}" style="font-weight:600;">${escapeHtml(tp.title || tp.slug)}</a>
                      ${tp.doi ? `<span class="mono" style="font-size:0.76rem; color:var(--ink-subtle); margin-left:6px;">${escapeHtml(tp.doi)}</span>` : ''}
                      ${tp.file ? renderSplitReaderBtn({ file: tp.file, folder: tp.folder || 'papers', page: tp.page || 1, label: `#page=${tp.page || 1}` }) : ''}
                    </div>`
                    )
                    .join('')}
                </div>
               </div>`
            : ''
        }
      </section>`
    : '';

  // Right-Hand Chemical Infobox
  const chemInfoboxHtml = `
  <aside class="chem-infobox" aria-label="分子化学信息盒">
    <div class="wiki-infobox-title">
      <span>${escapeHtml(name)}</span>
      <span class="badge ${badge.cls}">${escapeHtml(detail.status_label || badge.label)}</span>
    </div>
    <div class="wiki-infobox-svg">
      ${
        detail.has_structure !== false && detail.svg_url
          ? `<img src="${escapeHtml(detail.svg_url)}" alt="${escapeHtml(name)} RDKit 2D 分子结构">`
          : '<div style="padding:32px 10px; color:var(--ink-subtle); font-size:0.86rem;">暂无可解析 2D 结构</div>'
      }
    </div>
    <table class="wiki-infobox-table">
      <tbody>
        <tr>
          <th>分子式</th>
          <td>${detail.formula_html || escapeHtml(detail.formula_text || '—')}</td>
        </tr>
        <tr>
          <th>分子量</th>
          <td class="tabular-nums">
            ${
              detail.molecular_weight
                ? `${escapeHtml(detail.molecular_weight)} g/mol${detail.exact_mass ? `<br><span style="font-size:0.76rem; color:var(--ink-subtle);">Exact: ${escapeHtml(detail.exact_mass)}</span>` : ''}`
                : '—'
            }
          </td>
        </tr>
        <tr>
          <th>规范 SMILES</th>
          <td>
            ${
              (detail.canonical_smiles || detail.smiles)
                ? `<code class="smiles-code">${escapeHtml(detail.canonical_smiles || detail.smiles)}</code>
                   <button type="button" class="btn-copy" data-copy="${escapeHtml(detail.canonical_smiles || detail.smiles)}">复制 SMILES</button>`
                : '<span style="color:var(--ink-subtle);">待补充</span>'
            }
          </td>
        </tr>
        <tr>
          <th>核图状态</th>
          <td><span class="badge ${badge.cls}">${escapeHtml(detail.status_label || badge.label)}</span></td>
        </tr>
        ${
          aliases.length
            ? `<tr><th>常用别名</th><td style="font-size:0.8rem;">${escapeHtml(aliases.join(' · '))}</td></tr>`
            : ''
        }
        ${
          sourcePaper
            ? `<tr>
                <th>原图核验</th>
                <td>
                  <a href="${escapeHtml(sourcePaper.route || `/papers/${encodeURIComponent(sourcePaper.slug)}`)}">${escapeHtml(sourcePaper.title || sourcePaper.slug)}</a>
                  <div style="margin-top:4px;">
                    ${sourcePaper.figure ? `<span class="badge badge-neutral">${escapeHtml(sourcePaper.figure)}</span> ` : ''}
                    ${sourcePaper.file ? renderSplitReaderBtn({ file: sourcePaper.file, folder: sourcePaper.folder || 'papers', page: sourcePaper.page || 1, label: `电子页 ${sourcePaper.page || 1}` }) : ''}
                  </div>
                </td>
               </tr>`
            : ''
        }
        <tr>
          <th>关联统计</th>
          <td class="tabular-nums" style="font-size:0.81rem;">
            性质记录 ${renderNumber(obsTotal)} · 文献 ${renderNumber(linkedPapers.length)} · 曲线 ${renderNumber(curvesSummary.total ?? detail.counts?.curves ?? 0)}
          </td>
        </tr>
      </tbody>
    </table>
  </aside>`;

  // Interactive Chart Section (P1)
  const totalCurves = Number(curvesSummary.total ?? detail.counts?.curves ?? 0);
  const dupGroupsCount = Number(curvesSummary.duplicateGroupCount ?? detail.counts?.duplicate_curve_groups ?? 0);
  const chartSectionHtml = `
  <section class="chart-panel" id="molecule-chart-section">
    <div class="chart-toolbar">
      <div>
        <h2 style="margin:0; font-size:1.15rem;">数字化光谱 / 衰减 / 器件曲线 (${renderNumber(totalCurves)})</h2>
        <div style="font-size:0.82rem; color:var(--ink-muted);">
          主来源：<code>desk8.curve</code> + <code>molecules.curve_series</code> 富集；拆分介质、温度、浓度、主体与激发波长条件
          ${dupGroupsCount > 0 ? ` · <span class="badge badge-clue">含 ${dupGroupsCount} 组完全重复点列标注</span>` : ''}
        </div>
      </div>
      <div style="display:flex; gap:8px; flex-wrap:wrap;">
        <a href="/api/molecules/${encodeURIComponent(id)}/curves/export?mode=by_source" class="btn btn-sm" download>按来源导出 CSV (by_source)</a>
        <a href="/api/molecules/${encodeURIComponent(id)}/curves/export?mode=deduplicated" class="btn btn-sm btn-primary" download>按去重分组导出 CSV (deduplicated)</a>
      </div>
    </div>
    <div id="molecule-chart-root" data-molecule-id="${escapeHtml(id)}" data-curve-count="${totalCurves}">
      ${
        totalCurves > 0
          ? '<p style="color:var(--ink-subtle); font-size:0.88rem;">正在加载交互式曲线图表…</p>'
          : '<p style="color:var(--ink-subtle); font-size:0.88rem;">该条目暂无数字化曲线数据。</p>'
      }
    </div>
  </section>`;

  // Linked Papers Table
  const papersTableHtml = linkedPapers.length
    ? `<div class="table-scroll">
        <table class="data-table">
          <thead>
            <tr>
              <th>论文</th>
              <th>DOI</th>
              <th>关系 / 核图状态</th>
              <th>原文定位</th>
            </tr>
          </thead>
          <tbody>
            ${linkedPapers
              .map((p) => {
                const pHref = p.route || `/papers/${encodeURIComponent(p.slug)}`;
                const isCheckedHere = p.relation === 'source_figure' || p.checked_here || p.checkedHere;
                const relLabel = p.relation_label || p.relationLabel || p.relation || '关联';
                const figLabel = p.figure || p.evidence?.figure || '';
                const evFile = p.file || p.evidence?.file || '';
                const evFolder = p.folder || p.evidence?.folder || 'papers';
                const evPage = p.page || p.evidence?.page || 1;
                return `
                <tr>
                  <td><a href="${escapeHtml(pHref)}">${escapeHtml(p.title || p.slug)}</a></td>
                  <td class="mono" style="font-size:0.78rem;">${p.doi ? `<a href="https://doi.org/${encodeURIComponent(p.doi)}" target="_blank" rel="noopener">${escapeHtml(p.doi)}</a>` : '—'}</td>
                  <td>
                    <span class="badge ${isCheckedHere ? 'badge-checked' : 'badge-neutral'}">${escapeHtml(relLabel)}</span>
                    ${figLabel ? `<span style="font-size:0.78rem; color:var(--ink-muted); margin-left:4px;">${escapeHtml(figLabel)}</span>` : ''}
                  </td>
                  <td>${evFile ? renderSplitReaderBtn({ file: evFile, folder: evFolder, page: evPage }) : '—'}</td>
                </tr>`;
              })
              .join('')}
          </tbody>
        </table>
      </div>`
    : '<p style="color:var(--ink-subtle); font-size:0.88rem;">暂无关联文献。</p>';

  // Property Observations Table
  const recordsTableHtml = recordItems.length
    ? `<div class="table-scroll">
        <table class="data-table">
          <thead>
            <tr>
              <th>指标</th>
              <th>数值</th>
              <th>实验条件</th>
              <th>证据等级</th>
              <th>来源论文 / 原文</th>
            </tr>
          </thead>
          <tbody>
            ${recordItems
              .map((r) => {
                const pHref = r.paperRoute || (r.slug ? `/papers/${encodeURIComponent(r.slug)}` : '');
                const tierCls =
                  r.state === 'checked'
                    ? 'badge-checked'
                    : r.state === 'clue'
                      ? 'badge-clue'
                      : r.state === 'reference'
                        ? 'badge-reference'
                        : 'badge-pending';
                return `
                <tr>
                  <td><strong>${escapeHtml(r.metric || '—')}</strong></td>
                  <td class="tabular-nums"><strong>${escapeHtml(r.value ?? r.raw ?? '—')}</strong> ${escapeHtml(r.unit || '')}</td>
                  <td style="font-size:0.81rem; color:var(--ink-muted);">${escapeHtml(r.conditions || '—')}</td>
                  <td><span class="badge ${tierCls}">${escapeHtml(r.stateLabel || r.state || '—')}</span></td>
                  <td>
                    ${pHref ? `<a href="${escapeHtml(pHref)}">${escapeHtml(r.paperTitle || r.slug)}</a> ` : ''}
                    ${r.file ? renderSplitReaderBtn({ file: r.file, folder: r.folder || 'papers', page: r.page || 1 }) : escapeHtml(r.locator || '')}
                  </td>
                </tr>`;
              })
              .join('')}
          </tbody>
        </table>
      </div>`
    : '<p style="color:var(--ink-subtle); font-size:0.88rem;">暂无性质观测记录。</p>';

  // Structural Relations
  const relHtml = structuralRelations.length
    ? `<div class="table-scroll">
        <table class="data-table">
          <thead>
            <tr><th>关系类型</th><th>关联分子</th><th>说明</th></tr>
          </thead>
          <tbody>
            ${structuralRelations
              .map((sr) => {
                const targetId = sr.target_id || sr.targetId || sr.id || '';
                const targetName = sr.target_name || sr.targetName || targetId;
                const relType = sr.relation_type || sr.relation || sr.type || '关联';
                const note = sr.note || sr.description || '—';
                return `
                <tr>
                  <td><span class="badge badge-neutral">${escapeHtml(relType)}</span></td>
                  <td><a href="/molecules/${encodeURIComponent(targetId)}">${escapeHtml(targetName)}</a></td>
                  <td style="font-size:0.83rem; color:var(--ink-muted);">${escapeHtml(note)}</td>
                </tr>`;
              })
              .join('')}
          </tbody>
        </table>
      </div>`
    : '';

  const bodyHtml = `
  <div class="molecule-detail-layout">
    <div style="min-width:0;">
      <div class="wiki-card" style="margin-bottom:16px;">
        <div style="display:flex; align-items:flex-start; justify-content:space-between; gap:12px; flex-wrap:wrap;">
          <div>
            <div style="display:flex; flex-wrap:wrap; align-items:center; gap:8px; margin-bottom:6px;">
              <span class="badge ${badge.cls}">${escapeHtml(detail.status_label || badge.label)}</span>
              <span class="badge badge-neutral mono">${escapeHtml(formatShortId(id))}</span>
              ${excludedConflictCount > 0 ? `<span class="badge badge-conflict">已隔离 ${excludedConflictCount} 条关联冲突</span>` : ''}
            </div>
            <h1 style="margin:0 0 6px; font-size:1.65rem; font-family:var(--font-serif);">${escapeHtml(name)}</h1>
            ${aliases.length ? `<div style="font-size:0.84rem; color:var(--ink-muted);">别名：${escapeHtml(aliases.join(' · '))}</div>` : ''}
          </div>
          <button
            type="button"
            class="btn btn-sm"
            id="open-mol-audit-btn"
            data-audit-molecule="${escapeHtml(id)}"
            aria-expanded="false"
            aria-controls="audit-drawer"
          >
            审计与修订历史
          </button>
        </div>
      </div>

      ${conflictBannerHtml}
      ${candidateHintsHtml}
      ${chartSectionHtml}

      <section class="wiki-card" style="margin-top:18px;">
        <h2 style="margin:0 0 12px; font-size:1.15rem;">光物理与器件性质记录 (${renderNumber(obsTotal)})</h2>
        ${recordsTableHtml}
      </section>

      <section class="wiki-card" style="margin-top:18px;">
        <h2 style="margin:0 0 12px; font-size:1.15rem;">关联文献与原图证据 (${renderNumber(linkedPapers.length)})</h2>
        ${papersTableHtml}
      </section>

      ${
        relHtml
          ? `<section class="wiki-card" style="margin-top:18px;">
              <h2 style="margin:0 0 12px; font-size:1.15rem;">分子结构演化与衍生物关系 (${structuralRelations.length})</h2>
              ${relHtml}
             </section>`
          : ''
      }
    </div>

    ${chemInfoboxHtml}
  </div>`;

  return renderLayout({
    title: `${name} — 分子与性质`,
    activeNav: 'molecules',
    canonicalPath: `/molecules/${encodeURIComponent(id)}`,
    bodyHtml,
    scripts: ['/public/js/molecule-chart.js']
  });
}

export default {
  renderMoleculesIndexPage,
  renderMoleculeDetailPage
};
