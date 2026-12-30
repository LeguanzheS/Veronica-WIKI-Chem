---
page_id: hou-2026-me-tdabna-sf-preprint.md
title: Me-t-DABNA-SF 的螺芴轨道调控和 4TCzBN 敏化 OLED
aliases:
  - Me-t-DABNA-SF
  - Lili Hou 2026 spirofluorene
  - SSRN 6150846
keywords:
  - 螺芴
  - 蓝光 MR-TADF
  - LRCT
  - SRCT
  - RISC
  - 4TCzBN
  - PhCzBCz
  - SSRN
---

# Me-t-DABNA-SF 的螺芴轨道调控和 4TCzBN 敏化 OLED

## 简介

::: wiki-intro
核对 SSRN 预印本的结构、计算 SOC、薄膜动力学与五档直接器件及敏化器件。
:::

::: wiki-infobox
- 版本：SSRN 预印本（2026-01-29）；同项研究正式发表在 Organic Electronics[^1]
- 原文篇幅：15 页（PDF）[^1]
:::

## 版次与结构

本地 PDF 为 SSRN 6150846，对应的 *Organic Electronics* 期刊版 DOI 为 10.1016/j.orgel.2026.107407。下列数据按本地预印本原表图定位。该工作在 Me-t-DABNA 上加入螺芴，晶体中 MR 核扭转角为 14.4°，含螺芴的外接苯环对 MR 核的二面角为 79.0°。作者将三维构型与抑制分子间聚集的位阻联系起来。[^2][^3][^4]

B3LYP/6-31G(d,p) 模型的 HOMO 主要在 MR 核，LUMO 主要在螺芴和相连苯环，LUMO+1 保留 MR 分布。作者报告 S₀→S₁ 的 HOMO→LUMO 和 HOMO→LUMO+1 贡献为 86.2% 和 12.0%，据此提出 LRCT／SRCT 混合激发态。Fig. 2 中计算的 S₁–T₁ SOC 为 0.38 cm⁻¹。这些参数属于分子内激发态与耦合计算。外加 4TCzBN 向发射体的敏化是器件中的分子间能量转移。[^5][^6]

## 甲苯与掺杂薄膜

| 样品 | PL 峰／半峰全宽（nm） | PLQY | 瞬时／延迟寿命 | k_RISC |
| --- | --- | --- | --- | --- |
| 甲苯，10⁻⁵ M | 457／23 | 99.4% | — | — |
| PhCzBCz／3 wt% 掺杂膜 | 459／27 | 95.9%（Table 1） | 8.2 ns／79.4 μs | 1.38 × 10⁵ s⁻¹ |

甲苯的吸收峰为 441 nm，77 K 荧光／磷光估计 S₁、T₁ 为 2.74、2.67 eV，差值 0.07 eV。Fig. 3b 的 95.9 ± 0.1% 与 Table 1 首选值相符，电子页 7 正文写作 95.7%。Table 1 表题误列 BN-TPP 和 BN-DPBQ，唯一数据行与 Fig. 3 均指向 Me-t-DABNA-SF。瞬时和延迟荧光在 Fig. 3c 标注为同一衰减的 9.1% 与 90.9% 分量。[^7][^8]

## 直接与外加敏化器件

| 终端比例／敏化条件 | EL 峰／半峰全宽（nm） | CIE (x, y) | EQE 最大／100／1,000 cd/m²（%） |
| --- | --- | --- | --- |
| 1 wt% | 457／26 | (0.14, 0.06) | 21.0／17.6／8.3 |
| 3 wt% | 459／26 | (0.14, 0.07) | 27.9／23.2／10.2 |
| 5 wt% | 462／28 | (0.13, 0.09) | 25.8／19.9／7.8 |
| 10 wt% | 463／29 | (0.13, 0.10) | 21.7／16.4／6.2 |
| 15 wt% | 463／30 | (0.13, 0.10) | 18.3／12.8／5.0 |
| 3 wt%＋20 wt% 4TCzBN | 460／30 | (0.14, 0.11) | 35.6／33.3／25.2 |

