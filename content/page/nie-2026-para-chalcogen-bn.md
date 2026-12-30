---
page_id: nie-2026-para-chalcogen-bn.md
title: 外围对位 O/S 稠合双硼发射体与深蓝敏化 OLED
aliases:
  - para-O-BN（Nie 2026）
  - para-S-BN（Nie 2026）
  - Peripheral Para-Chalcogen-π-Oxygen Fusion
  - 10.1002/lpor.72013
keywords:
  - 双硼 MR-TADF
  - 苯并呋喃
  - 苯并噻吩
  - 硫重原子效应
  - 深蓝 OLED
  - 磷光敏化
  - 激基复合物
  - 器件寿命
---

# 外围对位 O/S 稠合双硼发射体与深蓝敏化 OLED

## 简介

::: wiki-intro
Nie 等比较双硼 MR 外围稠合氧、硫杂环的 para-O-BN 和 para-S-BN。计算与单晶几何、直接和敏化器件、实测寿命各自定位到实际样品。原文[^1]
:::

::: wiki-infobox
- 版本：期刊正式版（Early View）[^2]
- DOI：10.1002/lpor.72013[^2]
- 原文篇幅：10 页（PDF）[^2]
:::

## 分子设计与结构证据

para-O-BN 与 para-S-BN 使用共同的双硼 MR 骨架，外围分别稠合苯并呋喃（BF）和苯并噻吩（BZT）。两者都保留核心中的氧。作者希望在保留约 465 nm 窄带色点的同时，利用外围硫增强 SOC 和激子回收。合成涉及不加锂的硼 Friedel–Crafts 关环。现有主文给两者 T_d（5% 失重）均超过 435 °C、T_g 超过 269 °C。设计与合成[^3] · Figure 1[^4]

B3LYP/6-31G(d) 的 O 系优化用计算构型，S 系从单晶优化结构起算。主文 Fig. 2 的两处稠合扭转角分别为 5.4°/16.3° 和 7.9°/21.0°；para-S-BN 的实测单晶角另为 3.06°/12.70°。计算 FMO 的 HOMO/LUMO 为 −5.33/−1.98 eV、−5.35/−2.00 eV。器件能级则来自实测 AC-3 HOMO（−5.56/−5.54 eV）及以光学能隙估算的 LUMO（−2.89/−2.88 eV）。Figure 2 与计算方法[^5] · 单晶说明[^6] · 能级实验[^7]

计算 S₁/T₁/T₂/T₃/T₄（eV）在 O 系为 2.87/2.55/2.62/2.88/2.98，在 S 系为 2.89/2.55/2.62/2.85/2.91。按 Fig. 2 的颜色标记，S₁ 对 T₁/T₂/T₃/T₄ 的 SOCME（cm⁻¹）为 0/0.022/0.117/0.045 和 0.01/0.21/0.202/0.10。S₁→S₀ 振子强度 0.3118/0.3119。作者用外围硫的轨道参与和高位三重态解释更快的 RISC；Fig. 2 的 SOC 与薄膜的动力学测值各有实验或计算条件。Fig. 2[^5]

## 按介质区分的光物理

| 条件与项目 | para-O-BN | para-S-BN |
|---|---|---|
| 298 K、10⁻⁵ M 甲苯吸收 (nm) | 342 / 450 | 352 / 452 |
| 同溶液 PL / FWHM (nm) | 463 / 18 | 464 / 19 |
| 甲苯 S₁/T₁/ΔEₛₜ (eV)，Table 1 | 2.75/2.64/0.11 | 2.73/2.66/0.07 |
| 甲苯 PLQY，Table 1 注 a | 90% | 99% |
| 三元光物理膜 PL/FWHM (nm)，注 b | 467 / 20 | 469 / 21 |
| 二元光物理膜 τp/τd，注 c | 4.73 ns / 22.22 μs | 4.09 ns / 14.94 μs |
| 二元光物理膜，图示瞬时/延迟分量 | 19% / 81% | 11% / 89% |
| 二元膜 k_RISC (s⁻¹)，正文与表 | 2.10 × 10⁵ | 6.00 × 10⁵ |

二元膜质量比是 SiTrzCz2:发射体 = 98:2；三元膜质量比是 SiCzCz:SiTrzCz2:发射体 = 65:35:2，均为 298 K。正文 e5 将膜峰概述为 465–467 nm，表的三元膜列为 467/469 nm；前一范围亦与器件峰相同，所以保留三元膜实表。主文转述三元膜水平取向约 85%，SI S15 未取得，膜的各材料取向细项未复核。Figure 3 与正文[^6] · Table 1 与脚注[^7]

## 深蓝器件与运行寿命

D1/D2 是共主体 SiCzCz:SiTrzCz2:发射体（65:35:2，30 nm），无额外磷光敏化剂。PES-1/PES-2 在同一 30 nm 发光层内共掺 SiCzCz:SiTrzCz2:BD-02:发射体（58:32:8:2）；注入和传输层也有改动。作者提出激基复合物到终端的 FRET、经 BD-02 的中继路径，以及激基复合物到 BD-02 的 Dexter 三重态路径。正文给 BD-02 对两个终端的 FRET 速率为 1.28 × 10⁸/1.30 × 10⁸ s⁻¹；这些属于外部敏化体系。器件堆栈[^7] · Figure 4、传能叙述[^8] · Figure 5[^9]

