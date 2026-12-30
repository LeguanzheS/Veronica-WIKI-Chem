---
page_id: zhao-xsf-tda-35.md
title: Zhao 等 · XSF-TDA 的能隙误差与单分子排序
aliases:
  - Hewang Zhao
  - Spin-Adapted Spin-Flip Tamm-Dancoff Approximation (XSF-TDA) for Singlet-Triplet Gaps in MR-TADF and INVEST Emitters
keywords:
  - XSF-TDA
  - DABNA-1
  - DOBNA
  - MR-TADF-35
---

# Zhao 等 · XSF-TDA 的能隙误差与单分子排序

## 简介

::: wiki-intro
在 MR-TADF-35 上，XSF-TDA(MCOL) 搭配 B3LYP 和 PBE0 的平均绝对误差分别为 0.039 和 0.035 eV。[^1]
:::

::: wiki-infobox
- 作者：Hewang Zhao[^2]
- 原文篇幅：58 页（PDF）[^2]
:::

## 同一分子，改变参照会怎样

表 S13 和 S14 给 DABNA-1 的参照值均为 0.150 eV，两个泛函的预测依次为 0.150 和 0.187 eV。DOBNA 则以 0.180 eV 为参照，预测为 0.177 和 0.216 eV。[^3][^4]

## Wiki 复算

只把 DABNA-1 的参照换成 [[thapa-stoned-parents|Thapa 表 II]] 的 0.20 eV，其余 34 行不变。对每行计算预测与参照之差的绝对值，再求算术平均。

| 参照场景 | B3LYP 单分子误差 | PBE0 单分子误差 | B3LYP 全组 MAE | PBE0 全组 MAE |
| --- | --- | --- | --- | --- |
| 原表 | 0.000 | 0.037 | 0.03886 | 0.03494 |
| 替换一行 | 0.050 | 0.013 | 0.04029 | 0.03426 |

单位均为 eV。单分子上更接近参照的泛函改变，全组仍为 PBE0 误差较低。末位来自已舍入表值的复算。两套参照的温度、介质与取峰方法尚待核对，不能据此认定哪一套有误。参见 [[kunze-delta-uks-35|实验参照重建方法]]。

## 跨文献研究问题

以下专题包含待验证的研究假设，不能视为本文已经证明的结论：

- [[gap-reference-sensitivity|换一组实验参照，能隙预测的优胜者会变吗？]]

[[shimoda-dabna-trir|DABNA-1 瞬态红外研究]] 从振动指纹检查 B3LYP 与 PBE0，提供独立于能隙的几何检验。

::: wiki-sources
[^1]: [电子页 13，表 3 误差统计](../raw/imports/papers/zhao-xsf-tda-35.pdf#page=13)。
[^2]: [出版或预印本记录](https://arxiv.org/abs/2610.29460v1) · [原文首页](../raw/imports/papers/zhao-xsf-tda-35.pdf#page=1)
[^3]: [电子页 47，表 S13 B3LYP](../raw/imports/papers/zhao-xsf-tda-35.pdf#page=47)。
[^4]: [电子页 48，表 S14 PBE0](../raw/imports/papers/zhao-xsf-tda-35.pdf#page=48)。
:::
