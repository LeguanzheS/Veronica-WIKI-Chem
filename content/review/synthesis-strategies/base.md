---
page_id: synthesis-strategies.md
title: 合成路线与多共振骨架构建
kind: entry
aliases:
- 合成路线
- 骨架构建
- Pd 催化与硼化
keywords:
- MR-TADF
- 偶联
- 嵌硼
- 并环
- 后修饰
description: 从要形成的键和骨架进入综述反应图与原始论文。
legacy_kind: method
---

# 合成路线与多共振骨架构建


先明确要构建哪一段骨架，再查偶联、关环与嵌硼的先后顺序。[[chandra-2025-pd-synthesis-review|钯催化综述]]提供 Schemes 1–58 的分类导航；其中也包含不使用 Pd 的步骤，同一条总路线不能全部称为 Pd 催化。[^review]

## 按键构建与步骤进入

| 路线问题 | 可核对的入口 | 阅读时保留的条件 |
| --- | --- | --- |
| C–N 前体搭建或核心后接给体 | 综述 Schemes 4–5 与 [[hatakeyama-2016|DABNA 原始工作]] | 核心是否已经嵌硼、卤代位点、供体类型与后续关环。 |
| C–C 外围安装与后修饰 | 综述 Schemes 39–40、44–45 | 以硼试剂构建 C–C 键和将 B 嵌入发光核心是不同步骤。 |
| 给体锁定与骨架并环 | [[chen-2026-mrin-dpcz|MRIN-DPCz 的 DPCz 锁定给体]]、[[luo-2023-ltcz-bn|LTCz-BN 并环]] | 区分前体偶联、分子内闭环与最终硼化；各步收率只归给对应产物。 |
| 位置选择与多硼骨架 | [[lee-2026-bn-gyr-one-pot|IDCz-Br 一锅分流]]、[[fan-2026-23cic-borylation|23cIC 多位点硼化]]、[[uemura-2023-omega-dabna|ω-DABNA 顺序硼化]] | 反应温度、先后次序和位点会影响产物分流；不能把同前体的不同产物当成单一路线。 |

综述电子页 3 的 Scheme 2 图注写 carbon–carbon，反应结构却显示 C–N 产物；该页同时将 Chan–Lam 列于其他反应介绍中，需按各原文和具体催化体系辨别。[^review]

## 从合成回到光物理和器件

[[lee-2026-bn-gyr-one-pot|BN-G／BN-Y／BN-R]] 由同一前体分流得到，不同产物的光谱、重组能和器件分别登记。[[chen-2026-mrin-dpcz|MRIN-DPCz]] 将给体锁定接到计算构型及实验光谱，但敏化顶发射的窄带还受到微腔影响。可进一步进入 [[charge-transfer-design|结构与电荷转移]]、[[spectral-evidence|光谱]] 和 [[oled-evidence|器件]]，保留从合成到测量的证据链。[^onepot][^locked]

## 来源信息

[^review]: [Chandra 等综述，电子页 3，偶联图与图注](/moegirl-demo/raw-assets/papers/chandra-2025-pd-synthesis-review.pdf#page=3) · [电子页 5，前体与含硼核心后偶联](/moegirl-demo/raw-assets/papers/chandra-2025-pd-synthesis-review.pdf#page=5) · [电子页 22，Schemes 39–40](/moegirl-demo/raw-assets/papers/chandra-2025-pd-synthesis-review.pdf#page=22) · [电子页 25，Schemes 44–45](/moegirl-demo/raw-assets/papers/chandra-2025-pd-synthesis-review.pdf#page=25) · [电子页 28，并环路线](/moegirl-demo/raw-assets/papers/chandra-2025-pd-synthesis-review.pdf#page=28) · [电子页 32–33，综述与反应分析](/moegirl-demo/raw-assets/papers/chandra-2025-pd-synthesis-review.pdf#page=32)。
[^onepot]: [Lee 等，一锅分流，电子页 2–3](/moegirl-demo/raw-assets/papers/lee-2026-bn-gyr-one-pot.pdf#page=2)。
[^locked]: [Chen 等，MRIN-DPCz，电子页 3，Scheme 1](/moegirl-demo/raw-assets/papers/chen-2026-mrin-dpcz.pdf#page=3) · [电子页 7–8，常规与顶发射](/moegirl-demo/raw-assets/papers/chen-2026-mrin-dpcz.pdf#page=7)。
