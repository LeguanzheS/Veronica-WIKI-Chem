---
page_id: wang-2026-tp-sdo.md
title: 砜基锁定蓝光 TP-SDO／2TP-SDO 与 SF3-TRZ 直接器件
description: 比较甲苯、3 wt% SF3-TRZ 薄膜及 1/3/5 wt% 直接器件，追溯期刊表与学位数据。
aliases:
- Min Wang 2026 TP-SDO
- TP-SDO
- 2TP-SDO
- sulfonyl locking MR-TADF
keywords:
- 羰基／氮
- 砜基锁定
- 位阻
- 蓝光
- SF3-TRZ
- 直接 OLED
kind: entry
legacy_kind: paper
---

# 砜基锁定蓝光 TP-SDO／2TP-SDO 与 SF3-TRZ 直接器件


TP-SDO 和 2TP-SDO 将砜基并入羰基／氮稠核，外围用对叔丁基苯基调节堆积。两材料在稀甲苯的 PL 半峰宽均为 20 nm。3 wt% SF3-TRZ 膜分别为 468 nm／34 nm 和 463 nm／30 nm，3 wt% 直接 OLED 的 EQE 峰值分别为 15.8% 和 12.9%。2TP-SDO 降为 1 wt% 时 EL 达 458 nm／25 nm，CIE (0.145, 0.083)。[^identity][^solution][^table1][^table2]

## 砜基、外围位阻与计算

结构通过 NMR 和 HRMS 确认。TGA 5% 失重温度分别为 474 和 442 °C，DSC 至 200 °C 未观察到玻璃化转变。CV 的 HOMO/LUMO 分别为 −5.93/−2.72 eV、−5.99/−2.69 eV。B3LYP/6-31G(d,p) 前线轨道模型显示 LUMO 集中于中心稠核，HOMO 范围较广。[^design][^table1]

用于拆分外围和砜基贡献的对照为 QAO 与 TP-QAO。主文转述 Figure S6 的 S₁ NTO 空穴／电子重叠积分平方，依次为 QAO 0.00154、TP-QAO 0.00123、TP-SDO 0.00112、2TP-SDO 0.00115。TP-QAO 和 TP-SDO 的 S₀–S₁ 几何 RMSD 分别为 0.1663、0.1678 Å，二者接近。作者据此认为外围取代是增强 CT 特征的主要因素，并把 2TP-SDO 膜较低的 PLQY 与更多外围柔性联系起来。这些解释来自计算与实验光谱的对照。可继续查 [[yuan-2019-qao|羰基／氮 QAO 研究]]、[[yu-2023-spiro-qao|螺环锁定 SSQ／SSeQ]] 和 [[xu-2024-pqcz|叔丁基苯基保护的 QCZ]]。[^design][^solution][^table1][^refs]

## 甲苯和 3 wt% SF3-TRZ 掺杂膜

| 发射体 | 10⁻⁵ M 甲苯吸收／PL／FWHM (nm) | 薄膜 PL／FWHM (nm) | 薄膜 PLQY (%) | 甲苯／膜 ΔEₛₜ (eV) | 膜 τₚ (ns)／τd (μs) | k_RISC (s⁻¹) |
| --- | --- | --- | --- | --- | --- | --- |
| TP-SDO | 446 / 461 / 20 | 468 / 34 | 80 | 0.26 / 0.26 | 3.1 / 495.5 | 8.05 × 10³ |
| 2TP-SDO | 441 / 456 / 20 | 463 / 30 | 61 | 0.25 / 0.26 | 2.9 / 340.0 | 8.40 × 10³ |

甲苯的 ΔEₛₜ 用 77 K 荧光／磷光谱起始位置估算。300 K 的双指数正是表中的 τₚ、τd 条件，RISC 用作者引用的 Adachi 方法计算。100–300 K 变温瞬态显示延迟分量随温度提高而增强。期刊表首行的 τd 单位为 μs。[^solution][^table1]

## 六组蓝光直接 OLED

层序为 ITO／HATCN (5)／NPB (70)／TCTA (5)／mCP (5)／EML (20)／PPF (5)／TmPyPB (40)／LiF (1)／Al，括号厚度为 nm。SF3-TRZ 主体中掺 1、3 或 5 wt% 终端。Vₒₙ 对应达到 1 cd/m²，λ_EL 的测量亮度为 1,000 cd/m²。期刊表中的三项效率取峰值。[^stack][^table2]

