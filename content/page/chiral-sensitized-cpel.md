---
page_id: chiral-sensitized-cpel.md
title: 手性敏化与非手性终端的圆偏振传递
aliases:
  - 手性超荧光圆偏振传递
  - 非手性终端圆偏振超荧光
keywords:
  - 手性敏化剂
  - 超荧光
  - 圆偏振
  - g_EL
  - 串联 OLED
---

# 手性敏化与非手性终端的圆偏振传递

## 简介

::: wiki-intro
在圆偏振超荧光（CP-HF）体系中，手性不必构建在窄带终端发射体上：由手性 TADF 敏化剂收集电生激子并向非手性多重共振终端传能，可在保持终端窄谱带与低滚降的同时输出圆偏振电致发光，免去对刚性多硼终端逐一做手性拆分。[^1][^2]
:::

::: wiki-infobox
- 功能分工：手性 TADF 敏化剂提供手性环境与 RISC，非手性 MR 终端负责窄带辐射
- 对照基线：同终端非手性器件、手性敏化剂直接发光器件、叠层放大架构
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [(R)-OBN-XT-SXAC](/molecules/LIB-DA3FC9BE77A2B4FC) |
| 分子与性质 | [(R)-OBN-XT-SFAC](/molecules/LIB-FAC8E6A34C2A32A6) |
| 分子与性质 | [ν-DABNA](/molecules/LIB-825A000A545C13BC) |
| 分子与性质 | [tCzphB-Fl](/molecules/LIB-A9488A5756F61F7D) |

## 同一非手性终端在手性敏化前后的变化

将[[liu-2022-multilock-green|Liu 等报道的非手性多重锁定绿光终端 tCzphB-Fl]]与[[mai-2026-2mcz-2trz|Mai 等的多立体中心手性敏化体系]]并读，可清楚看到分工效果：tCzphB-Fl 在 TPSS／2 wt% 直接器件中为 535 nm／26 nm、峰值 EQE 26.2%；改由 PPF／30 wt% (R,R)- 或 (S,S)-2mCz-2TRZ 敏化 2 wt% tCzphB-Fl 后，EL 为 537 nm／31 nm，峰值 EQE 升至 38.4%／37.5%，1,000 cd/m² 时保持 31.6%／31.1%，同时获得 +3.01／−2.95 × 10⁻³ 的峰位 g_EL，与手性敏化剂自身直接器件的 |g_EL|（+3.24／−3.11 × 10⁻³）接近。[^3][^4][^2]

| 器件与架构 | 敏化剂 → 非手性终端 | EL 峰／FWHM（nm） | EQE 峰值／1,000 cd/m²（%） | g_EL（× 10⁻³） | 来源 |
|---|---|---|---|---|---|
| 直接基准（Liu 2022） | 无（TPSS: 2 wt% tCzphB-Fl） | 535／26 | 26.2／— | 非手性 | [^3] |
| 单单元混掺（Mai 2026） | 30 wt% (R,R)-2mCz-2TRZ → 2 wt% tCzphB-Fl | 537／31 | 38.4／31.6 | +3.01 | [^2] |
| 单单元混掺 (R)-HF1（Chen 2025） | 20 wt% (R)-OBN-XT-SXAC → 0.5 wt% ν-DABNA | 470／20 | 28.5／22.9 | +2.93 | [^1] |
| 双单元串联 (R)-T-HF1（Chen 2025） | 两单元同构串联 ν-DABNA | 470／— | 50.9／— | +4.87 | [^1][^5] |

## 单单元与串联叠层的读数区分

[[chen-2025-cp-hyperfluorescence|Chen 等的圆偏振超荧光研究]]在非手性蓝光 ν-DABNA 与绿光 BN2 上同时检验了混掺单单元、层间敏化与双单元串联架构：蓝光单单元 (R)-HF1 的峰值 EQE 为 28.5%、g_EL 为 +2.93 × 10⁻³，做成双单元串联 (R)-T-HF1 后峰值 EQE 达 50.9%、g_EL 升至 +4.87 × 10⁻³。串联架构同时叠加了光子成倍输出与腔内光学干涉效应，与[[yan-2022-dobnt|内禀手性终端 DOBNT]]或单单元手性敏化器件横向比较手性传递效率时，必须把单单元与双单元串联分列。[^1][^5]

::: wiki-related
- [[chen-2025-cp-hyperfluorescence|手性敏化剂与非手性发射体的圆偏振超荧光]]
- [[mai-2026-2mcz-2trz|2mCz-2TRZ 的多立体中心与 tCzphB-Fl 圆偏振超荧光]]
- [[liu-2022-multilock-green|多重锁定的 tCzphB-Ph／tCzphB-Fl 绿光器件]]
- [[circular-polarized-oled|圆偏振 OLED 的发射体与敏化方案]]
:::

::: wiki-sources
[^1]: 手性敏化剂与非手性发射体的圆偏振超荧光，[电子页 8，Table 2 八台单单元与串联器件数据](../raw/imports/papers/chen-2025-cp-hyperfluorescence.pdf#page=8)。
[^2]: 2mCz-2TRZ 的多立体中心与 tCzphB-Fl 圆偏振超荧光，[电子页 7，Table 2 超荧光器件效率与圆偏振读数](../raw/imports/papers/mai-2026-2mcz-2trz.pdf#page=7)。
[^3]: 多重锁定的 tCzphB-Ph／tCzphB-Fl 绿光器件，[电子页 4，TPSS 直接器件 EL 与最大 EQE](../raw/imports/papers/liu-2022-multilock-green.pdf#page=4)。
[^4]: 2mCz-2TRZ 的多立体中心与 tCzphB-Fl 圆偏振超荧光，[电子页 5，手性敏化剂直接器件与浓度筛选](../raw/imports/papers/mai-2026-2mcz-2trz.pdf#page=5)。
[^5]: 手性敏化剂与非手性发射体的圆偏振超荧光，[电子页 9，层间敏化与蓝绿串联架构讨论](../raw/imports/papers/chen-2025-cp-hyperfluorescence.pdf#page=9)。
:::
