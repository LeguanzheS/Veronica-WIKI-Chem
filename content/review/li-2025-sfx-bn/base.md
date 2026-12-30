---
page_id: li-2025-sfx-bn.md
title: SFX-2BN／SFX-3BN 外围螺环异构与蓝光 OLED
description: 对比 SFX 外围稠合位点、甲苯与 mCP 膜光物理、直接器件和 mMDBA-DI 敏化器件。
aliases:
- Deli Li 2025
- SFX-2BN
- SFX-3BN
- spirofluorene xanthene
keywords:
- DABNA
- B/N/O
- 外围螺环稠合
- 蓝光
- 异构
- DOBNA-OAr
- mMDBA-DI
- TADF 敏化
kind: entry
legacy_kind: paper
---

# SFX-2BN／SFX-3BN 外围螺环异构与蓝光 OLED


将螺[芴-9,9′-氧杂蒽]（SFX）稠合到 DABNA 外围，可改变其中 O 与 B 或 N 的相对对位关系。SFX-2BN（O-p-B）与 SFX-3BN（O-p-N）在甲苯中分别发出 454 和 475 nm 的窄带 PL。DOBNA-OAr 直接器件中，SFX-2BN 的 3 wt% 器件 B 达到 24.8% 峰值 EQE；SFX-3BN 的 1 wt% 器件 C 达到 33.4%。改用 PPF 与 mMDBA-DI 的三元发光层后，SFX-2BN 的峰值 EQE 为 27.5%，同时 EL 红移到 464 nm，FWHM 增至 41 nm。[^design][^photo][^dev][^hf]

## 异构结构、晶体和模型

两种目标物由含 SFX 的异构前体经末步一锅硼化制备；SI 分离收率为 76.0%（2BN）和 79.2%（3BN）。单晶结构证据只覆盖 SFX-3BN（CCDC 2408451）。SFX 与相连苯环的二面角为 19.89°，SFX 内氧杂蒽与芴的二面角为 85.23°。Hirshfeld 表面中 C–H···π 接触占 30.4%，π···π 占 0.6%，对应图示 π···π 面间距 4.745 Å。SFX-2BN 未取得适用单晶。[^crystal][^xrd][^synth][^synth23]

Figure 3 的计算 HOMO／LUMO 为 −4.62／−1.00 eV（2BN）和 −4.54／−1.09 eV（3BN），轨道能隙为 3.62／3.45 eV。S₀/S₁ RMSD 为 0.334／0.540 Å，图示总重组能 0.31086／0.62263 eV。Table S3 计算 S₁、T₁ 分别为 3.0397／2.6200 和 2.8939／2.4572 eV。作者用 O-p-B/O-p-N 对 HOMO 分布及低频振动耦合的影响解释发光峰差异。[^theory][^photo][^calc]

## 光物理与动力学

| 材料 | 甲苯吸收／PL／FWHM (nm) | 77 K 冻结甲苯 S₁／T₁／ΔEₛₜ (eV) | 3 wt% mCP 膜 PL／FWHM (nm) | 膜 ΦPL／ΦPF／ΦDF (%) | 膜 τPF／τDF (ns／μs) | 膜 kᵣ／kISC／kRISC (s⁻¹) |
| --- | --- | --- | --- | --- | --- | --- |
| SFX-2BN | 438 / 454 / 20 | 2.78 / 2.67 / 0.11 | 456 / 26 | 92.0 / 69.1 / 22.9 | 5.6 / 41.4 | 1.2×10⁸ / 5.5×10⁷ / 2.6×10⁴ |
| SFX-3BN | 458 / 475 / 22 | 2.72 / 2.54 / 0.18 | 476 / 28 | 96.5 / 78.6 / 17.9 | 6.5 / 64.2 | 1.2×10⁸ / 4.3×10⁷ / 1.7×10⁴ |

甲苯常温谱为 10⁻⁵ mol/L。实验 S₁、T₁ 用 77 K 无氧冻结甲苯的荧光、磷光起始求得。薄膜速率由量子产率和衰减模型估算。原表头的 kᵣ、kISC 与 kRISC 分别以 ×10⁸、×10⁷、×10⁴ s⁻¹ 为尺度。膜 ΦPF 与 ΦDF 为绝对分量，两者相加为 ΦPL。Figure S12 图注提 1 和 3 wt%，四幅曲线图例只标 3 wt%，其定量数据亦按 Table S6 的 3 wt% 归档。[^photo][^t77][^station][^methods][^solvents]

CV 氧化求得 HOMO 为 −5.37／−5.44 eV，Table S4 用 HOMO 及吸收起始光学能隙估算 LUMO 为 −2.65／−2.85 eV。按 Table S4 原报，光学能隙为 2.73／2.59 eV；TGA 5% 失重温度为 400.7／420.9 °C。3BN 的 DSC 玻璃化转变为 192.7 °C，2BN 未检出。[^station][^photo]

