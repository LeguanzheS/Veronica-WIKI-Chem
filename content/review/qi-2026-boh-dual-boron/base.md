---
page_id: qi-2026-boh-dual-boron.md
kind: entry
title: Qi 2026 · 双硼功能分工的 BOH 深蓝溶液加工 OLED
description: 对照 BOH-BN、BOH-CzBN、CzBOH-BN 的两类硼位、晶体锁定与薄膜器件，保留溶液色坐标、器件色坐标及原文差异。
aliases:
- BOH-BN
- BOH-CzBN
- CzBOH-BN
- Qi 2026 BOH
keywords:
- MR-TADF
- 双硼
- 羟基
- 深蓝 OLED
- 溶液加工
- 重组能
legacy_kind: paper
---

# Qi 2026 · 双硼功能分工的 BOH 深蓝溶液加工 OLED


Qi 等比较BOH-BN、BOH-CzBN和CzBOH-BN，在双硼骨架中讨论发光相关硼位与带羟基刚化位点的分工。单晶、计算和光谱用于说明结构作用，旋涂OLED则按共主体与终端配方保存；溶液和器件色坐标分别阅读。

## 两个硼位分别调窄谱与刚性

Scheme 1 和 Fig. 1 给出三种分子的实际连接。由三个 C–B 键及相邻的 N/O 单元构成的首个硼位参与 MR 发光，第二个带羟基的硼位与含氮环相连，作者将它用于刚化骨架并维持较短的共轭范围。BOH-BN、BOH-CzBN 与 CzBOH-BN 的取代及连接不同，图中轨道和三重态自旋密度主要集中在前一类硼位附近。[^role][^structure][^photoprop]

