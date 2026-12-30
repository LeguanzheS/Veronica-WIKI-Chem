---
page_id: grouped-validation.md
title: 分子模型的分组留出验证
aliases:
  - 结构簇划分
keywords:
  - 时间盲测
  - 分子指纹与结构相似度
---

# 分子模型的分组留出验证

## 简介

::: wiki-intro
分组留出把具有某种共同来源的样本作为整体分配到训练或测试侧。分组依据应对应实际用途，例如预测未来公开的材料，或预测与已知结构差异较大的分子。[^1]
:::

::: wiki-infobox
- 研究对象：时间盲测[^1]
:::

## 按结构簇留出

MR262 将五个结构簇按约 8∶2 的样本比例划分，限制同簇成员跨越训练和测试边界。复现时需保存每个结构的簇号和划分结果。[^1]

## 按时间留出

分层 RISC 模型以时间留出检验后续材料。新发表的分子仍可能是旧骨架的近邻，因此时间划分可以再按与训练集的最大相似度分层。[^2]

::: wiki-related
- [[molecular-fingerprint|分子指纹与结构相似度]]
- [[yin-2025-mr262-encoding|MR262 的 SMILES 编码与骨架分组预测]]
- [[risc-2026-temporal-ml-screening|分层机器学习预测 RISC 与时间盲测]]
:::

::: wiki-sources
[^1]: MR262 的 SMILES 编码与骨架分组预测，[原文电子页 5，骨架簇与留出方法](../raw/imports/papers/yin-2025-mr262-encoding.pdf#page=5)。
[^2]: 分层机器学习预测 RISC 与时间盲测，[原件电子页 13，§4 Conclusion，时间盲测与虚拟筛选](../raw/imports/papers/risc-2026-temporal-ml-screening.pdf#page=13)。
:::