| 溶剂 | SFX-2BN PL (nm)／FWHM (nm)／FWHM (eV) | SFX-3BN PL (nm)／FWHM (nm)／FWHM (eV) |
| --- | --- | --- |
| 正己烷 | 446 / 18 / 0.11 | 467 / 20 / 0.11 |
| 甲苯 | 454 / 20 / 0.12 | 475 / 22 / 0.12 |
| 乙酸乙酯 | 454 / 23 / 0.14 | 476 / 27 / 0.15 |
| 四氢呋喃 | 455 / 22 / 0.13 | 476 / 26 / 0.14 |
| 二氯甲烷 | 465 / 29 / 0.16 | 486 / 33 / 0.17 |
| 甲醇 | 460 / 33 / 0.19 | 480 / 38 / 0.20 |
| 乙腈 | 465 / 32 / 0.17 | 486 / 36 / 0.19 |

## 图表对应的六个 OLED

直发 A–D 的结构为 ITO／HATCN (5)／TAPC (30)／TCTA (10)／mCBP (10)／DOBNA-OAr:终端 (30)／PPF (10)／TmPyPB (40)／LiF (0.5)／Al (150)，厚度单位为 nm。A 的光谱有少量主体贡献。三元器件的 EML 为 PPF:mMDBA-DI:终端 = 67:30:3 wt%，SI Figure S17 的堆叠明确把 TAPC 写作 10 nm、LiF 写作 1 nm。主文 e7 把敏化比较笼统写作此前器件结构，按 SI 图注可查实这两个层厚也发生变化。表内的 EL、FWHM 和 CIE 均为 6 V 数据。[^stack][^dev][^hfstack][^hf]

| 器件 | 终端 | 掺量 (wt%) | Vₒₙ (V) | Lmax (cd/m²) | EL (nm) | FWHM (nm) | CEmax (cd/A) | PEmax (lm/W) | 最大 EQE (%) | 100 cd/m² EQE (%) | 1000 cd/m² EQE (%) | CIE (x, y) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A | SFX-2BN | 1 | 3.1 | 5554 | 455 | 29 | 9.6 | 9.8 | 18.0 | — | — | (0.14, 0.06) |
| B | SFX-2BN | 3 | 3.0 | 9340 | 456 | 29 | 17.4 | 17.9 | 24.8 | — | — | (0.14, 0.07) |
| C | SFX-3BN | 1 | 3.0 | 13683 | 476 | 27 | 38.2 | 40.0 | 33.4 | — | — | (0.11, 0.20) |
| D | SFX-3BN | 3 | 2.9 | 14575 | 477 | 27 | 39.4 | 41.9 | 30.2 | — | — | (0.11, 0.23) |
| 敏化 2BN | SFX-2BN | 3 | 3.0 | 14081 | 464 | 41 | 32.8 | 34.6 | 27.5 | 22.3 | 15.0 | (0.14, 0.15) |
| 敏化 3BN | SFX-3BN | 3 | 3.1 | 10048 | 483 | 38 | 45.4 | 45.2 | 27.8 | 17.0 | 7.9 | (0.11, 0.32) |

主文把 A–D 的 1000 cd/m² EQE 依次写作 5.0%、8.5% 和 9.1%，一共只有三个数。保留未配对表述，不填为四个器件的定值。敏化组两点 EQE 来自 SI Table S8。mMDBA-DI 发射与终端吸收重叠支持作者提出的 FRET；SFX-2BN 的谱宽和 CIE 变化与三元配方一起记录。[^dev][^hfstack][^hf]

## 原文读数差异

- 器件 A 在正文 e6 被描述为效率 9.6%，Table 1 则给 9.6 cd/A 的 CE 和 18.0% 的峰值 EQE。直发 B 的 24.8% 对应 Table 1／Table S7 的 (0.14, 0.07)，e3 写成 (0.14, 0.06)。SFX-3BN 的 33.4% 在 Figure 1 对应 (0.11, 0.23)，主表器件 C 为 (0.11, 0.20)。敏化 SFX-2BN 的 27.5% 在 SI Table S8 与 (0.14, 0.15) 同行；摘要相邻提到的 (0.14, 0.06) 在 Table 1 属于直发 A。[^id][^design][^crystal][^stack][^dev][^si7][^hf]
- SFX-3BN 的甲苯 PL 峰在正文及 Table S4–S5 为 475 nm，结论写 476 nm，而 476 nm 也是主文 3 wt% mCP 膜峰值。相同材料的 UV–vis 吸收起始光学能隙正文为 2.60 eV，Table S4 为 2.59 eV。[^photo][^dev][^station][^solvents]
- 计算能隙 e3 写 3.69／3.45 eV，Figure 3 写 3.62／3.45 eV。Table S2 写 3.62／3.44 eV，且 3BN 一行将 LUMO 印为 −4.10 eV，与同表 HOMO、能隙不相符。Figure 3 将 2BN 的 T₁ 标作 2.64 eV、ΔEₛₜ 标作 0.44 eV，3BN 的 ΔEₛₜ 标作 0.47 eV。Table S2 相应值是 2.62、0.42、0.43 eV。对应差异保留出处。[^crystal][^theory][^calc]

