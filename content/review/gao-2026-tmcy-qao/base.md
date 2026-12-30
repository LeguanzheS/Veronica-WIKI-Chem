---
page_id: gao-2026-tmcy-qao.md
kind: entry
title: Gao 2026 · QAO 外围 tmcy 位阻屏蔽与浓度容忍度
description: 用 2tmcyQ 和 tmcyQ 的单晶、光谱与八组 mCBP 器件比较两个和一个 tmcy 侧臂。
aliases:
- 2tmcyQ
- tmcyQ
- Gao 2026 QAO
- tmcy 位阻
keywords:
- MR-TADF
- QAO
- 氮羰基
- 位阻屏蔽
- 聚集猝灭
- mCBP
- 蓝光 OLED
legacy_kind: paper
---

# Gao 2026 · QAO 外围 tmcy 位阻屏蔽与浓度容忍度


Gao 等以QAO为母核，用一个或两个tmcy侧臂比较外围位阻屏蔽、单晶堆积与浓度效应。2tmcyQ和tmcyQ的光谱、薄膜及八组mCBP器件按材料与掺量分别记录。

## QAO 的外围位阻

Scheme 1 以明确的 quinolino[3,2,1-de]acridine-5,9-dione（QAO）母核对照，外围含叔丁基，并比较两个与一个 tmcy 取代基。所用 tmcy 为文中 1,1,4,4-tetramethylcyclohexane 单元。作者依次采用 Ullmann C–N 偶联、水解和分子内 Friedel–Crafts 酰化。两者 5% 失重温度为 348/337 °C，CV 估算 HOMO/LUMO 为 −5.76/−2.98 与 −5.78/−3.04 eV。[^design][^crystal]

