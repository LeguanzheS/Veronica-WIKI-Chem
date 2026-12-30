import {
  canonicalArticlePath,
  getDirectory,
  getSourceMap
} from './data-loader.js';
import { queryAll } from './db.js';

export const EVIDENCE_TIERS = Object.freeze({
  checked: { key: 'checked', label: '已核字段', rank: 4 },
  clue: { key: 'clue', label: '可回原表', rank: 3 },
  unlocated: { key: 'unlocated', label: '待定位', rank: 2 },
  reference: { key: 'reference', label: '转引', rank: 1 },
  candidate: { key: 'candidate', label: '待核候选', rank: 0 },
  dataset: { key: 'dataset', label: '数据集汇编', rank: 0 },
  missing: { key: 'missing', label: '缺失', rank: 0 }
});

const TIER_KEYS = ['checked', 'clue', 'unlocated', 'reference'];

const OPTICAL_FAMILIES = new Set([
  'PL 峰位', 'PL 半峰宽', 'PLQY', '吸收峰', '吸收 FWHM', 'ΔE_ST', '参考 ΔE_ST',
  'k_RISC', '发光寿命', '延迟寿命', '瞬时寿命', 'log₁₀(ε)', 'emission_FWHM',
  'absorption_FWHM', 'fluorescence_lifetime', 'experimental_phosphorescence_nm',
  'molar_absorption_coefficient', 'delayed_component_amplitude', '半峰宽（发光类型待核）'
]);

const OLED_FAMILIES = new Set([
  'EL 峰位', 'EL 半峰宽', '最大 EQE', 'EQE', '100 cd/m² 时 EQE',
  '1,000 cd/m² 时 EQE', '1000 cd/m² 时 EQE', '10,000 cd/m² 时 EQE',
  '5,000 cd/m² 时 EQE', '500 cd/m² 时 EQE', '1,000 cd/m² 时 EQE 相对滚降',
  'maximum_EQE', 'Maximum EQE', 'EQE_at_100_cd_m2', 'EQE_at_1000_cd_m2',
  'EQE_1000_cd_m2', 'LT50', 'LT70', 'LT80', 'LT90', 'LT95', 'turn_on_voltage'
]);

function isOledDeviceRecord(row) {
  const fam = String(row.family || '');
  const met = String(row.metric || '');
  const cond = String(row.conditions || '');
  if (OPTICAL_FAMILIES.has(fam)) return false;
  if (/^(?:PL|吸收|k_RISC|ΔE_ST|发光寿命|延迟寿命|瞬时寿命)/i.test(met)) return false;
  if (OLED_FAMILIES.has(fam)) return true;
  if (/\b(?:EL|EQE|LT\d+|CIE|PE|CE)\b/i.test(met) || /\b(?:EL|EQE|LT\d+)\b/i.test(fam)) return true;
  if (/OLED|电致发光|超荧光|直接发光|cd\/m²/i.test(cond)) return true;
  return false;
}

/**
 * Strip measurement-level luminance/threshold clauses so all metrics of the same device recipe group together.
 */
export function normalizeRecipeConditions(rawConditions) {
  let s = String(rawConditions || '').normalize('NFKC').trim();
  if (!s) return '';
  // Remove luminance threshold clauses (NFKC turns `²` into `2` and `，` into `,`)
  s = s.replace(/[，,;；]\s*(?:初始|initial|at)?\s*[\d,.]+\s*cd\s*\/\s*m[²2](?:\s*时)?/gi, '');
  s = s.replace(/^\s*(?:初始|initial|at)?\s*[\d,.]+\s*cd\s*\/\s*m[²2](?:\s*时)?\s*[，,;；]?/gi, '');
  s = s.replace(/\s*\(?\s*(?:初始|at)?\s*[\d,.]+\s*cd\s*\/\s*m[²2]\s*\)?/gi, '');
  // Normalize separators & whitespace
  s = s.replace(/[／/]/g, ' / ').replace(/\s*[，,；;]+\s*$/g, '').replace(/\s+/g, ' ').trim();
  return s;
}

