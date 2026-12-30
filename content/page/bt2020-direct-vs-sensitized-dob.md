---
page_id: bt2020-direct-vs-sensitized-dob.md
title: 同以 BT.2020 深蓝为目标，螺旋扩展直接掺杂与 B–N 键敏化器件怎样分别读寿命？
aliases:
  - DOB2-DABNA-A、ν-DABNA-O-Me 与 [B-N]N 系列深蓝对照
keywords:
  - BT.2020
  - 深蓝光
  - DOB2-DABNA-A
  - DOBNA-Tol
  - LT50
---

# 同以 BT.2020 深蓝为目标，螺旋扩展直接掺杂与 B–N 键敏化器件怎样分别读寿命？

## 简介

::: wiki-intro
逼近 CIE y ≈ 0.05 的 BT.2020 深蓝指标时，一条路线在 DOBNA-Tol 单主体中做 1 wt% 直接发光并报告 100 cd/m² 寿命，另一条路线借 30 wt% TADF 敏化剂推短波长至 441–459 nm，但不同终端选用的敏化剂与色度代价并不统一。[^1][^2][^3]
:::

::: wiki-infobox
- 研究对象：DOB2-DABNA-A、ν-DABNA-O-Me（直接掺杂）与 [B-N]N2／N3／N4（TADF 敏化）
- 对照重点：452 nm vs 465 nm 在同一 DOBNA-Tol 主体下的寿命差距，以及敏化深蓝中随终端更换敏化剂的控制变量边界
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [分子 [B-N]N2](/molecules/LIB-EBD046D24D3E4C4E) |
| 分子与性质 | [分子 [B-N]N3](/molecules/LIB-22CE66A125160D4A) |
| 分子与性质 | [分子 [B-N]N4](/molecules/LIB-551E935183A55E78) |

## 同一 DOBNA-Tol 主体下 13 nm 深蓝推进的寿命差

把共用“99 wt% DOBNA-Tol + 1 wt% 发射体”直接发光层的两篇论文并列：[[tanaka-2021-dabna-ome|Tanaka 等的氧嵌入 ν-DABNA-O-Me]] 发出 465 nm／23 nm 天蓝–深蓝光，峰值与 1,000 cd/m² 的 EQE 为 29.5% 与 26.9%，初始 100 cd/m² 下 LT50 达 314 h；[[ochi-2024-dob2|Ochi 等螺旋扩展的 DOB2-DABNA-A]] 将 EL 进一步推至 452 nm／24 nm、CIE (0.145, 0.049)，在无敏化条件下仍保持 21.6% 的 1,000 cd/m² EQE（峰值 24.1%），同样在初始 100 cd/m² 下 LT50 为 52 h。注意两篇的 LT50 均在 100 cd/m² 起测，不能与业内常见的初始 1,000 cd/m² 蓝光寿命表直接混排。[^2][^4][^1]

| 终端发射体 | 发光层架构 | EL 峰／FWHM（nm） | EQE 峰值／1,000 cd/m²（%） | 100 cd/m² LT50 及色度说明 | 来源 |
|---|---|---|---|---|---|
| ν-DABNA-O-Me | DOBNA-Tol，1 wt% 直接 | 465／23 | 29.5 ／ 26.9 | 314 h（邻接层与旧版 ν-DABNA 不同） | [^2][^4] |
| DOB2-DABNA-A | DOBNA-Tol，1 wt% 直接 | 452／24 | 24.1 ／ 21.6 | 52 h；CIE (0.145, 0.049) | [^1] |
| [B-N]N2 | SiCzCz:SiTrCz2 + 30 wt% 敏化剂 + 1 wt% | 441／20 | 20.3 ／ — | 选用更高能级敏化剂匹配 441 nm 终端 | [^3][^5] |
| [B-N]N3 ／ [B-N]N4 | SiCzCz:SiTrCz2 + 30 wt% 敏化剂 + 1 wt% | 459／—；466／— | 19.6 ／ —；22.1 ／ — | 与 N2 使用不同 TADF 敏化剂 | [^3][^5] |

## 敏化深蓝系列中“随终端换敏化剂”的比较限制

[[wan-2024-bn-bond|Wan 等的含 B–N 共价键深蓝系列研究]]（[B-N]N2／N3／N4）采用 SiCzCz／SiTrCz2 共主体、30 wt% 敏化剂与 1 wt% 终端，将 [B-N]N2 的发射推进到 441 nm／20 nm（峰值 EQE 20.3%）。阅读该表时要注意，作者为更短波的 N2 与较长波的 N3／N4 选配了不同的 TADF 敏化剂以维持放热传能，因此 N2、N3、N4 三台器件并非单变量终端替换实验；横向对比 Ochi 等的直接器件与 Wan 等的敏化器件时，也必须同时列出发光层是否承载 30 wt% 高能敏化剂带来的额外老化通道。[^3][^5]

::: wiki-related
- [[ochi-2024-dob2|螺旋扩展的 DOB2-DABNA-A 深蓝 OLED]]
- [[tanaka-2021-dabna-ome|ν-DABNA-O-Me 的氧引入蓝移和器件寿命]]
- [[wan-2024-bn-bond|含 B–N 共价键发射体的外围取代]]
- [[color-coordinates|CIE 色度坐标]]
:::

::: wiki-sources
[^1]: 螺旋扩展的 DOB2-DABNA-A 深蓝 OLED，[电子页 4，DOBNA-Tol 1 wt% 器件效率、色坐标与 100 cd/m² LT50](../raw/imports/papers/ochi-2024-dob2.pdf#page=4)。
[^2]: ν-DABNA-O-Me 的氧引入蓝移和器件寿命，[电子页 3，Fig. 4 与 DOBNA-Tol 1 wt% 器件效率](../raw/imports/papers/tanaka-2021-dabna-ome.pdf#page=3)。
[^3]: 含 B–N 共价键发射体的外围取代，[电子页 7，共主体发光层与不同敏化剂选配说明](../raw/imports/papers/wan-2024-bn-bond.pdf#page=7)。
[^4]: ν-DABNA-O-Me 的氧引入蓝移和器件寿命，[电子页 4，100 cd/m² 下 314 h LT50 与层序差异说明](../raw/imports/papers/tanaka-2021-dabna-ome.pdf#page=4)。
[^5]: 含 B–N 共价键发射体的外围取代，[电子页 9，Table 2 三种终端敏化器件光谱与效率](../raw/imports/papers/wan-2024-bn-bond.pdf#page=9)。
:::
