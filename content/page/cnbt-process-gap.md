---
page_id: cnbt-process-gap.md
title: 薄膜 RISC 提高五倍，蒸镀和溶液器件的高亮收益一样吗？
aliases:
  - DtCzBN-CNBT1 与 DtCzBN-CNBT2 的器件对照
keywords:
  - DtCzBN-CNBT1
  - DtCzBN-CNBT2
  - k_RISC
  - 延迟发光寿命
  - 最大 EQE
---

# 薄膜 RISC 提高五倍，蒸镀和溶液器件的高亮收益一样吗？

## 简介

::: wiki-intro
外挂给体稠合位置改变后，两个加工路线都观察到效率增加，但高亮端的增量相差 8 个百分点。
:::

::: wiki-infobox
- 研究对象：DtCzBN-CNBT1 与 DtCzBN-CNBT2
- 对照范围：薄膜、溶液法、蒸镀
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [DtCzBN-CNBT1](/molecules/LIB-73BAF1AF1F477C3C) |
| 分子与性质 | [DtCzBN-CNBT2](/molecules/LIB-43CC695AC046FA58) |

## DtCzBN-CNBT1 和 DtCzBN-CNBT2 的配对数据

论文见[[chen-2024-dtczbn-cnbt|DtCzBN-CNBT1 与 DtCzBN-CNBT2]]，结构可分别查看DtCzBN-CNBT1和DtCzBN-CNBT2。[^1]

PhCzBCz 主体中均掺 15 wt% 发射体。光物理膜用 379 nm 激发，器件为无额外敏化客体的涂膜和蒸镀两组。

| 条件 | 指标 | DtCzBN-CNBT1 | DtCzBN-CNBT2 | 来源 |
|---|---|---:|---:|---|
| 薄膜 | k_RISC（s⁻¹） | 2.0 × 10⁴ | 10.6 × 10⁴ | [^2] |
| 薄膜 | 延迟发光寿命（μs） | 75.5 | 15.3 | [^2] |
| 溶液法 | 最大 EQE（%） | 22.4 | 24.4 | [^3] |
| 溶液法 | 1,000 cd/m² 时 EQE（%） | 4.8 | 5.6 | [^3] |
| 蒸镀 | 最大 EQE（%） | 37.1 | 40.2 | [^3] |
| 蒸镀 | 1,000 cd/m² 时 EQE（%） | 11.9 | 20.7 | [^3] |

两种分子共享 DtCzBN 核和氰基苯连接，含硫给体稠合位置不同。薄膜模型 k_RISC 提高 5.3 倍，加权延迟寿命缩短到约五分之一。1,000 cd/m² 下，溶液法的 EQE 提高 0.8 个百分点，蒸镀法提高 8.8 个百分点。

## 从薄膜速率到器件峰值

bfDOB-BN1 和 BN2 的薄膜推导速率也相差 4.2 倍，两者器件峰值却只有 32.8% 和 37.5%。峰值增幅无法直接按速率倍数换算。对照数据见[[lee-2026-bfdob-bn-hybrid-ct|bfDOB-BN1 与 bfDOB-BN2]]。[^4][^5]

## 证据边界

涂膜与蒸镀的发光层厚度分别为 25 与 20 nm。要分离工艺作用，可在两种方法中都制备这两档厚度，并重测对应薄膜动力学。

::: wiki-sources
[^1]: DtCzBN-CNBT1 与 DtCzBN-CNBT2，[正文电子页 2，Figure 1](../raw/imports/papers/chen-2024-dtczbn-cnbt.pdf#page=2)。
[^2]: DtCzBN-CNBT1 与 DtCzBN-CNBT2，[正文电子页 6，Table 1，甲苯、15 wt% PhCzBCz 膜、DMF 电化学，见逐列脚注](../raw/imports/papers/chen-2024-dtczbn-cnbt.pdf#page=6)。
[^3]: DtCzBN-CNBT1 与 DtCzBN-CNBT2，[正文电子页 7，Table 2，两化合物各有 15 wt% 真空沉积和溶液法器件](../raw/imports/papers/chen-2024-dtczbn-cnbt.pdf#page=7)。
[^4]: bfDOB-BN1 与 bfDOB-BN2，[正文电子页 7，Table 1，甲苯溶液 PL、CV及1 wt%薄膜参数](../raw/imports/papers/lee-2026-bfdob-bn-hybrid-ct.pdf#page=7)。
[^5]: bfDOB-BN1 与 bfDOB-BN2，[正文电子页 8，Table 2，EL、CIE、指定电流密度EQE与相对滚降](../raw/imports/papers/lee-2026-bfdob-bn-hybrid-ct.pdf#page=8)。
:::
