---
page_id: zhang-2023-mr-vibronic-modes.md
kind: entry
title: 末态正常模与前线轨道空间重叠对窄带发光的影响
description: 核读三种多共振分子、蒽和红光 pCNQ-TPA 的振动分辨模拟，定位模式编号与图例异文。
aliases:
- Heming Zhang 2023
- Vibronic transitions determined narrowband emission
- pCNQ-TPA
- Anthracene-M3
- 10.1039/d3tc01355c
keywords:
- 振动分辨谱
- Franck–Condon
- Herzberg–Teller
- MOMAP
- 正常模
- DABNA
- pCNQ-TPA
legacy_kind: paper
---

# 末态正常模与前线轨道空间重叠对窄带发光的影响


Heming Zhang 等以三个典型 B/N 多重共振发光体和蒽为模型，把模拟发射带宽与末态正常模、HOMO/LUMO 的空间分布对照。作者随后用改变蒽外围和重构 pCNQ-TPA 的计算案例，检验减少核心轨道与振型重叠能否压低振动带。这是一项计算研究。文中的既有实验带宽和薄膜红光峰作为参照。[^modes][^theory][^red]

## 模型与光谱

原文从费米黄金规则出发，给出 Franck–Condon 近似和对跃迁偶极随正常坐标变化的 Herzberg–Teller 展开。电子与振动波函数由 Gaussian 16 得到，振动分辨电子谱用 MOMAP 计算。论文通过 Fig. 2 的相对波长谱线和 Fig. 3 的模式重组能讨论哪些振动参与展宽。[^theory]

| 模型 | 计算 FWHM（nm） | Fig. 2 案例的模式编号与波数（cm⁻¹） |
|---|---:|---|
| 蒽 | 60.5 | 48 / 1427.35，53 / 1594.46 |
| DABNA-1 | 28.9 | 49 / 752.12，129 / 1626.13 |
| DABNA-Cz（原文模型名） | 23.5 | 77 / 783.19，180 / 1638.49 |
| ν-DABNA | 15.3 | 8 / 20.57，29 / 82.17 |

三种 MR 材料的 30、26、18 nm 是该文引用的既有实验参照。作者指出，蒽的示例振型和前线轨道都遍及分子，多重共振模型的轨道更多位于核心，部分振型更多分布在外围。Fig. 3 进一步将 1,400–1,700 cm⁻¹ 区域若干模的重组能与展宽联系起来。该解释针对这组结构比较，Fig. 2 中也有较低波数的代表正常模。[^modes][^theory][^prose]

## 外围设计及红光模型

Anthracene-M1 用甲基和异丙基，M2 引入烷基链，M3 用烷基链及三甲基苯基外围。Fig. 4 对四者进行同类模拟，M3 的 FWHM 标为 30.9 nm，蒽为 60.5 nm。作者用外围振型的位置讨论相对波长 25–50 nm 区域的强度变化。[^prose][^red]

pCNQ-TPA 的早期实验报告是在薄膜中约 724 nm 发射、FWHM 120 nm。本研究的单分子模拟给 pCNQ-TPA 的 FWHM 为 86.2 nm。改造模型将三苯胺供体更换为咔唑基，并在外围加入甲基苯基，其模拟峰为 597.4 nm、FWHM 48.6 nm。计算的带宽缩小伴随发射显著向短波移动。该模型没有器件实测。[^red][^redmode][^prior-red]

Fig. 5 对 pCNQ-TPA 说明了 Mode 3（16.86 cm⁻¹）在供体上与 HOMO 重叠，Mode 179（1463.09 cm⁻¹）在受体一侧与 LUMO 重叠。改造体的 Mode 19（6.84 cm⁻¹）涉及氰基和部分外围，Mode 438（1417.98 cm⁻¹）仍在受体一侧与 LUMO 重叠。高频模仍存在，作者通过参与发光的模式和相对强度变化解释谱宽变化。[^red][^redmode]

## 图表与正文的异文

