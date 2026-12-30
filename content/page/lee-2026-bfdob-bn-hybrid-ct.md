---
page_id: lee-2026-bfdob-bn-hybrid-ct.md
title: 苯并呋喃稠合位置如何改变 bfDOB-BN 的混合电荷转移
aliases:
  - bfDOB-BN1
  - bfDOB-BN2
  - bfDOB-BN3
  - 10.1002/adma.72861
keywords:
  - 苯并呋喃
  - DABNA
  - DOBNA
  - 混合电荷转移
  - SRCT
  - LRCT
  - 高位三重态
  - 深蓝 OLED
  - 3-CzPB:mCBP
---

# 苯并呋喃稠合位置如何改变 bfDOB-BN 的混合电荷转移

## 简介

::: wiki-intro
Lee 等通过苯并呋喃与DABNA／DOBNA骨架的稠合位置调节电荷转移，比较三种bfDOB-BN材料。计算态通道、薄膜动力学和双主体OLED分别按原图表阅读。原文[^1]
:::

::: wiki-infobox
- 版本：期刊正式版[^2]
- DOI：10.1002/adma.72861[^2]
- 原文篇幅：11 页（PDF）[^2]
:::

## 分子设计与计算路径

DABNA 与 DOBNA 片段稠合后，作者改变 DOBNA 单元上苯并呋喃的数目和取向。bfDOB-BN1 有一个对位取向的苯并呋喃，bfDOB-BN2 有一对位和一间位，bfDOB-BN3 有两个间位。取向按环中 O 相对 DOBNA 的 B 描述。苯并呋喃参与稠合共轭，作者借此改变骨架内电荷转移。SI 用合成顺序、NMR、HRMS 与部分分子的 COSY 辅助确认连接。在计算中，用 LC-ω*hPBE/6-31G* 取得态优化几何，用 STEOM-DLPNO-CCSD/SVP 计算态能，并用 Multiwfn 的 IFCT 给出不同 CT 组分。Figure 1、§2.1[^3] · Figure 2 与合成概述[^4] · 计算参数与补充路线区段[^5] · Table S1[^6]

| 发光体 | S₁ SRCT / LRCT (%) | S₁ / T₁ / T₂ (eV) | S₁–T₁ / S₁–T₂ (eV) | 两个 SOC 原表值 | T₁→S₁ / T₂→S₁ 模型速率 (s⁻¹) |
|---|---|---|---|---|---|
| bfDOB-BN1 | 84.62 / 15.38 | 2.917 / 2.784 / 2.830 | 0.133 / 0.087 | 0.053 / 0.138 | 10,170 / 301,000 |
| bfDOB-BN2 | 76.35 / 23.65 | 2.765 / 2.714 / 2.826 | 0.051 / -0.061 | 0.039 / 0.103 | 65,510 / 3,775,000 |
| bfDOB-BN3 | 66.75 / 33.25 | 2.685 / 2.650 / 2.759 | 0.035 / -0.074 | 0.085 / 0.104 | 460,200 / 4,455,000 |

Table S1 给出 bfDOB-BN1 的形式 T₂→S₁ 计算值 3.010×10⁵ s⁻¹，但正文根据 NTO 分布判断 T₂→T₁ 内转换竞争强，预计其高位上转换贡献受抑制。作者在 bfDOB-BN2、bfDOB-BN3 中提出热激活与高位通道可能同时发挥作用，这项归因依据计算和谱学趋势。Table S1 未标 SOC 单位，Table S5 对代表性通道的矩阵元明确使用 cm⁻¹。高位通道及 Figure 2[^4] · Table S1 全通道数值[^6] · Table S5 代表性 SOC[^7]

## 溶液和单主体薄膜

主文 Table 1 的吸收、PL 和 FWHM 为 10⁻⁵ M、298 K 甲苯结果，S₁/T₁ 从 77 K 荧光和磷光峰估计。HOMO 来自二氯甲烷 CV，LUMO 由光学带隙和 HOMO 推算。器件之前测量的瞬态寿命、PLQY 和动力学速率属于 1 wt% 发光体的单主体 3-CzPB 膜。双指数拟合用于提取寿命，SI 使用三重态非辐射速率取零的动力学模型给出 k_ISC 和 k_RISC。Figure 3 的甲苯与单主体膜[^8] · Table 1[^9] · 薄膜速率模型[^10] · Figure S29，CV[^11]

