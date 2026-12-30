---
page_id: si-2026-hap-czbn-heptazine.md
title: Heptazine 偶联 HAP-CzBN 系列的聚集发光与溶液加工 OLED
aliases:
  - HAP-CzBN
  - HAP-2CzBN
  - HAP-3CzBN
  - 10.1002/adma.202516214
keywords:
  - heptazine
  - tBuCzBN
  - 杂环受体
  - SRCT/LRCT
  - 聚集态发光
  - 快速 RISC
  - 黄色 OLED
  - 溶液加工
---

# Heptazine 偶联 HAP-CzBN 系列的聚集发光与溶液加工 OLED

## 简介

::: wiki-intro
Si 等通过heptazine连接不同数量的tBuCzBN单元，研究溶液、聚集支路、聚合物／主体膜和溶液加工OLED。各物态和浓度条件分别保留，正己烷聚集发射的速率不并入旋涂膜。原文[^1]
:::

::: wiki-infobox
- 版本：期刊正式版[^2]
- DOI：10.1002/adma.202516214[^2]
- 原文篇幅：13 页（PDF）[^2]
:::

## 分子设计与单晶

中心受体 heptazine 共价连接 1、2 或 3 个 tBuCzBN 发光单元，形成 HAP-CzBN、HAP-2CzBN、HAP-3CzBN；结构图可辨认独立 heptazine 环与 tBuCzBN 环之间的连接键。作者调原料比例经 Friedel–Crafts 偶联给出三者 10%、13%、16% 的分离产率。HAP-3CzBN 的甲苯慢挥发单晶有两个独立分子，空间群 P−1，Z=4、Z′=2。两分子在晶体内存在 3.154、3.343 Å 的 π⋯π 接触，并见 CH⋯N 和 CH⋯π 相互作用。SI 报告结晶甲苯和无序处理，晶体模型与 n-hexane 溶液中的聚集态研究分别取证。合成、收率和单晶讨论[^3] · Figure 1，化学连接、构象与堆积[^4] · 单晶精修和 CCDC 编号[^5] · Table S1 晶胞[^6] · [CCDC 2481273 数据登记](https://doi.org/10.5517/ccdc.csd.cc2p8z21)

## 理论态与电化学

Figure 2 的态能由 TDA-OT-S-LC-ωhPBE/6-31G(d)/IEFPCM（甲苯）计算，使用优化 S₀ 几何作垂直激发。S₁/T₁ 的理论差由 0.37 降至 0.19 eV；对应实验差随介质另列。按 IFCT 的两片段划分，三个 S₁ 都含 66–72% LRCT。若高位三重态较多局域在 MR 单元，S₁ 与这些态的 SOC 可高于 S₁–T₁。作者提出高位自旋翻转或自旋振动的解释。HAP-3CzBN 图示 T₁/T₂ 极近，图中没有分别列出两项明确精度的能量，T₂ 不单独填数。理论方法与轨道归属[^4] · Figure 2，理论态能和 SOC[^7] · 调参与模型[^8] · Table S2 双片段分析[^9]

| 发光体 | 理论 HOMO / LUMO / 差 (eV) | S₁ / T₁ / T₂ / T₃ / T₄ (eV) | ΔEₛₜ (eV) / f | SOC S₁–T₁/T₂/T₃/T₄ (cm⁻¹) | S₀/S₁ RMSD (Å) |
|---|---|---|---|---|---:|
| HAP-CzBN | -5.82 / -1.91 / 3.91 | 2.82 / 2.45 / 2.69 / 2.95 / — | 0.37 / 0.4491 | 0.13 / 0.34 / 0.05 / — | 0.22 |
| HAP-2CzBN | -5.70 / -2.11 / 3.59 | 2.58 / 2.35 / 2.38 / 2.64 / — | 0.23 / 0.7722 | 0.07 / 0.13 / 0.20 / — | 0.16 |
| HAP-3CzBN | -5.59 / -2.23 / 3.36 | 2.45 / 2.26 / — / 2.30 / 2.57 | 0.19 / 0.6384 | 0.07 / 0.06 / 0.13 / 0.09 | 0.13 |

| 发光体 | S₁ SRCT / LRCT (%) | T₁ | T₂ | T₃ | T₄ |
|---|---|---|---|---|---|
| HAP-CzBN | 28 / 72 | 33 / 67 | 94 / 6 | 94 / 6 | — |
| HAP-2CzBN | 34 / 66 | 35 / 65 | 36 / 64 | 92 / 8 | — |
| HAP-3CzBN | 34 / 66 | 35 / 65 | 35 / 65 | 36 / 64 | 94 / 6 |

## 溶液、PMMA 和 mCBP

Table 1 的甲苯行为 1×10⁻⁶ M，稳态 PL 与瞬态测量在室温。态能使用 77 K 的光谱起始，甲苯数据行的低温测量介质是 2-MeTHF 玻璃，薄膜用各自基质。PMMA 与 mCBP 均为旋涂光物理膜，表内 PLQY 主值为 N₂、括号为空气。峰位脚注用 375 nm 激发甲苯/PMMA、310 nm 激发 mCBP；寿命脚注列 375 nm，mCBP 的 Figure 5b–d 图注另列 310 nm。液氮测出的 HAP-3CzBN −0.005 eV 在作者说明的测量误差范围内，mCBP 与 PMMA 近零。Figure 3 与 2-MeTHF 低温谱[^10] · Table 1 的条件[^11] · Figure 5，mCBP 瞬态图注[^12] · 动力学公式[^13] · 低温 mCBP 图 S50[^14]

| 发光体 | 稳态介质 / 低温介质 | PL / FWHM (nm) | PLQY N₂ / 空气 (%) | τp (ns) / τd (μs) | k_RISC (10⁵ s⁻¹) | S₁ / T₁ / ΔEₛₜ (eV) |
|---|---|---|---|---|---:|---|
| HAP-CzBN | 甲苯 / 2-MeTHF | 520 / 56 | 90 / 84 | 5.9 / — | — | 2.66 / 2.44 / 0.22 |
| HAP-CzBN | 1 wt% PMMA | 537 / 70 | 83 / 75 | 9.7 / 64.5 | 0.17 | 2.55 / 2.42 / 0.13 |
| HAP-CzBN | 1 wt% mCBP | 530 / 62 | 86 / 76 | 6.1 / 76.2 | 0.15 | 2.53 / 2.46 / 0.07 |
| HAP-2CzBN | 甲苯 / 2-MeTHF | 537 / 43 | 84 / 70 | 4.9 / 5.8 | 2.05 | 2.54 / 2.43 / 0.11 |
| HAP-2CzBN | 1 wt% PMMA | 570 / 64 | 87 / 82 | 7.9 / 5.5 | 1.93 | 2.38 / 2.32 / 0.06 |
| HAP-2CzBN | 1 wt% mCBP | 555 / 55 | 88 / 80 | 5.4 / 2.2 | 5 | 2.38 / 2.36 / 0.02 |
| HAP-3CzBN | 甲苯 / 2-MeTHF | 556 / 45 | 99 / 84 | 5.9 / 2.2 | 5.07 | 2.389 / 2.394 / -0.005 |
| HAP-3CzBN | 1 wt% PMMA | 583 / 69 | 88 / 81 | 8.2 / 1.16 | 9.73 | 2.3 / 2.3 / 0 |
| HAP-3CzBN | 1 wt% mCBP | 575 / 59 | 90 / 82 | 5.7 / 0.92 | 11.9 | 2.3 / 2.3 / 0 |

甲苯中的 ISC、辐射和非辐射参数可回查补表 S3，速率推导式见后一页。Table 1 的 k_RISC 脚注指向 S4，但 S4 实际是 PMMA 浓度系列，S3 列了溶液速率。电化学 HOMO、LUMO 来自脱气 DCM 中的 CV 电势，和甲苯吸收/发射交点得到的光学带隙各自记录。HAP-CzBN 的 ICT 带，正文报 480 nm / 3.1×10⁴ M⁻¹ cm⁻¹，S3 列 460 nm / 5.1×10⁴ M⁻¹ cm⁻¹；以下表格采用 S3。电化学测量条件[^7] · ICT 带正文与光学能隙[^10] · Table S3[^15] · 真正的 Table S4[^16]

| 发光体 | 甲苯吸收峰 nm / ε (10³ M⁻¹ cm⁻¹) | kr (10⁸ s⁻¹) / knr (10⁷ s⁻¹) / k_ISC (10⁷ s⁻¹) | CV HOMO / LUMO (eV) | 电化学 / 光学能隙 (eV) |
|---|---|---|---|---|
| HAP-CzBN | 373 / 20；460 / 51 | 1.53 / 1.69 / — | -6.03 / -3.61 | 2.42 / 2.51 |
| HAP-2CzBN | 376 / 61；457 / 130；510 / 84 | 1.43 / 2.72 / 3.40 | -5.97 / -3.67 | 2.30 / 2.37 |
| HAP-3CzBN | 400 / 83；457 / 154；527 / 106 | 1.42 / 0.14 / 2.57 | -5.96 / -3.69 | 2.27 / 2.29 |

PMMA 和 mCBP 浓度数据可追踪固态谱宽与 PLQY 的变化。PMMA S4 中 HAP-3CzBN 的 5 wt% 行在 N₂ 为 52%、空气为 58%，原表如此；其 30 wt% 的 618 nm 到纯膜 615 nm 也保留。mCBP 的 S5 标题提到 PLQY，数据列实际仅为峰位和带宽，1 wt% 的 PLQY 列于主文 Table 1。mCBP 1 wt% HAP-3CzBN 的 τd 为 0.92 μs、k_RISC 为 1.19×10⁶ s⁻¹，后述溶液聚集支路具有独立条件。固态浓度与变温解释[^17] · PMMA 补表 S4[^16] · mCBP 补表 S5[^14]

| 发光体 | PMMA wt% | PL / FWHM (nm) | PLQY N₂ / 空气 (%) |
|---|---:|---|---|
| HAP-CzBN | 5 | 548 / 73 | 76 / 69 |
| HAP-CzBN | 10 | 554 / 77 | 68 / 62 |
| HAP-CzBN | 30 | 561 / 77 | 49 / 45 |
| HAP-CzBN | 纯膜 | 581 / 94 | 7 / 7 |
| HAP-2CzBN | 5 | 580 / 68 | 61 / 58 |
| HAP-2CzBN | 10 | 581 / 69 | 28 / 27 |
| HAP-2CzBN | 30 | 595 / 70 | 15 / 15 |
| HAP-2CzBN | 纯膜 | 600 / 97 | 3 / 3 |
| HAP-3CzBN | 5 | 599 / 74 | 52 / 58 |
| HAP-3CzBN | 10 | 602 / 78 | 35 / 32 |
| HAP-3CzBN | 30 | 618 / 86 | 16 / 16 |
| HAP-3CzBN | 纯膜 | 615 / 103 | 7 / 7 |

| 发光体 | mCBP 3 wt% PL / FWHM (nm) | 5 wt% | 10 wt% | 30 wt% |
|---|---|---|---|---|
| HAP-CzBN | 538 / 65 | 539 / 64 | 547 / 71 | 552 / 78 |
| HAP-2CzBN | 561 / 60 | 569 / 63 | 576 / 67 | 578 / 71 |
| HAP-3CzBN | 583 / 66 | 589 / 69 | 592 / 71 | 600 / 85 |

## 正己烷的单体与聚集支路

HAP-3CzBN 在正己烷 2.4 μM 下同时有约 525 nm 和 560 nm 支路，作者依据激发依赖、浓度依赖、吸收肩峰与 DOSY 把高能支路归为单体、低能支路归为聚集体。Figure 4c 的瞬时/延迟寿命为 3.6 ns / 1.93 μs（525 nm）和 5.9 ns / 1.23 μs（560 nm）。低能聚集支路的推导 k_RISC 为 1.6×10⁶ s⁻¹。dimer 模型从晶体出发并省略叔丁基，作为聚集红移的佐证。4.7 μM 的变温数据在 25–70 °C 条件下给 I523/I556 比率灵敏度 3.4% ± 0.35% K⁻¹，浓度和激发条件独立于 2.4 μM 衰减读数。双发射判据与聚集动力学[^11] · Figure 4 波长选择、浓度和温度[^18] · Figure S36 浓度与色坐标[^19] · Figure S37 DOSY[^20] · Figure S38 二聚体计算[^21] · Figure S40 升温与降温比率[^22]

## HAP-3CzBN 的溶液加工 OLED

器件发光层是旋涂 HAP-3CzBN/mCBP-CN，随后蒸镀传输层和电极。I 用 40 nm PEDOT:PSS，II–VI 用 20 nm PEDOT:PSS:PFI。II 系列比较第二段旋速和膜厚；III/IV 提高发光体浓度；V 在 1 wt% 发光体之外加 10 wt% 聚苯乙烯；VI 改为 45 nm 3CzTRZ/4 nm TPBi、50 nm EML。其他器件以 TPBi 45 nm 为电子传输层。开启对应 1 cd/m²，EL 与 CIE 在 I 的 10 V 或其余器件的 6 V 条件测得，效率分别保留三个工作点。制法及 PFI 作用[^17] · V 的聚合物共混与 VI 的 ETL[^12] · Table 2 与条件[^23] · 制备和测量方法[^24] · Figure S51，基准与PS[^25] · Figure S52，转速[^26]

| 器件 | 发光体 wt% / 二段 rpm | 开启 (V) | EL / FWHM (nm) | 最大 CE (cd/A) / PE (lm/W) | 最大亮度 (cd/m²) | EQE 峰值 / 1,000 / 10,000 cd/m² (%) | CIE (x,y) |
|---|---|---:|---|---|---:|---|---|
| I | 1 / 2000 | 6.1 | 571 / 48 | 31.1 / 9.4 | 35,052 | 8.3 / 5.1 / 8.3 | (0.493, 0.493) |
| II | 1 / 2000 | 3.3 | 571 / 48 | 58.1 / 44.4 | 26,112 | 16.1 / 13.9 / 9.3 | (0.475, 0.496) |
| II-1.5k | 1 / 1500 | 3.4 | 571 / 48 | 55.1 / 41.9 | 26,450 | 15.3 / 13.1 / 8.9 | (0.500, 0.495) |
| II-3.0k | 1 / 3000 | 3.3 | 571 / 48 | 55.0 / 43.7 | 15,314 | 15.8 / 14.5 / 9.6 | (0.480, 0.503) |
| II-4.0k | 1 / 4000 | 3.4 | 569 / 47 | 53.5 / 38.1 | 20,591 | 14.8 / 13.2 / 8.4 | (0.481, 0.514) |
| III | 3 / 2000 | 4.0 | 578 / 52 | 38.2 / 21.6 | 12,224 | 12.1 / 6.7 / 3.1 | (0.532, 0.467) |
| IV | 10 / 2000 | 4.9 | 590 / 58 | 35.0 / 21.6 | 5,429 | 11.8 / 5.8 / — | (0.563, 0.436) |
| V | 1 / 2000 | 3.5 | 573 / 48 | 58.6 / 34.9 | 19,559 | 15.5 / 15.4 / 11.2 | (0.503, 0.494) |
| VI | 1 / 2000 | 3.8 | 570 / 47 | 90.2 / 72.3 | 20,686 | 20.3 / 11.8 / 6.0 | (0.471, 0.501) |

I 的峰值和 10,000 cd/m² EQE 同为 8.3%，1,000 cd/m² 为 5.1%。正文与主表一致，S51g 曲线显示 EQE 在此前随亮度上升。II 在 53 cd/m² 达峰值 16.1%，在 100 cd/m² 为 15.9%。V 在 10,000 cd/m² 仍为 11.2%，VI 的 20.3% 峰值伴随在同一高亮工作点降到 6.0%。正文用「稳定性」描述性能保持及样品重复性，结果以电光曲线与旋速对比呈现。I 与 II 的 EQE 工作点[^17] · V 与 VI 的表现[^12] · Figure S51g 的 EQE–亮度关系[^25] · Figure S52g,h 的旋速系列[^26] · Figure S54 电子单载流子[^27] · Figure S55 电荷注入假设[^28]

## 文献关联

- [[guo-2025-4tcz2b|Guo 的多 CT 态策略]]、[[pu-2025-fsbn|Pu 的红光锁环含硫策略]] 是本篇讨论 CT 态与长波发射的引文。[[si-2025-red-dikta-imaging|Si 早先 DiKTa 成像]] 探索另一套羰基骨架与高位三重态。Refs. 17、20[^29] · Ref. 34[^30] · 多 CT 态[^31] · 硫参与的独立策略[^32] · 羰基成像前作[^33]
- [[cai-2023-bn-r|Cai 的溶液法 BN-R]] 是独立纯红器件。[[sachnik-2025-trap-free-hf|Sachnik 的无陷阱输运研究]] 为选择 3CzTRZ 提供背景，原器件的蓝光超荧光与 HAP 器件条件各自保留。Refs. 47、52[^30] · BN-R 发光体和溶液器件[^34] · 蓝光超荧光与无陷阱输运[^35]
- [[zheng-2026-carbonyl-v-dabna|Zheng 的羰基 ν-DABNA]]、[[zeng-2026-dbndicz|Zeng 的 DBNDiCz]]、[[wang-2026-4cztps|Wang 的 4CzTPS]] 及 [[hall-2026-mr-primer|Hall Primer]] 均有指向本篇的文献条目。Ref. 35[^36] · Ref. 42[^37] · Ref. 14[^38] · Ref. 322[^39]

::: wiki-sources
[^1]: Heptazine 偶联 HAP-CzBN 系列的聚集发光与溶液加工 OLED，[原文](../raw/imports/papers/si-2026-hap-czbn-heptazine.pdf#page=1)，电子页 1。
[^2]: Changfeng Si、Katrina Bergmann、Kunping Guo、Gert-Jan A. H. Wetzelaer、Paul W. M. Blom、Zachary M. Hudson，*Advanced Materials* 38, e16214（2026），2026-01-10 在线发表。主文为 13 页文章编号分页。出版社 89 页 SI 经 PMC 提供，已按原文件保存，含计算坐标、单晶精修、补充光物理和器件。CCDC 晶体另外有独立登记。[主文首页](../raw/imports/papers/si-2026-hap-czbn-heptazine.pdf#page=1) · [出版社 SI 原件](../raw/imports/papers/si-2026-hap-czbn-heptazine-si.pdf#page=1) · [支持文件清单](../raw/imports/papers/si-2026-hap-czbn-heptazine.pdf#page=13) · [出版 DOI](https://doi.org/10.1002/adma.202516214)
[^3]: Heptazine 偶联 HAP-CzBN 系列的聚集发光与溶液加工 OLED，[合成、收率和单晶讨论](../raw/imports/papers/si-2026-hap-czbn-heptazine.pdf#page=2)，电子页 2。
[^4]: Heptazine 偶联 HAP-CzBN 系列的聚集发光与溶液加工 OLED，[Figure 1，化学连接、构象与堆积](../raw/imports/papers/si-2026-hap-czbn-heptazine.pdf#page=3)，电子页 3。
[^5]: Heptazine 偶联 HAP-CzBN 系列的聚集发光与溶液加工 OLED（补充材料），[单晶精修和 CCDC 编号](../raw/imports/papers/si-2026-hap-czbn-heptazine-si.pdf#page=6)，电子页 6。
[^6]: Heptazine 偶联 HAP-CzBN 系列的聚集发光与溶液加工 OLED（补充材料），[Table S1 晶胞](../raw/imports/papers/si-2026-hap-czbn-heptazine-si.pdf#page=7)，电子页 7。
[^7]: Heptazine 偶联 HAP-CzBN 系列的聚集发光与溶液加工 OLED，[Figure 2，理论态能和 SOC](../raw/imports/papers/si-2026-hap-czbn-heptazine.pdf#page=4)，电子页 4。
[^8]: Heptazine 偶联 HAP-CzBN 系列的聚集发光与溶液加工 OLED（补充材料），[调参与模型](../raw/imports/papers/si-2026-hap-czbn-heptazine-si.pdf#page=3)，电子页 3。
[^9]: Heptazine 偶联 HAP-CzBN 系列的聚集发光与溶液加工 OLED（补充材料），[Table S2 双片段分析](../raw/imports/papers/si-2026-hap-czbn-heptazine-si.pdf#page=37)，电子页 37。
[^10]: Heptazine 偶联 HAP-CzBN 系列的聚集发光与溶液加工 OLED，[Figure 3 与 2-MeTHF 低温谱](../raw/imports/papers/si-2026-hap-czbn-heptazine.pdf#page=5)，电子页 5。
[^11]: Heptazine 偶联 HAP-CzBN 系列的聚集发光与溶液加工 OLED，[Table 1 的条件](../raw/imports/papers/si-2026-hap-czbn-heptazine.pdf#page=6)，电子页 6。
[^12]: Heptazine 偶联 HAP-CzBN 系列的聚集发光与溶液加工 OLED，[Figure 5，mCBP 瞬态图注](../raw/imports/papers/si-2026-hap-czbn-heptazine.pdf#page=9)，电子页 9。
[^13]: Heptazine 偶联 HAP-CzBN 系列的聚集发光与溶液加工 OLED（补充材料），[动力学公式](../raw/imports/papers/si-2026-hap-czbn-heptazine-si.pdf#page=43)，电子页 43。
[^14]: Heptazine 偶联 HAP-CzBN 系列的聚集发光与溶液加工 OLED（补充材料），[低温 mCBP 图 S50](../raw/imports/papers/si-2026-hap-czbn-heptazine-si.pdf#page=63)，电子页 63。
[^15]: Heptazine 偶联 HAP-CzBN 系列的聚集发光与溶液加工 OLED（补充材料），[Table S3](../raw/imports/papers/si-2026-hap-czbn-heptazine-si.pdf#page=42)，电子页 42。
[^16]: Heptazine 偶联 HAP-CzBN 系列的聚集发光与溶液加工 OLED（补充材料），[真正的 Table S4](../raw/imports/papers/si-2026-hap-czbn-heptazine-si.pdf#page=57)，电子页 57。
[^17]: Heptazine 偶联 HAP-CzBN 系列的聚集发光与溶液加工 OLED，[固态浓度与变温解释](../raw/imports/papers/si-2026-hap-czbn-heptazine.pdf#page=8)，电子页 8。
[^18]: Heptazine 偶联 HAP-CzBN 系列的聚集发光与溶液加工 OLED，[Figure 4 波长选择、浓度和温度](../raw/imports/papers/si-2026-hap-czbn-heptazine.pdf#page=7)，电子页 7。
[^19]: Heptazine 偶联 HAP-CzBN 系列的聚集发光与溶液加工 OLED（补充材料），[Figure S36 浓度与色坐标](../raw/imports/papers/si-2026-hap-czbn-heptazine-si.pdf#page=48)，电子页 48。
[^20]: Heptazine 偶联 HAP-CzBN 系列的聚集发光与溶液加工 OLED（补充材料），[Figure S37 DOSY](../raw/imports/papers/si-2026-hap-czbn-heptazine-si.pdf#page=49)，电子页 49。
[^21]: Heptazine 偶联 HAP-CzBN 系列的聚集发光与溶液加工 OLED（补充材料），[Figure S38 二聚体计算](../raw/imports/papers/si-2026-hap-czbn-heptazine-si.pdf#page=50)，电子页 50。
[^22]: Heptazine 偶联 HAP-CzBN 系列的聚集发光与溶液加工 OLED（补充材料），[Figure S40 升温与降温比率](../raw/imports/papers/si-2026-hap-czbn-heptazine-si.pdf#page=52)，电子页 52。
[^23]: Heptazine 偶联 HAP-CzBN 系列的聚集发光与溶液加工 OLED，[Table 2 与条件](../raw/imports/papers/si-2026-hap-czbn-heptazine.pdf#page=10)，电子页 10。
[^24]: Heptazine 偶联 HAP-CzBN 系列的聚集发光与溶液加工 OLED（补充材料），[制备和测量方法](../raw/imports/papers/si-2026-hap-czbn-heptazine-si.pdf#page=8)，电子页 8。
[^25]: Heptazine 偶联 HAP-CzBN 系列的聚集发光与溶液加工 OLED（补充材料），[Figure S51，基准与PS](../raw/imports/papers/si-2026-hap-czbn-heptazine-si.pdf#page=67)，电子页 67。
[^26]: Heptazine 偶联 HAP-CzBN 系列的聚集发光与溶液加工 OLED（补充材料），[Figure S52，转速](../raw/imports/papers/si-2026-hap-czbn-heptazine-si.pdf#page=68)，电子页 68。
[^27]: Heptazine 偶联 HAP-CzBN 系列的聚集发光与溶液加工 OLED（补充材料），[Figure S54 电子单载流子](../raw/imports/papers/si-2026-hap-czbn-heptazine-si.pdf#page=70)，电子页 70。
[^28]: Heptazine 偶联 HAP-CzBN 系列的聚集发光与溶液加工 OLED（补充材料），[Figure S55 电荷注入假设](../raw/imports/papers/si-2026-hap-czbn-heptazine-si.pdf#page=71)，电子页 71。
[^29]: Heptazine 偶联 HAP-CzBN 系列的聚集发光与溶液加工 OLED，[Refs. 17、20](../raw/imports/papers/si-2026-hap-czbn-heptazine.pdf#page=12)，电子页 12。
[^30]: Heptazine 偶联 HAP-CzBN 系列的聚集发光与溶液加工 OLED，[Ref. 34](../raw/imports/papers/si-2026-hap-czbn-heptazine.pdf#page=13)，电子页 13。
[^31]: 4tCz2B／BBCz-DB 的浓度猝灭与快速 RISC，[多 CT 态](../raw/imports/papers/guo-2025-4tcz2b.pdf#page=1)，电子页 1。
[^32]: 含硫 FSBN 的深红发光与磷光敏化，[硫参与的独立策略](../raw/imports/papers/pu-2025-fsbn.pdf#page=1)，电子页 1。
[^33]: PhDPA-DiKTa／MeODPA-DiKTa 的红光与成像，[羰基成像前作](../raw/imports/papers/si-2025-red-dikta-imaging.pdf#page=1)，电子页 1。
[^34]: 溶液加工 BN-R 的红光浓度与磷光敏化，[BN-R 发光体和溶液器件](../raw/imports/papers/cai-2023-bn-r.pdf#page=1)，电子页 1。
[^35]: DBA-DI／ν-DABNA 的单层超荧光与寿命，[蓝光超荧光与无陷阱输运](../raw/imports/papers/sachnik-2025-trap-free-hf.pdf#page=1)，电子页 1。
[^36]: 羰基锁定 CO-v-DABNA 的纯绿光与低效率滚降，[Ref. 35](../raw/imports/papers/zheng-2026-carbonyl-v-dabna.pdf#page=11)，电子页 11。
[^37]: MesBNICz 到 DBNDICz 的刚性、对称性与深蓝器件，[Ref. 42](../raw/imports/papers/zeng-2026-dbndicz.pdf#page=11)，电子页 11。
[^38]: 4CzTPS 主体取向与 BD-02 敏化 D1-DBN 蓝光器件，[Ref. 14](../raw/imports/papers/wang-2026-4cztps.pdf#page=10)，电子页 10。
[^39]: MR-TADF 实验、计算与数据报告方法，[Ref. 322](../raw/imports/papers/hall-2026-mr-primer.pdf#page=28)，电子页 28。
:::
