---
page_id: li-sogcn-thesis.md
kind: entry
title: 李盈赋硕士论文｜SOGCN 在哪些分子上缺少验证
description: 用训练集覆盖范围解释预测误差，区分实验标签和计算参照。
aliases:
- 基于图卷积神经网络的多重共振型热活化延迟荧光材料关键性质的预测
- 李盈赋 2024 thesis
keywords:
- SOGCN
- MR220
- GNNExplainer
- 外推
- 学位论文
legacy_kind: paper
---

# 李盈赋硕士论文｜SOGCN 在哪些分子上缺少验证


李盈赋，南华大学，2024 年，硕士学位论文。[^p1]

用训练集覆盖范围解释预测误差，区分实验标签和计算参照。

## 37 个样本的误差如何解释

建模数据来自 220 个已报道的分子。对 37 个新样本，ΔEST 和半峰宽的平均绝对误差分别为 0.037 eV 和 12 nm，参照包含实验或计算值。与 [[li-2024-sogcn-mr220-manuscript|SOGCN 手稿]] 的样本规模和结果一致，不能算两次独立验证。[^p3][^p60]

## 建议怎样重测

作者指出 ΔEST 大于 0.3 eV、半峰宽大于 70 nm 的样本少。可在 [[ml-extrapolation-validation|外推验证专题]] 中按母核留出，分别报告这两类样本的数量和误差。计算方法对实验的 0.051 eV 误差使用另一参照，不能与 0.037 eV 直接排名。[^p49][^p60]

## 来源信息

[^p1]: [学位论文电子页 1，题名页、学位与年份](/moegirl-demo/raw-assets/papers/li-sogcn-thesis.pdf#page=1)。
[^p3]: [学位论文电子页 3，摘要，建模数据](/moegirl-demo/raw-assets/papers/li-sogcn-thesis.pdf#page=3)。
[^p49]: [学位论文电子页 49，计算参照误差](/moegirl-demo/raw-assets/papers/li-sogcn-thesis.pdf#page=49)。
[^p60]: [学位论文电子页 60，总结，新样本和训练范围](/moegirl-demo/raw-assets/papers/li-sogcn-thesis.pdf#page=60)。
