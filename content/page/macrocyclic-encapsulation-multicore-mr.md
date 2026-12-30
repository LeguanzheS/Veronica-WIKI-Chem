---
page_id: macrocyclic-encapsulation-multicore-mr.md
title: 大环共价包覆与四氮环蕃多核拓扑
aliases:
  - 大环包覆与环蕃多核多重共振发光体
  - 四氮杂环芳烷多硼与三核对称结构
keywords:
  - 大环包覆
  - 四氮杂环芳烷
  - EnBOBO
  - DPN2B
  - HBN
  - 水平偶极取向
---

# 大环共价包覆与四氮环蕃多核拓扑

## 简介

::: wiki-intro
大环化多重共振设计可分为两类：一类是用共价烷氧或芳基桥跨越发色核上方形成“自包覆”分子护盾（如 EnBOBO），抑制主客体或敏化剂间的近程接触；另一类是将多个硼氮或羰基发光单元嵌入四氮杂环芳烷（tetraazacyclophane）或 C₃ 对称苯核，调控波段、溶解成膜性与水平偶极取向。[^1][^2][^3][^4]
:::

::: wiki-infobox
- 拓扑路线：共价跨环包覆（EnBOBO）、四氮杂环芳烷双硼／四硼大环（DPN2B、DPN4B、HBN）、C₃ 三核与羰基大环
- 核查重点：包覆收益对敏化剂配方的依赖性、溶液加工敏化谱宽代价、大环水平取向与刚性贡献的分离
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [EnBOBO](/molecules/LIB-8B3B61913A7FCF79) |
| 分子与性质 | [OMeBOBO 对照](/molecules/WIKI-D9451381D5924CC35AAC) |
| 分子与性质 | [DPN2B](/molecules/WIKI-AA64E6AAA3222CBBB815) |
| 分子与性质 | [DPN4B](/molecules/WIKI-1AAEB4832FCB5E7E212C) |
| 分子与性质 | [HBN](/molecules/LIB-4F63BD64608D1387) |

## 大环自包覆在不同敏化配方中的差距重排

[[holdsworth-2026-enbobo|Holdsworth 等对比大环共价包覆 EnBOBO 与开链对照 OMeBOBO]]（终端固定 2 wt%），揭示了“分子护盾收益取决于具体敏化环境”的关键实验事实：在含 TDBA-PAS 的敏化器件中，大环包覆将峰值 EQE 从未包覆对照的 25.1% 大幅提高到 33.0%，EL 谱带由 464 nm／33 nm 蓝移收窄至 451 nm／28 nm；然而换用含 TDBA-SPQ 的敏化架构后，两者峰值 EQE 几乎持平（34.9% 对 34.5%），半峰宽为 34 与 32 nm。因此评价大环立体屏蔽不能脱离共掺主体／敏化剂组合泛化为固定效率增益。[^1][^5]

| 大环或多核分子 | 拓扑类型与加工方式 | 关键光谱与器件效率 | 交叉核对要点 | 来源 |
|---|---|---|---|---|
| EnBOBO 对 OMeBOBO | 跨核共价大环包覆，2 wt% 蒸镀敏化 | TDBA-PAS 组：451／28 nm，33.0% 对 464／33 nm，25.1% | 换为 TDBA-SPQ 组后差距缩至 34.9% 对 34.5% | [^1] |
| DPN2B／DPN4B | 四氮杂环芳烷双硼／四硼，PhCzBCz 1 wt% 旋涂 | 直接 EL：458／30 nm（6.4%）；452／46 nm（4.0%） | DPN2B 加 20% DMAc-DPS 升至 7.3%，但展宽至 38 nm | [^2][^6] |
| HBN | 四氮环蕃双硼黄光，mCBP 2 wt% 蒸镀 | 直接：580／24 nm，EQE 26.7%／3.7%（峰值／1,000 cd/m²） | 加 30% Bt₂Ir(acac) 敏化升至 36.1%／15.9%（581／25 nm） | [^3] |
| TriBNCz（预印本） | C₃ 对称苯环连三 MR 核，溶液加工策略 | 天蓝发射峰 490 nm，FWHM 25 nm | 侧重提升溶解性与湿法成膜均一性 | [^7] |
| 羰基大环 13（观点综述） | 羰基 TADF 大环汇整 | EL 峰 510 nm，80% 水平取向，峰值 EQE 31.6% | “13”仅限该文内部编号，勿建全局数字分子名 | [^4] |

