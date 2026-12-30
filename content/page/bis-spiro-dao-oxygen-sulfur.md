---
page_id: bis-spiro-dao-oxygen-sulfur.md
title: 双螺锁定的羰基氮骨架里，把氧换成硫能在保持窄谱的同时提高量子产率和速率吗？
aliases:
  - S-DAO、SS-DAO 与双螺 SS-DAO-O／SS-DAO-S 的平面化及氧硫对照
keywords:
  - SS-DAO
  - SS-DAO-O
  - SS-DAO-S
  - 羰基／氮多共振
  - 双螺结构
---

# 双螺锁定的羰基氮骨架里，把氧换成硫能在保持窄谱的同时提高量子产率和速率吗？

## 简介

::: wiki-intro
在无硼羰基／氮（DAO）核心两侧引入氧或硫连接的第二重螺环，能把核心氮中心键角和推平至 360°，使甲苯半峰宽从 21 nm 骤压至 13 nm；而在已经平面化的双螺骨架中再把螺环杂原子由氧换硫，光谱宽度保持 13 nm 不变，溶液 RISC 速率和 10 wt% 器件效率则仅发生温和微调。[^1][^2]
:::

::: wiki-infobox
- 研究对象：前序 S-DAO／SS-DAO 与双螺修饰 SS-DAO-O／SS-DAO-S
- 关键机制：核心平面化（∑∠C–N–C 由 357° → 360°）主导 8 nm 溶液窄化，螺环上 O → S 非直接共轭重原子微扰极其有限
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [S-DAO](/molecules/LIB-737D2561C2C4D1F8) |
| 分子与性质 | [SS-DAO](/molecules/LIB-E79A42755E067D96) |

## 从单包覆 S-DAO、SS-DAO 到双螺平面化核心的三步演进

将同一团队前后两代无硼羰基／氮骨架连接起来看：[[liang-2024-ss-dao|2024 年 S-DAO 与空间包裹 SS-DAO 研究]]把甲苯 PL 从 493 nm／24 nm 推至 512 nm／21 nm（PLQY 96% 与 98%），1–15 wt% mCBP 直接器件在约 1,000 cd/m² 发出 ~520 nm／24 nm 绿光（系列最高峰值 EQE 37.2%）。[[liang-2026-bis-spiro-dao|2026 年进一步在 SS-DAO 两侧锁入氧或硫螺环得到 SS-DAO-O 与 SS-DAO-S]]，基态几何计算显示中心氮的三个 C–N–C 键角之和由 SS-DAO 的 357° 展平为 360°，抑制了高 Huang–Rhys 因子的弯曲振动肩峰：同一论文同口径对照下，稀甲苯半峰宽由 SS-DAO 的 21 nm 压至 13 nm，1 wt% mCBP 直接器件 EL 半峰宽由 SS-DAO 的 24 nm（518 nm）压至 18 nm（512 nm），且跨 1–15 wt% 四档浓度 EL 线宽始终稳在 18–19 nm。[^3][^4][^5][^1][^2][^6]

| 分子代际 | 核心氮键角和 | 稀甲苯 PL 峰／FWHM（nm） | 脱氧甲苯 PLQY／k_RISC | mCBP 器件 EL 峰／FWHM 与峰值 EQE | 来源 |
|---|---|---|---|---|---|
| S-DAO（2024 前序） | — | 493／24 | 96% ／ — | — | [^3] |
| SS-DAO（2024／2026 同文对照） | 357° | 512／21（2024）；FWHM 21（2026） | 98%（2024）；1–15 wt% 膜 92%–97% | 1 wt% EL 518／24 nm（2024 系列最高 37.2%） | [^3][^4][^5][^1][^2][^6] |
| SS-DAO-O（氧连接双螺） | 360° | 503／13 | 91% ／ 1.5×10⁴ s⁻¹ | 10 wt% EL 512／19 nm，峰值 EQE 31.5% | [^1][^7][^2][^6] |
| SS-DAO-S（硫连接双螺） | 360° | 503／13 | 93% ／ 1.6×10⁴ s⁻¹ | 10 wt% EL 512／19 nm，峰值 EQE 32.4%，CIE (0.17, 0.72) | [^1][^7][^2][^6] |

