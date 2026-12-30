---
page_id: liu-2026-teczbn-sulfur-isomers.md
title: 硫桥 TECzBN 异构体的自旋耦合、薄膜和 OLED
description: 对照三种噻蒽外围硫桥异构体的计算、溶液与膜发射、器件效率和实测寿命。
aliases:
- Weihao Liu
- 3,4-TECzBN
- 2,3-TECzBN
- 1,2-TECzBN
- sulfur isomerization
keywords:
- 噻蒽
- 硫桥
- 位置异构
- MR-TADF
- SOC
- pPhBCzPh
- LT50
kind: entry
legacy_kind: paper
---

# 硫桥 TECzBN 异构体的自旋耦合、薄膜和 OLED


Liu 等在同一 B,N 多重共振骨架外围改变含双硫桥噻蒽片段的连接位置。3,4-TECzBN 的 3 wt% 膜 k_RISC 为 4.80 × 10⁵ s⁻¹，在三者中具有最大的计算 S₁–T₂ SOCME。2,3-TECzBN 的稀甲苯半峰全宽最窄（24 nm），器件中则最宽（46 nm），同一器件测试系列中其峰值 EQE 最高（30.4%）。[^calc][^sol][^oled]

## 异构位置、构象与计算态

三种分子在优化的 S₀ 与 S₁ 都保留折叠构型。噻蒽两苯环的夹角顺序为 124.6°、132.2°、130.7°，S₀–S₁ RMSD 为 0.0948、0.0830、0.0836 Å，计算重组能为 0.174、0.141、0.137 eV。2,3-TECzBN 的构型 RMSD 和最大单模式 Huang–Rhys 因子较低，1,2-TECzBN 的总重组能最低。三种分子的 SCS-CC2 ΔE_ST 为 0.12／0.11／0.11 eV，另与 77 K 荧磷光的实验估计分列。[^structure][^calc][^sol]

| 异构体 | 计算 S₁／T₁／T₂（eV） | S₁–T₁ SOCME | S₁–T₂ SOCME |
| --- | --- | ---: | ---: |
| 3,4-TECzBN | 3.00／2.88／3.28 | 0.50 cm⁻¹ | 1.56 cm⁻¹ |
| 2,3-TECzBN | 3.02／2.91／3.28 | 0.05 cm⁻¹ | 0.67 cm⁻¹ |
| 1,2-TECzBN | 3.03／2.92／3.34 | 0.14 cm⁻¹ | 0.32 cm⁻¹ |

作者用 NTO 区分三个异构体 T₂ 态的硫片段贡献。3,4 与 2,3 的 T₂ 主要向噻蒽及邻近咔唑分布，1,2 的 T₂ 较多留在 MR 核。图示的态组成与矩阵元共同构成作者关于中间三重态作用的解释，膜动力学另按实验数据登记。[^calc][^soc]

## 稀甲苯和 3 wt% 发光膜

| 异构体 | 10⁻⁵ M 甲苯 PL 峰／FWHM | 77 K 光谱 ΔE_ST | pPhBCzPh 3 wt% 膜 PL 峰／FWHM | 膜 PLQY | 瞬时／延迟发光寿命 |
| --- | --- | ---: | --- | ---: | --- |
| 3,4-TECzBN | 491／27 nm | 0.12 eV | 495／30 nm | 91% | 3.5 ns／12.2 μs |
| 2,3-TECzBN | 485／24 nm | 0.14 eV | 493／35 nm | 94% | 5.2 ns／12.2 μs |
| 1,2-TECzBN | 493／30 nm | 0.05 eV | 499／32 nm | 75% | 5.7 ns／23.5 μs |

瞬态和 PLQY 为蒸镀的 30 nm 膜，PLQY 用 330 nm 激发、氮气下积分球测试。2,3-TECzBN 的 B···B 径向分布模拟显示更近的分子间接触，作者用这一现象讨论相对溶液的展宽。3,4-TECzBN 的延迟荧光量子产率为 75.8%。3,4／2,3 两膜的 k_RISC 为 4.80 × 10⁵／2.30 × 10⁵ s⁻¹。正文印 1,2-TECzBN 为 0.96 × 10⁴ s⁻¹，却同时将 3,4 值描述为约五倍。原印数值对应 50 倍，缺 Table S2，指数保持待核。[^sol][^curves][^method]

