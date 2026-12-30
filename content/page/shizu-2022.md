---
page_id: shizu-2022.md
title: DABNA-1 的激发态动力学计算
aliases:
  - Shizu 2022
  - Shizu & Kaji
  - Comprehensive understanding of multiple resonance thermally activated delayed fluorescence
  - 10.1038/s42004-022-00668-6
keywords:
  - MR-TADF
  - DABNA-1
  - EOM-CCSD
  - RISC
  - 内转换
---

# DABNA-1 的激发态动力学计算

## 简介

::: wiki-intro
Shizu 与 Kaji 在 *Communications Chemistry* 建立了 [[dabna|DABNA-1]] 的激发态动力学模型。作者提出的延迟荧光路径为 T₁ 经热活化内转换到 T₂，随后由 T₂ 反向系间窜越到 S₁，并从 S₁ 发出荧光。[^1]
:::

::: wiki-infobox
- DOI：10.1038/s42004-022-00668-6[^2]
- 原文篇幅：6 页（PDF）[^2]
:::

## 原始计算与修正计算

Table 1 中，T₁ 到 T₂ 的能隙从原始计算的 252 meV 修正为 192 meV。对应的 k(T₁→T₂→S₁) 由 1.7 × 10³ s⁻¹ 变为 1.9 × 10⁴ s⁻¹，文中引用的实验估计约为 1.0 × 10⁴ s⁻¹。该修正利用此前计算与实验的能隙差异，原始和修正结果对应两套计算条件。[^3]

## 计算档案

正文 Methods 记录了 TPSSh／TD-TPSSh 几何计算、Gaussian 16 和 Q-Chem 所用的计算步骤。作者在补充材料中提供了自旋轨道耦合计算的 Q-Chem 输入示例，并在正文表示可向作者索取相关数据与生成 Fig. 2 的代码。样例目前链接到正文对应位置，补充材料和运行输出待归档。[^4]

## 同一研究的对照文件

- [2022 年日本应用物理学会秋季会议摘要 22p-B104-7（PDF，1 页，馆藏编号 1164）](../raw/imports/papers/shizu-2022-version-1164.pdf#page=1)

摘要图 1 将整体 RISC 计算值写为 2 × 10⁴ s⁻¹，实验参照为 1 × 10⁴ s⁻¹。该摘要明确引用本研究，保留会议报告的取整精度，不另计一组实验。

::: wiki-related
- [[dabna-risc|EOM-CCSD 与速率模型的使用方式]]
- [[dabna-data#动力学速率|查看计算和实验参照数据]]
:::

::: wiki-sources
[^1]: Shizu 与 Kaji，*Communications Chemistry* 5（2022），53。[DOI](https://doi.org/10.1038/s42004-022-00668-6) · [电子页 2，Fig. 1](../raw/imports/papers/shizu-2022.pdf#page=2) · [电子页 4，Fig. 2 和 Summary](../raw/imports/papers/shizu-2022.pdf#page=4)。
[^2]: [原文电子页 1](../raw/imports/papers/shizu-2022.pdf#page=1) · [DOI](https://doi.org/10.1038/s42004-022-00668-6)
[^3]: 同文，[电子页 3，Table 1](../raw/imports/papers/shizu-2022.pdf#page=3) · [电子页 4，能隙修正段](../raw/imports/papers/shizu-2022.pdf#page=4)。
[^4]: 同文，[电子页 4，Methods](../raw/imports/papers/shizu-2022.pdf#page=4) · [电子页 5，Data availability / Code availability](../raw/imports/papers/shizu-2022.pdf#page=5)。
:::
