---
page_id: fluorene-naphthalene-binap-dual-core.md
title: 用芴桥、萘桥或 BINAP 连接两个多重共振发光核，双核化一定比单核更窄更耐高掺量吗？
aliases:
  - 芴桥、萘桥与 BINAP 桥连双核多重共振发光体的空间激基缔合及制程对比
keywords:
  - 双发光核
  - 芴桥
  - 萘桥
  - BINAP-BN
  - 2BNO
  - 空间激基缔合
---

# 用芴桥、萘桥或 BINAP 连接两个多重共振发光核，双核化一定比单核更窄更耐高掺量吗？

## 简介

::: wiki-intro
通过非共轭芴桥、刚性萘桥（1,8-U 形或二取代）以及轴手性 BINAP 骨架连接两个多重共振发光核心，可有效倍增摩尔消光系数并改善溶液成膜性。五项单核–双核及异核桥连对照揭示了一个关键几何分界：远距芴桥双核往往能保持深蓝窄带并提升器件 EQE，而近距 U 形萘桥或 BINAP 双核则可能因分子内／分子间激基缔合在增浓时反而比单核更容易红移展宽。[^1][^2][^3][^4][^5]
:::

::: wiki-infobox
- 桥连几何：非共轭 sp³ 芴桥（Me-FOBN、2BNO）、萘桥（POABNCz-n-POABNCz、U 形 BN-N-BN）、轴向双膦氧／联萘（BINAP-BN1/2）
- 核查边界：同文两分子最优器件掺量不同（3% 对 5%）时勿作等浓度差值；区分稀膜低浓度窄带与高浓度展宽耐受度
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [H-FOBN](/molecules/LIB-C662B32C6304FDAD) |
| 分子与性质 | [Me-FOBN](/molecules/LIB-772B5A91DC2D8D51) |

## 非共轭芴桥双核的提效收益与蒸镀／溶液加工落差

当两个深蓝 N–B–O 核心通过 sp³ 芴桥以较大空间距离隔离时，双核化主要体现为辐射截面提升与成膜改善：[[shi-2025-2bno-dual-core|Shi 等对比单核 1BNO 与芴桥双核 2BNO]]（2Me-THF 溶液 FWHM 24 nm），Table 2 中双核 2BNO 将蒸镀器件峰值 EQE 从单核的 13.6% 提升至 19.8%（460 nm／29 nm，CIE (0.14, 0.09)）。[[fobn-2024-dual-core|另一项芴桥双核 H-FOBN／Me-FOBN 研究]]同时测试了同一分子 Me-FOBN 在两种制程下的表现：真空蒸镀器件峰值 EQE 达 25.1%（FWHM 28 nm，CIE (0.14, 0.08)），而旋涂溶液加工器件峰值 EQE 为 11.3%（CIE (0.14, 0.09)），量化展示了同一种双核小分子在湿法与干法传输层架构间的效率差距。[^5][^1]

| 桥连体系与核组合 | 桥连几何与制程 | 溶液或薄膜光谱／产率特征 | 器件效率与比较边界 | 来源 |
|---|---|---|---|---|
| 1BNO → 2BNO（芴桥双核） | 非共轭芴桥，蒸镀深蓝 | 2Me-THF 溶液 FWHM 24 nm | 峰值 EQE：13.6% → 19.8%（2BNO EL 460／29 nm） | [^5] |
| Me-FOBN（蒸镀 对 溶液加工） | 非共轭芴桥双 N–B–O 核 | 深蓝 CIE (0.14, 0.08) 对 (0.14, 0.09) | 同一分子蒸镀峰值 25.1%（28 nm）对 旋涂 11.3% | [^1] |
| BNCz-n-POABNCz 对 POABNCz₂ | 萘桥异双核 对 同双核，蒸镀绿光 | 甲苯 FWHM 30 对 33 nm | 3 wt% 32.0% 对 5 wt% 33.6%（5% 组 100／1,000 cd/m² 27.9%／21.8%） | [^2] |
| BN-N-TTz／BN-N-PCz／BN-N-BN | 萘桥 U 形面对面连接，溶液器件 | BN-N-BN 因类激基缔合态发生红移 | 旋涂峰值 EQE：25.2%／19.5%／27.6% | [^3][^6] |
| BINAP-BN1（单核）对 BINAP-BN2（双核） | BINAP 连接 1 或 2 个 tCzBN | 1 wt% mCBP 膜 PLQY：82% 对 64% | 双核低浓度更窄，但高浓度下展宽显著大于单核 BINAP-BN1 | [^4][^7] |

