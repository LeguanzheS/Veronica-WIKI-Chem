---
page_id: triptycene-adamantane-cage-locking.md
title: 三蝶烯与金刚烷刚性笼状骨架的空间锁定
aliases:
  - 三维笼状刚性基团稠合 MR 发光体
  - 三蝶烯及金刚烷立体屏蔽与滚降抑制
keywords:
  - 三蝶烯
  - 金刚烷
  - TpBN
  - A-DBN
  - Ada-ICzBN
  - 空间刚性锁定
---

# 三蝶烯与金刚烷刚性笼状骨架的空间锁定

## 简介

::: wiki-intro
将具有三维刚性特征的三蝶烯（triptycene）或金刚烷（adamantane）sp³ 笼状单元直接稠合或桥连进多重共振发色核，可在不引入额外柔性芳香旋转自由度的条件下撑开分子间 π–π 堆积间距，同时锁定核心键长与二面角弛豫。[^1][^2][^3]
:::

::: wiki-infobox
- 笼状构件：三蝶烯稠合臂（TpBN 及不对称系列）、金刚烷稠合与螺桥锁定（A-BN／DA-BN／A-DBN、Ada-ICzBN）
- 对比维度：二元直接器件本身的高亮度保持率、加入磷光或 TADF 敏化剂后的绝对增量与带宽代价
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [TpBN](/molecules/LIB-CAE0BE5A0D46C6FA) |
| 分子与性质 | [A-BN](/molecules/LIB-9BCBE7BF16955BFB) |
| 分子与性质 | [DA-BN](/molecules/LIB-8E29A7FB87F594C0) |
| 分子与性质 | [A-DBN](/molecules/LIB-7ABD85AA69F99771) |
| 分子与性质 | [Ada-ICzBN](/molecules/WIKI-736CE6B9876520D49DF7) |

## 三蝶烯与金刚烷稠合在直接发光与敏化器件中的表现

[[tan-2025-tpbn|Tan 等的三蝶烯稠合 TpBN]] 在 1 wt% 直接器件中即实现 23.0% 峰值 EQE 与 21.3% 的 1,000 cd/m² EQE（相对保留率约 92.6%）；改用 35DCzPPy∶10 wt% FIrPic∶1 wt% TpBN 磷光敏化后，峰值与 1,000 cd/m² EQE 同步抬升至 27.0% 和 24.7%（保留率约 91.5%），说明该体系中敏化的主要收益是提升绝对复合利用效率，而非改变原本已很平缓的滚降斜率。[[triptycene-2025-asymmetric-emitters|固定一侧三蝶烯片段的不对称发光体系列]]进一步表明，在刚性笼状端固定的前提下更换另一侧含氮给体，可将发射从深蓝连续调至天蓝。[^1][^4]

在金刚烷路线中，[[wu-2024-a-dbn|Wu 等对比单硼 A-BN、双金刚烷 DA-BN 与双硼 A-DBN]]：p-PhBCzPh∶1 wt% 二元直接器件的 EL 依次为 464 nm／23 nm、474 nm／20 nm 与 484 nm／18 nm（峰值 EQE 24.8%、29.8%、27.0%），但在 1,000 cd/m² 下 DA-BN 与 A-DBN 的直接器件 EQE 分别跌至 9.6% 和 4.8%，引入 m-MDBA-DI 敏化后才恢复至 19.5%（FWHM 24 nm）与 13.0%（22 nm）。与之形成鲜明对照的是[[fan-preprint-adamantane-iczbn|金刚烷桥锁定吲哚并咔唑的 Ada-ICzBN 预印本]]（以螺芴桥 S-ICzBN 为参照）：其绿光器件峰值 EQE 达 31.9%，在 1,000 与 10,000 cd/m² 高亮度下仍分别维持 29.0% 和 26.1%。[^2][^5][^3]

