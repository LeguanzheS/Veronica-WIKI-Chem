---
page_id: hole-mobility.md
title: 空穴迁移率
aliases:
  - 空穴漂移迁移率
  - Hole mobility
keywords:
  - 输运
  - 电场
  - 漂移速度
---

# 空穴迁移率

## 简介

::: wiki-intro
空穴迁移率 μ 描述空穴在电场中定向漂移的能力。在给定电场下，漂移速度的大小可写成 μ 与场强的乘积。[^1]
:::

::: wiki-infobox
- 单位：cm² V⁻¹ s⁻¹[^1]
:::

## 迁移率要配哪一个电场

[[bucinskas-2022-mtdata-transport|ABMM-2 的输运测量]]给出 μ 为 1.06 × 10⁻³ cm² V⁻¹ s⁻¹，对应场强 4.62 × 10⁵ V cm⁻¹。两者相乘得到约 490 cm/s。这是按该场强换算出的漂移速度，换场强后还要检查迁移率的场依赖。[^1]

## 与整机效率的关系

采用 ABMM-2 的器件 C 和采用商业 m-MTDATA 的器件 F 同在 4.9 V 开启，峰值 EQE 分别为 13.8% 和 14.8%。从材料的迁移率推断整机效率，还需核对另一类载流子的供给及界面损失。[^2]

::: wiki-related
- [[hole-transport-layer|空穴传输层]]
- [[外量子效率]]
:::

::: wiki-sources
[^1]: m-MTDATA 衍生物作为 t-DABNA OLED 空穴传输层，[原文电子页 7](../raw/imports/papers/bucinskas-2022-mtdata-transport.pdf#page=7)。
[^2]: m-MTDATA 衍生物作为 t-DABNA OLED 空穴传输层，[原文电子页 8，Table 4](../raw/imports/papers/bucinskas-2022-mtdata-transport.pdf#page=8)。
:::
