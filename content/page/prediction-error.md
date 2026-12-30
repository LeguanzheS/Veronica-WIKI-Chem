---
page_id: prediction-error.md
title: 平均绝对误差与参照数据
aliases:
  - MAE
keywords:
  - 计算基准
  - 分子模型的分组留出验证
---

# 平均绝对误差与参照数据

## 简介

::: wiki-intro
平均绝对误差是每个预测值与相应参照值之差的绝对值的算术平均，单位与目标性质相同。比较模型时需要同时核对样本、参照来源和物理量定义。[^1]
:::

::: wiki-infobox
- 研究对象：计算基准[^1]
:::

## 参照不同的两组数值

SOGCN 手稿报告能隙 MAE 为 0.037 eV，参照中混有实验与计算数据。另列的 0.051 eV 对应理论计算相对实验的偏差，两数相减不能直接表示模型改善幅度。[^1][^2]

## 怎样处理原文术语差异

五种发射体的计算校验中，0.026 eV 在正文与摘要中分别称作平均绝对差和标准差。前者衡量偏差大小，后者描述分散程度。复用前宜从逐项数据重算并保留两处说法。[^3][^4]

::: wiki-related
- [[grouped-validation|分子模型的分组留出验证]]
- [[li-2024-sogcn-mr220-manuscript|SOGCN 与 MR220 的性质预测及设计分子验证]]
- [[sanyam-2023-ccsd-screening|五个实测发射体校验与十五个计算候选]]
:::

::: wiki-sources
[^1]: SOGCN 与 MR220 的性质预测及设计分子验证，[原件电子页 1，摘要](../raw/imports/papers/li-2024-sogcn-mr220-manuscript.pdf#page=1)。
[^2]: SOGCN 与 MR220 的性质预测及设计分子验证，[原件电子页 18，结论与计算参照](../raw/imports/papers/li-2024-sogcn-mr220-manuscript.pdf#page=18)。
[^3]: 五个实测发射体校验与十五个计算候选，[原文电子页 5](../raw/imports/papers/sanyam-2023-ccsd-screening.pdf#page=5)。
[^4]: 五个实测发射体校验与十五个计算候选，[原文电子页 1](../raw/imports/papers/sanyam-2023-ccsd-screening.pdf#page=1)。
:::
