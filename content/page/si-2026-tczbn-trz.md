---
page_id: si-2026-tczbn-trz.md
title: 间位三嗪加快 tCzBN 的上转换并保持窄带发射
aliases:
  - tCzBN-TRZ
  - 10.1360/nso/20260064
keywords:
  - tCzBN
  - 间位三嗪
  - SRCT
  - 高位三重态
  - RISC
  - PMMA
  - 浓度谱展宽
---

# 间位三嗪加快 tCzBN 的上转换并保持窄带发射

## 简介

::: wiki-intro
Si 等在tCzBN的硼间位接入三嗪受体，比较母体与tCzBN-TRZ的结构、计算激发态、溶液和薄膜光物理。晶体CIF、checkCIF报告与光物理测量分别保存。原文[^1]
:::

::: wiki-infobox
- 版本：期刊正式版[^2]
- DOI：10.1360/nso/20260064[^2]
- 原文篇幅：11 页（PDF）[^2]
:::

## 骨架与晶体

二苯基三嗪通过 C–C 键接至 tCzBN 中央 B 的间位，Friedel–Crafts 反应分离产率 45%。母体 tCzBN 在本文按同一化学骨架与同组 heptazine 工作的 tBuCzBN 对照，本文重测的母体光物理值单列。晶体的三嗪/邻近芳面相对扭转为 36.2° 与 30.9°，核心两个 B 桥连苯环间为 8.3°。晶体呈错位柱状堆积，π⋯π 接触为 3.345、3.357、3.452 Å，另有 2.895 Å CH⋯π 接触。母体与间位受体设计[^3] · Figure 1 和合成、堆积[^4] · Figure 2 单晶与晶体接触[^5] · Scheme S1[^6]

SI 的单晶表、CIF 和 checkCIF 报告均给出三斜 P−1，100(2) K 时晶胞边长 18.566(6)、19.063(6)、19.133(6) Å，α/β/γ 为 103.356(5)°/103.596(5)°/119.002(4)°，体积 5261(3) Å³，Z=4、Z′=2。CIF 的数据块 `data_zh149_sq` 在第 63–79 行列空间群和晶胞；报告第 2 页列短晶内 H⋯H 接触告警及作者答复。SI 方法写 SQUEEZE 处理无法精修的正己烷，CIF 的精修说明另用 C₇H₈ 估计溶剂空隙。晶体部分占据甲苯和无法鉴定的贡献各按原附件描述保留。单晶精修与 CCDC 2580568[^7] · Table S1 晶胞[^8] · checkCIF 数据块与晶胞[^9] · checkCIF 警示与回复[^10] · [CIF 原件](../raw/imports/papers/si-2026-tczbn-trz-crystal.cif)

## 计算与高位三重态

M062X/6-31G(d,p) 气相基态模型给出前沿轨道；激发态结合 TDA-TDDFT 与 SCS-CC2/cc-pVDZ，并用 PySOC。三嗪受体略稳定 HOMO 和 LUMO，S₁/T₁ 的差分密度仍以 MR 架为主。作者将母体 3.37 eV 的 T₂ 与 TRZ 衍生物 3.37 eV 的 T₃ 联系，在衍生物中新增一个 3.22 eV、带三嗪 LRCT 特征的 T₂。T₂–S₁ 能量间距由 0.29 缩至 0.13 eV，SOC 由 0.20 增至 0.24 cm⁻¹。该归因为量化计算与实验动力学的对应解释。计算模型与波函数归属[^5] · 高位态与溶剂响应[^11] · Figure 3 垂直态能[^12] · 计算和光谱方法[^13] · Figure S6，前沿轨道[^14]

| 发光体 | 理论 HOMO / LUMO / 差 (eV) | S₁ / T₁ / T₂ / T₃ (eV) | S₁–T₁ / T₂–S₁ (eV) | f | SOC S₁–T₁/T₂/T₃ (cm⁻¹) | S₀/S₁ RMSD (Å) |
|---|---|---|---|---:|---|---:|
| tCzBN | -6.231 / -1.055 / 5.176 | 3.08 / 2.96 / 3.37 / 3.44 | 0.12 / 0.29 | 0.95 | 0.04 / 0.20 / 0.07 | 0.07 |
| tCzBN-TRZ | -6.307 / -1.132 / 5.175 | 3.09 / 2.97 / 3.22 / 3.37 | 0.12 / 0.13 | 0.83 | 0.05 / 0.24 / 0.05 | 0.10 |

## 溶液光谱与动力学

