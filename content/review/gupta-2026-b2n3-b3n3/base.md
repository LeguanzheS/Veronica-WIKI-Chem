---
page_id: gupta-2026-b2n3-b3n3.md
title: B2N3 与 B3N3 的末端咔唑稠合和深蓝超荧光 OLED
description: 对照梯形骨架共平面性、混合电荷转移、PPT 薄膜和同主体敏化器件。
aliases:
- Abhishek Kumar Gupta
- Shantaram S. Kothavale
- B2N3
- B3N3
- Terminal Carbazole Fused Ladder-Type
keywords:
- 梯形稠环
- 咔唑
- heptacene
- PPT
- DPEPO
- 超荧光
- SRCT
- LRCT
kind: entry
legacy_kind: paper
---

# B2N3 与 B3N3 的末端咔唑稠合和深蓝超荧光 OLED


Gupta、Kothavale 等比较两端均稠合咔唑的 B2N3 和 B3N3。B3N3 有连续并近似平面的 B,N 掺杂庚并苯骨架，其稀甲苯 PL 比 B2N3 更蓝、更窄，为 427／25 nm，相比 B2N3 的 441／32 nm。两种发射体在自发直掺 OLED 中效率较低，在 DPEPO 中加入 TADF 敏化剂 DtBuAc-DBT 后，峰值 EQE 分别达到 12.8% 和 10.7%，并在 100 cd/m² 下分别降到 3.5% 和 1.7%。[^main][^tab1][^el]

## 骨架和激发态

B3N3 在两个外侧 azaborine 单元之间具有中心硼位点，中心与两端 BNC₄ 环平面夹角的晶体学值为 8.51(5)° 和 9.88(5)°。B2N3 具有 4-叔丁基苯胺桥，两个 BNC₄ 环的夹角为 33.28(8)°。这两个夹角的测量定义不同。作者用一锅硼化从共同前体制得两种结构，190 °C 条件优先分离到 B3N3，130 °C 条件提高 B2N3 的分离产率。原文有一处把晶体堆积比较中的 B2N3 写成 B3N2，依 Fig. 3 与正文主体用 B2N3 标记材料。[^crystal][^fmo]

气相基态用 PBE0/6-31G(d,p) 优化，激发态用 wPBEPP86/cc-pVDZ。B2N3 的 S₁／T₁ 为 3.54／3.22 eV、计算 ΔE_ST 为 0.32 eV，B3N3 为 3.55／3.34 eV、0.21 eV。两者的 T₂–T₅ 计算处在 T₁ 和 S₁ 之间，作者据高位态 SOCME 提出这些态可能参与 RISC。B2N3 在极性增加时 PL 红移约 60 nm，B3N3 相应变化约 20 nm。Fig. 5c 的 Lippert–Mataga 斜率分别为 7283 和 2050 cm⁻¹；作者将 B2N3 的发光解释为混合 SRCT/LRCT，将 B3N3 主要归为 SRCT。[^calc][^film]

电化学正文给出的 B2N3／B3N3 HOMO 为 −5.50／−5.76 eV，光学隙为 2.91／3.01 eV。紧接所列的 LUMO 为 −3.04／−2.69 eV，不能由这两组输入直接复现。Fig. 7a 也把两个近似 HOMO 值的材料对应换了。数据保留电化学正文的出处与推算冲突；Fig. 4 的气相轨道计算值单独登记。[^calc][^tab1][^curves]

## Table 1 溶液和旋涂薄膜

