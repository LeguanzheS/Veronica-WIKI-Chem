import { escapeHtml, formatShortId, getIdentityBadgeInfo, renderLayout } from './layout.js';

function renderNumber(n) {
  const num = Number(n);
  if (!Number.isFinite(num)) return '0';
  return num.toLocaleString('en-US');
}

function renderSplitReaderBtn({ file, folder = 'papers', page = 1, label }) {
  if (!file) return '';
  const safeFile = escapeHtml(file);
  const safeFolder = escapeHtml(folder || 'papers');
  const p = Number(page) > 0 ? Number(page) : 1;
  const text = label || `#page=${p}`;
  return `<a href="/reader?file=${encodeURIComponent(file)}&folder=${encodeURIComponent(folder || 'papers')}&page=${p}"
    class="page-ref-btn"
    data-reader-file="${safeFile}"
    data-reader-folder="${safeFolder}"
    data-reader-page="${p}">${escapeHtml(text)}</a>`;
}

/**
 * Render the Scientific Research Home Page (/).
 */
export function renderHomePage({ stats = {}, hotScaffolds = [], reviewQueue = {}, recentTopics = [] }) {
  const exampleChips = [
    { q: 'DABNA-1', label: 'DABNA-1' },
    { q: '5Cz-BN LT70', label: '5Cz-BN LT70' },
    { q: '10.1002/anie.202420489', label: '10.1002/anie.202420489' },
    { q: 'ν-DABNA', label: 'ν-DABNA' },
    { q: 'k_RISC', label: 'k_RISC' }
  ];

  const chipsHtml = exampleChips
    .map(
      (c) =>
        `<a href="/search?q=${encodeURIComponent(c.q)}" class="hero-chip">${escapeHtml(c.label)}</a>`
    )
    .join('');

  const pillars = [
    { value: stats.papers ?? 1071, label: '单篇论文百科', href: '/topics/literature' },
    { value: stats.topics ?? 129, label: '跨文献专题综述', href: '/topics/literature' },
    { value: stats.concepts ?? 148, label: '光物理与器件概念', href: '/topics/MR-TADF 的光物理与器件指标' },
    { value: stats.dataPages ?? 21, label: '结构化数据页', href: '/desk' },
    { value: stats.molecules ?? 338035, label: '分子与语境条目', href: '/molecules' },
    { value: stats.curves ?? 609, label: '数字化光谱/衰减曲线', href: '/desk?tab=curves' },
    { value: stats.records ?? 49989, label: '研究台证据记录', href: '/desk?tab=records' },
    { value: stats.recipes ?? 0, label: '配方级器件条目', href: '/desk?tab=recipes' }
  ];

  const pillarsHtml = pillars
    .map(
      (p) => `
      <a href="${escapeHtml(p.href)}" class="pillar-card" style="text-decoration:none; color:inherit;">
        <div class="pillar-value">${renderNumber(p.value)}</div>
        <div class="pillar-label">${escapeHtml(p.label)}</div>
      </a>`
    )
    .join('');

  const scaffoldsHtml = (Array.isArray(hotScaffolds) ? hotScaffolds : [])
    .map((item) => {
      const badge = getIdentityBadgeInfo(item.identityStatus || item.identity_status || 'valid', true);
      const molHref = item.id ? `/molecules/${encodeURIComponent(item.id)}` : '/molecules';
      const svgUrl = item.svgUrl || (item.id ? `/api/molecules/${encodeURIComponent(item.id)}/structure.svg` : '');
      const paperHref = item.route || (item.slug ? `/papers/${encodeURIComponent(item.slug)}` : '');
      const tagsHtml = (Array.isArray(item.tags) ? item.tags : [])
        .map((t) => `<span class="badge badge-neutral">${escapeHtml(t)}</span>`)
        .join('');
      return `
      <article class="scaffold-card">
        <a href="${molHref}" class="scaffold-thumb" title="查看 ${escapeHtml(item.name)} 分子详情">
          ${svgUrl ? `<img src="${escapeHtml(svgUrl)}" alt="${escapeHtml(item.name)} 2D 结构" loading="lazy">` : '<span style="color:var(--ink-subtle); font-size:0.82rem;">暂无 2D 结构</span>'}
        </a>
        <div style="display:flex; align-items:center; justify-content:space-between; gap:6px;">
          <a href="${molHref}" style="font-weight:700; font-size:1rem;">${escapeHtml(item.name)}</a>
          <span class="badge ${badge.cls}">${escapeHtml(badge.label)}</span>
        </div>
        ${item.subtitle ? `<div style="font-size:0.82rem; color:var(--ink-muted);">${escapeHtml(item.subtitle)}</div>` : ''}
        ${tagsHtml ? `<div style="display:flex; flex-wrap:wrap; gap:4px;">${tagsHtml}</div>` : ''}
        <div style="margin-top:auto; padding-top:6px; display:flex; gap:8px; flex-wrap:wrap; font-size:0.8rem;">
          <a href="${molHref}" class="btn btn-sm">分子与曲线</a>
          ${paperHref ? `<a href="${escapeHtml(paperHref)}" class="btn btn-sm">代表文献</a>` : ''}
        </div>
      </article>`;
    })
    .join('');

  const conflictCount = reviewQueue.conflictCount ?? 16;
  const sameNamePapersCount = reviewQueue.sameNamePapersCount ?? 26;
  const sameNameGroupsCount = reviewQueue.sameNameGroupsCount ?? 33;
  const duplicateCurvesCount = reviewQueue.duplicateCurvesCount ?? 3;
  const priorityReviewCount = reviewQueue.priorityReviewCount ?? 97;

  const extraQueueItems = Array.isArray(reviewQueue.items) ? reviewQueue.items : [];
  const extraQueueHtml = extraQueueItems
    .map(
      (q) => `
      <div class="review-card ${q.severity === 'conflict' ? 'is-conflict' : 'is-amber'}">
        <div style="font-weight:700; margin-bottom:4px;">${escapeHtml(q.title)}</div>
        <div style="font-size:0.84rem; color:var(--ink-muted); margin-bottom:8px;">${escapeHtml(q.summary)}</div>
        ${q.href ? `<a href="${escapeHtml(q.href)}" class="btn btn-sm">${escapeHtml(q.actionLabel || '进入核对')}</a>` : ''}
      </div>`
    )
    .join('');

  const topicsHtml = (Array.isArray(recentTopics) ? recentTopics : [])
    .map((t) => {
      const href = t.route || `/topics/${encodeURIComponent(t.slug)}`;
      return `
      <a href="${escapeHtml(href)}" class="wiki-card" style="display:block; text-decoration:none; color:inherit; padding:14px 16px;">
        <div style="display:flex; justify-content:space-between; gap:8px; align-items:center; margin-bottom:4px;">
          <strong style="color:var(--accent); font-size:0.95rem;">${escapeHtml(t.title || t.slug)}</strong>
          <span class="badge badge-neutral">${escapeHtml(t.category || 'topic')}</span>
        </div>
        ${t.description ? `<div style="font-size:0.83rem; color:var(--ink-muted);">${escapeHtml(t.description)}</div>` : ''}
      </a>`;
    })
    .join('');

  const bodyHtml = `
    <section class="hero-panel">
      <h1>MR-TADF 化学科研 Wiki 与结构化证据平台</h1>
      <p class="hero-subtitle">
        覆盖 1,071 篇 MR-TADF 文献、33.8 万分子与语境条目、4.99 万条研究台光物理/器件证据记录及 609 条数字化曲线。支持 DOI 归一化直达、希腊/ASCII 变体检索、形式电荷冲突隔离、配方级器件对照与原文 <code>#page=N</code> 分屏核验。
      </p>
      <form class="hero-search-form" action="/search" method="get" role="search">
        <label for="hero-search-input" class="sr-only">搜索文献、DOI、分子、指标或研究台记录</label>
        <input id="hero-search-input" name="q" type="search" placeholder="检索材料名、DOI (如 10.1002/anie.202420489)、指标 (5Cz-BN LT70 / k_RISC) 或 SMILES…">
        <button type="submit">统一检索</button>
      </form>
      <div class="hero-chips">
        <span>实测检索示例：</span>
        ${chipsHtml}
      </div>
    </section>

    <section aria-label="语料规模概览" class="stats-pillars">
      ${pillarsHtml}
    </section>

    <section class="wiki-card" style="margin-bottom:22px; display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:14px; border-left:4px solid var(--accent);">
      <div style="flex:1 1 420px; min-width:0;">
        <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:4px;">
          <strong style="font-size:1.08rem;">科研发现台 (/discover)</strong>
          <span class="badge badge-accent">数据驱动试掘</span>
          <span class="badge badge-checked">0 冲突混入 · #page=N 溯源</span>
        </div>
        <p style="margin:4px 0 0; font-size:0.88rem; color:var(--ink-muted); line-height:1.55;">
          从 1,071 篇论文与 2,996 组对齐配方中自动挖掘：BT.2020 帕累托破壁分子雷达、跨论文 RDKit 构效跃迁（MMP）规律与反例、7×4 化学空间空白蓝海矩阵，以及 3 张可证伪科研假设卡（H1–H3）。
        </p>
      </div>
      <div style="display:flex; gap:8px; flex-wrap:wrap;">
        <a href="/discover" class="btn btn-primary">进入科研发现台 →</a>
      </div>
    </section>

    <section>
      <div class="home-section-head">
        <h2>热门材料骨架与核心条目</h2>
        <a href="/molecules?identity=source_figure_checked">查看全部已核原图分子 →</a>
      </div>
      <div class="scaffold-grid">
        ${scaffoldsHtml || '<div class="wiki-card">暂无核心骨架推荐。</div>'}
      </div>
    </section>

    <section>
      <div class="home-section-head">
        <h2>科研待复核与质量隔离看板 (P0–P2)</h2>
        <a href="/desk">进入研究台对照 →</a>
      </div>
      <div class="review-queue-grid">
        <div class="review-card is-conflict">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:4px;">
            <strong>P0 身份与形式电荷冲突隔离</strong>
            <span class="badge badge-conflict">${renderNumber(conflictCount)} 条已隔离</span>
          </div>
          <p style="font-size:0.84rem; color:var(--ink-muted); margin:4px 0 10px;">
            例如 <code>Hatakeyama 2016</code> 中 <code>DABNA-1</code> 阴离子冲突条目 (<code>LIB-926C264D70B606CB</code>, −1 电荷) 与中性母体 (<code>LIB-A501B12F12E27B46</code>) 已显式标红隔离，默认不混入聚合统计。
          </p>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <a href="/papers/hatakeyama-2016" class="btn btn-sm">查看 Hatakeyama 2016</a>
            <a href="/molecules?identity=conflict" class="btn btn-sm">查看全部冲突条目</a>
          </div>
        </div>

        <div class="review-card is-amber">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:4px;">
            <strong>P1 同名多 ID 与双向候选待核</strong>
            <span class="badge badge-pending">${renderNumber(sameNamePapersCount)} 篇 / ${renderNumber(sameNameGroupsCount)} 组</span>
          </div>
          <p style="font-size:0.84rem; color:var(--ink-muted); margin:4px 0 10px;">
            支持 <code>5Cz-BN</code> (<code>LIB-A878D9965E6B30F5</code> ↔ <code>WIKI-706FC3480D34A8684311</code>, An 2025 24 条记录) 与 <code>BpIC-DPA / BpIC-Cz</code> 双向候选跳转核图，不跨 DOI 盲目合并。
          </p>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <a href="/molecules/LIB-A878D9965E6B30F5" class="btn btn-sm">5Cz-BN 候选核验</a>
            <a href="/papers/bpic-2024-green-sensitized-architectures" class="btn btn-sm">BpIC 论文候选</a>
          </div>
        </div>

        <div class="review-card is-amber">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:4px;">
            <strong>P1 重复光谱点列标注与条件拆分</strong>
            <span class="badge badge-clue">${renderNumber(duplicateCurvesCount)} 组完全重复曲线</span>
          </div>
          <p style="font-size:0.84rem; color:var(--ink-muted); margin:4px 0 10px;">
            保留 <code>tCzphB-Ph</code>、<code>tCzphB-Fl</code>、<code>BNSeSe</code> 两处图表出处并标注“数值相同，来自两处图表”，支持按来源或去重分组导出 CSV。
          </p>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <a href="/molecules/LIB-5BCFBFADA7F968B5" class="btn btn-sm">tCzphB-Ph</a>
            <a href="/molecules/LIB-A9488A5756F61F7D" class="btn btn-sm">tCzphB-Fl</a>
            <a href="/molecules/LIB-9A118178D37F4C34" class="btn btn-sm">BNSeSe</a>
          </div>
        </div>

        <div class="review-card">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:4px;">
            <strong>P1 配方级器件对照与优先复核</strong>
            <span class="badge badge-accent">${renderNumber(priorityReviewCount)} 篇优先复核</span>
          </div>
          <p style="font-size:0.84rem; color:var(--ink-muted); margin:4px 0 10px;">
            按“论文 + 器件/配方（主体/敏化剂/掺量/初始亮度）”整行对比器件效率与寿命，支持 4 级证据状态一键分层筛选。
          </p>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <a href="/desk?q=5Cz-BN" class="btn btn-sm">An 2025 配方对照</a>
            <a href="/desk?metric=最大+EQE&min=30" class="btn btn-sm">EQE ≥ 30% 分层核验</a>
          </div>
        </div>
        ${extraQueueHtml}
      </div>
    </section>

    <section>
      <div class="home-section-head">
        <h2>专题综述与核心数据入口</h2>
        <a href="/topics/literature">浏览全部文献索引 →</a>
      </div>
      <div class="scaffold-grid">
        ${topicsHtml || '<div class="wiki-card">请在顶部检索框输入关键词浏览专题。</div>'}
      </div>
    </section>
  `;

  return renderLayout({
    title: '首页',
    activeNav: 'home',
    canonicalPath: '/',
    bodyHtml
  });
}

