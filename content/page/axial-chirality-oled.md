---
page_id: axial-chirality-oled.md
title: 轴手性多重共振发射体
aliases:
  - 联芳轴手性 MR 发光体
  - 轴手性圆偏振发光材料
keywords:
  - 轴手性
  - 圆偏振
  - g_EL
  - 对映体
  - 联芳阻转异构
---

# 轴手性多重共振发射体

## 简介

::: wiki-intro
轴手性多重共振发射体利用受阻旋转的联芳单键或手性联萘／联二苯并杂环骨架产生阻转异构体。手性轴既可内建于两个多重共振发色核之间，也可作为外围手性桥联或扰动单元接入发色核。[^1][^2]
:::

::: wiki-infobox
- 手性来源：联芳单键阻转异构（内禀双核或外接联芳桥）
- 关键读数：EL 峰位／带宽、指定亮度 EQE 与成对对映体 g_EL
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [SOBN](/molecules/LIB-8D50BAF8A3F9B7AB) |
| 分子与性质 | [R-DOBN](/molecules/LIB-E82750EE052FCD82) |
| 分子与性质 | [R-DOBNT](/molecules/LIB-9FB1E16220A1FC4D) |
| 分子与性质 | [BDBF-BOH](/molecules/LIB-B5AA66D5B1F35B4B) |
| 分子与性质 | [BDBT-BOH](/molecules/LIB-3D2F4DF0EE1F9F4D) |

## 内禀双核联芳与外接联芳骨架

[[yan-2022-dobnt|Yan 等的双核 DOBN／DOBNT 研究]]将两个硼氧氮发色核直接偶联构建阻转异构轴，并与单核对照 SOBN 在同一 2,6-DCzPPy／5 wt% 发光层中比较：双核化使 EL 半峰宽从 47 nm 收窄到 38 和 35 nm，峰值 EQE 从 14.6% 提升至 23.9% 和 25.6%。[[yuan-2024-bdbt-boh|Yuan 等的 BDBF-BOH／BDBT-BOH]] 则以双二苯并呋喃或双二苯并噻吩轴手性骨架连接发色单元，在同主体 3 wt% 条件下获得 467 nm／30 nm 蓝光，含硫的 BDBT-BOH 将 1,000 cd/m² 效率从含氧对照的 15.8% 提高至 19.7%。[^1][^3]

| 发射体体系 | 发光层与工艺 | EL 峰／FWHM（nm） | EQE 峰值／1,000 cd/m²（%） | R／S 器件 g_EL（× 10⁻³） | 来源 |
|---|---|---|---|---|---|
| (R)-DOBN／(R)-DOBNT | 2,6-DCzPPy，5 wt%，蒸镀 | 459／38；464／35 | 23.9／8.6；25.6／8.6 | −0.9／+0.9；−1.0／+0.9 | [^1] |
| BDBF-BOH／BDBT-BOH | 2,6-DCzPPy，3 wt%，蒸镀 | 467／30；467／30 | 29.5／15.8；30.1／19.7 | −0.59／+0.59；−1.1／+1.2 | [^3][^4] |
| R-DBNP／S-DBNP | CBP，1 wt%，溶液加工 | 495／28；495／28 | 28.1／—；26.1／— | +2.9／−2.1 | [^2] |

## 溶液加工与外消旋／对映体口径核对

[[xu-2026-dbnp|Xu 等的 DBNP]] 把 BINOL 轴手性单元引入可溶液加工体系，在 CBP／1 wt% 发光层中实现 28 nm 窄带天蓝绿光与 +2.9／−2.1 × 10⁻³ 的不对称因子。跨文合并轴手性器件表时必须核对效率与偏振是否测自同一样品：Yuan 等 Table 2 的 EQE 测自外消旋体器件，而 g_EL 测自分离后的 R／S 对映体器件；Yan 等的效率表对应 R 对映体。把外消旋效率与对映体 g_EL 相乘计算综合优值前，应先确认对映体纯器件是否存在光学或电学差异。[^3][^4][^2]

::: wiki-related
- [[yan-2022-dobnt|双核 DOBN／DOBNT 的深蓝圆偏振与单核对照]]
- [[yuan-2024-bdbt-boh|BDBF-BOH 与 BDBT-BOH 的轴手性蓝光圆偏振器件]]
- [[xu-2026-dbnp|DBNP 的 BINOL 轴手性与溶液加工圆偏振 OLED]]
- [[el-dissymmetry|电致发光不对称因子]]
:::

::: wiki-sources
[^1]: 双核 DOBN／DOBNT 的深蓝圆偏振与单核对照，[电子页 9，Table 2 器件效率与 R/S 圆偏振 EL](../raw/imports/papers/yan-2022-dobnt.pdf#page=9)。
[^2]: DBNP 的 BINOL 轴手性与溶液加工圆偏振 OLED，[电子页 8，Table 3 溶液加工器件与圆偏振读数](../raw/imports/papers/xu-2026-dbnp.pdf#page=8)。
[^3]: BDBF-BOH 与 BDBT-BOH 的轴手性蓝光圆偏振器件，[电子页 7，Table 2 外消旋器件效率与 Fig. 6](../raw/imports/papers/yuan-2024-bdbt-boh.pdf#page=7)。
[^4]: BDBF-BOH 与 BDBT-BOH 的轴手性蓝光圆偏振器件，[电子页 8，对映体器件圆偏振正文](../raw/imports/papers/yuan-2024-bdbt-boh.pdf#page=8)。
:::
