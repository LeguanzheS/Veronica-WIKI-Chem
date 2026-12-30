---
page_id: xu-2026-qoptz-qoad-exciplex.md
title: QOPTZ／QOAD 激基复合物与绿光层间超荧光
description: 区分稀甲苯单体、10 wt% mCBP 激基复合物、宽谱直接器件和 tCzphB-Fl 层间敏化。
aliases:
- Jingwen Xu 2026
- Min Wang QOPTZ QOAD
- QOPTZ
- QOAD
- tCzphB-Fl exciplex sensitization
keywords:
- 羰基／氮
- 激基复合物
- mCBP
- 层间敏化
- 绿色超荧光
- OLED
kind: entry
legacy_kind: paper
---

# QOPTZ／QOAD 激基复合物与绿光层间超荧光


QOPTZ 和 QOAD 在甲苯中以孤立分子的快荧光为主。它们与 mCBP 形成的激基复合物具有红移、展宽的 PL 和热激活的延迟分量。研究既测试其直接发光，也将两个激基复合物用于绿光 tCzphB-Fl 的独立敏化层。前者的 EL FWHM 为 82–90 nm，后者在 538 nm 保持 32 nm。[^identity][^solution][^ct][^devices][^hf]

## 从稀溶液到 mCBP 激基复合物

QOPTZ 含羰基和砜基，QOAD 采用三羰基骨架。两物以 NMR、HRMS 和 HPLC 做结构与纯度表征。QOPTZ 氯仿缓慢挥发取得晶体，QOAD 晶体数据取自 [26–27]。期刊将二者晶面间距列作 3.244/3.327 Å。测得 Td 374/372 °C、Tg 188/190 °C，CV 换算 HOMO/LUMO 为 −6.25/−2.88、−6.27/−2.95 eV。论文引言对 QOPTZ/QOAD 所含羰基和砜基的列举次序与 Figure 1 结构出入，本文按结构图及合成身份记录。[^synthesis][^solution]

| 分子 | 10⁻⁵ M 甲苯吸收／PL／FWHM (nm) | 甲苯 PLQY／τₚ | 77 K 甲苯磷光峰 (nm) | 甲苯 ΔEₛₜ (eV) |
| --- | --- | --- | --- | --- |
| QOPTZ | 405 / 413 / 28 | 约 1% / 6.2 ns | 458 | 0.27 |
| QOAD | 411 / 420 / 35 | 约 1% / 6.1 ns | 459 | 0.31 |

斯托克斯位移分别为 8 和 9 nm，通氮后 PLQY 近似不变。作者由室温荧光与 77 K 磷光估计甲苯 ΔEₛₜ。[^solution][^ct]

| 分子 | 10 wt% mCBP 膜 PL (nm) | τₚ (ns)／τd (μs) | PLQY (%) | S₁／T₁／ΔEₛₜ (eV) | k_RISC／kᵣ／kₙᵣ (s⁻¹) |
| --- | --- | --- | --- | --- | --- |
| QOPTZ | 525 | 72 / 6.0 | 82.5 | 2.66 / 2.59 / 0.07 | 6.11 × 10⁶ / 3.2 × 10⁵ / 6.6 × 10⁴ |
| QOAD | 520 | 37 / 7.6 | 68.2 | 2.70 / 2.62 / 0.08 | 5.08 × 10⁶ / 4.8 × 10⁵ / 22.3 × 10⁴ |

从 100 K 升到 300 K 时延迟分量增强。掺杂膜吸收近似叠加单组分光谱，PL 则红移并展宽，随掺量增加的光谱变化与变温衰减共同支持激基复合物。B3LYP/6-31G(d,p) 计算比较孤立分子和激基复合物，后者 HOMO 主要位于 mCBP，LUMO 主要位于羰基受体。以 QOPTZ 为例，理论 ΔEₛₜ 由 0.47 eV 降至 0.06 eV。Figure 3 列出四种模型的 S₁、T₁–T₈ 与轨道图。正文给出 QOPTZ 和 QOAD 的 S₀–S₁ 几何 RMSD 为 0.0227/0.0187 Å。[^ct][^photophysics][^calc]

## 八组直接器件

