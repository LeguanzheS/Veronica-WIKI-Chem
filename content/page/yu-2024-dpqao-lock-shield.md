---
page_id: yu-2024-dpqao-lock-shield.md
title: DPQAO-M/F 的羰基氮核锁定、PF 屏蔽与深蓝 OLED
aliases:
  - DPQAO-M
  - DPQAO-F
  - L-QAO
  - Jie-Rong Yu 2024 DPQAO
  - 10.1002/advs.202401664
keywords:
  - 羰基/氮多重共振
  - QAO
  - 空间屏蔽
  - 三维位阻
  - mCP
  - TDBA-SPX
  - 深蓝 OLED
  - 超荧光
---

# DPQAO-M/F 的羰基氮核锁定、PF 屏蔽与深蓝 OLED

## 简介

::: wiki-intro
Yu 等通过双羰基／氮 QAO 的稠合锁定和外围屏蔽比较结构、薄膜与蓝光器件。直接发光与TADF敏化按各自配方记录。原文[^1]
:::

::: wiki-infobox
- 版本：期刊正式版[^2]
- DOI：10.1002/advs.202401664[^2]
- 原文篇幅：10 页（PDF）[^2]
:::

## 分子设计与单晶证据

Jie-Rong Yu、Hong-Ji Tan 等从双羰基/氮的 QAO 出发。DP 锁把湾区的 C–H 扭斥改为稠合结构，得到甲基取代的 DPQAO-M。DPQAO-F 采用同类锁并用两个 9-phenyl-9H-fluoren-9-yl（PF）替代甲基，目标是让外围基团隔开相邻分子，而让激发态留在发光核。L-QAO 是去外围基团的对照模型。两种目标物经 Ullmann 偶联、水解和 Friedel–Crafts 酰化，末步分离收率 DPQAO-M 65.6%、DPQAO-F 52.3%，器件蒸镀前升华。设计背景与命名[^3] · Figure 1 和合成小节[^4] · Scheme S2[^5] · 末步合成 / NMR / MALDI[^6]

| 单晶 | CCDC | 测温 | 空间群 | 最近二聚体发光核质心距 |
|---|---|---:|---|---:|
| QAO | 2296491 | 233 K | P2₁ | 3.863 Å |
| DPQAO-M | 2294094 | 299 K | P2₁/c | 4.853 Å |
| DPQAO-F | 2294093 | 218 K | P−1 | 5.252 Å |

