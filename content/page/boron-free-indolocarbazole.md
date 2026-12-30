---
page_id: boron-free-indolocarbazole.md
title: 无硼吲哚并咔唑多重共振骨架
aliases:
  - 无受体氮稠合多共振骨架
  - ICz／DiICz／NICz 无硼 MR 体系
keywords:
  - 无硼
  - 二吲哚并咔唑
  - NICz
  - 自旋振动耦合
  - 双发光
---

# 无硼吲哚并咔唑多重共振骨架

## 简介

::: wiki-intro
不引入硼或羰基等典型缺电子中心，仅依靠吲哚并咔唑（ICz）稠环内氮原子对邻、间、对位碳原子的交替极化，同样可以实现短程电荷重分布与窄带发射。这类全氮杂芳稠环的较大单三重态能隙通常依赖高位三重态参与的自旋振动耦合或外部敏化剂协助跨越。[^1][^2][^3]
:::

::: wiki-infobox
- 骨架演进：BisICz／DiICz 全碳氮稠合 → 多咔唑并合（p3IDCz）→ 环内嵌氮（NICz）
- 重要消歧：不同课题组使用的“NICz”缩写对应不同的吡啶氮嵌入位点与外围取代，不可按简称合并
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [tPBisICz](/molecules/LIB-4DB5904289C8D7D8) |
| 分子与性质 | [DiICzMes4](/molecules/LIB-98B664822BE0D754) |
| 分子与性质 | [4NICz](/molecules/LIB-DF4041866CF451E3) |
| 分子与性质 | [6,10NICz](/molecules/LIB-C832A3F88A55ADBF) |

## 无受体全氮稠环的窄带蓝光与滚降瓶颈

[[patil-2021-bisicz|Patil 等的 BisICz 系列]]在 mCP／TSPO1 混合主体中以 1 wt% tPBisICz 获得 21 nm 窄带深蓝 EL、CIE (0.15, 0.05) 与 23.1% 峰值 EQE，并用近共振高位三重态解释自旋振动耦合辅助 RISC。[[hall-2022-diicz|Hall 等的 DiICzMes4]] 以均三甲苯基保护无受体二吲哚并咔唑核心，在 DPEPO + 35% TADF 共主体超荧光器件中测得 16.5% 峰值 EQE 与 CIE (0.15, 0.11)。[[lee-2022-p3idcz|Lee 等进一步将吲哚并咔唑与双咔唑并合得到 t3IDCz／p3IDCz]]：1 wt% 掺入双极主体时 p3IDCz 峰值 EQE 达 33.8%（EL 472 nm／23 nm），但 100 cd/m² 时降至 14.8%；改用 20% DMAC-DPS 敏化虽使 100 与 1,000 cd/m² 效率保持在 21.0% 与 7.7%，EL 带宽却由 23 nm 增至 33 nm。[^1][^4][^2][^3][^5]

| 分子与骨架类别 | 介质／发光层条件 | 光谱峰／FWHM（nm） | 器件或发光特征 | 来源 |
|---|---|---|---|---|
| tPBisICz（双 ICz 延伸） | mCP:TSPO1，1 wt% | EL —／21，CIE (0.15, 0.05) | 峰值 EQE 23.1% | [^1][^4] |
| DiICzMes4（位阻二吲哚并咔唑） | DPEPO: 35% TADF 共主体: 1% 终端 | CIE (0.15, 0.11) | 超荧光峰值 EQE 16.5% | [^2] |
| p3IDCz（多咔唑并合） | 双极主体 1 wt% vs 20% DMAC-DPS 敏化 | 472／23 → 474／33 | 100 cd/m² EQE 14.8% → 21.0%（带宽 +10 nm） | [^3][^5] |
| PhCz-NICz／tCz-NICz（预印本） | SiCz vs DPEPO 主体 | tCz-NICz: 464／46 → 476／55 | DPEPO 峰值 EQE 32.2% 伴随红移展宽 | [^6] |
| 4NICz–6,10NICz（嵌氮异构体） | PMMA 掺杂膜（含 0.1 wt% 低掺） | 近紫外荧光 + ~500 nm 磷光 | 部分异构体兼具 MR-TADF 与室温磷光双发光 | [^7] |

## 环内再嵌氮（NICz）的主体极性效应与同名异构消歧

在 ICz 苯环上进一步嵌入吡啶型氮原子可降低能隙并引入 n–π* 跃迁特征，但必须严格核对分子结构图：[[chen-preprint-nicz-deep-blue|Chen 等 SSRN 预印本中的 NICz 系列]]在两个间位引入双氮并比较五种外围给体（其中 tCz-NICz 从 SiCz 换到高极性 DPEPO 主体时峰值 EQE 从 20.9% 升至 32.2%，EL 也从 464 nm／46 nm 红移展宽至 476 nm／55 nm）；而[[lee-2025-nicz-biluminescence|Lee 等 2025 年发表的 4NICz、5NICz、6NICz、7NICz 与 6,10NICz]] 是无外围大给体的位点异构母核系列，在稀 PMMA 膜中呈现近紫外延迟荧光与约 500 nm 室温磷光的双发光行为。两处“NICz”不能混作同一骨架编号。[^6][^7]

::: wiki-related
- [[patil-2021-bisicz|BisICz 系列的自旋–振动耦合与深蓝 OLED]]
- [[hall-2022-diicz|二吲哚并咔唑发射体 DiICzMes4]]
- [[lee-2022-p3idcz|t3IDCz／p3IDCz 的无硼扩展与自旋振动耦合]]
- [[chen-preprint-nicz-deep-blue|双氮掺杂 NICz 骨架与深蓝 MR-TADF 的预印本研究]]
- [[lee-2025-nicz-biluminescence|含氮吲哚并咔唑的延迟荧光与室温磷光]]
:::

::: wiki-sources
[^1]: BisICz 系列的自旋–振动耦合与深蓝 OLED，[电子页 6，Fig. 5 mCP/TSPO1 混合主体器件](../raw/imports/papers/patil-2021-bisicz.pdf#page=6)。
[^2]: 二吲哚并咔唑发射体 DiICzMes4，[电子页 11，DPEPO 超荧光器件数据与低亮度测量讨论](../raw/imports/papers/hall-2022-diicz.pdf#page=11)。
[^3]: t3IDCz／p3IDCz 的无硼扩展与自旋振动耦合，[电子页 5，混合主体 1 wt% 器件与光谱宽度](../raw/imports/papers/lee-2022-p3idcz.pdf#page=5)。
[^4]: BisICz 系列的自旋–振动耦合与深蓝 OLED，[电子页 7，21 nm 线宽与 CIE (0.15, 0.05) 深蓝坐标讨论](../raw/imports/papers/patil-2021-bisicz.pdf#page=7)。
[^5]: t3IDCz／p3IDCz 的无硼扩展与自旋振动耦合，[电子页 7，Table 3 双极主体与 DMAC-DPS 敏化对照](../raw/imports/papers/lee-2022-p3idcz.pdf#page=7)。
[^6]: 双氮掺杂 NICz 骨架与深蓝 MR-TADF 的预印本研究，[电子页 15，Table 2 SiCz 与 DPEPO 主体器件对照](../raw/imports/papers/chen-preprint-nicz-deep-blue.pdf#page=15)。
[^7]: 含氮吲哚并咔唑的延迟荧光与室温磷光，[电子页 12，0.1 wt% PMMA 膜双发光与时间门控光谱](../raw/imports/papers/lee-2025-nicz-biluminescence.pdf#page=12)。
:::