## 相关研究

[[hatakeyama-2016|DABNA 母体]]、[[qu-2022-spiro-sfbn|SF1BN／SF3BN 螺芴位阻]]、[[liu-2022-multilock-green|tCzphB-Fl 多锁定绿光]]和 [[pu-2025-fsbn|FSBN 螺碳锁定／硫嵌入深红]]均可沿本文引用回查。[[du-2023-spdcz|SpDCz／DSpDCz]] 提供螺芴锁定的溶液加工绿光对照。[^design][^refs]

## 发光核与外围螺环的前后续关系

本篇正文[26]引用 [[wu-2025-sf-bn-core|SF-BN1–4发光核嵌入研究]]。前作将螺二芴部分或全部嵌入B/N发光核心，本篇将SFX稠合到DABNA外围，讨论O-p-B／O-p-N位置。引用关系用于定位两种结构策略，测量与器件参数仍按各文保存。

## 来源信息

[^id]: [主文电子页 1，本地 DOI 版](/moegirl-demo/raw-assets/papers/li-2025-sfx-bn.pdf#page=1)。Deli Li 等，正式期刊 *Chemical Science* 16（2025）18332–18340。本地 PDF 仅印 DOI，引用按电子页。[Royal Society of Chemistry 出版记录](https://pubs.rsc.org/en/content/articlelanding/2025/sc/d5sc05501f)。
[^design]: [主文电子页 2，Figure 1 和外围稠合位点](/moegirl-demo/raw-assets/papers/li-2025-sfx-bn.pdf#page=2)。
[^crystal]: [主文电子页 3，合成、晶体、热稳定性及 DFT 概述](/moegirl-demo/raw-assets/papers/li-2025-sfx-bn.pdf#page=3)。
[^theory]: [主文电子页 4，Figure 2–3，晶体作用与理论能级](/moegirl-demo/raw-assets/papers/li-2025-sfx-bn.pdf#page=4)。
[^photo]: [主文电子页 5，Figure 4，光谱及瞬态光物理正文](/moegirl-demo/raw-assets/papers/li-2025-sfx-bn.pdf#page=5)。
[^stack]: [主文电子页 6，Figure 5、直接器件结构与器件 A 表述](/moegirl-demo/raw-assets/papers/li-2025-sfx-bn.pdf#page=6)。
[^dev]: [主文电子页 7，Table 1，峰值器件参数和三元器件正文](/moegirl-demo/raw-assets/papers/li-2025-sfx-bn.pdf#page=7)。
[^refs]: [主文电子页 8，References [1]、[22]–[24]](/moegirl-demo/raw-assets/papers/li-2025-sfx-bn.pdf#page=8)。
[^methods]: [SI 电子页 4，速率模型与蒸镀器件方法](/moegirl-demo/raw-assets/papers/li-2025-sfx-bn-si.pdf#page=4)。
[^xrd]: [SI 电子页 7，SFX-3BN 单晶及接触图](/moegirl-demo/raw-assets/papers/li-2025-sfx-bn-si.pdf#page=7)。
[^calc]: [SI 电子页 12，Table S2–S3，理论量及原表写法](/moegirl-demo/raw-assets/papers/li-2025-sfx-bn-si.pdf#page=12)。
[^t77]: [SI 电子页 13，77 K 冻结甲苯荧光和磷光](/moegirl-demo/raw-assets/papers/li-2025-sfx-bn-si.pdf#page=13)。
[^station]: [SI 电子页 14，Figure S12 和 Table S4](/moegirl-demo/raw-assets/papers/li-2025-sfx-bn-si.pdf#page=14)。
[^solvents]: [SI 电子页 15，Table S5–S6](/moegirl-demo/raw-assets/papers/li-2025-sfx-bn-si.pdf#page=15)。
[^hfstack]: [SI 电子页 18，Figure S17，敏化器件层厚与曲线](/moegirl-demo/raw-assets/papers/li-2025-sfx-bn-si.pdf#page=18)。
[^si7]: [SI 电子页 19，Table S7，直发器件 B](/moegirl-demo/raw-assets/papers/li-2025-sfx-bn-si.pdf#page=19)。
[^hf]: [SI 电子页 20，Table S8，两款敏化器件及定亮度 EQE](/moegirl-demo/raw-assets/papers/li-2025-sfx-bn-si.pdf#page=20)。
[^synth]: [SI 电子页 21，合成路线](/moegirl-demo/raw-assets/papers/li-2025-sfx-bn-si.pdf#page=21)。
[^synth23]: [SI 电子页 23，末步产物分离收率](/moegirl-demo/raw-assets/papers/li-2025-sfx-bn-si.pdf#page=23)。
