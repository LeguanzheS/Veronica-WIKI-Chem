---
page_id: tbrb-bn3-terminal-choice.md
title: 敏化 TBRb 和 BN3 时，按效率增量与效率倍数会得到相同判断吗？
aliases:
  - 终端敏化收益的两种口径
keywords:
  - 6S
  - TBRb
  - BN3
  - 铜配合物
  - 敏化
---

# 敏化 TBRb 和 BN3 时，按效率增量与效率倍数会得到相同判断吗？

## 简介

::: wiki-intro
同一组敏化实验按百分点和倍数衡量，两个终端之间的差距截然不同。再换到高亮工作点，比较的问题也会改变。
:::

::: wiki-infobox
- 研究对象：TBRb 与 BN3 终端器件
- 对照内容：直接器件基线、敏化增幅与高亮保持率
:::

## 6S 敏化前后分别增加多少

[[zhang-2025-6s-rtp|Zhang 等]]比较 1% 终端配方与相应无 6S 对照。下表取峰值 EQE，增量按相减计算，倍数按相除计算。[^1][^2]

| 终端 | 无 6S | 有 6S | 增量 | 敏化后／对照 |
|---|---:|---:|---:|---:|
| TBRb | 3.7% | 11.3% | 7.6 个百分点 | 3.05 |
| BN3 | 8.2% | 25.6% | 17.4 个百分点 | 3.12 |

BN3 的增量和倍数都更高，但增量相差约 2.29 倍，敏化后与对照的比值却都在 3.1 附近。BN3 的直接器件本身已有较高基线。仅从峰值增量无法求得能量转移效率，两个峰还可能对应不同电流密度。

## 换到高亮度，问题变成保留了多少

[[zhan-2021-cu-sensitization|Zhan 等的铜配合物敏化器件]]中，A1 用 CBP／1 wt% TBRb，峰值与 10,000 cd/m² 的 EQE 分别为 16.6% 和 14.6%。A2 用 mCBP／1 wt% BN3，对应为 26.5% 和 10.5%。按高亮值除以本器件峰值，A1 保留约 88%，A2 保留约 40%。[^3][^4][^5][^6]

这里分母已换成本器件峰值。两种终端的主体也随之改变，不能把保持率差距单独归于分子结构，更不能用这对数字预测 6S 器件的高亮表现。下一步可在统一主体中保留两套无敏化对照，逐一测量相同亮度和电流密度下的 EQE。参见[[oled-rolloff|效率滚降的定义与比较]]。

::: wiki-sources
[^1]: 6S 有机室温磷光及 TBRb／BN3 敏化，[电子页 7，Fig. 5，敏化和终端比例](../raw/imports/papers/zhang-2025-6s-rtp.pdf#page=7)。
[^2]: 6S 有机室温磷光及 TBRb／BN3 敏化，[电子页 8，Table 2，峰值与 100 cd/m² EQE](../raw/imports/papers/zhang-2025-6s-rtp.pdf#page=8)。
[^3]: 铜(I) 配合物敏化的 TBRb 与 BN3 器件，Lisi Zhan 等，*Advanced Functional Materials* 31（2021），2106345 · [DOI](https://doi.org/10.1002/adfm.202106345) · [电子页 3，TBRb／CBP 与铜敏化配方](../raw/imports/papers/zhan-2021-cu-sensitization.pdf#page=3)。
[^4]: 铜(I) 配合物敏化的 TBRb 与 BN3 器件，[电子页 4，Table 1，TBRb 器件与未封装寿命](../raw/imports/papers/zhan-2021-cu-sensitization.pdf#page=4)。
[^5]: 铜(I) 配合物敏化的 TBRb 与 BN3 器件，[电子页 6，BN3／mCBP 的三套配方](../raw/imports/papers/zhan-2021-cu-sensitization.pdf#page=6)。
[^6]: 铜(I) 配合物敏化的 TBRb 与 BN3 器件，[电子页 7，Table 3，BN3 的高亮度读数与未封装寿命](../raw/imports/papers/zhan-2021-cu-sensitization.pdf#page=7)。
:::
