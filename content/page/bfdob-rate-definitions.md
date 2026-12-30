---
page_id: bfdob-rate-definitions.md
title: bfDOB-BN 的两组 RISC 速率为何相差一个数量级以上？
aliases:
  - bfDOB-BN1 与 bfDOB-BN2 的器件对照
keywords:
  - bfDOB-BN1
  - bfDOB-BN2
  - 延迟发光寿命
  - k_RISC
  - PLQY
  - 最大 EQE
---

# bfDOB-BN 的两组 RISC 速率为何相差一个数量级以上？

## 简介

::: wiki-intro
同一组分子在薄膜动力学和单通道理论模型中保持相同快慢顺序，绝对值和倍率却不同。
:::

::: wiki-infobox
- 研究对象：bfDOB-BN1 与 bfDOB-BN2
- 对照范围：动力学、理论、直接
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [bfDOB-BN1](/molecules/FIG-9B956F52D9348EBB) |
| 分子与性质 | [bfDOB-BN2](/molecules/FIG-CBDCEB3981242375) |

## bfDOB-BN1 和 bfDOB-BN2 的配对数据

论文见[[lee-2026-bfdob-bn-hybrid-ct|bfDOB-BN1 与 bfDOB-BN2]]，结构可分别查看bfDOB-BN1和bfDOB-BN2。[^1]

光物理膜为 1 wt% 单主体 3-CzPB，器件为 1 wt% 发射体、3-CzPB 与 mCBP 按 7∶3 混合、发光层厚 25 nm。理论值取计算的 T₁ → S₁ 通道。

| 条件 | 指标 | bfDOB-BN1 | bfDOB-BN2 | 来源 |
|---|---|---:|---:|---|
| 动力学 | 延迟发光寿命（μs） | 5.84 | 2.28 | [^2] |
| 动力学 | k_RISC（s⁻¹） | 500000 | 2100000 | [^2] |
| 动力学 | PLQY（%） | 99 | 99 | [^2] |
| 理论 | k_RISC（s⁻¹） | 10170 | 65510 | [^3] |
| 直接 | 最大 EQE（%） | 32.8 | 37.5 | [^4] |
| 直接 | EL 半峰全宽（nm） | 23 | 27 | [^4] |

比较苯并呋喃稠合程度时，BN2 与 BN1 的薄膜推导速率比为 4.2，理论 T₁ → S₁ 通道比约 6.44。薄膜推导假设三重态非辐射速率为零。两种薄膜的 PLQY 都为 99%，器件却同时出现效率提高和展宽。

## 寿命缩短能说明速率提高多少

para-O-BN／para-S-BN 在 98∶2 二元膜中也呈现模型速率增大且延迟寿命缩短的次序，但主客体和模型不同。对照数据见[[nie-2026-para-chalcogen-bn|para-O-BN 与 para-S-BN]]。[^5]

## 证据边界

要检验差距是否来自遗漏的激发态通道，应在同一动力学定义下逐步加入其他态，并重新拟合温度依赖。不能把理论值与薄膜推导值当成两次重复测量。

::: wiki-sources
[^1]: bfDOB-BN1 与 bfDOB-BN2，[正文电子页 3，Figure 1，三分子完整结构系列对照](../raw/imports/papers/lee-2026-bfdob-bn-hybrid-ct.pdf#page=3)。
[^2]: bfDOB-BN1 与 bfDOB-BN2，[正文电子页 7，Table 1，甲苯溶液 PL、CV及1 wt%薄膜参数](../raw/imports/papers/lee-2026-bfdob-bn-hybrid-ct.pdf#page=7)。
[^3]: bfDOB-BN1 与 bfDOB-BN2，[补充资料电子页 44，Table S1，优化激发态计算、SOC矩阵元与通道速率](../raw/imports/papers/lee-2026-bfdob-bn-hybrid-ct-si.pdf#page=44)。
[^4]: bfDOB-BN1 与 bfDOB-BN2，[正文电子页 8，Table 2，EL、CIE、指定电流密度EQE与相对滚降](../raw/imports/papers/lee-2026-bfdob-bn-hybrid-ct.pdf#page=8)。
[^5]: para-O-BN 与 para-S-BN，[正文电子页 6，Table 1 按脚注的甲苯、二元膜、三元膜与光物理量](../raw/imports/papers/nie-2026-para-chalcogen-bn.pdf#page=6)。
:::
