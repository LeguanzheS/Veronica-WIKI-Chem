---
page_id: wu-2025-tbdon.md
title: 三硼 TBDON 的激发态与同层 DMAC-DPS 蓝光器件
description: 核对三硼 B／O／N 骨架，区分溶液、3／4 wt% 二元薄膜、三元共掺以及主文和补充器件数据。
aliases:
- Sen Wu 2025
- Dongyang Chen TBDON
- TBDON
- three-boron B/O/N
keywords:
- 三硼
- DOBNA
- ADBNA
- 蓝光
- 高位三重态
- DMAC-DPS
- OLED
kind: entry
legacy_kind: paper
---

# 三硼 TBDON 的激发态与同层 DMAC-DPS 蓝光器件


TBDON 将 DOBNA 与 ADBNA 型片段合并到三硼 B／O／N 稠环。主文 3 wt% 2,6-DCzPPy 膜的 PL 为 472 nm／28 nm，PLQY 为 88%。4 wt% 二元直接 OLED 的峰值 EQE 是 24.4%，用 2 wt% TBDON 终端与 20 wt% DMAC-DPS 同层共掺，峰值提高到 28.1%。正文、主表和附件中另有少数条件和读数冲突，按页列出。[^id][^film][^el]

## 三硼骨架和理论通道

单晶 CCDC 2431387 有 53.48(9)° 的 DOBNA 与相邻芳环二面角，两个均三甲苯基分别为 73.89(12)° 和 84.67(12)°。N₂ 下 TGA 5 wt% 失重为 374 °C。在无氧 DCM 中，DPV 氧化／还原首峰对 SCE 为 1.33／−1.73 V，换算 HOMO/LUMO 为 −5.67／−2.61 eV。[^xtal][^cv]

PBE0/6-31G(d,p) 气相模型的 HOMO/LUMO 为 −5.59／−1.83 eV。另用 SCS-ADC(2)/cc-pVDZ 计算，S₁/T₁ 为 3.06/2.96 eV，间隙为 0.10 eV，S₂/T₂ 为 3.61/3.35 eV，S₁ 振子强度为 0.38。S₁ 的 HOMO→LUMO 计算权重为 0.82。uPBE0 模型在优化 T₁ 构型评估 SOC。Figure 3c 的 S₁–T₁、S₁–T₂、S₁–T₃ 分别为 0.067、0.398、0.621 cm⁻¹，正文把中项写为 0.291 cm⁻¹。作者将较高三重态列作可能的 RISC 通道。[^model][^trans]

## 甲苯、低温玻璃和 3 wt% 膜

10⁻⁵ M 甲苯的低能吸收峰为 448 nm，PL 为 462 nm／25 nm。正文列 Stokes 位移为 24 nm，两个列示峰值之差为 14 nm，记录保留原口径及差异。脱气与含空气甲苯的 PLQY 为 84%／68%，脱气溶液拟合 τₚ 4.2 ns、τd 13.2 μs，k_RISC 5.6 × 10⁴ s⁻¹。2-MeTHF 玻璃在 77 K 按瞬时和 1–10 ms 门控光谱的起始位置得 S₁/T₁＝2.70/2.59 eV，ΔEₛₜ＝0.11 eV。时间门控窗口和拟合微秒寿命是两个不同参数。[^sol]

主文 Table 1 的 3 wt% 2,6-DCzPPy 膜给出 S₁/T₁＝2.69/2.57 eV，ΔEₛₜ＝0.12 eV，300 K 真空 τₚ＝4.0 ns、τd＝35.6 μs，估计 k_RISC＝7.8 × 10⁴ s⁻¹。变温曲线给出 60 meV 的 Arrhenius 活化能。TBDON 的 88% PLQY 是 N₂ 积分球数值。表中的 ADBNA-Me-Mes 一行引自早期文献，主体为 DOBNA-OAr 且只有 1 wt%，可回到原始研究核对。[^film][^act][^old]

## ESI 中的二元和三元膜动力学

ESI Table S3 把二元薄膜标为 4 wt% TBDON，主文 Table 1 及 Figure 5 的光物理注明 3 wt%。Table S3 的 298 K 二元 k_RISC 为 7.76 × 10⁴ s⁻¹，三元旋涂样品为 6.34 × 10⁴ s⁻¹。三元为 2 wt% TBDON／20 wt% DMAC-DPS／2,6-DCzPPy，正文给 PLQY 82%、τd 31.5 μs。以下速率列以表头指定倍数乘 s⁻¹，k_p 与 k_d 的原表数量级与正文主要瞬态寿命倒数相差约十倍。附件中精确二元数据保留 4 wt% 标签且与主文 3 wt% 读数各有入口。[^tern][^s3][^s27]

