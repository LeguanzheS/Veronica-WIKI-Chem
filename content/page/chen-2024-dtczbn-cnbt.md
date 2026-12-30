---
page_id: chen-2024-dtczbn-cnbt.md
title: DtCzBN-CNBT1 与 DtCzBN-CNBT2 的外挂给受体设计和绿光 OLED
aliases:
  - DtCzBN-CNBT1
  - DtCzBN-CNBT2
  - CNBT1（Chen 2024）
  - CNBT2（Chen 2024）
  - 10.1002/adma.202412761
keywords:
  - 三重态回收
  - FRET
  - 短程电荷转移
  - 高位 RISC
  - PhCzBCz
  - 绿光 OLED
  - 分子内设计
---

# DtCzBN-CNBT1 与 DtCzBN-CNBT2 的外挂给受体设计和绿光 OLED

## 简介

::: wiki-intro
Chen 等把独立TADF片段连接到MR发光核心，比较DtCzBN-CNBT1、DtCzBN-CNBT2的态组成、光物理和OLED。完整分子、独立片段及物理共混膜提供不同证据；共混膜的FRET效率不直接用作完整分子的分子内传能效率。
:::

::: wiki-infobox
- 版本：期刊正式版[^1]
- DOI：10.1002/adma.202412761[^1]
- 原文篇幅：10 页（PDF）[^1]
:::

## 分子身份与证据

Chen 等以产生窄带发射的已知 DtCzBN 为共同 MR 发射核心，连接含硫的给体–受体异构片段 CNBT1 或 CNBT2。原文给母核别名 BCzBN，对应本文 Figure 1 的结构和引文体系。库内另有以 BCzBN 命名的红光分子，需以结构和来源辨认。完整发射体、仅 CNBT 的独立 D–A 片段、去叔丁基计算模型和混膜使用的未修饰母核各有独立证据。两个完整分子末步收率 60/55%，5% 失重温度 449/443 °C。Figure 1[^2] · §2.1 及 Figure 2[^3] · SI Figure S20[^4]

**计算。** 气相 M06-2X/6-31G(d,p) 的完整分子 HOMO/LUMO 值分别为 −6.10/−1.73 与 −6.12/−1.74 eV；去叔丁基模型 SCS-(ADC)2 的 S₁/T₁ 为 2.42/2.27 与 2.45/2.29 eV。作者将完整发射分子的 S₁/T₁ 主要分配为局域在 MR 部分的 SRCT，高位 S₂ 具有外围 LRCT 性质。优化 T₁ 构型的 SI 能级图中，CNBT1/2 完整分子的 S₁–T₂ SOCME 为 0.41/0.45 cm⁻¹，S₂–T₅ 为 0.53/1.97 cm⁻¹，S₂–T₆ 为 0.51/1.00 cm⁻¹。CNBT2 的含硫轨道参与和较大的高位态 SOCME 支持作者提出的高位 RISC 通道。SI 图中 CNBT2 的 S₂/T₂ 为 3.43/2.99 eV；正文存在 3.48/2.95 eV 写法，另有 CNBT1 高能三重态范围与图不同，保留原图及正文证据。Figure 2[^3] · §2.2[^5] · SI Figures S17、S18[^6] · CNBT2 对应图[^7]

## 光物理与 FRET

| 观测条件 | DtCzBN-CNBT1 | DtCzBN-CNBT2 |
|---|---|---|
| 室温甲苯低能吸收 / PL / FWHM (nm) | 476 / 498 / 22 | 472 / 492 / 21 |
| 甲苯脱气 PLQY；甲苯瞬时寿命 | 83%；6.3 ns | 85%；4.5 ns |
| 77 K 冻结 2-MeTHF，S₁/T₁/ΔEₛₜ (eV) | 2.58/2.46/0.12 | 2.61/2.48/0.13 |
| 15 wt% PhCzBCz，PL；PLQY 空气/N₂ | 502 nm；60/90% | 500 nm；60/97% |
| 77 K 同掺杂膜，S₁/T₁/ΔEₛₜ (eV) | 2.56/2.46/0.10 | 2.56/2.44/0.12 |
| 15 wt% PhCzBCz，τp/τd | 3.8 ns / 75.5 μs | 5.1 ns / 15.3 μs |
| 同膜 k_r；k_RISC (s⁻¹) | 1.8 × 10⁸；2.0 × 10⁴ | 1.6 × 10⁸；10.6 × 10⁴ |

