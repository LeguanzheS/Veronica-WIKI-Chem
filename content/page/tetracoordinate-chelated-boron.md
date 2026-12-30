---
page_id: tetracoordinate-chelated-boron.md
title: 四配位螯合硼与动态硼氧配位
aliases:
  - 三配位与四配位有机硼转换
  - 动态 B–O 配位发光开关
keywords:
  - 四配位硼
  - 螯合
  - 动态配位
  - 电致荧光变色
  - DtBuCzB
---

# 四配位螯合硼与动态硼氧配位

## 简介

::: wiki-intro
常见多重共振硼氮发光体以平面三配位硼的空 p 轨道参与交替共振；当硼中心经分子内螯合配体或外部路易斯碱配位转为四面体四配位态时，前线轨道离域方式与发射通道随之改变，既可用于构建螯合型 TADF 终端，也可用于可逆电致荧光开关。[^1][^2]
:::

::: wiki-infobox
- 配位形态：共价锁定四配位螯合硼（C^N^C／N^N^N）与电化学触发可逆 B–O 配位
- 命名消歧：Meng 2022 的四配位 BN1／BN2 与三配位多硼系列 BN1–BN3 结构完全不同
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [BN1（Meng 2022）](/molecules/LIB-A1C4B1931AAD76D0) |
| 分子与性质 | [BN2（四配位，Meng 2022）](/molecules/LIB-137D2998FB2026FE) |
| 分子与性质 | [DtBuCzB / tCzBN](/molecules/LIB-A291A632D42DD0F0) |

## 分子内螯合四配位硼的薄膜速率与敏化器件

[[meng-2022-tetracoordinate-boron|Meng 等的四配位硼研究]]对比 C^N^C 与 N^N^N 螯合骨架及外围咔唑修饰（BN1、TCz-BN1、BN2、TCz-BN2）。在 5 wt% mCBP 掺杂膜中，TCz-BN2 的延迟寿命为 15.1 μs，估算 k_RISC 达 2.44 × 10⁵ s⁻¹；搭配 20 wt% DACT-II 敏化与 5 wt% TCz-BN2 的黄绿光器件（EL 554 nm）在峰值、500 与 1,000 cd/m² 下分别取得 25.1%、21.4% 与 18.7% 的 EQE。检索数据库时需注意，此处的四配位 BN1／BN2 与[[lv-2022-bn|Lv 等]]或[[qi-2021-bn-peripheral|Qi 等]]的三配位多硼 BN1–BN3 同名异物，须按配位数和论文出处区分。[^1][^3]

| 体系与配位方式 | 介质／器件条件 | 核心参数与响应指标 | 来源 |
|---|---|---|---|
| TCz-BN2（N^N^N 四配位螯合硼） | 5 wt% mCBP 薄膜；20 wt% DACT-II 敏化器件 | τ_d = 15.1 μs，k_RISC = 2.44 × 10⁵ s⁻¹；554 nm EL，EQE 25.1%／18.7%（峰值／1,000 cd/m²） | [^1][^3] |
| DtBuCzB + p-BQ（可逆 B–O 配位） | 298 K THF；EFC 电致荧光开关器件 | 缔合常数由 210 ± 7.1 升至 26,000 ± 5,700 M⁻¹；−2.2 V 下 490 nm 荧光猝灭 >90% | [^2][^4] |

## 三配位硼核心的动态配位荧光开关

三配位硼的路易斯酸性在基态受刚性稠环空间保护，但在外部电化学还原产生强氧负配体时仍可发生可逆加成。[[yang-2024-dynamic-bo|Yang 等的 DtBuCzB／对苯醌（p-BQ）研究]]测得，298 K THF 中电化学刺激前两者缔合常数仅 210 ± 7.1 M⁻¹，还原生成醌负离子后可逆 B–O 配位使缔合常数跃升至 26,000 ± 5,700 M⁻¹；电致荧光变色（EFC）器件在 −2.2 V 下使 490 nm 窄带荧光猝灭逾 90%（最大对比度 10.2，关断 0.4 s、恢复 0.8 s）。将此体系与[[li-2026-host-guest-exciplex|同一 DtBuCzB 分子在 OLED 中的主客体激基复合物研究]]对照，可区分硼中心路易斯酸碱成键猝灭与不改变配位数的分子间电荷转移态发光。[^2][^4][^5]

::: wiki-related
- [[meng-2022-tetracoordinate-boron|四配位硼 BN1／BN2 的螯合骨架与超荧光]]
- [[yang-2024-dynamic-bo|DtBuCzB／p-BQ 的可逆 B–O 配位和电致荧光开关]]
- [[cheng-boron-ecl-thesis|Cheng 博士论文：有机硼发光体的光致发光与电化学发光]]
- [[multi-resonance-pattern|多重共振效应]]
:::

::: wiki-sources
[^1]: 四配位硼 BN1／BN2 的螯合骨架与超荧光，[电子页 7，Table 2 mCBP 薄膜瞬态与 RISC 速率](../raw/imports/papers/meng-2022-tetracoordinate-boron.pdf#page=7)。
[^2]: DtBuCzB／p-BQ 的可逆 B–O 配位和电致荧光开关，[电子页 3，Table 1 电化学刺激前后的 THF 缔合常数](../raw/imports/papers/yang-2024-dynamic-bo.pdf#page=3)。
[^3]: 四配位硼 BN1／BN2 的螯合骨架与超荧光，[电子页 8，Table 3 敏化器件光谱与各亮度效率](../raw/imports/papers/meng-2022-tetracoordinate-boron.pdf#page=8)。
[^4]: DtBuCzB／p-BQ 的可逆 B–O 配位和电致荧光开关，[电子页 6，EFC 器件荧光猝灭对比度与循环说明](../raw/imports/papers/yang-2024-dynamic-bo.pdf#page=6)。
[^5]: DtBuCzB／p-BQ 的可逆 B–O 配位和电致荧光开关，[电子页 7，Fig. 5 正负刺激电压与 0.4 s／0.8 s 响应时间](../raw/imports/papers/yang-2024-dynamic-bo.pdf#page=7)。
:::
