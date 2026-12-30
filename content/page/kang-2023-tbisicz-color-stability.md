---
page_id: kang-2023-tbisicz-color-stability.md
title: 无硼 tBisICz 深蓝 OLED 的掺杂浓度与光谱稳定性
aliases:
  - tBisICz-DPA
  - tBisICz-PhCz
  - 10.1002/advs.202302619
keywords:
  - 无硼 MR-TADF
  - C/N 稠环
  - tBisICz
  - 深蓝 OLED
  - 自旋振动耦合
  - 浓度效应
  - 邻位屏蔽
  - mCP:TSPO1
---

# 无硼 tBisICz 深蓝 OLED 的掺杂浓度与光谱稳定性

## 简介

::: wiki-intro
Kang 等在全碳／氮tBisICz骨架外围引入DPA或PhCz，研究浓度响应、色稳定性及深蓝OLED。母体、取代物和前作的器件掺量分别保留。原文[^1]
:::

::: wiki-infobox
- 版本：期刊正式版[^2]
- DOI：10.1002/advs.202302619[^2]
- 原文篇幅：7 页（PDF）[^2]
:::

## 分子设计

作者在已经报道的全 C/N 稠合母体 tBisICz 上，于两个环氮的邻位对称接入二苯胺（DPA）或 9-苯基咔唑（PhCz），以降低平面发光核的分子间接触。tBisICz 母体的两个 N 为对位取向，正文用连接方式不同的 tDIDCz 说明两种近邻骨架的色差。Figure 1 的差分密度表明导入取代基后交替分布仍主要位于稠核。DPA 的供电子效应也带来一定的电荷转移特征。Figure 1 与 §2.1[^3] · 补充合成路线[^4]

## THF 光谱、薄膜和热电性质

Table 1 的吸收来自 1.0×10⁻⁵ M THF，低温 PL 与态能采用 77 K 荧光/磷光的峰位。Table 2 对应氮气中的 40 nm 真空蒸镀膜，mCP:TSPO1 重量比 50:50，发光体 3 wt%。薄膜 k_RISC 等按 PL 衰减计算，公式假定单重态非辐射速率为 0。PLQY 与瞬态的激发波长分别为 290、280 nm。Table 1 和薄膜绝对 PLQY[^5] · Table 2、Figure 3[^6] · 低温光谱条件[^7] · 薄膜与动力学方法[^8] · 动力学假定和变温衰减[^9]

| 发光体 | 吸收峰 (nm) | 光学能隙 (eV) | PL / FWHM (nm) | S₁ / T₁ / ΔEₛₜ (eV) | Stokes 位移 (nm) |
|---|---|---:|---|---|---:|
| tBisICz-DPA | 279, 361, 427 | 2.76 | 444 / 27 | 2.79 / 2.51 / 0.28 | 17 |
| tBisICz-PhCz | 273, 360, 428 | 2.78 | 440 / 16 | 2.82 / 2.51 / 0.31 | 12 |

| 发光体 | PL / FWHM (nm) | PLQY（瞬时 / 延迟，%） | τp (ns) / τd (ms) | kp (10⁷ s⁻¹) / kd (10 s⁻¹) | k_ISC (10⁷ s⁻¹) / k_RISC (10³ s⁻¹) | 单重态辐射 (10⁷ s⁻¹) / 三重态非辐射 (10 s⁻¹) |
|---|---|---|---|---|---|---|
| tBisICz-DPA | 447 / 28 | 96（45 / 51） | 10.7 / 3.39 | 9.35 / 29.5 | 5.14 / 0.61 | 4.21 / 2.15 |
| tBisICz-PhCz | 443 / 19 | 91（45 / 46） | 11.5 / 6.27 | 8.7 / 15.9 | 4.78 / 0.30 | 3.91 / 2.61 |

DPA、PhCz 的 HOMO 分别为 −5.65 和 −5.67 eV，来自二氯甲烷 CV 氧化起点。LUMO 均由光学带隙估为 −2.89 eV。两者氮气 TGA 的 5% 失重温度为 466 和 534 °C。角分辨 PL 拟合得水平偶极比例 78% 和 83%。3 wt% 薄膜经 30 min UV 辐照后，DPA、PhCz 和对照 PPCzTrz 的相对 PLQY 分别保留 58%、55%、51%。该组指标评价光照下薄膜变化，OLED 电驱动寿命见下节。薄膜光照、偶极、CV 与 TGA[^6] · Figures 4–5[^10] · Figure S13 紫外照射谱图[^11] · 偶极与热电分析条件[^12]

