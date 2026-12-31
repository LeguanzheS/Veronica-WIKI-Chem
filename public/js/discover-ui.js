(function () {
  'use strict';

  var dataEl = document.getElementById('discover-initial-data');
  if (!dataEl) return;

  var DATA = {};
  try {
    DATA = JSON.parse(dataEl.textContent || '{}') || {};
  } catch (e) {
    DATA = {};
  }

  var paretoData = DATA.pareto || {};
  var mmpData = DATA.mmp || {};
  var wsData = DATA.whitespace || {};

  function esc(str) {
    return String(str === null || str === undefined ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function fmtNum(val, digits) {
    if (val === null || val === undefined || val === '') return '—';
    var n = Number(val);
    if (!Number.isFinite(n)) return String(val);
    if (digits === 0) return Math.round(n).toLocaleString('en-US');
    return n.toFixed(digits === undefined ? 1 : digits);
  }

  function fmtSigned(val, digits, suffix) {
    if (val === null || val === undefined || val === '') return '—';
    var n = Number(val);
    if (!Number.isFinite(n)) return String(val);
    var sign = n > 0 ? '+' : '';
    return sign + n.toFixed(digits === undefined ? 1 : digits) + (suffix || '');
  }

  function fmtSci(val) {
    if (val === null || val === undefined || val === '') return '—';
    var n = Number(val);
    if (!Number.isFinite(n) || n <= 0) return String(val);
    if (n >= 1e4) {
      var exp = Math.floor(Math.log10(n));
      var mant = n / Math.pow(10, exp);
      return mant.toFixed(2) + '×10^' + exp;
    }
    return n.toLocaleString('en-US', { maximumFractionDigits: 2 });
  }

  function parsePage(item) {
    if (!item) return null;
    var p = Number(item.page);
    if (Number.isFinite(p) && p > 0) return Math.floor(p);
    var raw = String(item.locator || item.source_locator || item.page || '');
    var m = raw.match(/page=(\d+)/i) || raw.match(/p\.?\s*(\d+)/i);
    return m ? Number(m[1]) : null;
  }

  function resolvePdfFile(item) {
    if (!item) return '';
    if (item.pdf_file) return String(item.pdf_file);
    if (item.file) return String(item.file);
    return '';
  }

  function renderSplitBtnHtml(item, customLabel) {
    var file = resolvePdfFile(item);
    if (!file) return '<span class="discover-muted">—</span>';
    var page = parsePage(item);
    var p = page || 1;
    var folder = item && (item.pdf_folder === 'topics' || item.folder === 'topics') ? 'topics' : 'papers';
    var label = customLabel || (page ? '查看原页 #page=' + p : '查看原文');
    return (
      '<a href="/reader?file=' + encodeURIComponent(file) + '&folder=' + encodeURIComponent(folder) + '&page=' + p + '" ' +
      'class="page-ref-btn discover-reader-btn" ' +
      'data-reader-file="' + esc(file) + '" ' +
      'data-reader-folder="' + esc(folder) + '" ' +
      'data-reader-page="' + p + '">' + esc(label) + '</a>'
    );
  }

  function renderMolLinkHtml(name, moleculeId) {
    var display = name || moleculeId || '—';
    if (moleculeId) {
      return '<a href="/molecules/' + encodeURIComponent(moleculeId) + '" class="discover-mol-link">' + esc(display) + '</a>';
    }
    return '<span class="discover-mol-name">' + esc(display) + '</span>';
  }

  function renderPaperLinkHtml(slug, route) {
    if (!slug && !route) return '<span class="discover-muted">—</span>';
    var href = route || ('/papers/' + encodeURIComponent(slug));
    return '<a href="' + esc(href) + '" class="discover-paper-link">' + esc(slug || href) + '</a>';
  }

  /* =====================================================================
     1. Top-Level Tabs ([data-discover-tab])
     ===================================================================== */
  var tabBtns = Array.prototype.slice.call(document.querySelectorAll('[data-discover-tab]'));
  var tabPanels = Array.prototype.slice.call(document.querySelectorAll('[data-discover-panel]'));

  function setActiveTab(tabName, updateUrl) {
    var valid = ['pareto', 'mmp', 'whitespace', 'hypotheses'];
    var target = valid.indexOf(tabName) >= 0 ? tabName : 'pareto';

    tabBtns.forEach(function (btn) {
      var active = btn.getAttribute('data-discover-tab') === target;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    tabPanels.forEach(function (panel) {
      var active = panel.getAttribute('data-discover-panel') === target;
      panel.hidden = !active;
    });

    if (updateUrl && window.history && window.history.replaceState) {
      var params = new URLSearchParams(window.location.search);
      params.set('tab', target);
      window.history.replaceState(null, '', '/discover?' + params.toString());
    }
  }

  document.addEventListener('click', function (e) {
    var tabBtn = e.target.closest('[data-discover-tab]');
    if (tabBtn) {
      setActiveTab(tabBtn.getAttribute('data-discover-tab'), true);
      return;
    }

    var paretoPill = e.target.closest('[data-pareto-filter]');
    if (paretoPill) {
      var filter = paretoPill.getAttribute('data-pareto-filter') || 'all';
      setParetoFilter(filter);
      return;
    }

    var mmpPill = e.target.closest('[data-mmp-metric]');
    if (mmpPill) {
      var metric = mmpPill.getAttribute('data-mmp-metric') || 'd_lam_pl';
      setMmpMetric(metric);
      return;
    }

    var wsCellBtn = e.target.closest('[data-ws-family][data-ws-band]');
    if (wsCellBtn) {
      selectWhitespaceCell(
        wsCellBtn.getAttribute('data-ws-family') || '',
        wsCellBtn.getAttribute('data-ws-band') || ''
      );
      return;
    }
  });

  /* =====================================================================
     2. Tab 1: Pareto Interactive SVG Scatter & Dynamic Table
     ===================================================================== */
  var scatterMount = document.getElementById('discover-scatter-mount');
  var scatterTooltip = document.getElementById('discover-scatter-tooltip');
  var paretoThead = document.getElementById('pareto-table-thead');
  var paretoTbody = document.getElementById('pareto-table-tbody');
  var paretoTitle = document.getElementById('pareto-table-title');
  var paretoCount = document.getElementById('pareto-table-count');

  function getEqeColor(eqe) {
    var v = Number(eqe);
    if (!Number.isFinite(v)) return '#64748b';
    if (v >= 42) return '#dc2626';
    if (v >= 38) return '#d97706';
    if (v >= 32) return '#0d9488';
    if (v >= 25) return '#0284c7';
    return '#94a3b8';
  }

  function getParetoItems(filter) {
    var frontier = paretoData.frontier || {};
    var allPoints = Array.isArray(paretoData.points) ? paretoData.points : [];

    if (filter === 'deep_blue') return Array.isArray(frontier.deep_blue) ? frontier.deep_blue : [];
    if (filter === 'pure_green') return Array.isArray(frontier.pure_green) ? frontier.pure_green : [];
    if (filter === 'low_rolloff') return Array.isArray(frontier.low_rolloff) ? frontier.low_rolloff : [];
    if (filter === 'fast_krisc_light') return Array.isArray(frontier.fast_krisc_light) ? frontier.fast_krisc_light : [];
    if (filter === 'lifetime_jumps') return Array.isArray(frontier.lifetime_jumps) ? frontier.lifetime_jumps : [];

    if (allPoints.length) return allPoints;
    return []
      .concat(frontier.deep_blue || [])
      .concat(frontier.pure_green || [])
      .concat(frontier.low_rolloff || []);
  }

  function getPointPeak(item) {
    var raw = item.el_peak_nm !== undefined && item.el_peak_nm !== null
      ? item.el_peak_nm
      : (item.peak_nm !== undefined ? item.peak_nm : item.pl_peak_nm);
    if (raw === null || raw === undefined || raw === '') return null;
    var v = Number(raw);
    return Number.isFinite(v) ? v : null;
  }

  function getPointFwhm(item) {
    var raw = item.fwhm_nm !== undefined && item.fwhm_nm !== null ? item.fwhm_nm : item.fwhm;
    if (raw === null || raw === undefined || raw === '') return null;
    var v = Number(raw);
    return Number.isFinite(v) ? v : null;
  }

  function renderScatterSvg(filter) {
    if (!scatterMount) return;

    var W = 920;
    var H = 370;
    var padL = 62;
    var padR = 26;
    var padT = 24;
    var padB = 48;
    var plotW = W - padL - padR;
    var plotH = H - padT - padB;

    var xMin = 430;
    var xMax = 640;
    var yMin = 5;
    var yMax = 65;

    function sx(x) {
      var clamped = Math.max(xMin, Math.min(xMax, x));
      return padL + ((clamped - xMin) / (xMax - xMin)) * plotW;
    }
    function sy(y) {
      var clamped = Math.max(yMin, Math.min(yMax, y));
      return padT + plotH - ((clamped - yMin) / (yMax - yMin)) * plotH;
    }

    var activeItems = getParetoItems(filter);
    var bgItems = Array.isArray(paretoData.points) ? paretoData.points : [];

    var xTicks = [440, 460, 480, 500, 520, 540, 560, 580, 600, 620, 640];
    var yTicks = [10, 20, 30, 40, 50, 60];

    var svgParts = [];
    svgParts.push('<svg class="discover-scatter-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="EL 峰位与半峰宽帕累托散点图">');

    xTicks.forEach(function (xt) {
      var gx = sx(xt).toFixed(1);
      svgParts.push('<line x1="' + gx + '" y1="' + padT + '" x2="' + gx + '" y2="' + (padT + plotH) + '" class="discover-grid-line" />');
      svgParts.push('<text x="' + gx + '" y="' + (H - 22) + '" text-anchor="middle" class="discover-axis-tick">' + xt + '</text>');
    });
    yTicks.forEach(function (yt) {
      var gy = sy(yt).toFixed(1);
      svgParts.push('<line x1="' + padL + '" y1="' + gy + '" x2="' + (padL + plotW) + '" y2="' + gy + '" class="discover-grid-line" />');
      svgParts.push('<text x="' + (padL - 10) + '" y="' + (Number(gy) + 4).toFixed(1) + '" text-anchor="end" class="discover-axis-tick">' + yt + '</text>');
    });

    // BT.2020 Deep-Blue Zone: 450-472 nm, FWHM <= 25 nm
    var dbX1 = sx(450);
    var dbX2 = sx(472);
    var dbY1 = sy(25);
    var dbY2 = sy(yMin);
    svgParts.push(
      '<rect x="' + dbX1.toFixed(1) + '" y="' + dbY1.toFixed(1) + '" width="' + (dbX2 - dbX1).toFixed(1) + '" height="' + (dbY2 - dbY1).toFixed(1) + '" class="discover-zone-blue" rx="4" />'
    );
    svgParts.push(
      '<text x="' + ((dbX1 + dbX2) / 2).toFixed(1) + '" y="' + (dbY1 - 6).toFixed(1) + '" text-anchor="middle" class="discover-zone-label is-blue">BT.2020 深蓝区</text>'
    );

    // BT.2020 Pure-Green Zone: 515-545 nm, FWHM <= 28 nm
    var pgX1 = sx(515);
    var pgX2 = sx(545);
    var pgY1 = sy(28);
    var pgY2 = sy(yMin);
    svgParts.push(
      '<rect x="' + pgX1.toFixed(1) + '" y="' + pgY1.toFixed(1) + '" width="' + (pgX2 - pgX1).toFixed(1) + '" height="' + (pgY2 - pgY1).toFixed(1) + '" class="discover-zone-green" rx="4" />'
    );
    svgParts.push(
      '<text x="' + ((pgX1 + pgX2) / 2).toFixed(1) + '" y="' + (pgY1 - 6).toFixed(1) + '" text-anchor="middle" class="discover-zone-label is-green">BT.2020 纯绿区</text>'
    );

    svgParts.push('<line x1="' + padL + '" y1="' + (padT + plotH) + '" x2="' + (padL + plotW) + '" y2="' + (padT + plotH) + '" class="discover-axis-line" />');
    svgParts.push('<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (padT + plotH) + '" class="discover-axis-line" />');
    svgParts.push('<text x="' + (padL + plotW / 2).toFixed(1) + '" y="' + (H - 4) + '" text-anchor="middle" class="discover-axis-title">电致/光致发光峰位 λ (nm)</text>');
    svgParts.push('<text x="18" y="' + (padT + plotH / 2).toFixed(1) + '" text-anchor="middle" transform="rotate(-90 18 ' + (padT + plotH / 2).toFixed(1) + ')" class="discover-axis-title">半峰宽 FWHM (nm)</text>');

    if (filter !== 'all' && bgItems.length) {
      bgItems.slice(0, 320).forEach(function (pt) {
        var xVal = getPointPeak(pt);
        var yVal = getPointFwhm(pt);
        if (xVal === null || yVal === null) return;
        svgParts.push(
          '<circle cx="' + sx(xVal).toFixed(1) + '" cy="' + sy(yVal).toFixed(1) + '" r="3.2" fill="#cbd5e1" fill-opacity="0.45" />'
        );
      });
    }

    var plotted = [];
    activeItems.slice(0, 320).forEach(function (pt, idx) {
      var xVal = getPointPeak(pt);
      var yVal = getPointFwhm(pt);
      if (xVal === null || yVal === null) return;
      var cx = sx(xVal);
      var cy = sy(yVal);
      var color = filter === 'fast_krisc_light' ? '#7c3aed' : getEqeColor(pt.eqe_max);
      var radius = filter === 'all' ? 4.8 : 6.0;
      plotted.push({ item: pt, idx: idx });
      svgParts.push(
        '<circle class="discover-scatter-dot" data-dot-idx="' + (plotted.length - 1) + '" ' +
        'cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="' + radius + '" ' +
        'fill="' + color + '" fill-opacity="0.86" stroke="#ffffff" stroke-width="1.2" />'
      );
    });

    if (plotted.length === 0) {
      svgParts.push(
        '<text x="' + (padL + plotW / 2).toFixed(1) + '" y="' + (padT + plotH / 2).toFixed(1) + '" text-anchor="middle" class="discover-axis-title" fill="#64748b">当前筛选维度以同分子寿命跃升为主，请查看下方详细对照表</text>'
      );
    }

    svgParts.push('</svg>');
    scatterMount.innerHTML = svgParts.join('');

    var dots = scatterMount.querySelectorAll('.discover-scatter-dot');
    dots.forEach(function (dot) {
      var pIdx = Number(dot.getAttribute('data-dot-idx'));
      var entry = plotted[pIdx];
      if (!entry) return;
      var pt = entry.item;

      dot.addEventListener('mouseenter', function (ev) {
        showScatterTooltip(pt, ev);
      });
      dot.addEventListener('mousemove', function (ev) {
        positionScatterTooltip(ev);
      });
      dot.addEventListener('mouseleave', function () {
        if (scatterTooltip) scatterTooltip.hidden = true;
      });
      dot.addEventListener('click', function () {
        var file = resolvePdfFile(pt);
        var page = parsePage(pt) || 1;
        if (file && typeof window.openSplitReader === 'function') {
          window.openSplitReader(file, pt.pdf_folder || 'papers', page);
        } else if (pt.molecule_id) {
          window.location.href = '/molecules/' + encodeURIComponent(pt.molecule_id);
        }
      });
    });
  }

  function showScatterTooltip(pt, ev) {
    if (!scatterTooltip) return;
    var name = pt.emitter_name || pt.name || pt.molecule_id || '未知分子';
    var peak = getPointPeak(pt);
    var fwhm = getPointFwhm(pt);
    var lines = [];
    lines.push('<div class="discover-tt-title">' + esc(name) + ' <span class="badge badge-neutral">' + esc(pt.architecture_label || pt.architecture || '直接单单元') + '</span></div>');
    lines.push(
      '<div class="discover-tt-metrics tabular-nums">' +
        '<span>峰位 <strong>' + fmtNum(peak, 1) + ' nm</strong></span>' +
        '<span>FWHM <strong>' + fmtNum(fwhm, 1) + ' nm</strong></span>' +
        (pt.eqe_max !== null && pt.eqe_max !== undefined ? '<span>EQE<sub>max</sub> <strong>' + fmtNum(pt.eqe_max, 1) + '%</strong></span>' : '') +
        (pt.eqe_1000 !== null && pt.eqe_1000 !== undefined ? '<span>EQE<sub>1000</sub> <strong>' + fmtNum(pt.eqe_1000, 1) + '%</strong></span>' : '') +
        (pt.k_risc ? '<span>k<sub>RISC</sub> <strong>' + esc(fmtSci(pt.k_risc)) + ' s⁻¹</strong></span>' : '') +
      '</div>'
    );
    if (pt.condition) {
      lines.push('<div class="discover-tt-cond">' + esc(pt.condition) + '</div>');
    }
    var page = parsePage(pt);
    lines.push(
      '<div class="discover-tt-foot">' +
        esc(pt.paper_slug || '') +
        (page ? ' · 点击圆点打开 #page=' + page : '') +
      '</div>'
    );
    scatterTooltip.innerHTML = lines.join('');
    scatterTooltip.hidden = false;
    positionScatterTooltip(ev);
  }

  function positionScatterTooltip(ev) {
    if (!scatterTooltip || !scatterMount) return;
    var wrap = scatterMount.parentElement;
    if (!wrap) return;
    var rect = wrap.getBoundingClientRect();
    var relX = ev.clientX - rect.left + 14;
    var relY = ev.clientY - rect.top + 14;
    var ttW = scatterTooltip.offsetWidth || 280;
    var ttH = scatterTooltip.offsetHeight || 110;
    if (relX + ttW > rect.width - 8) relX = Math.max(8, relX - ttW - 26);
    if (relY + ttH > rect.height - 8) relY = Math.max(8, relY - ttH - 26);
    scatterTooltip.style.left = relX + 'px';
    scatterTooltip.style.top = relY + 'px';
  }

  function renderParetoTable(filter) {
    if (!paretoThead || !paretoTbody) return;
    var items = getParetoItems(filter);
    var titleMap = {
      all: '全波段反常突破前沿明细',
      deep_blue: 'BT.2020 深蓝超窄高效率前沿（450–472 nm, FWHM ≤ 25 nm）',
      pure_green: 'BT.2020 纯绿超窄高效率前沿（515–545 nm, FWHM ≤ 28 nm）',
      low_rolloff: '高亮度低滚降前沿（EQE@1000 ≥ 25%）',
      fast_krisc_light: '纯轻原子快翻转反常分子（无重原子，k_RISC ≥ 10⁵ s⁻¹ 且窄带）',
      lifetime_jumps: '同分子跨架构/界面寿命跃升（≥ 2× 跃迁）'
    };
    if (paretoTitle) paretoTitle.textContent = titleMap[filter] || '前沿反常突破分子明细';
    if (paretoCount) paretoCount.textContent = '共 ' + items.length + ' 条记录（展示前 ' + Math.min(items.length, 60) + ' 条）';

    if (filter === 'fast_krisc_light') {
      paretoThead.innerHTML =
        '<tr>' +
          '<th>分子名称</th>' +
          '<th>类别</th>' +
          '<th>k<sub>RISC</sub> (s⁻¹)</th>' +
          '<th>FWHM (nm)</th>' +
          '<th>峰位 (nm)</th>' +
          '<th>测量介质与条件</th>' +
          '<th>论文与原页核验</th>' +
        '</tr>';
      if (!items.length) {
        paretoTbody.innerHTML = '<tr><td colspan="7" style="text-align:center; padding:20px;" class="discover-muted">暂无纯轻原子快翻转记录。</td></tr>';
        return;
      }
      paretoTbody.innerHTML = items.slice(0, 60).map(function (r) {
        return (
          '<tr>' +
            '<td><strong>' + renderMolLinkHtml(r.emitter_name || r.name, r.molecule_id) + '</strong></td>' +
            '<td><span class="badge badge-checked">纯轻原子</span></td>' +
            '<td class="tabular-nums"><strong>' + esc(fmtSci(r.k_risc)) + '</strong></td>' +
            '<td class="tabular-nums"><strong>' + fmtNum(getPointFwhm(r), 1) + '</strong></td>' +
            '<td class="tabular-nums">' + fmtNum(getPointPeak(r), 1) + '</td>' +
            '<td class="discover-cond-cell">' + esc(r.condition || '—') + '</td>' +
            '<td class="discover-action-cell">' + renderPaperLinkHtml(r.paper_slug, r.paper_route) + ' ' + renderSplitBtnHtml(r) + '</td>' +
          '</tr>'
        );
      }).join('');
      return;
    }

    if (filter === 'lifetime_jumps') {
      paretoThead.innerHTML =
        '<tr>' +
          '<th>分子名称</th>' +
          '<th>寿命指标 / 口径</th>' +
          '<th>基线寿命 (h)</th>' +
          '<th>跃升后寿命 (h)</th>' +
          '<th>跃升倍数</th>' +
          '<th>架构 / 界面变化对比</th>' +
          '<th>高寿命原页核验</th>' +
        '</tr>';
      if (!items.length) {
        paretoTbody.innerHTML = '<tr><td colspan="7" style="text-align:center; padding:20px;" class="discover-muted">暂无同分子寿命跃升记录。</td></tr>';
        return;
      }
      paretoTbody.innerHTML = items.slice(0, 60).map(function (r) {
        var lowRec = r.low_record || {};
        var highRec = r.high_record || {};
        var minH = lowRec.lt_hours;
        var maxH = highRec.lt_hours;
        var fold = r.fold_jump;
        var metricLabel = (r.lt_threshold || 'LT') + '@' + (r.initial_luminance_cd_m2 || 1000) + ' (' + (r.measurement_mode_zh || '实测') + ')';
        var condText = [lowRec.condition, highRec.condition].filter(Boolean).join(' → ') || r.condition || '—';
        return (
          '<tr>' +
            '<td><strong>' + renderMolLinkHtml(r.emitter_name || r.name, r.molecule_id) + '</strong></td>' +
            '<td><span class="badge badge-accent">' + esc(metricLabel) + '</span></td>' +
            '<td class="tabular-nums">' + fmtNum(minH, 2) + '</td>' +
            '<td class="tabular-nums"><strong>' + fmtNum(maxH, 1) + '</strong></td>' +
            '<td class="tabular-nums"><strong style="color:var(--teal);">' + fmtNum(fold, 1) + '×</strong></td>' +
            '<td class="discover-cond-cell">' + esc(condText) + '</td>' +
            '<td class="discover-action-cell">' + renderPaperLinkHtml(highRec.paper_slug || r.paper_slug, highRec.paper_route || r.paper_route) + ' ' + renderSplitBtnHtml(highRec.pdf_file ? highRec : r) + '</td>' +
          '</tr>'
        );
      }).join('');
      return;
    }

    paretoThead.innerHTML =
      '<tr>' +
        '<th>分子名称</th>' +
        '<th>器件架构</th>' +
        '<th>EL 峰 (nm)</th>' +
        '<th>FWHM (nm)</th>' +
        '<th>EQE<sub>max</sub> (%)</th>' +
        '<th>EQE<sub>1000</sub> (%)</th>' +
        '<th>发光层配方 / 实验条件</th>' +
        '<th>论文与原页核验</th>' +
      '</tr>';
    if (!items.length) {
      paretoTbody.innerHTML = '<tr><td colspan="8" style="text-align:center; padding:20px;" class="discover-muted">暂无匹配的帕累托记录。</td></tr>';
      return;
    }
    paretoTbody.innerHTML = items.slice(0, 60).map(function (r) {
      return (
        '<tr>' +
          '<td><strong>' + renderMolLinkHtml(r.emitter_name || r.name, r.molecule_id) + '</strong></td>' +
          '<td><span class="badge badge-neutral">' + esc(r.architecture_label || r.architecture || '直接单单元') + '</span></td>' +
          '<td class="tabular-nums">' + fmtNum(getPointPeak(r), 1) + '</td>' +
          '<td class="tabular-nums"><strong>' + fmtNum(getPointFwhm(r), 1) + '</strong></td>' +
          '<td class="tabular-nums"><strong>' + fmtNum(r.eqe_max, 1) + '</strong></td>' +
          '<td class="tabular-nums">' + fmtNum(r.eqe_1000, 1) + '</td>' +
          '<td class="discover-cond-cell">' + esc(r.condition || '—') + '</td>' +
          '<td class="discover-action-cell">' + renderPaperLinkHtml(r.paper_slug, r.paper_route) + ' ' + renderSplitBtnHtml(r) + '</td>' +
        '</tr>'
      );
    }).join('');
  }

  function setParetoFilter(filter) {
    document.querySelectorAll('[data-pareto-filter]').forEach(function (btn) {
      var active = btn.getAttribute('data-pareto-filter') === filter;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    renderScatterSvg(filter);
    renderParetoTable(filter);
  }

  /* =====================================================================
     3. Tab 2: MMP Horizontal Bar Chart Switcher + SVG Fallback
     ===================================================================== */
  var mmpBarsMount = document.getElementById('mmp-bars-mount');

  function getMmpTone(rule) {
    var name = String((rule && (rule.transform || rule.transformation)) || '');
    var dFwhm = Number(rule && (rule.d_fwhm_pl !== undefined ? rule.d_fwhm_pl : rule.d_fwhm_el));
    var dLam = Number(rule && (rule.d_lam_pl !== undefined ? rule.d_lam_pl : rule.d_lam_el));
    var kFold = Number(rule && rule.krisc_fold);
    if (name.includes('PXZ') || (Number.isFinite(dFwhm) && dFwhm >= 10)) return 'amber';
    if (name.includes('N(Ph)') || (Number.isFinite(dLam) && dLam <= -10)) return 'blue';
    if (name.includes('t-Bu') || name.includes('Cz') || name.includes('S+S')) return 'teal';
    if (Number.isFinite(kFold) && kFold >= 2) return 'accent';
    return 'neutral';
  }

  function setMmpMetric(metric) {
    document.querySelectorAll('[data-mmp-metric]').forEach(function (btn) {
      var active = btn.getAttribute('data-mmp-metric') === metric;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    if (!mmpBarsMount) return;
    var rules = Array.isArray(mmpData.rules) ? mmpData.rules : [];
    if (!rules.length) return;

    var scaleMap = {
      d_lam_pl: { max: 28, suffix: ' nm', digits: 1, fold: false },
      d_fwhm_pl: { max: 30, suffix: ' nm', digits: 1, fold: false },
      d_eqe_max: { max: 14, suffix: ' pp', digits: 1, fold: false },
      krisc_fold: { max: 22, suffix: '×', digits: 2, fold: true }
    };
    var cfg = scaleMap[metric] || scaleMap.d_lam_pl;

    mmpBarsMount.innerHTML = rules.slice(0, 14).map(function (rule) {
      var label = rule.transform || rule.transformation || '—';
      var summaryZh = rule.summary_zh || '跨论文定量规律';
      var tone = getMmpTone(rule);
      var rawVal = rule[metric];
      if ((rawVal === null || rawVal === undefined) && metric === 'd_lam_pl') rawVal = rule.d_lam_el;
      if ((rawVal === null || rawVal === undefined) && metric === 'd_fwhm_pl') rawVal = rule.d_fwhm_el;

      var valNum = Number(rawVal);
      var hasVal = rawVal !== null && rawVal !== undefined && Number.isFinite(valNum);
      var barHtml = '';
      var valText = '—';

      if (cfg.fold) {
        if (hasVal) {
          var logPct = Math.min(100, Math.max(6, (Math.log10(Math.max(valNum, 0.2) + 0.8) / Math.log10(cfg.max + 1)) * 100));
          var toneCls = valNum >= 1 ? 'is-pos' : 'is-neg';
          barHtml =
            '<div class="discover-diverging-track">' +
              '<div class="discover-diverging-fill ' + toneCls + '" style="left:0; width:' + logPct.toFixed(1) + '%;"></div>' +
            '</div>';
          valText = valNum.toFixed(2) + '×';
        } else {
          barHtml = '<div class="discover-diverging-track"></div>';
        }
      } else {
        if (hasVal) {
          var pct = Math.min(100, (Math.abs(valNum) / cfg.max) * 100);
          var isPos = valNum >= 0;
          var styleStr = isPos
            ? 'left:50%; width:' + (pct / 2).toFixed(1) + '%'
            : 'right:50%; width:' + (pct / 2).toFixed(1) + '%';
          barHtml =
            '<div class="discover-diverging-track">' +
              '<div class="discover-diverging-mid"></div>' +
              '<div class="discover-diverging-fill ' + (isPos ? 'is-pos' : 'is-neg') + '" style="' + styleStr + '"></div>' +
            '</div>';
          valText = fmtSigned(valNum, cfg.digits, cfg.suffix);
        } else {
          barHtml = '<div class="discover-diverging-track"><div class="discover-diverging-mid"></div></div>';
        }
      }

      var dFwhm = rule.d_fwhm_pl !== undefined && rule.d_fwhm_pl !== null ? rule.d_fwhm_pl : rule.d_fwhm_el;
      var kFold = rule.krisc_fold;

      return (
        '<div class="discover-mmp-row">' +
          '<div class="discover-mmp-name">' +
            '<code class="discover-mmp-code">' + esc(label) + '</code>' +
            '<span class="discover-mmp-count tabular-nums">' + fmtNum(rule.n_pairs, 0) + ' 对' + (rule.n_cross_paper ? ' · ' + fmtNum(rule.n_cross_paper, 0) + ' 跨篇' : '') + '</span>' +
          '</div>' +
          '<div class="discover-mmp-bar-col">' +
            barHtml +
            '<span class="discover-mmp-val tabular-nums">' + esc(valText) + '</span>' +
          '</div>' +
          '<div class="discover-mmp-meta">' +
            '<span class="discover-interp-badge is-' + esc(tone) + '">' + esc(summaryZh) + '</span>' +
            '<span class="discover-mmp-mini tabular-nums">ΔFWHM ' + esc(fmtSigned(dFwhm, 1)) + ' · ΔEQE ' + esc(fmtSigned(rule.d_eqe_max, 1)) + (kFold ? ' · k<sub>RISC</sub> ' + fmtNum(kFold, 2) + '×' : '') + '</span>' +
          '</div>' +
        '</div>'
      );
    }).join('');
  }

  document.querySelectorAll('.discover-mol-svg').forEach(function (img) {
    img.addEventListener('error', function () {
      var box = img.parentElement;
      if (!box) return;
      var altText = img.getAttribute('alt') || '结构预览';
      box.innerHTML = '<div class="discover-svg-fallback">' + esc(altText.replace(/\s*2D\s*结构$/, '')) + '</div>';
    });
  });

  /* =====================================================================
     4. Tab 3: Chemical-Space White-Space Matrix Cell Inspector
     ===================================================================== */
  var wsDetailMount = document.getElementById('discover-ws-detail');
  var matrixList = Array.isArray(wsData.matrix) ? wsData.matrix : [];

  function findWsCell(familyKey, bandKey) {
    for (var i = 0; i < matrixList.length; i++) {
      var c = matrixList[i];
      var cf = c.core_family || c.family || '';
      var cb = c.emission_band || c.band || '';
      if (cf === familyKey && cb === bandKey) return c;
    }
    return null;
  }

  function selectWhitespaceCell(familyKey, bandKey) {
    document.querySelectorAll('[data-ws-family][data-ws-band]').forEach(function (btn) {
      var match = btn.getAttribute('data-ws-family') === familyKey && btn.getAttribute('data-ws-band') === bandKey;
      btn.classList.toggle('is-selected', match);
      btn.setAttribute('aria-pressed', match ? 'true' : 'false');
    });

    if (!wsDetailMount) return;
    var cell = findWsCell(familyKey, bandKey);
    if (!cell) {
      wsDetailMount.innerHTML =
        '<div class="discover-ws-detail-head"><h3>' + esc(familyKey) + ' × ' + esc(bandKey) + '</h3></div>' +
        '<p class="discover-muted">该网格目前在库内尚无已验证的 RDKit 合法分子记录（完全研究空白）。</p>';
      return;
    }

    var titleStr = (cell.family_label_zh || cell.core_family || familyKey) + ' × ' + (cell.band_label_zh || cell.emission_band || bandKey);
    var mols = Array.isArray(cell.sample_molecules) ? cell.sample_molecules : [];
    var cnt = Number(cell.count || 0);
    var ltCnt = Number(cell.lt_count || 0);
    var hfCnt = Number(cell.hf_count || 0);

    var badges = [];
    if (cell.is_gap) badges.push('<span class="badge badge-conflict">高潜蓝海空白</span>');
    if (cnt > 0 && ltCnt === 0) badges.push('<span class="badge badge-clue">0 寿命数据 (0 LT)</span>');
    else badges.push('<span class="badge badge-checked">寿命记录 ' + ltCnt + '</span>');
    if (cnt > 0 && hfCnt === 0) badges.push('<span class="badge badge-clue">0 超荧光验证 (0 HF)</span>');
    else badges.push('<span class="badge badge-accent">敏化/HF ' + hfCnt + '</span>');

    var gapsZh = Array.isArray(cell.gaps_zh) ? cell.gaps_zh : [];
    var gapSummaryHtml = gapsZh.length
      ? '<div class="discover-ws-gap-note">缺口诊断：' + esc(gapsZh.join('；')) + '</div>'
      : '';

    var rowsHtml = '';
    if (mols.length) {
      rowsHtml =
        '<div class="table-scroll" style="margin-top:12px;">' +
          '<table class="data-table discover-table">' +
            '<thead><tr><th>代表分子</th><th>发光峰位 (nm)</th><th>最高 EQE (%)</th><th>FWHM (nm)</th><th>器件/寿命状态</th><th>来源论文与原页</th></tr></thead>' +
            '<tbody>' +
              mols.map(function (m) {
                var fwhmVal = m.fwhm_el !== null && m.fwhm_el !== undefined ? m.fwhm_el : m.fwhm_pl;
                var statusTags = [];
                if (m.has_sensitized) statusTags.push('<span class="badge badge-accent">已敏化</span>');
                if (m.has_lt) statusTags.push('<span class="badge badge-checked">有寿命</span>');
                if (!statusTags.length) statusTags.push('<span class="badge badge-neutral">无 LT/HF</span>');
                return (
                  '<tr>' +
                    '<td><strong>' + renderMolLinkHtml(m.name || m.molecule_id, m.molecule_id) + '</strong></td>' +
                    '<td class="tabular-nums">' + fmtNum(m.wl_nm, 1) + '</td>' +
                    '<td class="tabular-nums"><strong>' + fmtNum(m.eqe_max, 1) + '</strong></td>' +
                    '<td class="tabular-nums">' + fmtNum(fwhmVal, 1) + '</td>' +
                    '<td>' + statusTags.join(' ') + '</td>' +
                    '<td class="discover-action-cell">' + renderPaperLinkHtml(m.paper_slug, m.paper_route) + ' ' + renderSplitBtnHtml(m) + '</td>' +
                  '</tr>'
                );
              }).join('') +
            '</tbody>' +
          '</table>' +
        '</div>';
    } else {
      rowsHtml = '<p class="discover-muted" style="margin-top:10px;">该网格暂无可展示的代表分子条目。</p>';
    }

    wsDetailMount.innerHTML =
      '<div class="discover-ws-detail-head">' +
        '<div>' +
          '<h3 style="margin:0 0 6px;">' + esc(titleStr) + '</h3>' +
          '<div class="discover-ws-badges">' + badges.join(' ') + '</div>' +
          gapSummaryHtml +
        '</div>' +
        '<div class="discover-ws-stats tabular-nums">' +
          '<div><span>分子 / 论文</span><strong>' + cnt + ' / ' + Number(cell.n_papers || 0) + '</strong></div>' +
          '<div><span>最高 EQE</span><strong>' + (cell.max_eqe ? fmtNum(cell.max_eqe, 1) + '%' : '—') + '</strong></div>' +
          '<div><span>中位 FWHM</span><strong>' + (cell.median_fwhm ? fmtNum(cell.median_fwhm, 1) + ' nm' : '—') + '</strong></div>' +
        '</div>' +
      '</div>' +
      rowsHtml;
  }

  /* =====================================================================
     5. Initial Boot
     ===================================================================== */
  var initParams = new URLSearchParams(window.location.search);
  var initTab = initParams.get('tab') || 'pareto';
  setActiveTab(initTab, false);
  setParetoFilter('all');

  var topGaps = Array.isArray(wsData.top_gaps) ? wsData.top_gaps : [];
  if (topGaps.length) {
    var firstGap = topGaps[0];
    selectWhitespaceCell(firstGap.core_family || firstGap.family || '', firstGap.emission_band || firstGap.band || '');
  } else if (matrixList.length) {
    var firstCell = matrixList.find(function (c) { return c.is_gap; }) || matrixList[0];
    if (firstCell) selectWhitespaceCell(firstCell.core_family || firstCell.family || '', firstCell.emission_band || firstCell.band || '');
  }
})();
