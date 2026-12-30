---
page_id: angular-eqe.md
title: 外量子效率的角积分修正
aliases:
  - 角积分 EQE
  - Angular integration of EQE
keywords:
  - 角分布
  - 外量子效率
  - 出光
---

# 外量子效率的角积分修正

## 简介

::: wiki-intro
角积分修正利用器件在不同方向上的发光强度估计总出光。只测一个方向时，换算总光通量会依赖对发光角分布的假设。[^1]
:::

::: wiki-infobox
- 比较基准：同一器件与亮度[^1]
:::

## 一台器件的两套结果

[[lee-2023-dba-dad|DBA-DTMCz 敏化 ν-DABNA 的器件]]给出峰值 EQE 43.9%，角积分后为 42.2%。在 1,000 cd/m² 下，原表值和修正值分别为 37.5% 与 35.9%。括号内外的数值来自同一器件。[^1][^2]

## 怎样计算效率保持率

以工作亮度下 EQE 除以峰值 EQE，原表数据得到 37.5 ÷ 43.9 ≈ 85.4%，修正数据得到 35.9 ÷ 42.2 ≈ 85.1%。把修正后的工作亮度值除以未修正的峰值会得到约 81.8%，多算了一部分滚降。[^2]

::: wiki-related
- [[外量子效率]]
- [[oled-rolloff|OLED 外量子效率滚降]]
:::

::: wiki-sources
[^1]: DBA-DmICz／DBA-DTMCz 敏化 ν-DABNA 的角积分效率，[电子页 6，角积分处理和超荧光谱带](../raw/imports/papers/lee-2023-dba-dad.pdf#page=6)。
[^2]: DBA-DmICz／DBA-DTMCz 敏化 ν-DABNA 的角积分效率，[电子页 7，Table 2，原表及括号内修正 EQE](../raw/imports/papers/lee-2023-dba-dad.pdf#page=7)。
:::
