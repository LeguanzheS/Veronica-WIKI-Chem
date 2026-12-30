---
page_id: kang-2025-diczf.md
title: 螺芴保护的 ICzF／DICzF 无硼蓝光 OLED
aliases:
  - Jihoon Kang 2025
  - ICzF
  - DICzF
  - diindolocarbazole blue
keywords:
  - 无硼
  - 二吲哚并咔唑
  - MR-TADF
  - 螺芴
  - 蓝光
  - 水平偶极
---

# 螺芴保护的 ICzF／DICzF 无硼蓝光 OLED

## 简介

::: wiki-intro
核心用咔唑稠合一个或两个吲哚，并在外围以螺芴和双环结构限制分子内弛豫与分子间堆积。两种 3 wt% 直接器件分别发光于 440 和 471 nm。DICzF 在 3-CzPB 中的 EQE 峰值为 28.2%，在 100 cd/m² 测得 20 nm EL 半峰全宽。ICzF 使用另一种发光层主体。[^1][^2][^3]
:::

::: wiki-infobox
- DOI：10.1002/advs.202504625[^4]
- 原文篇幅：8 页（PDF）[^4]
:::

## 骨架、实验能级和理论

B3LYP/6-31G(d) 比较 tBisICz、ICzF 和 DICzF 三种几何。实验中 DICzF 的附加吲哚使溶液光谱红移。三者的计算总重组能依次为 0.2248、0.1970、0.1476 eV，计算体积为 1.12、2.50、3.31 nm³。两目标材料的螺芴二面角为 93.4°（优化 S₀ 几何）。模型的 ΔEₛₜ 分别为 0.4032、0.4479、0.4475 eV。[^2][^5][^6]

| 材料 | THF 室温 λabs (nm) | 77 K THF PL／FWHM (nm) | 室温甲苯 PL／FWHM (nm) | 77 K THF S₁／T₁／ΔEₛₜ (eV) | CV及吸收边 HOMO／LUMO (eV) |
| --- | --- | --- | --- | --- | --- |
| ICzF | 420 | 428 / 16 | 436 / 22 | 2.90 / 2.55 / 0.33 | −5.50 / −2.68 |
| DICzF | 451 | 459 / 15 | 465 / 19 | 2.70 / 2.36 / 0.34 | −5.41 / −2.77 |

两溶剂均为 10⁻⁵ M。表 1 的 ICzF ΔEₛₜ 为 0.33 eV，而并列两能级的标注差为 0.35 eV。表列 Stokes 位移是 10／8 nm，室温吸收与低温荧光的表列峰之间不作其他修订。CV 用氧化起始定 HOMO，LUMO 由 HOMO 加 UV–vis 吸收边带隙换算。N₂ 中 5 wt% 失重温度为 498／539 °C。[^5][^7][^8]

## 薄膜寿命、主体与发射取向

| 条件 | PL／FWHM (nm) | PLQY／ΦPF／ΦDF (%) | τp (ns)／τd (ms) | k_ISC／k_r (s⁻¹) | k_RISC (s⁻¹) | 水平偶极比例 (%) |
| --- | --- | --- | --- | --- | --- | --- |
| ICzF 3 wt%，mCP:TSPO1（50:50 wt%） | 437 / 25 | 83 / 50 / 33 | 11.2 / 7.49 | 4.46 × 10⁷ / 4.46 × 10⁷ | 176 | 83 |
| DICzF 3 wt%，3-CzPB | 471 / 28 | 86 / 50 / 36 | 12.1 / 14.42 | 4.13 × 10⁷ / 4.13 × 10⁷ | 100 | 95 |

Table 2、Figure 4 与 SI 的薄膜制备一致，膜厚 40 nm。正文有一句把薄膜概述为 mCP:TSPO1，实际的 mCP:TSPO1 只对应 ICzF。引言把 DICzF 的 86% 列在溶液概述中，定量表明确归于 3-CzPB 薄膜。该表的两种延迟寿命为 ms。角分辨 PL 在封装膜用 325 nm 激发，记录 p 偏振并拟合得到 83%／95%，属于该膜和拟合口径。[^9][^10][^8][^11]

## 直接 OLED

