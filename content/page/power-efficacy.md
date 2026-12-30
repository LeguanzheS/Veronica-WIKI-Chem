---
page_id: power-efficacy.md
title: OLED 功率效率
aliases:
  - 发光功效
  - Luminous efficacy
keywords:
  - 电功率
  - 驱动电压
  - 光通量
---

# OLED 功率效率

## 简介

::: wiki-intro
OLED 功率效率用输出光通量除以输入电功率。评价相同亮度下的能耗时，驱动电压和发射光谱都会影响这一指标。[^1]
:::

::: wiki-infobox
- 单位：lm/W[^1]
:::

## EQE 较高时能耗会更低吗

[[yin-2025-ptsf-dptic|DPT-IC 敏化器件]]在 100,000 cd/m² 下，pTSF 和 pTSF−1 的 EQE 分别为 35.4% 和 33.3%，功率效率却分别为 92.5 与 103.3 lm/W。后者用更低的电压达到同一亮度，电压从 5.15 降至 4.25 V。[^1][^2]

## 为什么要保留工作点

[[zeng-mfldicz-tandem|mFLDICz 串联器件]]在 10,000 cd/m² 下的 EQE 提高，功率效率却由 3.8 降至 2.8 lm/W。分析电功率时需用该亮度下的实际电压与电流，不能把器件刚点亮时的电压代入。[^3]

::: wiki-related
- [[current-efficacy|OLED 电流效率]]
- [[tandem-oled|串联 OLED]]
:::

::: wiki-sources
[^1]: DPT-IC 的磷光辅助 TSF 与高亮度功率效率，[电子页 8，pTSF−1 配方、高亮度功率效率及寿命](../raw/imports/papers/yin-2025-ptsf-dptic.pdf#page=8)。
[^2]: DPT-IC 的磷光辅助 TSF 与高亮度功率效率，[电子页 9，Table 1，各器件的效率、电压和寿命](../raw/imports/papers/yin-2025-ptsf-dptic.pdf#page=9)。
[^3]: mFLDICz 串联器件的外量子效率与功率效率分歧，[原文电子页 4，表 2，单单元和双单元串联器件](../raw/imports/papers/zeng-mfldicz-tandem.pdf#page=4)。
:::
