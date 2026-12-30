---
page_id: bickerdike-2026-dabna2-triplet-scavenging.md
title: DABNA-2 微 OLED 的三重态清除与电泵阈值模型
aliases:
  - DABNA-2（Bickerdike 2026微OLED）
  - BSBCz（Bickerdike 2026）
  - Adam Bickerdike 2026
  - '1288'
  - 10.1002/adom.202501796
keywords:
  - 微OLED
  - BSBCz
  - 三重态清除
  - 电致发光
  - RISC
  - 漂移–扩散
  - 阈值模型
---

# DABNA-2 微 OLED 的三重态清除与电泵阈值模型

## 简介

::: wiki-intro
Bickerdike 等比较配有 1 wt% DABNA-2 的 mCBP、1 wt% DABNA-2 的 BSBCz 和 BSBCz 纯膜三种微 OLED。实件像素约 100 × 250 μm，发光层为 75 nm；实验测量的是稳态及高电流短脉冲电致发光，作者未观察到电泵激光。较低阈值来自随后把 EML 增为 150 nm、加入反馈腔后所作的模拟。[^1][^2][^3]
:::

::: wiki-infobox
- DOI：10.1002/adom.202501796[^4]
- 原文篇幅：14 页（PDF）[^4]
:::

DABNA-2 和 BSBCz 身份以 Fig. 1b 结构图、Ref. 13 的原始 DABNA-2 和 Ref. 17 对 BSBCz 的双苯乙烯基联苯名称为据。电子页 2 对两者分别写了带羰基的二酮名称和螺二芴名称，与 Fig. 1b 各自的含硼稠环和双苯乙烯基联苯结构不符。Fig. 1a 的 Au／Al 厚度标为 100／150 nm，§8.1 的制备正文给 80／100 nm。两处样品描述随原页保留。[^1][^5][^6]

## 实测器件

三种设备使用 ITO、PEDOT:PSS、mCP、选择其一的发光层、TPBi 与 Cs₂CO₃/Al。Fig. 1b 和正文给出三种 EL FWHM 为 28、29、75 nm。Fig. 1c 能级示意将 BSBCz 的低位 T₁ 用于接受 DABNA-2 的三重态。短脉冲下主要观察到瞬时荧光，主文转述 Fig. S9 未见延迟分量。[^1][^2]

| 75 nm EML | 稳态最大 EQE 及电流密度 | 直流较高电流档 EQE | 10 V 直流辐亮度 | 100 V／100 ns 脉冲最大 J | 同一脉冲峰值辐亮度 |
| --- | --- | --- | ---: | ---: | ---: |
| mCBP／1 wt% DABNA-2 | 12%，0.001 A/cm² | 1.5%，0.4 A/cm² | 77 W·m⁻²·sr⁻¹ | 2.40 kA/cm² | 8.9 kW·m⁻²·sr⁻¹ |
| BSBCz／1 wt% DABNA-2 | 3.5%，0.005 A/cm² | >2%，1 A/cm² | 167 W·m⁻²·sr⁻¹ | 2.55 kA/cm² | 24.2 kW·m⁻²·sr⁻¹ |
| BSBCz 纯膜 | 2.5%，0.01 A/cm² | 1.8%，1 A/cm² | 122 W·m⁻²·sr⁻¹ | 2.402 kA/cm² | 23.1 kW·m⁻²·sr⁻¹ |

脉冲下 BSBCz／1 wt% DABNA-2 在 2.55 kA/cm² 得 EQE 0.24%，纯 BSBCz 在约 2.4 kA/cm² 得 0.237%。mCBP 组在正文用相对效率倍数比较，此处保留曲线入口。辐亮度按辐射单位记录。[^7][^2]

## 电泵模型

模型拟合稳态和脉冲结果，包含载流子漂移–扩散及激子损失。激光测试情景在模型中设 EML 150 nm、Q = 3750 和 100 ns 脉冲，腔光子寿命约 2 ps，光学限制因子约 0.51。Fig. 6 的阈值取积分光子密度–电流密度曲线出现超线性增长的转折。[^7][^3]

| 模型 EML | 模型电泵阈值 | 高电流模型峰值净增益 | J=2J_th 时模型正净增益持续时间 |
| --- | ---: | --- | ---: |
| mCBP／1 wt% DABNA-2 | 8.56 kA/cm² | 13.4 cm⁻¹，19.2 kA/cm² | 1.8 ns |
| BSBCz／1 wt% DABNA-2 | 4.32 kA/cm² | 18.8 cm⁻¹，18.46 kA/cm² | 27.5 ns |
| BSBCz 纯膜 | 0.762 kA/cm² | 34.85 cm⁻¹，12.8 kA/cm² | 77 ns |

0.762 kA/cm² 来自本研究模拟；正文另引用前工作的纯 BSBCz DFB 约 0.6 kA/cm² 作为对照。电子页 2 的约 4 kA m⁻² 与 Fig. 6 正文的 4.32 kA cm⁻² 面积单位不同，模型数值表以上图为据。Fig. 2b 的光学模式图注写纯 BSBCz，电子页 4 正文写 BSBCz／1 wt% DABNA-2，该标注异文随原页保留。[^1][^7][^3][^8]

