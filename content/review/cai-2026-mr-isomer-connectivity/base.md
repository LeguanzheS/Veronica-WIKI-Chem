---
page_id: cai-2026-mr-isomer-connectivity.md
kind: entry
title: Cai 与 Walia 2026 · MR-TADF 异构体的连接位点、色移与寿命
description: 比较单硼模型及双硼 DABNA 异构体的碳碳连接位置、电子相关和光谱动力学，记录深蓝及绿光的直接与敏化 OLED。
aliases:
- MR-Cz-1
- MR-Cz-2
- MR-DCz-1
- MR-DCz-2
- ν-DABNA-Cz
- v-DABNA-Cz
- g-DABNA
- g-DABNA-Cz
- x-DABNA
keywords:
- MR-TADF
- 同分异构体
- 电子相关
- 单硼
- 双硼
- 深蓝 OLED
- 绿光 OLED
- 敏化
legacy_kind: paper
---

# Cai 与 Walia 2026 · MR-TADF 异构体的连接位点、色移与寿命



Xinliang Cai、Rajat Walia、Weixiong Guo、Yexuan Pu、Jinbei Wei、Xian-Kai Chen、Yue Wang，*Chemical Science* **17** (2026), 13988–13996，DOI `10.1039/d6sc02775j`。旧库编号 0718，主文 9 个电子页，出版商原生 SI 57 页。[^identity]

## 单硼模型的碳碳连接位点

以 DABNA-1 为原型，作者比较中心苯环与侧苯环连接（C–S）的 MR-Cz-1 与侧苯环彼此连接（S–S）的 MR-Cz-2，并用额外成环的 MR-DCz-1／2 检查趋势。在本文的单硼对照中，MR-Cz-1 相对 DABNA-1 由 453 nm 蓝移至 445 nm，MR-Cz-2 红移至 469 nm；MR-DCz-1／2 分别为 462／474 nm。这里的 C、S 指中心环和侧环。[^models][^model-sol]

| 单硼材料 | 甲苯 PL / FWHM（nm） | 77 K ΔE_ST（eV） | PhCzBCz 膜 PL / FWHM（nm） | 膜 PLQY | 膜 τTADF（μs） | 膜 kRISC（×10³ s⁻¹） |
|---|---:|---:|---:|---:|---:|---:|
| MR-Cz-1 | 445 / 25 | 0.25 | 451 / 32 | 91% | 3722 | 0.4 |
| DABNA-1 | 453 / 25 | 0.19 | 460 / 27 | 90% | 158 | 7.3 |
| MR-DCz-1 | 462 / 25 | 0.21 | 468 / 33 | 90% | 597 | 2.3 |
| MR-Cz-2 | 469 / 23 | 0.16 | 473 / 29 | 92% | 106 | 11.4 |
| MR-DCz-2 | 474 / 24 | 0.14 | 483 / 31 | 91% | 88 | 14.1 |

甲苯浓度 1×10⁻⁵ M，室温谱与 77 K 荧光及冻结甲苯磷光起始值各按表注。PhCzBCz 膜均为 1 wt% 客体。速率按 SI 电子页 18 从量子产率与寿命推得，采用单重态内转换主导非辐射衰减的近似。单硼器件以相同掺量在 30 nm PhCzBCz 发光层比较，SI Table S1 完整给出五组数据。依表顺序，峰值／100／1000 cd/m² 的 EQE 分别为 12.5／10.1／6.7、16.8／13.4／7.0、13.1／11.8／6.8、17.6／16.6／9.7、17.9／15.2／11.1%。单硼器件 EQE 采用朗伯分布假设估算。[^model-sol][^model-film][^si-dev-model][^si-kinetics][^si-model-el]

## 电子相关与异构体调色

