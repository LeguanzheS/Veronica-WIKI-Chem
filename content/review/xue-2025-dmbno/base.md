---
page_id: xue-2025-dmbno.md
kind: entry
title: 双硼 B/N/O 骨架 DBNO／DMBNO 的 mesityl 位阻与深蓝 OLED
description: 比较两或四组 mesityl 的深蓝发射体，区分掺量光物理、偶极取向和直接／敏化器件。
aliases:
- Zhuixing Xue 2025
- DBNO Xue 2025
- DMBNO
- DMBNO-HF
- 5TBUCz-BO
keywords:
- 双硼
- B/N/O
- mesityl
- 深蓝
- 抗聚集
- 偶极取向
- TADF 敏化
legacy_kind: paper
---

# 双硼 B/N/O 骨架 DBNO／DMBNO 的 mesityl 位阻与深蓝 OLED


DBNO 含两个 N 连接的均三甲苯基（mesityl）；DMBNO 在此基础上再引入两个邻近外侧硼位点的对位 mesityl。DMBNO 的稀甲苯 PL 为 444 nm、19 nm FWHM。在 SiTrzCz₂ 直接器件中，10 wt% DMBNO 达到 **32.3% 峰值 EQE、449 nm EL、CIE (0.148, 0.046)**；PPF／5TBUCz-BO／DMBNO 三元器件的峰值 EQE 为 36.8%，对应 CIE (0.146, 0.072)。本页的 DBNO 与库内 Cai 等的同简称绿光分子对应不同结构。[^id][^design][^dph][^dev][^hf]

## 结构与能级

两分子采用区域选择性末步双硼化。SI 报告分离收率为 70%（DBNO）和 62%（DMBNO）。单晶编号是 CCDC 2385105／2385106，均在 170 K 表征。DBNO 的 N–Mes 相对核心扭转为 88.5°，晶体 Figure 2b 标记 π···π 接触 3.545 Å；DMBNO 的 N–Mes／B 对位 Mes 扭转分别标 85.5°／78.5°。DMBNO 晶体图中 2.559–2.639 Å 标的是 C–H···π 接触。作者将额外 mesityl 与对堆积的屏蔽联系起来。[^cr][^syn][^xtal]

| 材料 | 稀甲苯吸收峰／PL／FWHM (nm) | 77 K 甲苯 S₁／T₁／ΔEₛₜ (eV) | CV HOMO／估算 LUMO (eV) | 吸收起始能隙 (eV) | TGA 5% 失重 (°C) |
| --- | --- | --- | --- | --- | --- |
| DBNO（Xue 2025） | 430 / 443 / 21 | 2.88 / 2.69 / 0.19 | −5.35 / −2.54 | 2.81 | 400 |
| DMBNO | 433 / 444 / 19 | 2.87 / 2.69 / 0.18 | −5.36 / −2.58 | 2.78 | 410 |

Figure 3 的理论 HOMO/LUMO 为 −5.06/−1.50 和 −5.06/−1.51 eV，理论 S₁／T₁ 为 3.07／2.68 和 3.05／2.68 eV。两者 FMO 主要位于双硼核心，计算的 S₁ 振子强度为 0.3174／0.3525，四点法总重组能为 279.1／260.3 meV。理论态能量与低温荧光／磷光得到的实验能级分列。[^cr][^dph][^methods][^s77]

## SiTrzCz₂ 薄膜光物理

| 材料 | 掺量 (wt%) | PL (nm) | FWHM (nm) | PLQY (%) | τPF (ns) | τDF (μs) | kᵣ (×10⁸ s⁻¹) | kₙᵣ (×10⁷ s⁻¹) | kISC (×10⁸ s⁻¹) | kRISC (×10⁴ s⁻¹) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| DBNO（Xue 2025） | 5 | 450 | 29 | 90 | 4.5 | 56.0 | 1.24 | 1.38 | 0.844 | 2.88 |
| DBNO（Xue 2025） | 10 | 451 | 34 | 78 | 3.4 | 51.4 | 1.54 | 4.34 | 0.971 | 2.90 |
| DBNO（Xue 2025） | 15 | 452 | 38 | 65 | 2.7 | 44.4 | 1.71 | 9.20 | 1.07 | 3.17 |
| DMBNO | 5 | 449 | 27 | 99 | 3.4 | 40.8 | 1.54 | 0.156 | 1.38 | 4.62 |
| DMBNO | 10 | 451 | 28 | 92 | 2.6 | 40.1 | 1.95 | 1.69 | 1.73 | 4.53 |
| DMBNO | 15 | 451 | 29 | 83 | 2.3 | 38.9 | 2.06 | 4.21 | 1.87 | 4.51 |

