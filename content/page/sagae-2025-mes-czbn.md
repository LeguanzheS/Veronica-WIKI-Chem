---
page_id: sagae-2025-mes-czbn.md
title: MesCzBN 的外围位阻、水平取向与 5CzBN 超荧光器件
aliases:
  - MesCzBN
  - Sagae 2025
  - '0467'
  - 10.1039/d5tc02609a
keywords:
  - CzBN
  - 外围位阻
  - 聚集猝灭
  - 水平跃迁偶极
  - 5CzBN
  - mCBP
  - 超荧光
---

# MesCzBN 的外围位阻、水平取向与 5CzBN 超荧光器件

## 简介

::: wiki-intro
Sagae 等以同一 CzBN 骨架对照无外围大基团的 CzBN、带四个叔丁基的 tCzBN、带四个 Mes 基团的 MesCzBN。文中的 CzBN、tCzBN 对应 Fig. 1 的明确结构。Mes 基团的邻位甲基遮蔽稠合 π 平面两侧。Fig. 2a 用 CPK 模型比较表面积、长宽比和计算的跃迁偶极方向，Fig. 3a–c 用无敏化剂掺杂膜的角分辨 PL 拟合水平比例。[^1][^2][^3]
:::

::: wiki-infobox
- DOI：10.1039/d5tc02609a[^4]
- 原文篇幅：8 页（PDF）[^4]
:::

## 溶液、膜与取向

| 材料 | 甲苯 PL 峰／FWHM | 溶液 PLQY | mCBP 中 3 wt% 二元／三元膜 PLQY | 二元膜水平跃迁偶极比例 | mCBP 中 25 wt% 二元膜 FWHM |
| --- | --- | --- | --- | --- | --- |
| MesCzBN | 486／24 nm | 86% | 100%／100% | 84% | 37 nm |
| tCzBN | 484／24 nm | 100% | 100%／87% | 75% | 51 nm |
| CzBN | 474／25 nm | 84% | 100%／83% | 67% | 68 nm |

溶液为 1 × 10⁻⁵ M 甲苯。三元膜含 3 wt% 终端和 10 wt% 5CzBN。25 wt% MesCzBN 二元膜 PLQY 为 65%，文中只定量给出该样品。正文笼统描述 3–10 wt% 区间的 PLQY 约 70%，Table 1 对 3 wt% 三个二元样品明确列 100%，逐浓度曲线保留到补充资料可核时补入。膜中 Θ 为水平跃迁偶极比例，谱图拟合可用来解释取出光差异；器件出光效率百分比没有直接测得。[^5][^3]

MesCzBN 的 Table 1 溶液实验 S₁／T₁／ΔE_ST 按峰为 2.56／2.54／0.02 eV，按起始边为 2.66／2.66／0.00 eV。tCzBN 和 CzBN 的同列值及二元膜延迟寿命标作引自 Ref. 3c。3 wt% 二元膜本研究新材料 MesCzBN τ_d 为 68.0 µs，表列前作对照分别为 95.5 和 64.2 µs。计算 S₁／T₁ 用 DH-TDDFT，薄膜电离能来自 PYS，电子亲和能由电离能和光学带隙估算。T_g 和 T_m 用 DSC，T_d5 用 TGA；tCzBN、CzBN 的 T_g 表列 n.d.。[^2][^5][^6]

## 5CzBN 超荧光器件

Table 2 的 OLED 层序为 ITO（65 nm）／聚合物缓冲层（20 nm）／TAPC（20 nm）／TCTA（10 nm）／mCBP 加 10 wt% 5CzBN 与 3 wt% 终端（20 nm）／TmPyPB（50 nm）／LiF（1 nm）／Al（100 nm）。开启电压按 1 cd/m²，色坐标按 100 cd/m²。每一效率格按功率效率（lm/W）／电流效率（cd/A）／EQE（%）排列。[^3][^7]

