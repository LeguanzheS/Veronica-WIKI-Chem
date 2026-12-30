---
page_id: dob2-bodpab-sulfur-twist-retention.md
title: 在 DOBNA 类深蓝主体中，多硼骨架靠氧硫替换与扭曲拓扑怎样兼顾百万级 RISC 与窄谱带？
aliases:
  - DOB2-DABNA 氧硫替换与 BO-DPAB／4F-BOB4 在 DOBNA 类主体中的深蓝对照
keywords:
  - DOB2-DABNA-C-NP
  - BO-DPAB4
  - 4F-BOB4
  - DOBNA-Tol
  - DOBNA-OAr
  - 深蓝无敏化
---

# 在 DOBNA 类深蓝主体中，多硼骨架靠氧硫替换与扭曲拓扑怎样兼顾百万级 RISC 与窄谱带？

## 简介

::: wiki-intro
在不使用额外敏化剂的二元深蓝／紫蓝直接发光 OLED 中，采用刚性硼氧主体（DOBNA-Tol 或 DOBNA-OAr）搭配多硼发射体是抑制极化展宽与高亮度滚降的代表方案。横向对比三组多硼设计可见：氧硫替换、螺旋扭曲拓扑与梯形四硼氟化分别在保持率、5 wt% 浓度耐受和 442 nm 超窄紫蓝端展现出不同特长。[^1][^2][^3][^4]
:::

::: wiki-infobox
- 主体环境：DOBNA-Tol（1 wt% DOB2-DABNA-C-NP 母体及含硫体）与 DOBNA-OAr（BO-DPAB3/4、4M/4F-BOB4）
- 关键读数：含硫体 1,000 cd/m² 保持率逾 98%（24.3%→23.9%）；扭曲 BO-DPAB4 5 wt% 达 30.1% 但展宽至 30–36 nm；4F-BOB4 2 wt% CIE y = 0.025
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [4M-BOB4](/molecules/LIB-04ED8B1690DA0C25) |
| 分子与性质 | [4F-BOB4](/molecules/LIB-98BC852E0D455F4B) |

## DOBNA-Tol 主体中不对称母体与氧硫替换的高亮度保持率

[[ochi-dob2-c-np|Ochi 等的不对称深蓝母体 DOB2-DABNA-C-NP]] 以 1 wt% 掺入 DOBNA-Tol 时，在 458 nm／23 nm（CIE (0.137, 0.069)）处已展现出极平缓的效率曲线：峰值、100 与 1,000 cd/m² EQE 依次为 21.7%、21.4% 和 20.8%，初始 500 cd/m² 实测 LT50 为 12 h。随后[[ochi-2025-dob2-sulfur|团队引入氧硫替换得到含硫衍生物]]（1 wt% PS 膜 k_RISC 由母体 9.0 × 10⁵ 升至 2.9 × 10⁶ s⁻¹，PL 峰 456→458 nm、FWHM 均 20 nm）：在同名主体 DOBNA-Tol∶1 wt% 直接器件中，EL 为 461 nm／22 nm，峰值、1,000 与 10,000 cd/m² EQE 进一步提升至 24.3%、23.9% 和 18.7%，初始 500 cd/m² LT50 达 39 h。注意两文虽采用同名主体和掺量，跨批次／跨论文归因 3.25 倍寿命差之前仍须核对传输层完整堆栈。[^1][^5][^2][^6]

| 多硼发射体 | 硼氧主体与最优掺量 | 薄膜 k_RISC（s⁻¹） | EL 峰／FWHM（nm） | 峰值／1,000 cd/m² EQE 与寿命 | 来源 |
|---|---|---|---|---|---|
| DOB2-DABNA-C-NP 母体 | DOBNA-Tol，1 wt% | 9.0×10⁵（PS 膜对照） | 458／23（CIE y 0.069） | 21.7%／20.8%；500 cd/m² LT50 = 12 h | [^1][^5][^2] |
| DOB2-DABNA-C-NP 含硫体 | DOBNA-Tol，1 wt% | 2.9×10⁶（PS 膜对照） | 461／22 | 24.3%／23.9%（10,000 cd/m² 18.7%）；500 cd/m² LT50 = 39 h | [^2][^6] |
| BO-DPAB3／BO-DPAB4（扭曲拓扑） | DOBNA-OAr，5 wt% 最优 | 3.23×10⁵／2.95×10⁵ | 460／30–36；452／30–36 | 5 wt% 峰值 EQE 25.3%／30.1%（甲苯 FWHM 24／20 nm） | [^3][^7] |
| 4F-BOB4（梯形四硼氟化） | DOBNA-OAr，2 wt% 对 5 wt% | 1.59×10⁶（4M 为 2.22×10⁶） | 2 wt%：442／16（CIE y 0.025） | 5 wt% 峰值／1,000 cd/m² EQE：20.9%／12.8%（6 V 测光谱） | [^4][^8] |

