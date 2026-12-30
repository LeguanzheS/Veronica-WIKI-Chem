---
page_id: metal-sensitizer-nudabna-tradeoff.md
title: 同样敏化 ν-DABNA，铜溴簇、线性金与铈双重态配合物的亮度和寿命口径差在哪里？
aliases:
  - Cu(I) 团簇、线性 Au(I) 与 Ce(III) 双重态敏化 ν-DABNA 的三方对照
keywords:
  - ν-DABNA
  - 铜簇
  - 金(I)
  - 铈配合物
  - LT80
  - LT50
---

# 同样敏化 ν-DABNA，铜溴簇、线性金与铈双重态配合物的亮度和寿命口径差在哪里？

## 简介

::: wiki-intro
铜溴簇、线性金(I) 卡宾与铈(III) 双重态配合物都能把蓝光终端 ν-DABNA 的峰值外量子效率推上 28.7%–30.2% 并保持 18.7–20 nm 窄谱，但三篇论文报告的高亮度测量点（1,000 vs 2,000 cd/m²）与寿命测试架构（同栈封装 LT80 vs 另换主体的未封装手套箱 LT50）无一相同。[^1][^2][^3]
:::

::: wiki-infobox
- 固定终端：蓝光多重共振发射体 ν-DABNA（掺量 1–1.5 wt%）
- 三方差异：高亮度采集点（1,000 vs 2,000 cd/m²）、寿命阈值（LT80 vs LT50）、封装及主体是否与主效率表同栈
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [ν-DABNA](/molecules/LIB-825A000A545C13BC) |

## 峰值效率相近（28.7%–30.2%）下的逐项条件拆解

三项非铂族金属敏化 ν-DABNA 的峰值效率差距不足 1.5 个百分点，直接拼成单列排行榜极易掩盖实验差异：[[cu-br-cluster-dabna|铜溴簇研究]]在 mCP 单主体中把 1,000 cd/m² 的 EQE 从无敏化的 11.7% 提至 20%（EL 473 nm／18.7 nm），正文如实指出敏化谱带底部仍留有铜簇低能拖尾；[[heo-2022-au-dippbzi|Heo 等的线性 Au(I) 配合物]] 在 6:4 双主体中以 20 wt% Au(I) 敏化 1.5 wt% ν-DABNA（EL 475 nm／20 nm），主表报告的高亮度工作点设在更严苛的 2,000 cd/m²（仍达 22.2%，同条件有机 t-DABNA 敏化对照仅 3.1%），并在同架构初始 1,000 cd/m² 下测得 LT80 = 11 h（有机对照 0.9 h）；[[sun-2024-ce-doublet|Sun 等的 Ce-2 双重态敏化]] 在 TCTA／DPEPO 共主体中以 10 wt% Ce-2 敏化 1 wt% ν-DABNA（EL 471 nm／20 nm），1,000 cd/m² 的 EQE 由 7.8% 跃升至 25.6%，但其 9.1 h 的寿命数据并非测自 TCTA／DPEPO 效率器件，而是换用另一套 SiCzCz 主体（DSF II，峰值 EQE 28.9%）在氮气手套箱内对未封装器件测得的 LT50（无敏化同栈仅 7 min）。[^1][^2][^3][^4]

| 金属敏化剂 | 效率表发光层组成 | EL 峰／FWHM（nm） | 峰值 EQE（%） | 原文报告高亮度 EQE | 原文寿命数据及测试边界 | 来源 |
|---|---|---|---:|---|---|---|
| Cu₂Br₂ 卤化铜簇 | mCP + 铜簇 + ν-DABNA | 473／18.7 | 28.7 | 1,000 cd/m²: 20%（无敏化 11.7%） | 未并列工作寿命；光谱含低能拖尾 | [^1] |
| 线性 Au(I) 配合物 | 6:4 双主体: 20 wt% Au: 1.5 wt% ν-DABNA | 475／20 | 30.2 | 2,000 cd/m²: 22.2%（t-DABNA 对照 3.1%） | 同栈初始 1,000 cd/m² LT80 = 11 h | [^2] |
| Ce-2 双重态配合物 | TCTA/DPEPO: 10 wt% Ce-2: 1 wt% ν-DABNA | 471／20 | 30.0 | 1,000 cd/m²: 25.6%（无敏化 7.8%） | 另换 SiCzCz 栈未封装 1,000 cd/m² LT50 = 9.1 h | [^3][^4] |

## 证据边界

比较“Au(I) 的 11 h”与“Ce(III) 的 9.1 h”时存在两处方向相反的不可比因素：LT80（仅衰减 20%）严于 LT50（衰减 50%），偏向对 Au(I) 不利；而未封装手套箱测试比常规封装测试更容易混入环境影响且主体改为 SiCzCz，又对 Ce-2 形成独立约束。欲客观评估廉价铜／稀土与线性金在蓝光敏化中的优劣，可连同[[vdabna-research-map|ν-DABNA 主体与有机／氘代敏化脉络]]在同一 SiCzCz:SiTrzCz2 标准封装堆栈中统一采集 1,000、2,000 cd/m² 效率及 LT80。

::: wiki-related
- [[cu-br-cluster-dabna|铜溴簇从直接绿光发射到敏化 ν-DABNA 蓝光]]
- [[heo-2022-au-dippbzi|线性 Au(I) 络合物敏化 ν-DABNA 与 4F-BN]]
- [[sun-2024-ce-doublet|Ce-2 双重态敏化 ν-DABNA 与两套器件结构]]
- [[coinage-lanthanide-sensitization|铜簇、线性金与稀土双重态敏化]]
- [[nudabna-sensitizer-brightness|固定 ν-DABNA，敏化收益会随亮度改变吗？]]
:::

::: wiki-sources
[^1]: 铜溴簇从直接绿光发射到敏化 ν-DABNA 蓝光，[电子页 8，表 3 与图 6 mCP 中敏化 ν-DABNA 数据](../raw/imports/papers/cu-br-cluster-dabna.pdf#page=8)。
[^2]: 线性 Au(I) 络合物敏化 ν-DABNA 与 4F-BN，[电子页 5，Table 2 2,000 cd/m² 效率与初始 1,000 cd/m² LT80](../raw/imports/papers/heo-2022-au-dippbzi.pdf#page=5)。
[^3]: Ce-2 双重态敏化 ν-DABNA 与两套器件结构，[电子页 5，Table 1 TCTA/DPEPO 效率器件数据](../raw/imports/papers/sun-2024-ce-doublet.pdf#page=5)。
[^4]: Ce-2 双重态敏化 ν-DABNA 与两套器件结构，[电子页 8，SiCzCz 架构 DSF II 未封装 LT50 测试条件](../raw/imports/papers/sun-2024-ce-doublet.pdf#page=8)。
:::
