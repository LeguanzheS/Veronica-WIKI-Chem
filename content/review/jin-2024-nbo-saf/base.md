---
page_id: jin-2024-nbo-saf.md
kind: entry
title: NBO-mSAF／NBO-pSAF 的给体位点、双发射与深蓝器件
description: 比较 N/B/O 骨架两个 SAF 异构体的短程和长程电荷转移、薄膜 RISC、直接和 DMAC-DPS 敏化器件。
aliases:
- Jing Jin 2024
- NBO-mSAF
- NBO-pSAF
- 10.1039/d4sc04896b
keywords:
- N/B/O
- 螺吖啶芴
- SRCT
- LRCT
- 溶致变色
- DMAC-DPS
- 深蓝 OLED
legacy_kind: paper
---

# NBO-mSAF／NBO-pSAF 的给体位点、双发射与深蓝器件


Jin 等把同一种螺吖啶芴给体（SAF）接到不对称 N/B/O 核的氧或硼对位，得到 NBO-mSAF 和 NBO-pSAF。6 wt% 26DCzPPy 膜中，两个发光体的 k_RISC 分别为 6.4 × 10⁴ 与 3.41 × 10⁵ s⁻¹。相同主体下直接器件的峰值 EQE 为 29.5% 与 20.5%，其中 pSAF 的 CIE 为 (0.147, 0.048)。[^design][^film][^el]

## 位点与溶液激发态

Fig. 2 的计算给 SAF 与 N/B/O 核的二面角约 88.7°／85.3°。M06-2X/def2-SVP 给 mSAF/pSAF 的 S₁ 为 3.49／3.51 eV，S₂ 为 3.68／3.65 eV；前者为核局域的 ¹SRCT，后者为更长程的 ¹LRCT。作者提出近能的 ³LRCT 可为 RISC 打开间接通道，mSAF 的 T₄、pSAF 的 T₅ 作为主要计算示例。SI Table S3 同时报其它态对的 SOC，但表内未注明单位。通道归属需结合轨道与态能。[^design][^si-theory]

| 发光体 | 稀甲苯吸收／PL 峰（nm） | 主文 PL FWHM（nm） | 2-MeTHF S₁／T₁／ΔE_ST（eV） | CV HOMO／LUMO（eV） |
|---|---:|---:|---:|---:|
| NBO-mSAF | 440 / 458 | 28 | 2.78 / 2.56 / 0.22 | −5.37 / −2.90 |
| NBO-pSAF | 432 / 446 | 28 | 2.83 / 2.64 / 0.19 | −5.41 / −2.91 |

Table 1 的实验 S₁ 从 2-MeTHF 室温荧光起始边得到，T₁ 由同介质 77 K 的磷光起始边估计。DMF 中两异构体分别有 468／552 与 458／562 nm 两带，乙腈中分别为 468／556 与 458／562 nm。作者把长波宽带归为由极性环境稳定的 ¹LRCT，并用 Lippert–Mataga 拟合给出 ¹SRCT 偶极 10.73／11.36 D 和 ¹LRCT 偶极 20.19／20.59 D。SI Table S4 的 pSAF 甲苯带宽为 20 nm，与主文的 28 nm 冲突。[^sol][^si-theory]

## 室温薄膜 PL 与速率

6 wt% 26DCzPPy 膜的 PL 峰／带宽分别为 470/34 nm、452/31 nm。正文描述 pSAF 膜移位时以 448 nm 作溶液起点，但 Table 1 和 SI Table S4 的 pSAF 溶液峰是 446 nm，448 nm 是原始 NBO 的峰。[^sol][^film]

| 发光体 | 薄膜组 | PLQY／ΦPF／ΦDF（%） | τPF／τDF（ns／μs） | kᵣ／kₙᵣ／k_ISC（10⁷ s⁻¹） | k_RISC（10⁴ s⁻¹） |
|---|---|---:|---:|---:|---:|
| NBO-mSAF | 26DCzPPy／6 wt% | 60.0 / 55.0 / 5.0 | 6.9 / 17.1 | 8.0 / 5.3 / 1.2 | 6.4 |
| NBO-mSAF | PPF／6 wt%，无敏化剂 | 55.0 / 42.3 / 12.7 | 11.1 / 22.8 | 3.8 / 3.1 / 2.1 | 5.7 |
| NBO-mSAF | PPF／9 wt% DMAC-DPS，三元光物理膜 | 96.8 / 61.6 / 35.2 | 17.2 / 17.9 | 3.6 / 0.1 / 2.1 | 8.8 |
| NBO-mSAF | PPF／20 wt% DMAC-DPS，三元光物理膜 | 94.5 / 63.1 / 31.4 | 11.7 / 15.8 | 5.4 / 0.3 / 2.8 | 9.5 |
| NBO-pSAF | 26DCzPPy／6 wt% | 52.8 / 45.6 / 7.2 | 2.5 / 3.4 | 18.3 / 16.4 / 5.5 | 34.1 |
| NBO-pSAF | PPF／6 wt%，无敏化剂 | 55.1 / 34.9 / 20.2 | 4.7 / 16.3 | 7.4 / 6.0 / 7.8 | 9.7 |
| NBO-pSAF | PPF／9 wt% DMAC-DPS，三元光物理膜 | 84.8 / 42.1 / 42.7 | 9.9 / 18.3 | 4.2 / 0.8 / 5.1 | 11.0 |
| NBO-pSAF | PPF／20 wt% DMAC-DPS，三元光物理膜 | 90.4 / 39.2 / 51.2 | 11.3 / 15.5 | 3.5 / 0.4 / 5.0 | 14.8 |