Table 1 的甲苯浓度脚注为 10⁻⁶ M，Figure 4a/d 的谱图注明约 10⁻⁵ M；室温测吸收、发射、PLQY 与衰减，S₁/T₁ 则用 77 K 2-MeTHF 玻璃的荧光/磷光起始估计。溶液寿命采用脱气甲苯、375 nm 激发。估算的 k_RISC 从 1.59×10⁴ 增至 2.47×10⁴ s⁻¹，约增 55%，而实测低温 ΔEₛₜ 从 0.16 增至 0.18 eV。薄膜条件另列。Figure 4 甲苯与低温玻璃[^12] · Table 1 与浓度脚注[^15] · 速率推导式[^16]

| 发光体 | 吸收 / PL / FWHM (nm) | 脱气 / 空气 PLQY (%) | τp (ns) / τd (μs) | kr (10⁸ s⁻¹) / knr (10⁶ s⁻¹) | k_ISC (10⁷ s⁻¹) / k_RISC (10⁴ s⁻¹) | S₁ / T₁ / ΔEₛₜ (eV) |
|---|---|---|---|---|---|---|
| tCzBN | 467 / 482 / 23 | 93 / 72 | 5.9 / 81.1 | 1.22 / 9.19 | 3.83 / 1.59 | 2.67 / 2.51 / 0.16 |
| tCzBN-TRZ | 464 / 480 / 21 | 96 / 52 | 4.2 / 74.6 | 1.24 / 5.16 | 10.9 / 2.47 | 2.70 / 2.52 / 0.18 |

补表 S2 的溶剂系列使用 340 nm 激发。作者把衍生物的较弱溶剂化谱移 436 cm⁻¹（母体 650 cm⁻¹）与理论基态/激发态永久偶极变化关联。母体由 0.97 D 增至 3.26 D，衍生物由 1.09 D 增至 2.22 D。此处 S₁ 为主要 SRCT；新高位 T₂ 的 LRCT 特征属于不同激发态。溶剂响应与偶极矩[^11] · Table S2 溶剂系列[^17]

| 溶剂 | tCzBN PL / FWHM (nm) | tCzBN-TRZ PL / FWHM (nm) |
|---|---|---|
| 正己烷 | 473 / 18 | 474 / 18 |
| 乙醚 | 476 / 21 | 476 / 21 |
| 甲苯 | 482 / 23 | 480 / 21 |
| 二氯甲烷 | 488 / 29 | 484 / 27 |

Table S3 的变温甲苯系列显示温度降低时延迟寿命增长，图注浓度约 10⁻⁵ M、激发 375 nm。293 K 行与主表的寿命数值相同，保留两处来源和浓度表述。Figure S9 和 Table S3，变温甲苯[^18]

| 温度 (K) | tCzBN τp / τd (ns / μs) | tCzBN-TRZ τp / τd (ns / μs) |
|---:|---|---|
| 293 | 5.9 / 81.1 | 4.2 / 74.6 |
| 275 | 5.9 / 95.6 | 4.2 / 81.3 |
| 250 | 5.9 / 150.8 | 4.2 / 106.1 |
| 225 | 5.8 / 231.9 | 4.1 / 200.3 |
| 200 | 5.8 / 818.0 | 4.1 / 271.3 |

## PMMA 与纯膜

固态浓度以 Table S4 为准。tCzBN-TRZ 从 0.1 wt% PMMA 到纯膜时 FWHM 为 26→32 nm，母体为 27→93 nm。10 wt% 的氮气 PLQY 是 59% 与 35%，两种纯膜均只有 3%。1 wt% tCzBN-TRZ/PMMA 稳态与衰减按不同实验分别记录，脉冲激发 375 nm 的 τp/τd 为 4.6 ns/35.8 μs；正文说 298 K，Figure 5c 最高温曲线标 293 K。本研究报告溶液、薄膜和单晶，未提供 OLED 效率或运行寿命。浓度效应与膜动力学[^15] · Figure 5 各条件[^19] · Table S4 完整浓度系列[^20]

| 发光体 | PMMA wt% / 纯膜 | PL / FWHM (nm) | PLQY 空气 / N₂ (%) |
|---|---:|---|---|
| tCzBN | 0.1 | 478 / 27 | 57 / 61 |
| tCzBN | 1 | 487 / 35 | 70 / 76 |
| tCzBN | 10 | 507 / 51 | 32 / 35 |
| tCzBN | 30 | 512 / 50 | 6 / 7 |
| tCzBN | 纯膜 | 508 / 93 | 3 / 3 |
| tCzBN-TRZ | 0.1 | 475 / 26 | 41 / 52 |
| tCzBN-TRZ | 1 | 481 / 27 | 65 / 83 |
| tCzBN-TRZ | 10 | 488 / 30 | 45 / 59 |
| tCzBN-TRZ | 30 | 490 / 31 | 12 / 13 |
| tCzBN-TRZ | 纯膜 | 490 / 32 | 3 / 3 |

## 文献关联

