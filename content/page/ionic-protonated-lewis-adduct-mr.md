---
page_id: ionic-protonated-lewis-adduct-mr.md
title: 离子型、质子化与路易斯酸配位多重共振发光
aliases:
  - 碳正离子与质子化多共振体系
  - 反离子效应与路易斯酸加合物红移
keywords:
  - 碳正离子
  - 反离子
  - 质子化
  - 氟硼酸盐
  - 路易斯酸配位
  - BTripS
---

# 离子型、质子化与路易斯酸配位多重共振发光

## 简介

::: wiki-intro
通过引入碳正离子核心、氟硼酸阴离子骨架、氮杂纳米石墨烯质子化或强路易斯酸配位，可在不扩增共价稠环的前提下大幅下移最低未占轨道或重组自旋耦合通道。此类带电或配位物种的光物理对反离子体积、聚合物基质极性及痕量水分极为敏感。[^1][^2][^3][^4]
:::

::: wiki-infobox
- 化学形态：碳正离子盐（BF₄⁻ 对 BPhF₂₀⁻）、质子化氮杂纳米石墨烯、含硫氟硼酸盐、路易斯酸加合物
- 核查前提：同一基质内配对中性／质子化产率、严格保留反离子身份、排查路易斯酸遇水水解副产物
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [C+N-BF4](/molecules/WIKI-41C004C62EAB25145208) |
| 分子与性质 | [C+N-BPhF20](/molecules/WIKI-C5C21950B467A6A8979E) |
| 分子与性质 | [C+NiPr-BF4](/molecules/WIKI-7B30DED4418E8555E087) |
| 分子与性质 | [C+NiPr-BPhF20](/molecules/WIKI-16E76353E426355CF589) |
| 分子与性质 | [氮杂纳米石墨烯中性体 1](/molecules/WIKI-26628FAADEE063D5C904) |
| 分子与性质 | [质子化体 1-2H](/molecules/WIKI-0A66CD11FA8AD2C79CF9) |

## 反离子体积效应与同基质质子化配对

[[li-2025-carbocation-mr|Li 等的碳正离子多重共振研究]]将阳离子发光核分别与小体积 BF₄⁻ 和大体积弱配位 B(C₆F₅)₄⁻（记作 BPhF₂₀⁻）配对：稀二氯甲烷中四种盐均在 555–559 nm 呈窄带发射（FWHM 34–41 nm），但转入 1 wt% 聚苯乙烯膜后，BPhF₂₀⁻ 盐的 PLQY 达 82% 与 90%，而 BF₄⁻ 盐仅 50% 与 54%；在 mCP-4CzIPN 敏化的 2 wt% 溶液加工黄光 OLED 中，C⁺NiPr-BPhF₂₀ 峰值 EQE 达 29.4%（558 nm／44 nm），C⁺NiPr-BF₄ 仅为 6.6%（566 nm／48 nm）。[[suku-aza-protonation|带 6.6.6 缺陷氮杂纳米石墨烯的质子化研究]]同样提示不可跨基质拼接摘要极值：293 K 真空重建口径下，ZNX 基质中从中性体 1 到加入 DPSA 质子化的 1-2H，瞬时峰由 522 nm 红移至 630 nm、PLQY 由 93% 降至 29%；PVP 基质中则由 533 nm（84%）移至 635 nm（47%，393 K 退火 5 min 后为 50%），摘要并列的 93% 与 50% 来自两种不同聚合物基质。[^1][^5][^2]

