---
page_id: ase-threshold.md
title: 放大自发辐射阈值
aliases:
  - ASE 阈值
  - Amplified spontaneous emission threshold
keywords:
  - 光泵浦
  - 边缘发光
  - 增益
---

# 放大自发辐射阈值

## 简介

::: wiki-intro
自发辐射在增益介质中传播时可被受激发射放大。测量放大自发辐射阈值时，常追踪泵浦增强过程中输出强度与光谱宽度的变化。[^1]
:::

::: wiki-infobox
- 脉冲泵浦量示例：单位面积泵浦能量 μJ/cm²[^1]
:::

## 相同膜厚与激发条件的对照

[[tang-2024-czbnph-lasing|Tang 等]]在石英上制备 200 nm 的 mCBP 薄膜，使用 337 nm 条形光泵。1 wt% DABNA-2 的阈值为 6.6 μJ/cm²，峰位 486 nm。同浓度 CzBNPh 的阈值为 7.2 μJ/cm²，峰位 508 nm。两组都采集边缘发光。[^1][^2]

## 为什么主体也要写入记录

[[chen-pyrazine-ase|吡嗪系列的光泵实验]]中，图 8 采用 4 wt% 的 mCBP 掺杂膜，图 9 则换用聚苯乙烯考察浓度。合并两幅图会把主体变化混入浓度效应。光泵阈值也不能直接换算成器件的电流密度阈值。[^3][^4]

::: wiki-related
- [[dfb-cavity|分布反馈光腔]]
- [[半峰全宽]]
:::

::: wiki-sources
[^1]: 刚性 CzBNPh 的光泵激光与 OLED 稳定性，[电子页 4，Table 1、Fig. 2 和 ASE 阈值](../raw/imports/papers/tang-2024-czbnph-lasing.pdf#page=4)。
[^2]: 刚性 CzBNPh 的光泵激光与 OLED 稳定性，[电子页 5，Fig. 3、ASE稳定性、DFB阈值与瞬态通道](../raw/imports/papers/tang-2024-czbnph-lasing.pdf#page=5)。
[^3]: 四给体吡嗪的电致发光和放大自发辐射，[电子页 10，图 8，mCBP 薄膜](../raw/imports/papers/chen-pyrazine-ase.pdf#page=10)。
[^4]: 四给体吡嗪的电致发光和放大自发辐射，[电子页 11，图 9，聚苯乙烯和结论段](../raw/imports/papers/chen-pyrazine-ase.pdf#page=11)。
:::
