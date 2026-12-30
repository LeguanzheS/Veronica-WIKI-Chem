---
page_id: stgabs27-ems-emission.md
title: STGABS27-EMS 中发射能与单三重态能隙的误差差异
aliases:
  - 10.1021/acs.jpca.4c03273
  - Benchmarking Charge-Transfer Excited States in TADF Emitters ΔDFT Outperforms TD-DFT for Emission Energies
keywords:
  - STGABS27-EMS
  - ΔUKS
  - TD-DFT
  - 发射能
---

# STGABS27-EMS 中发射能与单三重态能隙的误差差异

## 简介

::: wiki-intro
同一类分子的发射能和单三重态能隙需要分别评价计算误差。
:::

::: wiki-infobox
- DOI：10.1021/acs.jpca.4c03273[^1]
- 原文篇幅：12 页（PDF）[^1]
:::

## 发射能基准

OT-ωB97M-V 配合 ΔUKS/ptSS-PCM 的平均绝对误差为 0.10 eV，标准差为 0.13 eV。[^2] 文中 TD-DFT 或 TDA-DFT 配合 SS-PCM 的最佳对照给出 0.19 和 0.23 eV。比较同时涉及泛函与溶剂化处理。[^3]

## 为什么要按预测目标分表

作者指出，既往能隙测试中约 10% 的精确交换有利于误差抵消，本次发射能测试偏向高于 38% 的比例。[^3] 可沿[[kunze-delta-uks-35|实验值重建研究]]和[[gap-reference-sensitivity|参照敏感性专题]]检查样本、构象和介质差异。基准误差只作为方法统计量。

## 几何与响应状态的定义

[[pc211229-solvation|图 9 和式 14]]逐项区分垂直与绝热过程，便于核查发射能标签。

## 附录与期刊研究去重

[[kunze-state-specific-thesis|Kunze 学位论文]]的附录 B 收录本研究，可追踪非平衡溶剂化的逐步比较。

::: wiki-sources
[^1]: [出版或预印本记录](https://doi.org/10.1021/acs.jpca.4c03273) · [原文首页](../raw/imports/papers/stgabs27-ems-emission.pdf#page=1)
[^2]: [电子页 8，发射能误差统计](../raw/imports/papers/stgabs27-ems-emission.pdf#page=8)。
[^3]: [电子页 9，交换比例和方法对照](../raw/imports/papers/stgabs27-ems-emission.pdf#page=9)。
:::
