---
page_id: decay-components.md
title: 双指数发光衰减
aliases:
  - 双指数拟合
  - Biexponential decay
keywords:
  - 衰减分量
  - 寿命拟合
  - 时间分辨
---

# 双指数发光衰减

## 简介

::: wiki-intro
双指数拟合用两个按不同时间尺度衰减的分量描述光强变化。两个寿命值表示衰减快慢，各分量在特定时刻的光强还取决于其初始振幅。[^1]
:::

::: wiki-infobox
- 报告量：两个时间常数及对应振幅[^1]
:::

## 关灯后 100 ms 还能剩下多少

[[afterglow-2023-deepblue-phb|1-PhB-0.001% 固体样品]]在室温下报告 31 ms 和 199 ms 两个分量。按 exp(−t/τ) 计算，到 100 ms 时各分量相对自身初始值约剩 4.0% 和 60.5%。这两个百分数由拟合寿命换算得到。[^1]

## 为什么不能直接取均值

若快分量初始振幅占绝大多数，较长的寿命也未必带来很亮的余辉。比较总强度需要两个振幅或完整衰减曲线。该样品的 406 nm 峰位取自延迟 1 ms 的光谱，采样延迟不能作为第三个寿命分量。[^1]

::: wiki-related
- [[photoactivation-afterglow|余辉的光活化]]
- [[延迟荧光寿命]]
:::

::: wiki-sources
[^1]: PhB 刚性基质中的深蓝窄带余辉，[原件电子页 2，Fig. 1，激发、延迟和衰减](../raw/imports/papers/afterglow-2023-deepblue-phb.pdf#page=2)。
:::
