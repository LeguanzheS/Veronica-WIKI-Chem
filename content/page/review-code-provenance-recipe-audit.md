---
page_id: review-code-provenance-recipe-audit.md
title: 综述文献中的分子代号溯源、相邻层错位与实验去重准则
aliases:
  - 从综述汇总表回查原始器件配方的方法学
  - 综述简称歧义、层名错位与单浓度配对核查
keywords:
  - 数据溯源
  - 综述核查
  - DABNA-1
  - DABNA-2
  - DBNDS-DFPh
  - 数据报告规范
---

# 综述文献中的分子代号溯源、相邻层错位与实验去重准则

## 简介

::: wiki-intro
多篇大型中英文综述为多重共振材料提供了便捷的母核分组、合成路线图和分色性能大表，但在二次转引过程中常出现简称指代不明、将相邻激子阻挡层误作发光层主体、仅用局部路线编号指代化合物或省略具体掺杂浓度等现象。建立标准化的数据入库与检索流程，必须以原始实验论文的同台器件行为唯一统计单元。[^1][^2][^3][^4][^5]
:::

::: wiki-infobox
- 常见转引偏差：简称省略后缀（DABNA → 1 或 2）、阻挡层误填为主体（mCP 误代 mCBP）、跨浓度拼合最优指标
- 入库铁律：综述表仅作溯源索引不计重复实验次数、局部数字／路线编号不建全局分子实体、跨色线宽须保峰位换算能量
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [DABNA-1](/molecules/LIB-A501B12F12E27B46) |
| 分子与性质 | [DABNA-2](/molecules/LIB-5512FEB79E823C50) |

## 简称消歧、阻挡层误记为主体与局部路线编号隔离

以最常被二次引用的[[hatakeyama-2016|2016 年 DABNA-1／DABNA-2 原始论文]]为例，四篇综述展示了典型的溯源核查场景：[[oled-review-dabna-identity|一篇中文发光材料综述]]仅写简称“DABNA”并列出 13.7% 最大 EQE 与 28 nm 半峰宽——由于原论文中 1 wt% DABNA-1（13.5%）与 DABNA-2（20.2%）的 EL 半峰宽同为 28 nm，单靠线宽无法唯一定位分子，且 13.7% 与原文 13.5% 的细微出入不能反向覆盖原始记录；[[bn-pah-review-dabna2|硼氮多环芳烃综述]]同时给出 EQE 20.2%、28 nm 与 CIE (0.12, 0.13)，即可唯一定位至 1 wt% DABNA-2 器件。更隐蔽的层序错位出现在[[deep-blue-review-host-check|深蓝窄带发射体综述]]中：该文将 DABNA-1 发光层写为“mCP 掺杂 1 wt%”，回查 2016 年原文第 3 页可见 15 nm mCP 实为相邻层，真正的 20 nm 发光层主体是 mCBP——若按综述直接入库，就会凭空制造出一组从未做过的“mCP 对 mCBP 主体对照”。此外，[[borissov-heterocyclic-nanographenes|Borissov 等的杂环纳米石墨烯长篇综述]]用路线编号 211.3 的取代变体指代 DABNA-2（211.4–211.5 另属咔唑衍生物），[[biagiotti-doped-nanographene|Biagiotti 等的合成综述]]在路线 9 中将前体 36 与产物 38–40 同图编排，此类综述内部编号严禁直接升级为全局分子名。[^1][^6][^2][^7][^8]

| 综述文献与核查场景 | 综述表／正文记载字样 | 回查原始论文核实结果 | 数据库处理准则 | 来源 |
|---|---|---|---|---|
| 中文发光综述（DABNA 简称） | “DABNA”：EQE 13.7%，FWHM 28 nm | 原文 1 wt% DABNA-1 为 13.5%／28 nm，DABNA-2 为 20.2%／28 nm | 不覆盖原文 13.5%；按峰位与色坐标消歧 | [^1] |
| 深蓝窄带综述（相邻层错位） | DABNA-1：“mCP 掺杂 1 wt%”，CIE (0.13, 0.09) | 原文 15 nm mCP 为相邻层，20 nm 发光层主体实为 mCBP | 沿用原文 mCBP 主体，防止伪造跨主体对照 | [^2] |
| BN-PAH 综述与 Chem. Rev. 综述 | 明列 DABNA-2（20.2%，(0.12, 0.13)）或编号 211.3 | 准确对应原文 1 wt% DABNA-2（避免与 5 wt% 或 211.4 混淆） | 综述只作引文线索，不增加独立实验计数 | [^6][^7] |
| 合成路线综述与母核分类综述 | 路线 9（36／38–40）；4F-ν-DABNA／m-DBCz／BNO3 跨色并列 | 前体勿享产物量子产率；18／32／40 nm 跨越蓝绿红三波段 | 跨色比较半峰宽必须保留峰位以换算能量宽度 | [^8][^9] |
| Ye 等 48 条绿光硼氮汇总表 | DBNDS-DFPh：524.6 nm／19.9 nm，EQE 36.0%，CIE y = 0.75 | 对应[[wu-2025-dbnds|Wu 等原文]] 3 wt% 直接器件（1 wt% 为 y = 0.76、34.5%） | 严禁把 1 wt% 最优色度与 3 wt% 最高效率拼成一台器件 | [^3] |

