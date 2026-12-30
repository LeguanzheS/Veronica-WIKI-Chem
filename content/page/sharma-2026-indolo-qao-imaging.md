---
page_id: sharma-2026-indolo-qao-imaging.md
title: 吲哚并合 QAO／SQAO 与细胞器靶向 g-Odots
aliases:
  - Sushil Sharma 2026
  - mN-QAO
  - pN-QAO
  - mN-SQAO
  - pN-SQAO
  - Mito-pN-SQAO
  - e76913
keywords:
  - QAO
  - 吲哚并合
  - 硫锁
  - g-Odots
  - HeLa
  - 细胞成像
  - 溶酶体
  - 线粒体
---

# 吲哚并合 QAO／SQAO 与细胞器靶向 g-Odots

## 简介

::: wiki-intro
Sushil Sharma 等以含氮和羰基的 QAO 为骨架，比较吲哚的 meta／para 并合以及是否引入硫桥锁。主文报告 meta 系列经 Suzuki 偶联和 Cadogan 关环，para 系列经 Buchwald–Hartwig 胺化和分子内 Heck 偶联，两者随后甲基化。三种材料给出单晶，CCDC 编号分别为 pN-QAO 2551005、mN-SQAO 2550911、pN-SQAO 2550912。[^1][^2]
:::

::: wiki-infobox
- DOI：10.1002/adfm.76913[^3]
- 原文篇幅：13 页（PDF）[^3]
:::

## 溶液光物理、膜与理论

| 化合物 | 室温甲苯 PL 峰／FWHM | 脱氧甲苯 PLQY | 77 K 2-MeTHF ΔEₛₜ | 1 wt% PMMA PL 峰／τ_d |
| --- | --- | ---: | ---: | --- |
| mN-QAO | 455／24 nm | 8% | 0.35 eV | 463 nm／1.35 ms |
| pN-QAO | 516／21 nm | 52% | 0.37 eV | 517 nm／154 ms |
| mN-SQAO | 527／57 nm | 48% | 0.20 eV | 543 nm／368 μs |
| pN-SQAO | 586／59 nm | 48% | 0.31 eV | 596 nm／7.3 ms |

S₁、T₁ 的实验能级来自 77 K 2-MeTHF 的光谱起始边。计算的态能和 SOC 来自 Figure 3。计算的 mN-SQAO S₁–T₂ SOC 为 1.05 cm⁻¹，S₁/T₂ 相隔约 0.05 eV，作者据此提出较高三重态可能参与。室温甲苯中，两种 meta 系列观察到延迟分量；两种 para 系列只有可辨认的瞬时分量。1 wt% PMMA 膜中四个化合物均观察到双指数衰减和温度依赖。[^4][^5][^6][^7]

mN-QAO 的 Stokes 位移 Table 1 为 12 nm，正文写 13 nm。pN-SQAO 的 PMMA 峰在 Table 1 和电子页 8 为 596 nm，成像节又写 594／595 nm。结构化观测保留主表值和测试介质，页面保留异值供复核。[^5][^6][^8]

可在 [[bioimaging-evidence|细胞成像与纳米颗粒证据]] 筛选粒径、细胞存活率和共定位记录。

## 水分散纳米颗粒与共聚焦成像

水相颗粒由 mCP 玻璃态核、DSPE-PEG2k 外层及 pN-SQAO 或带三苯基膦鎓（TPP）的 Mito-pN-SQAO 组成。NTA 的平均粒径／PDI 分别为 142 nm／0.035 和 170 nm／0.061。Milli-Q 水中正文报告粒子 PLQY 最高为 23.4%／22.5%。未修饰配方考察 1、5、10 wt%（相对于 mCP），正文给出 602–625 nm 的峰位区间，1 wt% 的带宽为 69 nm。Figure 6b 用 439 nm 激发，图中两种颗粒的峰位为 621／613 nm，Figure 6c 的延迟寿命标注 301.5／329.0 μs。图注未说明这组的精确掺量，且正文另给修饰颗粒 600 nm／76 nm。水相的延迟发光证据来自 PL 测试，下面的定位证据来自 HeLa 的共聚焦荧光通道。[^8][^9]