甲苯瞬态无可辨延迟发光，PhCzBCz 掺杂薄膜有延迟分量。Table 1 的 CNBT1/2 消光系数为 27/30 × 10³ M⁻¹ cm⁻¹，正文为 28/32 × 10³ M⁻¹ cm⁻¹。CNBT1 薄膜 ΦPL 的正文与结论另写 92%，Table 1 与器件讨论写 90%；SI Figure S30 柱图接近后者。正文在 1→50 wt% PhCzBCz 的两端给 CNBT1 498→509 nm（FWHM 29→30 nm）、CNBT2 498→511 nm（FWHM 28→30 nm），50 wt% 的两组 PLQY 仍超过 70%。Figure 3[^5] · §2.4[^8] · Figure 4 与 Table 1[^9] · SI Figure S30[^10]

**独立片段。** 77 K 的 15 wt% PhCzBCz 膜中，CNBT1 / CNBT2 的 ΔEₛₜ 为 0.41/0.35 eV；各自计算 S₁–T₁ SOCME 是 0.24/0.73 cm⁻¹。CNBT2 有延迟发光，CNBT1 未检出。引言的 CNBT2 159 μs、ΔEₛₜ 0.28 eV 和 CNBT1 0.36 eV 与结果段不同；结果段的 CNBT2 1.2 ms 指向 10 wt% 掺杂膜，Figure 4d 图注则写 15 wt%。能隙使用 SI Figure S26 标出的浓度与数值，延迟寿命保留两个文本出处。主文引 CNBT1/2 SOC 的 SI 图号与附件不同，图中直接证据是 SI Figure S19。引言[^2] · 结果段[^8] · Figure 4d 和机理[^9] · SI Figure S19[^11] · SI Figure S26[^12]

FRET 估算用的是 1 wt% DtCzBN + 10 wt% 独立 CNBT1 或 CNBT2 + 89 wt% PhCzBCz 的物理共混薄膜，结果为 96% 和 98%。SI Fig. S23 显示片段约 430 nm 的发光受抑、母核发光增强。完整发射体中的分子内能量传递是作者提出的设计机理，另外有能级、SOC 与整体动力学支持；以上两个百分数只适用于物理共混试样。主文 e6[^9] · SI Figure S23[^13]

## 绿光 OLED

真空沉积（VD）用 HATCN (5 nm)/TAPC (30 nm)/TCTA (10 nm)/mCBP (10 nm)/发射层 (20 nm)/TmPyPB (40 nm)/LiF (1 nm)/Al (100 nm)。溶液法（SP）用 PEDOT:PSS (35 nm)/发射层 (25 nm)/TmPyPB (40 nm)/LiF (1 nm)/Al (100 nm)。均用 ITO 阳极，表中发射层同为 15 wt% 发射体与 PhCzBCz 主体，且无额外敏化剂。§2.5[^9] · Table 2 / Figure 5[^14] · SI Figure S33[^15]

| 发射体 / 工艺 | 开启电压 (V) | EL 峰 / FWHM (nm) | EQE 最大 / 100 / 1,000 (%) | 最大亮度 (cd/m²) | CIE (x, y) |
|---|---:|---|---|---:|---|
| DtCzBN-CNBT1 / VD | 3.1 | 508 / 38 | 37.1 / 23.4 / 11.9 | 5,400 | (0.17, 0.66) |
| DtCzBN-CNBT1 / SP | 3.5 | 508 / 39 | 22.4 / 12.9 / 4.8 | 3,000 | (0.17, 0.66) |
| DtCzBN-CNBT2 / VD | 3.0 | 508 / 37 | 40.2 / 29.5 / 20.7 | 7,800 | (0.17, 0.67) |
| DtCzBN-CNBT2 / SP | 3.4 | 507 / 38 | 24.4 / 14.9 / 5.6 | 4,000 | (0.16, 0.67) |

