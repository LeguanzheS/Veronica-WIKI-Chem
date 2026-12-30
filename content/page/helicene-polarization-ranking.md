---
page_id: helicene-polarization-ranking.md
title: 对映体的峰值 EQE 接近，圆偏振输出指标也会接近吗？
aliases:
  - 杂螺烯的偏振与效率排序
keywords:
  - 杂螺烯
  - 圆偏振
  - g_EL
  - EQE
  - 对映体
---

# 对映体的峰值 EQE 接近，圆偏振输出指标也会接近吗？

## 简介

::: wiki-intro
两组杂螺烯器件中，峰值 EQE 略高的一方与圆偏振不对称度绝对值较大的一方不同。
:::

::: wiki-infobox
- 研究对象：BN[9]H 与 IBN9H
- 对照内容：P、M 对映体的效率和不对称度
:::

## 在同一配方内比较 P 和 M

[[guo-2024-bn9h|杂九螺烯直接器件]]（BN[9]H）采用 DMIC-TRZ 和 2 wt% 发射体，P、M 的 EL 峰与半峰宽都是 580／48 nm。[[guo-2025-ibn9h|IBN9H 敏化器件]]另含 10 wt% Ir(ppy)₃，发射体仍占 2 wt%，两者均为 526／39 nm。下表保留 g_EL 的正负号。[^1][^2][^3]

| 体系 | 对映体 | 峰值 EQE | g_EL（×10⁻³） | EQE 与不对称度绝对值之积（×10⁻³） |
|---|---|---:|---:|---:|
| BN[9]H | P | 35.4% | −6.2 | 2.19 |
| BN[9]H | M | 35.5% | +4.9 | 1.74 |
| IBN9H | P | 33.2% | −2.72 | 0.90 |
| IBN9H | M | 33.5% | +2.43 | 0.81 |

最后一列按报告值复算。例如第一行为 0.354 × 0.0062 ≈ 0.00219。两组均是 M 的峰值 EQE 略高，P 的乘积更大。若应用指定旋向，绝对值无法代替符号选择。乘积用于概括两个报告指标，不能据此还原特定亮度下两种偏振光的实际通量。

## 加入工作亮度后还要测什么

IBN9H 的 P／M 器件在 1,000 cd/m² 时 EQE 为 32.5%／32.7%，到 10,000 cd/m² 为 24.02%／22.81%。若要在高亮端重算表中乘积，需同步测量这些工作点的 g_EL。两篇之间骨架、波长及敏化条件同时变化，单独评估敏化效应还要保持发射体不变。[^2][^3]

另见[[circular-polarized-oled|圆偏振 OLED 的发射体与敏化方案]]。

::: wiki-sources
[^1]: BN[9]H 黄光杂[9]螺烯圆偏振 OLED，Wei-Chen Guo 等，*Angewandte Chemie International Edition* 63（2024），e202401835 · [DOI](https://doi.org/10.1002/anie.202401835) · [电子页 6，Table 2 和器件比较](../raw/imports/papers/guo-2024-bn9h.pdf#page=6) · [电子页 7，发光层及综合指标讨论](../raw/imports/papers/guo-2024-bn9h.pdf#page=7)。
[^2]: IBN9H 吲哚并咔唑稠合杂九螺烯的高亮度圆偏振，Wei-Chen Guo 等，*Advanced Optical Materials* 13（2025），e02776 · [DOI](https://doi.org/10.1002/adom.202502776) · [电子页 7，配方、Fig. 5、Table 2](../raw/imports/papers/guo-2025-ibn9h.pdf#page=7)。
[^3]: IBN9H 吲哚并咔唑稠合杂九螺烯的高亮度圆偏振，[电子页 8，圆偏振正文与 RISC 讨论](../raw/imports/papers/guo-2025-ibn9h.pdf#page=8)。
:::
