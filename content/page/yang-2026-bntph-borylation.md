---
page_id: yang-2026-bntph-borylation.md
title: BNTPh：吲哚咔唑母核的单、双、三硼化与蓝色敏化 OLED
aliases:
  - Yi-Fan Yang
  - 1BNTPh
  - 2BNTPh
  - 3BNTPh
  - 4TCzBN
  - CCDC 2486836
  - CCDC 2486837
  - CCDC 2486838
keywords:
  - 吲哚咔唑
  - 位阻
  - 位点选择性硼化
  - 蓝光 MR-TADF
  - 超荧光 OLED
  - 4TCzBN 敏化
---

# BNTPh：吲哚咔唑母核的单、双、三硼化与蓝色敏化 OLED

## 简介

::: wiki-intro
Yi-Fan Yang 等，*Science China Chemistry* 69（2026），4469–4476。原题为 *High-efficiency blue MR-TADF emitters constructed by steric-hindrance borylation of indolocarbazole derivatives*。[DOI](https://doi.org/10.1007/s11426-025-3341-4) · 原件首页[^1]。1BNTPh 和 2BNTPh 在稀甲苯中分别发出 460 和 461 nm 窄带光，进一步硼化到 3BNTPh 后移至 470 nm。直接 OLED 中 2BNTPh 峰值 EQE 为 35.4%，加入 4TCzBN 后的独立器件达到 40.9%，在 100/1000 cd/m² 时为 25.3/20.0%。
:::

::: wiki-infobox
- DOI：10.1007/s11426-025-3341-4[^2]
- 原文篇幅：8 页（PDF）[^2]
:::

## 共同前体、硼化位点与晶体

材料使用 5,12-二氢吲哚[3,2-a]咔唑共同母核，经 Cu 催化 Ullmann 偶联和 Pd 催化 Buchwald–Hartwig 胺化形成共同前体 2，再以 BBr₃ 进行一锅硼化。正文在 160 °C 报告以 6 位硼化的 1BNTPh 为主要生成物，在 180 °C 报告 2BNTPh 比例升高，在 200 °C 报告 3BNTPh 为主要生成物。Figure 1 以分子图标记硼化位置。论文将顺序归因于母核位阻、热量和可达位点，正文没有给出各温度的产物分布百分比。Figure 1 与 §2.1[^3] · §2.1 续[^4]。

| 发光体 | TGA 失重 5%（°C） | 单晶两处扭转角 | 代表二聚体距离（Å） | CCDC |
| --- | --- | --- | --- | --- |
| 1BNTPh | 495 | 56.9°/24.9° | 3.3 | 2486837 |
| 2BNTPh | 356 | 51.0°/20.3° | 3.3 | 2486838 |
| 3BNTPh | 442 | 57.8°/3.5° | 2.2 | 2486836 |

晶体经 298 K 二氯甲烷/甲醇慢扩散获得。正文称代表二聚体的距离为质心距，3BNTPh 的一处扭转角明显减小，另一处仍为 57.8°。作者以更紧的堆积和更长的共轭解释部分光谱差异。Gaussian 16/B3LYP/6-31G(d,p) 的 HOMO/LUMO 为 −4.95/−1.49、−4.95/−1.52、−4.96/−1.63 eV，属于电子结构计算。器件能级图按原图的独立用途理解。Figure 2 与 DFT 设置[^4] · Figure 3 前线轨道[^5]。

## 溶液与 5 wt% mCBP 薄膜

| 发光体 | 甲苯 PL / FWHM（nm） | 膜 PL / FWHM（nm） | 膜 PLQY（%） | ΔE_ST（eV） | 膜 τPF / τDF（ns / µs） | 膜 k_r / k_ISC / k_RISC（s⁻¹） |
| --- | --- | --- | --- | --- | --- | --- |
| 1BNTPh | 460 / 18 | 461 / 23 | 90 | 0.16 | 4.5 / 60.8 | 1.65×10⁸ / 1.15×10⁷ / 6.68×10⁴ |
| 2BNTPh | 461 / 17 | 468 / 22 | 92 | 0.13 | 5.8 / 62.6 | 1.34×10⁸ / 3.87×10⁷ / 1.32×10⁴ |
| 3BNTPh | 470 / 18 | 479 / 25 | 90 | 0.23 | 6.3 / 147.3 | 1.11×10⁸ / 3.14×10⁷ / 0.97×10⁴ |

甲苯 1×10⁻⁵ M，5 wt% mCBP 薄膜在真空下测量。正文概述 PLQY 超过 90%，Table 1 精确呈现为 90/92/90%。ΔE_ST 由低温荧光和磷光提取，主表在这一列仅列能量差公式。稀甲苯 CIE (x, y) 依次为 (0.136, 0.059)、(0.135, 0.062)、(0.115, 0.134)。作者另述 3BNTPh PL 从正己烷的 459 nm 到 DMF 的 495 nm，FWHM 总范围 11–50 nm。1BNTPh/2BNTPh 则基本不随溶剂极性变化。SRCT/LRCT 的归属是作者结合溶剂化和计算给出的解释。溶剂化和低温方法[^5] · Figure 4 与 Table 1[^6]。

## 直接及 4TCzBN 敏化 OLED

二者共用 ITO/HATCN(5)/TAPC(30)/TCTA(10)/EML(20)/PPF(10)/TmPyPB(45)/LiF(1)/Al(100)，括号为 nm。D′ 的 EML 是 mCBP + 5 wt% 终端。D 的 EML 另含 15 wt% 4TCzBN，作者以 TADF 敏化促进向终端的能量转移。

| 发光体 | D′ EL / FWHM（nm） | D′ CIE (x, y) | D′ 峰值 EQE（%） | D EL / FWHM（nm，5.0 V） | D EQE 峰值 / 100 / 1000 cd/m²（%） |
| --- | --- | --- | --- | --- | --- |
| 1BNTPh | 469 / 22 | (0.12, 0.11) | 34.1 | 467 / 22 | 36.1 / 20.4 / 14.0 |
| 2BNTPh | 468 / 21 | (0.12, 0.13) | 35.4 | 468 / 23 | 40.9 / 25.3 / 20.0 |
| 3BNTPh | 481 / 23 | (0.10, 0.26) | 30.8 | 483 / 27 | 34.2 / 21.2 / 14.0 |

D′ 正文只给系列级约 4.1 V 和 3000–5000 cd/m² 的概述，未逐档抄入。D 的开启电压按 1 cd/m²，依次为 3.2、3.2、3.1 V。D 的峰值亮度为 25,900/28,900/35,400 cd/m²，峰值电流效率为 71.9/82.4/69.0 cd/A。Table 2 不列 D 的 CIE。作者把较低滚降称作较高“operational stability”，此处具体证据是亮度–EQE 曲线，主文未报告寿命阈值。D′ 配方与数据[^6] · D 的 Figure 5 与 Table 2[^7]。

D′-2BNTPh 邻段出现“肩峰来自敏化剂”的陈述，与同段直接器件层序不含敏化剂的描述并列保留，缺少补图时无法确定该句所指曲线。正文对有 4TCzBN 的 D-1BNTPh 另述较明显的肩峰及可能的不完全能量转移，属不同器件的一项解释。D′ 邻段[^6] · D-1BNTPh 讨论[^7] · 讨论续页[^8]。

## 相关论文

- [[hatakeyama-2016|Hatakeyama 的 B/N 多重共振蓝光]] 是正文 Ref. 19。[[patil-2021-bisicz|BisICz 的自旋–振动耦合与深蓝器件]] 是 Ref. 62，采用不同的分子与主体组合。
- [[fan-2026-23cic-borylation|indolo[2,3-c] 骨架的多位点硼化]] 用于比较从另一个 ICz 母核获得位点和环化差异。[[li-2025-dbn-amicz-bmicz|DBN-amICz / DBN-bmICz]] 用于比较双硼取向异构和不同三元敏化架构。
- [[zhang-2026-mes-iczbn|Mes-ICzBN 的 ICz 异构侧翼]] 与本篇分别以异构侧翼和硼化数来研究色谱变化。虽均使用 mCBP，样品配方与敏化剂机制不同。

## Figure 5图注与实际坐标轴

电子页6的Figure 5d实际横轴为Voltage，左右纵轴为电流密度与亮度；Figure 5e实际横轴为亮度、纵轴为EQE。印刷图注对d、e的描述次序相反，读曲线时按实际坐标识别。Table 2各项数值仍按表格记录。图、图注与Table 2[^7]

::: wiki-sources
[^1]: BNTPh：吲哚咔唑母核的单、双、三硼化与蓝色敏化 OLED，[原件首页](../raw/imports/papers/yang-2026-bntph-borylation.pdf#page=1)，电子页 1。
[^2]: 本次核读 8 页主文。主文列出的补充资料与 CCDC 数据块尚未取得和核验，文中补图或补表数值只在主文明确重述时记录。[晶体登记和样品来源](../raw/imports/papers/yang-2026-bntph-borylation.pdf#page=3) · [附录目录、参考文献](../raw/imports/papers/yang-2026-bntph-borylation.pdf#page=7) · [文献 62](../raw/imports/papers/yang-2026-bntph-borylation.pdf#page=8)。 [原文电子页 1](../raw/imports/papers/yang-2026-bntph-borylation.pdf#page=1) · [DOI](https://doi.org/10.1007/s11426-025-3341-4)
[^3]: BNTPh：吲哚咔唑母核的单、双、三硼化与蓝色敏化 OLED，[Figure 1 与 §2.1](../raw/imports/papers/yang-2026-bntph-borylation.pdf#page=2)，电子页 2。
[^4]: BNTPh：吲哚咔唑母核的单、双、三硼化与蓝色敏化 OLED，[§2.1 续](../raw/imports/papers/yang-2026-bntph-borylation.pdf#page=3)，电子页 3。
[^5]: BNTPh：吲哚咔唑母核的单、双、三硼化与蓝色敏化 OLED，[Figure 3 前线轨道](../raw/imports/papers/yang-2026-bntph-borylation.pdf#page=4)，电子页 4。
[^6]: BNTPh：吲哚咔唑母核的单、双、三硼化与蓝色敏化 OLED，[Figure 4 与 Table 1](../raw/imports/papers/yang-2026-bntph-borylation.pdf#page=5)，电子页 5。
[^7]: BNTPh：吲哚咔唑母核的单、双、三硼化与蓝色敏化 OLED，[D 的 Figure 5 与 Table 2](../raw/imports/papers/yang-2026-bntph-borylation.pdf#page=6)，电子页 6。
[^8]: BNTPh：吲哚咔唑母核的单、双、三硼化与蓝色敏化 OLED，[讨论续页](../raw/imports/papers/yang-2026-bntph-borylation.pdf#page=7)，电子页 7。
:::
