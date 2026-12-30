---
page_id: gan-2026-pendulum-bn.md
kind: entry
title: BCzBN 柔性 O 桥的 Cz-O-BN／DMAC-O-BN 与高掺量蓝光 OLED
description: 对照同一 BCzBN 母体的多构象、浓度依赖薄膜、直接与 FIrpic 敏化器件，并保留三组晶体的原始 CIF。
aliases:
- Xiangqin Gan 2026
- Cz-O-BN
- DMAC-O-BN
- dynamic pendulum
- 氧桥
- BCzBN（Gan2026蓝色母体）
keywords:
- 柔性醚键
- B–π–O
- 蓝光
- 分子构象
- SVC
- RISC
- PhCzBCz
- FIrpic
- CIF
legacy_kind: paper
---

# BCzBN 柔性 O 桥的 Cz-O-BN／DMAC-O-BN 与高掺量蓝光 OLED


Cz-O-BN 和 DMAC-O-BN 用柔性 O 桥把供体连接到 BCzBN 的 B 对位。主表甲苯 PL 从 BCzBN 的 482 nm 蓝移到 465／464 nm。1 wt% PhCzBCz 膜的拟合 kRISC 从 1.2 × 10⁴ 提高到 4.1／5.1 × 10⁴ s⁻¹。Cz-O-BN 直接器件测了 1–30 wt%，在 15 wt% 的峰值 EQE 最高，为 30.5%，20 wt% 也达到 30.4%；2 wt% 终端的 FIrpic 敏化器件另达 33.7%。[^id][^des][^t1][^t2][^hf]

## 同名缩写与结构识别

