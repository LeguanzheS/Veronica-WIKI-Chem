---
page_id: bncz-aza-ring-green-sensitization.md
title: 含氮杂芳环扩展 BNCz 时，氮原子增多能同时压窄绿光谱带和提升敏化高亮效率吗？
aliases:
  - 外围含氮 π 扩展 BNCz-BQ／PQ／PMQ 与中心环嵌氮 Py-BN／Pm-BN 对照
keywords:
  - BNCz-PQ
  - BNCz-PMQ
  - Py-BN
  - Pm-BN
  - 氮嵌入
---

# 含氮杂芳环扩展 BNCz 时，氮原子增多能同时压窄绿光谱带和提升敏化高亮效率吗？

## 简介

::: wiki-intro
在多重共振骨架中增加氮原子数量，既没有统一的波长方向，也没有单调的窄化规律：中心苯环嵌氮可连续深蓝移逾 60 nm 却压低直接效率，而外围 π 扩展环上氮原子过多反而激活振动展宽，把绿光薄膜半峰宽从 27 nm 拉宽到 38 nm。[^1][^2]
:::

::: wiki-infobox
- 研究对象：外围含氮 π 扩展系列 BNCz-BQ／PQ／PMQ 与中心环嵌氮系列 3tCzBN／Py-BN／Pm-BN
- 对照结论：嵌氮位置（中心核 vs 外围扩展环）与氮原子数共同决定波长和振动耦合方向
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [Py-BN](/molecules/LIB-1DA1EC2C34057782) |
| 分子与性质 | [Pm-BN](/molecules/LIB-62C7B28E15DC5968) |

## 外围含氮 π 扩展中的非单调带宽变化

[[zhang-2026-bncz-aza|BoHua Zhang 等在 BNCz 外围做含氮杂芳环 π 扩展，对比 BNCz-BQ、BNCz-PQ 与氮更多的 BNCz-PMQ]]：在 1 wt% DMAC-BP 掺杂薄膜中，发射峰依次为 513、510、520 nm，半峰宽依次为 28、27、38 nm——适度嵌氮的 BNCz-PQ 最窄，继续增加氮位点的 BNCz-PMQ 反而显著展宽 11 nm。选用窄带优胜者 BNCz-PQ（1 wt% 掺入 DMAC-BP）做器件对照，单主体直接器件在 1,000 与 10,000 cd/m² 的 EQE 为 19.2% 与 15.9%；引入 2 wt% Ir(ppy)₃ 磷光辅助敏化后，在保持 508 nm／27 nm 窄谱的同时把两档高亮度效率提升至 27.1% 与 23.6%（未封装空气中初始 1,000 cd/m² 的 LT80 约 16.5 h）。[^1][^3][^4][^5]

| 系列与分子 | 嵌氮区域 | 薄膜 PL 峰／FWHM（nm） | 直接器件峰值／1,000 cd/m² EQE（%） | 敏化后 1,000 cd/m² EQE（%） | 来源 |
|---|---|---|---|---|---|
| BNCz-BQ ／ -PQ ／ -PMQ | 外围含氮 π 扩展 | 513／28；510／27；520／38（1 wt% DMAC-BP） | BNCz-PQ: — ／ 19.2 | BNCz-PQ + 2 wt% Ir(ppy)₃: 27.1 | [^1][^3][^4] |
| 3tCzBN（无中心吡啶氮参照） | 中心苯环 | 甲苯 PL 472／22 | — | — | [^2] |
| Py-BN（中心单氮嵌入） | 中心吡啶环 | 446／23（1 wt% DOBNA-OAr；甲苯 440／14） | 15.8 ／ 3.9 | + 20 wt% TDBA-PAS: 16.1（峰值 27.7） | [^2][^6] |
| Pm-BN（中心双氮嵌入） | 中心嘧啶环 | 414／20（1 wt% DOBNA-OAr；甲苯 409／13） | 5.8 ／ — | — | [^2][^6] |

## 中心环嵌氮的连续深蓝移与慢 RISC 代价

与之相对，[[cai-2024-py-pm-bn|Cai 等把一或两个氮直接嵌进 3tCzBN 的中心苯环得到 Py-BN 与 Pm-BN]]：甲苯 PL 从 472 nm／22 nm 连续大幅蓝移并压窄至 440 nm／14 nm 和 409 nm／13 nm；但在 1 wt% DOBNA-OAr 薄膜中，两者估算 k_RISC 仅为 6.4 × 10³ 与 4.2 × 10³ s⁻¹，直接器件峰值 EQE 从 Py-BN 的 15.8%（1,000 cd/m² 仅 3.9%）进一步跌至 Pm-BN 的 5.8%，同样需要 20 wt% TDBA-PAS 敏化才能把 Py-BN 在 1,000 cd/m² 的效率拉回 16.1%。[^2][^6]

## 证据边界

“氮掺杂多共振分子”涵盖中心核嵌氮（拉低 HOMO 实现深蓝–紫光但减慢 RISC）、三亚苯湾／边嵌氮以及外围扩展环嵌氮三类电子结构完全不同的改造，建立描述符或总结经验规律时必须按嵌氮拓扑位点分群。

::: wiki-related
- [[zhang-2026-bncz-aza|BNCz-BQ／PQ／PMQ 的含氮 π 扩展与绿光敏化]]
- [[cai-2024-py-pm-bn|Py-BN 与 Pm-BN 的中心氮嵌入和深蓝器件]]
- [[bn-tp-aza-site-doping|在三亚苯多环骨架的边缘或湾位嵌氮，直接发光与 DACT-II 敏化的排名一致吗？]]
- [[vibronic-mode|振动模式与电子态耦合]]
:::

::: wiki-sources
[^1]: BNCz-BQ／PQ／PMQ 的含氮 π 扩展与绿光敏化，[电子页 8，Table 1 甲苯与 1 wt% DMAC-BP 薄膜光物理](../raw/imports/papers/zhang-2026-bncz-aza.pdf#page=8)。
[^2]: Py-BN 与 Pm-BN 的中心氮嵌入和深蓝器件，[电子页 4，Table 1 甲苯与 DOBNA-OAr 薄膜光谱及速率](../raw/imports/papers/cai-2024-py-pm-bn.pdf#page=4)。
[^3]: BNCz-BQ／PQ／PMQ 的含氮 π 扩展与绿光敏化，[电子页 9，三种分子薄膜带宽与 Ir(ppy)₃ 辅助敏化配方](../raw/imports/papers/zhang-2026-bncz-aza.pdf#page=9)。
[^4]: BNCz-BQ／PQ／PMQ 的含氮 π 扩展与绿光敏化，[电子页 10，Table 2 1,000 与 10,000 cd/m² 效率对比](../raw/imports/papers/zhang-2026-bncz-aza.pdf#page=10)。
[^5]: BNCz-BQ／PQ／PMQ 的含氮 π 扩展与绿光敏化，[电子页 11，未封装器件初始 1,000 cd/m² 下 LT80 ≈ 16.5 h](../raw/imports/papers/zhang-2026-bncz-aza.pdf#page=11)。
[^6]: Py-BN 与 Pm-BN 的中心氮嵌入和深蓝器件，[电子页 6，Table 2 直接与 TDBA-PAS 敏化器件效率](../raw/imports/papers/cai-2024-py-pm-bn.pdf#page=6)。
:::