## 四氮杂环芳烷从深蓝到窄带黄光的跨度与大环取向综述

同样基于四氮杂环芳烷（四氮环蕃）大环框架，硼嵌入方式可将发射从深蓝跨度至黄光：[[ni-2026-dpn2b-dpn4b|Ni 等的间位 B–π–B 大环 DPN2B 与 DPN4B]] 在稀甲苯中给出 451 nm／22 nm 和 442 nm／25 nm 深蓝发射，但 PhCzBCz 溶液加工直接器件 EQE 较低（6.4% 与 4.0%），且加入 DMAc-DPS 敏化会使 CIE y 由 0.07 升至 0.13；而[[hu-2025-hbn|Hu 等的共轭双硼四氮环蕃 HBN]] 则落在 580 nm 黄光区，经 30 wt% Bt₂Ir(acac) 磷光敏化后既保持 25 nm 窄带，又将峰值与 1,000 cd/m² EQE 提至 36.1% 和 15.9%。结合[[tribncz-preprint-three-mr-units|C₃ 对称三核 TriBNCz]]、[[feng-2024-tadf-macrocycles-review|大环 TADF 综述]]与[[liu-carbonyl-macrocycle-perspective|羰基大环观点文章]]来看，成环往往同时改变分子刚性、溶解度与水平偶极取向（如大环 13 水平取向 80%），归因时须在同主体下并列开链对照的薄膜 PLQY 与角分辨取向测量。[^2][^6][^3][^7][^8][^4]

::: wiki-related
- [[holdsworth-2026-enbobo|大环共价包覆 EnBOBO 的蓝光与主体依赖]]
- [[ni-2026-dpn2b-dpn4b|大环双硼 DPN2B 和四硼 DPN4B 的深蓝溶液器件]]
- [[hu-2025-hbn|双硼四氮环蕃 HBN 的窄带黄光 OLED]]
- [[tribncz-preprint-three-mr-units|C3 对称 TriBNCz 三发光核的溶液加工策略]]
- [[feng-2024-tadf-macrocycles-review|大环 TADF 发光体的结构与 OLED 应用综述]]
- [[liu-carbonyl-macrocycle-perspective|羰基 TADF 大环的取向与效率]]
:::

::: wiki-sources
[^1]: 大环共价包覆 EnBOBO 的蓝光与主体依赖，[电子页 7，Table 2：TDBA-PAS 与 TDBA-SPQ 两组敏化架构对照](../raw/imports/papers/holdsworth-2026-enbobo.pdf#page=7)。
[^2]: 大环双硼 DPN2B 和四硼 DPN4B 的深蓝溶液器件，[电子页 1，四氮杂环芳烷结构与甲苯光谱](../raw/imports/papers/ni-2026-dpn2b-dpn4b.pdf#page=1)。
[^3]: 双硼四氮环蕃 HBN 的窄带黄光 OLED，[电子页 7，Table 2：2 wt% HBN 直接与 Bt2Ir(acac) 敏化器件](../raw/imports/papers/hu-2025-hbn.pdf#page=7)。
[^4]: 羰基 TADF 大环的取向与效率，[电子页 4，大环 13 的水平取向与器件效率汇整](../raw/imports/papers/liu-carbonyl-macrocycle-perspective.pdf#page=4)。
[^5]: 大环共价包覆 EnBOBO 的蓝光与主体依赖，[电子页 9，Conclusion：时间分辨光谱与近程屏蔽机理](../raw/imports/papers/holdsworth-2026-enbobo.pdf#page=9)。
[^6]: 大环双硼 DPN2B 和四硼 DPN4B 的深蓝溶液器件，[电子页 7，Table 2：PhCzBCz 溶液加工直接与敏化器件](../raw/imports/papers/ni-2026-dpn2b-dpn4b.pdf#page=7)。
[^7]: C3 对称 TriBNCz 三发光核的溶液加工策略，[电子页 2，摘要：三核结构、490 nm／25 nm 光谱与成膜设计](../raw/imports/papers/tribncz-preprint-three-mr-units.pdf#page=2)。
[^8]: 大环 TADF 发光体的结构与 OLED 应用综述，[电子页 12，Conclusion and Outlook：成环对非辐射衰减、取向与 CPL 的作用](../raw/imports/papers/feng-2024-tadf-macrocycles-review.pdf#page=12)。
:::
