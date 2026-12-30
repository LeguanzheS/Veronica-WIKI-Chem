---
page_id: yang-2025-dt-bczbn-ict.md
kind: entry
title: Yang 2025 · m/p-DT-BCzBN 的高位电荷转移与溶液加工 OLED
description: 比较间位与对位 DMIC–TRZ 侧臂的高位态与动力学，并收录 PhCzBCz 主体中八种直接发光器件配方。
aliases:
- m-DT-BCzBN
- p-DT-BCzBN
- DMIC-m-TRZ
- DMIC-p-TRZ
- Yang 2025 BCzBN
keywords:
- MR-TADF
- BCzBN
- 分子内电荷转移
- 高位 RISC
- 瞬态吸收
- 溶液加工
legacy_kind: paper
---

# Yang 2025 · m/p-DT-BCzBN 的高位电荷转移与溶液加工 OLED


Zhi Yang、Shengyu Li、Lei Hua、Shian Ying、Yuchao Liu、Zhongjie Ren、Shouke Yan，*Chemical Science* **16** (2025), 3904–3915，DOI `10.1039/d4sc08708a`。旧库编号 0434，主文 12 个电子页，原生 SI 29 页。[^identity]

## 两种内建 D–A 侧臂与对照

m-DT-BCzBN 和 p-DT-BCzBN 都采用本文结构图所示的 BCzBN 母核，通过间位或对位苯桥连接 5,7-二氢-7,7-二甲基茚并咔唑（DMIC）与三嗪（TRZ）。本文的母核与本篇比较材料按 Scheme 1 和 Figure S3 界定，同一个 BCzBN 缩写在其他来源需核验结构后方可比对。SI Schemes S1–S8 提供路线与鉴定。两异构体按 m／p 顺序的 Td 为 482／502 °C，Tg 为 117／148 °C。[^design][^components][^si-synthesis-m][^si-synthesis-p][^si-thermal][^si-angle]

| 发射体 | 甲苯 PL / FWHM（nm） | 低温光谱 S₁ / T₁（eV） | 2 wt% 膜 PLQY | 真空 τPF / τDF | 真空 / 空气的延迟比例 |
|---|---:|---:|---:|---:|---:|
| m-DT-BCzBN | 495 / 21 | 2.67 / 2.64 | 99% | 9.0 ns / 18.2 μs | 59 / 45% |
| p-DT-BCzBN | 497 / 25 | 2.60 / 2.58 | 98% | 9.8 ns / 20.5 μs | 52 / 44% |

甲苯谱浓度 10⁻⁵ M、激发 375 nm。正文按低温荧光与磷光起始给 ΔE_ST 为 0.03／0.02 eV，Table 1 表注 c 却描述温度拟合。独立的薄膜 Arrhenius 活化能在正文只以 0.30–0.35 eV 区间报道。2 wt% PhCzBCz 膜空气下的延迟寿命为 13.9／16.0 μs。Table 1 的 k_r^S 列为 4.5／4.9 ×10⁷ s⁻¹，脚注 h 称非辐射，SI Eq. S2 与正文统一定义为单重态辐射衰减。按 Eq. S1 拟合的 k_RISC 为 1.4／1.0 ×10⁵ s⁻¹。[^table1][^analysis][^si-fabrication][^si-rates][^si-sens]

独立分子 DMIC-m-TRZ／DMIC-p-TRZ 在甲苯中的峰为 446／462 nm，ΔE_ST 为 0.09／0.22 eV，2 wt% PhCzBCz 膜 τDF 9.9／13.4 μs。与母核和主体做三元物理共混时，真空 τDF 则为 90.7／77.2 μs，Fig. S6 未标比例。两类独立对照的结果与单分子内建侧臂的薄膜寿命分别记录。[^components][^analysis][^si-angle][^si-sens]

## 计算与超快光谱证据

