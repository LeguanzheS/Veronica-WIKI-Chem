---
page_id: carborane-cage-substitution.md
title: 碳硼烷笼状取代与电子效应
aliases:
  - 邻碳硼烷修饰多重共振发光体
  - 二十面体碳硼烷位阻与吸电子耦合
keywords:
  - 碳硼烷
  - 取代位点
  - 溶剂致变色
  - 空间位阻
  - 蓝光
---

# 碳硼烷笼状取代与电子效应

## 简介

::: wiki-intro
二十面体邻碳硼烷（o-carborane）兼具三维球状大位阻与由 C–C 键振动调制的可变吸电子性质。与叔丁基、三苯基苯或邻位苯基等纯碳氢中性位阻基团不同，碳硼烷接入多重共振母核时可能诱发极性溶剂中的电荷转移猝灭，其影响随取代位点显著分化。[^1][^2]
:::

::: wiki-infobox
- 双重属性：三维笼状空间屏蔽 + 位点与极性敏感的笼内吸电子／C–C 伸缩振动弛豫
- 对比参照：中性三维／芳基位阻（BN-1TPh／2TPh、CzB4-oPh）不会在极性 THF 中引发近完全猝灭
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [BuDABNA（Lee 2024）](/molecules/FIG-4CA72AD5C811E146) |
| 分子与性质 | [BN-1TPh](/molecules/LIB-1A40D2CAD879E332) |
| 分子与性质 | [BN-2TPh](/molecules/LIB-252B8A5D7342AE3B) |

## 取代位点与介质极性的强烈耦合

[[lee-2024-carborane-budabna|Lee 等在 BuDABNA 母体不同位置引入邻碳硼烷]]（2CB-BuDABNA 与 3CB-BuDABNA）：在低极性除氧甲苯中，2CB-BuDABNA（467 nm／22 nm）保持与母体 BuDABNA（455 nm／22 nm）相同的 22 nm 窄谱，而 3 位异构体 3CB-BuDABNA 红移展宽至 493 nm／29 nm；一旦换到极性除氧 THF，母体 PLQY 仍达 91%，两种碳硼烷衍生物却跌至 3% 与 1%，呈现典型的碳硼烷电荷转移非辐射失活。然而在低极性固态环境（5 wt% PMMA 膜及 SiCzCz:SiTrzCz2 共主体发光层）中，笼状位阻与电子微扰反而将 PMMA 延迟寿命由母体的 94.9 μs 缩短至 50.2 μs，使 5 wt% 2CB-BuDABNA 器件在保持 25.0% 峰值 EQE（母体 25.1%）的同时，将 100 cd/m² 效率从母体的 12.7% 提升到 16.9%。[^1][^3]

| 分子与三维位阻类型 | 低极性溶液／极性溶液表现 | 固态器件配方 | 器件光谱与效率对比 | 来源 |
|---|---|---|---|---|
| BuDABNA（母体对照） | 甲苯 455／22 nm；THF PLQY 91% | SiCzCz:SiTrzCz2，5 wt% | 峰值 EQE 25.1%，100 cd/m² 时 12.7% | [^1][^3] |
| 2CB-BuDABNA（2 位邻碳硼烷） | 甲苯 467／22 nm；THF PLQY 3% | SiCzCz:SiTrzCz2，5 wt% | 峰值 EQE 25.0%，100 cd/m² 时 16.9% | [^1][^3] |
| 3CB-BuDABNA（3 位邻碳硼烷） | 甲苯 493／29 nm；THF PLQY 1% | 5 wt% PMMA 膜 τ_d = 56.4 μs | 位点改变引入更强 CT 红移与展宽 | [^1] |
| BN-2TPh（中性三苯基苯位阻） | 无碳硼烷笼态猝灭通道 | PhCzBCz，10 wt% → 20 wt% | 496／28 nm；峰值 EQE 30.4% → 25.7% | [^2] |
| CzB4-oPh（邻位苯基位阻四硼核） | 0.1 wt% PS 膜表征多硼系列 | DOBNA-Ph，1 wt% | 490／21 nm；EQE 28.7%／25.8%（峰值／1,000 cd/m²） | [^4] |

## 与纯碳氢大位阻基团的选择边界

将碳硼烷笼与[[wan-2025-bn-tph|三苯基苯修饰的 BN-1TPh／BN-2TPh]]或[[sano-2023-czbn|邻苯基保护的 CzB4-oPh]]并读可见：纯碳氢大体积基团主要通过几何排斥抑制高浓度激基缔合物（如 BN-2TPh 在 20 wt% 仍保 25.7% 峰值 EQE），对主体极性的容忍度较宽；而邻碳硼烷材料若放进高极性主体（如 DPEPO 或强偶极膦氧主体），极易重现类似 THF 中的电荷转移猝灭。筛选碳硼烷修饰的 MR 发射体时，不能用极性溶剂的低 PLQY 直接淘汰候选，也不能脱离低极性主体条件外推其器件效率。[^1][^3][^2][^4]

::: wiki-related
- [[lee-2024-carborane-budabna|邻碳硼烷接入 BuDABNA 后的位点、溶剂与器件]]
- [[wan-2025-bn-tph|BN-1TPh 与 BN-2TPh 的高掺杂浓度对照]]
- [[sano-2023-czbn|CzB₄、CzB₆、CzB₈ 的多硼骨架与 CzB4-oPh 器件]]
- [[solvent-shift|溶剂致变色]]
:::

::: wiki-sources
[^1]: 邻碳硼烷接入 BuDABNA 后的位点、溶剂与器件，[电子页 4，Table 1 甲苯、THF 与 PMMA 薄膜光物理对比](../raw/imports/papers/lee-2024-carborane-budabna.pdf#page=4)。
[^2]: BN-1TPh 与 BN-2TPh 的高掺杂浓度对照，[电子页 6，Table 2 PhCzBCz 中 5–20 wt% 器件效率与线宽](../raw/imports/papers/wan-2025-bn-tph.pdf#page=6)。
[^3]: 邻碳硼烷接入 BuDABNA 后的位点、溶剂与器件，[电子页 6，Table 2 SiCzCz:SiTrzCz2 共主体器件结果](../raw/imports/papers/lee-2024-carborane-budabna.pdf#page=6)。
[^4]: CzB₄、CzB₆、CzB₈ 的多硼骨架与 CzB4-oPh 器件，[电子页 5，Table 1 多硼系列与 CzB4-oPh 器件数据](../raw/imports/papers/sano-2023-czbn.pdf#page=5)。
:::
