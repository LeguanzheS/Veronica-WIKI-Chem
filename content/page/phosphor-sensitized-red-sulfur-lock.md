---
page_id: phosphor-sensitized-red-sulfur-lock.md
title: 同用 PO-01 敏化红光硼氮终端，硫桥锁定与氟代骨架的高亮效率及寿命终点怎样并读？
aliases:
  - S-BN、2S-BN、FSBN 与 BN-R1–R3 的橙红／深红磷光敏化对照
keywords:
  - S-BN
  - FSBN
  - BN-R1
  - PO-01
  - 橙红光
  - LT85
---

# 同用 PO-01 敏化红光硼氮终端，硫桥锁定与氟代骨架的高亮效率及寿命终点怎样并读？

## 简介

::: wiki-intro
铱磷光配合物 PO-01 常被选作 585–625 nm 橙红多重共振终端的共同敏化剂：在真空蒸镀 DMIC-TRZ 主体中，分子内硫锁与螺锁含硫终端在 1,000 cd/m² 下均突破 32% EQE；而在溶液加工共主体中，同一 PO-01 敏化系列的效率和外推 LT70 则显著随外周位阻分化。[^1][^2][^3]
:::

::: wiki-infobox
- 研究对象：蒸镀 DMIC-TRZ 中的 S-BN／2S-BN、FSBN 与溶液加工共主体中的 BN-R1／R2／R3
- 对照边界：区分真空蒸镀与溶液旋涂、20 wt% 与 5 wt% PO-01 用量，以及恒流实测 LT85 与加速外推 LT70
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [S-BN](/molecules/LIB-74FDB1BA480F0A4D) |
| 分子与性质 | [FSBN](/molecules/LIB-AB7B313E7962B155) |
| 分子与性质 | [BN-R1](/molecules/LIB-B0A036290EF85FA6) |
| 分子与性质 | [BN-R2](/molecules/LIB-C26495B6895ACE30) |
| 分子与性质 | [BN-R3](/molecules/LIB-EE114503D6A3EB0C) |

## 同一 DMIC-TRZ 蒸镀主体内硫锁 S-BN 与螺锁 FSBN 的直接／敏化增益

[[pu-2025-sulfur-lock|Pu 等用单、双硫桥锁定外围苯基构建 S-BN（600 nm）与深红 2S-BN（676–680 nm）]]，[[pu-2025-fsbn|另一篇工作将螺碳锁定与硫嵌入结合构建 FSBN（624 nm）]]，两套实验均以真空蒸镀 DMIC-TRZ 作主体并保留无敏化直接器件基线：0.5 wt% S-BN 直接器件在 1,000 cd/m² 已达 26.3%，用 PO-01 敏化后升至 34.6%（峰值 36.8%，恒流初始 1,000 cd/m² 实测 LT85 ≈ 170 h；波长更红的 2S-BN 改配 Ir(piq)₂(acac) 敏化，1,000 cd/m² EQE 为 20.9%，LT85 ≈ 320 h）。1 wt% FSBN 直接器件峰值已达 37.5%，但 1,000 cd/m² 掉至 21.3%；加入 20 wt% PO-01 后峰值仅微增 1.0 个百分点至 38.5%，1,000 cd/m² 却大增 11.0 个百分点至 32.3% 且 EL 峰位固定在 624 nm 不变。[^1][^4][^2]

