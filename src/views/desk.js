import { escapeHtml, renderLayout } from './layout.js';

function renderNumber(n) {
  const num = Number(n);
  if (!Number.isFinite(num)) return '0';
  return num.toLocaleString('en-US');
}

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

function getTierBadgeClass(state) {
  switch (state) {
    case 'checked':
      return 'badge-checked';
    case 'clue':
      return 'badge-clue';
    case 'reference':
      return 'badge-reference';
    case 'unlocated':
    default:
      return 'badge-pending';
  }
}

function getTierLabel(state, fallback) {
  if (fallback) return fallback;
  switch (state) {
    case 'checked':
      return '已核字段';
    case 'clue':
      return '可回原表';
    case 'unlocated':
      return '待定位';
    case 'reference':
      return '转引';
    default:
      return state || '待定位';
  }
}

function renderRecipeRowsHtml(items = []) {
  if (!items.length) {
    return '<tr><td colspan="11" style="text-align:center; padding:24px; color:var(--ink-subtle);">暂无匹配的器件配方行，请尝试调整筛选条件。</td></tr>';
  }
  return items
    .map((r) => {
      const paperHref = r.paperRoute || `/papers/${encodeURIComponent(r.slug)}`;
      const molHref = r.mid ? `/molecules/${encodeURIComponent(r.mid)}` : '';
      const tierCls = getTierBadgeClass(r.state);
      const tierLabel = getTierLabel(r.state, r.stateLabel);
      const recipeParts = [
        r.deviceLabel ? `<strong>${escapeHtml(r.deviceLabel)}</strong>` : '',
        r.architecture ? `<span class="badge badge-neutral">${escapeHtml(r.architecture)}</span>` : '',
        r.host ? `主体: ${escapeHtml(r.host)}` : '',
        r.sensitizer ? `敏化剂: ${escapeHtml(r.sensitizer)}` : '',
        r.doping ? `掺量: ${escapeHtml(r.doping)}` : '',
        r.initialLuminance ? `初始亮度: ${escapeHtml(r.initialLuminance)}` : ''
      ].filter(Boolean);

      return `
      <tr>
        <td><a href="${escapeHtml(paperHref)}" style="font-weight:600;">${escapeHtml(r.paperTitle || r.slug)}</a></td>
        <td>${molHref ? `<a href="${escapeHtml(molHref)}" style="font-weight:600;">${escapeHtml(r.moleculeName || r.mid)}</a>` : escapeHtml(r.moleculeName || '—')}</td>
        <td style="min-width:220px; font-size:0.82rem;">
          <div style="display:flex; flex-wrap:wrap; gap:4px 8px; align-items:center;">
            ${recipeParts.join(' · ') || escapeHtml(r.conditions || '—')}
          </div>
          ${r.conditions && recipeParts.length ? `<div style="font-size:0.75rem; color:var(--ink-subtle); margin-top:2px;">${escapeHtml(r.conditions)}</div>` : ''}
        </td>
        <td class="tabular-nums">${escapeHtml(r.elPeak || '—')}</td>
        <td class="tabular-nums">${escapeHtml(r.fwhm || '—')}</td>
        <td class="tabular-nums"><strong>${escapeHtml(r.eqeMax || '—')}</strong></td>
        <td class="tabular-nums">${escapeHtml(r.eqe100 || '—')}</td>
        <td class="tabular-nums">${escapeHtml(r.eqe1000 || '—')}</td>
        <td class="tabular-nums">
          ${escapeHtml(r.lifetime || '—')}
          ${r.lifetimeBasis ? `<div style="font-size:0.73rem; color:var(--ink-subtle);">${escapeHtml(r.lifetimeBasis)}</div>` : ''}
        </td>
        <td><span class="badge ${tierCls}">${escapeHtml(tierLabel)}</span></td>
        <td>
          ${r.file ? renderSplitReaderBtn({ file: r.file, folder: r.folder || 'papers', page: r.page || 1 }) : escapeHtml(r.locatorText || '—')}
        </td>
      </tr>`;
    })
    .join('');
}

