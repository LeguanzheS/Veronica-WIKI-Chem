---
page_id: wu-2022-donor-dikta-excited-states.md
title: DiKTa 供体取代如何改变 SRCT、LRCT 和 OLED 光谱
aliases:
  - Cz-DiKTa
  - Cz-Ph-DiKTa
  - 3Cz-DiKTa
  - TMCz-DiKTa
  - DMAC-DiKTa
  - 3TMCz-DiKTa
  - 3DMAC-DiKTa
  - 10.1021/acsami.2c02756
keywords:
  - DiKTa
  - QAO
  - 羰基氮多重共振
  - SRCT
  - LRCT
  - 供体取代
  - SCS-CC2
  - mCP
---

# DiKTa 供体取代如何改变 SRCT、LRCT 和 OLED 光谱

## 简介

::: wiki-intro
Wu 等以七种DiKTa供体衍生物比较短程和长程电荷转移。气相计算、溶剂变化、滴涂／蒸镀膜和OLED各按实际样品读取，计算坐标原件另存。原文[^1]
:::

::: wiki-infobox
- 版本：期刊正式版[^2]
- DOI：10.1021/acsami.2c02756[^2]
- 原文篇幅：12 页（PDF）[^2]
:::

## 分子身份与设计

作者在双羰基/氮 DiKTa 核（QAO 同一母体骨架）的外围比较四种供体（Cz、Cz-Ph、TMCz、DMAC）及单取代和三取代，共制得七种目标物。Cz-DiKTa、Cz-Ph-DiKTa、3Cz-DiKTa 是较弱供体组，主要保留短程电荷转移（SRCT）。TMCz、DMAC 与三取代强供体组在极性环境更容易呈现长程 CT（LRCT），TMCz-DiKTa 在低极性介质和 mCP 膜呈中间特征。主要通过卤代前体 Buchwald–Hartwig 胺化或 Suzuki–Miyaura 偶联获得，结构由 NMR、质谱与 HPLC 支持。3TMCz 在计算表偶写 3DMCz，研究的合成、结构和器件部分可区分这两个拼写。其质谱正文记 Found 860.4384，补图 S27 的目标峰在 960.438 附近，正文计算值也是 960.44。Figure 1，供体分类及结构[^3] · 计算与合成[^4] · 3TMCz 的正文质谱数据[^5] · Scheme S1，取代路线[^6] · Figures S27–S28，HRMS 和 HPLC[^7]

## 从气相模型到极性环境

作者使用优化气相几何上的 PBE0/6-31G(d,p)（TD-DFT/TDA）和 SCS-CC2/cc-pVDZ。两种方法的态能和振子强度分别记录。SCS-CC2 中，Cz-DiKTa、Cz-Ph-DiKTa、3Cz-DiKTa 的 S₁ 电子–空穴质心距为 1.36、1.05、0.45 Å，气相 ΔEₛₜ 为 0.26、0.26、0.24 eV。DMAC-DiKTa 的气相 S₁ 仍接近母体，S₂ 的质心距升至 3.18 Å。正文称两态相差 0.34 eV，SI 列 3.43、3.51 eV，相差 0.08 eV。两处结果均保留，极性环境支持 LRCT 特征的判断另外依据溶剂化实验。三取代 3TMCz/3DMAC 的气相 S₁ 质心距 2.22/1.67 Å，SCS-CC2 ΔEₛₜ 为 0.18/0.03 eV。甲苯到更高极性的体系中，强供体组有明显的正溶剂致变色和双发射行为。Figure 2，S₁–S₂ 差分密度[^4] · 气相态分配与介质效应[^8] · 溶剂化讨论[^9] · Tables S1–S2，理论模型[^10] · Figure S10，溶剂序列[^11]

## 甲苯与薄膜光物理

下表使用 SI Table S4。吸收为有氧 298 K，发射峰和半峰宽为 1.2×10⁻⁵ M、345 nm 激发。PLQY 激发按 SI 为 327–343 nm。S₁/T₁ 由 77 K 的瞬时/长时光谱起始估算；主文 Figure 3 给 1–100 ns 瞬时与 1–10 ms 磷光，SI Table S4 的脚注把两时间窗互置。表中 3TMCz 的 † 表示原行 S₁ 2.41 eV 低于 T₁ 2.44 eV，而 ΔEₛₜ 列正 0.03 eV，保留栏位和符号。Figure 3，77 K 的谱窗[^8] · Table S4[^12]

