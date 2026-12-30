---
page_id: split-eml-baseline.md
title: 把共掺层拆开，蓝光效率增益取决于参照主体吗？
aliases:
  - BNCz-pTPA 层间敏化
keywords:
  - mCBP
  - PPF
  - 共掺
  - 双主体
---

# 把共掺层拆开，蓝光效率增益取决于参照主体吗？

## 简介

::: wiki-intro
三种敏化剂下，双主体分层器件的峰值效率都较高。改用 PPF 共掺作参照后，DMAC-DPS 组的增益缩小得最明显。
:::

::: wiki-infobox
- 研究对象：mCBP
- 对照内容：BNCz-pTPA 层间敏化
:::

## 同一终端的三种配方

固定 1 wt% BNCz-pTPA。共掺发光层厚 20 nm，跨层组由 10 nm 的 mCBP 终端层和 2 nm 的 PPF 敏化层组成。表内均为峰值 EQE（%）。 数据取自[[wang-2024-blue-interlayer-hf|mCBP／PPF 层间敏化的蓝光 OLED]]。[^1]

| 敏化剂与掺量 | mCBP 共掺 | PPF 共掺 | 双主体分层 |
|---|---:|---:|---:|
| TBCz-XT 20 wt% | 29.3 | 29.5 | 35.0 |
| DMAC-DPS 20 wt% | 29.7 | 31.8 | 35.7 |
| PPCzTrz 10 wt% | 32.9 | 33.2 | 38.8 |

## 参照配方改变了多少

DMAC-DPS 组按 mCBP 共掺比较得到 6.0 个百分点，按 PPF 共掺比较只有 3.9 个百分点。TBCz-XT 组两种算法只差 0.2 个百分点。[^1]

## 结论的适用范围

分层同时改变了局部主体和发光层总厚度。若要把增益归给两种材料的空间分离，需要加入总厚度和各组分面密度匹配的共掺对照。

::: wiki-related
- [[functional-spacer|发光层功能间隔层]]
- [[energy-transfer|能量转移、分子内级联与超荧光]]
:::

::: wiki-sources
[^1]: mCBP／PPF 层间敏化的蓝光 OLED，[主文电子页 5](../raw/imports/papers/wang-2024-blue-interlayer-hf.pdf#page=5)。
:::
