---
page_id: li-2026-btc-bfc-blue.md
kind: entry
title: BTC-BN 与 BFC-BN 的硫／氧刚性稠环给体及蓝光 OLED
description: 比较硫杂和氧杂给体的溶液、mBCP 薄膜、独立的理论能隙和直接 OLED，标注动力学及器件表文异文。
aliases:
- Deli Li 2026
- BTC-BN
- BFC-BN
- 10.1039/d5sc10091g
keywords:
- 苯并噻吩咔唑
- 苯并呋喃咔唑
- 轻重原子对照
- 蓝光 OLED
- mBCP
- SRCT
- LRCT
legacy_kind: paper
---

# BTC-BN 与 BFC-BN 的硫／氧刚性稠环给体及蓝光 OLED


Li 等以苯并噻吩咔唑和苯并呋喃咔唑作为稠环给体，得到 BTC-BN 和 BFC-BN，两者均有硼对位的叔丁基二苯胺单元。BTC-BN 和 BFC-BN 在稀甲苯的 PL 峰为 469、472 nm，mBCP／3 wt% 薄膜的 k_RISC 为 5.5、5.0 × 10⁴ s⁻¹。二元直接器件的峰值 EQE 为 30.9% 和 27.7%。[^design][^pl][^el]

## 位点、跃迁组态与计算方法

主图的轨道分布随叔丁基二苯胺引入呈现长程成分，窄带发光仍与核心的短程分布相关。PBE0/6-31G**／甲苯 PCM 的 SI Table S2 给 BTC-BN 和 BFC-BN 的 S₁ 分别为 2.9761、2.9843 eV，振子强度分别为 0.3128、0.3902。BTC-BN 的主要 S₁ 组态是 HOMO→LUMO（82.9%），BFC-BN 为 HOMO−1→LUMO（88.0%）。主文将后者写作 S₀→T₁，按 Table S2 归到 S₁。Fig. 2 的两个 TD-DFT S₁−T₁ 约为 0.44 eV，另一个 SCS-CC2/cc-PVDZ 计算给 0.16、0.15 eV。[^theory][^si-theory]

| 发光体 | Fig. 2 的计算 S₁–T₁ / S₁–T₂ / S₁–T₃ / S₁–T₄ SOC（cm⁻¹） | Fig. 3 的总重组能（eV） | 最大贡献模式及 Huang–Rhys 因子 |
|---|---|---:|---|
| BTC-BN | 0.34 / 0.14 / 0.87 / 1.30 | 0.890 | 12.57 cm⁻¹ / 147.87 |
| BFC-BN | 0.07 / 0.04 / 0.20 / 0.17 | 0.877 | 9.52 cm⁻¹ / 136.69 |

主文讨论硫孤对电子对 S₁ 与各组三重态耦合的作用，以及 T₂、T₃ 等可能提供的通道。所列 SOC 为计算值，实际薄膜的 RISC 来自瞬态拟合。Fig. 3 两种分子的最大 Huang–Rhys 贡献都出现在低波数弯曲模式。BFC-BN 图中 λ₁ 和 λ₂ 数值相加为 0.881 eV，图中及正文的总量写 0.877 eV。SI Table S4 的 BFC-BN PBE0 行中，两个态能及 S₁ 振子强度与 Table S2 的 BTC-BN 行相同，对照使用专门的 Table S2 和主图。[^theory][^vib][^si-theory]

## 溶液／薄膜光物理

| 发光体 | 稀甲苯吸收／PL／FWHM（nm） | 77 K 甲苯 S₁／T₁／ΔE_ST（eV） | 薄膜 PL／FWHM（nm） | 薄膜 PLQY | τPF／τDF（ns／μs） |
|---|---:|---:|---:|---:|---:|
| BTC-BN | 453 / 469 / 23 | 2.77 / 2.57 / 0.20 | 475 / 28 | 96.8% | 3.8 / 50.3 |
| BFC-BN | 458 / 472 / 22 | 2.74 / 2.57 / 0.17 | 478 / 28 | 94.6% | 4.7 / 88.7 |

稀甲苯的物质的量浓度为 10⁻⁵ M，常温数据为 298 K。S₁、T₁ 取脱气冻甲苯荧光与磷光的起始边。薄膜主体是 1,3-di(9H-[3,9′-bicarbazol]-9-yl)benzene（mBCP），发光体均为 3 wt%。SI Table S6 给瞬时／延迟荧光量子产率，BTC-BN 为 34.1%／62.7%，BFC-BN 为 21.2%／73.4%。BFC-BN 的瞬时寿命正文另写 5.9 ns。三重态非辐射速率的对应顺序在正文与两表相反，按两表为 BTC-BN 9.7×10² s⁻¹、BFC-BN 7.7×10² s⁻¹。Table 1 中延迟寿命单位排版含上标 −1，SI Table S6 和 Fig. 4 均支持 μs。[^pl][^vib][^si-film]

## 真空蒸镀直接器件

层序为 ITO／HATCN 10／TAPC 30／mBCP:发光体 3 wt%（20）／TmPyPB 40／LiF 1／Al 150，厚度单位 nm。器件开启电压定义在 1 cd/m²，CIE 在 8 V 测量。[^pl][^el]

