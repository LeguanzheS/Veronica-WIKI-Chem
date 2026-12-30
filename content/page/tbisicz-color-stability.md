---
page_id: tbisicz-color-stability.md
title: 无硼深蓝发射体的峰位稳定和效率最优会落在同一掺量吗？
aliases:
  - tBisICz-DPA 与 tBisICz-PhCz 的器件对照
keywords:
  - tBisICz-DPA
  - tBisICz-PhCz
  - EL 峰值
  - EL 半峰全宽
  - 最大 EQE
---

# 无硼深蓝发射体的峰位稳定和效率最优会落在同一掺量吗？

## 简介

::: wiki-intro
tBisICz-PhCz 在三个掺量的峰位跨度只有 2 nm，峰值 EQE 却有 10.7 个百分点的差距。
:::

::: wiki-infobox
- 研究对象：tBisICz-DPA 与 tBisICz-PhCz
- 对照范围：1%、3%、15%
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [tBisICz-DPA](/molecules/LIB-F57EFE82BBA1580A) |
| 分子与性质 | [tBisICz-PhCz](/molecules/LIB-0A54648CCEAE8BAA) |

## tBisICz-DPA 和 tBisICz-PhCz 的配对数据

论文见[[kang-2023-tbisicz-color-stability|tBisICz-DPA 与 tBisICz-PhCz]]，结构可分别查看tBisICz-DPA和tBisICz-PhCz。[^1]

直掺器件采用等质量 mCP 与 TSPO1，发光层 25 nm。峰位和半峰宽取 100 cd/m²，峰值 EQE 单独列出。

| 条件 | 指标 | tBisICz-DPA | tBisICz-PhCz | 来源 |
|---|---|---:|---:|---|
| 1% | EL 峰值（nm） | 448 | 445 | [^2] |
| 1% | EL 半峰全宽（nm） | 28 | 20 | [^2] |
| 1% | 最大 EQE（%） | 20 | 19.7 | [^2] |
| 3% | EL 峰值（nm） | 452 | 446 | [^2] |
| 3% | EL 半峰全宽（nm） | 28 | 19 | [^2] |
| 3% | 最大 EQE（%） | 20.4 | 24.9 | [^2] |
| 15% | EL 峰值（nm） | 455 | 447 | [^3] |
| 15% | EL 半峰全宽（nm） | 30 | 19 | [^3] |
| 15% | 最大 EQE（%） | 12.5 | 14.2 | [^3] |

两侧外接基团分别为二苯胺和 N-苯基咔唑。1 与 15 wt% 两个端点间，DPA 衍生物的 EL 红移 7 nm，PhCz 衍生物只移 2 nm。后者的半峰宽稳定在 19–20 nm，但从 3 增至 15 wt% 时，峰值 EQE 从 24.9% 降至 14.2%。

## 薄膜高掺量能提供哪些证据

DT-BON1 的薄膜带宽在 1 与 20 wt% 之间也只改变 1 nm，20 wt% 时 PLQY 仍超过 90%。这里测的是光激发薄膜，不可据此推算高掺量器件 EQE。对照数据见[[tang-2026-helical-dt-bon|DT-BON2 与 DT-BON1]]。[^4]

## 证据边界

应把固定亮度下的主峰、带宽和工作效率分别列为约束。复测时还需记录低能尾和色坐标，以检查主峰稳定是否掩盖杂散发光。

::: wiki-sources
[^1]: tBisICz-DPA 与 tBisICz-PhCz，[正文电子页 2，Figure 1a](../raw/imports/papers/kang-2023-tbisicz-color-stability.pdf#page=2)。
[^2]: tBisICz-DPA 与 tBisICz-PhCz，[正文电子页 6，Table 3、Figure 6，深蓝OLED掺杂浓度系列和tBisICz对照](../raw/imports/papers/kang-2023-tbisicz-color-stability.pdf#page=6)。
[^3]: tBisICz-DPA 与 tBisICz-PhCz，[补充资料电子页 42，Table S3，15 wt%器件](../raw/imports/papers/kang-2023-tbisicz-color-stability-si.pdf#page=42)。
[^4]: DT-BON2 与 DT-BON1，[正文电子页 7，正文列 1 与 20 wt% 带宽、部分峰位、5 与 20 wt% PLQY](../raw/imports/papers/tang-2026-helical-dt-bon.pdf#page=7)。
:::
