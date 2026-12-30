---
page_id: wang-2025-phbczbn-red.md
kind: entry
title: PhCzBN／PhBCzBN／BCzBN 的轨道离域与磷光敏化纯红 OLED
description: 对照三个共轭扩展发光体的甲苯、薄膜、直接器件与两档敏化器件，保留 SI 和 CIF 的实验条件页位。
aliases:
- Xiaowei Wang 2025
- PhCzBN
- PhBCzBN
- CCDC 2373696
- 10.1039/d5sc01439e
- BCzBN（Wang2025红光骨架）
keywords:
- 纯红
- 多重共振
- 共轭扩展
- 跃迁偶极取向
- 磷光敏化
- DMIC-TRZ
- 振动分辨谱
legacy_kind: paper
---

# PhCzBN／PhBCzBN／BCzBN 的轨道离域与磷光敏化纯红 OLED


Wang 等逐步扩展 para-B/O 嵌入骨架的咔唑共轭区域，得到 PhCzBN、PhBCzBN、BCzBN。三者在稀甲苯的 PL 峰分别为 609、623、631 nm。采用 20 wt% Ir(mphmq)₂tmd 和 1 wt% BCzBN 的敏化器件 EL 为 636 nm，CIE 为 (0.700, 0.300)，峰值 EQE 为 33.8%，在 1,000 cd/m² 为 12.5%。[^structure][^pl][^table]

## 同名缩写与结构识别

