---
page_id: chen-2026-bnml-structure-aware.md
title: BNML 的结构特征模型与七个合成验证样品
aliases:
  - 10.1016/j.cclet.2025.111967
keywords:
  - MR-TADF
  - 机器学习
  - 分子指纹
---

# BNML 的结构特征模型与七个合成验证样品

## 简介

::: wiki-intro
Chen 等整合 415 个已报道化合物，利用分子描述符、MACCS 和 FP2 预测发射峰、FWHM 和 PLQY。方法段描述训练测试为 8:2，并使用随机种子。[^1]
:::

::: wiki-infobox
- DOI：10.1016/j.cclet.2025.111967[^2]
- 原文篇幅：8 页（PDF）[^2]
:::

## 回归与实验验证
结论报告三项目标的 R² 分别为 0.98、0.96、0.50。15 个新设计中有七个实际合成并测试，作者按该文的判定范围给出 FWHM 和 PLQY 七例命中，发射峰六例命中。应分别读取容许误差内命中、连续回归误差与合成验证覆盖。可和 [[yin-2025-mr262-encoding|按骨架簇留出的 MR262]] 比较。[^3]

::: wiki-sources
[^1]: [原件电子页 3，训练测试与特征设置](../raw/imports/papers/chen-2026-bnml-structure-aware.pdf#page=3)。
[^2]: [原文电子页 1](../raw/imports/papers/chen-2026-bnml-structure-aware.pdf#page=1) · [DOI](https://doi.org/10.1016/j.cclet.2025.111967)
[^3]: [原件电子页 7，结论，数据集与独立实验样品](../raw/imports/papers/chen-2026-bnml-structure-aware.pdf#page=7)。
:::
