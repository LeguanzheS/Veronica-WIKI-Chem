---
page_id: polymer-ineq.md
title: 共聚物器件的 EQE 写着大于 10.6%，能据此算出精确滚降吗？
aliases:
  - PBN3DPOT97 效率下界
keywords:
  - PBN3DPOT97
  - CzAcSF
  - 电压
  - 溶液加工
---

# 共聚物器件的 EQE 写着大于 10.6%，能据此算出精确滚降吗？

## 简介

::: wiki-intro
下界可以限制滚降的范围，却没有提供唯一的效率值。还要注意表格中电压和效率的最高亮度档并不相同。
:::

::: wiki-infobox
- 研究对象：PBN3DPOT97
- 对照内容：PBN3DPOT97 效率下界
:::

## 先对齐每一档亮度

取 CzAcSF 中 10 wt% PBN3DPOT97 的 30 nm 发光层，峰值 EQE 为 12.7%。空白档只表示本表未将两项读数配在一起。 数据取自[[tian-2025-pbn-dpot-copolymers|Tian 2025 · PBNxDPOTy 非共轭共聚物与溶液 OLED]]。[^1]

| 亮度（cd/m²） | EQE（%） | 驱动电压（V） |
|---|---:|---:|
| 10 | 12.2 | 3.8 |
| 100 | 11.9 | 4.4 |
| 400 | 大于 10.6 | — |
| 500 | — | 5.2 |

## 用不等式限制滚降

若直接采用显示值，则 400 cd/m² 的保持率大于 10.6 ÷ 12.7，约为 83.46% 的下界。原文另报滚降 16.5%，与该下界相容。[^1]

## 结论的适用范围

不能把 5.2 V 与 10.6% 拼成同一工作点。若需估算 400 cd/m² 的能耗，应从电压曲线读取对应值，并保留数字化读图的误差。

::: wiki-related
- [[power-efficacy|OLED 功率效率]]
- [[oled-rolloff|OLED 外量子效率滚降]]
:::

::: wiki-sources
[^1]: Tian 2025 · PBNxDPOTy 非共轭共聚物与溶液 OLED，[主文电子页 5](../raw/imports/papers/tian-2025-pbn-dpot-copolymers.pdf#page=5)。
:::