function deriveWikiRidGroupPrefix(rid) {
  const s = String(rid || '');
  if (!s.startsWith('wiki:')) return '';
  const body = s.slice(5);
  return body
    .replace(/-(?:el-peak|el-fwhm|el-width|eqe-max|eqe-low|eqe-?\d+|eqe\d+|lt\d+|el|width|fwhm|peak|max|low|10000|1000|100|cie|von)$/i, '')
    .trim();
}

function parseRecipeTags(rawConditionsList, rid) {
  const joined = rawConditionsList.filter(Boolean).join(' ； ');
  const isSensitized = /超荧光|敏化|hyperfluorescen|sensitiz|\bHF[-_\s]|\bTSF\b|3Cz-TRZ|5Cz-TRZ|4CzIPN|FIrpic|PO-01/i.test(joined) ||
    /-hf-/i.test(rid || '');
  const architecture = isSensitized ? '敏化 / 超荧光' : '直接发光';

  // Extract doping wt%
  const dopingMatches = [...joined.matchAll(/(\d+(?:\.\d+)?)\s*wt%/gi)].map((m) => `${m[1]} wt%`);
  const doping = dopingMatches.length ? [...new Set(dopingMatches)].join(' / ') : '';

  // Extract host & sensitizer from slash-separated clauses like `mCBP／18 wt% 5Cz-TRZ／1.5 wt% 发射体`
  const firstCond = normalizeRecipeConditions(rawConditionsList[0] || '');
  const slashParts = firstCond
    .replace(/[，,].*$/, '')
    .split(/\s*\/\s*/)
    .map((p) => p.trim())
    .filter(Boolean);

  let host = '';
  let sensitizer = '';
  if (slashParts.length >= 1) {
    const p0 = slashParts[0].replace(/^OLED\s*/i, '').trim();
    if (p0 && !/发射体|emitter/i.test(p0)) {
      if (/^\d+(?:\.\d+)?\s*wt%\s+(.+)$/i.test(p0)) {
        const m = p0.match(/^\d+(?:\.\d+)?\s*wt%\s+(.+)$/i);
        if (m && !/发射体/i.test(m[1])) host = m[1].trim();
      } else {
        host = p0;
      }
    }
  }
  if (isSensitized && slashParts.length >= 2) {
    const cand = slashParts.find((p, i) => i > 0 && !/发射体|emitter/i.test(p));
    if (cand) sensitizer = cand;
  }

  // Initial luminance
  const lumMatch = joined.match(/(?:初始|initial)\s*([\d,.]+\s*cd\/m²)/i);
  const initialLuminance = lumMatch ? lumMatch[1] : '';

  // Lifetime basis (实测 vs 外推)
  let lifetimeBasis = '';
  if (/外推|extrapolat/i.test(joined)) lifetimeBasis = '外推';
  else if (/初始|实测|LT\d+/i.test(joined)) lifetimeBasis = '实测';

  // Friendly device label (e.g. HF-1, HF-2, 直接 10 wt%)
  let deviceLabel = '';
  if (/linked8-5cz-bno-hf/i.test(rid || '')) deviceLabel = 'HF-1';
  else if (/linked8-5cz-bn-hf/i.test(rid || '')) deviceLabel = 'HF-2';
  else if (isSensitized) deviceLabel = sensitizer ? `敏化 (${sensitizer})` : '敏化 / 超荧光';
  else deviceLabel = doping ? `直接 ${doping}` : '直接发光';

  return {
    architecture,
    isSensitized,
    host,
    sensitizer,
    doping,
    initialLuminance,
    lifetimeBasis,
    deviceLabel
  };
}

/** @type {{ records: Array<any>, recipes: Array<any> } | null} */
let deskIndexCache = null;

