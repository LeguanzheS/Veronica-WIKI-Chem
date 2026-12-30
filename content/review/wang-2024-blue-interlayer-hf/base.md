---
page_id: wang-2024-blue-interlayer-hf.md
title: mCBP／PPF 层间敏化的蓝光 OLED
description: 同一终端对照不同敏化剂、主体和层位，收录峰值、定亮度 EQE、FRET 条件与独立寿命器件。
aliases:
- Jianghui Wang 2024
- interlayer sensitization
- BNCz-pTPA
- TBCz-XT
- PPCzTrz
- DMAC-DPS
keywords:
- 蓝光
- 层间敏化
- 超荧光
- Förster 能量转移
- 主体极性
- OLED
kind: entry
legacy_kind: paper
---

# mCBP／PPF 层间敏化的蓝光 OLED


在相邻发光层中，低极性 mCBP 承载 1 wt% 蓝光 MR-TADF 终端（10 nm），高极性 PPF 承载 TADF 敏化剂（2 nm）。BNCz-pTPA 的 IS3 采用 10 wt% PPCzTrz，峰值 EQE 为 38.8%，100 和 1,000 cd/m² 时为 31.7% 和 17.9%。同一终端在 1,000 cd/m² 时的最高 EQE 来自用 TBCz-XT 的 IS1，为 23.2%。[^id][^recipe][^table]

## 层位与主体极性对照

IS1–IS9 共用 ITO／HATCN (5)／TAPC (50)／TCTA (5)／mCBP (5)／终端层 (10)／敏化层 (2)／PPF (5)／TmPyPB (40)／LiF (1)／Al (120)，括号厚度为 nm。终端分别是 BNCz-pTPA（IS1–IS3）、ν-DABNA（IS4–IS6）、t-DABNA（IS7–IS9），均在 mCBP 中为 1 wt%。每组依次用 TBCz-XT 20 wt%、DMAC-DPS 20 wt% 和 PPCzTrz 10 wt%，敏化层均用 PPF。IS1–IS9 的所示 EL 光谱在 5 V 测得。[^recipe][^first][^more]

S1–S3 在 mCBP、S4–S6 在 PPF 中将 BNCz-pTPA 和三个敏化剂共掺，EML 20 nm。S7–S9 保留 10 nm 终端层和 2 nm 敏化层，两层均用 mCBP。S10–S12 是单层混合主体对照，终端固定 1 wt% BNCz-pTPA，TBCz-XT 和 DMAC-DPS 的 20 wt% 敏化组各含 39.5 wt% mCBP、39.5 wt% PPF，10 wt% PPCzTrz 组各含 44.5 wt%。下表的 EQE 顺序为峰值、100 和 1,000 cd/m²，CE／PE 是原表单列值。[^other][^mixed][^table][^si3]

