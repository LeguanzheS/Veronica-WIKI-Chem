---
page_id: liu-2026-bn-pt.md
title: BN-Pt1–BN-Pt5 的环铂化、蓝光 TADF 与直接发射器件
kind: entry
description: 将 Pt 参与的自旋转换、BN-Pt5 低能磷光以及 SiTrzCz2 单发射体器件分开对照。
aliases:
- Hua-Chao Liu 2026
- BN-Pt1
- BN-Pt2
- BN-Pt3
- BN-Pt4
- BN-Pt5
- TMeBN
- e6004957
keywords:
- 环铂化
- 双齿 NHC
- MR-TADF
- Pt(II)
- SiTrzCz2
legacy_kind: paper
---

# BN-Pt1–BN-Pt5 的环铂化、蓝光 TADF 与直接发射器件


Hua-Chao Liu 等在 DABNA 衍生 B/N 多共振核心旁引入 N-杂环卡宾（NHC），使配体以碳–碳双齿方式环铂化。BN-Pt1 用乙酰丙酮辅助配体，BN-Pt2–BN-Pt4 用双吡唑硼酸根类辅助配体，BN-Pt4 的 NHC 为苯并咪唑型。BN-Pt5 用吡啶替代 NHC，作为发射机制对照。Scheme 1 给出的 BN-Pt1–BN-Pt4 一锅反应产率依次为 55%、58%、60%、52%。[^scheme]

## 发射机制及薄膜动力学

10⁻⁵ M 甲苯、300 K 下，BN-Pt1–BN-Pt4 的 PL 峰为 463–465 nm，FWHM 为 29–30 nm。77 K 甲苯中的 484–488 nm 数据属于磷光。2 wt% SiTrzCz2 膜在 300 K 的 PL 为 458–460 nm。BN-Pt2–BN-Pt4 的膜带宽为 26 nm，BN-Pt1 展宽至 42 nm，作者归因于空间屏蔽不足而引发的聚集。正文给四个配合物的光谱法 ΔEₛₜ 范围为 0.14–0.16 eV。Figure 3c 的 0.38–0.39 eV 是理论绝热差，分别保存。[^spectra][^table1][^calc]

| 同一 2 wt% SiTrzCz2 膜，300 K | PLQY | τₚ / ns | τ_d / μs | k_RISC / 10⁶ s⁻¹ |
| --- | ---: | ---: | ---: | ---: |
| BN-Pt1 | 61% | 4.9 | 5.0 | 2.45 |
| BN-Pt2 | 72% | 5.9 | 8.8 | 1.94 |
| BN-Pt3 | 80% | 5.6 | 7.6 | 1.67 |
| BN-Pt4 | 80% | 7.6 | 11.4 | 9.78 |

TMeBN 在同配方膜中的 τ_d 为 47 μs。BN-Pt4 的 k_RISC 在四个配合物中最快，τ_d 也最长。其 Table 1 的 k_r,s 为 1.3 × 10⁶ s⁻¹，其他三个为 10.3–17.9 × 10⁶ s⁻¹。正文将慢辐射部分归因于较低的 S₁→S₀ 振子强度（0.2913，对照其余三个的 0.3830–0.4127）。计算得到各配合物计算的 S₁ 保留超过 80% 的母体多共振成分，BN-Pt4 又具有最大的 Pt 相关轨道贡献与 S₁/T₁ 自旋–轨道耦合。[^spectra][^table1][^calc]

BN-Pt5 的 300 K 甲苯双发射由 460 nm 蓝光及 515 nm 绿光构成，原文把后者归于低能环铂化片段的磷光。其 45 μs 的绿色发光寿命来自 2 wt% **mCP** 掺杂膜。Figure 2c 把 BN-Pt5 的配体局域三重态绘在 MR 三重态下方，解释该绿光通道与 BN-Pt1–BN-Pt4 的 B/N 核心 TADF 的差别。[^spectra][^table1]

## 蓝光直接发射 OLED

