---
page_id: chen-2026-bnml-structure-aware.md
kind: entry
title: BNML 的结构特征模型与七个合成验证样品
description: BNML 的结构特征模型与七个合成验证样品
aliases:
- 10.1016/j.cclet.2025.111967
keywords:
- MR-TADF
- 机器学习
- 分子指纹
legacy_kind: paper
---

# BNML 的结构特征模型与七个合成验证样品


Chen 等整合 415 个已报道化合物，利用分子描述符、MACCS 和 FP2 预测发射峰、FWHM 和 PLQY。方法段描述训练测试为 8:2，并使用随机种子。[^split]

## 回归与实验验证
结论报告三项目标的 R² 分别为 0.98、0.96、0.50。15 个新设计中有七个实际合成并测试，作者按该文的判定范围给出 FWHM 和 PLQY 七例命中，发射峰六例命中。应分别读取容许误差内命中、连续回归误差与合成验证覆盖。可和 [[yin-2025-mr262-encoding|按骨架簇留出的 MR262]] 比较。[^results]

## 来源信息

[^split]: [原件电子页 3，训练测试与特征设置](/moegirl-demo/raw-assets/papers/chen-2026-bnml-structure-aware.pdf#page=3)。
[^results]: [原件电子页 7，结论，数据集与独立实验样品](/moegirl-demo/raw-assets/papers/chen-2026-bnml-structure-aware.pdf#page=7)。
