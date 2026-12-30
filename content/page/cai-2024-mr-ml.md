---
page_id: cai-2024-mr-ml.md
title: 以 DABNA-1 为起点的机器学习筛选与速率预测
aliases:
  - Wanlin Cai
  - DABNA-1
  - MR-TADF 机器学习
  - M2
  - M5
keywords:
  - 机器学习
  - 计算光谱
  - 反向系间窜越
  - 结构筛选
---

# 以 DABNA-1 为起点的机器学习筛选与速率预测

## 简介

::: wiki-intro
作者通过分子变换生成 DABNA-1 附近的化学结构，用机器学习筛选候选，再计算选出的五个分子的振动精细光谱及跃迁速率。[^1]
:::

::: wiki-infobox
- DOI：10.1039/d3cp04441f[^2]
- 原文篇幅：9 页（PDF）[^2]
:::

Table 1 的计算中，DABNA-1 的带宽是 196 meV，T₁→S₁ 速率是 6.64 × 10² s⁻¹。M2 的对应读数是 148 meV 和 8.97 × 10⁵ s⁻¹；M5 的预测谱宽为 102 meV，T₁→S₁ 速率是 3.30 × 10² s⁻¹。两个候选分别对应最快计算速率和最窄计算带宽。[^3]

五组计算数据可在 [[theoretical-evidence|理论数据表]] 查找。DABNA-1 的实验可回查 [[hatakeyama-2016|最初器件论文]]，高位三重态对总速率的作用可与 [[shizu-2024-rate-prediction|多态布居预测]] 对照。

::: wiki-sources
[^1]: Wanlin Cai 等，*Physical Chemistry Chemical Physics* 26（2024），144–152 · [DOI](https://doi.org/10.1039/d3cp04441f) · [电子页 3，分子变换与训练样本](../raw/imports/papers/cai-2024-mr-ml.pdf#page=3)。
[^2]: [原文电子页 1](../raw/imports/papers/cai-2024-mr-ml.pdf#page=1) · [DOI](https://doi.org/10.1039/d3cp04441f)
[^3]: 同文 · [电子页 7，Table 1，带宽及计算跃迁速率](../raw/imports/papers/cai-2024-mr-ml.pdf#page=7)。
:::