| 介质 | T (K) | Φp／Φd (%) | k_p／10⁷ | k_d／10³ | kᵣˢ／10⁷ | kₙᵣᵀ／10³ | k_ISC／10⁸ | k_RISC／10⁴ | kᵣˢK_eq／10⁴ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 甲苯 | 298 | 68 / 16 | 2.38 | 7.58 | 16.20 | 37.9 | 0.76 | 5.57 | 11.8 |
| 4 wt% 二元膜 | 298 | 30 / 58 | 2.50 | 2.81 | 7.50 | 4.82 | 1.75 | 7.76 | 3.32 |
| 4 wt% 二元膜 | 275 | 28 / 32 | 2.50 | 2.54 | 7.00 | 14.00 | 1.80 | 4.08 | — |
| 4 wt% 二元膜 | 250 | 28 / 26 | 2.50 | 1.69 | 7.00 | 10.90 | 1.80 | 2.14 | — |
| 4 wt% 二元膜 | 225 | 26 / 24 | 2.50 | 1.35 | 6.50 | 9.14 | 1.85 | 1.67 | — |
| 4 wt% 二元膜 | 200 | 27 / 17 | 2.50 | 1.22 | 6.75 | 9.33 | 1.83 | 1.04 | — |
| 4 wt% 二元膜 | 175 | 29 / 13 | 2.50 | 1.05 | 7.25 | 8.59 | 1.78 | 0.66 | — |
| 2／20 wt% 三元膜 | 298 | 36 / 46 | 1.52 | 3.17 | 5.45 | 8.93 | 0.97 | 6.34 | 3.56 |

## 直接和同层共掺器件

主文电子页 6 写 ITO／HATCN (5)／TAPC (30)／TCTA (10)／mCP (5)／EML (20)／TmPyPB (40)／LiF (1)／Al (100)，括号厚度以 nm 计。Figure 6a 的示意在主文同一对照中另标 EML 30 nm 和 TmPyPB 50 nm。表列器件值定位到 Table 2，层厚保留两处出处。[^stack][^el]

| 主文器件 | 发光层 | Vₒₙ (V) | EL／FWHM (nm) | CIE (x, y) | EQE峰值／100／1,000 cd/m² (%) | Lmax (cd/m²) |
| --- | --- | --- | --- | --- | --- | --- |
| 二元直接 | 2,6-DCzPPy／4 wt% TBDON | 4.3 | 471 / 29 | (0.12, 0.16) | 24.4 / 20.2 / 13.7 | 8,800 |
| 三元共掺 | 2,6-DCzPPy／2 wt% TBDON／20 wt% DMAC-DPS | 3.2 | 471 / 30 | (0.12, 0.17) | 28.1 / 24.4 / 17.5 | 6,800 |

摘要对二元的 100 cd/m² EQE 和 CIE 另写 17.2% 及 (0.14, 0.16)，正文及 Table 2 采用 20.2% 及 (0.12, 0.16)。Figure 6d 把三元的带宽注为 31 nm，Table 2 和 ESI Table S5 都列 30 nm。正文的三元绝对 EQE 较高，作者仍称相对滚降改善有限。Table 2 引文 ADBNA 一行的分子名和数字指向在期刊正文及早期引用之间有出入，原引文行仅保留在原表，独立页不重记该组。[^id][^el][^old][^compare]

ESI Table S4 给出掺量扫描。4 wt% 行有与主文不同的 Vₒₙ、EL 和最大亮度，但三档 EQE 相同。扫浓度和主文对照分别按来源保留。[^s4]

| TBDON 掺量 | Vₒₙ (V) | EL (nm) | FWHM (nm) | CIE (x, y) | Lmax (cd/m²) | EQE (%) |
| --- | --- | --- | --- | --- | --- | --- |
| 2 wt% | 4.5 | 470 | 30 | (0.12, 0.15) | 7142 | 21.4 / 18.5 / 12.5 |
| 3 wt% | 4.5 | 470 | 30 | (0.12, 0.15) | 6855 | 21.1 / 19.0 / 12.5 |
| 4 wt% | 4.4 | 470 | 29 | (0.12, 0.16) | 8987 | 24.4 / 20.2 / 13.7 |
| 5 wt% | 4.4 | 471 | 29 | (0.12, 0.16) | 8765 | 24.4 / 20.2 / 13.7 |

## 相关研究

