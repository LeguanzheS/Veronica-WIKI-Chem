---
page_id: concentration-spectrum-efficiency.md
kind: entry
title: 半峰宽不变，为什么色纯度和高亮度效率还能反向变化？
description: 从六种发光体的浓度对照中，分开考察肩峰、主峰宽度与固定亮度效率。
aliases:
- 浓度与谱形
- 肩峰和高亮度损失
keywords:
- MR-TADF
- 浓度
- 敏化
- 色纯度
- 效率滚降
- 半峰宽
legacy_kind: topic
---

# 半峰宽不变，为什么色纯度和高亮度效率还能反向变化？


## 先看一个容易漏掉的现象

在 [[he-pxzbno-ptzbno-preprint|PXZBNO 敏化红光器件]] 中，终端掺杂量由 1% 增至 2%，约 560 nm 的敏化剂肩峰几乎消失。主峰从 632 移到 637 nm，半峰宽仍为 54 nm。与此同时，10000 cd/m² 下的外量子效率从 21.6% 降到 13.7%。若只按半峰宽筛选，两种条件看起来一样好。若只按峰值效率筛选，又会低估高亮度时的损失。[^red][^table]

**待检验的问题**是，敏化剂残余发光减少后，有多少激发能真正变成了目标波段的光子？现有三篇均为预印本，以下计算只能帮助挑选对照实验。

## 同一材料增加掺杂量后，还保留多少效率

保持率为高掺杂量的峰值 EQE 除以低掺杂量的峰值 EQE。每行只在同一论文、同一分子内计算，不能将 1% 到 2% 与 5% 到 30% 当成相同扰动。

| 发光体 | 掺杂量 | EL 半峰宽变化（nm） | 峰值 EQE 变化（%） | 保持率 |
|---|---|---|---|---|
| BNCz-aDMAC | 5 → 30 wt% | 27 → 30 或 31 | 29.1 → 23.8 | 81.8% |
| BNCz-PaDMAC | 5 → 30 wt% | 40 → 56 | 32.7 → 17.8 | 54.4% |
| tCzBN-PQ | 3 → 10 wt% | 37 → 52 | 30.2 → 21.3 | 70.5% |
| tCzBN-PQCz | 3 → 10 wt% | 34 → 38 | 35.1 → 32.4 | 92.3% |
| PTZBNO | 1 → 2% | 58 → 58 | 34.5 → 31.3 | 90.7% |
| PXZBNO | 1 → 2% | 54 → 54 | 28.1 → 22.5 | 80.1% |

数据来自 [[bncz-admac-conformers-preprint|BNCz 构象对照]]、[[tczbn-pqcz-green-preprint|次级给受体绿光对照]] 和上面的红光研究。BNCz-aDMAC 的高浓度谱宽在摘要和正文相差 1 nm，保留两种读数。[^blue][^blue2][^green][^table]

前两组中，谱宽增加较少的分子也保留了更多峰值效率。红光组的两个分子都没有展宽，却表现出不同的效率损失。把比较点固定在 10000 cd/m²，PTZBNO 的保持率为 21.7 / 27.0 ≈ 80.4%，PXZBNO 为 13.7 / 21.6 ≈ 63.4%。两者差距由峰值下约 10.6 个百分点增至约 17.0 个百分点。原文没有给出这组差值的重复器件误差，尚不能判断显著性。[^table]

## 如何区分两种解释

1. **敏化剂能量更多地转到终端，但终端在高激发密度下损失增加。** 固定主体、敏化剂比例与膜厚，比较两档终端浓度。选择性激发敏化剂，按吸收光子数归一化，同步记录敏化剂衰减和终端发光上升。低通量下若终端绝对光子产额增加，高通量下才下降，支持这一解释。
2. **敏化剂本身被额外淬灭，肩峰变弱却没有带来更多终端光子。** 若低通量下敏化剂寿命缩短，终端上升分量和绝对光子产额均未增加，应优先检查竞争损失。可增加直接激发终端的薄膜对照，检验其自身量子产率是否也下降。

器件端还要同时比较固定电流密度与固定亮度。光谱变化会改变达到相同亮度所需的电流，因而不能把亮度匹配直接当成激子密度匹配。可继续阅读 [[concentration-rate-paradox|浓度与衰减速率]] 和 [[sensitization-spectral-budget|敏化光谱分析]]，或返回 [[research-discovery|研究专题目录]]。

## 来源与计算边界

[^red]: [红光原文第 13 页，肩峰和色度](/moegirl-demo/raw-assets/papers/he-pxzbno-ptzbno-preprint.pdf#page=13)。
[^table]: [红光原文第 14 页，表 2 的峰值和固定亮度数据](/moegirl-demo/raw-assets/papers/he-pxzbno-ptzbno-preprint.pdf#page=14)。
[^blue]: [BNCz 原文第 12 页，浓度系列](/moegirl-demo/raw-assets/papers/bncz-admac-conformers-preprint.pdf#page=12)及[第 13 页，效率变化](/moegirl-demo/raw-assets/papers/bncz-admac-conformers-preprint.pdf#page=13)。
[^blue2]: [BNCz 原文第 2 页，摘要中的谱宽](/moegirl-demo/raw-assets/papers/bncz-admac-conformers-preprint.pdf#page=2)。
[^green]: [绿光原文第 16 页，表 2](/moegirl-demo/raw-assets/papers/tczbn-pqcz-green-preprint.pdf#page=16)。