## DOBNA-OAr 主体中扭曲螺旋与梯形四硼的谱宽–浓度折衷

在相近的 DOBNA-OAr 主体中，[[wu-2026-bo-dpab|Wu 等的扭曲多硼骨架 BO-DPAB3 与 BO-DPAB4]] 虽然薄膜 k_RISC 处于 ~3 × 10⁵ s⁻¹ 中等水平，却因螺旋扭曲抑制高浓度猝灭而在 5 wt% 掺量取得系列最高峰值 EQE（25.3% 与 30.1%，EL 峰 460 与 452 nm），代价是器件 EL 半峰宽由稀甲苯的 24／20 nm 增宽至 30–36 nm。相反，同一团队的[[wu-2026-4f-bob4|刚性梯形四硼 4M-BOB4 与 4F-BOB4]] 在甲苯中半峰宽仅 12 与 14 nm，5 wt% DOBNA-OAr 膜 k_RISC 高达 2.22 × 10⁶ 与 1.59 × 10⁶ s⁻¹；4F-BOB4 在 2 wt% 低掺量器件中兑现了 442 nm／16 nm 与 CIE y = 0.025 的极致紫蓝窄谱，提浓至 5 wt% 则换取 20.9% 的最高峰值 EQE（1,000 cd/m² 下 12.8%）。两相对照可见：扭曲骨架擅长在 5 wt% 维持高效率，刚性梯形四硼则擅长在 2 wt% 锁住 16 nm 紫蓝窄带。[^3][^7][^4][^8]

::: wiki-related
- [[ochi-dob2-c-np|不对称 DOB2-DABNA-C-NP 的深蓝光与亮度保持率]]
- [[ochi-2025-dob2-sulfur|DOB2-DABNA-C-NP 的氧硫替换与高亮度深蓝]]
- [[wu-2026-bo-dpab|BO-DPAB3 与 BO-DPAB4 的扭曲拓扑和深蓝器件]]
- [[wu-2026-4f-bob4|4M-BOB4／4F-BOB4 的四硼梯形骨架与紫蓝器件]]
- [[qb-topology-fluorination|四硼骨架换一种连接拓扑，延迟分量和氟代蓝移幅度还一样吗？]]
:::

::: wiki-sources
[^1]: 不对称 DOB2-DABNA-C-NP 的深蓝光与亮度保持率，[电子页 8，DOBNA-Tol 1 wt% 器件配方与 458 nm 峰位](../raw/imports/papers/ochi-dob2-c-np.pdf#page=8)。
[^2]: DOB2-DABNA-C-NP 的氧硫替换与高亮度深蓝，[电子页 3，Fig. 4：1 wt% PS 薄膜母体与含硫体光谱及 k_RISC](../raw/imports/papers/ochi-2025-dob2-sulfur.pdf#page=3)。
[^3]: BO-DPAB3 与 BO-DPAB4 的扭曲拓扑和深蓝器件，[电子页 4，Table 1：稀甲苯光谱与 5 wt% DOBNA-OAr 膜速率](../raw/imports/papers/wu-2026-bo-dpab.pdf#page=4)。
[^4]: 4M-BOB4／4F-BOB4 的四硼梯形骨架与紫蓝器件，[电子页 5，Table 1：12／14 nm 甲苯光谱与 DOBNA-OAr 薄膜动力学](../raw/imports/papers/wu-2026-4f-bob4.pdf#page=5)。
[^5]: 不对称 DOB2-DABNA-C-NP 的深蓝光与亮度保持率，[电子页 9，效率保持率、色坐标与 500 cd/m² 12 h LT50](../raw/imports/papers/ochi-dob2-c-np.pdf#page=9)。
[^6]: DOB2-DABNA-C-NP 的氧硫替换与高亮度深蓝，[电子页 4，Fig. 5：DOBNA-Tol 直接器件](../raw/imports/papers/ochi-2025-dob2-sulfur.pdf#page=4) · [电子页 5，10,000 cd/m² 18.7% EQE 与 39 h LT50](../raw/imports/papers/ochi-2025-dob2-sulfur.pdf#page=5)。
[^7]: BO-DPAB3 与 BO-DPAB4 的扭曲拓扑和深蓝器件，[电子页 7，1–10 wt% 掺量优化与 30–36 nm 器件带宽](../raw/imports/papers/wu-2026-bo-dpab.pdf#page=7)。
[^8]: 4M-BOB4／4F-BOB4 的四硼梯形骨架与紫蓝器件，[电子页 6，Table 2：2／5／8 wt% 直接器件色度与两档亮度效率](../raw/imports/papers/wu-2026-4f-bob4.pdf#page=6)。
:::
