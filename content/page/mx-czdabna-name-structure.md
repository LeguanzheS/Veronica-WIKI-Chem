---
page_id: mx-czdabna-name-structure.md
title: 二甲苯基从一处增至三处，高亮度超荧光提升时怎样核对主名与结构？
aliases:
  - mono／tri-mx-CzDABNA 位阻超荧光与结构标签核验
keywords:
  - mono-mx-CzDABNA
  - tri-mx-CzDABNA
  - DPMX-CzDABNA
  - 位阻
  - 分子身份
---

# 二甲苯基从一处增至三处，高亮度超荧光提升时怎样核对主名与结构？

## 简介

::: wiki-intro
在 CzDABNA 外围增加间二甲苯基位阻可同时压窄超荧光光谱并把 1,000 cd/m² 效率提高三倍以上；但公开汇编库中该对同文分子曾出现主名称与实际取代基个数疑似颠倒的情况，回查构效关系前必须先对回原文结构图。[^1][^2]
:::

::: wiki-infobox
- 研究对象：mono-mx-CzDABNA、tri-mx-CzDABNA 与高掺蓝光／白光终端 DPMX-CzDABNA
- 核图警示：LIB-A25FD4DF8897CDBB 与 LIB-B7BACAF1C6B3C54D 在结构核图中已标“图名有歧义”，按原文图号核对取代数
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [库条目 LIB-A25FD4DF8897CDBB（图名有歧义）](/molecules/LIB-A25FD4DF8897CDBB) |
| 分子与性质 | [库条目 LIB-B7BACAF1C6B3C54D（图名有歧义）](/molecules/LIB-B7BACAF1C6B3C54D) |
| 分子与性质 | [DPMX-CzDABNA](/molecules/LIB-4D281A494C448A9B) |

## 同一 PPCzTrz 敏化配方下的谱宽与高亮度效率分野

[[ravindran-2023-mx-czdabna|Ravindran 等在 mCBP 中比较单二甲苯基 mono-mx-CzDABNA 与三二甲苯基 tri-mx-CzDABNA]]：3 wt% 二元掺杂膜的 PLQY 从 83% 升至 91%，延迟寿命分别为 3.70 与 6.70 μs。虽然 tri 衍生物的薄膜延迟寿命略长，但在 mCBP／25 wt% PPCzTrz／3 wt% 终端的超荧光器件中（4 V 测谱），tri-mx-CzDABNA 不仅把 EL 从 481 nm／48 nm 蓝移收窄到 472 nm／34 nm，还将 1,000 cd/m² 的 EQE 从 mono 的 7.8% 大幅拉升至 24.8%（峰值分别为 21.4% 与 26.9%），说明外围多位点位阻阻断敏化剂–终端近程 Dexter 损耗比单纯缩短薄膜延迟寿命更关键。[^1][^2]

| 原文分子代号 | 发光层组成 | EL 峰／FWHM（nm） | 峰值 EQE（%） | 1,000 cd/m² EQE（%） | 来源 |
|---|---|---|---:|---:|---|
| mono-mx-CzDABNA | mCBP: 25 wt% PPCzTrz: 3 wt% 终端 | 481／48（4 V） | 21.4 | 7.8 | [^2] |
| tri-mx-CzDABNA | mCBP: 25 wt% PPCzTrz: 3 wt% 终端 | 472／34（4 V） | 26.9 | 24.8 | [^2] |
| DPMX-CzDABNA（直接蓝光） | SF3-TRZ: 15 wt% 发射体 | 484／29 | 27.4 | — | [^3] |
| DPMX-CzDABNA + BPPZ-DPXZ（单层白光 S4／S5） | SF3-TRZ: 15 wt% 蓝 + 0.4／0.6 wt% 橙 | 全荧光白光 | 35.8（S4） | 27.9（S5） | [^3][^4] |

## 延伸至 15 wt% 蓝光主体与导入结构的核图防错

类似的外围二甲苯基屏蔽还支持高掺杂双色发光：[[hu-2023-dpmx-white|Hu 等的 DPMX-CzDABNA]] 在 SF3-TRZ 中以 15 wt% 高浓度直接作蓝光层仍保 484 nm／29 nm 窄谱与 27.4% 峰值 EQE，并可直接共掺 0.4–0.6 wt% 橙光客体构建单发光层全荧光白光器件。使用分子数据库做自动化构效回归（如统计取代基体积或分子量与 1,000 cd/m² 滚降的相关性）时，须特别留意库内两条外部汇编导入记录：`LIB-A25FD4DF8897CDBB` 主名标为 `tri-mx-CzDABNA` 但 SMILES 连接实含 1 个二甲苯基，而 `LIB-B7BACAF1C6B3C54D` 主名标为 `mono-mx-zDABNA` 但 SMILES 实含 3 个二甲苯基。未对照原文结构图复核前，直接按 SMILES 配对名称会导致构效结论彻底反号。[^3][^4][^1]

::: wiki-related
- [[ravindran-2023-mx-czdabna|mono／tri-mx-CzDABNA 的位阻与高亮度超荧光]]
- [[hu-2023-dpmx-white|DPMX-CzDABNA 的单层与双层全荧光白光器件]]
- [[dexter-transfer|Dexter 能量转移]]
- [[white-emission-layer|白光 OLED 的发光层分区]]
- [[mr-research-lab|分子结构、论文证据与实验条件对照指南]]
:::

::: wiki-sources
[^1]: mono／tri-mx-CzDABNA 的位阻与高亮度超荧光，[电子页 6，Table 1 3 wt% mCBP 掺杂膜光物理与结构对照](../raw/imports/papers/ravindran-2023-mx-czdabna.pdf#page=6)。
[^2]: mono／tri-mx-CzDABNA 的位阻与高亮度超荧光，[电子页 8，Table 2 4 V EL 光谱、峰值与 1,000 cd/m² EQE](../raw/imports/papers/ravindran-2023-mx-czdabna.pdf#page=8)。
[^3]: DPMX-CzDABNA 的单层与双层全荧光白光器件，[电子页 4，Fig. 2 SF3-TRZ 15 wt% 蓝光基准器件](../raw/imports/papers/hu-2023-dpmx-white.pdf#page=4)。
[^4]: DPMX-CzDABNA 的单层与双层全荧光白光器件，[电子页 5，Table 2 单发光层与双发光层白光器件数据](../raw/imports/papers/hu-2023-dpmx-white.pdf#page=5)。
:::
