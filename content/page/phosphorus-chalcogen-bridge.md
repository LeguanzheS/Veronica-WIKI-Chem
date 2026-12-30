---
page_id: phosphorus-chalcogen-bridge.md
title: 膦氧与膦硫杂环桥锁
aliases:
  - P=O／P=S／P=Se 磷杂环修饰
  - 含磷硫族桥联多共振发光体
keywords:
  - 磷杂环
  - 磷氧
  - 磷硫
  - RISC
  - 超荧光
---

# 膦氧与膦硫杂环桥锁

## 简介

::: wiki-intro
将四面体五价磷中心（P=O、P=S、P=Se）作为环内桥锁或柔性 phenophosphazinine 外围给体接入多重共振骨架，能够同时借助非平面几何抑制聚集并利用磷上硫族重原子调节自旋轨道耦合与反向系间窜越速率。[^1][^2]
:::

::: wiki-infobox
- 结构位置：环内 P(=X) 刚性桥锁（X = O, S, Se）vs 外接柔性含磷给体（NPO／NPS）
- 权衡焦点：P=O → P=S → P=Se 加速 RISC 时，需同步核查辐射量子产率与敏化架构匹配
:::

## 磷上氧／硫／硒替换的速率增益与猝灭边界

[[hong-2025-nbnpx|Hong 等的 NBNPO／NBNPS／NBNPSe 磷杂环锁定系列]]在同一骨架上把 P=O 依次换成 P=S 和 P=Se：5 wt% mCBP 薄膜的 k_RISC 由 5.92 × 10⁴ 经 4.62 × 10⁵ 跃升两个数量级至 9.91 × 10⁶ s⁻¹，但稀甲苯带宽在硒代物上由 19 nm 增至 27 nm，且 3 wt% mCBP 直接器件峰值 EQE 由 22.4%、20.5% 骤降至 5.2%。即便改用 m4TCzPhBN 敏化，1,000 cd/m² 下最高效率也落在硫代 NBNPS（19.5%，高于氧代 14.7% 和硒代 11.1%）。速率最快并不等价于器件最优。[^3][^1][^4]

| 系列与分子对照 | 薄膜 k_RISC（s⁻¹） | 器件配方与架构 | EL 峰／FWHM（nm） | EQE 峰值／1,000 cd/m²（%） | 来源 |
|---|---|---|---|---|---|
| NBNPO／NBNPS／NBNPSe | 5.92×10⁴／4.62×10⁵／9.91×10⁶（5 wt% mCBP） | mCBP + m4TCzPhBN 敏化 | 467／22；472／27；472／33 | 32.4／14.7；31.6／19.5；11.2／11.1 | [^3][^1][^4] |
| BNCz-NPO vs BNCz-NPS | 1.6×10⁵ vs 2.7×10⁵（3 wt% PhCzBCz） | HF-II 层间（NPO）vs HF-I 共掺（NPS） | 480／26 vs 480／30 | 37.6／12.0 vs 31.9／26.4 | [^2][^5] |
| BNO-NPS vs BNOCz-NPS | 2.8×10³ vs 8.9×10³（10 wt% PPF） | PPF: 25 wt% 3Cz2BN: 2 wt% 终端 | 451／34 vs 453／26 | 28.2／15.0 vs 32.9／16.6 | [^6][^7] |

## 外接柔性磷氧／磷硫给体的架构反转与母核并环对照

[[xing-2024-bncz-npo-nps|Xing 等的 BNCz-NPO／BNCz-NPS 研究]]固定 BNCz 母核比较柔性含 P=O 与 P=S 给体：峰值冠军来自 BNCz-NPO 的 PPF:PPCz-Trz 独立薄层敏化器件 HF-II（37.6%），但 1,000 cd/m² 冠军却是 BNCz-NPS 的 5TCzBN 同层共掺器件 HF-I（26.4% vs HF-II 的 12.0%）。[[deng-2026-bno-nps-preprint|Deng 等的预印本]]则固定同一 NPS 磷硫给体，在 B/N/O 核心上比较并合咔唑前后的 BNO-NPS 与 BNOCz-NPS：在相同 PPF／25 wt% 3Cz2BN／2 wt% 终端配方下，核心并咔唑使延迟寿命由 397 缩至 126 μs，并将 EL 带宽由 34 压窄至 26 nm。两套控制变量互补，阅读时需将给体氧硫差异与核心刚性差异分开归因。[^2][^5][^6][^7]

::: wiki-related
- [[hong-2025-nbnpx|NBNPO／NBNPS／NBNPSe 的磷杂环锁定]]
- [[xing-2024-bncz-npo-nps|BNCz-NPO 和 BNCz-NPS 的柔性给体与蓝光敏化]]
- [[deng-2026-bno-nps-preprint|BNO-NPS／BNOCz-NPS 的并咔唑骨架与深蓝敏化]]
- [[fan-2026-bczbn-phosphorus|氧化膦与硫化膦桥连 BCzBN 的天蓝光对照]]
:::

::: wiki-sources
[^1]: NBNPO／NBNPS／NBNPSe 的磷杂环锁定，[电子页 6，Table 1 甲苯光谱、5 wt% mCBP 速率与 3 wt% 直接器件](../raw/imports/papers/hong-2025-nbnpx.pdf#page=6)。
[^2]: BNCz-NPO 和 BNCz-NPS 的柔性给体与蓝光敏化，[电子页 6，Table 1 溶液与 3 wt% PhCzBCz 薄膜速率](../raw/imports/papers/xing-2024-bncz-npo-nps.pdf#page=6)。
[^3]: NBNPO／NBNPS／NBNPSe 的磷杂环锁定，[电子页 5，5 wt% mCBP 掺杂膜量子产率与 k_RISC 数值正文](../raw/imports/papers/hong-2025-nbnpx.pdf#page=5)。
[^4]: NBNPO／NBNPS／NBNPSe 的磷杂环锁定，[电子页 7，Table 2 m4TCzPhBN 敏化器件效率对照](../raw/imports/papers/hong-2025-nbnpx.pdf#page=7)。
[^5]: BNCz-NPO 和 BNCz-NPS 的柔性给体与蓝光敏化，[电子页 8，Table 2 直接、共掺 HF-I 与分层 HF-II 数据](../raw/imports/papers/xing-2024-bncz-npo-nps.pdf#page=8)。
[^6]: BNO-NPS／BNOCz-NPS 的并咔唑骨架与深蓝敏化，[电子页 13，Table 1 10 wt% PPF 薄膜动力学](../raw/imports/papers/deng-2026-bno-nps-preprint.pdf#page=13)。
[^7]: BNO-NPS／BNOCz-NPS 的并咔唑骨架与深蓝敏化，[电子页 17，Table 2 3Cz2BN 敏化深蓝器件效率与色度](../raw/imports/papers/deng-2026-bno-nps-preprint.pdf#page=17)。
:::
