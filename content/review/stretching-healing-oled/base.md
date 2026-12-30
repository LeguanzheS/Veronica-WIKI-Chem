---
page_id: stretching-healing-oled.md
kind: entry
title: 薄膜能修复，器件就能耐拉伸吗？
description: 比较发光层修复后再制器件与完整器件循环拉伸，核对峰值效率和最大亮度保持率为何给出相反排名。
aliases:
- 自修复与耐拉伸
- 柔性器件保持率
keywords:
- MR-TADF
- 拉伸
- 自修复
- 聚合物
- OLED
- 亮度保持率
legacy_kind: topic
---

# 薄膜能修复，器件就能耐拉伸吗？


[[research-discovery|研究专题]] · [[eqe-ranking-lifetime|效率排名与寿命]]

**这两篇论文还不能证明薄膜修复率能够预测完整器件的抗拉伸能力。** 其中一篇处理发光薄膜后才制备器件，另一篇让器件直接承受循环形变。两项测试覆盖的失效位置不同。

## 同一处理流程里，换一个指标就会换一个优胜者

[[bian-czbn-self-healing|Bian 等]] 将发光层拉伸至 70% 应变，每轮在 50 °C 下修复 20 分钟，处理后再制备 OLED。以下比较 10 次循环前后制得的器件。[^process][^data]

|发光层|峰值 EQE|EQE 保持率|最大亮度 / cd·m⁻²|亮度保持率|
|---|---:|---:|---:|---:|
|CzBN-C10-P1 + 3 wt% DtBuCz 蓝光|7.73% → 6.11%|79.0%|2,519 → 2,125|84.4%|
|5CzBN-C10-P1 + 0.50 wt% DCJTB 白光|8.92% → 7.43%|83.3%|4,570 → 3,505|76.7%|

按论文给出的保持率，白光配方在峰值 EQE 上领先 4.3 个百分点，蓝光配方在最大亮度上领先 7.7 个百分点。白光器件循环后的绝对最大亮度仍更高。两组主体、客体和颜色均不同，不能把排名变化单独归给染料。另一个常见误读是用 CzBN-C5-P1 的 14.35% 当作这项蓝光循环的起点，实际起点为 C10 配方的 7.73%。[^process][^data]

## 完整器件还多测了哪些环节

[[zhou-dv-qao-polymer|Zhou 等]] 的 oQAOPU20 器件在 20% 应变下经过 150 次拉伸释放，归一化亮度保留 65%。图 5 还单列弯曲测试。这里测的是器件经历形变后的亮度，不能与前表的最大亮度恢复比例排成材料优劣榜。电极和层间接触也可能随形变改变。[^device][^figure]

## 一个能区分失效来源的实验

同一批发光层分三组，分别只加热、拉伸后加热再制器件、制成器件后拉伸并加热。在相同应变和循环数下同步记录薄膜 PLQY、器件漏电流、固定电流密度下的亮度与光谱。若薄膜 PLQY 恢复而第三组漏电升高、亮度下降，应优先检查电极连续性和界面。若第二组和第三组的 PLQY 同时下降，再检查发光层的不可逆损伤。这是待验证的实验设计。

## 来源与计算边界

[^process]: [Bian 等，蓝光配方及拉伸修复流程](/moegirl-demo/raw-assets/papers/bian-czbn-self-healing.pdf#page=13)。
[^data]: [Bian 等，图 7 与循环后的器件数据](/moegirl-demo/raw-assets/papers/bian-czbn-self-healing.pdf#page=14)。保持率按原文引述。
[^device]: [Zhou 等，20% 应变的循环实验](/moegirl-demo/raw-assets/papers/zhou-dv-qao-polymer.pdf#page=10)。
[^figure]: [Zhou 等，图 5 的弯曲与拉伸分组](/moegirl-demo/raw-assets/papers/zhou-dv-qao-polymer.pdf#page=11)。
