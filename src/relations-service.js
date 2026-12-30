import {
  canonicalArticlePath,
  getDirectory,
  getIndexBlocks,
  getLiteratureCatalog,
  getPaperRelations,
  getSourceMap
} from './data-loader.js';

export const RELATION_KIND_ORDER = Object.freeze([
  'same-study',
  'data',
  'device',
  'method',
  'scaffold',
  'review',
  'citation'
]);

export const RELATION_KIND_META = Object.freeze({
  'same-study': {
    label: '同一研究',
    forwardLabel: '同一研究（对照版本）',
    inverseLabel: '同一研究（对照版本）',
    symmetric: true
  },
  data: {
    label: '实验数据复用',
    forwardLabel: '本篇复用对方数据',
    inverseLabel: '对方复用本篇数据',
    symmetric: false
  },
  device: {
    label: '器件对照',
    forwardLabel: '器件对照',
    inverseLabel: '器件对照',
    symmetric: true
  },
  method: {
    label: '方法与机制对照',
    forwardLabel: '方法与机制对照',
    inverseLabel: '方法与机制对照',
    symmetric: true
  },
  scaffold: {
    label: '同一分子骨架',
    forwardLabel: '同一分子骨架',
    inverseLabel: '同一分子骨架',
    symmetric: true
  },
  review: {
    label: '综述收录',
    forwardLabel: '本综述收录该研究',
    inverseLabel: '本篇被综述收录',
    symmetric: false
  },
  citation: {
    label: '直接引用',
    forwardLabel: '本篇引用对方',
    inverseLabel: '对方引用本篇',
    symmetric: false
  }
});

const CATEGORY_LABELS = Object.freeze({
  paper: '相关论文',
  topic: '相关专题',
  concept: '相关知识点',
  data: '数据与索引'
});

/** @type {{ ref: any, index: Map<string, Array<any>>, allRows: Array<any> } | null} */
let relationCache = null;

function resolveEvidencePdf(paperSlug, attachmentKey, sourceMap, bySlug) {
  const src = sourceMap?.[paperSlug];
  if (attachmentKey && src?.attachments?.[attachmentKey]) {
    const att = src.attachments[attachmentKey];
    if (typeof att?.file === 'string' && att.file) {
      return { file: att.file, folder: 'papers' };
    }
  }
  if (src?.file) {
    return { file: src.file, folder: 'papers' };
  }
  const entry = bySlug.get(paperSlug);
  if (entry?.pdf) {
    const folder = entry.category === 'topic' || entry.category === 'concept' || entry.category === 'data'
      ? 'topics'
      : 'papers';
    return { file: entry.pdf, folder };
  }
  if (src?.original_name) {
    return { file: src.original_name, folder: 'papers' };
  }
  return { file: null, folder: 'papers' };
}