TD-PBE1PBE/6-311G** 的 NTO 将 S₁ 主要指派为 BCzBN 核上的短程电荷转移，S₂ 显示 DMIC→TRZ 长程电荷转移。间位和对位的计算 S₂–S₁ 差分别为 0.10／0.15 eV。间位较大的计算高位 SOC 是 S₂–T₃ 的 0.164 cm⁻¹，对位为 S₂–T₂ 的 0.302 cm⁻¹。Fig. 2 对位图的 S₂、T₂、T₃ 分别标 3.00、2.76、2.78 eV，正文却按 S₂–T₂／T₃ 的次序列 0.22／0.24 eV。两处各有出处。Fig. 2 的对位 S₁–T₁ SOC 为 0.014 cm⁻¹，前一页正文用于概述两者范围的下限写 0.011 cm⁻¹。[^analysis][^calculation][^si-method]

Fig. 3 给出 S₀/S₁ 优化几何 RMSD 0.2661／1.0286 Å、标志性扭转波数 10.22／268.84 cm⁻¹。正文的四点法重组能是 0.3546／0.4833 eV。分子动力学给出的特定二聚构型质心距离是 6.2／4.5 Å。PMMA 膜的 340 nm 泵浦瞬态吸收在 780／750 nm 分别拟合出 10、302 ps 与 17、367 ps。作者以这些拟合分量和计算提出高位态参与通道，具体跃迁归属来自其模型。[^vib-tas][^vib][^fig5][^si-method]

## 湿法发光层与器件

主文所列器件为 ITO / PSS:PEDOT 4083 (30 nm) / PVK (10 nm) / PhCzBCz:客体 (40 nm) / TmPyPB (45 nm) / LiF (0.9 nm) / Al (110 nm)，Fig. 5a 明示 PVK。SI Section S3 则把 PSS:PEDOT 写为 40 nm，未列 PVK；它同时确认 EML 以氯苯溶液旋涂，后段用真空蒸镀。两处层厚按原文保留。[^vib-tas][^fig5][^si-fabrication]

| 器件 | 客体 | 掺量 | EL / FWHM（nm） | EQEmax | 表列第二值 |
|---|---|---:|---:|---:|---:|
| 1 | m | 1 wt% | 492 / 29 | 27.2% | 21.7% |
| 2 | m | 2 wt% | 492 / 29 | 27.8% | 21.5% |
| 3 | m | 3 wt% | 492 / 29 | 23.6% | 15.5% |
| 4 | m | 5 wt% | 492 / 29 | 19.6% | 14.9% |
| 5 | p | 1 wt% | 494 / 29 | 24.5% | 10.4% |
| 6 | p | 2 wt% | 494 / 29 | 25.4% | 11.0% |
| 7 | p | 3 wt% | 494 / 29 | 20.8% | 11.7% |
| 8 | p | 5 wt% | 495 / 29 | 19.2% | 9.8% |

Table 2 的 EQE 列头将第二值写作 500 cd/m²，表注 h 写成 1000 cd/m²。Fig. 5e 直接标注两个 2 wt% 最佳器件的 500 cd/m² 效率为 21.5／11.0%，所以这两条可按 500 cd/m² 比较。其他六个第二值连同冲突口径保留。结论概述最佳波长为 490 nm，Device 2 的 Table 2 列值为 492 nm。[^fig5][^table2][^si-device-m][^si-device-p]

## 相关研究

[[xu-2025-bn-n-u-shape|Xu 2025 的 U 形萘桥]] 的 Ref. 19 直接引用本篇。其溶液发光层使用 CBP／1 wt% 客体，效率表列 100 cd/m²，本篇使用 PhCzBCz、多档掺量和 Fig. 5e 验证的 500 cd/m²。同团队相关湿法路线在 [[li-2024-tbuczbn-donors|Li 2024 的叔丁基 BCzBN 电子给体对照]] 中考察不同电子给体，本篇进一步将 DMIC 和 TRZ 配对后接到同一发光分子。[^design][^fig5][^table2]

Fig. 5f 的比较包括 [[ikeda-2020-oab|Ikeda 2020 的 OAB-ABP-1]] 与 [[cai-2023-bn-r|Cai 2023 的 BN-R]]。[[qu-2022-spiro-sfbn|Qu 2022 的螺环位阻]] 是早期 MR 结构的直接引文，可相应打开前作的独立配方。[^fig5][^refs1][^refs2]

## 来源信息

