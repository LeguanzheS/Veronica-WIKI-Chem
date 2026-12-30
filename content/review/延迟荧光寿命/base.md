---
page_id: 延迟荧光寿命.md
title: 延迟荧光寿命
aliases:
  - 延迟荧光衰减寿命
  - Delayed fluorescence lifetime
keywords:
  - 延迟荧光
  - 瞬态光致发光
  - 三重态
index_blocks:
  - mr-measures
---

# 延迟荧光寿命

## 简介

::: wiki-intro
延迟荧光寿命刻画时间分辨发光信号中延迟分量的衰减时间。读取表格时，先分清瞬时与延迟分量，再比较它们的单位和拟合条件。[^1]
:::

::: wiki-infobox
- 常用记号：τd[^1]
- 示例单位：μs[^1]
- 对应信号：延迟荧光分量[^1]
:::

## 两个时间尺度

[[gan-2026-pendulum-bn|BCzBN 掺杂薄膜]]在 1 wt% 时的瞬时荧光寿命为 6.2 ns，延迟荧光寿命为 126 μs。只摘录 6.2 和 126 会漏掉千倍的单位换算。[^1]

## 寿命的倒数能否直接当作速率

同一行 126 μs 的倒数约为 7.94 × 10³ s⁻¹（本页计算），表列的[[反向系间窜越速率]]为 1.2 × 10⁴ s⁻¹。一个来自信号衰减，另一个对应模型中的态间转移。把两者等同之前，需要列出模型假设，检查竞争损失和循环通道。[^1][^2]

::: wiki-related
- [[risc-residence-bottleneck|速率大幅提高后，寿命为何只缩短一部分]]
- [[concentration-rate-paradox|掺杂浓度与衰减加快]]
:::

::: wiki-sources
[^1]: [Gan 等，补充材料电子页 30，Table S5，薄膜的量子产率、寿命与速率及表注](../raw/imports/papers/gan-2026-pendulum-bn-si.pdf#page=30)。
[^2]: [Shizu 与 Kaji，DABNA-1 的计算与实验参照，电子页 3，Table 1 及表注](../raw/imports/papers/shizu-2022.pdf#page=3)。
:::
