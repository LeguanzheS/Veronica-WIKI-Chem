---
page_id: qao-sulfone-phosphinine-working-brightness.md
title: 无硼的羰基氮（QAO／DiKTa）、砜基锁定与氮杂磷杂环骨架，为什么甲苯里能压到 17–20 nm、进薄膜和工作亮度后却容易分化？
aliases:
  - 羰基氮 QAO／DiKTa、砜基锁定 TP-SDO 与氮杂磷杂环的固态展宽及工作亮度滚降对照
keywords:
  - QAO
  - 砜基锁定
  - TP-SDO
  - 氮杂磷杂环
  - MTDMQAO
  - PhCz-DiKTa
  - 固态展宽
---

# 无硼的羰基氮（QAO／DiKTa）、砜基锁定与氮杂磷杂环骨架，为什么甲苯里能压到 17–20 nm、进薄膜和工作亮度后却容易分化？

## 简介

::: wiki-intro
不依赖硼原子，改以羰基／胺（QAO、DiKTa）、砜基并环（TP-SDO）或羰基功能化氮杂磷杂环（P 中心调控）同样能构建短程多重共振，在稀甲苯中将半峰宽压至 17–20 nm。跨六篇原始实验与研究评述并读可见，无硼极性羰基／砜／磷杂环面临两大共同关卡：从稀甲苯进入极性掺杂膜时易发生 10–18 nm 的固态极化展宽，以及 k_RISC 偏慢导致直接器件在 1,000 cd/m² 工作亮度下剧烈分化。[^1][^2][^3][^4]
:::

::: wiki-infobox
- 无硼杂原子核：苯基咔唑修饰 DiKTa／QAO、三嗪修饰 MTDMQAO、砜基并环（TP-SDO／2TP-SDO）、羰基氮杂磷杂环（2O／c4O）、非稠合共轭二烯 C=O/N（NF-CON2）
- 归档红线：研究点评／评述短文（Highlight）严禁计为第二次独立实验；正文排印异文（如 PE 15.0 对表值 10.0 lm/W）以原始数据表为准
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [PhCz-DiKTa](/molecules/LIB-B8564EDF1FFC8D51) |
| 分子与性质 | [PhCz-O-DiKTa](/molecules/LIB-AABA6305AC9A920E) |

## 从稀甲苯 19–20 nm 到固态掺杂膜 30–37 nm 的极性展宽与抗浓位阻

含 C=O 或 SO₂ 极性基团的无硼多重共振核在非极性稀甲苯中往往呈现媲美硼氮体系的超窄线宽，但进入固态主体后对局域偶极环境更为敏感：[[zysman-colman-mtdmqao-highlight|Zysman-Colman 对 MTDMQAO 的研究点评]]直观提炼了这一环境代价——同一分子从甲苯（455 nm／19 nm）换入 10 wt% mCP 薄膜后（膜 PLQY 99%，τ_d = 32 μs），发射峰红移 15 nm 至 470 nm，半峰宽一口气增宽 18 nm 至 37 nm（注意该点评与[[chen-2024-mtdmqao|原始实验论文]]共享同一组数据，不可重复计入实验次数）。同样，[[wang-2026-tp-sdo|Wang 等将砜基并入羰基／氮稠核得到的蓝光 TP-SDO 与 2TP-SDO]] 在 10⁻⁵ M 甲苯中半峰宽均为 20 nm（461 与 456 nm），掺入 3 wt% SF3-TRZ 薄膜后半峰宽增至 34 与 30 nm（k_RISC 为 8.05 × 10³ 与 8.40 × 10³ s⁻¹）；压低至 1 wt% 2TP-SDO 直接 OLED 时可回收 458 nm／25 nm（CIE (0.145, 0.083)，峰值 EQE 9.2%），3 wt% 下 TP-SDO 与 2TP-SDO 峰值 EQE 升至 15.8% 与 12.9%（EL 带宽均 26 nm；注意该文与[[wang-2025-carbonyl-blue-thesis|王敏学位论文]]对应同一批六档器件，且期刊正文将 3 wt% 2TP-SDO 峰值功率效率写为 15.0 lm/W，应以 Table 2 行值 10.0 lm/W 为准）。若要在高掺量下压制 QAO 核的分子间接触展宽，[[qao-2026-asymmetric-phcz|不对称位阻修饰的 mPhCz-QAO]] 比对称 pPhCz-QAO 更稳健（10 wt% 峰值 EQE 21.7% 对 20.5%，到 15 wt% 仍维持 >20% 峰值 EQE 与约 38 nm 半峰宽）。[^4][^2][^5][^6]

| 无硼多共振分子与核类别 | 稀甲苯 PL 峰／FWHM | 固态膜或器件光谱条件 | 峰值及工作亮度 EQE 表现 | 来源 |
|---|---|---|---|---|
| MTDMQAO（研究点评核对） | 455／19 nm | 10 wt% mCP 膜：470／37 nm（PLQY 99%） | 环境切换红移 15 nm、展宽 18 nm；点评不计重复实验 | [^4] |
| TP-SDO／2TP-SDO（砜基锁定） | 461／20；456／20 nm | SF3-TRZ 1–5 wt% 直接 OLED（EL 25–30 nm） | 3 wt% 峰值 EQE 15.8%／12.9%（k_RISC ~8×10³ s⁻¹；与学位论文去重） | [^2][^5] |
| mPhCz-QAO 对 pPhCz-QAO | 不对称 对 对称位阻 | 15 wt% mPhCz-QAO EL FWHM ~38 nm | 10 wt% 峰值：21.7% 对 20.5%（不对称 15 wt% 仍 >20%） | [^6] |
| PhCz-O-DiKTa 对 PhCz-DiKTa | 氧桥修饰 对 直连 PhCz | 4 V EL：497／58 对 524／72 nm | 峰值相近（20% 对 22%），1,000 cd/m² 拉开近 4 倍（2.9% 对 11.1%） | [^1] |
| 羰基氮杂磷杂环 2O 对 c4O | P 中心与成环调控（甲苯表） | 初步直接 OLED EL FWHM：26 对 17 nm | 峰值 EQE：7.3% 对 22.8%（初步器件滚降较明显） | [^3][^7] |
| NF-CON2（非稠合二烯评述） | 非稠合共轭二烯 C=O/N | 评述转引 Lyu 等纯红器件 | 转引最高 EQE 24.7%；评述短文仅作索引不重复入库 | [^8] |

