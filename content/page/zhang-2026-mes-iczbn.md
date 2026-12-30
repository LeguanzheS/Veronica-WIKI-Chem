---
page_id: zhang-2026-mes-iczbn.md
title: Mes-ICzBN 的吲哚咔唑异构侧翼与磷光敏化绿色 OLED
aliases:
  - Qiang Zhang
  - Mes-DtCzBN
  - Mes-b-ICzBN
  - Mes-c-ICzBN
  - e76228
keywords:
  - 吲哚咔唑
  - 外围位阻
  - MR-TADF
  - 磷光敏化
  - 绿色窄带
  - OLEDoS
---

# Mes-ICzBN 的吲哚咔唑异构侧翼与磷光敏化绿色 OLED

## 简介

::: wiki-intro
Qiang Zhang 等，*Small*（2026），e76228。原题为 *High-Performance Narrowband Green OLEDs Enabled by Indolocarbazole Isomer Engineering and Steric Shielding*。[DOI](https://doi.org/10.1002/smll.76228) · 原件首页[^1]。Mes-DtCzBN 是论文内参考。以两种 ICz 异构侧翼替代其一侧咔唑后，稀甲苯 PL 从 486 nm 移至 519 和 516 nm，3 wt% mCBP 二元膜中反向系间窜越反而约慢一数量级。用相同的 mCBP 辅以 30 wt% Ir(ppy)₃ 磷光敏化，b、c 两组最佳底发射 EQE 分别为 33.3% 和 30.6%，前者峰值高，后者在 1,000 cd/m² 时保留较多效率。
:::

::: wiki-infobox
- DOI：10.1002/smll.76228[^2]
- 原文篇幅：10 页（PDF）[^2]
:::

## 分子结构、计算与热性质

Mes-DtCzBN 含两侧 3,6-二均三甲苯基咔唑片段。b/c 材料在一侧分别用 5-phenyl-5,11-dihydroindolo[3,2-b]carbazole 和 5-phenyl-5,8-dihydroindolo[2,3-c]carbazole 扩展共轭，另一侧保留外围 Mes。TGA 5% 失重温度依次为 449、499、474 °C。DSC 只在参考体观察到约 211 °C 的玻璃化转变，b/c 测至 300 °C 未观察到。主文 §2.1[^3] · Figure 1 与 Figure 2[^4]。

计算 S₁/T₁（eV）依次为 2.71/2.34、2.48/1.98、2.49/1.99，直接比较时注明计算相对能级。S₁–T₁ SOC 分别为 0.014/0.057/0.107 cm⁻¹，尽管计算耦合增大，b/c 膜动力学的 k_RISC 仍下降。作者将较大的能隙和低位三线态的 ICz 局域化纳入解释。正文转述的片段 2 贡献、重组能及 RMSD 沿用主文定位。计算及归因[^5]。

## 溶液与二元薄膜

| 发光体 | 稀甲苯 PL / FWHM（nm） | S₁ / T₁ / 差（eV） | 3 wt% mCBP 膜 PL / FWHM（nm） | 膜 τp / τd（ns / µs） | 膜 k_RISC（s⁻¹） |
| --- | --- | --- | --- | --- | --- | 
| Mes-DtCzBN | 486 / 23 | 2.44 / 2.32 / 0.12 | 488 / 24 | 6.71 / 65.3 | 1.80 × 10⁴ |
| Mes-b-ICzBN | 519 / 24 | 2.27 / 2.04 / 0.23 | 528 / 24 | 5.54 / 690.5 | 1.63 × 10³ |
| Mes-c-ICzBN | 516 / 25 | 2.28 / 2.05 / 0.23 | 524 / 27 | 6.70 / 638.8 | 1.77 × 10³ |

稀甲苯为 1×10⁻⁵ M，室温荧光起始与 77 K 冻结甲苯磷光起始用于差值。光学能隙从吸收边求出，HOMO 来自 CV，LUMO 由能隙相加。主文只将三种二元膜 PLQY 概述为约 90%。Figure 3d 对 b/c 的图标写 690/638 µs，表中较精确的 690.5/638.8 µs 取自紧随其后的正文。取向比例 88.5%、92.0%、91.5% 来自 §2.4 对 Figure S26 的转述，主文未在该段重述取向测试的样品掺量。Table 1、Figure 3[^6] · 薄膜光物理与取向[^7]。

## 底发射器件

共用层序 ITO/HATCN(10)/TAPC(40)/TCTA(10)/EML(20)/PPF(10)/TmPyPB(35)/LiF(0.5)/Al(100)，厚度为 nm。直接系列的 mCBP 中含 1、3 或 5 wt% 终端，b/c 正文只给峰值 EQE 约 19% 及 1→5 wt% 红移约 4 nm 和 FWHM <30 nm 的总括值。参考体直接 EQE 峰值 29.2%，主文未把峰值分配给具体掺量。下表单列随后相同层序的 30 wt% Ir(ppy)₃ 三元器件。薄膜中敏化延迟寿命的“数百到数十 µs”是正文范围，逐配方值未见主文。器件结构与敏化方法[^7] · Table 2[^8]。

| 终端和掺量 | EL / FWHM（nm） | EQE 峰值 / 100 / 1000 cd/m²（%） | CIE (x, y) |
| --- | --- | --- | --- |
| b / 1 wt% | 526 / 26 | 26.1 / 22.0 / 13.1 | (0.25, 0.69) |
| b / 3 wt% | 528 / 26 | 30.4 / 21.5 / 10.7 | (0.25, 0.70) |
| b / 5 wt% | 529 / 26 | 33.3 / 24.3 / 10.8 | (0.25, 0.70) |
| c / 1 wt% | 520 / 29 | 27.1 / 23.6 / 17.3 | (0.25, 0.68) |
| c / 3 wt% | 522 / 27 | 30.6 / 26.3 / 17.8 | (0.22, 0.71) |
| c / 5 wt% | 523 / 27 | 27.3 / 23.5 / 13.4 | (0.23, 0.70) |

## 硅基顶发射

Mes-c-ICzBN 还用于硅基 OLEDoS，顶电极采用 1 nm Cs₂CO₃ 和 15 nm Ag，前接 5 nm Bphen 电子注入层。Figure 5 展示纳入自制背板的字符光斑与约五倍投影图样，主文的图样用作集成和点亮证据。表 2 的底发射数据仍按其原器件归属。顶发射器件与样机[^9] · Figure 5[^8]。

## 相关论文

- [[li-2025-dbn-amicz-bmicz|DBN-amICz / DBN-bmICz]] 和 [[hu-2025-acz-bn|ACzBN]] 分别提供 ICz 取向异构和其他扩展共轭路径，两篇均为直接引文。
- [[wu-2021-host-guest|MR 发光体的主客体相互作用]] 是作者解释薄膜光谱变化所引的机制背景。[[jiang-2022-bncp|BN-CP]] 提供抗猝灭路线背景。
- [[sagae-2025-mes-czbn|MesCzBN]] 名称相近，查结构图再对照 Mes 位阻与取向。[[yang-2026-bntph-borylation|BNTPh 的分步硼化系列]] 则提供不同 ICz 母核中的窄带调色对照。

::: wiki-sources
[^1]: Mes-ICzBN 的吲哚咔唑异构侧翼与磷光敏化绿色 OLED，[原件首页](../raw/imports/papers/zhang-2026-mes-iczbn.pdf#page=1)，电子页 1。
[^2]: 本次读到本地 10 页主文。主文列出原始补充文件，但尚未取得和核验附件，S 表及 S 图仅记录主文直接转述的值。[参考文献与补充文件说明](../raw/imports/papers/zhang-2026-mes-iczbn.pdf#page=10)。 [原文电子页 1](../raw/imports/papers/zhang-2026-mes-iczbn.pdf#page=1) · [DOI](https://doi.org/10.1002/smll.76228)
[^3]: Mes-ICzBN 的吲哚咔唑异构侧翼与磷光敏化绿色 OLED，[主文 §2.1](../raw/imports/papers/zhang-2026-mes-iczbn.pdf#page=2)，电子页 2。
[^4]: Mes-ICzBN 的吲哚咔唑异构侧翼与磷光敏化绿色 OLED，[Figure 1 与 Figure 2](../raw/imports/papers/zhang-2026-mes-iczbn.pdf#page=3)，电子页 3。
[^5]: Mes-ICzBN 的吲哚咔唑异构侧翼与磷光敏化绿色 OLED，[计算及归因](../raw/imports/papers/zhang-2026-mes-iczbn.pdf#page=4)，电子页 4。
[^6]: Mes-ICzBN 的吲哚咔唑异构侧翼与磷光敏化绿色 OLED，[Table 1、Figure 3](../raw/imports/papers/zhang-2026-mes-iczbn.pdf#page=5)，电子页 5。
[^7]: Mes-ICzBN 的吲哚咔唑异构侧翼与磷光敏化绿色 OLED，[薄膜光物理与取向](../raw/imports/papers/zhang-2026-mes-iczbn.pdf#page=6)，电子页 6。
[^8]: Mes-ICzBN 的吲哚咔唑异构侧翼与磷光敏化绿色 OLED，[Table 2](../raw/imports/papers/zhang-2026-mes-iczbn.pdf#page=8)，电子页 8。
[^9]: Mes-ICzBN 的吲哚咔唑异构侧翼与磷光敏化绿色 OLED，[顶发射器件与样机](../raw/imports/papers/zhang-2026-mes-iczbn.pdf#page=7)，电子页 7。
:::
