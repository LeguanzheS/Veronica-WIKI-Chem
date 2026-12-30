---
page_id: cui-2025-dabna-czbn-p-as.md
title: DABNA 与 CzBN 氮位 P／As 替换的理论计算
aliases:
  - Weibo Cui
  - DABNA-P
  - DABNA-As
  - CzBN-P
  - CzBN-As
keywords:
  - 理论计算
  - DABNA
  - CzBN
  - 磷
  - 砷
  - SOC
  - RISC
---

# DABNA 与 CzBN 氮位 P／As 替换的理论计算

## 简介

::: wiki-intro
Cui 等分别从 DABNA-1 和 CzBN 出发，将骨架中的两个氮位同时换成磷或砷，研究所得四个模型的光物理性质。论文比较的是计算速率与模拟发射谱；DABNA-1 和 CzBN 实验文献用于方法验证。计算用 SCS-CC2/cc-pVDZ 估计垂直激发能，以 TPSSh/def2-TZVP 取得 SOC，并用 MOMAP 计算动力学。作者按 Boltzmann 权重合并 T₁→S₁ 和 T₂→S₁ 的 RISC。[^1][^2][^3]
:::

::: wiki-infobox
- DOI：10.1039/d5qm00235d[^4]
- 原文篇幅：12 页（PDF）[^4]
:::

## 能隙、SOC 与速率

| 模型 | ΔE(S₁–T₁)／ΔE(S₁–T₂)（eV） | S₁–T₁／S₁–T₂ SOC（cm⁻¹） | 计算 k_RISC（s⁻¹） |
| --- | --- | --- | --- |
| DABNA-1 | 0.16／−0.41 | 0.03／0.24 | 1.14 × 10³ |
| DABNA-P | 0.16／−0.10 | 1.06／1.16 | 6.49 × 10⁵ |
| DABNA-As | 0.17／0.01 | 3.95／21.27 | 2.24 × 10⁷ |
| CzBN | 0.12／−0.25 | 0.03／0.03 | 2.94 × 10⁴ |
| CzBN-P | 0.18／−0.07 | 0.83／2.77 | 2.92 × 10⁵ |
| CzBN-As | 0.27／0.21 | 2.47／13.83 | 9.13 × 10⁶ |

能隙保留 Table 1 的 E(S₁)−E(Tₙ) 符号。CzBN-As 的 S₁–T₂ SOC 采用 Table 1 和同页正文的 13.83 cm⁻¹，Fig. 4 写作 13.87 cm⁻¹。Table 1 另列各通道重组能、荧光辐射速率、ISC 及作者用于讨论滚降的 k_r × k_eq。[^3][^2]

## 振动分辨发射

DABNA-1、DABNA-P、DABNA-As 的模拟峰依次为 462、557、525 nm，正文给出的半峰全宽为 30.1、44.2、39.5 nm。CzBN、CzBN-P、CzBN-As 的模拟峰为 491、543、555 nm，带宽为 25.5、38.7、44.5 nm。两系列使用不同的谱线展宽设置，正文给出的实验母体带宽用于选择设置。作者将取代体的模拟展宽与共振骨架的振动参与和低频 Huang–Rhys 因子增加联系起来。文中没有报告四个替换模型的 OLED 实测表。[^5][^6]

可沿 [[shizu-2022|Shizu 与 Kaji 的 DABNA-1 动力学]] 比较含 T₁→T₂ 内转换的模型。[[jin-2024-dsebn|DSeBN 的薄膜和 OLED]] 提供硒稠合的实测参考。[[huang-2026-dabna-tp-dipxz|DABNA-TP-DiPXZ 的 PPF 薄膜]] 则通过外围电子给体调节光谱和 RISC。[^3]

::: wiki-sources
[^1]: Weibo Cui 等，*Materials Chemistry Frontiers* 9（2025），2054–2065 · [DOI](https://doi.org/10.1039/d5qm00235d) · [电子页 2，母体与替换设计](../raw/imports/papers/cui-2025-dabna-czbn-p-as.pdf#page=2)。
[^2]: 同文 · [电子页 3，计算方法、Eq. 5 和 Eq. 6](../raw/imports/papers/cui-2025-dabna-czbn-p-as.pdf#page=3)。
[^3]: 同文 · [电子页 5，Table 1、Fig. 4 和正文](../raw/imports/papers/cui-2025-dabna-czbn-p-as.pdf#page=5)。
[^4]: [原文电子页 1](../raw/imports/papers/cui-2025-dabna-czbn-p-as.pdf#page=1) · [DOI](https://doi.org/10.1039/d5qm00235d)
[^5]: 同文 · [电子页 7，模拟谱线展宽设置](../raw/imports/papers/cui-2025-dabna-czbn-p-as.pdf#page=7) · [电子页 8，Fig. 7，模拟发射](../raw/imports/papers/cui-2025-dabna-czbn-p-as.pdf#page=8)。
[^6]: 同文 · [电子页 9，CzBN 系列精确带宽及振动讨论](../raw/imports/papers/cui-2025-dabna-czbn-p-as.pdf#page=9)。
:::
