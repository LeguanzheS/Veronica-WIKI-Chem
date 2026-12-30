---
page_id: song-2026-anthracene-tsct.md
title: 蒽桥 U 形 NBN／OBN 发射体的 TSCT、氘代与蓝光器件
aliases:
  - L-NBN-tCz
  - U-NBN-tCz
  - D-U-NBN-tCz
  - U-OBN-tCz
  - D-U-OBN-tCz
  - Xiaoge Song 2026
keywords:
  - 蒽桥
  - 穿空间电荷转移
  - TSCT
  - 氘代
  - BH02
  - TTU
  - LT80
---

# 蒽桥 U 形 NBN／OBN 发射体的 TSCT、氘代与蓝光器件

## 简介

::: wiki-intro
核对穿空间电荷转移模拟、BH02 薄膜以及 TTU 与 TADF 器件的数据条件。
:::

::: wiki-infobox
- 版本：Advanced Optical Materials 正式期刊版[^1]
- DOI：10.1002/adom.71374[^1]
- 原文篇幅：13 页（PDF）[^1]
:::

## 构型与穿空间电荷转移

作者以蒽作为连接单元构造 U 形 NBN 和 OBN 发射体，并比较氘代体和线形 L-NBN-tCz。单晶显示 U 形分子的蒽桥扩大了 MR 核和咔唑单元的间距，固态仍可见分子间 π 堆积。DFT 优化构型中，未氘代 U-NBN-tCz 和 U-OBN-tCz 的最短供受体接触为 3.45 和 3.19 Å。作者的 S₁ 空穴–电子分布支持从咔唑向 NBN／OBN 的 TSCT，并伴有其他分子内电荷转移成分。T₁ 则主要局域在蒽单元。TSCT 在这里指同一分子内激发态的电荷分布，S₁／三重态耦合对应其后讨论的可能 RISC 通道。[^2][^3]

MOMAP 模拟给出 U-NBN-tCz 和 U-OBN-tCz 的总 Huang–Rhys 因子为 5.4 和 3.1，重组能为 556.8 和 488.9 cm⁻¹。U-NBN-tCz 的 3 wt% BH02 实验膜由低温光谱估计 ΔE_ST 为 0.08 eV。正文另将计算的 S₁–T₁ 能量差约 0.4 eV 和 S₁–T₂ 的 0.09 eV 分列，并据此讨论高位三重态参与。[^3][^4]

## 3 wt% BH02 薄膜

| 发射体 | PL 峰（nm） | 氮气 PLQY（%） | 瞬时／延迟寿命（ns／μs） | k_RISC（10⁵ s⁻¹） |
| --- | --- | --- | --- | --- |
| L-NBN-tCz | 467 | 66.3 | 2.9／5.5 | 0.96 |
| U-NBN-tCz | 491 | 90.3 | 4.3／5.4 | 1.62 |
| U-OBN-tCz | 458 | 89.4 | 3.8／4.3 | 1.87 |
| D-U-NBN-tCz | 490 | 91.8 | 4.0／6.0 | 0.77 |
| D-U-OBN-tCz | 457 | 93.6 | 3.7／5.4 | 1.24 |

Table 1 的 k_RISC 数值按各薄膜行留存。摘要约 1.2 × 10⁵ s⁻¹ 的表述低于两条未氘代行，且氘代后两对 k_RISC 均低于各自未氘代薄膜。L-NBN-tCz 的 467 nm 为 Table 1 表值，Fig. 5c 的线形对照曲线看起来接近 NBN 组，需结合 Table S7 或原始谱确认。电子页 5 的两条约 430／475 nm 吸收归属与 Fig. 5a 曲线标识也有出入。[^5][^6]

## 真空蒸镀 TTU 荧光 OLED

Table 2 的器件发光层用 BH02／3 wt% 发射体，厚度 20 nm。色坐标在 100 cd/m² 记录。原表 EQE 脚注列出多个亮度，器件每行只给两个数。U-NBN-tCz 的 8.37%／7.63% 与正文所述 1,000 cd/m² 滚降约 8.9% 一致，依正文交叉核对和同列对应关系，将第二值推定为 1,000 cd/m²；这是对原文缺列标注的解释，未当作额外测量。[^7][^8]

| 发射体 | EL 峰／半峰全宽（nm） | EQE 最大／1,000 cd/m²（%） | CIE (x, y) | LT80，初始 1,000 cd/m²（h） |
| --- | --- | --- | --- | --- |
| L-NBN-tCz | 488／27 | 4.80／3.90 | (0.10, 0.33) | 6.70 |
| U-NBN-tCz | 489／24 | 8.37／7.63 | (0.079, 0.389) | 24.17 |
| D-U-NBN-tCz | 489／24 | 8.97／7.92 | (0.079, 0.405) | 93.9 ± 10.0 |
| U-OBN-tCz | 455／29 | 8.24／7.55 | (0.127, 0.097) | 44.52 |
| D-U-OBN-tCz | 455／25 | 8.17／6.90 | (0.135, 0.077) | 147.0 ± 12.0 |