## 蒸镀器件与初始亮度

发光层为 30 nm pPhBCzPh，以客体 3 wt% 的主表器件比较。层序为 ITO／HAT-CN（5 nm）／TAPC（30 nm）／TCTA（10 nm）／mCP（10 nm）／发光层／PPF（10 nm）／TmPyPB（40 nm）／LiF（1 nm）／Al（150 nm）。正文另说明测试过 2、5、8 wt%，精确数据指向补充表 S3。[^stack][^oled]

| 异构体 | 1 cd/m² 电压 | EL 峰／FWHM | CIE (x, y) | 峰值／100／1,000 cd/m² EQE | LT50（h） |
| --- | ---: | --- | --- | --- | ---: |
| 3,4-TECzBN | 3.1 V | 498／34 nm | (0.12, 0.54) | 27.2%／23.7%／18.6% | 31.6 |
| 2,3-TECzBN | 2.9 V | 495／46 nm | (0.13, 0.55) | 30.4%／27.7%／20.8% | 34.0 |
| 1,2-TECzBN | 3.1 V | 499／35 nm | (0.11, 0.57) | 25.4%／22.4%／15.4% | 23.8 |

EL 峰、谱宽和色坐标的测量条件为 1 mA/cm²。器件寿命由 1,000 cd/m² 实际起测，在恒电流密度下衰减到一半亮度，正文未给该测试的具体驱动电流。三组寿命保留原单位小时。[^oled]

## 与其他重原子研究的关系

[[ge-2026-qao-heavy-atom-sites|Ge 的 QAO 重原子位点计算]]便于比较发光核内、外围以及空间近邻如何改变 SOC。Ge 的代表值为 S₁–T₁ 指标，本文机制还对照 S₁–T₂，态对与骨架应同时保留。[[chen-2025-dbsebn|二苯并硒吩的三重态转换研究]]是本文引用的含硒先例。[[wang-2025-dtbuczb-host-guest|DtBuCzB 的主客体激基复合物]]显示，固定发射体改用含重原子主体也可改变 RISC，证据对应主客体组装。[^calc][^soc][^refs]

## 来源信息

Weihao Liu 等，*Advanced Optical Materials* 14(28)，e71406（2026）。[期刊正式版](https://doi.org/10.1002/adom.71406)。本地电子页 1–9 对应期刊正文。补充文件 adom71406-sup-0001-SuppMat.docx 下载返回 403，正文之外的精确动力学和其他掺杂浓度的器件指标仍待核对。

[^structure]: [电子页 2，Fig. 1 和分子设计](/moegirl-demo/raw-assets/papers/liu-2026-teczbn-sulfur-isomers.pdf#page=2)。
[^calc]: [电子页 3，Fig. 2 与理论参数](/moegirl-demo/raw-assets/papers/liu-2026-teczbn-sulfur-isomers.pdf#page=3)。
[^soc]: [电子页 4，S₁–T₁ SOC](/moegirl-demo/raw-assets/papers/liu-2026-teczbn-sulfur-isomers.pdf#page=4)、[电子页 5，S₁–T₂ SOC 与膜动力学](/moegirl-demo/raw-assets/papers/liu-2026-teczbn-sulfur-isomers.pdf#page=5)。
[^sol]: [电子页 5，Table 1、溶液与薄膜数据](/moegirl-demo/raw-assets/papers/liu-2026-teczbn-sulfur-isomers.pdf#page=5)。
[^curves]: [电子页 6，Fig. 4 膜光谱、瞬态及径向分布](/moegirl-demo/raw-assets/papers/liu-2026-teczbn-sulfur-isomers.pdf#page=6)。
[^stack]: [电子页 6，蒸镀层序](/moegirl-demo/raw-assets/papers/liu-2026-teczbn-sulfur-isomers.pdf#page=6)。
[^oled]: [电子页 7，Fig. 5、Table 2 与 LT50](/moegirl-demo/raw-assets/papers/liu-2026-teczbn-sulfur-isomers.pdf#page=7)。
[^method]: [电子页 8，测试条件与仪器](/moegirl-demo/raw-assets/papers/liu-2026-teczbn-sulfur-isomers.pdf#page=8)。
[^refs]: [电子页 9，参考文献](/moegirl-demo/raw-assets/papers/liu-2026-teczbn-sulfur-isomers.pdf#page=9)。