| 发光体 | 吸收 / PL / FWHM (nm) | HOMO / LUMO (eV) | S₁ / T₁ / ΔEₛₜ (eV) | τp (ns) / τd (μs) | 膜 PLQY (%) | 膜 k_ISC (10⁸ s⁻¹) / k_RISC (10⁶ s⁻¹) |
|---|---|---|---|---|---:|---|
| bfDOB-BN1 | 435 / 442 / 18 | -5.58 / -2.43 | 2.74 / 2.66 / 0.08 | 5.80 / 5.84 | 99 | 1.1 / 0.5 |
| bfDOB-BN2 | 441 / 447 / 20 | -5.59 / -2.65 | 2.76 / 2.72 / 0.04 | 5.49 / 2.28 | 99 | 1.4 / 2.1 |
| bfDOB-BN3 | 449 / 465 / 30 | -5.59 / -2.70 | 2.70 / 2.69 / 0.01 | 5.66 / 1.90 | 99 | 1.4 / 2.3 |

乙腈中 bfDOB-BN2 的 PL 为 514 nm、FWHM 96 nm，甲苯中为 447/20 nm。S2 的 10⁻⁵ M 溶剂系列如下。bfDOB-BN1 的主文 e5 记 Stokes 位移 6 nm，Table 1 给出 435→442 nm（两整数峰差 7 nm），SI 甲苯系列给出 435→443 nm，374 cm⁻¹。三项保留原条件和页位。正文 Stokes 位移[^8] · 溶剂变化与 Figure 4[^12] · 主文 Table 1[^9] · SI Table S2[^13]

| 溶剂 | bfDOB-BN1 吸收 / PL / Δν̃ (nm / nm / cm⁻¹) | bfDOB-BN2 同列 | bfDOB-BN3 同列 |
|---|---|---|---|
| 正己烷 | 432 / 435 / 165 | 438 / 442 / 176 | 448 / 450 / 124 |
| 环己烷 | 433 / 437 / 196 | 439 / 443 / 159 | 450 / 451.5 / 99 |
| 甲苯 | 435 / 443 / 374 | 441 / 447 / 304 | 449 / 465 / 791 |
| 乙醚 | 434 / 443 / 469 | 440 / 454 / 727 | 447 / 479 / 1520 |
| 四氢呋喃 | 436 / 448 / 641 | 441 / 468 / 1293 | 448 / 498 / 2266 |
| 二氯甲烷 | 437 / 457 / 986 | 439 / 492 / 2454 | 451 / 529 / 3294 |
| 乙腈 | 435 / 459 / 1202 | 440 / 514 / 3243 | 445 / 547 / 4190 |

bfDOB-BN2 的 Lippert–Mataga 曲线分为低、高极性两段，作者以此和 NTO/IFCT 结果支持混合 CT。bfDOB-BN3 在极性溶剂中红移更强，振动重组能也明显提高。SI Table S4 的偶极矩列没有印单位，保留原报数字用于比较趋势。Figure 3 的振动重组能[^8] · Figure 4 的斜率分段[^12] · Tables S3、S4[^14]

| 发光体 | 拟合斜率 / 截距 (cm⁻¹) | Table S4 偶极矩 S₀ / S₁ / 差值 | Figure 3 振动重组能 (cm⁻¹) |
|---|---|---|---:|
| bfDOB-BN1 | 单段 3138 / 190 | 4.056 / 3.718 / 0.339 | 336.3 |
| bfDOB-BN2 | 低极性段 3189 / 199；高极性段 19873 / -2412 | 4.551 / 3.971 / 0.580 | 380.7 |
| bfDOB-BN3 | 单段 12120 / 180 | 3.844 / 2.647 / 1.197 | 698.7 |

另由 1 wt% 3-CzPB 膜 210–300 K 的衰减寿命取 1/τd 作有效速率，拟合修正 Arrhenius 关系，再与量化计算比较。表中的有效重组能和有效 SOC 为模型反推参数，Figure 3 为 S₀–S₁ 模式求和，两张表中的量保留各自定义。氮气 TGA 值为 455、494、517 °C。主文同句写「保留 90%」及「失重 5%」，后者与 SI 实验定义和 Figure S32 约 95% 的标记线一致。热分析与变温讨论[^9] · SI 的 5% TGA 定义[^10] · Figure S32[^15] · 用于拟合的薄膜和温度[^16] · Table S5[^7]

