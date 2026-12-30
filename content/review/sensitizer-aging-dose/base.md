---
page_id: sensitizer-aging-dose.md
kind: entry
title: 同一蓝光终端换敏化剂，寿命为何有升有降？
description: 以同终端寿命反向变化为起点，验证驱动剂量和敏化剂化学稳定性两种解释。
aliases:
- 敏化剂与老化剂量
keywords:
- 敏化
- 运行寿命
- ν-DABNA
- 电荷剂量
- 降解
legacy_kind: topic
---

# 同一蓝光终端换敏化剂，寿命为何有升有降？


## 固定终端后的反向效应

[[liang-2026-2phbn-sensitizers|Liang 的 ν-DABNA 系列]] 固定终端 [ν-DABNA](/molecules/WIKI-925B5A2E3FA73387D9DA) 为 2 wt%，在相同初始亮度 1,000 cd/m² 测得下表。相对 LT50 按无敏化组 68.4 h 归一。3tBuCz-2PhBN 组峰值 EQE 略高于无敏化组，工作亮度的 EQE 却较低，寿命也更短。[^blue]

| 敏化剂 | 峰值／1,000 cd/m² EQE | 实测 LT50 | 相对 LT50 |
|---|---:|---:|---:|
| 无 | 24.6%／20.5% | 68.4 h | 1.00 |
| 3tBuCz-2PhBN | 25.0%／18.7% | 41.8 h | 0.61 |
| 3PhCz-2PhBN | 28.5%／24.7% | 105.0 h | 1.54 |
| [3ThCz-2PhBN](/molecules/WIKI-730896F1DFAB632B7824) | 31.0%／25.6% | 175.4 h | 2.56 |

跨论文有两个可用对照。[[liang-2025-carbazole-ct-preprint|绿光 tBuCz-2PhCz-BN]] 加 Ir-1 后，固定 10 mA/cm² 的实测 LT90 从 161 增到 730 h，约 4.53 倍，说明另一体系在固定电流下仍出现增寿。[[liu-2026-bn-tpl-ph|BN-Tpl-Ph]] 的相同三元发光层采用顶发射和底发射时，在初始 5,000 cd/m² 下 LT80 分别为 409 和 240 h，亮度匹配仍允许不同的光学增益和电流负荷。这些寿命阈值与架构各异，可用来设计对照。[^green][^optical]

## 把寿命差拆成可以实验区分的量

对蓝光四组同步做等初始亮度、等电流密度两组老化，记录 J、温度、角积分光子通量，并把 EL 衰减分别对累计电荷面密度 ∫Jdt 与累计出射光子数重画。若等亮度的差距在等电流且同温时明显收缩，支持驱动负荷解释。若差距保持，再检查敏化剂自身降解产物、老化前后瞬态和电压漂移。若早期 LT90 与后期 LT50 的排名分离，再检验早期界面退化和后期体相退化能否独立观测。优先做无敏化、最短寿命和最长寿命三组，每组同批独立器件。

相关：[[triplet-fate-crossover|三重态回收与清除]] · [[research-discovery|研究专题目录]]

## 来源信息

[^blue]: [Liang 2026，电子页 7，Table 2](/moegirl-demo/raw-assets/papers/liang-2026-2phbn-sensitizers.pdf#page=7) · [电子页 8，寿命正文](/moegirl-demo/raw-assets/papers/liang-2026-2phbn-sensitizers.pdf#page=8)。
[^green]: [Liang 2025 预印本，电子页 13，Table 2](/moegirl-demo/raw-assets/papers/liang-2025-carbazole-ct-preprint.pdf#page=13)。
[^optical]: [Liu 2026，电子页 7，Table 2](/moegirl-demo/raw-assets/papers/liu-2026-bn-tpl-ph.pdf#page=7) · [电子页 8，微腔器件](/moegirl-demo/raw-assets/papers/liu-2026-bn-tpl-ph.pdf#page=8)。