function buildDeskIndex() {
  if (deskIndexCache) return deskIndexCache;

  const { bySlug, categoryMap } = getDirectory();
  const sourceMap = getSourceMap();

  const rawRecords = queryAll(
    'desk8',
    `SELECT rid, mid, name, kind, metric, family, raw, num, unit, conditions, method, locator, review, state, proof, match
     FROM record`
  );
  const rawLinks = queryAll('desk8', 'SELECT rid, slug, doi, role, basis, pdf, pg FROM link');

  /** @type {Map<string, Array<any>>} */
  const linksByRid = new Map();
  for (const l of rawLinks) {
    if (!linksByRid.has(l.rid)) linksByRid.set(l.rid, []);
    linksByRid.get(l.rid).push(l);
  }

  const records = rawRecords.map((r) => {
    const links = linksByRid.get(r.rid) || [];
    const primaryLink = links.find((l) => l.role === 'wiki') || links[0] || null;
    const slug = primaryLink?.slug || '';
    const dEntry = slug ? bySlug.get(slug) : null;
    const folder =
      dEntry?.category === 'topic' || dEntry?.category === 'concept' || dEntry?.category === 'data'
        ? 'topics'
        : 'papers';
    const pdfFile = primaryLink?.pdf || (slug ? sourceMap?.[slug]?.file || dEntry?.pdf || `${slug}.pdf` : '');
    const page = primaryLink?.pg || 1;
    const allSlugs = new Set(links.map((l) => l.slug).filter(Boolean));
    const tierInfo = EVIDENCE_TIERS[r.state] || { label: r.state || '未知', rank: 0 };

    return {
      rid: r.rid,
      mid: r.mid,
      name: r.name,
      kind: r.kind,
      metric: r.metric,
      family: r.family,
      raw: r.raw,
      num: r.num,
      unit: r.unit || '',
      conditions: r.conditions || '',
      method: r.method || '',
      locator: r.locator || primaryLink?.basis || '',
      review: r.review || '',
      state: r.state || 'unlocated',
      stateLabel: tierInfo.label,
      stateRank: tierInfo.rank,
      slug,
      allSlugs,
      paperTitle: dEntry?.title || slug || '未关联词条',
      paperRoute: slug ? canonicalArticlePath(slug, categoryMap) : null,
      doi: primaryLink?.doi || dEntry?.doi || '',
      file: pdfFile,
      folder,
      page,
      isOled: isOledDeviceRecord(r),
      entityBlob: `${r.name} ${r.mid} ${r.metric} ${r.family} ${r.raw} ${r.conditions} ${r.locator}`.normalize('NFKC').replace(/[‐‑‒–—−﹣]/g, '-').toLowerCase(),
      paperBlob: `${slug} ${dEntry?.title || ''} ${primaryLink?.doi || dEntry?.doi || ''}`.normalize('NFKC').replace(/[‐‑‒–—−﹣]/g, '-').toLowerCase()
    };
  });

  const knownMoleculeNames = new Set();
  for (const r of records) {
    const n = String(r.name || '').normalize('NFKC').replace(/[‐‑‒–—−﹣]/g, '-').trim().toLowerCase();
    if (n) knownMoleculeNames.add(n);
  }

  // Group OLED records into recipe rows by (slug, mid, canonical_recipe_key)
  /** @type {Map<string, any>} */
  const recipeMap = new Map();

  for (const rec of records) {
    if (!rec.isOled) continue;
    const normCond = normalizeRecipeConditions(rec.conditions);
    const ridPrefix = deriveWikiRidGroupPrefix(rec.rid);
    const groupKey = normCond
      ? `${rec.slug}|${rec.mid}|cond:${normCond}`
      : ridPrefix
        ? `${rec.slug}|${rec.mid}|rid:${ridPrefix}`
        : `${rec.slug}|${rec.mid}|single:${rec.rid}`;

    let grp = recipeMap.get(groupKey);
    if (!grp) {
      grp = {
        key: groupKey,
        slug: rec.slug,
        allSlugs: new Set(rec.allSlugs),
        paperTitle: rec.paperTitle,
        paperRoute: rec.paperRoute,
        doi: rec.doi,
        mid: rec.mid,
        moleculeName: rec.name,
        file: rec.file,
        folder: rec.folder,
        page: rec.page,
        rawConditions: [],
        normCond,
        records: []
      };
      recipeMap.set(groupKey, grp);
    } else {
      for (const s of rec.allSlugs) grp.allSlugs.add(s);
    }
    if (rec.conditions) grp.rawConditions.push(rec.conditions);
    grp.records.push(rec);
  }

  const recipes = [];
  for (const grp of recipeMap.values()) {
    const tags = parseRecipeTags(grp.rawConditions, grp.records[0]?.rid);
    let elPeak = '';
    let fwhm = '';
    let eqeMax = '';
    let eqeMaxNum = null;
    let eqe100 = '';
    let eqe1000 = '';
    let eqeOther = [];
    let lifetime = '';
    let lifetimeMetric = '';
    let bestState = 'reference';
    let bestRank = -1;
    let locatorText = '';
    let primaryPage = grp.page;

    const statesPresent = new Set();
    const familiesPresent = new Set();

    for (const r of grp.records) {
      statesPresent.add(r.state);
      familiesPresent.add(r.family);
      if (r.stateRank > bestRank) {
        bestRank = r.stateRank;
        bestState = r.state;
      }
      if (!locatorText && r.locator) locatorText = r.locator;
      if (r.page && (!primaryPage || primaryPage === 1)) primaryPage = r.page;

      const valStr = `${r.raw}${r.unit ? ' ' + r.unit : ''}`.trim();
      const fam = r.family;

      if (fam === 'EL 峰位' && !elPeak) elPeak = valStr;
      else if (fam === 'EL 半峰宽' && !fwhm) fwhm = valStr;
      else if ((fam === '最大 EQE' || fam === 'maximum_EQE' || fam === 'Maximum EQE') && !eqeMax) {
        eqeMax = valStr;
        eqeMaxNum = r.num;
      } else if ((fam === '100 cd/m² 时 EQE' || fam === 'EQE_at_100_cd_m2') && !eqe100) {
        eqe100 = valStr;
      } else if ((fam === '1,000 cd/m² 时 EQE' || fam === '1000 cd/m² 时 EQE' || fam === 'EQE_at_1000_cd_m2' || fam === 'EQE_1000_cd_m2') && !eqe1000) {
        eqe1000 = valStr;
      } else if (fam === 'EQE') {
        const condLum = r.conditions.match(/([\d,.]+\s*cd\/m²)/i)?.[1];
        if (condLum && /^100\s*cd\/m²/i.test(condLum) && !eqe100) {
          eqe100 = valStr;
        } else if (condLum && /^1,?000\s*cd\/m²/i.test(condLum) && !eqe1000) {
          eqe1000 = valStr;
        } else {
          eqeOther.push(condLum ? `${condLum}: ${valStr}` : valStr);
        }
      } else if (/^LT\d+$/i.test(fam) && !lifetime) {
        lifetimeMetric = fam;
        lifetime = `${fam}: ${valStr}`;
      }
    }

    if (!eqeMax && eqeOther.length) {
      eqeMax = eqeOther.join(' · ');
    }

    const tierInfo = EVIDENCE_TIERS[bestState] || { label: bestState, rank: 0 };
    const cleanConditions = grp.normCond || grp.rawConditions[0] || '';

    recipes.push({
      key: grp.key,
      slug: grp.slug,
      allSlugs: grp.allSlugs,
      paperTitle: grp.paperTitle,
      paperRoute: grp.paperRoute,
      doi: grp.doi,
      mid: grp.mid,
      moleculeName: grp.moleculeName,
      deviceLabel: tags.deviceLabel,
      architecture: tags.architecture,
      isSensitized: tags.isSensitized,
      host: tags.host,
      sensitizer: tags.sensitizer,
      doping: tags.doping,
      initialLuminance: tags.initialLuminance,
      conditions: cleanConditions,
      elPeak,
      fwhm,
      eqeMax,
      eqeMaxNum,
      eqe100,
      eqe1000,
      eqeOther,
      lifetime,
      lifetimeMetric,
      lifetimeBasis: tags.lifetimeBasis,
      state: bestState,
      stateLabel: tierInfo.label,
      statesPresent,
      familiesPresent,
      page: primaryPage || 1,
      file: grp.file,
      folder: grp.folder,
      locatorText,
      recordCount: grp.records.length,
      records: grp.records,
      entityBlob: `${grp.moleculeName} ${grp.mid} ${cleanConditions} ${tags.deviceLabel} ${tags.host} ${tags.sensitizer} ${elPeak} ${fwhm} ${eqeMax} ${eqe100} ${eqe1000} ${lifetime}`.normalize('NFKC').replace(/[‐‑‒–—−﹣]/g, '-').toLowerCase(),
      paperBlob: `${grp.slug} ${grp.paperTitle} ${grp.doi}`.normalize('NFKC').replace(/[‐‑‒–—−﹣]/g, '-').toLowerCase()
    });
  }

  // Sort recipes with richest verified/curated data first
  recipes.sort((a, b) => {
    const score = (x) =>
      (EVIDENCE_TIERS[x.state]?.rank || 0) * 100 +
      (x.eqeMax ? 20 : 0) +
      (x.lifetime ? 15 : 0) +
      Math.min(10, x.recordCount);
    return score(b) - score(a) || a.slug.localeCompare(b.slug);
  });

  deskIndexCache = { records, recipes, knownMoleculeNames };
  return deskIndexCache;
}

