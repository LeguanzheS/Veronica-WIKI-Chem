---
page_id: gap-reference-sensitivity.md
kind: entry
title: 换一组实验参照，能隙预测的优胜者会变吗？
description: 用 DABNA-1 的两套参照和 35 个分子的配对误差，区分单点敏感性与样本组成效应。
aliases:
- 能隙基准敏感性
keywords:
- XSF-TDA
- DABNA-1
- PBE0
- B3LYP
- ΔEST
legacy_kind: topic
---

# 换一组实验参照，能隙预测的优胜者会变吗？


返回 [[research-discovery|研究专题]]。以下是基于原表的 Wiki 复算。所有能量单位均为 eV。

## 一个参考值可以改变单分子选择

[[thapa-stoned-parents|Thapa 等]] 的[表 II](/moegirl-demo/raw-assets/papers/thapa-stoned-parents.pdf#page=18)给 DABNA-1 的实验参照为 0.20。[[zhao-xsf-tda-35|Zhao 等]] 的[表 S13](/moegirl-demo/raw-assets/papers/zhao-xsf-tda-35.pdf#page=47)和[表 S14](/moegirl-demo/raw-assets/papers/zhao-xsf-tda-35.pdf#page=48)给出 0.150。固定 XSF-TDA(MCOL)/def2-SVP，B3LYP 和 PBE0 分别预测 0.150 和 0.187。

两个预测的中点为 0.1685。参照低于中点时 B3LYP 更近，高于中点时 PBE0 更近。两份文献的取值落在中点两侧。作为对照，两文对 DOBNA 均给出 0.18，不能把 DABNA-1 的差异作为所有分子的统一修正量。

## 哪些分子影响全组排名

逐行取 B3LYP 绝对误差减去 PBE0 绝对误差。按表中三位小数计算，35 行中 23 行 PBE0 更近，12 行 B3LYP 更近。差值合计 0.137，除以 35 得到 PBE0 的平均优势 0.00391。只换 DABNA-1 的参照后，优势增至 0.00603。

| 对 PBE0 优势贡献最大的三行 | B3LYP 绝对误差 | PBE0 绝对误差 | 差值 |
| --- | --- | --- | --- |
| a-3BNOH | 0.098 | 0.041 | 0.057 |
| ADBNA-Me-MesCz | 0.094 | 0.042 | 0.052 |
| QA-2 | 0.069 | 0.020 | 0.049 |

按原始参照，去掉任何一行或两行都不足以改变排名。若同时去掉表中三行，差值合计变为 −0.021，余下 32 行的平均误差反而是 B3LYP 低约 0.00066。这是事后选取极端样本的压力测试，不能用来主张剔除这三个分子。差距也已接近原表舍入尺度。

## 下一步怎样验证

先按 [[kunze-delta-uks-35|Kunze 等]] 的[光谱配对思路](/moegirl-demo/raw-assets/papers/kunze-delta-uks-35.pdf#page=4)，回查两份 DABNA-1 参照各自的温度、介质和光谱取点，暂不合并。再预先按骨架分组，逐组留出并复算。如果同一家族整体留出也会反转排名，筛选新骨架时就需要分别报告家族内误差和跨家族误差。
