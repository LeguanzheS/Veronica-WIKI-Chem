---
page_id: du-2024-boron-mr-perspective.md
title: 硼基多重共振发射体、效率与器件寿命展望
kind: entry
description: 按骨架调色、三重态管理、超荧光敏化和运行寿命回查早期硼基 MR-TADF 原始研究。
aliases:
- Mingxu Du
- Dongdong Zhang
- Du 2024
- Boron-based multiple resonance narrowband emitters and devices
- Moore and More 1:5
keywords:
- MR-TADF
- 硼基骨架
- 窄带
- 重原子
- 超荧光
- TTA
- RISC
- 稳定性
- Perspective
legacy_kind: paper
---

# 硼基多重共振发射体、效率与器件寿命展望


Du、Zhou、Luo、Duan 与 Zhang 从硼基发射体的窄带和 BT.2020 色域出发，把例子分为发射调色、效率和运行稳定性。原文刊头标作 Perspective。Table 1 主要服务于定位调色材料，稳定性读数见后半部正文、图和所引原始器件。[^bib][^overview]

## 用结构图寻找调色路径

| 改动范围 | 原文入口 | 原始研究入口 |
| --- | --- | --- |
| 核心周边片段替换或改造 | §2.1、Figure 2 | [[hatakeyama-2016|DABNA-1/2]]、[[yang-2021-imine-amine|γ-Cb-B 亚胺／胺]]、[[yang-2023-bndip|BNIP-tBuCz 供体设计]] |
| 中心苯环稠合与环扩展 | §2.2、Figure 3 | [[luo-2022-nbo-nbnp|NBO／NBNP]]、[[luo-2022-vtczbn|vTCzBN]]、[[xu-2022-bn-tp|BN-TP]] |
| 外围位点与给受体效应 | §2.3、Figure 4 | [[zhang-2019-green|2F／3F／4F-BN]]、[[qi-2021-bn-peripheral|外围取代 BN1–BN3]] |
| ν-DABNA 衍生和多杂原子框架 | §2.4、Figure 5 | [[liu-2022-nbo|N/B/O 位点]]、[[park-2022-heteraborin|多环杂硼 O/S 对照]] |

Table 1 将 PL 峰、EL 峰和各自 FWHM 并列，还列出 PLQY、EQE、CIE 和文献号。查颜色时先分开溶液、薄膜和器件。取代与稠合都可能改变共轭和分子间相互作用，主体和发光层也可能共同改变 EL。Qi 等 2021 的外围取代 BN1–BN3 与 [[lv-2022-bn|Lv 等 2022 多位点硼化 BN1–BN3]] 是不同分子系列。[^overview][^routes][^real]

## 效率按三重态如何利用来分

- **发射体内的 RISC。** §3.1 的 Figures 6–8 把重原子位置、S₁–Tₙ SOC 和器件 EQE–亮度分开。可回查 [[hua-2021-2ptzbn-preprint|2PXZBN／2PTZBN 氧硫对照]]、[[nagata-2021-bsbs|BSBS-N1]]、[[hu-2022-bnsese-preprint|BNSSe／BNSeSe]] 与 [[wang-2023-dczbn-au|DCzBN-Au]]。其中前两条涉及硫位置的有机分子设计，金配位属于不同结构路线。[^soc]
- **扭曲骨架及混合电荷转移。** Figures 9–10 对照 DBTN-2 的激发态分布和 1TICz／BOICz 的 LRCT/SRCT。[[cheng-2022-tcz|扭曲 TCZ-F-DABNA]] 与 [[meng-2023-boicz|BOICz 系列]] 给出相应的原始光谱与器件。[^excited]
- **外部敏化。** §3.3 说明 TADF 敏化剂先经 RISC，磷光敏化剂则可由三重态转移至终端发射体的单重态。Figures 11–12 可对照主体、敏化剂及终端承担的角色，再查 [[liu-2022-multilock-green|tCzphB-Ph 的磷光敏化与直接对照]]。[^sensi]

## 寿命要按器件结构、阈值和起始亮度读

