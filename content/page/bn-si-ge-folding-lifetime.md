---
page_id: bn-si-ge-folding-lifetime.md
title: 把硅、锗引入硼氮发光体或桥连核心，寿命增益来自分子构象还是敏化与加速折算？
aliases:
  - 含硅含锗硼氮发光体的折叠构象、敏化依赖与寿命口径对照
keywords:
  - 硅桥
  - 有机锗
  - BN-Ge
  - DPSi-4BP-BN
  - DPhSiB
  - BNSi
  - LT80
---

# 把硅、锗引入硼氮发光体或桥连核心，寿命增益来自分子构象还是敏化与加速折算？

## 简介

::: wiki-intro
将四配位硅或锗引入多重共振骨架（作为环内折叠桥、双核连接点或外围大体积给体），能够撑开分子间距、调节开合构象或提高自由基阴离子态的 C–N 键解离能。然而跨文献宣称的“百小时级蓝光寿命”，往往叠加了氘代主体、铂敏化层以及亮度加速公式外推。[^1][^2][^3]
:::

::: wiki-infobox
- 研究对象：环内硅锗折叠体（BN-C／Si／Ge）、硅桥 π 扩展（DPSi 系列）、硅连双核（DMeSiB／DPhSiB）与外围硅（BNSi）
- 对照重点：同篇内碳／锗实测 LT50 倍数、有无敏化层的寿命断层（~4 h 对折算 213 h）、LT50／LT80／LT90 不可互换
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [BNSi](/molecules/LIB-FD57B6FF0F1D3EF7) |
| 分子与性质 | [DMeSiB](/molecules/LIB-08150B6FF1814C60) |
| 分子与性质 | [DPhSiB](/molecules/LIB-4744598AEAE30408) |

## 环内折叠与硅桥外围扩展中的敏化层及外推公式核对

在环内引入第四主族原子的配对中，[[tang-2024-bn-ge-oled|Tang 等的预印本]]在同架构器件 1、2 中对比碳参照 BN-C 与含锗 BN-Ge，初始 1,000 cd/m² 下的 LT50 由 1.7 h 提高至 5.4 h；[[bn-si-ge-2025-blue-stability|正式发表的 BN-Si／BN-Ge 稳定性研究]]则结合晶体与热活化实验辨识开合构象，进一步改用氘代主体优化器件并改按 LT90 报告寿命——由于两版主体氘代状态与寿命终点（LT50 对 LT90）均不相同，必须按各自器件编号分列，严禁跨版拼接加速倍数。[^1][^2][^4]

[[shiga-2026-dpsi-blue-lifetime|Shiga 等对硅桥发光体做联苯与二苯并噻吩 π 扩展得到 DPSi-4BP-BN 与 DPSi-3DBT-BN]]（稀甲苯均 462 nm，FWHM 20／21 nm，蒸镀膜水平偶极比例均升至 79%，高于参照 DPSi-Ph-BN 的 63%）：未敏化的 3 wt% mCBP 膜延迟寿命长达 249 与 261 μs，无敏化剂器件滚降剧烈且 LT80 仅约 4 h；引入 PtON-TBBI 四组分磷光敏化后，膜延迟寿命压至 3.4 与 15.3 μs，DPSi-4BP-BN 器件峰值／1,000 cd/m² EQE 达 27.3%／22.7%，Table 2 所列 1,000 cd/m² 下 LT80 = 213 h（DPSi-3DBT-BN 75.5 h，参照 52.2 h）实为按加速指数 n = 1.75 折算的估算值。因此，从约 4 h 到折算 213 h 的跨越首先归功于 PtON-TBBI 敏化层接管慢三重态，同架构内部从参照 52.2 h 到 213 h 才反映联苯扩展的分子增量。[^3][^5][^6]

| 含硅／锗材料对比 | 主体与敏化配置 | 光谱或浓度耐受特征 | 效率与寿命读数（含口径说明） | 来源 |
|---|---|---|---|---|
| BN-C → BN-Ge（预印本） | 同表器件 1、2 直接对照 | 折叠构象调控自旋振动耦合 | 初始 1,000 cd/m² 实测 LT50：1.7 → 5.4 h（期刊版氘代主体报 LT90） | [^1][^2][^4] |
| DPSi-Ph-BN → DPSi-4BP-BN／3DBT-BN | 四组分 PtON-TBBI 磷光敏化 | EL 467／465 nm（FWHM 25 nm），水平取向 79% | 1,000 cd/m² EQE 18.2% → 22.7%／18.7%；n=1.75 折算 LT80：52.2 → 213／75.5 h（无敏化仅 ~4 h） | [^5][^6] |
| DMeSiB／DPhSiB（硅桥双核心） | 5、10、15、20 wt% 浓度梯度 | 20 wt% 下 EL 半峰宽仍维持 27 nm | 5 → 20 wt% 峰值 EQE：27.2% → 19.2% 及 28.6% → 19.3% | [^7] |
| BNSi（外围 DPPASi 含硅给体） | DtBuCzB 核位阻保护 + FIrpic 敏化 | 约 480 nm／26 nm 窄带发光 | FIrpic 敏化器件峰值 EQE 34.8% | [^8] |

