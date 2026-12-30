---
page_id: li-2026-methyl-bn.md
kind: entry
title: DABNA-NP 邻位甲基锁定与 1M-BN–4M-BN 深蓝 OLED
description: 对照单邻位和双邻位甲基、单晶堆积、低频振动与四材料的 20 组浓度依赖器件。
aliases:
- Gaoyu Li 2026
- 1M-BN
- 2M-BN
- 3M-BN
- 4M-BN
- DABNA-NP
- methyl-induced ring-locking
keywords:
- DABNA
- 邻位甲基锁定
- 深蓝
- 浓度效应
- 抗聚集
- mCBP
- 低频振动
legacy_kind: paper
---

# DABNA-NP 邻位甲基锁定与 1M-BN–4M-BN 深蓝 OLED


以 DABNA-NP 为母体，比较外围苯的单邻位甲基 1M-BN 与双邻位甲基设计 2M-BN、3M-BN 和 4M-BN。2M-BN 在 1–15 wt% mCBP 直接 OLED 中的峰值 EQE 为 23.3–26.9%，CIE y 为 0.040–0.046。最高峰值 EQE 对应 5 wt%，该器件在 1000 cd/m² 的 EQE 为 3.46%。[^id][^figdesign][^devices]

## 位置异构与振动限制

Figure 2 确认甲基外围结构和单晶堆积，CCDC 2525523／2525524／2525526／2525527 对应 1M 到 4M。1M-BN 的选定单晶面对面近邻距离为 3.575 Å；后三者的选定距离为 5.864、6.092、5.946 Å。主文正文用 70.7°–87.3° 概括扭转角；Figure 2 的 3M-BN 左侧明确标注 88.0°。晶体几何与 mCBP 膜是不同的样品条件。[^sol][^crystal][^met]

| 材料 | 晶体分子面对面距离 (Å) | 计算 S₀/S₁ RMSD (Å) | 计算总重组能 (cm⁻¹) | 1 wt% mCBP 膜 FWHM (nm) | 15 wt% mCBP 膜 FWHM (nm) |
| --- | --- | --- | --- | --- | --- |
| 1M-BN | 3.575 | 0.199 | 921 | 36 | 36 |
| 2M-BN | 5.864 | 0.096 | 734 | 25 | 23 |
| 3M-BN | 6.092 | 0.107 | 747 | 24 | 24 |
| 4M-BN | 5.946 | 0.137 | 770 | 23 | 22 |

理论能级、SOC 与振子强度采用 SI 给出的各自方法。1M 到 4M 的 S₁–T₁ 理论能差为 0.11／0.11／0.11／0.12 eV；S₁/T₂ 的理论 SOC 为 0.586／0.349／0.341／0.283 cm⁻¹。作者将较小 RMSD、较低总重组能和部分低频 Huang–Rhys 因子的变化与双邻位限制苯环转动联系起来；观察到的 kRISC 随甲基数并非递增。[^theory][^calcmet][^nto][^morph]

SI Table S1 给 CV HOMO／估算 LUMO 为 −5.24／−2.54、−5.27／−2.53、−5.25／−2.53、−5.23／−2.52 eV。TGA 5% 失重温度依次为 354.4、327.5、374.6、346.5 °C，正文在室温至 240 °C 未观测到玻璃化转变。[^sol][^tga]

## 溶液及掺杂膜

甲苯为约 10⁻⁵ mol/L。膜数据对应真空沉积的 1 wt% 客体／mCBP。PLQY 是绝对值，速率按 SI 衰减模型估算。表内常规寿命与 ΔEₛₜ 采用主文 Table 1 的原数值。[^sol][^crystal][^photo][^mrate]

| 材料 | 甲苯吸收／PL／FWHM (nm) | 甲苯 ΔEₛₜ (eV) | 甲苯 PLQY (%) | 膜 PL／FWHM (nm) | 膜 PLQY (%) | 膜 τp／τd (ns／μs) | 膜 kᵣ (×10⁷ s⁻¹) | 膜 kₙᵣ (×10⁶ s⁻¹) | 膜 kISC (×10⁸ s⁻¹) | 膜 kRISC (×10⁵ s⁻¹) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1M-BN | 421 / 442 / 30 | 0.14 | 77 | 444 / 36 | 92 | 6.42 / 16.3 | 4.0 | 3.5 | 1.1 | 2.2 |
| 2M-BN | 429 / 442 / 22 | 0.14 | 88 | 446 / 25 | 95 | 5.28 / 13.9 | 6.0 | 3.2 | 1.3 | 2.2 |
| 3M-BN | 430 / 445 / 21 | 0.14 | 88 | 447 / 24 | 99 | 6.45 / 18.7 | 6.2 | 0.63 | 0.92 | 1.3 |
| 4M-BN | 432 / 446 / 21 | 0.15 | 93 | 451 / 23 | 98 | 4.98 / 15.3 | 10.5 | 2.2 | 0.93 | 1.2 |

