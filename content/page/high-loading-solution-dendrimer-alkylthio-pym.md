---
page_id: high-loading-solution-dendrimer-alkylthio-pym.md
title: 溶液加工绿蓝光器件从 2 wt% 做到 50 wt%，树枝化、烷硫链与嘧啶桥谁更能守住工作亮度效率？
aliases:
  - 溶液加工多重共振小分子与树枝状大分子的浓度耐受、传输层配对及高亮度保持率
keywords:
  - 溶液加工 OLED
  - 树枝状发光体
  - MR-D1
  - 烷硫基
  - 嘧啶桥
  - DBN-PhPym
  - OAB-ABP-1
---

# 溶液加工绿蓝光器件从 2 wt% 做到 50 wt%，树枝化、烷硫链与嘧啶桥谁更能守住工作亮度效率？

## 简介

::: wiki-intro
无保护的多重共振小分子在旋涂成膜时极易发生相分离与浓度猝灭（例如早期溶液加工 BCzBN 从 2% 增至 10% 时峰值 EQE 由 16.3% 跌至 6.9%）。围绕湿法高容忍度与高亮度工作点，研究者发展了外围树枝化包覆（最高达 50 wt% 掺量）、柔性烷硫链助溶调平面性，以及嘧啶桥敏化双核三条技术路线。[^1][^2][^3][^4]
:::

::: wiki-infobox
- 湿法材料谱系：早期小分子基线（OAB-ABP-1、BCzBN）、树枝状分子（MR-D1/D2、二代扭曲咔唑树枝、DOBNA-SpAc-DCz）、烷硫基（BNCz-2S/4S）、嘧啶桥（DBN-Pym/PhPym）
- 方法学边界：电子传输层切换（TmPyPB 对 TPBi）可使同一树枝状分子峰值差逾两倍；每组 n=2 且误差重叠时勿断言排名反转显著；区分绝对高亮 EQE 与相对保留率
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [DOBNA-SpAc-DCz](/molecules/LIB-0810AE5F97709730) |
| 分子与性质 | [BNCz-2S](/molecules/LIB-B9A0816CB2FEB242) |
| 分子与性质 | [BNCz-4S](/molecules/LIB-F9ECF702466CFBD4) |
| 分子与性质 | [DBN-Pym](/molecules/LIB-F83637CBFA289D45) |
| 分子与性质 | [DBN-PhPym](/molecules/LIB-F57D715AC0C18389) |

## 从 2 wt% 小分子猝灭基线到 50 wt% 树枝状高负载及传输层交互效应

回顾早期湿法小分子基线：[[ikeda-2020-oab|2020 年 OAB-ABP-1 在 polymer B 主体中固定 2 wt%]] 获得 505 nm／33 nm 绿光，10 与 100 cd/m² 下 EQE 为 21.8% 和 19.6%（初始 300 cd/m² LT50 = 11 h）；[[xu-2021-bczbn-solution-concentration|2021 年溶液加工 BCzBN 掺量扫描]]中，2%、5%、10% 的峰值 EQE 迅速由 16.3% 衰减至 9.1% 和 6.9%（EL 带宽由 32 增至 38、39 nm）。引入外围树枝元后，[[mrd-2023-dendrimer-solution-green|MR-D1 与 MR-D2]] 即使在 50 wt% mCP 超高掺杂下仍维持 28 nm 的膜 PL 半峰宽，50 wt% 溶液绿光器件峰值 EQE 达 27.7% 与 21.0%（2,000 cd/m² 相对滚降仅 19% 与 30%）。但树枝化并非在所有架构中都无条件提效：[[yasuda-2025-twisted-carbazole-dendron|Yasuda 等的扭曲二代咔唑树枝发光体]]在 5／10 wt% 膜中虽保有 94%／90% 高 PLQY，直接器件峰值 EQE 仅 11.4%／10.6%（100 cd/m² 跌至 4.6%／3.8%）；[[dobna-spac-dcz-dendrimer|蓝光树枝化分子 DOBNA-SpAc-DCz 与小分子母体 DOBNA-SpAc 的双传输层正交实验]]更显示，把电子传输层从 TmPyPB 换为 TPBi 会使树枝化分子峰值 EQE 从 29.4 ± 0.1% 暴跌至 13.2 ± 2.8%（且每组仅取 2 台器件均值，100 cd/m² 下 5.3 ± 0.5% 对母体 4.9 ± 0.1% 误差带重叠，不能断言具有统计显著的反转）。[^5][^1][^2][^6][^7]

