---
page_id: yan-2022-tadf-gain-review.md
kind: entry
title: TADF 激光增益材料与三重态利用综述
description: 从三重态损失、分子骨架和谐振器三条线索回找 2022 年综述引用的原始实验。
aliases:
- Chang-Cun Yan 2022
- TADF Gain Materials
- '1456'
- 10.1002/advs.202200525
keywords:
- 综述
- ASE
- 有机固态激光
- RISC
- 三重态
- Fabry–Pérot
- WGM
- DFB
- DBR
legacy_kind: paper
---

# TADF 激光增益材料与三重态利用综述


Yan、Wang、Liao 的 2022 年短综述按增益材料的受体结构、减轻三重态损耗的分子设计和光学谐振器组织证据。电注入的激子复合背景、受激发射的增益损耗和可用作反馈的结构分别见 Fig. 1 与 §§2–4。原著页标 REVIEW，本文用于定位前作实验。[^front][^mech]

## 首先核对样品和激发方式

Fig. 1 描述通过 RISC 将三重态回收至单重态的路径。三重态吸收和激子湮灭可能消耗光子或单重态。短脉冲光泵、较长光泵和电注入的激子生成历史不同，阈值需连同脉宽、掺量、主体、谐振器和输出判据读取。§4 将增加 RISC、缩短发光衰减、保持振子强度与分子稳定性列为需要协调的设计指标。4a–4d 的 Table 1 报告的是 S₁–T₂ 而非其他常见表项的 S₁–T₁，主文 §2.3 另述其较大的 S₁–T₁。[^mech][^table][^principle][^future]

## Table 1 中原始实验的查找入口

下表复述综述用于识别原实验的样品、激发脉宽和增益结果。阈值单位为 μJ/cm²。样品状态是增益测量条件，综述表中的 PL 与寿命常来自另一浓度或物态。[^table][^refs]

| 综述编号和材料线索 | 放大方式及样品 | 发射峰 | 阈值及脉宽 | 原实验 |
| --- | --- | ---: | --- | --- |
| 1a，DABNA-1 | ASE，6 wt% mCBP 膜 | 460 nm | 2.8（0.8 ns） | Ref. 43 |
| 1a，DABNA 系列 | 激光，mCBP 掺杂微板 | 480 nm | 5.5（100 fs） | Ref. 52 |
| 1b，DABNA-2 | ASE，6 wt% mCBP 膜 | 494 nm | 1.6 ± 0.3（0.8 ns） | Ref. 43 |
| 2a／2b，锁定的三芳基硼受体 | ASE，10 wt% mCBP 膜 | 468／448 nm | 3.3／12.0（0.8 ns） | Ref. 44 |
| 3，4CzTPN | 激光，3 wt% PS 微球 | 563 nm | 84–95（200 fs），88（450 fs） | Ref. 45 |
| 3，4CzTPN | 激光，2.7 wt% mCBP 微板 | 567 nm | 30.5（100 fs） | Ref. 52 |
| 4a／4b／4c，BF₂ 化合物 | 激光，未掺杂微晶 | 525／561／650 nm | 3.5／5.0／3.0（150 fs） | Ref. 46 |
| 4d，BF₂ 化合物 | 激光，未掺杂微晶 | 560 nm | 10.6（150 fs） | Ref. 47 |
| 5，聚集态结构对照 | ASE，微晶 | 610 nm | 23.6（150 fs） | Ref. 51 |
| 6，CAZ-A | 激光，4 wt% mCBP 微环 | 677–700 nm | 4.0（150 fs） | Ref. 50 |
| 7，BF₂ 姜黄素类 | ASE，2–60 wt% mCBP 膜 | 738–798 nm | 4.7–36.7（0.8 ns） | Ref. 48 |
| 7，BF₂ 姜黄素类 | 激光，mCBP 掺杂微板 | 740 nm | 3.6（100 fs） | Ref. 52 |
| 8，双 BF₂ 结构 | ASE，2–40 wt% mCBP 膜 | 801–860 nm | 7.5–91.3（0.8 ns） | Ref. 49 |

编号 1a 的微板行按 Table 1 及 §3 标识，Fig. 4e 的图注却写 1b／3／7。查第一种微板具体身份可回 Ref. 52。Table 1 的 738–798 nm 涵盖与 Ref. 48 相连的浓度序列，电子页 5 正文另概括 4–60 wt% 子范围为约 740–799 nm。图示、正文和综述表字样均可回溯。[^table][^principle][^examples][^refs]

## 谐振器与证据类型