层序为 ITO (50)／PEDOT:PSS (40)／TAPC (10)／TCTA (5)／mCP (5)／EML (25)／TSPO1 (25)／LiF (1.5)／Al (200)，括号厚度以 nm 计。器件条件均为 3 wt% 终端，采用本文各自的主体。Table 3 注 a 的 Vd、EL FWHM 和 CIE 在 100 cd/m²。[^12][^3]

| 材料／主体 | Vd (V) | λEL (nm) | FWHM (nm) | CIE (x, y) | EQEmax (%) | CEmax (cd/A) | Blue index (cd/A) | PEmax (lm/W) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ICzF／mCP:TSPO1 | 5.8 | 440 | 21 | (0.169, 0.054) | 11.3 | 5.0 | 92.6 | 4.6 |
| DICzF／3-CzPB | 4.8 | 471 | 20 | (0.120, 0.184) | 28.2 | 37.6 | 204.3 | 39.3 |

Blue index 在原文定义为 CEmax/CIEy。三组效率峰值用 Lambertian 假定。DICzF 实测高峰值 EQE 和更高拟合取向来自这一材料与主体组合，速率表并未给出更高 k_RISC。[^3][^10][^13]

## 与已入库吲哚并咔唑研究的关系

[[patil-2021-bisicz|tBisICz 的原始材料与 OLED]] 是本文的计算参照。[[hall-2022-diicz|Hall 等 2022 的 DiICzMes4]] 已展示另一组无受体二吲哚并咔唑设计与超荧光器件，可和本篇的螺芴构造、直接发光层对读。[[lee-2023-tdpatdidcz|tDIDCz 位点异构体]] 提供短程、长程 CT 以及不同主体的对照。[^2][^14]

::: wiki-sources
[^1]: Jihoon Kang、Junyoung Moon 等，*Advanced Science* 12（2025）e04625，本地 0343。[DOI 10.1002/advs.202504625](https://doi.org/10.1002/advs.202504625)。
[^2]: [电子页 2，分子设计、计算条件与 tBisICz](../raw/imports/papers/kang-2025-diczf.pdf#page=2)、[电子页 3，Figures 1–2，骨架及理论能级](../raw/imports/papers/kang-2025-diczf.pdf#page=3)。
[^3]: [电子页 7，Table 3 和表下注释](../raw/imports/papers/kang-2025-diczf.pdf#page=7)。
[^4]: [原文电子页 1](../raw/imports/papers/kang-2025-diczf.pdf#page=1) · [DOI](https://doi.org/10.1002/advs.202504625)
[^5]: [电子页 4，合成、几何、体积、THF光谱](../raw/imports/papers/kang-2025-diczf.pdf#page=4)。
[^6]: [Word PDF 呈现第 27 页，Table S1 计算能级及重组能](../raw/imports/papers/kang-2025-diczf-si.pdf#page=27)。
[^7]: [电子页 5，Table 1，实验光物理、CV 和 TGA](../raw/imports/papers/kang-2025-diczf.pdf#page=5)。
[^8]: [Word PDF 呈现第 17–18 页，材料测试](../raw/imports/papers/kang-2025-diczf-si.pdf#page=17)。官方附件为 DOCX，此处的 PDF 由 Microsoft Word 导出供页位定位。保留 [原始 DOCX](../raw/imports/papers/kang-2025-diczf-si-original.docx) 和 [PMC 开放档原始文件](https://pmc-oa-opendata.s3.amazonaws.com/PMC12407347.1/ADVS-12-e04625-s001.docx)。
[^9]: [电子页 5，Table 2，掺杂膜光物理与速率](../raw/imports/papers/kang-2025-diczf.pdf#page=5)。
[^10]: [电子页 6，Figures 4–5，光谱、TRPL 与器件曲线](../raw/imports/papers/kang-2025-diczf.pdf#page=6)。
[^11]: [Word PDF 呈现第 26 页，Figure S24，原始角分辨 PL 与拟合](../raw/imports/papers/kang-2025-diczf-si.pdf#page=26)。
[^12]: [电子页 5，器件层序与主客体](../raw/imports/papers/kang-2025-diczf.pdf#page=5)。
[^13]: [Word PDF 呈现第 19 页，器件制备及效率假定](../raw/imports/papers/kang-2025-diczf-si.pdf#page=19)。
[^14]: [电子页 7，Reference [12] 的 tBisICz 论文](../raw/imports/papers/kang-2025-diczf.pdf#page=7)。
:::
