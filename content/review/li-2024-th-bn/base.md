---
page_id: li-2024-th-bn.md
kind: entry
title: 五元噻吩中心 Th-BN 的绿光 MR-TADF 与高亮度效率
description: 对照苯中心 DtBuCzB 与 Th-BN，区分溶液、mCBP 膜、STEOM-DLPNO-CCSD 和四组 InCz23DMeTz 器件。
aliases:
- Linjie Li 2024
- Th-BN
- DtBuCzB
- five-membered thiophene
- 噻吩 π 核
keywords:
- 含硫
- 五元杂环
- 绿光
- RISC
- SOC
- InCz23DMeTz
legacy_kind: paper
---

# 五元噻吩中心 Th-BN 的绿光 MR-TADF 与高亮度效率


Th-BN 在咔唑稠合 MR 骨架中用五元噻吩代替 DtBuCzB 的六元苯中心。稀甲苯中 Th-BN 的 PL 为 512 nm、41 nm FWHM，PLQY 为 97%。在 1 wt% mCBP 膜中，Th-BN 的拟合 kRISC 为 18.7 × 10⁴ s⁻¹，DtBuCzB 为 1.8 × 10⁴ s⁻¹。另用 InCz23DMeTz 为 EML 主体的 1 wt% Th-BN 器件，峰值 EQE 为 34.6%，在 1000 cd/m² 保持 26.8%。[^id][^d][^phot][^el]

## 中心环与计算结果

末步关环得到 Th-BN 的分离收率为 24%，前体 CzTh-Br 为 32%。正文将 CzTh-Br 步骤称为 Buchwald–Hartwig 偶联，而 Figure 1 与 SI 实验列的是 Cu 条件。Th-BN 和 DtBuCzB 的主文 5% 失重温度均为 427 °C。Th-BN 经 CV 还原估算 LUMO −2.54 eV，经正文和主表给出的 2.45 eV 光学能隙推算 HOMO −4.99 eV。[^d][^struct][^synth][^m]

理论模型将叔丁基以 H 简化。STEOM-DLPNO-CCSD 给 Th-BN 的 S₁／T₁／T₂ 为 2.711／2.522／2.678 eV，DtBuCzB 为 2.807／2.617／2.871 eV。Table S1 的 HOMO→LUMO 重叠／转移值为 0.5388／0.4612 与 0.5784／0.4216。作者用 S 原子对 Th-BN 的 S₁ 增添 nπ* 成分和较大的 S₁/T₁、S₁/T₂ SOC（1.050／1.977 cm⁻¹，对照为 0.070／0.293 cm⁻¹）解释加速的 RISC。[^struct][^physical][^cmethod][^ctab]

Table S3 将两条理论通道及平均 kRISC 均标为 ×10⁴ s⁻¹。DtBuCzB 原表是 0.11、0.62 和 0.73，Th-BN 是 0.59、1.90 和 57.6。两项“平均”都高于各自较大的通道值，按 SI e4 的 Boltzmann 加权式无法复现。保留原报的计算异文，薄膜实验拟合 kRISC 另列。[^physical][^cmethod][^ctab]

## 溶液光谱与薄膜动力学

| 材料 | 甲苯吸收峰／PL／FWHM (nm) | 甲苯 PLQY (%) | S₁／T₁／ΔEₛₜ (eV) | 光学能隙 (eV) | 1 wt% mCBP 膜 τp／τd (ns／μs) | 膜 kISC／kRISC (s⁻¹) |
| --- | --- | --- | --- | --- | --- | --- |
| DtBuCzB | 467 / 481 / 22 | 90 | 2.73 / 2.58 / 0.15 | 2.55 | 8.5 / 68.8 | 2.3×10⁷ / 1.8×10⁴ |
| Th-BN | 485 / 512 / 41 | 97 | 2.55 / 2.41 / 0.14 | 2.45 | 7.0 / 40.7 | 12.4×10⁷ / 18.7×10⁴ |

溶液浓度为 10⁻⁵ mol/L。S₁ 取 298 K 荧光起始，T₁ 取 77 K 冻结甲苯磷光起始。Th-BN 的 1 wt% mCBP 膜为 512 nm、48 nm FWHM、94% PLQY，瞬时／延迟荧光约占总 PLQY 的 13.6%／86.4%。温度从 200 K 增至 300 K 时，SI 给出延迟分量随温度增强的趋势。主文 e2 前言段写 94%，条件明确的甲苯与薄膜数据分别用 97% 和 94%。[^phot][^physical][^m][^td][^ptab]

| SI Table S4 的溶剂 | DtBuCzB PL／FWHM (nm) | Th-BN PL／FWHM (nm) |
| --- | --- | --- |
| 正己烷 | 472 / 19 | 490 / 27 |
| 甲苯 | 481 / 21 | 512 / 41 |
| 四氢呋喃 | 482 / 24 | 513 / 49 |
| 二氯甲烷 | 487 / 29 | 519 / 50 |

SI Table S4 明列正己烷，正文的一处概述写环己烷。DtBuCzB 的甲苯 FWHM 在此附件表是 21 nm，主 Table 1 是 22 nm。Th-BN 的正文 e5 给吸收峰 506 nm、能隙 2.40 eV，Table 1 分别印 485 nm、2.45 eV，CV 段也采用 2.45 eV。以上差异保留原来源。[^struct][^phot][^physical][^ptab]

