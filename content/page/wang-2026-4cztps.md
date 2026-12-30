---
page_id: wang-2026-4cztps.md
title: 4CzTPS 主体取向与 BD-02 敏化 D1-DBN 蓝光器件
aliases:
  - Mengyu Wang 2026
  - 4CzTPS
  - 2CzTPS
  - D1-DBN
  - BD-02
  - e9859395
keywords:
  - 磷光敏化
  - 水平跃迁偶极比例
  - 角分辨 PL
  - 激基复合物
  - SiTrzCz2
---

# 4CzTPS 主体取向与 BD-02 敏化 D1-DBN 蓝光器件

## 简介

::: wiki-intro
Mengyu Wang 等以带两个联咔唑单元的四苯基硅化合物 **4CzTPS** 为主体，四齿 Pt(II) 蓝光磷光体 **BD-02** 为独立敏化剂，**D1-DBN** 为 MR-TADF 终端发射体。BD-02 上的快速 ISC 生成三重态激子，作者用光谱重叠及瞬态 PL 解释其经 FRET 向 D1-DBN 转移能量。所报道的 472 nm 窄带 EL 由 D1-DBN 发出。[^1][^2][^3][^4][^5]
:::

::: wiki-infobox
- DOI：10.1002/anie.9859395[^6]
- 原文篇幅：11 页（PDF）[^6]
:::

## 主体、取向与浓度

4CzTPS 的 T_d／T_g 为 525／170 °C，2CzTPS 为 409／92 °C。甲苯溶液中两种主体吸收峰均在 341 nm，PL 峰为 371／361 nm。用 PL 与低温磷光起始点估算的 S₁/T₁ 分别为 3.49/3.08 与 3.66/3.07 eV。计算将 4CzTPS 四苯基硅部分的平均局域静电势估为 +6.21 kcal/mol，2CzTPS 对应 +2.60 kcal/mol，D1-DBN 的 B/N 平面为 −7.31 kcal/mol。作者以分子各向异性和主客体静电相互作用解释取向增强。静电势来自理论，下面的水平跃迁偶极比例 Θ∥ 来自角分辨 p 偏振 PL。[^7][^1][^2][^8][^9]

| 真空蒸镀膜的发光组分 | 4CzTPS Θ∥ | 2CzTPS Θ∥ |
| --- | ---: | ---: |
| 纯主体 | 81.5% | 71.0% |
| BD-02 二元膜 | 79.0% | 77.0% |
| 1.5 wt% D1-DBN 二元膜 | 95.5% | 89.0% |
| 5 wt% BD-02 与 1.5 wt% D1-DBN 三元膜 | 94.5% | 88.0% |

加 SiTrzCz2 后，正文报告基于 4CzTPS 的混合 EML 仍有 93.5% 的 Θ∥。这些百分数描述膜中发光偶极的取向，出光效率的绝对数值没有在主文给出。[^9][^10]

D1-DBN 为 1.5 wt% 时，4CzTPS／2CzTPS 非敏化二元膜的 PLQY 是 90.8%／84.3%，8.0 wt% 时变为 80.9%／58.6%。在 1.5 wt% D1-DBN 的敏化膜中，PLQY 分别提高到 99.8% 和 88.2%。同一主体中只掺 5 wt% BD-02 的 4CzTPS 膜给出 k_ISC = 3.4 × 10⁹ s⁻¹。非敏化的 1.5 wt% D1-DBN 二元膜给出 k_RISC = 4.17 × 10⁵／4.39 × 10⁵ s⁻¹。含 BD-02 的三元膜将终端掺量从 0.1 提高到 8.0 wt% 时，正文的延迟寿命从 1.84 降至 0.36 μs（4CzTPS）或从 1.92 降至 0.37 μs（2CzTPS）。[^2][^3]

## 单主体与双主体器件

共用层序为 ITO／HATCN (10 nm)／TAPC (70 nm)／TCTA (5 nm)／mCP (5 nm)／EML (24 nm)／mSiTrz (5 nm)／ANT-BIZ (30 nm)／LiF (1 nm)／Al (150 nm)。下表均用 5 wt% BD-02 作敏化剂，1.5 wt% D1-DBN 作终端。双主体的 p 型主体／SiTrzCz2 质量比为 7:3。四行的 1,000 cd/m² EL 峰均为 472 nm。[^11][^4][^10]