## 为什么螺环上的氧换硫只带来微弱速率增量

在不少直接参与前线轨道共轭的多重共振核心中，氧换硫常使 k_RISC 成倍跃升并伴随数纳米展宽；但在 SS-DAO-O 与 SS-DAO-S 中，氧和硫位于经 sp³ 螺碳隔开的外围六元环上，前线轨道集中于平面化的羰基–氮主核：因此两者的甲苯吸收峰（同为 498 nm）、PL 峰（同为 503 nm）、带宽（同为 13 nm）完全重合，脱氧甲苯 k_RISC 仅从 1.5 × 10⁴ 微变至 1.6 × 10⁴ s⁻¹，10 wt% mCBP 峰值 EQE 也仅从 31.5% 变为 32.4%。[^7][^2][^6]

## 证据边界

一要区分杂原子是处在“共轭发色核内”还是“sp³ 螺碳隔离环上”，不能一见含硫取代就预期强重原子加速；二要注意两篇论文均将四档浓度的完整逐档器件效率表放在各自补充材料（Table S4／S5 与 Table S7），对比特定掺量下的精确峰值和滚降时应以同文横向配对曲线或补充原表为准，避免拿 2024 年全系列最高峰值 37.2% 直接与 2026 年指定 10 wt% 档位的 32.4% 错位比较。

::: wiki-related
- [[liang-2026-bis-spiro-dao|SS-DAO-O／SS-DAO-S 双螺羰基窄带绿光]]
- [[liang-2024-ss-dao|S-DAO／SS-DAO 的羰基融合与纯绿发光]]
- [[dikta-materials|DiKTa 及其羰基型衍生物]]
- [[oxygen-sulfur-risc-width|只替换外围两个氧，能否加快三重态回收而少改蓝光谱形？]]
:::

::: wiki-sources
[^1]: SS-DAO-O／SS-DAO-S 双螺羰基窄带绿光，[电子页 2，氮中心 360° 平面化几何与 10 wt% 器件带宽](../raw/imports/papers/liang-2026-bis-spiro-dao.pdf#page=2)。
[^2]: SS-DAO-O／SS-DAO-S 双螺羰基窄带绿光，[电子页 5，Table 1 溶液与 1–15 wt% mCBP 薄膜参数](../raw/imports/papers/liang-2026-bis-spiro-dao.pdf#page=5)。
[^3]: S-DAO／SS-DAO 的羰基融合与纯绿发光，[电子页 5，Table 1 S-DAO 与 SS-DAO 溶液及薄膜光物理](../raw/imports/papers/liang-2024-ss-dao.pdf#page=5)。
[^4]: S-DAO／SS-DAO 的羰基融合与纯绿发光，[电子页 6，Fig. 5 mCBP 直接器件光谱与补充表指向](../raw/imports/papers/liang-2024-ss-dao.pdf#page=6)。
[^5]: S-DAO／SS-DAO 的羰基融合与纯绿发光，[电子页 7，SS-DAO 系列最高峰值 EQE 31.6%–37.2% 正文](../raw/imports/papers/liang-2024-ss-dao.pdf#page=7)。
[^6]: SS-DAO-O／SS-DAO-S 双螺羰基窄带绿光，[电子页 6，10 wt% 峰值 EQE、色坐标与 Fig. 6 对照](../raw/imports/papers/liang-2026-bis-spiro-dao.pdf#page=6)。
[^7]: SS-DAO-O／SS-DAO-S 双螺羰基窄带绿光，[电子页 4，Fig. 3 稀甲苯 13 nm 窄谱与脱氧溶液动力学](../raw/imports/papers/liang-2026-bis-spiro-dao.pdf#page=4)。
:::
