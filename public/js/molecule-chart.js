(function () {
  'use strict';

  var root = document.getElementById('molecule-chart-root');
  if (!root) return;

  var molId = root.getAttribute('data-molecule-id');
  var curveCount = Number(root.getAttribute('data-curve-count') || '0');
  if (!molId || curveCount === 0) return;

  var PALETTE = [
    '#0f5a8a',
    '#d97706',
    '#16634e',
    '#dc2626',
    '#7c3aed',
    '#0891b2',
    '#be185d',
    '#4f46e5',
    '#65a30d',
    '#ea580c'
  ];

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  var state = {
    series: [],
    selectedIds: new Set(),
    filterDoi: '',
    filterMetric: ''
  };

  function buildDuplicateNotice(s) {
    var dg = s.duplicate_group;
    if (!dg || !dg.is_duplicate) return '';
    if (dg.notice) return dg.notice;
    var peers = Array.isArray(dg.peers) ? dg.peers : [];
    var peerDesc = peers
      .map(function (p) {
        return (p.cid || '') + (p.source ? ' (' + p.source + ')' : '');
      })
      .join('、');
    return '数值相同，来自两处图表：与 ' + (peerDesc || '同组曲线') + ' 逐点一致（共 ' + (s.point_count || (s.points ? s.points.length : 0)) + ' 点），不计为独立重复实验';
  }

  function renderSplitConditions(sc) {
    if (!sc || typeof sc !== 'object') return '';
    var fields = [
      ['介质', sc.medium],
      ['温度', sc.temperature],
      ['浓度', sc.concentration],
      ['主体', sc.host],
      ['激发波长', sc.excitation_wavelength],
      ['测定方式', sc.measurement_type],
      ['条件来源', sc.condition_source]
    ];
    var pills = fields
      .filter(function (f) { return f[1] !== null && f[1] !== undefined && String(f[1]).trim() !== ''; })
      .map(function (f) {
        return '<span class="cond-pill"><strong>' + esc(f[0]) + '：</strong>' + esc(f[1]) + '</span>';
      });
    return pills.length ? '<div class="cond-pills">' + pills.join('') + '</div>' : '';
  }

  function getFilteredSeries() {
    return state.series.filter(function (s) {
      if (state.filterDoi && (s.article_doi || s.dataset_doi || '') !== state.filterDoi) return false;
      if (state.filterMetric && (s.metric || s.category || '') !== state.filterMetric) return false;
      return true;
    });
  }

  function drawChart(canvas, tooltip) {
    if (!canvas) return;
    var wrap = canvas.parentElement;
    var rect = wrap.getBoundingClientRect();
    var w = Math.max(320, Math.floor(rect.width));
    var h = Math.max(260, Math.floor(rect.height));
    var dpr = window.devicePixelRatio || 1;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    var ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, w, h);

    var activeSeries = getFilteredSeries().filter(function (s) {
      return state.selectedIds.has(s.cid) && Array.isArray(s.points) && s.points.length > 0;
    });

    if (!activeSeries.length) {
      ctx.fillStyle = '#64748b';
      ctx.font = '14px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('请在下方勾选至少一条有效曲线进行绘制', w / 2, h / 2);
      canvas._plotMeta = null;
      return;
    }

    var xMin = Infinity, xMax = -Infinity, yMin = Infinity, yMax = -Infinity;
    activeSeries.forEach(function (s) {
      s.points.forEach(function (pt) {
        var x = Number(pt[0]), y = Number(pt[1]);
        if (!Number.isFinite(x) || !Number.isFinite(y)) return;
        if (x < xMin) xMin = x;
        if (x > xMax) xMax = x;
        if (y < yMin) yMin = y;
        if (y > yMax) yMax = y;
      });
    });

    if (!Number.isFinite(xMin) || xMin === xMax) { xMin = (xMin || 0) - 1; xMax = (xMax || 1) + 1; }
    if (!Number.isFinite(yMin) || yMin === yMax) { yMin = (yMin || 0) - 1; yMax = (yMax || 1) + 1; }
    var yPad = (yMax - yMin) * 0.06;
    yMin -= yPad;
    yMax += yPad;

    var pad = { left: 62, right: 24, top: 20, bottom: 44 };
    var pw = w - pad.left - pad.right;
    var ph = h - pad.top - pad.bottom;

    function toX(x) { return pad.left + ((x - xMin) / (xMax - xMin)) * pw; }
    function toY(y) { return pad.top + ph - ((y - yMin) / (yMax - yMin)) * ph; }

    // Grid & axes
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1;
    ctx.font = '11px ui-monospace, monospace';
    ctx.fillStyle = '#475569';

    for (var i = 0; i <= 5; i++) {
      var gy = pad.top + (ph * i) / 5;
      var yVal = yMax - ((yMax - yMin) * i) / 5;
      ctx.beginPath();
      ctx.moveTo(pad.left, gy);
      ctx.lineTo(pad.left + pw, gy);
      ctx.stroke();
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.fillText(Math.abs(yVal) >= 1000 || (Math.abs(yVal) > 0 && Math.abs(yVal) < 0.01) ? yVal.toExponential(1) : yVal.toFixed(2).replace(/\.00$/, ''), pad.left - 8, gy);
    }

    for (var j = 0; j <= 6; j++) {
      var gx = pad.left + (pw * j) / 6;
      var xVal = xMin + ((xMax - xMin) * j) / 6;
      ctx.beginPath();
      ctx.moveTo(gx, pad.top);
      ctx.lineTo(gx, pad.top + ph);
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillText(Math.abs(xVal) >= 1000 ? xVal.toFixed(0) : xVal.toFixed(1).replace(/\.0$/, ''), gx, pad.top + ph + 6);
    }

    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 1.2;
    ctx.strokeRect(pad.left, pad.top, pw, ph);

    var first = activeSeries[0];
    var xLabel = (first.x_label || 'X') + (first.x_unit ? ' (' + first.x_unit + ')' : '');
    var yLabel = (first.y_label || 'Y') + (first.y_unit ? ' (' + first.y_unit + ')' : '');
    ctx.fillStyle = '#1e293b';
    ctx.font = '12px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText(xLabel, pad.left + pw / 2, h - 4);

    ctx.save();
    ctx.translate(14, pad.top + ph / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(yLabel, 0, 0);
    ctx.restore();

    // Series polylines
    activeSeries.forEach(function (s, idx) {
      var color = s._color || PALETTE[idx % PALETTE.length];
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      if (s.duplicate_group && s.duplicate_group.is_duplicate && idx > 0) {
        ctx.setLineDash([6, 4]);
      } else {
        ctx.setLineDash([]);
      }
      ctx.beginPath();
      var started = false;
      s.points.forEach(function (pt) {
        var x = Number(pt[0]), y = Number(pt[1]);
        if (!Number.isFinite(x) || !Number.isFinite(y)) return;
        var px = toX(x), py = toY(y);
        if (!started) {
          ctx.moveTo(px, py);
          started = true;
        } else {
          ctx.lineTo(px, py);
        }
      });
      ctx.stroke();
      ctx.setLineDash([]);
    });

    canvas._plotMeta = { activeSeries: activeSeries, pad: pad, pw: pw, ph: ph, xMin: xMin, xMax: xMax, yMin: yMin, yMax: yMax, toX: toX, toY: toY };
  }

  function renderUI(payload) {
    var series = Array.isArray(payload.series) ? payload.series : [];
    if (!series.length) {
      root.innerHTML = '<p style="color:var(--ink-subtle); font-size:0.88rem;">该条目暂无可绘制曲线。</p>';
      return;
    }

    series.forEach(function (s, idx) {
      s._color = PALETTE[idx % PALETTE.length];
    });
    state.series = series;

    // Pre-select up to 5 initial curves from first metric group
    var firstMetric = series[0].metric || series[0].category || '';
    state.selectedIds.clear();
    series.forEach(function (s) {
      if (state.selectedIds.size < 5 && (s.metric || s.category || '') === firstMetric) {
        state.selectedIds.add(s.cid);
      }
    });
    if (state.selectedIds.size === 0) state.selectedIds.add(series[0].cid);

    var dupSeries = series.filter(function (s) {
      return s.duplicate_group && s.duplicate_group.is_duplicate;
    });

    var unlinkedDois = Array.isArray(payload.unlinkedDois) ? payload.unlinkedDois : [];
    var metrics = Array.from(new Set(series.map(function (s) { return s.metric || s.category || ''; }).filter(Boolean)));

    var dupBannerHtml = dupSeries.length
      ? '<div class="wiki-banner wiki-banner-warning" style="margin-top:0;">' +
          '<div class="wiki-banner-title"><span class="badge badge-clue">重复点列曲线标注</span><span>数值相同，来自两处图表（保留所有出处，不计为独立重复实验）</span></div>' +
          '<ul style="margin:6px 0 0 18px; padding:0; font-size:0.83rem;">' +
            dupSeries.map(function (ds) {
              return '<li><code>' + esc(ds.cid) + '</code>（' + esc(ds.source || ds.label || '') + '）：' + esc(buildDuplicateNotice(ds)) + '</li>';
            }).join('') +
          '</ul>' +
        '</div>'
      : '';

    var unlinkedBannerHtml = unlinkedDois.length
      ? '<div class="wiki-banner wiki-banner-info" style="margin-top:0;">' +
          '<div style="display:flex; flex-wrap:wrap; align-items:center; gap:8px; font-size:0.84rem;">' +
            '<strong>未建词条的外部 DOI 数据集：</strong>' +
            unlinkedDois.map(function (item) {
              var doiStr = typeof item === 'string' ? item : (item && item.doi) || '';
              var count = item && typeof item === 'object' && item.count != null ? item.count : null;
              if (!doiStr) return '';
              return '<a href="https://doi.org/' + encodeURIComponent(doiStr) + '" target="_blank" rel="noopener" class="badge badge-accent mono">DOI: ' + esc(doiStr) + (count !== null ? ' (' + esc(count) + ' 条)' : '') + ' ↗</a>' +
                '<button type="button" class="btn btn-sm" data-filter-doi="' + esc(doiStr) + '">仅看该 DOI 曲线</button>';
            }).join(' ') +
            '<button type="button" class="btn btn-sm" data-filter-doi="">显示全部 DOI</button>' +
          '</div>' +
        '</div>'
      : '';

    var metricFilterHtml = metrics.length > 1
      ? '<div style="display:flex; flex-wrap:wrap; gap:6px; margin-bottom:10px; align-items:center; font-size:0.82rem;">' +
          '<span style="color:var(--ink-muted);">指标分组：</span>' +
          '<button type="button" class="btn btn-sm btn-primary" data-filter-metric="">全部 (' + series.length + ')</button>' +
          metrics.map(function (m) {
            return '<button type="button" class="btn btn-sm" data-filter-metric="' + esc(m) + '">' + esc(m) + '</button>';
          }).join('') +
        '</div>'
      : '';

    root.innerHTML =
      dupBannerHtml +
      unlinkedBannerHtml +
      metricFilterHtml +
      '<div class="chart-canvas-wrap">' +
        '<canvas id="mol-curve-canvas"></canvas>' +
        '<div id="mol-curve-tooltip" class="chart-tooltip" hidden></div>' +
      '</div>' +
      '<div id="mol-series-list" class="curve-series-list"></div>';

    var canvas = document.getElementById('mol-curve-canvas');
    var tooltip = document.getElementById('mol-curve-tooltip');
    var listEl = document.getElementById('mol-series-list');

    function renderSeriesList() {
      var visible = getFilteredSeries();
      listEl.innerHTML = visible.map(function (s) {
        var checked = state.selectedIds.has(s.cid) ? 'checked' : '';
        var isDup = Boolean(s.duplicate_group && s.duplicate_group.is_duplicate);
        var dupNotice = isDup ? buildDuplicateNotice(s) : '';
        var doi = s.article_doi || s.dataset_doi || '';
        return (
          '<div class="curve-series-row ' + (isDup ? 'is-duplicate' : '') + '">' +
            '<label style="display:flex; gap:9px; align-items:flex-start; cursor:pointer; flex:1;">' +
              '<input type="checkbox" data-cid="' + esc(s.cid) + '" ' + checked + ' style="margin-top:4px;">' +
              '<span style="width:12px; height:12px; border-radius:3px; background:' + esc(s._color) + '; margin-top:4px; flex-shrink:0;"></span>' +
              '<div style="min-width:0; flex:1;">' +
                '<div style="display:flex; flex-wrap:wrap; align-items:center; gap:6px;">' +
                  '<strong>' + esc(s.label || s.metric || s.cid) + '</strong>' +
                  '<span class="badge badge-neutral mono">' + esc(s.cid) + '</span>' +
                  (s.source ? '<span class="badge badge-neutral">' + esc(s.source) + '</span>' : '') +
                  '<span class="badge badge-neutral tabular-nums">' + esc(s.point_count || (s.points ? s.points.length : 0)) + ' pts</span>' +
                  (s.paperRoute ? '<a href="' + esc(s.paperRoute) + '" class="badge badge-accent">' + esc(s.paperTitle || s.slug) + '</a>' : (doi ? '<a href="https://doi.org/' + encodeURIComponent(doi) + '" target="_blank" rel="noopener" class="badge badge-accent mono">DOI: ' + esc(doi) + ' ↗</a>' : '')) +
                '</div>' +
                (dupNotice ? '<div style="margin-top:4px; font-weight:600; color:var(--amber);">⚠ ' + esc(dupNotice) + '</div>' : '') +
                renderSplitConditions(s.split_conditions) +
              '</div>' +
            '</label>' +
          '</div>'
        );
      }).join('');
    }

    renderSeriesList();
    drawChart(canvas, tooltip);

    listEl.addEventListener('change', function (e) {
      var cb = e.target.closest('input[type="checkbox"][data-cid]');
      if (!cb) return;
      var cid = cb.getAttribute('data-cid');
      if (cb.checked) state.selectedIds.add(cid);
      else state.selectedIds.delete(cid);
      drawChart(canvas, tooltip);
    });

    root.addEventListener('click', function (e) {
      var doiBtn = e.target.closest('[data-filter-doi]');
      if (doiBtn) {
        state.filterDoi = doiBtn.getAttribute('data-filter-doi') || '';
        renderSeriesList();
        drawChart(canvas, tooltip);
        return;
      }
      var mBtn = e.target.closest('[data-filter-metric]');
      if (mBtn) {
        state.filterMetric = mBtn.getAttribute('data-filter-metric') || '';
        root.querySelectorAll('[data-filter-metric]').forEach(function (b) {
          b.classList.toggle('btn-primary', b === mBtn);
        });
        renderSeriesList();
        drawChart(canvas, tooltip);
      }
    });

    canvas.addEventListener('mousemove', function (e) {
      var meta = canvas._plotMeta;
      if (!meta || !tooltip) return;
      var rect = canvas.getBoundingClientRect();
      var mx = e.clientX - rect.left;
      var my = e.clientY - rect.top;
      if (mx < meta.pad.left || mx > meta.pad.left + meta.pw || my < meta.pad.top || my > meta.pad.top + meta.ph) {
        tooltip.hidden = true;
        return;
      }
      var best = null;
      var bestDist = Infinity;
      meta.activeSeries.forEach(function (s) {
        s.points.forEach(function (pt) {
          var px = meta.toX(Number(pt[0]));
          var py = meta.toY(Number(pt[1]));
          var d = Math.hypot(px - mx, py - my);
          if (d < bestDist) {
            bestDist = d;
            best = { s: s, x: Number(pt[0]), y: Number(pt[1]), px: px, py: py };
          }
        });
      });
      if (!best || bestDist > 42) {
        tooltip.hidden = true;
        return;
      }
      tooltip.innerHTML =
        '<div><strong>' + esc(best.s.label || best.s.cid) + '</strong></div>' +
        '<div class="mono">x=' + best.x.toPrecision(5) + ' ' + esc(best.s.x_unit || '') + ' · y=' + best.y.toPrecision(4) + ' ' + esc(best.s.y_unit || '') + '</div>';
      tooltip.style.left = Math.min(rect.width - 190, Math.max(8, best.px + 10)) + 'px';
      tooltip.style.top = Math.max(8, best.py - 36) + 'px';
      tooltip.hidden = false;
    });

    canvas.addEventListener('mouseleave', function () {
      if (tooltip) tooltip.hidden = true;
    });

    window.addEventListener('resize', function () {
      drawChart(canvas, tooltip);
    });
  }

  fetch('/api/molecules/' + encodeURIComponent(molId) + '/curves')
    .then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    })
    .then(renderUI)
    .catch(function (err) {
      root.innerHTML = '<p style="color:var(--red); font-size:0.86rem;">曲线加载失败：' + esc(err.message) + '</p>';
    });
})();
