---
page_id: molecular-fingerprint.md
title: 分子指纹与结构相似度
aliases:
  - Morgan 指纹
keywords:
  - Tanimoto 相似度
  - 硼氮骨架的连接拓扑
---

# 分子指纹与结构相似度

## 简介

::: wiki-intro
Morgan 指纹按原子周围的局部连接环境编码分子。对二进制指纹，Tanimoto 相似度等于两者共有的置位数除以至少一方置位的位数，结果随指纹参数变化。[^1]
:::

::: wiki-infobox
- 研究对象：Tanimoto 相似度[^1]
:::

## 把相似分子放在同一组

MR262 研究将 Morgan 指纹和理化描述符用于性质预测，并根据相似度形成五个结构簇。整簇留出可以减少近邻结构同时进入训练和测试的机会。[^1][^2]

## 近邻结构的性质跨度

从 DABNA-1 附近生成的候选中，M2 与 M5 的预测 T₁→S₁ 速率分别为 8.97 × 10⁵ 和 3.30 × 10² s⁻¹。结构邻近可以帮助寻找对照，速率仍需独立核实。[^3][^4]

::: wiki-related
- [[bn-topology|硼氮骨架的连接拓扑]]
- [[yin-2025-mr262-encoding|MR262 的 SMILES 编码与骨架分组预测]]
- [[cai-2024-mr-ml|以 DABNA-1 为起点的机器学习筛选与速率预测]]
:::

::: wiki-sources
[^1]: MR262 的 SMILES 编码与骨架分组预测，[原文电子页 4，§2.2 数据集](../raw/imports/papers/yin-2025-mr262-encoding.pdf#page=4)。
[^2]: MR262 的 SMILES 编码与骨架分组预测，[原文电子页 5，骨架簇与留出方法](../raw/imports/papers/yin-2025-mr262-encoding.pdf#page=5)。
[^3]: 以 DABNA-1 为起点的机器学习筛选与速率预测，[电子页 3，分子变换与训练样本](../raw/imports/papers/cai-2024-mr-ml.pdf#page=3)。
[^4]: 以 DABNA-1 为起点的机器学习筛选与速率预测，[电子页 7，Table 1，带宽及计算跃迁速率](../raw/imports/papers/cai-2024-mr-ml.pdf#page=7)。
:::