对五种单硼异构体，CIS 的绝对 S₁ 能量偏高，且未重现完整色移次序。STEOM-DLPNO-CCSD 给出 2.97／2.94／2.86／2.86／2.81 eV。双电子双轨道积分和 CC−CIS 相关贡献的分解表明，MR-Cz-1 相对 DABNA-1 的相关稳定化减弱，而 MR-Cz-2 的色移还受积分项本身降低影响。两个 MR-DCz 异构体仅积分项接近，相关贡献 −1.55 和 −1.63 eV 有区分。SI Tables S2–S4 分列计算结果与实验基准；同一实验 S₁、T₁ 和 ΔE_ST 由主文 Table 1 提供观测入口。[^model-sol][^model-film][^structure-theory][^si-method][^si-theory-cc][^si-theory-td][^si-theory-h]

## 双硼结构和 1 wt% 掺杂膜

| 双硼材料 | 甲苯 PL / FWHM（nm） | 77 K ΔE_ST（eV） | PhCzBCz 膜 PL / FWHM（nm） | 膜 PLQY | 膜 τTADF（μs） |
|---|---:|---:|---:|---:|---:|
| ν-DABNA | 466 / 16 | 0.04 | 470 / 19 | 97% | 3.0 |
| Cz-DBMR | 477 / 16 | 0.02 | 484 / 19 | 98% | 2.5 |
| ν-DABNA-Cz | 448 / 16 | 0.22 | 452 / 18 | 97% | 234.2 |
| g-DABNA | 539 / 23 | 0.19 | 542 / 27 | 96% | 2950.1 |
| g-DABNA-Cz | 495 / 21 | 0.14 | 497 / 23 | 96% | 82.3 |
| x-DABNA | 520 / 24 | 0.17 | 521 / 28 | 97% | 1392.4 |

主文以经典双硼 ν-DABNA 和 Cz-DBMR 作连接骨架对照。中央成环的 ν-DABNA-Cz 蓝移，改变硼原子相对连接位置的 g-DABNA 红移，在后者上引入相应连接得到 g-DABNA-Cz。x-DABNA 是文中用于绿光器件的非对称双硼成员。上表逐行以 SI Tables S5–S6 为准，本文测试条件保留：例如 Cz-DBMR 的 477 nm 为本篇甲苯谱，前作器件与光谱入口见相关文献。[^dual-structure][^si-dual-sol][^si-dual-film][^references2]

正文电子页 5 一处称绿光结构为 x-DABNA-Cz，Fig. 4、后续器件、SI Scheme S5 及表格均用 x-DABNA，本页采用后者。正文这段把双硼实验能隙指向 Table S4，实际在 SI Table S5。S5 的 x-DABNA LUMO 印为 2.80 eV，而同表脚注使用的 HOMO + Eg 和 Fig. 5a 给出 −2.8 eV，两条保留原出处。[^dual-names][^dual-structure][^device][^si-synth-dual][^si-theory-h][^si-dual-sol]

主文电子页 6 依材料次序列出的 g-DABNA／g-DABNA-Cz 瞬时寿命与 SI Table S6 互换，其 g-DABNA／x-DABNA 延迟寿命也与 S6 互换。正文清单分别为 7.4／7.2 ns 和 1392.4／2950.1 μs，具名 S6 行分别为 7.2／7.4 ns 和 2950.1／1392.4 μs。Figure S45 曲线 d、f 时间轴分别是 ms，图注的 c/e 又重复 ν-DABNA-Cz，宜配合 S6 具名行阅读。S6 的 Cz-DBMR 瞬时与延迟荧光分量写作 43.8% 与 44.2%，其和 88.0% 与同一行总 PLQY 98% 不符。以上分歧进入报道差异记录。[^dual-structure][^si-dual-names][^si-dual-decay][^si-dual-film]

## 直接发光、两种敏化方式与寿命

