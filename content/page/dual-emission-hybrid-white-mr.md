---
page_id: dual-emission-hybrid-white-mr.md
title: 多重共振双发射机理与混合白光器件架构
aliases:
  - 单分子双发射与多重共振混合白光 OLED
  - 激基缔合双发射与三色白光寿命
keywords:
  - 双发射
  - 白光 OLED
  - 激基缔合
  - 邻碳硼烷
  - 金配合物
  - BCzBN-3B
---

# 多重共振双发射机理与混合白光器件架构

## 简介

::: wiki-intro
窄带多重共振分子在白光照明与宽谱显示中主要有两条应用路径：一是利用激发态分支、邻碳硼烷位阻诱导杂化态、金配位双通道或高浓度激基缔合实现单发光体双发射；二是以高稳定窄带蓝光多重共振材料作为多发光层混合白光 OLED 的蓝光锚点。[^1][^2][^3][^4]
:::

::: wiki-infobox
- 双发射来源：高位激发态（5g／5h）、邻碳硼烷混合态、高掺量激基缔合（Th-DBN）、金配位 TADF／磷光并存
- 白光器件架构：单终端双通道暖白光、激基复合物／TADF 双三重态管理互补色白光、三色混合长寿命白光
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [羰基桥联三苯胺 5g](/molecules/LIB-BBA7253B7C197AB0) |
| 分子与性质 | [Th-DBN](/molecules/LIB-CF4589510B1DE67C) |
| 分子与性质 | [(PzIPr)AuOBO](/molecules/WIKI-521E6B762C2829256087) |
| 分子与性质 | [(SIPr)AuOBO](/molecules/WIKI-2FEA0954BF25C4752131) |
| 分子与性质 | [BCzBN-3B 白光器件 L2](/molecules/WIKI-1E763BF4DDB8359C3082) |

## 四类单组分双发射的物理起源与表注核查

单组分出现双峰时，必须先区分分子本征多态发光与聚集态发光：[[wan-2025-carbonyl-dual-emission|Wan 等的羰基桥联三苯胺 5g、5h]] 表现出明显的激发波长依赖性（5g 光致发光薄膜色坐标达 (0.33, 0.35)，计算指认涉及高位单重态 S₃／S₂ 通道）；[[lee-2026-carborane-dual-emission|Lee 等的邻碳硼烷取代 DtBuCzB-CBR 系列]]中，H 取代仅呈单一短程电荷转移带，而大体积 Me、iBu、TMS 取代体在 THF 与 PMMA 中出现随介质极性变化的第二条混合局域／电荷转移发射带；[[th-dbn-2026-dual-emission-white|噻吩桥连 Th-DBN]] 则在高浓度下依靠激基缔合态获得双发射，单发光体暖白 OLED 峰值 EQE 达 27.1%、CIE 为 (0.35, 0.50)。此外，[[li-auobo-dual|金配合物 (PzIPr)AuOBO 与 (SIPr)AuOBO]] 在 10% 掺杂器件中同时呈现 420 nm 附近及 444／436 nm 主带与长波发射（峰值 EQE 7.0% 与 6.5%），但原表最大亮度列仅 112.7 与 26.3 cd/m²，色坐标列却注为 100 cd/m² 测得，对亮度未达 100 cd/m² 的后者存在明显口径冲突，整理时不应把该色坐标当作同亮度实测值。[^1][^5][^6][^2][^7][^8]

| 体系与白光／双发射类型 | 发光样品或器件架构 | 关键效率与色度／显色读数 | 核查与适用边界 | 来源 |
|---|---|---|---|---|
| 羰基桥联三苯胺 5g | 光致发光薄膜（激发波长依赖） | 薄膜 CIE (0.33, 0.35) | 属薄膜 PL 色度，非电致发光白光器件 | [^1][^5] |
| DtBuCzB-CBR（Me／iBu／TMS） | 邻碳硼烷位阻调控，THF／PMMA | 短程 CT 与混合 LE/CT 双带 | 双峰强度比随介质改变，H 对照为单峰 | [^6] |
|(PzIPr)AuOBO／(SIPr)AuOBO | 10% 掺杂金配合物双通道 OLED | 峰值 EQE 7.0%／6.5% | 最大亮度 26.3 cd/m² 与 100 cd/m² 色度表注冲突 | [^8] |
| Th-DBN 单发光体白光 | 单终端高浓度激基缔合暖白 OLED | 峰值 EQE 27.1%，CIE (0.35, 0.50) | 浓度诱导激基缔合在白光中为有效通道 | [^2][^7] |
| 双三重态管理混合白光 | 激基复合物辅助 + TADF 传能（含红光层对照） | 互补色 EQE 23.5%／19.8%；加红光层 CRI 86.1（EQE 18.1%） | 按二色效率型与三色高显指型分列 | [^3][^9] |
| BCzBN-3B 三色混合白光（L2） | 蓝色 MR 组分结合复合区调控三色白光 | 最高 EQE 34.4%（101.8 lm/W）；1,000 cd/m² LT90 = 761 h | 三色白光整体亮度寿命，不可当作纯蓝单色寿命 | [^4][^10] |

