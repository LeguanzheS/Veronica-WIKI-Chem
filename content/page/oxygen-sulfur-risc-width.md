---
page_id: oxygen-sulfur-risc-width.md
title: 只替换外围两个氧，能否加快三重态回收而少改蓝光谱形？
aliases:
  - para-O-BN 与 para-S-BN 的光物理对照
keywords:
  - para-O-BN
  - para-S-BN
  - PL 半峰全宽
  - PL 峰值
  - k_RISC
  - 延迟发光寿命
---

# 只替换外围两个氧，能否加快三重态回收而少改蓝光谱形？

## 简介

::: wiki-intro
外围硫代让模型 RISC 速率接近原来的三倍，稀溶液与三元膜中的半峰宽差都只有 1 nm。
:::

::: wiki-infobox
- 研究对象：para-O-BN 与 para-S-BN
- 对照范围：甲苯、三元膜、二元膜
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [para-O-BN](/molecules/FIG-48FAAA142CE1363F) |
| 分子与性质 | [para-S-BN](/molecules/FIG-B1DF0AD5CA642DB6) |

## para-O-BN 和 para-S-BN 的配对数据

论文见[[nie-2026-para-chalcogen-bn|para-O-BN 与 para-S-BN]]，结构可分别查看para-O-BN和para-S-BN。[^1]

三组均在 298 K 测量。溶液为 10⁻⁵ M 甲苯。三元膜的 SiCzCz／SiTrzCz2／发射体质量比为 65∶35∶2，二元膜的 SiTrzCz2／发射体质量比为 98∶2。

| 条件 | 指标 | para-O-BN | para-S-BN | 来源 |
|---|---|---:|---:|---|
| 甲苯 | PL 半峰全宽（nm） | 18 | 19 | [^2] |
| 甲苯 | PL 峰值（nm） | 463 | 464 | [^2] |
| 三元膜 | PL 半峰全宽（nm） | 20 | 21 | [^2] |
| 三元膜 | PL 峰值（nm） | 467 | 469 | [^2] |
| 二元膜 | k_RISC（s⁻¹） | 2.10 × 10⁵ | 6.00 × 10⁵ | [^2] |
| 二元膜 | 延迟发光寿命（μs） | 22.22 | 14.94 | [^2] |

para-S-BN 保留核心的两个氧，只替换外围五元环中的两个氧。稀甲苯中红移 1 nm，三元膜中红移 2 nm。二元膜推导的 k_RISC 为原来的约 2.86 倍，但延迟寿命只缩短约 33%。这些指标分属三种环境。

## 速率比和寿命比何时接近

DtCzBN-CNBT 系列的薄膜速率比为 5.3，两组加权延迟寿命之比约为 4.93。接近倒数的关系在此处出现，不能当作普适换算。对照数据见[[chen-2024-dtczbn-cnbt|DtCzBN-CNBT1 与 DtCzBN-CNBT2]]。[^3]

## 证据边界

要证明谱宽保持和动力学改善同时发生，需要在同一配方上补齐稳态与瞬态测量，并核对拟合中是否忽略三重态非辐射损失。

::: wiki-sources
[^1]: para-O-BN 与 para-S-BN，[正文电子页 3，Figure 1 this work complete experimental para-O/S-BN structures](../raw/imports/papers/nie-2026-para-chalcogen-bn.pdf#page=3)。
[^2]: para-O-BN 与 para-S-BN，[正文电子页 6，Table 1 按脚注的甲苯、二元膜、三元膜与光物理量](../raw/imports/papers/nie-2026-para-chalcogen-bn.pdf#page=6)。
[^3]: DtCzBN-CNBT1 与 DtCzBN-CNBT2，[正文电子页 6，Table 1，甲苯、15 wt% PhCzBCz 膜、DMF 电化学，见逐列脚注](../raw/imports/papers/chen-2024-dtczbn-cnbt.pdf#page=6)。
:::
