---
page_id: orientation-blue-lifetime.md
title: 平面扩展提高了水平取向，也会延长蓝光器件寿命吗？
aliases:
  - 平面扩展与水平取向的适用边界
keywords:
  - 3QCzBN
  - 水平取向
  - 平面性
  - LT50
---

# 平面扩展提高了水平取向，也会延长蓝光器件寿命吗？

## 简介

::: wiki-intro
同一蓝光系列里，水平偶极比例和高亮效率一起提高，实测寿命却缩短。换到 DiKTa 系列，几何指标对取向的预测也有例外。
:::

::: wiki-infobox
- 研究对象：平面扩展的蓝光骨架与 DiKTa 衍生物
- 对照内容：几何描述、薄膜取向、效率和寿命
:::

## 先固定主体与器件类型

[[xue-2024-3qczbn|Xue 等]]在 2,6-DCzPPy 掺杂膜中测定水平跃迁偶极比例。下表的器件数据来自同一主体的 3 wt% 直接器件，LT50 的初始亮度为 500 cd/m²。[^1]

| 发射体 | 水平比例 | EL 峰／半峰宽 | 峰值 EQE | 1,000 cd/m² EQE | LT50 |
|---|---:|---|---:|---:|---:|
| DPACzBN2 | 73% | 470／29 nm | 21.1% | 11.4% | 10.9 h |
| 3QCzBN | 98% | 476／31 nm | 25.2% | 17.2% | 9.0 h |

扩展后水平比例高 25 个百分点，高亮 EQE 高 5.8 个百分点，LT50 却短了 1.9 h。取向与出光相关，寿命则还取决于工作时的电流和材料稳定性。这个对照不能证明水平取向本身加速了老化。

## 几何外形能否替代薄膜测量

[[dikta-2025-sbf-position-orientation|四种螺二芴修饰的 DiKTa]]中，计算线性和平面性指标最低的 DiKTaSBF 反而表现出最偏水平的跃迁偶极。[[chen-2023-dikta-lc-orientation|DiKTa-LC]] 的各向异性因子 0.28 则测自旋涂纯膜，对应约 72% 水平分量。样品形态和制膜条件限制了这些数字的直接比较。[^2][^3]

要把取向和老化效应分开，可让两种发射体在相同制膜条件下分别接受同亮度与同电流密度的寿命测试，同时记录电压随时间的变化。相关证据口径见[[oled-stability|OLED 运行寿命]]。

::: wiki-sources
[^1]: 3QCzBN 的平面扩展、偶极取向和敏化器件，Zhuixing Xue 等，*Advanced Functional Materials* 34（2024），2409244 · [DOI](https://doi.org/10.1002/adfm.202409244) · [电子页 5，Fig. 4，水平取向](../raw/imports/papers/xue-2024-3qczbn.pdf#page=5) · [电子页 6，Table 2 与直接器件配方](../raw/imports/papers/xue-2024-3qczbn.pdf#page=6) · [电子页 7，直接器件 LT50](../raw/imports/papers/xue-2024-3qczbn.pdf#page=7)。
[^2]: 螺二芴取代位置与 DiKTa 发光偶极取向，[原件电子页 13，Conclusion，取向与几何对照](../raw/imports/papers/dikta-2025-sbf-position-orientation.pdf#page=13)。
[^3]: DiKTa-LC 薄膜的发光偶极取向，[原文电子页 7](../raw/imports/papers/chen-2023-dikta-lc-orientation.pdf#page=7)。
:::