正文给出代表器件的 D-U-NBN-tCz 和 D-U-OBN-tCz 寿命为 92.00 和 142.77 h，Table 2 则给出重复测量后列示的数值，正文称重复制备为 n = 3。这两类读数分别保留。TTU 拟合把延迟电致发光的一部分归给双分子三重态湮灭上转换。[^7][^8][^6]

## 独立 TADF 器件

另有 5TCzBN 敏化的 D-U-NBN-tCz 绿光器件和 DPEPO 主体的 D-U-OBN-tCz 非敏化蓝光器件。摘要将后者的 EQE 描述为约 20%，CIE 为 (0.15, 0.07)。正文称两组均超过 20%，并指向 Table S10 提供精确数值。此处采用约值，寿命按前一节的 TTU 各行记录。[^9]

## 与其他论文的关联

- [[luo-2023-nbnn2|NBNN2 的穿空间电荷转移]]是本文引言的直接引文 [31]，可对照其绿色发射与不同主体条件。
- [[chen-2025-ab1me-ab2me|AB1Me 与 AB2Me 的空间紧凑 π 堆积]]是引文 [32]，用于对照桥连单元、供受体堆积和不同掺杂比例。
- [[wang-2024-deuterated-dbf|氘代二苯并呋喃型 MR 发射体]]是引文 [35]。可从两篇的寿命原表分别回查架构和初始亮度。

::: wiki-sources
[^1]: [原文电子页 1](../raw/imports/papers/song-2026-anthracene-tsct.pdf#page=1) · [DOI](https://doi.org/10.1002/adom.71374)
[^2]: Xiaoge Song、Cangyu Wang、Xiongkai Tang 等，*Advanced Optical Materials* 14（2026），e71374 · [DOI](https://doi.org/10.1002/adom.71374) · [电子页 2，结构设计](../raw/imports/papers/song-2026-anthracene-tsct.pdf#page=2) · [电子页 3，Scheme 1 与单晶讨论](../raw/imports/papers/song-2026-anthracene-tsct.pdf#page=3) · [电子页 4，Fig. 2 单晶](../raw/imports/papers/song-2026-anthracene-tsct.pdf#page=4)。
[^3]: 同文 · [电子页 5，DFT／TD-DFT 与振动分析](../raw/imports/papers/song-2026-anthracene-tsct.pdf#page=5) · [电子页 6，Fig. 3](../raw/imports/papers/song-2026-anthracene-tsct.pdf#page=6)。
[^4]: 同文 · [电子页 5，实验及计算态间隙](../raw/imports/papers/song-2026-anthracene-tsct.pdf#page=5) · [电子页 7，Fig. 4](../raw/imports/papers/song-2026-anthracene-tsct.pdf#page=7) · [电子页 8，Fig. 5f](../raw/imports/papers/song-2026-anthracene-tsct.pdf#page=8)。
[^5]: 同文 · [电子页 6，Table 1 及表注](../raw/imports/papers/song-2026-anthracene-tsct.pdf#page=6)。
[^6]: 同文 · [电子页 5，溶液和薄膜正文](../raw/imports/papers/song-2026-anthracene-tsct.pdf#page=5) · [电子页 8，Fig. 5 与 TTU 拟合段](../raw/imports/papers/song-2026-anthracene-tsct.pdf#page=8)。
[^7]: 同文 · [电子页 7，代表器件和重复测量正文](../raw/imports/papers/song-2026-anthracene-tsct.pdf#page=7)。
[^8]: 同文 · [电子页 9，Fig. 6、Table 2 及表注](../raw/imports/papers/song-2026-anthracene-tsct.pdf#page=9) · [电子页 11，器件方法](../raw/imports/papers/song-2026-anthracene-tsct.pdf#page=11)。
[^9]: 同文 · [电子页 1，摘要的非敏化器件](../raw/imports/papers/song-2026-anthracene-tsct.pdf#page=1) · [电子页 8，TADF 架构及 Table S10 索引](../raw/imports/papers/song-2026-anthracene-tsct.pdf#page=8) · [电子页 10，Fig. 7](../raw/imports/papers/song-2026-anthracene-tsct.pdf#page=10) · [电子页 13，SI 文件列表](../raw/imports/papers/song-2026-anthracene-tsct.pdf#page=13)。本地为主文，Wiley SI 未成功取得，Table S7／S9／S10 保留待核。
:::
