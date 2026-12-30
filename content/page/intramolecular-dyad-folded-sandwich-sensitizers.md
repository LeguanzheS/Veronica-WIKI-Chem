---
page_id: intramolecular-dyad-folded-sandwich-sensitizers.md
title: 共价二联体分子内传能与折叠／夹层空间敏化剂
aliases:
  - 分子内 FRET 二联体与折叠／夹层 TADF 敏化剂
  - 自发光与敏化角色切换中的效率收敛
keywords:
  - 分子二联体
  - 分子内能量转移
  - 折叠三嗪
  - 夹层敏化剂
  - f-TRZ
  - 2TBCTC
---

# 共价二联体分子内传能与折叠／夹层空间敏化剂

## 简介

::: wiki-intro
为缩短敏化剂到多重共振终端的给受体距离并抑制相分离或短程 Dexter 损耗，分子设计发展出两条互补路径：一是通过共价键将主体／TADF 天线与多重共振核心拼成二联体或树枝状大分子走分子内 FRET；二是将独立敏化剂设计为折叠或夹层空间电荷转移构型，在共掺或层间敏化中高效驱动窄带终端。[^1][^2][^3][^4]
:::

::: wiki-infobox
- 结构形态：共价主体–核二联体（Cy-tmCPBN）、TADF–MR 树枝状分子、折叠三嗪（f-TRZ-1/2）、夹层空间 CT（2TBCTC）
- 关键规律：敏化剂自发光 EQE 差距极大时（如 28.9% 对 17.6%），转作敏化剂后终端效率可能高度收敛（37.8% 对 37.4%）
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [2GtBuCzCO2HDCzB](/molecules/WIKI-8D34B892FFD12B5A81A7) |
| 分子与性质 | [tBuCzCO2HDCzB](/molecules/WIKI-88E199BA5450C10033DD) |
| 分子与性质 | [o-DCz-TRZ](/molecules/LIB-CB76F96CB2BF545B) |
| 分子与性质 | [2CTC](/molecules/LIB-E233524344AB5C04) |
| 分子与性质 | [2TBCTC](/molecules/LIB-67D8F7C43817C055) |

## 共价二联体与树枝状天线的分子内传能

在单分子共价集成路线中，[[cy-tmcpbn-2024-dyad|Cy-tmCPBN 二联体研究]]将 tmCP 主体片段与 CzBN 发光核共价相连，相比 Cy-tmCP 模型分子，tmCP 相关荧光寿命缩短至约三分之一，证实了快速的分子内激子转移（其纯膜与掺杂膜聚集形貌模拟可联读[[cy-tmcpbn-morphology-ret|同二联体的形貌能量转移建模]]）。[[wu-2025-mr-dendrimer-fret|Wu 等的树枝状分子内敏化研究]]将外围 TADF 激子收集树枝元连接到 DtBuCzB 核心：在 30 wt% mCP 条件下，二代树枝状 2GtBuCzCO2HDCzB 器件峰值 EQE 达 27.9%，高于一代对照 tBuCzCO2HDCzB 的 22.0%（表中另列含 30 wt% OXD7 配方，须分配方比较）。[^1][^2][^5]

| 材料体系与构型 | 分子内或器件组装方式 | 自发光器件峰值 EQE | 敏化终端或共价核器件峰值 EQE | 来源 |
|---|---|---|---|---|
| Cy-tmCPBN（共价主体–MR 二联体） | 单分子内 tmCP → CzBN 转移 | — | tmCP 荧光寿命缩至 Cy-tmCP 的 ~1/3 | [^1] |
| tBuCzCO2HDCzB → 2GtBuCzCO2HDCzB | 一代／二代 TADF 天线共价连 DtBuCzB | — | 30 wt% mCP 配方：22.0% → 27.9% | [^5] |
| f-TRZ-1 对 f-TRZ-2（折叠三嗪异构体） | 直接发光 → 共掺敏化 tCzphB-Fl | 28.9% 对 17.6% | 37.8% 对 37.4%（自发光 11.3 个百分点差距消失） | [^3] |
| o-Cz-TRZ／o-DCz-TRZ／o-TCz-TRZ | 咔唑数调控通过键+通过空间 CT | o-DCz-TRZ 自发光 20.3% | Fig. 4 转作辅助主体器件单列读取 | [^6] |
| 2CTC 对 2TBCTC（夹层空间 CT） | 自发光 → 2TBCTC 层间敏化 ν-DABNA | 19.70% 对 32.76% | ν-DABNA 层间敏化：32.69%（EL FWHM 18 nm） | [^4] |

