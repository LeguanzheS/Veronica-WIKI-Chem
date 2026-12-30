---
page_id: jiang-2026-2tcpd-conformation.md
kind: entry
title: 2tCPD 的溶剂依赖船式和椅式发光及低频振动波包
description: 以超快光谱、晶体和计算区分2tCPD的船式与椅式发光、溶剂配合及振动波包。
aliases:
- Simin Jiang 2026
- 2tCPD
- 10.1039/d5sc07981k
keywords:
- 砜
- 构象转换
- 溶剂效应
- 振动波包
- 超快光谱
legacy_kind: paper
---

# 2tCPD 的溶剂依赖船式和椅式发光及低频振动波包


甲苯和二氯甲烷中，2tCPD 的最低能吸收带近乎相同，但稳态发光主峰分别约 560 和 533 nm。Jiang 等结合飞秒瞬态吸收、条纹相机、单晶和计算，提出两种溶剂中均有激发态构象转换，甲苯在椅式 2tCPD 两侧形成的配合物使其发射占主导。该样品来自作者此前报道的同一合成批次，本篇报告的是新增溶剂、构象和超快光谱研究。[^pl][^sample]

## 溶液光谱及时间常数

| 介质 | 稳态发光主峰 | 荧光寿命 | PLQY | SI 估计 kᵣ / 三重态产率 |
|---|---:|---:|---:|---:|
| 甲苯 | 约 560 nm | 7.5 ns | 79% | 1.05 × 10⁸ s⁻¹ / 约 21% |
| 二氯甲烷（DCM） | 533 nm | 6.5 ns | 70% | 1.08 × 10⁸ s⁻¹ / 约 30% |

荧光寿命在 375 nm 激发、600 nm 检测。SI 用 PLQY/τ 估计辐射速率，并在忽略单重态内转换的假设下，以 PLQY 损失估计三重态比例。作者未在常规条件下检测到长寿命延迟荧光。正文所述 0.25 eV 为早期己烷研究的估值。甲苯发射的纳秒尺度谱形演变很小，而含 1 vol% THF 的 THF/水对照出现 600 nm 以上的时间演变发射。[^pl][^sample]

| 510 nm 泵浦的顺序 SVD 全局拟合 | 振动弛豫 | M 态形成 | 发光单重态耗尽 | 长时分量 |
|---|---:|---:|---:|---:|
| 甲苯 | 1.3 ps | 122 ps | 8.7 ns | >10 ns |
| DCM | 0.63 ps | 108 ps | 5.8 ns | >10 ns |

M 态是数据分析中先定义的光谱分量，随后归为椅式 S₁。作者将长时分量归于三重态去活化。独立的条纹相机在 400 nm 激发后观察到甲苯中 520 nm 衰减与 570 nm 上升同步，指数拟合给 109 ps 的快分量和 >2 ns 的慢分量。109 ps 与 122 ps 来自不同测量与拟合。[^ta]

## 晶体证据与势能面

氯仿生长晶体（CCDC 2224085）显示船式，甲苯晶体（CCDC 2452457）显示双侧甲苯夹心中的椅式。晶体几何用于构建计算模型。依据吸收、荧光和超快光谱，作者提出甲苯溶液中存在类似的动态夹心配合物。[^ta][^calc]

| 真空计算模型 | S₀ 相对能量 | S₁ 相对能量 | 计算荧光能量 |
|---|---:|---:|---:|
| 孤立船式 | 0 eV | 2.489 eV | 2.364 eV |
| 孤立椅式 | 0.155 eV | 2.572 eV | 2.287 eV |
| 椅式·2 甲苯 | — | — | 2.192 eV |

S₀ 船式为能量零点。二维势能面扫描给船→椅、椅→船的势垒在 S₀ 约为 0.22、0.065 eV，在 S₁ 约为 0.17、0.09 eV。含一个与两个甲苯的椅式模型相对于分离单体，ΔEᵢₙₜ 分别为 −10.54、−21.21 kcal/mol，ΔG 分别为 −4.07、−5.22 kcal/mol。SI 记载 ORCA 6.0 的分层计算方案，几何优化采用 B3LYP-D3BJ/def2-SVP，激发态单点由真空 PWPB95 基态能量与 PBE0 的 TDDFT 激发能构成。[^calc]

## 波包频率与阻尼拟合

Fig. 5 在 DCM 的波包频谱标出 10、134、180、223 cm⁻¹，180 cm⁻¹ 振幅最大。相应的优化船式 S₁ 模式为 13.0、136.8、180.9、221.9 cm⁻¹。180.9 cm⁻¹ 对应最大的计算 Huang–Rhys 因子，涉及砜基和羰基及外围苯基的协同弯曲。约 557 和 530 nm 的相位翻转用于讨论势能面上的核振动，后一个节点经 SI Fig. S8 重测确认。S₀／S₁ 船式优化结构的图示 RMSD 为 0.06 Å。作者据时间尺度把这组数皮秒内的振动与约 100 ps 的船—椅转换分开归属。[^vib]

| 固定频率（cm⁻¹） | 甲苯阻尼 τ（ps） | 甲苯相位（rad） | DCM 阻尼 τ（ps） | DCM 相位（rad） |
|---:|---:|---:|---:|---:|
| 10 | 1.97 | 0.26π | 2.10 | 0.22π |
| 134 | 0.89 | 1.42π | 0.43 | 1.80π |
| 180 | 1.13 | 1.21π | 1.39 | 1.22π |
| 223 | 0.55 | 1.25π | 0.95 | 1.25π |

