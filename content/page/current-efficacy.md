---
page_id: current-efficacy.md
title: OLED 电流效率
aliases:
  - 电流发光效率
  - Current efficiency
keywords:
  - 亮度
  - 电流密度
  - 视见函数
---

# OLED 电流效率

## 简介

::: wiki-intro
电流效率用指定方向的亮度除以电流密度。若亮度以 cd/m² 给出、电流密度以 A/m² 给出，两者相除得到 cd/A。[^1]
:::

::: wiki-infobox
- 单位：cd/A[^1]
:::

## 与峰值 EQE 放在一起读

[[zhou-dv-qao-polymer|DV-oQAO 和 DV-pQAO 器件]]的最大电流效率分别为 14.41 与 13.92 cd/A，峰值 EQE 分别为 13.3% 与 12.7%。原文同时讨论了空穴注入和发光动力学。两项最大值的工作点需要各自查表。[^1]

## 换算功率效率还缺什么

若要从电流效率估计 lm/W，还要引入工作电压与发光角分布。[[yin-2025-ptsf-dptic|DPT-IC 器件的高亮度对照]]在同一亮度下分别需要 5.15 和 4.25 V，直接套用统一电压会丢失两组的实际电耗差。[^2][^3]

::: wiki-related
- [[power-efficacy|OLED 功率效率]]
- [[angular-eqe|外量子效率的角积分修正]]
:::

::: wiki-sources
[^1]: DV-oQAO 与 DV-pQAO 的位阻和交联器件，[电子页 8，两种聚合物器件的能级与效率](../raw/imports/papers/zhou-dv-qao-polymer.pdf#page=8)。
[^2]: DPT-IC 的磷光辅助 TSF 与高亮度功率效率，[电子页 8，pTSF−1 配方、高亮度功率效率及寿命](../raw/imports/papers/yin-2025-ptsf-dptic.pdf#page=8)。
[^3]: DPT-IC 的磷光辅助 TSF 与高亮度功率效率，[电子页 9，Table 1，各器件的效率、电压和寿命](../raw/imports/papers/yin-2025-ptsf-dptic.pdf#page=9)。
:::
