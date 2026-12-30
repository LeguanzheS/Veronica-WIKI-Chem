---
page_id: photovoltaic-scintillator-mr-crossover.md
title: 多重共振材料在有机光伏与 X 射线闪烁体中的跨界度量
aliases:
  - 有机光伏与辐射闪烁体中的氮硼／羰基氮材料
  - 非显示光电跨界器件效率口径
keywords:
  - 有机光伏
  - PCE
  - 闪烁体
  - X 射线成像
  - 双向二极管
  - VQA
---

# 多重共振材料在有机光伏与 X 射线闪烁体中的跨界度量

## 简介

::: wiki-intro
1,4-氮硼杂苯与羰基／氮多重共振骨架除用于 OLED 外，已被拓展至有机太阳能电池界面层、光学漏斗添加剂、非富勒烯受体、光伏–发光双功能二极管及 X 射线闪烁共聚物。跨界归档的首要原则是严格隔离功率转换效率（PCE）、电致发光外量子效率（EQE_EL）与辐射发光光产额。[^1][^2][^3][^4][^5]
:::

::: wiki-infobox
- 跨界场景：有机太阳能电池（界面改性／光学调控／受体）、能量收集发光二极管、X 射线闪烁成像
- 严禁混填指标：光伏 PCE（%）、二极管 EQE_EL（%）、闪烁光产额（photons/MeV）与空间分辨率（lp/mm）
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [ν-DABNA/QAO 双模式器件](/molecules/WIKI-9516C7C8AB5D416F9DA5) |
| 分子与性质 | [P4VQA2 共聚物](/molecules/WIKI-7A8109B0964F943C2112) |
| 分子与性质 | [P4VQA2 in PSF 复合膜](/molecules/WIKI-CDADCB9EBEFCB03F4271) |

## 有机光伏中的界面偶极、辐射漏斗与非富勒烯受体

在有机光伏中，含硼氮分子可承担截然不同的功能层角色：[[bn3-interface-solar|Li 等用 BN3 改性空穴传输层]]，使 PM6∶L8-BO 体异质结电池最佳 PCE 由 18.5% 升至 20.1%（10 个独立基底均值由 17.8 ± 0.68% 升至 19.6 ± 0.51%，最佳器件短路电流密度由 26.3 升至 28.0 mA/cm²；准双层结构另报 19.9%）；[[tps-bn-flexible-solar|TPS-BN 柔性光伏研究]]在 AM 1.5G（100 mW/cm²）下将最佳／12 器件平均 PCE 由对照的 18.23%／17.94% 提高至 19.75%／19.33%（对照 H-BN 为 18.91%／18.51%）；[[chen-abbt-acceptor|Chen 等的 1,4-氮硼杂苯非富勒烯受体 ABBT-BO]] 与 PM6 配对获得 10.07% 的最佳 PCE 和 0.900 V 开路电压（可对照[[li-2025-azaborine-rgb-review|同环系 RGB 发光综述]]看骨架分流）。以上百分数均为太阳光功率转换效率 PCE，绝不可导入发光器件的 EQE 字段。[^1][^6][^2][^3]

| 材料与器件角色 | 测试模式与样本量 | 核心性能读数 | 归档边界说明 | 来源 |
|---|---|---|---|---|
| BN3（空穴传输层界面改性） | PM6∶L8-BO 体异质结，10 基底 | 最佳 PCE 20.1%（均值 19.6 ± 0.51%） | 准双层 19.9% 单列；属光伏 PCE | [^1][^6] |
| TPS-BN（柔性电池光学调控） | AM 1.5G，12 个柔性器件统计 | 最佳 PCE 19.75%（均值 19.33%） | 与 BN3 基底和机制不同，先算组内差值 | [^2] |
| ABBT-BO（1,4-氮硼杂苯受体） | PM6 给体光伏电池 | 最优 PCE 10.07%，V_oc = 0.900 V | 不可混入发光 EQE 列 | [^3] |
| ν-DABNA／QAO 双功能二极管 | 光伏模式与正向电注入模式 | EL 峰 620 nm（1.7 V 启亮），最高 EQE_EL 1.3% | 620 nm 属组合器件，非 ν-DABNA 单体蓝光峰 | [^4] |
| P4VQA2（4VP∶VQA = 200∶1 共聚物） | X 射线辐射发光与 40 wt% PSF 成像膜 | 光产额 ~17,368 photons/MeV；分辨率 13.3 lp/mm | 剂量率限 390 nGy/s（0.2 MTF）；非 OLED 数据 | [^5][^7] |