function escapeRegExp(str) {
  return String(str).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function expandDeskToken(rawTok, knownMoleculeNames) {
  const norm = String(rawTok || '').normalize('NFKC').replace(/[‐‑‒–—−﹣]/g, '-').toLowerCase();
  const variants = new Set([norm]);
  if (norm.includes('nu-dabna') || norm.includes('ν-dabna') || norm.includes('v-dabna')) {
    variants.add(norm.replace(/(?:ν|v|nu)-?dabna/g, 'ν-dabna'));
    variants.add(norm.replace(/(?:ν|v|nu)-?dabna/g, 'v-dabna'));
    variants.add(norm.replace(/(?:ν|v|nu)-?dabna/g, 'nu-dabna'));
  }
  if (/^(?:k_?risc|k-?risc)$/i.test(norm)) {
    variants.add('k_risc');
    variants.add('krisc');
  }
  const isChemCode = /^[a-z0-9α-ωΑ-Ω][a-z0-9α-ωΑ-Ω-]*$/i.test(norm) &&
    (/[a-z]/i.test(norm) && (/\d/.test(norm) || norm.includes('-') || /[A-Z]{2}/.test(rawTok)));
  const isKnownMol = [...variants].some((v) => knownMoleculeNames.has(v));
  const variantMatchers = [...variants].map((v) => ({
    text: v,
    re: isChemCode ? new RegExp(`(?<![a-z0-9-])${escapeRegExp(v)}(?![a-z0-9-])`, 'i') : null
  }));
  return { raw: norm, isKnownMol, matchers: variantMatchers };
}

function itemMatchesTokens(item, tokenSpecs) {
  for (const spec of tokenSpecs) {
    let matched = false;
    for (const m of spec.matchers) {
      const inEntity = m.re ? m.re.test(item.entityBlob) : item.entityBlob.includes(m.text);
      if (inEntity) {
        matched = true;
        break;
      }
      if (!spec.isKnownMol) {
        const inPaper = m.re ? m.re.test(item.paperBlob) : item.paperBlob.includes(m.text);
        if (inPaper) {
          matched = true;
          break;
        }
      }
    }
    if (!matched) return false;
  }
  return true;
}

function matchesRecordFilters(rec, filters, ignoreState = false) {
  if (!ignoreState && filters.state && rec.state !== filters.state) return false;
  if (filters.page && rec.slug !== filters.page && !rec.allSlugs.has(filters.page)) return false;
  if (filters.mid && rec.mid !== filters.mid) return false;
  if (filters.metric) {
    const m = filters.metric.toLowerCase();
    if (rec.family.toLowerCase() !== m && rec.metric.toLowerCase() !== m) return false;
  }
  if (filters.unit && rec.unit !== filters.unit) return false;
  if (filters.min !== null && Number.isFinite(filters.min)) {
    if (rec.num === null || rec.num === undefined || rec.num < filters.min) return false;
  }
  if (filters.max !== null && Number.isFinite(filters.max)) {
    if (rec.num === null || rec.num === undefined || rec.num > filters.max) return false;
  }
  if (filters.arch) {
    const tags = parseRecipeTags([rec.conditions], rec.rid);
    if (filters.arch === 'sensitized' && !tags.isSensitized) return false;
    if (filters.arch === 'direct' && tags.isSensitized) return false;
  }
  if (filters.lt_basis) {
    const tags = parseRecipeTags([rec.conditions], rec.rid);
    if (filters.lt_basis === 'measured' && tags.lifetimeBasis !== '实测') return false;
    if (filters.lt_basis === 'extrapolated' && tags.lifetimeBasis !== '外推') return false;
  }
  if (filters.lum_basis) {
    const isWorking = /100\s*cd\s*\/\s*m[²2]|1,?000\s*cd\s*\/\s*m[²2]|10,?000\s*cd\s*\/\s*m[²2]|工作亮度/i.test(rec.metric + ' ' + rec.family + ' ' + rec.conditions);
    if (filters.lum_basis === 'working' && !isWorking) return false;
    if (filters.lum_basis === 'peak' && isWorking) return false;
  }
  if (filters.tokenSpecs.length) {
    if (!itemMatchesTokens(rec, filters.tokenSpecs)) return false;
  }
  return true;
}

function parseFilters(params = {}, knownMoleculeNames = new Set()) {
  const q = String(params.q || '').trim();
  const minRaw = params.min !== undefined && params.min !== '' ? Number(params.min) : null;
  const maxRaw = params.max !== undefined && params.max !== '' ? Number(params.max) : null;
  const rawTokens = q ? q.split(/\s+/u).filter(Boolean) : [];
  return {
    q,
    qLower: q.normalize('NFKC').replace(/[‐‑‒–—−﹣]/g, '-').toLowerCase(),
    tokenSpecs: rawTokens.map((t) => expandDeskToken(t, knownMoleculeNames)),
    page: String(params.page || '').trim().replace(/\.md$/i, ''),
    mid: String(params.mid || '').trim(),
    state: String(params.state || '').trim(),
    arch: String(params.arch || '').trim(),
    lt_basis: String(params.lt_basis || '').trim(),
    lum_basis: String(params.lum_basis || '').trim(),
    metric: String(params.metric || '').trim(),
    unit: String(params.unit || '').trim(),
    min: Number.isFinite(minRaw) ? minRaw : null,
    max: Number.isFinite(maxRaw) ? maxRaw : null,
    limit: Math.max(10, Math.min(200, Number.parseInt(String(params.limit || 50), 10) || 50)),
    offset: Math.max(0, Number.parseInt(String(params.offset || 0), 10) || 0)
  };
}

function computeTierCounts(records, filters) {
  const counts = { all: 0, checked: 0, clue: 0, unlocated: 0, reference: 0 };
  for (const r of records) {
    if (!matchesRecordFilters(r, filters, true)) continue;
    if (TIER_KEYS.includes(r.state)) {
      counts[r.state]++;
      counts.all++;
    }
  }
  return counts;
}

/**
 * Query recipe-level OLED device comparison matrix (/api/desk/recipes & /desk).
 */
export function getDeskRecipes(params = {}) {
  const { records, recipes, knownMoleculeNames } = buildDeskIndex();
  const filters = parseFilters(params, knownMoleculeNames);
  const tier_counts = computeTierCounts(records, filters);

  const matched = recipes.filter((rep) => {
    if (filters.page && rep.slug !== filters.page && !rep.allSlugs.has(filters.page)) return false;
    if (filters.mid && rep.mid !== filters.mid) return false;
    if (filters.arch === 'sensitized' && !rep.isSensitized) return false;
    if (filters.arch === 'direct' && rep.isSensitized) return false;
    if (filters.lt_basis === 'measured' && rep.lifetimeBasis !== '实测') return false;
    if (filters.lt_basis === 'extrapolated' && rep.lifetimeBasis !== '外推') return false;
    if (filters.lum_basis === 'working' && !rep.eqe100 && !rep.eqe1000) return false;
    if (filters.lum_basis === 'peak' && !rep.eqeMax) return false;
    if (filters.tokenSpecs.length) {
      if (!itemMatchesTokens(rep, filters.tokenSpecs)) return false;
    }
    // Check if any underlying record in this recipe satisfies state/metric/unit/min/max
    const needsRecordLevel =
      Boolean(filters.state || filters.metric || filters.unit || filters.min !== null || filters.max !== null);
    if (needsRecordLevel) {
      const hasMatchingRec = rep.records.some((r) => matchesRecordFilters(r, filters, false));
      if (!hasMatchingRec) return false;
    }
    return true;
  });

  if (filters.qLower) {
    matched.sort((a, b) => {
      const exactA = a.moleculeName.toLowerCase() === filters.qLower ? 1 : 0;
      const exactB = b.moleculeName.toLowerCase() === filters.qLower ? 1 : 0;
      if (exactA !== exactB) return exactB - exactA;
      return 0;
    });
  }

  const sliced = matched.slice(filters.offset, filters.offset + filters.limit).map((rep) => ({
    key: rep.key,
    slug: rep.slug,
    paperTitle: rep.paperTitle,
    paperRoute: rep.paperRoute,
    doi: rep.doi,
    mid: rep.mid,
    moleculeName: rep.moleculeName,
    deviceLabel: rep.deviceLabel,
    architecture: rep.architecture,
    host: rep.host,
    sensitizer: rep.sensitizer,
    doping: rep.doping,
    initialLuminance: rep.initialLuminance,
    conditions: rep.conditions,
    elPeak: rep.elPeak,
    fwhm: rep.fwhm,
    eqeMax: rep.eqeMax,
    eqe100: rep.eqe100,
    eqe1000: rep.eqe1000,
    eqeOther: rep.eqeOther,
    lifetime: rep.lifetime,
    lifetimeBasis: rep.lifetimeBasis,
    state: rep.state,
    stateLabel: rep.stateLabel,
    page: rep.page,
    file: rep.file,
    folder: rep.folder,
    locatorText: rep.locatorText,
    recordCount: rep.recordCount
  }));

  return {
    total: matched.length,
    limit: filters.limit,
    offset: filters.offset,
    tier_counts,
    items: sliced
  };
}

/**
 * Query raw record-level evidence rows (/api/desk/records & /desk?tab=records).
 */
export function getDeskRecords(params = {}) {
  const { records, knownMoleculeNames } = buildDeskIndex();
  const filters = parseFilters(params, knownMoleculeNames);
  const tier_counts = computeTierCounts(records, filters);

  const matched = records.filter((r) => matchesRecordFilters(r, filters, false));
  if (filters.qLower) {
    matched.sort((a, b) => {
      const exactA = a.name.toLowerCase() === filters.qLower ? 1 : 0;
      const exactB = b.name.toLowerCase() === filters.qLower ? 1 : 0;
      if (exactA !== exactB) return exactB - exactA;
      return 0;
    });
  }
  const sliced = matched.slice(filters.offset, filters.offset + filters.limit).map((r) => ({
    rid: r.rid,
    mid: r.mid,
    name: r.name,
    moleculeName: r.name,
    slug: r.slug,
    paperTitle: r.paperTitle,
    paperRoute: r.paperRoute,
    doi: r.doi,
    kind: r.kind,
    metric: r.metric,
    family: r.family,
    raw: r.raw,
    num: r.num,
    unit: r.unit,
    conditions: r.conditions,
    state: r.state,
    stateLabel: r.stateLabel,
    locator: r.locator,
    page: r.page,
    file: r.file,
    folder: r.folder
  }));

  return {
    total: matched.length,
    limit: filters.limit,
    offset: filters.offset,
    tier_counts,
    items: sliced
  };
}

export function getDeskTotals() {
  const { records, recipes } = buildDeskIndex();
  return {
    records: records.length,
    recipes: recipes.length
  };
}
