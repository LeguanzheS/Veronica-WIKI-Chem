---
page_id: diesing-2024-rolloff.md
title: TADF 器件效率滚降的动力学指标
kind: entry
aliases:
- Diesing 2024
- J90
- roll-off figure of merit
- k_r K_eq
- 10.1038/s41586-024-07149-x
keywords:
- TADF
- MR-TADF
- 效率滚降
- J90
- 动力学
- RISC
description: 区分器件端的 J90、指定亮度 EQE 与由发射体动力学构成的指标。
legacy_kind: paper
---

# TADF 器件效率滚降的动力学指标


Diesing 等分析不同 OLED 的效率滚降，用 J₉₀ 表示 EQE 降至峰值的 90% 时的电流密度，并与 1,000 cd/m² 时的 EQE 一起比较。两个量分别反映电流驱动下的效率保持情况和指定亮度时的效率。[^j90]

## 动力学指标

作者以单线态、三线态的动态平衡为基础提出 kᵣˢKₑq。在近单位光致发光量子产率且磷光贡献可忽略的简化下，公式包含单线态辐射速率、ISC 速率及 RISC 速率。原文 Fig. 4 仍有跨器件离散，作者讨论了其他器件与猝灭因素。[^fom]

## 相关条目

- [[oled-rolloff|由固定亮度 EQE 计算的相对滚降]]
- [[chen-2026-rolloff|将该动力学指标用于含硫／硒分子的研究]]

## 来源信息

[^j90]: Diesing 等，*Nature* 627（2024）。[DOI](https://doi.org/10.1038/s41586-024-07149-x) · [电子页 1／印刷页 747，Fig. 1 与 J₉₀ 定义](/moegirl-demo/raw-assets/papers/diesing-2024-rolloff.pdf#page=1)。
[^fom]: 同文，[电子页 3，式 3 和 Fig. 4 的讨论](/moegirl-demo/raw-assets/papers/diesing-2024-rolloff.pdf#page=3) · [电子页 4，器件差异和猝灭因素](/moegirl-demo/raw-assets/papers/diesing-2024-rolloff.pdf#page=4)。