## 硅桥双核心与外围硅位阻对高掺量谱形及效率的分流影响

当硅原子改作非共轭连接桥或外围大体积取代基时（如[[ni-2025-silicon-dual-core|硅桥双核 DMeSiB／DPhSiB]] 与[[bnsi-2024-peripheral-silicon|外围含硅给体 BNSi]]，亦可对照[[bai-2025-tps-bn-position|四苯基硅对位／间位 TPS-BN 位点对照]]），sp³ 四面体几何能有效阻隔高掺量下的激基缔合展宽（DMeSiB／DPhSiB 在 20 wt% 高掺量下 EL 半峰宽依然保持 27 nm），但同系列峰值 EQE 仍从 5 wt% 的 27.2%／28.6% 降至 20 wt% 的 19.2%／19.3%。这表明“高浓度下谱带不展宽”不等于“高浓度下无非辐射三重态猝灭”，谱形保持与效率保持需分两列核验。[^7][^8]

::: wiki-related
- [[bn-si-ge-2025-blue-stability|BN-Si 与 BN-Ge 蓝光发光体的构型与老化]]
- [[tang-2024-bn-ge-oled|折叠构象 BN-Ge 与 BN-C 的器件寿命对照]]
- [[shiga-2026-dpsi-blue-lifetime|硅桥 MR 发光体外围 π 扩展与蓝光器件寿命]]
- [[ni-2025-silicon-dual-core|硅桥双核心 DMeSiB 与 DPhSiB 的掺量序列]]
- [[bnsi-2024-peripheral-silicon|硅基外围位阻 BNSi 的窄带发光与敏化]]
- [[bai-2025-tps-bn-position|四苯基硅在 p-TPS-BN 与 m-TPS-BN 中的位点对照]]
:::

::: wiki-sources
[^1]: 折叠构象 BN-Ge 与 BN-C 的器件寿命对照，[电子页 1，题录摘要](../raw/imports/papers/tang-2024-bn-ge-oled.pdf#page=1) · [电子页 12，Table 3：1,000 cd/m² 下 LT50 1.7 h 与 5.4 h](../raw/imports/papers/tang-2024-bn-ge-oled.pdf#page=12)。
[^2]: BN-Si 与 BN-Ge 蓝光发光体的构型与老化，[电子页 11，Conclusion：开合构象与自旋振动耦合](../raw/imports/papers/bn-si-ge-2025-blue-stability.pdf#page=11)。
[^3]: 硅桥 MR 发光体外围 π 扩展与蓝光器件寿命，[电子页 5，Table 1：稀甲苯光物性](../raw/imports/papers/shiga-2026-dpsi-blue-lifetime.pdf#page=5) · [电子页 6，水平取向 79% 与敏化前后延迟寿命](../raw/imports/papers/shiga-2026-dpsi-blue-lifetime.pdf#page=6)。
[^4]: BN-Si 与 BN-Ge 蓝光发光体的构型与老化，[电子页 12，Conclusion 续页：氘代主体优化与 LT90 寿命](../raw/imports/papers/bn-si-ge-2025-blue-stability.pdf#page=12)。
[^5]: 硅桥 MR 发光体外围 π 扩展与蓝光器件寿命，[电子页 8，Table 2：四组分敏化器件 EQE、n=1.75 折算 LT80 及无敏化 ~4 h 对照](../raw/imports/papers/shiga-2026-dpsi-blue-lifetime.pdf#page=8)。
[^6]: 硅桥 MR 发光体外围 π 扩展与蓝光器件寿命，[电子页 3，自由基阴离子态脆弱 C–N 键解离能计算](../raw/imports/papers/shiga-2026-dpsi-blue-lifetime.pdf#page=3)。
[^7]: 硅桥双核心 DMeSiB 与 DPhSiB 的掺量序列，[电子页 6，Table 2：5–20 wt% 峰值 EQE 与 27 nm 带宽](../raw/imports/papers/ni-2025-silicon-dual-core.pdf#page=6)。
[^8]: 硅基外围位阻 BNSi 的窄带发光与敏化，[电子页 6，Conclusions：~480 nm／26 nm 发光与 FIrpic 敏化 34.8% EQE](../raw/imports/papers/bnsi-2024-peripheral-silicon.pdf#page=6)。
:::
