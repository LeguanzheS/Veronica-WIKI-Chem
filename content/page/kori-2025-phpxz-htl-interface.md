---
page_id: kori-2025-phpxz-htl-interface.md
title: PhPXZ-tCzBN 超荧光 OLED 的空穴传输界面与寿命
aliases:
  - Yuma Kori
  - PhPXZ-tCzBN
  - TDBFSBF1
  - TDBFSBF2
  - 4DBFHPB
keywords:
  - 磷光敏化
  - 超荧光
  - HTL/EML
  - 电离势
  - 空穴捕获
  - LT95
  - LT90
---

# PhPXZ-tCzBN 超荧光 OLED 的空穴传输界面与寿命

## 简介

::: wiki-intro
Kori 等在绿色 PhPXZ-tCzBN 超荧光 OLED 中更换空穴传输层（HTL），放大了器件寿命差异，而两种器件的峰值 EQE 仍接近 27–28%。选用 4DBFHPB 时，峰值 EQE 为 28.1%，发射峰 532 nm、半峰全宽 48 nm。Table 3 给出折算到 1,000 cd/m² 的 LT95／LT90 为 627／2,475 h，采用 TDBFSBF1 时为 5.6／25.3 h。[^1][^2]
:::

::: wiki-infobox
- 版本：期刊正式发表版[^3]
- DOI：10.1039/d4tc05424e[^3]
- 原文篇幅：8 页（PDF）[^3]
:::

## 空穴传输材料与直接磷光基线

三种 HTL 顺序为 TDBFSBF1、TDBFSBF2、4DBFHPB，光电子产率谱（PYS）的 IP 为 5.4、5.6、5.8 eV，计算的阴离子 C–N 键解离能是 1.47、1.48、1.56 eV。其 T_g 分别为 178、188、135 °C。Table 1 的空穴迁移率脚注将电场写为 5.6 × 10⁻⁵ V/cm，原印指数保留。三种材料的 Tg 与迁移率不随本组器件寿命单调变化。[^4][^5]

磷光对照的结构为 ITO（100 nm）／聚合物缓冲层（20 nm）／NPD（10 nm）／测试 HTL（10 nm）／DIC-TRZ∶20 wt% Ir(ppy)₃（20 nm）／DBF-TRZ（10 nm）／T3PyTRZ∶20 wt% Liq（40 nm）／Liq（1 nm）／Al（100 nm）。三组均为 521 nm、73 nm，1,000 cd/m² 的 CIE 为 (0.35, 0.61)。效率三项依次单位为 lm/W、cd/A、%。[^4][^6][^5]

| HTL | 1 cd/m² 电压（V） | 峰值 PE／CE／EQE | 100 cd/m² PE／CE／EQE | 1,000 cd/m² PE／CE／EQE | 折算 LT95／LT90（h） | 寿命实测初始亮度（cd/m²） |
| --- | ---: | --- | --- | --- | ---: | ---: |
| TDBFSBF1 | 2.17 | 97.8／68.5／19.4 | 88.4／67.4／19.1 | 69.4／63.5／17.9 | 468／2077 | 12,796 |
| TDBFSBF2 | 2.17 | 100.7／70.8／20.0 | 87.1／70.4／19.9 | 68.7／68.1／19.2 | 562／2220 | 14,079 |
| 4DBFHPB | 2.18 | 102.4／73.0／20.7 | 86.4／72.8／20.6 | 68.7／71.4／20.1 | 639／2565 | 15,089 |

Fig. 1f 使用 25 mA/cm² 恒流测试，三个原始初始亮度见末列。Table 2 用 n=1.75 的拉伸指数衰减方法折算到 1,000 cd/m²，表中 LT95／LT90 以小时计。对局部掺杂对照，作者将磷光客体所在的 10 nm 区域放在 20 nm EML 的左、中央或右侧，以比较各区域发光对总 EQE 的贡献。TDBFSBF1 下推断更靠近 HTL 界面。4DBFHPB 下低亮度约 100 cd/m² 时仍靠近界面，高于 1,000 cd/m² 时曲线更接近中间掺杂，指向复合区向中心移动。[^6][^5][^7]

## 磷光敏化的 PhPXZ-tCzBN 超荧光器件

正文在含 Ir(ppy)₃ 的 DIC-TRZ 发光层内共掺 3 wt% PhPXZ-tCzBN，并说明相比此前工作修改了 EML 厚度与掺杂比例。实验细节指向 ESI。正文只对照能级和已明示的发射体比例，因此未从直接磷光架构填补此处厚度及敏化剂比例。两组 EL 峰／半峰全宽均为 532／48 nm，1,000 cd/m² 的 CIE 为 (0.31, 0.66)。[^1][^2][^8]