在 1／5／10／15 wt% mCBP，研究重新制备 DABNA-NP 作为浓度对照，附件 Table S2 给出全部 PLQY 与 FWHM。四个甲基化体在 Figure 3d 也有逐浓度曲线；主文 Figure 3b 仅为 1 与 15 wt% 的 FWHM 标印数值，其余档位按曲线查看。[^photo][^refnp]

| DABNA-NP 掺量 (wt%) | PLQY (%) | FWHM (nm) |
| --- | --- | --- |
| 1 | 94 | 32 |
| 5 | 85 | 37 |
| 10 | 80 | 60 |
| 15 | 51 | 62 |

空气／真空对照中，Figure S24 四组实际是按波长绘制的稳态 PL，其图注误写温变瞬态。Figure S25 才给 100／200／300 K 的 μs 衰减；可见温度改变延迟曲线，不同材料与时间窗口的趋势并非都随温度单调增强。双阶段衰减与气氛、温度对照共同用于作者的 TADF 判断。[^crystal][^trpl]

## 二十组直接 OLED

器件 EML 均为 mCBP:客体 (30 nm)，每种材料测 1、3、5、10、15 wt%。主文正文写 ITO／HATCN (5)／TAPC (40)／TCTA (10)／mCBP (5)／EML (30)／PPF (6)／TmPyPB (40)／LiF (1)／Al (130)，厚度为 nm。Figure 5a 的 HBL／ETL 则标 5／35 nm。ETL 结构图标示 TmPyPB，正文层序也使用此缩写，正文功能句另写 TPBi。两处层厚版本保留来源。[^stack][^devices][^met]

下表用 Table 2 原报。Vₒₙ 对应 1 cd/m²。该表脚注将 EL 峰、FWHM 及 CIE 记为 1000 cd/m²；Figure 5b 明记光谱采于 100 cd/m²。2M-BN 和 4M-BN 的 15 wt% 行在 Table 2 未给 1000 cd/m² 的 EQE，留空。[^stack][^devices]

| 材料 | 掺量 (wt%) | Vₒₙ (V) | EL (nm) | FWHM (nm) | CEmax (cd/A) | PEmax (lm/W) | 最大 EQE (%) | 1000 cd/m² EQE (%) | CIE (x, y) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1M-BN | 1 | 4.4 | 445 | 31 | 6.0 | 4.3 | 13.3 | 3.89 | (0.155, 0.045) |
| 1M-BN | 3 | 4.3 | 446 | 30 | 5.2 | 3.8 | 10.0 | 3.50 | (0.157, 0.049) |
| 1M-BN | 5 | 4.4 | 447 | 30 | 5.2 | 3.7 | 10.8 | 3.73 | (0.154, 0.051) |
| 1M-BN | 10 | 4 | 447 | 33 | 8.6 | 6.8 | 18.3 | 3.99 | (0.150, 0.050) |
| 1M-BN | 15 | 3.9 | 447 | 32 | 10.0 | 8.0 | 21.0 | 3.88 | (0.148, 0.047) |
| 2M-BN | 1 | 4.1 | 446 | 22 | 9.6 | 7.3 | 24.0 | 4.42 | (0.154, 0.040) |
| 2M-BN | 3 | 4 | 447 | 22 | 10.9 | 8.5 | 25.4 | 3.80 | (0.153, 0.045) |
| 2M-BN | 5 | 3.9 | 447 | 22 | 11.5 | 9.2 | 26.9 | 3.46 | (0.152, 0.045) |
| 2M-BN | 10 | 3.9 | 447 | 22 | 11.3 | 9.1 | 26.5 | 2.85 | (0.153, 0.045) |
| 2M-BN | 15 | 3.7 | 447 | 22 | 10.1 | 8.6 | 23.3 | — | (0.154, 0.046) |
| 3M-BN | 1 | 4.3 | 448 | 23 | 10.0 | 7.2 | 22.1 | 5.77 | (0.153, 0.046) |
| 3M-BN | 3 | 4.2 | 448 | 22 | 10.9 | 8.3 | 22.9 | 5.92 | (0.152, 0.049) |
| 3M-BN | 5 | 4.1 | 448 | 23 | 11.7 | 9.0 | 24.0 | 6.08 | (0.151, 0.051) |
| 3M-BN | 10 | 3.7 | 449 | 23 | 11.0 | 9.3 | 22.1 | 3.85 | (0.149, 0.051) |
| 3M-BN | 15 | 3.5 | 449 | 23 | 12.5 | 11.2 | 24.5 | 3.45 | (0.147, 0.051) |
| 4M-BN | 1 | 4.4 | 449 | 22 | 11.2 | 8.2 | 23.9 | 5.37 | (0.150, 0.048) |
| 4M-BN | 3 | 4.5 | 450 | 23 | 11.3 | 7.9 | 22.8 | 7.16 | (0.147, 0.051) |
| 4M-BN | 5 | 4.1 | 450 | 23 | 11.2 | 8.5 | 22.0 | 5.94 | (0.149, 0.053) |
| 4M-BN | 10 | 3.9 | 451 | 23 | 13.7 | 10.9 | 26.7 | 4.51 | (0.146, 0.052) |
| 4M-BN | 15 | 3.6 | 451 | 23 | 12.0 | 10.5 | 23.1 | — | (0.145, 0.052) |

