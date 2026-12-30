(function () {
  'use strict';

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* ------------------------------------------------------------------
     1. Light / Dark Theme Toggle
     ------------------------------------------------------------------ */
  var themeBtn = document.getElementById('theme-toggle');
  function syncThemeLabel() {
    if (!themeBtn) return;
    var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    themeBtn.textContent = isDark ? '浅色模式' : '深色模式';
  }
  syncThemeLabel();
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      if (isDark) {
        document.documentElement.removeAttribute('data-theme');
        try { localStorage.setItem('chemwiki-theme', 'light'); } catch (e) {}
      } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        try { localStorage.setItem('chemwiki-theme', 'dark'); } catch (e) {}
      }
      syncThemeLabel();
    });
  }

  /* ------------------------------------------------------------------
     2. One-Click Copy Buttons ([data-copy])
     ------------------------------------------------------------------ */
  function copyText(text, btn) {
    function markDone() {
      var orig = btn.getAttribute('data-orig-label') || btn.textContent;
      btn.setAttribute('data-orig-label', orig);
      btn.textContent = '已复制 ✓';
      btn.classList.add('is-copied');
      setTimeout(function () {
        btn.textContent = orig;
        btn.classList.remove('is-copied');
      }, 1600);
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(markDone).catch(function () {
        fallbackCopy(text, markDone);
      });
    } else {
      fallbackCopy(text, markDone);
    }
  }

  function fallbackCopy(text, onSuccess) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      onSuccess();
    } catch (e) {}
    document.body.removeChild(ta);
  }

  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-copy]');
    if (!btn) return;
    var val = btn.getAttribute('data-copy');
    if (val !== null) {
      e.preventDefault();
      copyText(val, btn);
    }
  });

  /* ------------------------------------------------------------------
     3. Unified Global Search Live Autocomplete Dropdown
     ------------------------------------------------------------------ */
  var searchInput = document.getElementById('global-search-input');
  var searchDropdown = document.getElementById('global-search-dropdown');
  var searchTimer = null;
  var searchAbort = null;

  function renderDropdown(data) {
    if (!searchDropdown) return;
    var pages = Array.isArray(data.pages) ? data.pages : [];
    var molNormal = Array.isArray(data.molecules?.normal) ? data.molecules.normal : [];
    var molConflicts = Array.isArray(data.molecules?.conflicts) ? data.molecules.conflicts : [];
    var desk = Array.isArray(data.desk_records) ? data.desk_records : [];
    var pdfs = Array.isArray(data.pdf_hits) ? data.pdf_hits : [];

    var parts = [];
    if (data.fallback_triggered) {
      parts.push('<div style="padding:6px 12px; font-size:0.78rem; background:var(--amber-soft); color:var(--ink);">词条正文未直接命中，已展开研究台与分子库结果</div>');
    }

    if (pages.length) {
      parts.push('<div class="search-dd-group">Wiki 词条 (' + pages.length + ')</div>');
      pages.slice(0, 5).forEach(function (p) {
        var href = p.route || ('/papers/' + encodeURIComponent(p.slug));
        parts.push(
          '<a class="search-dd-item" href="' + esc(href) + '">' +
            '<div><strong>' + esc(p.title || p.slug) + '</strong>' +
            (p.doi ? '<div class="search-dd-meta mono">' + esc(p.doi) + '</div>' : '') +
            '</div>' +
            '<span class="badge badge-neutral">' + esc(p.hit_reason || p.category || '词条') + '</span>' +
          '</a>'
        );
      });
    }

    if (molNormal.length || molConflicts.length) {
      parts.push('<div class="search-dd-group">分子库 (' + (molNormal.length + molConflicts.length) + ')</div>');
      molNormal.slice(0, 4).forEach(function (m) {
        var href = '/molecules/' + encodeURIComponent(m.id);
        var cls = m.identity_status === 'source_figure_checked' ? 'badge-checked' : 'badge-neutral';
        parts.push(
          '<a class="search-dd-item" href="' + esc(href) + '">' +
            '<div><strong>' + esc(m.name || m.id) + '</strong>' +
            '<div class="search-dd-meta mono">' + esc(m.shortId || m.id) + '</div></div>' +
            '<span class="badge ' + cls + '">' + esc(m.status_label || m.identity_status) + '</span>' +
          '</a>'
        );
      });
      molConflicts.slice(0, 3).forEach(function (m) {
        var href = '/molecules/' + encodeURIComponent(m.id);
        parts.push(
          '<a class="search-dd-item is-conflict" href="' + esc(href) + '">' +
            '<div><strong>' + esc(m.name || m.id) + '</strong>' +
            '<div class="search-dd-meta mono">' + esc(m.shortId || m.id) + ' · 已隔离不计统计</div></div>' +
            '<span class="badge badge-conflict">' + esc(m.status_label || '身份冲突 · 已隔离') + '</span>' +
          '</a>'
        );
      });
    }

    if (desk.length) {
      parts.push('<div class="search-dd-group">研究台记录 (' + desk.length + ')</div>');
      desk.slice(0, 4).forEach(function (r) {
        var href = r.paperRoute || ('/desk?q=' + encodeURIComponent(data.query || ''));
        parts.push(
          '<a class="search-dd-item" href="' + esc(href) + '">' +
            '<div><strong>' + esc(r.name || '') + ' · ' + esc(r.metric || '') + '</strong>' +
            '<div class="search-dd-meta">' + esc(r.paperTitle || r.slug) + ' · ' + esc(r.conditions || '') + '</div></div>' +
            '<span class="badge badge-accent tabular-nums">' + esc((r.raw || '') + ' ' + (r.unit || '')) + '</span>' +
          '</a>'
        );
      });
    }

    if (pdfs.length) {
      parts.push('<div class="search-dd-group">PDF 全文 (' + pdfs.length + ')</div>');
      pdfs.slice(0, 3).forEach(function (h) {
        var href = '/reader?file=' + encodeURIComponent(h.file || '') + '&folder=' + encodeURIComponent(h.folder || 'papers') + '&page=' + (h.page || 1);
        parts.push(
          '<a class="search-dd-item" href="' + esc(href) + '" data-reader-file="' + esc(h.file || '') + '" data-reader-folder="' + esc(h.folder || 'papers') + '" data-reader-page="' + (h.page || 1) + '">' +
            '<div><strong>' + esc(h.title || h.file) + '</strong>' +
            '<div class="search-dd-meta">' + esc((h.snippet || '').slice(0, 90)) + '</div></div>' +
            '<span class="badge badge-neutral">p.' + (h.page || 1) + '</span>' +
          '</a>'
        );
      });
    }

    if (!parts.length) {
      parts.push('<div style="padding:12px 14px; font-size:0.85rem; color:var(--ink-subtle);">未找到直接匹配项，按回车查看完整聚合检索页。</div>');
    } else {
      parts.push(
        '<a class="search-dd-footer" href="/search?q=' + encodeURIComponent(data.query || '') + '">' +
          '<span>查看全部聚合检索结果</span><span>Enter ↵</span>' +
        '</a>'
      );
    }

    searchDropdown.innerHTML = parts.join('');
    searchDropdown.hidden = false;
  }

  if (searchInput && searchDropdown) {
    searchInput.addEventListener('input', function () {
      var q = searchInput.value.trim();
      if (searchTimer) clearTimeout(searchTimer);
      if (q.length < 2) {
        searchDropdown.hidden = true;
        return;
      }
      searchTimer = setTimeout(function () {
        if (searchAbort) searchAbort.abort();
        searchAbort = new AbortController();
        fetch('/api/search?q=' + encodeURIComponent(q) + '&limit=6', { signal: searchAbort.signal })
          .then(function (r) { return r.ok ? r.json() : null; })
          .then(function (data) {
            if (data) renderDropdown(data);
          })
          .catch(function () {});
      }, 200);
    });

    document.addEventListener('click', function (e) {
      if (!e.target.closest('.wiki-search-wrap')) {
        searchDropdown.hidden = true;
      }
    });

    searchInput.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        searchDropdown.hidden = true;
      }
    });
  }

  /* ------------------------------------------------------------------
     4. Sticky Left TOC IntersectionObserver Scrollspy
     ------------------------------------------------------------------ */
  var tocEl = document.getElementById('wiki-toc');
  var tocToggle = document.getElementById('toc-mobile-toggle');
  if (tocToggle && tocEl) {
    tocToggle.addEventListener('click', function () {
      var collapsed = tocEl.classList.toggle('is-collapsed');
      tocToggle.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
    });
  }

  if (tocEl && 'IntersectionObserver' in window) {
    var tocLinks = Array.prototype.slice.call(tocEl.querySelectorAll('a[data-toc-target]'));
    var sections = tocLinks
      .map(function (a) { return document.getElementById(a.getAttribute('data-toc-target')); })
      .filter(Boolean);

    if (sections.length) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              var id = entry.target.id;
              tocLinks.forEach(function (link) {
                link.classList.toggle('is-active', link.getAttribute('data-toc-target') === id);
              });
            }
          });
        },
        { rootMargin: '-70px 0px -65% 0px', threshold: 0 }
      );
      sections.forEach(function (sec) { observer.observe(sec); });
    }
  }

  /* ------------------------------------------------------------------
     5. Hover Preview Floating Card (250ms debounce)
     ------------------------------------------------------------------ */
  var previewCard = document.getElementById('hover-preview-card');
  var previewCache = new Map();
  var hoverTimer = null;
  var hideTimer = null;
  var currentAnchor = null;

  function resolvePreviewUrl(anchor) {
    if (!anchor) return null;
    if (anchor.closest('.wiki-topbar, .wiki-toc, .search-dropdown, .hover-preview-card')) return null;
    if (anchor.classList.contains('btn') || anchor.classList.contains('page-ref-btn') || anchor.hasAttribute('data-reader-file')) return null;
    var href = anchor.getAttribute('href') || '';
    if (!href || href.startsWith('#') || href.startsWith('http')) return null;

    var mMol = href.match(/^\/molecules\/([^/?#]+)/);
    if (mMol) return { key: 'mol:' + mMol[1], url: '/api/preview/molecule/' + encodeURIComponent(decodeURIComponent(mMol[1])), type: 'molecule' };

    var mArt = href.match(/^\/(?:papers|topics)\/([^/?#]+)/);
    if (mArt) return { key: 'art:' + mArt[1], url: '/api/preview/' + encodeURIComponent(decodeURIComponent(mArt[1])), type: 'article' };

    return null;
  }

  function positionCard(anchor) {
    if (!previewCard || !anchor) return;
    var rect = anchor.getBoundingClientRect();
    var vw = window.innerWidth;
    var vh = window.innerHeight;
    var cardW = 360;
    var left = Math.min(Math.max(12, rect.left), vw - cardW - 16);
    var top = rect.bottom + 8;
    if (top + 220 > vh && rect.top > 240) {
      top = Math.max(66, rect.top - 210);
    }
    previewCard.style.left = left + 'px';
    previewCard.style.top = top + 'px';
  }

  function renderPreviewContent(type, data) {
    if (!previewCard || !data) return;
    if (type === 'molecule') {
      var conflictWarn = data.conflict_warning
        ? '<div class="badge badge-conflict" style="margin-bottom:6px;">⚠ ' + esc(data.conflict_warning) + '</div>'
        : '';
      previewCard.innerHTML =
        conflictWarn +
        '<div style="display:flex; gap:10px; align-items:flex-start;">' +
          (data.svg_url ? '<img src="' + esc(data.svg_url) + '" alt="" style="width:92px; height:64px; object-fit:contain; background:#fff; border:1px solid var(--border-soft); border-radius:4px;">' : '') +
          '<div style="min-width:0; flex:1;">' +
            '<div style="font-weight:700;">' + esc(data.name || data.id) + '</div>' +
            '<div style="margin:3px 0;"><span class="badge ' + (data.identity_status === 'conflict' ? 'badge-conflict' : data.identity_status === 'source_figure_checked' ? 'badge-checked' : 'badge-neutral') + '">' + esc(data.status_label || data.identity_status || '') + '</span></div>' +
            (data.formula || data.mw ? '<div style="font-size:0.78rem; color:var(--ink-muted);">' + esc(data.formula || '') + (data.mw ? ' · MW ' + esc(data.mw) : '') + '</div>' : '') +
            (data.record_count ? '<div style="font-size:0.76rem; color:var(--ink-subtle);">记录数：' + esc(data.record_count) + '</div>' : '') +
          '</div>' +
        '</div>';
    } else {
      var metrics = Array.isArray(data.metrics_preview) ? data.metrics_preview : [];
      previewCard.innerHTML =
        '<div style="display:flex; justify-content:space-between; gap:8px; align-items:center; margin-bottom:4px;">' +
          '<strong style="font-size:0.93rem;">' + esc(data.title || data.slug) + '</strong>' +
          '<span class="badge badge-neutral">' + esc(data.category || 'paper') + '</span>' +
        '</div>' +
        (data.doi ? '<div class="mono" style="font-size:0.75rem; color:var(--ink-subtle); margin-bottom:5px;">' + esc(data.doi) + '</div>' : '') +
        (data.lead ? '<div style="font-size:0.82rem; color:var(--ink-muted); line-height:1.45;">' + esc(data.lead.slice(0, 180)) + (data.lead.length > 180 ? '…' : '') + '</div>' : '') +
        (metrics.length ? '<div style="margin-top:6px; display:flex; flex-wrap:wrap; gap:4px;">' + metrics.slice(0, 3).map(function (m) { return '<span class="badge badge-accent">' + esc(m) + '</span>'; }).join('') + '</div>' : '');
    }
  }

  if (previewCard) {
    document.addEventListener('mouseover', function (e) {
      var anchor = e.target.closest('a[href]');
      var info = resolvePreviewUrl(anchor);
      if (!info) return;
      if (hideTimer) clearTimeout(hideTimer);
      if (hoverTimer) clearTimeout(hoverTimer);
      currentAnchor = anchor;
      hoverTimer = setTimeout(function () {
        if (previewCache.has(info.key)) {
          renderPreviewContent(info.type, previewCache.get(info.key));
          positionCard(anchor);
          previewCard.hidden = false;
          return;
        }
        fetch(info.url)
          .then(function (r) { return r.ok ? r.json() : null; })
          .then(function (data) {
            if (!data || currentAnchor !== anchor) return;
            previewCache.set(info.key, data);
            renderPreviewContent(info.type, data);
            positionCard(anchor);
            previewCard.hidden = false;
          })
          .catch(function () {});
      }, 250);
    });

    document.addEventListener('mouseout', function (e) {
      var anchor = e.target.closest('a[href]');
      if (!anchor || anchor !== currentAnchor) return;
      if (hoverTimer) clearTimeout(hoverTimer);
      hideTimer = setTimeout(function () {
        if (!previewCard.matches(':hover')) {
          previewCard.hidden = true;
          currentAnchor = null;
        }
      }, 150);
    });

    previewCard.addEventListener('mouseleave', function () {
      previewCard.hidden = true;
      currentAnchor = null;
    });
  }

  /* ------------------------------------------------------------------
     6. Collapsible Audit & Revision History Drawer
     ------------------------------------------------------------------ */
  var auditDrawer = document.getElementById('audit-drawer');
  var auditTitle = document.getElementById('audit-drawer-title');
  var auditSub = document.getElementById('audit-drawer-sub');
  var auditBody = document.getElementById('audit-drawer-body');
  var auditClose = document.getElementById('audit-drawer-close');

  function closeAuditDrawer() {
    if (!auditDrawer) return;
    auditDrawer.hidden = true;
    document.querySelectorAll('[data-audit-slug], [data-audit-molecule]').forEach(function (b) {
      b.setAttribute('aria-expanded', 'false');
    });
  }

  if (auditClose) {
    auditClose.addEventListener('click', closeAuditDrawer);
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && auditDrawer && !auditDrawer.hidden) {
      closeAuditDrawer();
    }
  });

  function renderArticleAudit(data) {
    if (!auditBody) return;
    if (auditTitle) auditTitle.textContent = '审计与修订历史 · ' + (data.slug || '');
    if (auditSub) auditSub.textContent = '修订次数：' + (data.revisionCount || 0) + (data.latestSha256 ? ' · SHA-256: ' + data.latestSha256.slice(0, 16) + '…' : '');
    var revs = Array.isArray(data.revisions) ? data.revisions : [];
    var html = '';
    if (data.latestSha256) {
      html += '<div class="audit-rev-card"><div><strong>最新 SHA-256：</strong><code style="word-break:break-all;">' + esc(data.latestSha256) + '</code></div></div>';
    }
    if (!revs.length) {
      html += '<p style="color:var(--ink-subtle);">该词条暂无增量修订记录 JSON（仅 base.md 基线）。</p>';
    } else {
      revs.forEach(function (rev) {
        html +=
          '<div class="audit-rev-card">' +
            '<div style="display:flex; justify-content:space-between; gap:8px; margin-bottom:4px;">' +
              '<strong>修订 #' + esc(rev.revision || '') + '</strong>' +
              '<span style="font-size:0.76rem; color:var(--ink-subtle);">' + esc(rev.created_at || rev.timestamp || '') + '</span>' +
            '</div>' +
            (rev.summary || rev.reason ? '<div style="margin-bottom:4px;">' + esc(rev.summary || rev.reason) + '</div>' : '') +
            (rev.after_sha256 ? '<div class="mono" style="font-size:0.74rem; color:var(--ink-subtle); word-break:break-all;">SHA-256: ' + esc(rev.after_sha256) + '</div>' : '') +
            (rev.source_ids ? '<div class="mono" style="font-size:0.74rem; color:var(--ink-subtle); margin-top:3px;">Source IDs: ' + esc(JSON.stringify(rev.source_ids)) + '</div>' : '') +
            (rev.diff || rev.patch ? '<pre class="audit-diff-pre">' + esc(typeof rev.diff === 'string' ? rev.diff : JSON.stringify(rev.diff || rev.patch, null, 2)) + '</pre>' : '') +
          '</div>';
      });
    }
    auditBody.innerHTML = html;
  }

  function renderMoleculeAudit(data) {
    if (!auditBody) return;
    var mol = data.molecule || data;
    if (auditTitle) auditTitle.textContent = '分子审计与内部溯源 · ' + (mol.name || mol.id || '');
    if (auditSub) auditSub.textContent = '完整内部 ID：' + (mol.id || '');
    var html =
      '<div class="audit-rev-card">' +
        '<div><strong>内部 Molecule ID：</strong><code>' + esc(mol.id || '') + '</code></div>' +
        '<div><strong>Identity Status：</strong><code>' + esc(mol.identity_status || '') + '</code></div>' +
        (mol.inchikey ? '<div><strong>InChIKey：</strong><code>' + esc(mol.inchikey) + '</code></div>' : '') +
      '</div>';
    if (data.provenance) {
      html += '<div class="audit-rev-card"><strong>Curation Provenance</strong><pre class="audit-diff-pre">' + esc(JSON.stringify(data.provenance, null, 2)) + '</pre></div>';
    }
    if (data.review_flags && (Array.isArray(data.review_flags) ? data.review_flags.length : Object.keys(data.review_flags).length)) {
      html += '<div class="audit-rev-card"><strong>Review Flags</strong><pre class="audit-diff-pre">' + esc(JSON.stringify(data.review_flags, null, 2)) + '</pre></div>';
    }
    if (data.exceptions && (Array.isArray(data.exceptions) ? data.exceptions.length : Object.keys(data.exceptions).length)) {
      html += '<div class="audit-rev-card"><strong>Exceptions</strong><pre class="audit-diff-pre">' + esc(JSON.stringify(data.exceptions, null, 2)) + '</pre></div>';
    }
    auditBody.innerHTML = html;
  }

  document.addEventListener('click', function (e) {
    var slugBtn = e.target.closest('[data-audit-slug]');
    if (slugBtn && auditDrawer) {
      var slug = slugBtn.getAttribute('data-audit-slug');
      auditDrawer.hidden = false;
      slugBtn.setAttribute('aria-expanded', 'true');
      auditBody.innerHTML = '<p style="color:var(--ink-subtle);">正在加载修订历史与 SHA-256 链…</p>';
      fetch('/api/article/' + encodeURIComponent(slug) + '/audit')
        .then(function (r) { return r.json(); })
        .then(renderArticleAudit)
        .catch(function (err) {
          auditBody.innerHTML = '<p style="color:var(--red);">加载审计数据失败：' + esc(err.message) + '</p>';
        });
      return;
    }

    var molBtn = e.target.closest('[data-audit-molecule]');
    if (molBtn && auditDrawer) {
      var mid = molBtn.getAttribute('data-audit-molecule');
      auditDrawer.hidden = false;
      molBtn.setAttribute('aria-expanded', 'true');
      auditBody.innerHTML = '<p style="color:var(--ink-subtle);">正在加载分子内部溯源与校验元数据…</p>';
      fetch('/api/molecules/' + encodeURIComponent(mid))
        .then(function (r) { return r.json(); })
        .then(renderMoleculeAudit)
        .catch(function (err) {
          auditBody.innerHTML = '<p style="color:var(--red);">加载分子审计失败：' + esc(err.message) + '</p>';
        });
    }
  });

  /* ------------------------------------------------------------------
     7. Macro Table Filtering ({{records:*}}, {{catalog}}, {{paper_network}})
     ------------------------------------------------------------------ */
  function filterMacroWrap(wrap) {
    if (!wrap) return;
    var input = wrap.querySelector('.macro-filter-input');
    var q = input ? input.value.trim().toLowerCase() : '';
    var activeKindBtn = wrap.querySelector('.macro-kind-filter.active');
    var kind = activeKindBtn ? activeKindBtn.getAttribute('data-filter-kind') || '' : '';
    var rows = wrap.querySelectorAll('tbody tr');
    var shown = 0;
    rows.forEach(function (tr) {
      var matchKind = !kind || tr.getAttribute('data-kind') === kind;
      var matchText = !q || tr.textContent.toLowerCase().indexOf(q) !== -1;
      var ok = matchKind && matchText;
      tr.hidden = !ok;
      if (ok) shown += 1;
    });
    var countBadge = wrap.querySelector('.macro-count-badge');
    if (countBadge) {
      countBadge.textContent = '显示 ' + shown + ' / ' + rows.length + ' 条';
    }
  }

  document.addEventListener('input', function (e) {
    if (e.target.classList && e.target.classList.contains('macro-filter-input')) {
      filterMacroWrap(e.target.closest('.wiki-macro-table-wrap'));
    }
  });

  document.addEventListener('click', function (e) {
    var kindBtn = e.target.closest('.macro-kind-filter');
    if (!kindBtn) return;
    var wrap = kindBtn.closest('.wiki-macro-table-wrap');
    if (!wrap) return;
    wrap.querySelectorAll('.macro-kind-filter').forEach(function (b) {
      b.classList.toggle('active', b === kindBtn);
    });
    filterMacroWrap(wrap);
  });
})();
