---
page_id: gap-reference-sensitivity.md
title: 换一组实验参照，能隙预测的优胜者会变吗？
aliases:
  - 能隙基准敏感性
keywords:
  - XSF-TDA
  - DABNA-1
  - PBE0
  - B3LYP
  - ΔEST
---

# 换一组实验参照，能隙预测的优胜者会变吗？

## 简介

::: wiki-intro
返回 [[research-discovery|研究专题]]。以下是基于原表的 Wiki 复算。所有能量单位均为 eV。
:::

::: wiki-infobox
- 研究对象：单三重态能隙预测
- 对照内容：实验参照与方法排序
:::

## 一个参考值可以改变单分子选择

[[thapa-stoned-parents|Thapa 等]] 的表 II[^1]给 DABNA-1 的实验参照为 0.20。[[zhao-xsf-tda-35|Zhao 等]] 的表 S13[^2]和表 S14[^3]给出 0.150。固定 XSF-TDA(MCOL)/def2-SVP，B3LYP 和 PBE0 分别预测 0.150 和 0.187。

两个预测的中点为 0.1685。参照低于中点时 B3LYP 更近，高于中点时 PBE0 更近。两份文献的取值落在中点两侧。作为对照，两文对 DOBNA 均给出 0.18，不能把 DABNA-1 的差异作为所有分子的统一修正量。

## 哪些分子影响全组排名

逐行取 B3LYP 绝对误差减去 PBE0 绝对误差。按表中三位小数计算，35 行中 23 行 PBE0 更近，12 行 B3LYP 更近。差值合计 0.137，除以 35 得到 PBE0 的平均优势 0.00391。只换 DABNA-1 的参照后，优势增至 0.00603。

| 对 PBE0 优势贡献最大的三行 | B3LYP 绝对误差 | PBE0 绝对误差 | 差值 |
| --- | --- | --- | --- |
| a-3BNOH | 0.098 | 0.041 | 0.057 |
| ADBNA-Me-MesCz | 0.094 | 0.042 | 0.052 |
| QA-2 | 0.069 | 0.020 | 0.049 |

按原始参照，去掉任何一行或两行都不足以改变排名。若同时去掉表中三行，差值合计变为 −0.021，余下 32 行的平均误差反而是 B3LYP 低约 0.00066。这是事后选取极端样本的压力测试，不能用来主张剔除这三个分子。差距也已接近原表舍入尺度。

## 更换预测目标后重新排序

[[stgabs27-ems-emission|STGABS27-EMS]]的发射能基准显示，适合能隙误差抵消的交换比例未必适用于发射能。可在重叠样本内固定构象和溶剂，对两个目标分别排序。

## 移除实验参照后仍有多大分歧

[[molecules-1006-vertical-gap|三种方法的垂直能隙]]在 2CzPN、DABNA-1 和 TABNA 上的极差依次为 0.03、0.47 和 0.40 eV。改变实验参照可改变误差排序，但无法消除同一分子的计算差异。可先按方法离散度分层，再分析参照敏感性。

## 下一步怎样验证

先按 [[kunze-delta-uks-35|Kunze 等]] 的光谱配对思路[^4]，回查两份 DABNA-1 参照各自的温度、介质和光谱取点，暂不合并。再预先按骨架分组，逐组留出并复算。如果同一家族整体留出也会反转排名，筛选新骨架时就需要分别报告家族内误差和跨家族误差。

::: wiki-sources
[^1]: Thapa 等 · STONED 虚拟筛选的母体校准，[表 II](../raw/imports/papers/thapa-stoned-parents.pdf#page=18)，电子页 18。
[^2]: Zhao 等 · XSF-TDA 的能隙误差与单分子排序，[表 S13](../raw/imports/papers/zhao-xsf-tda-35.pdf#page=47)，电子页 47。
[^3]: Zhao 等 · XSF-TDA 的能隙误差与单分子排序，[表 S14](../raw/imports/papers/zhao-xsf-tda-35.pdf#page=48)，电子页 48。
[^4]: Kunze 等 · 35 个 MR 发光体的 ΔUKS 能隙基准，[光谱配对思路](../raw/imports/papers/kunze-delta-uks-35.pdf#page=4)，电子页 4。
:::