## 多组分混合白光中的效率、显色指数与寿命分母

在多发光体混合白光架构中（另可参见[[deori-2024-hf-perspective|超荧光能量转移与白光述评]]），[[white-2026-dual-triplet-management|双三重态管理白光器件]]展示了光谱覆盖与效率的权衡：互补色器件峰值与 1,000 cd/m² EQE 达 23.5% 和 19.8%，引入超薄红光层将显色指数 CRI 推高至 86.1 时峰值 EQE 降为 18.1%。[[chen-2025-bczbn-3b-white-oled|Chen 等以 BCzBN-3B 为蓝光组分的三色混合白光 OLED]] 最高获得 34.4% EQE 与 101.8 lm/W，L2 器件在初始 1,000 cd/m² 下实现 LT90 = 761 h。注意混合白光在 1,000 cd/m² 总亮度下绿红光子贡献了主要视见函数流明，蓝光组分实际承受的激子负载远低于 1,000 cd/m² 纯蓝器件，故两类 LT90 绝不可直接并表排名。[^3][^9][^4][^10]

::: wiki-related
- [[wan-2025-carbonyl-dual-emission|羰基桥联三苯胺的双发射与白光薄膜]]
- [[lee-2026-carborane-dual-emission|邻碳硼烷取代基位阻调节单发射与双发射]]
- [[th-dbn-2026-dual-emission-white|单一 Th-DBN 终端的双发光暖白 OLED]]
- [[li-auobo-dual|金配合物 AuOBO 的双发射与器件亮度]]
- [[white-2026-dual-triplet-management|双三重态管理的多重共振混合白光器件]]
- [[chen-2025-bczbn-3b-white-oled|BCzBN-3B 三色混合白光 OLED 的寿命]]
- [[deori-2024-hf-perspective|超荧光器件综述中的能量转移与白光]]
:::

::: wiki-sources
[^1]: 羰基桥联三苯胺的双发射与白光薄膜，[电子页 9，结论：5g 薄膜色坐标 (0.33, 0.35)](../raw/imports/papers/wan-2025-carbonyl-dual-emission.pdf#page=9)。
[^2]: 单一 Th-DBN 终端的双发光暖白 OLED，[电子页 12，Table 2：单发光体暖白器件效率与色坐标](../raw/imports/papers/th-dbn-2026-dual-emission-white.pdf#page=12)。
[^3]: 双三重态管理的多重共振混合白光器件，[电子页 8，Table 2：互补色白光器件峰值与 1,000 cd/m² 效率](../raw/imports/papers/white-2026-dual-triplet-management.pdf#page=8)。
[^4]: BCzBN-3B 三色混合白光 OLED 的寿命，[电子页 1，摘要：三色混合白光最高 EQE 34.4% 与功率效率](../raw/imports/papers/chen-2025-bczbn-3b-white-oled.pdf#page=1)。
[^5]: 羰基桥联三苯胺的双发射与白光薄膜，[电子页 8，Figure 3：5g 与 5h 激发波长依赖光谱及高激发态讨论](../raw/imports/papers/wan-2025-carbonyl-dual-emission.pdf#page=8)。
[^6]: 邻碳硼烷取代基位阻调节单发射与双发射，[电子页 8，Conclusions：四个取代体的单／双发射切换](../raw/imports/papers/lee-2026-carborane-dual-emission.pdf#page=8)。
[^7]: 单一 Th-DBN 终端的双发光暖白 OLED，[电子页 13，Conclusion：高浓度激基缔合双通道机理](../raw/imports/papers/th-dbn-2026-dual-emission-white.pdf#page=13)。
[^8]: 金配合物 AuOBO 的双发射与器件亮度，[电子页 9，图 5 与表 3：双发射谱形及最大亮度与色度表注疑点](../raw/imports/papers/li-auobo-dual.pdf#page=9)。
[^9]: 双三重态管理的多重共振混合白光器件，[电子页 10，Conclusion：超薄红光层器件 CRI 86.1 对照](../raw/imports/papers/white-2026-dual-triplet-management.pdf#page=10)。
[^10]: BCzBN-3B 三色混合白光 OLED 的寿命，[电子页 8，Figure 6b：器件 L2 初始 1,000 cd/m² 下 LT90 = 761 h](../raw/imports/papers/chen-2025-bczbn-3b-white-oled.pdf#page=8)。
:::
