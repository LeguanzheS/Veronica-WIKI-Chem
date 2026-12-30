---
page_id: shizu-2024-rate-prediction.md
title: MR-TADF 的总 RISC 速率预测与硫硒对照
aliases:
  - Katsuyuki Shizu 2024
  - BNOO
  - BNSS
  - BNSeSe
  - BNCOCO
keywords:
  - RISC
  - 自旋轨道耦合
  - 激发态布居
  - 双杂化泛函
  - 硒
---

# MR-TADF 的总 RISC 速率预测与硫硒对照

## 简介

::: wiki-intro
Shizu 与 Kaji 将计算所得的各态跃迁速率代入布居动力学方程，估计速率达到平衡后的总 RISC 速率与各发光分量。BNOO、BNSS 和 BNSeSe 的计算总 RISC 速率依次为 9.2 × 10³、2.5 × 10⁵ 和 1.5 × 10⁶ s⁻¹。Table 1 以括号列出 Hu 等报道的实验估计，依次为 4.3 × 10⁴、1.9 × 10⁵ 和 2.0 × 10⁶ s⁻¹。[^1]
:::

::: wiki-infobox
- DOI：10.1038/s41467-024-49069-4[^2]
- 原文篇幅：11 页（PDF）[^2]
:::

## 为什么要分开记录速率

对于 BNSeSe，T₂→S₁ 单步计算速率是 1.8 × 10⁹ s⁻¹，经 T₂ 路径对总 RISC 的贡献为 1.4 × 10⁶ s⁻¹。后一数值包含 T₂ 布居的影响。对于纯计算筛选中的 BNPoPo，布居法给出 5.6 × 10⁷ s⁻¹ 的总 RISC 速率，同时估计 T₁ 磷光分量为 0.28。原文说明其此前基于瞬态 PL 曲线的简化公式以三重态不发生辐射或非辐射衰减为前提。[^1][^3]

与 [[shizu-2022|DABNA-1 的激发态动力学计算]] 连读，可从 DABNA-1 的 T₁→T₂→S₁ 路径过渡到取代物系列中各条路径对总速率的贡献。[[hu-2022-bnsese-preprint|Hu 等的预印本条目]]提供 BNSeSe 的薄膜估计和器件结果，文献关系指向同项研究的正式发表版。[^4]

{{records:riscpaths}}

## 预印本与正式版

[Research Square 第一版](https://doi.org/10.21203/rs.3.rs-3387334/v1) 的[正式发表声明](../raw/imports/papers/shizu-2024-rate-prediction-research-square-v1.pdf#page=1) 指向本文 [期刊 DOI](https://doi.org/10.1038/s41467-024-49069-4)。合并数据时仅计一次，具体数值以本文所引版本和页码为准。

::: wiki-sources
[^1]: Katsuyuki Shizu 与 Hironori Kaji，*Nature Communications* 15（2024），4723。[DOI](https://doi.org/10.1038/s41467-024-49069-4) · [电子页 3，Table 1](../raw/imports/papers/shizu-2024-rate-prediction.pdf#page=3) · [本地预印本题录](../raw/imports/papers/shizu-2024-rate-prediction-research-square-v1.pdf#page=1)。
[^2]: [原文电子页 1](../raw/imports/papers/shizu-2024-rate-prediction.pdf#page=1) · [DOI](https://doi.org/10.1038/s41467-024-49069-4)
[^3]: 同文，[电子页 4，多态路径与计算方法](../raw/imports/papers/shizu-2024-rate-prediction.pdf#page=4) · [电子页 9，基于瞬态 PL 的速率公式及前提](../raw/imports/papers/shizu-2024-rate-prediction.pdf#page=9)。
[^4]: 同文，[电子页 9，参考文献 10 与 14](../raw/imports/papers/shizu-2024-rate-prediction.pdf#page=9)。
:::
