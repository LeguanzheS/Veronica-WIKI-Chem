---
page_id: wang-2026-4tczbncn.md
kind: entry
title: 4TCzBNCN 的共价 TADF 片段与溶液加工绿光 OLED
description: 分开记录共价接入的 TADF 片段和发光层游离敏化剂，核对光物理、计算异文、器件浓度与寿命条件。
aliases:
- Xingtian Wang 2026
- 4TCzBNCN
- 4TCzBN
- CCDC 2481073
- 10.1039/d5sc08829a
keywords:
- 绿光
- 溶液加工
- HF OLED
- MR-TADF
- FRET
- 4TCzBN
- 聚集猝灭
legacy_kind: paper
---

# 4TCzBNCN 的共价 TADF 片段与溶液加工绿光 OLED


Wang 等把具有 4TCzBN 结构特征的体积较大的 TADF 片段共价接到 BCz-BN 核，获得 4TCzBNCN。二元 PhCzBCz 掺杂膜中测得并推算的 PLQY／k_RISC 为 99.4%／4.2 × 10⁶ s⁻¹。三元溶液加工 OLED 又另外加入游离的 4TCzBN，充当外部敏化剂，最优 5 wt% 末端器件的峰值 EQE 为 26.8%。[^design][^pl][^devices]

## 分子结构与光物理

单晶图显示 MR 核与外围咔唑片段的二面角为 52.5–74.6°。文中称相邻 MR 核距离大于 10 Å，作者据此对照浓度增大时的光谱行为。SI Table S1 写空间群 P 1 21/n 1，同时列三斜晶系与非直角晶胞。官方 CCDC 2481073 CIF 的数据块 `data_wxg2_0m_sq_sq` 字段 `_space_group_crystal_system`、`_space_group_IT_number`、`_space_group_name_H-M_alt` 分别为 triclinic、2、P −1。CIF 和 Table S1 同为 150 K，方法概述另写 100 K。空间群采用资料原件字段核对，PDF 中的异文保留。[^crystal]

| 条件 | 数据 |
|---|---|
| 室温 1 × 10⁻⁵ mol/L 甲苯 | 吸收 485 nm（Table 1）、PL 506 nm、FWHM 31 nm（光物理正文） |
| 77 K 甲苯起始边 | S₁ 2.54 eV、T₁ 2.51 eV、ΔE_ST 0.03 eV |
| PhCzBCz／5 wt% 二元膜 | PLQY 99.4%，τPF 25.74 ns，τDF 8.91 μs |
| 从上述薄膜模型推算 | kᵣ 3.86 × 10⁷ s⁻¹，k_RISC 4.2 × 10⁶ s⁻¹ |

Fig. 3b 的瞬态在 520 nm 检测。主文对 1–5 wt% 二元膜报约 509 nm 和 37–39 nm 的峰位、带宽概述，SI Fig. S11 展示浓度曲线。吸收在正文另写 483 nm，结论的溶液带宽为 30 nm。Table 1 的 HOMO／LUMO 为 −5.26／−3.07 eV、光学能隙为 2.19 eV；CV 段另写 −5.45／−3.27 eV。主文 Table 1 中 BCz-BN 物性取自引文 35，用作已有母体对照。[^pl][^refs][^cv]

## 计算态与数据异文

Fig. 4 的 B3LYP/6-31G(d) 气相计算中，4TCzBNCN 的 HOMO/LUMO 为 −5.17／−2.04 eV，S₁ 2.64 eV，T₁、T₂、T₃、T₄ 为 2.38、2.43、2.51、2.79 eV。作者把 S₁、T₁ 归于以 SRCT 为主，将 T₂–T₄ 的空间分布解释为带 LRCT 特征。S₁–T₁、S₁–T₂、S₁–T₃ 的 SOC 分别为 0.370、0.190、0.312 cm⁻¹，SI Table S4 另列 S₁–T₄ 为 0.457 cm⁻¹。较强的 S₁–T₁ SOC 及附近其它通道是作者对自旋转换的计算解释。[^td]

主文图标给 T₁ 2.38 eV、ΔE_ST 0.26 eV；SI Tables S2/S4 将其列为 2.51、0.13 eV，并让标作 T₂ 的态低于 T₁。Table S4 把 T₂ 能隙印为 0.19 eV，而按表中 2.64 和 2.43 eV 两值相减为 0.21 eV。表头写作 Tₙ−S₁，表注却规定正号表示 Tₙ 低于 S₁。上述图表数值各自保留，实验 ΔE_ST 继续使用甲苯 77 K 光谱来源。[^td]

## 发光层配方、FRET 与器件

