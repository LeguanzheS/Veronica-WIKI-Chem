---
page_id: 反向系间窜越速率.md
title: 反向系间窜越速率
aliases:
  - kRISC
  - k_RISC
  - 反向系间窜越速率常数
keywords:
  - RISC
  - 激发态动力学
  - 三重态
index_blocks:
  - mr-measures
---

# 反向系间窜越速率

## 简介

::: wiki-intro
反向系间窜越速率常数描述三重态向单重态转移的快慢。对涉及多个激发态的体系，需要区分单步跃迁速率和经过中间态的有效转化速率。[^1]
:::

::: wiki-infobox
- 常用记号：kRISC[^1]
- 常用单位：s⁻¹[^1]
- 需注明：初态、终态与所用模型[^1]
:::

## 指明转移路径

在[[shizu-2022|Shizu 与 Kaji 对 DABNA-1 的计算]]中，修正后的 T₂ → S₁ 单步速率为 2.9 × 10⁸ s⁻¹，经 T₁ → T₂ → S₁ 的有效速率为 1.9 × 10⁴ s⁻¹。前者以已有的 T₂ 布居为起点，后者还涉及 T₁ 到 T₂ 的热激活过程。比较实验和计算时要先匹配路径。[^1]

## 读取倍率

[[gan-2026-pendulum-bn|Gan 等的薄膜数据]]将 kRISC 的单位写成 10⁴ s⁻¹。1 wt% BCzBN 的表格读数 1.2 对应 1.2 × 10⁴ s⁻¹。核对量纲后，还要结合[[延迟荧光寿命]]和[[光致发光量子产率]]判断发光表现。[^2]

::: wiki-related
- [[dabna-risc|DABNA-1 的 RISC 路径]]
- [[risc-residence-bottleneck|速率与三重态驻留时间]]
:::

::: wiki-sources
[^1]: [Shizu 与 Kaji，DABNA-1 的计算与实验参照，电子页 3，Table 1 及表注](../raw/imports/papers/shizu-2022.pdf#page=3)。
[^2]: [Gan 等，补充材料电子页 30，Table S5，薄膜的量子产率、寿命与速率及表注](../raw/imports/papers/gan-2026-pendulum-bn-si.pdf#page=30)。
:::
