---
page_id: yin-2025-mr262-encoding.md
title: MR262 的 SMILES 编码与骨架分组预测
aliases:
  - 10.1007/s40242-025-5175-9
keywords:
  - MR-TADF
  - 机器学习
  - 骨架分组
  - MR262
---

# MR262 的 SMILES 编码与骨架分组预测

## 简介

::: wiki-intro
Yin 等从公开报道整理 MR262，使用 Morgan 指纹及理化描述符预测 ΔE_ST 和发光 FWHM。论文报告以 Tanimoto 相似度构成五个结构簇，并按约 8:2 以整簇划分训练与留出测试。同簇分子按方法描述只出现在一侧。[^1][^2]
:::

::: wiki-infobox
- DOI：10.1007/s40242-025-5175-9[^3]
- 原文篇幅：13 页（PDF）[^3]
:::

## 留出集指标和可复用范围

| XGBoost 任务 | R² | MAE | RMSE |
|---|---:|---:|---:|
| ΔE_ST | 0.636 | 0.038 eV | 0.045 eV |
| FWHM | 0.748 | 7.409 nm | 11.248 nm |

这些是作者在所报划分上的误差。若用本站分子库复核，应另外按文献来源与结构系列分组，并明确处理同一分子在不同介质下的谱宽记录。适合与 [[cai-2024-mr-ml|另一项 MR-TADF 分子机器学习研究]] 对读，比较数据标签和验证方式。[^4]

## 跨文献研究问题

[[ml-extrapolation-validation|怎样验证 MR-TADF 模型能否预测新分子？]] 汇集本文与其他研究的对照，提出仍需实验检验的问题。

::: wiki-sources
[^1]: [原文电子页 4，§2.2 数据集](../raw/imports/papers/yin-2025-mr262-encoding.pdf#page=4)。
[^2]: [原文电子页 5，骨架簇与留出方法](../raw/imports/papers/yin-2025-mr262-encoding.pdf#page=5)。
[^3]: [原文电子页 1](../raw/imports/papers/yin-2025-mr262-encoding.pdf#page=1) · [DOI](https://doi.org/10.1007/s40242-025-5175-9)
[^4]: [原文电子页 9，§3.1 与 Table 3](../raw/imports/papers/yin-2025-mr262-encoding.pdf#page=9)。
:::
