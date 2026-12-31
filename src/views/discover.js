import { escapeHtml, renderLayout } from './layout.js';

function safeJsonForScript(obj) {
  return JSON.stringify(obj ?? {})
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}

function fmtNum(val, digits = 1) {
  if (val === null || val === undefined || val === '') return '—';
  const n = Number(val);
  if (!Number.isFinite(n)) return String(val);
  if (digits === 0) return Math.round(n).toLocaleString('en-US');
  return n.toFixed(digits);
}

function fmtSigned(val, digits = 1, suffix = '') {
  if (val === null || val === undefined || val === '') return '—';
  const n = Number(val);
  if (!Number.isFinite(n)) return String(val);
  const sign = n > 0 ? '+' : '';
  return `${sign}${n.toFixed(digits)}${suffix}`;
}

function parsePageNum(page, locator) {
  const direct = Number(page);
  if (Number.isFinite(direct) && direct > 0) return Math.floor(direct);
  const s = String(locator || page || '');
  const m = s.match(/page=(\d+)/i) || s.match(/p\.?\s*(\d+)/i);
  if (m) return Number(m[1]);
  return null;
}

function resolvePdfFile(item) {
  if (!item || typeof item !== 'object') return '';
  if (item.pdf_file) return String(item.pdf_file);
  if (item.file) return String(item.file);
  return '';
}

function renderSplitReaderBtn(item, customLabel = '') {
  const file = resolvePdfFile(item);
  const page = parsePageNum(item?.page, item?.locator || item?.source_locator);
  if (!file) return '<span class="discover-muted">—</span>';
  const p = page || 1;
  const label = customLabel || (page ? `查看原页 #page=${p}` : '查看原文');
  const folder = item?.pdf_folder === 'topics' || item?.folder === 'topics' ? 'topics' : 'papers';
  return `<a href="/reader?file=${encodeURIComponent(file)}&folder=${encodeURIComponent(folder)}&page=${p}"
    class="page-ref-btn discover-reader-btn"
    data-reader-file="${escapeHtml(file)}"
    data-reader-folder="${escapeHtml(folder)}"
    data-reader-page="${p}">${escapeHtml(label)}</a>`;
}

function renderMolLink(name, moleculeId) {
  const display = name || moleculeId || '—';
  if (moleculeId) {
    return `<a href="/molecules/${encodeURIComponent(moleculeId)}" class="discover-mol-link">${escapeHtml(display)}</a>`;
  }
  return `<span class="discover-mol-name">${escapeHtml(display)}</span>`;
}

function renderPaperLink(paperSlug, paperRoute, label) {
  if (!paperSlug && !paperRoute) return '<span class="discover-muted">—</span>';
  const href = paperRoute || `/papers/${encodeURIComponent(paperSlug)}`;
  return `<a href="${escapeHtml(href)}" class="discover-paper-link">${escapeHtml(label || paperSlug)}</a>`;
}

function getMmpTone(rule) {
  const name = String(rule?.transform || rule?.transformation || '');
  const dFwhm = Number(rule?.d_fwhm_pl ?? rule?.d_fwhm_el);
  const dLam = Number(rule?.d_lam_pl ?? rule?.d_lam_el);
  const kFold = Number(rule?.krisc_fold);
  if (name.includes('PXZ') || (Number.isFinite(dFwhm) && dFwhm >= 10)) return 'amber';
  if (name.includes('N(Ph)') || (Number.isFinite(dLam) && dLam <= -10)) return 'blue';
  if (name.includes('t-Bu') || name.includes('Cz') || name.includes('S+S')) return 'teal';
  if (Number.isFinite(kFold) && kFold >= 2) return 'accent';
  return 'neutral';
}