| HeLa 样品与孵育 | 对照染料与时间 | 共定位证据 |
| --- | --- | --- |
| pN-SQAO g-Odots，6 h | LysoTracker Blue DND-22，后续 1 h | 溶酶体，Pearson r = 0.59（Fig. 6d） |
| pN-SQAO g-Odots，24 h | MitoView 405 | 线粒体，r = 0.097（正文转述 Fig. S72） |
| Mito-pN-SQAO g-Odots，2–6 h | LysoTracker Blue DND-22／MitoView 405 | 与溶酶体约 r = 0.56，线粒体重叠很弱（正文转述 Fig. S73） |
| Mito-pN-SQAO g-Odots，24 h | MitoView 405，后续 1 h | 线粒体，r = 0.62，另有部分溶酶体残留（Fig. 6e 及正文） |

主文记载染料 100 nM。Figure 6 的颗粒红通道以 488 nm 激发，参考染料蓝通道以 405 nm 激发，标尺 25 μm。MTT 条件为 5 wt% 颗粒，未修饰和修饰体系在所述颗粒浓度 3.47 × 10⁸ 和 3.67 × 10⁸ particles/mL 的细胞存活率分别为 69.7% 和 88.1%。这些是特定样品和浓度下的细胞测量。时间相关共定位支持定位变化，溶酶体逃逸属于作者提出的解释。补充 PDF 未能保存为本地附件，页面内标明主文图示和主文转述的位置。[^8][^9]

## 关联论文

- [[yuan-2019-qao|QAO 氮／羰基骨架]]与 [[yu-2022-boqao|含 tBuQAO 的 BOQAO]]分别对应母核与合成段的直接引文。[[pu-2025-sulfur-lock|硫桥锁的长波 OLED 发射体]]是另一套验证硫锁和发射波长的直接引文。[^10]
- [[si-2025-red-dikta-imaging|DiKTa 红色 g-Odots]]是 HeLa 和溶酶体成像的直接先例。两篇有可比的 mCP／DSPE-PEG2k 粒子平台，但红通道激发、孵育时间和发射体配方各有条件。[^8][^9]

::: wiki-sources
[^1]: Sushil Sharma 等，*Advanced Functional Materials* 36（2026），e76913 · [DOI](https://doi.org/10.1002/adfm.76913) · [电子页 3，Figure 1 与合成](../raw/imports/papers/sharma-2026-indolo-qao-imaging.pdf#page=3)。
[^2]: [电子页 5，三种晶体与 CCDC](../raw/imports/papers/sharma-2026-indolo-qao-imaging.pdf#page=5)。
[^3]: [原文电子页 1](../raw/imports/papers/sharma-2026-indolo-qao-imaging.pdf#page=1) · [DOI](https://doi.org/10.1002/adfm.76913)
[^4]: [电子页 6，Figure 3，激发态与 SOC](../raw/imports/papers/sharma-2026-indolo-qao-imaging.pdf#page=6)。
[^5]: [电子页 7，Figure 4 与 Table 1](../raw/imports/papers/sharma-2026-indolo-qao-imaging.pdf#page=7)。
[^6]: [电子页 8，Figure 5，甲苯和 77 K 光谱条件](../raw/imports/papers/sharma-2026-indolo-qao-imaging.pdf#page=8)。
[^7]: [电子页 9，PMMA 瞬态 PL 与循环伏安](../raw/imports/papers/sharma-2026-indolo-qao-imaging.pdf#page=9)。
[^8]: [电子页 9，纳米粒子、MTT 与成像正文](../raw/imports/papers/sharma-2026-indolo-qao-imaging.pdf#page=9)。
[^9]: [电子页 10，Figure 6 的水相 PL 及 HeLa 图像](../raw/imports/papers/sharma-2026-indolo-qao-imaging.pdf#page=10)。
[^10]: [电子页 12，参考文献 27、39、43、53](../raw/imports/papers/sharma-2026-indolo-qao-imaging.pdf#page=12)。
:::