QAO、M、F 依次呈面对面、平行错移与更强错移的堆积。F 晶体中的两侧 PF 相对核平面为 67.5°、66.2°，Fig. 3b 的近邻相互作用以 C–H···π、C═O···π 为主。SI Table S4 的 DPQAO-F 表头经验式为 C₇₁H₄₃NO₂、同表式量 1024.17，而 SI 合成段同式的理论 m/z 为 942.1300。两处按各自用途保留，现有附件未解释式量差，也不据此调整晶体归属。CCDC 登记号来自原文，表中晶体数据由 SI 支撑。Figure 3，堆积及质心距[^7] · Figure S14，PF 角度[^8] · Table S4，晶体表[^9] · [CCDC 官方检索](https://www.ccdc.cam.ac.uk/structures/)

## 计算和模拟

Figure 1 的 B3LYP/6-31G(d,p) 与 MOMAP 分析把 QAO 平面的扭曲与 132.4、198.1 cm⁻¹ 模式联系起来。图上对应模式重组能为 111.5、68.8 cm⁻¹，正文把后者简记为 68。L-QAO 的代表伸缩模式为 355.8 cm⁻¹（62.2 cm⁻¹）。总 S₁→S₀ 重组能由 QAO 的 945.3 降至锁定模型的 808.4 cm⁻¹。完整 QAO/DPQAO-M/DPQAO-F 的 x/y/z 尺寸为 11.7/11.3/5.2、14.0/15.5/11.7、21.4/15.2/12.3 Å。T₁ 自旋主要在发光核；PF 片段的 77 K T₁ 为 2.88 eV。Figure 1[^4] · 计算方法[^10] · Figure S5c，PF 片段光谱[^11]

分子动力学用 mCP:客体 294:6 分子数比、298.15 K 的模拟盒，生产段 10 ns。正文和图注把这套模型用于解释名义 2 wt% 掺杂膜，模拟给出的分子数比与实测膜的质量分数分别记录。径向分布中 QAO 核质心附近约 3.8 Å 开始出现 mCP 咔唑，而 DPQAO-F 约 6 Å 外开始，支持外围屏蔽使最近主客体构型更难贴近。这个径向分布与图中近邻原子接触距离以及实测晶体质心距属于不同定义。§2.4，径向分布与接触距离[^12] · Figure 4，模拟盒与三组近邻[^13] · GAFF / RESP 模拟方法[^10]

## 溶液与薄膜的光物理

Table S1 室温稀甲苯（光谱 10⁻⁵ M）的 DPQAO-M/F 分别为 PL 461/458 nm、FWHM 24/23 nm、PLQY 32.3/34.1%、瞬时寿命 5.38/4.86 ns。甲苯中未见清晰延迟分量，77 K 低温光谱起始值估算 ΔEₛₜ 为 0.25/0.24 eV。Table S1 的吸收写 447/445 nm，主文 §2.2 按出现顺序写 444/447 nm。F 行 Stokes 位移按表为 14 nm，表中的 458−445 为 13 nm。母体 QAO 466/32 nm 的溶液曲线出自前作引文，与本研究 QAO:mCP 的 Fig. 2c 系列区分。Figure 2、§2.2[^14] · Figure S5–S6[^11] · Table S1[^15]

| 客体 | mCP 掺杂 (wt%) | PL / FWHM (nm) | PLQY (%) | 瞬时 / 延迟荧光量子产率 (%) | τp (ns) / τd (μs) | k_RISC (10⁴ s⁻¹) |
|---|---:|---|---:|---|---|---:|
| DPQAO-M | 1 | 470 / 31 | 44.9 | 9.9 / 35 | 4.67 / 189.96 | 2.40 |
| DPQAO-M | 2 | 472 / 32 | 77.7 | 18.2 / 59.5 | 4.16 / 163.64 | 2.60 |
| DPQAO-M | 4 | 473 / 34 | 65.6 | 13.7 / 51.9 | 3.83 / 151.59 | 3.16 |
| DPQAO-M | 8 | 474 / 37 | 56.9 | 13.2 / 43.7 | 2.46 / 133.21 | 3.24 |
| DPQAO-F | 1 | 460 / 23 | 67.7 | 21.6 / 46.1 | 3.97 / 122.33 | 2.57 |
| DPQAO-F | 2 | 461 / 24 | 84.2 | 16 / 68.2 | 3.37 / 125.44 | 4.18 |
| DPQAO-F | 4 | 461 / 25 | 80.5 | 13.6 / 66.9 | 3.13 / 108.27 | 5.45 |
| DPQAO-F | 8 | 462 / 26 | 77.9 | 18.9 / 59 | 2.7 / 107.54 | 3.83 |

表按 Table S2，77 K 薄膜 ΔEₛₜ 为 M 0.22/F 0.21 eV。§2.2 另援 SI Fig. S13 讨论主客体类激基复合物，M/F 使用 0.40/0.33 eV 的示意能隙，以解释 mCP 掺杂后出现可被热激活的延迟分量。动力学速率从薄膜的瞬态、量子产率和 SI 公式估计。Fig. 2c 的 1 wt% M 图标 471/30 nm，Table S2 的对应行为 470/31 nm。QAO 在 1/2/4/8 wt% 的图例 PL/FWHM 分别为 462/37、464/39、465/42、466/44 nm。薄膜过程及主客体态解释[^12] · Figure 2c–d[^14] · Figure S10，温度依赖延迟荧光[^16] · Table S2 及速率表达式[^17]

## 蒸镀 OLED

直接器件层序为 ITO/TAPC (40 nm)/TCTA (10 nm)/mCP (10 nm)/客体:mCP (20 nm)/TmPyPB (40 nm)/LiF (1 nm)/Al (100 nm)。Table 1 标题提 QAO，实际八个数据行为 M/F，EL 峰测于 1,000 cd/m²。下表各效率列顺序为最大值 / 100 cd/m² / 1,000 cd/m²。层叠与掺杂条件[^12] · Figure S15 堆栈[^8] · Table 1[^18]

| 客体 | wt% | Vₒₙ (V) | EL / FWHM (nm) | CE (cd/A) | PE (lm/W) | EQE (%) | CIE x, y |
|---|---:|---:|---|---|---|---|---|
| DPQAO-M | 1 | 4.1 | 469 / 26 | 12.3 / 5.3 / 2.5 | 9.4 / 3.1 / 0.9 | 10.2 / 4.1 / 1.9 | 0.129, 0.187 |
| DPQAO-M | 2 | 3.8 | 471 / 27 | 18.1 / 6.2 / 2.9 | 15 / 4 / 1.2 | 16.6 / 4.6 / 2.2 | 0.126, 0.198 |
| DPQAO-M | 4 | 3.8 | 472 / 28 | 18.8 / 6.2 / 3.1 | 15.5 / 3.9 / 1.3 | 13.7 / 4.4 / 2.2 | 0.127, 0.209 |
| DPQAO-M | 8 | 3.5 | 474 / 30 | 15.5 / 6.1 / 2.6 | 13.9 / 4.2 / 1.1 | 11.1 / 4.1 / 1.8 | 0.126, 0.230 |
| DPQAO-F | 1 | 3.5 | 461 / 24 | 17.1 / 5.7 / 2.7 | 15.4 / 4.4 / 1.4 | 17.9 / 5.7 / 2.8 | 0.136, 0.111 |
| DPQAO-F | 2 | 3.5 | 463 / 24 | 22.4 / 8.8 / 3 | 20.1 / 7 / 1.6 | 19.9 / 8.3 / 3 | 0.134, 0.118 |
| DPQAO-F | 4 | 3.5 | 464 / 25 | 23.2 / 10.6 / 2.8 | 20.8 / 8.6 / 1.5 | 18.8 / 9.4 / 2.6 | 0.134, 0.132 |
| DPQAO-F | 8 | 3.2 | 465 / 26 | 22.4 / 12.8 / 2.8 | 22 / 11.3 / 1.5 | 18.9 / 10.1 / 2.3 | 0.134, 0.150 |

Table 1 与 Fig. 5 的实际曲线标签给 F 系列 EL 为 461–465 nm，而 §2.5 写 461–463 nm。Fig. 5e 的 1 wt% M 峰值 EQE 标 10.3%，Table 1 与正文为 10.2%。Fig. 5 图注把两组面板顺序写反，正文描述、曲线标签和原表行支持 a/b 为 F、d/e 为 M。§2.5[^7] · Figure 5 面板标签[^13] · Table 1 和结论[^18]

敏化器件以 PPF:30 wt% TDBA-SPX:1.5 wt% DPQAO-F 共蒸镀为 25 nm EML。Table 2 的 EL 461 nm @6 V、FWHM 36 nm、CIE (0.146, 0.117)、开启 3.6 V。最大/100/1,000 cd/m² 的 CE 为 32.03/19.2/9.5 cd/A，PE 为 28.0/13.5/4.0 lm/W，EQE 为 32.7/17.6/9.9%。角分辨 PL 拟合的水平跃迁偶极比例为该敏化 EML 82%，TDBA-SPX:PPF 对照 75%。正文中 TDBA-SPX 的三重态 2.93 eV、RISC 1.53×10⁶ s⁻¹ 来自 Ref. 31。§2.5 层序与敏化剂引文[^7] · Table 2 / Figure 6[^18] · Figures S18–S20[^19] · Figure S22[^15]

SI Table S3 的 TDBA-SPX 单发光器件为 EL 453 nm @6 V、FWHM 52 nm、CIE (0.146, 0.094)、开启 3 V，最大 CE/PE/EQE 分别为 20.0 cd/A、20.9 lm/W、24.8%。表末两项效率完整保留原序（CE 19.1/16.2、PE 17.2/8.8、EQE 22.7/18.8），脚注只标明最大值，没有给后两项指定亮度。本研究器件在环境下无封装测试，主文和 SI 未给运行寿命。Table S3[^9] · 器件测试方法[^10]

## 文献关联

- [[yuan-2019-qao|Yuan 2019 的 QAO]] 是母体和溶液参照。[[cao-2023-cz2co|Cao 2023 的 CZ2CO]] 与 [[yu-2023-spiro-qao|You-Jun Yu 2023 的螺桥 QAO 衍生物]] 是先前的刚性化方案。Refs. 15–16、26[^20] · 母体结构[^21] · 稠合锁定[^22] · 螺桥光物理[^23]
- [[wu-2025-qa-carbonyl|Wu 2025 的羰基发光体]]、[[ming-2026-bnth|Ming 2026 的 BNTh]]、[[zhang-2025-2czphqao-preprint|Zhang 的 2CzPhQAO 预印本]] 分别引本研究，材料和器件数据按各篇原始记录。Ref. 42[^24] · Ref. 11[^25] · 文末 DOI[^26]

::: wiki-sources
[^1]: DPQAO-M/F 的羰基氮核锁定、PF 屏蔽与深蓝 OLED，[原文](../raw/imports/papers/yu-2024-dpqao-lock-shield.pdf#page=1)，电子页 1。
[^2]: Jie-Rong Yu、Hong-Ji Tan 等，*Advanced Science* 11(28), 2401664（2024）。原件 10 个电子页，印刷页标作 2401664 (n of 10)。官方档案 SI 为 Word 原件，29 页本地 Word 导出提供稳定定位。[主文 PDF](../raw/imports/papers/yu-2024-dpqao-lock-shield.pdf#page=1) · [SI 页位呈现](../raw/imports/papers/yu-2024-dpqao-lock-shield-si.pdf#page=1) · [SI Word 原件](../raw/imports/papers/yu-2024-dpqao-lock-shield-si-original.docx) · [出版 DOI](https://doi.org/10.1002/advs.202401664)
[^3]: DPQAO-M/F 的羰基氮核锁定、PF 屏蔽与深蓝 OLED，[设计背景与命名](../raw/imports/papers/yu-2024-dpqao-lock-shield.pdf#page=2)，电子页 2。
[^4]: DPQAO-M/F 的羰基氮核锁定、PF 屏蔽与深蓝 OLED，[Figure 1 和合成小节](../raw/imports/papers/yu-2024-dpqao-lock-shield.pdf#page=3)，电子页 3。
[^5]: DPQAO-M/F 的羰基氮核锁定、PF 屏蔽与深蓝 OLED（补充材料），[Scheme S2](../raw/imports/papers/yu-2024-dpqao-lock-shield-si.pdf#page=4)，电子页 4。
[^6]: DPQAO-M/F 的羰基氮核锁定、PF 屏蔽与深蓝 OLED（补充材料），[末步合成 / NMR / MALDI](../raw/imports/papers/yu-2024-dpqao-lock-shield-si.pdf#page=7)，电子页 7。
[^7]: DPQAO-M/F 的羰基氮核锁定、PF 屏蔽与深蓝 OLED，[Figure 3，堆积及质心距](../raw/imports/papers/yu-2024-dpqao-lock-shield.pdf#page=6)，电子页 6。
[^8]: DPQAO-M/F 的羰基氮核锁定、PF 屏蔽与深蓝 OLED（补充材料），[Figure S14，PF 角度](../raw/imports/papers/yu-2024-dpqao-lock-shield-si.pdf#page=14)，电子页 14。
[^9]: DPQAO-M/F 的羰基氮核锁定、PF 屏蔽与深蓝 OLED（补充材料），[Table S4，晶体表](../raw/imports/papers/yu-2024-dpqao-lock-shield-si.pdf#page=19)，电子页 19。
[^10]: DPQAO-M/F 的羰基氮核锁定、PF 屏蔽与深蓝 OLED（补充材料），[计算方法](../raw/imports/papers/yu-2024-dpqao-lock-shield-si.pdf#page=2)，电子页 2。
[^11]: DPQAO-M/F 的羰基氮核锁定、PF 屏蔽与深蓝 OLED（补充材料），[Figure S5c，PF 片段光谱](../raw/imports/papers/yu-2024-dpqao-lock-shield-si.pdf#page=10)，电子页 10。
[^12]: DPQAO-M/F 的羰基氮核锁定、PF 屏蔽与深蓝 OLED，[§2.4，径向分布与接触距离](../raw/imports/papers/yu-2024-dpqao-lock-shield.pdf#page=5)，电子页 5。
[^13]: DPQAO-M/F 的羰基氮核锁定、PF 屏蔽与深蓝 OLED，[Figure 4，模拟盒与三组近邻](../raw/imports/papers/yu-2024-dpqao-lock-shield.pdf#page=7)，电子页 7。
[^14]: DPQAO-M/F 的羰基氮核锁定、PF 屏蔽与深蓝 OLED，[Figure 2、§2.2](../raw/imports/papers/yu-2024-dpqao-lock-shield.pdf#page=4)，电子页 4。
[^15]: DPQAO-M/F 的羰基氮核锁定、PF 屏蔽与深蓝 OLED（补充材料），[Table S1](../raw/imports/papers/yu-2024-dpqao-lock-shield-si.pdf#page=17)，电子页 17。
[^16]: DPQAO-M/F 的羰基氮核锁定、PF 屏蔽与深蓝 OLED（补充材料），[Figure S10，温度依赖延迟荧光](../raw/imports/papers/yu-2024-dpqao-lock-shield-si.pdf#page=12)，电子页 12。
[^17]: DPQAO-M/F 的羰基氮核锁定、PF 屏蔽与深蓝 OLED（补充材料），[Table S2 及速率表达式](../raw/imports/papers/yu-2024-dpqao-lock-shield-si.pdf#page=18)，电子页 18。
[^18]: DPQAO-M/F 的羰基氮核锁定、PF 屏蔽与深蓝 OLED，[Table 1](../raw/imports/papers/yu-2024-dpqao-lock-shield.pdf#page=8)，电子页 8。
[^19]: DPQAO-M/F 的羰基氮核锁定、PF 屏蔽与深蓝 OLED（补充材料），[Figures S18–S20](../raw/imports/papers/yu-2024-dpqao-lock-shield-si.pdf#page=16)，电子页 16。
[^20]: DPQAO-M/F 的羰基氮核锁定、PF 屏蔽与深蓝 OLED，[Refs. 15–16、26](../raw/imports/papers/yu-2024-dpqao-lock-shield.pdf#page=9)，电子页 9。
[^21]: QAO 的胺／羰基多重共振骨架，[母体结构](../raw/imports/papers/yuan-2019-qao.pdf#page=2)，电子页 2。
[^22]: CZCO／CZ2CO 的分子内环合与深蓝超荧光，[稠合锁定](../raw/imports/papers/cao-2023-cz2co.pdf#page=4)，电子页 4。
[^23]: QAO 螺环锁定的无硼深蓝器件，[螺桥光物理](../raw/imports/papers/yu-2023-spiro-qao.pdf#page=3)，电子页 3。
[^24]: 羰基–氮 QA 骨架的 PhQA 发射体与绿光超荧光，[Ref. 42](../raw/imports/papers/wu-2025-qa-carbonyl.pdf#page=7)，电子页 7。
[^25]: α-BNTh 系列的噻吩几何调节与超窄带蓝光，[Ref. 11](../raw/imports/papers/ming-2026-bnth.pdf#page=8)，电子页 8。
[^26]: 2CzphQAO 树枝状包覆的溶液加工深蓝器件，[文末 DOI](../raw/imports/papers/zhang-2025-2czphqao-preprint.pdf#page=15)，电子页 15。
:::
