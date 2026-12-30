---
page_id: mr-research-lab.md
title: 分子结构、论文证据与实验条件对照指南
aliases:
  - 分子研究导航
  - 分子审核中心
keywords:
  - 分子身份
  - 结构检索
  - 原图核验
  - 数据对照
---

# 分子结构、论文证据与实验条件对照指南

## 简介

::: wiki-intro
从分子出发查原图、核对测量条件，再比较结构相近的材料。下文用 DABNA 和 ν-DABNA 说明怎样辨认结构与区分器件测量口径。[^1][^2]
:::

::: wiki-infobox
- 研究对象：分子、材料与器件
- 结构入口：分子研究目录
- 数据入口：条件对照
- 审核入口：审核中心
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 论文与结构证据 | [分子研究目录](/molecules?lab=profile) |
| 测量条件 | [条件对照](/molecules?lab=compare) |
| 身份核对 | [身份候选](/molecules?lab=review) |
| 论文与结构证据 | [DABNA-1 研究页](/molecules?lab=profile&mid=LIB-A501B12F12E27B46) |
| 论文与结构证据 | [DABNA-2](/molecules?lab=profile&mid=LIB-5512FEB79E823C50) |
| 结构对照 | [查阅结构关系](/molecules?lab=relations) |
| 相似分子 | [检索相似分子、相同骨架或子结构](/molecules?lab=structure&mid=LIB-A501B12F12E27B46) |
| 光谱对照 | [叠加光谱](/molecules?lab=spectra) |
| 测量条件 | [该器件的 LT95 对照](/molecules?lab=compare&q=23PCX%20%CE%BD-DABNA&metric=LT95) |
| 论文与结构证据 | [ν-DABNA 研究页](/molecules?lab=profile&mid=LIB-825A000A545C13BC) |

## 从 DABNA-1 查到结构证据

在 [[hatakeyama-2016|DABNA 原始论文]] 的 Scheme 1 中先看两个终产物的取代位置，再到 DABNA-1 研究页 核对分子图。与 DABNA-2 对照时，外围新增部分可从结构式直接判断。取代变化对效率的影响需要再看配方与测量条件。[^1]

- 查阅结构关系 可回到原图与论文，并排查两种材料的记录。
- 检索相似分子、相同骨架或子结构 可提出候选。相似度本身不能确认分子身份。
- 叠加光谱 可对照采样峰与谱形，各条曲线独立归一化，原始点和原始信号单位可导出。

## 为什么同一个器件会有两个 LT95

[[zhang-2022-pcx|23PCX 敏化的 ν-DABNA 器件]] 在初始亮度 1,000 cd/m² 下恒流实测 LT95 约为 15 h，按指数 1.7 折算至初始亮度 100 cd/m² 时约为 750 h。后一个值来自外推，不能算作另一次独立实测。[^2]

打开 该器件的 LT95 对照，核对材料、掺量、寿命终点与初始亮度。再到 ν-DABNA 研究页 阅读同名材料的论文语境。原文只写了名称、缺少足够结构证据时，保留各自原始编号。

## 如何保留审核记录

身份候选 保留独立的来源条目与目标结构。意见中宜注明原文图号、所在页、关键取代位置与电荷差异。浏览器内的审核意见可以导出、重新导入。原有结构与测量记录保持原审核状态。

::: wiki-related
- [[dabna|DABNA-1 与 DABNA-2]]
- [[vdabna-research-map|ν-DABNA 在不同主体、敏化体系中的对照]]
- [[oled-stability|器件运行寿命与降解]]
- [[research-discovery|研究问题导读]]
- [[mr-synthesis-atlas|跨文献知识页与问题专题地图]]
:::

::: wiki-sources
[^1]: Hatakeyama 等（2016），[电子页 3，Scheme 1 与 Table 1](../raw/imports/papers/hatakeyama-2016.pdf#page=3)。
[^2]: Zhang 等（2022），[电子页 7，Table 2、敏化配方与寿命外推](../raw/imports/papers/zhang-2022-pcx.pdf#page=7)。
:::
