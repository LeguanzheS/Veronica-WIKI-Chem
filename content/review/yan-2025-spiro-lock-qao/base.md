---
page_id: yan-2025-spiro-lock-qao.md
kind: entry
title: QAO 羰基发光体的螺环锁与叔丁基屏蔽
description: 比较四个 N/C=O 发光体的取代位置、晶体及二元薄膜，并回查 4/20 wt% 无敏化 OLED。
aliases:
- Hong-Yan Yan
- QAO-TF
- TQAO-TF
- TQAO-F
- TSOQ
- '2502915'
keywords:
- 羰基
- QAO
- 叔丁基
- 螺环锁
- 蓝光 MR-TADF
- 非敏化 OLED
- 激基复合物
legacy_kind: paper
---

# QAO 羰基发光体的螺环锁与叔丁基屏蔽


Yan 等比较四种QAO系发光体的螺环锁与叔丁基位置，并测试两种掺量的直接OLED。

4 wt% TQAO-F 直接 OLED 给出 476 nm、25 nm 与峰值 EQE 31.7%。4 wt% TSOQ 则给出 469 nm、20 nm 和 30.0%，在这一组条件中兼顾较窄蓝光和较高 EQE。

## 螺环锁、叔丁基位置与结晶

四个发光体共用 N/C=O QAO 系列。QAO-TF 的叔丁基只在含芴的锁段，TQAO-TF 在核心和锁段均有叔丁基，TQAO-F 的叔丁基只置于 QAO 核心。TSOQ 对锁段引入含 O 的六元环。合成次序改动、氮羰基构筑、螺锁组装和最后恢复羰基由主文说明。乙醇/DCM 慢扩散单晶图上四个锁段夹角依次标为 126/123/125/120°。相邻发光面则是另一套角度，TQAO-TF/TQAO-F 分别为 10.38/13.66°，QAO-TF 在主文称近似平行。[Figure 1](/moegirl-demo/raw-assets/papers/yan-2025-spiro-lock-qao.pdf#page=2) · [Figure 2 和合成](/moegirl-demo/raw-assets/papers/yan-2025-spiro-lock-qao.pdf#page=3) · [堆积讨论](/moegirl-demo/raw-assets/papers/yan-2025-spiro-lock-qao.pdf#page=4)。

PBE0/def2-SVP-D3(BJ) 计算中，LUMO 主要在 QAO。作者给 QAO-TF 的主要跃迁归属为 HOMO−1 到 LUMO，其余三者为 HOMO 到 LUMO。主文转述的主导扭转模依次为 556/600/599/593 cm⁻¹，Huang–Rhys 因子 0.13/0.11/0.10/0.09。TSOQ 的含氧锁与蓝移是作者结合静电势和电化学结果给出的解释。[Figure 3 和计算设置](/moegirl-demo/raw-assets/papers/yan-2025-spiro-lock-qao.pdf#page=4) · [振动与 CV](/moegirl-demo/raw-assets/papers/yan-2025-spiro-lock-qao.pdf#page=5) · [TSOQ 蓝移讨论](/moegirl-demo/raw-assets/papers/yan-2025-spiro-lock-qao.pdf#page=7)。

## 稀甲苯、77 K 光谱与二元薄膜

| 发光体 | 稀甲苯 PL / FWHM（nm） | 冻结甲苯 S₁ / T₁ / 差（eV） | 2 wt% mCBP 膜 PL / FWHM（nm） | 膜 PLQY（%） | 膜 k_RISC（s⁻¹） |
| --- | --- | --- | --- | --- | --- |
| QAO-TF | 450 / 19 | 2.80 / 2.58 / 0.22 | 461 / 42 | 98 | 4.75×10⁴ |
| TQAO-TF | 466 / 20 | 2.67 / 2.47 / 0.20 | 472 / 23 | 97 | 1.48×10⁴ |
| TQAO-F | 466 / 19 | 2.70 / 2.50 / 0.20 | 473 / 23 | 97 | 1.82×10⁴ |
| TSOQ | 462 / 19 | 2.76 / 2.52 / 0.24 | 469 / 22 | 98 | 1.36×10⁴ |

薄膜 PLQY 在氮气下测量。稀甲苯吸收/荧光、冻结甲苯荧光/磷光、无水 DCM 氮气下 CV 是三类条件。QAO-TF 的 2 wt% 膜 FWHM 在 Table 1 为 42 nm，主文后段写 44 nm。后者作为同一薄膜异文保留。作者用 QAO-TF 核心位阻不足和较强主客体相互作用解释宽化及其较快的 k_RISC。TGA 5% 失重温度分别为 383、361、371、390 °C。[Table 1 与 Figure 4](/moegirl-demo/raw-assets/papers/yan-2025-spiro-lock-qao.pdf#page=5) · [异文与动力学转述](/moegirl-demo/raw-assets/papers/yan-2025-spiro-lock-qao.pdf#page=7)。

## mCBP 中的直接 OLED

层序为 ITO/HAT-CN(10)/TAPC(40)/TCTA(10)/mCBP:x wt% 发光体(20)/TmPyPB(40)/Liq(2.5)/Al(100)，括号单位 nm。4 和 20 wt% 的 Table 2 数据见下表，论文还讨论 2 到 20 wt% 的范围。此表的电流、功率效率和 EQE 均为最大值，主表未给固定亮度的 EQE 数字。开启电压脚注的阈值原印 0.01 mA cm⁻¹，虽然称为电流密度，但量纲存疑，保留原单位并单列异文。[Table 2、Figure 5](/moegirl-demo/raw-assets/papers/yan-2025-spiro-lock-qao.pdf#page=6) · [层序和掺量讨论](/moegirl-demo/raw-assets/papers/yan-2025-spiro-lock-qao.pdf#page=7)。

| 发光体 | wt% | EL / FWHM（nm） | CIE (x, y) | CE / PE / EQE（cd/A、lm/W、%） |
| --- | --- | --- | --- | --- |
| QAO-TF | 4 | 468 / 44 | (0.137, 0.169) | 26.1 / 24.4 / 23.3 |
| QAO-TF | 20 | 480 / 47 | (0.125, 0.256) | 27.2 / 28.3 / 18.9 |
| TQAO-TF | 4 | 472 / 25 | (0.117, 0.180) | 33.4 / 30.8 / 30.9 |
| TQAO-TF | 20 | 476 / 26 | (0.128, 0.204) | 20.5 / 21.6 / 17.9 |
| TQAO-F | 4 | 476 / 25 | (0.116, 0.200) | 35.6 / 33.1 / 31.7 |
| TQAO-F | 20 | 476 / 26 | (0.115, 0.207) | 27.0 / 28.2 / 23.9 |
| TSOQ | 4 | 469 / 20 | (0.119, 0.144) | 28.0 / 25.3 / 30.0 |
| TSOQ | 20 | 470 / 21 | (0.127, 0.161) | 23.6 / 24.3 / 23.8 |

## 相关论文

- [[yu-2023-spiro-qao|QAO 系列前期螺锁]]是 Ref. 13，沿用的是分子设计方法与反应思路。[[cao-2023-cz2co|CZ2CO 的分子内环化]]提供外围叔丁基与光谱对照，见 Ref. 10b。
- [[yu-2024-dpqao-lock-shield|DPQAO-F 的锁定与屏蔽]]是本文 Ref. 14，与 TQAO-F 物质身份及器件条件不同。
- [[wu-2021-host-guest|主客体相互作用研究]]为本文解释宽膜与 RISC 的直接引文 Ref. 4e。

## 来源信息

Hong-Yan Yan 等，*Small* 21（2025），2502915。原题 *Engineering Nitrogen/Carbonyl MR-TADF Emitters: Spiro-Lock and Tert-Butyl Synergy in Narrowband Blue Emission*。[DOI](https://doi.org/10.1002/smll.202502915) · [首页](/moegirl-demo/raw-assets/papers/yan-2025-spiro-lock-qao.pdf#page=1)。

已核对正式论文 9 页。Wiley 列出 DOCX 补充文件，尚未取得原件。附图/表的数据只在主文明确转述时纳入，2 wt% 及其他未列配方的器件逐项数值仍未核取。[补充文件说明与参考文献](/moegirl-demo/raw-assets/papers/yan-2025-spiro-lock-qao.pdf#page=8) · [参考文献续](/moegirl-demo/raw-assets/papers/yan-2025-spiro-lock-qao.pdf#page=9)。
