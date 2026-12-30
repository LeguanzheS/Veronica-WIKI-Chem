---
page_id: huang-2026-dabna-cn-pxz.md
title: DABNA-CN-PXZ 的三路长程电荷转移与深蓝 OLED
aliases:
  - Shan Huang
  - DABNA-PXZ
  - DABNA-CN-PXZ
  - Triple LRCT
keywords:
  - DABNA
  - LRCT
  - SRCT
  - 苯氧嗪
  - 氰基
  - PPF
  - 深蓝
  - BT.2020
---

# DABNA-CN-PXZ 的三路长程电荷转移与深蓝 OLED

## 简介

::: wiki-intro
Huang 等用苯氧嗪（PXZ）接入 DABNA 骨架，制备单路长程电荷转移（LRCT）对照 DABNA-PXZ，并在 DABNA-CN-PXZ 中加入氰基和甲基。后者在 300 K 的稀甲苯中发射于 440 nm，半峰全宽 18 nm。9 wt% PPF 薄膜的 k_RISC 为 1.021 × 10⁵ s⁻¹，采用同一掺杂比例的直接 OLED 在 448 nm 发射，EL 半峰全宽 24 nm，峰值 EQE 24.4%。[^1][^2][^3]
:::

::: wiki-infobox
- 版本：期刊正式发表版[^4]
- DOI：10.1002/anie.9652615[^4]
- 原文篇幅：10 页（PDF）[^4]
:::

## 三路电荷转移对应哪些激发态

Fig. 1 将 DABNA-1 的骨架内短程电荷转移（SRCT）、给体接入后的单路 LRCT、以及再引入氰基后的多路 LRCT 并列。NTO 和空穴–电子分析将 DABNA-CN-PXZ 的 S₁ 指派为 PXZ 至 CN 的 LRCT，将 S₂ 指派为 PXZ 至 MR 核的 LRCT。T₁ 同时包含 MR 核上的 SRCT 和 MR 核至 CN 的 LRCT。T₂／T₃ 具有 LRCT 与局域激发混合特征。这些路径来自原文计算解释。[^1][^5]

以 ORCA 的 TD-DFT（B3LYP/def2-TZVP）计算，DABNA-PXZ 的 S₁–T₁、S₁–T₂、S₁–T₃ SOCME 分别为 0.35、约 0、0.88 cm⁻¹，DABNA-CN-PXZ 分别为 0.09、0.35、0.13 cm⁻¹。S₂ 对 T₁／T₂／T₃ 的对应数值为 0.06／0.33／0.01 和 0.09／0.73／0.75 cm⁻¹。增强发生在部分态对，包括原本近零的 S₁–T₂；有些较大的态对反而变小。原作者据此提出多态可参与 RISC，并用瞬态实验比较两个材料的总有效速率。[^5][^6]

## 溶液发射和薄膜动力学

| 发射体 | 稀甲苯 PL 峰／半峰全宽 | 77 K ΔE_ST | 9 wt% PPF PLQY | 瞬时／延迟发光寿命 | k_RISC（s⁻¹） |
| --- | --- | ---: | ---: | --- | ---: |
| DABNA-PXZ | 447／20 nm | 0.12 eV | 82% | 6.5 ns／38.6 μs | 5.31 × 10⁴ |
| DABNA-CN-PXZ | 440／18 nm | 0.11 eV | 88% | 6.0 ns／22.1 μs | 10.21 × 10⁴ |

PL 峰／带宽为甲苯 10⁻⁵ M、300 K。ΔE_ST 来自 77 K 荧光和磷光起始边，主文将测量细节指向 Fig. S16。PLQY 与瞬态为 PPF 9 wt% 掺杂膜。主文 Fig. 3g,h 同时给出 3／6／9 wt% 衰减曲线，其他精确动力学常数指向 Table S6。[^5][^2][^6]

Fig. 3d–f 按环己烷、甲苯、二氯甲烷、DMF 顺序报告半峰全宽。DABNA-1 为 14／20／29／31 nm，DABNA-PXZ 为 19／20／29／75 nm，DABNA-CN-PXZ 为 14／18／24／27 nm。DABNA-PXZ 在 DMF 出现双发射，氰基与甲基修饰后的分子在同一溶剂中仍保有较窄主带。主文的电化学 HOMO 为 −4.98 和 −5.10 eV，结合光学隙估计 LUMO 为 −2.27 和 −2.33 eV。Fig. 4a 将后者写为 −2.32 eV，此微小差别按两个出处保留。[^5][^2][^3]

## PPF 直掺 OLED 的六组器件

发光层为 20 nm PPF，按发射体分别设置 3、6、9 wt% 发射体。器件堆叠为 ITO／MoO₃（5 nm）／TAPC（30 nm）／mCP（10 nm）／发光层／PPF（10 nm）／TmPyPB（30 nm）／LiF（1 nm）／Al（100 nm）。[^6][^3]

