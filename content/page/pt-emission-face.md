---
page_id: pt-emission-face.md
title: 同一对深蓝终端换成顶发射，哪一种的 LT50 更长？
aliases:
  - PtON7-dtb 器件的出光方向
keywords:
  - PtON7-dtb
  - TBPDP
  - ν-DABNA
  - LT50
---

# 同一对深蓝终端换成顶发射，哪一种的 LT50 更长？

## 简介

::: wiki-intro
底发射时 TBPDP 占优，顶发射时 ν-DABNA 占优。无终端的磷光参照也出现寿命变化。
:::

::: wiki-infobox
- 研究对象：PtON7-dtb
- 对照内容：PtON7-dtb 器件的出光方向
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [ν-DABNA 的分子记录](/molecules/LIB-825A000A545C13BC) |

## 浓度按体积分数配对

固定 10 vol% PtON7-dtb，分别加入 1.5 vol% 终端。两组均为封装器件，室温恒流，初始亮度 1,000 cd/m²。 数据取自[[nam-2021-pton7-dtb-hyperfluorescence|PtON7-dtb 磷光敏化 ν-DABNA 与 TBPDP 的深蓝 OLED]]。[^1][^2][^3]

| 终端 | 底发射 LT50（h） | 顶发射 LT50（h） |
|---|---:|---:|
| 无 | 34.4 | 13.4 |
| TBPDP | 339.2 | 192.2 |
| ν-DABNA | 156.3 | 253.8 |

## 先核对各组的参照

从底发射换到顶发射，TBPDP 组缩短 147.0 h，ν-DABNA 组增加 97.5 h。无终端的参照则缩短 21.0 h。底发射参照按表中单掺行取 34.4 h，不能将另一行的 77.9 h 代入。[^1][^2][^3]

## 结论的适用范围

两种架构在相同亮度下所需的实际电流可能不同。下一步应比较累积电荷和光谱变化，避免将全部差别归给终端分子的化学稳定性。

::: wiki-related
- [[top-emitting-oled|顶发射 OLED]]
- [[oled-stability|OLED 运行寿命与降解证据]]
- ν-DABNA 的分子记录
:::

::: wiki-sources
[^1]: PtON7-dtb 磷光敏化 ν-DABNA 与 TBPDP 的深蓝 OLED，[主文电子页 5](../raw/imports/papers/nam-2021-pton7-dtb-hyperfluorescence.pdf#page=5)。
[^2]: PtON7-dtb 磷光敏化 ν-DABNA 与 TBPDP 的深蓝 OLED，[主文电子页 7](../raw/imports/papers/nam-2021-pton7-dtb-hyperfluorescence.pdf#page=7)。
[^3]: PtON7-dtb 磷光敏化 ν-DABNA 与 TBPDP 的深蓝 OLED，[主文电子页 8](../raw/imports/papers/nam-2021-pton7-dtb-hyperfluorescence.pdf#page=8)。
:::
