---
page_id: multistate-kinetics.md
title: 多态激发态动力学
aliases:
  - 多态速率方程
keywords:
  - 布居演化
  - 振动共振与超交换
---

# 多态激发态动力学

## 简介

::: wiki-intro
多态模型为每个纳入的电子态设置布居，并用态间转移、辐射和损耗速率描述布居随时间的变化。能否合并多个态取决于它们交换布居的时间尺度。[^1]
:::

::: wiki-infobox
- 研究对象：布居演化[^1]
:::

## 显式加入高位态

KinLuv 的三、四、五态比较显示，加入 T₂ 和 S₂ 既能增加返回发光态的路径，也能增加非辐射损失。评价模型时要看两类通道的净贡献。[^1]

## 热权重近似

Cui 等按 Boltzmann 权重合并 T₁ 和 T₂ 向 S₁ 转换的贡献。采用这种合并时，应说明三重态之间是否有足够时间接近热平衡。[^2][^3]

::: wiki-related
- [[vibronic-superexchange|振动共振与超交换]]
- [[kinluv-2026-higher-excited-states|高位激发态何时影响 TADF 衰减的动力学模型]]
- [[cui-2025-dabna-czbn-p-as|DABNA 与 CzBN 氮位 P／As 替换的理论计算]]
:::

::: wiki-sources
[^1]: 高位激发态何时影响 TADF 衰减的动力学模型，[原件电子页 13，Conclusion，态网络与反应条件](../raw/imports/papers/kinluv-2026-higher-excited-states.pdf#page=13)。
[^2]: DABNA 与 CzBN 氮位 P／As 替换的理论计算，[电子页 3，计算方法、Eq. 5 和 Eq. 6](../raw/imports/papers/cui-2025-dabna-czbn-p-as.pdf#page=3)。
[^3]: DABNA 与 CzBN 氮位 P／As 替换的理论计算，[电子页 5，Table 1、Fig. 4 和正文](../raw/imports/papers/cui-2025-dabna-czbn-p-as.pdf#page=5)。
:::