- [[si-2026-hap-czbn-heptazine|同组 HAP-CzBN 前作]] 引用的合成和母体对照明确。前作接入 heptazine、比较发光单元数并测量正己烷聚集。本研究接一个间位三嗪并保留蓝色发光 S₁。[[zheng-2025-co-bczbn-dabna|Zheng 的羰基锁研究]] 提供外围含羰基改造的独立前例。两种受体前作与设计差异[^3] · Refs. 36、37[^21] · heptazine 与同骨架单元[^22] · 羰基锁与发射条件[^23]
- [[chen-2024-dtczbn-cnbt|Chen 的 D–A 与 MR 复合发色体系]]、[[jin-2024-idad-bncz|Jin 的大位阻给体]]、[[si-2025-red-dikta-imaging|Si 的红光 DiKTa]] 分别是高位态、浓度效应和外围调节的原始研究。Refs. 24、30、34[^21] · D–A/MR 复合设计[^24] · 位阻屏蔽和激发态[^25] · DiKTa 衍生物[^26]
- [[hall-2022-correlation|Hall 的电子相关计算]]、[[zou-2024-psezbn|Zou 的含硒加速 RISC]]、[[diesing-2024-rolloff|Diesing 的 OLED 滚降模型]] 分别补充计算、速率设计和器件解释的原始出处。Refs. 17、22[^21] · Ref. 39[^27] · 计算方法[^28] · 含硒发光体[^29] · 滚降指标[^30]

- [[wang-2026-ddobdikta|Wang 的 DDOBDiKTa]] 同样结合高位态 SOC 与变温实验，5 wt% 26DCzPPy 中所得活化能接近实测 ΔEₛₜ，支持直接 T₁→S₁。该薄膜路径可与本文的三嗪 T₂ 解释分别回查。tCzBN-TRZ 计算与溶液实验[^12] · DDOBDiKTa 的薄膜变温证据[^31]

