---
page_id: xiao-2024-sulfoximine-sbn.md
kind: entry
title: Xiao 2024 · 亚砜亚胺连接位置与 2SBN、3SBN、4SBN 的浓度猝灭
description: 对照 SFI-BS 三个位点对单晶构象、主体掺杂膜和九个 OLED 器件的影响，保留 5–20 wt% 浓度与 1000、3000 cd/m²
  的读数。
aliases:
- 2SBN
- 3SBN
- 4SBN
- D-2SBN
- D-3SBN
- D-4SBN
- SFI-BS
keywords:
- MR-TADF
- 位置异构
- 浓度猝灭
- 亚砜亚胺
- 单晶
- 2,6-DCzPPy
- 绿光 OLED
legacy_kind: paper
---

# Xiao 2024 · 亚砜亚胺连接位置与 2SBN、3SBN、4SBN 的浓度猝灭


Xiong Xiao、Jia-Jun Hu、Zhong-Zhong Huo、Jia-Qi Liang、Bo Yang、Xian-Fang Hong、Zong-Ju Chen、Yu Wang、Cheng-Hui Li、You-Xuan Zheng，*Advanced Optical Materials* **12** (2024), 2401754，DOI `10.1002/adom.202401754`。旧库编号 0214，本地主文 10 页。[^identity]

## SFI-BS 侧臂的邻、间、对连接

本文以 Fig. 1 所画的 DtBuCzB 为母核，将苯磺酰基化二苯并噻吩亚砜亚胺（SFI-BS）分别从 C2、C3、C4 接到母核，位点按照作者的对、间、邻编号对应 2SBN、3SBN、4SBN。作者采用预制硼酸酯和卤化 SFI-BS 的 Suzuki 偶联，并引用既有母核路线。三种材料的 5% 失重温度为 384.8、394.5、374.2 °C，CV 首次氧化为 0.57、0.57、0.52 V。[^design][^material][^references]

Fig. 2 的 3SBN 与 4SBN 是从氯仿／甲醇体系培养并经 X 射线衍射的单晶。A/D 二面角由 3SBN 的 9.2° 增至 4SBN 的 58.0°，指定的分子间堆积平面间距从 3.5 增至 4.8 Å。4SBN 的 S1–N3–S2 夹角为 120.9°、A/E 质心距离为 4.2 Å，侧臂折叠。2SBN 缺少可用单晶，A/D 35.2° 为计算优化值。4SBN 的 72.6° 同样是正文引述计算构型，按主文分开保留。[^material][^crystals]

TD-DFT 给出 2SBN／3SBN／4SBN 的 S₁–T₁ 间隙 0.295／0.289／0.289 eV，S₁–T₁ SOC 为 0.1253／0.2100／0.3259 cm⁻¹。作者将 4SBN 的 S₁ 指派为含较明显长程 CT，近简并且振子强度较大的 S₂ 参与发射过程。计算能级与下文的 77 K 光谱能隙各有不同证据。[^crystals][^calc][^table1]

## 甲苯溶液与浓度依赖的掺杂膜

| 发射体 | 低能吸收 / PL / FWHM（nm） | 77 K ΔE_ST（eV） | 5 wt% 膜 PL / FWHM（nm） | PLQY | τDF | k_RISC |
|---|---:|---:|---:|---:|---:|---:|
| 2SBN | 477 / 503 / 29 | 0.12 | 506 / 45 | 92.7% | 62.50 μs | 2.21×10⁴ s⁻¹ |
| 3SBN | 481 / 509 / 29 | 0.11 | 512 / 39 | 91.2% | 47.45 μs | 3.45×10⁴ s⁻¹ |
| 4SBN | 476 / 496 / 25 | 0.13 | 500 / 30 | 92.8% | 94.06 μs | 2.77×10⁴ s⁻¹ |

溶液稳态在 10⁻⁵ M 甲苯激发 330 nm 测量，77 K 能隙用荧光与磷光起始差。膜数据为 5 wt% 的 2,6-DCzPPy 主体，主文 Table 1 分列绝对 PLQY、寿命与拟合速率，Fig. 4b 标记膜光谱。[^table1]

主文转述 3SBN 在 5／10／20 wt% 的膜峰 512／514／521 nm，20 wt% FWHM 55 nm、PLQY 60.9%。4SBN 在 10／20 wt% 的 PLQY 为 90.3／86.4%，5→20 wt% 峰位仅红移 3 nm，谱宽从 30 到 39 nm。原文未在主文逐项列出完整 10／20 wt% PL 和寿命表，本页收录主文可核对的各档确值。三者的薄膜 Arrhenius 活化能（正文转述）依次为 0.098／0.097／0.107 eV。[^film-more]

## 在同一器件架构中改变掺量