器件发光层用 PhCzBCz 主体和独立掺入的 4TCzBN 敏化剂，4TCzBNCN 为终端。SI 的配方表给不同的终端比例，未列独立敏化剂分数。由供体 4TCzBN 的 300 K 纯膜瞬时寿命 2.43 ns 与光谱重叠计算，5 wt% 末端体系的 Förster 半径 3.94 nm、平均间距 2.45 nm、效率 94.59%、速率 7.19 × 10⁹ s⁻¹。此模型针对游离的 4TCzBN 向另一分子 4TCzBNCN 的转移。[^fret]

| 4TCzBNCN 末端量 | V_on（V） | 最大亮度（cd/m²） | CE／PE 最大值（cd/A／lm/W） | EQE 峰值（%） | EL 峰／FWHM（nm） | CIE (x, y) |
|---|---:|---:|---:|---:|---:|---|
| 1 wt% | 3.6 | 9,687 | 29.1 / 19 | 9.6 | 508 / 40 | (0.15, 0.55) |
| 3 wt% | 3.6 | 9,912 | 44.2 / 30.7 | 13.6 | 512 / 40 | (0.17, 0.63) |
| 5 wt% | 3.2 | 10,320 | 61.7 / 60.4 | 26.8 | 512 / 38 | (0.16, 0.63) |
| 7 wt% | 3.6 | 8,751 | 40.8 / 35.5 | 15.1 | 514 / 39 | (0.17, 0.65) |
| 15 wt% | 3.6 | 5,061 | 33.7 / 29.3 | 11.4 | 516 / 41 | (0.19, 0.66) |
| 无末端 | 3.2 | 4,882 | 3.89 / 1.8 | 1.57 | 523 / 60.2 | (0.27, 0.64) |

SI Table S3 对 1–15 wt% 给 EL 508–516 nm、FWHM 38–41 nm，无末端对照另为 523／60.2 nm。主文把无末端对照也写进 508–516 nm 的句子，逐配方使用原表。Fig. 5d 横轴实际为电流密度，器件表未报告按指定亮度的 EQE。层序在主文写 PEDOT:PSS 35 nm、TmPyPB 50 nm；Fig. 5a 标 30／45 nm，SI 方法的总层序写 35／45 nm，制备段又写 PEDOT:PSS 30 nm。两层厚度保留来源差异。[^devices][^stack]

最优 5 wt% 器件的寿命试验在初始 1,000 cd/m² 进行。SI 说明未封装样品在氩气容器中转运一整天后测试。Fig. S18 的归一 EL 强度曲线约在 4–5 min 过 50%。这是图读约值，主文无精确寿命数。[^life]

## 与其他论文的关系

- [[fatahi-2026-spac-dbn-fret|SpAc-DBN 的分子内 FRET]]用共价连接分子与物理混合物的光谱对照分析分子内能量转移。本篇数值化的 FRET 来自游离 4TCzBN/4TCzBNCN 共掺模型，另有共价取代对单个发光体电子态的作用。[^fret][^fatahi]
- [[xiao-2026-dbtpbn-preprint|DBTPBN 浓度猝灭研究]]、[[wang-2026-4cztps|4CzTPS 主体与蓝光器件]]、[[fathima-2026-bn-me-btcz|BN-Me-BTCz 两异构体]]的参考文献均直接列出本篇 DOI，可与各自的抗聚集设计及发光层配方并读。[^later]

## 来源信息