乙醇缓慢扩散入二氯甲烷得到两种单晶。Fig. 1 与正文给出共有一侧的扭角 56.4°，2tmcyQ 新增 tmcy 的另一侧为 21.4°。图中中央红弧分别读 50° 与 38°。2tmcyQ 的邻近发光核在晶体呈侧向错开，正文给出 N···N 距离增大的定性陈述。CCDC 存档列 [2548927](https://doi.org/10.5517/ccdc.csd.cc2rkcg5) 及 [2548930](https://doi.org/10.5517/ccdc.csd.cc2rkck8)，当前用 Fig. 1 小图标识区分两种实测单晶。[^crystal][^devices][^references]

## 光谱与激发态

| 材料 | 甲苯吸收 / PL / FWHM（nm） | 77 K S₁ / T₁ / ΔE_ST（eV） | 甲苯 PL 色坐标 |
|---|---:|---:|---|
| 2tmcyQ | 449 / 470 / 25 | 2.63 / 2.42 / 0.21 | (0.122, 0.142) |
| tmcyQ | 443 / 463 / 29 | 2.65 / 2.43 / 0.22 | (0.114, 0.132) |

Table 1 为约 10⁻⁵ mol/L 甲苯溶液与 77 K 冻结甲苯的实测。DMSO 中的 PL 峰与 FWHM 为 497/47、487/45 nm。PBE0/def2-SVP+D3(BJ) 则得到两种材料的计算 HOMO/LUMO −6.04/−2.28 eV、−6.16/−2.36 eV。Fig. 2 的 S₁–T₁/T₂/T₃ SOC 为 0.34/1.32/2.51 与 0.40/1.32/3.38 cm⁻¹。作者用这些计算讨论高位三重态参与的可能性。[^calc][^table1][^films]

主文转述 1/5/10 wt% mCBP 膜均测过 PLQY 与瞬态 PL，称 2tmcyQ 的膜 PLQY 较高。tmcyQ 从溶液 463 nm 变为膜 476 nm，正文未指定这条峰对应三个膜浓度中的哪一个。温度变化及 10 μs 延时谱是主文描述的 TADF 证据。各档薄膜 PLQY、寿命的确值见 SI Table S6，本次只收录主文可核对值。[^table1][^films]

## mCBP 蒸镀器件及八组读数

器件层序为 ITO / HAT-CN (10 nm) / TAPC (40 nm) / TCTA (10 nm) / mCBP (10 nm) / mCBP:客体 (20 nm) / TmPyPB (40 nm) / Liq (2 nm) / Al (80 nm)。每种客体在 1、3、5、10 wt% 各有一行，光谱和 EQE 曲线见 Fig. 4。[^table2][^devices]

| 客体 | 掺量 | EL / FWHM（nm） | EQEmax | CIE (x, y) |
|---|---:|---:|---:|---|
| 2tmcyQ | 1 wt% | 476 / 33 | 21.6% | (0.108, 0.250) |
| 2tmcyQ | 3 wt% | 480 / 33 | 20.9% | (0.108, 0.259) |
| 2tmcyQ | 5 wt% | 480 / 33 | 20.3% | (0.108, 0.271) |
| 2tmcyQ | 10 wt% | 480 / 33 | 19.8% | (0.107, 0.280) |
| tmcyQ | 1 wt% | 472 / 33 | 16.1% | (0.116, 0.203) |
| tmcyQ | 3 wt% | 476 / 35 | 15.0% | (0.116, 0.225) |
| tmcyQ | 5 wt% | 472 / 33 | 16.3% | (0.115, 0.199) |
| tmcyQ | 10 wt% | 476 / 35 | 13.9% | (0.129, 0.254) |

2tmcyQ 在 1→10 wt% 的峰值 EQE 由 21.6% 变至 19.8%，8 组主表均收录。启亮电压与 CIE 在 Table 2 的 a/f 脚注将测量条件印作 0.01 mA cm⁻¹，而 Fig. 4 J 轴用 mA cm⁻²。本页照录脚注并注明量纲出入。原表未给出指定亮度下的 EQE 数值。[^table2][^devices]

## 相关研究与证据范围

- [[yuan-2019-qao|Yuan 2019 的 QAO]] 是 Scheme 1 / Ref. 31 的母核与器件来源。[[yu-2023-spiro-qao|Yu 2023 的含氮羰基螺锁]] 是 Ref. 32 提供的骨架刚化路线。[^design][^references]
- [[yu-2023-carbonyl-review|Yu 2023 的羰基发射体综述]] 是作者 Ref. 24；[[luo-2023-pczbn|Luo 2023 的 B/N 核面对面位阻]] 有 2–30 wt% 的浓度系列，可比较不同骨架如何抑制浓度猝灭。[^identity][^crystal][^table2][^references]

本次未取得可保存验证的补充 PDF 与 CIF 原件。主文已经印出的附图、附表摘要均引用实际主文页，CCDC DOI 作为独立原件入口保留。[^devices][^references]

## 来源信息

Wei Gao、Shi-Jie Ge、Hong-Yan Yan、Hai-Tian Yuan、Yang-Kun Qu、Dong-Ying Zhou、Liang-Sheng Liao、Zuo-Quan Jiang，*Journal of Materials Chemistry C* (2026)，DOI `10.1039/d6tc02617f`。[^identity]

[^identity]: [主文电子页 1](/moegirl-demo/raw-assets/papers/gao-2026-tmcy-qao.pdf#page=1)，DOI、摘要及引言。[出版社](https://doi.org/10.1039/d6tc02617f)
[^design]: [主文电子页 2](/moegirl-demo/raw-assets/papers/gao-2026-tmcy-qao.pdf#page=2)，Scheme 1、合成和 CV。
[^crystal]: [主文电子页 3](/moegirl-demo/raw-assets/papers/gao-2026-tmcy-qao.pdf#page=3)，Fig. 1 和晶体正文。
[^calc]: [主文电子页 3](/moegirl-demo/raw-assets/papers/gao-2026-tmcy-qao.pdf#page=3)，Fig. 2 DFT 和 TD-DFT。
[^table1]: [主文电子页 4](/moegirl-demo/raw-assets/papers/gao-2026-tmcy-qao.pdf#page=4)，Table 1 与 Fig. 3。
[^films]: [主文电子页 5](/moegirl-demo/raw-assets/papers/gao-2026-tmcy-qao.pdf#page=5)，高极性溶剂和 mCBP 膜。
[^table2]: [主文电子页 5](/moegirl-demo/raw-assets/papers/gao-2026-tmcy-qao.pdf#page=5)，Table 2 与层序。
[^devices]: [主文电子页 6](/moegirl-demo/raw-assets/papers/gao-2026-tmcy-qao.pdf#page=6)，Fig. 4 与数据可用性。
[^references]: [主文电子页 7](/moegirl-demo/raw-assets/papers/gao-2026-tmcy-qao.pdf#page=7)，Refs. 24、31、32、45。
