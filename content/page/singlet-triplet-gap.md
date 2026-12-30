---
page_id: singlet-triplet-gap.md
title: 单重态与三重态能隙
aliases:
  - ΔEST
  - 单三重态能隙
keywords:
  - S₁
  - T₁
  - 反向系间窜越
---

# 单重态与三重态能隙

## 简介

::: wiki-intro
单重态与三重态能隙描述两种自旋多重度下的能量差。按单重态能量减去三重态能量的约定，负值表示两态的顺序发生倒置。[^1]
:::

::: wiki-infobox
- 能隙定义：E(S₁) − E(T₁)[^1]
:::

## 相同能隙能预测速率吗

[[bai-czbn-thesis|CzBN 与 CzBN_2S 的计算对照]]中，表列能隙均为 0.12 eV，预测 kRISC 分别为 1.14 × 10⁴ 和 2.76 × 10⁶ s⁻¹。两者相差约 242 倍，比较时还要看自旋轨道耦合和重组能。[^1]

## 倒置程度与计算速率

[[nikhitha-lr-sr-hybrid|A1 和 A3 的计算结果]]给出 −0.063 和 −0.014 eV，预测 kRISC 分别为 3.35 × 10⁶ 和 1.60 × 10⁷ s⁻¹。倒置幅度较大的 A1 在这组模拟中反而较慢。引用速率时应同时保留计算方法和态标记。[^2][^3]

::: wiki-related
- [[反向系间窜越速率]]
- [[spin-orbit-coupling|自旋轨道耦合]]
:::

::: wiki-sources
[^1]: 白晋朴硕士论文｜相同能隙下 CzBN 与 CzBN_2S 的速率差，[电子页 56，表 3.15 速率与能级](../raw/imports/papers/bai-czbn-thesis.pdf#page=56)。
[^2]: Nikhitha 与 Mondal · 混合长短程电荷转移的计算筛选，[电子页 5，表 1 能级与振子强度](../raw/imports/papers/nikhitha-lr-sr-hybrid.pdf#page=5)。
[^3]: Nikhitha 与 Mondal · 混合长短程电荷转移的计算筛选，[电子页 8，表 2 模拟速率](../raw/imports/papers/nikhitha-lr-sr-hybrid.pdf#page=8)。
:::