Table 2 为逐器件来源。结论把 CNBT1 溶液法峰值另写 22.3%，把 CNBT2 真空 CIE x 写 0.16，均保留在异文记录。15 wt% PhCzBCz 膜偶极取向拟合 α 为 0.11/0.09；这是一项薄膜光学观测，文中未给器件寿命。SI Tables S1、S2 为他文器件基准，不登记为 Chen 的新实验。Table 2[^14] · 结论和取向[^16] · SI Figure S34[^17]

## 与库内文献的关系

- [[wu-2023-dobdikta|Wu 的 DOBDiKTa]] 是原文 Ref. 7a，提供 MR-TADF 动力学的先例。原文引言[^18] · Wu 光物理表[^19]
- [[wang-2026-ipxz-tsct|Wang 的 IPXZ-TSCT]]、[[park-2026-bo-2czph|Park 的 B/O 紫光分子]] 和 [[wei-2026-bnpxz-bnptz-preprint|Wei 的 BN-PXZ/BN-PTZ 预印本]] 都引用这篇研究，核心构型以及能量转移证据分别属于各自体系。Wang Ref. 50[^20] · Park Ref. 60[^21] · Wei Ref. 13[^22]
- [[chen-2026-rolloff|Chen 等的滚降预印本]] 与 [[wu-2025-mr-review|Wu 等 MR 综述]] 均直接引文；有关 1,000 cd/m² 效率及制备方式的数据回到原稿 Table 2。滚降预印本引文[^23] · 综述 Ref. 235[^24] · Table 2[^14]

## 同一研究的对照文件

- 预印本（PDF，16 页，馆藏编号 0319）[^25]

该研究只计一次。核对图表时请使用各条数据所引文件的页码。

