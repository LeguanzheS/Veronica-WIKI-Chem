---
page_id: dt-bon-high-loading.md
title: 1 wt% 下只差 1 nm 的 DT-BON，为什么值得再做 20 wt% 浓膜？
aliases:
  - DT-BON2 与 DT-BON1 的光物理对照
keywords:
  - DT-BON2
  - DT-BON1
  - PL 半峰全宽
  - PL 峰值
  - PLQY
---

# 1 wt% 下只差 1 nm 的 DT-BON，为什么值得再做 20 wt% 浓膜？

## 简介

::: wiki-intro
低掺量下两种连接异构体谱宽接近。到高掺量时，一种展宽 17 nm，另一种仅展宽 1 nm。
:::

::: wiki-infobox
- 研究对象：DT-BON2 与 DT-BON1
- 对照范围：甲苯、1%膜、5%膜、20%膜
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [DT-BON2](/molecules/FIG-C3780829926E9B92) |
| 分子与性质 | [DT-BON1](/molecules/FIG-ED870D046AD4CDBC) |

## DT-BON2 和 DT-BON1 的配对数据

论文见[[tang-2026-helical-dt-bon|DT-BON2 与 DT-BON1]]，结构可分别查看DT-BON2和DT-BON1。[^1]

薄膜主体均为 PhCzBCz，百分比为发射体质量分数。另列稀甲苯发射光谱，便于分辨溶液和浓膜的差距。

| 条件 | 指标 | DT-BON2 | DT-BON1 | 来源 |
|---|---|---:|---:|---|
| 甲苯 | PL 半峰全宽（nm） | 21 | 20 | [^2] |
| 甲苯 | PL 峰值（nm） | 476 | 479 | [^2] |
| 1%膜 | PL 半峰全宽（nm） | 24 | 23 | [^3] |
| 5%膜 | PLQY（%） | 96 | 99 | [^3] |
| 20%膜 | PL 半峰全宽（nm） | 41 | 24 | [^3] |
| 20%膜 | PLQY（%） | 75 | >90 | [^3] |

两种分子保留 DMIC 和 TRZ，改变闭环位置。PhCzBCz 中 1 wt% 时的 24／23 nm 在 20 wt% 时变为 41／24 nm。20 wt% 时后者的量子产率超过 90%，因此相对前者的优势超过 15 个百分点，不能把这个下限当成精确差值。

## 从薄膜稳定性到器件验证

另一组 2M-BN 在 1、5、10 wt% 器件中的 EL 半峰宽均为 22 nm。它提供了浓度稳定性的器件例子，但薄膜 PL 与器件 EL 要分列。对照数据见[[li-2026-methyl-bn|1M-BN 与 2M-BN（MePAB）]]。[^4]

## 证据边界

可先补测中间浓度的低能侧肩峰与时间分辨谱，检查展宽是连续位移还是出现新的辐射分量。现有端点不足以确定聚集起始浓度。

::: wiki-sources
[^1]: DT-BON2 与 DT-BON1，[正文电子页 4，Figure 1a, DT-BON2 versus DT-BON1 complete structures; e3 molecular architecture paragraph states 2,3 versus 3,4 fusion](../raw/imports/papers/tang-2026-helical-dt-bon.pdf#page=4)。
[^2]: DT-BON2 与 DT-BON1，[正文电子页 7，Table 1，甲苯溶液谱和 PLQY 分数；脱氧条件见电子页 6](../raw/imports/papers/tang-2026-helical-dt-bon.pdf#page=7)。
[^3]: DT-BON2 与 DT-BON1，[正文电子页 7，正文列 1 与 20 wt% 带宽、部分峰位、5 与 20 wt% PLQY](../raw/imports/papers/tang-2026-helical-dt-bon.pdf#page=7)。
[^4]: 1M-BN 与 2M-BN（MePAB），[正文电子页 8，Table 2，四材料 20 种浓度器件；正文层厚](../raw/imports/papers/li-2026-methyl-bn.pdf#page=8)。
:::
