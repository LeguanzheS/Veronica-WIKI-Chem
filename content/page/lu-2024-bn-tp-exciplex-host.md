---
page_id: lu-2024-bn-tp-exciplex-host.md
title: BPhCz 双组分激基复合物主体与绿光 BN-TP
aliases:
  - Xueying Lu 2024
  - BPhCz
  - SFX-PIM-TRZ
  - DSFX-PIM-TRZ
  - BN-TP exciplex
keywords:
  - 绿色 OLED
  - 激基复合物主体
  - BN-TP
  - 双极输运
  - BPhCz
  - 效率滚降
---

# BPhCz 双组分激基复合物主体与绿光 BN-TP

## 简介

::: wiki-intro
BPhCz 是空穴传输给体，SFX-PIM-TRZ 与 DSFX-PIM-TRZ 是电子受体。两组 2:1 双组分主体均掺 3 wt% BN-TP 制作绿光 OLED，器件 6 和 10 的 EL 同为 532 nm，峰值 EQE 为 35.7% 和 35.5%，1,000 cd/m² 时为 31.0% 和 30.5%。同配方系列中的 BPhCz 单主体器件 2 在该亮度下为 23.3%。[^1][^2][^3]
:::

::: wiki-infobox
- DOI：10.1002/adfm.202313897[^4]
- 原文篇幅：9 页（PDF）[^4]
:::

## 单组分、激基复合物主体与掺终端的膜

BPhCz 用不对称连接的两组苯基咔唑设计，计算基态偶极为 4.38 D。两电子受体使用苯并咪唑、三嗪和螺环基团。TGA 的分解或升华温度依次为 430、434、491 °C，DSC 在前两者给出 Tg 122 和 168 °C，DSFX-PIM-TRZ 的测试未观察到玻璃化转变。[^5]

| 组分 | 吸收最低能带峰 (nm) | 298 K PL (nm) | 77 K S₁／T₁／ΔEₛₜ (eV) | 光学带隙 (eV) | CV HOMO／LUMO (eV) |
| --- | --- | --- | --- | --- | --- |
| BPhCz | 317 | 371 / 384 | 3.40 / 2.84 / 0.56 | 3.45 | −5.43 / −1.96 |
| SFX-PIM-TRZ | 347 | 378 | 3.42 / 2.60 / 0.82 | 3.43 | −5.93 / −2.92 |
| DSFX-PIM-TRZ | 352 | 382 | 3.45 / 2.59 / 0.86 | 3.40 | −5.95 / −2.95 |

Table 1 的 PL 用 10⁻⁵ M 甲苯，77 K 态能量按荧光和磷光谱起始位置，光学带隙按吸收边，电化学轨道值按 CV 换算。BPhCz 另有 299 nm 吸收。[^6]

两组 2:1 的无 BN-TP 主体膜 PL 分别为 462 和 463 nm，PLQY 为 22%／19%，两组 S₁ 均为 2.68 eV。吸收接近单组分光谱组合，PL 则相对纯膜显著红移、展宽。在真空变温衰减中，延迟成分随温度增加而增强。原文当次未记录到两组主体的磷光谱，因此未赋予主体膜 T₁ 或 ΔEₛₜ 的直接测量值。[^7]

加入 3 wt% BN-TP 后，两种混合膜 PLQY 为 95%／97%，τd 为 39.8／38.5 μs，原文给出的延迟份额为 46.8%／29.3%，延迟量子产率为 45.4%／27.8%。与 BPhCz／3 wt% BN-TP 单主体膜的延迟量子产率 19.2% 对照。三组含终端膜的 k_RISC 按正文依次为 2.36 × 10⁴、2.34 × 10⁴ 和 2.19 × 10⁴ s⁻¹，按原文样品顺序和所报分量保留。此组数值属于含终端膜。[^8][^2]

## 单层 EML 与主体比例系列

器件使用 ITO／TAPC (50)／TCTA (5)／EML (30)／TmPyPB (30)／LiF (1)／Al (100)，厚度以 nm 计。器件 1–4 的 BPhCz 中 BN-TP 掺量为 1、3、5、8 wt%，原文将器件 2 选为单主体最优。器件 5–8 用 BPhCz:SFX-PIM-TRZ，9–12 用 BPhCz:DSFX-PIM-TRZ，各按 3:1、2:1、1:1、1:2 的顺序配比，BN-TP 均为 3 wt%。两组 2:1 器件 6、10 的峰值 EQE 最高。最大亮度最高的器件 7 则是 SFX-PIM-TRZ 的 1:1 主体，为 102,100 cd/m²。主文给出不同配比的光谱和曲线，精确全表 S8–S10 随独立 SI。[^2][^3]