器件层序为 ITO／HAT-CN (5 nm)／TAPC (30 nm)／TCTA (15 nm)／mCBP (20 nm)／SiTrzCz2:发射体 (25 nm)／SiTrzCz2 (10 nm)／ANT-BIZ (30 nm)／Liq (2 nm)／Al (100 nm)。作者在 1–4 wt% 内筛选掺量，主表给出最优的 2 wt%。BN-Pt3 和 BN-Pt4 本身是终端发射体。[^stack][^table2]

| 2 wt% 发射体 | EL 峰／FWHM | 最大 EQE | 1,000 cd/m² EQE | CIE（1,000 cd/m²） | 最大亮度 |
| --- | --- | ---: | ---: | --- | ---: |
| BN-Pt3 | 456／23 nm | 21.0% | 9.3% | (0.17, 0.15) | 11,300 cd/m² |
| BN-Pt4 | 456／23 nm | 23.6% | 12.6% | (0.17, 0.17) | 9,740 cd/m² |

两组开启电压均为 3.2 V。BN-Pt3／BN-Pt4 的峰值电流效率为 27.1／31.5 cd/A，峰值功率效率为 26.6／27.5 lm/W。正文报告 TMeBN 同架构对照的 23.6% 峰值 EQE 和 1,000 cd/m² 时的 7.4%。BN-Pt4 虽有较长的薄膜 τ_d，在 1,000 cd/m² 仍有较高 EQE，原文指出器件架构也影响滚降。补充文件本次未取得，主文转述的对照数值保留主文页位，未给出的掺量档位不从曲线估读。[^table2]

## 关联论文

- [[hatakeyama-2016|DABNA 的多共振构型]] 是此文配体前体的直接引用。
- [[cai-2022-au-bn|Au–NHC 配位的 AuBN]] 与 [[wang-2023-dczbn-au|DCzBN–Au]] 是 Figure 1 和正文讨论的 Au(I) 路线，便于对照用金属加速 RISC 的另一种配位方式。[^au]
- [[wang-2026-4cztps|4CzTPS 的蓝光磷光敏化器件]] 中，BD-02 是独立磷光敏化剂，激子最终由 D1-DBN 发光。本研究将 BD-02 作为蓝光磷光基准，并由掺杂的 BN-Pt 直接产生 MR-TADF。[^table2][^bd02]

## 来源信息

[^scheme]: Hua-Chao Liu 等，*Angewandte Chemie International Edition* 65（2026），e6004957 · [DOI](https://doi.org/10.1002/anie.6004957) · [电子页 3，Scheme 1](/moegirl-demo/raw-assets/papers/liu-2026-bn-pt.pdf#page=3)。
[^spectra]: 同文 · [电子页 4，Figure 2 与循环伏安](/moegirl-demo/raw-assets/papers/liu-2026-bn-pt.pdf#page=4)。
[^table1]: 同文 · [电子页 5，Table 1 与发射机制](/moegirl-demo/raw-assets/papers/liu-2026-bn-pt.pdf#page=5)。
[^calc]: 同文 · [电子页 6，Figure 3 与理论计算](/moegirl-demo/raw-assets/papers/liu-2026-bn-pt.pdf#page=6)。
[^stack]: 同文 · [电子页 6，OLED 层序和掺量](/moegirl-demo/raw-assets/papers/liu-2026-bn-pt.pdf#page=6)。
[^table2]: 同文 · [电子页 7，Figure 4、Table 2 及 TMeBN 正文对照](/moegirl-demo/raw-assets/papers/liu-2026-bn-pt.pdf#page=7)。
[^au]: 同文 · [电子页 2，Figure 1](/moegirl-demo/raw-assets/papers/liu-2026-bn-pt.pdf#page=2) · [电子页 9，参考文献 35–37](/moegirl-demo/raw-assets/papers/liu-2026-bn-pt.pdf#page=9)。
[^bd02]: Mengyu Wang 等 · [电子页 7–8，Figure 6–7 与 Table 2–3](/moegirl-demo/raw-assets/papers/wang-2026-4cztps.pdf#page=7)。
