---
page_id: pillararene-dendrimer-core-fraction.md
title: 同样标称 20 wt% 掺杂，柱芳烃与硼树枝外围把发光核的实际质量分数稀释了多少？
aliases:
  - BN-APOPV 柱芳烃与 TCzBN-BMes／DBMes 树枝分子的核心质量分数核查
keywords:
  - BN-APOPV
  - TCzBN-BMes
  - TCzBN-DBMes
  - 柱芳烃
  - 树枝状分子
---

# 同样标称 20 wt% 掺杂，柱芳烃与硼树枝外围把发光核的实际质量分数稀释了多少？

## 简介

::: wiki-intro
给 tCzBN 类核心接上重达数千道尔顿的树枝基或柱[5]芳烃大环后，薄膜配方表上的“5 wt%”或“20 wt%”记录的是整颗大分子的总质量占比。若不换算成真正参与发光与 Dexter 碰撞的中心发色核摩尔／质量浓度，就会把分子量增大带来的几何稀释一并算作立体包覆效率。[^1][^2]
:::

::: wiki-infobox
- 研究对象：柱[5]芳烃修饰 BN-APOPV（对照 BN-AOPV）与硼受体树枝分子 TCzBN-BMes／DBMes（对照 TCzBN-tCz）
- 定量线索：总掺量同为 5 wt% 时，BN-APOPV 中实际 tCzBN 核心仅约 0.9 wt%，几乎只有无大环对照（约 1.7 wt%）的一半
:::

## 标称总质量分数相同而实际发色核浓度相差近一倍

[[sun-2026-bn-apopv-pillararene|Sun 等在 CzAcSF 主体中将 BN-APOPV 与无柱芳烃大环对照 BN-AOPV 从 1 wt% 比较到 5 wt%]]：在 5 wt% 档位，BN-APOPV 薄膜 PLQY 高达 86%（较 1 wt% 的 76% 反升，主因 CzAcSF→客体的 Φ_FRET 由 46.4% 增至 67.1%），而 BN-AOPV 的 PLQY 由 67% 跌至 45%，溶液 OLED 峰值 EQE 也拉开到 9.0% vs 2.7%（5 wt% EL FWHM 为 36 vs 40 nm）。作者在正文特别算出了发色核净占比：同在 5 wt% 总掺量下，BN-APOPV 膜中实际 tCzBN 发色核仅占约 0.9 wt%，而分子量较小的 BN-AOPV 膜中 tCzBN 核心占约 1.7 wt%。换言之，5 wt% BN-APOPV 的发色核数密度其实更接近 ~2.6 wt% 的 BN-AOPV。[^1][^3][^4]

| 分子对照与外围结构 | 主体与标称总掺量 | 薄膜 PLQY 对比 | 溶液 OLED 代表读数 | 归因与计算边界 | 来源 |
|---|---|---|---|---|---|
| BN-APOPV vs BN-AOPV（柱[5]芳烃） | CzAcSF，1 → 5 wt% | 76%→86% vs 67%→45% | 5 wt% 峰值 EQE: 9.0% vs 2.7%（100 cd/m² 6.5% vs —） | 5 wt% 总量对应实际核含量约 0.9 vs 1.7 wt%；Φ_FRET 同步改变 | [^1][^3][^4] |
| TCzBN-BMes／DBMes vs TCzBN-tCz（树枝基） | mCP，3 → 20 wt% | 3 wt%: 92%／88%；20 wt%: 71%／67% vs 34% | 直接峰值 12.6%／10.9%；5tBuCzTRZ 敏化 500 cd/m² 12.0%／13.3% | 高掺 BMes 仍有聚集展宽；DBMes 因体系过大 ADC(2) 未收敛 | [^2][^5][^6] |

## 硼树枝分子在 20 wt% 浓膜与高阶量化计算中的双重尺度问题

[[fatahi-manuscript-bmes-dendrimers|Fatahi 等在 TCzBN 咔唑树枝外围接入二均三甲苯基硼得到 TCzBN-BMes 与更大的 TCzBN-DBMes]]：在 mCP／20 wt% 高掺膜中，两者 PLQY 保持 71% 与 67%，显著高于参考树枝分子 TCzBN-tCz 的 34%，证实外围修饰确实改善了高载量发光；但同样需要注意，更大代数的 DBMes 在相同 20 wt% 质量分数下含有更低摩尔浓度的中心 TCzBN 核，且 BMes 在高掺量下仍观察到谱带展宽与聚集分量。此外，大分子量直接带来理论表征边界：作者仅完成了较小分子 TCzBN-BMes 的 ADC(2) 激发态计算，TCzBN-DBMes 因原子数庞大未能收敛，建库时不能把 BMes 的计算能隙复制填给 DBMes。[^2][^5][^6]

## 证据边界

严格分离“分子量稀释”与“立体屏蔽几何”的正交实验设计，应按相等的**发色核摩尔浓度**（例如统一每立方厘米薄膜内的 tCzBN 核心数，而非相等的总溶质 wt%）重配薄膜系列，并在非敏化惰性主体（如 PMMA）与 TADF 敏化主体（如 CzAcSF）中分开测量，排除主客体 FRET 效率随浓度变化造成的表观量子产率上升。

::: wiki-related
- [[sun-2026-bn-apopv-pillararene|柱五芳烃修饰 BN-APOPV 的浓度猝灭对照]]
- [[fatahi-manuscript-bmes-dendrimers|受体修饰树枝基对 TCzBN 天蓝发射与溶液器件的影响]]
- [[dendrimer-supramolecular-shielding|树枝化包覆与大环主客体位阻]]
- [[adamantyl-concentration|金刚烷基带来的效率优势在什么掺量下消失？]]
:::

::: wiki-sources
[^1]: 柱[5]芳烃修饰 BN-APOPV 的浓度猝灭对照，[本地预印本电子页 6，1／5 wt% PLQY 与 0.9 vs 1.7 wt% 核心含量换算](../raw/imports/papers/sun-2026-bn-apopv-pillararene.pdf#page=6)。
[^2]: 受体修饰树枝基对 TCzBN 天蓝发射与溶液器件的影响，[原稿电子页 11，3 wt% 与 20 wt% mCP 薄膜量子产率及展宽讨论](../raw/imports/papers/fatahi-manuscript-bmes-dendrimers.pdf#page=11)。
[^3]: 柱[5]芳烃修饰 BN-APOPV 的浓度猝灭对照，[本地预印本电子页 51，补充 Table S2 CzAcSF 主体 FRET 效率估算](../raw/imports/papers/sun-2026-bn-apopv-pillararene.pdf#page=51)。
[^4]: 柱[5]芳烃修饰 BN-APOPV 的浓度猝灭对照，[本地预印本电子页 21，Table 2 1／2／5 wt% 溶液器件峰值与 100 cd/m² EQE](../raw/imports/papers/sun-2026-bn-apopv-pillararene.pdf#page=21)。
[^5]: 受体修饰树枝基对 TCzBN 天蓝发射与溶液器件的影响，[原稿电子页 18，Table 3 直接与敏化溶液 OLED 数据](../raw/imports/papers/fatahi-manuscript-bmes-dendrimers.pdf#page=18)。
[^6]: 受体修饰树枝基对 TCzBN 天蓝发射与溶液器件的影响，[原稿电子页 7，ADC(2) 计算与 DBMes 未收敛说明](../raw/imports/papers/fatahi-manuscript-bmes-dendrimers.pdf#page=7)。
:::
