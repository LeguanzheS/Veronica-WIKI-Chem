---
page_id: tian-2025-pbn-dpot-copolymers.md
kind: entry
title: Tian 2025 · PBNxDPOTy 非共轭共聚物与溶液 OLED
description: 追踪四种纯聚合物薄膜与四档 CzAcSF 器件，区分聚合物单元摩尔组成、外部掺量和电激发的时间分辨结果。
aliases:
- PBNxDPOTy
- PBN1DPOT99
- PBN3DPOT97
- PBN5DPOT95
- PBN10DPOT90
- Tian 2025 DBNCz
keywords:
- MR-TADF
- 聚苯乙烯
- 非共轭共聚物
- DBNCz
- DPOT
- 空间电荷转移
- 溶液加工
legacy_kind: paper
---

# Tian 2025 · PBNxDPOTy 非共轭共聚物与溶液 OLED


Tian 等把有机硼 MR 侧基与 DPOT 受体侧基共聚，比较共聚组成、纯膜光谱及掺杂器件。聚合物内部的摩尔组成和发光层中的质量掺量分别记录。[^identity][^structure]

## 共聚物化学组成

Fig. 1 给出聚苯乙烯主链及两种侧基。DBNCz 是本文结构图所定义的有机硼 MR 单元，DPOT 是含三嗪和膦氧的受体单元。作者按 DBNCz:DPOT＝1:99、3:97、5:95、10:90 的摩尔组成讨论四种聚合物，并报告数均分子量 18–21 kDa、分散系数 1.42–1.51 和分解温度超过 360 °C 的系列范围。名称中的数字表示聚合物内部的两类单元组成。[^structure]

## 纯膜光谱和模型低聚体

| 聚合物 | 室温纯膜 PL 峰（nm） | FWHM（nm） |
|---|---:|---:|
| PBN1DPOT99 | 489 | 28 |
| PBN3DPOT97 | 493 | 34 |
| PBN5DPOT95 | 495 | 42 |
| PBN10DPOT90 | 497 | 53 |

四种纯共聚物膜的延迟组分寿命在 9.31–9.72 μs，PLQY 均超过 89%。99.6% 对应 **PBN10DPOT90 的纯膜**。逐材料的寿命与其他 PLQY 精确值需补充资料 Table S3，本页只录主文可读数据。Fig. 2d 是 PBN3DPOT97 的光激发 TRES，原文讨论 50–300 K 的演变。[^pristine]

Fig. 3 的计算对象是含两个 DPOT 和一个 DBNCz 的低聚体。HOMO/LUMO 分别为 −4.582/−2.024 eV；模型 S₁/T₁ 为 2.7826/2.4002 eV，计算差约 0.38 eV。模型给出的前线轨道空间分布与 S₁/T₁ 的 DBNCz 局域激发分开解释，也与完整共聚物纯膜的实测光谱条件分别记录。[^model]

## CzAcSF 中四个质量掺量的电致器件

器件层序为 ITO / PEDOT:PSS (60 nm) / PVK (30 nm) / CzAcSF:客体 (30 nm) / TmPyPB (35 nm) / LiF (1 nm) / Al (100 nm)。Table 1 四行都用 **PBN3DPOT97**，外部质量掺量是 1、5、10、15 wt%。电压的三个条件是 10、100、500 cd/m²。电流、功率及外量子效率表列顺序均为峰值、10、100 cd/m²。[^architecture][^table1]

| PBN3DPOT97 掺量 | EL / FWHM（nm） | EQEmax / 10 / 100 cd/m² | 100 cd/m² CIE (x,y) |
|---|---:|---:|---|
| 1 wt% | 490 / 36 | 3.1 / 3.0 / 2.7% | (0.16, 0.40) |
| 5 wt% | 490 / 37 | 4.2 / 4.1 / 4.0% | (0.16, 0.39) |
| 10 wt% | 491 / 39 | 12.7 / 12.2 / 11.9% | (0.16, 0.38) |
| 15 wt% | 491 / 41 | 8.8 / 8.7 / 7.5% | (0.16, 0.36) |

