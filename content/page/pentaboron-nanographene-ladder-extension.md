---
page_id: pentaboron-nanographene-ladder-extension.md
title: 四硼至五硼纳米石墨烯与并苯梯形稠环扩展
aliases:
  - 五硼与梯形并苯多重共振纳米石墨烯
  - 多硼稠环平面化、超窄带与高亮度滚降
keywords:
  - 五硼
  - 四硼
  - 梯形并九苯
  - 七并苯
  - M-DABNA-Mes
  - 4B4N2O
  - NOBNacene
---

# 四硼至五硼纳米石墨烯与并苯梯形稠环扩展

## 简介

::: wiki-intro
沿一维并苯轴或二维纳米石墨烯网格扩展硼氮（氧）稠环，可将正己烷光致发光半峰宽压低至 11 nm、电致发光压至 16–23 nm。然而多硼扩展与核心平面化并非单向增益：过度平面化可能削弱延迟荧光通道，而一维并苯薄膜中还会引入三重态–三重态湮灭与表面堆积效应。[^1][^2][^3][^4][^5]
:::

::: wiki-infobox
- 骨架谱系：线性七并苯（α-3BNOH）、并九苯（NOBNacene）、四硼（4B4N2O、BO-4B／c-BO-4B）、五硼（M-DABNA-Mes、Oly-BN）
- 核查重点：区分非极性溶剂 PL 与器件 EL 带宽、统一滚降计算分母、核查平面化后延迟分量是否退化
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [M-DABNA-Mes](/molecules/WIKI-39FADBD0DF2A6E01B577) |
| 分子与性质 | [ω-DABNA（同条件对照）](/molecules/WIKI-593F038501AF45863138) |
| 分子与性质 | [Oly-BN](/molecules/WIKI-FF7E9B8D268E5EB67777) |
| 分子与性质 | [4B4N2O](/molecules/WIKI-2DF2D5C6A07887F38FE4) |
| 分子与性质 | [NOBNacene](/molecules/LIB-E103535CE465FF9A) |

## 四硼与五硼扩展的超窄带光谱及滚降分母复算

在四硼与五硼二维扩展体系中，[[zhao-2026-4b4n2o|Zhao 等以 B–O 键扩展的四硼 4B4N2O]] 在正己烷中测得 461 nm／11 nm 超窄 PL，按 1 wt% 掺入 mCPBC∶50 wt% 2T2C 混合敏化主体后，EL 为 474 nm／16 nm，峰值、1,000 与 5,000 cd/m² EQE 分别达到 40.3%、31.4% 和 22.8%。[[lee-2026-five-boron|Lee 等的五硼 M-DABNA-Mes]] 在 1 wt% DMIC-TRZ 器件中发出 508 nm／23 nm 绿光（摘要 512 nm／19 nm 为聚苯乙烯膜 PL），在 10,000 cd/m² 超高亮度下仍保持 32.3% 的 EQE，显著高于同条件三硼参照 ω-DABNA 的 24.0%。[[xiong-oly-bn-preprint|Xiong 等的五硼扭曲骨架 Oly-BN 溶液加工无敏化预印本]]则展示了主体对峰值与滚降的不同拉动：PIC-TRZ2 单主体器件 C 从 32.1% 降至 1,000 cd/m² 的 27.8%（按 (32.1−27.8)/32.1 复算相对滚降为 13.4%，原稿印作 10.6%，保留差异待查），而 DMIC-TRZ∶DMIC-Cz 混合主体器件 D 峰值高达 39.4%、1,000 cd/m² 为 29.9%（相对滚降 24.1%），两主体峰值相差 7.3 个百分点，到 1,000 cd/m² 仅差 2.1 个百分点。[^1][^6][^2][^7][^8]

| 多硼／并苯分子 | 硼数与环系特征 | 代表溶液或薄膜 PL（nm） | 代表器件 EL 峰／FWHM 与效率 | 来源 |
|---|---|---|---|---|
| α-3BNOH | 硼氮掺杂线性七并苯 | 溶液、薄膜与 Au(111) 单层分列 | TADF 与 TTA 共同参与延迟发光（无单一机制假设） | [^5][^9] |
| NOBNacene | 线性杂原子并九苯 | TSPO1 1.5 wt% 膜：410／38（PLQY 71%） | TSPO1 1.5／3.0 wt%：409／37 nm（8.5%）；—／41 nm（11.2%） | [^4][^10] |
| BO-4B → c-BO-4B | 四硼核心进一步平面化 | 瞬时荧光产率均为 33% | 平面化 c-BO-4B 保留深蓝窄带瞬时发光，但延迟荧光显著减弱 | [^3][^11] |
| 4B4N2O | B–O 扩展四硼 | 正己烷：461／11 | mCPBC∶2T2C 1 wt%：474／16 nm，EQE 40.3%／31.4%（峰值／1,000 cd/m²） | [^1][^6] |
| M-DABNA-Mes | 五硼二维扩展 | PS 膜：512／19 | DMIC-TRZ 1 wt%：508／23 nm，10,000 cd/m² EQE 32.3%（ω-DABNA 24.0%） | [^2][^7] |
| Oly-BN（预印本） | 奥运五环式扭曲五硼 | 无敏化溶液加工绿光 | 混合主体峰值 39.4% → 1,000 cd/m² 29.9%（单主体 32.1% → 27.8%） | [^8] |