function buildRelationIndex() {
  const rawYaml = getPaperRelations();
  const rawList = Array.isArray(rawYaml)
    ? rawYaml
    : Array.isArray(rawYaml?.relations)
      ? rawYaml.relations
      : [];

  if (relationCache && relationCache.ref === rawYaml) {
    return relationCache;
  }

  const { bySlug, categoryMap } = getDirectory();
  const sourceMap = getSourceMap();

  /** @type {Map<string, Array<any>>} */
  const index = new Map();
  const allRows = [];

  const pushEdge = (ownerSlug, edgeItem) => {
    if (!ownerSlug) return;
    if (!index.has(ownerSlug)) index.set(ownerSlug, []);
    index.get(ownerSlug).push(edgeItem);
  };

  for (const rel of rawList) {
    if (!rel || typeof rel !== 'object') continue;
    const fromSlug = String(rel.from || '').trim().replace(/\.md$/i, '');
    const toSlug = String(rel.to || '').trim().replace(/\.md$/i, '');
    const kind = String(rel.kind || 'citation').trim();
    const note = String(rel.note || '').trim();
    if (!fromSlug || !toSlug) continue;

    const meta = RELATION_KIND_META[kind] || {
      label: kind,
      forwardLabel: kind,
      inverseLabel: kind,
      symmetric: true
    };

    const rawEvidence = Array.isArray(rel.evidence) ? rel.evidence : [];
    const normalizedEvidence = rawEvidence.map((ev) => {
      const evPaper = String(ev?.paper || fromSlug).trim().replace(/\.md$/i, '');
      const evPage = Number.isInteger(ev?.page) ? ev.page : Number.parseInt(String(ev?.page ?? ''), 10) || 1;
      const evSection = String(ev?.section || '').trim();
      const attKey = ev?.attachment ? String(ev.attachment) : null;
      const { file, folder } = resolveEvidencePdf(evPaper, attKey, sourceMap, bySlug);
      const paperTitle = bySlug.get(evPaper)?.title || evPaper;
      return {
        paper: evPaper,
        title: paperTitle,
        page: evPage,
        section: evSection,
        attachment: attKey,
        file,
        folder
      };
    });

    const fromEntry = bySlug.get(fromSlug);
    const toEntry = bySlug.get(toSlug);

    allRows.push({
      from: fromSlug,
      fromTitle: fromEntry?.title || fromSlug,
      fromRoute: canonicalArticlePath(fromSlug, categoryMap),
      to: toSlug,
      toTitle: toEntry?.title || toSlug,
      toRoute: canonicalArticlePath(toSlug, categoryMap),
      kind,
      kindLabel: meta.label,
      note,
      evidence: normalizedEvidence
    });

    // Pick primary evidence for quick button display (prefer current or target paper with a PDF)
    const pickPrimaryEvidence = (preferredSlug) => {
      return (
        normalizedEvidence.find((e) => e.paper === preferredSlug && e.file) ||
        normalizedEvidence.find((e) => e.file) ||
        normalizedEvidence[0] ||
        null
      );
    };

    const forwardPrimary = pickPrimaryEvidence(fromSlug);
    pushEdge(fromSlug, {
      kind,
      kindLabel: meta.label,
      direction: 'outgoing',
      directionLabel: meta.forwardLabel,
      arrow: meta.symmetric ? '↔' : '→',
      targetSlug: toSlug,
      targetTitle: toEntry?.title || toSlug,
      targetRoute: canonicalArticlePath(toSlug, categoryMap),
      targetDoi: toEntry?.doi || '',
      note,
      evidencePage: forwardPrimary?.page ?? null,
      evidenceFile: forwardPrimary?.file ?? null,
      evidenceFolder: forwardPrimary?.folder ?? 'papers',
      citation: forwardPrimary
        ? `${forwardPrimary.title} · 电子页 ${forwardPrimary.page}${forwardPrimary.section ? ` · ${forwardPrimary.section}` : ''}`
        : '',
      evidence: normalizedEvidence
    });

    const inversePrimary = pickPrimaryEvidence(toSlug);
    pushEdge(toSlug, {
      kind,
      kindLabel: meta.label,
      direction: 'incoming',
      directionLabel: meta.inverseLabel,
      arrow: meta.symmetric ? '↔' : '←',
      targetSlug: fromSlug,
      targetTitle: fromEntry?.title || fromSlug,
      targetRoute: canonicalArticlePath(fromSlug, categoryMap),
      targetDoi: fromEntry?.doi || '',
      note,
      evidencePage: inversePrimary?.page ?? null,
      evidenceFile: inversePrimary?.file ?? null,
      evidenceFolder: inversePrimary?.folder ?? 'papers',
      citation: inversePrimary
        ? `${inversePrimary.title} · 电子页 ${inversePrimary.page}${inversePrimary.section ? ` · ${inversePrimary.section}` : ''}`
        : '',
      evidence: normalizedEvidence
    });
  }

  relationCache = { ref: rawYaml, index, allRows };
  return relationCache;
}

/**
 * Return bidirectional grouped relations for an article slug across all 7 relation types.
 * @param {string} slug
 */
export function getArticleRelations(slug) {
  const cleanSlug = String(slug ?? '').trim().replace(/\.md$/i, '');
  const { index } = buildRelationIndex();
  const items = index.get(cleanSlug) || [];
  if (!items.length) {
    return { total: 0, groups: [] };
  }

  const byKind = new Map();
  for (const item of items) {
    if (!byKind.has(item.kind)) byKind.set(item.kind, []);
    byKind.get(item.kind).push(item);
  }

  const groups = [];
  const seenKinds = new Set();
  for (const kind of RELATION_KIND_ORDER) {
    const list = byKind.get(kind);
    if (!list?.length) continue;
    seenKinds.add(kind);
    const meta = RELATION_KIND_META[kind] || { label: kind };
    groups.push({
      kind,
      label: meta.label,
      count: list.length,
      items: list
    });
  }
  for (const [kind, list] of byKind.entries()) {
    if (seenKinds.has(kind)) continue;
    groups.push({
      kind,
      label: RELATION_KIND_META[kind]?.label || kind,
      count: list.length,
      items: list
    });
  }

  return {
    total: items.length,
    groups
  };
}

/**
 * Return all 3,491 relation rows for {{paper_network}} macro expansion.
 */
export function getAllPaperRelations() {
  return buildRelationIndex().allRows;
}

/**
 * Build bottom skeleton Navboxes from content/index_blocks/*.json and directory.json connections.
 * @param {string} slug
 */
