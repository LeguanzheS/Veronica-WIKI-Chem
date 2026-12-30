---
page_id: tbe-whitepoint.md
title: 为同一白点选择蓝光驱动时，TBE02 能同时延长 LT95 和 LT50 吗？
aliases:
  - 白点驱动与 TBE 寿命
keywords:
  - PtON-TBBI
  - TBE02
  - 白点
  - 顶发射
---

# 为同一白点选择蓝光驱动时，TBE02 能同时延长 LT95 和 LT50 吗？

## 简介

::: wiki-intro
相对无终端器件，TBE02 的 LT95 稍短，LT50 却更长。不同蓝色色度对应的起始亮度也不同。
:::

::: wiki-infobox
- 研究对象：PtON-TBBI
- 对照内容：白点驱动与 TBE 寿命
:::

## 先保留亮度差异

顶发射器件固定 13 wt% PtON-TBBI，D3 和 D4 各有 1 wt% 终端，按目标白点及蓝光色度选择驱动。寿命采用 Table 3 的三样品平均。 数据取自[[kim-2022-tbe-phosphor-sensitized|TBE01/02、PtON-TBBI 磷光敏化与深蓝 OLED 寿命]]。[^1]

| 器件 | 起始亮度（cd/m²） | LT95（h） | LT50（h） |
|---|---:|---:|---:|
| D1 无终端 | 1527 | 35.8 | 547 |
| D3 TBE01 | 1399 | 16.3 | 290.6 |
| D4 TBE02 | 1260 | 33.3 | 681.5 |

## 早期衰减和后续衰减分开算

D4 比 D1 早 2.5 h 到达 95% 亮度，却晚 134.5 h 到达半亮度。D1 的正文另写 547.8 h，改用该值也不改变两种终点的排序。[^1]

## 结论的适用范围

这项比较适用于给定白点目标下的驱动方案。若要检验终端对老化速率的影响，还应补充同初始亮度及同电流密度的两套曲线。

::: wiki-related
- [[blue-lifetime-segments|同在 420 cd/m² 起测，M-tDABNA 的 LT95 优势能维持到 LT50 吗？]]
- [[color-coordinates|CIE 色度坐标]]
:::

::: wiki-sources
[^1]: TBE01/02、PtON-TBBI 磷光敏化与深蓝 OLED 寿命，[主文电子页 6](../raw/imports/papers/kim-2022-tbe-phosphor-sensitized.pdf#page=6)。
:::
