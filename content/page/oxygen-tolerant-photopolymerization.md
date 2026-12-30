---
page_id: oxygen-tolerant-photopolymerization.md
title: 三重态光引发与开放空气光固化
aliases:
  - MR-TADF 可见光聚合与 3D 光打印
  - 高系间窜越多重共振光引发剂
keywords:
  - 光聚合
  - 光催化
  - ISC
  - 单线态氧
  - DLP 3D 打印
---

# 三重态光引发与开放空气光固化

## 简介

::: wiki-intro
将多重共振分子从 OLED 发光层移入可见光自由基聚合或 3D 光固化树脂时，材料优选标准发生反转：高荧光量子产率与快速 RISC 不再是首要目标，快速系间窜越（k_ISC）、长驻留三重态与向碘鎓盐等共引发剂的高效电子转移反而成为决定低光强与开放空气固化效率的核心。[^1][^2]
:::

::: wiki-infobox
- 指标反转：OLED 追求高 PLQY 与高 k_RISC；三重态光引发追求高 Φ_ISC 与有效自由基生成
- 工艺分列：高速厚层构建速率与微米级极限特征分辨率通常测自不同曝光配方，不可拼接
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [BNCz-Br](/molecules/LIB-2CEB834F5E62D8A8) |

## 低荧光量子产率而高三重态产率的光引发排序反转

[[tang-2026-q-pso-photoprinting|Tang 等将羰基硫族骨架 MQAO、QPXO、QPO 与含硒 QPSO 用于蓝光光固化]]：在 1 wt% PMMA 薄膜中，QPSO 的 PLQY 仅 0.07（QPXO 达 0.83），若按 OLED 发光体标准属于重原子猝灭劣势样品；但其推导 ISC 量子产率高达 0.97（QPXO 为 0.56），k_ISC 达 5.71 × 10⁸ s⁻¹ 而 k_RISC 仅 5.85 × 10³ s⁻¹，配合碘鎓盐在开放空气、低强度蓝光下即可驱动 DLP 3D 打印。[[liu-2025-dbncz-spin-flip-photopolymer|Liu 等则不用重原子、改由两个 BNCz 核心共价二聚构建 DBNCz]]：相对单体 BNCz，甲苯中 DBNCz 的 k_ISC 由 2.14 × 10⁷ 增至 12.7 × 10⁷ s⁻¹，单线态氧产率由 3% 升至 40%，瞬时荧光产率由 79.5% 降至 44.7%（带宽由 23 扩至 34 nm），在 450 nm、10 mW cm⁻² 照射 40 s 下配合 4 wt% 二苯基碘鎓盐使 DMA 单体转化率达 98%。[^1][^3][^2][^4]

| 光引发体系 | 提升三重态布居的结构手段 | 关键光物理参数 | 光聚合／打印条件与边界 | 来源 |
|---|---|---|---|---|
| QPSO（对照 QPXO） | 羰基氮骨架引入硒重原子 | 1 wt% PMMA PLQY 0.07 vs 0.83；Φ_ISC 0.97 vs 0.56 | 开放空气 DLP：400 μm／2 s 达 72 cm h⁻¹；10 μm 分辨率属另一测试条件 | [^1][^5] |
| DBNCz（对照 BNCz） | 双 BNCz 共价二聚破缺对称性 | 甲苯 k_ISC 12.7×10⁷ vs 2.14×10⁷ s⁻¹；¹O₂ 40% vs 3% | 0.6 wt% DBNCz + 4 wt% 碘鎓盐，450 nm／40 s 达 98% 转化 | [^2][^4] |

## 打印速度、分辨率与共引发剂条件的记录边界

跨领域引用光固化指标时容易出现两类拼接误读：第一，Tang 等报告的 72 cm h⁻¹ 高构建速率测于 400 μm 层厚、每层曝光 2 s 条件（缩短至 1 s 细节受损），而 10 μm 特征分辨率来自专门的高分辨曝光测试，不能写成同一打印件同时具备 400 μm 层厚和 10 μm 精度；第二，QPSO 与 DBNCz 均依赖碘鎓盐共引发剂及特定单体／气氛条件完成电子转移引发，转化率不是发光体分子的固有常数。可与[[huang-2022-czao-qpo|QPXO／QPO 的 OLED 原始研究]]及[[photocatalyst-reference-yield|光催化产率参照专题]]对照同一骨架在两类终点下的评价差异。[^5][^4]

::: wiki-related
- [[tang-2026-q-pso-photoprinting|含硒 QPSO 的三重态动力学与开放空气光固化]]
- [[liu-2025-dbncz-spin-flip-photopolymer|DBNCz 二聚体的自旋翻转与可见光聚合]]
- [[huang-2022-czao-qpo|CZAO、QPXO 与 QPO 的刚性氧杂环窄带蓝光]]
- [[photocatalyst-reference-yield|共用 4CzIPN 作参照，能把两种光催化反应的产率排在一起吗？]]
:::

::: wiki-sources
[^1]: 含硒 QPSO 的三重态动力学与开放空气光固化，[电子页 5，Table 1 四种分子的 PLQY、Φ_ISC 与速率常数](../raw/imports/papers/tang-2026-q-pso-photoprinting.pdf#page=5)。
[^2]: DBNCz 二聚体的自旋翻转与可见光聚合，[电子页 6，Table 1 单体、二聚体与溴代物的速率及单线态氧产率](../raw/imports/papers/liu-2025-dbncz-spin-flip-photopolymer.pdf#page=6)。
[^3]: 含硒 QPSO 的三重态动力学与开放空气光固化，[电子页 7，Table 2 碘鎓盐淬灭与电子转移热力学](../raw/imports/papers/tang-2026-q-pso-photoprinting.pdf#page=7)。
[^4]: DBNCz 二聚体的自旋翻转与可见光聚合，[电子页 7，450 nm 可见光聚合配比与 98% 转化率条件](../raw/imports/papers/liu-2025-dbncz-spin-flip-photopolymer.pdf#page=7)。
[^5]: 含硒 QPSO 的三重态动力学与开放空气光固化，[电子页 9，开放空气 DLP 层厚、构建速率与分辨率测试边界](../raw/imports/papers/tang-2026-q-pso-photoprinting.pdf#page=9)。
:::
