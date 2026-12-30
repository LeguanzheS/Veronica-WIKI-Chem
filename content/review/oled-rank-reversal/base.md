---
page_id: oled-rank-reversal.md
kind: entry
title: 峰值冠军为何在高亮度落后？
description: 用同一发射体的配方排名反转检验主体依赖的高驱动损耗。
aliases:
- 高亮度排名反转
keywords:
- EQE
- 高亮度
- 主体
- 复合区
- 滚降
legacy_kind: topic
---

# 峰值冠军为何在高亮度落后？


## 从两组排名反转出发

| 论文内配对 | 峰值 EQE，A／B | 10,000 cd/m² EQE，A／B | B 相对 A 的差值变化 |
|---|---:|---:|---:|
| m-DBCz＋Ir(ppy)₃，PhCzBCz／DMIC-TRZ | 36.7%／36.3% | 27.4%／33.9% | −0.4 → +6.5 个百分点 |
| [pPXSe-BN](/molecules/LIB-CB2D2E2ADD13ABCF)／[mPXSe-BN](/molecules/LIB-ABC286C61DBC2F06)，同一 3 wt% 双主体配方 | 31.7%／33.1% | 18.8%／13.5% | +1.4 → −5.3 个百分点 |
| (BzIPr)AuBN，同一混合主体 2／4 wt% | 30.3%／24.8% | 22.2%／21.7% | −5.5 → −0.5 个百分点 |

[[cai-2023-m-dbcz|m-DBCz]] 的敏化剂与终端质量分数分别固定为 20% 和 1%，改变主体。[[chen-2024-pxse-bn|PXSe-BN]] 改变发射体连接位置，因此涉及不同变量。[[cai-2022-au-bn|AuBN]] 是边界例：差距缩小，但在高亮端仍未反转。三个比较各自限定在论文内。峰值点对应的电流密度可能不同，端点可以确认排名变化，交叉亮度和不确定度还需测量。[^cai][^chen][^au]

## 可检验问题

主体改变是否会让复合区在高电流下以不同速度向界面偏移，导致峰值相近的配方在高亮端分开？另一种解释是复合区位置基本稳定，但局部三重态或极化子密度与猝灭系数不同。按亮度对齐还可能引入光谱光视效率和出射差异，须另作校正。

优先复做 m-DBCz 的 D／E 配方。记录同电流密度下的角积分光子效率与温度，并用分深度的稀薄探针定位复合区，设未插探针器件验证扰动。若换主体后复合区移动与效率差同步出现，且用传输层厚度拉回复合区可缩小高驱动差距，支持复合区解释。若复合区重合而差距仍在，再用脉冲 EL 与独立薄膜动力学检验局部猝灭。若差距只在等亮度对齐时出现，优先检查光谱及角分布。现有端点支持开展这个对照，机理仍待测量。

相关：[[risc-residence-bottleneck|RISC 与激子驻留]] · [[research-discovery|研究专题目录]]

## 来源信息

[^cai]: [Cai 2023，电子页 6，Table 3](/moegirl-demo/raw-assets/papers/cai-2023-m-dbcz.pdf#page=6)。
[^chen]: [Chen 2024，电子页 7，Fig. 4](/moegirl-demo/raw-assets/papers/chen-2024-pxse-bn.pdf#page=7)。
[^au]: [Cai 2022，电子页 7，Table 3](/moegirl-demo/raw-assets/papers/cai-2022-au-bn.pdf#page=7)。