| 分子 | 吸收峰 (nm) | PL / FWHM (nm) | PLQY (%) | S₁ / T₁ / ΔEₛₜ (eV) |
|---|---|---|---:|---|
| Cz-DiKTa | 313, 339, 376, 443 | 495 / 54 | 50 | 2.66 / 2.46 / 0.20 |
| Cz-Ph-DiKTa | 325, 343, 420, 443 | 472 / 47 | 34 | 2.72 / 2.50 / 0.22 |
| TMCz-DiKTa | 325, 336, 414, 434 | 516 / 80 | 12 | 2.76 / 2.55 / 0.21 |
| DMAC-DiKTa | 343, 431 | 551 / 94 | 16 | 2.67 / 2.56 / 0.11 |
| 3Cz-DiKTa | 327, 338, 365, 491 | 534 / 53 | 46 | 2.48 / 2.25 / 0.23 |
| 3TMCz-DiKTa | 332, 346, 426 | 617 / 110 | — | 2.41 / 2.44 / 0.03† |
| 3DMAC-DiKTa | 335, 425 | 667 / 116 | — | 2.34 / 2.33 / 0.01 |

正文的 77 K ΔEₛₜ 对 TMCz/DMAC/3Cz/3TMCz 依次为 0.23/0.21/0.11/0.01 eV，Table S4 对应为 0.21/0.11/0.23/0.03 eV。DiKTa 的 460/27 nm 甲苯对照来自 Hall 2020 的 Ref. 19；同文新测/并列的 2 wt% 薄膜按 Table 1。正文溶液和薄膜说明[^9] · Table S4，与正文读值分开[^12]

| 2 wt% mCP 滴涂膜 | PL / FWHM (nm) | PLQY (%) | τp (ns) / τd (μs) | S₁ / T₁ / ΔEₛₜ (eV) |
|---|---|---:|---|---|
| DiKTa | 466 / 40 | 70 | 4.5 / 168 | 2.75 / 2.55 / 0.20 |
| Cz-DiKTa | 502 / 54 | 90 | 8.6 / 196 | 2.62 / 2.48 / 0.14 |
| Cz-Ph-DiKTa | 486 / 47 | 77 | 6.2 / 153 | 2.63 / 2.53 / 0.10 |
| TMCz-DiKTa | 501 / 80 | 71 | 8.2 / 22 | 2.64 / 2.56 / 0.08 |
| DMAC-DiKTa | 534 / 94 | 76 | 26.4 / 6.6 | 2.57 / 2.61 / 0.04† |
| 3Cz-DiKTa | 539 / 53 | 78 | 11.2 / 286 | 2.41 / 2.25 / 0.16 |
| 3TMCz-DiKTa | 577 / 110 | 18 | 29.1 / 3 | 2.39 / 2.38 / 0.01 |
| 3DMAC-DiKTa | 599 / 116 | 23 | 29.9 / 3.5 | 2.33 / 2.32 / 0.01 |

薄膜 PL 和 PLQY 对应 340 nm 激发（PLQY 为 N₂ 积分球），瞬态为 300 K、真空、379 nm 激发。† DMAc 行按主表 S₁ 2.57 / T₁ 2.61 / ΔEₛₜ +0.04 eV，与表脚注所定义的能量差符号不一致。该膜的 PLQY 主表 76%，正文另写 72%。长延迟的弱供体组为 153–286 μs。强供体组可明显缩短延迟，同时发生展宽或者在三取代强供体膜中降低量子产率。主体/浓度筛查见 SI Tables S5–S6，2 wt% 的重复行只登记一次。Table 1，主表和脚注[^9] · Figure 4，膜的瞬态[^13] · Table S5，主体比较[^14] · Tables S6–S7，浓度与蒸镀[^15] · Figure S13，温度依赖瞬态[^12]