## 单台器件浓度锁定与标准化报告规范

在专题分色汇总表中，[[ye-green-bn-survey|Ye 等整理的 48 个绿光硼氮条目]]在表 2 并列了同为 524.6 nm 的 DBNDS-TPh、DFPh 与 CNPh（EQE 35.2%、36.0%、30.6%，CIE y 均为 0.75）：回查原始浓度系列即可确认 36.0% 专属 3 wt% DFPh 直接器件，而该分子的最高色纯度 y = 0.76 出现在 1 wt%（EQE 34.5%），任何“取各浓度单项冠军拼成一行材料属性”的做法都会破坏器件物理一致性。结合[[bn-review-2023-core|硼氮母核分类综述]]与[[hall-2026-mr-primer|Hall 与 Zysman-Colman 撰写的《Nature Reviews Methods Primers》方法导论]]，规范的多重共振数据存档应将合成表征、激发态动力学（注明温区、气氛与拟合模型）、计算基准以及 OLED／激光／LEC 具体器件配方分层记录。[^3][^9][^5]

::: wiki-related
- [[oled-review-dabna-identity|综述中的 DABNA 简称能否对应到具体器件]]
- [[deep-blue-review-host-check|深蓝窄带综述中的 DABNA-1 主体与相邻层核查]]
- [[bn-pah-review-dabna2|从硼氮多环芳烃综述定位 DABNA-2 的原始器件]]
- [[borissov-heterocyclic-nanographenes|如何从纳米石墨烯编号定位 DABNA-2]]
- [[biagiotti-doped-nanographene|从底物编号追踪杂原子纳米石墨烯的合成路线]]
- [[bn-review-2023-core|硼氮窄带发射体如何按母核和外围取代分组]]
- [[ye-green-bn-survey|从 48 个绿光条目回查器件配方]]
- [[hall-2026-mr-primer|MR-TADF 实验、计算与数据报告方法]]
:::

::: wiki-sources
[^1]: 综述中的 DABNA 简称核查，[电子页 6，DABNA 简称与 13.7%／28 nm 转引表述](../raw/imports/papers/oled-review-dabna-identity.pdf#page=6)。
[^2]: 深蓝窄带综述中的主体核查，[电子页 29，DABNA-1 误记为 mCP 主体表述](../raw/imports/papers/deep-blue-review-host-check.pdf#page=29) · [原始论文电子页 3](../raw/imports/papers/hatakeyama-2016.pdf#page=3)。
[^3]: Ye 等 48 个绿光条目综述，[电子页 9，表 2：编号 31–48 及 DBNDS 系列 524.6 nm 对照](../raw/imports/papers/ye-green-bn-survey.pdf#page=9)。
[^4]: Hatakeyama 等（2016），[电子页 3，DABNA-1/2 器件层序与效率](../raw/imports/papers/hatakeyama-2016.pdf#page=3) · [电子页 4，续表](../raw/imports/papers/hatakeyama-2016.pdf#page=4)。
[^5]: MR-TADF 实验、计算与数据报告方法，[电子页 4，Experimentation](../raw/imports/papers/hall-2026-mr-primer.pdf#page=4) · [电子页 21，Reproducibility and data deposition](../raw/imports/papers/hall-2026-mr-primer.pdf#page=21)。
[^6]: 从硼氮多环芳烃综述定位 DABNA-2，[电子页 8，DABNA-2 20.2% EQE 与 (0.12, 0.13) 色坐标记录](../raw/imports/papers/bn-pah-review-dabna2.pdf#page=8)。
[^7]: Borissov 等杂环纳米石墨烯综述，[电子页 103，路线 211.3（DABNA-2）与 211.4–211.5 咔唑类似物区分](../raw/imports/papers/borissov-heterocyclic-nanographenes.pdf#page=103)。
[^8]: Biagiotti 等杂原子纳米石墨烯合成综述，[电子页 7，路线 9 前体 36 与产物 38–40 结构关系](../raw/imports/papers/biagiotti-doped-nanographene.pdf#page=7)。
[^9]: 硼氮窄带发射体母核分类综述，[电子页 2，蓝绿红跨色峰值与半峰宽示例](../raw/imports/papers/bn-review-2023-core.pdf#page=2) · [电子页 3，母核与对位取代分类](../raw/imports/papers/bn-review-2023-core.pdf#page=3)。
:::