直接器件采用 20 nm PhCzBCz 发光层。Table 2 的 EL 峰、半峰全宽和色坐标在 1,000 cd/m² 记录。预印本摘要把 3 wt% 直接器件的 EL 峰写为 458 nm，表和结论为 459 nm。高掺杂两行的 CIE y 在表中为 0.10，正文概括为小于 0.1。[^2][^8][^6][^9]

敏化体系的 Förster 半径由光谱重叠计算为 3.7 nm。正文的敏化薄膜 k_RISC 为 2.9 × 10⁵ s⁻¹，所指补图为 S7。采用 20 wt% 4TCzBN、3 wt% 终端后，1,000 cd/m² 的 EQE 为 25.2%，EL 半峰全宽从直接器件的 26 nm 增为 30 nm。主文未给器件 LT 指标。[^6][^9]

## 与其他论文的关联

- [[hou-2025-tdabna-substituents|同组 Me-t-DABNA 与 Ph-t-DABNA 研究]]给出未引入螺芴的材料。该项研究的薄膜采用 5 wt% 终端，另有 30 wt% 4TCzBN 的敏化器件和实测寿命。
- [[song-2024-spiro-dtbu|Spiro-DtBuCzB 的螺轴手性与器件]]是参考文献 [21]，可对照三维螺结构的另一类应用。
- [[liang-2026-2phbn-sensitizers|2PhBN 类短延迟寿命敏化剂]]是外加敏化剂光谱重叠和 Förster 半径讨论的引文 [29]。

::: wiki-sources
[^1]: [原文电子页 1](../raw/imports/papers/hou-2026-me-tdabna-sf-preprint.pdf#page=1) · [题录来源](https://ssrn.com/abstract=6150846)
[^2]: Lili Hou 等，SSRN 6150846 · [预印本 DOI](https://doi.org/10.2139/ssrn.6150846) · [电子页 1，摘要和 SSRN 标识](../raw/imports/papers/hou-2026-me-tdabna-sf-preprint.pdf#page=1)。
[^3]: SSRN 预印本 · [电子页 4，Fig. 1 与单晶角度](../raw/imports/papers/hou-2026-me-tdabna-sf-preprint.pdf#page=4) · [电子页 5，CV、TGA 和 DSC](../raw/imports/papers/hou-2026-me-tdabna-sf-preprint.pdf#page=5)。
[^4]: Lili Hou 等，*Organic Electronics* · [同项研究的期刊版 DOI](https://doi.org/10.1016/j.orgel.2026.107407)。
[^5]: SSRN 预印本 · [电子页 5，B3LYP 与 FMO／NTO 讨论](../raw/imports/papers/hou-2026-me-tdabna-sf-preprint.pdf#page=5) · [电子页 6，Fig. 2 计算能级及 SOC](../raw/imports/papers/hou-2026-me-tdabna-sf-preprint.pdf#page=6)。
[^6]: SSRN 预印本 · [电子页 8，外加敏化、R₀ 与 S7 索引](../raw/imports/papers/hou-2026-me-tdabna-sf-preprint.pdf#page=8) · [电子页 9，Fig. 4](../raw/imports/papers/hou-2026-me-tdabna-sf-preprint.pdf#page=9)。
[^7]: SSRN 预印本 · [电子页 6，Table 1 实验光物理及表注](../raw/imports/papers/hou-2026-me-tdabna-sf-preprint.pdf#page=6)。
[^8]: SSRN 预印本 · [电子页 7，Fig. 3 与 OLED 层序](../raw/imports/papers/hou-2026-me-tdabna-sf-preprint.pdf#page=7)。
[^9]: SSRN 预印本 · [电子页 10，Table 2](../raw/imports/papers/hou-2026-me-tdabna-sf-preprint.pdf#page=10)。本地为主文，补充图 S5–S7 和对应细节有待核验。
:::