[[suresh-2023-didobna|MesB-DIDOBNA-N]]、[[suresh-2023-nobnacene|NOBNacene]]、[[weerasinghe-2024-f-doabna|f-DOABNA]] 和 [[ochi-2024-dob2|DOB2-DABNA-A]] 是本文引用的 DOBNA／多硼路线，各有实测膜主体。[[wang-2024-blue-interlayer-hf|另一组 DMAC-DPS 敏化器件]]将终端和敏化剂置于 PPF／mCBP 相邻层，可对照本工作的同层共掺。[^prior][^refs]

## 来源信息

[^id]: Sen Wu、Dongyang Chen 等，*Chemical Science*（2025），本地 0460，PDF 内页无连续卷页码。[DOI 10.1039/D5SC03560K](https://doi.org/10.1039/D5SC03560K)。[电子页 1，摘要及正式 DOI](/moegirl-demo/raw-assets/papers/wu-2025-tbdon.pdf#page=1)。
[^prior]: [电子页 2，Figure 1 与多硼、DOBNA 参考设计](/moegirl-demo/raw-assets/papers/wu-2025-tbdon.pdf#page=2)、[电子页 3，本设计及 DOB2-DABNA-A 前作](/moegirl-demo/raw-assets/papers/wu-2025-tbdon.pdf#page=3)。
[^xtal]: [电子页 3，Figure 2、CCDC 和热分析](/moegirl-demo/raw-assets/papers/wu-2025-tbdon.pdf#page=3)、[电子页 4，二面角和结构模型](/moegirl-demo/raw-assets/papers/wu-2025-tbdon.pdf#page=4)。
[^model]: [电子页 4，Figure 3、计算与 SOC 的原文／图注](/moegirl-demo/raw-assets/papers/wu-2025-tbdon.pdf#page=4)。
[^sol]: [电子页 5，Figure 4，甲苯与 2-MeTHF 光物理](/moegirl-demo/raw-assets/papers/wu-2025-tbdon.pdf#page=5)。
[^film]: [电子页 5，Table 1 主文3 wt%薄膜](/moegirl-demo/raw-assets/papers/wu-2025-tbdon.pdf#page=5)、[电子页 6，Figure 5 及真空瞬态](/moegirl-demo/raw-assets/papers/wu-2025-tbdon.pdf#page=6)。
[^stack]: [电子页 6，器件书面层序](/moegirl-demo/raw-assets/papers/wu-2025-tbdon.pdf#page=6)。
[^el]: [电子页 7，Figure 6、Table 2 和三元器件条件](/moegirl-demo/raw-assets/papers/wu-2025-tbdon.pdf#page=7)。
[^tern]: [电子页 7，同层三元薄膜、器件及模型讨论](/moegirl-demo/raw-assets/papers/wu-2025-tbdon.pdf#page=7)。
[^old]: Susumu Oda 等，*Organic Letters* 21（2019）9311–9314 的 ADBNA 研究。[DOI 10.1021/acs.orglett.9b03342](https://doi.org/10.1021/acs.orglett.9b03342)。
[^refs]: [电子页 9，References 24、26–29](/moegirl-demo/raw-assets/papers/wu-2025-tbdon.pdf#page=9)。
[^trans]: [电子页 18，Table S1，SCS-ADC(2) 态与主跃迁](/moegirl-demo/raw-assets/papers/wu-2025-tbdon-si.pdf#page=18)。
[^cv]: [电子页 19，Table S2，DPV 条件与电势](/moegirl-demo/raw-assets/papers/wu-2025-tbdon-si.pdf#page=19)。
[^act]: [电子页 22，Figures S21–S22，3 wt% 膜变温及 Arrhenius](/moegirl-demo/raw-assets/papers/wu-2025-tbdon-si.pdf#page=22)。
[^s3]: [电子页 23，Table S3，精确动力学和脚注明写 4 wt%](/moegirl-demo/raw-assets/papers/wu-2025-tbdon-si.pdf#page=23)。
[^s4]: [电子页 25，Table S4，四档器件浓度全表](/moegirl-demo/raw-assets/papers/wu-2025-tbdon-si.pdf#page=25)。
[^s27]: [电子页 26，Figure S27，二元和三元膜配方](/moegirl-demo/raw-assets/papers/wu-2025-tbdon-si.pdf#page=26)。
[^compare]: [电子页 27，Table S5，主文表值和跨论文对照](/moegirl-demo/raw-assets/papers/wu-2025-tbdon-si.pdf#page=27)。RSC 补充 PDF 取自 [PMC 开放档原件](https://pmc-oa-opendata.s3.amazonaws.com/PMC12302026.1/SC-OLF-D5SC03560K-s002.pdf)。原论文另提供 [研究数据 DOI](https://doi.org/10.17630/e2d9724d-fe70-4034-9441-e20db3dfcbf8)。