function renderRecordRowsHtml(items = []) {
  if (!items.length) {
    return '<tr><td colspan="7" style="text-align:center; padding:24px; color:var(--ink-subtle);">暂无匹配的原始证据条目。</td></tr>';
  }
  return items
    .map((r) => {
      const paperHref = r.paperRoute || `/papers/${encodeURIComponent(r.slug)}`;
      const molHref = r.mid ? `/molecules/${encodeURIComponent(r.mid)}` : '';
      const tierCls = getTierBadgeClass(r.state);
      const tierLabel = getTierLabel(r.state, r.stateLabel);
      return `
      <tr>
        <td><a href="${escapeHtml(paperHref)}">${escapeHtml(r.paperTitle || r.slug)}</a></td>
        <td>${molHref ? `<a href="${escapeHtml(molHref)}">${escapeHtml(r.name || r.mid)}</a>` : escapeHtml(r.name || '—')}</td>
        <td><strong>${escapeHtml(r.metric || '—')}</strong></td>
        <td class="tabular-nums"><strong>${escapeHtml(r.raw || r.value || '—')}</strong> ${escapeHtml(r.unit || '')}</td>
        <td style="font-size:0.81rem; color:var(--ink-muted);">${escapeHtml(r.conditions || '—')}</td>
        <td><span class="badge ${tierCls}">${escapeHtml(tierLabel)}</span></td>
        <td>${r.file ? renderSplitReaderBtn({ file: r.file, folder: r.folder || 'papers', page: r.page || 1 }) : escapeHtml(r.locator || '—')}</td>
      </tr>`;
    })
    .join('');
}

/**
 * Render Structured Research Desk & Recipe-Level Device Comparison Page (/desk).
 */