| 笼状分子与骨架类别 | 发光层配置 | EL 峰／FWHM（nm） | 峰值／1,000 cd/m² EQE（%） | 机制与对比要点 | 来源 |
|---|---|---|---|---|---|
| TpBN（三蝶烯稠合） | 1 wt% 直接 → 10% FIrPic 敏化 | 蓝绿窄带 | 23.0／21.3 → 27.0／24.7 | 直接与敏化器件相对滚降均低于 9% | [^1] |
| A-BN／DA-BN／A-DBN（金刚烷） | p-PhBCzPh 1 wt% 二元直接 | 464／23；474／20；484／18 | 24.8／—；29.8／9.6；27.0／4.8 | 笼状屏蔽收窄谱带至 18–23 nm，但未消除双硼慢 RISC 滚降 | [^2][^5] |
| DA-BN／A-DBN（敏化组） | p-PhBCzPh + m-MDBA-DI 敏化 | —／24；—／22 | —／19.5；—／13.0 | 敏化显著改善高亮度保持率，带宽略增 4 nm | [^5] |
| Ada-ICzBN（金刚烷桥锁定，预印本） | 与螺芴桥 S-ICzBN 对照 | 绿光窄带 | 31.9／29.0（10,000 cd/m² 26.1%） | 同时提供光老化、器件老化与单载流子对照 | [^3][^6] |

## 证据边界

三维笼状基团能够可靠地抑制分子间紧密 π 堆积并压窄静态光谱，但是否能单独在无敏化直接 OLED 中实现低滚降，仍取决于发色核自身的反向系间窜越速率与载流子平衡（如 DA-BN／A-DBN 仍需 m-MDBA-DI 敏化，而 TpBN 与 Ada-ICzBN 直接滚降极小），不可把“刚性笼体积大”直接等同于“无需敏化剂”。

::: wiki-related
- [[tan-2025-tpbn|三蝶烯稠合 TpBN 的直接与敏化器件]]
- [[triptycene-2025-asymmetric-emitters|固定三蝶烯片段的不对称 MR 发光体光物性]]
- [[wu-2024-a-dbn|A-BN／DA-BN／A-DBN 的金刚烷骨架与蓝光敏化]]
- [[fan-preprint-adamantane-iczbn|金刚烷桥锁定 Ada-ICzBN 的绿光与高亮效率]]
- [[wang-2023-intramolecular-lock|三十六种分子内锁定 B/N 候选的理论比较]]
:::

::: wiki-sources
[^1]: 三蝶烯稠合 TpBN 的直接与敏化器件，[电子页 3，Fig. 3 与器件正文：1 wt% 直接与 FIrPic 敏化对照](../raw/imports/papers/tan-2025-tpbn.pdf#page=3)。
[^2]: A-BN／DA-BN／A-DBN 的金刚烷骨架与蓝光敏化，[电子页 6，金刚烷衍生结构与 1 wt% 二元器件正文](../raw/imports/papers/wu-2024-a-dbn.pdf#page=6)。
[^3]: 金刚烷桥锁定 Ada-ICzBN 的绿光与高亮效率，[电子页 8，Table 2：Ada-ICzBN 与 S-ICzBN 器件效率](../raw/imports/papers/fan-preprint-adamantane-iczbn.pdf#page=8)。
[^4]: 固定三蝶烯片段的不对称 MR 发光体光物性，[电子页 6，Conclusion：三蝶烯固定端与含氮给体调色](../raw/imports/papers/triptycene-2025-asymmetric-emitters.pdf#page=6)。
[^5]: A-BN／DA-BN／A-DBN 的金刚烷骨架与蓝光敏化，[电子页 7，Fig. 5 与 Table 1：直接与 m-MDBA-DI 敏化器件](../raw/imports/papers/wu-2024-a-dbn.pdf#page=7)。
[^6]: 金刚烷桥锁定 Ada-ICzBN 的绿光与高亮效率，[电子页 10，光老化、电老化与单载流子数据总结](../raw/imports/papers/fan-preprint-adamantane-iczbn.pdf#page=10)。
:::