## 自旋振动模型

S₁/T₁ 几何起自 tBisICz 核的 SCS-ADC(2) 结果，加入取代基后固定核心、用 TDDFT 优化其余部分，SCS-ADC(2) 计算绝热单三态差。用间隙调节的 ω*B97M-V 处理 SOC 与振动耦合，介电常数取 2.84。300 K 的费米黄金定则计算给出 tBisICz-DPA、tBisICz-PhCz 的 RISC 速率 168 与 41 s⁻¹，模型分别归因 96%、95% 给自旋振动贡献。实验薄膜衰减反推的 610、300 s⁻¹ 使用不同方法与条件，分别登记。正文把贡献表指向 S1，SI 中 S1 是坐标表，速率汇总实际为 S2。§2.1 理论 RISC[^5] · 理论方法[^13] · Table S2[^14]

| 发光体 | 理论 k_RISC (s⁻¹) | 直接 SOC / 自旋振动贡献 (%) | 绝热 ΔEₛₜ / S₁ 几何的垂直 T₂–T₁ (eV) | S₁–T₁ / S₁–T₂ SOC (cm⁻¹) |
|---|---:|---|---|---|
| tBisICz-DPA | 168 | 4 / 96 | 0.243 / 0.283 | 0.164 / 0.856 |
| tBisICz-PhCz | 41 | 5 / 95 | 0.262 / 0.311 | 0.130 / 0.829 |

SI 表内 tBisICz 的 150 s⁻¹、3/97%、0.261/0.287 eV、0.144/0.578 cm⁻¹ 均标为 Ref. 15 转引。前作比较 BisICz、tBisICz、tPBisICz 及通过近共振态增强 SVC 的设计。Ref. 15[^15] · Patil 骨架与 SVC 设计[^16] · 前作 OLED 浓度与 Figure 5[^17]

## 蒸镀 OLED 与寿命条件

主文系列使用 25 nm mCP:TSPO1（50:50）混合主体，分别直掺 1、3、5 wt%，SI 续列 15 wt%。器件其他层为 ITO / PEDOT:PSS 40 nm / TAPC 5 nm / TCTA 5 nm / PCZAC 5 nm / mCP 5 nm / EML / TSPO1 25 nm / LiF 1.5 nm / Al 200 nm。EL、FWHM、CIE 以及 15 wt% 补表的工作电压对应 100 cd/m²。EQE、PE、CE 为各自最大值。§2.4 主体与浓度[^10] · Table 3、Figure 6[^18] · 器件架构[^19] · Figure S20，15 wt% 曲线[^20] · Table S3，15 wt%[^14]

| 发光体 | wt% | EL / FWHM (nm) | CIE (x, y) | 最大 EQE (%) | 最大 PE (lm/W) | 最大 CE (cd/A) | 100 cd/m² 时电压 (V) |
|---|---:|---|---|---:|---:|---:|---:|
| tBisICz 母体对照 | 3 | 448 / 35 | (0.15, 0.07) | 18.6 | 15.2 | 15.5 | — |
| tBisICz-DPA | 1 | 448 / 28 | (0.15, 0.05) | 20.0 | 10.8 | 11.0 | — |
| tBisICz-DPA | 3 | 452 / 28 | (0.15, 0.05) | 20.4 | 12.1 | 12.3 | — |
| tBisICz-DPA | 5 | 453 / 29 | (0.15, 0.06) | 19.5 | 11.9 | 12.1 | — |
| tBisICz-DPA | 15 | 455 / 30 | (0.14, 0.07) | 12.5 | 9.2 | 8.8 | 5.6 |
| tBisICz-PhCz | 1 | 445 / 20 | (0.17, 0.05) | 19.7 | 8.4 | 8.5 | — |
| tBisICz-PhCz | 3 | 446 / 19 | (0.16, 0.04) | 24.9 | 11.4 | 11.6 | — |
| tBisICz-PhCz | 5 | 447 / 19 | (0.15, 0.04) | 16.6 | 7.5 | 7.7 | — |
| tBisICz-PhCz | 15 | 447 / 19 | (0.15, 0.04) | 14.2 | 7.4 | 7.1 | 4.5 |