10 wt% 的最高亮度为 1024.6 cd/m²，峰值电流效率 23.9 cd/A、功率效率 20.7 lm/W。该器件在 400 cd/m² 时的 EQE 正文表述为高于 10.6%，相对峰值衰减 16.5%。摘要将 12.7%、39 nm 和 (0.16, 0.40) 并列，主文 Table 1 与 Fig. 4b 将 (0.16, 0.40) 归于 1 wt%，10 wt% 则为 (0.16, 0.38)。以上保留原出处。[^identity][^structure][^table1]

Fig. 5 的电激发时间分辨 EL 在 0–20 μs 切窗给出 49、53、47、52 nm 的图示谱宽，与稳态 Table 1 分开呈现。主文还描述较高客体掺量的 EL 衰减变长，并把这一行为与链间 CT 激子联系。这里的电激发结果和 Fig. 2 的光激发 TRES 对应不同实验。[^pristine][^table1][^tres-el]

## 相关研究与数据范围

- [[luo-2024-pczdbn-polymer|Luo 2024 的共轭 PCzDBN 聚合物]] 是 Ref. 40 与 Fig. 4d 的工艺对照。[[hua-2025-psi-polymers|Hua 2025 的 Si–C 间隔聚合物]] 是在部分共轭主链与发光单元间使用饱和间隔的对照，另有独立敏化配方。[^structure][^table1][^references1]
- [[bian-2022-tcbndadpo|Bian 2022 的膦氧官能化 MR 发光体]] 是 Ref. 22，可对照膦氧作为小分子取代基和作为独立共聚物单元。[[hatakeyama-2016|Hatakeyama 2016 的 DABNA-1]] 是 Ref. 27 的早期 MR 框架。[^identity][^references1]

RSC 出版页列有 SI PDF，本次未取得可保存核验的原件。主文的数据可用性段也说明研究数据受存取限制。本页报告的 Table S2–S6 表号只指示原文给出的查找位置。[^tres-el][^publisher]

## 来源信息

Rundong Tian、Zhi Yang、Zihan Wang、Jinxin Dong、Weihao Li、Guangfu Li、Hui Xu，*Journal of Materials Chemistry C* **13** (2025), 16946–16953，DOI `10.1039/d5tc02304a`。

[^identity]: [主文电子页 1（印刷 16946）](/moegirl-demo/raw-assets/papers/tian-2025-pbn-dpot-copolymers.pdf#page=1)，DOI、摘要和引言。
[^structure]: [主文电子页 2](/moegirl-demo/raw-assets/papers/tian-2025-pbn-dpot-copolymers.pdf#page=2)，Fig. 1 与组成。
[^pristine]: [主文电子页 3](/moegirl-demo/raw-assets/papers/tian-2025-pbn-dpot-copolymers.pdf#page=3)，Fig. 2 和纯膜光致发光。
[^model]: [主文电子页 4](/moegirl-demo/raw-assets/papers/tian-2025-pbn-dpot-copolymers.pdf#page=4)，Fig. 3 和模型低聚体。
[^architecture]: [主文电子页 4](/moegirl-demo/raw-assets/papers/tian-2025-pbn-dpot-copolymers.pdf#page=4)，器件配方与湿法层序。
[^table1]: [主文电子页 5](/moegirl-demo/raw-assets/papers/tian-2025-pbn-dpot-copolymers.pdf#page=5)，Fig. 4 和 Table 1。
[^tres-el]: [主文电子页 6](/moegirl-demo/raw-assets/papers/tian-2025-pbn-dpot-copolymers.pdf#page=6)，Fig. 5 的瞬态 EL 和数据可用性说明。
[^references1]: [主文电子页 7](/moegirl-demo/raw-assets/papers/tian-2025-pbn-dpot-copolymers.pdf#page=7)，Refs. 22、27、40。
[^references2]: [主文电子页 8](/moegirl-demo/raw-assets/papers/tian-2025-pbn-dpot-copolymers.pdf#page=8)，Refs. 47–52。
[^publisher]: [RSC 出版页](https://doi.org/10.1039/d5tc02304a)。