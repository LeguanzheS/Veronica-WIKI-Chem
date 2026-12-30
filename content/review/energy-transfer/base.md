---
page_id: energy-transfer.md
title: 能量转移、分子内级联与超荧光
kind: entry
aliases:
- 能量转移
- 分子内 FRET
- 分子间 FRET
- 超荧光级联
keywords:
- FRET
- TSCT
- TTU
- TADF
- 超荧光
- 敏化
description: 按实验对照区分分子内级联、外加敏化剂转移与不同器件中的三重态利用。
legacy_kind: method
---

# 能量转移、分子内级联与超荧光


从“电荷转移”进入一篇论文时，先确认作者讨论的是电子分布、能量传递，还是器件中延迟发光的来源。下列案例各有自己的光谱、瞬态或器件对照。

## 现象和支持它的对照

| 要区分的过程 | 本库案例 | 能直接回查的证据与边界 |
| --- | --- | --- |
| 激发态电荷分布 | [[song-2026-anthracene-tsct|蒽桥 U 形 NBN／OBN]] 的 TSCT，[[tian-2026-bn-os-ss-so|O/S 位点]] 的电子–空穴距离 | 模拟空穴–电子分布及构型用于讨论同分子内 CT；不能仅凭一条 CT 吸收带判定能量转移效率。 |
| 共价连接分子内的级联 | [[fatahi-2026-spac-dbn-fret|TRZ-SpAc-DBN]] 中心 D–A 与外围 DtBuCzB | 作者用激发波长序列比较连接分子与1:2物理混合物，作为分子内 FRET 的证据。 |
| 外加敏化剂的分子间转移 | 同篇的 mCBP／5tBuCzTRZ／终端三元膜 | Table 2 的 k_FRET 和效率来自三元膜与敏化剂对照衰减，不是共价分子内部那一步的速率。 |
| TADF 敏化 OLED | [[wang-2026-snbo-dnbo|SNBO／DNBO]] 的两组器件 | 分别采用 m4TCzPhBN 与4TCzBN；同时检查光谱重叠、三元膜、终端浓度与主体，不能忽略敏化剂差别。 |
| TTU 荧光与另一套 TADF 器件 | [[song-2026-anthracene-tsct|蒽桥和氘代系列]] | BH02中的TTU器件有指定阈值寿命；约20% EQE来自另制的TADF器件，不能拼成同一器件性能。 |

Fatahi 等把 TRZ-SpAc-DBN 的器件解释为从外加5tBuCzTRZ到中心单元、再到外围发光单元的级联；DOBNA-SpAc-DBN 的中心能级不同，作者提出敏化剂直接向外围转移。物理混合物对照、三元膜速率和最终器件结果分别对应不同层级。[^fret][^ternary][^cascade]

## 比较器件时一并读取

先确定发光层的主体、敏化剂与终端分别是谁，再读其比例、厚度和指定亮度。[[fatahi-2026-spac-dbn-fret|SpAc-DBN]] 的常规与超荧光体系不仅敏化剂不同，终端浓度和叠层也改变；[[tian-2026-bn-os-ss-so|BN-OS／SS／SO]] 则显示相对滚降改善与指定亮度绝对EQE变化需要分开评价。可到 [[oled-rolloff|效率滚降]]、[[oled-evidence|器件数据]] 和 [[oled-stability|寿命]] 按条件查记录。[^devices][^ttu]

## 来源信息

[^fret]: [Fatahi 等，电子页4–5，吸收归属、激发序列及物理混合物对照](/moegirl-demo/raw-assets/papers/fatahi-2026-spac-dbn-fret.pdf#page=5)。
[^ternary]: [同文电子页7，Table 2 与三元膜转移](/moegirl-demo/raw-assets/papers/fatahi-2026-spac-dbn-fret.pdf#page=7)。
[^cascade]: [同文电子页10，Figure 8 的作者级联模型](/moegirl-demo/raw-assets/papers/fatahi-2026-spac-dbn-fret.pdf#page=10)。
[^devices]: [同文电子页8–9，Table 3 与两套器件叠层](/moegirl-demo/raw-assets/papers/fatahi-2026-spac-dbn-fret.pdf#page=8) · [Wang 等，电子页6–8，SNBO／DNBO直接与敏化器件](/moegirl-demo/raw-assets/papers/wang-2026-snbo-dnbo.pdf#page=7) · [Tian 等，电子页6–7，单／双主体](/moegirl-demo/raw-assets/papers/tian-2026-bn-os-ss-so.pdf#page=7)。
[^ttu]: [Song 等，电子页8–10，TTU拟合、TTU主表与另一套TADF器件](/moegirl-demo/raw-assets/papers/song-2026-anthracene-tsct.pdf#page=9)。