薄膜光谱的峰和 FWHM 取 Figure 4b 的已标数值。动力学参数取 SI Table S4；主文 Table 1 将 5 wt% 的 kₙᵣ 换用 ×10⁶ s⁻¹，换算后相同。绝对 PLQY 在 Ar 积分球、320 nm 激发测得；SI 利用衰减和量子产率估算速率。SI Figure S22 的角分辨、p 偏振 PL 拟合给水平发射偶极比例 93%／95%。Figure S23 在 5 wt% SiTrzCz₂ 给出 77–300 K 的延迟发光变化，和双指数衰减一起用于判断 TADF。[^dph][^pht][^methods][^dyn][^orient][^kt]

从 5 增至 15 wt% 时，DBNO 的薄膜 FWHM 29→38 nm，PLQY 90→65%；DMBNO 为 27→29 nm 和 99→83%。两个材料的各浓度数据提供了直接比较位阻策略的入口。[^dph][^kt]

## 直接与敏化器件

直接器件的发光层为 SiTrzCz₂:终端 (25 nm)，堆叠 ITO／HATCN (5)／TAPC (30)／TCTA (15)／mCBP (20)／EML (25)／SiTrzCz₂ (10)／ANT-BIZ (30)／Liq (2)／Al (100)，括号内单位 nm。三元 DMBNO-HF 的 EML 为 PPF:5TBUCz-BO:DMBNO = 79:20:1 wt%，正文记录敏化剂 PL 与终端吸收的重叠，SI Figure S30 提供二元与三元 PL 对照。[^dph][^pht][^dev][^devmet][^fret][^transfer]

| 发射体／器件 | 终端掺量 (wt%) | EL (nm) | FWHM (nm) | Vₒₙ (V) | Lmax (cd/m²) | CEmax (cd/A) | PEmax (lm/W) | EQEmax／100／1000 cd/m² (%) | CIE (x, y) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| DBNO（Xue 2025） | 5 | 447 | 25 | 3.2 | 8538 | 12.6 | 12.4 | 27.2 / 16.2 / 4.8 | (0.149, 0.042) |
| DBNO（Xue 2025） | 10 | 448 | 26 | 3.2 | 5935 | 11.4 | 11.2 | 22.7 / 12.2 / 3.1 | (0.148, 0.047) |
| DBNO（Xue 2025） | 15 | 450 | 27 | 3.2 | 5611 | 8.6 | 8.4 | 15.9 / 8.6 / 2.6 | (0.148, 0.052) |
| DMBNO | 5 | 448 | 24 | 3.6 | 12432 | 13.8 | 12.0 | 30.0 / 19.2 / 7.6 | (0.149, 0.041) |
| DMBNO | 10 | 449 | 25 | 3.6 | 8727 | 16.2 | 14.2 | 32.3 / 20.7 / 5.5 | (0.148, 0.046) |
| DMBNO | 15 | 449 | 25 | 3.6 | 7021 | 17.0 | 14.8 | 31.4 / 20.2 / 4.5 | (0.148, 0.049) |
| DMBNO-HF | 1 | 450 | 33 | 3.6 | 12034 | 25.1 | 21.9 | 36.8 / 33.0 / 23.4 | (0.146, 0.072) |

主体、配方和浓度不同，所以将三元 DMBNO-HF 作为独立器件保留。启动电压对应 1 cd/m²，EL 和 CIE 对应 6 V。HF 的 SI Table S1 给 1000 cd/m² EQE 为 **23.4%**，正文及 Figure 5e／SI Figure S29 标 **23.5%**，两个读数各有来源。主文和 SI 示意图对材料标签的另一处差异是 Figure S24 右侧写 DCBNO，发光体身份按主文和实验表的 DMBNO，本文中的 CV 能级沿用实际实验段。[^dev][^pht][^hf][^hffig][^st]

## 相关研究