| 体系与修饰方式 | 介质或器件固定条件 | 波长与带宽读数（nm） | 产率或效率对比 | 来源 |
|---|---|---|---|---|
| C⁺NiPr-BF₄ 对 C⁺NiPr-BPhF₂₀ | mCP-4CzIPN 敏化，2 wt% 溶液器件 | 566／48 → 558／44 | 峰值 EQE：6.6% → 29.4%（PS 膜 PLQY 54% → 90%） | [^1][^5] |
| 氮杂纳米石墨烯 1 → 1-2H（ZNX） | 293 K ZNX 膜，真空重建口径 | 522 → 630 | PLQY：93% → 29% | [^2] |
| 氮杂纳米石墨烯 1 → 1-2H（PVP） | 293 K PVP 膜（括号为退火样品） | 533 → 635 | PLQY：84% → 47%（退火后 50%） | [^2] |
| 含硫氟硼酸盐系列（预印本） | 硼中心连 0／1／2 个硫原子 | 类 pentazine 拓扑骨架 | 仅双硫成员检出延迟发光，其余仅见瞬时荧光 | [^3] |
| DiKTa 等 + BTripS 路易斯酸 | PMMA 掺杂膜加合物 | 相对母体红移均 > 100 nm | 保留延迟发光；B(C₆F₅)₃ 对照需防痕量水水解 | [^6][^4] |

## 氟硼酸盐硫配位数与路易斯酸配位的水解伪影排查

在阴离子与中性路易斯酸加合方向，[[preprint-2026-sulfur-fluoroborates|类 pentazine 拓扑含硫氟硼酸盐预印本]]比较硼中心连接零、一或两个硫原子的成员，仅在双硫氟硼酸盐中观测到延迟发光；[[cross-2026-btrips-lewis-adducts|Cross 等用硫硼三蝶烯路易斯酸 BTripS 配位四种 TADF 发色团（含羰基型 DiKTa）]]，通过稳定 LUMO 实现逾 100 nm 的大幅红移。作者特别对照指出，常用的 B(C₆F₅)₃ 极易与痕量水反应生成布朗斯特酸水解物种，同样会诱发光谱大幅红移；因此在登记路易斯酸配位红移数据前，必须先核实无水介质与加合物波谱表征。[^3][^6][^4]

::: wiki-related
- [[li-2025-carbocation-mr|碳正离子 MR-TADF 的反离子对照与黄光器件]]
- [[suku-aza-protonation|质子化氮杂纳米石墨烯的红移与聚合物基质]]
- [[preprint-2026-sulfur-fluoroborates|类 pentazine 拓扑含硫氟硼酸盐的延迟发光]]
- [[cross-2026-btrips-lewis-adducts|硫硼三蝶烯路易斯酸配位使 TADF 发射红移]]
- [[dikta-materials|DiKTa 系羰基多重共振材料]]
:::

::: wiki-sources
[^1]: 碳正离子 MR-TADF 的反离子对照与黄光器件，[电子页 6，Table 1：稀二氯甲烷与 1 wt% PS 薄膜光物理](../raw/imports/papers/li-2025-carbocation-mr.pdf#page=6)。
[^2]: 质子化氮杂纳米石墨烯的红移与聚合物基质，[电子页 6，表 1：ZNX 与 PVP 基质内中性及质子化真空产率](../raw/imports/papers/suku-aza-protonation.pdf#page=6)。
[^3]: 类 pentazine 拓扑含硫氟硼酸盐的延迟发光，[电子页 2，摘要：硼中心硫原子数与延迟发光出现条件](../raw/imports/papers/preprint-2026-sulfur-fluoroborates.pdf#page=2)。
[^4]: 硫硼三蝶烯路易斯酸配位使 TADF 发射红移，[电子页 8，Conclusion：LUMO 稳定化与 B(C6F5)3 遇水对照](../raw/imports/papers/cross-2026-btrips-lewis-adducts.pdf#page=8)。
[^5]: 碳正离子 MR-TADF 的反离子对照与黄光器件，[电子页 8，Table 2：mCP-4CzIPN 敏化 2 wt% 四组黄光器件](../raw/imports/papers/li-2025-carbocation-mr.pdf#page=8)。
[^6]: 硫硼三蝶烯路易斯酸配位使 TADF 发射红移，[电子页 6，PMMA 掺杂膜光谱与超 100 nm 红移记录](../raw/imports/papers/cross-2026-btrips-lewis-adducts.pdf#page=6)。
:::
