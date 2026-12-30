---
page_id: fatahi-2026-spac-dbn-fret.md
title: SpAc-DBN 的分子内 FRET 与溶液加工超荧光 OLED
aliases:
  - TRZ-SpAc-DBN
  - Ph-SpAc-DBN
  - DOBNA-SpAc-DBN
  - Mahni Fatahi 2026
keywords:
  - FRET
  - 分子内能量转移
  - 超荧光
  - 5tBuCzTRZ
  - DtBuCzB
  - 溶液加工
  - 效率滚降
---

# SpAc-DBN 的分子内 FRET 与溶液加工超荧光 OLED

## 简介

::: wiki-intro
分别核对共价连接分子的光谱、三元膜的敏化转移和不同亮度下的器件滚降。
:::

::: wiki-infobox
- 版本：Advanced Optical Materials 正式期刊版（本地 Early View PDF）[^1]
- DOI：10.1002/adom.71254[^1]
- 原文篇幅：13 页（PDF）[^1]
:::

## 分子内转移如何检验

TRZ-SpAc-DBN 和 DOBNA-SpAc-DBN 分别用 SpiroAC-TRZ 和 TDBA-SAF 作中心 D–A 单元，经螺吖啶与两个外围 DtBuCzB 发光单元共价连接。Ph-SpAc-DBN 为缺少中心 D–A 单元的参照。作者用稀甲苯中的激发波长序列比较连接分子与 1:2 摩尔比的物理混合物。连接分子主要呈外围发光，物理混合物在激发中心吸收后仍出现独立的次级发光带。作者将该差别归因于连接分子内更有效的 FRET。吸收中约 405 nm 的 LRCT 带是电荷转移光谱的归属，发光转移另由 Fig. 4 的对照支持。[^2][^3]

## 溶液、二元膜和超荧光三元膜

| 发射体 | 稀甲苯 PL 峰／半峰全宽（nm） | 脱气甲苯 PLQY | mCP／3 wt% 膜 PL 峰／半峰全宽（nm） | 二元膜 PLQY（表中首值） | 二元膜 k_RISC（10⁵ s⁻¹） |
| --- | --- | --- | --- | --- | --- |
| TRZ-SpAc-DBN | 489／24 | 72% | 499／27 | 89% | 1.30 |
| Ph-SpAc-DBN | 488／24 | 81% | 500／28 | ≈100% | 1.57 |
| DOBNA-SpAc-DBN | 489／24 | 68% | 500／28 | 96% | 1.16 |

甲苯瞬态和能级差测量的介质分别为稀甲苯和 77 K 2-MeTHF，按表注单列。Table 1 的 PLQY 双值在甲苯明确对应脱气和空气。mCP 薄膜双值的第二测量气氛在表注未明，按原表保留。Ph-SpAc-DBN 的薄膜 FWHM 在正文写作 29 nm，Table 1 写作 28 nm。正文按相同排序给出甲苯 473 nm 消光系数为 75、67、66 × 10³ M⁻¹ cm⁻¹，表格给出 75、66、67 × 10³，本页的表格观测沿用 Table 1。[^4][^5]

三元旋涂膜采用 mCBP:5tBuCzTRZ:终端发射体 = 79:20:1 wt%。Table 2 报告的 k_FRET 分别为 4.88、2.42、2.44 × 10⁸ s⁻¹，效率为 86%、76%、76%。这些量由三元膜与敏化剂对照的衰减估算，对应外加 5tBuCzTRZ 向终端分子的能量转移。两条延迟分量按表注依次归给敏化剂和终端发射体。[^5][^6]

## 器件、效率和滚降

| 终端发射体 | 架构 | EL 峰／半峰全宽（nm） | EQE 最大／1,000／10,000 cd/m²（%） | 相对滚降 @1,000／@10,000 cd/m² |
| --- | --- | --- | --- | --- |
| TRZ-SpAc-DBN | 常规 | 495／29 | 6.2／1.9／— | 69%／— |
| TRZ-SpAc-DBN | 超荧光 | 492／40 | 20.7／20.2／13.6 | 2.4%／34% |
| Ph-SpAc-DBN | 常规 | 495／33 | 7.5／2.4／— | 68%／— |
| Ph-SpAc-DBN | 超荧光 | 492／57 | 17.0／16.6／11.7 | 2.4%／31% |
| DOBNA-SpAc-DBN | 常规 | 495／29 | 6.8／1.4／— | 79%／— |
| DOBNA-SpAc-DBN | 超荧光 | 492／53 | 11.7／11.7／8.9 | 0%／24% |

