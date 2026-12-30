---
page_id: tandem-oled.md
title: 串联 OLED
aliases:
  - 叠层 OLED
  - Tandem OLED
keywords:
  - 发光单元
  - 工作电压
  - 高亮度
---

# 串联 OLED

## 简介

::: wiki-intro
串联 OLED 在同一电流路径上叠置多个发光单元。每个单元都可以贡献光子，整机的电压开销也会随层结构改变。[^1]
:::

::: wiki-infobox
- 计数对象：同一电流路径上的发光单元[^1]
:::

## 相同亮度下比较单元数

[[zeng-mfldicz-tandem|mFLDICz 的单单元与双单元器件]]在 10,000 cd/m² 下的 EQE 分别为 8.7% 和 17.0%，双单元约为单单元的 1.95 倍。此时功率效率从 3.8 降到 2.8 lm/W。[^1]

## 光谱和开启电压要分别读

双单元在 1,000 cd/m² 下发射峰仍为 457 nm，半峰宽为 14 nm。单单元和双单元的 2.7 与 5.2 V 对应 1 cd/m² 的开启点。把三个亮度下的结果拼成一行会产生一个不存在的工作状态。[^1]

::: wiki-related
- [[power-efficacy|OLED 功率效率]]
- [[外量子效率]]
:::

::: wiki-sources
[^1]: mFLDICz 串联器件的外量子效率与功率效率分歧，[原文电子页 4，表 2，单单元和双单元串联器件](../raw/imports/papers/zeng-mfldicz-tandem.pdf#page=4)。
:::
