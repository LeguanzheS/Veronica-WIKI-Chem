---
page_id: lifetime-extrapolation.md
title: OLED 亮度加速寿命外推
aliases:
  - 亮度加速因子
  - 寿命外推
keywords:
  - LT95
  - 初始亮度
  - 恒流老化
---

# OLED 亮度加速寿命外推

## 简介

::: wiki-intro
亮度加速寿命外推利用较高初始亮度下的寿命测试和给定的加速指数，估计同一器件在较低初始亮度下达到相同衰减终点所需的时间。[^1]
:::

::: wiki-infobox
- 寿命终点示例：LT95 表示亮度降至初始值的 95%[^1]
:::

## 怎样从 15 小时得到约 750 小时

[[zhang-2022-pcx|23PCX 敏化 ν-DABNA 器件]]在初始亮度 1,000 cd/m² 下恒流实测 LT95 约 15 h。按文中指数 1.7，将亮度降至 100 cd/m²，寿命乘以 (1,000 ÷ 100) 的 1.7 次方，得到约 752 h，与文中约 750 h 一致。[^1]

## 做横向比较时保留什么

同文 33PCX 器件由约 13 h 外推到约 650 h。两组都用了相同指数，外推保留了两者寿命的相对顺序。把寿命记录用于比较时，要同时标明原始亮度、目标亮度、实测终点和加速指数，避免将模型估计当成一次长时实测。[^1]

::: wiki-related
- [[oled-stability|OLED 运行寿命与降解证据]]
- [[vdabna-research-map|ν-DABNA 在主体与敏化体系中的研究脉络]]
:::

::: wiki-sources
[^1]: 23PCX／33PCX 的直接蓝光和 ν-DABNA 超荧光，[电子页 7，Table 2、超荧光配方、实测和外推寿命](../raw/imports/papers/zhang-2022-pcx.pdf#page=7)。
:::
