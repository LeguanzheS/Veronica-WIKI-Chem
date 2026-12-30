---
page_id: narrowband-yellow-nanographene-vs-sensitized.md
title: 570–590 nm 窄带黄橙光器件，该走无延迟双硼纳米石墨烯还是邻位双硼与中心对称磷光敏化？
aliases:
  - 窄带黄光与橙光多重共振体系的纳米石墨烯、亚胺调色及磷光敏化对照
keywords:
  - 窄带黄光
  - 橙光 OLED
  - ch-TABNA
  - QuBN
  - DBNN
  - DACz-B
---

# 570–590 nm 窄带黄橙光器件，该走无延迟双硼纳米石墨烯还是邻位双硼与中心对称磷光敏化？

## 简介

::: wiki-intro
在 570–590 nm 黄橙波段同时实现窄谱带与高亮度高效率长期存在两难：在单硼母核上堆叠强给电子芳胺虽可将发射推至 571 nm，却容易将 EL 半峰宽拉宽至 44 nm 且滚降剧烈；而刚性双硼腔嵌入纳米石墨烯虽能把黄光 EL 压至 17 nm 超窄极限，光激发下却缺乏本征延迟荧光，需要活性 TADF 主体或磷光敏化剂补齐三重态回收。[^1][^2][^3][^4]
:::

::: wiki-infobox
- 四条黄橙路线：亚胺／胺推拉调色（DACz-B）、空腔双硼纳米石墨烯（ch-TABNA）、邻位双硼（QuBN）、中心对称双核（DBNN）
- 关键权衡：ch-TABNA 保持 17 nm 超窄 EL 但需 TADF 主体提效至 21.4%；QuBN 与 DBNN 经磷光敏化在 1,000 cd/m² 维持逾 28% EQE
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [γ-Cb-B](/molecules/LIB-3928A72B3A581425) |
| 分子与性质 | [Cz-B](/molecules/LIB-49CB5AE7835A521F) |
| 分子与性质 | [TCz-B](/molecules/LIB-CB20244424077506) |
| 分子与性质 | [DACz-B](/molecules/LIB-3922F5C725EE7B7C) |
| 分子与性质 | [DBNN](/molecules/LIB-38829DEB6CDDE0BC) |

## 给电子推拉调色展宽与 17 nm 无延迟纳米石墨烯的主体依赖

早期在单硼多环骨架上通过吸电子亚胺与给电子胺做全色调控时，[[yang-2021-imine-amine|Yang 等在同一 1 wt% 蒸镀系列中覆盖了从蓝到黄的四台器件]]：蓝绿区 γ-Cb-B（461 nm／28 nm）、Cz-B（482 nm／30 nm）与 TCz-B（515 nm／30 nm，峰值 EQE 29.2%）均维持 ≤30 nm 窄带，但推至黄光端 DACz-B（571 nm）时 EL 半峰宽扩大至 44 nm，且 1,000 cd/m² 下 EQE 由峰值 19.6% 跌至 4.8%。为在黄光区锁住超窄线宽，[[keshri-2026-yellow|Keshri 与 Yasuda 在刚性前体空腔嵌入双硼制得纳米石墨烯 ch-TABNA]]：mCBP 主体中 EL 达 573 nm／17 nm，但由于光激发下未检出延迟荧光，最大 EQE 仅 12.3%；换用 TADF 活性主体 32aICTRZ 后，在不牺牲 17 nm 极窄线宽（572 nm）的前提下将最大 EQE 提升至 21.4%。[^4][^5][^1][^6]

| 黄／橙光分子与策略 | 发光层配置 | EL 峰／FWHM（nm） | 峰值／1,000 cd/m² EQE（%） | 机制与滚降特征 | 来源 |
|---|---|---|---|---|
| DACz-B（外围胺给体调色） | mCBP，1 wt% 直接（对照蓝绿同系） | 571／44 | 19.6／4.8 | 相比绿光 TCz-B（515／30 nm）明显展宽且高亮度滚降大 | [^4][^5] |
| ch-TABNA（空腔双硼纳米石墨烯） | mCBP → 32aICTRZ（TADF 主体） | 573／17 → 572／17 | 12.3／— → 21.4／— | 光激发未检出本征 DF，靠 TADF 主体辅助回收激子 | [^1][^6] |
| QuBN（邻位 B–π–B 双硼） | 2 wt% 直接 → 固定掺量 Ir(ppy)₃ 敏化 | 黄光窄带（谱形保持） | 敏化组：31.3／28.6 | 1,000 cd/m² 相对滚降由直接组 ~46% 压至敏化组 ~9% | [^2][^7] |
| DBNN（中心对称双 MR 稠核） | 激基复合主体 + PO-01 磷光敏化 | —／39（甲苯 PL 28） | 32.1／28.3 | 中心对称双核橙光，兼顾高工作亮度保持率 | [^3] |

