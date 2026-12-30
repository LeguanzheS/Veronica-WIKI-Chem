---
page_id: tang-2024-czbnph-lasing.md
title: 刚性 CzBNPh 的光泵激光与 OLED 稳定性
aliases:
  - CzBNPh（Tang 2024）
  - Xun Tang 2024
  - '0148'
  - 10.1002/anie.202315210
keywords:
  - CzBN
  - 稠合咔唑
  - ASE
  - DFB
  - 瞬态吸收
  - HDT-1
  - 三重态清除
  - OLED寿命
---

# 刚性 CzBNPh 的光泵激光与 OLED 稳定性

## 简介

::: wiki-intro
Tang 等比较 DABNA-2 与在 CzBN 骨架的同一个稠合咔唑单元引入两个苯基的 CzBNPh。DFT／TD-DFT 中，DABNA-2 和 CzBNPh 的 S₀ 到 S₁ 构型 RMSD 分别为 0.00383、0.00156，振子强度分别为 0.41、0.42。原文将较低结构变化与 CzBNPh 的刚性联系起来。[[tsagaantsooj-2025-czbn-lasing|Tsagaantsooj等的 CzBN-Ph]] 有四个外围苯基，结构分见两篇 Fig. 1。[^1][^2]
:::

::: wiki-infobox
- DOI：10.1002/anie.202315210[^3]
- 原文篇幅：10 页（PDF）[^3]
:::

## 溶液和掺杂膜

| 样品 | 1 × 10⁻⁴ M 甲苯 PL 峰／FWHM／Φ_Ar | ΔE_ST | 甲苯 τ_p／k_r／k_RISC | mCBP／1 wt% PL 峰／FWHM／Φ_Ar | 膜 k_RISC |
| --- | --- | ---: | --- | --- | ---: |
| DABNA-2 | 464 nm／24 nm／84% | 0.15 eV | 4.8 ns／1.75 × 10⁸ s⁻¹／0.88 × 10⁴ s⁻¹ | 471 nm／29.6 nm／88% | 0.72 × 10⁴ s⁻¹ |
| CzBNPh | 484 nm／24 nm／96% | 0.14 eV | 5.0 ns／1.90 × 10⁸ s⁻¹／1.19 × 10⁴ s⁻¹ | 490 nm／30.2 nm／99% | 2.20 × 10⁴ s⁻¹ |

电子页 3 正文将 CzBNPh 的 490 nm 和 24 nm 并列，Table 1 分别给出溶液 484／24 和 mCBP 膜 490／30.2。膜的 τ_p 在 50 ns 窗口测得 6.0 ns 和 6.7 ns；膜 k_r 表头印 ×10⁷ s⁻¹，表列 1.47、1.48，而同页正文给两者约 1.5 × 10⁸ s⁻¹。对应报告分别可查。[^1][^4]

## 光泵 ASE 与分布反馈激光

在石英上的 200 nm mCBP 掺杂膜中，337 nm 条形光泵给出 1 wt% DABNA-2 的 ASE 阈值 6.6 μJ/cm² 和峰 486 nm，1 wt% CzBNPh 为 7.2 μJ/cm² 和 508 nm。约 29.8 μJ/cm² 时，Fig. 3e 的 CzBNPh 相对输出衰减较缓。ASE 峰和阈值来自边缘发光。[^4][^5]

| 1 wt% CzBNPh／mCBP 二阶 DFB 光栅周期 | 光泵激光波长 | 阈值 |
| ---: | ---: | ---: |
| 300 nm | 505.5 nm | 主文未单列 |
| 310 nm | 519.6 nm | 0.68 μJ/cm² |
| 315 nm | 526.2 nm | 主文未单列 |

DFB 光腔内输出带宽降至 0.24 nm。光阈值以下的衰减约 6.0 ns；过阈值后可分辨约 0.03 ns 的快速通道，作者将其归于受激发射，变化幅度受仪器时间分辨率限制。Fig. 4f 的 99.1% 是激光束线偏振度。Fig. 4e 是荧光识别卡上光斑的展示。[^5][^6]

CzBNPh 脱氧甲苯瞬态吸收中，按 550–1250 nm 积分，短寿命单重态和较长寿命三重态分量分别为 6.56 和 651.5 ns。490–525 nm 的激光相关发射窗与两类 ESA 的主谱带分离，仍有较弱三重态吸收尾。1 wt% CzBNPh／mCBP 的长脉冲 PL 在 10 μs 内未见显著下降，100 μs 至 2.5 ms 的高泵浦下正文报告约 3% 下降，并讨论 STA 和光分解两种可能。BSBCz 主体用于清除终端三重态，属于另一种光激发膜或电激发器件。[^6][^7]

