---
page_id: time-resolved-ir-stm-probe.md
title: 时间分辨红外与单分子扫描隧道表征
aliases:
  - TR-IR 与 STM/STS 多重共振表征
  - 激发态振动指纹与实空间轨道成像
keywords:
  - DABNA-1
  - TR-IR
  - STM
  - STS
  - 前线轨道
---

# 时间分辨红外与单分子扫描隧道表征

## 简介

::: wiki-intro
紫外–可见瞬态吸收与常规光致发光只能提供宽带电子态包络或综合寿命；结合时间分辨红外光谱（TR-IR）与单分子扫描隧道显微镜／隧道谱（STM／STS），可分别在化学键振动频率域识别 S₁／T₁ 构型弛豫、在实空间直接观测前线轨道的原子级交替局域。[^1][^2]
:::

::: wiki-infobox
- 两类精密表征：纳秒时间分辨红外差谱（溶液激发态键级指纹）、恒高 dI/dV 隧道谱（表面单分子实空间态密度）
- 解读禁区：仪器探测时间窗不等于激发态寿命；表面单分子轨道图不能直接推算薄膜 RISC 速率
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [DABNA-1](/molecules/LIB-A501B12F12E27B46) |

## 时间分辨红外差谱区分单重态与三重态振动指纹

围绕基准分子 DABNA-1，[[shimoda-dabna-trir|Shimoda 等的时间分辨红外研究]]在二氯甲烷溶液中追踪光激发后 50 ns 内的中红外振动差谱：1,232 cm⁻¹ 特征峰同时包含约 7 ns 的快衰减分量与持续到 50 ns 末端的平台信号，作者据此将快分量归属为 S₁ 退激、长存信号归属为 T₁ 态，并用 B3LYP 与 PBE0 计算的激发态红外差谱检验 T₁ 与基态 S₀ 的几何相似性。录库时须严格区分仪器延迟线上限与真实动力学参数：这里的“50 ns”只是实验时间窗口终点，决不能填作 DABNA-1 的三重态或延迟荧光寿命。[^1][^3][^4]

| 表征手段与文献 | 样品环境 | 直接测得的物理量 | 可检验的科学问题与边界 | 来源 |
|---|---|---|---|---|
| 时间分辨红外（Shimoda 等） | DABNA-1 二氯甲烷溶液（0–50 ns 窗） | 1,232 cm⁻¹ 处 ~7 ns 快分量与长存 T₁ 振动差谱 | 检验泛函对 S₁／T₁ 振动频率与构型变化的重现；50 ns 非态寿命 | [^1][^3][^4] |
| 扫描隧道谱（Bae 等） | 表面吸附单分子 DABNA-1（恒高模式） | 微分电导 dI/dV 空间分布图 | 实空间验证 HOMO／LUMO 交替分布；不可直接折算固态薄膜速率 | [^2] |

## 单分子扫描隧道谱的实空间轨道成像与尺度边界

计算化学常以气相 DFT 等值面展示[[multi-resonance-pattern|多重共振效应]]的交替 HOMO／LUMO 分布。[[bae-sts-dabna1|Bae 等的扫描隧道谱实验]]在恒高模式下直接测量单分子 DABNA-1 的微分电导 dI/dV 空间图像，把实测正负偏压态密度与优化结构叠加，从实验上观察到前线轨道在稠环骨架上的空间分离。将这类单分子证据与[[hatakeyama-2016|DABNA 掺杂薄膜 OLED]]或[[shizu-2022|多态自旋振动 RISC 模型]]联读时，需要保留衬底耦合、低温超高真空与非晶主体掺杂薄膜之间的介质跨度：实空间 dI/dV 图验证的是基态附近电子态分布特征，不能跳过激发态电子相关与声子耦合直接定量薄膜速率。[^2]

::: wiki-related
- [[shimoda-dabna-trir|Shimoda 等 · DABNA-1 的瞬态红外指纹]]
- [[bae-sts-dabna1|用扫描隧道谱观察 DABNA-1 的前线轨道分布]]
- [[dabna|DABNA-1 与 DABNA-2]]
- [[transient-absorption|瞬态吸收光谱]]
:::

::: wiki-sources
[^1]: Shimoda 等 · DABNA-1 的瞬态红外指纹，[电子页 2，二氯甲烷溶液 0–50 ns TR-IR 测量窗口正文](../raw/imports/papers/shimoda-dabna-trir.pdf#page=2)。
[^2]: 用扫描隧道谱观察 DABNA-1 的前线轨道分布，[电子页 1，图 1b 恒高模式 dI/dV 空间成像与 DFT 结构叠加](../raw/imports/papers/bae-sts-dabna1.pdf#page=1)。
[^3]: Shimoda 等 · DABNA-1 的瞬态红外指纹，[电子页 3，Fig. 2 瞬态红外光谱及 1232 cm⁻¹ 处 ~7 ns 快分量与 T₁ 归属](../raw/imports/papers/shimoda-dabna-trir.pdf#page=3)。
[^4]: Shimoda 等 · DABNA-1 的瞬态红外指纹，[电子页 4，B3LYP 与 PBE0 激发态红外计算对照](../raw/imports/papers/shimoda-dabna-trir.pdf#page=4)。
:::