A–D 共用 ITO / TAPC (45 nm) / TCTA (5 nm) / MCP (5 nm) / EML (30 nm) / DPEPO (5 nm) / TmPyPb (30 nm) / LiF (1 nm) / Al (100 nm)，发光层以 PhCzBCz 为主体、客体 1 wt%。A、B 直接发光，C 加 25 wt% 有机 TADF 敏化剂 m-4TCzPhBN，D 加 25 wt% 磷光敏化剂 Ir(ppy)₃。[^dual-structure][^device]

| 器件 | 发射及敏化 | EL / FWHM（nm） | EQEmax / 100 / 1000 cd/m² | CIE (x, y) |
|---|---|---:|---:|---|
| A | ν-DABNA-Cz 直接 | 451 / 19 | 32.0 / 12.9 / 3.9% | (0.138, 0.057) |
| B | x-DABNA 直接 | 522 / 28 | 29.9 / 14.6 / 9.1% | (0.208, 0.724) |
| C | ν-DABNA-Cz，m-4TCzPhBN | 451 / 19 | 33.8 / 27.1 / 16.2% | (0.141, 0.079) |
| D | x-DABNA，Ir(ppy)₃ | 524 / 29 | 32.5 / 31.9 / 27.4% | (0.242, 0.711) |

单列的三元敏化膜 Table S7 记录两种 1 wt% 终端的 98% PLQY、100.1／48.4 μs 延迟寿命和 2.4／54.0 ×10⁴ s⁻¹ 的表列有效速率，表中未给这些膜的敏化剂质量比。[^si-sens][^si-sens-film]

1033 h（ν-DABNA-Cz）和 2106 h（x-DABNA）的 LT50 是采用另一个稳定层序、从 10 mA/cm² 实测按 n=1.7 换算至初始 1000 cd/m² 的值。SI Figure S52 的结构为 ITO/HATCN (10 nm)/HTL (30 nm)/EBL (10 nm)/BH:25% 敏化剂:1 wt% 终端 (25 nm)/HBL (10 nm)/ETL (35 nm)/Liq (2 nm)/Al (100 nm)。该寿命试验在观测条件中单独标记。[^device][^si-life]

## 同库关联及原论文

