---
page_id: jun-2026-vdabna-host-degradation.md
title: ν-DABNA 蓝光 OLED 在 MADN 与 mCBP 中的退化差异
aliases:
  - Min Gyu Jun
  - ν-DABNA
  - v-DABNA
  - MADN
  - mCBP
  - LDI-TOF MS
keywords:
  - OLED 退化
  - 三重态宿主
  - EML/ETL
  - LT50
  - BDE
  - 阻抗
  - 质谱
---

# ν-DABNA 蓝光 OLED 在 MADN 与 mCBP 中的退化差异

## 简介

::: wiki-intro
Jun 等将同一 2 wt% ν-DABNA 分别掺入 MADN 与 mCBP。MADN 器件峰值 EQE 较低（5.33% 对 13.65%），但在 1,000 cd/m² 仍为 5.30%，mCBP 器件在相同亮度降到 3.70%。以 1,000 cd/m² 实际起始测试，MADN 和 mCBP 的 LT50 分别为 77.7 和 31.5 min。作者另造单电子器件，结合电流和 UV 应力、阻抗以及分子碎片测量，探查电子与激子共同作用下的退化。[^1][^2][^3]
:::

::: wiki-infobox
- 版本：期刊正式发表版[^4]
- DOI：10.1002/adom.202503852[^4]
- 原文篇幅：11 页（PDF）[^4]
:::

## 同一客体在两种主体的薄膜动力学

| 主体（2 wt% ν-DABNA） | PL 峰 | PLQY | 瞬时／延迟发光寿命 | k_ISC（s⁻¹） | k_RISC（s⁻¹） | k_r^S（s⁻¹） |
| --- | ---: | ---: | --- | ---: | ---: | ---: |
| MADN | 469 nm | 75% | 2.57 ns／— | 9.73 × 10⁷ | — | 2.92 × 10⁸ |
| mCBP | 471 nm | 85% | 6.67 ns／3.72 μs | 4.40 × 10⁷ | 3.81 × 10⁵ | 1.06 × 10⁸ |

Fig. 1a 在 MADN 膜中记录到单指数衰减，未分辨出延迟组分，因而原表未给延迟寿命与 k_RISC。作者用三重态从 ν-DABNA 转移给较低 T₁ 的 MADN 来解释，mCBP 中较高的 T₁ 则有利于把三重态保留在发射体上。这里只以薄膜瞬态支持动力学解释，正文未列两种主体三重态能量的精确值。[^5]

## 蓝光完整器件性能

器件 A 与 B 的层序均为 ITO／TAPC（30 nm）／主体∶2 wt% ν-DABNA（30 nm）／TmPyPB（40 nm）／LiF（1 nm）／Al（100 nm），发光层主体分别为 MADN 与 mCBP。两者蓝光 EL 半峰全宽均为 21 nm。正文未列精确 EL 峰位。[^1][^2]

| 器件与主体 | 开启／运行电压 | 最大 CE／EQE | 1,000 cd/m² CE／EQE | 1,000 cd/m² CIE (x, y) | 实测 LT50（min） |
| --- | --- | --- | --- | --- | ---: |
| A，MADN | 2.8／5.5 V | 4.15 cd/A／5.33% | 4.13 cd/A／5.30% | (0.1292, 0.0872) | 77.7 |
| B，mCBP | 3.3／5.8 V | 11.79 cd/A／13.65% | 3.47 cd/A／3.70% | (0.1378, 0.1165) | 31.5 |

开启与运行电压按 Table 2 的 V_on／V_o 保留，表脚没有分别明确电压所对应的亮度。正文给出 1,000 cd/m² 相对峰值的 EQE 滚降约 0.6% 和 73%。Fig. 2f 的 LT50 是完整器件从 1,000 cd/m² 起始达到一半亮度的时间，单位为分钟，正文未给这个寿命测量的驱动电流。[^1][^2][^3]

## 单电子器件的阻抗与分子碎片

单电子器件（EOD）用 ITO／Yb（1.3 nm）替换完整 OLED 的 ITO／TAPC，保留对应 A、B 发光层及电子侧各层。施加恒定 2 mA 电流并用 365 nm 照射共 10 h。作者把光照设为产生最大光电流的 20%，以模拟电荷和激子的共存。阻抗测量为 10 Hz–1 MHz，交流扰动 0.1 V 叠加于 0–2 V 偏置。老化后 EOD B 的低频（小于 100 Hz）阻抗明显改变，A 改变较小，空穴单载流子对照未呈同类低频变化。作者据此推断 mCBP 体系的 EML/ETL 附近更易发生陷阱形成和电荷累积。[^6][^7]

