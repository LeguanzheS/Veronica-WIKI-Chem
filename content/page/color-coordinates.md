---
page_id: color-coordinates.md
title: CIE 色度坐标
aliases:
  - CIE xy
  - CIE 1931 色度坐标
keywords:
  - 发光颜色
  - 色纯度
  - 电致发光
---

# CIE 色度坐标

## 简介

::: wiki-intro
CIE xy 色度坐标通过两个归一化分量表示光的色度。坐标取决于光谱分布。只给一个峰位无法恢复整条光谱对应的坐标。[^1]
:::

::: wiki-infobox
- 分量：x 与 y[^1]
:::

## 怎样保留一组完整记录

[[luo-dpabn-icz|D-DPABN-ICz 器件]]给出的电致发光峰为 445 nm、半峰全宽为 27 nm、色度坐标为 (0.153, 0.055)。表中另有 10 与 100 cd/m² 两档工作效率，不能把色度分量 y 读成亮度。[^1]

## 正文与表格不一致时

[[kang-2024-nbisicz|NBisICz-PCz 与 NBisICz-DPA 磷光敏化器件]]在 Table 3 的 CIE y 分别为 0.076 与 0.085，正文为 0.070 与 0.083。做颜色筛选时应给出所用版本，保留另一处异文，避免在临界值附近误判。[^2][^3]

::: wiki-related
- [[半峰全宽]]
- [[white-emission-layer|白光 OLED 的发光层分区]]
:::

::: wiki-sources
[^1]: Luo 等 · DPABN-ICz 的深蓝发光与低亮度滚降，[电子页 7，表 2 与结论](../raw/imports/papers/luo-dpabn-icz.pdf#page=7)。
[^2]: NBisICz 蓝光的三重态融合与磷光敏化，[电子页 8，Table 3，浓度、效率和 LT60](../raw/imports/papers/kang-2024-nbisicz.pdf#page=8)。
[^3]: NBisICz 蓝光的三重态融合与磷光敏化，[电子页 9，Fig. 8，光谱和正文](../raw/imports/papers/kang-2024-nbisicz.pdf#page=9)。
:::