| 溶液加工分子与路线 | 发光层掺量及关键层条件 | EL 峰／FWHM（nm） | 峰值与工作点 EQE（%） | 比较与统计边界 | 来源 |
|---|---|---|---|---|---|
| OAB-ABP-1（早期聚合物主体基线） | 2 wt% + 98 wt% polymer B | 505／33 | 10／100 cd/m²：21.8／19.6 | 初始 300 cd/m² LT50 = 11 h | [^5] |
| BCzBN（湿法小分子浓度基线） | 2% → 5% → 10% | 490／32 → 492／38 → 494／39 | 峰值：16.3 → 9.1 → 6.9 | 无位阻小分子增浓即猝灭展宽 | [^1] |
| MR-D1／MR-D2（高负载树枝状） | 50 wt% mCP 掺杂 | 50% 膜 PL FWHM 均 28 | 峰值 27.7／21.0（2,000 cd/m² 滚降 19%／30%） | 低浓光物性测于 PMMA，勿忽略介质差异 | [^2] |
| 扭曲二代咔唑树枝体 | 5 wt% → 10 wt% | 500／40 → 503／42 | 峰值 11.4→10.6；100 cd/m² 4.6→3.8 | 膜 PLQY 达 94%／90%，受限于载流子与慢自旋回收 | [^6] |
| DOBNA-SpAc → 树枝化 DCz | TmPyPB 对 TPBi 电子传输层 | 蓝光旋涂（每组 n = 2 均值） | TmPyPB 组：33.9±0.9→29.4±0.1（100 cd/m² 4.9→5.3） | TPBi 组树枝体跌至 13.2±2.8；样本 n=2 勿过度解读微差 | [^7] |
| BNCz-2S → BNCz-4S（烷硫链） | 外围二烷硫基 对 四烷硫基 | BNCz-4S 单晶共轭面更平整 | 溶液器件 EQE：19.39 → 24.06 | 硫数增加与骨架平面化同步发生 | [^3] |
| DBN-Pym 对 DBN-PhPym（嘧啶桥） | 溶液加工敏化绿光（100 cd/m² 测谱） | 526／32 对 521／34 | 峰值／1k／10k：19.9／19.8／16.7 对 29.0／28.3／20.7 | PhPym 绝对效率全线领先；Pym 相对保留率更高（83.9% 对 71.4%） | [^4] |

## 烷硫基助溶与嘧啶桥敏化绿光在 10,000 cd/m² 下的绝对效率对保留率

在小分子湿法改性方向，[[bncz-2025-alkylthio-solution|外围接枝烷硫链的 BNCz-2S 与 BNCz-4S]] 兼顾溶解度、重原子耦合与骨架平面度，将溶液器件 EQE 推至 19.39% 和 24.06%；[[zhuang-2026-dbn-pym|嘧啶桥连的 DBN-Pym 与苯基嘧啶 DBN-PhPym 溶液敏化器件]]则给出了“绝对高效率”与“相对保留率”互补的范例：DBN-PhPym 在峰值、1,000 与 10,000 cd/m² 下分别达 29.0%、28.3% 和 20.7%（521 nm／34 nm），绝对效率在所有亮度档均大幅领先 DBN-Pym（19.9%、19.8%、16.7%，526 nm／32 nm）；但如果只汇报 10,000 cd/m² 除以峰值的相对保留率，DBN-Pym（83.9%）反而看似高于 DBN-PhPym（71.4%）。因此高亮度评测必须把指定亮度的绝对 EQE 与相对保留率并列展示。[^3][^4]

::: wiki-related
- [[mrd-2023-dendrimer-solution-green|MR-D1 与 MR-D2 的 50 wt% 溶液绿光器件]]
- [[yasuda-2025-twisted-carbazole-dendron|扭曲二代咔唑树枝基发光体的 5／10 wt% 对照]]
- [[dobna-spac-dcz-dendrimer|DOBNA-SpAc 树枝化后，电子传输层如何影响效率]]
- [[bncz-2025-alkylthio-solution|烷硫基 BNCz-2S／4S 的结构与溶液器件]]
- [[zhuang-2026-dbn-pym|嘧啶桥 DBN-Pym 与 DBN-PhPym 的溶液绿光器件]]
- [[ikeda-2020-oab|OAB-ABP-1 的溶液加工绿光 OLED]]
- [[xu-2021-bczbn-solution-concentration|溶液加工 BCzBN 的掺量、色谱与效率]]
:::

::: wiki-sources
[^1]: 溶液加工 BCzBN 的掺量、色谱与效率，[电子页 4，Table 1：2%／5%／10% 溶液器件峰值效率与谱宽](../raw/imports/papers/xu-2021-bczbn-solution-concentration.pdf#page=4)。
[^2]: MR-D1 与 MR-D2 的 50 wt% 溶液绿光器件，[电子页 1，摘要：50 wt% mCP 膜 28 nm 半峰宽、27.7%／21.0% EQE 与 2,000 cd/m² 滚降](../raw/imports/papers/mrd-2023-dendrimer-solution-green.pdf#page=1)。
[^3]: 烷硫基 BNCz-2S／4S 的结构与溶液器件，[电子页 8，Conclusion：单晶平面性与 19.39%／24.06% 溶液器件对比](../raw/imports/papers/bncz-2025-alkylthio-solution.pdf#page=8)。
[^4]: 嘧啶桥 DBN-Pym 与 DBN-PhPym 的溶液绿光器件，[电子页 7，Table 2：峰值、1,000 与 10,000 cd/m² 敏化器件效率](../raw/imports/papers/zhuang-2026-dbn-pym.pdf#page=7)。
[^5]: OAB-ABP-1 的溶液加工绿光 OLED，[电子页 4，polymer B 发光层配方、10／100 cd/m² EQE 与 11 h LT50](../raw/imports/papers/ikeda-2020-oab.pdf#page=4)。
[^6]: 扭曲二代咔唑树枝基发光体的 5／10 wt% 对照，[电子页 14，器件表：膜 PLQY 与 5／10 wt% 器件效率](../raw/imports/papers/yasuda-2025-twisted-carbazole-dendron.pdf#page=14)。
[^7]: DOBNA-SpAc 树枝化与电子传输层研究，[电子页 8，器件 A–D 四格正交对照与双器件均值表注](../raw/imports/papers/dobna-spac-dcz-dendrimer.pdf#page=8)。
:::