## 邻位双硼与中心对称双核在磷光敏化下的高亮度保持率

当应用场景要求 1,000 cd/m² 实用亮度下仍保持近 30% 外量子效率时，磷光敏化多重共振终端展现出显著优势（亦可对照[[ha-2024-tbn-4bf-hf-lifetime|固定终端换 TADF 敏化剂的寿命对照框架]]）：[[qubn-2026-yellow-sensitization|邻位 B–π–B 构型的 QuBN]] 在固定 2 wt% 终端掺量引入 Ir(ppy)₃ 敏化后，发射谱形基本不变，而 1,000 cd/m² 相对峰值滚降由直接器件的约 46% 骤降至约 9%（峰值 31.3%，1,000 cd/m² 28.6%）。推向更长波橙光区的[[dbnn-2025-centrosymmetric-orange|中心对称双多重共振核 DBNN]]（甲苯 PL 半峰宽 28 nm）在激基复合主体配合 PO-01 敏化下，同样实现 32.1% 峰值 EQE 与 28.3% 的 1,000 cd/m² EQE（EL 半峰宽 39 nm）。因此，追求 <20 nm 极致黄光窄谱首选刚性纳米石墨烯配 TADF 主体，追求 1,000 cd/m² 高亮度输出则宜选磷光敏化双硼／双核终端。[^2][^7][^3]

::: wiki-related
- [[keshri-2026-yellow|双硼纳米石墨烯 ch-TABNA 的窄带黄光]]
- [[qubn-2026-yellow-sensitization|邻位硼调控 QuBN 黄光与磷光敏化对照]]
- [[dbnn-2025-centrosymmetric-orange|中心对称双多重共振单元 DBNN 的橙光器件]]
- [[yang-2021-imine-amine|亚胺与胺取代调节同系发射体的蓝到黄光]]
- [[ha-2024-tbn-4bf-hf-lifetime|tBN-4BF 直接发光与敏化器件寿命]]
:::

::: wiki-sources
[^1]: 双硼纳米石墨烯 ch-TABNA 的窄带黄光，[电子页 2，Fig. 1 空腔双硼分子路线](../raw/imports/papers/keshri-2026-yellow.pdf#page=2)。
[^2]: 邻位硼调控 QuBN 黄光与磷光敏化对照，[电子页 3，Table 1：2 wt% 直接与 Ir(ppy)3 敏化配方](../raw/imports/papers/qubn-2026-yellow-sensitization.pdf#page=3)。
[^3]: 中心对称双多重共振单元 DBNN 的橙光器件，[电子页 8，Conclusion：28 nm 甲苯谱宽与 PO-01 敏化工作点效率](../raw/imports/papers/dbnn-2025-centrosymmetric-orange.pdf#page=8)。
[^4]: 亚胺与胺取代调节同系发射体的蓝到黄光，[电子页 2，分子结构与 oCBP／mCBP 主体选择](../raw/imports/papers/yang-2021-imine-amine.pdf#page=2)。
[^5]: 亚胺与胺取代调节同系发射体的蓝到黄光，[电子页 4，Fig. 3 与 Table 2：四色器件光谱与 1,000 cd/m² 滚降](../raw/imports/papers/yang-2021-imine-amine.pdf#page=4)。
[^6]: 双硼纳米石墨烯 ch-TABNA 的窄带黄光，[电子页 5，mCBP 器件](../raw/imports/papers/keshri-2026-yellow.pdf#page=5) · [电子页 6，32aICTRZ 器件 572 nm／17 nm 与 21.4% EQE](../raw/imports/papers/keshri-2026-yellow.pdf#page=6)。
[^7]: 邻位硼调控 QuBN 黄光与磷光敏化对照，[电子页 4，Fig. 4：31.3%／28.6% 敏化效率与 9% 对 46% 相对滚降](../raw/imports/papers/qubn-2026-yellow-sensitization.pdf#page=4)。
:::
