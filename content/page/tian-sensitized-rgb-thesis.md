---
page_id: tian-sensitized-rgb-thesis.md
title: 田杨硕士论文｜红光敏化器件的效率排名随亮度反转
aliases:
  - 基于敏化策略构筑高性能窄光谱蓝光和红光OLEDs
  - 田杨 2024 thesis
keywords:
  - TAZTRZ-PXZ
  - DBP
  - 2DCNCz-BN
  - TSF
  - PSF
  - 学位论文
---

# 田杨硕士论文｜红光敏化器件的效率排名随亮度反转

## 简介

::: wiki-intro
田杨，四川大学，2024 年，硕士学位论文。[^1]
:::

::: wiki-infobox
- 作者：田杨[^2]
- 学位授予单位：四川大学[^2]
- 文献类型：硕士学位论文[^2]
- 年份：2024[^2]
- 原文篇幅：132 页（PDF）[^2]
:::

红光系列中，峰值效率最高的配方在两个指定亮度下都被另一配方超过。

## 将蓝光与红光拆开读

蓝光部分使用磷光敏化，红光部分以 DBP 为终端发射体并引入 TADF 敏化剂。TAZTRZ-PXZ 是红光配方中的敏化剂，不能将 612 nm 作为其单分子发射峰。[^3]

## 表 4.5 的排名反转

|器件|CIE|峰值 EQE / %|100 cd/m²|1,000 cd/m²|
|---|---|---:|---:|---:|
|1|0.67，0.33|16.2|7.6|4.2|
|5|0.63，0.35|12.5|10.6|6.1|
|6（无敏化剂）|0.64，0.33|3.0|1.4|1.0|

器件 5 在两个指定亮度下效率更高，但色坐标也变了。若目标是接近器件 1 的红色，应先限定色坐标再排序。[^4][^5]

[[yang-2023-bndip|BNIP 与 BNDIP]] 也出现排名反转，可用于检查峰值筛选遗漏了哪些高亮度候选。

## 跨文献研究问题

以下专题包含待验证的研究假设，不能视为本文已经证明的结论：

- [[eqe-ranking-lifetime|峰值效率排名何时反转，低滚降能预测寿命吗？]]

::: wiki-sources
[^1]: [学位论文电子页 1，题名页、学位与年份](../raw/imports/papers/tian-sensitized-rgb-thesis.pdf#page=1)。
[^2]: [原文电子页 1](../raw/imports/papers/tian-sensitized-rgb-thesis.pdf#page=1)
[^3]: [学位论文电子页 120，总结，蓝光与红光敏化路线](../raw/imports/papers/tian-sensitized-rgb-thesis.pdf#page=120)。
[^4]: [学位论文电子页 108，第四章，器件 6 对照](../raw/imports/papers/tian-sensitized-rgb-thesis.pdf#page=108)。
[^5]: [学位论文电子页 109，表 4.5，红光器件](../raw/imports/papers/tian-sensitized-rgb-thesis.pdf#page=109)。
:::
