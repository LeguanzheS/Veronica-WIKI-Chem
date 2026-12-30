---
page_id: lec-pl-device-transfer.md
title: 光致发光量子产率更高，电化学发光电池就更亮吗？
aliases:
  - LEC 光致与电致转换
keywords:
  - LEC
  - LEEC
  - PLQY
  - 离子发射体
  - 恒流
---

# 光致发光量子产率更高，电化学发光电池就更亮吗？

## 简介

::: wiki-intro
一组掺杂膜具有较高的光致发光量子产率，做成电池后却未观察到发光，另一组材料的薄膜与器件效率排序相反。
:::

::: wiki-infobox
- 研究对象：离子型 DiKTa 与蓝光 BN 盐
- 对照内容：光激发薄膜、扫描电压与恒流驱动
:::

## 先查发光层能否工作

[[karaman-2022-ionic-dikta|Karaman 等]]在 mCP 中掺杂 1 wt% DiKTa-OBuIm 和 DiKTa-DPA-OBuIm，通氮 PLQY 分别为 71% 和 61%，有氧时为 57% 和 53%。沿用这两种发光层制作 LEEC，电压扫至 8 V 均未观察到发光。改成纯离子发射体膜后，8 V 亮度约为 2 和 15 cd/m²，低亮度光谱估计的 EQE 均低于 0.01%。[^1][^2][^3]

先改变发光层组成才观察到 EL，因此不能用纯膜器件的亮度除以 mCP 掺杂膜的 PLQY 来估算电荷利用率。未观察到发光的测试也应保留电压范围。

## 再查同一驱动协议下的排序

[[liu-2026-ionic-bn-lec|Liu 等]]在 PMMA 中测光物理，在 H-2 主体中测器件，均掺 2 wt%。此文的 BN2 指 BF₄⁻ 盐，需与其他研究里的同名中性分子区分。表中器件按 50 A/m² 恒流驱动，最后一列从各自亮度峰值起算。[^4][^5][^6]

| 发射体 | PMMA 膜 PLQY | 峰值亮度 | 峰值 EQE | 降到半峰亮度 |
|---|---:|---:|---:|---:|
| BN1 | 97% | 289 cd/m² | 3.90% | 15 min |
| [BN2（BF₄⁻ 盐）](/molecules/FIG-6CFA286086B941E0) | 95% | 339 cd/m² | 4.60% | 31 min |

BN2 的膜 PLQY 低 2 个百分点，器件峰值亮度却高 50 cd/m²。判断这一反转是否来自反离子，需要先补 H-2 中的光物理对照，再比较开启时间和电流响应。8 V 扫描点与恒流峰值的时间定义不同，不能据此计算跨体系增益。可在[[lec-evidence|电化学发光数据页]]按条件回查。

::: wiki-sources
[^1]: 离子型 DiKTa 衍生物的薄膜光谱与 LEEC，Merve Karaman 等，*Beilstein Journal of Organic Chemistry* 18（2022），1311–1321 · [DOI](https://doi.org/10.3762/bjoc.18.136) · [电子页 7，Table 1，溶液和旋涂膜光谱](../raw/imports/papers/karaman-2022-ionic-dikta.pdf#page=7)。
[^2]: 离子型 DiKTa 衍生物的薄膜光谱与 LEEC，[电子页 8，发光层设计和三组发射峰](../raw/imports/papers/karaman-2022-ionic-dikta.pdf#page=8)。
[^3]: 离子型 DiKTa 衍生物的薄膜光谱与 LEEC，[电子页 9，Fig. 5、8 V 扫描与结论](../raw/imports/papers/karaman-2022-ionic-dikta.pdf#page=9)。
[^4]: BN1 与 BN2 的咪唑鎓蓝光 LEC，Xiaoyun Liu 等，*Science China Materials* 69（2026），794–802 · [DOI](https://doi.org/10.1007/s40843-025-3666-2) · [电子页 5，Fig. 3、Table 1，溶液和 PMMA 薄膜](../raw/imports/papers/liu-2026-ionic-bn-lec.pdf#page=5)。
[^5]: BN1 与 BN2 的咪唑鎓蓝光 LEC，[电子页 6，H-2 发光层，恒流器件正文](../raw/imports/papers/liu-2026-ionic-bn-lec.pdf#page=6)。
[^6]: BN1 与 BN2 的咪唑鎓蓝光 LEC，[电子页 7，Table 2，恒流峰值与半衰计时](../raw/imports/papers/liu-2026-ionic-bn-lec.pdf#page=7)。
:::
