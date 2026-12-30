---
page_id: planar-microcavity-ase-laser-gain.md
title: 平面双 DBR 微腔放大自发辐射与激光增益判据
aliases:
  - Fabry–Pérot 平面微腔 ASE 与多重共振激光增益
  - 有机固态激光谐振器阈值与微腔压窄
keywords:
  - ASE
  - 平面微腔
  - DBR
  - 受激发射截面
  - mCz-BN
  - 发光晶体管
---

# 平面双 DBR 微腔放大自发辐射与激光增益判据

## 简介

::: wiki-intro
多重共振分子兼具高振子强度、窄自发辐射谱与小斯托克斯位移外的低自吸收窗口，是低阈值放大自发辐射（ASE）和有机激光的理想增益介质。跨文献比较光学增益时，必须区分裸波导与高 Q 谐振腔、飞秒／纳秒光泵能量面密度（μJ/cm²）与电注入电流阈值（A/cm²），以及受激放大压窄与普通无阈值腔滤波。[^1][^2][^3][^4]
:::

::: wiki-infobox
- 光学结构：裸平面波导、双 DBR 平面 Fabry–Pérot 微腔、回音壁微球／微环／微板、微腔发光晶体管
- 关键物理量：ASE 泵浦阈值（连同脉宽与重复率）、变条长净增益与传播损耗、受激发射截面、腔光泵稳定性 T50
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [mCz-BN（微腔 ASE 研究记录）](/molecules/WIKI-41F636F45E61CD209467) |

## 裸波导与双 DBR 平面微腔的阈值、寿命及光泵稳定性跳变

[[wang-2026-mczbn-microcavity|Wang 等在 355 nm、~1 ns、50 Hz 室温空气光泵下研究 mCBP∶名义约 3 vol% mCz-BN 共蒸镀膜]]（稳态 PL 494 nm／30 nm，PLQY 81%，无腔荧光寿命 7.2 ns），系统对比了 100 nm 裸波导（样品 A）与夹在 31 层底 TiO₂/SiO₂ DBR 和 9 层顶 ZnS/MgF₂ DBR 之间的三种腔厚平面微腔（样品 B/C/D，有机层 115／130／145 nm）：裸波导边缘 ASE 阈值为 66.1 μJ/cm²（峰 509 nm／FWHM 7.2 nm，近阈净增益 13.0 cm⁻¹，传播损耗 19.6 cm⁻¹，连续略超阈光泵 T50 < 3 min）；装入双 DBR 微腔后，表面发射 ASE 阈值骤降至 2.82–3.93 μJ/cm²，谱宽压至 1.8–2.2 nm，且样品 B（Q ≈ 207）荧光衰减缩短至 3.2 ns、连续光泵 ASE 强度 T50 延长至 123 min（注意主文将计算截面单位排印为 cm⁻²，回查时保留原文记号）。理论端[[cui-2026-ppzbn2-laser-theory|Cui 等通过双杂化泛函设计纯红激光候选 PPzBN2]]，预测受激发射截面为 6.2 × 10⁻¹⁷ cm²，阅读时须将理论截面与实测腔阈值分列。[^1][^5][^6][^7][^2]

| 样品或文献体系 | 谐振／器件结构与激发条件 | 发射峰／线宽（nm） | 阈值、截面或稳定性指标 | 来源 |
|---|---|---|---|---|
| mCz-BN 样品 A（裸波导） | 100 nm mCBP 共蒸膜，355 nm 1 ns 条形光泵 | 509／7.2 | 阈值 66.1 μJ/cm²；净增益 13.0 cm⁻¹；光泵 T50 < 3 min | [^1][^5][^7] |
| mCz-BN 样品 B／C／D（双 DBR 腔） | 115／130／145 nm 有机层，圆斑光泵 | 500／2.2；517／1.85；534／1.8 | 阈值 3.62／2.82／3.93 μJ/cm²；样品 B 光泵 T50 = 123 min | [^1][^6][^7][^8] |
| Yan 等综述 Table 1（DABNA-1／2） | 6 wt% mCBP 膜 ASE，0.8 ns 光泵（Ref. 43） | 460／—；494／— | 阈值 2.8 及 1.6 ± 0.3 μJ/cm²（微板 100 fs 激光另列） | [^4] |
| PPzBN2（纯红理论设计） | DFT-D 与双杂化激发态计算 | 纯红波段模型 | 预测受激发射截面 6.2 × 10⁻¹⁷ cm²（无实测腔数据） | [^2] |
| 微腔发光晶体管（研究简报） | 调节 TAPC 厚度的电驱动微腔晶体管 | 红／绿／蓝 FWHM：18／14／13 | 属电驱动无阈值微腔滤波压窄，非受激激光线宽 | [^3] |

