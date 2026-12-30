---
page_id: btdmac-host-power.md
title: BTDMAC-XT 在两种主体中的工作 EQE 只差 0.1 个百分点，耗电表现也相近吗？
aliases:
  - 绿光主体与功率效率
keywords:
  - BTDMAC-XT
  - mCBP
  - mCPBC
  - 功率效率
---

# BTDMAC-XT 在两种主体中的工作 EQE 只差 0.1 个百分点，耗电表现也相近吗？

## 简介

::: wiki-intro
工作 EQE 几乎相同时，mCPBC 组的每瓦光通量仍比 mCBP 组高约四分之一。
:::

::: wiki-infobox
- 研究对象：BTDMAC-XT
- 对照内容：绿光主体与功率效率
:::

## 固定器件构型与亮度

构型 I 中 G1 使用非掺杂发光层，G2 和 G3 按质量比 50∶50 混合。工作点统一为 1,000 cd/m²。 数据取自[[liu-2023-btdmac-xt|BTDMAC-XT 低极性敏化的 BN2 绿光器件]]。[^1]

| 器件 | 峰值 EQE（%） | 工作 EQE（%） | 工作功率效率（lm/W） |
|---|---:|---:|---:|
| G1 非掺杂 | 26.7 | 23.2 | 67.4 |
| G2 mCBP | 28.2 | 25.2 | 61.6 |
| G3 mCPBC | 29.3 | 25.3 | 77.6 |

## 把功率换成相同光通量的需求

用相同光通量除以两组功率效率，G3 所需功率约为 G2 的 79%。这个估算假设两者都能在表列工作点输出所需光通量。[^1]

## 结论的适用范围

从 G1 到 G2，工作 EQE 提高但每瓦光通量下降。若要确定差异是否主要由电压引起，应同时核对工作点电压、光谱与出射角分布。

::: wiki-related
- [[power-efficacy|OLED 功率效率]]
- [[angular-eqe|外量子效率的角积分修正]]
:::

::: wiki-sources
[^1]: BTDMAC-XT 低极性敏化的 BN2 绿光器件，[主文电子页 6](../raw/imports/papers/liu-2023-btdmac-xt.pdf#page=6)。
:::