本文的BCzBN指含B/O的扩展红光骨架；[[gan-2026-pendulum-bn|Gan等蓝光BCzBN母体]] 是不同结构。结构化记录以“BCzBN（Wang2025红光骨架）”标明来源，正文仍保留原文简称。结构可从[本篇电子页3](/moegirl-demo/raw-assets/papers/wang-2025-phbczbn-red.pdf#page=3)和对方论文的设计图核对，不能仅凭同名合并性能。

## 共轭扩展与单晶

Fig. 1 所示前线轨道由 B3LYP/6-31G(d,p) 计算。作者观察到保留原多重共振核内的交替分布，同时随咔唑片段扩展向外离域。SCS-CC2/cc-pVDZ 给三组计算 S₁/T₁ 依次为 2.43／2.21、2.40／2.18、2.32／2.11 eV。计算能级与下表的实验冻溶液值分别登记。[^structure][^method]

BCzBN 单晶中图示平面 A/B 二面角 14°、交错堆积距离 3.35 Å。SI Table S1 和 CCDC 2373696 原始 CIF 都给出三方 R −3、170 K、Ga Kα（1.34139 Å）。SI 的方法文字另写 150 K 和 Mo Kα（0.71073 Å）。CIF 的 `data_230310_ht_28_0m` 数据块列出空间群、精修晶胞与实际采集条件。[^crystal]

## 溶液与薄膜

| 发光体 | 甲苯吸收／PL／带宽（nm） | 77 K 甲苯 S₁／T₁／ΔE_ST（eV） | 膜 PL／带宽／PLQY（nm／nm／%） | 膜 τPF／τDF（ns／ms） | 膜水平偶极比例 |
|---|---:|---:|---:|---:|---:|
| PhCzBN | 590 / 609 / 32 | 2.10 / 1.85 / 0.25 | 614 / 35 / 90% | 12.4 / 0.91 | 91.7% |
| PhBCzBN | 596 / 623 / 37 | 2.08 / 1.85 / 0.23 | 627 / 41 / 92% | 8.3 / 0.82 | 98.8% |
| BCzBN | 605 / 631 / 37 | 2.05 / 1.82 / 0.23 | 636 / 41 / 94% | 5.7 / 0.68 | 99.6% |

室温甲苯为 1 × 10⁻⁵ M。三种膜都是 DMIC-TRZ／1 wt% 末端发光体。瞬态显示 ns 瞬时和 ms 延迟分量。主文报告据光物理估算的 kᵣ 为 7.3×10⁷、1.1×10⁸、1.6×10⁸ s⁻¹。论文未报告可录入的 k_RISC。[^pl][^film]

MOMAP 模拟的振动分辨发射带宽依次为 784、971、1,062 cm⁻¹。模拟图中可见较强耦合主要在低频区。将模拟波数带宽与实验 nm 或 eV 带宽对照时，保留各自单位及谱形。SI Fig. S26a 内部把第一条曲线也写作 PhBCzBN。取向比例依据主文 Table 1 及 Fig. S26 图注顺序，给 PhCzBN 91.7%、PhBCzBN 98.8%、BCzBN 99.6%。[^pl][^film]

## 直接与磷光敏化 OLED

直接器件在 DMIC-TRZ 中掺入 1 wt% 末端发光体，PhCzBN、PhBCzBN、BCzBN 的 EL 峰和带宽分别为 612／36、627／42、636／42 nm，峰值 EQE 为 12.2%、18.4%、13.9%。三组真空蒸镀器件的叠层见 Fig. S28 和主文，敏化 1 wt% 组的发光层为 79 wt% DMIC-TRZ、20 wt% Ir(mphmq)₂tmd 和 1 wt% 末端。作者依据低终端掺量和给受体光谱重叠判断，FRET 在敏化能量转移中占主要作用。[^direct][^hf]

| 发光体 | 末端质量分数 | V_on（V） | EL 峰／带宽（nm） | 最大亮度（cd/m²） | 最大 CE／PE（cd/A／lm/W） | EQE 峰值／100／1,000 cd/m²（%） | CIE (x, y) |
|---|---:|---:|---:|---:|---:|---:|---|
| PhCzBN | 1% | 2.6 | 614 / 40 (0.13 eV) | 78,590 | 42.5 / 47.6 | 31.5 / 28.6 / 23.0 | (0.664, 0.336) |
| PhBCzBN | 1% | 2.6 | 626 / 44 (0.14 eV) | 57,971 | 30.5 / 35.6 | 33.6 / 24.3 / 15.4 | (0.682, 0.317) |
| BCzBN | 1% | 2.6 | 636 / 44 (0.14 eV) | 46,568 | 27.7 / 36.2 | 33.8 / 20.2 / 12.5 | (0.700, 0.300) |
| PhCzBN | 2% | 2.6 | 615 / 39 (0.13 eV) | 72,028 | 40.7 / 46.6 | 30.9 / 26.7 / 19.0 | (0.668, 0.332) |
| PhBCzBN | 2% | 2.6 | 627 / 44 (0.14 eV) | 19,930 | 20.0 / 26.1 | 22.0 / 7.1 / 3.4 | (0.674, 0.320) |
| BCzBN | 2% | 2.6 | 639 / 45 (0.15 eV) | 14,295 | 13.0 / 17.0 | 23.3 / 7.1 / 4.1 | (0.693, 0.306) |

上三行取主文 Table 2，下三行取 SI Table S2 的 2 wt% 敏化器件，后者未在图表独立重写敏化剂比例。2 wt% 时，PhCzBN 和 BCzBN 带宽在 Fig. S29a 标为 38、46 nm，在 Table S2 为 39、45 nm。PhCzBN 的 SI 色坐标用两个小数点相连，依表头读为 (0.668, 0.332)。V_on 在 1 cd/m² 定义。补充方法报告在环境条件下测量未封装器件，文中未给运行寿命。[^table][^two][^method]

## 与其他论文的关系

- 本文引文 13b 是 [[hua-2024-pxz-r-bn|PXZ-R-BN／BCz-R-BN 的近红外前作]]，同样在共轭扩展体系考察直接与磷光敏化器件。前作的 Pt-1 配方、辐亮度和电流密度分档独立于本文的 Ir(mphmq)₂tmd 和亮度分档。两个研究中的 BCz-R-BN 与 BCzBN 也分别命名。[^prior]
- [[lee-2026-bn-gyr-one-pot|BN-G／BN-Y／BN-R 一锅分流研究]]、[[wang-2026-snbo-dnbo|SNBO／DNBO 研究]]和 [[wei-2026-bnpxz-bnptz-preprint|BNPXZ／BNPTZ 预印本]]均直接引用本文 DOI，可顺着参考文献追溯红光骨架和器件对照。[^later]

## 来源信息

Xiaowei Wang、Tao Hua、Nengquan Li 等，Chemical Science 16（2025），7495–7502。目录原件为在线先发 PDF，页位以本地电子页为准。与同 DOI 正式卷期版对照检查了题录、主要图表和逐页正文。[正式论文 DOI](https://doi.org/10.1039/d5sc01439e) · [本地论文](/moegirl-demo/raw-assets/papers/wang-2025-phbczbn-red.pdf#page=1) · [本地补充资料](/moegirl-demo/raw-assets/papers/wang-2025-phbczbn-red-si.pdf#page=1) · [PMC 卷期版](https://pmc.ncbi.nlm.nih.gov/articles/PMC11951165/) · [PMC 开放补充原件](https://pmc-oa-opendata.s3.amazonaws.com/PMC11951165.2/SC-016-D5SC01439E-s001.pdf)。

[^structure]: [电子页 3，Scheme 1、Fig. 1 计算与晶体](/moegirl-demo/raw-assets/papers/wang-2025-phbczbn-red.pdf#page=3) · [电子页 4，轨道与位点分析](/moegirl-demo/raw-assets/papers/wang-2025-phbczbn-red.pdf#page=4)。
[^pl]: [电子页 4，PL、动力学与振动模拟正文](/moegirl-demo/raw-assets/papers/wang-2025-phbczbn-red.pdf#page=4) · [电子页 5，Table 1、Fig. 2](/moegirl-demo/raw-assets/papers/wang-2025-phbczbn-red.pdf#page=5)。
[^film]: [SI 电子页 17，Figs. S18–S20](/moegirl-demo/raw-assets/papers/wang-2025-phbczbn-red-si.pdf#page=17) · [SI 电子页 20，Fig. S26](/moegirl-demo/raw-assets/papers/wang-2025-phbczbn-red-si.pdf#page=20)。
[^method]: [SI 电子页 3，计算、CV、TGA](/moegirl-demo/raw-assets/papers/wang-2025-phbczbn-red-si.pdf#page=3) · [SI 电子页 4，光物理和晶体方法文字](/moegirl-demo/raw-assets/papers/wang-2025-phbczbn-red-si.pdf#page=4) · [SI 电子页 5，器件制造与测量](/moegirl-demo/raw-assets/papers/wang-2025-phbczbn-red-si.pdf#page=5)。
[^crystal]: [电子页 3，Fig. 1b](/moegirl-demo/raw-assets/papers/wang-2025-phbczbn-red.pdf#page=3) · [SI 电子页 23，Table S1](/moegirl-demo/raw-assets/papers/wang-2025-phbczbn-red-si.pdf#page=23) · [SI 电子页 4，方法异文](/moegirl-demo/raw-assets/papers/wang-2025-phbczbn-red-si.pdf#page=4) · [本地 CIF，第 64–67、98、149–150 行](/moegirl-demo/raw-assets/papers/wang-2025-phbczbn-red-crystal.cif) · [官方 CIF 原件](https://pmc-oa-opendata.s3.amazonaws.com/PMC11951165.2/SC-016-D5SC01439E-s002.cif)。
[^direct]: [电子页 5，直接器件层序和指标](/moegirl-demo/raw-assets/papers/wang-2025-phbczbn-red.pdf#page=5) · [SI 电子页 21，Fig. S28](/moegirl-demo/raw-assets/papers/wang-2025-phbczbn-red-si.pdf#page=21)。
[^hf]: [电子页 6，Fig. 3 敏化器件](/moegirl-demo/raw-assets/papers/wang-2025-phbczbn-red.pdf#page=6) · [SI 电子页 22，Fig. S30 能量转移光谱重叠](/moegirl-demo/raw-assets/papers/wang-2025-phbczbn-red-si.pdf#page=22)。
[^table]: [电子页 7，Table 2 峰值/分档效率](/moegirl-demo/raw-assets/papers/wang-2025-phbczbn-red.pdf#page=7)。
[^two]: [SI 电子页 22，Fig. S29](/moegirl-demo/raw-assets/papers/wang-2025-phbczbn-red-si.pdf#page=22) · [SI 电子页 24，Table S2](/moegirl-demo/raw-assets/papers/wang-2025-phbczbn-red-si.pdf#page=24)。
[^prior]: [电子页 8，参考文献 13b](/moegirl-demo/raw-assets/papers/wang-2025-phbczbn-red.pdf#page=8) · [Hua 等电子页 5，近红外敏化器件](/moegirl-demo/raw-assets/papers/hua-2024-pxz-r-bn.pdf#page=5)。
[^later]: [Lee 等电子页 9](/moegirl-demo/raw-assets/papers/lee-2026-bn-gyr-one-pot.pdf#page=9) · [Wang 等电子页 9](/moegirl-demo/raw-assets/papers/wang-2026-snbo-dnbo.pdf#page=9) · [Wei 等电子页 19](/moegirl-demo/raw-assets/papers/wei-2026-bnpxz-bnptz-preprint.pdf#page=19)。
