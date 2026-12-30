---
page_id: solid-state-multiscale-electric-field-modelling.md
title: 固态多尺度环境、构象系综与外电场激发态建模
aliases:
  - QM/MM、QM/EFP 与外场下的固态多重共振动力学
  - 主客体构象加权与电场方向依赖速率计算
keywords:
  - QM/MM
  - QM/EFP
  - 外电场
  - 构象分布
  - TSBACz
  - BNDIP
  - pSFIAc
---

# 固态多尺度环境、构象系综与外电场激发态建模

## 简介

::: wiki-intro
真空孤立单分子优化忽略了有机发光层中的主体静电极化、空间扭转限域、主客体界面相对取向分布以及工作偏压下的局域强电场。固态多尺度计算（QM/MM、QM/EFP）与外场微扰模拟专门用于弥合气相速率与薄膜器件动力学之间的断层。[^1][^2][^3][^4]
:::

::: wiki-infobox
- 环境自由度：外电场矢量方向（±X）、QM/EFP 显式主体极化、QM/MM 聚集／掺杂扭转受限、供受体多构象对
- 审计要点：电场同时改变 k_RISC／k_ISC／k_r、界面单构型排名反转需构象加权、同数据双预印本去重
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [TSBACz（外场固态计算模型）](/molecules/WIKI-45126A65EB4BAA574DB0) |
| 分子与性质 | [BNDIP（QM/MM 模型）](/molecules/WIKI-A4F88373376E67D6B31B) |
| 分子与性质 | [BNIP-tBuCz（QM/MM 模型）](/molecules/WIKI-FA9D5FA00D1B93E9F931) |

## 外电场矢量不对称性与主体多尺度极化

[[lin-tsbacz-field-preprint|Lin 等的 SSRN 预印本]]将跃迁偶极矩沿 X 轴放置，在 ±0.0006 原子单位外电场下计算多重共振分子 TSBACz 的固态速率：零场 k_RISC 为 1.61 × 10³ s⁻¹，沿 +X 和 −X 施场后分别升至 1.83 × 10⁶ 与 1.70 × 10⁴ s⁻¹，呈现强烈的矢量方向不对称；但 +X 场下正向 k_ISC 也同步由 1.77 × 10⁶ 暴增至 4.77 × 10⁹ s⁻¹ 且辐射速率下降，说明宏观无规或部分取向薄膜在外加电压下的净发光响应必须对取向分布和竞争通道同时积分。在显式主体环境建模方面，[[dubinets-psfiac-multiscale|Dubinets 等对吲哚并咔唑深蓝系列 pSFIAc 的多尺度筛选]]采用 QM/EFP 处理 NaNaP-A 与 α,β-ADN 主体极化（可对照[[meng-2022-psfiac|Meng 等的 α,β-ADN 实测器件]]），筛出 R2 位苯基化的 pSFIAc1_1 等提高荧光速率候选。[^1][^5][^2][^6]

| 研究体系与建模方法 | 引入的固态／外场变量 | 关键计算现象与数值 | 证据复用与去重边界 | 来源 |
|---|---|---|---|---|
| TSBACz（外场固态速率，预印本） | 0 与 ±0.0006 a.u. 定向外场 | k_RISC：1.61×10³ → 1.83×10⁶（+X）／1.70×10⁴ s⁻¹（−X） | +X 下 k_ISC 亦升至 4.77×10⁹ s⁻¹；宏观膜须做取向平均 | [^1][^5] |
| pSFIAc 衍生物（QM/EFP 多尺度） | NaNaP-A 与 α,β-ADN 主体环境 | R2 位苯基化提升预测辐射速率，低激发态能量波动小 | 母体器件寿命不可直接外推给未合成设计候选 | [^2][^6] |
| BNIP-tBuCz 对 BNDIP（QM/MM + TVCF） | DMIC-TRZ 掺杂限域与 4 种界面构型 | ΔE_ST 相近（0.19 对 0.18 eV）但 k_RISC 差约 8.4 倍 | Zhang 稿与 Fang 稿第 26 页表 1、2 数值一致，只计一次 | [^3][^7][^8] |
| Metz 学位论文（DFT/MRCI 激子耦合） | DBA-BTICz 与 ν-DABNA 多构象组合 | 供体与受体侧各存在两个稳定构象，传能耦合依赖构象配对 | 收录论文与[[dba-bticz-nudabna-coupling|已发表期刊版]]为同一研究 | [^4][^9] |