| 发射体 | 掺杂 | 1 cd/m² 电压 | EL 峰／半峰全宽 | 最大电流效率（cd/A） | 最大功率效率（lm/W） | 峰值 EQE | CIE (x, y) |
| --- | ---: | ---: | --- | ---: | ---: | ---: | --- |
| DABNA-PXZ | 3 wt% | 3.8 V | 453／28 nm | 13.6 | 11.2 | 14.4% | (0.148, 0.106) |
| DABNA-PXZ | 6 wt% | 3.7 V | 454／28 nm | 22.4 | 18.5 | 24.0% | (0.158, 0.151) |
| DABNA-PXZ | 9 wt% | 3.6 V | 454／33 nm | 21.1 | 18.4 | 21.7% | (0.158, 0.154) |
| DABNA-CN-PXZ | 3 wt% | 3.2 V | 447／24 nm | 11.2 | 11.0 | 22.2% | (0.152, 0.041) |
| DABNA-CN-PXZ | 6 wt% | 3.2 V | 447／24 nm | 12.6 | 12.3 | 23.8% | (0.151, 0.043) |
| DABNA-CN-PXZ | 9 wt% | 3.2 V | 448／24 nm | 12.7 | 12.5 | 24.4% | (0.150, 0.046) |

DABNA-PXZ 从 3 wt% 提到 9 wt% 时 EL 展宽至 33 nm，峰值 EQE 最佳点在 6 wt%。DABNA-CN-PXZ 三档均为 24 nm；9 wt% 器件 CIE y 与 BT.2020 蓝色的 y 同为 0.046，CIE x 分别为 0.150 和 0.131。作者用最大电流效率除以 CIE y 得到色度效率（ChE）约 276 cd/A。Fig. 4e,f 的 EQE 曲线以电流密度为横轴，主表未列指定亮度 EQE，也未给出运行寿命。[^6][^3]

## 与现有 Wiki 的关联

- [[hatakeyama-2016|DABNA-1 原始研究]]是本文母核和 SRCT 对照。[[oda-2022-dabna-cn|Oda 的 CN 取代纯绿研究]]、[[xue-2025-cn-mcnbn|Xue 的 CN 修饰纯绿研究]]和[[wang-2026-bn-methyl|甲基化深蓝研究]]是合成设计段引用的先例。[^1][^7]
- [[huang-2026-dabna-tp-dipxz|DABNA-TP-DiPXZ]]是文中引用的同组前作。两篇都有 20 nm PPF 发光层及 3／6／9 wt% 直掺系列。TP-DiPXZ 采用外围给体与构象筛选，本文以苯氧嗪和氰基的三路 LRCT 设计提出解释。[[fan-2025-fmo-blue|Fan 的前线轨道调节研究]]对应本文器件能级匹配讨论。[^1][^6][^7]
- [[hua-2026-dcz-dan-mr|DCz-MR／DAn-MR]]和[[fathima-2026-bn-me-btcz|BN-Me-BTCz]]的参考文献列有本文 DOI。

## 文件版本与证据范围

Shan Huang 等，*Angewandte Chemie International Edition* 65(20)，e9652615（2026），[期刊正式版](https://doi.org/10.1002/anie.9652615)。本地 10 个电子页与正文页码相同。SI 为期刊所列的 anie72106-sup-0001-SuppMat.docx，公开下载入口返回 403，当前数据均有主文证据。[^8]

::: wiki-sources
[^1]: [电子页 2，2.1 合成与结构设计](../raw/imports/papers/huang-2026-dabna-cn-pxz.pdf#page=2)。
[^2]: [电子页 5，Table 1、Fig. 3 和电化学](../raw/imports/papers/huang-2026-dabna-cn-pxz.pdf#page=5)。
[^3]: [电子页 7，Fig. 4 和 Table 2](../raw/imports/papers/huang-2026-dabna-cn-pxz.pdf#page=7)。
[^4]: [原文电子页 1](../raw/imports/papers/huang-2026-dabna-cn-pxz.pdf#page=1) · [DOI](https://doi.org/10.1002/anie.9652615)
[^5]: [电子页 3，Fig. 1–2 计算与结构](../raw/imports/papers/huang-2026-dabna-cn-pxz.pdf#page=3)；[电子页 4，激发态、极性和低温能隙正文](../raw/imports/papers/huang-2026-dabna-cn-pxz.pdf#page=4)。
[^6]: [电子页 6，薄膜动力学与器件正文](../raw/imports/papers/huang-2026-dabna-cn-pxz.pdf#page=6)。
[^7]: [电子页 8，文献 1](../raw/imports/papers/huang-2026-dabna-cn-pxz.pdf#page=8)；[电子页 9，文献 24–27 和 46](../raw/imports/papers/huang-2026-dabna-cn-pxz.pdf#page=9)。
[^8]: [电子页 10，Supporting Information](../raw/imports/papers/huang-2026-dabna-cn-pxz.pdf#page=10)。
:::
