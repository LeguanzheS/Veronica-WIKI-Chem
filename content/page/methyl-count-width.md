---
page_id: methyl-count-width.md
title: 甲基总数相同，重新分配邻位甲基能稳住深蓝带宽吗？
aliases:
  - 1M-BN 与 2M-BN（MePAB） 的器件对照
keywords:
  - 1M-BN
  - 2M-BN（MePAB）
  - 最大 EQE
  - EL 半峰全宽
---

# 甲基总数相同，重新分配邻位甲基能稳住深蓝带宽吗？

## 简介

::: wiki-intro
六个甲基在不同芳环上的分配，决定了一组器件在三档掺量下能否维持 22 nm 的 EL 半峰宽。
:::

::: wiki-infobox
- 研究对象：1M-BN 与 2M-BN（MePAB）
- 对照范围：1%、5%、10%
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [1M-BN](/molecules/FIG-5955742E1CB62FE1) |
| 分子与性质 | [2M-BN（MePAB）](/molecules/LIB-1B6BA3DC6A8F4A8E) |

## 1M-BN 和 2M-BN（MePAB） 的配对数据

论文见[[li-2026-methyl-bn|1M-BN 与 2M-BN（MePAB）]]，结构可分别查看1M-BN和2M-BN（MePAB）。[^1]

mCBP 中直接掺入发射体，真空蒸镀发光层厚 30 nm。百分比为掺量，半峰宽取 1,000 cd/m²，峰值 EQE 另列。

| 条件 | 指标 | 1M-BN | 2M-BN（MePAB） | 来源 |
|---|---|---:|---:|---|
| 1% | 最大 EQE（%） | 13.3 | 24.0 | [^2] |
| 1% | EL 半峰全宽（nm） | 31 | 22 | [^2] |
| 5% | 最大 EQE（%） | 10.8 | 26.9 | [^2] |
| 5% | EL 半峰全宽（nm） | 30 | 22 | [^2] |
| 10% | 最大 EQE（%） | 18.3 | 26.5 | [^2] |
| 10% | EL 半峰全宽（nm） | 33 | 22 | [^2] |

1M-BN 的六个芳环各带一个邻位甲基，2M-BN 则将甲基集中到三个苯环的双邻位。按 1、5、10 wt% 顺序，后者相对前者分别收窄 9、8、11 nm。峰值效率的差距在 5 wt% 最大，达到 16.1 个百分点。

## 检验另一种稳定蓝光骨架

另一种无硼深蓝材料 tBisICz-PhCz 在 1、3、15 wt% 下的 EL 半峰宽为 20、19、19 nm。该组取 100 cd/m²，不能与本组 1,000 cd/m² 的带宽直接排名。对照数据见[[kang-2023-tbisicz-color-stability|tBisICz-DPA 与 tBisICz-PhCz]]。[^3][^4]

## 证据边界

两组都提示可先用跨浓度的宽度波动筛选稳定发射体。为检验邻位限制转动的解释，需要同一基质下的温变光谱和构型分布。

::: wiki-sources
[^1]: 1M-BN 与 2M-BN（MePAB），[正文电子页 4，Figure 2 full experimental structures; SI S5 Scheme S1](../raw/imports/papers/li-2026-methyl-bn.pdf#page=4)。
[^2]: 1M-BN 与 2M-BN（MePAB），[正文电子页 8，Table 2，四材料 20 种浓度器件；正文层厚](../raw/imports/papers/li-2026-methyl-bn.pdf#page=8)。
[^3]: tBisICz-DPA 与 tBisICz-PhCz，[正文电子页 6，Table 3、Figure 6，深蓝OLED掺杂浓度系列和tBisICz对照](../raw/imports/papers/kang-2023-tbisicz-color-stability.pdf#page=6)。
[^4]: tBisICz-DPA 与 tBisICz-PhCz，[补充资料电子页 42，Table S3，15 wt%器件](../raw/imports/papers/kang-2023-tbisicz-color-stability-si.pdf#page=42)。
:::