下表 EQE 依次为峰值、100 和 1,000 cd/m²，CIE 在 100 cd/m² 记录。R 是论文引用的 [[xu-2022-bn-tp|原始 BN-TP 器件]]并保留为对照。[^3][^9]

| 器件 | 主客体条件 | EL (nm) | Vₒₙ (V) | Lmax (cd/m²) | CEmax (cd/A) | PEmax (lm/W) | EQE (%) | CIE (x, y) | FWHM (nm) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R（引文） | PhCzBCz／3 wt% BN-TP | 528 | 3.1 | 24030 | 139.3 | 139.3 | 35.1 / 32.4 / 20.8 | (0.26, 0.70) | 36 |
| 2 | BPhCz／3 wt% BN-TP，单主体 EML 30 nm | 532 | 2.8 | 40640 | 133.8 | 148.7 | 33.3 / 32.0 / 23.3 | (0.26, 0.70) | 36 |
| 6 | BPhCz:SFX-PIM-TRZ（2:1）／3 wt% BN-TP，单层 EML 30 nm | 532 | 2.6 | 81130 | 138.1 | 150.8 | 35.7 / 35.6 / 31.0 | (0.27, 0.69) | 36 |
| 10 | BPhCz:DSFX-PIM-TRZ（2:1）／3 wt% BN-TP，单层 EML 30 nm | 532 | 2.7 | 63740 | 137.9 | 150.1 | 35.5 / 35.5 / 30.5 | (0.28, 0.69) | 37 |

## 寿命与层位的比较

在初始亮度 1,000 cd/m²，原文给出 BPhCz 单主体 LT60 为 317 h，SFX-PIM-TRZ 和 DSFX-PIM-TRZ 双组分主体分别为 688 h 和 752 h。所参照的 PhCzBCz 主体为 33 h。该段只按主体系描述寿命样品，具体编号和驱动口径待补充图 S35 回查。[^10]

同一终端也用于 [[liu-2024-tricomponent-exciplex|三组分激基复合物主体]]，其 D4 用 2 wt% BN-TP 并报告高亮度 EQE。[[xu-2026-qoptz-qoad-exciplex|另一个绿光激基复合物体系]]引用本论文，并使用独立敏化层。三篇的主体组分与发光层层位各有实物配方。[^3][^9]

::: wiki-sources
[^1]: Xueying Lu 等，*Advanced Functional Materials* 34（2024）2313897，本地编号 0874。[DOI 10.1002/adfm.202313897](https://doi.org/10.1002/adfm.202313897)。出版者列有独立 SI，下载端点此次返回 403，标示 S 图或 S 表的读数来自下列主文的可见转述。
[^2]: [电子页 6，Figure 5、速率、发光层及全部掺量、配比系列](../raw/imports/papers/lu-2024-bn-tp-exciplex-host.pdf#page=6)。
[^3]: [电子页 7，Figure 6、Table 2 的共混优化组及引用 R](../raw/imports/papers/lu-2024-bn-tp-exciplex-host.pdf#page=7)。
[^4]: [原文电子页 1](../raw/imports/papers/lu-2024-bn-tp-exciplex-host.pdf#page=1) · [DOI](https://doi.org/10.1002/adfm.202313897)
[^5]: [电子页 3，Figure 1、热学和基态偶极](../raw/imports/papers/lu-2024-bn-tp-exciplex-host.pdf#page=3)。
[^6]: [电子页 4，Table 1、Figure 2、光物理与 CV](../raw/imports/papers/lu-2024-bn-tp-exciplex-host.pdf#page=4)。
[^7]: [电子页 5，Figure 3、Figure 4、双组分共混膜证据](../raw/imports/papers/lu-2024-bn-tp-exciplex-host.pdf#page=5)。
[^8]: [电子页 5，实际转述 Table S7 的 PLQY、延迟寿命和分量](../raw/imports/papers/lu-2024-bn-tp-exciplex-host.pdf#page=5)。
[^9]: [电子页 9，References [36]，原始 BN-TP](../raw/imports/papers/lu-2024-bn-tp-exciplex-host.pdf#page=9)。
[^10]: [电子页 8，LT60 正文和 Figure S35 引用](../raw/imports/papers/lu-2024-bn-tp-exciplex-host.pdf#page=8)。
:::