在 J=2J_th 的模型中，mCBP 和 BSBCz 掺杂组的峰值三重态密度约为 1.65 × 10²⁰ 和 1.4 × 10¹⁹ cm⁻³，BSBCz 组由模型分配给三重态清除的比例在 2.5–30 ns 内平均为 15.6%。将 k_RISC 提高到 10⁸ s⁻¹ 的模型，给 mCBP 和 BSBCz 两个掺杂组的阈值分别降至 6.65 和 3.68 kA/cm²。Fig. 10 图例与图注以 10⁵ s⁻¹ 为低端，前页正文写 10⁴ s⁻¹。按 §6 对 Fig. S8 的转述，在 10⁵→10⁸ s⁻¹、J=2J_th 下，正净增益持续时间分别为 4.35→7.55 ns 和 26.8→超过 100 ns。上述数值指模拟条件。[^8][^9][^5]

## 相关研究

- [[hatakeyama-2016|DABNA-2 的原始结构与直接 OLED]] 是 Ref. 13，用于核对 B/N 分子身份。[^1][^6]
- [[tang-2024-czbnph-lasing|CzBNPh 及 BSBCz 主体的前作]] 是 Ref. 19。Tang 的 BSBCz 主体器件和 mCBP 光泵 DFB 为两组结果，本篇继续用微 OLED 表征及数值模型考查三重态清除。[^1][^7][^6]
- [[luo-2024-risc-review|MR-TADF 的 RISC 设计策略综述]] 是 Ref. 14，便于对照假设速率扫描和材料实测速率。[^9][^6]

## 光学增益专题入口

[[organic-laser-evidence|光学增益与阈值专题]] 连接本研究与光泵ASE、DFB原始研究。实测光谱／器件与电泵阈值模型按原实验和模拟设置分别阅读。

## 已补齐的RISC和增益参考文献

Ref.29对应 [[song-2024-icz-bncz-rolloff|ICz位点和滚降]] 的原始器件研究，Ref.10对应 [[yan-2022-tadf-gain-review|TADF光学增益综述]]。前者的薄膜与器件实测可回查原页，后者为二手导航，均与本页电泵模型条件区分。

## 跨文献研究问题

以下专题包含待验证的研究假设，不能视为本文已经证明的结论：

- [[triplet-fate-crossover|三重态该回收还是清除：是否存在随驱动窗口改变的最优去向？]]

::: wiki-sources
[^1]: Adam Bickerdike 等，*Advanced Optical Materials* 14（2026），e01796。[Wiley 正式版](https://doi.org/10.1002/adom.202501796) · [电子页 1，题录](../raw/imports/papers/bickerdike-2026-dabna2-triplet-scavenging.pdf#page=1) · [电子页 2，引言、制备描述](../raw/imports/papers/bickerdike-2026-dabna2-triplet-scavenging.pdf#page=2) · [电子页 3，Figs. 1–2](../raw/imports/papers/bickerdike-2026-dabna2-triplet-scavenging.pdf#page=3)。本次未取得补充 PDF 原件，正文转述沿主文页定位。
[^2]: 同文，[电子页 5，脉冲 J 与辐亮度正文](../raw/imports/papers/bickerdike-2026-dabna2-triplet-scavenging.pdf#page=5) · [电子页 6，Figs. 4–5、脉冲EQE和实测结果界限](../raw/imports/papers/bickerdike-2026-dabna2-triplet-scavenging.pdf#page=6)。
[^3]: 同文，[电子页 7，Fig. 6、模型阈值及净增益](../raw/imports/papers/bickerdike-2026-dabna2-triplet-scavenging.pdf#page=7)。
[^4]: [原文电子页 1](../raw/imports/papers/bickerdike-2026-dabna2-triplet-scavenging.pdf#page=1) · [DOI](https://doi.org/10.1002/adom.202501796)
[^5]: 同文，[电子页 11，Fig. 10、结论与制备参数](../raw/imports/papers/bickerdike-2026-dabna2-triplet-scavenging.pdf#page=11)。
[^6]: 同文，[电子页 12，Refs. 13–18](../raw/imports/papers/bickerdike-2026-dabna2-triplet-scavenging.pdf#page=12) · [电子页 13，Ref. 19](../raw/imports/papers/bickerdike-2026-dabna2-triplet-scavenging.pdf#page=13) · [电子页 14，官方补充附件线索](../raw/imports/papers/bickerdike-2026-dabna2-triplet-scavenging.pdf#page=14)。
[^7]: 同文，[电子页 4，稳态读数和模式计算](../raw/imports/papers/bickerdike-2026-dabna2-triplet-scavenging.pdf#page=4) · [电子页 5，Fig. 3](../raw/imports/papers/bickerdike-2026-dabna2-triplet-scavenging.pdf#page=5)。
[^8]: 同文，[电子页 8，Fig. 7、激子密度](../raw/imports/papers/bickerdike-2026-dabna2-triplet-scavenging.pdf#page=8) · [电子页 9，Fig. 8、清除通道及正净增益](../raw/imports/papers/bickerdike-2026-dabna2-triplet-scavenging.pdf#page=9)。
[^9]: 同文，[电子页 10，Fig. 9和RISC扫描正文](../raw/imports/papers/bickerdike-2026-dabna2-triplet-scavenging.pdf#page=10)。
:::