完整器件发光层稀释导致碎片信号很弱，负离子 LDI-TOF MS 的主要比较改用 EOD。Fig. 5–6 的四类片段依次为 mCBP 咔唑相关离子 m/z 166、保留部分 mCBP 骨架的 m/z 318、作者指派的 mCBP 相关加合物 m/z 649、以及 ν-DABNA 脱苯基片段 m/z 1019。mCBP 主体的 EOD B 受应力后，正文给这四个峰的增强倍数分别为 7.6、4.4、1.8 和 1.7。MADN 主体 EOD A 的峰变化相对小。m/z 649 在粉末基准未检出，正文也有原始 EOD 未检出和初始信号很弱两种表述。Fig. 6c 有小的初始柱，所以 1.8 倍作为正文报告值保留。Fig. 6b 的 “mCBP” 柱高反而上升，正文将完整分子离子描述为下降、解离组分增 4.2 倍，图中没分列该柱的组分，现有证据不能把 4.2 倍确定归到完整 mCBP 的峰。[^8][^9]

Fig. 4 的键解离能用 Jaguar 的 B3LYP/6-31G* 计算，分别给中性、阳离子、阴离子与 T₁ 态。ν-DABNA 图标 ④ 键的阴离子态为 1.43 eV、T₁ 态为 0.61 eV。mCBP 图标 ① 的对应值为 1.85 和 0.52 eV。MADN 图列三个 C–C 键阴离子态为 4.25–4.26 eV，T₁ 态为 2.93–3.16 eV。正文与 Fig. 1 的主要机理把 mCBP 高 T₁ 环境下长期滞留的三重态归到 ν-DABNA，Fig. 6 相邻一段用了 “on mCBP” 的表述。光谱和碎片读数支持主体依赖的退化差异，未提供三重态在老化中逐层分布的直接测量。[^5][^7][^9][^10]

## 与其他退化研究的关系

- [[cai-2024-tdabna-host|Cai 的低 T₁ 主体工程]]是文中引用的 MADN 对照先例。两篇材料分别为 t-DABNA 和 ν-DABNA，寿命终点分别为 LT90 和 LT50。[[jhun-2025-degradation|Jhun 的 MR-TADF 化学退化研究]]用氧化电解和氘代追踪阳离子路径，可与本文的 EOD 负离子碎片证据并读。[^5][^11]
- [[trindade-2023-depth-profile|蓝光界面深度质谱]]可补充逐层定位证据。[[kori-2025-phpxz-htl-interface|Kori 的 HTL/EML 空穴俘获]]讨论绿色磷光敏化器件，寿命用高亮度恒流测试折算至 1,000 cd/m² 的 LT95／LT90（h）。本文蓝光完整器件则为在同亮度实际起始的 LT50（min），两者适合比较退化假说和实验方法。[^2][^6][^8]

## 跨文献研究问题

[[vdabna-research-map|ν-DABNA 在主体与敏化体系中的研究脉络]] 汇集本文与其他研究的对照，提出仍需实验检验的问题。

## 文件版本与证据范围

Min Gyu Jun 等，*Advanced Optical Materials* 14(17)，e03852（2026）。[期刊正式版](https://doi.org/10.1002/adom.202503852)。本地 11 个电子页与正文 1–11 对应。期刊列出的 adom71214-sup-0001-SuppMat.docx 下载返回 403，HOD、其他计算泛函和粉末质谱的细节仅记录正文明确转述的部分。[^10]

::: wiki-sources
[^1]: [电子页 3，§2.2 完整 OLED 光谱及滚降](../raw/imports/papers/jun-2026-vdabna-host-degradation.pdf#page=3)。
[^2]: [电子页 4，Fig. 2 完整器件与寿命](../raw/imports/papers/jun-2026-vdabna-host-degradation.pdf#page=4)。
[^3]: [电子页 5，Table 2，A/B 的电压、效率与 LT50](../raw/imports/papers/jun-2026-vdabna-host-degradation.pdf#page=5)。
[^4]: [原文电子页 1](../raw/imports/papers/jun-2026-vdabna-host-degradation.pdf#page=1) · [DOI](https://doi.org/10.1002/adom.202503852)
[^5]: [电子页 2，§2.1 薄膜动力学](../raw/imports/papers/jun-2026-vdabna-host-degradation.pdf#page=2)。[电子页 3，Fig. 1 和 Table 1](../raw/imports/papers/jun-2026-vdabna-host-degradation.pdf#page=3)。
[^6]: [电子页 4，§2.3 单电子器件与应力协议](../raw/imports/papers/jun-2026-vdabna-host-degradation.pdf#page=4)。
[^7]: [电子页 5，阻抗与空穴单载流子对照](../raw/imports/papers/jun-2026-vdabna-host-degradation.pdf#page=5)。[电子页 6，Fig. 3–4，阻抗和计算键能](../raw/imports/papers/jun-2026-vdabna-host-degradation.pdf#page=6)。
[^8]: [电子页 7，Fig. 5 负离子质谱及采集控制](../raw/imports/papers/jun-2026-vdabna-host-degradation.pdf#page=7)。
[^9]: [电子页 8，Fig. 6 和碎片归属讨论](../raw/imports/papers/jun-2026-vdabna-host-degradation.pdf#page=8)。
[^10]: [电子页 9，§4.1–4.2 与资料可用性](../raw/imports/papers/jun-2026-vdabna-host-degradation.pdf#page=9)。
[^11]: [电子页 10，参考文献 36 和 37](../raw/imports/papers/jun-2026-vdabna-host-degradation.pdf#page=10)。
:::