## 光伏–电致发光互易二极管与 X 射线闪烁共聚物

[[dabna-qao-photovoltaic-el|ν-DABNA 与 QAO 双功能二极管]]在同一器件上兼顾光伏能量收集与正向偏压电致发光：电注入下在 620 nm 发出红光（3.2 V 达 1,000 cd/m²，最高 EQE_EL 为 1.3%，短路电流密度对应注入点为 1.2%）。此处 620 nm 来自给受体组合发光态，不能误作 ν-DABNA 单分子（~468 nm）的峰位修订。[[feng-2026-vqa-copolymer-scintillator|Feng 等的 VQA／4-乙烯基吡啶（4VP）共聚闪烁体]]则按投料摩尔比 1000∶1、200∶1、100∶1 合成 P4VQA1–3：最优 P4VQA2 光致发光位于约 492 nm（PLQY 37.8%，FWHM 41 nm；P4VQA3 展宽至 46 nm），X 射线激发估算光产额约 17,368 photons/MeV（同条件蒽参照 15,900 photons/MeV），掺入聚砜（40 wt% P4VQA2/PSF）后实现 390 nGy/s 检测限与 13.3 lp/mm（0.2 MTF）成像分辨率。共聚物 P4VQA2 与小分子发色单元 VQA 也必须保持独立材料实体，不合并为同一 SMILES。[^4][^8][^5][^7]

::: wiki-related
- [[bn3-interface-solar|BN3 界面偶极与有机光伏器件的激子管理]]
- [[tps-bn-flexible-solar|TPS-BN 在柔性太阳能电池中的光学损失调控]]
- [[chen-abbt-acceptor|ABBT 侧链对太阳能电池受体的影响]]
- [[dabna-qao-photovoltaic-el|ν-DABNA 与 QAO 二极管的光伏与红光电致发光]]
- [[feng-2026-vqa-copolymer-scintillator|VQA／4VP 共聚物 MR-TADF 闪烁体的 X 射线成像]]
- [[li-2025-azaborine-rgb-review|1,4-氮硼杂苯骨架的 RGB 发射体综述]]
:::

::: wiki-sources
[^1]: BN3 界面偶极与有机光伏器件，[电子页 7，表 1：10 个独立基底的光伏统计数据](../raw/imports/papers/bn3-interface-solar.pdf#page=7)。
[^2]: TPS-BN 在柔性太阳能电池中的光学损失调控，[电子页 7，表 1：12 个柔性器件的最佳与平均 PCE](../raw/imports/papers/tps-bn-flexible-solar.pdf#page=7)。
[^3]: ABBT 侧链对太阳能电池受体的影响，[电子页 8，结论：ABBT-BO 最优 PCE 与开路电压](../raw/imports/papers/chen-abbt-acceptor.pdf#page=8)。
[^4]: ν-DABNA 与 QAO 二极管的光伏与红光电致发光，[电子页 5，图 2：光伏与电注入红光双模式测试](../raw/imports/papers/dabna-qao-photovoltaic-el.pdf#page=5)。
[^5]: VQA／4VP 共聚物 MR-TADF 闪烁体，[电子页 3，Figure 2：X 射线光产额、蒽参照与剂量率检测限](../raw/imports/papers/feng-2026-vqa-copolymer-scintillator.pdf#page=3)。
[^6]: BN3 界面偶极与有机光伏器件，[电子页 2，体异质结与准双层两种器件架构](../raw/imports/papers/bn3-interface-solar.pdf#page=2)。
[^7]: VQA／4VP 共聚物 MR-TADF 闪烁体，[电子页 5，Figure 4：40 wt% PSF 复合膜与 0.2 MTF 空间分辨率](../raw/imports/papers/feng-2026-vqa-copolymer-scintillator.pdf#page=5)。
[^8]: VQA／4VP 共聚物 MR-TADF 闪烁体，[电子页 2，Figure 1：共聚物结构与三种投料比](../raw/imports/papers/feng-2026-vqa-copolymer-scintillator.pdf#page=2)。
:::
