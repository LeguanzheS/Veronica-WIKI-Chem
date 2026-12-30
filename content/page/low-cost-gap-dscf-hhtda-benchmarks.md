---
page_id: low-cost-gap-dscf-hhtda-benchmarks.md
title: 单三重态能隙的低成本量化基准与反转能隙描述符
aliases:
  - ΔSCF／hh-TDA／双杂化能隙计算基准
  - MR-TADF 与 INVEST 低成本电子相关近似
keywords:
  - ΔSCF
  - hh-TDA
  - TD-B2PLYP
  - STEOM-DLPNO-CCSD
  - INVEST
  - ΔE_ST
---

# 单三重态能隙的低成本量化基准与反转能隙描述符

## 简介

::: wiki-intro
标准线性响应 TD-DFT（常规杂化泛函）因缺乏双激发电子相关贡献，往往严重高估多重共振骨架的单三重态能隙 ΔE_ST，甚至无法重现负能隙（INVEST）次序。围绕如何在低于 SCS-CC2／EOM-CCSD 成本下可靠批量预测能隙，近期基准工作系统评估了粒子–粒子／空穴–空穴 hh-TDA、双杂化泛函、ΔSCF+TDDFT 混合协议以及跃迁密度矩阵描述符。[^1][^2][^3][^4]
:::

::: wiki-infobox
- 代表方法：hh-TDA／B3LYP、TD-B2PLYP、STEOM-DLPNO-CCSD、ΔSCF(S₁)−TDDFT(T₁)、跃迁密度矩阵描述符
- 基准陷阱：垂直吸收／绝热／低温光谱起始点定义混用、溶液中微聚集体拉低实测能隙、线性拟合集与验证集重叠
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [OQAO（hh-TDA 聚集模型）](/molecules/WIKI-3BBD0E2685B4691F91A6) |
| 分子与性质 | [DABNA-1（hh-TDA 基准样本）](/molecules/WIKI-D6A9C39B434F95159A5E) |

## 四类低成本能隙协议的误差统计与聚集体修正

在[[hall-2022-correlation|Hall 等 SCS-CC2 基准]]与[[hall-mr-modelling-thesis|Hall 博士论文]]区分给受体与短程电荷转移建模边界的基础上，多篇研究尝试降低多重共振计算成本：[[woon-2022-hhtda|Woon 等的 hh-TDA 基准]]在所测 MR-TADF 样本集上报告 hh-TDA／B3LYP 对 ΔE_ST 的平均绝对误差（MAE）为 0.04 eV（调参 LC-*ωPBEh 为 0.06 eV）；针对孤立 OQAO 计算值（0.25–0.26 eV）与实验偏差 0.11 eV 的反常，作者从单晶提取边对边二聚体与滑移 π 堆叠模型，算得能隙分别降至 0.10 和 0.13 eV，提示溶液实测能隙可能混入小聚集体贡献。[[sanyam-2023-benchmark|Sanyam 等对比波函数法 STEOM-DLPNO-CCSD 与双杂化 TD-B2PLYP]]，两者在所选样本集上对 ΔE_ST 的平均绝对偏差均约为 0.06 eV。[[jin-2026-dscf-tddft-gap|Jin 与 Wang 则用 ΔSCF 计算 S₁ 垂直吸收能、TDDFT 计算 T₁ 垂直吸收能]]，在 20 个训练集加 35 个附加验证分子（共 55 个分子）上展示原始差值与线性校正结果。[^5][^2][^6][^3][^1][^7]

| 基准研究与方法协议 | 样本规模与对象 | 报告的 ΔE_ST 统计误差或特征 | 核查与复用边界 | 来源 |
|---|---|---|---|---|
| Woon 等：hh-TDA／B3LYP（及聚集模型） | MR-TADF 基准集；OQAO 单晶二聚体 | MR 集 MAE = 0.04 eV；OQAO 单体 0.26 → 二聚体 0.10／0.13 eV | 给受体 TADF 样本排序不同，不可跨类套用 | [^2][^6] |
| Sanyam 等：TD-B2PLYP 对 STEOM-DLPNO-CCSD | MR-TADF 激发态样本集 | 两种方法 ΔE_ST MAD 均约 0.06 eV | 须分开读取 S₁、T₁ 绝对激发能与差值误差 | [^3] |
| Jin 与 Wang：ΔSCF(S₁) − TDDFT(T₁) | 20 分子评估 + 35 分子附加验证 | 区分垂直吸收、垂直发射与绝热三种定义及线性校正 | 须逐条核查实验参照是室温／77 K 荧光还是磷光 | [^1][^7] |
| Hall 博士论文 | 给受体型、羰基 DiKTa 与无受体 DiICz | 对比泛函在 D-A 与 MR 体系的迁移性及超荧光路径 | 论文中与期刊重合章节只计一次独立研究 | [^5][^8] |
| Badawy & Escudero（v2）+ Bräse 社论 | 氮杂三角烯、Uthrene／Zethrene 等 INVEST 候选 | 跃迁密度矩阵描述符对比 SCS-CC2 负能隙及 HT 自旋转换 | TDA-DFT 趋势描述符与理论社论线索不可登记为实验负能隙 | [^4][^9] |

