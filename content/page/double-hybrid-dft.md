---
page_id: double-hybrid-dft.md
title: 双杂化密度泛函
aliases:
  - 双杂化泛函
keywords:
  - 微扰相关
  - 电子相关与双激发
---

# 双杂化密度泛函

## 简介

::: wiki-intro
双杂化方法在杂化泛函基础上引入微扰相关项。比较激发态计算时，交换比例、相关修正与起始轨道都需记录。[^1]
:::

::: wiki-infobox
- 研究对象：微扰相关[^1]
:::

## 正负号的检验

Izadkhast 与 Alipour 在测试中发现，部分模型会把实验正能隙算成负值。两种 SOS0 模型在其 MR 集合上表现较好。[^1][^2]

## 几何与能量的分工

另一项研究用 B3LYP 优化构型，再用 B2PLYP 计算单点能，15 个发射体的能隙平均绝对偏差为 0.03 eV。复算时要保留这两个层级。[^3]

::: wiki-related
- [[electronic-correlation|电子相关与双激发]]
- [[izadkhast-2025-double-hybrid|双杂化泛函选择对 MR-TADF 单三重态能隙的影响]]
- [[kothoori-2026-b2plyp-gap|B3LYP 几何与 B2PLYP 单点预测 MR-TADF 能隙]]
:::

::: wiki-sources
[^1]: 双杂化泛函选择对 MR-TADF 单三重态能隙的影响，[原件电子页 2，摘要与模型概览](../raw/imports/papers/izadkhast-2025-double-hybrid.pdf#page=2)。
[^2]: 双杂化泛函选择对 MR-TADF 单三重态能隙的影响，[原件电子页 18，§V Summary and Outlook](../raw/imports/papers/izadkhast-2025-double-hybrid.pdf#page=18)。
[^3]: B3LYP 几何与 B2PLYP 单点预测 MR-TADF 能隙，[原件电子页 8，§4 Conclusions，基准误差与候选](../raw/imports/papers/kothoori-2026-b2plyp-gap.pdf#page=8)。
:::
