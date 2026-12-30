---
page_id: czbn-ase-loading.md
title: 同样在 mCBP 中，增加 CzBN 掺量会降低光放大阈值吗？
aliases:
  - ASE 掺量窗口
keywords:
  - CzBN
  - ASE
  - mCBP
  - 光泵
  - 膜厚
---

# 同样在 mCBP 中，增加 CzBN 掺量会降低光放大阈值吗？

## 简介

::: wiki-intro
四叔丁基衍生物在中间掺量出现较低阈值。两种名称相近的苯基衍生物还需要分开辨认。
:::

::: wiki-infobox
- 研究对象：CzBN 系列增益膜
- 对照内容：条形光泵下的放大自发辐射阈值
:::

## 在同一批薄膜里改变掺量

[[tsagaantsooj-2025-czbn-lasing|Tsagaantsooj 等]]在石英上制备 100 nm 的 mCBP 膜，用 337 nm、3.5 ns、20 Hz 条形光泵浦，从边缘收光。下表取补充资料 Table S1 的 ASE 阈值，单位均为 μJ/cm²。[^1][^2]

| 材料 | 0.6 wt% | 1 wt% | 3 wt% |
|---|---:|---:|---:|
| [CzBN](/molecules/LIB-49CB5AE7835A521F) | 15.4 | 16.3 | 30.2 |
| [CzBN-tBu](/molecules/LIB-A291A632D42DD0F0) | 11.0 | 11.4 | 8.2 |
| [CzBN-Ph](/molecules/LIB-FFB1F6859CDEB075) | 17.2 | 22.6 | 42.1 |

从 1 增至 3 wt%，母体和四苯基材料的阈值分别升高约 85% 和 86%，四叔丁基材料则降低约 28%。再把 CzBN-tBu 提至 6 wt%，阈值回升到 13.2 μJ/cm²。3 wt% 是这组离散样品中的最低点，连续最优掺量仍需加测。

## 为什么另一篇的苯基样品只有 7.2？

[[tang-2024-czbnph-lasing|Tang 等]]在 200 nm mCBP 膜中同样用 337 nm 激发，1 wt% CzBNPh 的 ASE 阈值为 7.2 μJ/cm²，DABNA-2 对照为 6.6 μJ/cm²。这里 CzBNPh 含两个外围苯基，上表 CzBN-Ph 有四个。复核两文结构图时应同时登记取代位置和膜厚。[^3][^4][^5]

两篇的 7.2 和 22.6 不能直接归为增加两个苯基产生的代价。可将两种结构分别做成 100 和 200 nm 的膜，固定泵浦、条形光斑和判阈方法，同时报告吸收通量及波导损耗。更多测试方式见[[organic-laser-evidence|光泵数据页]]。

::: wiki-sources
[^1]: CzBN 外围叔丁基、苯基与有机激光，[官方 DOCX 原件](../raw/imports/papers/tsagaantsooj-2025-czbn-lasing-si-original.docx) · [PMC 补充材料条目](https://pmc.ncbi.nlm.nih.gov/articles/PMC12124426/) · [Word 导出的补充 PDF 电子页 3，激发与测试方法](../raw/imports/papers/tsagaantsooj-2025-czbn-lasing-si.pdf#page=3)。PDF 为定位副本，原件格式为 DOCX。
[^2]: CzBN 外围叔丁基、苯基与有机激光，补充资料，[电子页 13，Table S1，溶液及膜的浓度序列和ASE](../raw/imports/papers/tsagaantsooj-2025-czbn-lasing-si.pdf#page=13)。
[^3]: 刚性 CzBNPh 的光泵激光与 OLED 稳定性，[电子页 4，Table 1、Fig. 2 和 ASE 阈值](../raw/imports/papers/tang-2024-czbnph-lasing.pdf#page=4)。
[^4]: 刚性 CzBNPh 的光泵激光与 OLED 稳定性，Xun Tang 等，*Angew. Chem. Int. Ed.* 63（2024），e202315210。[Wiley 正式版](https://doi.org/10.1002/anie.202315210) · [电子页 1，题录](../raw/imports/papers/tang-2024-czbnph-lasing.pdf#page=1) · [电子页 2，设计方法](../raw/imports/papers/tang-2024-czbnph-lasing.pdf#page=2) · [电子页 3，Fig. 1](../raw/imports/papers/tang-2024-czbnph-lasing.pdf#page=3)。在线首发为 2023 年 11 月，正式卷年为 2024 年。本次未取得补充文件 PDF 原件，正文转述数据沿主文页定位。
[^5]: CzBN 外围叔丁基、苯基与有机激光，[电子页 3，Fig. 1、Table 1](../raw/imports/papers/tsagaantsooj-2025-czbn-lasing.pdf#page=3)。
:::