| 环境 | 发射体 | PL 峰／半峰全宽 | 瞬时寿命（ns） | 延迟寿命（ms） | PLQY 无氧／有氧 | S₁／T₁／ΔE_ST（eV） |
| --- | --- | --- | --- | --- | --- | --- |
| 甲苯 | B2N3 | 441／32 nm | 2.6／2.4 | — | 62.2%／53.9% | 2.97／2.68／0.29 |
| 甲苯 | B3N3 | 427／25 nm | 6.3／5.1 | — | 57.3%／46.1% | 2.97／2.70／0.27 |
| PMMA 5 wt% | B2N3 | 455／45 nm | 3.34 | 0.89 | 52.2%／45.6% | 2.86／2.63／0.23 |
| PMMA 5 wt% | B3N3 | 434／38 nm | 3.96 | 1.19 | 22.3%／19.5% | 2.95／2.68／0.27 |
| PPT 7 wt% | B2N3 | 464／45 nm | 3.33 | 1.07 | 78.9%／59.0% | 2.83／2.64／0.19 |
| PPT 3 wt% | B3N3 | 438／29 nm（Table 1） | 5.73 | 2.54 | 77.8%／41.2% | 2.92／2.69／0.23 |

溶液的峰位和寿命在稀甲苯测得，溶液这两行的 S₁／T₁／ΔE_ST 则来自 77 K 的 2-MeTHF 玻璃。正文明确给出脱气甲苯的第一个瞬时寿命，Table 1 用斜线列出的次值保留原值，主文未明确标明次值气氛。薄膜峰位、寿命及量子产率的表脚标为 298 K，量子产率主体值在 N₂ 下测量；低温 S₁／T₁ 分别从稳态和 1–9 ms 磷光起始边估算。PPT 全名为 2,8-双(二苯基膦酰基)二苯并[b,d]噻吩。[^tab1][^film]

B3N3 的 3 wt% PPT 膜 PL 半峰全宽在 Table 1 和结论均为 29 nm，§2.4 写作 38 nm。两种数值保留各自出处。相同一节还给出薄膜 k_RISC：B2N3 的 7 wt% PPT 为 1.01 × 10³ s⁻¹，B3N3 的 3 wt% PPT 为 6.8 × 10² s⁻¹。3 wt% mCP 的 B3N3 为 9.0 × 10² s⁻¹，并在 433 nm 发射，N₂ 下 PLQY 为 66.9%。[^tab1][^film][^curves][^conclusion]

## Table 2 DPEPO 直掺与敏化器件

器件采用底发射真空蒸镀。共同层序为 ITO／NPB（40 nm）／TSBPA（10 nm）／发光层（30 nm）／DPEPO（10 nm）／TPBi（40 nm）／LiF（1 nm）／Al（100 nm）。Ia／Ib 发光层是 1 wt% 发射体掺入 DPEPO，IIa／IIb 的发射体／DtBuAc-DBT／DPEPO 比例为 3／25／72 wt%。[^curves][^el]

| 器件 | 发射体 | EL 峰／半峰全宽 | CIE (x, y) | 原表 V_on | 峰值 EQE | 100 cd/m² EQE |
| --- | --- | --- | --- | --- | --- | --- |
| Ia | B2N3 | 453／55 nm | (0.170, 0.119) | 6.5 V | 2.7% | — |
| Ib | B3N3 | 435／48 nm | (0.162, 0.094) | 7.5 V | 1.9% | — |
| IIa | B2N3 | 454／52 nm | (0.148, 0.101) | 3.5 V | 12.8% | 3.5% |
| IIb | B3N3 | 434／48 nm | (0.157, 0.092) | 4.0 V | 10.7% | 1.7% |

表内光谱和色坐标对 Ia／Ib 取 10 V，对 IIa／IIb 取 5 V。V_on 的原表脚写为峰值 EQE 对应条件。结论把 IIa 的 CIE y 写成 0.12，2.5 正文近似为 0.10，Table 2 给出 0.101，器件表保留精确且电压明确的表值。作者以直掺、敏化器件光谱近似和 650 nm 寄生带的变化，讨论外部 TADF 敏化剂向终端客体的 FRET 和电荷复合区域。正文另报告 B3N3 直掺 PPT／mCP（均为 3 wt%）的峰值 EQE 2.3%／2.4%，PPT 敏化器件 IIc 为 4.9%、EL 半峰全宽 68 nm。主文没有 OLED 运行寿命。[^el][^conclusion]