## 原文差异

- 1、2、3、4M-BN 的 1 wt% mCBP 膜 τd 在正文 e4 分别为 16.7、12.6、18.9、15.1 μs，Table 1 则为 16.3、13.9、18.7、15.3 μs。[^crystal][^photo]
- Figure 3a 标出的实验 ΔEₛₜ 分别为 0.17、0.14、0.16、0.17 eV；Table 1 为 0.14、0.14、0.14、0.15 eV。计算能差另见 Figure S28。[^photo][^nto]
- 2M-BN 的 1–15 wt% 数据按作者使用的 CIE y 指标归纳为 0.040–0.046，逐档 CIE x 同时保留在器件表。[^devices]

## 相关研究

[[xue-2025-dmbno|Xue 等的 DMBNO]] 是正文 [27] 及 SI Table S3 所列直接先例。那篇以四组 mesityl 屏蔽双硼 B/N/O，并在 SiTrzCz₂ 测 5–15 wt% 直接器件。[[wang-2026-bn-methyl|Wang 等的外围甲基方案]] 是正文 [29] 的直接前作。[[jin-2024-idad-bncz|IDAd-BNCz]] 与 [[jiang-2022-bncp|BN-Cp]] 分别提供位阻／激发态协同和咔唑屏蔽的抗聚集路线。[[li-2025-sfx-bn|SFX-2BN／SFX-3BN]] 提供外围稠合与发光调节的蓝光对照。[^figdesign][^refs][^lit]

## 来源信息

[^id]: [主文电子页 1，题名、DOI 和摘要](/moegirl-demo/raw-assets/papers/li-2026-methyl-bn.pdf#page=1)。Gaoyu Li 等，*Chemical Science* 17（2026）12489–12498。本地 PDF 是 DOI 标注版，按电子页定位。[正式期刊版，PubMed Central](https://pmc.ncbi.nlm.nih.gov/articles/PMC13182617/)。
[^figdesign]: [主文电子页 2，Figure 1、DABNA-NP 设计及引用 [27]、[29]](/moegirl-demo/raw-assets/papers/li-2026-methyl-bn.pdf#page=2)。
[^sol]: [主文电子页 3，甲苯和结构/热表征](/moegirl-demo/raw-assets/papers/li-2026-methyl-bn.pdf#page=3)。
[^crystal]: [主文电子页 4，Figure 2、单晶和 1 wt% mCBP](/moegirl-demo/raw-assets/papers/li-2026-methyl-bn.pdf#page=4)。
[^photo]: [主文电子页 5，Figure 3 光物理和 Table 1](/moegirl-demo/raw-assets/papers/li-2026-methyl-bn.pdf#page=5)。
[^theory]: [主文电子页 6，Figure 4 与激发态计算](/moegirl-demo/raw-assets/papers/li-2026-methyl-bn.pdf#page=6)。
[^stack]: [主文电子页 7，Figure 5 器件图与振动讨论](/moegirl-demo/raw-assets/papers/li-2026-methyl-bn.pdf#page=7)。
[^devices]: [主文电子页 8，Table 2 二十组器件及正文层厚](/moegirl-demo/raw-assets/papers/li-2026-methyl-bn.pdf#page=8)。
[^refs]: [主文电子页 10，References [20]–[22]、[27]、[29]–[33]](/moegirl-demo/raw-assets/papers/li-2026-methyl-bn.pdf#page=10)。
[^mrate]: [SI 电子页 2，光物理测量与速率估算](/moegirl-demo/raw-assets/papers/li-2026-methyl-bn-si.pdf#page=2)。
[^met]: [SI 电子页 3，单晶、TGA、CV 和真空蒸镀](/moegirl-demo/raw-assets/papers/li-2026-methyl-bn-si.pdf#page=3)。
[^calcmet]: [SI 电子页 4，几何、激发态和 SOC 计算方法](/moegirl-demo/raw-assets/papers/li-2026-methyl-bn-si.pdf#page=4)。
[^tga]: [SI 电子页 24，Table S1 与 Figure S23](/moegirl-demo/raw-assets/papers/li-2026-methyl-bn-si.pdf#page=24)。
[^trpl]: [SI 电子页 25，Figure S24 空气／真空谱和 Figure S25 温变瞬态](/moegirl-demo/raw-assets/papers/li-2026-methyl-bn-si.pdf#page=25)。
[^refnp]: [SI 电子页 26，DABNA-NP 对照和计算轨道](/moegirl-demo/raw-assets/papers/li-2026-methyl-bn-si.pdf#page=26)。
[^nto]: [SI 电子页 27，Figure S28 计算能级与 SOC](/moegirl-demo/raw-assets/papers/li-2026-methyl-bn-si.pdf#page=27)。
[^morph]: [SI 电子页 28，Figure S29 重组能和 Figure S30 J–V–L](/moegirl-demo/raw-assets/papers/li-2026-methyl-bn-si.pdf#page=28)。
[^lit]: [SI 电子页 31，Table S3 所列 DMBNO](/moegirl-demo/raw-assets/papers/li-2026-methyl-bn-si.pdf#page=31)。