| 器件 | EL (nm) | Vₒₙ (V) | Lmax (cd/m²) | CE (cd/A) | PE (lm/W) | EQE (%) | CIE (x, y) | FWHM (nm) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| IS1 | 492 | 3.0 | 13080 | 54.3 | 53.3 | 35.0 / 33.8 / 23.2 | (0.109, 0.273) | 30 |
| IS2 | 492 | 3.2 | 14290 | 60.1 | 59.0 | 35.7 / 32.0 / 22.6 | (0.111, 0.314) | 30 |
| IS3 | 492 | 3.0 | 18020 | 65.2 | 68.2 | 38.8 / 31.7 / 17.9 | (0.111, 0.314) | 30 |
| IS4 | 470 | 3.2 | 9362 | 20.9 | 19.8 | 24.0 / 20.3 / 13.0 | (0.131, 0.104) | 19 |
| IS5 | 470 | 3.2 | 12680 | 26.9 | 24.8 | 29.6 / 25.1 / 18.0 | (0.131, 0.113) | 18 |
| IS6 | 470 | 3.2 | 13030 | 29.1 | 28.6 | 28.6 / 18.6 / 11.8 | (0.133, 0.128) | 19 |
| IS7 | 462 | 3.0 | 7588 | 22.8 | 23.9 | 25.0 / 13.1 / 6.4 | (0.140, 0.104) | 32 |
| IS8 | 462 | 3.2 | 7813 | 26.3 | 25.8 | 26.2 / 12.6 / 6.0 | (0.135, 0.130) | 29 |
| IS9 | 462 | 3.2 | 8001 | 26.9 | 26.4 | 25.9 / 12.1 / 5.4 | (0.141, 0.125) | 28 |
| S1 | 492 | 3.0 | 24740 | 52.8 | 55.3 | 29.3 / 24.9 / 16.8 | (0.100, 0.367) | 29 |
| S2 | 492 | 3.0 | 24720 | 52.7 | 51.7 | 29.7 / 29.3 / 22.1 | (0.098, 0.363) | 29 |
| S3 | 494 | 3.4 | 27930 | 63.1 | 52.3 | 32.9 / 32.1 / 22.6 | (0.097, 0.410) | 29 |
| S4 | 492 | 3.0 | 28250 | 52.6 | 54.4 | 29.5 / 28.0 / 19.6 | (0.099, 0.359) | 32 |
| S5 | 494 | 3.0 | 20290 | 59.3 | 62.0 | 31.8 / 30.7 / 23.1 | (0.101, 0.386) | 32 |
| S6 | 494 | 3.2 | 19610 | 66.6 | 65.4 | 33.2 / 21.5 / 10.9 | (0.105, 0.421) | 32 |
| S7 | 490 | 3.0 | 18160 | 30.6 | 30.0 | 23.4 / 21.9 / 14.6 | (0.123, 0.199) | 31 |
| S8 | 490 | 3.2 | 14090 | 38.2 | 35.3 | 23.8 / 22.2 / 14.8 | (0.131, 0.284) | 32 |
| S9 | 490 | 3.2 | 19990 | 35.0 | 34.3 | 25.8 / 21.5 / 12.8 | (0.124, 0.219) | 31 |
| S10 | 492 | 2.8 | 45310 | 55.7 | 62.5 | 32.0 / 28.0 / 21.0 | (0.107, 0.333) | 30 |
| S11 | 492 | 3.0 | 38860 | 57.9 | 60.6 | 30.8 / 27.5 / 20.8 | (0.106, 0.386) | 30 |
| S12 | 492 | 2.8 | 36180 | 61.4 | 68.9 | 33.7 / 27.6 / 18.5 | (0.108, 0.362) | 30 |

SI Table S1 的三组直接终端都在 mCBP 中为 1 wt%，其峰值 EQE 为 32.2%、19.0% 和 14.1%。SB1–SB6 仅用敏化剂自身发光，按三种分子和两种主体比较。[^si1]

| 对照 | 发光层（20 nm） | EL (nm) | Vₒₙ (V) | Lmax (cd/m²) | EQE (%) | CIE (x, y) | FWHM (nm) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| — | mCBP／1 wt% BNCz-pTPA | 492 | 3.6 | 26560 | 32.2 / 28.4 / 19.0 | (0.089, 0.387) | 28 |
| — | mCBP／1 wt% ν-DABNA | 470 | 3.8 | 23330 | 19.0 / 15.6 / 12.4 | (0.123, 0.121) | 19 |
| — | mCBP／1 wt% t-DABNA | 464 | 3.8 | 7270 | 14.1 / 7.5 / 2.4 | (0.136, 0.112) | 27 |
| SB1 | mCBP／20 wt% TBCz-XT | 446 | 2.8 | 13060 | 17.8 / 14.5 / 10.4 | (0.150, 0.099) | — |
| SB2 | PPF／20 wt% TBCz-XT | 464 | 3.0 | 18080 | 30.1 / 27.6 / 20.9 | (0.150, 0.182) | — |
| SB3 | mCBP／20 wt% DMAC-DPS | 470 | 3.0 | 15360 | 19.9 / 19.6 / 16.0 | (0.162, 0.241) | — |
| SB4 | PPF／20 wt% DMAC-DPS | 474 | 2.8 | 14430 | 29.8 / 26.4 / 21.9 | (0.165, 0.240) | — |
| SB5 | mCBP／10 wt% PPCzTrz | 454 | 3.2 | 28490 | 20.2 / 15.6 / 12.0 | (0.156, 0.156) | — |
| SB6 | PPF／10 wt% PPCzTrz | 470 | 3.2 | 20170 | 34.1 / 25.9 / 14.8 | (0.166, 0.232) | — |

