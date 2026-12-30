---
page_id: dexter-transfer.md
title: Dexter 能量转移
aliases:
  - Dexter 转移
  - Dexter energy transfer
keywords:
  - 短程交换
  - 三重态转移
  - 空间屏蔽
---

# Dexter 能量转移

## 简介

::: wiki-intro
Dexter 能量转移通过电子交换传递激发能，对分子近距离接触十分敏感。敏化器件需要区分终端接收的三重态与承担发光的单重态。[^1]
:::

::: wiki-infobox
- 关键条件：供受体间的轨道重叠[^1]
:::

## 给发光核加屏蔽层

[[kim-2022-tbe-phosphor-sensitized|TBE01 和 TBE02 的设计]]用外围咔唑增加其他分子接近发光核的距离。作者同时讨论了空穴陷阱变化，未给出直接测量的 Dexter 速率。仅从器件寿命变化无法确定交换转移降低了多少。[^1][^2]

## 如何选对照

[[cho-2024-dexter|共价封装研究]]中两套无主体器件的峰值 EQE 分别为 16.4% 和 21.5%。这两套配方同时改变了敏化剂与终端。若要单独检验封装作用，应在相同敏化剂下比较带屏蔽和不带屏蔽的终端，并核对时间分辨信号。[^3]

::: wiki-related
- [[forster-radius|Förster 半径]]
- [[energy-transfer|能量转移、分子内级联与超荧光]]
:::

::: wiki-sources
[^1]: TBE01/02、PtON-TBBI 磷光敏化与深蓝 OLED 寿命，[电子页 2，Figure 1 与分子设计](../raw/imports/papers/kim-2022-tbe-phosphor-sensitized.pdf#page=2)。
[^2]: TBE01/02、PtON-TBBI 磷光敏化与深蓝 OLED 寿命，[电子页 4，Figure 3–4，空穴器件及能级](../raw/imports/papers/kim-2022-tbe-phosphor-sensitized.pdf#page=4)。
[^3]: 共价封装与无主体超荧光 OLED，[电子页 4／印刷页 522，Table 1 和 Fig. 2](../raw/imports/papers/cho-2024-dexter.pdf#page=4)。
:::
