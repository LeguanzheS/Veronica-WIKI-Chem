---
page_id: acridan-bridge-eqe.md
title: 桥碳从二甲基改为二苯基，绿光器件能在等宽下提高效率吗？
aliases:
  - BN-DMAC 与 BN-DPAC 的器件对照
keywords:
  - BN-DMAC
  - BN-DPAC
  - PL 半峰全宽
  - PL 峰值
  - PLQY
  - EL 半峰全宽
---

# 桥碳从二甲基改为二苯基，绿光器件能在等宽下提高效率吗？

## 简介

::: wiki-intro
两种双吖啶发射体在稀溶液中略有宽度差，做成相同的直接器件后都为 48 nm。
:::

::: wiki-infobox
- 研究对象：BN-DMAC 与 BN-DPAC
- 对照范围：稀甲苯、掺杂膜、直接
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [BN-DMAC](/molecules/LIB-59C6DC104EFF3B8A) |
| 分子与性质 | [BN-DPAC](/molecules/LIB-864286B9A8B6936A) |

## BN-DMAC 和 BN-DPAC 的配对数据

论文见[[jiang-2020-bn-acridan-preprint|BN-DMAC 与 BN-DPAC]]，结构可分别查看BN-DMAC和BN-DPAC。[^1]

甲苯溶液为 10⁻⁵ M、300 K，掺杂膜为 1 wt% mCBP，器件的 20 nm 发光层同样直掺 1 wt%，无额外敏化剂。

| 条件 | 指标 | BN-DMAC | BN-DPAC | 来源 |
|---|---|---:|---:|---|
| 稀甲苯 | PL 半峰全宽（nm） | 29 | 30 | [^2] |
| 稀甲苯 | PL 峰值（nm） | 485 | 490 | [^2] |
| 掺杂膜 | PLQY（%） | 63 | 86 | [^2] |
| 直接 | EL 半峰全宽（nm） | 48 | 48 | [^3] |
| 直接 | EL 峰值（nm） | 502 | 504 | [^3] |
| 直接 | 最大 EQE（%） | 21.1 | 28.2 | [^3] |
| 直接 | 1,000 cd/m² 时 EQE（%） | 12.5 | 19.2 | [^3] |

预印本中的 1 wt% mCBP 膜 PLQY 从 63% 提高到 86%。对应直接器件的峰值 EQE 增加 7.1 个百分点，在 1,000 cd/m² 仍提高 6.7 个百分点。EL 峰仅相差 2 nm。两者的电致带宽都明显大于稀甲苯带宽。

## 红光器件也能等宽提效吗

双硼红光 BCzBN 与 PhBCzBN 直接器件也具有相同 EL 带宽（42 nm），但峰值 EQE 分别为 13.9% 和 18.4%。对照数据见[[wang-2025-phbczbn-red|BCzBN 与 PhBCzBN]]。[^4]

## 证据边界

要区分薄膜环境和器件光学的影响，应先在等厚发光层上测 PL 谱，再与同膜构成的器件做角分辨 EL 对照。仅由 EQE 和膜 PLQY 不能单独解出电荷平衡。

::: wiki-sources
[^1]: BN-DMAC 与 BN-DPAC，[正文电子页 5，Scheme 1](../raw/imports/papers/jiang-2020-bn-acridan-preprint.pdf#page=5)。
[^2]: BN-DMAC 与 BN-DPAC，[正文电子页 10，Table 1 的溶液光谱、掺杂膜动力学及正文 TGA](../raw/imports/papers/jiang-2020-bn-acridan-preprint.pdf#page=10)。
[^3]: BN-DMAC 与 BN-DPAC，[正文电子页 12，Table 2，所有4个单/多浓度 mCBP 器件及亮度 EQE](../raw/imports/papers/jiang-2020-bn-acridan-preprint.pdf#page=12)。
[^4]: BCzBN 与 PhBCzBN，[正文电子页 5，Fig. 2 和 Table 1、直接器件结果](../raw/imports/papers/wang-2025-phbczbn-red.pdf#page=5)。
:::
