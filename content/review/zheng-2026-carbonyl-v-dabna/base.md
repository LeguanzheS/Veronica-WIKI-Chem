---
kind: entry
page_id: zheng-2026-carbonyl-v-dabna.md
title: 羰基锁定 CO-v-DABNA 的纯绿光与低效率滚降
description: 在多硼 v-DABNA 骨架中融合羰基，区分溶液、两类掺杂薄膜、主二元绿光效率器件和另制寿命器件。
aliases:
- v-DABNAMe
- ν-DABNAMe
- CO-v-DABNAMe
- CO-ν-DABNAMe
- CO-v-DABNAPh
- CO-ν-DABNAPh
- Pingping Zheng 2026
- e5771174
keywords:
- MR-TADF
- 多硼
- 羰基锁定
- 纯绿光
- RISC
- 二元直接 OLED
- 效率滚降
legacy_kind: paper
---

# 羰基锁定 CO-v-DABNA 的纯绿光与低效率滚降


Zheng 等在多硼 v-DABNA 骨架上融合羰基，制得 CO-v-DABNAMe 和 CO-v-DABNAPh。稀甲苯 PL 为 503 和 508 nm，带宽均为 21 nm。直接二元器件在 1,000 cd/m² 时保持 34.1% 和 34.8% 的 EQE，峰值相对滚降为 3.4% 和 3.9%。[设计与合成，电子页 2](/moegirl-demo/raw-assets/papers/zheng-2026-carbonyl-v-dabna.pdf#page=2) · [Table 1，电子页 6](/moegirl-demo/raw-assets/papers/zheng-2026-carbonyl-v-dabna.pdf#page=6) · [Table 2，电子页 9](/moegirl-demo/raw-assets/papers/zheng-2026-carbonyl-v-dabna.pdf#page=9)

## 分子结构和实验光物理

作者以 v-DABNAMe 作蓝光对照，通过逐步芳胺偶联、硼化环合和引入羰基形成锁定骨架。CO-v-DABNAPh 将 Me 版的甲基取代换为苯基。三者在 5% 失重时的热分解温度为 475、480、486 °C。无水二氯甲烷 CV 给出 HOMO −5.07、−5.40、−5.44 eV。以吸收起始的光学能隙推得 LUMO −2.44、−2.97、−3.03 eV。单晶实测表明，锁定后芳基取向和分子间堆积均有变化，CO-v-DABNAMe 的分子间 π–π 距为 3.35–4.12 Å，对照为 3.90–4.24 Å。[电子页 2–3，Scheme 1、合成及能级](/moegirl-demo/raw-assets/papers/zheng-2026-carbonyl-v-dabna.pdf#page=2) · [电子页 5–6，单晶与 Figure 2](/moegirl-demo/raw-assets/papers/zheng-2026-carbonyl-v-dabna.pdf#page=5)

| 发射体 | 甲苯吸收／PL 峰／FWHM（nm） | 光谱起始 ΔEₛₜ（meV） | PhCzBCz 膜 PL 峰／FWHM（nm） | PhCzBCz 膜 PLQY／τₚ／τ_d（%／ns／μs） |
| --- | --- | ---: | --- | --- |
| v-DABNAMe | 460／468／15 | 26 | 474／18 | 92／4.6／5.4 |
| CO-v-DABNAMe | 493／503／21 | 14 | 515／27 | 98／6.3／4.5 |
| CO-v-DABNAPh | 498／508／21 | 15 | 519／26 | 99／6.0／4.7 |

甲苯浓度为 1.0 × 10⁻⁵ M，常温光谱为 298 K。ΔEₛₜ 取 77 K 荧光和磷光起始能之差。Figure 3 另以能量单位标出三个带宽 0.083、0.103、0.099 eV。薄膜条件为 PhCzBCz 主体、1 wt% 发射体、氮气、298 K。据 PLQY 与寿命推得 k_RISC 依次为 2.3、5.2、5.8 × 10⁵ s⁻¹。将主体更换为 DMIC-TRZ、保持 1 wt% 后，三个薄膜的 PL 峰／带宽依次为 475／20、516／26、520／25 nm，PLQY 为 92、99、99%，k_RISC 为 5.6、8.4、9.1 × 10⁵ s⁻¹。[电子页 6，Table 1](/moegirl-demo/raw-assets/papers/zheng-2026-carbonyl-v-dabna.pdf#page=6) · [电子页 7，Figure 3、DMIC-TRZ 薄膜与速率推断](/moegirl-demo/raw-assets/papers/zheng-2026-carbonyl-v-dabna.pdf#page=7)

## 计算如何解释红移和动力学

DFT 前线轨道图保留 MR 的交替局域分布，羰基对 LUMO 的稳定作用更强。B3LYP/6-31G(d,p) 构型上的 SCS-CC2 给出三个 ΔEₛₜ 为 0.037／0.031／0.034 eV；实验低温光谱的 ΔEₛₜ 单独登记。两种羰基发射体的 S₁–T₃ SOC 升到 0.456 和 0.552 cm⁻¹，对照为 0.134 cm⁻¹。相较之下，CO-v-DABNAPh 和对照的 S₁–T₁ SOC 同为 0.028 cm⁻¹。作者根据羰基氧附近的差分密度、较小的计算 T₂–T₁ 能隙以及高三重态耦合，提出部分 n–π* 混合与高三重态参与可能共同促进 RISC。MOMAP 模拟的 PL 峰／带宽为 455／16、496／21、506／21 nm。[电子页 4–5，Figure 1、SOC 与振动分析](/moegirl-demo/raw-assets/papers/zheng-2026-carbonyl-v-dabna.pdf#page=4) · [电子页 6，Figure 2 差分密度、Table 1 实验值](/moegirl-demo/raw-assets/papers/zheng-2026-carbonyl-v-dabna.pdf#page=6)

## 二元直接器件与另制寿命器件

主效率器件通过真空蒸镀制备，层序为 ITO／TAPC 50 nm／TCTA 5 nm／DMIC-TRZ: 1 wt% 发射体 30 nm／TmPyPB 30 nm／LiF 1 nm／Al 100 nm。发光层含主体和发射体两种组分。主文中 61.6／67.4／68.1% 的 FRET 效率是从 DMIC-TRZ 主体向对应发射体的光谱重叠计算值。两个羰基衍生物的水平发射偶极比例为 83% 和 85%。[电子页 7，完整层序](/moegirl-demo/raw-assets/papers/zheng-2026-carbonyl-v-dabna.pdf#page=7) · [电子页 8，Figure 4、发光偶极](/moegirl-demo/raw-assets/papers/zheng-2026-carbonyl-v-dabna.pdf#page=8) · [电子页 9，FRET](/moegirl-demo/raw-assets/papers/zheng-2026-carbonyl-v-dabna.pdf#page=9)

| 发射体 | EL 峰／FWHM（nm） | CIE（100 cd/m²） | 峰值 EQE | 1,000 cd/m² EQE | 1,000 cd/m² 相对滚降 |
| --- | --- | --- | ---: | ---: | ---: |
| v-DABNAMe | 476／25 | (0.12, 0.28) | 27.0% | 21.6% | 20.0% |
| CO-v-DABNAMe | 516／26 | (0.18, 0.72) | 35.3% | 34.1% | 3.4% |
| CO-v-DABNAPh | 520／26 | (0.19, 0.73) | 36.2% | 34.8% | 3.9% |

Figure 4d,e 另标明两种绿光器件在 1,000 cd/m² 时的电流效率分别为 123.0、125.5 cd/A，功率效率为 111.4、119.0 lm/W。开启电压定义在 1 cd/m²。[电子页 8，Figure 4](/moegirl-demo/raw-assets/papers/zheng-2026-carbonyl-v-dabna.pdf#page=8) · [电子页 9，Table 2 与表注](/moegirl-demo/raw-assets/papers/zheng-2026-carbonyl-v-dabna.pdf#page=9)

作者另制了一组寿命器件。初始亮度同为 1,000 cd/m² 时，实测 LT50 为 19／80／94 h。该构型对应的峰值与 1,000 cd/m² EQE 分别为 17.1%／13.5%、27.6%／25.8%、29.6%／28.0%。主文将该结构指向补充 Figure S42，主体、掺杂比及完整层序留待补图核实。[电子页 9，Figures S42–S43 的主文说明](/moegirl-demo/raw-assets/papers/zheng-2026-carbonyl-v-dabna.pdf#page=9)

## 关联阅读

- [[zheng-2025-co-bczbn-dabna|同组的蓝光羰基锁定]]使用 BCz-BN 和 t-DABNA；羰基化的光谱位移方向与本篇多硼对照不同。本篇引文 [23]。[电子页 2，设计脉络](/moegirl-demo/raw-assets/papers/zheng-2026-carbonyl-v-dabna.pdf#page=2)
- [[cheng-2024-h-bnco|h-BNCO-1 的二元绿光器件]]与本篇均用 DMIC-TRZ／1 wt% 发射体，可同看两套器件的带宽和指定亮度 EQE。本篇引文 [19]。[电子页 7，主器件配方](/moegirl-demo/raw-assets/papers/zheng-2026-carbonyl-v-dabna.pdf#page=7) · [电子页 9，器件数据](/moegirl-demo/raw-assets/papers/zheng-2026-carbonyl-v-dabna.pdf#page=9)
- [[yang-2024-tczbao|TCZBAO 羰基稠合]]和 [[fu-2026-cbn-auxiliary|CBN 系列辅助单元]]是另外两类羰基引入方案，对应引文 [20]、[24]。[电子页 2，引言比较](/moegirl-demo/raw-assets/papers/zheng-2026-carbonyl-v-dabna.pdf#page=2)
- [[pershin-2019-exchange|Pershin 的短程电荷转移计算]]和 [[hall-2022-correlation|Hall 的电子相关基准]]对应 SCS-CC2 方法引文 [30]、[31]。[电子页 4，激发态计算](/moegirl-demo/raw-assets/papers/zheng-2026-carbonyl-v-dabna.pdf#page=4)
- [[wu-2021-host-guest|Wu 的主客体对照]]用于追查固态展宽；[[liu-2026-cbd-dabna|CBD-DABNA]]提供另一组 DMIC-TRZ／1 wt% 的直接器件以及另列的 Ir 敏化组。[电子页 6，薄膜讨论与引文 [63]](/moegirl-demo/raw-assets/papers/zheng-2026-carbonyl-v-dabna.pdf#page=6) · [电子页 7，直接器件](/moegirl-demo/raw-assets/papers/zheng-2026-carbonyl-v-dabna.pdf#page=7)

## 来源信息

Pingping Zheng、Linjie Li、Haitao Wu、Weibo Cui、Lixiao Guo、Chenglong Li，*Angewandte Chemie International Edition* 65（2026），e5771174。[DOI](https://doi.org/10.1002/anie.5771174) · [原文首页](/moegirl-demo/raw-assets/papers/zheng-2026-carbonyl-v-dabna.pdf#page=1) · [参考文献 [1]–[30]](/moegirl-demo/raw-assets/papers/zheng-2026-carbonyl-v-dabna.pdf#page=10) · [参考文献 [31]–[60]](/moegirl-demo/raw-assets/papers/zheng-2026-carbonyl-v-dabna.pdf#page=11) · [参考文献 [61]–[70] 及补充资料文件名](/moegirl-demo/raw-assets/papers/zheng-2026-carbonyl-v-dabna.pdf#page=12)。文中页位为本地 12 页 PDF 的电子页码。Supporting Information 文件名为 `anie74716-sup-0001-SuppMat.docx`，当前页引用主文中可核的补充表图数据。