| 终端 | 开启电压 | 最大 PE／CE／EQE | 100 cd/m² | 1000 cd/m² | EL 峰／FWHM | CIE (x,y) |
| --- | ---: | --- | --- | --- | --- | --- |
| MesCzBN | 3.20 V | 75.4／80.0／38.6 | 62.4／76.0／36.6 | 40.9／58.0／28.0 | 494／28 nm | (0.09, 0.49) |
| tCzBN | 3.23 V | 62.6／63.7／33.5 | 41.9／52.3／27.5 | 18.5／28.5／15.0 | 491／26 nm | (0.09, 0.43) |
| CzBN | 3.20 V | 55.6／57.3／25.8 | 41.6／51.3／23.1 | 22.5／33.4／15.0 | 486／46 nm | (0.14, 0.45) |

§2.4 转述传统直接 TADF 器件的最大 EQE 范围为 23.9–32.7%，逐材料分配须查 Table S3。仅 5CzBN 的独立器件对照 EL 为 483 nm／70 nm，最大 EQE 26.9%。作者把三元器件的差异主要归因于更高水平偶极比例，并讨论 TCTA 与 MesCzBN 的电离能匹配对电荷平衡的可能作用。Fig. 3d–f 只支持光谱重叠。[^3][^7]

## 相关研究

- [[jiang-2022-bncp|BN-CP1 的位阻屏蔽与浓度序列]] 是本文 Ref. 4。其 DMIC-TRZ 直接器件与这里的 mCBP 光激发膜及 5CzBN 器件配方分别查阅。[^1][^6]
- [[wang-2023-bnb-prime|BNB′-1 的外部有机硼及两种器件工艺]] 是本文 Ref. 6，涉及另一种 dimesitylborane 修饰和 4CzIPN 敏化。[[qu-2022-spiro-sfbn|SFBn 的螺环位阻加固]] 可对照不同立体屏蔽手段。[^1][^6]
- Ref. 3c 是 Tsagaantsooj 等在 CzBN 骨架上的有机激光研究。[Wiley 原文](https://doi.org/10.1002/anie.202504652)。[^6]

## 转引能级与寿命的原始页

本页Table 1标注Ref.3c的CzBN／tCzBN能级和3 wt% mCBP延迟寿命，可进入 [[tsagaantsooj-2025-czbn-lasing|Tsagaantsooj原始研究]] 的SI Fig.S1与Table S1核对。前作的光泵ASE／DFB与本页MesCzBN的OLED属于各自实验，按 [[organic-laser-evidence|光学增益专题]] 及各论文配方分别查阅。[本页Table 1](../raw/imports/papers/sagae-2025-mes-czbn.pdf#page=4) · [前作SI Table S1](../raw/imports/papers/tsagaantsooj-2025-czbn-lasing-si.pdf#page=13)

::: wiki-sources
[^1]: Yuki Sagae 等，*J. Mater. Chem. C* 13（2025），19196–19203。[RSC 正式版](https://doi.org/10.1039/d5tc02609a) · [电子页 1，题录](../raw/imports/papers/sagae-2025-mes-czbn.pdf#page=1) · [电子页 2，Fig. 1 和前作](../raw/imports/papers/sagae-2025-mes-czbn.pdf#page=2)。官方页面列有 SI，本次未取得 PDF 原件。各浓度的补充曲线与 Table S3 逐项器件数据留空。
[^2]: 同文，[电子页 3，Fig. 2、计算及制备概述](../raw/imports/papers/sagae-2025-mes-czbn.pdf#page=3)。
[^3]: 同文，[电子页 5，Fig. 3 角分辨 PL、对照器件、层序续录](../raw/imports/papers/sagae-2025-mes-czbn.pdf#page=5)。
[^4]: [原文电子页 1](../raw/imports/papers/sagae-2025-mes-czbn.pdf#page=1) · [DOI](https://doi.org/10.1039/d5tc02609a)
[^5]: 同文，[电子页 4，Table 1、表注及 §2.3](../raw/imports/papers/sagae-2025-mes-czbn.pdf#page=4)。
[^6]: 同文，[电子页 7，Refs. 3c、4、6、8](../raw/imports/papers/sagae-2025-mes-czbn.pdf#page=7) · [电子页 8，Ref. 16](../raw/imports/papers/sagae-2025-mes-czbn.pdf#page=8)。
[^7]: 同文，[电子页 6，Fig. 4 与 Table 2](../raw/imports/papers/sagae-2025-mes-czbn.pdf#page=6)。
:::