| 发光体 | V_on（V） | EL 峰／FWHM（nm） | CIE (x, y) | 峰值 EQE | 最大亮度（cd/m²） | 最大 CE／PE（cd/A／lm/W） |
|---|---:|---:|---|---:|---:|---:|
| BTC-BN | 4.0 | 476 / 31 | (0.11, 0.22) | 30.9% | 8,996 | 42.9 / 34.6 |
| BFC-BN | 4.0 | 478 / 29 | (0.11, 0.25) | 27.7% | 7,720 | 41.6 / 31.8 |

Table 2 的 CE 和 PE 分列，正文把 PE 栏的 34.6 和 31.8 误写作最大 CE。Fig. 5d 为 EQE 随电流密度曲线，表未给指定亮度的 EQE 或运行寿命。[^pl][^el][^si-el]

## 与其他论文的关系

- 本文参考文献 23 是同组 [[li-2023-btc-bncz|BTC-BNCz]] 研究。该工作用不同的苯并噻吩咔唑连接方式及 PhCzBCz 主体，本篇以硫／氧对照和 mBCP 主体补充蓝光设计。BTC-BN 与 BTC-BNCz 的分子名称和配方各自独立。[^design][^references]
- 参考文献 20 是 [[chen-2025-tczbt-regioisomers|Chen 等的 tCzBT、tDPABT 硫位点异构]]。其位点比较与本篇 S／O 配对的设计变量不同，可回到各自 SOC 和直接器件表。[^design][^references]
- 后续 [[wang-2026-bs-bond|硼–硫键多重共振体系]]列出本篇 DOI，方便从不同硫原子参与方式查原始设计。[^incoming]

## 来源信息

Deli Li、Simin Jiang、Qingchao Liu 等，Chemical Science 17（2026），7056–7063。目录原件是同 DOI 的在线先发版，主文与正式卷期版逐页核对。以下按本地电子页。[正式论文 DOI](https://doi.org/10.1039/d5sc10091g) · [本地原文](/moegirl-demo/raw-assets/papers/li-2026-btc-bfc-blue.pdf#page=1) · [本地 SI](/moegirl-demo/raw-assets/papers/li-2026-btc-bfc-blue-si.pdf#page=1) · [PMC 正式卷期版](https://pmc.ncbi.nlm.nih.gov/articles/PMC12903768/) · [PMC 开放 SI](https://pmc-oa-opendata.s3.amazonaws.com/PMC12903768.2/SC-017-D5SC10091G-s001.pdf)。

[^design]: [电子页 2，Fig. 1 及结构前作](/moegirl-demo/raw-assets/papers/li-2026-btc-bfc-blue.pdf#page=2)。
[^theory]: [电子页 3，计算层级、SCS-CC2 及 SOC 正文](/moegirl-demo/raw-assets/papers/li-2026-btc-bfc-blue.pdf#page=3) · [电子页 4，Fig. 2](/moegirl-demo/raw-assets/papers/li-2026-btc-bfc-blue.pdf#page=4)。
[^si-theory]: [SI 电子页 9，Table S1](/moegirl-demo/raw-assets/papers/li-2026-btc-bfc-blue-si.pdf#page=9) · [SI 电子页 10，Tables S2/S3](/moegirl-demo/raw-assets/papers/li-2026-btc-bfc-blue-si.pdf#page=10) · [SI 电子页 11，Table S4](/moegirl-demo/raw-assets/papers/li-2026-btc-bfc-blue-si.pdf#page=11)。
[^vib]: [电子页 5，Fig. 3、薄膜数据和正文异文](/moegirl-demo/raw-assets/papers/li-2026-btc-bfc-blue.pdf#page=5)。
[^pl]: [电子页 6，Table 1 和 Fig. 5](/moegirl-demo/raw-assets/papers/li-2026-btc-bfc-blue.pdf#page=6)。
[^si-film]: [SI 电子页 12，77 K 光谱](/moegirl-demo/raw-assets/papers/li-2026-btc-bfc-blue-si.pdf#page=12) · [SI 电子页 14，Table S6 与 Fig. S11](/moegirl-demo/raw-assets/papers/li-2026-btc-bfc-blue-si.pdf#page=14)。
[^el]: [电子页 7，Table 2 和 CE 异文](/moegirl-demo/raw-assets/papers/li-2026-btc-bfc-blue.pdf#page=7)。
[^si-el]: [SI 电子页 16，Fig. S13 的 CE 和 PE 曲线](/moegirl-demo/raw-assets/papers/li-2026-btc-bfc-blue-si.pdf#page=16)。
[^references]: [电子页 8，参考文献 20、23](/moegirl-demo/raw-assets/papers/li-2026-btc-bfc-blue.pdf#page=8) · [BTC-BNCz 电子页 3，薄膜数据](/moegirl-demo/raw-assets/papers/li-2023-btc-bncz.pdf#page=3) · [tCzBT 等 电子页 5，SOC 图](/moegirl-demo/raw-assets/papers/chen-2025-tczbt-regioisomers.pdf#page=5)。
[^incoming]: [Wang 等，电子页 10，引文 DOI](/moegirl-demo/raw-assets/papers/wang-2026-bs-bond.pdf#page=10)。