function renderHypothesisCard(h, idx) {
  const hid = h?.id || `H${idx + 1}`;
  const posList = Array.isArray(h?.positive_evidence) ? h.positive_evidence : [];
  const negList = Array.isArray(h?.negative_risks) ? h.negative_risks : [];
  const steps = Array.isArray(h?.next_steps) ? h.next_steps : [];

  return `
  <article class="discover-hypo-card" data-hypothesis-id="${escapeHtml(hid)}">
    <header class="discover-hypo-head">
      <div class="discover-hypo-id-row">
        <span class="discover-hypo-badge">${escapeHtml(hid)}</span>
        ${h?.target_gap ? `<span class="badge badge-conflict">目标蓝海：${escapeHtml(h.target_gap)}</span>` : ''}
      </div>
      <h3 class="discover-hypo-title">${escapeHtml(h?.title || `科研假设 ${hid}`)}</h3>
    </header>

    <div class="discover-hypo-core">
      <div class="discover-hypo-section-label">核心可证伪假设与定量预测</div>
      <p>${escapeHtml(h?.hypothesis || '—')}</p>
    </div>

    <div class="discover-hypo-cols">
      <div class="discover-hypo-box is-positive">
        <div class="discover-hypo-box-title">正向原页证据链（点击直接翻回原 PDF）</div>
        <ul class="discover-hypo-list">
          ${posList
            .map(
              (ev) => `
            <li>
              <div class="discover-hypo-ev-main">
                <strong>${ev.molecule_id ? renderMolLink(ev.label || ev.molecule_id, ev.molecule_id) : escapeHtml(ev.label || '证据')}</strong>
                ${ev.note ? `<span class="discover-hypo-note">${escapeHtml(ev.note)}</span>` : ''}
              </div>
              <div class="discover-hypo-ev-links">
                ${ev.paper_slug ? renderPaperLink(ev.paper_slug, ev.paper_route, ev.paper_slug) : ''}
                ${renderSplitReaderBtn(ev)}
              </div>
            </li>`
            )
            .join('') || '<li class="discover-muted">暂无正向证据条目</li>'}
        </ul>
      </div>

      <div class="discover-hypo-box is-negative">
        <div class="discover-hypo-box-title">负样本对照与避坑警示</div>
        <ul class="discover-hypo-list">
          ${negList
            .map(
              (rk) => `
            <li>
              <div class="discover-hypo-ev-main">
                <strong>${escapeHtml(rk.label || '风险警示')}</strong>
                ${rk.note ? `<span class="discover-hypo-note">${escapeHtml(rk.note)}</span>` : ''}
              </div>
              ${
                rk.paper_slug || rk.pdf_file
                  ? `<div class="discover-hypo-ev-links">
                      ${rk.paper_slug ? renderPaperLink(rk.paper_slug, rk.paper_route, rk.paper_slug) : ''}
                      ${renderSplitReaderBtn(rk)}
                    </div>`
                  : ''
              }
            </li>`
            )
            .join('') || '<li class="discover-muted">暂无负样本警示</li>'}
        </ul>
      </div>
    </div>

    <div class="discover-hypo-box is-steps">
      <div class="discover-hypo-box-title">下一步计算与实验验证路线</div>
      <ol class="discover-hypo-steps">
        ${steps
          .map((st) => `<li>${escapeHtml(typeof st === 'string' ? st : st?.text || st?.step || '')}</li>`)
          .join('') || '<li class="discover-muted">待补充验证步骤</li>'}
      </ol>
    </div>
  </article>`;
}

