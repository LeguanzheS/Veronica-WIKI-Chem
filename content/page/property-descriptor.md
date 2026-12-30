---
page_id: property-descriptor.md
title: 分子性质描述符
aliases:
  - 量化描述符
keywords:
  - 特征选择
  - 多目标分子筛选
---

# 分子性质描述符

## 简介

::: wiki-intro
描述符把结构或计算结果转为可比较的数值特征。选取特征时要说明它对应哪个电子态、需要怎样的输入，以及它在新候选上能否提前获得。[^1]
:::

::: wiki-infobox
- 研究对象：特征选择[^1]
:::

## 同一类量对应不同目标

Li 与 Shuai 研究 30 个含硫或硒的发光体，以发射重组能描述谱宽。对实验 kRISC，所考察的则是单重态和三重态之间重组能的倒数，线性关系 R² 为 0.700。混用两种重组能会改变特征含义。[^1][^2]

## 分层计算的代价

一项 RISC 筛选把拓扑和量化描述符分层，并从 4,376 个候选中筛选。比较不同模型时，还应记录为每个新结构生成输入特征所需的计算量。[^3]

::: wiki-related
- [[multiobjective-screening|多目标分子筛选]]
- [[li-2025-sse-plqy-protocol|含硫硒 MR 分子的谱宽和 PLQY 计算流程]]
- [[risc-2026-temporal-ml-screening|分层机器学习预测 RISC 与时间盲测]]
:::

::: wiki-sources
[^1]: 含硫硒 MR 分子的谱宽和 PLQY 计算流程，[原件电子页 10，§IV Conclusion](../raw/imports/papers/li-2025-sse-plqy-protocol.pdf#page=10)。
[^2]: 含硫硒 MR 分子的谱宽和 PLQY 计算流程，[原件电子页 2，摘要和目标](../raw/imports/papers/li-2025-sse-plqy-protocol.pdf#page=2)。
[^3]: 分层机器学习预测 RISC 与时间盲测，[原件电子页 13，§4 Conclusion，时间盲测与虚拟筛选](../raw/imports/papers/risc-2026-temporal-ml-screening.pdf#page=13)。
:::