## 折叠与夹层空间电荷转移敏化剂的角色切换效应

在双分子敏化路线中，通过空间电荷转移（TSCT）与通过键电荷转移（TBCT）的协同被广泛采用（如[[trz-2023-multiple-ct-sensitizers|邻位多咔唑三嗪 o-Cz/DCz/TCz-TRZ 系列]]）。[[lan-2026-folded-trz-sensitizers|Lan 等对比一对折叠三嗪异构体 f-TRZ-1 与 f-TRZ-2]] 时给出了极具启发性的角色切换现象：f-TRZ-1 辐射速率与 PLQY 较高，自发光峰值 EQE 为 28.9%，而 RISC 更快但辐射较弱的 f-TRZ-2 自发光峰值 EQE 仅 17.6%；然而当两者改作敏化剂驱动同一窄带终端 tCzphB-Fl 时，超荧光器件峰值 EQE 分别达到 37.8% 和 37.4%，原本 11.3 个百分点的自发光落差几乎完全收敛——证明评价敏化剂不能单看其自发光量子效率，当 FRET 速率远快于敏化剂自身非辐射衰减时，高 k_RISC 异构体同样能高效供能。[[tbctc-2024-sandwich-sensitizer|夹层构型 2TBCTC 研究]]则将该分子用于层间敏化 ν-DABNA，在保持 18 nm 超窄 EL 半峰宽的同时实现 32.69% 的峰值 EQE。[^6][^3][^4]

::: wiki-related
- [[cy-tmcpbn-2024-dyad|Cy-tmCPBN 主体与发光核共价连接的能量转移]]
- [[wu-2025-mr-dendrimer-fret|树枝状 MR-TADF 分子的分子内能量转移与器件]]
- [[lan-2026-folded-trz-sensitizers|折叠 f-TRZ 异构体的直接发光与敏化角色]]
- [[trz-2023-multiple-ct-sensitizers|咔唑三嗪敏化剂的通过键与空间电荷转移]]
- [[tbctc-2024-sandwich-sensitizer|夹层式 2TBCTC 发光体与 ν-DABNA 层间敏化]]
- [[cy-tmcpbn-morphology-ret|Cy-tmCPBN 纯膜与掺杂膜的形貌与能量转移模拟]]
:::

::: wiki-sources
[^1]: Cy-tmCPBN 主体与发光核共价连接的能量转移，[电子页 7，Conclusion：荧光寿命缩短至约三分之一与分子内转移](../raw/imports/papers/cy-tmcpbn-2024-dyad.pdf#page=7)。
[^2]: 树枝状 MR-TADF 分子的分子内能量转移与器件，[电子页 1，摘要：TADF 激子收集树枝元与 DtBuCzB 核心设计](../raw/imports/papers/wu-2025-mr-dendrimer-fret.pdf#page=1)。
[^3]: 折叠 f-TRZ 异构体的直接发光与敏化角色，[电子页 8，Conclusion：f-TRZ-1/2 自发光差距与 tCzphB-Fl 敏化收敛](../raw/imports/papers/lan-2026-folded-trz-sensitizers.pdf#page=8)。
[^4]: 夹层式 2TBCTC 发光体与 ν-DABNA 层间敏化，[电子页 7，Conclusion：2CTC/2TBCTC 自发光与 ν-DABNA 18 nm 层间敏化](../raw/imports/papers/tbctc-2024-sandwich-sensitizer.pdf#page=7)。
[^5]: 树枝状 MR-TADF 分子的分子内能量转移与器件，[电子页 10，Table 2：30 wt% mCP 与 OXD7 配方器件效率](../raw/imports/papers/wu-2025-mr-dendrimer-fret.pdf#page=10)。
[^6]: 咔唑三嗪敏化剂的通过键与空间电荷转移，[电子页 6，Fig. 4：o-DCz-TRZ 自发光 20.3% 与辅助主体应用](../raw/imports/papers/trz-2023-multiple-ct-sensitizers.pdf#page=6)。
:::
