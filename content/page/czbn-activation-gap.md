---
page_id: czbn-activation-gap.md
title: CzBN 的反斯托克斯活化能可以直接填作单三重态能隙吗？
aliases:
  - CzBN 强度拟合与能隙区别
keywords:
  - CzBN
  - 反斯托克斯发光
  - 活化能
  - ΔEST
  - 气氛
---

# CzBN 的反斯托克斯活化能可以直接填作单三重态能隙吗？

## 简介

::: wiki-intro
同一结构名称下可以出现多种以 eV 表示的结果。保留被拟合的信号、气氛与理论方法，才能区分这些数值。
:::

::: wiki-infobox
- 研究对象：CzBN 和 DABNA-2 的能量参数
- 对照内容：反斯托克斯强度拟合、低温光谱和理论计算
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [CzBN](/molecules/LIB-49CB5AE7835A521F) |

## 在相同信号上先换气氛

[[kohata-2023-anti-stokes|Kohata 等]]通过激发强度和温度依赖研究反斯托克斯发光。以下活化能来自发光强度拟合，差值按氮气饱和减充空气计算。[^1][^2]

| 分子 | 氮气饱和 | 充空气 | 差值 |
|---|---:|---:|---:|
| DABNA-2 | 0.105 eV | 0.087 eV | 18 meV |
| CzBN | 0.112 eV | 0.089 eV | 23 meV |

氮气下两种材料相差 7 meV，充空气后相差 2 meV。单独改变气氛带来的拟合值变化超过这组材料间差距。氧会影响延迟荧光对总信号的贡献，因而无法把强度拟合值的下降直接解释为能级间距缩小。

## 再看另一篇中同名材料的能隙

[[tsagaantsooj-2025-czbn-lasing|Tsagaantsooj 等]]对 CzBN 报告的低温光谱 ΔE_ST 为 0.15 eV，补充资料中 STEOM-DLPNO-CCSD／def2-TZVP 的计算值为 0.20 eV。先按 Fig. 1 核对分子结构，再分别保留 77 K 光谱和计算方法。[^3][^4]

若将 0.112、0.089、0.15 和 0.20 eV 一并平均，会丢掉各自的物理定义。对照时应分别建立反斯托克斯强度拟合、实验能隙和计算能隙三列。检验反向系间窜越的热激活过程，还需对应速率随温度变化的数据，参见[[反向系间窜越速率|反向系间窜越速率]]。

::: wiki-sources
[^1]: DABNA-2 等的反斯托克斯发光与氧气对照，[原文电子页 3](../raw/imports/papers/kohata-2023-anti-stokes.pdf#page=3)。
[^2]: DABNA-2 等的反斯托克斯发光与氧气对照，[原文电子页 4，Figure 3](../raw/imports/papers/kohata-2023-anti-stokes.pdf#page=4)。
[^3]: CzBN 外围叔丁基、苯基与有机激光，[电子页 3，Fig. 1、Table 1](../raw/imports/papers/tsagaantsooj-2025-czbn-lasing.pdf#page=3)。
[^4]: CzBN 外围叔丁基、苯基与有机激光，补充资料，[电子页 5，Figs. S1–S2，低温实测与计算](../raw/imports/papers/tsagaantsooj-2025-czbn-lasing-si.pdf#page=5)。
:::
