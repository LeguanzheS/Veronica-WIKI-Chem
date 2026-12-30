---
page_id: zeng-2025-pic-txt-rtp.md
title: 纯有机 3,2-PIC-TXT／XT 室温磷光敏化绿光 OLED
aliases:
  - Jiajie Zeng 2025
  - 3,2-PIC-TXT
  - 3,2-PIC-XT
  - mCPBC
  - eadt7899
keywords:
  - 室温磷光
  - RTP 敏化
  - hyperfluorescence
  - mCPBC
  - BN2
  - tCzphB-Fl
  - tCzphB-Ph
---

# 纯有机 3,2-PIC-TXT／XT 室温磷光敏化绿光 OLED

## 简介

::: wiki-intro
Jiajie Zeng 等将 3,2-PIC-XT 的氧桥受体 xanthone 改为含硫的 thioxanthone，制得 3,2-PIC-TXT。两者是纯有机室温磷光体。作者分别将它们用作独立磷光发射体，以及向 BN2、tCzphB-Fl、tCzphB-Ph 三种绿光 MR-TADF 终端供能的敏化剂。[^1][^2][^3]
:::

::: wiki-infobox
- DOI：10.1126/sciadv.adt7899[^4]
- 原文篇幅：10 页（PDF）[^4]
:::

## 室温磷光证据与材料对照

3,2-PIC-TXT 在 300 K 的纯膜 TRES 中，0 μs 与 3 μs 峰分别为 518 和 538 nm；20 wt% mCPBC 掺杂膜为 502 和 512 nm。后一个红移谱分量与温度依赖动力学一起用于判定磷光。甲苯中另有 513 nm 的氮气下 PL，通氧后强度下降和峰位蓝移。理论计算 S₁–T₁ 差约 0.9 eV，并显示含硫分子 T₁–S₀ 的 SOC 增强，作者据此解释磷光而非将延迟发光归为 TADF。[^2][^5]

| 20 wt% mCPBC 膜 | k_ISC | k_phos | 磷光寿命 | 磷光分量 |
| --- | ---: | ---: | ---: | ---: |
| 3,2-PIC-TXT | 2.5 × 10⁷ s⁻¹ | 6.8 × 10⁵ s⁻¹ | 1.40 μs | 98.3% |
| 3,2-PIC-XT | 1.0 × 10⁷ s⁻¹ | 2.4 × 10⁵ s⁻¹ | 2.36 μs | 64.6% |

3,2-PIC-TXT 的掺杂膜 PLQY 为 97%，磷光量子产率为 95%。3,2-PIC-XT 掺杂膜的磷光量子产率在 Results 写 58%，Discussion 同列写 89.1%。两个数字按各自段落记录，避免把二者默认为同一可靠读数。[^2][^6]

## 直接磷光器件、共掺与夹层敏化

直接和共掺的器件采用 ITO／HATCN (5 nm)／TAPC (50 nm)／TcTa (5 nm)／发光层 (20 nm)／TmPyPB (40 nm)／LiF (1 nm)／Al。基质 mCPBC。直接器件的磷光体是单一发射体，两种有机磷光体为 20 wt%，Ir(ppy)₃ 为 10 wt%。直接器件的峰值／1,000 cd/m² EQE 依次为 33.2%／25.4%、30.8%／26.9%、25.2%／19.2%。Table 1 与 Figure 3 的 4 V 光谱给 3,2-PIC-TXT／XT 分别 508／504 nm，电子页 4 正文的峰位顺序相反。[^5][^3][^7]

下表共掺条件中有机敏化剂为 20 wt%，Ir(ppy)₃ 为 10 wt%，BN2 终端 1 wt%，另两种终端 2 wt%。文中按光谱重叠和器件中几乎没有可见的敏化剂发射解释 FRET，终端承担窄带发光。[^3][^8][^7]

