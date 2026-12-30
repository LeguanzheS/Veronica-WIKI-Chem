(function () {
  'use strict';

  var drawer = document.getElementById('split-reader-drawer');
  if (!drawer) return;

  var titleEl = document.getElementById('sr-title');
  var metaEl = document.getElementById('sr-meta');
  var prevBtn = document.getElementById('sr-prev');
  var nextBtn = document.getElementById('sr-next');
  var pageInput = document.getElementById('sr-page-input');
  var totalEl = document.getElementById('sr-total');
  var modeImageBtn = document.getElementById('sr-mode-image');
  var modePdfBtn = document.getElementById('sr-mode-pdf');
  var openTabLink = document.getElementById('sr-open-tab');
  var closeBtn = document.getElementById('sr-close');
  var imagePane = document.getElementById('sr-image-pane');
  var pageImg = document.getElementById('sr-page-img');
  var pageText = document.getElementById('sr-page-text');
  var pdfFrame = document.getElementById('sr-pdf-frame');

  var state = {
    id: '',
    file: '',
    folder: 'papers',
    page: 1,
    total: 1,
    mode: 'image'
  };

  function syncModeButtons() {
    if (modeImageBtn) {
      modeImageBtn.classList.toggle('btn-primary', state.mode === 'image');
    }
    if (modePdfBtn) {
      modePdfBtn.classList.toggle('btn-primary', state.mode === 'pdf');
    }
    if (imagePane) imagePane.hidden = state.mode !== 'image';
    if (pdfFrame) pdfFrame.hidden = state.mode !== 'pdf';
  }

  function buildReaderQuery(includeMode) {
    var params = new URLSearchParams();
    if (state.file) params.set('file', state.file);
    else if (state.id) params.set('id', state.id);
    if (state.folder) params.set('folder', state.folder);
    params.set('page', String(state.page));
    if (includeMode) params.set('mode', state.mode);
    return params.toString();
  }

  function updateLinksAndInputs() {
    if (pageInput) pageInput.value = String(state.page);
    if (totalEl) totalEl.textContent = String(state.total || '?');
    if (prevBtn) prevBtn.disabled = state.page <= 1;
    if (nextBtn) nextBtn.disabled = state.total > 0 && state.page >= state.total;
    if (openTabLink) {
      openTabLink.href = '/reader?' + buildReaderQuery(true);
    }
  }

  function loadCurrentPage() {
    if (!state.file && !state.id) return;
    syncModeButtons();
    updateLinksAndInputs();

    if (titleEl) titleEl.textContent = state.file || ('文献 #' + state.id);
    if (metaEl) metaEl.textContent = '目录：' + state.folder + ' · 第 ' + state.page + ' 页';

    var qs = buildReaderQuery(false);

    if (state.mode === 'pdf' && state.file && pdfFrame) {
      pdfFrame.src =
        '/assets/' +
        encodeURIComponent(state.folder) +
        '/' +
        encodeURIComponent(state.file) +
        '#page=' +
        state.page;
    }

    if (state.mode === 'image' && pageImg) {
      pageImg.src = '/api/reader/image?' + qs + '&dpi=300';
    }

    if (pageText) pageText.textContent = '正在读取电子页文本…';

    fetch('/api/reader/page?' + qs)
      .then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      })
      .then(function (data) {
        if (data.file) state.file = data.file;
        if (data.folder) state.folder = data.folder;
        if (data.total) state.total = Number(data.total) || state.total;
        if (data.page) state.page = Number(data.page) || state.page;
        updateLinksAndInputs();
        if (titleEl && state.file) titleEl.textContent = state.file;
        if (metaEl) {
          metaEl.textContent =
            '目录：' +
            state.folder +
            ' · 第 ' +
            state.page +
            ' / ' +
            (state.total || '?') +
            ' 页' +
            (data.width && data.height ? ' · ' + data.width + '×' + data.height + ' px' : '');
        }
        if (state.mode === 'image' && pageImg && data.image_url) {
          pageImg.src = data.image_url;
        }
        if (state.mode === 'pdf' && pdfFrame && data.pdf_url) {
          pdfFrame.src = data.pdf_url;
        }
        if (pageText) {
          pageText.textContent = data.text ? data.text : '（本页无可提取文本或为扫描图像页）';
        }
      })
      .catch(function (err) {
        if (pageText) pageText.textContent = '读取页面失败：' + err.message;
      });
  }

  function openReader(file, folder, page, id) {
    state.file = file || '';
    state.id = id || '';
    state.folder = folder === 'topics' ? 'topics' : 'papers';
    state.page = Math.max(1, Number(page) || 1);
    drawer.hidden = false;
    // trigger reflow for smooth slide-in
    void drawer.offsetWidth;
    drawer.classList.add('is-open');
    document.body.classList.add('split-reader-open');
    loadCurrentPage();
  }

  function closeReader() {
    drawer.classList.remove('is-open');
    document.body.classList.remove('split-reader-open');
    setTimeout(function () {
      if (!drawer.classList.contains('is-open')) {
        drawer.hidden = true;
      }
    }, 220);
  }

  window.openSplitReader = openReader;
  window.closeSplitReader = closeReader;

  function extractReaderParamsFromAnchor(anchor) {
    if (!anchor) return null;
    if (anchor.id === 'sr-open-tab' || anchor.closest('#split-reader-drawer')) return null;

    var df = anchor.getAttribute('data-reader-file');
    var di = anchor.getAttribute('data-reader-id');
    if (df || di) {
      return {
        id: di || '',
        file: df || '',
        folder: anchor.getAttribute('data-reader-folder') || 'papers',
        page: Number(anchor.getAttribute('data-reader-page')) || 1
      };
    }

    var href = anchor.getAttribute('href') || '';
    var mAsset = href.match(/^\/assets\/(papers|topics)\/([^?#]+\.pdf)(?:#page=(\d+))?/i);
    if (mAsset) {
      return {
        id: '',
        file: decodeURIComponent(mAsset[2]),
        folder: mAsset[1].toLowerCase(),
        page: Number(mAsset[3]) || 1
      };
    }

    var mReader = href.match(/^\/reader\?(.+)$/i);
    if (mReader) {
      var qs = new URLSearchParams(mReader[1]);
      var f = qs.get('file') || '';
      var rid = qs.get('id') || '';
      if (f || rid) {
        return {
          id: rid,
          file: f,
          folder: qs.get('folder') || 'papers',
          page: Number(qs.get('page')) || 1
        };
      }
    }

    return null;
  }

  document.addEventListener('click', function (e) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    var anchor = e.target.closest('[data-reader-file], [data-reader-id], a[href]');
    if (!anchor) return;
    if (anchor.tagName === 'A' && anchor.getAttribute('target') === '_blank') return;

    var params = extractReaderParamsFromAnchor(anchor);
    if (!params) return;

    e.preventDefault();
    openReader(params.file, params.folder, params.page, params.id);
  });

  if (prevBtn) {
    prevBtn.addEventListener('click', function () {
      if (state.page > 1) {
        state.page -= 1;
        loadCurrentPage();
      }
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', function () {
      if (!state.total || state.page < state.total) {
        state.page += 1;
        loadCurrentPage();
      }
    });
  }

  if (pageInput) {
    pageInput.addEventListener('change', function () {
      var val = Number(pageInput.value) || 1;
      if (state.total > 0) val = Math.min(state.total, val);
      state.page = Math.max(1, val);
      loadCurrentPage();
    });
    pageInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        pageInput.dispatchEvent(new Event('change'));
      }
    });
  }

  if (modeImageBtn) {
    modeImageBtn.addEventListener('click', function () {
      state.mode = 'image';
      loadCurrentPage();
    });
  }

  if (modePdfBtn) {
    modePdfBtn.addEventListener('click', function () {
      state.mode = 'pdf';
      loadCurrentPage();
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', closeReader);
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !drawer.hidden) {
      closeReader();
    }
  });
})();
