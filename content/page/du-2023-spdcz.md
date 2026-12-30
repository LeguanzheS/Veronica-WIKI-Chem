---
page_id: du-2023-spdcz.md
title: 螺芴锁定 SpDCz／DSpDCz 的溶液加工绿光 OLED
aliases:
  - Baoyun Du 2023
  - SpDCz
  - DSpDCz
  - spirofluorene-locked carbazole
keywords:
  - B/N 骨架
  - 螺芴
  - 溶液加工
  - 绿光
  - 窄光谱
  - mCP
---

# 螺芴锁定 SpDCz／DSpDCz 的溶液加工绿光 OLED

## 简介

::: wiki-intro
SpDCz 和 DSpDCz 在 BNN 母体外围分别引入一个和两个螺芴锁定咔唑。1 wt% mCP 掺杂膜的 PLQY 为 97%／99%。1 wt% 旋涂器件中，DSpDCz 在 505 nm 发光，FWHM 为 31 nm，峰值 EQE 为 19.0%，在 100 cd/m² 为 13.8%。[^1][^2][^3][^4]
:::

::: wiki-infobox
- DOI：10.1039/d3tc01321a[^5]
- 原文篇幅：8 页（PDF）[^5]
:::

## 骨架、光谱与动力学

主文的 S₀/S₁ 模型中，两个目标材料的 BNN 核近似平面，外围螺芴与共轭平面二面角范围为 70.7–70.8°。HOMO 向外侧咔唑扩展，LUMO 主要保留在 BNN 骨架。计算能隙为 3.14／3.09 eV，S₀–S₁ RMSD 为 0.1348／0.1553 Å；母体 BNN 的计算能隙为 3.42 eV。CV 的 HOMO/LUMO 分别为 −5.22／−2.74 eV 和 −5.21／−2.76 eV。两材料的 TGA 5% 失重温度分别为 447 和 495 °C。[^6][^2][^7]

| 材料 | 10⁻⁵ mol/L 甲苯吸收／PL／FWHM (nm) | 50 K 甲苯 S₁／T₁／ΔEₛₜ (eV) | 1 wt% mCP 膜 PL／FWHM (nm) | 膜 PLQY (%) | 膜 τₚ (ns)／τd (μs) | 膜 k_RISC (s⁻¹) |
| --- | --- | --- | --- | --- | --- | --- |
| SpDCz | 478 / 498 / 26 | 2.62 / 2.48 / 0.14 | 498 / 29 | 97 | 9.1 / 10.2 | 3.1 × 10⁵ |
| DSpDCz | 486 / 505 / 25 | 2.56 / 2.44 / 0.12 | 505 / 31 | 99 | 6.9 / 9.5 | 3.0 × 10⁵ |

主文给出的瞬时／延迟荧光分量分别为 31／69% 和 34／66%。两材料的三重态非辐射跃迁速率分别为 4.2 × 10³ 和 1.6 × 10³ s⁻¹。mCP 膜从 1 wt% 提高到 20 wt% 时，正文将双材料 PL 范围由 498–505 nm 改报为 506–519 nm、FWHM 从 29–31 增至 36–42 nm。中间浓度的逐点图未在主文给出。[^3][^8]

## 六组溶液加工器件

器件堆叠为 ITO／PEDOT:PSS (50)／PVK (15)／mCP:终端 EML (30)／mSiTRZ (12)／TmPPPyTz (55)／LiF (1)／Al (150)，括号厚度以 nm 计。PEDOT:PSS、PVK 与发光层依次旋涂，mSiTRZ、TmPPPyTz 和阴极部分后续蒸镀。两种终端都测 0.5、1、2 wt%。Vₒₙ 按 1 cd/m²，CIE 按 100 cd/m²。[^9][^4]

| 终端 | 掺量 | Vₒₙ (V) | Lmax (cd/m²) | CEmax (cd/A) | EQEmax (%) | 100 cd/m² EQE (%) | EL (nm) | FWHM (nm) | CIE (x, y) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| SpDCz | 0.5 wt% | 3.8 | 2796 | 35.9 | 16.1 | 11.5 | 496 | 31 | (0.11, 0.50) |
| SpDCz | 1 wt% | 3.8 | 3515 | 46.8 | 18.6 | 13.3 | 498 | 32 | (0.12, 0.56) |
| SpDCz | 2 wt% | 4.3 | 4198 | 42.0 | 15.1 | 9.8 | 502 | 34 | (0.14, 0.61) |
| DSpDCz | 0.5 wt% | 3.5 | 3267 | 46.3 | 17.9 | 13.0 | 503 | 30 | (0.13, 0.59) |
| DSpDCz | 1 wt% | 3.5 | 4006 | 53.4 | 19.0 | 13.8 | 505 | 31 | (0.13, 0.62) |
| DSpDCz | 2 wt% | 3.8 | 4665 | 44.7 | 15.2 | 10.9 | 507 | 32 | (0.15, 0.64) |

同一主体内，两种终端的峰值 EQE 都在 1 wt% 最高。随着掺量增加，EL 同时红移和展宽，较高掺量使 SpDCz 的峰值效率下降。DSpDCz 在 1 wt% 时 CIE (0.13, 0.62)，还给出该系列最高的 100 cd/m² EQE。[^4]

## 相关研究

[[oda-2022-dabna-cn|氰基取代 DABNA]] 与 [[cai-2022-dbno|B/O/N 绿光发射体]] 是本文引用的其他调色路径。[[kang-2025-diczf|ICzF／DICzF]] 也使用螺芴抑制分子间作用，具体共振骨架和制备不同。[[lu-2024-bn-tp-exciplex-host|BPhCz 激基复合物主体的 BN-TP]] 提供不同主体与层位下的绿光定亮度对照。[^4][^10]

::: wiki-sources
[^1]: Baoyun Du 等，*Journal of Materials Chemistry C* 11（2023）9578–9585。本地 0175。[DOI 10.1039/D3TC01321A](https://doi.org/10.1039/D3TC01321A)。出版社列有独立 ESI，尝试的下载入口返回 403／404，涉及补充图的数据以主文可见转述为证据。
[^2]: [电子页 2，Figure 1，螺芴保护及 BNN 结构](../raw/imports/papers/du-2023-spdcz.pdf#page=2)。
[^3]: [电子页 4，mCP 浓度范围、低温荧光／磷光与瞬态分量](../raw/imports/papers/du-2023-spdcz.pdf#page=4)。
[^4]: [电子页 6，Figure 4 和 Table 2，六组已报器件](../raw/imports/papers/du-2023-spdcz.pdf#page=6)。
[^5]: [原文电子页 1](../raw/imports/papers/du-2023-spdcz.pdf#page=1) · [DOI](https://doi.org/10.1039/d3tc01321a)
[^6]: [电子页 3，合成、TGA、CV 和 DFT 讨论](../raw/imports/papers/du-2023-spdcz.pdf#page=3)。
[^7]: [电子页 4，Figure 2，计算轨道、振子强度与 RMSD](../raw/imports/papers/du-2023-spdcz.pdf#page=4)。
[^8]: [电子页 5，Figure 3 和 Table 1，两种样品的光物理](../raw/imports/papers/du-2023-spdcz.pdf#page=5)。
[^9]: [电子页 7，旋涂、蒸镀、器件层厚与表征](../raw/imports/papers/du-2023-spdcz.pdf#page=7)。
[^10]: [电子页 8，References [18]、[31]、[36]，蓝光母体和绿光先例](../raw/imports/papers/du-2023-spdcz.pdf#page=8)。
:::