/**
 * Render a molecule search hit card (normal or isolated conflict).
 */
function renderSearchMoleculeCard(mol, isConflictSection = false) {
  const badge = getIdentityBadgeInfo(mol.identity_status, true);
  const href = `/molecules/${encodeURIComponent(mol.id)}`;
  const shortId = mol.shortId || formatShortId(mol.id);
  const hitReason = mol.hit_reason ? `<span class="badge badge-accent">${escapeHtml(mol.hit_reason)}</span>` : '';
  const variantBadge = mol.is_variant ? `<span class="badge badge-pending">变体候选</span>` : '';

  return `
  <div class="mol-card ${isConflictSection ? 'is-conflict' : mol.identity_status === 'source_figure_checked' ? 'is-checked-here' : ''}">
    <div class="mol-card-top">
      <a href="${href}" class="mol-card-svg">
        ${
          mol.has_structure !== false && mol.svg_url
            ? `<img src="${escapeHtml(mol.svg_url)}" alt="${escapeHtml(mol.name)} 2D 结构" loading="lazy">`
            : '<span style="font-size:0.74rem; color:var(--ink-subtle);">无 2D 结构</span>'
        }
      </a>
      <div style="min-width:0; flex:1;">
        <div style="display:flex; align-items:center; flex-wrap:wrap; gap:6px;">
          <a href="${href}" style="font-weight:700; font-size:0.96rem;">${escapeHtml(mol.name || mol.id)}</a>
          <span class="badge ${badge.cls}">${escapeHtml(mol.status_label || badge.label)}</span>
        </div>
        <div class="mol-card-tags">
          <span class="badge badge-neutral mono">${escapeHtml(shortId)}</span>
          ${hitReason}
          ${variantBadge}
          ${mol.record_count ? `<span class="badge badge-neutral tabular-nums">${renderNumber(mol.record_count)} 条记录</span>` : ''}
        </div>
      </div>
    </div>
    ${
      isConflictSection && mol.identity_review
        ? `<div style="font-size:0.82rem; color:var(--red); line-height:1.45;">
            <strong>冲突隔离说明：</strong>${escapeHtml(mol.identity_review)}
           </div>`
        : ''
    }
    ${
      mol.smiles
        ? `<div style="font-size:0.76rem; color:var(--ink-subtle); overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" class="mono">${escapeHtml(mol.smiles)}</div>`
        : ''
    }
  </div>`;
}

