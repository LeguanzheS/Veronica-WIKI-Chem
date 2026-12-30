---
page_id: lei-2026-httm-bncz.md
kind: entry
title: HTTM-BNCz 的立体屏蔽、高掺杂 OLED 和同层超荧光
description: Qin Lei 等以含氯的立体体积较大端基修饰 BNCz，比较 3–30 wt% 掺杂器件及 2FTRZ-SFAC 共掺超荧光。
aliases:
- HTTM-BNCz
- HTTM-BNCZ（原表）
- Lei 2026 high doping steric hindrance
- 10.1002/lpor.202502469
keywords:
- BNCz
- 空间位阻
- 浓度猝灭
- 高掺杂
- mCBP-oCN
- 超荧光
- OLED
legacy_kind: paper
---

# HTTM-BNCz 的立体屏蔽、高掺杂 OLED 和同层超荧光


Lei 等以 HTTM 体积较大的侧基干预 BNCz 的堆积，研究高掺杂直接器件与超荧光配方。各浓度以及直接发光、同层共掺器件分别记录。[原文](/moegirl-demo/raw-assets/papers/lei-2026-httm-bncz.pdf#page=1)

## 结构与光物理

HTTM-BNCz 在 BNCz 骨架的硼对位接上三(2,4,6-三氯苯基)甲烷（HTTM）基团。作者以该基团的非共轭螺旋桨状外形与邻位氯的体积解释对堆积的干预。DFT 正文给 HTTM–BNCz 间约 39° 扭转，Fig. 1B 给 S₀→S₁ RMSD 0.4395 Å。前线轨道主要在 BNCz 核，LUMO 略延伸到侧基。主文未列详细计算基组，也没有该分子单晶中堆积距离的实测数值。[结构和合成](/moegirl-demo/raw-assets/papers/lei-2026-httm-bncz.pdf#page=2) · [Fig. 1](/moegirl-demo/raw-assets/papers/lei-2026-httm-bncz.pdf#page=3)

| 介质和条件 | 原文读数 |
|---|---|
| 10⁻⁵ M 甲苯，室温光谱 | SRCT 吸收 472 nm，PL 494 nm，PL FWHM 26 nm |
| 77 K 稳态荧光/磷光高能起始边 | ΔEₛₜ = 0.05 eV；SI 样品细节未取得 |
| 3 wt% HTTM-BNCz / mCBP-oCN 膜 | PL 502 nm；300 K 的 τp 5.98 ns、τd 67.33 μs；模型 k_RISC = 1.57 × 10⁵ s⁻¹ |
| Table 1 的绝对 PLQY | 93.2%，氮气积分球；原表未明确该数的精确浓度或介质 |
| 氮气中 3、6、10、20、30 wt% 掺杂膜 | 正文转述 PLQY 93%–99%，逐浓度具体读数在 SI Fig. S7 |
| 样品 THF/水，水分数 90 vol% | 仍有相对强的 PL，FWHM 26 nm；与随浓度变化的器件 EL 属不同测量 |
| 干燥 DCM 循环伏安估算；TGA | HOMO/LUMO −5.37/−2.75 eV；5% 失重 T_d 500 °C |

正文把 3 wt% 寿命讨论的图号写为 Figure 1E；实际瞬态曲线是 Figure 2A/B，Figure 1E 是稳态膜 PL。CV 正文写二茂铁内标，Fig. 2F 横轴标 Ag/Ag⁺，以上轨道值按作者换算值保留。THF/水测量用以观察聚集后发光强度趋势；其中水分数 90% 的 PL 宽度与高浓度 OLED 的 EL 带宽可分别查证。[§2 与 Table 1](/moegirl-demo/raw-assets/papers/lei-2026-httm-bncz.pdf#page=3) · [Fig. 2](/moegirl-demo/raw-assets/papers/lei-2026-httm-bncz.pdf#page=4)

## 五个直接器件与三个共掺配方

直接器件采用 ITO/HATCN (10 nm)/TAPC (40 nm)/TCTA (5 nm)/mCP (5 nm)/HTTM-BNCz:mCBP-oCN (20 nm)/PPF (5 nm)/TmPyPB (40 nm)/LiF (1 nm)/Al。下表开启电压均按 1 cd/m²，Table 2 给出峰值 EQE，固定亮度下 EQE 仅见 Figure 3 的曲线。[层序](/moegirl-demo/raw-assets/papers/lei-2026-httm-bncz.pdf#page=4) · [Fig. 3 与 Table 2](/moegirl-demo/raw-assets/papers/lei-2026-httm-bncz.pdf#page=5)

| HTTM-BNCz 掺杂 | 1 cd/m² 电压 (V) | 最大 CE (cd/A) | 最大 PE (lm/W) | 峰值 EQE (%) | EL / FWHM (nm) | CIE x, y |
|---|---:|---:|---:|---:|---|---|
| 3 wt% | 2.9 | 67.8 | 66.6 | 24.2 | 500 / 32 | 0.14, 0.58 |
| 6 wt% | 2.9 | 69.3 | 70.1 | 24.0 | 500 / 33 | 0.16, 0.58 |
| 10 wt% | 2.7 | 97.6 | 98.7 | 27.3 | 512 / 56 | 0.26, 0.61 |
| 20 wt% | 2.8 | 97.9 | 99.2 | 26.7 | 518 / 61 | 0.26, 0.65 |
| 30 wt% | 2.7 | 95.9 | 100.4 | 25.6 | 520 / 63 | 0.30, 0.62 |

由 3 wt% 增加到 30 wt%，器件峰值 EQE 保持在 24.0%–27.3% 范围，EL 同时红移和增宽。27.3% 是 10 wt% 的效率，100.4 lm/W 是 30 wt% 的功率效率，分别来自表内不同器件。[Table 2](/moegirl-demo/raw-assets/papers/lei-2026-httm-bncz.pdf#page=5)

H1/H2/H3 在同一发光层内共掺固定 3 wt% HTTM-BNCz，2FTRZ-SFAC 敏化剂分别为 10/15/20 wt%，其余为 mCBP-oCN。分开的溶液光谱重叠支持 FRET 的可能性，主文没有定量 FRET 速率。H3 的峰值 EQE 30.1%，最大 CE 74.6 cd/A、PE 79.3 lm/W，FWHM 29 nm。文中给 26.8% 和 17.5%，对应 Fig. 4E 亮度轴的 100 和 1,000 cd/m²；正文把面积单位印成 cm²。H1/H2 的逐行数值指向 SI Table S2，主文 Fig. 4 只用作谱形和趋势核对。文中讨论了电压和亮度变化下的光谱稳定性；原文未给运行寿命数据。[Fig. 4 与 H3 描述](/moegirl-demo/raw-assets/papers/lei-2026-httm-bncz.pdf#page=6)

## 与库内文献的关系

- [[tang-2026-helical-dt-bon|Tang 的螺旋高掺杂发射体]] 以 Ref. 28 引本文。Tang 的 DT-BOO、DT-BON2、DT-BON1 与 HTTM-BNCz 采用不同结构。[Tang 引用页](/moegirl-demo/raw-assets/papers/tang-2026-helical-dt-bon.pdf#page=13) · [Lei 结构](/moegirl-demo/raw-assets/papers/lei-2026-httm-bncz.pdf#page=2)
- [[wang-2024-bn-mp-cmcp|Wang 的多外围位阻研究]] 是 Ref. 46，给出不同外围基团控制高掺杂堆积的原始对照。[Lei 的聚集态讨论](/moegirl-demo/raw-assets/papers/lei-2026-httm-bncz.pdf#page=3) · [Wang 单晶](/moegirl-demo/raw-assets/papers/wang-2024-bn-mp-cmcp.pdf#page=5)
- [[wang-2024-blue-interlayer-hf|Wang 的层间敏化]] 与 [[zhang-2020-t-dabna|Zhang 的敏化深蓝器件]] 是 Ref. 41 和 35。Lei 的 H 系列把敏化剂和终端发射体共掺于一个发光层，并与层间方案各自保留构型证据。[Lei 参考文献](/moegirl-demo/raw-assets/papers/lei-2026-httm-bncz.pdf#page=8) · [Lei Fig. 4](/moegirl-demo/raw-assets/papers/lei-2026-httm-bncz.pdf#page=6) · [Wang 分层示意](/moegirl-demo/raw-assets/papers/wang-2024-blue-interlayer-hf.pdf#page=2)
- [[zhang-2026-spirobn-dexter|Zhang 的螺芴屏蔽]] 同样测量高掺杂器件，但接入的端基、薄膜主体和敏化层组合各自独立。Zhang 的估算 DET 速率没有转用到本篇。[Lei 浓度器件](/moegirl-demo/raw-assets/papers/lei-2026-httm-bncz.pdf#page=5) · [Zhang 传能分析](/moegirl-demo/raw-assets/papers/zhang-2026-spirobn-dexter.pdf#page=5)

## 来源信息

Qin Lei、Zhangshan Liu、Ting Guo、Ruming Jiang、Liping Si、Zujin Zhao，*Laser & Photonics Reviews* 20(8), e02469 (2026)，网络首发为 2025-12-18。8 页正式版。出版社列有 Word 补充材料 lpor70776-sup-0001-SuppMat.docx，本次未取得。SI 中非敏化对比、各浓度膜 PLQY 和 H1/H2 的明细保留为待核出处。[主文 PDF](/moegirl-demo/raw-assets/papers/lei-2026-httm-bncz.pdf#page=1) · [出版 DOI](https://doi.org/10.1002/lpor.202502469) · [出版社补充材料目录](https://onlinelibrary.wiley.com/doi/10.1002/lpor.202502469#support-information-section)
