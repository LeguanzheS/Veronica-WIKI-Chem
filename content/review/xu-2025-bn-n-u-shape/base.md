---
page_id: xu-2025-bn-n-u-shape.md
kind: entry
title: Xu 2025 · U 形萘桥 BNCz 发光体与溶液加工 OLED
description: 以 1,8-萘桥折叠 BNCz 发光体，对照三嗪、苯咔唑及第二个 BNCz 侧臂，追踪固态形貌、RISC 和溶液加工器件。
aliases:
- BN-N-TTz
- BN-N-PCz
- BN-N-BN
- U-shaped BNCz
keywords:
- MR-TADF
- 溶液加工
- 萘桥
- RISC
- 晶体
- 类激基缔合态
legacy_kind: paper
---

# Xu 2025 · U 形萘桥 BNCz 发光体与溶液加工 OLED



Shipan Xu、Wenping Liu、An Yan、Xuyang Du、Yuanhui Sun 等，*Chemical Science* **16** (2025), 19956–19966，DOI `10.1039/d5sc04507j`。旧库编号 0462，主文原件有 11 个电子页。[^identity]

## 萘桥折叠与分子间堆积

研究以 BNCz 为 MR 发光核心，在 1,8-萘桥另一侧安排三嗪、苯咔唑或第二个 BNCz，得到 BN-N-TTz、BN-N-PCz、BN-N-BN。Scheme 1–2 显示连接位点，目标结构由 Suzuki 偶联获得，补充资料保有路线与鉴定谱。原文报告二氯甲烷、THF 和氯苯中溶解性较母体改善，未列定量溶解度。[^route][^solution][^si-process][^si-nmr]

BN-N-TTz 与 BN-N-PCz 的晶体在 Fig. 1 分别显示错层与被侧臂隔离的接触。主文给出萘桥两侧的二面角 53.2°/61.3°、54.4°/61.4°，以及两种结构相邻桥连苯环质心距离 3.36／3.54 Å。Fig. 1 另标分子间堆积接触 3.19／3.36 Å。BN-N-TTz 的指定接触 d(P/N1)/d(P/N2) 为 5.81/4.88 Å，BN-N-PCz 的 B···N 为 4.71 Å。BN-N-BN 未得到可分析的高质量单晶；其分子构型来自计算。[^solution][^crystal][^theory]

完整 [出版商晶体 CIF](/moegirl-demo/raw-assets/papers/xu-2025-bn-n-u-shape-crystal.cif) 含两个原生数据块。 `data_xsp_63_0m` 对应 CCDC 2485143（BN-N-TTz），`data_cu_20240108_xsp_0m` 对应 CCDC 2485149（BN-N-PCz）。两块的 `_cell_measurement_temperature` 和 `_diffrn_ambient_temperature` 都是 150.00 K，分别在原文件第 85/129 行及 1637/1681 行。分子匹配可由两块的元素配方及 Fig. 1 中三嗪/苯咔唑氮数交叉辨识。[^crystal][^references]

## 溶液、掺杂膜与激发态

| 材料 | 甲苯 PL / FWHM（nm） | 77 K ΔE（eV） | 1 wt% CBP PL / FWHM（nm） | 膜 PLQY | τDF | kRISC |
|---|---:|---:|---:|---:|---:|---:|
| BN-N-TTz | 495 / 25 | 0.15 | 493 / 27 | 91% | 88.0 μs | 9.5×10⁴ s⁻¹ |
| BN-N-PCz | 493 / 25 | 0.17 | 492 / 28 | 87% | 108.1 μs | 7.7×10⁴ s⁻¹ |
| BN-N-BN | 537 / 59 | 0.14（S₁）、0.03（Sₑₓ꜀） | 533 / 66，500 肩峰 | 93% | 46.8 μs | 31.7×10⁴ s⁻¹ |

BN-N-BN 同时保留约 500 nm 的 BNCz 核单体态发光和约 533 nm 的类激基缔合态主峰，双核面对面构型的解释由作者提出。Fig. 4 的 NTO 分析把主要激发局域在 BNCz、部分电子延伸到萘桥，文中认为三嗪或苯咔唑侧臂与 BNCz 之间没有显著的空间电荷转移。SI Table S1 的计算 SOC S₁–T₁ 为 0.13/0.15/0.18 cm⁻¹，S₁–T₂ 为 0.07/0.05/0.09 cm⁻¹，旧 BNCz 的 0.03 cm⁻¹ 是转引。Table 2 的速率来自寿命与量子产率模型。Fig. 6 同样转引 BNCz 的约 102 μs／1.4×10⁴ s⁻¹。[^solution][^theory][^difference][^film][^si-kinetics][^si-soc]

原文同页对 BN-N-BN 的 533 nm 分量给出 41.9 ns（表 2 及正文前一处）和 49 ns（正文后文），保留两种报道，500 nm 分量为 5.1 ns。正文还把该化合物的 75 nm 斯托克斯位移括注为 0.11 eV，两个峰的光子能差与这个括注不一致。[^theory][^film]

## 溶液加工的 OLED