| 终端 | 3,2-PIC-TXT EQE 最大／1,000 cd/m² | 3,2-PIC-XT EQE 最大／1,000 cd/m² | Ir(ppy)₃ EQE 最大／1,000 cd/m² |
| --- | ---: | ---: | ---: |
| BN2 | 43.8%／21.6% | 41.9%／20.9% | 37.0%／26.7% |
| tCzphB-Fl | 43.3%／28.3% | 40.6%／29.3% | 37.7%／30.2% |
| tCzphB-Ph | 40.9%／28.0% | 38.0%／27.5% | 38.0%／30.8% |

另有夹层器件在 2 wt% tCzphB-Fl:mCPBC 发光层两侧放置 2 nm 的 20 wt% 3,2-PIC-TXT:PPF 敏化层。该器件给出 40.2% 峰值 EQE，1,000 cd/m² 时为 30.5%，正文相对滚降 24.1%。这一比较使用两种发光层架构。[^7]

## 专用寿命器件

寿命器件使用 FSFA／BCzPh 和 SF3-TRZ／DPPyA 的独立传输层配置，mCPBC 中终端为 1 wt% tCzphB-Fl。初始亮度 10,000 cd/m² 时，实测 LT80 为 110.1 h（20 wt% 3,2-PIC-TXT）、82.3 h（20 wt% 3,2-PIC-XT）、15 h（无敏化剂）。补充文件暂未取得，页面数据使用主文原表、原图和正文已给读数。[^7][^6]

## 关联论文

- [[liu-2022-multilock-green|tCzphB-Fl／tCzphB-Ph 与 Ir(ppy)₃ 器件]]和 [[qi-2021-bn-peripheral|BN2 外围取代]]分别是相同终端分子的直接引文。[^9]
- [[wang-2026-4cztps|BD-02 敏化 D1-DBN]]提供独立 Pt(II) 磷光敏化剂与蓝光终端的对照，可沿两篇核对发光层组分与读数条件。[^3]
- [Peng 等的 3,2-PIC-XT 原始研究](https://doi.org/10.1002/anie.202405418)是本研究的结构前体和对照来源［46］。[^9]

[[mo-rtp-red-thesis|另一套纯有机室温磷光敏化体系]] 将桥接材料与传输层厚度分别调整，可用于检查效率提升的来源。

相关对照见 [[liu-rtp-sensitizers-review|有机室温磷光敏化综述中的 BN2 与 tCzphB-Fl 条目]]。

::: wiki-sources
[^1]: Jiajie Zeng 等，*Science Advances* 11（2025），eadt7899 · [DOI](https://doi.org/10.1126/sciadv.adt7899) · [电子页 10，出版记录与印载 DOI](../raw/imports/papers/zeng-2025-pic-txt-rtp.pdf#page=10)。
[^2]: [电子页 2，Figure 1、化学结构和薄膜光物理](../raw/imports/papers/zeng-2025-pic-txt-rtp.pdf#page=2)。
[^3]: [电子页 4，Figure 3 和共掺 HF 器件配方](../raw/imports/papers/zeng-2025-pic-txt-rtp.pdf#page=4)。
[^4]: [原文电子页 1](../raw/imports/papers/zeng-2025-pic-txt-rtp.pdf#page=1) · [DOI](https://doi.org/10.1126/sciadv.adt7899)
[^5]: [电子页 3，Figure 2、TRES 与直接发射器件配方](../raw/imports/papers/zeng-2025-pic-txt-rtp.pdf#page=3)。
[^6]: [电子页 7，Figure 5，实测寿命及 Discussion](../raw/imports/papers/zeng-2025-pic-txt-rtp.pdf#page=7)。
[^7]: [电子页 6，Table 1、夹层敏化及寿命实验配置](../raw/imports/papers/zeng-2025-pic-txt-rtp.pdf#page=6)。
[^8]: [电子页 5，Figure 4，敏化剂及终端对照](../raw/imports/papers/zeng-2025-pic-txt-rtp.pdf#page=5)。
[^9]: [电子页 9，参考文献 31、46、58](../raw/imports/papers/zeng-2025-pic-txt-rtp.pdf#page=9)。
:::