## 反转单三重态能隙（INVEST）筛选与实验参照口径

面向 S₁ 低于 T₁ 的反转能隙候选（氮杂三角烯、非交替烃及双三角烯扩展骨架），[[badawy-invest-descriptor-v2|Badawy 与 Escudero 的 ChemRxiv v2 稿]]利用跃迁密度矩阵构建低成本筛选描述符，对比 TDA-DFT 趋势与 SCS-CC2 负能隙并另算含 Herzberg–Teller 项的自旋转换速率（本地对照稿 1424 为同题研究，只计一次）；[[brase-2025-mr-invest-editorial|Bräse 等的专题客座社论]]亦列举 Uthrene 与 Zethrene 类双三角烯理论设计。归档此类工作时必须把“单重态–三重态能级反转的计算预测”、“自旋转换动力学”与“低温／变温实验光谱证实”严格拆成三项独立证据。[^4][^9]

::: wiki-related
- [[jin-2026-dscf-tddft-gap|用 ΔSCF 与 TDDFT 组合估计 MR-TADF 单三重态能隙]]
- [[woon-2022-hhtda|hh-TDA 的能隙基准与 OQAO 聚集体计算]]
- [[sanyam-2023-benchmark|MR-TADF 激发态的低成本计算基准]]
- [[hall-mr-modelling-thesis|Hall 博士论文：从激发态计算到无受体多重共振骨架]]
- [[badawy-invest-descriptor-v2|INVEST 染料的反转能隙筛选与自旋转换]]
- [[brase-2025-mr-invest-editorial|MR-TADF 与反转单三重态能隙专题导读]]
- [[hall-2022-correlation|SCS-CC2 等电子相关方法对 MR-TADF 能隙的基准]]
:::

::: wiki-sources
[^1]: 用 ΔSCF 与 TDDFT 组合估计 MR-TADF 单三重态能隙，[电子页 1，摘要：三种能隙定义与 20 分子测试集](../raw/imports/papers/jin-2026-dscf-tddft-gap.pdf#page=1)。
[^2]: hh-TDA 的能隙基准与 OQAO 聚集体计算，[电子页 7，Fig. 3a 对应正文：B3LYP 与 LC-*ωPBEh 平均绝对误差](../raw/imports/papers/woon-2022-hhtda.pdf#page=7)。
[^3]: MR-TADF 激发态的低成本计算基准，[电子页 1，摘要：STEOM-DLPNO-CCSD 与 TD-B2PLYP 的 0.06 eV 平均绝对偏差](../raw/imports/papers/sanyam-2023-benchmark.pdf#page=1)。
[^4]: INVEST 染料的反转能隙筛选与自旋转换，[电子页 1，摘要：跃迁密度矩阵描述符、SCS-CC2 对照与自旋转换](../raw/imports/papers/badawy-invest-descriptor-v2.pdf#page=1)。
[^5]: Hall 博士论文，[电子页 225，多重共振体系激发态建模专章](../raw/imports/papers/hall-mr-modelling-thesis.pdf#page=225)。
[^6]: hh-TDA 的能隙基准与 OQAO 聚集体计算，[电子页 11，Fig. 6 与 Table 4：OQAO 单体及两种单晶二聚体能隙](../raw/imports/papers/woon-2022-hhtda.pdf#page=11)。
[^7]: 用 ΔSCF 与 TDDFT 组合估计 MR-TADF 单三重态能隙，[电子页 8，Fig. 5 与 Table I：55 分子对照与线性校正讨论](../raw/imports/papers/jin-2026-dscf-tddft-gap.pdf#page=8)。
[^8]: Hall 博士论文，[电子页 286，全文总结：羰基／无受体骨架与计算方法适用边界](../raw/imports/papers/hall-mr-modelling-thesis.pdf#page=286)。
[^9]: MR-TADF 与反转单三重态能隙专题导读，[电子页 2，双三角烯 Uthrene 与 Zethrene 类扩展理论设计](../raw/imports/papers/brase-2025-mr-invest-editorial.pdf#page=2)。
:::