## 7.5 wt% 蒸镀 OLED

器件为 ITO/TAPC (40 nm)/mCP (10 nm)/7.5 wt% 终端体:mCP (20 nm)/PPT (10 nm)/TmPyPb (50 nm)/LiF (1 nm)/Al (100 nm)。五种发光体的器件值按 Table 2。最后一列为独立测得的 7.5 wt% 蒸镀膜，不是 EL 峰位。PLQY 与角度扫描、出光模拟表明假设的出光效率会令预计 EQE 低于实测，作者保留微腔方向性、薄膜 PLQY 低估等解释。实验章定义报告的效率以朗伯发光假定换算。未给器件运行寿命。器件层序[^13] · Table 2 与出光讨论[^16] · OLED 制作及测试方法[^17] · 7.5 wt% 蒸镀膜，Table S7[^15] · Table S11，光学模拟[^18]

| 客体 | EL / FWHM (nm) | 1 cd/m² 电压 (V) | 最高亮度 (cd/m²) | EQE 最大 / 100 / 1,000 cd/m² (%) | 最大 PE (lm/W) | CIE x, y | 蒸镀膜 PL / PLQY |
|---|---|---:|---:|---|---:|---|---|
| Cz-DiKTa | 511 / 62 | 3.2 | 13,260 | 24.9 / 20.4 / 13.0 | 68.9 | (0.24, 0.61) | 507 / 77% |
| Cz-Ph-DiKTa | 492 / 61 | 3.2 | 8,529 | 23.0 / 19.3 / 10.2 | 52.3 | (0.18, 0.50) | 492 / 69% |
| TMCz-DiKTa | 527 / 78 | 3.1 | 21,758 | 20.2 / 19.6 / 16.7 | 60.0 | (0.32, 0.60) | 525 / 57% |
| DMAC-DiKTa | 549 / 89 | 3.1 | 35,506 | 23.8 / 22.3 / 19.9 | 78.6 | (0.40, 0.57) | 546 / 62% |
| 3Cz-DiKTa | 547 / 54 | 3.2 | 10,796 | 24.4 / 17.3 / 6.2 | 83.1 | (0.39, 0.60) | 549 / 74% |

有几处数值读取应返回表格复核。摘要将 Cz-DiKTa 峰值写 24.4%，主表及正文为 24.9%；DMAC-DiKTa 的 1,000 cd/m² 摘要为 18.5%，主表和正文为 19.9%。Cz/Cz-Ph/3Cz 三个器件在 100 cd/m² 的正文为 22.5/19.2/17.8%，主表为 20.4/19.3/17.3%。结论还列 3DMAC-DiKTa（24.3% 与 18.5% 滚降），原器件制备名单和 Table 2 只有单取代 DMAC-DiKTa。结论字样留作异文，没有增加第六组器件实测。摘要数值[^1] · 器件表与正文[^16] · 结论中的分子和数值[^5]

## 文献关联

- [[hall-2020-mes3dikta|Hall 的 DiKTa/Mes₃DiKTa]] 和 [[yuan-2019-qao|Yuan 的 QAO]] 为同母体结构的重要来源，[[sun-2020-ddikta|Sun 的 DDiKTa]] 采用两个 DiKTa 单元扩展。Refs. 19、20、27[^19] · Hall 的母体和 Mes 屏蔽[^20] · Yuan 的母体[^21] · Sun 的延展核[^22]
- [[wu-2021-host-guest|Wu 2021 的主客体作用]] 是解释介质对激发态的引文。[[yu-2024-dpqao-lock-shield|Yu 的 DPQAO]] 引本研究的强供体作为设计约束，改用湾区锁和平面外围 PF。[[park-2026-bo-2czph|Park 的 BO-2CzPh]] 和 [[zheng-2026-carbonyl-v-dabna|Zheng 的羰基 ν-DABNA 衍生物]] 分别引用此供体研究。Ref. 26[^19] · Yu Ref. 25[^23] · Park Ref. 63[^24] · Zheng Ref. 58[^25]

## 出版社混合计算坐标原件