薄膜的体相动力学是由寿命和发光量子产率推算。两组无敏化膜都是 6 wt% 发光体；Table 2 与 Fig. S22 对三元膜另列 DMAC-DPS 9%、20%，未独立重述终端的定量配比。器件中的三元末端明确为 1 wt%，所以下面另给配方。[^film][^si-film][^el]

## 八个主文器件

26DCzPPy 直接组为 ITO／TAPC 40／TCTA 5／EML 20／TmPyPB 40／LiF 1／Al 200 nm。PPF 的 HF 发光层由主体、9 或 20 wt% 的 DMAC-DPS、1 wt% 的 MR 发光体组成。OLED 的 V_on 定义在 1 cd/m²。[^el]

| 发光体 | 主体／发光体 wt%／DMAC-DPS wt% | V_on（V） | EL／FWHM（nm） | 最大亮度（cd/m²） | 最大 CE／PE（cd/A／lm/W） | EQE 峰值／100／1,000 cd/m²（%） | CIE (x, y) |
|---|---|---:|---:|---:|---:|---:|---|
| NBO-mSAF | 26DCzPPy / 6% / — | 4.4 | 466/28 | 8,201 | 27.7/19.3 | 29.5/14.2/6.0 | (0.128, 0.114) |
| NBO-mSAF | PPF / 6% / — | 3.4 | 472/34 | 2,857 | 21.9/20.2 | 17.7/5.2/1.7 | (0.120, 0.180) |
| NBO-mSAF | PPF / 1% / 9 | 3.2 | 462/34 | 3,631 | 26.4/26.0 | 24.7/11.3/7.0 | (0.142, 0.127) |
| NBO-mSAF | PPF / 1% / 20 | 3.0 | 464/38 | 6,408 | 32.4/34.0 | 26.7/16.4/11.7 | (0.137, 0.154) |
| NBO-pSAF | 26DCzPPy / 6% / — | 4.5 | 451/26 | 4,639 | 11.0/7.7 | 20.5/11.0/5.7 | (0.147, 0.048) |
| NBO-pSAF | PPF / 6% / — | 3.8 | 456/32 | 1,029 | 13.0/10.7 | 16.1/3.9/1.2 | (0.142, 0.087) |
| NBO-pSAF | PPF / 1% / 9 | 3.4 | 454/33 | 2,671 | 18.7/16.3 | 23.4/10.4/5.5 | (0.146, 0.089) |
| NBO-pSAF | PPF / 1% / 20 | 3.2 | 451/38 | 3,767 | 27.4/26.9 | 25.2/12.8/8.5 | (0.154, 0.117) |

在 1,000 cd/m² 下，mSAF 的 26DCzPPy 直接与 PPF／20 wt% DMAC-DPS 三元器件分别为 6.0% 与 11.7%，pSAF 分别为 5.7% 与 8.5%。配方间同时有主体和末端分数变化。Table 3 的峰值和亮度档可用于计算各自的相对滚降。主文无可登记的运行寿命数据。[^el][^rolloff]

## SI 二元掺量系列

| 发光体 | 主体／发光体 wt% | V_on（V） | EL／FWHM（nm） | 最大亮度（cd/m²） | 最大 CE／PE（cd/A／lm/W） | EQE 峰值／1,000 cd/m²（%） | CIE (x, y) |
|---|---|---:|---:|---:|---:|---:|---|
| NBO-mSAF | 26DCzPPy / 3% | 4.4 | 464/27 | 6,892 | 21.6/15.4 | 25.9/6.4 | (0.133, 0.094) |
| NBO-mSAF | 26DCzPPy / 10% | 4.4 | 467/29 | 7,282 | 24.4/17.4 | 24.9/4.7 | (0.129, 0.121) |
| NBO-pSAF | 26DCzPPy / 3% | 4.6 | 449/25 | 3,355 | 8.2/5.6 | 17.2/4.9 | (0.149, 0.043) |
| NBO-pSAF | 26DCzPPy / 10% | 4.6 | 451/25 | 4,347 | 10.7/7.3 | 19.5/4.4 | (0.147, 0.050) |
| NBO-mSAF | PPF / 3% | 4.2 | 468/34 | 1,157 | 12.5/9.4 | 11.5/1.1 | (0.126, 0.147) |
| NBO-mSAF | PPF / 10% | 3.6 | 472/34 | 2,276 | 16.1/14.0 | 13.2/1.5 | (0.125, 0.174) |
| NBO-pSAF | PPF / 3% | 4.6 | 454/32 | 593 | 9.8/6.7 | 14.2/2.1（异文） | (0.144, 0.069) |
| NBO-pSAF | PPF / 10% | 4.0 | 456/32 | 1,188 | 12.6/9.9 | 13.4/1.1 | (0.145, 0.105) |

