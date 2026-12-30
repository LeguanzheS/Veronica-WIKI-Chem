---
page_id: nemma-2025-rpxz-tczbn.md
title: 苯氧嗪 π 扩展的 RPXZ-tCzBN 绿色磷光敏化 OLED
aliases:
  - Haruki Nemma
  - PXZ-tCzBN
  - PhPXZ-tCzBN
  - MesPXZ-tCzBN
  - RPXZ-tCzBN
keywords:
  - 苯氧嗪
  - π 扩展
  - 磷光敏化
  - DIC-TRZ
  - Ir(ppy)₃
  - 绿色超荧光
  - LT95
---

# 苯氧嗪 π 扩展的 RPXZ-tCzBN 绿色磷光敏化 OLED

## 简介

::: wiki-intro
Nemma 等比较苯氧嗪环稠合的 PXZ-tCzBN 和苯基、均三甲苯基扩展的 PhPXZ-tCzBN、MesPXZ-tCzBN。扩大苯氧嗪的 π 共轭后，客体吸收与 Ir(ppy)₃ 磷光的光谱重叠增大。最稳定的 PhPXZ-tCzBN 超荧光器件峰值 EQE 为 27.6%，1,000 cd/m² 时为 25.7%。原表给出的 LT95／LT90 为 3,002／8,632 h，经 n=1.75 归一到指定起始亮度。[^1][^2][^3]
:::

::: wiki-infobox
- 版本：期刊正式发表版[^4]
- DOI：10.1002/adom.202402131[^4]
- 原文篇幅：6 页（PDF）[^4]
:::

## 分子、溶液发射和固态量子产率

PXZ-tCzBN 的苯氧嗪直接并入发光骨架，PhPXZ 和 MesPXZ 在苯氧嗪上分别增加苯基和均三甲苯基。TD-B2PLYP/cc-pVDZ//B3LYP/6-31G(d) 模型里三者 S₁／T₁／ΔE_ST 分别为 2.454／2.251／0.203、2.378／2.193／0.185、2.411／2.216／0.195 eV。计算与 5 wt% DIC-TRZ 膜光谱起始边估计的 0.13／0.07／0.05 eV 分别登记。PXZ 这一行的薄膜能级同时引文献 13。[^1][^5]

| 终端客体 | 稀甲苯 PL 峰／FWHM | 稀甲苯 PLQY | Table 1 薄膜 PLQY，无敏化／敏化 | §2.3 薄膜 PLQY，无敏化／敏化 | §2.3 薄膜 FWHM，无敏化／敏化 |
| --- | ---: | ---: | ---: | ---: | ---: |
| PXZ-tCzBN | 510／37 nm | 88% | 75%／63% | 75%／63% | 46／60 nm |
| PhPXZ-tCzBN | 518／43 nm | 80% | 94%／75% | 96%／85% | 45／54 nm |
| MesPXZ-tCzBN | 514／41 nm | 85% | 96%／85% | 94%／75% | 47／51 nm |

稀甲苯为 10⁻⁵ M。两类薄膜都含 5 wt% 终端客体、用 DIC-TRZ 为主体，敏化膜另含 20 wt% Ir(ppy)₃。Table 1 与 §2.3 对调了 PhPXZ／MesPXZ 的固态 PLQY，无敏化和敏化两列都出现异文，结论的无敏化量子产率次序与表一致。两份出处均保留，FWHM 按正文的名称与条件保留。相关精确衰减拟合指向补充表和图，正文只给出两组量级，无敏化约 100 μs，含 Ir(ppy)₃ 后约 10 μs。[^5][^2][^3]

## 同一器件层栈和亮度条件

三种终端客体各占 5 wt%。器件层序为 ITO（100 nm）／聚合物缓冲层（20 nm）／NPD（10 nm）／4DBFHPB（10 nm）／DIC-TRZ∶20 wt% Ir(ppy)₃∶5 wt% 终端客体（30 nm）／DBF-TRZ（10 nm）／T3PyTRZ∶20 wt% Liq（40 nm）／Liq（1 nm）／Al。Fig. 4 的 EL 峰／半峰全宽依次为 PXZ 524／60、PhPXZ 536／52、MesPXZ 528／54 nm。PE／CE／EQE 各自单位为 lm/W、cd/A、%。[^6][^3]