[本地坐标原件](../raw/imports/papers/wu-2022-donor-dikta-excited-states-coordinates.xyz) 保留出版社的原始字节和文件段落。DFT部分有七个带原子数的Gaussian导出段，SCS-CC2/cc-pVDZ部分有七个标签分隔、未声明原子数的段，共1,166行原子坐标。它不是标准多帧XYZ。DFT的3TMCz_DiKTa为130个原子，后段印为3DMCz-DiKTa的段为112个原子；这些不同标签和计数分别保存，未自动建立两个方法间的逐分子对应，不为后段补写原子数。计算段的原子行位置与主文／SI的电子页分别使用，不给坐标原件加PDF页码。

## 学位论文中的对应内容

[[wu-dikta-rainbow-thesis|Sen Wu 的学位论文]]将第 2 章与本文关联。见学位论文第 81 电子页的贡献或发表说明[^26]。引用时应区分两个版本，共用的实验数据只计一次。

::: wiki-sources
[^1]: DiKTa 供体取代如何改变 SRCT、LRCT 和 OLED 光谱，[原文](../raw/imports/papers/wu-2022-donor-dikta-excited-states.pdf#page=1)，电子页 1。
[^2]: Sen Wu、Wenbo Li、Kou Yoshida 等，*ACS Applied Materials & Interfaces* 14, 22341–22352（2022），2022-05-09 发表。主文电子第 1 页对应印刷 22341 页。ACS 50 页 SI PDF 含计算、光物理和谱图。官方 XYZ 文件名为 am2c02756_si_001.xyz，这是出版社坐标文本，含 DFT 与 SCS-CC2/cc-pVDZ 两段，后段混有计算说明。[主文与 DOI](../raw/imports/papers/wu-2022-donor-dikta-excited-states.pdf#page=1) · [附件清单](../raw/imports/papers/wu-2022-donor-dikta-excited-states.pdf#page=10) · [正式 SI PDF](../raw/imports/papers/wu-2022-donor-dikta-excited-states-si.pdf#page=1) · [本地混合坐标原件](../raw/imports/papers/wu-2022-donor-dikta-excited-states-coordinates.xyz) · [官方计算坐标文本 .xyz](https://pmc-oa-opendata.s3.amazonaws.com/PMC9121343.1/am2c02756_si_001.xyz) · [研究数据登记](https://doi.org/10.17630/8ba5fd13-8d45-4967-95c7-1fceb947612b) · [出版 DOI](https://doi.org/10.1021/acsami.2c02756)
[^3]: DiKTa 供体取代如何改变 SRCT、LRCT 和 OLED 光谱，[Figure 1，供体分类及结构](../raw/imports/papers/wu-2022-donor-dikta-excited-states.pdf#page=2)，电子页 2。
[^4]: DiKTa 供体取代如何改变 SRCT、LRCT 和 OLED 光谱，[计算与合成](../raw/imports/papers/wu-2022-donor-dikta-excited-states.pdf#page=3)，电子页 3。
[^5]: DiKTa 供体取代如何改变 SRCT、LRCT 和 OLED 光谱，[3TMCz 的正文质谱数据](../raw/imports/papers/wu-2022-donor-dikta-excited-states.pdf#page=8)，电子页 8。
[^6]: DiKTa 供体取代如何改变 SRCT、LRCT 和 OLED 光谱（补充材料），[Scheme S1，取代路线](../raw/imports/papers/wu-2022-donor-dikta-excited-states-si.pdf#page=13)，电子页 13。
[^7]: DiKTa 供体取代如何改变 SRCT、LRCT 和 OLED 光谱（补充材料），[Figures S27–S28，HRMS 和 HPLC](../raw/imports/papers/wu-2022-donor-dikta-excited-states-si.pdf#page=34)，电子页 34。
[^8]: DiKTa 供体取代如何改变 SRCT、LRCT 和 OLED 光谱，[气相态分配与介质效应](../raw/imports/papers/wu-2022-donor-dikta-excited-states.pdf#page=4)，电子页 4。
[^9]: DiKTa 供体取代如何改变 SRCT、LRCT 和 OLED 光谱，[溶剂化讨论](../raw/imports/papers/wu-2022-donor-dikta-excited-states.pdf#page=5)，电子页 5。
[^10]: DiKTa 供体取代如何改变 SRCT、LRCT 和 OLED 光谱（补充材料），[Tables S1–S2，理论模型](../raw/imports/papers/wu-2022-donor-dikta-excited-states-si.pdf#page=12)，电子页 12。
[^11]: DiKTa 供体取代如何改变 SRCT、LRCT 和 OLED 光谱（补充材料），[Figure S10，溶剂序列](../raw/imports/papers/wu-2022-donor-dikta-excited-states-si.pdf#page=15)，电子页 15。
[^12]: DiKTa 供体取代如何改变 SRCT、LRCT 和 OLED 光谱（补充材料），[Table S4](../raw/imports/papers/wu-2022-donor-dikta-excited-states-si.pdf#page=17)，电子页 17。
[^13]: DiKTa 供体取代如何改变 SRCT、LRCT 和 OLED 光谱，[Figure 4，膜的瞬态](../raw/imports/papers/wu-2022-donor-dikta-excited-states.pdf#page=6)，电子页 6。
[^14]: DiKTa 供体取代如何改变 SRCT、LRCT 和 OLED 光谱（补充材料），[Table S5，主体比较](../raw/imports/papers/wu-2022-donor-dikta-excited-states-si.pdf#page=19)，电子页 19。
[^15]: DiKTa 供体取代如何改变 SRCT、LRCT 和 OLED 光谱（补充材料），[Tables S6–S7，浓度与蒸镀](../raw/imports/papers/wu-2022-donor-dikta-excited-states-si.pdf#page=20)，电子页 20。
[^16]: DiKTa 供体取代如何改变 SRCT、LRCT 和 OLED 光谱，[Table 2 与出光讨论](../raw/imports/papers/wu-2022-donor-dikta-excited-states.pdf#page=7)，电子页 7。
[^17]: DiKTa 供体取代如何改变 SRCT、LRCT 和 OLED 光谱，[OLED 制作及测试方法](../raw/imports/papers/wu-2022-donor-dikta-excited-states.pdf#page=10)，电子页 10。
[^18]: DiKTa 供体取代如何改变 SRCT、LRCT 和 OLED 光谱（补充材料），[Table S11，光学模拟](../raw/imports/papers/wu-2022-donor-dikta-excited-states-si.pdf#page=29)，电子页 29。
[^19]: DiKTa 供体取代如何改变 SRCT、LRCT 和 OLED 光谱，[Refs. 19、20、27](../raw/imports/papers/wu-2022-donor-dikta-excited-states.pdf#page=11)，电子页 11。
[^20]: DiKTa 与 Mes3DiKTa 的外围位阻及器件对照，[Hall 的母体和 Mes 屏蔽](../raw/imports/papers/hall-2020-mes3dikta.pdf#page=1)，电子页 1。
[^21]: QAO 的胺／羰基多重共振骨架，[Yuan 的母体](../raw/imports/papers/yuan-2019-qao.pdf#page=1)，电子页 1。
[^22]: DDiKTa 的羰基骨架二聚设计，[Sun 的延展核](../raw/imports/papers/sun-2020-ddikta.pdf#page=1)，电子页 1。
[^23]: DPQAO-M/F 的羰基氮核锁定、PF 屏蔽与深蓝 OLED，[Yu Ref. 25](../raw/imports/papers/yu-2024-dpqao-lock-shield.pdf#page=9)，电子页 9。
[^24]: p-BO-2Cz 与 BO-2CzPh 的紫光构象和浓度系列，[Park Ref. 63](../raw/imports/papers/park-2026-bo-2czph.pdf#page=11)，电子页 11。
[^25]: 羰基锁定 CO-v-DABNA 的纯绿光与低效率滚降，[Zheng Ref. 58](../raw/imports/papers/zheng-2026-carbonyl-v-dabna.pdf#page=11)，电子页 11。
[^26]: Wu 博士论文：DiKTa 激发态调控与多色发射，[学位论文第 81 电子页的贡献或发表说明](../raw/imports/papers/wu-dikta-rainbow-thesis.pdf#page=81)。
:::