::: wiki-sources
[^1]: Dongyang Chen、Hui Wang、Dianming Sun 等，*Advanced Materials* 36(50), 2412761 (2024)。主文的电子页与页脚 1–10 of 10 一致；SI 纸面 S1 对应电子页 2。[主文 PDF](../raw/imports/papers/chen-2024-dtczbn-cnbt.pdf#page=1) · [43 页作者原版 SI](../raw/imports/papers/chen-2024-dtczbn-cnbt-si.pdf#page=1) · [正式 DOI](https://doi.org/10.1002/adma.202412761) · [研究数据](https://doi.org/10.17630/37b66d45-2bd4-468b-98f6-e4b4a542ce4e)
[^2]: DtCzBN-CNBT1 与 DtCzBN-CNBT2 的外挂给受体设计和绿光 OLED，[Figure 1](../raw/imports/papers/chen-2024-dtczbn-cnbt.pdf#page=2)，电子页 2。
[^3]: DtCzBN-CNBT1 与 DtCzBN-CNBT2 的外挂给受体设计和绿光 OLED，[§2.1 及 Figure 2](../raw/imports/papers/chen-2024-dtczbn-cnbt.pdf#page=3)，电子页 3。
[^4]: DtCzBN-CNBT1 与 DtCzBN-CNBT2 的外挂给受体设计和绿光 OLED（补充材料），[SI Figure S20](../raw/imports/papers/chen-2024-dtczbn-cnbt-si.pdf#page=29)，电子页 29。
[^5]: DtCzBN-CNBT1 与 DtCzBN-CNBT2 的外挂给受体设计和绿光 OLED，[§2.2](../raw/imports/papers/chen-2024-dtczbn-cnbt.pdf#page=4)，电子页 4。
[^6]: DtCzBN-CNBT1 与 DtCzBN-CNBT2 的外挂给受体设计和绿光 OLED（补充材料），[SI Figures S17、S18](../raw/imports/papers/chen-2024-dtczbn-cnbt-si.pdf#page=26)，电子页 26。
[^7]: DtCzBN-CNBT1 与 DtCzBN-CNBT2 的外挂给受体设计和绿光 OLED（补充材料），[CNBT2 对应图](../raw/imports/papers/chen-2024-dtczbn-cnbt-si.pdf#page=27)，电子页 27。
[^8]: DtCzBN-CNBT1 与 DtCzBN-CNBT2 的外挂给受体设计和绿光 OLED，[§2.4](../raw/imports/papers/chen-2024-dtczbn-cnbt.pdf#page=5)，电子页 5。
[^9]: DtCzBN-CNBT1 与 DtCzBN-CNBT2 的外挂给受体设计和绿光 OLED，[Figure 4 与 Table 1](../raw/imports/papers/chen-2024-dtczbn-cnbt.pdf#page=6)，电子页 6。
[^10]: DtCzBN-CNBT1 与 DtCzBN-CNBT2 的外挂给受体设计和绿光 OLED（补充材料），[SI Figure S30](../raw/imports/papers/chen-2024-dtczbn-cnbt-si.pdf#page=34)，电子页 34。
[^11]: DtCzBN-CNBT1 与 DtCzBN-CNBT2 的外挂给受体设计和绿光 OLED（补充材料），[SI Figure S19](../raw/imports/papers/chen-2024-dtczbn-cnbt-si.pdf#page=28)，电子页 28。
[^12]: DtCzBN-CNBT1 与 DtCzBN-CNBT2 的外挂给受体设计和绿光 OLED（补充材料），[SI Figure S26](../raw/imports/papers/chen-2024-dtczbn-cnbt-si.pdf#page=32)，电子页 32。
[^13]: DtCzBN-CNBT1 与 DtCzBN-CNBT2 的外挂给受体设计和绿光 OLED（补充材料），[SI Figure S23](../raw/imports/papers/chen-2024-dtczbn-cnbt-si.pdf#page=30)，电子页 30。
[^14]: DtCzBN-CNBT1 与 DtCzBN-CNBT2 的外挂给受体设计和绿光 OLED，[Table 2 / Figure 5](../raw/imports/papers/chen-2024-dtczbn-cnbt.pdf#page=7)，电子页 7。
[^15]: DtCzBN-CNBT1 与 DtCzBN-CNBT2 的外挂给受体设计和绿光 OLED（补充材料），[SI Figure S33](../raw/imports/papers/chen-2024-dtczbn-cnbt-si.pdf#page=36)，电子页 36。
[^16]: DtCzBN-CNBT1 与 DtCzBN-CNBT2 的外挂给受体设计和绿光 OLED，[结论和取向](../raw/imports/papers/chen-2024-dtczbn-cnbt.pdf#page=8)，电子页 8。
[^17]: DtCzBN-CNBT1 与 DtCzBN-CNBT2 的外挂给受体设计和绿光 OLED（补充材料），[SI Figure S34](../raw/imports/papers/chen-2024-dtczbn-cnbt-si.pdf#page=37)，电子页 37。
[^18]: DtCzBN-CNBT1 与 DtCzBN-CNBT2 的外挂给受体设计和绿光 OLED，[原文引言](../raw/imports/papers/chen-2024-dtczbn-cnbt.pdf#page=1)，电子页 1。
[^19]: DOBDiKTa 的硼／羰基融合与三种主体，[Wu 光物理表](../raw/imports/papers/wu-2023-dobdikta.pdf#page=5)，电子页 5。
[^20]: IPXZ／IPTZ／IPSeZ 给体调节的窄带 TSCT 发射，[Wang Ref. 50](../raw/imports/papers/wang-2026-ipxz-tsct.pdf#page=12)，电子页 12。
[^21]: p-BO-2Cz 与 BO-2CzPh 的紫光构象和浓度系列，[Park Ref. 60](../raw/imports/papers/park-2026-bo-2czph.pdf#page=11)，电子页 11。
[^22]: P=O／P=S 分子锁定的 BNPXZ／BNPTZ 绿光发射体，[Wei Ref. 13](../raw/imports/papers/wei-2026-bnpxz-bnptz-preprint.pdf#page=18)，电子页 18。
[^23]: 含硫与含硒发射体的效率滚降对照，[滚降预印本引文](../raw/imports/papers/chen-2026-rolloff.pdf#page=18)，电子页 18。
[^24]: 多重共振发射体的骨架、性能与敏化综述，[综述 Ref. 235](../raw/imports/papers/wu-2025-mr-review.pdf#page=62)，电子页 62。
[^25]: DtCzBN-CNBT1 与 DtCzBN-CNBT2 的外挂给受体设计和绿光 OLED（相关文件），[预印本（PDF，16 页，馆藏编号 0319）](../raw/imports/papers/chen-2024-dtczbn-cnbt-version-0319.pdf#page=1)，电子页 1。
:::
