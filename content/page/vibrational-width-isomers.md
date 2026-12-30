---
page_id: vibrational-width-isomers.md
title: 结构弛豫较小的异构体，为什么反而发射更宽？
aliases:
  - 位移与振动频率的谱宽判据
keywords:
  - 扭转振动
  - 重组能
  - 结构弛豫
  - 半峰全宽
---

# 结构弛豫较小的异构体，为什么反而发射更宽？

## 简介

::: wiki-intro
将总位移拆到键和振动模式上，检验按几何变化大小筛选窄带材料时容易错过什么。
:::

::: wiki-infobox
- 研究对象：DB-BN 连接异构体与 B/O 掺杂骨架
- 对照内容：几何位移、重组能分解和实测谱宽
:::

## 用三个位置异构体检验直觉

[[song-2026-db-bn-relaxation|Song 等]]比较邻、间、对位连接的 DB-BN。甲苯中，邻位和对位异构体的半峰全宽都为 21 nm。间位异构体的构型位移较小，光谱反而更宽。作者的振动分析将这个差别与扭转频率联系起来。只按激发前后的总位移排序，会在这组三个候选中误判最窄的一组。[^1][^2]

## 把同一取代基放到不同位置

[[cai-2023-substitution-reorganization|Cai 等]]在 B/O 掺杂分子上计算键长变化对重组能的贡献。对 2a、2b、2d，C1–C2 和 C4–C5 都是重要贡献键，但引入苯基后 2b 收窄、2d 展宽。作者从取代位点的前线轨道成键性质讨论相反的响应。键编号仅适用于这组骨架。[^3]

[[li-2023-bn-position-emission|Li 等]]研究中央芳环 B/N 的相对连接，在所选模型中将部分差异归于高频伸缩振动。这项计算与 DB-BN 的扭转分析对应不同的模式和材料。跨骨架迁移时，需要重新辨认主导模式。[^4]

## 一个可复核的筛选顺序

先在同一溶剂、温度和浓度下比较实测[[半峰全宽|半峰全宽]]，波长相差较大时另列能量宽度。再以一致的计算方案分别列出构型位移、各模式频率及重组能贡献。最后检查删去某一类模式后，计算谱形能否保持实验排序。这样才能区分“位移幅度小”和“造成展宽的模式贡献小”这两种解释。

::: wiki-sources
[^1]: DB-BN 位置异构体的结构松弛与振动频率，[原件电子页 4，Table 1 与光物性](../raw/imports/papers/song-2026-db-bn-relaxation.pdf#page=4)。
[^2]: DB-BN 位置异构体的结构松弛与振动频率，[原件电子页 9，Conclusion，振动机理与器件说明](../raw/imports/papers/song-2026-db-bn-relaxation.pdf#page=9)。
[^3]: B/O 发光体取代位置对键振动与重组能的影响，[原件电子页 9，§4 Conclusion，键长与重组能分析](../raw/imports/papers/cai-2023-substitution-reorganization.pdf#page=9)。
[^4]: B/N 数量和相对位置对重组能及发光颜色的影响，[原文电子页 7，Figure 6 / Conclusions](../raw/imports/papers/li-2023-bn-position-emission.pdf#page=7)。
:::