期刊结构为 ITO／HATCN (5)／TAPC (50)／TCTA (5)／mCP (5)／EML (20)／PPF (5)／TmPyPB (30)／LiF (1)／Al，括号内以 nm 计。EML 是 20 nm 的 QOPTZ 或 QOAD／mCBP，掺量各为 1、5、10、20 wt%。CE、PE、EQE 斜线前后对应峰值与 1,000 cd/m²。[^stack][^devices]

| 器件 | Vₒₙ (V) | EL (nm) | Lmax (cd/m²) | CE (cd/A) | PE (lm/W) | EQE (%) | CIE (x, y) | FWHM (nm) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 wt% QOPTZ | 3.5 | 510 | 20390 | 65.8 / 55.7 | 58.6 / 37.3 | 21.4 / 18.4 | (0.265, 0.534) | 90 |
| 5 wt% QOPTZ | 3.3 | 518 | 32360 | 82.6 / 71.5 | 77.9 / 53.5 | 24.8 / 21.9 | (0.289, 0.576) | 86 |
| 10 wt% QOPTZ | 3.1 | 526 | 41180 | 82.8 / 80.0 | 79.1 / 66.1 | 24.2 / 23.5 | (0.324, 0.589) | 88 |
| 20 wt% QOPTZ | 3.1 | 544 | 46710 | 76.3 / 73.3 | 72.6 / 57.6 | 22.2 / 21.1 | (0.381, 0.576) | 88 |
| 1 wt% QOAD | 3.6 | 496 | 11290 | 48.2 / 37.6 | 42.3 / 24.6 | 18.1 / 14.4 | (0.207, 0.448) | 82 |
| 5 wt% QOAD | 3.3 | 510 | 19410 | 59.5 / 46.4 | 56.0 / 29.7 | 19.2 / 15.3 | (0.264, 0.535) | 90 |
| 10 wt% QOAD | 3.3 | 522 | 25130 | 64.1 / 55.6 | 59.3 / 38.0 | 19.4 / 16.8 | (0.304, 0.576) | 90 |
| 20 wt% QOAD | 3.1 | 534 | 22990 | 57.8 / 54.1 | 54.3 / 40.5 | 16.9 / 15.8 | (0.349, 0.581) | 90 |

5 wt% QOPTZ 的峰值 EQE 最高，为 24.8%。10 wt% QOPTZ 在 1,000 cd/m² 仍有 23.5%，相比 24.2% 峰值下降约 2.9%。QOAD 的峰值 EQE 在 10 wt% 为 19.4%。[^devices]

## 三组绿光器件与寿命

期刊 A、B 在基础层序中依次加入 mCBP／2 wt% tCzphB-Fl 终端层和 mCBP／10 wt% QOPTZ 或 QOAD 激基复合物敏化层。期刊文字列 EML 总厚 20 nm，Figure 5 标明两层及顺序，单独厚度没有列出。对照 C 为 mCBP／2 wt% tCzphB-Fl，无独立敏化层。下表寿命为初始亮度 1,000 cd/m² 的 LT50。[^devices][^hf]

| 器件 | Vₒₙ (V) | EL (nm) | Lmax (cd/m²) | CE (cd/A) | PE (lm/W) | EQE (%) | CIE (x, y) | FWHM (nm) | LT50 (h) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A／QOPTZ | 3.1 | 538 | 56780 | 132.2 / 84.1 | 133.2 / 66.0 | 32.0 / 20.8 | (0.315, 0.648) | 32 | 3.5 |
| B／QOAD | 3.2 | 538 | 45130 | 130.8 / 84.7 | 128.5 / 66.5 | 32.7 / 21.7 | (0.292, 0.632) | 32 | 1.0 |
| C／仅终端 | 3.7 | 538 | 21970 | 135.7 / 29.8 | 112.4 / 16.4 | 31.1 / 6.9 | (0.306, 0.673) | 31 | 0.2 |

期刊 e7 正文把器件 B 的启亮电压写成 3.4 V，Table 2 行值为 3.2 V。上表按 Table 2 录入。tCzphB-Fl 的源研究是 [[liu-2022-multilock-green|刘等的绿光材料与磷光敏化]]。另一个共用该终端的 [[zeng-2025-pic-txt-rtp|RTP 层间器件]] 用有机磷光敏化并采用不同的寿命口径。[^devices][^refs]

## 与学位第 3 章对照

