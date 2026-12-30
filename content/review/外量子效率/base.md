---
page_id: 外量子效率.md
title: 外量子效率
aliases:
  - EQE
  - External quantum efficiency
keywords:
  - OLED
  - 效率滚降
  - 工作亮度
index_blocks:
  - mr-measures
---

# 外量子效率

## 简介

::: wiki-intro
OLED 的外量子效率描述每注入一个电子，器件向外界发出多少个光子。阅读器件数据时，需要同时区分效率峰值和给定亮度下的效率。[^1]
:::

::: wiki-infobox
- 常用缩写：EQE[^1]
- 常用单位：%[^1]
- 比较条件：器件结构与工作亮度[^1]
:::

## 斜线分开的三个数值

在[[lv-2022-bn|Lv 等研究的 BN3 器件]]中，表头只标出了 EQE，表注 d 给出三列的顺序。最大值为 37.6%，100 cd·m⁻² 时为 34.0%，1,000 cd·m⁻² 时为 26.2%。同一行里的发射峰和[[半峰全宽]]则在 4 V 下测量。复用这行数据时，亮度和电压应分别跟随对应的指标。[^1]

## 工作亮度下的保留比例

用 1,000 cd·m⁻² 下的 EQE 除以峰值，BN3 约保留 69.7%（26.2 ÷ 37.6，本页计算）。若把差值写成 11.4，应标为百分点。跨器件的衰减比较见[[oled-rolloff|效率滚降]]。[^1]

::: wiki-related
- [[eqe-ranking-lifetime|峰值效率排名与器件寿命]]
- [[oled-evidence|OLED 发射峰、带宽与效率数据]]
:::

::: wiki-sources
[^1]: [Lv 等，BN1、BN2 与 BN3 的 OLED 数据，电子页 6，Table 3 及表注](../raw/imports/papers/lv-2022-bn.pdf#page=6)。
:::