export function getArticleNavboxes(slug) {
  const cleanSlug = String(slug ?? '').trim().replace(/\.md$/i, '');
  const { bySlug, categoryMap } = getDirectory();
  const { blocks } = getIndexBlocks();
  const navboxes = [];

  for (const block of blocks) {
    const titleSlug = String(block.title_page_id || '').replace(/\.md$/i, '');
    const rawGroups = Array.isArray(block.groups) ? block.groups : [];
    let matched = titleSlug === cleanSlug;

    const groups = rawGroups.map((g, idx) => {
      const members = (g.members || []).map((m) => {
        const mSlug = String(m || '').replace(/\.md$/i, '');
        if (mSlug === cleanSlug) matched = true;
        const entry = bySlug.get(mSlug);
        return {
          slug: mSlug,
          title: entry?.title || mSlug,
          route: canonicalArticlePath(mSlug, categoryMap),
          active: mSlug === cleanSlug
        };
      });
      return {
        label: g.label || (rawGroups.length > 1 ? `分支 ${idx + 1}` : '专题成员'),
        members
      };
    });

    if (matched) {
      const titleEntry = bySlug.get(titleSlug);
      navboxes.push({
        block_id: block.block_id || block.id,
        title: block.title || titleEntry?.title || titleSlug,
        titleRoute: titleSlug ? canonicalArticlePath(titleSlug, categoryMap) : null,
        groups
      });
    }
  }

  // Also include directory.json declared connections as a clean navigation box if present
  const entry = bySlug.get(cleanSlug);
  const declared = Array.isArray(entry?.connections) ? entry.connections : [];
  if (declared.length > 0) {
    const grouped = new Map();
    for (const targetRaw of declared) {
      const targetSlug = String(targetRaw || '').replace(/\.md$/i, '');
      if (!targetSlug || targetSlug === cleanSlug) continue;
      const targetEntry = bySlug.get(targetSlug);
      if (!targetEntry) continue;
      const cat = targetEntry.category || 'other';
      const label = CATEGORY_LABELS[cat] || '关联词条';
      if (!grouped.has(label)) grouped.set(label, []);
      grouped.get(label).push({
        slug: targetSlug,
        title: targetEntry.title || targetSlug,
        route: canonicalArticlePath(targetSlug, categoryMap),
        active: false
      });
    }
    if (grouped.size > 0) {
      navboxes.push({
        block_id: `connections-${cleanSlug}`,
        title: '关联主题与材料骨架导航',
        titleRoute: null,
        groups: [...grouped.entries()].map(([label, members]) => ({ label, members }))
      });
    }
  }

  // Fallback skeleton navbox on topic/paper pages if none matched directly: include mr-measures for metrics context
  if (!navboxes.length && entry) {
    const mrMeasures = blocks.find((b) => (b.block_id || b.id) === 'mr-measures');
    if (mrMeasures) {
      const titleSlug = String(mrMeasures.title_page_id || '').replace(/\.md$/i, '');
      navboxes.push({
        block_id: mrMeasures.block_id || mrMeasures.id,
        title: mrMeasures.title,
        titleRoute: titleSlug ? canonicalArticlePath(titleSlug, categoryMap) : null,
        groups: (mrMeasures.groups || []).map((g) => ({
          label: g.label || '核心光物理与器件指标',
          members: (g.members || []).map((m) => {
            const mSlug = String(m || '').replace(/\.md$/i, '');
            const mEntry = bySlug.get(mSlug);
            return {
              slug: mSlug,
              title: mEntry?.title || mSlug,
              route: canonicalArticlePath(mSlug, categoryMap),
              active: mSlug === cleanSlug
            };
          })
        }))
      });
    }
  }

  return navboxes;
}

/**
 * Expose shizu-2022 / data-reuse context attribution helper for article pages.
 */
export function getArticleDataAttribution(slug) {
  const cleanSlug = String(slug ?? '').trim().replace(/\.md$/i, '');
  const { index } = buildRelationIndex();
  const edges = index.get(cleanSlug) || [];
  const dataOut = edges.filter((e) => e.kind === 'data' && e.direction === 'outgoing');
  if (cleanSlug === 'shizu-2022' || dataOut.length > 0) {
    const target = dataOut[0];
    if (target) {
      const shortAuthor =
        target.targetSlug === 'hatakeyama-2016'
          ? 'Hatakeyama 2016'
          : target.targetTitle;
      return {
        isBorrowedData: true,
        targetSlug: target.targetSlug,
        targetTitle: target.targetTitle,
        targetRoute: target.targetRoute,
        notice: `实验参照来自：${shortAuthor}（非本篇新实验）`
      };
    }
  }
  return null;
}

/**
 * Helper to resolve literature catalog item's local slug if known.
 */
export function buildCatalogPaperMetaMap() {
  const catalog = getLiteratureCatalog();
  const sourceMap = getSourceMap();
  const byOrigName = new Map();
  for (const [slug, src] of Object.entries(sourceMap || {})) {
    if (src?.original_name) byOrigName.set(src.original_name, slug);
    if (src?.file) byOrigName.set(src.file, slug);
  }
  const byLitId = new Map();
  for (const f of catalog?.files || []) {
    const slug = byOrigName.get(f.path) || null;
    byLitId.set(f.id, { ...f, slug });
  }
  return byLitId;
}