- **PS 微球。** 4CzTPN 填入聚苯乙烯微球，用回音壁模（WGM）反馈。Fig. 4a–b 的显微与谱线图来自 Ref. 45，泵浦重复率依赖用于讨论 RISC 对有机微激光的贡献。[^cavities][^examples]
- **掺杂 mCBP 与本征微晶。** Fig. 4c–e 指向模板限域生长的微环、微板及发光像素阵列。Fig. 5 指向 Ref. 46 的本征晶体和能够提供 Fabry–Pérot 反馈的端面。晶形、出射与阈值须分别回查。[^cavities][^examples][^future]
- **DFB／DBR 与电泵展望。** §4 将两种反馈列为有机激光的技术方向。综述引用 Ref. 26 的电注入研究，报告阈值量纲是 A/cm²。Table 1 光泵的数据单位是能量面密度，二者按各自激发与判据阅读。[^future][^refs]

## 与库中后续研究对读

- [[hatakeyama-2016|DABNA 分子结构与 OLED 原论文]] 对应 Ref. 58，便于从 Fig. 2 核对母核；光泵 ASE 的 Ref. 43 是另一篇原始研究。[^structures][^more]
- [[tang-2024-czbnph-lasing|刚性 CzBNPh 与 DABNA-2 的光泵研究]] 比较 mCBP 光泵、DFB 和 OLED 稳定性。[[wang-2026-mczbn-microcavity|mCz-BN 的平面双 DBR 光泵 ASE]] 给出无腔与腔体的实测阈值，延续本文关于 DBR 的展望。[^future]
- [[bickerdike-2026-dabna2-triplet-scavenging|DABNA-2 高电流微 OLED 与阈值模型]] 的 Ref. 10 为本文。其脉冲电致光实验与模型激光阈值分别查阅。

## 来源信息

[^front]: Chang-Cun Yan、Xue-Dong Wang、Liang-Sheng Liao，*Advanced Science* 9（2022），2200525。[正式版](https://doi.org/10.1002/advs.202200525) · [PMC 全文](https://pmc.ncbi.nlm.nih.gov/articles/PMC9165517/) · [电子页 1，题录与 REVIEW 标签](/moegirl-demo/raw-assets/papers/yan-2022-tadf-gain-review.pdf#page=1)。
[^mech]: 同文，[电子页 2，Fig. 1 和三重态机制](/moegirl-demo/raw-assets/papers/yan-2022-tadf-gain-review.pdf#page=2)。
[^structures]: 同文，[电子页 3，Fig. 2、三芳基硼和氰基增益体](/moegirl-demo/raw-assets/papers/yan-2022-tadf-gain-review.pdf#page=3)。
[^table]: 同文，[电子页 4，Table 1 和表注](/moegirl-demo/raw-assets/papers/yan-2022-tadf-gain-review.pdf#page=4)。
[^principle]: 同文，[电子页 5，Figs. 3、BF₂、设计原则和能级窗](/moegirl-demo/raw-assets/papers/yan-2022-tadf-gain-review.pdf#page=5)。
[^cavities]: 同文，[电子页 6，§3 和不同谐振器](/moegirl-demo/raw-assets/papers/yan-2022-tadf-gain-review.pdf#page=6)。
[^examples]: 同文，[电子页 7，Fig. 4、微球、微环、微板](/moegirl-demo/raw-assets/papers/yan-2022-tadf-gain-review.pdf#page=7)。
[^future]: 同文，[电子页 8，Fig. 5、晶体和电泵展望](/moegirl-demo/raw-assets/papers/yan-2022-tadf-gain-review.pdf#page=8)。
[^refs]: 同文，[电子页 9，Refs. 26、43–52](/moegirl-demo/raw-assets/papers/yan-2022-tadf-gain-review.pdf#page=9)。可直接查 [DABNA-2 ASE，Nakanotani 等，Ref. 43](https://doi.org/10.1002/adom.201700051)、[4CzTPN 微球，Zhou 等，Ref. 45](https://doi.org/10.1002/anie.202008940)、[本征 TADF 微晶，Li 等，Ref. 46](https://doi.org/10.1021/acs.nanolett.1c00632)、[近红外 BF₂ 发光，Kim 等，Ref. 48](https://doi.org/10.1038/s41566-017-0087-y) 和 [微晶激光显示，Zhang 等，Ref. 52](https://doi.org/10.1021/jacs.1c08824)。
[^more]: 同文，[电子页 10，Refs. 58–59 和 73–76](/moegirl-demo/raw-assets/papers/yan-2022-tadf-gain-review.pdf#page=10)。