| 发光体 | 修正 Arrhenius 斜率 / 截距 | λ_eff (eV) / SOC_eff (cm⁻¹) | 量化计算 Marcus λ (eV) |
|---|---|---|---:|
| bfDOB-BN1 | -1260.20 / 18.77 | 0.2486 / 0.126 | 0.159 |
| bfDOB-BN2 | -1081.22 / 19.04 | 0.2871 / 0.149 | 0.160 |
| bfDOB-BN3 | -899.97 / 18.45 | 0.2899 / 0.112 | 0.160 |

## 双主体 OLED 与光取出

三种底发射 OLED 均真空蒸镀、UV 固化环氧封装，EML 为 25 nm 的 3-CzPB:mCBP（7:3），发光体占 1 wt%。发光层之外为 ITO 50 nm / PEDOT:PSS 40 nm / TAPC 10 nm / oCBP 10 nm / EML / TSPO1 35 nm / LiF 1.5 nm / Al 200 nm。主文 Table 2 的 CIE 在 100 cd/m² 测定，EQE 两个固定工作点使用电流密度 mA/cm²。表内 CE 定义为电流效率，但表头写「Max (%)」，下面保留原表数值，单位待出版方确认。滚降值与 1−EQE(5 mA/cm²)/EQE_max 相符，表脚注的公式文字少「1−」。Figure 5，能级与架构[^9] · Table 2 与 Figure 6[^17] · 蒸镀方法与封装[^18] · Figure S33，亮度曲线[^19]

| 发光体 | EL / FWHM (nm) | CIE (x, y) | EQE 峰值 / 1 / 5 mA/cm² (%) | CE 最大值（原表标 %） | 5 mA/cm² 相对滚降 (%) |
|---|---|---|---|---:|---:|
| bfDOB-BN1 | 452 / 23 | (0.145, 0.045) | 32.8 / 29.3 / 21.7 | 16.0 | 33.8 |
| bfDOB-BN2 | 457 / 27 | (0.139, 0.065) | 37.5 / 33.5 / 27.2 | 26.1 | 27.5 |
| bfDOB-BN3 | 473 / 40 | (0.120, 0.196) | 37.1 / 31.9 / 26.0 | 50.4 | 29.9 |

bfDOB-BN2 兼有 457 nm、27 nm 带宽与 37.5% 峰值 EQE。S34 报告三个膜的水平偶极比例 85.9%、86.7%、86.0%。图注写 1 wt% 3-CzPB，图内「40:1%」与图注浓度不一致。以 bfDOB-BN2 的 86.7% 建模，实际 TSPO1 为 35 nm 时空气出光比例 38.42%，由 37.5% EQE 可反推约 98% 内量子效率；40.83% 属于模拟的 47 nm 扫厚点。S35 完成了 100 cd/m² 起始亮度的对比，bfDOB-BN1 衰减较快，bfDOB-BN2、bfDOB-BN3 较接近。图以小时为横轴，原件未给确切 LT 数值和电流数值。偶极、光学模型、寿命讨论[^17] · Figure S34，角分辨拟合[^20] · Table S6，35/47 nm 模拟[^21] · Figure S35，运行寿命曲线[^22]

## 文献关联

- [[wu-2022-donor-dikta-excited-states|Wu 的 DiKTa 外接供体研究]] 通过骨架外围取代与溶剂系列追踪 SRCT/LRCT，本工作用苯并呋喃稠合位置调同一骨架内的 CT。[[barman-2025-dbadczph|Barman 的 DBA–咔唑 MRCT]] 用刚性供受体连接调节 CT 及可及三重态。Wu Ref. 30[^23] · Barman Ref. 14[^24] · DiKTa 的外接供体结构[^25] · DiKTa 的极性效应[^26] · Barman 分子设计[^27]
- [[keruckiene-2024-dg7|Keruckiene 的三重态间隔研究]]、[[chen-2024-tazbn|Chen 的 TAzBN]] 和 [[zou-2024-psezbn|Zou 的 PSeZ-BN]] 是三条独立的上转换引文。它们对应三重态间隔、嵌入氮杂七元环、含硒 RISC 加速；各篇的器件工作点回本篇主表核对。Refs. 16、17[^24] · Ref. 32[^23] · 三重态间隔[^28] · 高位通道[^29] · 含硒核与器件指标[^30]
- [[ming-2026-bnth|Ming 的噻吩稠合研究]]、[[chen-2026-a-bfcz|Chen 的外围取代研究]] 和 [[wang-2026-bs-bond|Wang 的 B–S MR-TADF]] 均引用本研究。分别对照几何约束、侧基调高三重态、B–S 替换。Ref. 14[^31] · Ref. 6[^32] · Ref. 28[^33]