## 平面化抑制延迟荧光与一维梯形并苯的机制边界

并非每次环闭合或线性延伸都能强化多重共振 TADF：[[tetraboron-2026-core-planarisation|四硼 BO-4B 与核心平面化 c-BO-4B 的对照]]发现，两者瞬时荧光量子产率虽同为 33%，但刚性平面化后的 c-BO-4B 延迟荧光大幅衰减。在线性梯形并苯方向，[[suresh-2023-nobnacene|并九苯 NOBNacene]] 将发射推向近紫外／紫蓝边缘（TSPO1 1.5 wt% Table 2 EL 峰 409 nm、FWHM 37 nm，换用 DPEPO 则展宽至 44 nm、峰值 EQE 跌至 4.2%；馆藏 1263 同题手稿不重复计数）；更早的[[suresh-2020-heptacene|七并苯 α-3BNOH]] 则通过变温与激发依赖证明延迟信号同时混有热活化延迟荧光和三重态–三重态湮灭（TTA），故线性并苯材料的延迟组分必须先做激发功率幂律核验。[^3][^11][^4][^10][^5]

::: wiki-related
- [[lee-2026-five-boron|五硼 M-DABNA-Mes 的绿光与高亮度效率]]
- [[xiong-oly-bn-preprint|Oly-BN 五硼绿光器件的高亮效率与滚降复算]]
- [[zhao-2026-4b4n2o|四硼 4B4N2O 的窄带光谱与混合主体]]
- [[tetraboron-2026-core-planarisation|四硼 BO-4B 与 c-BO-4B 的核心平面化对照]]
- [[suresh-2023-nobnacene|梯形并九苯 NOBNacene 的近紫外与深蓝 OLED]]
- [[suresh-2020-heptacene|α-3BNOH 的延迟荧光、三重态湮灭与分子堆积]]
:::

::: wiki-sources
[^1]: 四硼 4B4N2O 的窄带光谱与混合主体，[电子页 1，摘要：正己烷 461 nm／11 nm 超窄光致发光](../raw/imports/papers/zhao-2026-4b4n2o.pdf#page=1)。
[^2]: 五硼 M-DABNA-Mes 的绿光与高亮度效率，[电子页 6，DMIC-TRZ 1 wt% 器件配方与 508 nm／23 nm 电致发光](../raw/imports/papers/lee-2026-five-boron.pdf#page=6)。
[^3]: 四硼 BO-4B 与 c-BO-4B 的核心平面化对照，[电子页 10，Conclusions：平面化对瞬时与延迟荧光的分化影响](../raw/imports/papers/tetraboron-2026-core-planarisation.pdf#page=10)。
[^4]: 梯形并九苯 NOBNacene 的近紫外与深蓝 OLED，[电子页 1，摘要：TSPO1 1.5 wt% 掺杂膜光物理](../raw/imports/papers/suresh-2023-nobnacene.pdf#page=1)。
[^5]: α-3BNOH 的延迟荧光、三重态湮灭与分子堆积，[电子页 22，结论：TADF 与 TTA 共存及表面堆积分析](../raw/imports/papers/suresh-2020-heptacene.pdf#page=22)。
[^6]: 四硼 4B4N2O 的窄带光谱与混合主体，[电子页 5，Table 2 与 Fig. 4：单主体及 mCPBC∶2T2C 混合主体器件](../raw/imports/papers/zhao-2026-4b4n2o.pdf#page=5)。
[^7]: 五硼 M-DABNA-Mes 的绿光与高亮度效率，[电子页 7，Fig. 5：M-DABNA-Mes 与 ω-DABNA 在 10,000 cd/m² 下的同条件对比](../raw/imports/papers/lee-2026-five-boron.pdf#page=7)。
[^8]: Oly-BN 五硼绿光器件的高亮效率与滚降复算，[电子页 17，图 4：器件 C（PIC-TRZ2）与器件 D（混合主体）效率对照](../raw/imports/papers/xiong-oly-bn-preprint.pdf#page=17)。
[^9]: α-3BNOH 的延迟荧光、三重态湮灭与分子堆积，[电子页 21，Fig. 8：Au(111) 表面 STM 分子排列图像](../raw/imports/papers/suresh-2020-heptacene.pdf#page=21)。
[^10]: 梯形并九苯 NOBNacene 的近紫外与深蓝 OLED，[电子页 6，Table 2：TSPO1 浓度序列与 DPEPO 对照器件](../raw/imports/papers/suresh-2023-nobnacene.pdf#page=6)。
[^11]: 四硼 BO-4B 与 c-BO-4B 的核心平面化对照，[电子页 8，Table 2：室温稀甲苯与 10 K PMMA 膜光物理](../raw/imports/papers/tetraboron-2026-core-planarisation.pdf#page=8)。
:::