| 器件 / 终端 | 开启电压 (V) | 最大亮度 (cd/m²) | 最大 CE (cd/A) | EQE 最大 / 1,000 / 10,000 (%) | EL / FWHM (nm) | CIE x, y | LT50 |
|---|---:|---:|---:|---|---|---|---:|
| D1 / para-O-BN | 2.77 | 23,589 | 30.7 | 34.1 / 16.7 / 5.2 | 465 / 20 | 0.13, 0.11 | 4.3 h（注1） |
| D2 / para-S-BN | 2.76 | 20,594 | 36.3 | 40.2 / 18.7 / 7.0 | 467 / 21 | 0.13, 0.12 | 5.5 h（注1） |
| PES-1 / para-O-BN | 2.65 | 78,598 | 34.7 | 34.5 / 30.6 / 23.7 | 465 / 21 | 0.13, 0.12 | 121.5 h（注2） |
| PES-2 / para-S-BN | 2.65 | 81,862 | 38.3 | 35.2 / 29.8 / 23.8 | 467 / 23 | 0.13, 0.13 | 244.1 h（注2） |

注1：D1/D2 是主文 e8 转述的 SI Figure S22 对照寿命，缺独立测试电流和初始亮度核验。注2：PES-1/PES-2 为封装器件，在恒定电流密度下从实测初始 1,000 cd/m² 起算衰减至 50%，主文未列该测试的电流密度值，也未说明加速折算。两组 PES 的 1,000 cd/m² EQE 在 Figure 5d 另印 30.7/29.7%，上表按 Table 2 的 30.6/29.8%。另制 5 wt% 器件在文中只转述趋势，逐行数据在 SI S2。 Figure 5d–e[^9] · Table 2 / 结论[^10]

## 与库内文献的关系

- [[park-2022-heteraborin|Park 的异硼杂环]]、[[jin-2024-dsebn|Jin 的 DSBN]] 和 [[tanaka-2021-dabna-ome|Tanaka 的 ν-DABNA-OMe]] 是正文 Ref. 19、23、27，分别提供早期硫位置、硫/硒骨架中的硫对照与氧参与的配对比较。Nie 的两个发射体对应外围稠合的不同结构。Nie 引言[^3] · 参考文献[^11]
- [[xue-2025-dmbno|Xue 的 DBNO 双硼家族]] 提供正文的计算能隙背景，[[shizu-2022|Shizu 和 Kaji 的量子化学分析]] 为高位三重态讨论的计算文献。Nie 计算部分[^4] · 后续讨论[^5] · Refs. 29–30[^11]
- [[guven-2024-chalcogen-zbz|Güven 的单硼硫/硒晶体]] 提供硫族位点替换的另一类结构数据。Güven 对比单硼 S/S、S/Se、Se/Se 的合成和晶体，Nie 比较外围双硼 O/S 稠合并另行测量光物理和器件。两文都引 Chen 等的硫/硼早期体系。Nie 的结构证据[^6] · Güven 晶体[^12] · [Chen 原论文](https://doi.org/10.1007/s11426-020-9944-1)

::: wiki-sources
[^1]: 外围对位 O/S 稠合双硼发射体与深蓝敏化 OLED，[原文](../raw/imports/papers/nie-2026-para-chalcogen-bn.pdf#page=1)，电子页 1。
[^2]: Xuewei Nie、Zhihai Yang、Tong Wang 等，*Laser & Photonics Reviews* e72013（2026），10 页出版社 Early View 正式版。出版社另列 Word SI 和 CIF；下载入口此次未取得原附件，涉及复核的补充信息以上述主文页的直接转述为准。[主文 PDF](../raw/imports/papers/nie-2026-para-chalcogen-bn.pdf#page=1) · [出版 DOI](https://doi.org/10.1002/lpor.72013) · [附录目录](../raw/imports/papers/nie-2026-para-chalcogen-bn.pdf#page=10)
[^3]: 外围对位 O/S 稠合双硼发射体与深蓝敏化 OLED，[设计与合成](../raw/imports/papers/nie-2026-para-chalcogen-bn.pdf#page=2)，电子页 2。
[^4]: 外围对位 O/S 稠合双硼发射体与深蓝敏化 OLED，[Figure 1](../raw/imports/papers/nie-2026-para-chalcogen-bn.pdf#page=3)，电子页 3。
[^5]: 外围对位 O/S 稠合双硼发射体与深蓝敏化 OLED，[Figure 2 与计算方法](../raw/imports/papers/nie-2026-para-chalcogen-bn.pdf#page=4)，电子页 4。
[^6]: 外围对位 O/S 稠合双硼发射体与深蓝敏化 OLED，[单晶说明](../raw/imports/papers/nie-2026-para-chalcogen-bn.pdf#page=5)，电子页 5。
[^7]: 外围对位 O/S 稠合双硼发射体与深蓝敏化 OLED，[能级实验](../raw/imports/papers/nie-2026-para-chalcogen-bn.pdf#page=6)，电子页 6。
[^8]: 外围对位 O/S 稠合双硼发射体与深蓝敏化 OLED，[Figure 4、传能叙述](../raw/imports/papers/nie-2026-para-chalcogen-bn.pdf#page=7)，电子页 7。
[^9]: 外围对位 O/S 稠合双硼发射体与深蓝敏化 OLED，[Figure 5](../raw/imports/papers/nie-2026-para-chalcogen-bn.pdf#page=8)，电子页 8。
[^10]: 外围对位 O/S 稠合双硼发射体与深蓝敏化 OLED，[Table 2 / 结论](../raw/imports/papers/nie-2026-para-chalcogen-bn.pdf#page=9)，电子页 9。
[^11]: 外围对位 O/S 稠合双硼发射体与深蓝敏化 OLED，[参考文献](../raw/imports/papers/nie-2026-para-chalcogen-bn.pdf#page=10)，电子页 10。
[^12]: 含硫/硒 ZBZ 硼杂环：SBS、SBSe 与 SeBSe 的合成和晶体证据，[Güven 晶体](../raw/imports/papers/guven-2024-chalcogen-zbz.pdf#page=6)，电子页 6。
:::