::: wiki-sources
[^1]: 间位三嗪加快 tCzBN 的上转换并保持窄带发射，[原文](../raw/imports/papers/si-2026-tczbn-trz.pdf#page=1)，电子页 1。
[^2]: Changfeng Si、Zachary M. Hudson，*National Science Open* 5, 20260064（2026），2026-10-26 在线发表。主文 11 页，出版社提供 18 页 SI、4 页 checkCIF 报告及独立 CIF。[正式主文首页](../raw/imports/papers/si-2026-tczbn-trz.pdf#page=1) · [补充材料声明](../raw/imports/papers/si-2026-tczbn-trz.pdf#page=9) · [出版社 SI 原件](../raw/imports/papers/si-2026-tczbn-trz-si.pdf#page=1) · [出版社 checkCIF 原件](../raw/imports/papers/si-2026-tczbn-trz-checkcif.pdf#page=1) · [CIF 原件](../raw/imports/papers/si-2026-tczbn-trz-crystal.cif) · [出版 DOI](https://doi.org/10.1360/nso/20260064)
[^3]: 间位三嗪加快 tCzBN 的上转换并保持窄带发射，[母体与间位受体设计](../raw/imports/papers/si-2026-tczbn-trz.pdf#page=2)，电子页 2。
[^4]: 间位三嗪加快 tCzBN 的上转换并保持窄带发射，[Figure 1 和合成、堆积](../raw/imports/papers/si-2026-tczbn-trz.pdf#page=3)，电子页 3。
[^5]: 间位三嗪加快 tCzBN 的上转换并保持窄带发射，[Figure 2 单晶与晶体接触](../raw/imports/papers/si-2026-tczbn-trz.pdf#page=4)，电子页 4。
[^6]: 间位三嗪加快 tCzBN 的上转换并保持窄带发射（补充材料），[Scheme S1](../raw/imports/papers/si-2026-tczbn-trz-si.pdf#page=7)，电子页 7。
[^7]: 间位三嗪加快 tCzBN 的上转换并保持窄带发射（补充材料），[单晶精修与 CCDC 2580568](../raw/imports/papers/si-2026-tczbn-trz-si.pdf#page=3)，电子页 3。
[^8]: 间位三嗪加快 tCzBN 的上转换并保持窄带发射（补充材料），[Table S1 晶胞](../raw/imports/papers/si-2026-tczbn-trz-si.pdf#page=10)，电子页 10。
[^9]: 间位三嗪加快 tCzBN 的上转换并保持窄带发射（相关文件），[checkCIF 数据块与晶胞](../raw/imports/papers/si-2026-tczbn-trz-checkcif.pdf#page=1)，电子页 1。
[^10]: 间位三嗪加快 tCzBN 的上转换并保持窄带发射（相关文件），[checkCIF 警示与回复](../raw/imports/papers/si-2026-tczbn-trz-checkcif.pdf#page=2)，电子页 2。
[^11]: 间位三嗪加快 tCzBN 的上转换并保持窄带发射，[高位态与溶剂响应](../raw/imports/papers/si-2026-tczbn-trz.pdf#page=5)，电子页 5。
[^12]: 间位三嗪加快 tCzBN 的上转换并保持窄带发射，[Figure 3 垂直态能](../raw/imports/papers/si-2026-tczbn-trz.pdf#page=6)，电子页 6。
[^13]: 间位三嗪加快 tCzBN 的上转换并保持窄带发射（补充材料），[计算和光谱方法](../raw/imports/papers/si-2026-tczbn-trz-si.pdf#page=4)，电子页 4。
[^14]: 间位三嗪加快 tCzBN 的上转换并保持窄带发射（补充材料），[Figure S6，前沿轨道](../raw/imports/papers/si-2026-tczbn-trz-si.pdf#page=12)，电子页 12。
[^15]: 间位三嗪加快 tCzBN 的上转换并保持窄带发射，[Table 1 与浓度脚注](../raw/imports/papers/si-2026-tczbn-trz.pdf#page=7)，电子页 7。
[^16]: 间位三嗪加快 tCzBN 的上转换并保持窄带发射（补充材料），[速率推导式](../raw/imports/papers/si-2026-tczbn-trz-si.pdf#page=5)，电子页 5。
[^17]: 间位三嗪加快 tCzBN 的上转换并保持窄带发射（补充材料），[Table S2 溶剂系列](../raw/imports/papers/si-2026-tczbn-trz-si.pdf#page=14)，电子页 14。
[^18]: 间位三嗪加快 tCzBN 的上转换并保持窄带发射（补充材料），[Figure S9 和 Table S3，变温甲苯](../raw/imports/papers/si-2026-tczbn-trz-si.pdf#page=16)，电子页 16。
[^19]: 间位三嗪加快 tCzBN 的上转换并保持窄带发射，[Figure 5 各条件](../raw/imports/papers/si-2026-tczbn-trz.pdf#page=8)，电子页 8。
[^20]: 间位三嗪加快 tCzBN 的上转换并保持窄带发射（补充材料），[Table S4 完整浓度系列](../raw/imports/papers/si-2026-tczbn-trz-si.pdf#page=17)，电子页 17。
[^21]: 间位三嗪加快 tCzBN 的上转换并保持窄带发射，[Refs. 36、37](../raw/imports/papers/si-2026-tczbn-trz.pdf#page=10)，电子页 10。
[^22]: Heptazine 偶联 HAP-CzBN 系列的聚集发光与溶液加工 OLED，[heptazine 与同骨架单元](../raw/imports/papers/si-2026-hap-czbn-heptazine.pdf#page=3)，电子页 3。
[^23]: 羰基锁定的 CO-BCzBN 与 CO-DABNA 蓝光器件，[羰基锁与发射条件](../raw/imports/papers/zheng-2025-co-bczbn-dabna.pdf#page=4)，电子页 4。
[^24]: DtCzBN-CNBT1 与 DtCzBN-CNBT2 的外挂给受体设计和绿光 OLED，[D–A/MR 复合设计](../raw/imports/papers/chen-2024-dtczbn-cnbt.pdf#page=2)，电子页 2。
[^25]: IDAD-BNCz 与 TIDAD-BNCz 的高浓度器件对照，[位阻屏蔽和激发态](../raw/imports/papers/jin-2024-idad-bncz.pdf#page=2)，电子页 2。
[^26]: PhDPA-DiKTa／MeODPA-DiKTa 的红光与成像，[DiKTa 衍生物](../raw/imports/papers/si-2025-red-dikta-imaging.pdf#page=1)，电子页 1。
[^27]: 间位三嗪加快 tCzBN 的上转换并保持窄带发射，[Ref. 39](../raw/imports/papers/si-2026-tczbn-trz.pdf#page=11)，电子页 11。
[^28]: MR-TADF 激发态计算的电子相关基准，[计算方法](../raw/imports/papers/hall-2022-correlation.pdf#page=1)，电子页 1。
[^29]: PSeZBN2 的快 RISC 与高亮度器件，[含硒发光体](../raw/imports/papers/zou-2024-psezbn.pdf#page=1)，电子页 1。
[^30]: TADF 器件效率滚降的动力学指标，[滚降指标](../raw/imports/papers/diesing-2024-rolloff.pdf#page=1)，电子页 1。
[^31]: DDOBDiKTa 的对称硼–羰基骨架、快速 RISC 与蓝光 OLED，[DDOBDiKTa 的薄膜变温证据](../raw/imports/papers/wang-2026-ddobdikta.pdf#page=6)，电子页 6。
:::