两种主体的 6 wt% 行和主文重合。SI Table S8 对 3 wt% pSAF／PPF 同时报最大亮度 593 cd/m² 和 1,000 cd/m² 的 EQE 2.1%，后者按原印异文保留。[^si-doping]

## 与其他论文的关系

- [[liu-2022-nbo|Liu 等的 NBO 前作]]由本文引文 22 直接指向。该前作测得的 NBO 物性在本文作为母体参照，本页的实验记录对应两个新增 SAF 异构体。[^prior]
- [[huang-2026-dabna-cn-pxz|DABNA-CN-PXZ 多 LRCT 通道]]和 [[hou-2025-tdabna-substituents|t-DABNA 取代基与深蓝器件]]均引用了本篇。前者采用另一 N/B 多重共振骨架比较所设计的 LRCT 通道，后者比较不同 B 对位取代和器件条件。[^later]
- [[deng-2026-bno-nps-preprint|BNO-NPS 预印本]]也直接引用了该 DOI，可与其不同 N/B/O 供体组合及敏化配方并读。[^later]

## 来源信息

Jing Jin、Zhaolong He、Di Liu 等，Chemical Science 15（2024），18135–18145。电子页 1 对应印刷页 18135。[正式论文 DOI](https://doi.org/10.1039/d4sc04896b) · [本地论文](/moegirl-demo/raw-assets/papers/jin-2024-nbo-saf.pdf#page=1) · [本地补充信息](/moegirl-demo/raw-assets/papers/jin-2024-nbo-saf-si.pdf#page=1) · [PMC 开放补充原件](https://pmc-oa-opendata.s3.amazonaws.com/PMC11472771.2/SC-015-D4SC04896B-s001.pdf)。

[^design]: [电子页 3，分子设计和位点](/moegirl-demo/raw-assets/papers/jin-2024-nbo-saf.pdf#page=3) · [电子页 4，Fig. 2 及 CV](/moegirl-demo/raw-assets/papers/jin-2024-nbo-saf.pdf#page=4)。
[^sol]: [电子页 5，Table 1、Fig. 3 溶液和膜光谱](/moegirl-demo/raw-assets/papers/jin-2024-nbo-saf.pdf#page=5)。
[^film]: [电子页 6，Table 2、溶致变色与膜动力学正文](/moegirl-demo/raw-assets/papers/jin-2024-nbo-saf.pdf#page=6)。
[^si-theory]: [SI 电子页 24，Table S2](/moegirl-demo/raw-assets/papers/jin-2024-nbo-saf-si.pdf#page=24) · [SI 电子页 25，Table S3/S4](/moegirl-demo/raw-assets/papers/jin-2024-nbo-saf-si.pdf#page=25) · [SI 电子页 26，Table S5/S6](/moegirl-demo/raw-assets/papers/jin-2024-nbo-saf-si.pdf#page=26)。
[^si-film]: [SI 电子页 23，Fig. S22](/moegirl-demo/raw-assets/papers/jin-2024-nbo-saf-si.pdf#page=23)。
[^el]: [电子页 7，直接器件与层序](/moegirl-demo/raw-assets/papers/jin-2024-nbo-saf.pdf#page=7) · [电子页 8，Table 3](/moegirl-demo/raw-assets/papers/jin-2024-nbo-saf.pdf#page=8) · [电子页 9，HF 器件](/moegirl-demo/raw-assets/papers/jin-2024-nbo-saf.pdf#page=9)。
[^rolloff]: [电子页 10，滚降和机理讨论](/moegirl-demo/raw-assets/papers/jin-2024-nbo-saf.pdf#page=10)。
[^si-doping]: [SI 电子页 27，Table S7 与 S8](/moegirl-demo/raw-assets/papers/jin-2024-nbo-saf-si.pdf#page=27)。
[^prior]: [电子页 11，本文参考文献 22](/moegirl-demo/raw-assets/papers/jin-2024-nbo-saf.pdf#page=11) · [Liu 2022 电子页 3，Table 1](/moegirl-demo/raw-assets/papers/liu-2022-nbo.pdf#page=3)。
[^later]: [Huang 2026 电子页 9](/moegirl-demo/raw-assets/papers/huang-2026-dabna-cn-pxz.pdf#page=9) · [Hou 2025 电子页 8](/moegirl-demo/raw-assets/papers/hou-2025-tdabna-substituents.pdf#page=8) · [Deng 2026 电子页 20](/moegirl-demo/raw-assets/papers/deng-2026-bno-nps-preprint.pdf#page=20)。
