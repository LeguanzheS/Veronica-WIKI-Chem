---
page_id: thapa-stoned-parents.md
title: Thapa 等 · STONED 虚拟筛选的母体校准
aliases:
  - Kritam Thapa
  - A High Throughput Virtual Screening Approach for Identifying Thermally Activated Delayed Fluorescence-Based Emitters
keywords:
  - STONED
  - DABNA-1
  - DOBNA
  - TDDFT
---

# Thapa 等 · STONED 虚拟筛选的母体校准

## 简介

::: wiki-intro
研究从 20 个母体出发随机改变结构，再用结构规则和 TDDFT 逐步筛选。[^1]
:::

::: wiki-infobox
- 作者：Kritam Thapa[^2]
- 原文篇幅：30 页（PDF）[^2]
:::

## 母体的计算偏差

表 II 中 DOBNA、3Cz-DiKTa、DABNA-1 的垂直 TDDFT 能隙依次为 0.58、0.30、0.55 eV，实验参照为 0.18、0.11、0.20 eV。表中发射波长来自线性拟合。[^3]

## 筛选阈值的风险

三者计算值分别高出 0.40、0.19、0.35 eV。若在母体阶段设统一硬阈值，值得检查各骨架的漏选率。表中优先使用甲苯数据，也包含其他溶剂和薄膜。[^3] 可按 [[kunze-delta-uks-35|温度配对方法]] 分层，并查看 [[zhao-xsf-tda-35|DABNA-1 单点敏感性复算]]。

## 跨文献研究问题

以下专题包含待验证的研究假设，不能视为本文已经证明的结论：

- [[gap-reference-sensitivity|换一组实验参照，能隙预测的优胜者会变吗？]]

::: wiki-sources
[^1]: [电子页 1，母体与随机变异](../raw/imports/papers/thapa-stoned-parents.pdf#page=1)。
[^2]: [出版或预印本记录](https://arxiv.org/abs/2505.10127v1) · [原文首页](../raw/imports/papers/thapa-stoned-parents.pdf#page=1)
[^3]: [电子页 18，补充表 II 母体计算和实验参照](../raw/imports/papers/thapa-stoned-parents.pdf#page=18)。
:::
