---
page_id: carborane-site-polarity-budabna.md
title: 邻碳硼烷接在 BuDABNA 的不同位点，溶剂展宽与器件效率会同步恶化吗？
aliases:
  - 2CB-BuDABNA 与 3CB-BuDABNA 的极性猝灭和固态器件反差
keywords:
  - 2CB-BuDABNA
  - 3CB-BuDABNA
  - BuDABNA
  - 碳硼烷
  - 溶剂致变色
---

# 邻碳硼烷接在 BuDABNA 的不同位点，溶剂展宽与器件效率会同步恶化吗？

## 简介

::: wiki-intro
在极性 THF 溶液中，接入邻碳硼烷的两个异构体荧光量子产率双双从母体的 91% 暴跌到 3% 和 1%；但放进低极性硅基共主体固态发光层后，2 位异构体不仅追平母体峰值效率，还在 100 cd/m² 下反超母体 4.2 个百分点。[^1][^2]
:::

::: wiki-infobox
- 研究对象：BuDABNA 母体与位点异构体 2CB-BuDABNA、3CB-BuDABNA
- 核心反差：THF 溶液 PLQY 仅 3% 的 2CB-BuDABNA 在低极性固态共主体中取得 25.0% 峰值 EQE
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [BuDABNA（Lee 2024）](/molecules/FIG-4CA72AD5C811E146) |
| 分子与性质 | [DABNA-1](/molecules/LIB-A501B12F12E27B46) |

## 从甲苯、THF 到 PMMA 薄膜的三重环境对照

[[lee-2024-carborane-budabna|Lee 等以四叔丁基修饰的 BuDABNA 为母体对照]]，分别在两个外围位点引入邻碳硼烷笼（2CB-BuDABNA 与 3CB-BuDABNA）。在低极性除氧甲苯中，2CB-BuDABNA 仅红移 12 nm 且维持与母体完全一致的 22 nm 半峰宽，而 3CB-BuDABNA 红移 38 nm 并展宽至 29 nm；换用极性除氧 THF 后，碳硼烷 C–C 键伸长诱导的电荷转移态非辐射失活使两者 PLQY 分别跌至 3% 与 1%（母体仍为 91%）。然而在刚性非极性 5 wt% PMMA 膜中，构象受限抑制了笼态猝灭，两者还将延迟寿命从母体的 94.9 μs 缩短到 50.2 和 56.4 μs。[^1]

| 化合物 | 除氧甲苯 PL 峰／FWHM（nm） | 除氧 THF PLQY（%） | 5 wt% PMMA τ_d（μs） | 5 wt% 共主体峰值／100 cd/m² EQE（%） | 来源 |
|---|---|---:|---:|---|---|
| BuDABNA（母体） | 455／22 | 91 | 94.9 | 25.1 ／ 12.7 | [^1][^2] |
| 2CB-BuDABNA | 467／22 | 3 | 50.2 | 25.0 ／ 16.9 | [^1][^2] |
| 3CB-BuDABNA | 493／29 | 1 | 56.4 | —（更红更宽） | [^1][^2] |

## 低极性固态共主体如何把笼状基团转化为滚降优势

选用低极性 SiCzCz:SiTrzCz2 共主体和 5 wt% 掺杂制备直接 OLED 时，2CB-BuDABNA 的峰值 EQE（25.0%）与母体 BuDABNA（25.1%）持平，而 100 cd/m² 下的 EQE 达到 16.9%，反超母体（12.7%）4.2 个百分点。这与[[hatakeyama-2016|早期 DABNA-1 在 mCBP 中的静态参考]]共同提示：当外围取代基带有极性敏感的暗态通道时，极性溶剂测量反映的是自由弛豫极限，固态刚性非极性主体则可冻结暗态弛豫并保留其对自旋翻转和空间屏蔽的正面贡献。[^3][^2][^4]

## 证据边界

这一固态恢复高度依赖低极性刚性主体环境；不能把 SiCzCz:SiTrzCz2 中的 25.0% EQE 外推到高偶极膦氧主体或极性溶液加工体系，也不能跳过位点检查把 2 位与 3 位异构体混为一谈。

::: wiki-related
- [[lee-2024-carborane-budabna|邻碳硼烷接入 BuDABNA 后的位点、溶剂与器件]]
- [[carborane-cage-substitution|碳硼烷笼状取代与电子效应]]
- [[hatakeyama-2016|DABNA-1 与 DABNA-2：硼氮多共振蓝光 TADF 发射体与 OLED 器件]]
- [[icz-width-switch|哪一种 4CzICz 更窄，为什么会随溶剂改变？]]
:::

::: wiki-sources
[^1]: 邻碳硼烷接入 BuDABNA 后的位点、溶剂与器件，[电子页 4，Table 1 甲苯、THF 与 5 wt% PMMA 膜对比](../raw/imports/papers/lee-2024-carborane-budabna.pdf#page=4)。
[^2]: 邻碳硼烷接入 BuDABNA 后的位点、溶剂与器件，[电子页 6，Table 2 SiCzCz:SiTrzCz2 共主体器件效率](../raw/imports/papers/lee-2024-carborane-budabna.pdf#page=6)。
[^3]: 邻碳硼烷接入 BuDABNA 后的位点、溶剂与器件，[电子页 5，共主体薄膜发光与器件结构说明](../raw/imports/papers/lee-2024-carborane-budabna.pdf#page=5)。
[^4]: Hatakeyama 等（2016），[电子页 3，Scheme 1 与 Table 1 DABNA 母体参照](../raw/imports/papers/hatakeyama-2016.pdf#page=3)。
:::