常规发光层为 mCP／3 wt% 终端（20 nm），超荧光使用三元配方（30 nm），器件叠层也随体系改变。在 TRZ-SpAc-DBN 器件中，作者提出 5tBuCzTRZ 先经分子间 FRET 转给中心 SpiroAC-TRZ，再经分子内 FRET 转到外围 DtBuCzB，并讨论 Dexter 转移的三重态贡献。DOBNA-SpAc-DBN 的 TDBA-SAF 能级较高，作者提出 5tBuCzTRZ 直接转给外围单元。工作寿命在主文中无可录入数值。[^7][^8]

正式版电子页 2 的常规峰值 EQE 5.4%、4.9%、7.6% 及色坐标与 ChemRxiv 预印本电子页 12 的常规器件相符，正式版 Table 3 和器件正文给出 6.2%、7.5%、6.8%。电子页 8 同段的常规 EL 带宽写作 32、32、33 nm，Table 3 为 29、33、29 nm。器件条目采用正式版 Table 3，并以 DOI 保留预印本的版次。[^2][^7][^9]

## 与其他论文的关联

- [[chen-2023-5tbucztrz|5tBuCzTRZ 与 DtBuCzB 的溶液加工超荧光]]是直接引文 [14]，使用相同外加敏化剂，终端为未作共价级联改造的 DtBuCzB。
- [[stavrou-2024-sensitization|超荧光中的敏化与转移条件]]是三元膜吸收和发光重叠讨论的直接引文 [26]。
- [[chen-2025-dbsebn|DBSeBN 的快速三重态转换和滚降]]作为 Fig. 7 的器件文献对照。[[hua-2025-psi-polymers|PSi1／PSi3／PSi6 硅碳间隔基聚合物]]提供另一个与 DtBuCzB 相关的溶液加工策略，也是 Fig. 7 引文。

## 跨文献研究问题

以下专题包含待验证的研究假设，不能视为本文已经证明的结论：

- [[sensitization-spectral-budget|超荧光提效后，新增光子有多少还在窄带里？]]

## 同一研究的对照文件

- [同题手稿（PDF，15 页，馆藏编号 1249）](../raw/imports/papers/fatahi-2026-spac-dbn-fret-version-1249.pdf#page=1)

该研究只计一次。核对图表时请使用各条数据所引文件的页码。

::: wiki-sources
[^1]: [原文电子页 1](../raw/imports/papers/fatahi-2026-spac-dbn-fret.pdf#page=1) · [DOI](https://doi.org/10.1002/adom.71254)
[^2]: Mahni Fatahi 等，*Advanced Optical Materials* 14（2026），e71254 · [正式 DOI](https://doi.org/10.1002/adom.71254) · [电子页 2，分子设计和引言](../raw/imports/papers/fatahi-2026-spac-dbn-fret.pdf#page=2)。
[^3]: 同文 · [电子页 4，吸收归属](../raw/imports/papers/fatahi-2026-spac-dbn-fret.pdf#page=4) · [电子页 5，Fig. 4 与溶液对照](../raw/imports/papers/fatahi-2026-spac-dbn-fret.pdf#page=5)。
[^4]: 同文 · [电子页 6，Table 1 与表注](../raw/imports/papers/fatahi-2026-spac-dbn-fret.pdf#page=6)。
[^5]: 同文 · [电子页 7，Table 2、二元和三元薄膜](../raw/imports/papers/fatahi-2026-spac-dbn-fret.pdf#page=7)。
[^6]: 同文 · [电子页 8，Fig. 5 薄膜瞬态](../raw/imports/papers/fatahi-2026-spac-dbn-fret.pdf#page=8)。
[^7]: 同文 · [电子页 8，Table 3 和常规器件](../raw/imports/papers/fatahi-2026-spac-dbn-fret.pdf#page=8) · [电子页 9，超荧光层序](../raw/imports/papers/fatahi-2026-spac-dbn-fret.pdf#page=9)。
[^8]: 同文 · [电子页 10，Fig. 8，作者提出的级联](../raw/imports/papers/fatahi-2026-spac-dbn-fret.pdf#page=10) · [电子页 13，SI 文件列表](../raw/imports/papers/fatahi-2026-spac-dbn-fret.pdf#page=13) · [大学公开数据集](https://doi.org/10.17630/d6933170-cbae-47d6-92e2-726d54b0e6d9)。本地为主文，Wiley SI 未成功取得。
[^9]: [ChemRxiv v1 DOI](https://doi.org/10.26434/chemrxiv-2025-xlnbw) · [本地预印本题录](../raw/imports/papers/fatahi-2026-spac-dbn-fret-version-1249.pdf#page=1)，电子页 1 标明版次和 DOI，电子页 12 为预印本器件表。
:::
