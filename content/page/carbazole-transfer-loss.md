---
page_id: carbazole-transfer-loss.md
title: 薄膜 PLQY 达到 99%，为什么绿光终端的器件效率仍低于对照？
aliases:
  - 2Cz-2tBuCz-BN 与 tBuCz-2PhCz-BN 的器件对照
keywords:
  - 2Cz-2tBuCz-BN
  - tBuCz-2PhCz-BN
  - PL 半峰全宽
  - PL 峰值
  - PLQY
  - k_RISC
---

# 薄膜 PLQY 达到 99%，为什么绿光终端的器件效率仍低于对照？

## 简介

::: wiki-intro
两个咔唑取代发射体的膜量子产率都很高，但动力学、带宽和器件表现指向不同的选择。
:::

::: wiki-infobox
- 研究对象：2Cz-2tBuCz-BN 与 tBuCz-2PhCz-BN
- 对照范围：甲苯、薄膜、器件
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [2Cz-2tBuCz-BN](/molecules/LIB-9524B55D4014EB09) |
| 分子与性质 | [tBuCz-2PhCz-BN](/molecules/LIB-D201213F0867FE40) |

## 2Cz-2tBuCz-BN 和 tBuCz-2PhCz-BN 的配对数据

论文见[[liang-2025-carbazole-ct-preprint|2Cz-2tBuCz-BN 与 tBuCz-2PhCz-BN]]，结构可分别查看2Cz-2tBuCz-BN和tBuCz-2PhCz-BN。[^1]

该预印本使用 10⁻⁵ M 甲苯和 2 wt% PhCzBCz 膜。器件则以 PhCzDPhCz 与 Cz-DP-DBF-TRZ 按 1∶3 混合为主体，2 wt% 终端，发光层 40 nm。

| 条件 | 指标 | 2Cz-2tBuCz-BN | tBuCz-2PhCz-BN | 来源 |
|---|---|---:|---:|---|
| 甲苯 | PL 半峰全宽（nm） | 33 | 35 | [^2] |
| 甲苯 | PL 峰值（nm） | 506 | 528 | [^2] |
| 薄膜 | PL 半峰全宽（nm） | 38 | 44 | [^2] |
| 薄膜 | PL 峰值（nm） | 512 | 538 | [^2] |
| 薄膜 | PLQY（%） | 97 | 99 | [^2] |
| 薄膜 | k_RISC（s⁻¹） | 232000 | 69000 | [^2] |
| 薄膜 | 延迟发光寿命（μs） | 28.3 | 35.3 | [^2] |
| 器件 | 最大 EQE（%） | 23.7 | 21.7 | [^3] |
| 器件 | 1,000 cd/m² 时 EQE（%） | 19.8 | 17.2 | [^3] |

这组预印本样品同时改变核心取代与外围咔唑数。右列分子在薄膜中红移 26 nm、展宽 6 nm，PLQY 高 2 个百分点，模型 k_RISC 却只及左列约 30%。到双主体器件，右列的高亮 EQE 低 2.6 个百分点。

## 换成相同主体的膜与器件

BN-DMAC／BN-DPAC 在 mCBP 中的 PLQY 从 63% 增至 86%，直接器件峰值 EQE 从 21.1% 增至 28.2%，这组则同向变化。对照数据见[[jiang-2020-bn-acridan-preprint|BN-DMAC 与 BN-DPAC]]。[^4][^5]

## 证据边界

第一组的薄膜主体与器件主体不同。下一步应在双主体配方中重测 PLQY 和瞬态，再判断高亮损失是否与激子驻留时间有关。

::: wiki-sources
[^1]: 2Cz-2tBuCz-BN 与 tBuCz-2PhCz-BN，[正文电子页 4，Scheme 1, this work panel; complete structures of 2Cz-2tBuCz-BN and tBuCz-2PhCz-BN](../raw/imports/papers/liang-2025-carbazole-ct-preprint.pdf#page=4)。
[^2]: 2Cz-2tBuCz-BN 与 tBuCz-2PhCz-BN，[正文电子页 6，Figure 1 与 Table 1，甲苯、77 K onset 与 PhCzBCz 掺杂膜数据](../raw/imports/papers/liang-2025-carbazole-ct-preprint.pdf#page=6)。
[^3]: 2Cz-2tBuCz-BN 与 tBuCz-2PhCz-BN，[正文电子页 13，Table 2，四个 2 wt% 双主体器件及独立 Ir-1 敏化行](../raw/imports/papers/liang-2025-carbazole-ct-preprint.pdf#page=13)。
[^4]: BN-DMAC 与 BN-DPAC，[正文电子页 10，Table 1 的溶液光谱、掺杂膜动力学及正文 TGA](../raw/imports/papers/jiang-2020-bn-acridan-preprint.pdf#page=10)。
[^5]: BN-DMAC 与 BN-DPAC，[正文电子页 12，Table 2，所有4个单/多浓度 mCBP 器件及亮度 EQE](../raw/imports/papers/jiang-2020-bn-acridan-preprint.pdf#page=12)。
:::