PhCz 的 3–15 wt% 器件 FWHM 都为 19 nm，3 wt% 峰值 EQE 为 24.9%，15 wt% 为 14.2%。1 wt% 主表 FWHM 为 20 nm，§2.4 概述称各浓度均为 19 nm。作者用低浓度能量转移不完全解释 PhCz 的 1 wt% 表现；该段误指 Figure 5d，EL 浓度谱为 Figure 6d。母体 tBisICz 的 3 wt% 现文对照由 Table 3 和 SI Figure S19 支持，Patil 前作另有 1 wt% 器件。Figure S21 使用 3 wt%、100 cd/m² 初始亮度与恒定电流密度，横轴为分钟。原文没有报告精确 LT 阈值时间，图中 PhCz 曲线衰减较慢。Figure S19，母体发光曲线[^21] · Table 3 和测量条件[^18] · Figure S21，运行亮度曲线[^22] · 寿命讨论与结论[^15]

## 文献关联

- [[patil-2021-bisicz|Patil 的 tBisICz 母体]] 为同一核心和 SVC 的前作。[[nam-2021-pton7-dtb-hyperfluorescence|Nam 的 PtON7 超荧光工作]] 为深蓝器件背景，使用 Pt 磷光敏化剂，器件结构与寿命协议须各自回原文。Refs. 1、15[^15] · tBisICz 母体模型[^16] · PtON7 架构与寿命[^23]
- [[hall-2026-mr-primer|Hall 的 MR Primer]] 以 tBisICz-PhCz 展示 Ullmann 关环。[[wu-2025-mr-review|Wu 的 MR-TADF 综述]] 以分子 415/416 说明外围遮挡和浓度效应。Figure 4c[^24] · 415/416 的浓度控制[^25]
- [[hagai-2026-czpah|Hagai 的 C/N 稠环发光体]]、[[xue-2026-dbfsi|Xue 的 DBFSI 发光体]]、[[lee-2026-bn-gyr-one-pot|Lee 的一步环合蓝光研究]] 引用本工作，可从各自的文献表回到 Kang 原文。Ref. 15[^26] · Ref. 63[^27] · Ref. 44[^28]