## 四个真空蒸镀 OLED

器件堆叠为 ITO／TAPC (50)／TCTA (5)／InCz23DMeTz:终端 (30)／TmPyPB (30)／LiF (1)／Al (100)，厚度为 nm。CIE 取 100 cd/m²。Table 2 与 Figure 4c 共同确定 A 的 1000 cd/m² EQE 为 26.8%，e7 正文将该数归 B；B 在主表为 26.2%。[^physical][^el][^disc][^elmore]

| 器件 | 终端 | 掺量 (wt%) | EL (nm) | FWHM (nm) | Vₒₙ (V) | Lmax (cd/m²) | CEmax (cd/A) | PEmax (lm/W) | EQEmax／100／1000 cd/m² (%) | CIE (x, y) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A | Th-BN | 1.0 | 516 | 41 | 2.7 | 60440 | 122.9 | 134.3 | 34.6 / 34.0 / 26.8 | (0.23, 0.68) |
| B | Th-BN | 2.0 | 520 | 42 | 2.6 | 62050 | 112.9 | 125.2 | 32.6 / 31.6 / 26.2 | (0.25, 0.68) |
| C | Th-BN | 3.0 | 524 | 45 | 2.6 | 60170 | 95.7 | 105.7 | 26.9 / 26.6 / 22.9 | (0.27, 0.67) |
| D | DtBuCzB | 1.0 | 490 | 28 | 3.3 | 17150 | 40.2 | 35.1 | 21.9 / 11.1 / 6.9 | (0.09, 0.36) |

## 相关研究

[[hatakeyama-2016|DABNA 的 B/N 多重共振]] 是本文引言 [9] 的起点。[[cai-2024-py-pm-bn|Py-BN／Pm-BN]] 是正文 [39] 引用的六元非苯中心前作。[[liu-2022-multilock-green|DtBuCzB 多锁定绿光系列]] 与这里共用苯中心对照。[[wang-2025-dtbuczb-host-guest|DtBuCzB 主客体激基复合物]] 通过改变主体提高反向系间窜越，便于与中心环改造比较。[[liu-2026-teczbn-sulfur-isomers|硫位置异构]] 提供另一种含硫体系的能级和振动对照。DtBuCzB 的本文引文 [53] 可从 Xu 等的原始论文查阅。[^d][^refs]

## 来源信息

[^id]: [主文电子页 1，DOI、摘要与印刷页](/moegirl-demo/raw-assets/papers/li-2024-th-bn.pdf#page=1)。Linjie Li 等，*Chemical Science* 15（2024）11435–11443。[DOI 10.1039/D4SC02899F](https://doi.org/10.1039/D4SC02899F)。
[^d]: [主文电子页 2，Figure 1，前作与噻吩中心](/moegirl-demo/raw-assets/papers/li-2024-th-bn.pdf#page=2)。
[^struct]: [主文电子页 3，CV、TGA、Figure 2 理论密度图](/moegirl-demo/raw-assets/papers/li-2024-th-bn.pdf#page=3)。
[^phot]: [主文电子页 4，Figure 3、Table 1](/moegirl-demo/raw-assets/papers/li-2024-th-bn.pdf#page=4)。
[^physical]: [主文电子页 5，光物理正文与器件层序](/moegirl-demo/raw-assets/papers/li-2024-th-bn.pdf#page=5)。
[^el]: [主文电子页 6，Table 2、Figure 4](/moegirl-demo/raw-assets/papers/li-2024-th-bn.pdf#page=6)。
[^disc]: [主文电子页 7，定亮度效率原文及结论](/moegirl-demo/raw-assets/papers/li-2024-th-bn.pdf#page=7)。
[^refs]: [主文电子页 8，References [39]、[53]](/moegirl-demo/raw-assets/papers/li-2024-th-bn.pdf#page=8)。[Xu 等，2020，DtBuCzB 来源](https://doi.org/10.1002/adom.201902142)。
[^m]: [SI 电子页 3，积分球、CV 与寿命方法](/moegirl-demo/raw-assets/papers/li-2024-th-bn-si.pdf#page=3)。
[^cmethod]: [SI 电子页 4，量化计算和 Boltzmann 公式](/moegirl-demo/raw-assets/papers/li-2024-th-bn-si.pdf#page=4)。
[^synth]: [SI 电子页 5，合成与分离收率](/moegirl-demo/raw-assets/papers/li-2024-th-bn-si.pdf#page=5)。
[^td]: [SI 电子页 12，Figure S11 温变瞬态](/moegirl-demo/raw-assets/papers/li-2024-th-bn-si.pdf#page=12)。
[^elmore]: [SI 电子页 13，Figure S12 三档 Th-BN 器件](/moegirl-demo/raw-assets/papers/li-2024-th-bn-si.pdf#page=13)。
[^ctab]: [SI 电子页 14，Tables S1–S3](/moegirl-demo/raw-assets/papers/li-2024-th-bn-si.pdf#page=14)。
[^ptab]: [SI 电子页 15，Table S4 溶剂与 Table S5 1 wt% mCBP 膜](/moegirl-demo/raw-assets/papers/li-2024-th-bn-si.pdf#page=15)。
