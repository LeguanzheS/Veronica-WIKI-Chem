---
page_id: jiang-2020-bn-acridan-preprint.md
title: 双吖啶 MR 骨架的 BN-DMAC 与 BN-DPAC 绿光 OLED（预印本）
aliases:
  - BN-DMAC（Jiang ChemRxiv 2020）
  - BN-DPAC（Jiang ChemRxiv 2020）
  - BN-AC
  - 10.26434/chemrxiv.13285847.v1
  - 10.1002/adom.202100825
keywords:
  - acridan
  - 双吖啶基亚苯
  - MR-TADF
  - 立体位阻
  - 晶体堆积
  - TTA
  - 绿光 OLED
  - 预印本
---

# 双吖啶 MR 骨架的 BN-DMAC 与 BN-DPAC 绿光 OLED（预印本）

## 简介

::: wiki-intro
Jiang 等以双吖啶 MR 骨架比较 BN-DMAC 与 BN-DPAC 的外围保护、晶体堆积和绿光 OLED。本页对应 2020 ChemRxiv v1，2021 正式版新增的共主体器件与寿命另在版本差异中说明。原稿摘要[^1]
:::

::: wiki-infobox
- 版本：ChemRxiv 预印本 Version 1（2020-11-26）[^2]
- DOI：10.26434/chemrxiv.13285847.v1[^2]
- 原文篇幅：16 页（PDF）[^2]
:::

## 分子结构、计算与单晶

以非平面的 bis(acridan)phenylene（BN-AC）为共同骨架，BN-DMAC 的外围接甲基，BN-DPAC 接苯基。两者经历胺偶联及一锅硼化，SI 的末步分离收率为 25% 和 13%。气相 B3LYP/6-31G(d,p) 计算分别给 HOMO/LUMO −4.89/−1.48 和 −4.90/−1.52 eV，S₀→S₁ 能量 2.88/2.84 eV、振子强度 0.2914/0.3340，构型 RMSD 为 0.064/0.069 Å。SI 计算 S₁–T₁/T₂/T₃ 耦合（cm⁻¹）为 0.113/1.373/1.081 和 0.116/1.347/1.019。本文用上位三重态辅助回收解释动力学，未直接分辨每条跃迁路径的实验速率。Scheme 1[^3] · Figure 1 图与正文[^4] · SI 合成与计算[^5] · SI Table S1[^6]