## 萘桥与 BINAP 桥中的空间类激基缔合及高掺量耐受反转

当桥连骨架迫使两个发光核心在空间呈面对面近距排布或外露更大共轭面时，光谱走势随之改变：[[xu-preprint-u-shaped-mrtadf|U 形萘桥预印本对比一侧 BN 配三嗪（BN-N-TTz）、苯基咔唑（BN-N-PCz）或第二个 BN 核（BN-N-BN）]]，溶液器件峰值 EQE 依次为 25.2%、19.5% 和 27.6%，其中双核 BN-N-BN 明确因分子内面对面类激基缔合态引发发射红移；[[poabncz-2025-naphthalene-bridge|萘桥绿光双核 POABNCz-n-POABNCz 与异双核 BNCz-n-POABNCz]] 优化器件虽均逾 32%（33.6% 对 32.0%），但前者最优掺量为 5 wt%、后者为 3 wt%，不可直接作等浓度相减。最典型的“低浓更窄、高浓反宽”见于[[santos-2026-binap-bn|单核 BINAP-BN1 与双核 BINAP-BN2 的对照]]（馆藏 0780 预印本为同一研究）：双核 BINAP-BN2 在稀溶液和 1 wt% 膜中谱线确实更窄，但 1 wt% mCBP 膜 PLQY 已低于单核（64% 对 82%），继续提高掺量时双核发生剧烈聚集展宽，反而是单核 BINAP-BN1 展现出更优的浓度光谱稳定性。[^3][^6][^2][^4][^7]

::: wiki-related
- [[fobn-2024-dual-core|芴桥双核 Me-FOBN 的蒸镀与溶液深蓝器件]]
- [[poabncz-2025-naphthalene-bridge|萘桥双发光核 POABNCz 的绿光器件与高掺量]]
- [[xu-preprint-u-shaped-mrtadf|萘桥 U 形 MR 发光体的溶液器件对照]]
- [[santos-2026-binap-bn|单核和双核 BINAP-BN 的浓度与带宽对照]]
- [[shi-2025-2bno-dual-core|2BNO 双发光核心与深蓝器件比较]]
:::

::: wiki-sources
[^1]: 芴桥双核 Me-FOBN 的蒸镀与溶液深蓝器件，[电子页 6，Conclusion：Me-FOBN 蒸镀 25.1% 与溶液加工 11.3% 对比](../raw/imports/papers/fobn-2024-dual-core.pdf#page=6)。
[^2]: 萘桥双发光核 POABNCz 的绿光器件与高掺量，[电子页 7，Conclusion：3 wt% 与 5 wt% 优化器件及工作亮度效率](../raw/imports/papers/poabncz-2025-naphthalene-bridge.pdf#page=7)。
[^3]: 萘桥 U 形 MR 发光体的溶液器件对照，[电子页 16，Conclusion：U 形双核类激基缔合红移分析](../raw/imports/papers/xu-preprint-u-shaped-mrtadf.pdf#page=16)。
[^4]: 单核和双核 BINAP-BN 的浓度与带宽对照，[电子页 7，1 wt% mCBP 膜 82% 对 64% PLQY 与动力学](../raw/imports/papers/santos-2026-binap-bn.pdf#page=7)。
[^5]: 2BNO 双发光核心与深蓝器件比较，[电子页 1，溶液带宽](../raw/imports/papers/shi-2025-2bno-dual-core.pdf#page=1) · [电子页 6，Table 2：1BNO 13.6% 与 2BNO 19.8% 对比](../raw/imports/papers/shi-2025-2bno-dual-core.pdf#page=6)。
[^6]: 萘桥 U 形 MR 发光体的溶液器件对照，[电子页 14，Table 2：三组溶液器件 25.2%／19.5%／27.6% 峰值 EQE](../raw/imports/papers/xu-preprint-u-shaped-mrtadf.pdf#page=14)。
[^7]: 单核和双核 BINAP-BN 的浓度与带宽对照，[电子页 10，Conclusions：低浓度窄带与高浓度展宽耐受反转](../raw/imports/papers/santos-2026-binap-bn.pdf#page=10)。
:::
