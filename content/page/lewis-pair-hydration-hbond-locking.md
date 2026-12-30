---
page_id: lewis-pair-hydration-hbond-locking.md
title: 分子内路易斯对、氢键构象锁定与溶剂水配位平衡
aliases:
  - 非共价氢键／路易斯对锁定与水合激发态
  - 分子内非共价锁定与痕量水配位
keywords:
  - 硼氧路易斯对
  - 分子内氢键
  - 水配位
  - 3BON
  - BN-2Pm
  - 螺氧杂蒽嘧啶
---

# 分子内路易斯对、氢键构象锁定与溶剂水配位平衡

## 简介

::: wiki-intro
非共价与弱配位作用在多重共振体系中具有双面性：分子内设计的硼氧路易斯对和 C–H···N 嘧啶氢键可用于锁定平面构象、收窄深蓝谱带或改善主体输运；而极性有机溶剂中的痕量水分子则可能与硼氮发光核形成动态配位平衡，在时间分辨光谱中产生短波新物种与激发态排水通道。[^1][^2][^3][^4]
:::

::: wiki-infobox
- 作用类型：硼氧 Lewis 对（3BON）、嘧啶位点分子内氢键（BN-2Pm、Py-SFX）、THF 水合配位（CzBN）
- 对照准则：区分不同掺量的峰值效率、区分分子内氢键与浓膜分子间堆积、保留溶剂含水量与时间门控窗口
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [3BON](/molecules/LIB-B77456934424C7F1) |
| 分子与性质 | [BN-2Pm](/molecules/LIB-A7789EE378CFC44D) |
| 分子与性质 | [BN-5Pm](/molecules/LIB-5426519757D9E3CF) |
| 分子与性质 | [2Py-SFX 主体](/molecules/WIKI-E7E194B70128F5DFC51F) |
| 分子与性质 | [4Py-SFX 主体](/molecules/WIKI-97FC3057195CCAEB4643) |

## 分子内硼氧路易斯对与嘧啶氢键在发光体及主体中的分工

[[cao-2025-3bon-aam|Cao 等的 3BON 作者接受稿]]利用硼氧 Lewis 对构建 440 nm／18 nm（稀甲苯）深蓝骨架：在 SiTrzCz2 主体中，1、9、20 wt% 直接器件的 EL 峰仅由 441 nm 微移至 445 nm（CIE y 由 0.0325 升至 0.0754，峰值 EQE 由 19.7% 升至 26.3%），1 wt% 终端配合 30 wt% TDBA-PAS 敏化后在 1,000 cd/m² 下的 EQE 由 9.83% 提升至 13.7%（441 nm／19 nm）。[[zhang-2025-bn-pm-hydrogen-bond|Zhang 等的嘧啶异构体 BN-2Pm 与 BN-5Pm]] 借助分子内氢键调节构型，Table 2 中 2 wt% BN-2Pm 峰值 EQE 达 36.5%，8 wt% BN-5Pm 为 14.6%（注意两峰值掺量不同，与[[liu-2025-bo-mecz-packing|晶体堆积主导的氧桥异构体]]对读时需先按同掺量排查分子间效应）。在主体侧，[[xia-preprint-sfx-pyrimidine-host|Xia 等的螺氧杂蒽嘧啶主体预印本]]同样以分子内氢键与输运平衡解释 2Py-SFX 与 4Py-SFX 的差异：固定 474 nm 蓝光终端时，4Py-SFX 将峰值与 1,000 cd/m² EQE 从 2Py-SFX 的 26.07%／21.60% 提高到 28.54%／24.17%。[^1][^5][^3][^4]

