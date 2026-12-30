---
page_id: dabna-risc.md
title: DABNA-1 的 RISC 路径
kind: entry
aliases:
- 反向系间窜越
- 反向系间交叉
- RISC
- EOM-CCSD
- T2 介导
keywords:
- DABNA-1
- EOM-CCSD
- RISC
- 激发态动力学
- 内转换
description: 从激发态能量到速率模型，追踪 T₂ 介导的反向系间窜越。
legacy_kind: method
---

# DABNA-1 的 RISC 路径


在 [[shizu-2022|Shizu 与 Kaji 的计算]]中，[[dabna|DABNA-1]] 的反向系间窜越（RISC）涉及两个连续步骤。先从 T₁ 经内转换到 T₂，再由 T₂ 回到 S₁。计算将 T₁→T₂ 视为这条路径的速率决定步骤。[^mechanism]

## 从态能量到衰减曲线

1. 用 TPSSh/6-31+G(d) 优化基态结构，以 TD-TPSSh/6-31+G(d) 优化 S₁、T₁ 与 T₂ 结构。
2. 用 EOM-CCSD/6-31G 波函数计算激发能和耦合等量，结合费米黄金规则和相应表达式计算跃迁速率。
3. 将速率代入布居动力学方程，得到瞬态 PL 衰减，再比较总 PLQY、延迟寿命及速率。[^method][^mechanism]

## 复现需要的材料

正文提供软件、方法和主要条件。原文指向补充材料中的 Q-Chem 输入示例、动力学方程以及作者可提供的 Fig. 2 代码。若要复算，可按「几何输入 → 激发态及耦合输出 → 速率表 → 衰减曲线」登记文件，并记录修正前后使用的能差。[^method][^access]

## 相关条目

- [[dabna-data#动力学速率|原始计算、修正计算与实验参照]]

## 来源信息

[^mechanism]: Shizu 与 Kaji（2022），[电子页 3，Table 1 和速率讨论](/moegirl-demo/raw-assets/papers/shizu-2022.pdf#page=3) · [电子页 4，Fig. 2 与速率修正段](/moegirl-demo/raw-assets/papers/shizu-2022.pdf#page=4)。
[^method]: 同文，[电子页 4，Methods 和动力学方程讨论](/moegirl-demo/raw-assets/papers/shizu-2022.pdf#page=4)。
[^access]: 同文，[电子页 5，Data availability / Code availability](/moegirl-demo/raw-assets/papers/shizu-2022.pdf#page=5)。