| 终端客体 | 1 cd/m² 电压 | 峰值 PE／CE／EQE | 100 cd/m² PE／CE／EQE | 1,000 cd/m² PE／CE／EQE | 1,000 cd/m² CIE (x, y) | 折算 LT95／LT90（h） |
| --- | ---: | --- | --- | --- | --- | ---: |
| PXZ-tCzBN | 2.21 V | 102.0／77.1／20.7 | 88.6／76.5／20.5 | 65.7／70.2／18.8 | (0.31, 0.64) | 130／379 |
| PhPXZ-tCzBN | 2.15 V | 150.3／110.6／27.6 | 131.3／109.6／27.4 | 102.8／102.7／25.7 | (0.35, 0.63) | 3002／8632 |
| MesPXZ-tCzBN | 2.11 V | 145.4／106.1／27.6 | 125.9／104.9／27.3 | 96.8／98.0／25.5 | (0.31, 0.65) | 59／171 |

Table 2 以 n=1.75 拉伸指数衰减估算 1,000 cd/m² 起始等效条件下的 LT95／LT90。实际初始亮度和驱动电流未出现在主文，寿命曲线指向 Fig. S29。PhPXZ 和 MesPXZ 器件的峰值 EQE 同为 27.6%，作者提出两者寿命差可能和较扭曲的 MesPXZ 结构及更强的氧化还原应力有关，这一归因来自器件响应。[^3]

## 与既有器件条目的关联

[[kori-2025-phpxz-htl-interface|Kori 的 HTL／EML 界面研究]]明确引用本篇，并使用同一种 PhPXZ-tCzBN 终端客体。Kori 把终端客体改为 3 wt%，并调整发光层和 HTL 比较，得到另一组光谱与寿命条件。同样使用 Ir(ppy)₃ 的 [[cai-2023-m-dbcz|m-DBCz 研究]]是本文引言引用的对照先例。[^6][^3][^7]

## 跨文献研究问题

以下专题包含待验证的研究假设，不能视为本文已经证明的结论：

- [[phpxz-lifetime-controls|相近效率下，PhPXZ-tCzBN 的寿命差从何而来？]]

::: wiki-sources
[^1]: [电子页 2，Fig. 1 及分子设计](../raw/imports/papers/nemma-2025-rpxz-tczbn.pdf#page=2)。
[^2]: [电子页 4，Fig. 3 及敏化薄膜](../raw/imports/papers/nemma-2025-rpxz-tczbn.pdf#page=4)。
[^3]: [电子页 5，Table 2 及寿命讨论](../raw/imports/papers/nemma-2025-rpxz-tczbn.pdf#page=5)。
[^4]: Haruki Nemma 等，*Advanced Optical Materials* 13(2)，2402131（2025）。[期刊正式版](https://doi.org/10.1002/adom.202402131)。首次在线发表于 2024 年。本地 PDF 为期刊正文 1–6。期刊网页有 2024 年 10 月修正题名的记录。补充文件 adom202402131-sup-0001-SuppMat.pdf 的下载返回 403，实际寿命加速条件和未获补表的记录保留为待核。 [原文电子页 1](../raw/imports/papers/nemma-2025-rpxz-tczbn.pdf#page=1)
[^5]: [电子页 3，Fig. 2、Table 1、甲苯与薄膜](../raw/imports/papers/nemma-2025-rpxz-tczbn.pdf#page=3)。
[^6]: [电子页 4，§2.4 器件层栈及 Fig. 4 EL 曲线](../raw/imports/papers/nemma-2025-rpxz-tczbn.pdf#page=4)。
[^7]: [电子页 6，参考文献](../raw/imports/papers/nemma-2025-rpxz-tczbn.pdf#page=6)。
:::
