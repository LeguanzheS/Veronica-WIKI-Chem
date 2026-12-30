---
page_id: li-2024-sogcn-mr220-manuscript.md
kind: entry
title: SOGCN 与 MR220 的性质预测及设计分子验证
description: 整理 220 分子训练集、37 个新样本和 DtCzB-Boz 实验验证的证据边界。
aliases:
- SOGCN
- MR220
- DtCzB-Boz
keywords:
- MR-TADF
- 图卷积网络
- ΔEST
- FWHM
- 模型验证
legacy_kind: paper
---

# SOGCN 与 MR220 的性质预测及设计分子验证


Li 等的作者手稿构建 220 个已报道 MR-TADF 分子的 MR220 数据集，用图卷积网络 SOGCN 预测单三重态能隙 ΔE_ST 和光谱半峰宽 FWHM。摘要报告另考察 37 个新样本，并合成设计分子 DtCzB-Boz；该分子的器件发光峰为 508 nm，半峰宽为 27 nm。模型对新样本的准确性应按原文的实验值、理论参照值和数据集划分分别核验。[^abstract]

## 验证证据如何读

原文摘要报告两项 MAE 为 0.037 eV 与 12 nm，但其参照混合实验与计算数值。论文还给出所选理论方法计算 ΔE_ST 相对实验的 MAE 为 0.051 eV。两种误差的评估对象不同，不能当成同一留出集的并列分数。[^abstract][^conclusion]

与 [[yin-2025-mr262-encoding|MR262 结构簇留出]]及[[ml-extrapolation-validation|模型外推验证方法]]并读时，应核对训练分子、重复结构、实验介质、计算标签和设计分子是否出现在任何训练或调参阶段。DtCzB-Boz 的合成提供了一个实际设计结果；一例分子的符合程度不足以概括整个候选空间的外推误差。

## 版本信息

本页依据本地 25 页作者手稿。封面标出正式版的 ScienceDirect 入口；手稿与正式版的表格及页码应分别核对。[^version]

## 来源信息

[^abstract]: [原件电子页 1，摘要](/moegirl-demo/raw-assets/papers/li-2024-sogcn-mr220-manuscript.pdf#page=1)。
[^conclusion]: [原件电子页 18，结论与计算参照](/moegirl-demo/raw-assets/papers/li-2024-sogcn-mr220-manuscript.pdf#page=18)。
[^version]: [原件电子页 1，正式版链接及手稿声明](/moegirl-demo/raw-assets/papers/li-2024-sogcn-mr220-manuscript.pdf#page=1)。
