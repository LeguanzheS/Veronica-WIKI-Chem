---
page_id: multiobjective-screening.md
title: 多目标分子筛选
aliases:
  - 多指标筛选
keywords:
  - 候选排序
  - 平均绝对误差与参照数据
---

# 多目标分子筛选

## 简介

::: wiki-intro
多目标筛选同时考虑几个需要优化的性质。硬阈值可排除未达要求的候选，保留下来的结构仍可能在不同指标上各有优势。[^1]
:::

::: wiki-infobox
- 研究对象：候选排序[^1]
:::

## 联合阈值的作用

一项预印本在 747 个 TADF 分子中要求预测能隙小于 0.1 eV 且振子强度大于 0.1，得到 127 个候选，约占 17%。这一比例取决于起始集合。[^1]

## 带宽与速率之间怎样取舍

M2 的计算带宽为 148 meV，预测 T₁→S₁ 速率为 8.97 × 10⁵ s⁻¹。M5 更窄，带宽为 102 meV，但速率仅 3.30 × 10² s⁻¹。两者各有一项占优，选择前需明确哪一项有最低要求。[^2]

::: wiki-related
- [[prediction-error|平均绝对误差与参照数据]]
- [[njafa-747-tadf-arxiv|747 种 TADF 分子的计算筛选与双指标阈值]]
- [[cai-2024-mr-ml|以 DABNA-1 为起点的机器学习筛选与速率预测]]
:::

::: wiki-sources
[^1]: 747 种 TADF 分子的计算筛选与双指标阈值，[电子页 1，摘要、样本规模、筛选规则与版本](../raw/imports/papers/njafa-747-tadf-arxiv.pdf#page=1)。
[^2]: 以 DABNA-1 为起点的机器学习筛选与速率预测，[电子页 7，Table 1，带宽及计算跃迁速率](../raw/imports/papers/cai-2024-mr-ml.pdf#page=7)。
:::
