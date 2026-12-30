---
page_id: risc-2026-temporal-ml-screening.md
title: 分层机器学习预测 RISC 与时间盲测
aliases:
  - 10.1039/d6tc02530g
keywords:
  - MR-TADF
  - 机器学习
  - RISC
  - 时间盲测
---

# 分层机器学习预测 RISC 与时间盲测

## 简介

::: wiki-intro
研究把易计算的拓扑描述符与量化描述符分层，用模型筛选 RISC 候选，并按时间留出做盲测。作者报告带量化描述符的 ANN 在所比较的相邻衍生物中表现较好。[^1]
:::

::: wiki-infobox
- DOI：10.1039/d6tc02530g[^2]
- 原文篇幅：15 页（PDF）[^2]
:::

## 虚拟筛选与解释
原文筛选 4,376 个候选，并用 SHAP 讨论 ΔE_ST 和 SOC 作用。此处候选排序属于模型结果。可与 [[yin-2025-mr262-encoding|骨架分组留出]] 及 [[risc-residence-bottleneck|速率与有效驻留专题]] 比较任务、标签及验证尺度。[^1]

## 跨文献研究问题

[[ml-extrapolation-validation|怎样验证 MR-TADF 模型能否预测新分子？]] 汇集本文与其他研究的对照，提出仍需实验检验的问题。

## 验证时一起留出同分子记录

可对照[[he-oled-mama-conditions|条件编码实验]]与[[nano1495-ml-ligand-split|随机和分组划分]]，检查同一分子在不同测量条件下是否跨越训练和测试边界。

::: wiki-sources
[^1]: [原件电子页 13，§4 Conclusion，时间盲测与虚拟筛选](../raw/imports/papers/risc-2026-temporal-ml-screening.pdf#page=13)。
[^2]: [原文电子页 1](../raw/imports/papers/risc-2026-temporal-ml-screening.pdf#page=1) · [DOI](https://doi.org/10.1039/d6tc02530g)
:::
