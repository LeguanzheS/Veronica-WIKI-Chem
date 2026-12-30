---
page_id: targeted-donor-azepine-deuteration.md
title: 外围接入氮杂七元环或定点氘代给体，蓝移、提效与长寿命能同时在同一台器件上兑现吗？
aliases:
  - 氮杂七元环（Azepine）修饰与给体定点氘代的色度、浓度及寿命拆分
keywords:
  - 氮杂七元环
  - 定点氘代
  - tCzPAzBN
  - BN-pCzPhD
  - ν-DABNA-Az2
  - CIE y
---

# 外围接入氮杂七元环或定点氘代给体，蓝移、提效与长寿命能同时在同一台器件上兑现吗？

## 简介

::: wiki-intro
将非平面的氮杂七元环（azepine／二苯并氮杂卓）并入或接枝到多重共振骨架，既可用于调节前线轨道离域实现深蓝至纯绿调色，又常与给体靶向氘代（C–D 替换）联用以压制高频非辐射振动和化学老化。跨文核对显示，最高效率、最深蓝色坐标与氘代寿命记录往往分属不同掺量或专门的器件堆栈。[^1][^2][^3][^4]
:::

::: wiki-infobox
- 修饰轴线：给体靶向氘代（BN-pCzPh → BN-pCzPhD、tCzPAzBN-d10）、氮杂七元环修饰 ν-DABNA／BBCz-SB／BNCz
- 核查红线：代表器件值与多台均值分列、CIE y = 0.060 不可按标题记为严格 < 0.06、寿命器件与效率表器件架构未必相同
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [tCzAzBN](/molecules/LIB-50E2F389D22C021D) |
| 分子与性质 | [tCzPAzBN](/molecules/LIB-5BC0EBE397A85FF6) |
| 分子与性质 | [DMACPTC 敏化剂](/molecules/LIB-92CED3A16EE926B4) |

## 给体定点氘代的同掺量配对与专门寿命堆栈区分

在严格固定掺量的氢／氘同位素配对中，[[bnpczphd-2026-deuterated-donor|6 wt% 掺杂的 BN-pCzPh 与给体靶向氘代 BN-pCzPhD 对照]]显示，氘代将峰值 EQE 从 33.6% 提升至 37.6%（EL 由 496 nm／32 nm 微移至 500 nm／34 nm），但该无敏化绿光器件在 1,000 cd/m² 下的 EQE 仍降至 14.7%，提示单纯抑制 C–H 非辐射振动并不能替代快自旋回收或敏化层来消除高电流三重态湮灭。在[[chen-2025-azepine-blue|Chen 等的氮杂七元环蓝光研究中]]，2 wt% tCzAzBN 与 tCzPAzBN 在 mCPCN 直接器件中的代表峰值 EQE 分别为 18.7% 和 35.2%（473 nm／25 nm）；加入 20 wt% DMACPTC 敏化后代表器件升至 40.1%（重复器件均值 40.6 ± 1.0%，带宽增至 29 nm），而文中报告氘代体 tCzPAzBN-d10 在初始 1,000 cd/m² 下 LT50 = 86 h 则采用了专门针对稳定性优化的器件结构，抄录时不能把 40.1% 效率器件与 86 h 寿命器件误作同一台样品。[^1][^2][^5]

| 分子系列与修饰特征 | 样品配方与测试亮度口径 | EL 峰／FWHM 或 CIE | 效率与寿命读数 | 来源 |
|---|---|---|---|---|
| BN-pCzPh → BN-pCzPhD | 固定 6 wt% 直接绿光对照 | 496／32 → 500／34 nm | 峰值 EQE：33.6% → 37.6%（氘代组 1,000 cd/m² 14.7%） | [^1] |
| tCzAzBN 对 tCzPAzBN | mCPCN 2 wt% 直接 → +20% DMACPTC | tCzPAzBN：473／25 → 473／29 nm | 直接代表 EQE 18.7% 对 35.2%；敏化 40.1%（均值 40.6±1.0%） | [^2] |
| tCzPAzBN-d10（氘代寿命组） | 专门寿命器件架构 | 蓝光（与效率表堆栈区分） | 初始 1,000 cd/m² 下 LT50 = 86 h | [^5] |
| ν-DABNA-Az1／Az2／Az3（作者稿） | 1,000 cd/m² 测光谱；100 cd/m² 测寿命 | Az1 (0.136, 0.083)；Az2 (0.140, 0.060) | 高掺量缓滚降、低掺量保色纯；0.060 勿标作严格 < 0.060 | [^3][^6] |
| m-PAz-BNCz 等四分子（预印本） | BNCz 氮杂七元环修饰（甲苯 ~520 nm） | EL 528 nm／37 nm | 峰值 EQE 36.2% | [^4][^7] |

