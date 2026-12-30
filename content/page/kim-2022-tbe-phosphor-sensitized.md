---
page_id: kim-2022-tbe-phosphor-sensitized.md
title: TBE01/02、PtON-TBBI 磷光敏化与深蓝 OLED 寿命
aliases:
  - TBE01
  - TBE02
  - TBE-01
  - TBE-02
  - PtON-TBBI
  - PST OLED（Kim 2022）
  - 10.1126/sciadv.abq1641
keywords:
  - 多重共振
  - 磷光敏化 TADF
  - 激基复合物
  - Förster
  - Dexter
  - 顶发射 OLED
  - 底发射 OLED
  - LT95
  - LT50
---

# TBE01/02、PtON-TBBI 磷光敏化与深蓝 OLED 寿命

## 简介

::: wiki-intro
Kim 等用外围咔唑改造单硼 MR 终端发射体，并与Pt(II)磷光敏化剂组成深蓝OLED。底发射与顶发射的器件结构、初始亮度和寿命终点各自保留。原文[^1]
:::

::: wiki-infobox
- 版本：期刊正式版[^2]
- DOI：10.1126/sciadv.abq1641[^2]
- 原文篇幅：9 页（PDF）[^2]
:::

## 分子与敏化体系

TBE01 与 TBE02 以单硼 B/N 多重共振骨架为发光核，外围分别有一个和两个咔唑取代臂，t-DABNA 是研究中独立制备的同组参照。作者希望增加与 Pt(II) 磷光敏化剂 PtON-TBBI 的有效光谱重叠，同时让外围咔唑增大接近发光核的空间距离、使三重态自旋主要留在核内，降低短程 Dexter 转移的可能性。空穴专用器件也支持更深 HOMO 的 TBE01/02 在本主体上形成较浅空穴陷阱，其中 TBE02 的电流最接近无客体主体；这是作者解释不同器件失活速率的多个证据之一。抗三重态与极化子积累是解释，原文未给直接测得的 Dexter 速率或三重态绝对密度。Figure 1 与分子设计[^3] · Figure 3–4，空穴器件及能级[^4] · Figure S1，TBE01 合成[^5] · Figure S4，TBE02 合成[^6] · Figure S7，t-DABNA 合成[^7]

共蒸镀主体由空穴传输组分 SiCzCz 与电子传输组分 SiTrzCz₂ 以 65:35 混合。SI Table S5 也把第二组分写成 SiTrz2Cz，其合成结构、Figure S17 图例和后面的激基复合物表支持它是同篇所述组分。纯主体两组分的 77 K THF 三重态起始为 3.07/3.03 eV，纯组分蒸镀膜为 2.96/2.92 eV。共混激基复合物的 S₁/T₁ 分别为 3.02/2.93 eV（起始）、2.62/2.57 eV（峰值），原表 ΔEₛₜ 对应 0.10/0.05 eV，延迟分量 5.40 μs、PLQY 55%。PtON-TBBI 在脱气 CH₂Cl₂（370 nm 激发）给 454 nm、FWHM 24 nm、PLQY 93%，其单指数衰减为溶液 1.98 μs、PMMA 2.01 μs。主体选择[^4] · 主体 PLQY、敏化剂[^8] · Table S3，PtON-TBBI[^9] · Table S5，单主体组分[^10] · Table S6，激基复合物[^11]

## 终端发光体的溶液、薄膜与计算

| 分子 | 吸收 (nm) | PL / FWHM (nm) | PLQY (%) | 光谱 ΔEₛₜ (eV) | 光学隙 (eV) | HOMO / LUMO (eV) | ε (10⁴ M⁻¹ cm⁻¹) |
|---|---:|---|---:|---:|---:|---|---:|
| t-DABNA | 444 | 456 / 21 | 99.3 | 0.21 | 2.70 | -5.12 / -2.42 | 2.3 |
| TBE01 | 447 | 459 / 21 | 91.1 | 0.16 | 2.68 | -5.21 / -2.53 | 3.9 |
| TBE02 | 447 | 459 / 21 | 89.1 | 0.14 | 2.68 | -5.29 / -2.61 | 5.6 |

