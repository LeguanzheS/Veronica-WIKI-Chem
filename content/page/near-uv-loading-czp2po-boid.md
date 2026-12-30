---
page_id: near-uv-loading-czp2po-boid.md
title: 把掺杂比例从低浓提到 10 wt%，近紫外膦氧骨架与硼氧骨架的峰位漂移谁更小？
aliases:
  - tBCzP2PO 与 BOID-Cz-Si／BOBF-Cz-Si 近紫外高掺杂漂移对照
keywords:
  - tBCzP2PO
  - CzP2PO
  - BOID-Cz-Si
  - BOBF-Cz-Si
  - 近紫外
---

# 把掺杂比例从低浓提到 10 wt%，近紫外膦氧骨架与硼氧骨架的峰位漂移谁更小？

## 简介

::: wiki-intro
近紫外直接发光 OLED 在 1 wt% 低掺下普遍受制于主体到客体传能不充分与载流子注入失衡，提高到 10 wt% 往往能使峰值 EQE 成倍增长；但同样升至 10% 掺量，叔丁基保护的膦氧骨架仍停留在 384 nm／32 nm 近紫外区，而部分氧桥硼骨架却红移 11–29 nm 并展宽逾 60 nm 滑入紫蓝光区。[^1][^2]
:::

::: wiki-infobox
- 研究对象：mCP 中的 CzP2PO／tBCzP2PO 与 DPEPO 中的 BOID-Cz-Si／BOBF-Cz-Si／BO-2CzPh-2
- 对照指标：1% → 10% 掺量区间内峰值 EQE 增幅与 EL 峰位／带宽漂移的耦合程度
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [CzP2PO](/molecules/LIB-40978B34C709591D) |
| 分子与性质 | [tBCzP2PO](/molecules/LIB-7E54ADA5A6CA1C0E) |

## 同样把掺量提至 10% 换取效率翻倍时的光谱分化

在短波高能发光层中提高客体浓度可以直接辅助电荷传输与复合：[[ma-2024-czp2po|Ma 等的 tBCzP2PO（mCP 主体）]] 从 1% 提至 10% 时，峰值 EQE 由 7.59% 倍增至 15.1%（1,000 cd/m² 仍达 14.7%），EL 半峰宽仅由 26 nm 温和增至 32 nm，峰位保持在 384 nm 近紫外（无叔丁基对照 CzP2PO 在 10% 为 379 nm／34 nm，峰值 EQE 8.01%）。对比[[park-2026-boid-bobf|Park 等在 DPEPO 中测试的氧桥硼 BOID-Cz-Si 与 BOBF-Cz-Si]]（统一在 10 cd/m² 采集光谱）：掺量从 1 wt% 升至 10 wt% 同样使峰值 EQE 从 5.6%、6.0% 大幅跃升到 22.7%、16.8%，但 EL 分别从 409 nm／31 nm 变至 420 nm／61 nm、从 404 nm／34 nm 变至 433 nm／63 nm，半峰宽几乎翻倍。[[park-2026-bo-2czph|同主体 DPEPO 下的构象修饰版 BO-2CzPh-2]] 从 1 wt% 升至 10 wt% 时峰值 EQE 由 14.3% 升至 25.6%，峰位亦从 414 nm 移至 432 nm（带宽 50 nm）。[^1][^2][^3]

| 发射体与主体 | 1%（1 wt%）光谱与峰值 EQE | 10%（10 wt%）光谱与峰值 EQE | 1% → 10% 谱形代价 | 来源 |
|---|---|---|---|---|
| tBCzP2PO（mCP） | —／26 nm；EQE 7.59% | 384／32 nm；EQE 15.1%（1,000 cd/m² 14.7%） | 带宽仅增 6 nm，保持 <385 nm 近紫外 | [^1] |
| BOID-Cz-Si（DPEPO） | 409／31 nm；EQE 5.6% | 420／61 nm；EQE 22.7% | 红移 11 nm，带宽增 30 nm | [^2] |
| BOBF-Cz-Si（DPEPO） | 404／34 nm；EQE 6.0% | 433／63 nm；EQE 16.8% | 红移 29 nm，带宽增 29 nm | [^2] |
| BO-2CzPh-2（DPEPO） | 414／— nm；EQE 14.3% | 432／50 nm；EQE 25.6%（100 cd/m² 10.1%） | 红移 18 nm 至深蓝紫区 | [^3] |

## 证据边界

两组实验同时包含分子骨架差异（sp³ 膦氧桥 + 叔丁基位阻 vs 平面氧桥硼稠环）与主体极性差异（低偶极 mCP vs 强偶极双膦氧主体 DPEPO）。不能把 DPEPO 中 10 wt% 的大幅展宽完全归咎于氧桥硼核心本身：像[[suresh-2023-didobna|Suresh 等用 1:1 CzSi／TSPO1 双主体承载 3 wt% MesB-DIDOBNA-N]]，即可在不推高客体浓度至 10 wt% 的前提下通过双极传输把峰值 EQE 从单主体 1.5 wt% 的 9.3% 提至 16.2% 并守住 402 nm／21 nm 窄谱。近紫外排行榜不可只摘取“最高 EQE 档位”而丢掉该档位是否已经红移出近紫外窗口。[^1][^2][^4]

::: wiki-related
- [[ma-2024-czp2po|CzP2PO／tBCzP2PO 的近紫外发光与掺杂筛选]]
- [[park-2026-boid-bobf|BOID-Cz-Si 与 BOBF-Cz-Si 的紫光浓度对照]]
- [[park-2026-bo-2czph|p-BO-2Cz 与 BO-2CzPh 的紫光构象和浓度系列]]
- [[suresh-2023-didobna|DIDOBNA-N／MesB-DIDOBNA-N 从深蓝到近紫外]]
- [[near-uv-violet-mr|近紫外与深紫光多重共振设计]]
:::

::: wiki-sources
[^1]: CzP2PO／tBCzP2PO 的近紫外发光与掺杂筛选，[电子页 6，Table 2 mCP 中 1–20% 器件浓度序列](../raw/imports/papers/ma-2024-czp2po.pdf#page=6)。
[^2]: BOID-Cz-Si 与 BOBF-Cz-Si 的紫光浓度对照，[电子页 7，Table 2 DPEPO 中 1、5、10 wt% 光谱与 EQE](../raw/imports/papers/park-2026-boid-bobf.pdf#page=7)。
[^3]: p-BO-2Cz 与 BO-2CzPh 的紫光构象和浓度系列，[电子页 8，Table 2 DPEPO 中三种发射体浓度对照](../raw/imports/papers/park-2026-bo-2czph.pdf#page=8)。
[^4]: DIDOBNA-N／MesB-DIDOBNA-N 从深蓝到近紫外，[电子页 8，Table 2 CzSi/TSPO1 混合主体 3 wt% 窄谱提效方案](../raw/imports/papers/suresh-2023-didobna.pdf#page=8)。
:::
