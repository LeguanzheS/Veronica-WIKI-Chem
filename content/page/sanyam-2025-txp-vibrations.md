---
page_id: sanyam-2025-txp-vibrations.md
title: TXP-PhCz 柔性 D–A–D 分子的振动与激子动力学
aliases: []
keywords:
  - D–A–D
  - TXP-PhCz
  - PBE0
  - 振动耦合
  - Huang–Rhys
  - Herzberg–Teller
---

# TXP-PhCz 柔性 D–A–D 分子的振动与激子动力学

## 简介

::: wiki-intro
Sanyam 与 Mondal 以三种柔性 D–A–D 分子 2,3-TXP-PhCz、2,6-TXP-PhCz、2,7-TXP-PhCz 研究振动对辐射与非辐射过程的影响，计算采用 PBE0/def2-TZVP。分子合成与器件实验转引自参考文献 38，本研究重点为态能、交叉点、Huang–Rhys 因子与振动修正 SOC。本地 PDF 页脚的卷页为 XXXX，论文按其 DOI 和电子页定位。Methods 的一处命名写作 TXO，图表及其余正文使用 TXP，本页沿用表格命名。[^1][^2]
:::

::: wiki-infobox
- DOI：10.1021/acsaelm.5c00286[^3]
- 原文篇幅：12 页（PDF）[^3]
:::

## 绝热态能与垂直态能

Table 1 以「绝热 AD／Franck–Condon FC」列出四个低激发态。S₁ 的三组值为 2.08／2.66、2.28／2.85、2.24／2.83 eV；T₁ 为 1.85／2.46、2.02／2.61、2.05／2.66 eV。表中计算发射峰为 597.42、543.28、554.61 nm，另列实验转引值 574、550、550 nm。实验值的具体介质与浓度需回查参考文献 38。[^4][^2]

由交叉点分析得到，三者 ISC 势垒为 0.07、0.15、0.07 eV，RISC 势垒为 0.30、0.41、0.26 eV。它们描述相应态与最低能交叉点之间的路径，和 Table 1 的态能分别记录。[^5]

## 振动贡献与速率预测

Table 2 给出 S₁→S₀ 的 HOMO→LUMO 贡献为 97.2%、97.3%、98.6%，跃迁类型均标为 n→π*。高、低频模式重组能之比 φ 为 0.0158、0.0042、0.0057；表注按模式 221–249 与 1–220 分组，Eq. 7 另给出频率区间。作者强调逐模式的内转换贡献不宜直接相加为总内转换速率。[^6]

振动修正的 SOC 随温度变化，作者将 Franck–Condon 和 Herzberg–Teller 贡献纳入速率处理。详细 SOC 和速率比较指向补充 Tables S1–S4；正文指出 2,7 异构体的计算 ISC 与实验差异较大，并讨论能隙和计算方法的影响。[^7]

可与 [[sanyam-2023-benchmark|MR 发射体激发态方法基准]]并读，查看方法依赖与不同分子集合。[[shizu-2022|DABNA-1 的路径和能隙修正]]则在一个多共振分子中比较不同速率处理。

::: wiki-sources
[^1]: Sanyam 与 Anirban Mondal，ACS Applied Electronic Materials，本地接收稿（2025） · [DOI](https://doi.org/10.1021/acsaelm.5c00286) · [电子页 3，PBE0/def2-TZVP、几何优化与振动计算](../raw/imports/papers/sanyam-2025-txp-vibrations.pdf#page=3)。
[^2]: 同文 · [电子页 12，参考文献 38，原实验研究](../raw/imports/papers/sanyam-2025-txp-vibrations.pdf#page=12)。
[^3]: [原文电子页 1](../raw/imports/papers/sanyam-2025-txp-vibrations.pdf#page=1) · [DOI](https://doi.org/10.1021/acsaelm.5c00286)
[^4]: 同文 · [电子页 3，Table 1，AD／FC 与发射波长](../raw/imports/papers/sanyam-2025-txp-vibrations.pdf#page=3)。
[^5]: 同文 · [电子页 5，态能路径、CI 与 MECP 势垒](../raw/imports/papers/sanyam-2025-txp-vibrations.pdf#page=5)。
[^6]: 同文 · [电子页 8，Table 2、Eq. 7 与内转换贡献说明](../raw/imports/papers/sanyam-2025-txp-vibrations.pdf#page=8)。
[^7]: 同文 · [电子页 9，振动修正 SOC 和补充表的比较范围](../raw/imports/papers/sanyam-2025-txp-vibrations.pdf#page=9)。
:::