| 主体 | 最大 EQE／1,000 cd/m² EQE | 开启电压／1,000 cd/m² 电压 | 1,000 cd/m² FWHM | 同亮度 CIE |
| --- | ---: | ---: | ---: | --- |
| 4CzTPS | 40.5%／30.2% | 3.0／4.3 V | 16.3 nm | (0.116, 0.109) |
| 2CzTPS | 30.4%／14.7% | 3.3／6.2 V | 16.0 nm | (0.118, 0.106) |
| 4CzTPS:SiTrzCz2 | 42.0%／34.7% | 2.7／4.0 V | 16.2 nm | (0.116, 0.112) |
| 2CzTPS:SiTrzCz2 | 32.8%／24.1% | 2.8／4.1 V | 15.9 nm | (0.117, 0.112) |

两组双主体器件在初始 1,000 cd/m² 的实测 LT50 为 **55.2 h** 和 **18.0 h**。Table 3 脚注明示，**3,483 h** 和 **1,136 h** 是外推到初始 100 cd/m² 的值。4CzTPS:SiTrzCz2 的无客体混合膜在 458 nm 出现宽带，并有 2.51 μs 延迟荧光，正文将其归于激基复合物。2CzTPS:SiTrzCz2 无客体膜峰位 439 nm，正文报告未检测到延迟荧光。补充文件本次未取得。在正文引述补充图表的地方保留正文页，只有正文公开的浓度和对照读数进入观测。[^10][^12]

## 关联论文

- [[zhang-2025-d2-dbn|8CzTPS／D1-DBN、D2-DBN 的取向]] 是直接引用。两文都有 D1-DBN，对应溶液加工 5CzTRZ 敏化与蒸镀 BD-02 敏化，可沿 1,000 cd/m² 核对不同主体、终端掺量和光谱。[^13]
- [[barman-2025-dbadczph|PPF／DBADCzPh 的取向和 42.5% EQE]] 是直接引用，提供高水平取向与出光的另一组器件证据。[^13]
- [[liu-2026-bn-pt|BN-Pt 的环铂化和直接发射]] 用 BD-02 作磷光基准，并将 Pt 配位多共振分子本身作为发射体。连接两页可见相同的 BD-02 名称在各论文所指的角色。[^4][^14]

## 跨文献研究问题

[[host-orientation-transfer|主体诱导的水平取向增量能否跨配方保持？]] 提出跨配方取向增量的待检验问题，本文数据仅作为其中一组对照。

::: wiki-sources
[^1]: Mengyu Wang 等，*Angewandte Chemie International Edition* 65（2026），e9859395 · [DOI](https://doi.org/10.1002/anie.9859395) · [电子页 3，Figures 1–2](../raw/imports/papers/wang-2026-4cztps.pdf#page=3)。
[^2]: 同文 · [电子页 4，静电势、薄膜与动力学正文](../raw/imports/papers/wang-2026-4cztps.pdf#page=4)。
[^3]: 同文 · [电子页 5，Figure 4，光谱重叠、瞬态 PL 及 PLQY](../raw/imports/papers/wang-2026-4cztps.pdf#page=5)。
[^4]: 同文 · [电子页 7，Figure 6、Table 2 和单主体对照](../raw/imports/papers/wang-2026-4cztps.pdf#page=7)。
[^5]: 同文 · [电子页 11，参考文献 57](../raw/imports/papers/wang-2026-4cztps.pdf#page=11)。
[^6]: [原文电子页 1](../raw/imports/papers/wang-2026-4cztps.pdf#page=1) · [DOI](https://doi.org/10.1002/anie.9859395)
[^7]: 同文 · [电子页 2，主体热性质](../raw/imports/papers/wang-2026-4cztps.pdf#page=2)。
[^8]: 同文 · [电子页 5，Figure 3 与 Table 1，主体光物理](../raw/imports/papers/wang-2026-4cztps.pdf#page=5)。
[^9]: 同文 · [电子页 6，Figure 5 及取向正文](../raw/imports/papers/wang-2026-4cztps.pdf#page=6)。
[^10]: 同文 · [电子页 8，Figure 7、Table 3 与寿命外推脚注](../raw/imports/papers/wang-2026-4cztps.pdf#page=8)。
[^11]: 同文 · [电子页 6，器件层序](../raw/imports/papers/wang-2026-4cztps.pdf#page=6)。
[^12]: 同文 · [电子页 9，混合膜发光与激基复合物判据](../raw/imports/papers/wang-2026-4cztps.pdf#page=9)。
[^13]: 同文 · [电子页 11，参考文献 40–41](../raw/imports/papers/wang-2026-4cztps.pdf#page=11)。
[^14]: Hua-Chao Liu 等 · [电子页 7，Table 2 和 BD-02 基准](../raw/imports/papers/liu-2026-bn-pt.pdf#page=7)。
:::
