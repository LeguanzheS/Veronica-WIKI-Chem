---
page_id: carbazole-load-optimum.md
title: 双 BN 溶液加工器件，峰值效率最好的浓度还能保住工作亮度吗？
aliases:
  - BN-27Cz-BN 与 BN-36Cz-BN 的器件对照
keywords:
  - BN-27Cz-BN
  - BN-36Cz-BN
  - 最大 EQE
---

# 双 BN 溶液加工器件，峰值效率最好的浓度还能保住工作亮度吗？

## 简介

::: wiki-intro
对两种中央咔唑连接方式，峰值筛选都偏向 5 wt%，但在 1,000 cd/m² 下更稀的样品占优。
:::

::: wiki-infobox
- 研究对象：BN-27Cz-BN 与 BN-36Cz-BN
- 对照范围：1%、3%、5%、10%
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [BN-27Cz-BN](/molecules/LIB-43739B2406FC78F6) |
| 分子与性质 | [BN-36Cz-BN](/molecules/LIB-D3C7256D8414E3F7) |

## BN-27Cz-BN 和 BN-36Cz-BN 的配对数据

论文见[[wang-2023-bn-cz-bn|BN-27Cz-BN 与 BN-36Cz-BN]]，结构可分别查看BN-27Cz-BN和BN-36Cz-BN。[^1]

对照采用 DMIC-TRZ 主体和溶液加工工艺，浓度按发射体质量分数记录。工作亮度统一为 1,000 cd/m²。

| 条件 | 指标 | BN-27Cz-BN | BN-36Cz-BN | 来源 |
|---|---|---:|---:|---|
| 1% | 最大 EQE（%） | 11.1 | 15.0 | [^2] |
| 1% | 1,000 cd/m² 时 EQE（%） | 4.4 | 7.5 | [^2] |
| 3% | 最大 EQE（%） | 14.3 | 22.6 | [^2] |
| 3% | 1,000 cd/m² 时 EQE（%） | 3.8 | 6.2 | [^2] |
| 5% | 最大 EQE（%） | 20.9 | 27.1 | [^2] |
| 5% | 1,000 cd/m² 时 EQE（%） | 3.3 | 2.9 | [^2] |
| 10% | 最大 EQE（%） | 15.9 | 20.2 | [^2] |
| 10% | 1,000 cd/m² 时 EQE（%） | 2.2 | 4.1 | [^2] |

在列出的四档中，BN-27Cz-BN 和 BN-36Cz-BN 的峰值最佳点都在 5 wt%。若把掺量降至 1 wt%，前者在工作亮度的 EQE 从 3.3% 升至 4.4%，后者从 2.9% 升至 7.5%。浓度变化对后者的高亮表现影响更大。

## 敏化膜在最低掺量时最优吗

磷光敏化的 Mes-c-ICzBN 在 1、3、5 wt% 的高亮 EQE 为 17.3%、17.8%、13.4%，并未随掺量单调下降。对照数据见[[zhang-2026-mes-iczbn|Mes-b-ICzBN 与 Mes-c-ICzBN]]。[^3]

## 证据边界

两个系列分别采用溶液加工和磷光敏化，不能共用最优浓度。可在 1–5 wt% 间加密采点，保留成膜厚度和粗糙度，检验形貌贡献。

::: wiki-sources
[^1]: BN-27Cz-BN 与 BN-36Cz-BN，[正文电子页 2，Scheme 1, This work: BN-36Cz-BN and BN-27Cz-BN](../raw/imports/papers/wang-2023-bn-cz-bn.pdf#page=2)。
[^2]: BN-27Cz-BN 与 BN-36Cz-BN，[正文电子页 5，Fig. 3、Table 2，溶液加工五个浓度](../raw/imports/papers/wang-2023-bn-cz-bn.pdf#page=5)。
[^3]: Mes-b-ICzBN 与 Mes-c-ICzBN，[正文电子页 8，Table 2，Ir(ppy)₃ 敏化底发射器件](../raw/imports/papers/zhang-2026-mes-iczbn.pdf#page=8)。
:::
