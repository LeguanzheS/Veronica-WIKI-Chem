---
page_id: red-wing-sensitization.md
title: 红光骨架只改一侧咔唑，敏化后还保留直接器件的效率差吗？
aliases:
  - BCzBN 与 PhBCzBN 的器件对照
keywords:
  - BCzBN
  - PhBCzBN
  - PL 半峰全宽
  - PL 峰值
  - EL 峰值
  - EL 半峰全宽
---

# 红光骨架只改一侧咔唑，敏化后还保留直接器件的效率差吗？

## 简介

::: wiki-intro
两种双硼红光发射体在直接器件中相差 4.5 个百分点，加入磷光敏化剂后峰值几乎重合。
:::

::: wiki-infobox
- 研究对象：BCzBN 与 PhBCzBN
- 对照范围：稀甲苯、直接、敏化
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [BCzBN](/molecules/LIB-6E03267033AEB085) |
| 分子与性质 | [PhBCzBN](/molecules/LIB-733485FF56AA8E55) |

## BCzBN 和 PhBCzBN 的配对数据

论文见[[wang-2025-phbczbn-red|BCzBN 与 PhBCzBN]]，结构可分别查看BCzBN和PhBCzBN。[^1]

溶液为 300 K、10⁻⁵ M 甲苯。器件采用 DMIC-TRZ 和 1 wt% 发射体，敏化组另加入 20 wt% Ir(mphmq)₂tmd。

| 条件 | 指标 | BCzBN | PhBCzBN | 来源 |
|---|---|---:|---:|---|
| 稀甲苯 | PL 半峰全宽（nm） | 37 | 37 | [^2] |
| 稀甲苯 | PL 峰值（nm） | 631 | 623 | [^2] |
| 直接 | EL 峰值（nm） | 636 | 627 | [^2] |
| 直接 | EL 半峰全宽（nm） | 42 | 42 | [^2] |
| 直接 | 最大 EQE（%） | 13.9 | 18.4 | [^2] |
| 敏化 | EL 峰值（nm） | 636 | 626 | [^3] |
| 敏化 | EL 半峰全宽（nm） | 44 | 44 | [^3] |
| 敏化 | 最大 EQE（%） | 33.8 | 33.6 | [^3] |
| 敏化 | 1,000 cd/m² 时 EQE（%） | 12.5 | 15.4 | [^3] |

BCzBN 的两侧为稠合苯并咔唑，PhBCzBN 把其中一侧换为 3,6-二苯基咔唑。直接器件中后者的峰值 EQE 更高，敏化后前者反超 0.2 个百分点。两种配方中终端的颜色差仍在，且两种终端在各配方内等宽。

## 两种工艺能否保留效率次序

另一组绿光终端在溶液加工和真空沉积中都由 DtCzBN-CNBT2 取得更高峰值。改变器件做法不必然改变分子次序。对照数据见[[chen-2024-dtczbn-cnbt|DtCzBN-CNBT1 与 DtCzBN-CNBT2]]。[^4]

## 证据边界

0.2 个百分点能否分辨需看重复器件的离散度。下一步可固定电流密度，分离敏化剂残余发光和终端发光，检查峰值趋同的来源。

::: wiki-sources
[^1]: BCzBN 与 PhBCzBN，[正文电子页 3，Scheme 1, this work PhBCzBN / BCzBN](../raw/imports/papers/wang-2025-phbczbn-red.pdf#page=3)。
[^2]: BCzBN 与 PhBCzBN，[正文电子页 5，Fig. 2 和 Table 1、直接器件结果](../raw/imports/papers/wang-2025-phbczbn-red.pdf#page=5)。
[^3]: BCzBN 与 PhBCzBN，[正文电子页 7，Table 2，1 wt% 末端器件和滚降正文](../raw/imports/papers/wang-2025-phbczbn-red.pdf#page=7)。
[^4]: DtCzBN-CNBT1 与 DtCzBN-CNBT2，[正文电子页 7，Table 2，两化合物各有 15 wt% 真空沉积和溶液法器件](../raw/imports/papers/chen-2024-dtczbn-cnbt.pdf#page=7)。
:::