与 [[wang-2025-carbonyl-blue-thesis|王敏学位论文第 3 章]] 的八组直接器件表列电性对应。学位 e51 的直接器件层序文字没有列 PPF，学位 e53 的 HF 结构图画有 PPF，期刊 e5、e7 分别把 5 nm PPF 写入两种结构。学位 A/C/E 与正式 A/B/C 的表列电性相同，A/C 的学位配方分别给出 5+5 nm，两组期刊单侧配方未给对应的分层厚度。学位双侧 B/D 的表列与寿命仅见于学位原件。对照组学位 E 0.03 h 与期刊 C 0.2 h 分别保留，单、双侧配方与寿命一同查看。学位 QOAD 膜 τₚ 36 ns、k_RISC 5.21 × 10⁶ s⁻¹ 与正式 37 ns、5.08 × 10⁶ s⁻¹ 分别定位到自己的表。[[xu-2024-pqcz|早期 QCZ 同层 Cz-XT 蓝光]] 则对应学位第 2 章，可比较敏化材料角色与层位。[^photophysics][^devices][^thesis]

## 来源信息

[^identity]: Jingwen Xu、Min Wang、Jinshi Li、Ben Zhong Tang、Zujin Zhao，*FlexMat* 3（2026）359–367，本地 1342。[DOI 10.1002/flm2.70027](https://doi.org/10.1002/flm2.70027)。补充 PDF 出版者列为 Supporting Information S1，本次未取到独立 PDF。标示为 S 图或 S 表的数据定位到实际已阅读的主文转述页。
[^synthesis]: [电子页 2，材料表征、热学及 CV](/moegirl-demo/raw-assets/papers/xu-2026-qoptz-qoad-exciplex.pdf#page=2)。
[^solution]: [电子页 3，Figure 1、晶体与甲苯溶液数据](/moegirl-demo/raw-assets/papers/xu-2026-qoptz-qoad-exciplex.pdf#page=3)。
[^ct]: [电子页 4，Figure 2、10 wt% 混合膜和激基复合物证据](/moegirl-demo/raw-assets/papers/xu-2026-qoptz-qoad-exciplex.pdf#page=4)。
[^photophysics]: [电子页 5，Table 1，绝对效率、寿命与速率](/moegirl-demo/raw-assets/papers/xu-2026-qoptz-qoad-exciplex.pdf#page=5)。
[^calc]: [电子页 5，§2.3，计算方法、RMSD 与 ΔEₛₜ](/moegirl-demo/raw-assets/papers/xu-2026-qoptz-qoad-exciplex.pdf#page=5)、[电子页 6，Figure 3，单体／激基复合物理论能级](/moegirl-demo/raw-assets/papers/xu-2026-qoptz-qoad-exciplex.pdf#page=6)。
[^stack]: [电子页 5，器件层序](/moegirl-demo/raw-assets/papers/xu-2026-qoptz-qoad-exciplex.pdf#page=5)、[电子页 6，Figure 4，直接器件图](/moegirl-demo/raw-assets/papers/xu-2026-qoptz-qoad-exciplex.pdf#page=6)。
[^devices]: [电子页 7，Table 2 及亮度、寿命正文](/moegirl-demo/raw-assets/papers/xu-2026-qoptz-qoad-exciplex.pdf#page=7)。
[^hf]: [电子页 8，Figure 5，HF 配方、光谱和效率曲线](/moegirl-demo/raw-assets/papers/xu-2026-qoptz-qoad-exciplex.pdf#page=8)。
[^refs]: [电子页 9，参考文献 40、46–47](/moegirl-demo/raw-assets/papers/xu-2026-qoptz-qoad-exciplex.pdf#page=9)。
[^thesis]: [电子页 51，学位直接器件层序](/moegirl-demo/raw-assets/papers/wang-2025-carbonyl-blue-thesis.pdf#page=51)、[电子页 53，图 3-8 与五种 EML](/moegirl-demo/raw-assets/papers/wang-2025-carbonyl-blue-thesis.pdf#page=53)、[电子页 54，表 3-2 与 B/D/E 寿命](/moegirl-demo/raw-assets/papers/wang-2025-carbonyl-blue-thesis.pdf#page=54)、[电子页 92，补充光物理表](/moegirl-demo/raw-assets/papers/wang-2025-carbonyl-blue-thesis.pdf#page=92)。