Xingtian Wang、Jianxing Chen、Songqian Ni 等，Chemical Science 17（2026），6702–6709。目录原件为同 DOI 的在线先发 PDF，页位依本地电子页 1–8。正式卷期版与目录原件逐页文字核对见相同主体文本和表图内容。[正式论文 DOI](https://doi.org/10.1039/d5sc08829a) · [本地原文](/moegirl-demo/raw-assets/papers/wang-2026-4tczbncn.pdf#page=1) · [本地补充资料](/moegirl-demo/raw-assets/papers/wang-2026-4tczbncn-si.pdf#page=1) · [PMC 正式卷期版](https://pmc.ncbi.nlm.nih.gov/articles/PMC12892133/) · [PMC 开放补充原件](https://pmc-oa-opendata.s3.amazonaws.com/PMC12892133.2/SC-017-D5SC08829A-s001.pdf)。

[^design]: [电子页 2，Fig. 1 分子设计](/moegirl-demo/raw-assets/papers/wang-2026-4tczbncn.pdf#page=2) · [电子页 3，Fig. 2](/moegirl-demo/raw-assets/papers/wang-2026-4tczbncn.pdf#page=3)。
[^crystal]: [电子页 3，Fig. 2 晶体几何](/moegirl-demo/raw-assets/papers/wang-2026-4tczbncn.pdf#page=3) · [SI 电子页 15，Table S1](/moegirl-demo/raw-assets/papers/wang-2026-4tczbncn-si.pdf#page=15) · [SI 电子页 2，仪器方法](/moegirl-demo/raw-assets/papers/wang-2026-4tczbncn-si.pdf#page=2) · [本地 CIF，数据块第 65–68 行](/moegirl-demo/raw-assets/papers/wang-2026-4tczbncn-crystal.cif) · [PMC 开放原件](https://pmc-oa-opendata.s3.amazonaws.com/PMC12892133.2/SC-017-D5SC08829A-s002.cif)。
[^pl]: [电子页 3，吸收讨论](/moegirl-demo/raw-assets/papers/wang-2026-4tczbncn.pdf#page=3) · [电子页 4，Table 1 与 Fig. 3](/moegirl-demo/raw-assets/papers/wang-2026-4tczbncn.pdf#page=4) · [SI 电子页 8–9，Figs. S10–S11](/moegirl-demo/raw-assets/papers/wang-2026-4tczbncn-si.pdf#page=8) · [电子页 7，结论](/moegirl-demo/raw-assets/papers/wang-2026-4tczbncn.pdf#page=7)。
[^cv]: [电子页 6，CV 与 TGA 段](/moegirl-demo/raw-assets/papers/wang-2026-4tczbncn.pdf#page=6) · [SI 电子页 11，Figs. S13–S14](/moegirl-demo/raw-assets/papers/wang-2026-4tczbncn-si.pdf#page=11)。
[^td]: [电子页 5，Fig. 4 及计算讨论](/moegirl-demo/raw-assets/papers/wang-2026-4tczbncn.pdf#page=5) · [SI 电子页 16，Tables S2、S4](/moegirl-demo/raw-assets/papers/wang-2026-4tczbncn-si.pdf#page=16)。
[^fret]: [电子页 6，游离敏化剂](/moegirl-demo/raw-assets/papers/wang-2026-4tczbncn.pdf#page=6) · [SI 电子页 12，Fig. S16 光谱重叠](/moegirl-demo/raw-assets/papers/wang-2026-4tczbncn-si.pdf#page=12) · [SI 电子页 14，Fig. S19](/moegirl-demo/raw-assets/papers/wang-2026-4tczbncn-si.pdf#page=14) · [SI 电子页 18，Table S5](/moegirl-demo/raw-assets/papers/wang-2026-4tczbncn-si.pdf#page=18)。
[^devices]: [电子页 7，Table 2](/moegirl-demo/raw-assets/papers/wang-2026-4tczbncn.pdf#page=7) · [SI 电子页 16，Table S3](/moegirl-demo/raw-assets/papers/wang-2026-4tczbncn-si.pdf#page=16) · [SI 电子页 13，Fig. S17](/moegirl-demo/raw-assets/papers/wang-2026-4tczbncn-si.pdf#page=13)。
[^stack]: [电子页 6，器件层序文字及 Fig. 5](/moegirl-demo/raw-assets/papers/wang-2026-4tczbncn.pdf#page=6) · [SI 电子页 2，器件方法](/moegirl-demo/raw-assets/papers/wang-2026-4tczbncn-si.pdf#page=2)。
[^life]: [电子页 7，测试亮度](/moegirl-demo/raw-assets/papers/wang-2026-4tczbncn.pdf#page=7) · [SI 电子页 14，Fig. S18 条件及归一化曲线](/moegirl-demo/raw-assets/papers/wang-2026-4tczbncn-si.pdf#page=14)。
[^refs]: [电子页 8，参考文献 35](/moegirl-demo/raw-assets/papers/wang-2026-4tczbncn.pdf#page=8) · [Xu 2020 的 BCz-BN 前作](https://doi.org/10.1002/adom.201902142)。
[^fatahi]: [Fatahi 等电子页 5，Fig. 4 与分子／混合物对照](/moegirl-demo/raw-assets/papers/fatahi-2026-spac-dbn-fret.pdf#page=5) · [电子页 10，Fig. 8](/moegirl-demo/raw-assets/papers/fatahi-2026-spac-dbn-fret.pdf#page=10)。
[^later]: [Xiao 等预印本电子页 16](/moegirl-demo/raw-assets/papers/xiao-2026-dbtpbn-preprint.pdf#page=16) · [Wang 等 4CzTPS 研究电子页 11](/moegirl-demo/raw-assets/papers/wang-2026-4cztps.pdf#page=11) · [Fathima 等电子页 11](/moegirl-demo/raw-assets/papers/fathima-2026-bn-me-btcz.pdf#page=11)。
