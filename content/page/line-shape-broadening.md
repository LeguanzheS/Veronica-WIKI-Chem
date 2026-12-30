---
page_id: line-shape-broadening.md
title: 模拟发射谱的展宽参数
aliases:
  - 谱线展宽
keywords:
  - 带宽计算
  - 半峰全宽
---

# 模拟发射谱的展宽参数

## 简介

::: wiki-intro
振动跃迁计算可给出一组离散跃迁能和强度。用指定形状和宽度的函数展开每条谱线，再相加得到连续谱，所得带宽同时依赖跃迁分布与展宽设置。[^1]
:::

::: wiki-infobox
- 研究对象：带宽计算[^1]
:::

## 母体校准的限制

DABNA 和 CzBN 两系列按各自母体实验带宽选择不同的展宽设置。跨系列比较氮位替换后的谱宽时，应先检查结论是否随参数改变。[^1]

## 相同方法内的比较

在另一套计算中，DABNA-1、M2 与 M5 的带宽依次为 196、148 和 102 meV。按同一能量单位记录这组结果，可保留模型内部排序，再与独立光谱检验。[^2]

::: wiki-related
- [[半峰全宽|半峰全宽]]
- [[cui-2025-dabna-czbn-p-as|DABNA 与 CzBN 氮位 P／As 替换的理论计算]]
- [[cai-2024-mr-ml|以 DABNA-1 为起点的机器学习筛选与速率预测]]
:::

::: wiki-sources
[^1]: DABNA 与 CzBN 氮位 P／As 替换的理论计算，[电子页 7，模拟谱线展宽设置](../raw/imports/papers/cui-2025-dabna-czbn-p-as.pdf#page=7)。
[^2]: 以 DABNA-1 为起点的机器学习筛选与速率预测，[电子页 7，Table 1，带宽及计算跃迁速率](../raw/imports/papers/cai-2024-mr-ml.pdf#page=7)。
:::
