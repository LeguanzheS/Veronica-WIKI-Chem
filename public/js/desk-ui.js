(function () {
  'use strict';

  var form = document.getElementById('desk-filter-form');
  var tabInput = document.getElementById('desk-tab-input');
  var stateInput = document.getElementById('desk-state-input');
  if (!form || !tabInput || !stateInput) return;

  var recipesPanel = document.getElementById('desk-panel-recipes');
  var recordsPanel = document.getElementById('desk-panel-records');
  var curvesPanel = document.getElementById('desk-panel-curves');
  var recipesTbody = document.getElementById('desk-recipes-tbody');
  var recordsTbody = document.getElementById('desk-records-tbody');
  var recipesSummary = document.getElementById('desk-recipes-summary');
  var recordsSummary = document.getElementById('desk-records-summary');
  var recipesTotalBadge = document.getElementById('desk-recipes-total');
  var recordsTotalBadge = document.getElementById('desk-records-total');

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function numFmt(n) {
    var num = Number(n);
    return Number.isFinite(num) ? num.toLocaleString('en-US') : '0';
  }

  function renderSplitBtn(file, folder, page) {
    if (!file) return '';
    var p = Number(page) > 0 ? Number(page) : 1;
    var fld = folder || 'papers';
    return (
      '<a href="/reader?file=' + encodeURIComponent(file) + '&folder=' + encodeURIComponent(fld) + '&page=' + p + '" ' +
      'class="page-ref-btn" data-reader-file="' + esc(file) + '" data-reader-folder="' + esc(fld) + '" data-reader-page="' + p + '">' +
      '#page=' + p + '</a>'
    );
  }

  function tierClass(state) {
    if (state === 'checked') return 'badge-checked';
    if (state === 'clue') return 'badge-clue';
    if (state === 'reference') return 'badge-reference';
    return 'badge-pending';
  }

  function tierLabel(state, fallback) {
    if (fallback) return fallback;
    if (state === 'checked') return '已核字段';
    if (state === 'clue') return '可回原表';
    if (state === 'reference') return '转引';
    return '待定位';
  }

  function syncTierCounts(counts) {
    if (!counts) return;
    var allCount =
      counts.all !== undefined
        ? counts.all
        : Number(counts.checked || 0) + Number(counts.clue || 0) + Number(counts.unlocated || 0) + Number(counts.reference || 0);
    var map = {
      '': allCount,
      checked: counts.checked ?? 0,
      clue: counts.clue ?? 0,
      unlocated: counts.unlocated ?? 0,
      reference: counts.reference ?? 0
    };
    Object.keys(map).forEach(function (k) {
      var el = document.querySelector('[data-tier-count="' + k + '"]');
      if (el) el.textContent = numFmt(map[k]);
    });
  }

  function renderRecipes(data) {
    var items = Array.isArray(data.items) ? data.items : [];
    var total = data.total ?? items.length;
    if (recipesSummary) recipesSummary.textContent = '共 ' + numFmt(total) + ' 条器件配方记录';
    if (recipesTotalBadge) recipesTotalBadge.textContent = numFmt(total);
    syncTierCounts(data.tier_counts);

    if (!recipesTbody) return;
    if (!items.length) {
      recipesTbody.innerHTML = '<tr><td colspan="11" style="text-align:center; padding:24px; color:var(--ink-subtle);">暂无匹配的器件配方行，请尝试调整筛选条件。</td></tr>';
      return;
    }

    recipesTbody.innerHTML = items
      .map(function (r) {
        var paperHref = r.paperRoute || ('/papers/' + encodeURIComponent(r.slug || ''));
        var molHref = r.mid ? '/molecules/' + encodeURIComponent(r.mid) : '';
        var parts = [
          r.deviceLabel ? '<strong>' + esc(r.deviceLabel) + '</strong>' : '',
          r.architecture ? '<span class="badge badge-neutral">' + esc(r.architecture) + '</span>' : '',
          r.host ? '主体: ' + esc(r.host) : '',
          r.sensitizer ? '敏化剂: ' + esc(r.sensitizer) : '',
          r.doping ? '掺量: ' + esc(r.doping) : '',
          r.initialLuminance ? '初始亮度: ' + esc(r.initialLuminance) : ''
        ].filter(Boolean);

        return (
          '<tr>' +
            '<td><a href="' + esc(paperHref) + '" style="font-weight:600;">' + esc(r.paperTitle || r.slug) + '</a></td>' +
            '<td>' + (molHref ? '<a href="' + esc(molHref) + '" style="font-weight:600;">' + esc(r.moleculeName || r.mid) + '</a>' : esc(r.moleculeName || '—')) + '</td>' +
            '<td style="min-width:220px; font-size:0.82rem;">' +
              '<div style="display:flex; flex-wrap:wrap; gap:4px 8px; align-items:center;">' + (parts.join(' · ') || esc(r.conditions || '—')) + '</div>' +
              (r.conditions && parts.length ? '<div style="font-size:0.75rem; color:var(--ink-subtle); margin-top:2px;">' + esc(r.conditions) + '</div>' : '') +
            '</td>' +
            '<td class="tabular-nums">' + esc(r.elPeak || '—') + '</td>' +
            '<td class="tabular-nums">' + esc(r.fwhm || '—') + '</td>' +
            '<td class="tabular-nums"><strong>' + esc(r.eqeMax || '—') + '</strong></td>' +
            '<td class="tabular-nums">' + esc(r.eqe100 || '—') + '</td>' +
            '<td class="tabular-nums">' + esc(r.eqe1000 || '—') + '</td>' +
            '<td class="tabular-nums">' + esc(r.lifetime || '—') + (r.lifetimeBasis ? '<div style="font-size:0.73rem; color:var(--ink-subtle);">' + esc(r.lifetimeBasis) + '</div>' : '') + '</td>' +
            '<td><span class="badge ' + tierClass(r.state) + '">' + esc(tierLabel(r.state, r.stateLabel)) + '</span></td>' +
            '<td>' + (r.file ? renderSplitBtn(r.file, r.folder, r.page) : esc(r.locatorText || '—')) + '</td>' +
          '</tr>'
        );
      })
      .join('');
  }

  function renderRecords(data) {
    var items = Array.isArray(data.items) ? data.items : [];
    var total = data.total ?? items.length;
    if (recordsSummary) recordsSummary.textContent = '共 ' + numFmt(total) + ' 条原始证据记录';
    if (recordsTotalBadge) recordsTotalBadge.textContent = numFmt(total);
    syncTierCounts(data.tier_counts);

    if (!recordsTbody) return;
    if (!items.length) {
      recordsTbody.innerHTML = '<tr><td colspan="7" style="text-align:center; padding:24px; color:var(--ink-subtle);">暂无匹配的原始证据条目。</td></tr>';
      return;
    }

    recordsTbody.innerHTML = items
      .map(function (r) {
        var paperHref = r.paperRoute || ('/papers/' + encodeURIComponent(r.slug || ''));
        var molHref = r.mid ? '/molecules/' + encodeURIComponent(r.mid) : '';
        return (
          '<tr>' +
            '<td><a href="' + esc(paperHref) + '">' + esc(r.paperTitle || r.slug) + '</a></td>' +
            '<td>' + (molHref ? '<a href="' + esc(molHref) + '">' + esc(r.name || r.mid) + '</a>' : esc(r.name || '—')) + '</td>' +
            '<td><strong>' + esc(r.metric || '—') + '</strong></td>' +
            '<td class="tabular-nums"><strong>' + esc(r.raw || r.value || '—') + '</strong> ' + esc(r.unit || '') + '</td>' +
            '<td style="font-size:0.81rem; color:var(--ink-muted);">' + esc(r.conditions || '—') + '</td>' +
            '<td><span class="badge ' + tierClass(r.state) + '">' + esc(tierLabel(r.state, r.stateLabel)) + '</span></td>' +
            '<td>' + (r.file ? renderSplitBtn(r.file, r.folder, r.page) : esc(r.locator || '—')) + '</td>' +
          '</tr>'
        );
      })
      .join('');
  }

  function buildQueryString() {
    var fd = new FormData(form);
    var params = new URLSearchParams();
    fd.forEach(function (val, key) {
      var v = String(val).trim();
      if (v !== '') params.set(key, v);
    });
    return params.toString();
  }

  function fetchDeskData() {
    var tab = tabInput.value || 'recipes';
    var qs = buildQueryString();
    if (window.history && window.history.replaceState) {
      window.history.replaceState(null, '', '/desk' + (qs ? '?' + qs : ''));
    }
    if (tab === 'curves') return;

    var endpoint = tab === 'records' ? '/api/desk/records' : '/api/desk/recipes';
    fetch(endpoint + (qs ? '?' + qs : ''))
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        if (!data) return;
        if (tab === 'records') renderRecords(data);
        else renderRecipes(data);
      })
      .catch(function () {});
  }

  function setActiveTab(tab) {
    tabInput.value = tab;
    document.querySelectorAll('[data-desk-tab]').forEach(function (btn) {
      var active = btn.getAttribute('data-desk-tab') === tab;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    if (recipesPanel) recipesPanel.hidden = tab !== 'recipes';
    if (recordsPanel) recordsPanel.hidden = tab !== 'records';
    if (curvesPanel) curvesPanel.hidden = tab !== 'curves';
    fetchDeskData();
  }

  document.addEventListener('click', function (e) {
    var tabBtn = e.target.closest('[data-desk-tab]');
    if (tabBtn) {
      setActiveTab(tabBtn.getAttribute('data-desk-tab'));
      return;
    }

    var tierBtn = e.target.closest('[data-tier-pill]');
    if (tierBtn) {
      var val = tierBtn.getAttribute('data-tier-pill') || '';
      stateInput.value = val;
      document.querySelectorAll('[data-tier-pill]').forEach(function (b) {
        var active = b === tierBtn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      fetchDeskData();
    }
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    fetchDeskData();
  });

  form.querySelectorAll('select').forEach(function (sel) {
    sel.addEventListener('change', fetchDeskData);
  });
})();