## 薄膜瞬态与能量转移

以敏化剂发光作为探测对象（340 nm 激发、450 nm 探测），三组 20 nm 的 PPF 单敏化剂膜 I–III 的瞬时寿命依次为 8.2、17.0、10.3 ns；与 mCBP／1 wt% BNCz-pTPA（10 nm）相邻的 2 nm 敏化层膜 IV–VI 对应为 5.9、8.8、6.5 ns。作者将寿命缩短作为供体向终端发生 FRET 的证据之一，两个样品系列的厚度和组分均有差别。[^decay]

原文 Table S2 的半径是按供体的 PL、终端在 10⁻⁵ mol/L 甲苯中的吸收和光谱重叠等建立的模型值。下表 R₀ 单位 nm，斜线顺序为 PPF／mCBP。最后一列保留来源对缺少 MR 终端时的 ΦPL 定义。[^siFET]

| TADF 供体 | BNCz-pTPA | ν-DABNA | t-DABNA | 无 MR 终端 PLQY (%) |
| --- | --- | --- | --- | --- |
| TBCz-XT | 4.47 / 4.23 | 3.70 / 3.69 | 3.29 / 3.41 | 94 / 64 |
| DMAC-DPS | 4.39 / 4.25 | 3.70 / 3.60 | 3.36 / 3.27 | 90 / 70 |
| PPCzTrz | 4.41 / 4.29 | 3.76 / 3.77 | 3.44 / 3.54 | 93 / 73 |

1 wt% BNCz-pTPA 的 mCBP／PPF 膜 PLQY 为 95%／85%，半峰全宽为 26／29 nm。作者结合迁移率、控制组和供体残留发光讨论主体极性及复合区。PPF／mCBP 对照显示，主体匹配和载流子输运会同时影响层间复合位置。[^other][^mixed][^siFET]

## 独立寿命器件

LT1–LT5 使用专门的 MoO₃ (6.5)／Tris-PCz (20)／mCBP (20)／EML／SF3-TRZ (10)／50 wt% SF3-TRZ:Liq (30)／LiF (1)／Al (120)，厚度以 nm 计。初始亮度 1,000 cd/m² 的 LT90 依次为 0.2、4.3、0.3、2.4 和 1.1 h。LT1 双主体跨层、LT2 在 mCBP 共掺、LT3 在 PPF 共掺、LT4 在 mCBP 分层、LT5 混合主体共掺；PPCzTrz 均为 10 wt%，末端 BNCz-pTPA 为 1 wt%。LT2／LT4 在本组同主体架构下可比，电性表 IS3 的效率和 LT1 的寿命分别属于两套器件。[^lifetime][^si1]

## 相关研究

[[chen-2023-bncz-tpa|BNCz-pTPA 的原始研究]]给出该终端及直接 OLED。[[zhang-2020-t-dabna|t-DABNA 与 p4TCzPhBN]]可比较单层配置。[[xu-2026-qoptz-qoad-exciplex|QOPTZ／QOAD 激基复合物敏化]]引用本研究，采用相邻层激基复合物敏化绿光终端。[[lu-2024-bn-tp-exciplex-host|BN-TP 的双组分激基复合物主体]]则把主体及终端置于同一发光层。[^refs]

## 来源信息