- [[hatakeyama-2016|Hatakeyama 2016 的 DABNA-1]] 是本文 Ref. 21 与单硼异构体的结构原型。其 Table 1 的老实验按原膜条件查阅。[^models][^references]
- [[naveen-2023-dbmr|Naveen 2023 的 Cz-DBMR]] 是本文 Ref. 30 对照的双硼异构先例。其光谱与器件参数按前作的条件查看。本文 Ref. 29 指向 [Kondo 2019 关于 ν-DABNA 的报告](https://doi.org/10.1038/s41566-019-0476-5)。[^dual-structure][^references2]
- [[pershin-2019-exchange|Pershin 2019 的电子相关和交换能分析]] 是本文 Ref. 27，为比较 MR 发光体中的相关效应提供理论来源。[^structure-theory][^references2]
- [[cai-2023-bn-r|Cai 2023 的 BN-R]] 是本文 Ref. 16，支持在给定测量电流密度与初始亮度间按加速指数外推操作寿命的比较口径。[^device][^references]

## 来源信息

[^identity]: [主文电子页 1](/moegirl-demo/raw-assets/papers/cai-2026-mr-isomer-connectivity.pdf#page=1)，首面、摘要与 DOI。[出版社](https://doi.org/10.1039/d6sc02775j)
[^models]: [主文电子页 2](/moegirl-demo/raw-assets/papers/cai-2026-mr-isomer-connectivity.pdf#page=2)，Figures 1–2。
[^model-sol]: [主文电子页 3](/moegirl-demo/raw-assets/papers/cai-2026-mr-isomer-connectivity.pdf#page=3)，Table 1。
[^model-film]: [主文电子页 4](/moegirl-demo/raw-assets/papers/cai-2026-mr-isomer-connectivity.pdf#page=4)，Table 2 与电子相关讨论。
[^structure-theory]: [主文电子页 5](/moegirl-demo/raw-assets/papers/cai-2026-mr-isomer-connectivity.pdf#page=5)，Figure 3。
[^dual-names]: [主文电子页 5](/moegirl-demo/raw-assets/papers/cai-2026-mr-isomer-connectivity.pdf#page=5)，双硼绿光命名和低温能隙转述。
[^dual-structure]: [主文电子页 6](/moegirl-demo/raw-assets/papers/cai-2026-mr-isomer-connectivity.pdf#page=6)，Figure 4、双硼膜数据清单及器件配方。
[^device]: [主文电子页 7](/moegirl-demo/raw-assets/papers/cai-2026-mr-isomer-connectivity.pdf#page=7)，Figure 5、Table 3、寿命段。
[^references]: [主文电子页 8](/moegirl-demo/raw-assets/papers/cai-2026-mr-isomer-connectivity.pdf#page=8)，Refs. 16、21。
[^references2]: [主文电子页 9](/moegirl-demo/raw-assets/papers/cai-2026-mr-isomer-connectivity.pdf#page=9)，Refs. 27、29、30。
[^si-method]: [SI 电子页 4](/moegirl-demo/raw-assets/papers/cai-2026-mr-isomer-connectivity-si.pdf#page=4)，理论方法。
[^si-synth-dual]: [SI 电子页 15](/moegirl-demo/raw-assets/papers/cai-2026-mr-isomer-connectivity-si.pdf#page=15)，Scheme S5 后的 x-DABNA。
[^si-dev-model]: [SI 电子页 16](/moegirl-demo/raw-assets/papers/cai-2026-mr-isomer-connectivity-si.pdf#page=16)，单硼 OLED 方法。
[^si-kinetics]: [SI 电子页 18](/moegirl-demo/raw-assets/papers/cai-2026-mr-isomer-connectivity-si.pdf#page=18)，拟合与速率公式。
[^si-dual-names]: [SI 电子页 41](/moegirl-demo/raw-assets/papers/cai-2026-mr-isomer-connectivity-si.pdf#page=41)，Figure S42。
[^si-dual-decay]: [SI 电子页 44](/moegirl-demo/raw-assets/papers/cai-2026-mr-isomer-connectivity-si.pdf#page=44)，Figure S45。
[^si-sens]: [SI 电子页 47](/moegirl-demo/raw-assets/papers/cai-2026-mr-isomer-connectivity-si.pdf#page=47)，Figures S49–S50。
[^si-life]: [SI 电子页 49](/moegirl-demo/raw-assets/papers/cai-2026-mr-isomer-connectivity-si.pdf#page=49)，Figure S52。
[^si-model-el]: [SI 电子页 50](/moegirl-demo/raw-assets/papers/cai-2026-mr-isomer-connectivity-si.pdf#page=50)，Table S1。
[^si-theory-cc]: [SI 电子页 51](/moegirl-demo/raw-assets/papers/cai-2026-mr-isomer-connectivity-si.pdf#page=51)，Table S2。
[^si-theory-td]: [SI 电子页 52](/moegirl-demo/raw-assets/papers/cai-2026-mr-isomer-connectivity-si.pdf#page=52)，Table S3。
[^si-theory-h]: [SI 电子页 53](/moegirl-demo/raw-assets/papers/cai-2026-mr-isomer-connectivity-si.pdf#page=53)，Table S4。
[^si-dual-sol]: [SI 电子页 54](/moegirl-demo/raw-assets/papers/cai-2026-mr-isomer-connectivity-si.pdf#page=54)，Table S5。
[^si-dual-film]: [SI 电子页 55](/moegirl-demo/raw-assets/papers/cai-2026-mr-isomer-connectivity-si.pdf#page=55)，Table S6。
[^si-sens-film]: [SI 电子页 56](/moegirl-demo/raw-assets/papers/cai-2026-mr-isomer-connectivity-si.pdf#page=56)，Table S7。
