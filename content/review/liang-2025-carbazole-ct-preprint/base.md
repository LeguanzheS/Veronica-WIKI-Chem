---
page_id: liang-2025-carbazole-ct-preprint.md
title: 咔唑取代的 CT／共轭调色与 Ir-1 敏化绿光器件
kind: entry
description: 用 SSRN 本地原稿核对四个峰位、溶液与薄膜、双主体和 Ir-1 敏化器件以及寿命外推。
aliases:
- Baoyan Liang 2025
- 2Cz-2tBuCz-BN
- PhCz-2tBuCz-BN
- m-Cz-BNCz
- tBuCz-2PhCz-BN
- Ir-1
- SSRN 5375719
keywords:
- 咔唑
- 电荷转移
- 共轭
- 发光峰位
- 绿光
- 激基复合主体
- 磷光敏化
legacy_kind: paper
---

# 咔唑取代的 CT／共轭调色与 Ir-1 敏化绿光器件


本地为 Baoyan Liang、Xuming Zhuang、Zhiqiang Li 等的 **SSRN 原创研究预印本**（18 页，SSRN 5375719，页面登记 DOI 10.2139/ssrn.5375719）。正式版发表于 *Chemical Engineering Journal* **524**（2025），168939。两版的题名、作者、化合物和摘要中的四档 EL 峰位一致。下文的读数和页位均依据本地预印本。[^bib][^publication]

## 分子比较与峰位

2Cz-2tBuCz-BN、PhCz-2tBuCz-BN 与 tBuCz-2PhCz-BN 是本研究制备的三种材料。m-Cz-BNCz 来自 Xu 等的前线分子轨道工程原始研究，本文将它纳入同一测量和器件系列。主文按 Ullmann 反应、亲核取代与一次硼化概括三种新材料的合成，具体步骤指向 Scheme S1。[^strategy][^scheme][^synth][^previous]

| 材料 | 甲苯 PL 峰／FWHM | 2 wt% PhCzBCz 膜 PL 峰／FWHM | 膜 PLQY／k_RISC | 2 wt% 双主体器件的 EL 峰 |
| --- | --- | --- | --- | ---: |
| 2Cz-2tBuCz-BN | 506／33 nm | 512／38 nm | 97%／2.32 × 10⁵ s⁻¹ | 509 nm |
| PhCz-2tBuCz-BN | 510／33 nm | 519／37 nm | 99%／2.27 × 10⁵ s⁻¹ | 513 nm |
| m-Cz-BNCz | 514／35 nm | 527／42 nm | 96%／2.13 × 10⁵ s⁻¹ | 520 nm |
| tBuCz-2PhCz-BN | 528／35 nm | 538／44 nm | 99%／6.9 × 10⁴ s⁻¹ | 531 nm |

Table 1 的 S₁/T₁ 来自 77 K 各自的发光起始边，四组 ΔEₛₜ 为 0.15／0.15／0.13／0.11 eV。原表的四个 τ_d 为 28.3／31.1／26.1／35.3 μs。电子页 7 起初写出 26.1–40.8 μs，后面又概括 28.3–35.3 μs，故各条观测按 Table 1，正文差异保留。甲苯数据、2 wt% 单主体薄膜和 2 wt% 双主体 OLED 属于三组独立条件。[^table1][^pl]

### 电荷转移和共轭如何共同改变峰位

固定 2tBuCz-BN 多共振骨架时，作者将非配位咔唑的更大扭角、较弱共轭与更短的发射波长联系起来。Figure 2 的前三组优化扭角为 46.3°、45.8°、44.9°。换成受电子能力更强的 2PhCz-BN 骨架后，即使扭角为 47.2°，光谱仍向长波移动。作者将这组变化解释为 CT 对能级的影响增强，模型配合循环伏安、光谱和扭角扫描分析。[^cv][^torsion]

Figure 2b 给出 −5.42、−2.19、−1.93、−6.93 kJ/mol，正文称第一组排斥作用大小为 5.24 kJ/mol。第一组的绝对值在正文和图间不一致。数据表保留图中符号及正文异值，并以理论结果标识。Scheme 1 的整数 EL 峰序列中，520 到 531 nm 相差 11 nm。比较细调幅度时直接用各条件下的峰位。[^scheme][^torsion]

## 双主体器件与 Ir-1 敏化

器件为 ITO／BPBPA (50 nm)／BPDMA (10 nm)／EML (40 nm)／DMFBD-TRZ (5 nm)／Na-An-Im (35 nm)／Liq (2 nm)／Al (100 nm)。器件 EML 用 PhCzDPhCz:Cz-DP-DBF-TRZ 质量比 1:3 的激基复合主体。双主体的单独薄膜在 512 nm 发光，正文另报告 PLQY 60% 和 k_RISC = 1.44 × 10⁵ s⁻¹。非 Ir-1 的四行均为 2 wt% 终端。另两档 5.0 与 10.0 wt% 的 EL 峰也在正文列出，终端化合物顺序相同。[^stack][^controls][^table2]

