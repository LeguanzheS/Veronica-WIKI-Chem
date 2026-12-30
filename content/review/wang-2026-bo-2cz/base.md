---
page_id: wang-2026-bo-2cz.md
title: BO-2Cz 共振结构调节与 404 nm 紫蓝 OLED
description: 以 TB-tCz 对照，区分溶剂、CzSi 薄膜、共振模型与热激子通道的实验和计算证据。
aliases:
- Xinyu Wang 2026
- TB-tCz
- BO-2Cz
- D5SC07474F
- cyanine limit
keywords:
- DOBNA
- 紫蓝
- 溶剂效应
- 共振结构
- HLCT
- 热激子
- OLED
kind: entry
legacy_kind: paper
---

# BO-2Cz 共振结构调节与 404 nm 紫蓝 OLED


TB-tCz 和 BO-2Cz 都含 DOBNA 受体和咔唑衍生给体。BO-2Cz 的附加间位苯桥改变电子和空穴分布。两种分子在正己烷均窄谱，BO-2Cz 对溶剂极性变化较小。在 1 wt% CzSi 直接器件中，BO-2Cz 的 EL 为 404 nm、FWHM 31 nm，峰值 EQE 7.3%，CIE y=0.017。[^id][^design][^data][^el]

## 分子结构与计算判据

BO-2Cz 将间位苯环加入给受体之间。作者以中性式 N 和两性离子式 Z 的耦合解释光谱，以 c² 接近 0.5 表示两种构型权重趋于均衡。Table 2 的 c² 分别为 0.03／0.45。气相的 S₀/S₁ 偶极和跃迁偶极用 BMK-D3(BJ)/6-311G(d,p)，跃迁能和振子强度用 TD-SCS-uPBEPP86/6-311G(d,p) 在同一几何上计算。[^design][^data][^dipoles]

| 材料 | S₀／S₁ 偶极 (D) | S₁→S₀ 跃迁偶极 (D) | 振子强度 | 计算跃迁能／实验能量 (eV) | c² |
| --- | --- | --- | --- | --- | --- |
| TB-tCz | 2.321 / 20.208 | 3.164 | 0.192 | 3.34 / 3.20 | 0.03 |
| BO-2Cz | 3.297 / 3.995 | 3.301 | 0.160 | 3.14 / 3.08 | 0.45 |

独立的 SI Table S1 保留 BMK-D3(BJ) 和 ωB97X-D 方法计算值。Figure S8 的模型重组能为 3,694.1 和 3,256.9 cm⁻¹。作者以 NTO 表示 TB-tCz 的空穴更偏向咔唑、电子集中于硼氧核，BO-2Cz 的两分布在硼氧核及中心苯环重叠较大。TGA 的分解温度为 396 和 490 °C，CV 换算 HOMO/LUMO 为 −5.50/−3.64 和 −5.67/−3.50 eV。[^data][^dipoles][^therm][^reorg][^s1]

## 正己烷、其他溶剂与 CzSi 膜

| 材料 | 正己烷吸收／PL／FWHM (nm) | 1 wt% CzSi 膜 PL／FWHM (nm) | 膜 PLQY (%) | 表列纳秒衰减时间 (ns) |
| --- | --- | --- | --- | --- |
| TB-tCz | 368 / 387 / 16 | 402 / 40 | 54.1 | 4.38 |
| BO-2Cz | 389 / 402 / 18 | 408 / 32 | 46.2 | 6.54 |

正己烷溶液浓度为 10⁻⁵ mol/L。表 1 的寿命栏记为 τd 并用 ns，正文明确讨论该测试未观察到 μs 长寿命信号。表内的能量尺度半峰宽保留原报值 0.09／0.30（TB-tCz 的溶液／膜）和 0.14／0.23（BO-2Cz），组合表头印作 nm、eV⁻¹。[^data][^transient]

从低到高极性的溶剂序列在下面保留 Figure 4 的直接标记。TB-tCz 正己烷谱峰为 387 nm，正文走势写 386 nm。正己烷宽度在 Figure 4a 写 19 nm，Table 1 及正文写 16 nm。TB-tCz 的膜宽在 Figure 3a 标 42 nm，Table 1 和同节正文写 40 nm。[^data][^dipoles][^solvents]

| 溶剂（10⁻⁵ M） | TB-tCz 峰／宽 (nm)，Figure 4 | BO-2Cz 峰／宽 (nm)，Figure 4 |
| --- | --- | --- |
| 正己烷 | 387 / 19 | 402 / 18 |
| 乙醚 | 418 / 52 | 404 / 22 |
| 二氯甲烷 | 456 / 65 | 408 / 25 |
| 乙腈 | 490 / 85 | 408 / 30 |

## 器件与机制证据

本篇制备的器件使用 ITO／PEDOT:PSS (40)／mCP (15)／CzSi:1 wt% BO-2Cz (18)／TPBI (23)／阴极界面 (1)／Al (100)，括号厚度单位 nm。正文将阴极界面写为 Li，Figure 5a 和 SI 制备说明采用 LiF，保留两处出处。BO-2Cz 的 Lmax 约为 177 cd/m²，最大电流效率 1.55 cd/A、功率效率 0.90 lm/W，EL 半峰全宽另报为 0.225 eV。[^el][^methods][^elSI]

