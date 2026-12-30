---
page_id: bn-tp-aza-site-doping.md
title: 在三亚苯多环骨架的边缘或湾位嵌氮，直接发光与 DACT-II 敏化的排名一致吗？
aliases:
  - BN-TP 与 BN-TP-N1–N4 及 PyBN 的嵌氮位点对照
keywords:
  - BN-TP
  - BN-TP-N3
  - 位点选择性嵌氮
  - DACT-II
  - 效率滚降
---

# 在三亚苯多环骨架的边缘或湾位嵌氮，直接发光与 DACT-II 敏化的排名一致吗？

## 简介

::: wiki-intro
在多环化 BN-TP 母核上选择性嵌入吡啶氮可微调发射峰并把直接器件峰值效率推至 37.3%，但在同一 PhCzBCz／3 wt% 口径下，1,000 cd/m² 的直接效率仍未超过未嵌氮母核；引入 TADF 敏化剂分担三重态转换后，嵌氮位点的窄谱与高亮度优势才同时显现。[^1][^2][^3]
:::

::: wiki-infobox
- 研究对象：未嵌氮母体 BN-TP、位点嵌氮 BN-TP-N1–N4 与吡啶位点异构 2PyBN／3PyBN／4PyBN
- 对照条件：共用 PhCzBCz／3 wt% 直接器件基线，再对比 DACT-II 或 5TCzBN 敏化组
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [BN-TP](/molecules/LIB-5DBE106E3C474A34) |
| 分子与性质 | [BN-TP-N3](/molecules/LIB-37B48E5C25B44853) |

## 共同 PhCzBCz／3 wt% 口径下的母核与嵌氮衍生物配对

[[xu-2022-bn-tp|Xu 等报道的三亚苯多环母核 BN-TP]] 在 PhCzBCz／3 wt% 直接发光器件中给出 528 nm／36 nm 绿光，峰值与 1,000 cd/m² 的 EQE 分别为 35.1% 与 20.8%。[[wang-2023-bn-tp-n|Wang 等随后在 BN-TP 不同位点嵌氮制得 BN-TP-N1 至 N4]]，同样采用 PhCzBCz／3 wt% 直接器件测试：优选位点 BN-TP-N3 将光谱略微蓝移压窄至 524 nm／33 nm，峰值 EQE 升至 37.3%，但 1,000 cd/m² 效率为 19.8%，略低于母体 BN-TP 的 20.8%；直到共掺 25 wt% DACT-II 敏化剂后，BN-TP-N3 在维持 524 nm／34 nm 窄谱的同时将 1,000 cd/m² 的 EQE 推升至 29.1%。[^1][^2]

| 发射体与嵌氮策略 | 发光层组成 | EL 峰／FWHM（nm） | 峰值 EQE（%） | 1,000 cd/m² EQE（%） | 来源 |
|---|---|---|---:|---:|---|
| BN-TP（未嵌氮母核） | PhCzBCz: 3 wt% 直接 | 528／36 | 35.1 | 20.8 | [^1] |
| BN-TP-N3（位点嵌氮直接） | PhCzBCz: 3 wt% 直接 | 524／33 | 37.3 | 19.8 | [^2] |
| BN-TP-N3（DACT-II 敏化） | PhCzBCz: 25 wt% DACT-II: 3 wt% | 524／34 | 35.4 | 29.1 | [^2] |
| 2PyBN（吡啶氮位点直接） | DMIC-TRZ 非敏化 | 505／26 | 37.1 | 18.0（10,000 cd/m² 时 7.7） | [^3] |
| 2PyBN ／ 3PyBN（5TCzBN 敏化） | DMIC-TRZ + 20% 5TCzBN | 501／26（2PyBN） | 38.0（2PyBN） | 29.4 ／ 30.0 | [^3] |

## 吡啶氮动态弱作用系列的同向印证与寿命配比边界

[[zou-2023-pybn|Zou 等的 2PyBN／3PyBN／4PyBN 位点异构系列]]呈现高度一致的规律：利用分子内吡啶氮相互作用压窄谱带后，2PyBN 在 DMIC-TRZ 直接器件中峰值高达 37.1%（505 nm／26 nm），1,000 与 10,000 cd/m² 仍跌至 18.0% 与 7.7%；加入 20% 5TCzBN 敏化才把两档亮度拉回 29.4% 与 17.2%（同组 3PyBN 在 1,000 cd/m² 达 30.0%）。这说明外围或边缘嵌氮主要改善振子强度、色度与分子刚性，并未消除多环刚性核心自身较慢的三重态驻留。此外，Xu 等文中提到的 4,000 cd/m² 下 LT50 = 28.8 h 与 Wang 等提到的 32,400 cd/m² 下 LT90 = 34.0 h 在正文段落均未完全指明对应主数据表哪一档配方（且 32,400 cd/m² 超出 Table 1 直接器件最大亮度 18,670 cd/m²），引用寿命前须核对各自补充材料原图，不可直接绑到 3 wt% 直接器件行上。[^3][^4][^2]

::: wiki-related
- [[xu-2022-bn-tp|BN-TP 的多环化与嵌氮衍生研究]]
- [[wang-2023-bn-tp-n|BN-TP-N1–N4 的位点嵌氮与 DACT-II 敏化]]
- [[zou-2023-pybn|2PyBN／3PyBN／4PyBN 的位点相互作用与敏化]]
- [[oled-rolloff|OLED 外量子效率滚降]]
:::

::: wiki-sources
[^1]: BN-TP 的多环化与嵌氮衍生研究，[电子页 5，Table 2 PhCzBCz 中 3、5、10 wt% 直接器件数据](../raw/imports/papers/xu-2022-bn-tp.pdf#page=5)。
[^2]: BN-TP-N1–N4 的位点嵌氮与 DACT-II 敏化，[电子页 6，Table 1 3 wt% 直接与 25 wt% DACT-II 敏化对照及寿命段说明](../raw/imports/papers/wang-2023-bn-tp-n.pdf#page=6)。
[^3]: 2PyBN／3PyBN／4PyBN 的位点相互作用与敏化，[电子页 4，Table 2 DMIC-TRZ 直接与 5TCzBN 敏化器件](../raw/imports/papers/zou-2023-pybn.pdf#page=4)。
[^4]: BN-TP 的多环化与嵌氮衍生研究，[电子页 6，初步 LT50 段落与补充图指向](../raw/imports/papers/xu-2022-bn-tp.pdf#page=6)。
:::