室温甲苯吸收为 10⁻⁵ M，PL 为 10⁻⁶ M（298 K、342 nm 激发），PLQY 为 N₂ 下 10⁻⁵ M。低温磷光方法为 10⁻⁵ M THF、77 K、激发后 1 μs。TBE01/02 各自的 T₁ 约 2.54/2.56 eV。HOMO 取差分脉冲伏安，LUMO 由实测 HOMO 加光学隙估算。正文曾以 eV 将 0.22/0.30/0.44 误称为摩尔消光系数、并把 RISC 短语误展开为 RNA 相关术语。这里摩尔消光系数按 Fig. S11 与主文后段单位，振子强度按 SI Table S2 的无量纲 0.2246/0.3085/0.4464。正文吸收、术语异文[^3] · Table 1 和低温光谱[^12] · 光谱方法[^13] · Tables S1–S2[^14] · Figure S11[^15]

气相 B3LYP/6-311G** 的 t-DABNA/TBE01/TBE02 计算 ΔEₛₜ 为 0.47/0.44/0.42 eV，另列原表态能、轨道能级、无量纲振子强度。表中后两个 ΔEₛₜ 与已舍入态能的算术差有 0.01 eV 差别，保留表的专列读数。消光系数与 Förster 半径随外围咔唑的引入增加，支持较强的长程传能。Förster 半径假设随机取向，Results 的 t-DABNA 为 3.7 nm，Discussion 另写 3.6 nm。Results，Förster 半径[^12] · Discussion，半径异文[^16] · 气相计算模型[^14]

| 终端客体 | 无敏化 τPF (ns) | 无敏化 τDF (μs) | 无敏化 k_RISC (10⁴ s⁻¹) | 从 PtON-TBBI 算得 Förster 半径 (nm) | 有敏化的强度加权平均衰减 (μs) |
|---|---:|---:|---:|---:|---:|
| t-DABNA | 7.2 | 425 | 0.27 | 3.7 | 11.2 |
| TBE01 | 6.5 | 240 | 0.51 | 4.2 | 9.3 |
| TBE02 | 5.7 | 125 | 1.03 | 4.5 | 7.2 |

前 3 个动力学列取 0.4 wt% 客体的共蒸镀 SiCzCz:SiTrzCz₂ 薄膜。最后一列是在相同客体掺量加入 13 wt% PtON-TBBI 测得，指发光信号的强度加权平均时间。从 TBE02 的较大光谱消光、较短共混膜衰减、较快无敏化膜 k_RISC 和空穴单载流子对照，作者推论其 Förster 激发供给与减少激子/空穴相关损耗的作用。Figure 2，膜参数和时间定义[^12] · Table S4 表头[^9] · Table S4 数据及主体说明[^17]

## 底发射 OLED

采用 13 wt% PtON-TBBI 与 0.4 wt% 末端分子，D1 是仅有 PtON-TBBI 的本研究对照，D2/D3/D4 分别为 t-DABNA/TBE01/TBE02。器件封装用薄玻璃片和环氧胶。Table 2 的 D2–D4 在 1,000 cd/m² 报告 EQE、效率滚降及平均 LT95；这批数据的 EQE 对应指定亮度，寿命是达到初始亮度 95% 的小时数。D1 出现在图中，Table 2 无该器件数据行。原文未提供表中 D2–D4 运行寿命的实测电流密度。Table 2 / Figure 5[^8] · D2–D4 器件身份与正文读数[^16] · 制造与封装[^13]

| 器件 | 末端客体 | 电压 (V) | CE (cd/A) | CIE y | EQE (%) | LT95 (h) | EQE 相对滚降 (%) |
|---|---|---:|---:|---:|---:|---:|---:|
| 2 | t-DABNA | 5.6 | 26.2 | 0.171 | 23.7 | 19.8 | 17.7 |
| 3 | TBE01 | 5.6 | 27.1 | 0.165 | 25.4 | 42.3 | 12.4 |
| 4 | TBE02 | 5.5 | 27.7 | 0.165 | 25.8 | 72.9 | 11.4 |