Fig. 4 显示每种分子的单晶和晶胞。作者依据氢键及其他短接触讨论羟基对构象的约束，并结合主文稳态谱与 NTO 讨论为何支持这一归属。图可见三者晶胞各自的相互作用模式，结晶学存档分别为 [BOH-BN 2498120](https://doi.org/10.5517/ccdc.csd.cc2pvhjl)、[BOH-CzBN 2498121](https://doi.org/10.5517/ccdc.csd.cc2pvhkm)、[CzBOH-BN 2498122](https://doi.org/10.5517/ccdc.csd.cc2pvhln)。[^reorg][^crystal][^eqe][^references]

## 光物理与计算重组能

| 材料 | 298 K 稀甲苯 PL / FWHM（nm） | 稀甲苯 PL 的 CIE | Fig. 2 λ₁ / λ₂ / λ（eV） |
|---|---:|---|---:|
| BOH-BN | 444 / 20 | (0.145, 0.038) | 0.103 / 0.091 / 0.194 |
| BOH-CzBN | 441 / 17 | (0.150, 0.036) | 0.097 / 0.088 / 0.185 |
| CzBOH-BN | 458 / 19 | (0.134, 0.066) | 0.087 / 0.075 / 0.162 |

光谱数值取 Fig. 3A–C 及正文。BOH-BN 在正己烷为 433/13 nm，在 DMF 为 446/26 nm。2 wt% PhCzBCz 膜的正文报告给出 PLQY 44.9–58.9%、延迟荧光量子产率 6.0–18.0%、k_RISC 约 10³ s⁻¹，并给出系列 ΔE_ST 0.12–0.22 eV。正文只给范围或数量级的条目以系列记录，逐材料寿命、量子产率、速率留待附表可查。[^photoprop][^crystal]

Fig. 2D–F 分别标出低频模 43.63、45.38、30.73 cm⁻¹ 及 Huang–Rhys 因子 1.64、1.53、0.69。Fig. 2G–I 直接写出 λ=λ₁+λ₂ 与上表总值，正文却将 λ 总体表述为小于 0.1 eV。两个表述均保留来源，比较时区分图中分量和总量。[^photoprop][^reorg]

## 共主体的旋涂深蓝 OLED

Fig. 5 图注给出 ITO / PEDOT:PSS (35 nm) / EML (30 nm) / TmPyPB / LiF (1 nm) / Al (120 nm)。旋涂 EML 是 PhCzBCz 主体、20 wt% 3Cz2BN 共主体和 2 wt% BOH 系列终端。图注给 TmPyPB 50 nm，Fig. 5A 层标是 40 nm，均保留。原文阐述 3Cz2BN 用于改善能级与载流子平衡。[^device]

| 终端 | EL 峰（nm） | EL CIE (x,y) | EQEmax |
|---|---:|---|---:|
| BOH-BN | 448 | (0.14, 0.08) | 6.5% |
| BOH-CzBN | 446 | (0.15, 0.09) | 5.6% |
| CzBOH-BN | 466 | (0.13, 0.14) | 7.8% |

正文报告三种器件启亮电压在 3.2–3.6 V。各材料的器件 FWHM、阈值和亮度档效率需查看 SI Table S5，本次只整理主文中明列的数据与曲线。尤其不可将稀甲苯的 CIE y=0.038／0.036 作为两种实际器件的 EL 色坐标。[^device][^eqe]

## 相关研究与证据范围

- [[hatakeyama-2016|Hatakeyama 2016 的 DABNA-1]] 是 Ref. 7a 的单硼结构原型。[[cai-2026-mr-isomer-connectivity|Cai 与 Walia 2026 的双硼连接异构]] 提供两种硼位都属于共轭骨架的对照。[^structure][^references]
- [[ikeda-2020-oab|Ikeda 2020 的湿法绿光 OAB]] 与 [[cai-2023-bn-r|Cai 2023 的湿法红光 BN-R]] 是 Ref. 9a/b 的工艺先例。[[cheng-2025-tbo-4b|Cheng 2025 的深蓝湿法和蒸镀对照]] 可比较发光层与工艺效应。[^role][^device][^references]

RSC 出版页列有 PDF 附录及 CIF，主文也给出上述存档 DOI。本次未取得可保存验证的补件原件，正文中引用的附表页只指示后续查找位置。[^eqe][^references][^publisher]

## 来源信息

Hengxuan Qi、Jianxing Chen、Deli Li 等，*Journal of Materials Chemistry C* **14** (2026), 6525–6533，DOI `10.1039/d5tc04415d`。[^identity]

[^identity]: [主文电子页 1（印刷 6525）](/moegirl-demo/raw-assets/papers/qi-2026-boh-dual-boron.pdf#page=1)，DOI、题录与摘要。
[^role]: [主文电子页 2](/moegirl-demo/raw-assets/papers/qi-2026-boh-dual-boron.pdf#page=2)，硼位功能及引言。
[^structure]: [主文电子页 3](/moegirl-demo/raw-assets/papers/qi-2026-boh-dual-boron.pdf#page=3)，Scheme 1 / Fig. 1。
[^photoprop]: [主文电子页 4](/moegirl-demo/raw-assets/papers/qi-2026-boh-dual-boron.pdf#page=4)，两类硼位、稀溶液及掺杂膜正文。
[^reorg]: [主文电子页 5](/moegirl-demo/raw-assets/papers/qi-2026-boh-dual-boron.pdf#page=5)，Fig. 2 与晶体正文。
[^crystal]: [主文电子页 6](/moegirl-demo/raw-assets/papers/qi-2026-boh-dual-boron.pdf#page=6)，Figs. 3–4。
[^device]: [主文电子页 7](/moegirl-demo/raw-assets/papers/qi-2026-boh-dual-boron.pdf#page=7)，Fig. 5 和 EL 数据。
[^eqe]: [主文电子页 8](/moegirl-demo/raw-assets/papers/qi-2026-boh-dual-boron.pdf#page=8)，EQE、启亮范围与数据可用性。
[^references]: [主文电子页 9](/moegirl-demo/raw-assets/papers/qi-2026-boh-dual-boron.pdf#page=9)，Refs. 7、9、14。
[^publisher]: [RSC 正式出版页](https://doi.org/10.1039/d5tc04415d)。