| 运行策略 | 原文入口 | 核对口径 |
| --- | --- | --- |
| 蒽衍生物等 TTA 主体 | Figures 13–14；[t-DABNA-dtB 原始研究](https://doi.org/10.1002/adma.202108581)；[[wang-2023-dbcz-mes|DBCz-Mes]] | 区分单单元与串联、恒流与给定初始亮度、LT95 与 LT97。 |
| TADF 敏化/激子分配 | Figures 15–16 与 §4.2；[[zhang-2020-t-dabna|p4TCzPhBN／t-DABNA]] | 先看主体与各组分的角色，再对照实测 LT80、指定初始亮度和外推值；HDT-1、TED-TADF 是另两套架构。 |
| 磷光敏化及空穴俘获 | §4.2、Figure 17；[Pt(II)／ν-DABNA 原始研究](https://doi.org/10.1002/advs.202100586) | 保留底发射与顶发射区别。TBE01/02 示意图讨论 HOMO/空穴俘获与位阻，结合正文和参考文献定位证据。 |

Figure 17 图注把 TBE01/02 结构和空穴俘获示意标成引文 [64]，电子页 16–17 的正文及电子页 20 题录则对应 Kim 等的 [65]。同一个电子页 20 上，Nam 等 [64] 对应 Pt(II)／ν-DABNA。两项研究应分别追索。通用比较入口见 [[oled-stability|器件寿命]] 与 [[energy-transfer|能量转移与超荧光]]。若要看非硼、羰基及 X-π-X 的分子设计归纳，可并读 [[zhang-2025-xpix-design-review|张泽华等的分子设计综述]]。[^life][^final]

## 来源信息

[^bib]: Mingxu Du、Jianping Zhou、Xiaofeng Luo、Lian Duan、Dongdong Zhang，*Moore and More* 1，文章号 5（2024）。[DOI](https://doi.org/10.1007/s44275-024-00006-z) · [电子页 1，Perspective 刊头与摘要](/moegirl-demo/raw-assets/papers/du-2024-boron-mr-perspective.pdf#page=1)。
[^overview]: [电子页 2，Figures 1–2](/moegirl-demo/raw-assets/papers/du-2024-boron-mr-perspective.pdf#page=2) · [电子页 3，Table 1](/moegirl-demo/raw-assets/papers/du-2024-boron-mr-perspective.pdf#page=3)。
[^routes]: [电子页 4，核心片段及 Figure 3](/moegirl-demo/raw-assets/papers/du-2024-boron-mr-perspective.pdf#page=4) · [电子页 5，稠合与侧基调色](/moegirl-demo/raw-assets/papers/du-2024-boron-mr-perspective.pdf#page=5) · [电子页 6，Figure 4](/moegirl-demo/raw-assets/papers/du-2024-boron-mr-perspective.pdf#page=6) · [电子页 7，Figure 5](/moegirl-demo/raw-assets/papers/du-2024-boron-mr-perspective.pdf#page=7)。
[^real]: [电子页 18，调色案例的参考文献 [4]–[28]](/moegirl-demo/raw-assets/papers/du-2024-boron-mr-perspective.pdf#page=18)。
[^soc]: [电子页 8，Figure 6 与 O/S/Se](/moegirl-demo/raw-assets/papers/du-2024-boron-mr-perspective.pdf#page=8) · [电子页 9，Figures 7–8 与金配位](/moegirl-demo/raw-assets/papers/du-2024-boron-mr-perspective.pdf#page=9)。
[^excited]: [电子页 10，Figures 9–10 与扭曲、CT 混合](/moegirl-demo/raw-assets/papers/du-2024-boron-mr-perspective.pdf#page=10) · [电子页 11，结构与效率讨论](/moegirl-demo/raw-assets/papers/du-2024-boron-mr-perspective.pdf#page=11)。
[^sensi]: [电子页 11，Figure 11 与 TADF 敏化](/moegirl-demo/raw-assets/papers/du-2024-boron-mr-perspective.pdf#page=11) · [电子页 12，Figure 12 与磷光敏化](/moegirl-demo/raw-assets/papers/du-2024-boron-mr-perspective.pdf#page=12)。
[^life]: [电子页 13，TTA 主体和 Figure 13](/moegirl-demo/raw-assets/papers/du-2024-boron-mr-perspective.pdf#page=13) · [电子页 14，Figure 14](/moegirl-demo/raw-assets/papers/du-2024-boron-mr-perspective.pdf#page=14) · [电子页 15，Figures 15–16](/moegirl-demo/raw-assets/papers/du-2024-boron-mr-perspective.pdf#page=15) · [电子页 16，Figure 17 与寿命案例](/moegirl-demo/raw-assets/papers/du-2024-boron-mr-perspective.pdf#page=16)。
[^final]: [电子页 17，TBE01/02 续段与结论](/moegirl-demo/raw-assets/papers/du-2024-boron-mr-perspective.pdf#page=17) · [电子页 19，参考文献 [34]–[60]](/moegirl-demo/raw-assets/papers/du-2024-boron-mr-perspective.pdf#page=19) · [电子页 20，参考文献 [61]–[65]](/moegirl-demo/raw-assets/papers/du-2024-boron-mr-perspective.pdf#page=20)。