## 氮杂七元环在不同母核上的色移方向与三位小数色度核查

氮杂七元环并非固定方向的“蓝移基团”：在[[mamada-dabna-az-manuscript|Mamada 等修饰 ν-DABNA 的作者手稿]]中，非平面七元环削弱外围给电子共轭使发射走向深蓝，ν-DABNA-Az1 与 Az2 在 1,000 cd/m² 下的色坐标分别为 (0.136, 0.083) 和 (0.140, 0.060)（注意手稿标题虽写“for CIEy below 0.06”，正文三位有效数字实为 0.060，且寿命曲线另从 100 cd/m² 起测，高掺量缓滚降与低掺量保深蓝色度不可兼得）；相反，在[[huang-2024-azepine-bncz-preprint|修饰单硼 BNCz 核的 ChemRxiv 预印本]]（及[[li-bo-tba-thesis|双 B–O 融合与七元环给体学位研究]]）中，外围氮杂七元环扩展前线轨道离域，反而将甲苯发光红移至约 520 nm（m-PAz-BNCz 绿光器件 EL 528 nm／37 nm，峰值 EQE 36.2%）。因此必须按所接母核的前线轨道节点位置判断波长移动方向。[^3][^6][^4][^7]

::: wiki-related
- [[bnpczphd-2026-deuterated-donor|BN-pCzPh 给体靶向氘代的绿光器件]]
- [[chen-2025-azepine-blue|氮杂七元环工程与蓝光 tCzPAzBN 器件]]
- [[mamada-dabna-az-manuscript|七元含氮环修饰 ν-DABNA 的蓝移和浓度取舍]]
- [[huang-2024-azepine-bncz-preprint|氮杂七元环修饰 BNCz 的绿光与器件]]
- [[deuteration-lifetime-location|氘代位点与器件寿命增益的关系]]
:::

::: wiki-sources
[^1]: BN-pCzPh 给体靶向氘代的绿光器件，[电子页 3，Fig. 4 相关器件正文：6 wt% 同掺量氢／氘对照](../raw/imports/papers/bnpczphd-2026-deuterated-donor.pdf#page=3)。
[^2]: 氮杂七元环工程与蓝光 tCzPAzBN 器件，[电子页 10，Table 2：直接与 DMACPTC 敏化代表器件及均值](../raw/imports/papers/chen-2025-azepine-blue.pdf#page=10)。
[^3]: 七元含氮环修饰 ν-DABNA 手稿，[电子页 10，Az1／Az2 三位小数色坐标与掺量滚降取舍](../raw/imports/papers/mamada-dabna-az-manuscript.pdf#page=10)。
[^4]: 氮杂七元环修饰 BNCz 的绿光与器件，[电子页 2，四种衍生物甲苯约 520 nm 光谱概述](../raw/imports/papers/huang-2024-azepine-bncz-preprint.pdf#page=2)。
[^5]: 氮杂七元环工程与蓝光 tCzPAzBN 器件，[电子页 9，tCzPAzBN-d10 专门寿命器件 LT50 = 86 h 正文](../raw/imports/papers/chen-2025-azepine-blue.pdf#page=9)。
[^6]: 七元含氮环修饰 ν-DABNA 手稿，[电子页 11，图 3：1,000 cd/m² 光谱与 100 cd/m² 起始寿命条件](../raw/imports/papers/mamada-dabna-az-manuscript.pdf#page=11)。
[^7]: 氮杂七元环修饰 BNCz 的绿光与器件，[电子页 22，Conclusion：m-PAz-BNCz 528 nm／37 nm 与 36.2% EQE](../raw/imports/papers/huang-2024-azepine-bncz-preprint.pdf#page=22)。
:::
