---
page_id: vdabna-research-map.md
title: ν-DABNA 在主体与敏化体系中的研究脉络
aliases:
  - ν-DABNA 文献脉络
  - v-DABNA 研究对照
keywords:
  - ν-DABNA
  - 主体
  - 敏化剂
  - LT50
  - LT80
  - 跨文献
---

# ν-DABNA 在主体与敏化体系中的研究脉络

## 简介

::: wiki-intro
按同一终端材料组织主体、敏化剂和器件结构的实验，保留各论文寿命口径。
:::

::: wiki-infobox
- 研究对象：ν-DABNA 的研究脉络
- 对照内容：主体、敏化剂与器件条件
:::

## 同一终端材料的三个实验问题

ν-DABNA 在下列研究中均作为蓝光终端发射体，实验改变的变量各不相同。这些结果可以从[ν-DABNA 分子详情](/molecules/WIKI-925B5A2E3FA73387D9DA)出发查阅，跨论文比较时先确认掺量、器件层序和寿命终点。

| 研究 | 固定与改变的条件 | 可直接在该论文内部比较的结果 |
|---|---|---|
| [[jun-2026-vdabna-host-degradation|Jun：主体与降解]] | 2 wt% ν-DABNA，MADN 与 mCBP 两种主体；初始 1,000 cd/m² | 实测 LT50 为 77.7 与 31.5 min；峰值 EQE 为 5.33% 与 13.65%[^1] |
| [[liang-2026-2phbn-sensitizers|Liang：敏化剂选择]] | 2 wt% ν-DABNA，比较无敏化和三种敏化剂；初始 1,000 cd/m² | 实测 LT50 依次为 68.4、41.8、105.0、175.4 h[^2] |
| [[huang-2023-perdeuteration-preprint|Huang：氘代敏化剂]] | 1 wt% ν-DABNA，比较 D-5CzBN 与 D-5tCzBN；初始 1,000 cd/m² | TSF-A／B 实测 LT80 为 398／1,365 h[^3] |

这三项研究共同说明：同一终端可以被放在不同的主体和能量转移网络里。它们没有形成单变量的三论文寿命序列。Jun 的终点是 LT50、单位为分钟；Liang 的终点是 LT50、单位为小时；Huang 的终点是 LT80。上述数值保留原始口径，不给三篇器件做总体寿命排名。

## 值得补齐的对照

目前缺少在同一层序、相同终端掺量与测量亮度下，同时改变主体和敏化剂的正交实验。优先固定 ν-DABNA 批次，选两个主体和两种敏化方案，记录电流密度、角积分 EQE、光谱、温度和同一阈值的实测寿命。若主体改变带来的寿命差在有无敏化时方向一致，再检验三重态布居和主体降解的共同解释；若方向反转，应查载流子平衡和界面分布。每个组合需同批独立器件，才能估计差异的不确定度。

相关：[[sensitizer-aging-dose|敏化剂与老化剂量]] · [[triplet-fate-crossover|三重态回收与清除]] · [[research-discovery|研究专题目录]]。

::: wiki-sources
[^1]: [Jun 2026，电子页 5，Table 2](../raw/imports/papers/jun-2026-vdabna-host-degradation.pdf#page=5)。
[^2]: [Liang 2026，电子页 8，寿命对照](../raw/imports/papers/liang-2026-2phbn-sensitizers.pdf#page=8)。
[^3]: [Huang 2023 预印本，电子页 9，Table 2](../raw/imports/papers/huang-2023-perdeuteration-preprint.pdf#page=9)。
:::
