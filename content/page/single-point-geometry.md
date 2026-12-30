---
page_id: single-point-geometry.md
title: 单点能与几何优化
aliases:
  - 单点能计算
keywords:
  - 几何优化
  - 双杂化密度泛函
---

# 单点能与几何优化

## 简介

::: wiki-intro
几何优化沿势能面调整核坐标，单点计算在指定坐标上求能量。写作“方法甲／／方法乙”时，通常由乙提供构型，甲负责单点能。[^1]
:::

::: wiki-infobox
- 研究对象：几何优化[^1]
:::

## 固定几何上的能量

B2PLYP／／B3LYP 的能隙基准采用两步计算。虚拟候选与已有实验参照的 15 个分子应分开登记。[^1]

## 更换几何后如何比较

STGABS27 的预印本中，气相基态几何上的 R2018 垂直能隙平均绝对偏差为 0.06 eV。换用 ROKS/PCM 几何并引入态特异反应场后未见系统改善。两项设置同时变化，无法单独归因于构型。[^2][^3]

::: wiki-related
- [[double-hybrid-dft|双杂化密度泛函]]
- [[kothoori-2026-b2plyp-gap|B3LYP 几何与 B2PLYP 单点预测 MR-TADF 能隙]]
- [[pauls-2025-dft-mrci-preprint|DFT/MRCI 对单三重态能隙与发射能的基准检验]]
:::

::: wiki-sources
[^1]: B3LYP 几何与 B2PLYP 单点预测 MR-TADF 能隙，[原件电子页 8，§4 Conclusions，基准误差与候选](../raw/imports/papers/kothoori-2026-b2plyp-gap.pdf#page=8)。
[^2]: DFT/MRCI 对单三重态能隙与发射能的基准检验，[原件电子页 19，Table 1，垂直与绝热能隙统计](../raw/imports/papers/pauls-2025-dft-mrci-preprint.pdf#page=19)。
[^3]: DFT/MRCI 对单三重态能隙与发射能的基准检验，[原件电子页 31，Conclusion](../raw/imports/papers/pauls-2025-dft-mrci-preprint.pdf#page=31)。
:::