[^identity]: [主文电子页 1](/moegirl-demo/raw-assets/papers/yang-2025-dt-bczbn-ict.pdf#page=1)，DOI、摘要。[出版社](https://doi.org/10.1039/d4sc08708a)
[^design]: [主文电子页 2](/moegirl-demo/raw-assets/papers/yang-2025-dt-bczbn-ict.pdf#page=2)，Scheme 1。
[^components]: [主文电子页 3](/moegirl-demo/raw-assets/papers/yang-2025-dt-bczbn-ict.pdf#page=3)，合成、热分析和独立侧臂。
[^table1]: [主文电子页 4](/moegirl-demo/raw-assets/papers/yang-2025-dt-bczbn-ict.pdf#page=4)，Table 1 与 Fig. 1。
[^analysis]: [主文电子页 5](/moegirl-demo/raw-assets/papers/yang-2025-dt-bczbn-ict.pdf#page=5)，Arrhenius、动力学、溶致变色。
[^calculation]: [主文电子页 6](/moegirl-demo/raw-assets/papers/yang-2025-dt-bczbn-ict.pdf#page=6)，Fig. 2 与计算结果。
[^vib-tas]: [主文电子页 7](/moegirl-demo/raw-assets/papers/yang-2025-dt-bczbn-ict.pdf#page=7)，重组能、TAS 拟合及层序。
[^vib]: [主文电子页 8](/moegirl-demo/raw-assets/papers/yang-2025-dt-bczbn-ict.pdf#page=8)，Fig. 3。
[^fig5]: [主文电子页 9](/moegirl-demo/raw-assets/papers/yang-2025-dt-bczbn-ict.pdf#page=9)，Figs. 4–5。
[^table2]: [主文电子页 10](/moegirl-demo/raw-assets/papers/yang-2025-dt-bczbn-ict.pdf#page=10)，Table 2 与结论。
[^refs1]: [主文电子页 11](/moegirl-demo/raw-assets/papers/yang-2025-dt-bczbn-ict.pdf#page=11)，Refs. 23、31、34。
[^refs2]: [主文电子页 12](/moegirl-demo/raw-assets/papers/yang-2025-dt-bczbn-ict.pdf#page=12)，Refs. 55、57、58、62。
[^si-method]: [SI 电子页 3](/moegirl-demo/raw-assets/papers/yang-2025-dt-bczbn-ict-si.pdf#page=3)，DFT 与 MD。
[^si-fabrication]: [SI 电子页 4](/moegirl-demo/raw-assets/papers/yang-2025-dt-bczbn-ict-si.pdf#page=4)，器件制备和 2 wt% 膜动力学方法。
[^si-rates]: [SI 电子页 5](/moegirl-demo/raw-assets/papers/yang-2025-dt-bczbn-ict-si.pdf#page=5)，Eqs. S1–S6。
[^si-synthesis-m]: [SI 电子页 8](/moegirl-demo/raw-assets/papers/yang-2025-dt-bczbn-ict-si.pdf#page=8)，Scheme S4。
[^si-synthesis-p]: [SI 电子页 12](/moegirl-demo/raw-assets/papers/yang-2025-dt-bczbn-ict-si.pdf#page=12)，Scheme S8。
[^si-thermal]: [SI 电子页 13](/moegirl-demo/raw-assets/papers/yang-2025-dt-bczbn-ict-si.pdf#page=13)，Figs. S1–S2。
[^si-angle]: [SI 电子页 14](/moegirl-demo/raw-assets/papers/yang-2025-dt-bczbn-ict-si.pdf#page=14)，Figs. S3–S4。
[^si-sens]: [SI 电子页 15](/moegirl-demo/raw-assets/papers/yang-2025-dt-bczbn-ict-si.pdf#page=15)，Figs. S4–S6。
[^si-cv]: [SI 电子页 16](/moegirl-demo/raw-assets/papers/yang-2025-dt-bczbn-ict-si.pdf#page=16)，Figs. S7–S8。
[^si-device-m]: [SI 电子页 17](/moegirl-demo/raw-assets/papers/yang-2025-dt-bczbn-ict-si.pdf#page=17)，Scheme S9、Fig. S9。
[^si-device-p]: [SI 电子页 18](/moegirl-demo/raw-assets/papers/yang-2025-dt-bczbn-ict-si.pdf#page=18)，Figs. S10–S11。
