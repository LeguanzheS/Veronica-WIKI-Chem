---
page_id: carbonyl-lock-green.md
title: 从蓝光到绿光，羰基锁定带来的 PL 展宽会等幅传到 EL 吗？
aliases:
  - v-DABNAMe 与 CO-v-DABNAMe 的器件对照
keywords:
  - v-DABNAMe
  - CO-v-DABNAMe
  - PL 半峰全宽
  - PL 峰值
  - PLQY
  - EL 半峰全宽
---

# 从蓝光到绿光，羰基锁定带来的 PL 展宽会等幅传到 EL 吗？

## 简介

::: wiki-intro
这对发射体在相同主体下都红移约 40 nm，薄膜 PL 和直接器件 EL 的宽度增量却相差 5 nm。
:::

::: wiki-infobox
- 研究对象：v-DABNAMe 与 CO-v-DABNAMe
- 对照范围：薄膜、直接、寿命组
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [v-DABNAMe](/molecules/FIG-539C1CAC1705A1CA) |
| 分子与性质 | [CO-v-DABNAMe](/molecules/FIG-281946629350F6C5) |

## v-DABNAMe 和 CO-v-DABNAMe 的配对数据

论文见[[zheng-2026-carbonyl-v-dabna|v-DABNAMe 与 CO-v-DABNAMe]]，结构可分别查看v-DABNAMe和CO-v-DABNAMe。[^1]

二元膜与直接器件均为 1 wt% 发射体掺入 DMIC-TRZ，直接器件发光层厚 30 nm。末行另列初始 1,000 cd/m² 的实测寿命。

| 条件 | 指标 | v-DABNAMe | CO-v-DABNAMe | 来源 |
|---|---|---:|---:|---|
| 薄膜 | PL 半峰全宽（nm） | 20 | 26 | [^2] |
| 薄膜 | PL 峰值（nm） | 475 | 516 | [^2] |
| 薄膜 | PLQY（%） | 92 | 99 | [^2] |
| 直接 | EL 半峰全宽（nm） | 25 | 26 | [^3] |
| 直接 | EL 峰值（nm） | 476 | 516 | [^3] |
| 直接 | 最大 EQE（%） | 27.0 | 35.3 | [^3] |
| 直接 | 1,000 cd/m² 时 EQE（%） | 21.6 | 34.1 | [^3] |
| 寿命组 | LT50（h） | 19 | 80 | [^4] |

引入两个桥连羰基时，下方 N-苯基也换成了 N-Mes。1 wt% DMIC-TRZ 膜的 PL 半峰宽增加 6 nm，直接器件 EL 半峰宽仅增加 1 nm。器件在 1,000 cd/m² 下的 EQE 增加 12.5 个百分点。另制寿命样品的 LT50 从 19 增至 80 h。

## 对照原始 DABNA 系列

DABNA-1／DABNA-2 在 mCBP 膜中半峰宽相差 2 nm，对应 OLED 却同为 28 nm。成膜与器件的带宽差异需要分别验证。对照数据见[[hatakeyama-2016|DABNA-1 与 DABNA-2]]。[^5][^6][^7]

## 证据边界

寿命样品的层序和掺量在主文中没有完整列出。不能把 80 h 与直接器件的最高效率拼成同一条器件记录，也不能只用羰基一个变量解释变化。

::: wiki-sources
[^1]: v-DABNAMe 与 CO-v-DABNAMe，[正文电子页 3，Scheme 1b，This work区域v-DABNAMe与CO-v-DABNAMe完整实验结构](../raw/imports/papers/zheng-2026-carbonyl-v-dabna.pdf#page=3)。
[^2]: v-DABNAMe 与 CO-v-DABNAMe，[正文电子页 7，Results，DMIC-TRZ 薄膜；主文引 Figures S33–S34/Table S5](../raw/imports/papers/zheng-2026-carbonyl-v-dabna.pdf#page=7)。
[^3]: v-DABNAMe 与 CO-v-DABNAMe，[正文电子页 9，Table 2，二元器件及各亮度表注](../raw/imports/papers/zheng-2026-carbonyl-v-dabna.pdf#page=9)。
[^4]: v-DABNAMe 与 CO-v-DABNAMe，[正文电子页 9，Results，另制寿命器件；主文引 Figures S42–S43](../raw/imports/papers/zheng-2026-carbonyl-v-dabna.pdf#page=9)。
[^5]: DABNA-1 与 DABNA-2，[正文电子页 3，Table 1](../raw/imports/papers/hatakeyama-2016.pdf#page=3)。
[^6]: DABNA-1 与 DABNA-2，[正文电子页 4，Fig. 3／正文](../raw/imports/papers/hatakeyama-2016.pdf#page=4)。
[^7]: DABNA-1 与 DABNA-2，[正文电子页 3，器件正文](../raw/imports/papers/hatakeyama-2016.pdf#page=3)。
:::