- 采用器件描述、Table 2–3 和曲线图例的一致编号：D1 仅 PtON-TBBI，D2 为 t-DABNA，D3 为 TBE01，D4 为 TBE02。Figure 5–6 的末尾图注分隔符错置，按其字面序列会把标签提前一位。
- 主文 e6 用 SI Figure S27 解释 D4 的终端体/敏化剂发光贡献约 55:45，SI 图中黑曲线却标为 Device 2。保留原文解释及图例差别，暂不把 55%/45% 写入按器件汇总的观测。图和正文共同提示仍存在部分敏化剂发光。
- e5 正文与 e7 方法为底发射 EML 30 nm（300 Å），Figure 5A 示意 40 nm。Al 阴极 e5 正文 80 nm，e7 方法 1000 Å（100 nm）。注释及方法中底发射 HAT-CN 或 BCFN:HAT-CN 的写法也不同。表格性能仍使用已确认的器件配方和测试条件。
- Table 2 最后一行是转引对照（4.2 V、36.0 cd/A、CIE y 0.200、24.0%、LT95 11.0 h），标 Ref. 10；以其为分母的约 6.6 倍，e6 正文则引 Ref. 24。本文 D4 对实际同研究 D2 的寿命倍数约 3.7，和跨文参照区分。对照行不记入本研究观测，转引归属待查对照原文。图、表及转引号[^8] · 55:45 与比较正文[^16] · 原实验方法[^13] · Refs. 10 / 24[^18] · Figure S27 光谱图例[^19] · [Ref. 10：Park 等](https://doi.org/10.1002/anie.202205684) · [Ref. 24：Chan 等](https://doi.org/10.1038/s41566-020-00745-z)

## 顶发射 OLED

顶发射 D2–D4 的末端客体为 1.0 wt%，同一激基复合物主体及 13 wt% PtON-TBBI；D1 只有敏化剂。方法的 EML 是 400 Å，电子侧采用 Yb/Ag:Mg/CPL。寿命实验选各器件的电流密度时考虑蓝色 CIE y 与目标白点 (0.298, 0.318)，原文未列实际电流数值。下表的起始亮度各异，其中 D4 LT50 = 681.5 h 对应 1,260 cd/m²、LT95 = 33.3 h。D1 的 LT50 表值 547 h、正文 547.8 h，均为 1,527 cd/m²；两处读数单独保留。原文的 CIE y 归一电流效率是 CE/CIE y，和底发射的原始 CE 分开。Table 3、Figure 6 和工作亮度[^16] · 顶发射结构及封装[^13] · Figure S36，对照 D5[^20]

| 器件 | 末端客体 | 电压 (V) | EQE (%) | CIE y | CE/CIE y (cd/A/CIE y) | LT95 (h) | LT50 (h) | 寿命起始亮度 (cd/m²) |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| 1 | PtON-TBBI（无终端掺杂） | 6.5 | 18.9 | 0.069 | 301.0 | 35.8 | 547 | 1,527 |
| 2 | t-DABNA | 6.6 | 18.4 | 0.051 | 320.9 | 6.2 | 135.2 | 1,113 |
| 3 | TBE01 | 6.0 | 24.2 | 0.064 | 387.2 | 16.3 | 290.6 | 1,399 |
| 4 | TBE02 | 5.6 | 26.6 | 0.058 | 441.4 | 33.3 | 681.5 | 1,260 |
| 5 | TBPe | 6.7 | 13.8 | 0.068 | 224 | 39.1 | — | 1,504 |

D1–D4 的寿命为三样品平均；表题的标准差只列 D1–D3 且未指定每种寿命终点所对应的数。D5 为 SI 的普通荧光发光体 TBPe 对照，使用同主体和同敏化剂；SI 表未明示 TBPe 质量分数和 LT50，保留 1,504 cd/m² 的 LT95。Table 3 表题与原值[^16] · TBPe 对照原行[^20]

## 文献关联

- [[hatakeyama-2016|Hatakeyama 2016 的 DABNA]] 是本篇所引的 B/N 多重共振基础。[[zhang-2020-t-dabna|Zhang 2020 的 t-DABNA 敏化路线]] 为直接引文；本篇把自行制备的 t-DABNA 配入 Pt(II) 磷光敏化的激基复合物器件。Refs. 13 和 23[^18] · 早期 DABNA 结构[^21] · 前作 p4TCzPhBN 敏化[^22]
- [[zhang-2026-spirobn-dexter|Zhang 2026 的 SpiroBN/Dexter 对照]]、[[jun-2026-vdabna-host-degradation|Jun 2026 的 v-DABNA 主体退化]] 和 [[huang-2024-phcn-preprint|Huang 的 PhCN 预印本]] 直接引用本文；各自材料、能量转移体系和实验条件独立。Ref. 26[^23] · Ref. 4[^24] · Ref. 12[^25]
- [[yu-2024-dpqao-lock-shield|Yu 的 DPQAO 分步锁定与屏蔽]] 同样利用外围隔离及敏化改变浓度响应。它在 C═O/N 骨架使用 TDBA-SPX 有机 TADF 敏化剂，主要测堆积、薄膜和效率；Kim 在 B/N 骨架使用 Pt(II) 磷光体，并有空穴专用器件及封装器件寿命。两端原始结果保留各自的发光层和工作条件。本研究分子设计[^3] · PtON-TBBI EML[^8] · DPQAO-F 敏化器件[^26]

## 前作与后续汇总的回查

Ref.27对应 [[nam-2021-pton7-dtb-hyperfluorescence|Nam的PtON7-dtb体系]]，材料和器件配方与本研究不同。后续 [[wang-2025-selenium-exciplex-spinflip|含硒激基复合物]] SI Table S1把本研究25.8%列为峰值、约22%列为1,000 cd/m²；本页原Table 2明确25.8%是在1,000 cd/m²，保留后作转引口径供回查。本研究原表[^8] · 后作SI汇总[^27]

::: wiki-sources
[^1]: TBE01/02、PtON-TBBI 磷光敏化与深蓝 OLED 寿命，[原文](../raw/imports/papers/kim-2022-tbe-phosphor-sensitized.pdf#page=1)，电子页 1。
[^2]: Eungdo Kim、Junha Park、Mieun Jun 等，*Science Advances* 8(41), eabq1641（2022-10-14）。9 页正式版的 DOI 印在电子第 9 页。补充信息是官方 PMC 档案的 32 页原始 PDF。[主文 PDF](../raw/imports/papers/kim-2022-tbe-phosphor-sensitized.pdf#page=1) · [原件 DOI 位置](../raw/imports/papers/kim-2022-tbe-phosphor-sensitized.pdf#page=9) · [SI PDF 原件](../raw/imports/papers/kim-2022-tbe-phosphor-sensitized-si.pdf#page=1) · [出版 DOI](https://doi.org/10.1126/sciadv.abq1641)
[^3]: TBE01/02、PtON-TBBI 磷光敏化与深蓝 OLED 寿命，[Figure 1 与分子设计](../raw/imports/papers/kim-2022-tbe-phosphor-sensitized.pdf#page=2)，电子页 2。
[^4]: TBE01/02、PtON-TBBI 磷光敏化与深蓝 OLED 寿命，[Figure 3–4，空穴器件及能级](../raw/imports/papers/kim-2022-tbe-phosphor-sensitized.pdf#page=4)，电子页 4。
[^5]: TBE01/02、PtON-TBBI 磷光敏化与深蓝 OLED 寿命（补充材料），[Figure S1，TBE01 合成](../raw/imports/papers/kim-2022-tbe-phosphor-sensitized-si.pdf#page=2)，电子页 2。
[^6]: TBE01/02、PtON-TBBI 磷光敏化与深蓝 OLED 寿命（补充材料），[Figure S4，TBE02 合成](../raw/imports/papers/kim-2022-tbe-phosphor-sensitized-si.pdf#page=5)，电子页 5。
[^7]: TBE01/02、PtON-TBBI 磷光敏化与深蓝 OLED 寿命（补充材料），[Figure S7，t-DABNA 合成](../raw/imports/papers/kim-2022-tbe-phosphor-sensitized-si.pdf#page=7)，电子页 7。
[^8]: TBE01/02、PtON-TBBI 磷光敏化与深蓝 OLED 寿命，[主体 PLQY、敏化剂](../raw/imports/papers/kim-2022-tbe-phosphor-sensitized.pdf#page=5)，电子页 5。
[^9]: TBE01/02、PtON-TBBI 磷光敏化与深蓝 OLED 寿命（补充材料），[Table S3，PtON-TBBI](../raw/imports/papers/kim-2022-tbe-phosphor-sensitized-si.pdf#page=14)，电子页 14。
[^10]: TBE01/02、PtON-TBBI 磷光敏化与深蓝 OLED 寿命（补充材料），[Table S5，单主体组分](../raw/imports/papers/kim-2022-tbe-phosphor-sensitized-si.pdf#page=19)，电子页 19。
[^11]: TBE01/02、PtON-TBBI 磷光敏化与深蓝 OLED 寿命（补充材料），[Table S6，激基复合物](../raw/imports/papers/kim-2022-tbe-phosphor-sensitized-si.pdf#page=20)，电子页 20。
[^12]: TBE01/02、PtON-TBBI 磷光敏化与深蓝 OLED 寿命，[Table 1 和低温光谱](../raw/imports/papers/kim-2022-tbe-phosphor-sensitized.pdf#page=3)，电子页 3。
[^13]: TBE01/02、PtON-TBBI 磷光敏化与深蓝 OLED 寿命，[光谱方法](../raw/imports/papers/kim-2022-tbe-phosphor-sensitized.pdf#page=7)，电子页 7。
[^14]: TBE01/02、PtON-TBBI 磷光敏化与深蓝 OLED 寿命（补充材料），[Tables S1–S2](../raw/imports/papers/kim-2022-tbe-phosphor-sensitized-si.pdf#page=9)，电子页 9。
[^15]: TBE01/02、PtON-TBBI 磷光敏化与深蓝 OLED 寿命（补充材料），[Figure S11](../raw/imports/papers/kim-2022-tbe-phosphor-sensitized-si.pdf#page=11)，电子页 11。
[^16]: TBE01/02、PtON-TBBI 磷光敏化与深蓝 OLED 寿命，[Discussion，半径异文](../raw/imports/papers/kim-2022-tbe-phosphor-sensitized.pdf#page=6)，电子页 6。
[^17]: TBE01/02、PtON-TBBI 磷光敏化与深蓝 OLED 寿命（补充材料），[Table S4 数据及主体说明](../raw/imports/papers/kim-2022-tbe-phosphor-sensitized-si.pdf#page=15)，电子页 15。
[^18]: TBE01/02、PtON-TBBI 磷光敏化与深蓝 OLED 寿命，[Refs. 10 / 24](../raw/imports/papers/kim-2022-tbe-phosphor-sensitized.pdf#page=8)，电子页 8。
[^19]: TBE01/02、PtON-TBBI 磷光敏化与深蓝 OLED 寿命（补充材料），[Figure S27 光谱图例](../raw/imports/papers/kim-2022-tbe-phosphor-sensitized-si.pdf#page=28)，电子页 28。
[^20]: TBE01/02、PtON-TBBI 磷光敏化与深蓝 OLED 寿命（补充材料），[Figure S36，对照 D5](../raw/imports/papers/kim-2022-tbe-phosphor-sensitized-si.pdf#page=32)，电子页 32。
[^21]: DABNA 发射体与窄带蓝光 OLED，[早期 DABNA 结构](../raw/imports/papers/hatakeyama-2016.pdf#page=1)，电子页 1。
[^22]: p4TCzPhBN 敏化的 t-DABNA 深蓝 OLED，[前作 p4TCzPhBN 敏化](../raw/imports/papers/zhang-2020-t-dabna.pdf#page=6)，电子页 6。
[^23]: 端基螺芴屏蔽、Dexter 传能与高浓度蓝光 OLED，[Ref. 26](../raw/imports/papers/zhang-2026-spirobn-dexter.pdf#page=11)，电子页 11。
[^24]: ν-DABNA 蓝光 OLED 在 MADN 与 mCBP 中的退化差异，[Ref. 4](../raw/imports/papers/jun-2026-vdabna-host-degradation.pdf#page=9)，电子页 9。
[^25]: PhCN 辅助受体的蓝光敏化与器件稳定性，[Ref. 12](../raw/imports/papers/huang-2024-phcn-preprint.pdf#page=10)，电子页 10。
[^26]: DPQAO-M/F 的羰基氮核锁定、PF 屏蔽与深蓝 OLED，[DPQAO-F 敏化器件](../raw/imports/papers/yu-2024-dpqao-lock-shield.pdf#page=8)，电子页 8。
[^27]: 含硒给体加速激基复合物 RISC 与 ν-DABNA 蓝光器件（补充材料），[后作SI汇总](../raw/imports/papers/wang-2025-selenium-exciplex-spinflip-si.pdf#page=33)，电子页 33。
:::
