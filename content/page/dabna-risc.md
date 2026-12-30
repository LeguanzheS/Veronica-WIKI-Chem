---
page_id: dabna-risc.md
title: DABNA-1 的 RISC 路径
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
---

# DABNA-1 的 RISC 路径

## 简介

::: wiki-intro
在 [[shizu-2022|Shizu 与 Kaji 的计算]]中，[[dabna|DABNA-1]] 的反向系间窜越（RISC）涉及两个连续步骤。先从 T₁ 经内转换到 T₂，再由 T₂ 回到 S₁。计算将 T₁→T₂ 视为这条路径的速率决定步骤。[^1]
:::

::: wiki-infobox
- 研究对象：DABNA-1 的激发态[^1]
- 对照内容：不同三重态参与的转化通道
:::

[[shizu-2022-dabna-risc-preprint|Research Square v1 版本导读]] 对照发表版的基组表注与图表。Figure 1 中 240／260 meV 属于不同几何，Table 1 的 240／180 meV 是同一口径的原始／修正计算；单步 T₁→S₁ 与经过 T₂ 的净转换速率各自读取。两版相同结果共用数据表。

## 从态能量到衰减曲线

1. 用 TPSSh/6-31+G(d) 优化基态结构，以 TD-TPSSh/6-31+G(d) 优化 S₁、T₁ 与 T₂ 结构。
2. 用 EOM-CCSD/6-31G 波函数计算激发能和耦合等量，结合费米黄金规则和相应表达式计算跃迁速率。
3. 将速率代入布居动力学方程，得到瞬态 PL 衰减，再比较总 PLQY、延迟寿命及速率。[^2][^1]

## 三态振动共振模型

[[kim-2021-vibronic-resonance|Kim 等]]在半经典动力学模拟中采用 S₁、T₁ 与 T₃，扫描振动频率以检验自旋振动耦合。两种模型各有自己的激发态编号和速率口径。[[dabna-data#动力学速率|动力学数据]]保留能隙和计算条件，可从各行返回原文。

## 复现需要的材料

正文提供软件、方法和主要条件。原文指向补充材料中的 Q-Chem 输入示例、动力学方程以及作者可提供的 Fig. 2 代码。若要复算，可按「几何输入 → 激发态及耦合输出 → 速率表 → 衰减曲线」登记文件，并记录修正前后使用的能差。[^2][^3]

## 速率接近能否辨认中间态

Shizu 与 Kaji 表 1[^4]中修正后的净速率为 1.9 × 10⁴ s⁻¹，Kim 的模型[^5]在指定能隙下给出 1.95 × 10⁴ s⁻¹。数值接近仍不足以判定 T₂ 的实际布居与 T₃ 介导的超交换是否等价。可固定能隙输入，比较温度依赖和中间态瞬态布居。[[shizu-kaji-rate-prediction|日文专题]]回顾 T₂ 路径。[[hagai-risc-extended|Hagai 等]]的斜率拟合[^6]涉及 ν-DABNA，不能把该分子的拟合能隙移给 DABNA-1。

::: wiki-related
- [[dabna-data#动力学速率|原始计算、修正计算与实验参照]]
- [[wu-2021-host-guest|DABNA-1 的不同主体薄膜实验]]
- [[shizu-2024-rate-prediction|同一团队对硫硒取代物的多态布居计算]]
:::

::: wiki-sources
[^1]: Shizu 与 Kaji（2022），[电子页 3，Table 1 和速率讨论](../raw/imports/papers/shizu-2022.pdf#page=3) · [电子页 4，Fig. 2 与速率修正段](../raw/imports/papers/shizu-2022.pdf#page=4)。
[^2]: 同文，[电子页 4，Methods 和动力学方程讨论](../raw/imports/papers/shizu-2022.pdf#page=4)。
[^3]: 同文，[电子页 5，Data availability / Code availability](../raw/imports/papers/shizu-2022.pdf#page=5)。
[^4]: DABNA-1 的激发态动力学计算，[Shizu 与 Kaji 表 1](../raw/imports/papers/shizu-2022.pdf#page=3)，电子页 3。
[^5]: DABNA 的三态振动共振与 RISC，[Kim 的模型](../raw/imports/papers/kim-2021-vibronic-resonance.pdf#page=4)，电子页 4。
[^6]: Hagai 等原始研究｜121 个 MR-TADF 分子的 RISC 速率模型如何检验，[斜率拟合](../raw/imports/papers/hagai-risc-extended.pdf#page=4)，电子页 4。
:::