function renderConflictsSection(conflicts) {
  const spreads = Array.isArray(conflicts?.spreads) ? conflicts.spreads : [];
  const tableConflicts = Array.isArray(conflicts?.source_table_conflicts) ? conflicts.source_table_conflicts : [];
  const rankReversals = Array.isArray(conflicts?.rank_reversals) ? conflicts.rank_reversals : [];

  if (!spreads.length && !tableConflicts.length && !rankReversals.length) {
    return '<p class="discover-muted" style="margin:8px 0;">暂无跨论文冲突记录。</p>';
  }

  const spreadRows = spreads.slice(0, 10).map((s) => {
    const minE = s.min_entry || {};
    const maxE = s.max_entry || {};
    const unit = s.unit || '';
    const minVal = minE.value !== undefined && minE.value !== null ? `${fmtNum(minE.value, 2)}${unit}` : '—';
    const maxVal = maxE.value !== undefined && maxE.value !== null ? `${fmtNum(maxE.value, 2)}${unit}` : '—';
    return `
      <tr>
        <td><strong>${renderMolLink(s.emitter_name, s.molecule_id)}</strong></td>
        <td><span class="badge badge-clue">${escapeHtml(s.metric_label || s.metric_key || '跨论文离散')}</span></td>
        <td class="tabular-nums">
          <strong>极差 ${fmtNum(s.cross_paper_spread, 2)} ${escapeHtml(unit)}</strong>
          <div class="discover-muted">跨 ${fmtNum(s.distinct_papers_count, 0)} 篇：${escapeHtml(minVal)} → ${escapeHtml(maxVal)}</div>
        </td>
        <td>
          <div class="discover-inline-ref">
            低值：${minE.paper_slug ? renderPaperLink(minE.paper_slug, minE.paper_route, minE.paper_slug) : '—'}
            ${minE.pdf_file ? renderSplitReaderBtn(minE, minE.page ? `#page=${minE.page}` : '原页') : ''}
          </div>
          <div class="discover-inline-ref">
            高值：${maxE.paper_slug ? renderPaperLink(maxE.paper_slug, maxE.paper_route, maxE.paper_slug) : '—'}
            ${maxE.pdf_file ? renderSplitReaderBtn(maxE, maxE.page ? `#page=${maxE.page}` : '原页') : ''}
          </div>
        </td>
      </tr>`;
  });

  const tableRows = tableConflicts.slice(0, 8).map((tc) => `
      <tr>
        <td><strong>${renderMolLink(tc.emitter_name, tc.molecule_id)}</strong></td>
        <td><span class="badge badge-conflict">原表内部冲突</span></td>
        <td style="font-size:0.83rem;">
          <strong>${escapeHtml(tc.metric || '指标')}：${escapeHtml(tc.value ?? '—')} ${escapeHtml(tc.unit || '')}</strong>
          ${tc.condition ? `<div class="discover-muted">${escapeHtml(tc.condition)}</div>` : ''}
        </td>
        <td>
          ${tc.paper_slug ? renderPaperLink(tc.paper_slug, tc.paper_route, tc.paper_slug) : ''}
          ${renderSplitReaderBtn(tc, tc.page ? `#page=${tc.page}` : '原页')}
        </td>
      </tr>`);

  const reversalCards = rankReversals.slice(0, 6).map((rr) => {
    const href = rr.route || (rr.topic_slug ? `/topics/${encodeURIComponent(rr.topic_slug)}` : '#');
    return `
      <a href="${escapeHtml(href)}" class="discover-reversal-chip">
        <strong>${escapeHtml(rr.title || rr.topic_slug || '机理反转专题')}</strong>
        <span>${escapeHtml(rr.description || '')}</span>
      </a>`;
  });

  return `
  <div class="table-scroll">
    <table class="data-table discover-table">
      <thead>
        <tr>
          <th>分子名称</th>
          <th>冲突 / 离散类型</th>
          <th>跨论文差异幅度与明细</th>
          <th>代表文献与原页核验</th>
        </tr>
      </thead>
      <tbody>
        ${spreadRows.join('')}
        ${tableRows.join('')}
      </tbody>
    </table>
  </div>
  ${
    reversalCards.length
      ? `<div style="margin-top:14px;">
          <div class="discover-hypo-section-label">精选跨论文排名反转与机理悖论专题（${rankReversals.length} 篇）</div>
          <div class="discover-reversal-grid">${reversalCards.join('')}</div>
        </div>`
      : ''
  }`;
}

/**
 * Render the interactive Plain-Chinese /discover (科研发现台) page.
 * @param {object} data
 * @param {object} data.overview
 * @param {object} data.pareto
 * @param {object} data.mmp
 * @param {object} data.whitespace
 */
export function renderDiscoverPage({
  overview = {},
  pareto = {},
  mmp = {},
  whitespace = {}
} = {}) {
  const stats = overview?.stats || {};
  const hypotheses = Array.isArray(overview?.hypotheses) ? overview.hypotheses : [];
  const conflicts = overview?.conflicts || {};
  const rules = Array.isArray(mmp?.rules) ? mmp.rules : [];
  const exceptions = Array.isArray(mmp?.exceptions) ? mmp.exceptions : [];
  const families = Array.isArray(whitespace?.families) ? whitespace.families : [];
  const bands = Array.isArray(whitespace?.bands) ? whitespace.bands : [];
  const matrix = Array.isArray(whitespace?.matrix) ? whitespace.matrix : [];
  const topGaps = Array.isArray(whitespace?.top_gaps) ? whitespace.top_gaps : [];

  const totalRecipes = stats.total_recipes ?? 2996;
  const paretoDeepBlue = stats.pareto_deep_blue ?? (pareto?.frontier?.deep_blue?.length || 0);
  const paretoPureGreen = stats.pareto_pure_green ?? (pareto?.frontier?.pure_green?.length || 0);
  const fastLightAtom = stats.fast_krisc_light_atom ?? (pareto?.frontier?.fast_krisc_light?.length || 0);
  const mmpRulesCount = stats.mmp_rules ?? rules.length;
  const mmpCrossPairs = stats.mmp_cross_paper_pairs ?? mmp?.summary?.total_cross_paper_pairs ?? 0;
  const wsGapCount = stats.white_space_cells ?? topGaps.length;
  const lifetimeJumpsCount = stats.lifetime_jumps ?? (pareto?.frontier?.lifetime_jumps?.length || 0);

  // Build matrix lookup for SSR heatmap
  const cellMap = new Map();
  matrix.forEach((cell) => {
    const famKey = cell.core_family || cell.family || '';
    const bandKey = cell.emission_band || cell.band || '';
    cellMap.set(`${famKey}|||${bandKey}`, cell);
  });

  const initialPayload = {
    overview,
    pareto,
    mmp,
    whitespace
  };

  const bodyHtml = `
  <section class="discover-hero wiki-card">
    <div class="discover-hero-top">
      <div>
        <div class="discover-kicker">跨论文数据驱动科研发现 · 零拼贴 · 零脏数据 · 原页可溯源</div>
        <h1 class="discover-title">科研发现台（MR-TADF）</h1>
        <p class="discover-subtitle">
          从 1,071 篇 MR-TADF 论文中自动挖掘：反常突破分子、跨论文构效规律、研究空白蓝海与可验证科研假设，每一条都可一键翻回原 PDF 核对
        </p>
      </div>
      <div class="discover-hero-actions">
        <a href="/desk" class="btn btn-sm">进入研究台深度检索</a>
        <a href="/molecules" class="btn btn-sm">浏览分子库</a>
      </div>
    </div>

    <div class="discover-kpi-grid" aria-label="核心发现指标概览">
      <div class="discover-kpi-pill">
        <div class="discover-kpi-val tabular-nums">${fmtNum(paretoDeepBlue + paretoPureGreen, 0)}</div>
        <div class="discover-kpi-label">BT.2020 窄带突破前沿</div>
        <div class="discover-kpi-sub">深蓝 ${fmtNum(paretoDeepBlue, 0)} + 纯绿 ${fmtNum(paretoPureGreen, 0)} · 全库 ${fmtNum(totalRecipes, 0)} 组配方</div>
      </div>
      <div class="discover-kpi-pill">
        <div class="discover-kpi-val tabular-nums">${fmtNum(fastLightAtom, 0)}</div>
        <div class="discover-kpi-label">纯轻原子快翻转反常分子</div>
        <div class="discover-kpi-sub">无重原子仍达 k<sub>RISC</sub> ≥ 10⁵ s⁻¹ 且窄带 · 寿命跃升 ${fmtNum(lifetimeJumpsCount, 0)} 组</div>
      </div>
      <div class="discover-kpi-pill">
        <div class="discover-kpi-val tabular-nums">${fmtNum(mmpRulesCount, 0)}</div>
        <div class="discover-kpi-label">跨论文 RDKit 构效规律</div>
        <div class="discover-kpi-sub">含 ${fmtNum(mmpCrossPairs, 0)} 对严格跨课题组分子对与反例</div>
      </div>
      <div class="discover-kpi-pill is-gap-kpi">
        <div class="discover-kpi-val tabular-nums">${fmtNum(wsGapCount, 0)}</div>
        <div class="discover-kpi-label">高潜化学空间空白蓝海</div>
        <div class="discover-kpi-sub">高 EQE 但 0 寿命 / 0 超荧光验证 · 附 H1–H3 假设卡</div>
      </div>
    </div>
  </section>

  <nav class="discover-tabs" role="tablist" aria-label="科研发现台模块切换">
    <button type="button" role="tab" class="discover-tab-btn is-active" data-discover-tab="pareto" aria-selected="true">
      1. 反常突破雷达
    </button>
    <button type="button" role="tab" class="discover-tab-btn" data-discover-tab="mmp" aria-selected="false">
      2. 跨论文构效规律与反例
    </button>
    <button type="button" role="tab" class="discover-tab-btn" data-discover-tab="whitespace" aria-selected="false">
      3. 化学空间空白矩阵
    </button>
    <button type="button" role="tab" class="discover-tab-btn" data-discover-tab="hypotheses" aria-selected="false">
      4. 可验证科研假设卡（H1–H3）与冲突雷达
    </button>
  </nav>

  <!-- =========================================================
       TAB 1: 反常突破雷达 (pareto)
       ========================================================= -->
  <section id="discover-panel-pareto" class="discover-panel" data-discover-panel="pareto">
    <div class="wiki-card discover-section-card">
      <div class="discover-panel-head">
        <div>
          <h2>帕累托破壁反常分子雷达（EL 峰位 vs 半峰宽 FWHM）</h2>
          <p class="discover-panel-desc">
            散点按 <strong>EQE<sub>max</sub></strong> 着色，阴影区为 <strong>BT.2020 深蓝 (450–472 nm, ≤25 nm)</strong> 与 <strong>BT.2020 纯绿 (515–545 nm, ≤28 nm)</strong> 目标区。悬停查看配方，点击圆点或下方按钮可直接在右侧滑出原文 PDF 核对。
          </p>
        </div>
        <div class="discover-filter-pills" id="pareto-filter-pills" role="group" aria-label="反常突破维度筛选">
          <button type="button" class="discover-pill is-active" data-pareto-filter="all" aria-pressed="true">全部</button>
          <button type="button" class="discover-pill" data-pareto-filter="deep_blue" aria-pressed="false">深蓝超窄</button>
          <button type="button" class="discover-pill" data-pareto-filter="pure_green" aria-pressed="false">纯绿超窄</button>
          <button type="button" class="discover-pill" data-pareto-filter="low_rolloff" aria-pressed="false">低滚降</button>
          <button type="button" class="discover-pill" data-pareto-filter="fast_krisc_light" aria-pressed="false">纯轻原子快翻转</button>
          <button type="button" class="discover-pill" data-pareto-filter="lifetime_jumps" aria-pressed="false">同分子寿命跃升</button>
        </div>
      </div>

      <div class="discover-scatter-wrap">
        <div id="discover-scatter-mount" class="discover-scatter-mount" aria-label="EL 峰位与半峰宽帕累托交互散点图">
          <!-- Interactive SVG scatter rendered by discover-ui.js -->
        </div>
        <div id="discover-scatter-tooltip" class="discover-scatter-tooltip" hidden role="tooltip"></div>
      </div>

      <div class="discover-legend-bar">
        <span class="discover-legend-item"><span class="discover-swatch is-blue-zone"></span>BT.2020 深蓝目标区 (450–472 nm, FWHM ≤ 25 nm)</span>
        <span class="discover-legend-item"><span class="discover-swatch is-green-zone"></span>BT.2020 纯绿目标区 (515–545 nm, FWHM ≤ 28 nm)</span>
        <span class="discover-legend-item"><span class="discover-dot-legend" style="background:#94a3b8;"></span>EQE &lt; 25%</span>
        <span class="discover-legend-item"><span class="discover-dot-legend" style="background:#0284c7;"></span>25–32%</span>
        <span class="discover-legend-item"><span class="discover-dot-legend" style="background:#0d9488;"></span>32–38%</span>
        <span class="discover-legend-item"><span class="discover-dot-legend" style="background:#d97706;"></span>38–42%</span>
        <span class="discover-legend-item"><span class="discover-dot-legend" style="background:#dc2626;"></span>≥ 42%</span>
      </div>
    </div>

    <div class="wiki-card discover-section-card" style="margin-top:16px;">
      <div class="discover-table-head">
        <h3 id="pareto-table-title" style="margin:0;">前沿反常突破分子明细</h3>
        <span id="pareto-table-count" class="discover-muted tabular-nums"></span>
      </div>
      <div class="table-scroll">
        <table class="data-table discover-table">
          <thead id="pareto-table-thead">
            <tr>
              <th>分子名称</th>
              <th>器件架构</th>
              <th>EL 峰 (nm)</th>
              <th>FWHM (nm)</th>
              <th>EQE<sub>max</sub> (%)</th>
              <th>EQE<sub>1000</sub> (%)</th>
              <th>发光层配方 / 实验条件</th>
              <th>论文与原页核验</th>
            </tr>
          </thead>
          <tbody id="pareto-table-tbody">
            ${(Array.isArray(pareto?.points) ? pareto.points : [])
              .slice(0, 20)
              .map(
                (r) => `
              <tr>
                <td><strong>${renderMolLink(r.emitter_name || r.name, r.molecule_id)}</strong></td>
                <td><span class="badge badge-neutral">${escapeHtml(r.architecture_label || r.architecture || '直接单单元')}</span></td>
                <td class="tabular-nums">${fmtNum(r.el_peak_nm, 1)}</td>
                <td class="tabular-nums"><strong>${fmtNum(r.fwhm_nm, 1)}</strong></td>
                <td class="tabular-nums"><strong>${fmtNum(r.eqe_max, 1)}</strong></td>
                <td class="tabular-nums">${fmtNum(r.eqe_1000, 1)}</td>
                <td class="discover-cond-cell">${escapeHtml(r.condition || '—')}</td>
                <td class="discover-action-cell">
                  ${renderPaperLink(r.paper_slug, r.paper_route)}
                  ${renderSplitReaderBtn(r)}
                </td>
              </tr>`
              )
              .join('') || '<tr><td colspan="8" style="text-align:center; padding:20px;" class="discover-muted">正在加载反常突破数据…</td></tr>'}
          </tbody>
        </table>
      </div>
    </div>
  </section>

  <!-- =========================================================
       TAB 2: 跨论文构效规律与反例 (mmp)
       ========================================================= -->
  <section id="discover-panel-mmp" class="discover-panel" data-discover-panel="mmp" hidden>
    <div class="wiki-card discover-section-card">
      <div class="discover-panel-head">
        <div>
          <h2>高频化学变换的跨论文构效规律（RDKit MMP）</h2>
          <p class="discover-panel-desc">
            从 964 个唯一二维图、跨论文匹配分子对中自动统计中位性能变化，用大白话标签直观呈现“改一个基团到底怎么变”。
          </p>
        </div>
        <div class="discover-filter-pills" id="mmp-metric-pills" role="group" aria-label="MMP 指标切换">
          <button type="button" class="discover-pill is-active" data-mmp-metric="d_lam_pl" aria-pressed="true">Δλ 峰位偏移 (nm)</button>
          <button type="button" class="discover-pill" data-mmp-metric="d_fwhm_pl" aria-pressed="false">ΔFWHM 半峰宽 (nm)</button>
          <button type="button" class="discover-pill" data-mmp-metric="d_eqe_max" aria-pressed="false">ΔEQE<sub>max</sub> (pp)</button>
          <button type="button" class="discover-pill" data-mmp-metric="krisc_fold" aria-pressed="false">k<sub>RISC</sub> 倍数 (×)</button>
        </div>
      </div>

      <div id="mmp-bars-mount" class="discover-mmp-bars">
        ${rules
          .slice(0, 14)
          .map((rule) => {
            const label = rule.transform || rule.transformation || '—';
            const summaryZh = rule.summary_zh || '跨论文定量规律';
            const tone = getMmpTone(rule);
            const dLam = rule.d_lam_pl ?? rule.d_lam_el;
            const dFwhm = rule.d_fwhm_pl ?? rule.d_fwhm_el;
            const dEqe = rule.d_eqe_max;
            const kFold = rule.krisc_fold;
            const valNum = Number(dLam);
            const pct = Number.isFinite(valNum) ? Math.min(100, Math.abs(valNum) * 3.5) : 0;
            const isPos = Number.isFinite(valNum) && valNum >= 0;
            return `
            <div class="discover-mmp-row">
              <div class="discover-mmp-name">
                <code class="discover-mmp-code">${escapeHtml(label)}</code>
                <span class="discover-mmp-count tabular-nums">${fmtNum(rule.n_pairs, 0)} 对${rule.n_cross_paper ? ` · ${fmtNum(rule.n_cross_paper, 0)} 跨篇` : ''}</span>
              </div>
              <div class="discover-mmp-bar-col">
                <div class="discover-diverging-track">
                  <div class="discover-diverging-mid"></div>
                  ${
                    Number.isFinite(valNum)
                      ? `<div class="discover-diverging-fill ${isPos ? 'is-pos' : 'is-neg'}" style="${isPos ? `left:50%; width:${(pct / 2).toFixed(1)}%` : `right:50%; width:${(pct / 2).toFixed(1)}%`}"></div>`
                      : ''
                  }
                </div>
                <span class="discover-mmp-val tabular-nums">${fmtSigned(dLam, 1, ' nm')}</span>
              </div>
              <div class="discover-mmp-meta">
                <span class="discover-interp-badge is-${escapeHtml(tone)}">${escapeHtml(summaryZh)}</span>
                <span class="discover-mmp-mini tabular-nums">
                  ΔFWHM ${fmtSigned(dFwhm, 1)} · ΔEQE ${fmtSigned(dEqe, 1)}${kFold ? ` · k<sub>RISC</sub> ${fmtNum(kFold, 2)}×` : ''}
                </span>
              </div>
            </div>`;
          })
          .join('') || '<p class="discover-muted">暂无 MMP 规律数据。</p>'}
      </div>
    </div>

    <div class="wiki-card discover-section-card" style="margin-top:16px;">
      <div class="discover-panel-head">
        <div>
          <h3>打破中位规律的高价值反例分子对（分子 A → 分子 B）</h3>
          <p class="discover-panel-desc">
            以下分子对显著偏离跨论文中位趋势，往往暗示了新的构象锁定、局部 CT 或重原子猝灭机制；点击分子名或原页按钮可立即查验。
          </p>
        </div>
      </div>

      <div id="mmp-exceptions-mount" class="discover-exception-grid">
        ${exceptions
          .slice(0, 12)
          .map((ex) => {
            const molA = ex.mol_a || {};
            const molB = ex.mol_b || {};
            const svgA = molA.svg_url || '';
            const svgB = molB.svg_url || '';
            const metricLabel = ex.metric_label || ex.metric || '性能指标';
            const deltaText = ex.delta !== undefined && ex.delta !== null ? fmtSigned(ex.delta, 2) : '反常变化';
            const medianNote =
              ex.corpus_median !== undefined && ex.corpus_median !== null
                ? `全库中位趋势 ${fmtSigned(ex.corpus_median, 2)}，本对反常偏移 ${deltaText}${ex.is_cross_paper ? '（严格跨论文）' : ''}`
                : '';
            return `
            <article class="discover-exception-card">
              <div class="discover-ex-head">
                <code class="discover-mmp-code">${escapeHtml(ex.transform || ex.transformation || '分子变换')}</code>
                <span class="badge badge-conflict">${escapeHtml(metricLabel)} ${escapeHtml(deltaText)}</span>
              </div>
              ${medianNote ? `<p class="discover-ex-note">${escapeHtml(medianNote)}</p>` : ''}
              <div class="discover-ex-pair">
                <div class="discover-ex-mol">
                  <div class="discover-ex-svg-box">
                    ${
                      svgA
                        ? `<img src="${escapeHtml(svgA)}" alt="${escapeHtml(molA.name || '分子 A')} 2D 结构" loading="lazy" class="discover-mol-svg">`
                        : `<div class="discover-svg-fallback">${escapeHtml(molA.name || '分子 A')}</div>`
                    }
                  </div>
                  <div class="discover-ex-mol-info">
                    <strong>${renderMolLink(molA.name || molA.molecule_id || '分子 A', molA.molecule_id)}</strong>
                    <div class="discover-ex-val tabular-nums">${escapeHtml(metricLabel)}: <strong>${escapeHtml(molA.value_a ?? '—')}</strong></div>
                    <div class="discover-ex-links">
                      ${molA.paper_slug ? renderPaperLink(molA.paper_slug, molA.paper_route, molA.paper_slug) : ''}
                      ${renderSplitReaderBtn(molA, molA.page ? `#page=${molA.page}` : '原页')}
                    </div>
                  </div>
                </div>

                <div class="discover-ex-arrow" aria-hidden="true">→</div>

                <div class="discover-ex-mol">
                  <div class="discover-ex-svg-box">
                    ${
                      svgB
                        ? `<img src="${escapeHtml(svgB)}" alt="${escapeHtml(molB.name || '分子 B')} 2D 结构" loading="lazy" class="discover-mol-svg">`
                        : `<div class="discover-svg-fallback">${escapeHtml(molB.name || '分子 B')}</div>`
                    }
                  </div>
                  <div class="discover-ex-mol-info">
                    <strong>${renderMolLink(molB.name || molB.molecule_id || '分子 B', molB.molecule_id)}</strong>
                    <div class="discover-ex-val tabular-nums">${escapeHtml(metricLabel)}: <strong>${escapeHtml(molB.value_b ?? '—')}</strong></div>
                    <div class="discover-ex-links">
                      ${molB.paper_slug ? renderPaperLink(molB.paper_slug, molB.paper_route, molB.paper_slug) : ''}
                      ${renderSplitReaderBtn(molB, molB.page ? `#page=${molB.page}` : '原页')}
                    </div>
                  </div>
                </div>
              </div>
            </article>`;
          })
          .join('') || '<p class="discover-muted">暂无反例分子对数据。</p>'}
      </div>
    </div>
  </section>

  <!-- =========================================================
       TAB 3: 化学空间空白矩阵 (whitespace)
       ========================================================= -->
  <section id="discover-panel-whitespace" class="discover-panel" data-discover-panel="whitespace" hidden>
    <div class="wiki-card discover-section-card">
      <div class="discover-panel-head">
        <div>
          <h2>化学空间空白矩阵（核心骨架 × 发光波段）</h2>
          <p class="discover-panel-desc">
            颜色深浅代表该网格已报道分子数量；<strong>红色虚线框</strong>标出“已有高效率信号但 0 寿命 (0 LT) 或 0 超荧光 (0 HF)”的高潜蓝海。<strong>点击任意网格</strong>查看其中的真实分子与原页入口。
          </p>
        </div>
        <div class="discover-legend-inline">
          <span class="discover-legend-item"><span class="discover-swatch is-gap-box"></span>高潜空白蓝海 (0 LT / 0 HF)</span>
          <span class="discover-legend-item"><span class="discover-swatch is-dense-box"></span>已密集研究区</span>
        </div>
      </div>

      <div class="table-scroll">
        <table class="discover-heatmap-table" id="discover-whitespace-heatmap" aria-label="核心骨架与发光波段空白矩阵">
          <thead>
            <tr>
              <th class="discover-hm-corner">核心骨架 \\ 发光波段</th>
              ${bands
                .map((b) => {
                  const label = typeof b === 'string' ? b : b.label_zh || b.key;
                  return `<th>${escapeHtml(label)}</th>`;
                })
                .join('')}
            </tr>
          </thead>
          <tbody>
            ${families
              .map((famObj) => {
                const famKey = typeof famObj === 'string' ? famObj : famObj.key;
                const famLabel = typeof famObj === 'string' ? famObj : famObj.label_zh || famObj.key;
                const tds = bands
                  .map((bandObj) => {
                    const bandKey = typeof bandObj === 'string' ? bandObj : bandObj.key;
                    const cell = cellMap.get(`${famKey}|||${bandKey}`) || {
                      core_family: famKey,
                      emission_band: bandKey,
                      count: 0,
                      lt_count: 0,
                      hf_count: 0,
                      max_eqe: null,
                      is_gap: false,
                      sample_molecules: []
                    };
                    const cnt = Number(cell.count || 0);
                    const ltCnt = Number(cell.lt_count || 0);
                    const hfCnt = Number(cell.hf_count || 0);
                    const isGap = Boolean(cell.is_gap);
                    const intensity = cnt === 0 ? 0 : cnt <= 5 ? 1 : cnt <= 15 ? 2 : cnt <= 40 ? 3 : 4;
                    return `
                    <td>
                      <button
                        type="button"
                        class="discover-hm-cell is-lvl-${intensity} ${isGap ? 'is-gap' : ''}"
                        data-ws-family="${escapeHtml(famKey)}"
                        data-ws-band="${escapeHtml(bandKey)}"
                      >
                        <div class="discover-hm-top">
                          <strong class="tabular-nums">${cnt} 分子</strong>
                          ${cell.max_eqe ? `<span class="discover-hm-eqe tabular-nums">EQE ${fmtNum(cell.max_eqe, 1)}%</span>` : ''}
                        </div>
                        <div class="discover-hm-tags">
                          ${cnt > 0 && ltCnt === 0 ? '<span class="discover-hm-tag is-warn">0 LT</span>' : cnt > 0 ? `<span class="discover-hm-tag">LT ${ltCnt}</span>` : '<span class="discover-hm-tag is-empty">空白</span>'}
                          ${cnt > 0 && hfCnt === 0 ? '<span class="discover-hm-tag is-warn">0 HF</span>' : cnt > 0 ? `<span class="discover-hm-tag">HF ${hfCnt}</span>` : ''}
                        </div>
                      </button>
                    </td>`;
                  })
                  .join('');
                return `<tr><th scope="row" class="discover-hm-rowhead">${escapeHtml(famLabel)}</th>${tds}</tr>`;
              })
              .join('')}
          </tbody>
        </table>
      </div>
    </div>

    <div id="discover-ws-detail" class="wiki-card discover-section-card" style="margin-top:16px;" aria-live="polite">
      <div class="discover-ws-detail-empty discover-muted">
        请点击上方矩阵中的任意单元格，查看该骨架 × 波段下的具体分子、最高 EQE、寿命/超荧光缺口及原页核验链接。
      </div>
    </div>
  </section>

  <!-- =========================================================
       TAB 4: 可验证科研假设卡（H1–H3）与冲突雷达 (hypotheses)
       ========================================================= -->
  <section id="discover-panel-hypotheses" class="discover-panel" data-discover-panel="hypotheses" hidden>
    <div class="discover-hypo-intro">
      <h2>证据约束的可验证科研假设卡（H1–H3）</h2>
      <p class="discover-panel-desc">
        每一张假设卡均由“化学空间空白 + 跨论文 MMP 规律 + 帕累托突破标杆”交叉推导生成，同时明确给出反例风险与下一步计算/实验验证路径。
      </p>
    </div>

    <div class="discover-hypo-stack" id="discover-hypotheses-list">
      ${hypotheses.map((h, i) => renderHypothesisCard(h, i)).join('') || '<div class="wiki-card discover-muted">暂无科研假设卡。</div>'}
    </div>

    <div class="wiki-card discover-section-card" style="margin-top:20px;">
      <div class="discover-panel-head">
        <div>
          <h3>跨论文数值离散与机理冲突雷达</h3>
          <p class="discover-panel-desc">
            同一明星分子在不同文献/架构下的巨大性能离散、测量口径分歧与原表内部冲突，提醒研究者在横向对比时必须对齐配方与测试口径。
          </p>
        </div>
      </div>
      ${renderConflictsSection(conflicts)}
    </div>
  </section>

  <script id="discover-initial-data" type="application/json">${safeJsonForScript(initialPayload)}</script>
  `;

  return renderLayout({
    title: '科研发现台',
    activeNav: 'discover',
    canonicalPath: '/discover',
    bodyHtml,
    scripts: ['/public/js/discover-ui.js']
  });
}

export default {
  renderDiscoverPage
};
