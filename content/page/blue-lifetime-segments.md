---
page_id: blue-lifetime-segments.md
title: 同在 420 cd/m² 起测，M-tDABNA 的 LT95 优势能维持到 LT50 吗？
aliases:
  - 蓝光衰减分段对照
keywords:
  - M-tDABNA
  - LT50
  - LT90
  - LT95
---

# 同在 420 cd/m² 起测，M-tDABNA 的 LT95 优势能维持到 LT50 吗？

## 简介

::: wiki-intro
两种非晶对照在最初衰减阶段与后段的顺序发生变化。单晶器件在三个终点都领先，但增益倍数随终点改变。
:::

::: wiki-infobox
- 研究对象：M-tDABNA
- 对照内容：蓝光衰减分段对照
:::

## 保留相同起点和客体比例

发光层均使用 PhAN-NBF 中 2 wt% 的 M-tDABNA，初始亮度均为 420 cd/m²。三列均从测试起点计时。 数据取自[[wang-2026-sc-htu|单晶空穴传输层与 M-tDABNA 蓝光器件的分段寿命]]。[^1]

| 器件 | LT95（h） | LT90（h） | LT50（h） |
|---|---:|---:|---:|
| AF-OLED 底发射 | 1.28 | 3.55 | 50.3 |
| AF-OLED 顶发射 | 2.1 | 3.5 | 13.7 |
| SC-OLED | 42.6 | 104 | 1076 |

## 从九成亮度衰减到一半

底发射对照的这一段约为 46.75 h，顶发射对照为 10.2 h。两者的 LT90 只差 0.05 h，差异主要在之后扩大。单晶器件同一段为 972 h。[^1]

## 结论的适用范围

若只关心亮度轻微变化，可以按 LT95 筛选。若要求长时工作，还应保留曲线尾段，并在相同出光结构下检验传输层的作用。

::: wiki-related
- [[top-emitting-oled|顶发射 OLED]]
- [[hole-transport-layer|空穴传输层]]
:::

::: wiki-sources
[^1]: 单晶空穴传输层与 M-tDABNA 蓝光器件的分段寿命，[主文电子页 5](../raw/imports/papers/wang-2026-sc-htu.pdf#page=5)。
:::
