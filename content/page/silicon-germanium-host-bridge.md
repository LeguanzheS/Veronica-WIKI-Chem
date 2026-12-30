---
page_id: silicon-germanium-host-bridge.md
title: 硅桥发射体与硅锗激基复合物主体
aliases:
  - 第 IVA 族硅锗修饰发光层
  - 含硅含锗主体与硅桥 MR 发射体
keywords:
  - 硅桥
  - 锗
  - 激基复合物
  - 主体材料
  - LT80
  - LT50
---

# 硅桥发射体与硅锗激基复合物主体

## 简介

::: wiki-intro
硅、锗等第 IVA 族四面体原子在多重共振 OLED 发光层中承担两类截然不同的角色：一是作为发光体骨架内的 sp³ 硅桥锁定刚性并阻断过度共轭，二是引入主体或双组分激基复合物共主体中调节载流子平衡、重原子自旋轨道耦合与向终端客体的 Förster 传能。[^1][^2][^3]
:::

::: wiki-infobox
- 两类角色：发射体分子内 sp³ 硅桥 vs 主体／激基复合物共主体中的 C／Si／Ge 中心
- 比较前提：区分单分子主体与双组分激基复合物主体，且不可混排 LT80 与 LT50
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [t-DABNA](/molecules/LIB-BEE9CA9E9B6092AA) |
| 分子与性质 | [ν-DABNA](/molecules/LIB-825A000A545C13BC) |
| 分子与性质 | [ω-DABNA](/molecules/LIB-806D48FCDE8A9934) |

## 发射体内的硅桥修饰与主体内的硅取代

在发射体一侧，[[nemma-dpsi-bn|Nemma 等的 DPSi-BN 会议摘要]]报告 3 wt% mCBPCN 掺杂膜中 DPSi-BN 积分球 PLQY 达 100%（DABNA-1 对照为 79%），器件峰值 EQE 从 mCBPCN 中的 15% 提高到 mCBP 中的 22%；[[kumada-dpsi-bn-lt80|Kumada 等的硅桥衍生物研究]]进一步表明，1,000 cd/m² 下 DPSi-Ph-BN（18.2%）与 t-DABNA（18.0%）效率几乎持平，但表列 LT80 分别为 52.2 与 76.7 h，改用二苯并呋喃修饰的 DPSi-DBF-BN 才同时达到 20.9% 与 111 h。在单分子主体一侧，[[park-2023-tdba-si|Park 等的含硅 DOBNA 主体研究]]固定 2 wt% ν-DABNA（EL 均为 465 nm／18 nm），发现双硅取代 mTDBA-2Si 虽有 38.1% 峰值 EQE，1,000 cd/m² 时却跌至 16.6%，而单硅 TDBA-Si 在 36.2% 峰值下于 1,000 cd/m² 保持 31.3%。硅原子的数量和取代位置并非越多越优。[^1][^4][^2]

| 发光层角色与文献 | 固定组分与对照变量 | 1,000 cd/m² EQE（%） | 寿命读数及口径 | 来源 |
|---|---|---|---|---|
| 硅桥发射体（Kumada 2025） | DPSi-Ph-BN／DPSi-DBF-BN／t-DABNA | 18.2／20.9／18.0 | LT80 = 52.2／111／76.7 h（含估算说明） | [^4] |
| 含硅单主体（Park 2023） | 2 wt% ν-DABNA；TDBA-Si vs mTDBA-2Si | 31.3 vs 16.6 | 正文未并列同表寿命 | [^2] |
| 锗／硅／碳激基复合物主体（Zhang 2026） | 1 wt% ν-DABNA；Ge vs Si vs C 共主体 | 32.8／22.4／19.7 | — | [^3] |
| 锗／硅／碳激基复合物主体（Zhang 2026） | 1 wt% ω-DABNA；Ge vs Si vs C 共主体 | 33.4／24.7／21.7 | LT50 = 241.1 vs 207.8 h（Ge vs Si） | [^3][^5] |

## 碳／硅／锗同族激基复合物主体的重原子加速

[[zhang-2026-ge-exciplex|Zhang 等的含锗激基复合物主体研究]]在 0.50:0.49:0.01 的双主体:客体配比下，系统对照了碳、硅、锗三组同构激基复合物共主体掺杂 1 wt% t-DABNA、ν-DABNA 或 ω-DABNA（注：Zhang 文明确测试 t-DABNA，而 Kumada 文 Fig. 1 仅绘 DABNA-1 与 tCzBN 未绘 t-DABNA 结构，核图库已对后者标“图名有歧义”）：在 ν-DABNA 与 ω-DABNA 上，锗共主体将 5,000 cd/m² 的高亮度 EQE 分别保持在 24.4% 与 23.9%（碳共主体仅 3.2% 与 9.9%），并将 ω-DABNA 在初始 1,000 cd/m² 下的 LT50 从硅主体的 207.8 h 延长到 241.1 h；但在更短波长的 t-DABNA 上，因主体到客体传能不完全，锗与硅主体的 LT50 仅为 8.8 与 9.0 h。主体中的重原子效应高度依赖主客体能级与光谱重叠匹配。[^6][^3][^5]

::: wiki-related
- [[nemma-dpsi-bn|硅桥 DPSi-BN 在两种主体中的蓝光器件效率]]
- [[kumada-dpsi-bn-lt80|硅桥蓝光发射体的 LT80 与效率排序]]
- [[park-2023-tdba-si|含硅 DOBNA 主体对 ν-DABNA 蓝光器件的影响]]
- [[zhang-2026-ge-exciplex|含锗激基复合物主体的蓝绿 OLED]]
- [[excited-complex|激基复合物]]
:::

::: wiki-sources
[^1]: 硅桥 DPSi-BN 在两种主体中的蓝光器件效率，[电子页 1，mCBPCN 与 mCBP 中的 PLQY 及峰值 EQE](../raw/imports/papers/nemma-dpsi-bn.pdf#page=1)。
[^2]: 含硅 DOBNA 主体对 ν-DABNA 蓝光器件的影响，[电子页 7，Table 3 六种主体的峰值与指定亮度 EQE](../raw/imports/papers/park-2023-tdba-si.pdf#page=7)。
[^3]: 含锗激基复合物主体的蓝绿 OLED，[电子页 5，Table 1 锗／硅／碳三组共主体器件效率对照](../raw/imports/papers/zhang-2026-ge-exciplex.pdf#page=5)。
[^4]: 硅桥蓝光发射体的 LT80 与效率排序，[电子页 7，表 2 1,000 cd/m² 效率与两档 LT80 估算注记](../raw/imports/papers/kumada-dpsi-bn-lt80.pdf#page=7)。
[^5]: 含锗激基复合物主体的蓝绿 OLED，[电子页 4，初始 1,000 cd/m² 下的 LT50 对比与传能讨论](../raw/imports/papers/zhang-2026-ge-exciplex.pdf#page=4)。
[^6]: 含锗激基复合物主体的蓝绿 OLED，[电子页 3，0.50:0.49:0.01 共主体与客体配比说明](../raw/imports/papers/zhang-2026-ge-exciplex.pdf#page=3)。
:::
