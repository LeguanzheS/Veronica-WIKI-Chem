import fs from 'node:fs';
import path from 'node:path';
import { ROOT_DIR } from './config.js';
import { canonicalArticlePath, getDirectory, getSourceMap } from './data-loader.js';

const PILOT_DIR = path.join(ROOT_DIR, 'discovery_pilot_20261230');
const PARETO_JSON_PATH = path.join(PILOT_DIR, 'pareto_outliers_and_conflicts.json');
const MMP_JSON_PATH = path.join(PILOT_DIR, 'mmp_and_whitespace.json');

/** @type {{ paretoRaw: any, mmpRaw: any, overview: any, paretoAll: any, mmp: any, whitespace: any } | null} */
let discoverCache = null;

function readJsonReadOnly(filePath) {
  if (!fs.existsSync(filePath)) return null;
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

/**
 * Parse integer page number from locators like "foo.pdf#page=10 | Table 2" or "#page=5".
 * @param {string | number | null | undefined} locator
 * @returns {number | null}
 */
export function parsePageFromLocator(locator) {
  if (typeof locator === 'number' && Number.isInteger(locator) && locator > 0) {
    return locator;
  }
  const s = String(locator ?? '').trim();
  if (!s) return null;
  const hashMatch = s.match(/#page=(\d+)/i);
  if (hashMatch) {
    const n = Number.parseInt(hashMatch[1], 10);
    return Number.isInteger(n) && n > 0 ? n : null;
  }
  const cnMatch = s.match(/电子页\s*(\d+)/);
  if (cnMatch) {
    const n = Number.parseInt(cnMatch[1], 10);
    return Number.isInteger(n) && n > 0 ? n : null;
  }
  return null;
}

/**
 * Resolve paper metadata and PDF file for Split Reader links using directory.json + source-map.json.
 * @param {string | null | undefined} slug
 * @param {string | null | undefined} [locator]
 */
function resolvePaperRef(slug, locator = '') {
  const cleanSlug = String(slug ?? '').trim();
  const { bySlug, categoryMap } = getDirectory();
  const sourceMap = getSourceMap();

  const dirEntry = cleanSlug ? bySlug.get(cleanSlug) : null;
  const srcEntry = cleanSlug ? sourceMap?.[cleanSlug] : null;
  const cat = dirEntry?.category || 'paper';
  const pdfFolder = cat === 'topic' || cat === 'concept' || cat === 'data' ? 'topics' : 'papers';

  let pdfFile = dirEntry?.pdf || srcEntry?.file || '';
  if (!pdfFile && locator) {
    const m = String(locator).match(/([^/\\\s|]+\.pdf)/i);
    if (m) pdfFile = m[1];
  }

  const page = parsePageFromLocator(locator);
  const paperRoute = cleanSlug ? canonicalArticlePath(cleanSlug, categoryMap) : '';
  const paperTitle = dirEntry?.title || cleanSlug || '';

  return {
    paper_slug: cleanSlug || null,
    paper_title: paperTitle,
    paper_route: paperRoute,
    pdf_file: pdfFile || '',
    pdf_folder: pdfFolder,
    page
  };
}

function getArchitectureLabel(arch, isSensitized, isTandem, isTopEmission) {
  if (isTandem) return '叠层 (Tandem)';
  if (isTopEmission) return '顶发射';
  if (isSensitized || arch === 'sensitized' || arch === 'hyperfluorescence' || arch === 'phosphor_sensitized') {
    return '敏化 / 超荧光';
  }
  if (arch === 'photophysics_light') return '纯轻原子光物理';
  if (arch === 'photophysics_heavy') return '重原子光物理';
  return '直接单单元';
}

function normalizeParetoItem(raw, category, isFrontier = false) {
  const ref = resolvePaperRef(raw.paper_slug, raw.source_locator);
  const isSensitized = Boolean(raw.is_sensitized || raw.is_sensitized_film);
  const isTandem = Boolean(raw.is_tandem);
  const isTopEmission = Boolean(raw.is_top_emission);
  const arch =
    raw.architecture ||
    (category === 'fast_krisc_light'
      ? 'photophysics_light'
      : category === 'fast_krisc_heavy'
        ? 'photophysics_heavy'
        : isSensitized
          ? 'sensitized'
          : 'direct');

  const elPeak = raw.el_peak_nm ?? raw.emission_peak_nm ?? null;
  const fwhm = raw.el_fwhm_nm ?? raw.fwhm_nm ?? null;
  const eqeMax = raw.eqe_max_pct ?? null;
  const eqe1000 = raw.eqe_1000_pct ?? null;
  const retention = raw.eqe_1000_retention ?? (eqeMax && eqe1000 ? Number((eqe1000 / eqeMax).toFixed(4)) : null);
  const krisc = raw.k_risc_s_inv ?? null;

  return {
    emitter_name: raw.emitter_name || raw.name || raw.molecule_id || '未知分子',
    molecule_id: raw.molecule_id || null,
    svg_url: raw.molecule_id ? `/api/molecules/${encodeURIComponent(raw.molecule_id)}/structure.svg` : null,
    paper_slug: ref.paper_slug,
    paper_title: ref.paper_title,
    paper_route: ref.paper_route,
    page: ref.page,
    pdf_file: ref.pdf_file,
    pdf_folder: ref.pdf_folder,
    el_peak_nm: typeof elPeak === 'number' && Number.isFinite(elPeak) ? elPeak : null,
    fwhm_nm: typeof fwhm === 'number' && Number.isFinite(fwhm) ? fwhm : null,
    fwhm_type: raw.fwhm_type || (raw.el_fwhm_nm != null ? 'EL' : 'PL'),
    eqe_max: typeof eqeMax === 'number' && Number.isFinite(eqeMax) ? eqeMax : null,
    eqe_1000: typeof eqe1000 === 'number' && Number.isFinite(eqe1000) ? eqe1000 : null,
    eqe_1000_retention: typeof retention === 'number' && Number.isFinite(retention) ? retention : null,
    k_risc: typeof krisc === 'number' && Number.isFinite(krisc) ? krisc : null,
    k_risc_raw: raw.k_risc_raw || null,
    condition: raw.condition || raw.fwhm_condition || '',
    architecture: arch,
    architecture_label: getArchitectureLabel(arch, isSensitized, isTandem, isTopEmission),
    is_sensitized: isSensitized,
    is_tandem: isTandem,
    is_top_emission: isTopEmission,
    evidence_status: raw.evidence_status || 'clue',
    atom_class: raw.atom_class || null,
    heavy_elements: Array.isArray(raw.heavy_elements) ? raw.heavy_elements : [],
    category,
    is_frontier: Boolean(isFrontier),
    source_locator: raw.source_locator || ''
  };
}

function normalizeLifetimeJump(raw) {
  const lowRef = resolvePaperRef(raw.low_record?.paper_slug, raw.low_record?.source_locator);
  const highRef = resolvePaperRef(raw.high_record?.paper_slug, raw.high_record?.source_locator);
  return {
    emitter_name: raw.emitter_name || raw.molecule_id || '未知分子',
    molecule_id: raw.molecule_id || null,
    svg_url: raw.molecule_id ? `/api/molecules/${encodeURIComponent(raw.molecule_id)}/structure.svg` : null,
    paper_slug: highRef.paper_slug,
    paper_title: highRef.paper_title,
    paper_route: highRef.paper_route,
    page: highRef.page,
    pdf_file: highRef.pdf_file,
    pdf_folder: highRef.pdf_folder,
    el_peak_nm: null,
    fwhm_nm: null,
    eqe_max: null,
    eqe_1000: null,
    k_risc: null,
    condition: raw.high_record?.condition || '',
    architecture: raw.high_record?.architecture || 'sensitized',
    architecture_label: `${raw.lt_threshold || 'LT'}@${raw.initial_luminance_cd_m2 || 1000} (${raw.measurement_mode === 'measured' ? '实测' : '外推'})`,
    evidence_status: raw.high_record?.evidence_status || 'clue',
    lt_threshold: raw.lt_threshold || 'LT50',
    initial_luminance_cd_m2: raw.initial_luminance_cd_m2 ?? 1000,
    measurement_mode: raw.measurement_mode || 'measured',
    measurement_mode_zh: raw.measurement_mode === 'measured' ? '实测' : '外推',
    color_band: raw.color_band || '',
    fold_jump: raw.fold_jump ?? null,
    same_paper: Boolean(raw.same_paper),
    low_record: {
      lt_hours: raw.low_record?.lt_hours ?? null,
      condition: raw.low_record?.condition || '',
      architecture: raw.low_record?.architecture || '',
      evidence_status: raw.low_record?.evidence_status || 'clue',
      ...lowRef
    },
    high_record: {
      lt_hours: raw.high_record?.lt_hours ?? null,
      condition: raw.high_record?.condition || '',
      architecture: raw.high_record?.architecture || '',
      evidence_status: raw.high_record?.evidence_status || 'clue',
      ...highRef
    }
  };
}

function dedupeByKey(items, keyFn) {
  const seen = new Map();
  for (const item of items) {
    const k = keyFn(item);
    if (!seen.has(k)) {
      seen.set(k, item);
    } else if (item.is_frontier && !seen.get(k).is_frontier) {
      seen.set(k, item);
    }
  }
  return [...seen.values()];
}

const MMP_ZH_INTERPRETATIONS = {
  '4x(H -> t-Bu)': '防聚集窄化且增效（最稳健外围修饰）',
  '2x(H -> t-Bu)': '温和红移、不展宽、稳健增效',
  'H -> Cz': '保持窄带同时提速 RISC 与效率',
  'H -> CN': '强吸电子红移且显著加速 RISC',
  'H -> ICz': '刚性吲哚并咔唑大红移 + 高效率增益',
  'H -> PXZ': '强 CT 大幅提速 RISC，但严重展宽光谱',
  'CoreBridge(B-ring-N(Ph) -> B-ring-O)': '100% 稳定深蓝移 20 nm，但 k_RISC 下降',
  'Core(O -> S)': '弱红移、降 ΔE_ST、稳健提效',
  'Core(O+O -> S+S)': '双硫替换大红移并强力放大 SOC 与效率',
  'Core(S -> Se)': '不改色（Δλ≈0）却将 k_RISC 提速 4.7×',
  'Core(O -> Se)': '色中性跨周期替换，降 ΔE_ST 且提效',
  'Core(B-N -> B-O)': '氧替换蓝移，保持窄带',
  'H -> Ph': '温和红移微调，谱宽基本稳定',
  '2x(H -> Me)': '弱给电子小幅红移，基本不展宽',
  '2x(H -> Ph)': '共轭延展微红移，抑制分子间猝灭',
  'H -> F': '吸电子微调能级，保持窄带',
  'H -> t-Bu': '单点叔丁基位阻封装，抑制浓度猝灭'
};

function inferMmpInterpretation(transform, stats) {
  if (MMP_ZH_INTERPRETATIONS[transform]) return MMP_ZH_INTERPRETATIONS[transform];
  const parts = [];
  const dPl = stats?.d_pl_peak_nm?.median;
  const dFwhm = stats?.d_fwhm_pl_nm?.median;
  const dEqe = stats?.d_eqe_max_pp?.median;
  const kr = stats?.krisc_fold?.median;
  if (typeof dPl === 'number') {
    if (dPl <= -8) parts.push(`显著蓝移 ${dPl} nm`);
    else if (dPl >= 8) parts.push(`显著红移 +${dPl} nm`);
    else if (Math.abs(dPl) <= 2) parts.push('基本不改色');
  }
  if (typeof dFwhm === 'number') {
    if (dFwhm <= 0) parts.push('不展宽');
    else if (dFwhm >= 10) parts.push(`展宽 +${dFwhm} nm`);
  }
  if (typeof kr === 'number' && kr >= 2) {
    parts.push(`k_RISC 提速 ${kr.toFixed(1)}×`);
  }
  if (typeof dEqe === 'number') {
    if (dEqe >= 2) parts.push(`EQE +${dEqe} pp`);
    else if (dEqe <= -2) parts.push(`EQE ${dEqe} pp`);
  }
  return parts.length ? parts.join(' · ') : '跨论文结构差分规律';
}

const METRIC_LABELS_ZH = {
  d_dest_ev: 'ΔE_ST (eV)',
  d_fwhm_el_nm: 'EL 半峰宽 (nm)',
  d_fwhm_pl_nm: 'PL 半峰宽 (nm)',
  d_eqe_max_pp: '最大 EQE (pp)',
  d_pl_peak_nm: 'PL 峰位 (nm)',
  d_el_peak_nm: 'EL 峰位 (nm)',
  krisc_fold: 'k_RISC 倍数'
};

const FAMILY_LABELS_ZH = {
  'B/N (DABNA-type B1N2 / multi-B-N)': 'B/N 多硼氮 (DABNA系)',
  'B/N/O (oxygen-bridged)': 'B/N/O 氧桥联',
  'B/N/S (sulfur-bridged)': 'B/N/S 硫桥联',
  'B/N/Se (selenium-bridged)': 'B/N/Se 硒桥联',
  'C=O/N (DiKTa / carbonyl-bridged)': 'C=O/N 羰基 (DiKTa系)',
  'Indolocarbazole / N-only MR (ICz)': 'ICz 纯氮多重共振',
  'Other / Metal-MR': '其他 / 金属 MR'
};

const BAND_LABELS_ZH = {
  'Deep-Blue (<470 nm)': '深蓝 (<470 nm)',
  'Sky-Blue (470–495 nm)': '天蓝 (470–495 nm)',
  'Pure-Green (495–545 nm)': '纯绿 (495–545 nm)',
  'Yellow–Orange–Red (>545 nm)': '黄橙红 (>545 nm)'
};

function translateGapReason(reason) {
  const s = String(reason || '');
  if (/0 operational lifetime/i.test(s)) return '0 篇寿命数据 (0 LT)';
  if (/only (\d+) operational lifetime/i.test(s)) {
    const m = s.match(/only (\d+)/i);
    return `仅 ${m[1]} 条寿命数据`;
  }
  if (/0 sensitized\/HF/i.test(s)) return '0 篇敏化/超荧光 (0 HF)';
  if (/only (\d+) sensitized\/HF/i.test(s)) {
    const m = s.match(/only (\d+)/i);
    return `仅 ${m[1]} 篇敏化/超荧光`;
  }
  if (/photophysics-only/i.test(s)) return '高比例仅做光物理（未做器件）';
  if (/sparse coverage/i.test(s)) return '分子覆盖极稀缺';
  return s;
}

function buildHypotheses() {
  const makeEv = ({ label, paper_slug, page, molecule_id = null, note }) => {
    const ref = resolvePaperRef(paper_slug, page ? `#page=${page}` : '');
    return {
      label,
      paper_slug: ref.paper_slug,
      paper_route: ref.paper_route,
      pdf_file: ref.pdf_file,
      pdf_folder: ref.pdf_folder,
      page: page ?? ref.page,
      molecule_id,
      note
    };
  };

  return [
    {
      id: 'H1',
      title: '单原子 Se 桥联 + 4×t-Bu 空间封装攻克「B/N/Se × 深蓝」0-HF / 0-LT 孤点',
      target_gap: 'B/N/Se × 深蓝 (<470 nm) — 全库仅 1 个分子 (DBDSe)，0 篇超荧光敏化、0 条寿命记录',
      hypothesis:
        '在深蓝孤点 DBDSe 刚性母核外围引入 4×(H → t-Bu) 空间位阻修饰，并从二元直接器件升级至 SiCzCz:SiTrzCz2 + 磷光/TADF 敏化超荧光（HF/PSF）架构：预测在保持 BT.2020 深蓝窄带（456–463 nm，FWHM ≤ 18 nm）的同时，将 EQE_1000 由 28.2% 提升至 ≥ 34%，并首次在该空白格实现 LT95@1000 cd/m² ≥ 100 h。',
      positive_evidence: [
        makeEv({
          label: 'DBDSe 直接单单元孤点突破 40.5%',
          paper_slug: 'lin-2025-dbdse',
          page: 7,
          molecule_id: 'LIB-0FE85D2E0E247BB7',
          note: '456 nm / FWHM 18.0 nm / EQE_max 40.5% / EQE_1000 28.2%（SiTrzCz2 直接发光）'
        }),
        makeEv({
          label: 't-BuCz-DABNA 深蓝超荧光实测 LT95 = 454 h',
          paper_slug: 'huang-2024-phcn-preprint',
          page: 8,
          molecule_id: 'WIKI-8C5362028643B842A8CE',
          note: '4tCzBN-PhCN 敏化下实测 1,000 cd/m² LT95 = 454 h，证明深蓝超荧光可大幅延长寿命'
        }),
        makeEv({
          label: 'ν-DABNA 超荧光实现 2,115× 实测寿命跃升',
          paper_slug: 'nam-2021-pton7-dtb-hyperfluorescence',
          page: 7,
          molecule_id: 'LIB-825A000A545C13BC',
          note: 'PtON7-dtb 磷光敏化顶发射封装将实测 LT50@1000 由 0.12 h 提升至 253.8 h'
        })
      ],
      negative_risks: [
        makeEv({
          label: '双硫族无位阻反例：DBNO → DBSN 效率骤降 −14.1 pp',
          paper_slug: 'luo-2022-sbon-dbsn',
          page: 7,
          note: 'C–Se 键能弱于 C–O/C–N，必须避免双 Se 过度引入或无位阻裸露引发重原子猝灭与键解离'
        }),
        makeEv({
          label: '敏化剂三线态倒灌与 Dexter 淬灭风险',
          paper_slug: 'cho-2024-dexter',
          page: 1,
          note: '若敏化剂 T1 与终端不匹配，高亮度下 Dexter 反传将导致 EQE_1000 与寿命双重反转'
        })
      ],
      next_steps: [
        '计算：对 DBDSe 与 4tBu-DBDSe 执行 SCS-CC2 能级评估、TD-DFT+SOC 计算及阳/阴离子态 C–Se 键解离能 (BDE)。',
        '实验：合成 4tBu-DBDSe，在 SiCzCz:SiTrzCz2 + 4tCzBN-PhCN（或 PtON7-dtb）堆栈中与 DBDSe 配对测试 1,000 cd/m² 恒流 LT95 与滚降。'
      ]
    },
    {
      id: 'H2',
      title: '氧桥蓝移的羰基-多硼纯轻原子骨架切入「C=O/N (DiKTa) × 深蓝/天蓝」0-LT 蓝海',
      target_gap: 'C=O/N (DiKTa) × 深蓝/天蓝 — 54 个已发表分子中 0 条器件寿命 (0 LT) 记录',
      hypothesis:
        '借鉴纯绿低滚降标杆 CO-v-DABNAPh 与纯轻原子快 RISC 标杆 tBO-4B / 4M-BOB4，利用 100% 确定性蓝移规则 CoreBridge(NPh → O) 将羰基-多硼核蓝移 ~20–35 nm 至 465–485 nm，配对 4DBFHPB 级低势垒 HTL + 4tCzBN-PhCN TSF 敏化：预测实现 k_RISC ≥ 10⁶ s⁻¹、FWHM ≤ 20 nm、EQE_1000 ≥ 32%，并首次实现该家族 LT95@1000 ≥ 150 h。',
      positive_evidence: [
        makeEv({
          label: 'CO-v-DABNAPh 无敏化直接器件 96.1% 效率保留',
          paper_slug: 'zheng-2026-carbonyl-v-dabna',
          page: 9,
          molecule_id: 'FIG-0B4D0BDC7F31252F',
          note: '520 nm / 26 nm / EQE_max 36.2% → EQE_1000 34.8%，k_RISC = 9.10 × 10⁵ s⁻¹'
        }),
        makeEv({
          label: 'tBO-4B 纯轻原子多硼+氧桥实现 4.23 × 10⁶ s⁻¹ 快翻转',
          paper_slug: 'cheng-2025-tbo-4b',
          page: 6,
          molecule_id: 'LIB-61CA6FCDB42D62D1',
          note: '452 nm / 16 nm / 直接单单元 EQE_max 39.6%，打破必须靠重原子提速 RISC 的迷思'
        }),
        makeEv({
          label: 'PhPXZ-tCzBN 仅换 4DBFHPB HTL 带来 536× 寿命跃迁',
          paper_slug: 'nemma-2025-rpxz-tczbn',
          page: 5,
          molecule_id: 'LIB-DA2F11C2032846E9',
          note: '相同发光体与敏化剂下，仅优化 HTL 界面即从 5.6 h 跃升至 3,002 h（外推 LT95@1000）'
        })
      ],
      negative_risks: [
        makeEv({
          label: '氧桥中位会令 k_RISC 降至 0.67× 且羰基易受阴离子还原',
          paper_slug: 'kori-2025-phpxz-htl-interface',
          page: 6,
          note: '若多硼共轭延展不足或 HTL 界面空穴注入失衡，可能退化回慢 RISC 常规蓝光并加速衰减'
        }),
        makeEv({
          label: 'DiKTa 体系 ΔE_ST 跨论文测定口径存在 0.13–0.18 eV 分歧',
          paper_slug: 'jin-2023-odbn',
          page: 5,
          note: '评估时需统一采用 77 K 薄膜起始边 + 变温 Arrhenius 活化能双校验，避免口径误判'
        })
      ],
      next_steps: [
        '计算：对单/双氧桥替换的 CO-v-DABNA 衍生物执行 ΔDFT / SCS-CC2，筛选 S1 以 π–π* 为主而 T2 含适度 n–π* 的候选体。',
        '实验：以非氧桥母体与 mTIAO 为对照，在 4DBFHPB HTL + SiCzCz:SiTrzCz2 + 4tCzBN-PhCN 堆栈中同步测 EQE_1000 与恒流 LT95@1000。'
      ]
    },
    {
      id: 'H3',
      title: '构象锁定单硫/硒反常规窄化规律推广至「B/N/Se × 纯绿」0-HF 空白格',
      target_gap: 'B/N/Se × 纯绿 (495–545 nm) — 已有 5,310 h 寿命潜力，但全库 0 篇超荧光/HF 验证',
      hypothesis:
        '针对 MMP 反常窄化例外对 BNOGe → BNSGe（−9.0 nm）与 tFSBN → tFSeBN（−8.0 nm），在刚性螺/锗或立体位阻锁定的纯绿多硼核中引入不对称单 Se 桥联，抑制骨架畸变与高频呼吸模耦合，反常收窄 EL FWHM 至 ≤ 20 nm；并首次导入 Ir(ppy)₃ 或 4tCzBN-PhCN 敏化堆栈，预测实现 520–530 nm / EQE_max ≥ 38% / EQE_1000 ≥ 35% 与外推 LT50@1000 ≥ 8,000 h。',
      positive_evidence: [
        makeEv({
          label: 'BNOGe → BNSGe 硫族替换反常窄化 EL FWHM −9.0 nm',
          paper_slug: 'ni-2024-bnnge',
          page: 8,
          molecule_id: 'LIB-65D699A64AC1E9C0',
          note: 'mCBP / 15 wt% 直接器件中 EL FWHM 由 41 nm 压窄至 32 nm'
        }),
        makeEv({
          label: 'tFSBN → tFSeBN 单硒替换反常窄化 PL FWHM −8.0 nm',
          paper_slug: 'pu-2026-tfsebn-red',
          page: 3,
          molecule_id: 'LIB-62236FD25CBB26FE',
          note: '甲苯溶液中 PL FWHM 由 56 nm 压窄至 48 nm，印证刚性骨架下重原子可抑制振动展宽'
        }),
        makeEv({
          label: 'DBSe-BN 纯绿含硒分子已展现 LT50@1000 = 5,310 h 潜力',
          paper_slug: 'liu-2026-dbse-bn',
          page: 6,
          molecule_id: 'WIKI-8BF8E99B71055EB1646D',
          note: '同时 BCzBNSSe 在纯绿区实现 99.7% 极低滚降，但尚未开展超荧光/HF 体系验证'
        })
      ],
      negative_risks: [
        makeEv({
          label: '缺乏刚性位阻锁定时 S → Se 仍会轻度展宽 (+2.5 nm)',
          paper_slug: 'wu-2025-dbnds',
          page: 9,
          note: '需确保外围大位阻或螺/锗锁定，防止低频弯曲模软化抵消窄化收益'
        }),
        makeEv({
          label: '磷光敏化层残留肩峰可能掩盖终端窄带优势',
          paper_slug: 'cheng-2026-bczbnss',
          page: 8,
          note: '在 Ir(ppy)₃ 敏化体系中需严格扫描 0.5–2.0 wt% 掺杂浓度以保证完全 Förster 能量转移'
        })
      ],
      next_steps: [
        '计算：对刚性锁定单 O / 单 S / 单 Se 同系物执行 TD-DFT Franck–Condon 振动分辨光谱与黄昆因子 Sk 分解，验证 1200–1600 cm⁻¹ 呼吸模抑制。',
        '实验：以 O/S 同系物为平行对照，构建二元直接 OLED 与 DMIC-TRZ / 10 wt% Ir(ppy)₃（及 20 wt% 4tCzBN-PhCN）超荧光器件，同步测 FWHM、EQE_1000 与加速寿命。'
      ]
    }
  ];
}

function buildCache() {
  if (discoverCache) return discoverCache;

  const paretoRaw = readJsonReadOnly(PARETO_JSON_PATH) || {};
  const mmpRaw = readJsonReadOnly(MMP_JSON_PATH) || {};

  const t1 = paretoRaw.tradeoff_1_narrowband_pareto_and_rolloff || {};
  const db = t1.deep_blue_bt2020_450_472nm_fwhm_le_25nm || {};
  const pg = t1.pure_green_bt2020_515_545nm_fwhm_le_28nm || {};
  const lr = t1.low_rolloff_outliers_eqe1000_ge_25pct || {};
  const t2 = paretoRaw.tradeoff_2_fast_krisc_vs_narrow_fwhm || {};
  const t3 = paretoRaw.tradeoff_3_operational_lifetime_matched_luminance || {};
  const s4 = paretoRaw.section_4_cross_paper_conflicts_and_rank_reversals || {};

  // 1. Build Pareto frontiers & points
  const deepBlue = dedupeByKey(
    [
      ...(db.pareto_frontier_fwhm_vs_eqe_max || []).map((x) => normalizeParetoItem(x, 'deep_blue', true)),
      ...(db.pareto_frontier_fwhm_vs_eqe_1000 || []).map((x) => normalizeParetoItem(x, 'deep_blue', true)),
      ...(db.top_outliers_by_eqe_max || []).map((x) => normalizeParetoItem(x, 'deep_blue', false))
    ],
    (x) => `${x.molecule_id}|${x.paper_slug}|${x.el_peak_nm}|${x.fwhm_nm}|${x.eqe_max}|${x.architecture}`
  );

  const pureGreen = dedupeByKey(
    [
      ...(pg.pareto_frontier_fwhm_vs_eqe_max || []).map((x) => normalizeParetoItem(x, 'pure_green', true)),
      ...(pg.pareto_frontier_fwhm_vs_eqe_1000 || []).map((x) => normalizeParetoItem(x, 'pure_green', true)),
      ...(pg.top_outliers_by_eqe_1000 || []).map((x) => normalizeParetoItem(x, 'pure_green', false))
    ],
    (x) => `${x.molecule_id}|${x.paper_slug}|${x.el_peak_nm}|${x.fwhm_nm}|${x.eqe_max}|${x.architecture}`
  );

  const lowRolloff = dedupeByKey(
    [
      ...(lr.direct_top_retention || []).map((x) => normalizeParetoItem(x, 'low_rolloff', true)),
      ...(lr.direct_highest_eqe_1000 || []).map((x) => normalizeParetoItem(x, 'low_rolloff', false)),
      ...(lr.sensitized_top_retention || []).map((x) => normalizeParetoItem(x, 'low_rolloff', true)),
      ...(lr.sensitized_highest_eqe_1000 || []).map((x) => normalizeParetoItem(x, 'low_rolloff', false))
    ],
    (x) => `${x.molecule_id}|${x.paper_slug}|${x.el_peak_nm}|${x.eqe_max}|${x.eqe_1000}`
  );

  const fastKriscLight = dedupeByKey(
    [
      ...(t2.pareto_frontier_pure_light_atom || []).map((x) => normalizeParetoItem(x, 'fast_krisc_light', true)),
      ...(t2.top_pure_light_atom_exceptions || []).map((x) => normalizeParetoItem(x, 'fast_krisc_light', false))
    ],
    (x) => `${x.molecule_id}|${x.paper_slug}|${x.k_risc}`
  );

  const fastKriscHeavy = dedupeByKey(
    [
      ...(t2.pareto_frontier_heavy_atom || []).map((x) => normalizeParetoItem(x, 'fast_krisc_heavy', true)),
      ...(t2.top_heavy_atom_emitters || []).map((x) => normalizeParetoItem(x, 'fast_krisc_heavy', false))
    ],
    (x) => `${x.molecule_id}|${x.paper_slug}|${x.k_risc}`
  );

  const lifetimeJumps = (t3.same_emitter_host_or_sensitizer_lifetime_jumps?.top_jumps || []).map(normalizeLifetimeJump);

  const allPoints = dedupeByKey(
    [...deepBlue, ...pureGreen, ...lowRolloff, ...fastKriscLight, ...fastKriscHeavy].filter(
      (pt) => pt.el_peak_nm !== null && pt.fwhm_nm !== null
    ),
    (x) => `${x.molecule_id}|${x.paper_slug}|${x.el_peak_nm}|${x.fwhm_nm}|${x.category}`
  );

  const paretoAll = {
    band: 'all',
    points: allPoints,
    frontier: {
      deep_blue: deepBlue,
      pure_green: pureGreen,
      low_rolloff: lowRolloff,
      fast_krisc_light: fastKriscLight,
      fast_krisc_heavy: fastKriscHeavy,
      lifetime_jumps: lifetimeJumps
    },
    counts: {
      deep_blue: db.total_matching_recipes ?? deepBlue.length,
      pure_green: pg.total_matching_recipes ?? pureGreen.length,
      low_rolloff: lr.total_matching_recipes ?? lowRolloff.length,
      fast_krisc_light: t2.pure_light_atom_count ?? fastKriscLight.length,
      fast_krisc_heavy: t2.heavy_atom_count ?? fastKriscHeavy.length,
      lifetime_jumps: t3.same_emitter_host_or_sensitizer_lifetime_jumps?.total_jumps_ge_2x ?? lifetimeJumps.length
    }
  };

  // 2. Build MMP rules & counter-trend exceptions
  const mmpDisc = mmpRaw.mmp_discovery || {};
  const rules = (mmpDisc.transformations || []).map((tr) => {
    const st = tr.stats || {};
    const primaryStat = st.d_eqe_max_pp || st.d_pl_peak_nm || st.krisc_fold || st.d_fwhm_pl_nm || {};
    const topPairs = (tr.top_cross_paper_pairs || []).slice(0, 5).map((pair) => {
      const aSlug = pair.mol_A?.papers?.[0] || null;
      const bSlug = pair.mol_B?.papers?.[0] || null;
      const aRef = resolvePaperRef(aSlug);
      const bRef = resolvePaperRef(bSlug);
      return {
        is_cross_paper: Boolean(pair.is_cross_paper),
        mol_a: {
          name: pair.mol_A?.name || pair.mol_A?.id || '',
          molecule_id: pair.mol_A?.id || null,
          smiles: pair.mol_A?.smiles || '',
          svg_url: pair.mol_A?.id ? `/api/molecules/${encodeURIComponent(pair.mol_A.id)}/structure.svg` : null,
          ...aRef
        },
        mol_b: {
          name: pair.mol_B?.name || pair.mol_B?.id || '',
          molecule_id: pair.mol_B?.id || null,
          smiles: pair.mol_B?.smiles || '',
          svg_url: pair.mol_B?.id ? `/api/molecules/${encodeURIComponent(pair.mol_B.id)}/structure.svg` : null,
          ...bRef
        },
        deltas: pair.deltas || {}
      };
    });

    return {
      transform: tr.transform,
      n_pairs: tr.n_pairs ?? 0,
      n_cross_paper: tr.n_cross_paper_pairs ?? 0,
      d_lam_pl: st.d_pl_peak_nm?.median ?? null,
      d_lam_el: st.d_el_peak_nm?.median ?? null,
      d_fwhm_pl: st.d_fwhm_pl_nm?.median ?? null,
      d_fwhm_el: st.d_fwhm_el_nm?.median ?? null,
      d_dest_ev: st.d_dest_ev?.median ?? null,
      d_eqe_max: st.d_eqe_max_pp?.median ?? null,
      krisc_fold: st.krisc_fold?.median ?? null,
      pct_positive: primaryStat.pct_positive ?? null,
      stats: st,
      summary_zh: inferMmpInterpretation(tr.transform, st),
      top_pairs: topPairs
    };
  });

  const exceptions = (mmpDisc.top_counterintuitive_exceptions || []).map((ex) => {
    const ev = ex.evidence || {};
    const aSlug = ev.A_paper || ex.mol_A?.papers?.[0] || null;
    const bSlug = ev.B_paper || ex.mol_B?.papers?.[0] || null;
    const aRef = resolvePaperRef(aSlug, ev.A_page || '');
    const bRef = resolvePaperRef(bSlug, ev.B_page || '');
    const condA = ev.A_cond || ev.medium || ev.arch || '';
    const condB = ev.B_cond || ev.medium || ev.arch || '';
    const combinedCond = [condA, condB].filter(Boolean).join(' vs ');
    const metric = ex.property || '';

    return {
      transform: ex.transform || '',
      metric,
      metric_label: METRIC_LABELS_ZH[metric] || metric,
      corpus_median: ex.corpus_median ?? null,
      delta: ex.pair_delta ?? null,
      is_cross_paper: Boolean(ex.is_cross_paper),
      condition: combinedCond,
      mol_a: {
        name: ex.mol_A?.name || ex.mol_A?.id || '',
        molecule_id: ex.mol_A?.id || null,
        smiles: ex.mol_A?.smiles || '',
        svg_url: ex.mol_A?.id ? `/api/molecules/${encodeURIComponent(ex.mol_A.id)}/structure.svg` : null,
        paper_slug: aRef.paper_slug,
        paper_route: aRef.paper_route,
        pdf_file: aRef.pdf_file,
        pdf_folder: aRef.pdf_folder,
        page: aRef.page,
        value_a: ev.A_val ?? null,
        value_b: ev.B_val ?? null,
        delta: ex.pair_delta ?? null,
        metric,
        condition: condA
      },
      mol_b: {
        name: ex.mol_B?.name || ex.mol_B?.id || '',
        molecule_id: ex.mol_B?.id || null,
        smiles: ex.mol_B?.smiles || '',
        svg_url: ex.mol_B?.id ? `/api/molecules/${encodeURIComponent(ex.mol_B.id)}/structure.svg` : null,
        paper_slug: bRef.paper_slug,
        paper_route: bRef.paper_route,
        pdf_file: bRef.pdf_file,
        pdf_folder: bRef.pdf_folder,
        page: bRef.page,
        value_a: ev.A_val ?? null,
        value_b: ev.B_val ?? null,
        delta: ex.pair_delta ?? null,
        metric,
        condition: condB
      }
    };
  });

  const mmp = {
    summary: {
      n_active_unique_2d_molecules: mmpDisc.n_active_unique_2d_molecules ?? 0,
      n_frequent_transformations: mmpDisc.n_frequent_transformations ?? rules.length,
      total_evaluated_pairs: mmpDisc.total_evaluated_pairs ?? 0,
      total_cross_paper_pairs: mmpDisc.total_cross_paper_pairs ?? 0
    },
    rules,
    exceptions
  };

  // 3. Build Whitespace 7x4 matrix
  const wsRaw = mmpRaw.whitespace_matrix || {};
  const topGapMap = new Map();
  for (const g of wsRaw.top_whitespace_cells || []) {
    topGapMap.set(`${g.core_family}|||${g.emission_band}`, g);
  }

  const familyOrder = [
    'B/N (DABNA-type B1N2 / multi-B-N)',
    'B/N/O (oxygen-bridged)',
    'B/N/S (sulfur-bridged)',
    'B/N/Se (selenium-bridged)',
    'C=O/N (DiKTa / carbonyl-bridged)',
    'Indolocarbazole / N-only MR (ICz)',
    'Other / Metal-MR'
  ];
  const bandOrder = [
    'Deep-Blue (<470 nm)',
    'Sky-Blue (470–495 nm)',
    'Pure-Green (495–545 nm)',
    'Yellow–Orange–Red (>545 nm)'
  ];

  const families = familyOrder.map((key) => ({
    key,
    label_zh: FAMILY_LABELS_ZH[key] || key,
    total: wsRaw.core_family_totals?.[key] ?? 0
  }));

  const bands = bandOrder.map((key) => ({
    key,
    label_zh: BAND_LABELS_ZH[key] || key
  }));

  const normalizeSampleMol = (ex) => {
    const ref = resolvePaperRef(ex.paper, ex.page_anchor || '');
    return {
      name: ex.name || ex.id || '',
      molecule_id: ex.id || null,
      svg_url: ex.id ? `/api/molecules/${encodeURIComponent(ex.id)}/structure.svg` : null,
      paper_slug: ref.paper_slug,
      paper_route: ref.paper_route,
      pdf_file: ref.pdf_file,
      pdf_folder: ref.pdf_folder,
      page: ref.page,
      eqe_max: ex.eqe_max_pct ?? null,
      fwhm_pl: ex.fwhm_pl_nm ?? null,
      fwhm_el: ex.fwhm_el_nm ?? null,
      wl_nm: ex.wl_nm ?? null,
      wl_src: ex.wl_src || '',
      has_sensitized: Boolean(ex.has_sensitized),
      has_lt: Boolean(ex.has_lt)
    };
  };

  const matrix = (wsRaw.matrix || []).map((cell) => {
    const gapInfo = topGapMap.get(`${cell.core_family}|||${cell.emission_band}`) || null;
    const rawGaps = gapInfo?.gaps || [];
    const exemplars = (cell.exemplars || []).map(normalizeSampleMol);
    return {
      core_family: cell.core_family,
      family_label_zh: FAMILY_LABELS_ZH[cell.core_family] || cell.core_family,
      emission_band: cell.emission_band,
      band_label_zh: BAND_LABELS_ZH[cell.emission_band] || cell.emission_band,
      count: cell.n_molecules ?? 0,
      n_papers: cell.n_papers ?? 0,
      n_photophysics_only: cell.n_photophysics_only ?? 0,
      n_direct_oled: cell.n_direct_oled ?? 0,
      hf_count: cell.n_sensitized_oled ?? 0,
      lt_count: cell.n_lt_reported ?? 0,
      lt_missing: cell.n_lt_missing ?? 0,
      max_eqe: cell.max_eqe_pct ?? null,
      median_eqe: cell.median_eqe_max_pct ?? null,
      median_fwhm: cell.median_fwhm_pl_nm ?? cell.median_fwhm_el_nm ?? null,
      median_fwhm_pl: cell.median_fwhm_pl_nm ?? null,
      median_fwhm_el: cell.median_fwhm_el_nm ?? null,
      median_dest_ev: cell.median_dest_ev ?? null,
      median_krisc: cell.median_krisc_s1 ?? null,
      is_gap: Boolean(gapInfo),
      whitespace_score: gapInfo?.whitespace_score ?? 0,
      gaps: rawGaps,
      gaps_zh: rawGaps.map(translateGapReason),
      sample_molecules: exemplars
    };
  });

  const topGaps = (wsRaw.top_whitespace_cells || []).map((g) => {
    const matched = matrix.find((c) => c.core_family === g.core_family && c.emission_band === g.emission_band);
    return (
      matched || {
        core_family: g.core_family,
        family_label_zh: FAMILY_LABELS_ZH[g.core_family] || g.core_family,
        emission_band: g.emission_band,
        band_label_zh: BAND_LABELS_ZH[g.emission_band] || g.emission_band,
        count: g.n_molecules ?? 0,
        n_papers: g.n_papers ?? 0,
        hf_count: g.n_sensitized_oled ?? 0,
        lt_count: g.n_lt_reported ?? 0,
        max_eqe: g.max_eqe_pct ?? null,
        median_fwhm: g.median_fwhm_pl_nm ?? g.median_fwhm_el_nm ?? null,
        is_gap: true,
        whitespace_score: g.whitespace_score ?? 0,
        gaps: g.gaps || [],
        gaps_zh: (g.gaps || []).map(translateGapReason),
        sample_molecules: (g.top_exemplars || []).map(normalizeSampleMol)
      }
    );
  });

  const whitespace = {
    scope_note: wsRaw.scope_note || '',
    n_mr_molecules_classified: wsRaw.n_mr_molecules_classified ?? 0,
    families,
    bands,
    matrix,
    top_gaps: topGaps
  };

  // 4. Build Overview (stats + hypotheses + top conflicts)
  const spreadsObj = s4.cross_paper_quantitative_spreads || {};
  const spreadLabelMap = {
    eqe_max_pct: '最大 EQE (%)',
    eqe_1000_pct: 'EQE@1000 (%)',
    delta_EST_eV: 'ΔE_ST (eV)',
    el_fwhm_nm: 'EL 半峰宽 (nm)'
  };
  const spreads = [];
  for (const [metricKey, arr] of Object.entries(spreadsObj)) {
    for (const item of (Array.isArray(arr) ? arr : []).slice(0, 6)) {
      const minRef = resolvePaperRef(item.min_paper_entry?.paper_slug, item.min_paper_entry?.source_locator);
      const maxRef = resolvePaperRef(item.max_paper_entry?.paper_slug, item.max_paper_entry?.source_locator);
      spreads.push({
        metric_key: metricKey,
        metric_label: spreadLabelMap[metricKey] || metricKey,
        emitter_name: item.emitter_name || item.molecule_id || '',
        molecule_id: item.molecule_id || null,
        distinct_papers_count: item.distinct_papers_count ?? 0,
        cross_paper_spread: item.cross_paper_spread ?? null,
        unit: item.unit || '',
        min_entry: {
          value: item.min_paper_entry?.value ?? null,
          raw: item.min_paper_entry?.raw || '',
          condition: item.min_paper_entry?.condition || '',
          ...minRef
        },
        max_entry: {
          value: item.max_paper_entry?.value ?? null,
          raw: item.max_paper_entry?.raw || '',
          condition: item.max_paper_entry?.condition || '',
          ...maxRef
        }
      });
    }
  }

  const sourceTableConflicts = (s4.explicit_source_table_conflicts || []).map((c) => {
    const ref = resolvePaperRef(c.paper_slug, c.source_locator);
    return {
      emitter_name: c.emitter_name || c.molecule_id || '',
      molecule_id: c.molecule_id || null,
      metric: c.metric || '',
      value: c.value || '',
      unit: c.unit || '',
      condition: c.condition || '',
      evidence_status: c.evidence_status || 'clue',
      ...ref
    };
  });

  const { categoryMap } = getDirectory();
  const rankReversals = (s4.curated_topic_rank_reversals_and_debates?.topics || []).slice(0, 15).map((t) => ({
    topic_slug: t.topic_slug,
    route: canonicalArticlePath(t.topic_slug, categoryMap),
    title: t.title || t.topic_slug,
    description: t.description || '',
    matched_themes: Array.isArray(t.matched_themes) ? t.matched_themes : [],
    linked_papers_count: Array.isArray(t.linked_papers) ? t.linked_papers.length : 0
  }));

  const overview = {
    generated_utc: paretoRaw.metadata?.generated_utc || mmpRaw.generated_at_utc || '',
    stats: {
      total_recipes: paretoRaw.metadata?.total_grouped_device_recipes ?? 0,
      total_records: paretoRaw.metadata?.total_linked_records_scanned ?? 0,
      pareto_deep_blue: paretoAll.counts.deep_blue,
      pareto_pure_green: paretoAll.counts.pure_green,
      low_rolloff_recipes: paretoAll.counts.low_rolloff,
      fast_krisc_light_atom: paretoAll.counts.fast_krisc_light,
      fast_krisc_heavy_atom: paretoAll.counts.fast_krisc_heavy,
      mmp_rules: mmp.summary.n_frequent_transformations,
      mmp_cross_paper_pairs: mmp.summary.total_cross_paper_pairs,
      mmp_total_pairs: mmp.summary.total_evaluated_pairs,
      white_space_cells: topGaps.length,
      lifetime_jumps: paretoAll.counts.lifetime_jumps
    },
    hypotheses: buildHypotheses(),
    conflicts: {
      spreads,
      source_table_conflicts: sourceTableConflicts,
      rank_reversals: rankReversals
    }
  };

  discoverCache = { paretoRaw, mmpRaw, overview, paretoAll, mmp, whitespace };
  return discoverCache;
}

export function getDiscoverOverview() {
  return buildCache().overview;
}

export function getDiscoverPareto(band = 'all') {
  const { paretoAll } = buildCache();
  const cleanBand = String(band || 'all').trim().toLowerCase();
  if (!cleanBand || cleanBand === 'all') {
    return paretoAll;
  }
  const validBands = new Set([
    'deep_blue',
    'pure_green',
    'low_rolloff',
    'fast_krisc_light',
    'fast_krisc_heavy',
    'lifetime_jumps'
  ]);
  if (!validBands.has(cleanBand)) {
    return paretoAll;
  }
  const filteredPoints =
    cleanBand === 'lifetime_jumps'
      ? paretoAll.frontier.lifetime_jumps
      : paretoAll.frontier[cleanBand] || [];
  return {
    band: cleanBand,
    points: filteredPoints,
    frontier: paretoAll.frontier,
    counts: paretoAll.counts
  };
}

export function getDiscoverMmp() {
  return buildCache().mmp;
}

export function getDiscoverWhitespace() {
  return buildCache().whitespace;
}

export function clearDiscoverCache() {
  discoverCache = null;
}

export default {
  getDiscoverOverview,
  getDiscoverPareto,
  getDiscoverMmp,
  getDiscoverWhitespace,
  clearDiscoverCache,
  parsePageFromLocator
};
