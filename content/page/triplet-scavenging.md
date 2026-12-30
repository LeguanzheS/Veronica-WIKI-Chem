---
page_id: triplet-scavenging.md
title: 三重态清除
aliases:
  - Triplet scavenging
  - 三重态清除机制
keywords:
  - 高电流脉冲
  - 三重态密度
  - 净增益
---

# 三重态清除

## 简介

::: wiki-intro
三重态清除通过额外的耗散或转移通道减少目标材料上的三重态积累。评价效果时需要确定减少了哪个组分上的三重态，以及减少发生在哪个时间段。[^1]
:::

::: wiki-infobox
- 核心变量：指定驱动窗口内的三重态布居[^1]
:::

## 模型如何估计清除的作用

[[bickerdike-2026-dabna2-triplet-scavenging|DABNA-2 的微型 OLED 研究]]在各自模拟阈值电流密度的两倍下，得到 mCBP 与 BSBCz 掺杂组的峰值三重态密度约为 1.65 × 10²⁰ 和 1.4 × 10¹⁹ cm⁻³。BSBCz 组在 2.5–30 ns 内分配给清除通道的平均比例为 15.6%。这些量来自模型分解。[^1]

## 实测和模拟怎样分列

实际器件的发光层为 75 nm，研究者测量稳态与脉冲电致发光，未观察到电泵激光。阈值计算将发光层改为 150 nm 并加入反馈腔。比较清除效果时，还要分清相同绝对电流和相同阈值倍数这两种驱动方式。[^2][^3][^4]

::: wiki-related
- [[triplet-fate-crossover|三重态该回收还是清除：是否存在随驱动窗口改变的最优去向？]]
- [[dfb-cavity|分布反馈光腔]]
:::

::: wiki-sources
[^1]: DABNA-2 微 OLED 的三重态清除与电泵阈值模型，[电子页 8，Fig. 7、激子密度](../raw/imports/papers/bickerdike-2026-dabna2-triplet-scavenging.pdf#page=8)、[电子页 9，Fig. 8、清除通道及正净增益](../raw/imports/papers/bickerdike-2026-dabna2-triplet-scavenging.pdf#page=9)。
[^2]: DABNA-2 微 OLED 的三重态清除与电泵阈值模型，[电子页 2，引言、制备描述](../raw/imports/papers/bickerdike-2026-dabna2-triplet-scavenging.pdf#page=2)、[电子页 3，Figs. 1–2](../raw/imports/papers/bickerdike-2026-dabna2-triplet-scavenging.pdf#page=3)。
[^3]: DABNA-2 微 OLED 的三重态清除与电泵阈值模型，[电子页 5，脉冲 J 与辐亮度正文](../raw/imports/papers/bickerdike-2026-dabna2-triplet-scavenging.pdf#page=5)、[电子页 6，Figs. 4–5、脉冲EQE和实测结果界限](../raw/imports/papers/bickerdike-2026-dabna2-triplet-scavenging.pdf#page=6)。
[^4]: DABNA-2 微 OLED 的三重态清除与电泵阈值模型，[电子页 7，Fig. 6、模型阈值及净增益](../raw/imports/papers/bickerdike-2026-dabna2-triplet-scavenging.pdf#page=7)。
:::