## 取代与配位的两种对照

[[wang-qad-modification|QAD 取代模拟]]关注轨道是否离开母核，[[dong-boron-ct-regulator|硼配位综述]]区分配位方式和电荷转移距离。

::: wiki-sources
[^1]: 苯并呋喃稠合位置如何改变 bfDOB-BN 的混合电荷转移，[原文](../raw/imports/papers/lee-2026-bfdob-bn-hybrid-ct.pdf#page=1)，电子页 1。
[^2]: Uisung Lee、Kyungwoo Jeong、Sunwoo Kang、Jun Yeob Lee，*Advanced Materials* 38, e72861（2026），2026-03-24 先行发表。主文为 11 页文章编号分页。出版社 SI 为 DOCX 原件，54 页 PDF 是 Word 导出的本地定位副本。[主文首页](../raw/imports/papers/lee-2026-bfdob-bn-hybrid-ct.pdf#page=1) · [出版社 SI DOCX 原件](../raw/imports/papers/lee-2026-bfdob-bn-hybrid-ct-si-original.docx) · [本地 SI PDF](../raw/imports/papers/lee-2026-bfdob-bn-hybrid-ct-si.pdf#page=1) · [出版 DOI](https://doi.org/10.1002/adma.72861)
[^3]: 苯并呋喃稠合位置如何改变 bfDOB-BN 的混合电荷转移，[Figure 1、§2.1](../raw/imports/papers/lee-2026-bfdob-bn-hybrid-ct.pdf#page=3)，电子页 3。
[^4]: 苯并呋喃稠合位置如何改变 bfDOB-BN 的混合电荷转移，[Figure 2 与合成概述](../raw/imports/papers/lee-2026-bfdob-bn-hybrid-ct.pdf#page=4)，电子页 4。
[^5]: 苯并呋喃稠合位置如何改变 bfDOB-BN 的混合电荷转移（补充材料），[计算参数与补充路线区段](../raw/imports/papers/lee-2026-bfdob-bn-hybrid-ct-si.pdf#page=10)，电子页 10。
[^6]: 苯并呋喃稠合位置如何改变 bfDOB-BN 的混合电荷转移（补充材料），[Table S1](../raw/imports/papers/lee-2026-bfdob-bn-hybrid-ct-si.pdf#page=44)，电子页 44。
[^7]: 苯并呋喃稠合位置如何改变 bfDOB-BN 的混合电荷转移（补充材料），[Table S5 代表性 SOC](../raw/imports/papers/lee-2026-bfdob-bn-hybrid-ct-si.pdf#page=47)，电子页 47。
[^8]: 苯并呋喃稠合位置如何改变 bfDOB-BN 的混合电荷转移，[Figure 3 的甲苯与单主体膜](../raw/imports/papers/lee-2026-bfdob-bn-hybrid-ct.pdf#page=5)，电子页 5。
[^9]: 苯并呋喃稠合位置如何改变 bfDOB-BN 的混合电荷转移，[Table 1](../raw/imports/papers/lee-2026-bfdob-bn-hybrid-ct.pdf#page=7)，电子页 7。
[^10]: 苯并呋喃稠合位置如何改变 bfDOB-BN 的混合电荷转移（补充材料），[薄膜速率模型](../raw/imports/papers/lee-2026-bfdob-bn-hybrid-ct-si.pdf#page=4)，电子页 4。
[^11]: 苯并呋喃稠合位置如何改变 bfDOB-BN 的混合电荷转移（补充材料），[Figure S29，CV](../raw/imports/papers/lee-2026-bfdob-bn-hybrid-ct-si.pdf#page=38)，电子页 38。
[^12]: 苯并呋喃稠合位置如何改变 bfDOB-BN 的混合电荷转移，[溶剂变化与 Figure 4](../raw/imports/papers/lee-2026-bfdob-bn-hybrid-ct.pdf#page=6)，电子页 6。
[^13]: 苯并呋喃稠合位置如何改变 bfDOB-BN 的混合电荷转移（补充材料），[SI Table S2](../raw/imports/papers/lee-2026-bfdob-bn-hybrid-ct-si.pdf#page=45)，电子页 45。
[^14]: 苯并呋喃稠合位置如何改变 bfDOB-BN 的混合电荷转移（补充材料），[Tables S3、S4](../raw/imports/papers/lee-2026-bfdob-bn-hybrid-ct-si.pdf#page=46)，电子页 46。
[^15]: 苯并呋喃稠合位置如何改变 bfDOB-BN 的混合电荷转移（补充材料），[Figure S32](../raw/imports/papers/lee-2026-bfdob-bn-hybrid-ct-si.pdf#page=40)，电子页 40。
[^16]: 苯并呋喃稠合位置如何改变 bfDOB-BN 的混合电荷转移（补充材料），[用于拟合的薄膜和温度](../raw/imports/papers/lee-2026-bfdob-bn-hybrid-ct-si.pdf#page=5)，电子页 5。
[^17]: 苯并呋喃稠合位置如何改变 bfDOB-BN 的混合电荷转移，[Table 2 与 Figure 6](../raw/imports/papers/lee-2026-bfdob-bn-hybrid-ct.pdf#page=8)，电子页 8。
[^18]: 苯并呋喃稠合位置如何改变 bfDOB-BN 的混合电荷转移（补充材料），[蒸镀方法与封装](../raw/imports/papers/lee-2026-bfdob-bn-hybrid-ct-si.pdf#page=9)，电子页 9。
[^19]: 苯并呋喃稠合位置如何改变 bfDOB-BN 的混合电荷转移（补充材料），[Figure S33，亮度曲线](../raw/imports/papers/lee-2026-bfdob-bn-hybrid-ct-si.pdf#page=41)，电子页 41。
[^20]: 苯并呋喃稠合位置如何改变 bfDOB-BN 的混合电荷转移（补充材料），[Figure S34，角分辨拟合](../raw/imports/papers/lee-2026-bfdob-bn-hybrid-ct-si.pdf#page=42)，电子页 42。
[^21]: 苯并呋喃稠合位置如何改变 bfDOB-BN 的混合电荷转移（补充材料），[Table S6，35/47 nm 模拟](../raw/imports/papers/lee-2026-bfdob-bn-hybrid-ct-si.pdf#page=48)，电子页 48。
[^22]: 苯并呋喃稠合位置如何改变 bfDOB-BN 的混合电荷转移（补充材料），[Figure S35，运行寿命曲线](../raw/imports/papers/lee-2026-bfdob-bn-hybrid-ct-si.pdf#page=43)，电子页 43。
[^23]: 苯并呋喃稠合位置如何改变 bfDOB-BN 的混合电荷转移，[Wu Ref. 30](../raw/imports/papers/lee-2026-bfdob-bn-hybrid-ct.pdf#page=10)，电子页 10。
[^24]: 苯并呋喃稠合位置如何改变 bfDOB-BN 的混合电荷转移，[Barman Ref. 14](../raw/imports/papers/lee-2026-bfdob-bn-hybrid-ct.pdf#page=9)，电子页 9。
[^25]: DiKTa 供体取代如何改变 SRCT、LRCT 和 OLED 光谱，[DiKTa 的外接供体结构](../raw/imports/papers/wu-2022-donor-dikta-excited-states.pdf#page=2)，电子页 2。
[^26]: DiKTa 供体取代如何改变 SRCT、LRCT 和 OLED 光谱，[DiKTa 的极性效应](../raw/imports/papers/wu-2022-donor-dikta-excited-states.pdf#page=5)，电子页 5。
[^27]: DBACzPh／DBADCzPh 的双主体和水平取向，[Barman 分子设计](../raw/imports/papers/barman-2025-dbadczph.pdf#page=3)，电子页 3。
[^28]: DG7 的三重态间隔、薄膜 TADF 和器件效率，[三重态间隔](../raw/imports/papers/keruckiene-2024-dg7.pdf#page=1)，电子页 1。
[^29]: TAzBN 的七元环、薄膜圆偏振与浓度对照，[高位通道](../raw/imports/papers/chen-2024-tazbn.pdf#page=3)，电子页 3。
[^30]: PSeZBN2 的快 RISC 与高亮度器件，[含硒核与器件指标](../raw/imports/papers/zou-2024-psezbn.pdf#page=1)，电子页 1。
[^31]: α-BNTh 系列的噻吩几何调节与超窄带蓝光，[Ref. 14](../raw/imports/papers/ming-2026-bnth.pdf#page=8)，电子页 8。
[^32]: A-BFCz 与 S-DBF 的非对称 π 扩展及高浓度蓝光器件，[Ref. 6](../raw/imports/papers/chen-2026-a-bfcz.pdf#page=11)，电子页 11。
[^33]: B–S 硫桥、B–O 对照与 MesO2S2-B3N 的蓝光器件，[Ref. 28](../raw/imports/papers/wang-2026-bs-bond.pdf#page=9)，电子页 9。
:::