| 终端及掺量 | Vₒₙ (V) | EL (nm) | Lmax (cd/m²) | CEmax (cd/A) | PEmax (lm/W) | EQEmax (%) | CIE (x, y) | FWHM (nm) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 wt% TP-SDO | 4.4 | 464 | 2720 | 14.8 | 10.6 | 12.4 | (0.139, 0.112) | 25 |
| 3 wt% TP-SDO | 4.2 | 464 | 3000 | 21.8 | 15.4 | 15.8 | (0.137, 0.134) | 26 |
| 5 wt% TP-SDO | 4.2 | 466 | 2920 | 25.7 | 17.7 | 15.2 | (0.139, 0.170) | 30 |
| 1 wt% 2TP-SDO | 4.6 | 458 | 1680 | 9.1 | 6.2 | 9.2 | (0.145, 0.083) | 25 |
| 3 wt% 2TP-SDO | 4.4 | 460 | 1740 | 14.3 | 10.0 | 12.9 | (0.143, 0.098) | 26 |
| 5 wt% 2TP-SDO | 4.2 | 460 | 1860 | 17.0 | 11.9 | 12.3 | (0.148, 0.122) | 29 |

3 wt% 给出两系列的最高峰值 EQE，5 wt% 则给出各系列最高的峰值 CE、PE。期刊正文将 3 wt% 2TP-SDO 的峰值 PE 写为 15.0 lm/W，Table 2 行值是 10.0 lm/W，此处按表记录。摘要给出的 463–468 nm 与薄膜 PL 范围重合，六组器件的 EL 按表为 458–466 nm。[^identity][^table1][^table2]

## 与学位第 4 章对照

[[wang-2025-carbonyl-blue-thesis|王敏学位论文第 4 章]] 记录相同材料和六档同层序直接器件。期刊 Table 1 的 3 wt% 膜和溶液核心光物理与学位表 4-1 对应。期刊 Table 2 将最大亮度显示至十位，学位表保有六档整数亮度和 100 cd/m² 时 CE、PE、EQE。学位附表 3-1 另有量子产率分量、kₚ、k_d 和 kᵣ。按条件由两篇来源各自查证。[^table1][^table2][^thesis]

## 来源信息

[^identity]: Min Wang、Jingwen Xu、Ziwei Chen、Hui Chen、Ruming Jiang、Ben Zhong Tang、Zujin Zhao，*Journal of Materials Chemistry C* 14（2026）6609–6614，本地 0730。[DOI 10.1039/D6TC00266H](https://doi.org/10.1039/D6TC00266H)。出版页面列有补充 PDF，本次未取到独立文件，涉及 SI 的文字数值和图名按期刊主文定位。
[^design]: [电子页 2，Figure 1，骨架、外围位阻、热学和 CV](/moegirl-demo/raw-assets/papers/wang-2026-tp-sdo.pdf#page=2)。
[^solution]: [电子页 3，Figure 2，甲苯光谱、RMSD/NTO 与变温衰减](/moegirl-demo/raw-assets/papers/wang-2026-tp-sdo.pdf#page=3)。
[^table1]: [电子页 4，Table 1，光物理、能级和热学](/moegirl-demo/raw-assets/papers/wang-2026-tp-sdo.pdf#page=4)。
[^stack]: [电子页 4，Figure 3，器件结构、3 wt% 光谱／效率和色坐标](/moegirl-demo/raw-assets/papers/wang-2026-tp-sdo.pdf#page=4)。
[^table2]: [电子页 5，Table 2，六组直接器件和正文](/moegirl-demo/raw-assets/papers/wang-2026-tp-sdo.pdf#page=5)。
[^refs]: [电子页 6，References 13、29、31–34](/moegirl-demo/raw-assets/papers/wang-2026-tp-sdo.pdf#page=6)。
[^thesis]: [电子页 61，学位表 4-1](/moegirl-demo/raw-assets/papers/wang-2025-carbonyl-blue-thesis.pdf#page=61)、[电子页 63，学位表 4-2 与 100 cd/m² 效率](/moegirl-demo/raw-assets/papers/wang-2025-carbonyl-blue-thesis.pdf#page=63)、[电子页 97，学位附表 3-1 的分量与速率](/moegirl-demo/raw-assets/papers/wang-2025-carbonyl-blue-thesis.pdf#page=97)。