ITO / HATCN (5 nm) / TAPC (40 nm) / TCTA (5 nm) / 2,6-DCzPPy:客体 (20 nm) / TmPyPb (45 nm) / LiF (1 nm) / Al (100 nm)。Table 2 收录发射峰、谱宽、亮度、电压、电流效率、功率效率及 CIE。三个客体均测试 5／10／20 wt%，EQE 列顺序为峰值、1000、3000 cd/m²。[^film-more][^table2]

| 客体 | 掺量 | EL / FWHM（nm） | 峰值 / 1000 / 3000 cd/m² EQE |
|---|---:|---:|---:|
| 2SBN | 5 wt% | 508 / 39 | 30.1 / 17.1 / 14.1% |
| 2SBN | 10 wt% | 514 / 45 | 27.1 / 18.5 / 12.4% |
| 2SBN | 20 wt% | 522 / 60 | 19.7 / 13.7 / 8.5% |
| 3SBN | 5 wt% | 514 / 43 | 27.0 / 13.9 / 10.1% |
| 3SBN | 10 wt% | 517 / 49 | 25.3 / 14.1 / 9.1% |
| 3SBN | 20 wt% | 520 / 53 | 20.1 / 9.8 / 6.1% |
| 4SBN | 5 wt% | 499 / 31 | 33.8 / 24.5 / 23.7% |
| 4SBN | 10 wt% | 500 / 31 | 32.7 / 20.8 / 20.0% |
| 4SBN | 20 wt% | 504 / 41 | 28.9 / 19.1 / 16.9% |

D-4SBN 在 20 wt% 的峰值和高亮度效率均优于另两组同档器件。与 5 wt% 相比，其峰位及谱宽仍有变化，说明改善的是所测条件下的抗猝灭与光谱稳定程度。D-3SBN 5 wt% 的 CEmax 按 Table 2 为 90.26 cd/A，正文列在该档的 86.12 cd/A 实为同一表 10 wt% 行的值，两处均保留。[^film-more][^table2][^discussion]

## 相关研究

- [[qu-2022-spiro-sfbn|Qu 2022 的螺环位阻]] 是 Ref. 14 的抗浓度猝灭前作。[[luo-2023-pczbn|Luo 2023 的面向面位阻]] 是同团队的 Ref. 15，原文提供 2–30 wt% 的独立浓度系列。[^design][^references]
- [[liu-2022-scda-green|Liu 2022 的空间限制 D–A]] 是 Ref. 16，同样提供绿色器件和高亮度读数。[[cai-2026-mr-isomer-connectivity|Cai 与 Walia 2026 的核内连接异构]] 则对应控制位置变量的另一种方法。后者改变核内 C–C 连接并测 1 wt% PhCzBCz 膜，本篇改变侧臂接点与体积构象。[^design][^material][^table2][^references]

Wiley 出版页列出完整的 DOCX 补充资料及 CIF 压缩包，本次未取得两份原始附件。括号中的 SI 图表号沿用主文出处，结构化数值引用实际可查的主文电子页。[^publisher][^discussion]

## 来源信息

[^identity]: [主文电子页 1](/moegirl-demo/raw-assets/papers/xiao-2024-sulfoximine-sbn.pdf#page=1)，摘要、题录与 DOI。
[^design]: [主文电子页 2](/moegirl-demo/raw-assets/papers/xiao-2024-sulfoximine-sbn.pdf#page=2)，位点设计及前作。
[^material]: [主文电子页 3](/moegirl-demo/raw-assets/papers/xiao-2024-sulfoximine-sbn.pdf#page=3)，Fig. 1、CV、热分析和晶体文字。
[^crystals]: [主文电子页 4](/moegirl-demo/raw-assets/papers/xiao-2024-sulfoximine-sbn.pdf#page=4)，Fig. 2 与优化构象。
[^calc]: [主文电子页 5](/moegirl-demo/raw-assets/papers/xiao-2024-sulfoximine-sbn.pdf#page=5)，Fig. 3 与 DFT。
[^table1]: [主文电子页 6](/moegirl-demo/raw-assets/papers/xiao-2024-sulfoximine-sbn.pdf#page=6)，Table 1 与 Fig. 4。
[^film-more]: [主文电子页 7](/moegirl-demo/raw-assets/papers/xiao-2024-sulfoximine-sbn.pdf#page=7)，高浓度光物理、Arrhenius、器件层序。
[^table2]: [主文电子页 8](/moegirl-demo/raw-assets/papers/xiao-2024-sulfoximine-sbn.pdf#page=8)，Table 2 与 Fig. 5。
[^discussion]: [主文电子页 9](/moegirl-demo/raw-assets/papers/xiao-2024-sulfoximine-sbn.pdf#page=9)，浓度依赖、结论和补充资料说明。
[^references]: [主文电子页 10](/moegirl-demo/raw-assets/papers/xiao-2024-sulfoximine-sbn.pdf#page=10)，Refs. 14–16、19。
[^publisher]: [Wiley 出版页与 Supporting Information](https://doi.org/10.1002/adom.202401754)。