| HTL | 1 cd/m² 电压（V） | 峰值 PE／CE／EQE | 100 cd/m² PE／CE／EQE | 1,000 cd/m² PE／CE／EQE | 折算 LT95／LT90（h） | 寿命实测初始亮度（cd/m²） |
| --- | ---: | --- | --- | --- | ---: | ---: |
| 4DBFHPB | 2.11 | 159.9／112.3／28.1 | 137.3／111.5／27.9 | 109.1／104.4／26.1 | 627／2475 | 8,110 |
| TDBFSBF1 | 2.09 | 160.8／107.8／27.0 | 144.6／106.3／26.6 | 113.1／99.9／25.0 | 5.6／25.3 | 7,646 |

Fig. 3d 使用 10 mA/cm² 恒流，实测初始亮度分别为 8,110 和 7,646 cd/m²。两组归一亮度曲线是在该加速条件下获得。Table 3 的 LT95／LT90 经 n=1.75 折算到 1,000 cd/m²。159.9 lm/W 是 4DBFHPB 器件的最大 PE，TDBFSBF1 的最大 PE 为 160.8 lm/W。单看这项效率无法解释两者寿命的数量级差距。[^2]

作者以局部掺杂、J–V 响应和老化电压变化共同支持图示的机制。TDBFSBF1 的 IP 较浅，空穴可先注入 Ir(ppy)₃，作者推断因 Ir(ppy)₃ 与 PhPXZ-tCzBN 的 IP 相差约 0.2 eV，空穴进而被终端客体捕获。4DBFHPB 与 DIC-TRZ 的 IP 更接近，作者推断空穴优先进入主体，减少终端客体直接捕获。本研究用器件响应推断注入与捕获，未直接测量各层分解产物。[^5][^7][^8]

## 与其他器件研究的关系

- 原文文献 15 是 Nemma 等关于同一终端材料的先前论文。其前作有不同 EML 与掺杂比例。文献 11 的 [[cai-2023-m-dbcz|m-DBCz 器件]]同用 Ir(ppy)₃ 磷光敏化，可用于观察器件配方的处理方式。[^9][^1]
- [[jun-2026-vdabna-host-degradation|ν-DABNA 的主体与退化]]对照的是 EML／电子传输层界面的电子应力，蓝色完整器件以 1,000 cd/m² 实际起始测量 LT50，单位为分钟。与本文绿色器件折算的 LT95／LT90 仅作机理和诊断方法并读。[[trindade-2023-depth-profile|蓝光界面深度质谱]]则提供直接定位化学变化的互补证据。[^2][^8]

## 发射体原始研究

本文引用的 [[nemma-2025-rpxz-tczbn|PhPXZ／MesPXZ-tCzBN原始研究]] 已单独整理。前作使用5 wt%终端、20 wt% Ir(ppy)₃和30 nm发光层，本篇器件经过配方与厚度调整，因此引用关系不能代替器件条件对照；寿命记录按各文可核的折算与测试信息保存。

## 跨文献研究问题

以下专题包含待验证的研究假设，不能视为本文已经证明的结论：

- [[phpxz-lifetime-controls|相近效率下，PhPXZ-tCzBN 的寿命差从何而来？]]

::: wiki-sources
[^1]: [电子页 4，印刷 4408，§2.3 超荧光配方与 EL](../raw/imports/papers/kori-2025-phpxz-htl-interface.pdf#page=4)。
[^2]: [电子页 6，印刷 4410，Fig. 3 和 Table 3](../raw/imports/papers/kori-2025-phpxz-htl-interface.pdf#page=6)。
[^3]: Yuma Kori 等，*Journal of Materials Chemistry C* 13（2025），4405–4412。[期刊正式版](https://doi.org/10.1039/d4tc05424e)。本地 8 个电子页与印刷 4405–4412 对应。期刊 ESI 入口不可用，主表、图及可核对的配方均来自正文。材料原研究可通过 [Nemma 等的期刊 DOI](https://doi.org/10.1002/adom.202402131) 回查。 [原文电子页 1](../raw/imports/papers/kori-2025-phpxz-htl-interface.pdf#page=1)
[^4]: [电子页 2，印刷 4406，Table 1 和磷光层序](../raw/imports/papers/kori-2025-phpxz-htl-interface.pdf#page=2)。
[^5]: [电子页 4，印刷 4408，Table 2 与复合区解释](../raw/imports/papers/kori-2025-phpxz-htl-interface.pdf#page=4)。
[^6]: [电子页 3，印刷 4407，Fig. 1](../raw/imports/papers/kori-2025-phpxz-htl-interface.pdf#page=3)。
[^7]: [电子页 5，印刷 4409，Fig. 2 和电流、电压讨论](../raw/imports/papers/kori-2025-phpxz-htl-interface.pdf#page=5)。
[^8]: [电子页 7，印刷 4411，Fig. 4 与数据说明](../raw/imports/papers/kori-2025-phpxz-htl-interface.pdf#page=7)。
[^9]: [电子页 8，印刷 4412，文献 11 与 15](../raw/imports/papers/kori-2025-phpxz-htl-interface.pdf#page=8)。
:::
