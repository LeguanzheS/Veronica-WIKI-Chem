---
page_id: shizu-2024-rate-prediction.md
title: MR-TADF 的总 RISC 速率预测与硫硒对照
kind: entry
description: 用激发态布居计算多条 RISC 路径，并与 Hu 等报道的薄膜实验比较。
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
legacy_kind: paper
---

# MR-TADF 的总 RISC 速率预测与硫硒对照


Shizu 与 Kaji 将计算所得的各态跃迁速率代入布居动力学方程，估计速率达到平衡后的总 RISC 速率与各发光分量。BNOO、BNSS 和 BNSeSe 的计算总 RISC 速率依次为 9.2 × 10³、2.5 × 10⁵ 和 1.5 × 10⁶ s⁻¹。Table 1 以括号列出 Hu 等报道的实验估计，依次为 4.3 × 10⁴、1.9 × 10⁵ 和 2.0 × 10⁶ s⁻¹。[^rates]

## 为什么要分开记录速率

对于 BNSeSe，T₂→S₁ 单步计算速率是 1.8 × 10⁹ s⁻¹，经 T₂ 路径对总 RISC 的贡献为 1.4 × 10⁶ s⁻¹。后一数值包含 T₂ 布居的影响。对于纯计算筛选中的 BNPoPo，布居法给出 5.6 × 10⁷ s⁻¹ 的总 RISC 速率，同时估计 T₁ 磷光分量为 0.28。原文说明其此前基于瞬态 PL 曲线的简化公式以三重态不发生辐射或非辐射衰减为前提。[^rates][^model]

与 [[shizu-2022|DABNA-1 的激发态动力学计算]] 连读，可从 DABNA-1 的 T₁→T₂→S₁ 路径过渡到取代物系列中各条路径对总速率的贡献。[[hu-2022-bnsese-preprint|Hu 等的预印本条目]]提供 BNSeSe 的薄膜估计和器件结果，文献关系指向同项研究的正式发表版。[^refs]

{{records:riscpaths}}

## 来源信息

[^rates]: Katsuyuki Shizu 与 Hironori Kaji，*Nature Communications* 15（2024），4723。[DOI](https://doi.org/10.1038/s41467-024-49069-4) · [电子页 3，Table 1](/moegirl-demo/raw-assets/papers/shizu-2024-rate-prediction.pdf#page=3) · [本地预印本题录](literature.html?id=f9cb9b59574b1ded1848)。
[^model]: 同文，[电子页 4，多态路径与计算方法](/moegirl-demo/raw-assets/papers/shizu-2024-rate-prediction.pdf#page=4) · [电子页 9，基于瞬态 PL 的速率公式及前提](/moegirl-demo/raw-assets/papers/shizu-2024-rate-prediction.pdf#page=9)。
[^refs]: 同文，[电子页 9，参考文献 10 与 14](/moegirl-demo/raw-assets/papers/shizu-2024-rate-prediction.pdf#page=9)。