SI Figures S10–S12 中，光谱和衰减均未展示微秒延迟荧光。Figure S11 为计算高位能级与 SOC，例如 S₁/T₅ 分别为 3.46/3.48 eV，该通道 SOC 为 0.13 cm⁻¹。Figure S13 是 BO-2Cz 器件 7–10 V 的瞬态 EL，关断后几乎无延迟，作者据此讨论 TTA 不显著。在假设载流子完全复合和 20% 出光的条件下，使用膜 PLQY 46.2% 和峰值 EQE 7.3% 可得约 79% 的激子利用效率估计。热激子／HLCT 是作者对这些证据的机制解释。[^el][^transient][^elSI]

主文引用既有 TB-tCz 器件作对照。实际的 SI 对照表为 Table S6，主文将其写作 Table S3。表中仅 BO-2Cz 是这篇的器件，TB-tCz 的 412 nm、44 nm、15.9% 和 CIE y 0.060 来自 [36] 原文。[^el][^elSI][^tb]

## 相关研究

[[wu-2025-tbdon|三硼 TBDON]] 通过融合 DOBNA 与 ADBNA 提高蓝光效率，其掺杂膜具有明确的微秒延迟。[[suresh-2023-didobna|DIDOBNA-N 与 MesB-DIDOBNA-N]] 可对照同一 DOBNA 片段在近紫外的不同掺杂，[[oda-2021-carbazole|咔唑型 DABNA]] 则是正文引用的蓝到绿调色案例。[^refs][^el]

## 来源信息

[^id]: Xinyu Wang、Hanlin Gan 等，*Chemical Science* 17（2026）3278–3284，2025 年 12 月在线，本地 1345。[DOI 10.1039/D5SC07474F](https://doi.org/10.1039/D5SC07474F)。[电子页 1，原题名和摘要](/moegirl-demo/raw-assets/papers/wang-2026-bo-2cz.pdf#page=1)。
[^design]: [电子页 2，Figure 1，N/Z 参照与设计](/moegirl-demo/raw-assets/papers/wang-2026-bo-2cz.pdf#page=2)。
[^data]: [电子页 3，Figure 2 和 Table 1，分子结构及实验读数](/moegirl-demo/raw-assets/papers/wang-2026-bo-2cz.pdf#page=3)。
[^dipoles]: [电子页 4，Table 2 与 Figure 3，偶极和光谱对照](/moegirl-demo/raw-assets/papers/wang-2026-bo-2cz.pdf#page=4)。
[^solvents]: [电子页 5，Figure 4 的四色溶剂系列](/moegirl-demo/raw-assets/papers/wang-2026-bo-2cz.pdf#page=5)。
[^el]: [电子页 5，Figure 5，发光、配方与效率](/moegirl-demo/raw-assets/papers/wang-2026-bo-2cz.pdf#page=5)、[电子页 6，器件、热激子解释和参考对照](/moegirl-demo/raw-assets/papers/wang-2026-bo-2cz.pdf#page=6)。
[^refs]: [电子页 7，References [23]、[26]、[36]](/moegirl-demo/raw-assets/papers/wang-2026-bo-2cz.pdf#page=7)。
[^tb]: [电子页 7，Reference [36]，Kim 等 Adv. Funct. Mater. 31，2102588](/moegirl-demo/raw-assets/papers/wang-2026-bo-2cz.pdf#page=7)。[原论文 DOI](https://doi.org/10.1002/adfm.202102588)。
[^methods]: [电子页 3，SI S1，材料、量测及 LiF 蒸镀](/moegirl-demo/raw-assets/papers/wang-2026-bo-2cz-si.pdf#page=3)。保留 [PMC 开放档原始补充 PDF](https://pmc-oa-opendata.s3.amazonaws.com/PMC12716147.2/SC-017-D5SC07474F-s001.pdf)。
[^therm]: [电子页 9，SI Figures S5、S6，TGA 和 CV](/moegirl-demo/raw-assets/papers/wang-2026-bo-2cz-si.pdf#page=9)。
[^reorg]: [电子页 11，SI Figures S8/S9，重组能、键长与电荷](/moegirl-demo/raw-assets/papers/wang-2026-bo-2cz-si.pdf#page=11)。
[^s1]: [电子页 12，实际 Table S1，计算方法对照](/moegirl-demo/raw-assets/papers/wang-2026-bo-2cz-si.pdf#page=12)。
[^transient]: [电子页 22，SI Figures S10–S12，低温光谱、理论能级和纳秒衰减](/moegirl-demo/raw-assets/papers/wang-2026-bo-2cz-si.pdf#page=22)。
[^elSI]: [电子页 23，SI Figure S13 瞬态 EL 和实际 Table S6 的对照](/moegirl-demo/raw-assets/papers/wang-2026-bo-2cz-si.pdf#page=23)。
