---
page_id: mes-icz-working-width.md
title: 同样的磷光敏化比例，哪种 ICz 稠合方向兼顾高亮和窄谱？
aliases:
  - Mes-b-ICzBN 与 Mes-c-ICzBN 的器件对照
keywords:
  - Mes-b-ICzBN
  - Mes-c-ICzBN
  - 最大 EQE
  - EL 半峰全宽
---

# 同样的磷光敏化比例，哪种 ICz 稠合方向兼顾高亮和窄谱？

## 简介

::: wiki-intro
Mes-b-ICzBN 在三档掺量都更窄，Mes-c-ICzBN 却在三档工作亮度读数中都更高效。
:::

::: wiki-infobox
- 研究对象：Mes-b-ICzBN 与 Mes-c-ICzBN
- 对照范围：1%、3%、5%
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [Mes-b-ICzBN](/molecules/FIG-F49A6B33FD16A045) |
| 分子与性质 | [Mes-c-ICzBN](/molecules/FIG-E66BF2376DF149BC) |

## Mes-b-ICzBN 和 Mes-c-ICzBN 的配对数据

论文见[[zhang-2026-mes-iczbn|Mes-b-ICzBN 与 Mes-c-ICzBN]]，结构可分别查看Mes-b-ICzBN和Mes-c-ICzBN。[^1]

底发射器件采用 mCBP、30 wt% Ir(ppy)₃ 和不同质量分数终端，发光层厚 20 nm。工作亮度为 1,000 cd/m²。

| 条件 | 指标 | Mes-b-ICzBN | Mes-c-ICzBN | 来源 |
|---|---|---:|---:|---|
| 1% | 最大 EQE（%） | 26.1 | 27.1 | [^2] |
| 1% | 1,000 cd/m² 时 EQE（%） | 13.1 | 17.3 | [^2] |
| 1% | EL 半峰全宽（nm） | 26 | 29 | [^2] |
| 3% | 最大 EQE（%） | 30.4 | 30.6 | [^2] |
| 3% | 1,000 cd/m² 时 EQE（%） | 10.7 | 17.8 | [^2] |
| 3% | EL 半峰全宽（nm） | 26 | 27 | [^2] |
| 5% | 最大 EQE（%） | 33.3 | 27.3 | [^2] |
| 5% | 1,000 cd/m² 时 EQE（%） | 10.8 | 13.4 | [^2] |
| 5% | EL 半峰全宽（nm） | 26 | 27 | [^2] |

这对侧翼异构体保留同一单硼母核，改变 ICz 五元环的连接方向。3 wt% 时峰值 EQE 仅差 0.2 个百分点，到 1,000 cd/m² 差距增至 7.1 个百分点。5 wt% 时 b 型峰值领先 6.0 个百分点，到工作亮度却落后 2.6 个百分点。

## 峰值相近时再查工作效率

双硼红光体系的 1 wt% 敏化组也只差 0.2 个百分点峰值 EQE，工作亮度下差距为 2.9 个百分点，且两者同宽。对照数据见[[wang-2025-phbczbn-red|BCzBN 与 PhBCzBN]]。[^3]

## 证据边界

若把本系列带宽上限定为 27 nm，3 wt% 的 c 型是值得复测的候选。需要确认工作亮度处的实际光谱和峰位漂移，不能假设表列谱宽在所有亮度下不变。

::: wiki-sources
[^1]: Mes-b-ICzBN 与 Mes-c-ICzBN，[正文电子页 3，Figure 1，This work区域Mes-b-ICzBN和Mes-c-ICzBN完整实验结构](../raw/imports/papers/zhang-2026-mes-iczbn.pdf#page=3)。
[^2]: Mes-b-ICzBN 与 Mes-c-ICzBN，[正文电子页 8，Table 2，Ir(ppy)₃ 敏化底发射器件](../raw/imports/papers/zhang-2026-mes-iczbn.pdf#page=8)。
[^3]: BCzBN 与 PhBCzBN，[正文电子页 7，Table 2，1 wt% 末端器件和滚降正文](../raw/imports/papers/wang-2025-phbczbn-red.pdf#page=7)。
:::
