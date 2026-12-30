---
page_id: wang-2026-snbo-dnbo.md
title: SNBO／DNBO 的隔离邻双硼、蓝光与 TADF 敏化
kind: entry
description: 分开登记双硼骨架、甲苯光谱、mCBP 膜动力学与两种敏化剂的器件条件。
aliases:
- Yu Wang 2026
- SNBO
- DNBO
- Ortho-Diboron Blue
- e71789
keywords:
- 邻位双硼
- B/N/O 多共振
- 螺烯
- TADF 敏化
- mCBP
legacy_kind: paper
---

# SNBO／DNBO 的隔离邻双硼、蓝光与 TADF 敏化


Yu Wang 等在 B/N/O 多共振骨架上形成单硼 SNBO 和邻位双硼 DNBO。作者把 DNBO 的两个 B 与两个 O 的相对连接分别描述为邻位 B–π–B 与对位 O–π–O。DNBO 的晶体为 C₂ 对称 [7] 螺旋骨架，两个末端苯环的夹角 38.62°、重心距离 4.04 Å。分离的 P/M 对映体在 460 nm 的 |g_lum| 约 10⁻³；文中同时报告低溶解度和外消旋问题。[^design][^crystal]

## 结构、光谱与动力学

| 材料 | 甲苯 λabs／λPL／FWHM | 77 K 甲苯 ΔEₛₜ | 5 wt% mCBP 膜 PLQY | 5 wt% mCBP 膜 τ_d／k_RISC |
| --- | --- | ---: | ---: | --- |
| SNBO | 430／452／23 nm | 0.16 eV | 92% | 94.7 μs／1.20 × 10⁴ s⁻¹ |
| DNBO | 433／461／25 nm | 0.27 eV | 86% | 123.9 μs／0.88 × 10⁴ s⁻¹ |

Table 1 的 77 K 能隙源于 3 × 10⁻⁵ mol/L 甲苯的荧光与磷光。SCS-ADC(2)/def2-TZVP 则给出 0.14 与 0.24 eV。B3LYP/6-31G(d) 的气相模拟带宽为 23／26 nm；实测带宽见上表。Figure 3 显示 SNBO 的主要垂直跃迁是 HOMO−1→LUMO，DNBO 为 HOMO→LUMO；图中 3.58／3.34 eV 与正文的光学吸收能隙 2.73／2.69 eV 各自由不同方法得到。[^crystal][^calc][^sol][^table1]

对比已有蓝光母体 CzBO（445 nm，文献［26］），DNBO 的甲苯发射红移 16 nm。和已报道的邻双硼黄色 HBN 比，本文归因于部分轨道错位及不同的共轭连接，甲苯 PL 仍在蓝光。正文计算结果也显示 DNBO 的 ΔEₛₜ 较大，与它的薄膜延迟寿命更长和较慢 k_RISC 一致。[^design][^sol][^table1][^references]

## 直接发射和 TADF 敏化器件

基础层序为 ITO／HATCN (5 nm)／TAPC (30 nm)／TCTA (5 nm)／mCP (5 nm)／mCBP 掺杂发光层 (30 nm)／PPF (5 nm)／BPhen (30 nm)／LiF (1 nm)／Al (100 nm)。5 wt% 终端的直接发射器件 D′-SNBO／D′-DNBO 给出 450／458 nm、31／32 nm 和峰值 EQE 11.1%／7.7%。其开启电压为 4.7／4.6 V。[^direct][^table2]

| Table 2，mCBP 中 5 wt% 终端及 20 wt% 敏化剂 | EL 峰（7 V）／FWHM | 最大／100／1,000 cd/m² EQE | CIE |
| --- | --- | --- | --- |
| D-SNBO，m4TCzPhBN 敏化 | 453／31 nm | 14.4／14.2／11.7% | (0.146, 0.071) |
| D-DNBO，4TCzBN 敏化 | 464／34 nm | 34.9／34.3／30.9% | (0.147, 0.184) |

正文报告 D-DNBO 相对滚降为 100 cd/m² 时 1.7%、1,000 cd/m² 时 11.5%。两种三元膜分别测得 PLQY 93% 与 98%，正文给出的水平发光偶极比例均为 77.67%。两器件使用不同敏化剂，作者用光谱重叠、三元膜 PLQY 及分子间距讨论 FRET 和发光层，主文未给出独立的 FRET 速率或器件运转寿命。补充文件本次未取得。[^table2][^ternary]

## 关联论文

- [[hu-2025-hbn|HBN 的邻位双硼黄色发射]]是 Figure 1 和引言直接比较的案例，可沿各自分子图核对邻双硼与扩展共轭。[^design][^references]
- [[cai-2022-dbno|DBNO 的对位双硼绿色发射]]是正文直接对照的双硼 B/N/O 骨架。[^sol][^dbno]
- [[xu-2024-db-sf|DB-SF1／DB-SF2 的双硼与螺芴稠合]]提供另一组蓝光双硼构型，比较时可并读原文结构图和器件主体。[^design]

## 来源信息

[^design]: Yu Wang 等，*Advanced Optical Materials* 14（2026），e71789 · [DOI](https://doi.org/10.1002/adom.71789) · [电子页 2，Figure 1](/moegirl-demo/raw-assets/papers/wang-2026-snbo-dnbo.pdf#page=2)。
[^crystal]: [电子页 3，Figure 2、晶体与电化学能级](/moegirl-demo/raw-assets/papers/wang-2026-snbo-dnbo.pdf#page=3)。
[^calc]: [电子页 4，Figure 3、轨道与模拟 PL](/moegirl-demo/raw-assets/papers/wang-2026-snbo-dnbo.pdf#page=4)。
[^sol]: [电子页 5，Figure 4、甲苯光谱与 DBNO 对照](/moegirl-demo/raw-assets/papers/wang-2026-snbo-dnbo.pdf#page=5)。
[^table1]: [电子页 6，Table 1 与 SCS-ADC(2) 数据](/moegirl-demo/raw-assets/papers/wang-2026-snbo-dnbo.pdf#page=6)。
[^direct]: [电子页 6，非敏化 OLED 条件](/moegirl-demo/raw-assets/papers/wang-2026-snbo-dnbo.pdf#page=6)。
[^table2]: [电子页 7，Figure 5、Table 2 和开启电压](/moegirl-demo/raw-assets/papers/wang-2026-snbo-dnbo.pdf#page=7)。
[^ternary]: [电子页 8，三元膜、滚降和器件讨论](/moegirl-demo/raw-assets/papers/wang-2026-snbo-dnbo.pdf#page=8)。
[^references]: [电子页 9，参考文献 24–26](/moegirl-demo/raw-assets/papers/wang-2026-snbo-dnbo.pdf#page=9)。
[^dbno]: [电子页 10，参考文献 36](/moegirl-demo/raw-assets/papers/wang-2026-snbo-dnbo.pdf#page=10)。