- Fig. 2e 给 ν-DABNA 的 Mode 29 为 82.17 cm⁻¹，电子页 4 的正文写作 1638.49 cm⁻¹。DABNA-Cz 的 1638.49 cm⁻¹ 在 Fig. 2d 归给 Mode 180，Fig. 3 振型插图则归给 Mode 154，并将 Mode 180 标为 1360.73 cm⁻¹。各图按自己的标注保留。[^modes][^theory][^prose]
- Fig. 6 图例将红线归原 pCNQ-TPA、蓝线归改造体，但图中红色标出的 Mode 438 按 Fig. 5d 和正文属于改造体。这里依据 Fig. 5 的分子结构和正文归属模式，保留 Fig. 6 配色异文。[^red][^redmode]
- 电子页 4 在裸 MR 核段落的 34.8 nm 后直接接比较级，绝对值和带宽增量的读法有歧义，需回查 Fig. S2。出版社列有补充信息 PDF，本地尚未取得。[^prose]

## 与其他论文的关系

- 本文通过原始文献 [[hatakeyama-2016|Hatakeyama 等的 DABNA-1]] 与 [[liang-2018-tbn|Liang 等的外围扩展研究]]追踪模型来源。Zhang 文本把第二种模型称为 DABNA-Cz，各页保留原论文的化合物写法和各自介质。[^modes][^model-refs]
- [[cui-2025-dabna-czbn-p-as|Cui 等的 DABNA/CzBN 重原子计算]]直接引用本文，采用另一组替换模型讨论核心振动的谱宽影响。[[gierschner-2026-color-purity|Gierschner 等的谱宽综述]]也直接引用本文，并讨论如何比较波长、能量尺度的半峰宽与有效带宽。[^later]

## 来源信息

Heming Zhang、Lianbao Ke、Zhiqiang Li 等，Journal of Materials Chemistry C 11（2023），9300–9307。电子页 1 对应印刷页 9300。[正式论文 DOI](https://doi.org/10.1039/d3tc01355c) · [本地原文](/moegirl-demo/raw-assets/papers/zhang-2023-mr-vibronic-modes.pdf#page=1) · [出版社补充文件目录](https://pubs.rsc.org/en/content/articlelanding/2023/tc/d3tc01355c)。

[^modes]: [电子页 2，Fig. 1–2 结构、发射谱与示例模式](/moegirl-demo/raw-assets/papers/zhang-2023-mr-vibronic-modes.pdf#page=2)。
[^theory]: [电子页 3，费米黄金规则、HT 展开及 Fig. 3](/moegirl-demo/raw-assets/papers/zhang-2023-mr-vibronic-modes.pdf#page=3)。
[^prose]: [电子页 4，模式正文、裸核与 Fig. 4](/moegirl-demo/raw-assets/papers/zhang-2023-mr-vibronic-modes.pdf#page=4)。
[^red]: [电子页 5，蒽模拟、pCNQ-TPA 结构和 Fig. 5 振型](/moegirl-demo/raw-assets/papers/zhang-2023-mr-vibronic-modes.pdf#page=5)。
[^redmode]: [电子页 6，发射峰估计、Fig. 6 及正常模归属](/moegirl-demo/raw-assets/papers/zhang-2023-mr-vibronic-modes.pdf#page=6)。
[^prior-red]: [电子页 7，参考文献 3](/moegirl-demo/raw-assets/papers/zhang-2023-mr-vibronic-modes.pdf#page=7) · [pCNQ-TPA 原始实验论文](https://doi.org/10.1002/anie.202103070)。
[^model-refs]: [电子页 7，参考文献 8、12、13](/moegirl-demo/raw-assets/papers/zhang-2023-mr-vibronic-modes.pdf#page=7) · [Hatakeyama 2016 电子页 1](/moegirl-demo/raw-assets/papers/hatakeyama-2016.pdf#page=1) · [Liang 2018 电子页 3](/moegirl-demo/raw-assets/papers/liang-2018-tbn.pdf#page=3)。
[^later]: [Cui 等电子页 12，参考文献 57](/moegirl-demo/raw-assets/papers/cui-2025-dabna-czbn-p-as.pdf#page=12) · [Gierschner 等电子页 22，参考文献](/moegirl-demo/raw-assets/papers/gierschner-2026-color-purity.pdf#page=22)。
