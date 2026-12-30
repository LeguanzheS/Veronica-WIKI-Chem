---
page_id: synthesis-strategies.md
title: 合成路线与多共振骨架构建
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
---

# 合成路线与多共振骨架构建

## 简介

::: wiki-intro
先明确要构建哪一段骨架，再查偶联、关环与嵌硼的先后顺序。[[chandra-2025-pd-synthesis-review|钯催化综述]]提供 Schemes 1–58 的分类导航；其中也包含不使用 Pd 的步骤，同一条总路线不能全部称为 Pd 催化。[^1]
:::

::: wiki-infobox
- 研究对象：多重共振分子的合成
- 对照内容：反应路线与骨架构建
:::

## 按键构建与步骤进入

| 路线问题 | 可核对的入口 | 阅读时保留的条件 |
| --- | --- | --- |
| C–N 前体搭建或核心后接给体 | 综述 Schemes 4–5 与 [[hatakeyama-2016|DABNA 原始工作]] | 核心是否已经嵌硼、卤代位点、供体类型与后续关环。 |
| C–C 外围安装与后修饰 | 综述 Schemes 39–40、44–45 | 以硼试剂构建 C–C 键和将 B 嵌入发光核心是不同步骤。 |
| 给体锁定与骨架并环 | [[chen-2026-mrin-dpcz|MRIN-DPCz 的 DPCz 锁定给体]]、[[luo-2023-ltcz-bn|LTCz-BN 并环]] | 区分前体偶联、分子内闭环与最终硼化；各步收率只归给对应产物。 |
| 位置选择与多硼骨架 | [[lee-2026-bn-gyr-one-pot|IDCz-Br 一锅分流]]、[[fan-2026-23cic-borylation|23cIC 多位点硼化]]、[[uemura-2023-omega-dabna|ω-DABNA 顺序硼化]] | 反应温度、先后次序和位点会影响产物分流；不能把同前体的不同产物当成单一路线。 |

综述电子页 3 的 Scheme 2 图注写 carbon–carbon，反应结构却显示 C–N 产物；该页同时将 Chan–Lam 列于其他反应介绍中，需按各原文和具体催化体系辨别。[^1]

## 从合成回到光物理和器件

[[lee-2026-bn-gyr-one-pot|BN-G／BN-Y／BN-R]] 由同一前体分流得到，不同产物的光谱、重组能和器件分别登记。[[chen-2026-mrin-dpcz|MRIN-DPCz]] 将给体锁定接到计算构型及实验光谱，但敏化顶发射的窄带还受到微腔影响。可进一步进入 [[charge-transfer-design|结构与电荷转移]]、[[spectral-evidence|光谱]] 和 [[oled-evidence|器件]]，保留从合成到测量的证据链。[^2][^3]

## 本批文献关联

[[zhang-2025-xpix-design-review|X–π–X设计综述]] 与 [[du-2024-boron-mr-perspective|含硼MR展望]] 提供骨架和设计脉络，引用编号与图文不一致处在论文页说明。[[li-2023-bn-electroluminescence-thesis|李晓宁博士论文]] 提供章节路线、合成表征与原文定位，不把后续发表稿新增器件回填为学位稿结果。

## 含硫硒ZBZ的分步收率与中间体证据

[[guven-2024-chalcogen-zbz|SBS／SBSe／SeBSe原始合成]] 按该文编号记录15个分离收率、捕获中间体14和七套单晶表。SeBSe从碘芳烃直接关环的67%与从分离中间体再出发的70%是两条起点不同的路线；不相乘为串联总收率。固态蓝绿照片保留为定性记录，未补发射峰或OLED参数。[[xu-2024-pcp-dikta|平面手性DiKTa]] 及 [[zhang-2026-spirobn-dexter|螺芴屏蔽]] 的末步收率也只归给各自产物。

## 相同分子的路线与晶体批次

[[keshri-2024-sebse|SeBSe原始光物理研究]] 的末步9%来自溴路线，[[guven-2024-chalcogen-zbz|后续ZBZ合成]] 的直接碘路线67%及中间体路线70%另列。CCDC 2326001（100 K）与2394816（105(2) K）是不同晶体批次；几何角的原子定义也不同。[[jiang-2020-bn-acridan-preprint|双吖啶体系]] 保留同版SI的合成和单晶证据，正式论文的新增器件另查版本。

## 羰基稠合锁定与空间保护

[[yu-2024-dpqao-lock-shield|DPQAO-M／F]] 经偶联、水解与酰化构建，末步分离收率65.6%／52.3%来自各自产物。[[kim-2022-tbe-phosphor-sensitized|TBE01／02]] 则在B/N发光核外围调节咔唑臂，合成、光物理、敏化配方及寿命分别定位，不把共同的空间隔离概念等同于相同反应路线。

## 供体偶联、ICz位点与位阻硼化

[[wu-2022-donor-dikta-excited-states|DiKTa供体取代]] 的偶联序列、[[song-2024-icz-bncz-rolloff|ICz外接位置]] 的Suzuki连接与 [[yang-2026-bntph-borylation|BNTPh位阻硼化]] 的稠核构建各有独立结构图。[[zhang-2026-mes-iczbn|Mes-ICzBN]] 与 [[kang-2023-tbisicz-color-stability|tBisICz外围修饰]] 分别从硼／氮与全碳／氮体系进入后续光物理，不合并同名ICz片段为同一分子。

## 闭环、外围布局与原始结构证据

[[dos-santos-2023-didikta-carbonyl-fusion|DiDiKTa四重闭环]]、[[yan-2025-spiro-lock-qao|QAO螺锁]] 与 [[wu-2025-dsaf-double-spiro|DSAF双螺芴]] 分别查合成和结构图。[[si-2026-hap-czbn-heptazine|heptazine]] 和 [[si-2026-tczbn-trz|三嗪]] 的模块连接与分离收率各归自己的产物。CIF和checkCIF报告属于结构与精修证据，不作为额外光物理实验计数。

::: wiki-sources
[^1]: [Chandra 等综述，电子页 3，偶联图与图注](../raw/imports/papers/chandra-2025-pd-synthesis-review.pdf#page=3) · [电子页 5，前体与含硼核心后偶联](../raw/imports/papers/chandra-2025-pd-synthesis-review.pdf#page=5) · [电子页 22，Schemes 39–40](../raw/imports/papers/chandra-2025-pd-synthesis-review.pdf#page=22) · [电子页 25，Schemes 44–45](../raw/imports/papers/chandra-2025-pd-synthesis-review.pdf#page=25) · [电子页 28，并环路线](../raw/imports/papers/chandra-2025-pd-synthesis-review.pdf#page=28) · [电子页 32–33，综述与反应分析](../raw/imports/papers/chandra-2025-pd-synthesis-review.pdf#page=32)。
[^2]: [Lee 等，一锅分流，电子页 2–3](../raw/imports/papers/lee-2026-bn-gyr-one-pot.pdf#page=2)。
[^3]: [Chen 等，MRIN-DPCz，电子页 3，Scheme 1](../raw/imports/papers/chen-2026-mrin-dpcz.pdf#page=3) · [电子页 7–8，常规与顶发射](../raw/imports/papers/chen-2026-mrin-dpcz.pdf#page=7)。
:::