[[hatakeyama-2016|DABNA-1]] 是 [8] 的 MR 发光来源。[[jiang-2022-bncp|BN-Cp 的咔唑屏蔽]]、[[qu-2022-spiro-sfbn|SF 系列螺芴位阻]]和 [[cheon-2022-dabna|pBP-DABNA-Me]] 是本文 Figure 1 或正文直接引用的抗聚集先例。[[li-2025-sfx-bn|SFX-2BN／SFX-3BN]] 提供采用另一种外围稠合以及 DOBNA-OAr 主体的蓝光对照。[[cai-2022-dbno|Cai 等的绿光 DBNO]] 可用来辨别本库的同简称材料。[^design][^refs]

## 来源信息

[^id]: [主文电子页 1，题名、摘要与 DOI](/moegirl-demo/raw-assets/papers/xue-2025-dmbno.pdf#page=1)。Zhuixing Xue 等，*Chemical Science* 16（2025）3655–3661。本地 PDF 为 DOI 标注版，按电子页引用。[正式期刊版，PubMed Central](https://pmc.ncbi.nlm.nih.gov/articles/PMC11773358/)。
[^design]: [主文电子页 2，Figure 1，位阻设计和文献比较](/moegirl-demo/raw-assets/papers/xue-2025-dmbno.pdf#page=2)。
[^cr]: [主文电子页 3，Figure 2–3，单晶、CV、TGA 和计算](/moegirl-demo/raw-assets/papers/xue-2025-dmbno.pdf#page=3)。
[^dph]: [主文电子页 4，Figure 4 与光物理、直接器件堆叠](/moegirl-demo/raw-assets/papers/xue-2025-dmbno.pdf#page=4)。
[^pht]: [主文电子页 5，Table 1、Figure 5 和三元配方](/moegirl-demo/raw-assets/papers/xue-2025-dmbno.pdf#page=5)。
[^dev]: [主文电子页 6，Table 2，直接器件及 DMBNO-HF 正文](/moegirl-demo/raw-assets/papers/xue-2025-dmbno.pdf#page=6)。
[^refs]: [主文电子页 7，References [8]、[35]、[36]、[42]–[44]](/moegirl-demo/raw-assets/papers/xue-2025-dmbno.pdf#page=7)。
[^syn]: [SI 电子页 6，末步和分离收率](/moegirl-demo/raw-assets/papers/xue-2025-dmbno-si.pdf#page=6)。
[^xtal]: [SI 电子页 7，单晶和 CCDC](/moegirl-demo/raw-assets/papers/xue-2025-dmbno-si.pdf#page=7)。
[^methods]: [SI 电子页 8，CV、光物理条件及计算方法](/moegirl-demo/raw-assets/papers/xue-2025-dmbno-si.pdf#page=8)。
[^dyn]: [SI 电子页 9，激子速率估算方法](/moegirl-demo/raw-assets/papers/xue-2025-dmbno-si.pdf#page=9)。
[^devmet]: [SI 电子页 10，OLED 制备及效率模型](/moegirl-demo/raw-assets/papers/xue-2025-dmbno-si.pdf#page=10)。
[^s77]: [SI 电子页 20，Figure S20–S21，77 K 光谱与瞬态](/moegirl-demo/raw-assets/papers/xue-2025-dmbno-si.pdf#page=20)。
[^orient]: [SI 电子页 21，Figure S22–S23，取向与温变瞬态](/moegirl-demo/raw-assets/papers/xue-2025-dmbno-si.pdf#page=21)。
[^st]: [SI 电子页 22，Figure S24，直接器件示意](/moegirl-demo/raw-assets/papers/xue-2025-dmbno-si.pdf#page=22)。
[^fret]: [SI 电子页 24，Figure S28，敏化剂 PL 与终端吸收](/moegirl-demo/raw-assets/papers/xue-2025-dmbno-si.pdf#page=24)。
[^hffig]: [SI 电子页 25，Figure S29，敏化器件与定亮度 EQE](/moegirl-demo/raw-assets/papers/xue-2025-dmbno-si.pdf#page=25)。
[^transfer]: [SI 电子页 26，Figure S30，PPF 膜的二元和三元 PL](/moegirl-demo/raw-assets/papers/xue-2025-dmbno-si.pdf#page=26)。
[^hf]: [SI 电子页 27，Table S1，DMBNO-HF 器件数据](/moegirl-demo/raw-assets/papers/xue-2025-dmbno-si.pdf#page=27)。
[^kt]: [SI 电子页 30，Table S4，浓度分辨光物理](/moegirl-demo/raw-assets/papers/xue-2025-dmbno-si.pdf#page=30)。
