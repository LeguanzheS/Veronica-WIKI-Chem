---
page_id: molecular-reorganization.md
title: 分子内重组能
aliases:
  - 内重组能
  - Intramolecular reorganization energy
keywords:
  - 结构弛豫
  - 键长
  - 振动模式
---

# 分子内重组能

## 简介

::: wiki-intro
分子内重组能刻画电子态改变时，分子构型调整所涉及的能量代价。解释发射谱宽时，可以追问哪些内部坐标对它贡献最大。[^1]
:::

::: wiki-infobox
- 可分解的坐标：键长与键角等分子内坐标[^1]
:::

## 同一取代基的两个方向

[[cai-2023-substitution-reorganization|B/O 掺杂分子计算]]中，2a、2b、2d 的主要贡献键包括 C1–C2 和 C4–C5。作者从接入苯基后轨道成键性质的差别，解释 2b 的谱带收窄和 2d 的展宽。参照分子的键编号应与原图一起使用。[^1]

## 如何判断模型能否外推

[[cai-2026-heteroatom-synergy-bandwidth|硼中心与氮中心系列]]的重组能和实验带宽回归给出 R² = 0.90，留一交叉验证误差 RMSE 为 52.6 meV。筛选新骨架时，若候选间的预计宽度只差几十 meV，单凭这项回归难以可靠排序。[^2]

::: wiki-related
- [[半峰全宽]]
- [[vibronic-mode|振动模式与电子态耦合]]
:::

::: wiki-sources
[^1]: B/O 发光体取代位置对键振动与重组能的影响，[原件电子页 9，§4 Conclusion，键长与重组能分析](../raw/imports/papers/cai-2023-substitution-reorganization.pdf#page=9)。
[^2]: 氧硫替换为何在硼中心与氮中心 MR-TADF 中产生相反带宽趋势，[原文电子页 4，Figure 3，相关性和留一验证](../raw/imports/papers/cai-2026-heteroatom-synergy-bandwidth.pdf#page=4)。
:::