export function renderDeskPage({
  initialTab = 'recipes',
  filters = {},
  recipesResult = {},
  recordsResult = {},
  overview = {}
}) {
  const tab = ['recipes', 'records', 'curves'].includes(initialTab) ? initialTab : 'recipes';
  const activeTier = filters.state || '';
  const activeArch = filters.arch || '';
  const activeLumBasis = filters.lum_basis || '';
  const activeLtBasis = filters.lt_basis || '';

  const activeResult = tab === 'records' ? recordsResult : recipesResult;
  const tierCounts = activeResult.tier_counts || recipesResult.tier_counts || recordsResult.tier_counts || {};
  const allCount =
    tierCounts.all ??
    (Number(tierCounts.checked || 0) +
      Number(tierCounts.clue || 0) +
      Number(tierCounts.unlocated || 0) +
      Number(tierCounts.reference || 0));

  const tiers = [
    { key: '', label: '全部证据', count: allCount },
    { key: 'checked', label: '已核字段 (checked)', count: tierCounts.checked ?? 0 },
    { key: 'clue', label: '可回原表 (clue)', count: tierCounts.clue ?? 0 },
    { key: 'unlocated', label: '待定位 (unlocated)', count: tierCounts.unlocated ?? 0 },
    { key: 'reference', label: '转引 (reference)', count: tierCounts.reference ?? 0 }
  ];

  const tierPillsHtml = tiers
    .map(
      (t) => `
      <button
        type="button"
        class="tier-pill ${activeTier === t.key ? 'is-active' : ''}"
        data-tier-pill="${escapeHtml(t.key)}"
        aria-pressed="${activeTier === t.key ? 'true' : 'false'}"
      >
        <span>${escapeHtml(t.label)}</span>
        <span class="tier-pill-count" data-tier-count="${escapeHtml(t.key)}">${renderNumber(t.count)}</span>
      </button>`
    )
    .join('');

  const recipeItems = Array.isArray(recipesResult.items) ? recipesResult.items : [];
  const recordItems = Array.isArray(recordsResult.items) ? recordsResult.items : [];
  const recentCurves = Array.isArray(overview.recentCurves) ? overview.recentCurves : [];
  const duplicateGroups = Array.isArray(overview.duplicateGroups) ? overview.duplicateGroups : [];

  const bodyHtml = `
  <section class="wiki-card" style="margin-bottom:16px;">
    <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px;">
      <div>
        <h1 style="margin:0 0 4px; font-size:1.5rem;">结构化研究检索与配方级器件对照台</h1>
        <p style="margin:0; font-size:0.87rem; color:var(--ink-muted);">
          按“论文 + 器件/配方（主体 / 敏化剂 / 掺量 / 初始亮度）”整行对照光物理与 OLED 器件性能，严禁跨配方拼凑极值；支持 4 级证据分层筛选与 <code>#page=N</code> 原表核验。
        </p>
      </div>
      <div style="display:flex; gap:8px; flex-wrap:wrap;">
        <a href="/desk?q=An+2025+5Cz-BN" class="btn btn-sm">An 2025 8 配方示例</a>
        <a href="/desk?metric=最大+EQE&min=30" class="btn btn-sm">EQE ≥ 30% 分层示例</a>
      </div>
    </div>
  </section>

  <div class="desk-tabs" role="tablist" aria-label="研究台视图切换">
    <button type="button" role="tab" class="desk-tab-btn ${tab === 'recipes' ? 'is-active' : ''}" data-desk-tab="recipes" aria-selected="${tab === 'recipes'}">
      配方级器件对照 (<span id="desk-recipes-total">${renderNumber(recipesResult.total ?? recipeItems.length)}</span>)
    </button>
    <button type="button" role="tab" class="desk-tab-btn ${tab === 'records' ? 'is-active' : ''}" data-desk-tab="records" aria-selected="${tab === 'records'}">
      原始证据条目 (<span id="desk-records-total">${renderNumber(recordsResult.total ?? recordItems.length)}</span>)
    </button>
    <button type="button" role="tab" class="desk-tab-btn ${tab === 'curves' ? 'is-active' : ''}" data-desk-tab="curves" aria-selected="${tab === 'curves'}">
      曲线总览 (${renderNumber(overview.curvesTotal ?? 609)})
    </button>
  </div>

  <div class="desk-filter-panel">
    <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px;">
      <div class="tier-pills" id="desk-tier-pills">
        ${tierPillsHtml}
      </div>
    </div>

    <form id="desk-filter-form" action="/desk" method="get" class="desk-controls-row">
      <input type="hidden" name="tab" id="desk-tab-input" value="${escapeHtml(tab)}">
      <input type="hidden" name="state" id="desk-state-input" value="${escapeHtml(activeTier)}">
      <div class="desk-field" style="flex:1 1 200px;">
        <label for="desk-q">材料 / 论文 / 配方条件关键词</label>
        <input id="desk-q" name="q" type="text" value="${escapeHtml(filters.q || '')}" placeholder="如 5Cz-BN / DABNA-2 / mCBP / HF-2">
      </div>
      <div class="desk-field">
        <label for="desk-metric">指标筛选</label>
        <input id="desk-metric" name="metric" type="text" value="${escapeHtml(filters.metric || '')}" placeholder="如 最大 EQE / LT70" style="width:140px;">
      </div>
      <div class="desk-field">
        <label for="desk-unit">单位</label>
        <input id="desk-unit" name="unit" type="text" value="${escapeHtml(filters.unit || '')}" placeholder="% / nm / h" style="width:76px;">
      </div>
      <div class="desk-field">
        <label for="desk-min">最小值</label>
        <input id="desk-min" name="min" type="number" step="any" value="${escapeHtml(filters.min ?? '')}" style="width:76px;">
      </div>
      <div class="desk-field">
        <label for="desk-max">最大值</label>
        <input id="desk-max" name="max" type="number" step="any" value="${escapeHtml(filters.max ?? '')}" style="width:76px;">
      </div>
      <div class="desk-field">
        <label for="desk-arch">器件架构</label>
        <select id="desk-arch" name="arch">
          <option value="" ${activeArch === '' ? 'selected' : ''}>全部架构</option>
          <option value="direct" ${activeArch === 'direct' ? 'selected' : ''}>直接发光 (Direct)</option>
          <option value="sensitized" ${activeArch === 'sensitized' ? 'selected' : ''}>敏化 / 超荧光 (HF)</option>
        </select>
      </div>
      <div class="desk-field">
        <label for="desk-lum">亮度口径</label>
        <select id="desk-lum" name="lum_basis">
          <option value="" ${activeLumBasis === '' ? 'selected' : ''}>全部亮度口径</option>
          <option value="peak" ${activeLumBasis === 'peak' ? 'selected' : ''}>峰值亮度/EQEmax</option>
          <option value="working" ${activeLumBasis === 'working' ? 'selected' : ''}>工作亮度 (100/1000 cd/m²)</option>
        </select>
      </div>
      <div class="desk-field">
        <label for="desk-lt">寿命口径</label>
        <select id="desk-lt" name="lt_basis">
          <option value="" ${activeLtBasis === '' ? 'selected' : ''}>全部寿命</option>
          <option value="measured" ${activeLtBasis === 'measured' ? 'selected' : ''}>实测寿命</option>
          <option value="extrapolated" ${activeLtBasis === 'extrapolated' ? 'selected' : ''}>外推寿命</option>
        </select>
      </div>
      <input type="hidden" name="page" id="desk-page-input" value="${escapeHtml(filters.page || '')}">
      <input type="hidden" name="mid" id="desk-mid-input" value="${escapeHtml(filters.mid || '')}">
      <button type="submit" class="btn btn-primary">应用筛选</button>
      <a href="/desk" class="btn">重置</a>
    </form>
  </div>

  <div id="desk-panel-recipes" class="wiki-card" style="padding:14px;" ${tab !== 'recipes' ? 'hidden' : ''}>
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; font-size:0.86rem;">
      <strong id="desk-recipes-summary">共 ${renderNumber(recipesResult.total ?? recipeItems.length)} 条器件配方记录</strong>
      <span style="color:var(--ink-subtle);">已自动分离薄膜/溶液光物理指标与 OLED 器件指标</span>
    </div>
    <div class="table-scroll">
      <table class="data-table">
        <thead>
          <tr>
            <th>论文</th>
            <th>材料</th>
            <th>器件/配方（主体 / 敏化剂 / 掺量 / 架构 / 初始亮度）</th>
            <th>EL 峰</th>
            <th>FWHM</th>
            <th>最大 EQE</th>
            <th>EQE@100</th>
            <th>EQE@1000</th>
            <th>寿命 (LTx)</th>
            <th>证据等级</th>
            <th>原表定位</th>
          </tr>
        </thead>
        <tbody id="desk-recipes-tbody">
          ${renderRecipeRowsHtml(recipeItems)}
        </tbody>
      </table>
    </div>
  </div>

  <div id="desk-panel-records" class="wiki-card" style="padding:14px;" ${tab !== 'records' ? 'hidden' : ''}>
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; font-size:0.86rem;">
      <strong id="desk-records-summary">共 ${renderNumber(recordsResult.total ?? recordItems.length)} 条原始证据记录</strong>
      <span style="color:var(--ink-subtle);">包含光物理、动力学与器件全量条目</span>
    </div>
    <div class="table-scroll">
      <table class="data-table">
        <thead>
          <tr>
            <th>论文</th>
            <th>材料</th>
            <th>指标</th>
            <th>数值</th>
            <th>实验条件</th>
            <th>证据等级</th>
            <th>原表定位</th>
          </tr>
        </thead>
        <tbody id="desk-records-tbody">
          ${renderRecordRowsHtml(recordItems)}
        </tbody>
      </table>
    </div>
  </div>

  <div id="desk-panel-curves" class="wiki-card" style="padding:18px;" ${tab !== 'curves' ? 'hidden' : ''}>
    <h2 style="margin:0 0 10px; font-size:1.15rem;">数字化曲线总览 (${renderNumber(overview.curvesTotal ?? 609)} 条)</h2>
    <p style="font-size:0.88rem; color:var(--ink-muted); margin-top:0;">
      主数据源为 <code>desk8.curve</code>（全量 609 条曲线、736,516 个数据点），并关联 <code>molecules.curve_series</code>（106 条曲线）质量标记与峰值/半峰宽。
    </p>
    ${
      duplicateGroups.length
        ? `<div class="wiki-banner wiki-banner-warning">
            <div class="wiki-banner-title">已检测并标注 ${duplicateGroups.length} 组数值逐点一致的多图表曲线：</div>
            <ul style="margin:6px 0 0 18px; padding:0; font-size:0.85rem;">
              ${duplicateGroups
                .map(
                  (dg) => `
                <li>
                  <a href="/molecules/${encodeURIComponent(dg.mid)}"><strong>${escapeHtml(dg.name || dg.mid)}</strong></a>：
                  ${escapeHtml(dg.description || `${dg.pointCount} 点在两处图表中逐点一致，保留双来源且不计为独立重复实验`)}
                </li>`
                )
                .join('')}
            </ul>
           </div>`
        : ''
    }
    ${
      recentCurves.length
        ? `<div class="table-scroll">
            <table class="data-table">
              <thead>
                <tr><th>分子</th><th>曲线 ID</th><th>类别 / 指标</th><th>条件 / 来源</th><th>点数</th></tr>
              </thead>
              <tbody>
                ${recentCurves
                  .map(
                    (c) => `
                  <tr>
                    <td><a href="/molecules/${encodeURIComponent(c.mid)}">${escapeHtml(c.moleculeName || c.mid)}</a></td>
                    <td class="mono" style="font-size:0.78rem;">${escapeHtml(c.cid)}</td>
                    <td>${escapeHtml(c.metric || c.category || '—')}</td>
                    <td style="font-size:0.82rem; color:var(--ink-muted);">${escapeHtml(c.source || c.conditions || '—')}</td>
                    <td class="tabular-nums">${renderNumber(c.pointCount ?? c.point_count ?? c.pointsCount ?? 0)}</td>
                  </tr>`
                  )
                  .join('')}
              </tbody>
            </table>
           </div>`
        : '<p style="color:var(--ink-subtle); font-size:0.88rem;">点击具体分子页即可查看交互式曲线图表与双模式 CSV 导出。</p>'
    }
  </div>
  `;

  return renderLayout({
    title: '研究台与配方级对照',
    activeNav: 'desk',
    query: filters.q || '',
    canonicalPath: '/desk',
    bodyHtml,
    scripts: ['/public/js/desk-ui.js']
  });
}

export default {
  renderDeskPage
};