ITO / PEDOT:PSS (30 nm) / PVK (35 nm) / CBP:客体 1 wt% (30 nm) / TmPyPb (40 nm) / LiF (1 nm) / Al (100 nm)。PEDOT:PSS、PVK 和 EML 采用旋涂，后三层真空沉积。Fig. S12 的 3×3 μm AFM 表面 RMS 按 TTz、PCz、BN 次序为 0.42、1.24、0.96 nm。[^device-process][^device][^si-process][^si-afm]

| 客体 | EL / FWHM（nm） | CIE (x, y) | EQEmax / 100 cd/m² | Von（V） | Lmax（cd/m²） |
|---|---:|---|---:|---:|---:|
| BN-N-TTz | 490 / 28 | (0.09, 0.41) | 25.2 / 19.3% | 4.8 | 5274 |
| BN-N-PCz | 490 / 28 | (0.09, 0.41) | 19.5 / 16.4% | 5.0 | 5243 |
| BN-N-BN | 530 / 77 | (0.27, 0.61) | 27.6 / 21.6% | 4.4 | 6606 |

器件主表采用主文 Table 3，开启阈值 1 cd/m²。SI Table S2 中本工作三行没有列材料名，按顺序对应的后两行分别为 491 nm／19.4% 和 532 nm／27.6%，三个差异值已保留各自出处。比较 Table S2 的外部论文时以原始研究及其配方为准。[^device][^si-benchmark]

## 同库关联

- [[wang-2023-bn-cz-bn|Wang 2023 · BN-36Cz-BN 与 BN-27Cz-BN]] 是本文引用的母体及溶液加工前作。原文的 DMIC-TRZ 发光层、双 BNCz 连接方式和浓度系列有独立证据。[^route][^film][^references]
- [[ikeda-2020-oab|Ikeda 2020 · OAB]] 与 [[cai-2023-bn-r|Cai 2023 · BN-R]] 分别提供引言中的可溶液加工绿光和红光基准。BN-R 的直接和敏化器件与本文不同。[^route][^references]
- [[cai-2024-py-pm-bn|Cai 2024 · 氮嵌入]] 是主文引用的另一条 MR 调色路线，适合对照萘桥外围折叠、杂环嵌入和其各自的发光动力学。[^identity][^references]

## 来源信息

[^identity]: [主文电子页 1](/moegirl-demo/raw-assets/papers/xu-2025-bn-n-u-shape.pdf#page=1)，DOI 和摘要。[出版社](https://doi.org/10.1039/d5sc04507j)
[^route]: [主文电子页 2](/moegirl-demo/raw-assets/papers/xu-2025-bn-n-u-shape.pdf#page=2)，Scheme 1。
[^solution]: [主文电子页 3](/moegirl-demo/raw-assets/papers/xu-2025-bn-n-u-shape.pdf#page=3)，Table 1、Scheme 2、晶体叙述。
[^crystal]: [主文电子页 4](/moegirl-demo/raw-assets/papers/xu-2025-bn-n-u-shape.pdf#page=4)，Fig. 1。
[^theory]: [主文电子页 6](/moegirl-demo/raw-assets/papers/xu-2025-bn-n-u-shape.pdf#page=6)，Fig. 4、NTO 及 Stokes 位移。
[^difference]: [主文电子页 7](/moegirl-demo/raw-assets/papers/xu-2025-bn-n-u-shape.pdf#page=7)，Fig. 5 及激发态归属。
[^film]: [主文电子页 8](/moegirl-demo/raw-assets/papers/xu-2025-bn-n-u-shape.pdf#page=8)，Table 2 与 Fig. 6。
[^device-process]: [主文电子页 9](/moegirl-demo/raw-assets/papers/xu-2025-bn-n-u-shape.pdf#page=9)，Fig. 7。
[^device]: [主文电子页 10](/moegirl-demo/raw-assets/papers/xu-2025-bn-n-u-shape.pdf#page=10)，Table 3 与数据可用性。
[^references]: [主文电子页 11](/moegirl-demo/raw-assets/papers/xu-2025-bn-n-u-shape.pdf#page=11)，References 23、25–27、39。
[^si-process]: [SI 电子页 5](/moegirl-demo/raw-assets/papers/xu-2025-bn-n-u-shape-si.pdf#page=5)，器件制备及 Scheme S1。
[^si-kinetics]: [SI 电子页 3](/moegirl-demo/raw-assets/papers/xu-2025-bn-n-u-shape-si.pdf#page=3)，拟合公式，Eq. S8 续电子页 4。
[^si-soc]: [SI 电子页 17](/moegirl-demo/raw-assets/papers/xu-2025-bn-n-u-shape-si.pdf#page=17)，Table S1 与 Figs. S9–S10。
[^si-afm]: [SI 电子页 18](/moegirl-demo/raw-assets/papers/xu-2025-bn-n-u-shape-si.pdf#page=18)，Fig. S12。
[^si-benchmark]: [SI 电子页 18](/moegirl-demo/raw-assets/papers/xu-2025-bn-n-u-shape-si.pdf#page=18)，Table S2，续电子页 19。
[^si-nmr]: [SI 电子页 13](/moegirl-demo/raw-assets/papers/xu-2025-bn-n-u-shape-si.pdf#page=13)，NMR。[SI 电子页 14](/moegirl-demo/raw-assets/papers/xu-2025-bn-n-u-shape-si.pdf#page=14)，HRMS。
