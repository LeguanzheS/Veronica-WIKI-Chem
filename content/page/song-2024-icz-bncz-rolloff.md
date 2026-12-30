---
page_id: song-2024-icz-bncz-rolloff.md
title: p／m／dm-ICz-BNCz 的位点异构与 OLED 高亮度效率
aliases:
  - p-ICz-BNCz
  - m-ICz-BNCz
  - dm-ICz-BNCz
  - Shi-Quan Song 2024
  - '0211'
  - 10.1002/adom.202400200
keywords:
  - 吲哚并咔唑
  - DtBuCzB
  - 取代位点
  - 绿色 OLED
  - 2,6-DCzPPy
  - 效率滚降
  - RISC
index_blocks:
  - mr-residence-evidence
---

# p／m／dm-ICz-BNCz 的位点异构与 OLED 高亮度效率

## 简介

::: wiki-intro
Song、Yip 等把吲哚并咔唑（ICz）增接到 DtBuCzB：相对于硼取代苯环的对位、间位和双间位分别为 p-、m-、dm-ICz-BNCz。Fig. 1 和 Scheme 1 可逐个核对，外围连接通过 Suzuki 偶联。B3LYP/6-31G(d) 优化构型中核心与 ICz 的二面角依次为 43.45°、45.20° 和 51.10°。计算振子强度依次为 0.3811、0.3129、0.3248，主文讨论间位增强的电荷转移成分。[^1][^2][^3]
:::

::: wiki-infobox
- DOI：10.1002/adom.202400200[^4]
- 原文篇幅：8 页（PDF）[^4]
:::

## 溶液、薄膜与 RISC

| 分子 | 稀甲苯吸收峰／PL 峰／FWHM | 77 K ΔE_ST | 5 wt% 膜 PL 峰／FWHM／PLQY | 膜 τ_p／τ_d | 膜 k_RISC（s⁻¹） | 膜水平偶极比例 |
| --- | --- | ---: | --- | --- | ---: | ---: |
| p-ICz-BNCz | 468／484／24 nm | 0.18 eV | 493 nm／31 nm／94.5% | 8.1 ns／61.4 μs | 2.14 × 10⁴ | 72.5% |
| m-ICz-BNCz | 483／508／38 nm | 0.12 eV | 519 nm／40 nm／90.3% | 5.5 ns／14.9 μs | 5.69 × 10⁴ | 65% |
| dm-ICz-BNCz | 498／526／41 nm | 0.13 eV | 535 nm／46 nm／93.6% | 5.3 ns／19.0 μs | 6.81 × 10⁴ | 74.5% |

溶液为 1 × 10⁻⁵ M 甲苯，低温能隙按 77 K 荧光与磷光起始边。薄膜主体为 2,6-DCzPPy，速率由瞬态和量子产率估算。Table 1 的 k_r 为 0.80／1.35／1.18 × 10⁸ s⁻¹，电子页 4 正文给第一、第三个样品 7.97 × 10⁷ 和 1.19 × 10⁸ s⁻¹，分别保留。取向比例来自正文转述 Fig. S33。[^3][^5]

## 直接 OLED

器件统一采用 ITO／HAT-CN（5 nm）／TAPC（40 nm）／mCP（5 nm）／2,6-DCzPPy:5 wt% 发射体（20 nm）／TmPyPB（45 nm）／LiF（1 nm）／Al（100 nm）。原文 Table 2 的开启电压对应 1 cd/m²。[^5][^6]

| 终端 | EL 峰／FWHM | CIE | 开启电压 | 最大亮度 | EQE 最大／1,000／5,000／10,000 cd/m² | PE 最大／1,000／5,000 cd/m² |
| --- | --- | --- | ---: | ---: | --- | --- |
| p-ICz-BNCz | 494／31 nm | (0.11, 0.47) | 3.6 V | 13,681 cd/m² | 32.5／17.0／6.9／3.4% | 90.3／11.0／2.7 lm/W |
| m-ICz-BNCz | 516／40 nm | (0.20, 0.70) | 3.7 V | 32,852 cd/m² | 28.0／19.3／13.0／9.1% | 81.9／45.4／23.2 lm/W |
| dm-ICz-BNCz | 534／46 nm | (0.30, 0.67) | 3.7 V | 38,992 cd/m² | 32.9／25.0／17.7／14.7% | 105.8／64.6／38.3 lm/W |

10,000 cd/m² 是 §2.4 正文另报档位。正文最大 CE 为 77.8／107.0／138.2 cd/A。对位器件在 1,000 cd/m² 的 EQE 在 Fig. 1 写 17.1%，Table 2 与结果正文写 17.0%。高亮度下 dm 终端保持较高效率，作者将此归因于较快的 RISC 和立体位阻，作为对器件结果的解释。[^1][^6][^7]

## 相关研究

- [[luo-2022-vtczbn|VTCzBN／TCz-VTCzBN 的吲哚并咔唑结构]] 是 Ref. 5c。它在 4 wt% 2,6-DCzPPy 中测试两个发射体，本页对照 5 wt% 与外围位点变化。[^7]
- [[liu-2022-tph-bn|TPh-BN、mCz-BN 等外围基团对照]] 是 Ref. 13d，可顺着各自结构图查 mCz-BN 的间位咔唑芳基和本页的间位 ICz。[[liu-2022-2cz-ptz-bn|2Cz-PTZ-BN 的配方与滚降]] 对应 Ref. 8。[^8]
- [[bickerdike-2026-dabna2-triplet-scavenging|DABNA-2 微 OLED 的高电流实验与阈值模型]] 的 Ref. 29 引本篇。其高电流器件研究和本篇的指定亮度 OLED 数据可分别定位。

## 跨文献研究问题

以下专题包含待验证的研究假设，不能视为本文已经证明的结论：

- [[risc-residence-bottleneck|RISC 提高八十五倍，为何延迟寿命只缩短两倍多？]]

::: wiki-sources
[^1]: Shi-Quan Song、Ching-Fai Yip 等，*Advanced Optical Materials* 12（2024），2400200。[Wiley 正式版](https://doi.org/10.1002/adom.202400200) · [电子页 1，题录](../raw/imports/papers/song-2024-icz-bncz-rolloff.pdf#page=1) · [电子页 2，Fig. 1 和制备](../raw/imports/papers/song-2024-icz-bncz-rolloff.pdf#page=2)。本次未取得补充 PDF 原件，正文转述数据以主文页定位。
[^2]: 同文，[电子页 3，Scheme 1 及溶液光谱正文](../raw/imports/papers/song-2024-icz-bncz-rolloff.pdf#page=3)。
[^3]: 同文，[电子页 4，Fig. 2、低温和薄膜数据](../raw/imports/papers/song-2024-icz-bncz-rolloff.pdf#page=4)。
[^4]: [原文电子页 1](../raw/imports/papers/song-2024-icz-bncz-rolloff.pdf#page=1) · [DOI](https://doi.org/10.1002/adom.202400200)
[^5]: 同文，[电子页 5，Fig. 3、Table 1、取向及器件层序](../raw/imports/papers/song-2024-icz-bncz-rolloff.pdf#page=5)。
[^6]: 同文，[电子页 6，Fig. 4 和 Table 2](../raw/imports/papers/song-2024-icz-bncz-rolloff.pdf#page=6)。
[^7]: 同文，[电子页 7，高亮度EQE和Ref. 5c](../raw/imports/papers/song-2024-icz-bncz-rolloff.pdf#page=7)。
[^8]: 同文，[电子页 8，Refs. 8、13d 等](../raw/imports/papers/song-2024-icz-bncz-rolloff.pdf#page=8)。
:::
