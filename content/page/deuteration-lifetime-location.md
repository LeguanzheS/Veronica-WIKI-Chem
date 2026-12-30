---
page_id: deuteration-lifetime-location.md
title: 氘代位置与寿命增益能否对应到降解路径？
aliases:
  - MR-TADF 氘代与器件寿命
keywords:
  - MR-TADF
  - 氘代
  - LT80
  - 化学降解
  - 同位素效应
---

# 氘代位置与寿命增益能否对应到降解路径？

## 简介

::: wiki-intro
用论文内部配对比较氘代器件寿命，提出区分振动损耗与化学降解的实验。
:::

::: wiki-infobox
- 研究对象：氘代发光材料
- 对照内容：取代位置、寿命与降解通道
:::

## 先看各论文内部的同条件差值

[[wang-2024-deuterated-dbf|Wang 等]]在相同的 mCBP／7.5 wt% 5TCzBN／1 wt% 终端寿命架构下，比较分步氘代的化合物 1–3。初始 1,000 cd/m² 的实测 LT80 依次为 3.4、5.7、24.3 h。末组相对首组约为 7.15 倍。另一项报告的 97.1 h 使用不同主体和传输层，不能算作同架构氘代差值。[^1]

[[quan-2025-deuterated-odabna|Quan 等]]在二元器件中比较 ω′-DABNA 与 ω′-DABNA-D。两者从 1,000 cd/m² 起测的 LT80 为 188 与 321 h，氘代组约为未氘代组的 1.71 倍。加入 Ir(ppy)₃ 后，两组改为从 5,000 cd/m² 起测，LT80 为 236 与 394 h，约为 1.67 倍。论文另给出按亮度外推的 1,000 cd/m² 数值，不能与直接实测值混为一组。[^2]

两篇都报告了氘代组的寿命优势，但分子骨架、氘代位置和器件配方不同。上述倍数仅用于各自论文内部比较，不能按 7.15 与 1.71 的差别给氘代位置排普适优先级。

## 待验证的机制问题

位置选择带来的寿命增益，是否与该位置参与的主导化学降解反应有关？[[jhun-2025-degradation|Jhun 等]]在另一组 MR-TADF 分子上用氧化电解、产物分析与氘代同位素效应支持自由基阳离子路径，提供一种可检验的竞争解释。器件寿命还可能受激发态振动损耗、载流子平衡和主体退化影响，现有两组器件数据不能把这些因素分开。[^3]

优先在同一母体骨架上制备不同位置、相近氘代比例的样品，用相同批次的发光层和完整器件测 LT80，记录初始亮度、电流密度、EQE 与电压漂移。同步测光稳定性、氧化电解产物以及老化前后的质谱。若最能提升器件寿命的氘代位置，同时显著抑制预先指定的降解产物，且独立批次复现，支持该反应参与限寿。若寿命变化只随器件电流或主体选择而变，应先检验器件层级的解释。

相关：[[sensitizer-aging-dose|敏化剂与老化剂量]] · [[research-discovery|研究专题目录]]。

## 氘代的薄膜收益能解释老化差异吗？

[[quan-pab-deuteration|PAB 和 PAB-d]] 提供了另一种寿命终点。在 1 wt% SiTrzCz2 器件、初始 1000 cd/m² 下，LT50 从 5.8 h 增至 10.2 h，约为原来的 1.76 倍。这个倍数接近前述 ω′-DABNA 的 LT80 倍数，但衰减终点不同，不能据此认定两者的降解路径一致。见第 6 页老化测试[^4]。

同文的 PPF 薄膜数据[^5] 来自 3 wt% 掺杂，PLQY 从 87% 提高到 95%。要检验减少非辐射损失能否解释 LT50 增益，应先在寿命器件的主体与浓度下复测薄膜动力学。若此时 PLQY 差异消失而老化差异保留，就应优先检查电荷作用和降解产物。

::: wiki-sources
[^1]: [Wang 2024，电子页 9，寿命配方](../raw/imports/papers/wang-2024-deuterated-dbf.pdf#page=9) · [电子页 11，Table 3](../raw/imports/papers/wang-2024-deuterated-dbf.pdf#page=11)。
[^2]: [Quan 2025，电子页 7，Fig. 5 与 Table 2](../raw/imports/papers/quan-2025-deuterated-odabna.pdf#page=7) · [电子页 8，Fig. 6 与外推说明](../raw/imports/papers/quan-2025-deuterated-odabna.pdf#page=8)。
[^3]: [Jhun 2025，电子页 8，同位素效应和反应路径](../raw/imports/papers/jhun-2025-degradation.pdf#page=8)。
[^4]: 氘代 PAB 的薄膜量子产率、敏化效率和老化寿命，[第 6 页老化测试](../raw/imports/papers/quan-pab-deuteration.pdf#page=6)，电子页 6。
[^5]: 氘代 PAB 的薄膜量子产率、敏化效率和老化寿命，[PPF 薄膜数据](../raw/imports/papers/quan-pab-deuteration.pdf#page=4)，电子页 4。
:::
