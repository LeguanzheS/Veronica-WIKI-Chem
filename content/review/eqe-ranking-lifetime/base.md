---
page_id: eqe-ranking-lifetime.md
kind: entry
title: 峰值效率排名何时反转，低滚降能预测寿命吗？
description: 复算三组器件在指定亮度下的效率差，并用一组寿命数据检查低滚降的预测边界。
aliases:
- 效率排序反转
- 低滚降与寿命
keywords:
- EQE
- LT90
- 亮度
- 效率滚降
- 敏化
legacy_kind: topic
---

# 峰值效率排名何时反转，低滚降能预测寿命吗？


从 [[research-discovery|研究专题]] 进入。与 [[narrowband-working-brightness|窄带蓝光工作亮度]] 并读时，可以把筛选分为两个问题。先问换一个亮度是否会改选另一种器件，再问选中的器件能保持多久。

## 同一系列内，哪些候选会被峰值筛选漏掉？

每行按峰值较高者 A、较低者 B 排列。差值为 A 减 B，单位为百分点。峰值各取自身最大值，后两列才是相同亮度下的比较。[^red][^yellow][^dmi]

|系列 A / B|峰值差|100 cd/m² 差|1,000 cd/m² 差|
|---|---:|---:|---:|
|[[tian-sensitized-rgb-thesis|红光 DBP 器件 1 / 5]]|+3.7|−3.0|−1.9|
|[[yang-2023-bndip|BNIP-tBuDPAC / BNDIP]]|+5.3|+3.6|−2.2|
|[[gong-dmi-thesis|DMACDMI / TCzDMI]]|+6.6|+0.5|+0.3|

红光器件 5 在 100 cd/m² 已领先，但两者 CIE 从（0.67，0.33）变为（0.63，0.35）。若要求前者的色坐标，后者未必可替代。第二组在 100 cd/m² 仍由 BNIP-tBuDPAC 领先，到 1,000 cd/m² 时其 EQE 为 23.3%，低于 BNDIP 的 25.5%。第三组在两个指定亮度下都保持原排序。没有连续曲线和误差范围，不能据此给出精确交叉点或断定小差异显著。[^red][^yellow][^dmi]

[[hu-bnip-thesis|胡凤平学位论文]] 的 BNIP-tBuDPAC 与期刊表中三个数值一致，只作为数据核对来源。[^hu]

## 从亮度扫描到持续点亮，预测在哪一步失效？

[[liang-thqbn-thesis|梁凯淳论文]] 中器件 5 和 6 在 1,000 cd/m² 下分别保留峰值的 4.49/4.56 ≈ 98.5% 和 5.16/5.27 ≈ 97.9%。以相同亮度起测，LT90 却分别为 0.3 h 和 101 h。仅按保持率筛选会优先选中寿命更短的器件。[^life]

## 下一步怎样检验？

一个可检验的假设是，达到指定亮度所需的电流密度可以解释一部分寿命差异。两个器件的发射峰分别为 465 和 491 nm，相同光度亮度下的光子输出和电流应分别核查。先从原始曲线提取初始电流密度，再补做同电流密度和同初始亮度两组老化实验。若同电流下寿命差仍然很大，就需要继续检查材料降解和界面变化。现有表格无法确定原因。[^life]

## 来源与计算边界

[^red]: [田杨，表 4.5](/moegirl-demo/raw-assets/papers/tian-sensitized-rgb-thesis.pdf#page=109)，器件 1 与 5。
[^yellow]: [Yang 等，Table 4](/moegirl-demo/raw-assets/papers/yang-2023-bndip.pdf#page=7)，同表两行。
[^hu]: [胡凤平，表 4-3](/moegirl-demo/raw-assets/papers/hu-bnip-thesis.pdf#page=78)，蒸镀器件。
[^dmi]: [巩旭，表 7-6](/moegirl-demo/raw-assets/papers/gong-dmi-thesis.pdf#page=141)，原表 B 减 A。
[^life]: [梁凯淳，表 3-6](/moegirl-demo/raw-assets/papers/liang-thqbn-thesis.pdf#page=59)，保持率由表列 EQE 计算。
