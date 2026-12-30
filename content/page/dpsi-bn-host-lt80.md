---
page_id: dpsi-bn-host-lt80.md
title: 硅桥蓝光发射体换主体后，峰值效率与 LT80 的优劣次序一致吗？
aliases:
  - DPSi-BN 系列的主体效应与 LT80 估算边界
keywords:
  - DPSi-BN
  - DPSi-Ph-BN
  - DPSi-DBF-BN
  - LT80
  - t-DABNA
---

# 硅桥蓝光发射体换主体后，峰值效率与 LT80 的优劣次序一致吗？

## 简介

::: wiki-intro
在硼氮蓝光骨架中引入硅桥可在同一主体内把薄膜量子产率提至接近 100%，但更换主体即可带来 7 个百分点的峰值效率跳变；而在工作亮度 EQE 相近的硅桥衍生物与 t-DABNA 之间，运行寿命 LT80 仍可沿着相反方向分化。[^1][^2]
:::

::: wiki-infobox
- 研究对象：DPSi-BN、DPSi-Ph-BN、DPSi-DBF-BN 与对照 DABNA-1／t-DABNA
- 对照边界：两档亮度寿命比值恒为 ~3.36 提示模型幂律折算，不计为两次独立老化实测
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [DABNA-1](/molecules/LIB-A501B12F12E27B46) |
| 分子与性质 | [t-DABNA（Kumada 文未绘结构，核图有歧义）](/molecules/LIB-BEE9CA9E9B6092AA) |

## 同一主体比发射体与同一发射体换主体的两步拆分

[[nemma-dpsi-bn|Nemma 等的会议报告]]先在固定 3 wt% mCBPCN 主体中对比 DABNA-1 与硅桥 DPSi-BN：积分球 PLQY 从 79% 升至 100%，器件峰值 EQE 从 12% 升至 15%；随后单把 DPSi-BN 的主体从 mCBPCN 换为 mCBP，峰值 EQE 又从 15% 升至 22%。主体更换带来的 7 个百分点增幅甚至超过原主体内硅桥修饰本身的 3 个百分点增幅。[^1]

| 文献与发射体 | 主体条件 | 效率读数（%） | 表列 LT80（1,000 cd/m²） | 来源 |
|---|---|---|---|---|
| DABNA-1 vs DPSi-BN（Nemma 2023） | mCBPCN，3 wt% | 峰值 EQE: 12 vs 15（膜 PLQY 79 vs 100） | 未报告老化曲线 | [^1] |
| DPSi-BN 换主体（Nemma 2023） | mCBP | 峰值 EQE: 22 | 未报告老化曲线 | [^1] |
| t-DABNA（Kumada 2025） | 同文统一老化架构 | 1,000 cd/m² EQE: 18.0 | 76.7 h | [^2] |
| DPSi-Ph-BN（Kumada 2025） | 同文统一老化架构 | 1,000 cd/m² EQE: 18.2 | 52.2 h（短于 t-DABNA） | [^2] |
| DPSi-DBF-BN（Kumada 2025） | 同文统一老化架构 | 1,000 cd/m² EQE: 20.9 | 111 h（长于 t-DABNA） | [^2] |

## 相近工作亮度效率下的寿命分叉与折算核查

[[kumada-dpsi-bn-lt80|Kumada 等进一步对比苯基修饰 DPSi-Ph-BN、二苯并呋喃修饰 DPSi-DBF-BN 与 t-DABNA]]：在 1,000 cd/m² 工作点，DPSi-Ph-BN（18.2%）与 t-DABNA（18.0%）效率几乎完全一致，但 LT80 却从 t-DABNA 的 76.7 h 缩短至 52.2 h；改接二苯并呋喃的 DPSi-DBF-BN 才把 1,000 cd/m² EQE 提至 20.9%、LT80 延长至 111 h。此外，用该表 500 cd/m² 的 LT80 除以 1,000 cd/m² 的 LT80，三台器件比值均约等于 3.36（即 2¹·⁷⁵），表注也说明含加速参数估算。[^3][^2]

## 证据边界

一不能把 DPSi-DBF-BN 的长寿命泛化为“硅桥结构天然更耐老化”（同系列的 DPSi-Ph-BN 寿命短于无硅 t-DABNA）；二不能将表中 500 与 1,000 cd/m² 两列 LT80 当作两套独立恒流寿命实验重复入库；三要注意 Kumada 等文的 Fig. 1 仅绘出 DABNA-1（R=H）与 tCzBN（R=tBu）而未绘出参照器件 t-DABNA 的化学结构，结构核图库已对该文与 t-DABNA 的图名对应标明“图名有歧义”。

::: wiki-related
- [[nemma-dpsi-bn|硅桥 DPSi-BN 在两种主体中的蓝光器件效率]]
- [[kumada-dpsi-bn-lt80|硅桥蓝光发射体的 LT80 与效率排序]]
- [[silicon-germanium-host-bridge|硅桥发射体与硅锗激基复合物主体]]
- [[lifetime-extrapolation|OLED 亮度加速寿命外推]]
:::

::: wiki-sources
[^1]: 硅桥 DPSi-BN 在两种主体中的蓝光器件效率，[电子页 1，22p-D903-7 mCBPCN 与 mCBP 器件效率比较](../raw/imports/papers/nemma-dpsi-bn.pdf#page=1)。
[^2]: 硅桥蓝光发射体的 LT80 与效率排序，[电子页 7，表 2 1,000 cd/m² EQE 与两档 LT80 估算说明](../raw/imports/papers/kumada-dpsi-bn-lt80.pdf#page=7)。
[^3]: 硅桥蓝光发射体的 LT80 与效率排序，[电子页 5，寿命测试条件与衰减讨论](../raw/imports/papers/kumada-dpsi-bn-lt80.pdf#page=5)。
:::
