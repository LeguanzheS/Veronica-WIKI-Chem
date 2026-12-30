---
page_id: dpqao-width-penalty.md
title: DPQAO 薄膜超过最佳量子产率掺量后，谱宽代价有多大？
aliases:
  - DPQAO 薄膜的带宽代价
keywords:
  - DPQAO-M
  - DPQAO-F
  - mCP
  - 掺量
---

# DPQAO 薄膜超过最佳量子产率掺量后，谱宽代价有多大？

## 简介

::: wiki-intro
两种材料均在 2 wt% 达到所测最高 PLQY。继续提高到 8 wt% 时，DPQAO-F 的产率损失和展宽都更小。
:::

::: wiki-infobox
- 研究对象：DPQAO-M
- 对照内容：DPQAO 薄膜的带宽代价
:::

## 从同一个局部高点出发

选 mCP 掺杂光物理膜，按掺量对齐补充表中的 PLQY 与发射半峰宽。表内每格依次列量子产率（%）和半峰宽（nm）。 数据取自[[yu-2024-dpqao-lock-shield|DPQAO-M/F 的羰基氮核锁定、PF 屏蔽与深蓝 OLED]]。[^1]

| 掺量 | DPQAO-M | DPQAO-F |
|---|---:|---:|
| 1 wt% | 44.9、31 | 67.7、23 |
| 2 wt% | 77.7、32 | 84.2、24 |
| 4 wt% | 65.6、34 | 80.5、25 |
| 8 wt% | 56.9、37 | 77.9、26 |

## 用两个限值筛选

相对 2 wt%，8 wt% 时 M 组下降 20.8 个百分点，展宽 5 nm。F 组下降 6.3 个百分点，展宽 2 nm。若要求 PLQY 至少 75% 且宽度不超过 26 nm，F 组有三个采样点同时满足。[^1]

## 结论的适用范围

这里的两个限值用于演示筛选。若研究目标是器件加工容差，应在 2 到 8 wt% 间补测并报告实际掺量误差，薄膜光谱不能直接替代电致发光。

::: wiki-related
- [[半峰全宽]]
- [[concentration-quenching|掺杂浓度、光谱展宽与效率猝灭]]
:::

::: wiki-sources
[^1]: DPQAO-M/F 的羰基氮核锁定、PF 屏蔽与深蓝 OLED，[补充材料电子页 18](../raw/imports/papers/yu-2024-dpqao-lock-shield-si.pdf#page=18)。
:::
