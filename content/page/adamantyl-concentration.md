---
page_id: adamantyl-concentration.md
title: 金刚烷基带来的效率优势在什么掺量下消失？
aliases:
  - BN-Ad 与 BN-Ph 的器件对照
keywords:
  - BN-Ad
  - BN-Ph
  - 最大 EQE
  - EL 半峰全宽
---

# 金刚烷基带来的效率优势在什么掺量下消失？

## 简介

::: wiki-intro
同一主体内，低掺量下 BN-Ad 的峰值优势很大。到 12 wt% 时，峰值排序和工作亮度排序给出不同选择。
:::

::: wiki-infobox
- 研究对象：BN-Ad 与 BN-Ph
- 对照范围：2%、4%、12%
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [BN-Ad](/molecules/LIB-9E07D446D1832027) |
| 分子与性质 | [BN-Ph](/molecules/LIB-9E14D7177478F256) |

## BN-Ad 和 BN-Ph 的配对数据

论文见[[qi-2024-bn-ad-preprint|BN-Ad 与 BN-Ph]]，结构可分别查看BN-Ad和BN-Ph。[^1]

预印本 v1 的 Table 2 采用 26DCzPPy 直接器件。百分比为客体质量分数，下表选取三个有工作亮度记录的配方。

| 条件 | 指标 | BN-Ad | BN-Ph | 来源 |
|---|---|---:|---:|---|
| 2% | 最大 EQE（%） | 21.8 | 6.1 | [^2] |
| 2% | 1,000 cd/m² 时 EQE（%） | 12.0 | 2.5 | [^2] |
| 2% | EL 半峰全宽（nm） | 30 | 28 | [^2] |
| 4% | 最大 EQE（%） | 24.8 | 9.8 | [^2] |
| 4% | 1,000 cd/m² 时 EQE（%） | 12.3 | 4.9 | [^2] |
| 12% | 最大 EQE（%） | 19.8 | 21.6 | [^2] |
| 12% | 1,000 cd/m² 时 EQE（%） | 11.3 | 8.4 | [^2] |
| 12% | EL 半峰全宽（nm） | 43 | 38 | [^2] |

预印本比较 BNCz 外围苯环对位的金刚烷基与苯基。2 和 4 wt% 时 BN-Ad 的峰值 EQE 分别高出 15.7 和 15.0 个百分点，12 wt% 时落后 1.8 个百分点。在 12 wt% 和 1,000 cd/m² 下，它仍领先 2.9 个百分点。

## 高亮端也有相反的排序

另一组溶液加工材料在 5 wt% 时，BN-36Cz-BN 的峰值更高，但到 1,000 cd/m² 已由 BN-27Cz-BN 略高。对照数据见[[wang-2023-bn-cz-bn|BN-27Cz-BN 与 BN-36Cz-BN]]。[^3]

## 证据边界

这里能确认若干采样点的排序，不能从端点确定连续交叉浓度。补测中间掺量时需同时保留工作亮度和实际电流密度。

::: wiki-sources
[^1]: BN-Ad 与 BN-Ph，[正文电子页 3，Scheme 1](../raw/imports/papers/qi-2024-bn-ad-preprint.pdf#page=3)。
[^2]: BN-Ad 与 BN-Ph，[正文电子页 9，预印本 Table 2；26DCzPPy 主体见电子页 8，色坐标右缘有裁切](../raw/imports/papers/qi-2024-bn-ad-preprint.pdf#page=9)。
[^3]: BN-27Cz-BN 与 BN-36Cz-BN，[正文电子页 5，Fig. 3、Table 2，溶液加工五个浓度](../raw/imports/papers/wang-2023-bn-cz-bn.pdf#page=5)。
:::