| 分子与非共价作用 | 材料角色与测试配方 | 代表光谱或器件结果 | 阅读注意事项 | 来源 |
|---|---|---|---|---|
| 3BON（硼氧 Lewis 对） | 深蓝终端，SiTrzCz2 1–20 wt% 及敏化 | 1 wt% 敏化 EL 441／19 nm，1,000 cd/m² EQE 13.7% | 本地为 71 页接受稿，按接受稿电子页回查 | [^1][^5] |
| BN-2Pm 对 BN-5Pm（嘧啶氢键） | 发光客体，位点异构对照 | 2 wt% BN-2Pm 峰值 EQE 36.5%；8 wt% BN-5Pm 14.6% | 最优掺量不同，不宜当作固定浓度差值 | [^3] |
| 2Py-SFX 对 4Py-SFX（嘧啶氢键） | 蓝光主体（EL 均 474 nm，预印本） | 峰值／1,000 cd/m² EQE：26.07%／21.60% 对 28.54%／24.17% | 可与[[li-preprint-btc-hosts|异构主体对照]]在同亮度下比较 | [^4] |
| CzBN + H₂O（THF 滴定水配位） | 稀 THF 溶液含水配位与第二溶剂化层 | 约 370–375 nm 含水物种延迟带；排水恢复 ~475 nm 带 | 溶液动态平衡，避免误判为本征双发射或杂质 | [^2][^6] |

## 极性溶剂中痕量水配位引发的双波段延迟信号

[[water-2026-czbn-complexation|THF 中水对 CzBN 配位平衡的研究]]通过加水滴定、时间分辨光谱与理论建模指出，CzBN 与三个水分子形成的配合物在 370–375 nm 处呈现短波延迟发光；当外围存在第二溶剂化层水分子时，体系在激发态发生排水过程并重新回到约 475 nm 的游离 CzBN 延迟发光带。这一结果说明，在四氢呋喃等易吸湿醚类溶剂中测量多重共振分子的瞬态光谱时，必须严格控制溶剂干燥度，避免把激发态脱水和含水配合物发光误归为孤立分子的反 Kasha 高位态发射。[^2][^6]

::: wiki-related
- [[cao-2025-3bon-aam|3BON 的硼氧 Lewis 对与深蓝浓度系列]]
- [[water-2026-czbn-complexation|THF 中水对 CzBN 配位平衡与时间分辨发光的影响]]
- [[zhang-2025-bn-pm-hydrogen-bond|BN-2Pm 与 BN-5Pm 的分子内氢键和器件对照]]
- [[xia-preprint-sfx-pyrimidine-host|螺氧杂蒽嘧啶主体与蓝光器件工作点]]
- [[li-preprint-btc-hosts|苯并噻吩咔唑异构主体与 ν-DABNA 器件]]
:::

::: wiki-sources
[^1]: 3BON 的硼氧 Lewis 对与深蓝浓度系列，[电子页 12，接受稿 Table 1：3BON 稀甲苯与 SiTrzCz2 薄膜光物理](../raw/imports/papers/cao-2025-3bon-aam.pdf#page=12)。
[^2]: THF 中水对 CzBN 配位平衡与时间分辨发光的影响，[电子页 6，总结：三水配位物种与 370–375 nm 延迟发光](../raw/imports/papers/water-2026-czbn-complexation.pdf#page=6)。
[^3]: BN-2Pm 与 BN-5Pm 的分子内氢键和器件对照，[电子页 5，Table 2：不同掺量下的器件峰值效率](../raw/imports/papers/zhang-2025-bn-pm-hydrogen-bond.pdf#page=5)。
[^4]: 螺氧杂蒽嘧啶主体与蓝光器件工作点，[电子页 11，Table 2：2Py-SFX 与 4Py-SFX 蓝光器件工作点](../raw/imports/papers/xia-preprint-sfx-pyrimidine-host.pdf#page=11)。
[^5]: 3BON 的硼氧 Lewis 对与深蓝浓度系列，[电子页 16，接受稿 Table 2：1–20 wt% 直接器件与 TDBA-PAS 敏化器件](../raw/imports/papers/cao-2025-3bon-aam.pdf#page=16)。
[^6]: THF 中水对 CzBN 配位平衡与时间分辨发光的影响，[电子页 5，Fig. 5：第二溶剂化层激发态排水回到 ~475 nm 路径](../raw/imports/papers/water-2026-czbn-complexation.pdf#page=5)。
:::
