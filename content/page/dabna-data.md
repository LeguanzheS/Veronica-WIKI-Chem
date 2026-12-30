---
page_id: dabna-data.md
title: DABNA 光物理与器件数据
aliases:
  - DABNA 指标对照
  - EQE
  - PLQY
  - FWHM
keywords:
  - DABNA-1
  - DABNA-2
  - EQE
  - FWHM
  - PLQY
  - RISC
  - OLED
---

# DABNA 光物理与器件数据

## 简介

::: wiki-intro
这份数据页汇总 [[dabna|DABNA-1 与 DABNA-2]] 的薄膜光谱、器件电致发光与 DABNA-1 的动力学速率。每行可回到原文的表、图或段落。
:::

::: wiki-infobox
- 研究对象：DABNA 系列
- 对照内容：光物理、器件与动力学
:::

## 薄膜光致发光

{{records:pl}}

## 器件电致发光

比较 EQE 时应同时查看亮度条件。1 wt% 和 5 wt% 对应各自的器件记录。

[[zheng-2025-co-bczbn-dabna|CO-DABNA]] 可回看羰基锁定前后的 t-DABNA 光谱，以及新发射体的直接和 3Cz2BN 超荧光器件。[[liang-2026-2phbn-sensitizers|ν-DABNA 的三种 2PhBN 敏化器件]] 另列同一终端的直接对照与初始 1,000 cd/m² 实测寿命。

[[sun-2024-ce-doublet|Ce-2 双重态敏化]] 与 [[heo-2022-au-dippbzi|线性 Au(I) 敏化]] 均采用 ν-DABNA 终端。各论文分别列出配方、EQE 亮度和寿命阈值，可从论文页回到原表。

{{records:el}}

## 动力学速率

2022 年论文 Table 1 的三组数值对应原始计算、能隙修正计算和文献实验估计。实验估计沿用 2016 年研究的数据，出处见 [[shizu-2022#原始计算与修正计算|论文页]]。

另列 [[kim-2021-vibronic-resonance|Kim 等的振动共振算例]]，其计算值对应作者采用的 0.148 eV 能隙。

{{records:kinetics}}

## 对应文献与数据位置

- [[hatakeyama-2016|Hatakeyama 等（2016）]] · 薄膜数据，Table 1[^1] · 器件，Fig. 3 及正文[^2] · 5 wt% 器件，注释 27[^3]。
- [[shizu-2022|Shizu 与 Kaji（2022）]] · 计算与实验参照，Table 1[^4]。

::: wiki-sources
[^1]: DABNA 发射体与窄带蓝光 OLED，[薄膜数据，Table 1](../raw/imports/papers/hatakeyama-2016.pdf#page=3)，电子页 3。
[^2]: DABNA 发射体与窄带蓝光 OLED，[器件，Fig. 3 及正文](../raw/imports/papers/hatakeyama-2016.pdf#page=4)，电子页 4。
[^3]: DABNA 发射体与窄带蓝光 OLED，[5 wt% 器件，注释 27](../raw/imports/papers/hatakeyama-2016.pdf#page=5)，电子页 5。
[^4]: DABNA-1 的激发态动力学计算，[计算与实验参照，Table 1](../raw/imports/papers/shizu-2022.pdf#page=3)，电子页 3。
:::