## 峰值相近时的 1,000 cd/m² 四倍分化、磷中心 17 nm 窄带与评述索引边界

在工作亮度效率核查上，[[dikta-2023-phcz-rolloff|PhCz-O-DiKTa 与 PhCz-DiKTa 的同表对照]]（馆藏 1146 预印本为同一研究）极具代表性：两台器件峰值 EQE 看似不分伯仲（20% 对 22%），但升至 1,000 cd/m² 时，PhCz-O-DiKTa 暴跌至 2.9%，而 PhCz-DiKTa 保持 11.1%，工作点效率相差近四倍（代价是 4 V 下 EL 从 497 nm／58 nm 红移展宽至 524 nm／72 nm）。在新杂原子中心探索中，[[li-2026-copn-azaphosphinine|Li 等把羰基引入氮杂磷杂环构建 2O 与成环 c4O]]（可结合[[he-2025-spectral-narrowing-review|单硼至羰基氮谱线收窄综述]]定位），c4O 将直接 OLED 的 EL 半峰宽一举压至 17 nm、峰值 EQE 提至 22.8%（2O 为 26 nm、7.3%），但作者亦坦陈无敏化初步器件滚降仍较明显。最后，对于[[xu-2026-nonfused-red-highlight|介绍非稠合共轭二烯纯红 C=O/N 分子 NF-CON2（转引最高 EQE 24.7%）的 2 页期刊评述]]，与前述 MTDMQAO 点评一样，必须将其标记为二次评述索引，防止把转引曲线再次登记为新实验记录。[^1][^3][^7][^8]

::: wiki-related
- [[dikta-2023-phcz-rolloff|PhCz 与 PhCz-O 修饰 DiKTa 的工作亮度对照]]
- [[qao-2026-asymmetric-phcz|mPhCz-QAO 与 pPhCz-QAO 的掺量耐受对照]]
- [[wang-2026-tp-sdo|砜基锁定蓝光 TP-SDO／2TP-SDO 与 SF3-TRZ 直接器件]]
- [[li-2026-copn-azaphosphinine|羰基功能化氮杂磷杂环的窄带发光]]
- [[zysman-colman-mtdmqao-highlight|MTDMQAO 研究点评 · 从甲苯到掺杂薄膜]]
- [[xu-2026-nonfused-red-highlight|非稠合羰基氮纯红发射体的研究评述]]
- [[he-2025-spectral-narrowing-review|单硼到羰基氮骨架的 MR-TADF 谱线收窄综述]]
:::

::: wiki-sources
[^1]: PhCz 与 PhCz-O 修饰 DiKTa 的工作亮度对照，[电子页 9，Table 1：20%／22% 峰值与 2.9%／11.1% 1,000 cd/m² 效率](../raw/imports/papers/dikta-2023-phcz-rolloff.pdf#page=9)。
[^2]: 砜基锁定蓝光 TP-SDO／2TP-SDO 研究，[电子页 4，Table 1：20 nm 甲苯宽度与 SF3-TRZ 薄膜速率](../raw/imports/papers/wang-2026-tp-sdo.pdf#page=4)。
[^3]: 羰基功能化氮杂磷杂环的窄带发光，[电子页 5，Table 1：稀甲苯光物理](../raw/imports/papers/li-2026-copn-azaphosphinine.pdf#page=5)。
[^4]: MTDMQAO 研究点评，[电子页 2，甲苯 455 nm／19 nm 与 10 wt% mCP 膜 470 nm／37 nm 对照](../raw/imports/papers/zysman-colman-mtdmqao-highlight.pdf#page=2)。
[^5]: 砜基锁定蓝光 TP-SDO／2TP-SDO 研究，[电子页 5，Table 2：六组直接蓝光器件数据与功率效率表值核对](../raw/imports/papers/wang-2026-tp-sdo.pdf#page=5)。
[^6]: mPhCz-QAO 与 pPhCz-QAO 的掺量耐受对照，[电子页 5，10 wt% 对照](../raw/imports/papers/qao-2026-asymmetric-phcz.pdf#page=5) · [电子页 6，Fig. 5：15 wt% >20% EQE 与 ~38 nm 带宽](../raw/imports/papers/qao-2026-asymmetric-phcz.pdf#page=6)。
[^7]: 羰基功能化氮杂磷杂环的窄带发光，[电子页 8，Fig. 6：2O 与 c4O 17 nm／22.8% 器件及滚降讨论](../raw/imports/papers/li-2026-copn-azaphosphinine.pdf#page=8)。
[^8]: 非稠合羰基氮纯红发射体研究评述，[电子页 2，Fig. 1 转引 NF-CON2 24.7% 器件与原文献索引说明](../raw/imports/papers/xu-2026-nonfused-red-highlight.pdf#page=2)。
:::