## 与现有 Wiki 的关联

- [[suresh-2020-heptacene|α-3BNOH]]是文中回顾的较早庚并苯材料；其 TADF 与 TTA 双重通道属于那篇独立研究。[[stavrou-2022-3bnmes|α-3BNMes]]同时是结构对照和器件堆叠先例，同用 DtBuAc-DBT。原研究的 15% 峰值 EQE 和 100 cd/m² 的 10.2% 属于 α-3BNMes 器件。[^precedents][^el][^refs]
- [[suresh-2023-didobna|DiDOBNA-N 和 MesB-DiDOBNA-N]]为本文结构讨论引用的中部硼化对照，[[hao-2025-late-borylation|ν-DABNA-M-B-Mes]]是 π 延长的比较先例。[[huang-2026-dabna-tp-dipxz|DABNA-TP-DiPXZ]]用于支持混合 LRCT／SRCT 的讨论。[^precedents][^calc][^film][^refs]

## 来源信息

Abhishek Kumar Gupta、Shantaram S. Kothavale 等，*ChemistryEurope* 4(10)，e70376（2026），[期刊正式版](https://doi.org/10.1002/ceur.70376)。本地 PDF 电子页 1 是 Edinburgh Research Explorer 封面，电子页 2–12 对应正文印刷页 1–11。期刊列出的 SI 文件为 ceur70376-sup-0001-SuppData-S1.pdf，作者另发布了[研究数据](https://doi.org/10.17630/c6830269-9118-43d9-ae3a-a3f7bfeaae5d)。两处附件下载入口返回 403，当前数据均有本地正文页位。[^cover][^conclusion][^refs]

[^cover]: [电子页 1，期刊版次封面](/moegirl-demo/raw-assets/papers/gupta-2026-b2n3-b3n3.pdf#page=1)。
[^main]: [电子页 2，论文首页及 DOI](/moegirl-demo/raw-assets/papers/gupta-2026-b2n3-b3n3.pdf#page=2)。
[^precedents]: [电子页 3，Fig. 1 和结构先例](/moegirl-demo/raw-assets/papers/gupta-2026-b2n3-b3n3.pdf#page=3)。
[^crystal]: [电子页 4，Fig. 2、合成及晶体结构](/moegirl-demo/raw-assets/papers/gupta-2026-b2n3-b3n3.pdf#page=4)。
[^fmo]: [电子页 5，Fig. 3 和气相优化](/moegirl-demo/raw-assets/papers/gupta-2026-b2n3-b3n3.pdf#page=5)。
[^calc]: [电子页 6，Fig. 4 和理论、电化学结果](/moegirl-demo/raw-assets/papers/gupta-2026-b2n3-b3n3.pdf#page=6)。
[^tab1]: [电子页 7，Fig. 5 和 Table 1](/moegirl-demo/raw-assets/papers/gupta-2026-b2n3-b3n3.pdf#page=7)。
[^film]: [电子页 8，溶液与薄膜光物理正文](/moegirl-demo/raw-assets/papers/gupta-2026-b2n3-b3n3.pdf#page=8)。
[^curves]: [电子页 9，Fig. 6 和 Fig. 7](/moegirl-demo/raw-assets/papers/gupta-2026-b2n3-b3n3.pdf#page=9)。
[^el]: [电子页 10，Table 2 和 OLED 讨论](/moegirl-demo/raw-assets/papers/gupta-2026-b2n3-b3n3.pdf#page=10)。
[^conclusion]: [电子页 11，结论、研究数据和部分参考文献](/moegirl-demo/raw-assets/papers/gupta-2026-b2n3-b3n3.pdf#page=11)。
[^refs]: [电子页 12，参考文献和 Supporting Information](/moegirl-demo/raw-assets/papers/gupta-2026-b2n3-b3n3.pdf#page=12)。
