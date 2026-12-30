---
page_id: dot-shift-timegate.md
title: 水分散发光点的红移和延迟寿命能预测成像效果吗？
aliases:
  - 发光点的波长与门控
keywords:
  - QAO
  - DiKTa
  - 细胞成像
  - 延迟采集
---

# 水分散发光点的红移和延迟寿命能预测成像效果吗？

## 简介

::: wiki-intro
把发射峰变化拆到每个加工步骤，再单独判断延迟信号和背景分离的证据。
:::

::: wiki-infobox
- 研究对象：QAO 聚合物点与 DiKTa 有机点
- 对照内容：发射峰、延迟寿命和采集窗口
:::

## 红移发生在哪一步

[[hu-2025-qao-polymer-dots-imaging|Hu 等]]给出了可逐步追踪的 QAO 光谱。QAO-NB 在甲苯中为 462 nm，半峰宽 26 nm。1 wt% QAO 共聚物在甲苯中为 467／33 nm，制为水分散聚合物点后为 471／34 nm。总共展宽 8 nm，其中 7 nm 在形成共聚物时已经出现。水相颗粒的 QAO 含量提高到 9% 后，半峰宽达到 50 nm，PLQY 从 0.20 降到 0.12。[^1][^2][^3]

[[si-2025-red-dikta-imaging|Si 等]]的两种红光分子提供了另一组参照。下表中 mCP 膜为 5 wt% 旋涂样品，作为独立光谱对照。[^4][^5]

| 材料 | 甲苯 PL | mCP 膜 PL | 水分散点 PL | 水分散点延迟寿命 |
|---|---:|---:|---:|---:|
| PhDPA-DiKTa | 592 nm | 617 nm | 618 nm | 203.9 μs |
| MeODPA-DiKTa | 633 nm | 655 nm | 663 nm | 131.6 μs |

从甲苯到发光点，两者分别红移 26 和 30 nm。以膜为参照，差值缩小到 1 和 8 nm。参照介质对结论影响很大，单凭红移不能区分溶剂、局部堆积和颗粒配方的贡献。

## 时间门控还缺哪组对照

1 wt% QAO 聚合物点在空气中的水分散体系具有 455 μs 延迟寿命，论文演示了延迟 100 μs 采集以分离背景。两项研究都展示了 HeLa 细胞成像，但仅凭三个寿命值无法排列信噪比。比较时需匹配摄取量、激发剂量和积分时间，校正不同波段探测效率，并测空白细胞的时间衰减。[^6][^5]

相关记录见[[bioimaging-evidence|成像与纳米颗粒证据]]。

::: wiki-sources
[^1]: QAO 多重共振聚合物点的窄带细胞成像，[原文电子页 4，Table 1 的 QAO-NB 光谱](../raw/imports/papers/hu-2025-qao-polymer-dots-imaging.pdf#page=4)。
[^2]: QAO 多重共振聚合物点的窄带细胞成像，[原文电子页 5，Table 2 共聚物对照](../raw/imports/papers/hu-2025-qao-polymer-dots-imaging.pdf#page=5)。
[^3]: QAO 多重共振聚合物点的窄带细胞成像，[原文电子页 6，Table 3 聚合物点浓度系列](../raw/imports/papers/hu-2025-qao-polymer-dots-imaging.pdf#page=6)。
[^4]: PhDPA-DiKTa／MeODPA-DiKTa 的红光与成像，Changfeng Si、William L. Primrose 等，*Advanced Optical Materials* 13（2025），2402576 · [DOI](https://doi.org/10.1002/adom.202402576) · [电子页 5，Table 1，甲苯和旋涂膜](../raw/imports/papers/si-2025-red-dikta-imaging.pdf#page=5)。
[^5]: PhDPA-DiKTa／MeODPA-DiKTa 的红光与成像，[电子页 8，有机点与细胞成像结果](../raw/imports/papers/si-2025-red-dikta-imaging.pdf#page=8)。
[^6]: QAO 多重共振聚合物点的窄带细胞成像，[原文电子页 7–8，延迟采集与 HeLa 成像](../raw/imports/papers/hu-2025-qao-polymer-dots-imaging.pdf#page=8)。
:::