| 器件 | EL 峰／FWHM | 最大／1,000／10,000 cd/m² EQE | LT90 实测，10 mA/cm² | LT90 换算至初始 1,000 cd/m² |
| --- | --- | --- | ---: | ---: |
| 2Cz-2tBuCz-BN | 509／37 nm | 23.7／19.8／11.2% | 118 h | 1,574 h |
| PhCz-2tBuCz-BN | 513／38 nm | 22.5／18.7／10.7% | 156 h | 2,230 h |
| m-Cz-BNCz | 520／42 nm | 22.4／18.9／10.7% | 131 h | 1,767 h |
| tBuCz-2PhCz-BN | 531／42 nm | 21.7／17.2／9.0% | 161 h | 2,066 h |
| 8.0 wt% Ir-1 敏化 tBuCz-2PhCz-BN | 532／43 nm | 27.3／25.6／23.0% | 730 h | 32,695 h |

Ir-1 是磷光敏化剂，tBuCz-2PhCz-BN 为终端。当前本地预印本 Table 2 和敏化段明示 Ir-1 为 8.0 wt%，未给该行终端掺量。Ir-1 的 524 nm 掺杂膜发射与 1.41 μs 寿命是正文转述。敏化行的 32,695 h 是按加速指数 1.7 将恒流 730 h 换算到初始 1,000 cd/m² 的结果。补充文件本次未取得，补充图表所涉数据仅登记主文明确给出的读数和条件。[^life][^table2]

## 关联论文

- [Xu 等的 m-Cz-BNCz 原始研究](https://doi.org/10.1002/anie.202007210)是本地稿参考文献 23。本页的同架构 m-Cz-BNCz 观测对应 Liang 等重新制备并测量的对照。[^previous]
- [[yang-2021-imine-amine|胺／亚胺取代与窄带调色]]是 Scheme 1 及辐射过程讨论引用的示例，可比较咔唑供体与骨架共轭的作用。[[luo-2022-vtczbn|吲哚咔唑纯绿发射]]也是第 3.2 节直接原始引文。[^refs17]
- [[luo-2023-nbnn2|NBNN2 空间电荷转移绿光]]与 [[xu-2022-bn-tp|BN-TP 多环化绿光]]均由敏化器件寿命讨论引用。各文的 LT95、LT50 或 LT90，实测亮度和外推条件各有不同。[^refs18]

## 来源信息

[^bib]: [本地预印本首页及 SSRN 标识](/moegirl-demo/raw-assets/papers/liang-2025-carbazole-ct-preprint.pdf#page=1) · [SSRN 记录](https://ssrn.com/abstract=5375719)。
[^publication]: [正式期刊出版记录](https://www.sciencedirect.com/science/article/pii/S1385894725097815) · [正式版 DOI](https://doi.org/10.1016/j.cej.2025.168939)。
[^strategy]: [电子页 3，研究策略及 m-Cz-BNCz 参照](/moegirl-demo/raw-assets/papers/liang-2025-carbazole-ct-preprint.pdf#page=3)。
[^scheme]: [电子页 4，Scheme 1、四种结构和 EL 峰序列](/moegirl-demo/raw-assets/papers/liang-2025-carbazole-ct-preprint.pdf#page=4)。
[^synth]: [电子页 5，合成与热性质](/moegirl-demo/raw-assets/papers/liang-2025-carbazole-ct-preprint.pdf#page=5)。
[^table1]: [电子页 6，Fig. 1、Table 1 和脚注](/moegirl-demo/raw-assets/papers/liang-2025-carbazole-ct-preprint.pdf#page=6)。
[^pl]: [电子页 7，动力学与温度依赖正文](/moegirl-demo/raw-assets/papers/liang-2025-carbazole-ct-preprint.pdf#page=7)。
[^cv]: [电子页 8，循环伏安及理论计算方法](/moegirl-demo/raw-assets/papers/liang-2025-carbazole-ct-preprint.pdf#page=8)。
[^torsion]: [电子页 9，Figure 2 和扭角／相互作用能](/moegirl-demo/raw-assets/papers/liang-2025-carbazole-ct-preprint.pdf#page=9)。
[^stack]: [电子页 10，器件层序、主体和质量比](/moegirl-demo/raw-assets/papers/liang-2025-carbazole-ct-preprint.pdf#page=10)。
[^controls]: [电子页 11，激基复合主体本底及三个终端掺量](/moegirl-demo/raw-assets/papers/liang-2025-carbazole-ct-preprint.pdf#page=11)。
[^life]: [电子页 12，寿命条件与 Figure 3](/moegirl-demo/raw-assets/papers/liang-2025-carbazole-ct-preprint.pdf#page=12)。
[^table2]: [电子页 13，Table 2、磷光敏化和寿命换算](/moegirl-demo/raw-assets/papers/liang-2025-carbazole-ct-preprint.pdf#page=13)。
[^previous]: [电子页 16，参考文献 23](/moegirl-demo/raw-assets/papers/liang-2025-carbazole-ct-preprint.pdf#page=16)。
[^refs17]: [电子页 17，参考文献 29–30](/moegirl-demo/raw-assets/papers/liang-2025-carbazole-ct-preprint.pdf#page=17)。
[^refs18]: [电子页 18，参考文献 50–51](/moegirl-demo/raw-assets/papers/liang-2025-carbazole-ct-preprint.pdf#page=18)。
