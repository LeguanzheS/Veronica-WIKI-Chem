---
page_id: ir-dose-lt95.md
title: Ir(ppy)₃ 掺量翻倍后，效率和寿命估值分别变了多少？
aliases:
  - 固定终端下的 Ir(ppy)₃ 浓度
keywords:
  - PhPXZ-tCzBN
  - Ir(ppy)₃
  - LT95
  - 敏化剂
---

# Ir(ppy)₃ 掺量翻倍后，效率和寿命估值分别变了多少？

## 简介

::: wiki-intro
固定终端掺量时，两组工作效率只差约一个百分点，估算寿命却相差接近三倍。
:::

::: wiki-infobox
- 研究对象：PhPXZ-tCzBN
- 对照内容：固定终端下的 Ir(ppy)₃ 浓度
:::

## 只纳入终端比例相同的配方

B2 和 C1 均含 5 wt% PhPXZ-tCzBN。工作 EQE 取 1,000 cd/m²，LT95 按指数 1.75 换算至初始 1,000 cd/m²。 数据取自[[meguro-phpxz-ir-lifetime|PhPXZ-tCzBN 的铱敏化剂选择与 LT95 估算]]。[^1]

| 器件 | Ir(ppy)₃ 比例 | 峰值 EQE（%） | 工作 EQE（%） | 估算 LT95（h） |
|---|---:|---:|---:|---:|
| B2 | 10 wt% | 23.1 | 21.4 | 1568 |
| C1 | 20 wt% | 23.8 | 22.5 | 4491 |

## 分辨两个尺度的变化

工作 EQE 从 21.4% 升到 22.5%，相对增加约 5.1%。估算寿命按 4491 ÷ 1568 得到约 2.86 倍。单纯依据效率增幅无法还原寿命增幅。[^1]

## 结论的适用范围

这两个浓度不足以确定连续最优点。可在中间加入 15 wt% 组并以共同初始亮度直接测量，分别检验浓度响应与寿命折算对结论的影响。

::: wiki-related
- [[lifetime-extrapolation|OLED 亮度加速寿命外推]]
- [[energy-transfer|能量转移、分子内级联与超荧光]]
:::

::: wiki-sources
[^1]: PhPXZ-tCzBN 的铱敏化剂选择与 LT95 估算，[主文电子页 5](../raw/imports/papers/meguro-phpxz-ir-lifetime.pdf#page=5)。
:::
