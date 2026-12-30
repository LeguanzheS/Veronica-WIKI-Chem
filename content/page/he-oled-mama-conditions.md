---
page_id: he-oled-mama-conditions.md
title: OLED-MAMA 的测量条件编码对不同性质有多大帮助
aliases:
  - 10.1021/acsomega.6c03486
  - Multiagent Data Mining for Enhanced Machine Learning Prediction of Delayed Fluorescence Materials
keywords:
  - OLED-MAMA
  - 条件编码
  - XGBoost
  - ΔEST
  - 数据挖掘
---

# OLED-MAMA 的测量条件编码对不同性质有多大帮助

## 简介

::: wiki-intro
He 等的表 3 比较了有无条件编码的模型，在不同预测任务和算法中，改善幅度并不一致。
:::

::: wiki-infobox
- DOI：10.1021/acsomega.6c03486[^1]
- 原文篇幅：11 页（PDF）[^1]
:::

## 逐列复核测试集误差

表 3 括号内为未增加条件信息的结果。XGBoost 的发射波长 MAE 从 21.32 降至 20.69 nm，半峰宽从 8.60 降至 7.81 nm，单三重态能隙从 76.36 降至 68.94 meV。LightGBM 的 T1 误差从 113.21 变为 113.37 meV，略有上升。[^2]

## 条件增益能否外推

半峰宽与能隙分别有 354 和 1321 条记录，两个任务的样本覆盖不同。[^2] 建议将同一分子所有介质的数据放入同一折，再重复是否加入条件的对照，最后用[[risc-2026-temporal-ml-screening|时间留出]]考察跨年份泛化。另见[[ml-extrapolation-validation|外推验证专题]]。

::: wiki-sources
[^1]: [出版或预印本记录](https://doi.org/10.1021/acsomega.6c03486) · [原文首页](../raw/imports/papers/he-oled-mama-conditions.pdf#page=1)
[^2]: [电子页 7，表 3 和数据覆盖](../raw/imports/papers/he-oled-mama-conditions.pdf#page=7)。
:::
