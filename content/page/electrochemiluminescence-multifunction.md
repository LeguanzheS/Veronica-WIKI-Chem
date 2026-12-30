---
page_id: electrochemiluminescence-multifunction.md
title: 有机硼电化学发光与光电双功能器件
aliases:
  - MR 材料的 ECL、LEC、光探测与发光光伏双功能应用
  - 非标准 OLED 器件口径消歧
keywords:
  - ECL
  - LEC
  - 光伏
  - 光探测
  - DABNA-2
---

# 有机硼电化学发光与光电双功能器件

## 简介

::: wiki-intro
同一多重共振分子除用于固态 OLED 外，还被用于溶液电化学发光（ECL）、发光电化学池（LEC）、发光／光伏双功能界面以及无滤光片窄带光电探测器。这些器件的激发路径与效率分母各不相同，数据库中哪怕单位同为“%”或“nm”，也严禁与 OLED 的外量子效率或发射半峰宽混排。[^1][^2][^3]
:::

::: wiki-infobox
- 四类异构器件：溶液自由基湮灭／共反应剂 ECL、移动离子掺杂 LEC、EL／PV 双功能结、窄带光电探测器
- 核心防混规则：探测响应 FWHM ≠ 发射 FWHM；光伏 PCE（%）≠ 电致发光 EQE（%）
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [DABNA-2](/molecules/LIB-5512FEB79E823C50) |

## 电化学激发（ECL／LEC）与固态二极管的分界

[[cheng-boron-ecl-thesis|Cheng 的博士论文]]系统比较了三配位与四配位有机硼材料（含羟基与甲氧基修饰的 DtBuCzB 端基系列）的光致发光、OLED 电致发光和溶液电化学发光（ECL）：溶液 ECL 经电极表面氧化还原产生自由基离子再碰撞或经共反应剂激发，对痕量水氧及端基质子敏感度与真空封装薄膜截然不同，ECL 相对强度不能折算为 OLED 的 EQE。[[dikta-2024-oled-lec-comparison|DiKTa 衍生物的 OLED／LEC 双平台对比]]则将 TPPO-tBu-DiKTa 与 TPA-tBu-DiKTa 同时制成 mCP:PPT 共主体 OLED（峰值 EQE 24.4% 与 31.0%）和含移动离子的发光电化学池，两类器件的载流子注入区形成机制与工作电压时间演化必须分表登记。[^1][^4][^5]

| 材料与器件形态 | 关键报告数值 | 物理含义与不可混用原因 | 来源 |
|---|---|---|---|
| DtBuCzB 羟基／甲氧基系列（ECL） | 溶液电化学发光信号 | 自由基电化学激发，受溶剂水氧控制，不可折算 OLED EQE | [^1][^4] |
| TPPO-／TPA-tBu-DiKTa（OLED vs LEC） | OLED 峰值 EQE 24.4%／31.0%；另制 LEC | LEC 含原位电化学离子掺杂，与无离子二极管分列 | [^5] |
| DABNA-2／B4PyMPM（发光–光伏双功能） | 蓝光组 EL EQE 2%、PV PCE 1%；绿光掺杂组 EL EQE >8.5% | 提亮引入电荷俘获反降光伏效率；EL EQE 与 PV PCE 分母不同 | [^2] |
| BCzBN-COOH／IZO（无滤光片光探测） | 33 nm 带宽 | 33 nm 为光电探测响应谱半峰宽，严禁混入 PL／EL 发射线宽榜 | [^3] |

## 双功能发光–光伏器件与窄带光探测响应带宽

在固态光电器件中，[[dabna-el-pv-interface|DABNA-2 与 B4PyMPM 的双功能器件研究]]展示了发光与发电的反向权衡：简单堆叠蓝光器件的电致发光 EQE 为 2%、光伏功率转换效率（PCE）为 1%；引入 44% PLQY 的掺杂发光层后，绿光 EL EQE 升至 8.5% 以上，却因电荷俘获削弱载流子抽取而降低了光伏转换效率。另一项容易在自动抽取时引发误读的指标来自[[gao-bczbn-photodetector|Gao 等的 BCzBN-COOH／IZO 无滤光片窄带光电探测器]]：文中突出报告的“33 nm”是探测器的外量子响应光谱带宽（单位同样为 nm），若混入硼氮分子的发射半峰宽统计，会把光电流收集窗口误当成辐射跃迁谱形。[^2][^3]

::: wiki-related
- [[cheng-boron-ecl-thesis|Cheng 博士论文：有机硼发光体的光致发光与电化学发光]]
- [[dikta-2024-oled-lec-comparison|两种 DiKTa 衍生物在 OLED 与 LEC 中的角色]]
- [[dabna-el-pv-interface|DABNA-2 双功能器件中发光与光伏性能如何变化]]
- [[gao-bczbn-photodetector|Gao 等预印本｜BCzBN-COOH 的 33 nm 是探测响应带宽]]
- [[light-emitting-electrochemical-cell|发光电化学池]]
:::

::: wiki-sources
[^1]: Cheng 博士论文：有机硼发光体的光致发光与电化学发光，[电子页 3，摘要中的 PL、EL 与 ECL 过程比较](../raw/imports/papers/cheng-boron-ecl-thesis.pdf#page=3)。
[^2]: DABNA-2 双功能器件中发光与光伏性能如何变化，[电子页 6，双功能器件结构、发光 EQE 与光伏 PCE 权衡](../raw/imports/papers/dabna-el-pv-interface.pdf#page=6)。
[^3]: Gao 等预印本｜BCzBN-COOH 的 33 nm 是探测响应带宽，[电子页 9，33 nm 探测响应带宽结论](../raw/imports/papers/gao-bczbn-photodetector.pdf#page=9)。
[^4]: Cheng 博士论文：有机硼发光体的光致发光与电化学发光，[电子页 150，第 4 章羟基与甲氧基端基对水氧敏感性讨论](../raw/imports/papers/cheng-boron-ecl-thesis.pdf#page=150)。
[^5]: 两种 DiKTa 衍生物在 OLED 与 LEC 中的角色，[电子页 11，Conclusions 薄膜、OLED 与 LEC 对照](../raw/imports/papers/dikta-2024-oled-lec-comparison.pdf#page=11)。
:::
