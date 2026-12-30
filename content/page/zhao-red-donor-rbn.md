---
page_id: zhao-red-donor-rbn.md
title: Zhao 等 · 六种 R-BN 给体的红光带宽预测
aliases:
  - Xin Zhao
  - 'Mechanisms for Narrowband Red Multiple-Resonance Thermally Activated Delayed Fluorescence Molecules via Donor Engineering Strategy: A Theoretical Perspective'
keywords:
  - PXZ-R-BN
  - BCz-R-BN
  - PTZ-R-BN
  - CzMe-R-BN
  - B2PLYP
---

# Zhao 等 · 六种 R-BN 给体的红光带宽预测

## 简介

::: wiki-intro
六种结构中，CzMe-R-BN 的模拟半峰宽最小（26.3 nm），PTZ-R-BN 的 B2PLYP 能隙最小（0.20 eV）。两项指标选择了不同的给体。[^1][^2]
:::

::: wiki-infobox
- 作者：Xin Zhao[^3]
- 原文篇幅：41 页（PDF）[^3]
:::

## 两个已报道分子能否校准四个设计分子

[[hua-2024-pxz-r-bn|Hua 等的甲苯实验]] 给 PXZ-R-BN 和 BCz-R-BN 的峰位为 688 和 715 nm，半峰宽为 49 和 43 nm。模型预测峰位 658.07 和 678.72 nm，分别偏蓝 29.93 和 36.28 nm。模拟半峰宽 31.9 和 30.4 nm，分别低估 17.1 和 12.6 nm。[^2][^4]

## 用相对差检验给体效应

从 PXZ 换成 BCz，红移方向和变窄方向均保留，但模拟只收窄 1.5 nm，实测收窄 6 nm。另两种设计 PTZ 与 CzMe 只相差 0.4 nm。建议在相同介质和温度验证二者排序。两个校准点不足以建立通用修正量。谱宽来自振动分辨模拟，未作为实测光谱入库。[^5][^2]

## 校准列核查

[理论稿第 8 页](../raw/imports/papers/zhao-red-donor-rbn.pdf#page=8)用 650 和 679 nm 比较 MPW1B95 的发射波长，并据此选择泛函。[参考文献 34](../raw/imports/papers/zhao-red-donor-rbn.pdf#page=24)对应 Hua 等的研究。[原始表 1](../raw/imports/papers/hua-2024-pxz-r-bn.pdf#page=3)中这两个数列在 λabs，甲苯 λFl 则为 688 和 715 nm。

| 分子 | 计算值减原稿参照 | 计算值减甲苯荧光峰 |
| --- | ---: | ---: |
| PXZ-R-BN | +8.07 nm | −29.93 nm |
| BCz-R-BN | −0.28 nm | −36.28 nm |

按两个样本等权复算，平均绝对偏差由 4.175 nm 增至 33.105 nm。这里核实的是数值与列名的对应关系。其他泛函是否更优，仍要用相同观测量和溶剂条件逐项重算。参见 [[linewidth-energy-ranking|带宽排序的单位敏感性]]。

::: wiki-sources
[^1]: [电子页 38，表 1 两种能隙计算](../raw/imports/papers/zhao-red-donor-rbn.pdf#page=38)。
[^2]: [电子页 40，表 3 模拟带宽](../raw/imports/papers/zhao-red-donor-rbn.pdf#page=40)。
[^3]: [原文首页](../raw/imports/papers/zhao-red-donor-rbn.pdf#page=1)
[^4]: [电子页 41，表 4 预测峰位](../raw/imports/papers/zhao-red-donor-rbn.pdf#page=41)。
[^5]: [电子页 15，FCclasses3 光谱计算](../raw/imports/papers/zhao-red-donor-rbn.pdf#page=15)。
:::