/**
 * Render Unified Aggregation Search Results Page (/search).
 */
export function renderSearchPage({ searchResult = {} }) {
  const query = searchResult.query ?? '';
  const normalized = searchResult.normalized ?? '';
  const doiDetected = searchResult.doi_detected ?? '';
  const hitReasons = Array.isArray(searchResult.hit_reasons) ? searchResult.hit_reasons : [];
  const notice = searchResult.notice ?? '';
  const fallbackTriggered = Boolean(searchResult.fallback_triggered);

  const pages = Array.isArray(searchResult.pages) ? searchResult.pages : [];
  const deskRecords = Array.isArray(searchResult.desk_records) ? searchResult.desk_records : [];
  const rawMolecules = searchResult.molecules;
  const normalMols = Array.isArray(rawMolecules)
    ? rawMolecules.filter((m) => m.identity_status !== 'conflict' && m.identity_status !== 'invalid_structure')
    : Array.isArray(rawMolecules?.normal)
      ? rawMolecules.normal
      : [];
  const conflictMols = Array.isArray(rawMolecules)
    ? rawMolecules.filter((m) => m.identity_status === 'conflict' || m.identity_status === 'invalid_structure')
    : Array.isArray(rawMolecules?.conflicts)
      ? rawMolecules.conflicts
      : [];
  const pdfHits = Array.isArray(searchResult.pdf_hits) ? searchResult.pdf_hits : [];

  const pagesHtml = pages.length
    ? pages
        .map((p) => {
          const href = p.route || `/papers/${encodeURIComponent(p.slug)}`;
          return `
          <article class="wiki-card" style="padding:14px 16px; margin-bottom:10px;">
            <div style="display:flex; flex-wrap:wrap; align-items:center; gap:8px; margin-bottom:4px;">
              <a href="${escapeHtml(href)}" style="font-size:1.05rem; font-weight:700;">${escapeHtml(p.title || p.slug)}</a>
              <span class="badge badge-neutral">${escapeHtml(p.category || 'paper')}</span>
              ${p.hit_reason ? `<span class="badge badge-accent">${escapeHtml(p.hit_reason)}</span>` : ''}
              ${p.is_variant ? `<span class="badge badge-pending">变体候选</span>` : ''}
              ${p.doi ? `<span class="badge badge-neutral mono">${escapeHtml(p.doi)}</span>` : ''}
              ${p.pdf ? renderSplitReaderBtn({ file: p.pdf, folder: p.pdfFolder || 'papers', page: 1, label: '原文 PDF' }) : ''}
            </div>
            ${p.description ? `<div style="font-size:0.88rem; color:var(--ink-muted);">${escapeHtml(p.description)}</div>` : ''}
          </article>`;
        })
        .join('')
    : '<p style="color:var(--ink-subtle); font-size:0.9rem;">词条正文未直接命中。</p>';

  const deskHtml = deskRecords.length
    ? `<div class="table-scroll">
        <table class="data-table">
          <thead>
            <tr>
              <th>论文</th>
              <th>材料</th>
              <th>指标</th>
              <th>数值</th>
              <th>条件</th>
              <th>证据等级</th>
              <th>原文定位</th>
            </tr>
          </thead>
          <tbody>
            ${deskRecords
              .map((r) => {
                const paperHref = r.paperRoute || `/papers/${encodeURIComponent(r.slug)}`;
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
                  <td><a href="${escapeHtml(paperHref)}">${escapeHtml(r.paperTitle || r.slug)}</a></td>
                  <td>${r.mid ? `<a href="/molecules/${encodeURIComponent(r.mid)}">${escapeHtml(r.name || r.mid)}</a>` : escapeHtml(r.name || '—')}</td>
                  <td>${escapeHtml(r.metric || '—')}</td>
                  <td class="tabular-nums"><strong>${escapeHtml(r.raw || '—')}</strong> ${escapeHtml(r.unit || '')}</td>
                  <td style="font-size:0.8rem; color:var(--ink-muted);">${escapeHtml(r.conditions || '—')}</td>
                  <td><span class="badge ${tierCls}">${escapeHtml(r.stateLabel || r.state || '—')}</span></td>
                  <td>${r.file ? renderSplitReaderBtn({ file: r.file, folder: r.folder || 'papers', page: r.page || 1 }) : escapeHtml(r.locator || '—')}</td>
                </tr>`;
              })
              .join('')}
          </tbody>
        </table>
      </div>`
    : '<p style="color:var(--ink-subtle); font-size:0.9rem;">暂无匹配研究台条件记录。</p>';

  const conflictMolsHtml = conflictMols.length
    ? `<div class="mol-conflict-zone">
        <div class="mol-conflict-zone-header">
          <span>⚠ 来源冲突／已隔离条目（点击前即可辨别身份，默认不计入聚合统计）</span>
          <span class="badge badge-conflict">${conflictMols.length} 条隔离</span>
        </div>
        <div class="mol-card-grid">
          ${conflictMols.map((m) => renderSearchMoleculeCard(m, true)).join('')}
        </div>
      </div>`
    : '';

  const normalMolsHtml = normalMols.length
    ? `<div class="mol-card-grid">${normalMols.map((m) => renderSearchMoleculeCard(m, false)).join('')}</div>`
    : '<p style="color:var(--ink-subtle); font-size:0.9rem;">暂无常规分子结构命中。</p>';

  const pdfHitsHtml = pdfHits.length
    ? pdfHits
        .map((hit) => {
          const articleHref = hit.articleRoute || (hit.slug ? `/papers/${encodeURIComponent(hit.slug)}` : '');
          return `
          <div class="wiki-card" style="padding:12px 15px; margin-bottom:10px;">
            <div style="display:flex; flex-wrap:wrap; align-items:center; gap:8px; margin-bottom:4px;">
              <strong>${escapeHtml(hit.title || hit.file || hit.file_id)}</strong>
              ${hit.file ? renderSplitReaderBtn({ file: hit.file, folder: hit.folder || 'papers', page: hit.page || 1, label: `电子页 ${hit.page || 1}` }) : ''}
              ${articleHref ? `<a href="${escapeHtml(articleHref)}" class="btn btn-sm">打开论文词条</a>` : ''}
            </div>
            ${hit.snippet ? `<div style="font-size:0.85rem; color:var(--ink-muted);">${escapeHtml(hit.snippet)}</div>` : ''}
          </div>`;
        })
        .join('')
    : '<p style="color:var(--ink-subtle); font-size:0.9rem;">暂无 PDF 全文片段命中。</p>';

  const bodyHtml = `
    <div class="wiki-card" style="margin-bottom:18px;">
      <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px;">
        <div>
          <h1 style="margin:0 0 6px; font-size:1.4rem;">统一聚合检索：${escapeHtml(query || '（空查询）')}</h1>
          <div style="display:flex; flex-wrap:wrap; align-items:center; gap:6px; font-size:0.82rem; color:var(--ink-muted);">
            ${normalized && normalized !== query ? `<span class="badge badge-neutral">归一化：${escapeHtml(normalized)}</span>` : ''}
            ${doiDetected ? `<span class="badge badge-accent mono">DOI 识别：${escapeHtml(doiDetected)}</span>` : ''}
            ${hitReasons.map((r) => `<span class="badge badge-accent">${escapeHtml(r)}</span>`).join('')}
          </div>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <a href="/desk?q=${encodeURIComponent(query)}" class="btn btn-sm">在研究台深入筛选</a>
          <a href="/molecules?q=${encodeURIComponent(query)}" class="btn btn-sm">在分子库筛选</a>
        </div>
      </div>

      ${notice ? `<div class="wiki-banner wiki-banner-info" style="margin-bottom:0;">${escapeHtml(notice)}</div>` : ''}
      ${
        fallbackTriggered
          ? `<div class="wiki-banner wiki-banner-warning" style="margin-bottom:0;">
              <strong>词条正文未直接命中，已自动展开研究台条件记录与分子库结果</strong>（避免空结果死胡同）。
             </div>`
          : ''
      }
    </div>

    <section style="margin-bottom:24px;">
      <h2 style="font-size:1.12rem; margin:0 0 10px;">1. Wiki 论文与专题词条 (${pages.length})</h2>
      ${pagesHtml}
    </section>

    <section style="margin-bottom:24px;">
      <h2 style="font-size:1.12rem; margin:0 0 10px;">2. 分子与材料结构库 (${normalMols.length}${conflictMols.length ? ` + ${conflictMols.length} 条隔离冲突` : ''})</h2>
      ${normalMolsHtml}
      ${conflictMolsHtml}
    </section>

    <section style="margin-bottom:24px;">
      <h2 style="font-size:1.12rem; margin:0 0 10px;">3. 研究台结构化条件记录 (${deskRecords.length})</h2>
      ${deskHtml}
    </section>

    <section>
      <h2 style="font-size:1.12rem; margin:0 0 10px;">4. 文献 PDF 全文检索命中 (${pdfHits.length})</h2>
      ${pdfHitsHtml}
    </section>
  `;

  return renderLayout({
    title: query ? `检索：${query}` : '统一检索',
    activeNav: 'search',
    query,
    canonicalPath: `/search?q=${encodeURIComponent(query)}`,
    bodyHtml
  });
}

export default {
  renderHomePage,
  renderSearchPage
};