## OLED 电致发光

| 器件 | EML 配方 | EL 带宽 | 峰值或报告 EQE | LT80 及初始亮度 |
| --- | --- | ---: | ---: | --- |
| D1 | mCBP／1 wt% DABNA-2 | 28.4 nm | 6.2% | 0.24 h，500 cd/m² |
| D2 | mCBP／1 wt% CzBNPh | 28.3 nm | 7.9% | 13.5 h，1000 cd/m² |
| D3 | mCBP／20 wt% HDT-1／1 wt% CzBNPh | 30.7 nm | 接近 20% | 120.0 h，1000 cd/m² |

D3 的 EL 峰为 490 nm。Fig. 6a 的公共电极与传输层依次是 ITO／HAT-CN／Tris-PCz／mCBP／EML／SF₃-TRZ／30 wt% Liq:SF₃-TRZ／Liq/Al。D1 与 D2 的初始亮度不一致，寿命倍数只能连同两个测试亮度解读。另用 BSBCz 替换 EML 主体，直接电激发下 1 wt% CzBNPh 的报告 EQE 为 3.8%，在 0.01–100 mA/cm² 未见效率滚降。DABNA-2 的对应报告 EQE 为 3.1%。器件电致发光与文中光泵 DFB 分属不同测试。[^7][^8]

## 相关研究

- [[hatakeyama-2016|Hatakeyama 等的 DABNA 多重共振材料]] 是 Ref. 45，可回看 DABNA-2 的分子结构和直接 OLED 档位。[[zhang-2019-green|Zhang 等的双咔唑稠合框架及外围取代]] 是 Ref. 46。[^2]
- [[tsagaantsooj-2025-czbn-lasing|CzBN 的叔丁基、苯基外围对照]] 引用了本文。对照两文的分子结构与膜条件，再阅读 ASE 和 DFB 阈值。
- Ref. 51 的 [Chan 等原文](https://doi.org/10.1038/s41566-020-00745-z) 报告 HDT-1 敏化的深蓝串叠器件，本研究在 CzBNPh 单元中用 HDT-1 作辅助发射体。[^2]

## 光学增益专题入口

按泵浦方式、主体、掺量和实际测试条件进入 [[organic-laser-evidence|光泵ASE与DFB激光证据]]。ASE阈值、带谐振反馈的DFB阈值、出束偏振和OLED结果分别阅读。

## 跨文献研究问题

以下专题包含待验证的研究假设，不能视为本文已经证明的结论：

- [[triplet-fate-crossover|三重态该回收还是清除：是否存在随驱动窗口改变的最优去向？]]

::: wiki-sources
[^1]: Xun Tang 等，*Angew. Chem. Int. Ed.* 63（2024），e202315210。[Wiley 正式版](https://doi.org/10.1002/anie.202315210) · [电子页 1，题录](../raw/imports/papers/tang-2024-czbnph-lasing.pdf#page=1) · [电子页 2，设计方法](../raw/imports/papers/tang-2024-czbnph-lasing.pdf#page=2) · [电子页 3，Fig. 1](../raw/imports/papers/tang-2024-czbnph-lasing.pdf#page=3)。在线首发为 2023 年 11 月，正式卷年为 2024 年。本次未取得补充文件 PDF 原件，正文转述数据沿主文页定位。
[^2]: 同文，[电子页 10，Refs. 45、46、51](../raw/imports/papers/tang-2024-czbnph-lasing.pdf#page=10)。
[^3]: [原文电子页 1](../raw/imports/papers/tang-2024-czbnph-lasing.pdf#page=1) · [DOI](https://doi.org/10.1002/anie.202315210)
[^4]: 同文，[电子页 4，Table 1、Fig. 2 和 ASE 阈值](../raw/imports/papers/tang-2024-czbnph-lasing.pdf#page=4)。
[^5]: 同文，[电子页 5，Fig. 3、ASE稳定性、DFB阈值与瞬态通道](../raw/imports/papers/tang-2024-czbnph-lasing.pdf#page=5)。
[^6]: 同文，[电子页 6，Fig. 4、DFB谱及TA寿命正文](../raw/imports/papers/tang-2024-czbnph-lasing.pdf#page=6)。
[^7]: 同文，[电子页 7，Fig. 5、长脉冲PL及直接器件](../raw/imports/papers/tang-2024-czbnph-lasing.pdf#page=7)。
[^8]: 同文，[电子页 8，Figs. 6–7，器件架构、EQE、LT80](../raw/imports/papers/tang-2024-czbnph-lasing.pdf#page=8)。
:::
