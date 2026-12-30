---
page_id: nano1495-ml-ligand-split.md
kind: entry
title: 发光材料机器学习综述中的随机划分与分组留出
description: 综述以铱和铂配合物为例，在同一发射能任务中并列展示随机划分和分组划分。
aliases:
- 10.3390/nano15191495
- Machine Learning-Driven Design of Fluorescent Materials Principles, Methodologies,
  and Future Directions
keywords:
- 机器学习
- 分组验证
- 配体
- 光谱预测
legacy_kind: paper
---

# 发光材料机器学习综述中的随机划分与分组留出


综述以铱和铂配合物为例，在同一发射能任务中并列展示随机划分和分组划分。

## 读图时保持预测任务一致

图 14a 对比不同特征集下神经网络预测 Em50/50 的平均绝对误差，单位为 eV。图 14b 展示特征重要性与相关方向。讨论涉及配体电离能对发射调节的贡献。[^p28]

## 可以迁移的验证设计

在 MR-TADF 库中，可固定特征与训练规模，分别按分子、骨架和发表时间留出。[[risc-2026-temporal-ml-screening|时间盲测]]针对另一预测目标，误差数值应独立报告。见[[ml-extrapolation-validation|外推验证专题]]。


## 来源信息

[出版或预印本记录](https://doi.org/10.3390/nano15191495) · [原文首页](/moegirl-demo/raw-assets/papers/nano1495-ml-ligand-split.pdf#page=1)

[^p28]: [电子页 28，图 14a 和 14b](/moegirl-demo/raw-assets/papers/nano1495-ml-ligand-split.pdf#page=28)。
