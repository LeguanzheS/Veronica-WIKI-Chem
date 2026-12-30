---
page_id: keshri-2024-sebse.md
kind: entry
title: SeBSe 的螺旋晶体、极快 RISC 与天蓝 OLED
description: Keshri 等以溴芳烃路线制备 SeBSe，核对螺旋晶体、溶液和薄膜的自旋动力学及单一器件。
aliases:
- SeBSe（Keshri 2024）
- 5,9-diselena-13b-boranaphtho[3,2,1-de]anthracene
- CCDC 2326001
- 10.3389/fchem.2024.1375552
keywords:
- SeBSe
- 硒杂硼环
- 螺旋构型
- SOC
- 极快 RISC
- OLED
- mCBP
legacy_kind: paper
---

# SeBSe 的螺旋晶体、极快 RISC 与天蓝 OLED


Keshri 等报告 SeBSe 的结构、快速延迟发光及 OLED。它与 Güven 后续合成研究涉及同一分子，但合成路线、单晶批次和几何定义不同，数据分别保留。[原文](/moegirl-demo/raw-assets/papers/keshri-2024-sebse.pdf#page=1)

## 结构、样品与先后研究

SeBSe 为含中央硼和两个硒的稠合五环分子，完整名称为 5,9-diselena-13b-boranaphtho[3,2,1-de]anthracene。作者从 2-溴-1,3-二碘苯得到溴代前体 2（55%），继续关环得到 SeBSe（末步 9%）。SI 的 NMR、MALDI-TOF 和单晶为该批样品提供证据。[Scheme 1 / Figure 2](/moegirl-demo/raw-assets/papers/keshri-2024-sebse.pdf#page=3) · [SI 制备和谱图](/moegirl-demo/raw-assets/papers/keshri-2024-sebse-si.pdf#page=3)

乙醇扩散进入氯仿溶液得到单晶。CCDC 2326001 属 P2₁2₁2₁，单晶测量温度 100 K，晶胞 a/b/c 为 7.7299(2)/18.8834(4)/19.6079(4) Å，体积 2,862.10(11) Å³，Z = 8。Fig. 2 中 P/M 四原子二面角 φ(C6–C7–C8–C9) 为 +53.2/−52.7°。M 型四条 C–Se 键在 1.88–1.94 Å，P 型外侧两条约 2.00–2.03 Å、内侧约 1.71–1.80 Å。P/M 分子在晶体内交替，作者尝试手性色谱分离未成功；本文未给 CPPL 或 CPEL 测量。[晶体及堆积](/moegirl-demo/raw-assets/papers/keshri-2024-sebse.pdf#page=3) · [手性分离讨论](/moegirl-demo/raw-assets/papers/keshri-2024-sebse.pdf#page=4) · [SI Table S1](/moegirl-demo/raw-assets/papers/keshri-2024-sebse-si.pdf#page=5)

后来的 [[guven-2024-chalcogen-zbz|Güven 的硫/硒 ZBZ 工作]] 在 Ref. 25 引同一母体并报告独立新路线和晶体。其化合物 8 的直接碘代前体环化为 67%，另由捕获产物 14 出发为 70%，区别于 Keshri 的 9% 溴代路线。两篇晶体同属 P2₁2₁2₁；Güven 的 CCDC 2394816 在 105(2) K，晶胞体积 2,841.88(2) Å³，末端芳基平面角为 +53.7(1)/−52.3(1)°。这些角和 Keshri 的四原子二面角按各自定义保留，晶体测量各自独立。[Güven 的路线及晶体](/moegirl-demo/raw-assets/papers/guven-2024-chalcogen-zbz.pdf#page=4) · [Güven 的角度正文](/moegirl-demo/raw-assets/papers/guven-2024-chalcogen-zbz.pdf#page=6) · [Güven SI 单晶表](/moegirl-demo/raw-assets/papers/guven-2024-chalcogen-zbz-si.pdf#page=39)

## 计算、SOC 与实验边界

计算 S₀ 构型扭转 50.77°，近乎平面的翻转势垒约 69.43 kJ/mol。HOMO/LUMO 从 OBO 的 −5.62/−1.67，经过 SBS 的 −5.44/−1.90，到 SeBSe 的 −5.34/−1.95 eV；均为此文计算结果。SeBSe 的 S₁/S₂/T₁/T₂/T₃ 分别为 2.53/2.54/2.28/2.51/3.47 eV，图标 ΔEₛₜ 0.24 eV，两个四舍五入后态能相减为 0.25 eV。S₁–T₁、S₁–T₂、S₂–T₁ 的计算 SOCME 分别为 0.33、18.02、7.63 cm⁻¹。主文 Fig. 3 图注为 B3LYP/6-31G(d)，SI 方法把能级和 SOC 指定为用 ADF 在 B3LYP/DZP 计算，FMO/NTO 方法是 B3LYP/6-31G(d)。SBS/OBO 的同文比较建模与别篇实测分开。[主文 Figure 3](/moegirl-demo/raw-assets/papers/keshri-2024-sebse.pdf#page=4) · [SI 理论方法](/moegirl-demo/raw-assets/papers/keshri-2024-sebse-si.pdf#page=2) · [SI Figs. S3–S6](/moegirl-demo/raw-assets/papers/keshri-2024-sebse-si.pdf#page=6) · [SBS 图](/moegirl-demo/raw-assets/papers/keshri-2024-sebse-si.pdf#page=7)

## 光物理和动力学

| 条件 | 吸收 PL / FWHM (nm) | PLQY | ΔEₛₜ | τp / τd | k_r / k_ISC / k_RISC (s⁻¹) |
|---|---|---:|---:|---|---|
| 300 K、10⁻⁵ M 脱氧甲苯 | 吸收 448，PL 477 / 34 | 71% | 0.13 eV | 0.2 ns / 27.7 μs | 1.1 × 10⁶ / 4.7 × 10⁹ / 1.2 × 10⁸ |
| 300 K、1 wt% SeBSe/mCBP 光物理薄膜 | PL 481 / 37 | 73% | 0.15 eV | 0.2 ns / 34.9 μs | 1.7 × 10⁶ / 4.7 × 10⁹ / 0.6 × 10⁸ |

能隙由荧光与约 77 K 磷光峰得到。作者从溶液光谱峰估算 S₁/T₁ 为 2.60/2.47 eV，正文另写溶液延迟寿命 27.8 μs，表用 27.7 μs。溶液的瞬时分量量子产率低于 0.1%，整体 PL 由微秒分量支配，曝气后明显猝灭。k_RISC 为由瞬态等实验量依据 Park 等模型估算的结果。作者以较快的 ISC/RISC 与较慢的辐射衰减解释准单分量曲线。表内 CzBSe 来自 Park 2022a 引文，文章中的 OBO/SBS 光谱对照来自 Chen 等早期工作；均留在引用语境，不登记为 Keshri 实测。[Table 1 / Figure 4](/moegirl-demo/raw-assets/papers/keshri-2024-sebse.pdf#page=5) · [动力学讨论](/moegirl-demo/raw-assets/papers/keshri-2024-sebse.pdf#page=6) · [SI Figure S8](/moegirl-demo/raw-assets/papers/keshri-2024-sebse-si.pdf#page=9) · [Park 2022a](https://doi.org/10.1002/anie.202205684) · [Chen 等 SBS 前作](https://doi.org/10.1007/s11426-020-9944-1)

## OLED

蒸镀层序是 ITO (50 nm)/HAT-CN (10 nm)/TAPC (40 nm)/mMCP (5 nm)/1 wt% SeBSe:mCBP (30 nm)/PPF (5 nm)/B3PyPB (40 nm)/Liq (1 nm)/Al (100 nm)。Figure 5A 的 100 cd/m² EL 光谱峰为 481 nm，CIE (0.106, 0.241)。论文给器件峰值 EQE 9.3%、最大 CE 13.3 cd/A、最大 PE 9.5 lm/W。图的 100 cd/m² 条件对应光谱，器件峰值效率来源为独立的曲线和正文；论文未给器件 EL 实测半峰宽数字或运行寿命。[堆栈和 Figure 5](/moegirl-demo/raw-assets/papers/keshri-2024-sebse.pdf#page=6) · [器件峰值](/moegirl-demo/raw-assets/papers/keshri-2024-sebse.pdf#page=7) · [SI Figure S9](/moegirl-demo/raw-assets/papers/keshri-2024-sebse-si.pdf#page=9)

## 与库内文献的关系

- [[lee-2026-dbn-chalcogen-bridges|Lee 的双硼硫族桥工作]] Ref. 16 引本文作为单硼前作。Lee 的 DBN-H/O/S 原始数据属于另一个系列。[Lee 引用](/moegirl-demo/raw-assets/papers/lee-2026-dbn-chalcogen-bridges.pdf#page=8) · [Keshri 光物理表](/moegirl-demo/raw-assets/papers/keshri-2024-sebse.pdf#page=5)
- [[hatakeyama-2016|Hatakeyama 的 DABNA]] 和 [[park-2022-heteraborin|Park 的多环异硼环]] 是本文分子设计和异硼环背景文献；其中 Park 2022b 的 BOBO-Z 等物种和 Table 1 引用 Park 2022a 的 CzBSe 对照来源不同。[本文引言](/moegirl-demo/raw-assets/papers/keshri-2024-sebse.pdf#page=2) · [参考文献](/moegirl-demo/raw-assets/papers/keshri-2024-sebse.pdf#page=8)
- [[hu-2022-bnsese-preprint|Hu 的 BNSeSe 预印本]] 对应本文所引正式 DOI。相似的重硒族促进自旋转换策略并不表示同一材料：Keshri 的 SeBSe 与 Hu 的 BNSeSe 保留各自分子和条件。[Keshri 参考文献](/moegirl-demo/raw-assets/papers/keshri-2024-sebse.pdf#page=7) · [Hu 的预印本版本说明](/moegirl-demo/raw-assets/papers/hu-2022-bnsese-preprint.pdf#page=1)

## 来源信息

Sudhir K. Keshri、Guanting Liu、Takuma Yasuda，*Frontiers in Chemistry* 12, 1375552（2024）。主文电子页从印刷 01 起，附件为官方 PMC 开放档案 10 页 PDF。[主文 PDF](/moegirl-demo/raw-assets/papers/keshri-2024-sebse.pdf#page=1) · [SI 原件](/moegirl-demo/raw-assets/papers/keshri-2024-sebse-si.pdf#page=1) · [出版 DOI](https://doi.org/10.3389/fchem.2024.1375552)