本文的BCzBN指蓝光苯中心母体；[[wang-2025-phbczbn-red|Wang等红光BCzBN]] 是另一种含B/O的扩展骨架。结构化记录以“BCzBN（Gan2026蓝色母体）”标明来源，正文仍保留原文简称。结构可从[本篇电子页2](/moegirl-demo/raw-assets/papers/gan-2026-pendulum-bn.pdf#page=2)和对方论文的设计图核对，不能仅凭同名合并性能。

## 柔性构象与晶体原件

两衍生物的末步分离收率为 23%／20%，TGA 5% 失重温度为 496／438 °C。DMAC-O-BN 的 DSC 玻璃化转变为 178 °C，Cz-O-BN 未观测到清晰转变。DMAC-O-BN 的 CV 氧化及还原表现为可逆波，Cz-O-BN 为不可逆波，作者用 DPV 峰估算 HOMO／LUMO，分别列为 −5.36／−2.59 与 −5.19／−2.62 eV。[^packing][^cv][^syn1][^syn2][^thermal]

Cz-O-BN 的 α/α′ 与 β/β′ 来自不同结晶条件。DMAC-O-BN 的 α/β 同在一种单晶相。Figure 2 的代表性层间距分别为 3.89–4.08 Å（Cz-O-BN α/α′）和 3.60–4.71 Å（DMAC-O-BN α/β），SI Figure S3 的 Cz-O-BN β/β′ 为 3.78／4.24 Å。Hirshfeld 表面显示 BCzBN、Cz-O-BN、DMAC-O-BN 的 π···π 接触占比分别为 8.6%、4.4%、4.3%。这些数据分别对应晶体构象与堆积模型。[^packing][^cv][^beta]

| 晶体 | CCDC | CIF 数据块 | CIF 衍射环境温度字段所在行 |
| --- | --- | --- | --- |
| Cz-O-BN α/α′ | 2414854 | `data_1` | 23537 |
| Cz-O-BN β/β′ | 2414856 | `data_1_sq` | 109 |
| DMAC-O-BN α/β | 2414857 | `data_1_sq_CCDC1` | 26165 |

三组单晶表和 CIF 的 `_diffrn_ambient_temperature` 均为 100 K，SI 通用方法写 170 K。β/β′ 的 `_chemical_formula_sum` 位于 CIF 第 44 行，印 C65.50 H63 B Cl3 N3 O，SI Table S1 在同晶体一栏印 C65H63BCl3N3O。保留原始多数据块文件和两种表述。[^cif][^xm][^xa][^xd]

## 光谱与薄膜动力学

| 材料 | 甲苯吸收／PL／FWHM (nm)／能量 FWHM (eV) | 77 K 甲苯 ΔEₛₜ (eV) | 1 wt% 膜 PL (nm)／FWHM (nm)／PLQY (%) | 1 wt% 膜 τp／τd (ns／μs) | 1 wt% 膜 kRISC (s⁻¹) |
| --- | --- | --- | --- | --- | --- |
| BCzBN | 469 / 482 / 24 / 0.12 | 0.12 | 487 / 27 / 95 | 6.2 / 126 | 1.2×10⁴ |
| Cz-O-BN | 454 / 465 / 23 / 0.12 | 0.14 | 470 / 26 / 93 | 8.9 / 53 | 4.1×10⁴ |
| DMAC-O-BN | 453 / 464 / 23 / 0.12 | 0.12 | 470 / 26 / 90 | 9.6 / 49 | 5.1×10⁴ |

SI Figure S10 的 77 K 光谱得到 BCzBN、Cz-O-BN、DMAC-O-BN 的 S₁／T₁ 分别为 2.66／2.54、2.77／2.63、2.73／2.61 eV。Table S3 的甲苯发射对 Cz-O-BN／DMAC-O-BN 给 466／465 nm，主文 Table 1 是 465／464 nm。该表脚注把 λa 称吸收起始，主表把 λabs 称吸收峰。Table S3 波数差栏的表头印 nm⁻¹，Figure S9 绘图单位为 cm⁻¹。正己烷等多数行可用原λ换算复现；三条甲苯及 DMAC-O-BN 二氯甲烷行与按所印波长换算的值不同，表内保留原数字。[^t1][^sol][^lip][^cold]

| 溶剂 | f(ε,n) | BCzBN λa (nm)／λf (nm)／原波数差 | Cz-O-BN λa (nm)／λf (nm)／原波数差 | DMAC-O-BN λa (nm)／λf (nm)／原波数差 |
| --- | --- | --- | --- | --- |
| 正己烷 | 0.001 | 463 / 471 / 367 | 448 / 457 / 440 | 449 / 457 / 390 |
| 甲苯 | 0.013 | 469 / 482 / 489 | 454 / 466 / 521 | 453 / 465 / 477 |
| 丁醚 | 0.096 | 465 / 475 / 453 | 449 / 460 / 533 | 449 / 459 / 485 |
| 异丙醚 | 0.145 | 464 / 475 / 499 | 449 / 460 / 533 | 449 / 459 / 485 |
| 乙醚 | 0.167 | 463 / 473 / 457 | 449 / 460 / 533 | 449 / 460 / 532 |
| 乙酸乙酯 | 0.200 | 465 / 481 / 715 | 449 / 464 / 720 | 449 / 464 / 720 |
| 四氢呋喃 | 0.210 | 466 / 482 / 712 | 451 / 467 / 760 | 449 / 465 / 766 |
| 二氯甲烷 | 0.217 | 467 / 487 / 879 | 451 / 471 / 942 | 451 / 470 / 890 |
| 丙酮 | 0.284 | 465 / 485 / 887 | 449 / 468 / 904 | 449 / 468 / 904 |
| 乙腈 | 0.305 | 465 / 488 / 1013 | 450 / 471 / 991 | 449 / 471 / 1040 |

| 材料 | PhCzBCz 膜掺量 (wt%) | PL (nm) | FWHM (nm／eV) | PLQY (%) | τp (ns) | τd (μs) | kᵣ (×10⁷ s⁻¹) | kₙᵣ (×10⁶ s⁻¹) | kISC (×10⁷ s⁻¹) | kRISC (×10⁴ s⁻¹) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| BCzBN | 1 | 487 | 27 / 0.15 | 95 | 6.2 | 126 | 9.7 | 5.1 | 5.9 | 1.2 |
| BCzBN | 5 | 490 | 34 / 0.18 | 86 | 5.6 | 98 | 9.8 | 15.9 | 6.4 | 1.5 |
| BCzBN | 10 | 492 | 40 / 0.21 | 74 | 4.5 | 75 | 10.0 | 44.9 | 7.7 | 2.0 |
| BCzBN | 15 | 493 | 47 / 0.24 | 62 | 3.7 | 39 | 10.2 | 68.4 | 9.9 | 4.0 |
| BCzBN | 20 | 495 | 50 / 0.25 | 55 | 3.5 | 32 | 10.5 | 90.1 | 8.9 | 4.5 |
| BCzBN | 30 | 496 | 54 / 0.28 | 49 | 2.4 | 16 | 15.0 | 183.3 | 8.3 | 7.8 |
| Cz-O-BN | 1 | 470 | 26 / 0.14 | 93 | 8.9 | 53 | 4.9 | 2.6 | 6.1 | 4.1 |
| Cz-O-BN | 5 | 473 | 27 / 0.15 | 95 | 7.7 | 49 | 5.4 | 4.7 | 7.1 | 4.5 |
| Cz-O-BN | 10 | 475 | 32 / 0.17 | 94 | 6.4 | 44 | 5.6 | 6.9 | 9.3 | 5.6 |
| Cz-O-BN | 15 | 476 | 32 / 0.17 | 89 | 5.3 | 37 | 6.9 | 11.3 | 10.7 | 6.3 |
| Cz-O-BN | 20 | 476 | 33 / 0.17 | 86 | 4.3 | 31 | 8.8 | 19.4 | 12.5 | 7.0 |
| Cz-O-BN | 30 | 477 | 34 / 0.18 | 81 | 3.6 | 26 | 8.9 | 31.2 | 15.8 | 8.9 |
| DMAC-O-BN | 1 | 470 | 26 / 0.14 | 90 | 9.6 | 49 | 3.8 | 3.3 | 6.3 | 5.1 |
| DMAC-O-BN | 5 | 472 | 27 / 0.15 | 92 | 8.7 | 46 | 4.1 | 4.5 | 6.9 | 5.4 |
| DMAC-O-BN | 10 | 474 | 29 / 0.16 | 90 | 7.5 | 44 | 4.4 | 6.5 | 8.2 | 6.0 |
| DMAC-O-BN | 15 | 475 | 30 / 0.16 | 88 | 5.2 | 38 | 6.1 | 10.8 | 11.9 | 7.0 |
| DMAC-O-BN | 20 | 475 | 31 / 0.17 | 81 | 4.3 | 35 | 7.4 | 13.1 | 14.5 | 7.6 |
| DMAC-O-BN | 30 | 476 | 33 / 0.17 | 80 | 2.9 | 30 | 9.0 | 28.3 | 22.6 | 9.0 |

从 1 到 30 wt% 时，BCzBN 的 FWHM 27→54 nm、PLQY 95→49%；Cz-O-BN 为 26→34 nm、93→81%，DMAC-O-BN 为 26→33 nm、90→80%。各中间档按原表，Cz-O-BN 的 5 wt% PLQY 可达到 95%。纯膜 BCzBN 给 508 和 584 nm 及 FWHM 105 nm，另两个纯膜是 480／42 nm 和 481／40 nm。纯膜、薄膜和下节器件各保留配方。[^t1][^films][^rates]

温变 TRPL 及空气／真空对照支持两 O 桥衍生物的 TADF 解释。1 wt% PhCzBCz 膜 Arrhenius 拟合活化能为 0.069／0.066 eV。Figure 4a 中的 S₁/T₁ SOC 从 BCzBN 的 0.07 变为两个代表 α 模型的 0.08／0.10 cm⁻¹。计算总重组能为 0.20／0.20／0.21 eV。作者综合 PES、低频扭转模和速率证据，提出氧诱导 SOC 与自旋振动耦合共同作用。晶体证据覆盖静态构象及堆积；蒸镀膜中构象分布的生成过程是作者根据这些结果提出的解释。[^th][^dv][^trpl][^ea][^ox]

## 直接、无掺杂和磷光敏化 OLED

直接器件堆叠为 ITO／HATCN (10)／TAPC (40)／TCTA (10)／EML (20)／TmPyPB (40)／Liq (1)／Al (100)，厚度为 nm。正文把所给化学全名缩写写作 TATC，结构图和附件材料图使用 TAPC。发光层是 PhCzBCz:终端。器件测试不封装，CIE 与 FWHM 按表脚注取 1000 cd/m²。[^dv][^t2][^xm][^dm]

| 材料 | 掺量 (wt%) | EL (nm) | FWHM (nm) | Vₒₙ (V) | Lmax (cd/m²) | CEmax (cd/A) | PEmax (lm/W) | EQEmax (%) | CIE (x, y) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| BCzBN | 1 | 489 | 27 | 3.2 | 11700 | 40.3 | 39.5 | 21.3 | (0.09, 0.38) |
| BCzBN | 5 | 493 | 31 | 3.1 | 12460 | 64.1 | 64.9 | 25.6 | (0.11, 0.48) |
| BCzBN | 10 | 496 | 40 | 3.1 | 11540 | 63.4 | 63.7 | 23.9 | (0.13, 0.53) |
| BCzBN | 15 | 496 | 46 | 3.0 | 10170 | 59.0 | 61.1 | 20.3 | (0.16, 0.56) |
| BCzBN | 20 | 497 | 50 | 3.0 | 9752 | 47.6 | 49.9 | 17.6 | (0.18, 0.57) |
| BCzBN | 30 | 498 | 55 | 3.0 | 8960 | 45.1 | 47.2 | 16.1 | (0.20, 0.58) |
| Cz-O-BN | 1 | 472 | 27 | 3.1 | 7875 | 30.5 | 30.9 | 22.6 | (0.12, 0.18) |
| Cz-O-BN | 5 | 474 | 28 | 3.0 | 8436 | 36.9 | 38.3 | 27.0 | (0.11, 0.18) |
| Cz-O-BN | 10 | 475 | 30 | 3.0 | 8277 | 43.3 | 45.6 | 30.0 | (0.11, 0.21) |
| Cz-O-BN | 15 | 476 | 32 | 2.9 | 8191 | 49.8 | 55.3 | 30.5 | (0.11, 0.24) |
| Cz-O-BN | 20 | 477 | 33 | 2.9 | 7602 | 51.1 | 50.3 | 30.4 | (0.11, 0.26) |
| Cz-O-BN | 30 | 477 | 34 | 3.0 | 6352 | 45.2 | 42.8 | 25.4 | (0.11, 0.27) |
| DMAC-O-BN | 1 | 471 | 27 | 3.2 | 8329 | 26.3 | 26.8 | 19.9 | (0.12, 0.17) |
| DMAC-O-BN | 5 | 473 | 27 | 3.1 | 7473 | 27.5 | 27.6 | 21.2 | (0.11, 0.16) |
| DMAC-O-BN | 10 | 474 | 29 | 3.1 | 7208 | 34.7 | 35.1 | 24.9 | (0.11, 0.20) |
| DMAC-O-BN | 15 | 475 | 30 | 3.0 | 6884 | 37.8 | 39.6 | 27.0 | (0.11, 0.21) |
| DMAC-O-BN | 20 | 476 | 32 | 3.0 | 6710 | 39.5 | 41.4 | 26.6 | (0.11, 0.23) |
| DMAC-O-BN | 30 | 476 | 33 | 3.0 | 6756 | 39.2 | 41.2 | 24.2 | (0.11, 0.26) |

BCzBN 的 30 wt% 直接 OLED 在 SI Table S6 的 FWHM 是 55 nm，e8 正文写 54 nm；54 nm 同时是该浓度的膜 PL FWHM。未封装的 5 wt% 直接器件以恒流从 500 cd/m² 起测，Cz-O-BN 的 LT50 约 27 h，DMAC-O-BN 约 21 h。[^t2][^bcd][^life]

| 无掺杂终端 | EL (nm) | FWHM (nm) | Vₒₙ (V) | Lmax (cd/m²) | CEmax (cd/A) | PEmax (lm/W) | EQEmax (%) | CIE (x, y) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| BCzBN | 513 | 106 | 3.5 | 4197 | 6.7 | 6.9 | 2.7 | (0.35, 0.56) |
| Cz-O-BN | 482 | 44 | 3.5 | 4510 | 14.3 | 12.8 | 7.5 | (0.13, 0.35) |
| DMAC-O-BN | 482 | 42 | 3.5 | 3544 | 8.7 | 7.8 | 4.5 | (0.12, 0.34) |

对应原始器件表见附件 Table S7。[^neat]

磷光敏化器件用 PhCzBCz、20 wt% FIrpic、2 wt% 终端，EML 为 30 nm。SI Figure S39 给出 ITO／HATCN (10)／TAPC (30)／mCP (5)／EML (30)／PPF (10)／TmPyPB (30)／Liq/Al。该图分别标 EML 前后的阻挡层和不同的传输层厚。Table S8 同时列出 20 wt% 直接器件的定亮度值。DMAC-O-BN 在该行的 CIE x 附件为 0.12，主表为 0.11，其他读数按下表。[^fret][^hfstack][^hf][^t2]

| 终端 | 器件 | EL (nm) | FWHM (nm) | Vₒₙ (V) | Lmax (cd/m²) | CEmax／1000 (cd/A) | PEmax／1000 (lm/W) | EQEmax／1000 (%) | CIE (x, y) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Cz-O-BN | 20 wt% 直接 | 477 | 33 | 2.9 | 7602 | 51.1 / 9.2 | 50.3 / 6.1 | 30.4 / 11.2 | (0.11, 0.26) |
| Cz-O-BN | 2 wt% 终端＋20 wt% FIrpic | 471 | 29 | 2.7 | 38585 | 50.9 / 42.3 | 58.9 / 34.4 | 33.7 / 25.4 | (0.12, 0.21) |
| DMAC-O-BN | 20 wt% 直接 | 476 | 32 | 3.0 | 6710 | 39.5 / 6.9 | 41.4 / 4.2 | 26.6 / 9.7 | (0.11, 0.23) |
| DMAC-O-BN | 2 wt% 终端＋20 wt% FIrpic | 471 | 29 | 2.7 | 25771 | 43.2 / 29.4 | 52.2 / 23.7 | 28.8 / 20.1 | (0.12, 0.20) |

## 相关研究

[[li-2024-th-bn|Th-BN 的五元噻吩置换]] 的 Figure 1 用 DtBuCzB 称呼相同苯中心母体，参照膜主体为 mCBP，可与本文的 PhCzBCz 实验分别查看。[[guo-2025-po-bczbn|PO-BCzBN]] 则以同一母体采用共价 P═O 锁定。[[jin-2024-idad-bncz|IDAD-BNCz／TIDAD-BNCz]] [46] 使用 PhCzBCz 测不同掺量，也是本文 Hirshfeld 段引用的对照。[[an-2025-5cz-bn|5Cz-BN]] [58] 和 [[li-2026-methyl-bn|DABNA-NP 的邻位甲基]] 展示不同抗聚集策略。[^des][^cv][^refs]

## 来源信息

[^id]: [主文电子页 1，题名、摘要与 DOI](/moegirl-demo/raw-assets/papers/gan-2026-pendulum-bn.pdf#page=1)。Xiangqin Gan 等，*Chemical Science* 17（2026）12468–12477。本地 PDF 为 DOI 标注版，按电子页定位。[正式期刊版，PubMed Central](https://pmc.ncbi.nlm.nih.gov/articles/PMC13182275/)。
[^des]: [主文电子页 2，Figure 1 分子策略](/moegirl-demo/raw-assets/papers/gan-2026-pendulum-bn.pdf#page=2)。
[^packing]: [主文电子页 3，Figure 2 构象与堆积](/moegirl-demo/raw-assets/papers/gan-2026-pendulum-bn.pdf#page=3)。
[^cv]: [主文电子页 4，CV／DPV 和单晶讨论](/moegirl-demo/raw-assets/papers/gan-2026-pendulum-bn.pdf#page=4)。
[^t1]: [主文电子页 5，Table 1 溶液与薄膜](/moegirl-demo/raw-assets/papers/gan-2026-pendulum-bn.pdf#page=5)。
[^th]: [主文电子页 6，Figure 4 理论和机制说明](/moegirl-demo/raw-assets/papers/gan-2026-pendulum-bn.pdf#page=6)。
[^dv]: [主文电子页 7，Figure 5 和器件层序](/moegirl-demo/raw-assets/papers/gan-2026-pendulum-bn.pdf#page=7)。
[^t2]: [主文电子页 8，Table 2、寿命与敏化器件](/moegirl-demo/raw-assets/papers/gan-2026-pendulum-bn.pdf#page=8)。
[^refs]: [主文电子页 10，References [46]、[58] 和 CCDC](/moegirl-demo/raw-assets/papers/gan-2026-pendulum-bn.pdf#page=10)。
[^cif]: [出版商完整 CIF](/moegirl-demo/raw-assets/papers/gan-2026-pendulum-bn-crystal.cif)。
[^xm]: [SI 电子页 7，单晶及真空蒸镀方法](/moegirl-demo/raw-assets/papers/gan-2026-pendulum-bn-si.pdf#page=7)。
[^dm]: [SI 电子页 45，Figure S30 直接器件材料](/moegirl-demo/raw-assets/papers/gan-2026-pendulum-bn-si.pdf#page=45)。
[^syn1]: [SI 电子页 9，Cz-O-BN 分离](/moegirl-demo/raw-assets/papers/gan-2026-pendulum-bn-si.pdf#page=9)。
[^syn2]: [SI 电子页 10，DMAC-O-BN 分离](/moegirl-demo/raw-assets/papers/gan-2026-pendulum-bn-si.pdf#page=10)。
[^thermal]: [SI 电子页 11，Figure S1](/moegirl-demo/raw-assets/papers/gan-2026-pendulum-bn-si.pdf#page=11)。
[^xa]: [SI 电子页 13，Table S1](/moegirl-demo/raw-assets/papers/gan-2026-pendulum-bn-si.pdf#page=13)。
[^xd]: [SI 电子页 14，Table S2](/moegirl-demo/raw-assets/papers/gan-2026-pendulum-bn-si.pdf#page=14)。
[^beta]: [SI 电子页 15，Figure S3 β/β′](/moegirl-demo/raw-assets/papers/gan-2026-pendulum-bn-si.pdf#page=15)。
[^lip]: [SI 电子页 21，Figure S9，拟合和单位](/moegirl-demo/raw-assets/papers/gan-2026-pendulum-bn-si.pdf#page=21)。
[^sol]: [SI 电子页 22，Table S3 十种溶剂](/moegirl-demo/raw-assets/papers/gan-2026-pendulum-bn-si.pdf#page=22)。
[^cold]: [SI 电子页 23，Figure S10 的 77 K 光谱](/moegirl-demo/raw-assets/papers/gan-2026-pendulum-bn-si.pdf#page=23)。
[^trpl]: [SI 电子页 25，Figure S12](/moegirl-demo/raw-assets/papers/gan-2026-pendulum-bn-si.pdf#page=25)。
[^ea]: [SI 电子页 26，Figure S13 的 Arrhenius 拟合](/moegirl-demo/raw-assets/papers/gan-2026-pendulum-bn-si.pdf#page=26)。
[^ox]: [SI 电子页 27，Figure S14 的空气／真空对照](/moegirl-demo/raw-assets/papers/gan-2026-pendulum-bn-si.pdf#page=27)。
[^films]: [SI 电子页 29，Table S4 薄膜光谱](/moegirl-demo/raw-assets/papers/gan-2026-pendulum-bn-si.pdf#page=29)。
[^rates]: [SI 电子页 30，Table S5 薄膜效率与动力学](/moegirl-demo/raw-assets/papers/gan-2026-pendulum-bn-si.pdf#page=30)。
[^bcd]: [SI 电子页 47，Table S6 BCzBN 直接器件](/moegirl-demo/raw-assets/papers/gan-2026-pendulum-bn-si.pdf#page=47)。
[^neat]: [SI 电子页 50，Table S7 无掺杂器件](/moegirl-demo/raw-assets/papers/gan-2026-pendulum-bn-si.pdf#page=50)。
[^life]: [SI 电子页 51，Figure S34 恒流寿命](/moegirl-demo/raw-assets/papers/gan-2026-pendulum-bn-si.pdf#page=51)。
[^fret]: [SI 电子页 52，Figure S35 光谱重叠](/moegirl-demo/raw-assets/papers/gan-2026-pendulum-bn-si.pdf#page=52)。
[^hfstack]: [SI 电子页 56，Figure S39 FIrpic 器件配置](/moegirl-demo/raw-assets/papers/gan-2026-pendulum-bn-si.pdf#page=56)。
[^hf]: [SI 电子页 57，Table S8 定亮度效率与敏化器件](/moegirl-demo/raw-assets/papers/gan-2026-pendulum-bn-si.pdf#page=57)。