主文从乙醇/二氯甲烷慢蒸发得单晶。BN-DMAC（CCDC 2044547）为单斜 P2₁/c，计算密度 1.282 g/cm³，单晶中二聚发光核心中心距 6.432 Å、最近 π–π 接触 3.713 Å。BN-DPAC（CCDC 2044549）为三斜 P−1，计算密度 1.140 g/cm³，核心中心距 10.327 Å，接触主要发生在外围。两者 C/C′ 角是 31.69°/31.84°。SI 方法概述写 150 K，逐晶体表列 BN-DMAC 100 K、BN-DPAC 170 K，按各表记录温度异文。预印本未报告圆偏振 PL 或器件圆偏振 EL。晶体正文[^7] · Figure 2[^8] · SI 方法[^9] · SI 两项晶体表[^6] · BN-DPAC 表[^10] · [CCDC 2044547](https://doi.org/10.5517/ccdc.csd.cc26mj4j) · [CCDC 2044549](https://doi.org/10.5517/ccdc.csd.cc26mj6l)

## 溶液与 1 wt% mCBP 掺杂膜

| 观测条件 | BN-DMAC | BN-DPAC |
|---|---|---|
| 10⁻⁵ M 甲苯吸收 / 300 K PL / 77 K 磷光峰 (nm) | 461 / 485 / 512 | 465 / 490 / 516 |
| 甲苯 PL FWHM / ΔEₛₜ | 29 nm / 0.14 eV | 30 nm / 0.11 eV |
| 1 wt% mCBP PLQY；延迟荧光份额 | 63%；25% | 86%；32% |
| 同膜瞬时 / 延迟寿命 | 5.1 ns / 13.9 μs | 4.4 ns / 11.6 μs |
| 同膜 k_r,S / k_nr,S (s⁻¹) | 0.92 × 10⁸ / 5.44 × 10⁷ | 1.30 × 10⁸ / 2.31 × 10⁷ |
| 同膜 k_ISC / k_RISC (s⁻¹) | 4.86 × 10⁷ / 0.96 × 10⁵ | 7.21 × 10⁷ / 1.26 × 10⁵ |

正文将 BN-DMAC 的吸收概述为 460 nm，表中明确列 461 nm。表中 k_RISC 比正文引用的 DABNA 9.9 × 10³ s⁻¹ 约高一个数量级。预印本文字称高两个数量级，正式版改为一个。以上 PL 光谱与薄膜动力学分条件记录。热分解温度是 377/418 °C（5 wt% 失重）。Figure 3[^11] · Table 1[^12] · SI 速率算法[^9]

## mCBP OLED

真空蒸镀堆栈为 ITO/HAT-CN (5 nm)/TAPC (30 nm)/mCP (10 nm)/发射体:mCBP (20 nm)/PO-T2T (10 nm)/TmPyPB (40 nm)/Liq (1.5 nm)/Al (100 nm)。预印本的 PO-T2T 在发光层之外担任阻挡层。以下 1、5、10 wt% 器件均以 mCBP 为唯一发光层主体。SI 指出器件在空气中未封装测量光电性能。器件方法[^13] · 原表[^14] · SI 测量方法[^15]

| 发射体 / 掺杂 | V_on，1 cd/m² (V) | 最大 CE / PE (cd/A、lm/W) | EQE 最大 / 100 / 1,000 (%) | EL / FWHM (nm) | CIE |
|---|---:|---|---|---|---|
| BN-DMAC / 1 wt% | 3.0 | 55.2 / 43.4 | 21.1 / 19.7 / 12.5 | 502 / 48 | 0.14, 0.54 |
| BN-DPAC / 1 wt% | 3.5 | 77.3 / 56.5 | 28.2 / 27.7 / 19.2 | 504 / 48 | 0.14, 0.56 |
| BN-DPAC / 5 wt% | 3.0 | 80.5 / 63.2 | 23.5 / 21.6 / 16.3 | 516 / 50 | 0.21, 0.65 |
| BN-DPAC / 10 wt% | 3.0 | 75.5 / 58.6 | 21.4 / 21.1 / 16.3 | 518 / 50 | 0.22, 0.65 |

1 wt% BN-DPAC 的 1,000 cd/m² EQE 在预印本正文另写 19.4%，原表与正式版均为 19.2%。TTA 模型对 1 wt% 器件的 J₀ 拟合分别为 6.06 和 7.26 mA/cm²，是效率曲线的模型临界电流密度。色点与不同浓度的 EQE 按各实际样品比较。预印本未列运行寿命。Table 2 与正文[^14] · 浓度段[^16] · SI Fig. S3[^17] · SI Fig. S4[^18]

## 发表版差异

2021 正式版增加作者 Zhanxiang Chen，保留上述四行单 mCBP 数据，同时新增 mCBP:PO-T2T 质量比 1:1 的共主体器件。正式版 Table 2 另列两行 1 wt% 器件，分别给 BN-DMAC 与 BN-DPAC 峰值 EQE 25.5% / 30.2%，对应 1,000 cd/m² 时 16.0% / 22.1%。正式版还增加了温度依赖 TRPL，以及封装器件在初始亮度 500 cd/m² 的寿命数据（LT80 最高约 82 h）。这些增补仅在此作为版本差异记录，各观测行的本地页位仍指向 2020 原稿与同版附件。[ChemRxiv 版本与正式发表指针](https://www.cambridge.org/engage/chemrxiv/article-details/60c75251469df422ddf44b52) · [正式 DOI](https://doi.org/10.1002/adom.202100825) · [正式版作者分享稿 Table 2](https://www.researchgate.net/publication/354004664_Simple_Acridan-Based_Multi-Resonance_Structures_Enable_Highly_Efficient_Narrowband_Green_TADF_Electroluminescence)

## 与库内文献的关系

- 预印本引 [[hatakeyama-2016|Hatakeyama 的 DABNA]] 和 [[ikeda-2020-oab|Ikeda 的 OAB 绿光体系]]。Jiang 的 acridan 支架和 Ikeda 的含氧材料、溶液工艺各有独立实验。Jiang Refs. 16、18[^19] · Hatakeyama 摘要[^20] · Ikeda 摘要[^21]
- [[wang-2025-steric-modulation-review|Wang 的立体调控综述]]、[[santos-2024-tadf-review|Santos 的 TADF 综述]]和 [[wu-2025-mr-review|Wu 的 MR 结构综述]]讨论同一组材料，引用的是 2021 正式发表版。条件回溯可从预印本的溶液与单 mCBP 对照开始，并查正式增补。Wang 原文[^22] · Santos Fig. 147[^23] · Wu 材料 103/104[^24]
- [[zhang-2026-spirobn-dexter|Zhang 的螺芴屏蔽与 Dexter]] 引 2021 正式版作为研究背景。两文提供独立的空间保护与晶体堆积证据；Zhang 的层间敏化和能量转移速率属于自己的器件及薄膜。Jiang 晶体[^7] · Zhang 堆积[^25] · Zhang Ref. 17[^26]

::: wiki-sources
[^1]: 双吖啶 MR 骨架的 BN-DMAC 与 BN-DPAC 绿光 OLED（预印本），[原稿摘要](../raw/imports/papers/jiang-2020-bn-acridan-preprint.pdf#page=1)，电子页 1。
[^2]: Pengcheng Jiang、Lisi Zhan、Xiaosong Cao 等，ChemRxiv Version 1，2020-11-26。馆藏 16 页 PDF 无 DOI 封面，与 Cambridge 的独立原稿字节完全一致。官方合包第 1 页印预印本 DOI，第 2–17 页对应本地 e1–16；附件为合包 e19–35 的 17 页 SI 阅读 PDF。[本地主文](../raw/imports/papers/jiang-2020-bn-acridan-preprint.pdf#page=1) · [同版 SI](../raw/imports/papers/jiang-2020-bn-acridan-preprint-si.pdf#page=1) · [官方合包 DOI 封面](../raw/imports/papers/jiang-2020-bn-acridan-preprint-official-package.pdf#page=1) · [Cambridge 同字节原稿](https://www.cambridge.org/engage/api-gateway/chemrxiv/assets/orp/resource/item/60c75251469df422ddf44b52/original/simple-acridan-based-multi-resonance-structures-enable-highly-efficient-narrowband-green-tadf-electroluminescence.pdf) · [ChemRxiv DOI](https://doi.org/10.26434/chemrxiv.13285847.v1) · [2021 期刊正式版](https://doi.org/10.1002/adom.202100825) · [题录来源](https://www.cambridge.org/engage/chemrxiv/article-details/60c75251469df422ddf44b52)
[^3]: 双吖啶 MR 骨架的 BN-DMAC 与 BN-DPAC 绿光 OLED（预印本），[Scheme 1](../raw/imports/papers/jiang-2020-bn-acridan-preprint.pdf#page=5)，电子页 5。
[^4]: 双吖啶 MR 骨架的 BN-DMAC 与 BN-DPAC 绿光 OLED（预印本），[Figure 1 图与正文](../raw/imports/papers/jiang-2020-bn-acridan-preprint.pdf#page=6)，电子页 6。
[^5]: 双吖啶 MR 骨架的 BN-DMAC 与 BN-DPAC 绿光 OLED（预印本）（补充材料），[SI 合成与计算](../raw/imports/papers/jiang-2020-bn-acridan-preprint-si.pdf#page=4)，电子页 4。
[^6]: 双吖啶 MR 骨架的 BN-DMAC 与 BN-DPAC 绿光 OLED（预印本）（补充材料），[SI Table S1](../raw/imports/papers/jiang-2020-bn-acridan-preprint-si.pdf#page=8)，电子页 8。
[^7]: 双吖啶 MR 骨架的 BN-DMAC 与 BN-DPAC 绿光 OLED（预印本），[晶体正文](../raw/imports/papers/jiang-2020-bn-acridan-preprint.pdf#page=7)，电子页 7。
[^8]: 双吖啶 MR 骨架的 BN-DMAC 与 BN-DPAC 绿光 OLED（预印本），[Figure 2](../raw/imports/papers/jiang-2020-bn-acridan-preprint.pdf#page=8)，电子页 8。
[^9]: 双吖啶 MR 骨架的 BN-DMAC 与 BN-DPAC 绿光 OLED（预印本）（补充材料），[SI 方法](../raw/imports/papers/jiang-2020-bn-acridan-preprint-si.pdf#page=6)，电子页 6。
[^10]: 双吖啶 MR 骨架的 BN-DMAC 与 BN-DPAC 绿光 OLED（预印本）（补充材料），[BN-DPAC 表](../raw/imports/papers/jiang-2020-bn-acridan-preprint-si.pdf#page=9)，电子页 9。
[^11]: 双吖啶 MR 骨架的 BN-DMAC 与 BN-DPAC 绿光 OLED（预印本），[Figure 3](../raw/imports/papers/jiang-2020-bn-acridan-preprint.pdf#page=9)，电子页 9。
[^12]: 双吖啶 MR 骨架的 BN-DMAC 与 BN-DPAC 绿光 OLED（预印本），[Table 1](../raw/imports/papers/jiang-2020-bn-acridan-preprint.pdf#page=10)，电子页 10。
[^13]: 双吖啶 MR 骨架的 BN-DMAC 与 BN-DPAC 绿光 OLED（预印本），[器件方法](../raw/imports/papers/jiang-2020-bn-acridan-preprint.pdf#page=11)，电子页 11。
[^14]: 双吖啶 MR 骨架的 BN-DMAC 与 BN-DPAC 绿光 OLED（预印本），[原表](../raw/imports/papers/jiang-2020-bn-acridan-preprint.pdf#page=12)，电子页 12。
[^15]: 双吖啶 MR 骨架的 BN-DMAC 与 BN-DPAC 绿光 OLED（预印本）（补充材料），[SI 测量方法](../raw/imports/papers/jiang-2020-bn-acridan-preprint-si.pdf#page=7)，电子页 7。
[^16]: 双吖啶 MR 骨架的 BN-DMAC 与 BN-DPAC 绿光 OLED（预印本），[浓度段](../raw/imports/papers/jiang-2020-bn-acridan-preprint.pdf#page=13)，电子页 13。
[^17]: 双吖啶 MR 骨架的 BN-DMAC 与 BN-DPAC 绿光 OLED（预印本）（补充材料），[SI Fig. S3](../raw/imports/papers/jiang-2020-bn-acridan-preprint-si.pdf#page=11)，电子页 11。
[^18]: 双吖啶 MR 骨架的 BN-DMAC 与 BN-DPAC 绿光 OLED（预印本）（补充材料），[SI Fig. S4](../raw/imports/papers/jiang-2020-bn-acridan-preprint-si.pdf#page=12)，电子页 12。
[^19]: 双吖啶 MR 骨架的 BN-DMAC 与 BN-DPAC 绿光 OLED（预印本），[Jiang Refs. 16、18](../raw/imports/papers/jiang-2020-bn-acridan-preprint.pdf#page=15)，电子页 15。
[^20]: DABNA 发射体与窄带蓝光 OLED，[Hatakeyama 摘要](../raw/imports/papers/hatakeyama-2016.pdf#page=1)，电子页 1。
[^21]: OAB-ABP-1 的溶液加工绿光 OLED，[Ikeda 摘要](../raw/imports/papers/ikeda-2020-oab.pdf#page=1)，电子页 1。
[^22]: Wang 等（2025）：空间屏蔽与掺杂浓度适应性综述，[Wang 原文](../raw/imports/papers/wang-2025-steric-modulation-review.pdf#page=2)，电子页 2。
[^23]: TADF 材料设计与应用的长篇综述，[Santos Fig. 147](../raw/imports/papers/santos-2024-tadf-review.pdf#page=208)，电子页 208。
[^24]: 多重共振发射体的骨架、性能与敏化综述，[Wu 材料 103/104](../raw/imports/papers/wu-2025-mr-review.pdf#page=12)，电子页 12。
[^25]: 端基螺芴屏蔽、Dexter 传能与高浓度蓝光 OLED，[Zhang 堆积](../raw/imports/papers/zhang-2026-spirobn-dexter.pdf#page=6)，电子页 6。
[^26]: 端基螺芴屏蔽、Dexter 传能与高浓度蓝光 OLED，[Zhang Ref. 17](../raw/imports/papers/zhang-2026-spirobn-dexter.pdf#page=11)，电子页 11。
:::