[^id]: Jianghui Wang 等，*Light: Science & Applications* 13（2024）139，本地编号 0258。[DOI 10.1038/s41377-024-01490-6](https://doi.org/10.1038/s41377-024-01490-6)。[电子页 1，文章身份和摘要](/moegirl-demo/raw-assets/papers/wang-2024-blue-interlayer-hf.pdf#page=1)。
[^recipe]: [电子页 2，不同主体极性的层间机制示意](/moegirl-demo/raw-assets/papers/wang-2024-blue-interlayer-hf.pdf#page=2)、[电子页 3，Figure 2 和 IS 配方](/moegirl-demo/raw-assets/papers/wang-2024-blue-interlayer-hf.pdf#page=3)。
[^first]: [电子页 4，IS1–IS3 的性质与 Figure 3](/moegirl-demo/raw-assets/papers/wang-2024-blue-interlayer-hf.pdf#page=4)。
[^table]: [电子页 5，Table 1，18 组 OLED 全读数](/moegirl-demo/raw-assets/papers/wang-2024-blue-interlayer-hf.pdf#page=5)。
[^decay]: [电子页 5，Figure 4、六套膜和检测波长](/moegirl-demo/raw-assets/papers/wang-2024-blue-interlayer-hf.pdf#page=5)、[电子页 6，瞬时寿命数值](/moegirl-demo/raw-assets/papers/wang-2024-blue-interlayer-hf.pdf#page=6)。
[^other]: [电子页 6，S1–S9、薄膜比较及迁移讨论的开端](/moegirl-demo/raw-assets/papers/wang-2024-blue-interlayer-hf.pdf#page=6)。
[^mixed]: [电子页 7，迁移率、同层混合主体配方及 Figure 5](/moegirl-demo/raw-assets/papers/wang-2024-blue-interlayer-hf.pdf#page=7)。
[^more]: [电子页 8，ν-DABNA 与 t-DABNA 的六组器件](/moegirl-demo/raw-assets/papers/wang-2024-blue-interlayer-hf.pdf#page=8)、[电子页 9，Figure 6，5 V 光谱](/moegirl-demo/raw-assets/papers/wang-2024-blue-interlayer-hf.pdf#page=9)。
[^lifetime]: [电子页 8，寿命测试专用配方、初始亮度和 LT90](/moegirl-demo/raw-assets/papers/wang-2024-blue-interlayer-hf.pdf#page=8)。
[^refs]: [电子页 11，References 28、31、38、41–42](/moegirl-demo/raw-assets/papers/wang-2024-blue-interlayer-hf.pdf#page=11)。
[^si1]: [Word PDF 呈现第 9 页，Table S1 和 Figure S18](/moegirl-demo/raw-assets/papers/wang-2024-blue-interlayer-hf-si.pdf#page=9)。官方补充材料格式为 DOCX，页位指 Microsoft Word 导出的 PDF 呈现。原件可下载为 [原始 DOCX](/moegirl-demo/raw-assets/papers/wang-2024-blue-interlayer-hf-si-original.docx)，见[出版社文件](https://static-content.springer.com/esm/art%3A10.1038%2Fs41377-024-01490-6/MediaObjects/41377_2024_1490_MOESM1_ESM.docx)。
[^si3]: [Word PDF 呈现第 10 页，Table S3，S10–S12 的完整数表](/moegirl-demo/raw-assets/papers/wang-2024-blue-interlayer-hf-si.pdf#page=10)。
[^siFET]: [Word PDF 呈现第 3 页，公式 (1) 和 Figure S1](/moegirl-demo/raw-assets/papers/wang-2024-blue-interlayer-hf-si.pdf#page=3)、[Word PDF 呈现第 7 页，Figures S11–S13 的场依赖迁移率](/moegirl-demo/raw-assets/papers/wang-2024-blue-interlayer-hf-si.pdf#page=7)、[Word PDF 呈现第 10 页，Table S2 的 ΦPL、J 和 R₀](/moegirl-demo/raw-assets/papers/wang-2024-blue-interlayer-hf-si.pdf#page=10)。
