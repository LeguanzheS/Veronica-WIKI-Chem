---
page_id: phpxz-lifetime-controls.md
kind: entry
title: 相近效率下，PhPXZ-tCzBN 的寿命差从何而来？
description: 用三组同文对照检验终端客体、空穴传输层和铱敏化剂浓度对折算寿命的影响。
aliases:
- PhPXZ-tCzBN 寿命对照
- 绿光超荧光稳定性
keywords:
- PhPXZ-tCzBN
- Ir(ppy)3
- 4DBFHPB
- LT95
- 发光区
legacy_kind: topic
---

# 相近效率下，PhPXZ-tCzBN 的寿命差从何而来？


[[research-discovery|研究专题]] · [[oled-stability|器件稳定性]] · [[eqe-ranking-lifetime|效率与寿命排序]]

三项研究都涉及 PhPXZ-tCzBN 和 Ir(ppy)₃。最值得检验的问题是，**发光区在器件中的位置，是否会改变终端分子与寿命之间的关系？** 现有数据能说明效率接近的器件仍有很大的寿命差异，但还不能把差异全部归给分子本身或某一个界面。

## 只在同一篇论文内部做除法

各行均按从左到右的顺序比较。LT95 为亮度衰减至初始值 95% 所需时间，三篇均按 n = 1.75 折算至初始亮度 1,000 cd/m²。表中倍数以右侧寿命除以左侧寿命。[^n][^k][^m]

|改变的因素|对照顺序|峰值 EQE|1,000 cd/m² EQE|折算 LT95 / h|寿命比|
|---|---|---|---|---|---:|
|终端客体|MesPXZ → PhPXZ|27.6% → 27.6%|25.5% → 25.7%|59 → 3,002|50.9|
|空穴传输层|TDBFSBF1 → 4DBFHPB|27.0% → 28.1%|25.0% → 26.1%|5.6 → 627|112.0|
|Ir(ppy)₃ 含量|10 → 20 wt%|23.1% → 23.8%|21.4% → 22.5%|1,568 → 4,491|2.86|

三个倍数的分母和器件不同，不能据此断定更换传输层普遍比调整分子更有效。每一行都提供了一个具体的实验对照。

## 三组对照分别排除了什么

**终端客体。** [[nemma-2025-rpxz-tczbn|Nemma 等]] 固定 4DBFHPB、20 wt% Ir(ppy)₃ 和 5 wt% 终端客体。两种器件的峰值相同，工作亮度下也仅差 0.2 个百分点。仅按效率筛选会漏掉寿命差异。[^ns][^n]

**空穴传输层。** [[kori-2025-phpxz-htl-interface|Kori 等]] 固定 3 wt% PhPXZ-tCzBN。两组实测初始亮度分别为 7,646 和 8,110 cd/m²。论文用局部掺杂研究复合区，需注意该实验来自直接磷光对照，不能直接当成超荧光器件的空间分布实测。[^k][^zone]

**敏化剂浓度。** [[meguro-phpxz-ir-lifetime|Meguro 等]] 的 B2 和 C1 都含 5 wt% PhPXZ-tCzBN。另一个看似可用的 A2 → B2 同时改变了终端客体比例，故不纳入上表。作者借助红荧烯探测层，提出高比例 Ir(ppy)₃ 时发光区从中部向电子传输层一侧延伸。[^m][^probe]

## 还缺哪一组实验

可以固定主体、发光层厚度和 5 wt% PhPXZ-tCzBN，将两种空穴传输层与 10、20 wt% Ir(ppy)₃ 交叉组合。对四组记录同初始亮度下的实测 LT95，同时用配对的探测层器件定位发光区。若增加敏化剂只在一种传输层下带来明显寿命增益，就要进一步检验界面与配方之间的相互作用。若两种传输层下增益接近，且发光区位置不变，则应转向材料本身的退化证据。该实验尚待验证。

## 来源与计算边界

[^ns]: [Nemma 等，发光层配方与层序](/moegirl-demo/raw-assets/papers/nemma-2025-rpxz-tczbn.pdf#page=4)。
[^n]: [Nemma 等，表 2 与寿命折算](/moegirl-demo/raw-assets/papers/nemma-2025-rpxz-tczbn.pdf#page=5)。
[^k]: [Kori 等，表 3 与图 3](/moegirl-demo/raw-assets/papers/kori-2025-phpxz-htl-interface.pdf#page=6)及[超荧光配方](/moegirl-demo/raw-assets/papers/kori-2025-phpxz-htl-interface.pdf#page=4)。
[^zone]: [Kori 等，图 2 局部掺杂对照](/moegirl-demo/raw-assets/papers/kori-2025-phpxz-htl-interface.pdf#page=5)。
[^m]: [Meguro 等，表 2、脚注 g 与浓度说明](/moegirl-demo/raw-assets/papers/meguro-phpxz-ir-lifetime.pdf#page=5)。
[^probe]: [Meguro 等，图 5 与探测层结果讨论](/moegirl-demo/raw-assets/papers/meguro-phpxz-ir-lifetime.pdf#page=8)。