阻尼余弦拟合统一在 570 nm 探测，来自 SI 的 Table S1 及原印 Table R2。[^fit]

## 主文与 SI 的比例异文

主文 Fig. 4 下 DCM 段写 79% 辐射、约 21% ISC，并在同段放入船式比椅式为 0.22∶0.78。SI S2 的实测 PLQY 将 79% 明确归于甲苯，DCM 为 70%。SI S2–S3 用 DCM 中船式主导的发射作为参照，在假设椅式在 490–505 nm 的贡献可忽略、两构象辐射速率相似的前提下估出甲苯中约 22% 船式、78% 椅式。正文的异文保留，分支和比例的正式字段沿用有方法及溶剂说明的 SI。[^cross]

## 与其他研究的关系

- 原文参考文献 16 说明了 2tCPD 所属系列的合成和振动耦合设计，SI S2 明确本文沿用同一合成批次。本文增加溶剂依赖的超快测量，不重复登记早期己烷值。[^sample]
- [[xiao-2026-dbtpbn-preprint|DBTPBN 浓度与窄带发光研究]]考察另一个含砜的分子系列，在 2,6-DCzPPy 膜内改变掺杂比例。2tCPD 本文研究稀溶液的构象转换和溶剂配合，适合对照两种实验如何判断峰位变化的来源。[^pl]
- [[ge-2026-qao-heavy-atom-sites|QAO 重原子位置的计算研究]]用振动分辨计算解释光谱线形。2tCPD 本文把计算频率与实验相干波包对应，可用来比较分子振动归属的验证路径。两篇分子结构和测量条件各自独立。[^vib]

## 来源信息

Simin Jiang 等，Chemical Science 17 (2026), 2818–2826。电子页 1 对应印刷页 2818。[正式论文 DOI](https://doi.org/10.1039/d5sc07981k) · [本地正式论文](/moegirl-demo/raw-assets/papers/jiang-2026-2tcpd-conformation.pdf#page=1) · [本地 RSC 补充资料](/moegirl-demo/raw-assets/papers/jiang-2026-2tcpd-conformation-si.pdf#page=1) · [PMC 开放附件原件](https://pmc-oa-opendata.s3.amazonaws.com/PMC12703754.2/SC-017-D5SC07981K-s001.pdf)。正文与补充附件分别标页。

[^pl]: [主文电子页 2，稳态发射、无长时 DF](/moegirl-demo/raw-assets/papers/jiang-2026-2tcpd-conformation.pdf#page=2) · [电子页 3，Fig. 1](/moegirl-demo/raw-assets/papers/jiang-2026-2tcpd-conformation.pdf#page=3)。
[^ta]: [电子页 3，拟合与时域分量](/moegirl-demo/raw-assets/papers/jiang-2026-2tcpd-conformation.pdf#page=3) · [电子页 4，Fig. 2、晶体与拟合](/moegirl-demo/raw-assets/papers/jiang-2026-2tcpd-conformation.pdf#page=4)。
[^calc]: [电子页 5，Fig. 3 及势能面和配合物](/moegirl-demo/raw-assets/papers/jiang-2026-2tcpd-conformation.pdf#page=5) · [SI S3，晶体与方法](/moegirl-demo/raw-assets/papers/jiang-2026-2tcpd-conformation-si.pdf#page=3) · [SI S4，计算方法](/moegirl-demo/raw-assets/papers/jiang-2026-2tcpd-conformation-si.pdf#page=4)。
[^vib]: [电子页 6，节点及 Fig. 4](/moegirl-demo/raw-assets/papers/jiang-2026-2tcpd-conformation.pdf#page=6) · [电子页 7，Fig. 5](/moegirl-demo/raw-assets/papers/jiang-2026-2tcpd-conformation.pdf#page=7) · [电子页 8，振动归属](/moegirl-demo/raw-assets/papers/jiang-2026-2tcpd-conformation.pdf#page=8) · [SI S9，节点复测及甲苯波包](/moegirl-demo/raw-assets/papers/jiang-2026-2tcpd-conformation-si.pdf#page=9)。
[^fit]: [SI S10，Fig. S10 和两份阻尼拟合表](/moegirl-demo/raw-assets/papers/jiang-2026-2tcpd-conformation-si.pdf#page=10)。
[^cross]: [电子页 6，Fig. 4 下方 DCM 行文](/moegirl-demo/raw-assets/papers/jiang-2026-2tcpd-conformation.pdf#page=6) · [SI S2，PLQY 与分支估计](/moegirl-demo/raw-assets/papers/jiang-2026-2tcpd-conformation-si.pdf#page=2) · [SI S3，甲苯构象比例](/moegirl-demo/raw-assets/papers/jiang-2026-2tcpd-conformation-si.pdf#page=3)。
[^sample]: [SI S2，同一合成批次与 PL 量值](/moegirl-demo/raw-assets/papers/jiang-2026-2tcpd-conformation-si.pdf#page=2) · [电子页 9，引用 16](/moegirl-demo/raw-assets/papers/jiang-2026-2tcpd-conformation.pdf#page=9) · [原始合成论文](https://doi.org/10.1002/anie.202218892)。