::: wiki-sources
[^1]: 无硼 tBisICz 深蓝 OLED 的掺杂浓度与光谱稳定性，[原文](../raw/imports/papers/kang-2023-tbisicz-color-stability.pdf#page=1)，电子页 1。
[^2]: Jihoon Kang、Soon Ok Jeon、Inkoo Kim、Ha Lim Lee、Junseop Lim、Jun Yeob Lee，*Advanced Science* 10, 2302619（2023），2023-07-09 在线发表。主文为 7 页文章编号分页，SI 是出版社的 44 页 PDF。[主文首页](../raw/imports/papers/kang-2023-tbisicz-color-stability.pdf#page=1) · [原版 SI](../raw/imports/papers/kang-2023-tbisicz-color-stability-si.pdf#page=1) · [出版 DOI](https://doi.org/10.1002/advs.202302619)
[^3]: 无硼 tBisICz 深蓝 OLED 的掺杂浓度与光谱稳定性，[Figure 1 与 §2.1](../raw/imports/papers/kang-2023-tbisicz-color-stability.pdf#page=2)，电子页 2。
[^4]: 无硼 tBisICz 深蓝 OLED 的掺杂浓度与光谱稳定性（补充材料），[补充合成路线](../raw/imports/papers/kang-2023-tbisicz-color-stability-si.pdf#page=4)，电子页 4。
[^5]: 无硼 tBisICz 深蓝 OLED 的掺杂浓度与光谱稳定性，[Table 1 和薄膜绝对 PLQY](../raw/imports/papers/kang-2023-tbisicz-color-stability.pdf#page=3)，电子页 3。
[^6]: 无硼 tBisICz 深蓝 OLED 的掺杂浓度与光谱稳定性，[Table 2、Figure 3](../raw/imports/papers/kang-2023-tbisicz-color-stability.pdf#page=4)，电子页 4。
[^7]: 无硼 tBisICz 深蓝 OLED 的掺杂浓度与光谱稳定性（补充材料），[低温光谱条件](../raw/imports/papers/kang-2023-tbisicz-color-stability-si.pdf#page=28)，电子页 28。
[^8]: 无硼 tBisICz 深蓝 OLED 的掺杂浓度与光谱稳定性（补充材料），[薄膜与动力学方法](../raw/imports/papers/kang-2023-tbisicz-color-stability-si.pdf#page=29)，电子页 29。
[^9]: 无硼 tBisICz 深蓝 OLED 的掺杂浓度与光谱稳定性（补充材料），[动力学假定和变温衰减](../raw/imports/papers/kang-2023-tbisicz-color-stability-si.pdf#page=30)，电子页 30。
[^10]: 无硼 tBisICz 深蓝 OLED 的掺杂浓度与光谱稳定性，[Figures 4–5](../raw/imports/papers/kang-2023-tbisicz-color-stability.pdf#page=5)，电子页 5。
[^11]: 无硼 tBisICz 深蓝 OLED 的掺杂浓度与光谱稳定性（补充材料），[Figure S13 紫外照射谱图](../raw/imports/papers/kang-2023-tbisicz-color-stability-si.pdf#page=31)，电子页 31。
[^12]: 无硼 tBisICz 深蓝 OLED 的掺杂浓度与光谱稳定性（补充材料），[偶极与热电分析条件](../raw/imports/papers/kang-2023-tbisicz-color-stability-si.pdf#page=32)，电子页 32。
[^13]: 无硼 tBisICz 深蓝 OLED 的掺杂浓度与光谱稳定性（补充材料），[理论方法](../raw/imports/papers/kang-2023-tbisicz-color-stability-si.pdf#page=19)，电子页 19。
[^14]: 无硼 tBisICz 深蓝 OLED 的掺杂浓度与光谱稳定性（补充材料），[Table S2](../raw/imports/papers/kang-2023-tbisicz-color-stability-si.pdf#page=42)，电子页 42。
[^15]: 无硼 tBisICz 深蓝 OLED 的掺杂浓度与光谱稳定性，[Ref. 15](../raw/imports/papers/kang-2023-tbisicz-color-stability.pdf#page=7)，电子页 7。
[^16]: BisICz 系列的自旋–振动耦合与深蓝 OLED，[Patil 骨架与 SVC 设计](../raw/imports/papers/patil-2021-bisicz.pdf#page=2)，电子页 2。
[^17]: BisICz 系列的自旋–振动耦合与深蓝 OLED，[前作 OLED 浓度与 Figure 5](../raw/imports/papers/patil-2021-bisicz.pdf#page=6)，电子页 6。
[^18]: 无硼 tBisICz 深蓝 OLED 的掺杂浓度与光谱稳定性，[Table 3、Figure 6](../raw/imports/papers/kang-2023-tbisicz-color-stability.pdf#page=6)，电子页 6。
[^19]: 无硼 tBisICz 深蓝 OLED 的掺杂浓度与光谱稳定性（补充材料），[器件架构](../raw/imports/papers/kang-2023-tbisicz-color-stability-si.pdf#page=34)，电子页 34。
[^20]: 无硼 tBisICz 深蓝 OLED 的掺杂浓度与光谱稳定性（补充材料），[Figure S20，15 wt% 曲线](../raw/imports/papers/kang-2023-tbisicz-color-stability-si.pdf#page=39)，电子页 39。
[^21]: 无硼 tBisICz 深蓝 OLED 的掺杂浓度与光谱稳定性（补充材料），[Figure S19，母体发光曲线](../raw/imports/papers/kang-2023-tbisicz-color-stability-si.pdf#page=38)，电子页 38。
[^22]: 无硼 tBisICz 深蓝 OLED 的掺杂浓度与光谱稳定性（补充材料），[Figure S21，运行亮度曲线](../raw/imports/papers/kang-2023-tbisicz-color-stability-si.pdf#page=40)，电子页 40。
[^23]: PtON7-dtb 磷光敏化 ν-DABNA 与 TBPDP 的深蓝 OLED，[PtON7 架构与寿命](../raw/imports/papers/nam-2021-pton7-dtb-hyperfluorescence.pdf#page=1)，电子页 1。
[^24]: MR-TADF 实验、计算与数据报告方法，[Figure 4c](../raw/imports/papers/hall-2026-mr-primer.pdf#page=13)，电子页 13。
[^25]: 多重共振发射体的骨架、性能与敏化综述，[415/416 的浓度控制](../raw/imports/papers/wu-2025-mr-review.pdf#page=29)，电子页 29。
[^26]: 图神经网络筛选无硼 Cz-PAH 蓝光发射体，[Ref. 15](../raw/imports/papers/hagai-2026-czpah.pdf#page=10)，电子页 10。
[^27]: DBFSi 的四苯基硅取代、氘代与绿光寿命，[Ref. 63](../raw/imports/papers/xue-2026-dbfsi.pdf#page=12)，电子页 12。
[^28]: IDCz-Br 一锅分流硼化获得 BN-G、BN-Y 和 BN-R，[Ref. 44](../raw/imports/papers/lee-2026-bn-gyr-one-pot.pdf#page=10)，电子页 10。
:::
