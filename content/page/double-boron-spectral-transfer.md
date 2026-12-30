---
page_id: double-boron-spectral-transfer.md
title: 双硼发射体在甲苯中很窄，怎样判断器件的高亮表现？
aliases:
  - 双硼骨架从窄带溶液到高亮器件
keywords:
  - DBN-amICz
  - DBN-bmICz
  - DBN-cpICz
  - 高亮度
---

# 双硼发射体在甲苯中很窄，怎样判断器件的高亮表现？

## 简介

::: wiki-intro
用一对同色异构体检查敏化效应，再用另一种双硼骨架检查浓度变化。两组数据能分别回答不同的器件选择问题。
:::

::: wiki-infobox
- 研究对象：吲哚咔唑双硼发射体
- 对照内容：固定终端浓度时的敏化效应与直接器件浓度响应
:::

## 同为 490 nm 的两个终端

[[li-2025-dbn-amicz-bmicz|Li 等的 DBN-amICz 和 DBN-bmICz]]在甲苯中均发射于 490 nm，半峰宽分别为 18 和 19 nm，通氮 PLQY 分别为 99.8% 和 99.6%。PhCzBCz 中 1 wt% 薄膜的水平发光偶极比例也只相差 1 个百分点。[^1][^2]

下表固定 1 wt% 终端，按是否加入 5t-CzBN 分列。斜线两侧是峰值和 1,000 cd/m² 的 EQE。[^3]

| 终端 | 直接器件 | 敏化器件 | 高亮 EQE 增量 |
|---|---|---|---:|
| DBN-amICz | 40.1%／18.4% | 40.0%／32.0% | 13.6 个百分点 |
| DBN-bmICz | 35.2%／17.1% | 35.5%／33.1% | 16.0 个百分点 |

峰值变化都不超过 0.3 个百分点。若只摘录每个骨架的最高效率，两组在工作亮度下的敏化收益几乎看不出来。

## 换到 520 nm 骨架后怎样选掺量

[[li-2026-dbn-cpicz|DBN-cpICz]] 在甲苯中为 520／20 nm。在 mCBP 直接器件中，终端从 1 增至 2、3 wt%，EL 半峰宽依次为 24、26、28 nm，1,000 cd/m² 的 EQE 依次为 14.3%、10.2%、5.6%。同一器件系列中，较高掺量伴随展宽和高亮效率下降。[^4][^5]

两篇的骨架、主体和颜色同时变化。若要检验敏化能否补偿高掺量下的损失，应在 DBN-cpICz 的每个浓度另设同主体敏化对照，逐一比较 EL 谱形与效率。参见[[energy-transfer|能量转移与超荧光]]。

::: wiki-sources
[^1]: DBN-amICz 与 DBN-bmICz 的取向异构及高亮度敏化，Linjie Li 等，*Angewandte Chemie International Edition* 64（2025），e202504002 · [DOI](https://doi.org/10.1002/anie.202504002) · [电子页 3，Table 1，甲苯和通氮 PLQY](../raw/imports/papers/li-2025-dbn-amicz-bmicz.pdf#page=3)。
[^2]: DBN-amICz 与 DBN-bmICz 的取向异构及高亮度敏化，[电子页 6，薄膜动力学、偶极取向和直接器件](../raw/imports/papers/li-2025-dbn-amicz-bmicz.pdf#page=6)。
[^3]: DBN-amICz 与 DBN-bmICz 的取向异构及高亮度敏化，[电子页 7，Table 2，5t-CzBN 敏化器件](../raw/imports/papers/li-2025-dbn-amicz-bmicz.pdf#page=7)。
[^4]: DBN-cpICz 的取向异构与绿光浓度对照，Linjie Li 等，*Angewandte Chemie International Edition* 65（2026），e6746848。[DOI](https://doi.org/10.1002/anie.6746848) · [电子页 1，分子设计与溶液光谱](../raw/imports/papers/li-2026-dbn-cpicz.pdf#page=1)。
[^5]: DBN-cpICz 的取向异构与绿光浓度对照，[电子页 6，Fig. 4、Table 2 与表注](../raw/imports/papers/li-2026-dbn-cpicz.pdf#page=6)。
:::