## 界面构型排位翻转、构象加权与双预印本去重

当模拟从单分子进入主客体或敏化剂–终端双分子能量转移时，单一局部极小构型往往产生误导：[[zhang-bndip-fusion-preprint|Zhang 等的 SSRN 4906081 稿]]与[[fang-preprint-carbazole-fusion|Fang 等的 SSRN 5175279 稿]]用 QM/MM + TVCF 考察 DMIC-TRZ 中的 BNIP-tBuCz 与 BNDIP（实测背景见[[yang-2023-bndip|BNDIP 实验研究]]），发现在第 2 种界面构型下 BNIP-tBuCz 单重态转移更快，而在第 4 种界面构型下反而是 BNDIP 更快；且两份不同署名与题名的 SSRN 稿件在第 26 页表 1、2 给出完全相同的速率数值，统计计算数据集时只能计作一次。[[metz-eet-thesis|Metz 的博士学位论文]]在研究 DBA-BTICz 向 ν-DABNA 传能时同样证实供受体各自存在双构象，必须注明构象玻尔兹曼权重或分子动力学抽样规则，不能将不同构象对的耦合值当作重复测量。[^3][^7][^8][^4]

::: wiki-related
- [[lin-tsbacz-field-preprint|TSBACz 的外场方向与固态激发态速率计算]]
- [[dubinets-psfiac-multiscale|pSFIAc 深蓝衍生物的多尺度筛选]]
- [[zhang-bndip-fusion-preprint|BNIP-tBuCz 与 BNDIP 的稠合效应及界面模型]]
- [[fang-preprint-carbazole-fusion|BNIP-tBuCz 与 BNDIP 的稠合位置和固态动力学计算]]
- [[metz-eet-thesis|Metz 学位论文｜激子耦合计算该选哪一种构象]]
- [[dba-bticz-nudabna-coupling|DBA-BTICz 向 ν-DABNA 传能的构象依赖]]
:::

::: wiki-sources
[^1]: TSBACz 的外场方向与固态激发态速率计算，[电子页 5，0.0006 a.u. 外电场强度与坐标设置](../raw/imports/papers/lin-tsbacz-field-preprint.pdf#page=5)。
[^2]: pSFIAc 深蓝衍生物的多尺度筛选，[电子页 5，R2 位点苯基取代与候选分子筛选](../raw/imports/papers/dubinets-psfiac-multiscale.pdf#page=5)。
[^3]: BNIP-tBuCz 与 BNDIP 的稠合效应及界面模型，[电子页 26，表 1、2：QM/MM 计算能隙与 8.4 倍 k_RISC 差异](../raw/imports/papers/zhang-bndip-fusion-preprint.pdf#page=26)。
[^4]: Metz 学位论文，[电子页 70，供受体双构象组合与激子耦合总结](../raw/imports/papers/metz-eet-thesis.pdf#page=70)。
[^5]: TSBACz 的外场方向与固态激发态速率计算，[电子页 26，表 1：零场与 ±X 场下的固态计算速率](../raw/imports/papers/lin-tsbacz-field-preprint.pdf#page=26)。
[^6]: pSFIAc 深蓝衍生物的多尺度筛选，[电子页 9，NaNaP-A 与 α,β-ADN 主体环境 QM/EFP 分析](../raw/imports/papers/dubinets-psfiac-multiscale.pdf#page=9)。
[^7]: BNIP-tBuCz 与 BNDIP 的稠合效应及界面模型，[电子页 27，表 3：四种主客体界面构型下的传能速率反转](../raw/imports/papers/zhang-bndip-fusion-preprint.pdf#page=27)。
[^8]: BNIP-tBuCz 与 BNDIP 的稠合位置和固态动力学计算，[电子页 12，DMIC-TRZ 掺杂环境传能讨论与结论](../raw/imports/papers/fang-preprint-carbazole-fusion.pdf#page=12)。
[^9]: Metz 学位论文，[电子页 185，收录期刊论文出处声明](../raw/imports/papers/metz-eet-thesis.pdf#page=185)。
:::
