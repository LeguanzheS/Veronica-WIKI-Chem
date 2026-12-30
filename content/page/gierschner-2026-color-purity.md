---
page_id: gierschner-2026-color-purity.md
title: 色纯有机发光体的谱宽定义、振动与结构设计
aliases: []
keywords:
  - 谱宽
  - FWHM
  - 有效带宽
  - γE
  - 振动耦合
  - BLA
  - PHOD
---

# 色纯有机发光体的谱宽定义、振动与结构设计

## 简介

::: wiki-intro
Gierschner 等从谱带形状、振动与几何变化解释有机发光体的色纯度，覆盖多共振骨架、染料和其他窄带发光体系。Table 1 汇总文中使用的定义和参数。综述将键长交替变化 ΔBLA 与激发后的几何重排相联系，再讨论键长均化、部分均化、轨道拓扑反转、刚性化及共轭长度等设计因素。本地版本的 Scheme 1 带有 2026 年 7 月 20 日更正说明。[^1][^2]
:::

::: wiki-infobox
- DOI：10.1002/anie.9990265[^3]
- 原文篇幅：28 页（PDF）[^3]
:::

## 半峰全宽、能量尺度与有效带宽

Fig. 2 用两条能量半峰全宽均为 0.30 eV 的高斯模拟谱说明单位的影响，450 nm 与 614 nm 的波长半峰全宽分别为 48 nm 与 92 nm。比较不同发射颜色时，nm 与能量单位各自的谱宽都需要保留原测量或转换定义。[^4]

作者用能量加权平均值定义谱的中心，用能量方差 σ_E² 定义有效带宽 γ_E＝2√(2 ln 2)σ_E。该定义在高斯谱下与 FWHM 相等。Fig. 3 的单模 Franck–Condon 模拟在 Huang–Rhys 因子 S＝0.2 时得到 FWHM＝0.10 eV、γ_E＝0.23 eV，后者计入振动边带对整体分布的贡献。[^4]

## 从原始光谱回到仪器条件

将按波长采集的荧光强度转换为线性能量尺度时，文中采用 I(E)∝I(λ)λ² 的变量替换；归一化计算中常数因子会消去。相应段落分别讨论吸收、荧光激发与发射谱的转换条件。随后还讨论探测器灵敏度校正、溶剂吸收和发光体重吸收对谱形的影响。[^5]

在结构与物理图像部分，综述以基态和激发态的键长变化分析振动耦合，并区分分子自身和环境展宽的贡献。每个结构策略可以回到对应图示和定义阅读。[^6]

可沿 [[song-2024-phod|PHOD 的 DOBFT／DOBFIT 研究]]查看同一甲苯条件下的 FWHM 与 γ_E 实例。该研究是本文参考文献 49。[[sanyam-2025-txp-vibrations|TXP 柔性分子的振动分析]]则从另一组分子讨论振动对辐射与非辐射过程的影响。

## 跨文献研究问题

以下专题包含待验证的研究假设，不能视为本文已经证明的结论：

- [[linewidth-energy-ranking|换成能量单位后，谁的谱带更窄？]]

::: wiki-sources
[^1]: Johannes Gierschner 等，Angewandte Chemie International Edition 65（2026），e9990265 · [DOI](https://doi.org/10.1002/anie.9990265) · [电子页 2，Scheme 1、综述范围和更正说明](../raw/imports/papers/gierschner-2026-color-purity.pdf#page=2)。
[^2]: 同文 · [电子页 4，Table 1，参数与定义](../raw/imports/papers/gierschner-2026-color-purity.pdf#page=4)。
[^3]: [原文电子页 1](../raw/imports/papers/gierschner-2026-color-purity.pdf#page=1) · [DOI](https://doi.org/10.1002/anie.9990265)
[^4]: 同文 · [电子页 5，Fig. 2–3、Eq. 2–4，能量谱与有效带宽](../raw/imports/papers/gierschner-2026-color-purity.pdf#page=5)。
[^5]: 同文 · [电子页 6，§2.3，谱转换和仪器、溶剂效应](../raw/imports/papers/gierschner-2026-color-purity.pdf#page=6)。
[^6]: 同文 · [电子页 8，几何重排、位移与振动的联系](../raw/imports/papers/gierschner-2026-color-purity.pdf#page=8)。
:::
