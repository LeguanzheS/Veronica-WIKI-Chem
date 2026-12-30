---
page_id: czbn-shielding-window.md
title: 甲苯里同为 24 nm 的两种 CzBN，做成高掺量膜还能一样窄吗？
aliases:
  - CzBN 位阻保护与高掺量膜
keywords:
  - MesCzBN
  - tCzBN
  - 空间位阻
  - 浓度展宽
---

# 甲苯里同为 24 nm 的两种 CzBN，做成高掺量膜还能一样窄吗？

## 简介

::: wiki-intro
把稀溶液的谱宽、浓膜的谱宽和三元膜的量子产率分开比较，可以看出外围保护在哪一步产生明显差异。
:::

::: wiki-infobox
- 研究对象：CzBN 的叔丁基、均三甲苯基和苯基衍生物
- 对照内容：同一骨架在不同材料环境中的谱宽
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [CzBN-tBu](/molecules/LIB-A291A632D42DD0F0) |
| 分子与性质 | [CzBN-Ph](/molecules/LIB-FFB1F6859CDEB075) |

## 差距从稀溶液到高掺量膜扩大

[[sagae-2025-mes-czbn|Sagae 等]]以 10⁻⁵ M 甲苯为起点，在 mCBP 中比较三种发射体。表中最后一列为两个环境的半峰宽之差，同时含有介质和浓度变化。[^1][^2]

| 结构 | 甲苯半峰宽 | 25 wt% 二元膜半峰宽 | 增量 |
|---|---:|---:|---:|
| CzBN | 25 nm | 68 nm | 43 nm |
| tCzBN | 24 nm | 51 nm | 27 nm |
| MesCzBN | 24 nm | 37 nm | 13 nm |

MesCzBN 和 tCzBN 在甲苯中同宽，到了 25 wt% 膜中相差 14 nm。作者的空间模型显示 Mes 邻位甲基遮蔽稠合平面的两侧。另一组实验在 3 wt% 终端、10 wt% 5CzBN 三元膜中测得两者 PLQY 分别为 100% 和 87%。这两个数只适用于三元配方。[^3][^1]

## 改用普通苯基会怎样

[[tsagaantsooj-2025-czbn-lasing|Tsagaantsooj 等]]在同一 mCBP 主体中将掺量从 0.6 提至 6 wt%，四叔丁基 CzBN-tBu 的半峰宽从 27.6 增至 32.9 nm，四苯基 CzBN-Ph 则从 32.3 增至 72.7 nm。外围有苯环这一条信息不足以预测浓膜谱宽。[^4]

要判断邻位甲基的贡献，可将苯基与 Mes 衍生物放到同一批膜中按相同摩尔分数测量，同时记录膜厚和形貌。两文的最高质量分数不同，不能用 6 wt% 和 25 wt% 两个端点直接计算保护倍数。另见[[concentration-quenching|浓度猝灭]]。

::: wiki-sources
[^1]: MesCzBN 的外围位阻、水平取向与 5CzBN 超荧光器件，[电子页 4，Table 1、表注及 §2.3](../raw/imports/papers/sagae-2025-mes-czbn.pdf#page=4)。
[^2]: MesCzBN 的外围位阻、水平取向与 5CzBN 超荧光器件，[电子页 5，Fig. 3 角分辨 PL、对照器件、层序续录](../raw/imports/papers/sagae-2025-mes-czbn.pdf#page=5)。
[^3]: MesCzBN 的外围位阻、水平取向与 5CzBN 超荧光器件，[电子页 3，Fig. 2、计算及制备概述](../raw/imports/papers/sagae-2025-mes-czbn.pdf#page=3)。
[^4]: CzBN 外围叔丁基、苯基与有机激光，补充资料，[电子页 13，Table S1，溶液及膜的浓度序列和ASE](../raw/imports/papers/tsagaantsooj-2025-czbn-lasing-si.pdf#page=13)。
:::