## 谐振器脉冲脉宽核对与无阈值微腔滤波的区分

[[yan-2022-tadf-gain-review|Yan、Wang 与 Liao 的 TADF 激光增益综述]]梳理了薄膜 ASE、PS 微球回音壁模（WGM）、掺杂微环／微板及本征微晶 Fabry–Pérot 谐振器：泵浦脉宽从 100–200 fs 变为 0.8–1 ns 时，三重态累积与单重态–三重态湮灭权重显著改变，且该综述 Table 1 中 BF₂ 类化合物 4a–4d 报告的能隙实为 S₁–T₂ 而非 S₁–T₁。此外，阅读[[nsr-transistor-microcavity|微腔发光晶体管简报中红、绿、蓝 EL 半峰宽 18、14、13 nm]] 时，必须将其归入无阈值光学微腔窄化（受 TAPC 层厚与观测角支配），既不能当作分子本征自发辐射谱宽，也不能混淆为超过受激发射阈值的激光窄线。[^4][^9][^3]

::: wiki-related
- [[wang-2026-mczbn-microcavity|mCz-BN 平面微腔的低阈值光泵 ASE]]
- [[cui-2026-ppzbn2-laser-theory|纯红候选 PPzBN2 的受激发射理论筛选]]
- [[nsr-transistor-microcavity|发光晶体管的微腔能把谱带压到多窄]]
- [[yan-2022-tadf-gain-review|TADF 激光增益材料与三重态利用综述]]
- [[organic-laser-evidence|有机增益介质与激光阈值证据]]
:::

::: wiki-sources
[^1]: mCz-BN 平面微腔的低阈值光泵 ASE，[电子页 3，Fig. 1：mCz-BN 共蒸膜光物理、截面记号与双 DBR 结构](../raw/imports/papers/wang-2026-mczbn-microcavity.pdf#page=3)。
[^2]: 纯红候选 PPzBN2 的受激发射理论筛选，[电子页 8，§IV Conclusion：PPzBN2 计算受激发射截面](../raw/imports/papers/cui-2026-ppzbn2-laser-theory.pdf#page=8)。
[^3]: 发光晶体管的微腔研究简报，[电子页 2，图 1：TAPC 厚度调控与红绿蓝 18／14／13 nm 半峰宽](../raw/imports/papers/nsr-transistor-microcavity.pdf#page=2)。
[^4]: TADF 激光增益材料与三重态利用综述，[电子页 4，Table 1：DABNA-1/2、4CzTPN 与 BF2 系列增益阈值及表注](../raw/imports/papers/yan-2022-tadf-gain-review.pdf#page=4)。
[^5]: mCz-BN 平面微腔的低阈值光泵 ASE，[电子页 4，Fig. 2：裸波导样品 A 的阈值、变条长增益与传播损耗](../raw/imports/papers/wang-2026-mczbn-microcavity.pdf#page=4)。
[^6]: mCz-BN 平面微腔的低阈值光泵 ASE，[电子页 5，Fig. 3：样品 B 阈值 3.62 μJ/cm²、Q 值与 3.2 ns 腔内衰减](../raw/imports/papers/wang-2026-mczbn-microcavity.pdf#page=5)。
[^7]: mCz-BN 平面微腔的低阈值光泵 ASE，[电子页 6，Fig. 4：远场发散角压缩与连续光泵 T50 = 123 min 对 < 3 min](../raw/imports/papers/wang-2026-mczbn-microcavity.pdf#page=6)。
[^8]: mCz-BN 平面微腔的低阈值光泵 ASE，[电子页 7，Fig. 5：样品 C 与 D 腔厚调谐结果](../raw/imports/papers/wang-2026-mczbn-microcavity.pdf#page=7)。
[^9]: TADF 激光增益材料与三重态利用综述，[电子页 5，4a–4d 的 S₁–T₂ 能隙说明与增益设计原则](../raw/imports/papers/yan-2022-tadf-gain-review.pdf#page=5)。
:::