| 终端分子与工艺 | 发光层配方 | EL 峰／FWHM（nm） | EQE 峰值／1,000 cd/m²（%） | 寿命读数与测定口径 | 来源 |
|---|---|---|---|---|---|
| S-BN（蒸镀直接 → PO-01 敏化） | DMIC-TRZ，0.5 wt%（±PO-01） | 600／58 → 600／61 | —／26.3 → 36.8／34.6 | 敏化组初始 1,000 cd/m² 实测 LT85 ≈ 170 h | [^1][^4] |
| 2S-BN（蒸镀直接 → Ir(piq)₂acac 敏化） | DMIC-TRZ，0.5 wt%（±Ir 敏化） | 676／62 → 680／62 | —／16.7 → 28.2／20.9 | 敏化组初始 1,000 cd/m² 实测 LT85 ≈ 320 h | [^1][^4] |
| FSBN（蒸镀直接 → 20 wt% PO-01） | DMIC-TRZ，1 wt%（±20 wt% PO-01） | 624／— → 624／— | 37.5／21.3 → 38.5／32.3 | PO-01 主要拉平高亮度滚降 | [^2] |
| BN-R1 ／ BN-R2 ／ BN-R3（溶液加工） | NPB:DMFBD-TRZ(2:1): 5 wt% PO-01: 1 wt% | 611／44；601／41；587／44 | 19.0／9.1；20.4／9.9；20.4／17.5 | 10 mA/cm² 测后按 n=1.7 外推 1,000 cd/m² LT70: 26.2／28.8／56.3 h | [^3] |

## 与溶液加工 PO-01 敏化橙红器件的工艺及寿命口径区分

[[cai-2024-bn-r123|Cai 等的 BN-R1／R2／R3 系列]]同样采用 PO-01 敏化 1 wt% 橙红硼氮终端（甲苯 PLQY 均达 93%–94%），但发光层经溶液旋涂制备，主体为 NPB:DMFBD-TRZ（2:1）且 PO-01 用量为 5 wt%：三者峰值 EQE 极为接近（19.0%、20.4%、20.4%），1,000 cd/m² 下却拉开到 9.1%、9.9% 与 17.5%。此外，该文报告的 26.2–56.3 h 寿命是以 10 mA/cm² 恒流测试后按指数 1.7 外推至 1,000 cd/m² 的 LT70（允许衰减 30%），而 S-BN 的约 170 h 是同一 1,000 cd/m² 初始亮度下的恒流实测 LT85（仅允许衰减 15%）。无论是成膜工艺、敏化剂载荷还是寿命衰减阈值均不可直接合并为单变量分子排名。[^5][^3][^4]

::: wiki-related
- [[pu-2025-sulfur-lock|S-BN 与 2S-BN 的硫锁橙红和深红 OLED]]
- [[pu-2025-fsbn|含硫 FSBN 的深红发光与磷光敏化]]
- [[cai-2024-bn-r123|BN-R1／R2／R3 溶液加工橙红光与 PO-01 敏化]]
- [[red-wing-sensitization|红光骨架只改一侧咔唑，敏化后还保留直接器件的效率差吗？]]
:::

::: wiki-sources
[^1]: S-BN 与 2S-BN 的硫锁橙红和深红 OLED，[电子页 5，直接器件与敏化光谱及指定亮度 EQE](../raw/imports/papers/pu-2025-sulfur-lock.pdf#page=5)。
[^2]: 含硫 FSBN 的深红发光与磷光敏化，[电子页 5，Table 2 DMIC-TRZ 中直接与 20 wt% PO-01 敏化对照](../raw/imports/papers/pu-2025-fsbn.pdf#page=5)。
[^3]: BN-R1／R2／R3 溶液加工橙红光与 PO-01 敏化，[电子页 8，Table 2 溶液敏化器件效率与 n=1.7 外推 LT70](../raw/imports/papers/cai-2024-bn-r123.pdf#page=8)。
[^4]: S-BN 与 2S-BN 的硫锁橙红和深红 OLED，[电子页 6，敏化峰值 EQE 与恒流 LT85 寿命](../raw/imports/papers/pu-2025-sulfur-lock.pdf#page=6)。
[^5]: BN-R1／R2／R3 溶液加工橙红光与 PO-01 敏化，[电子页 4，Table 1 溶液光物理与 93%–94% PLQY](../raw/imports/papers/cai-2024-bn-r123.pdf#page=4)。
:::
