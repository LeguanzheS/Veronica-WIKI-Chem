---
page_id: dabna.md
title: DABNA-1 与 DABNA-2
kind: entry
aliases:
- DABNA
- DABNA-1
- DABNA-2
keywords:
- MR-TADF
- 硼氮骨架
- 窄带蓝光
- mCBP
description: 两种硼氮多重共振发射体及其在薄膜和 OLED 中的表现。
legacy_kind: material
---

# DABNA-1 与 DABNA-2


DABNA-1 和 DABNA-2 是一对硼氮多重共振蓝光发射体，共有刚性硼氮共轭骨架。DABNA-2 在母体上引入二苯胺基和额外的苯基，结构与合成路线见原论文 Scheme 1。[^structure]

## 光谱和器件差别

在同一论文的 1 wt% mCBP 条件下，由 DABNA-1 换成 DABNA-2 后，薄膜 PL 峰值从 460 nm 移至 469 nm，器件 EL 峰值从 459 nm 移至 467 nm。两种器件的 EL 半峰全宽均为 28 nm。色坐标随分子改变，由 (0.13, 0.09) 移至 (0.12, 0.13)。[^spectra]

## DABNA-1 的发光机制

针对 DABNA-1 的后续 [[dabna-risc|速率建模]] 将 T₂ 纳入反向系间窜越路径。该模型以 DABNA-1 作为研究对象，材料之间的器件差异可结合 [[dabna-data#器件电致发光|原论文的器件数据]] 阅读。[^model]

## 相关条目

- [[hatakeyama-2016|材料与器件原始论文]]
- [[shizu-2022|动力学论文]]

## 来源信息

[^structure]: Hatakeyama 等（2016），[电子页 3／印刷页 2779，Scheme 1](/moegirl-demo/raw-assets/papers/hatakeyama-2016.pdf#page=3)。
[^spectra]: 同文，[电子页 3／印刷页 2779，Table 1](/moegirl-demo/raw-assets/papers/hatakeyama-2016.pdf#page=3) · [电子页 4／印刷页 2780，Fig. 3](/moegirl-demo/raw-assets/papers/hatakeyama-2016.pdf#page=4)。
[^model]: Shizu 与 Kaji（2022），[电子页 3，Table 1](/moegirl-demo/raw-assets/papers/shizu-2022.pdf#page=3) · [电子页 4，Summary](/moegirl-demo/raw-assets/papers/shizu-2022.pdf#page=4)。
