---
page_id: backbone-spacer-polymer.md
title: 窄带发光聚合物的主链共轭与饱和间隔
aliases:
  - 多重共振发光聚合物连接方式
  - 共轭主链与非共轭间隔 MR 聚合物
keywords:
  - 聚合物
  - 溶液加工
  - 共轭聚合物
  - 聚酰亚胺
  - 效率滚降
---

# 窄带发光聚合物的主链共轭与饱和间隔

## 简介

::: wiki-intro
将多重共振发光单元引入可溶液加工聚合物时，连接拓扑决定了发色核与主链的电子耦合程度：直接嵌入聚咔唑共轭主链容易伴随主链残余短波峰或激子离域红移，而采用饱和硅碳间隔基或非共轭聚酰亚胺主链能隔离发色核电子结构，但仍受链内单元密度与高亮度滚降制约。[^1][^2][^3]
:::

::: wiki-infobox
- 三类拓扑：聚咔唑共轭主链、Si–C 饱和间隔悬挂／嵌入、非共轭聚酰亚胺共聚
- 易混口径：共聚物链内投料摩尔／质量百分比 vs 发光层中聚合物占主体的掺杂质量分数
:::

## 主链共轭与饱和间隔的光谱及滚降差异

[[luo-2024-pczdbn-polymer|Luo 等的 PCzDBN]] 与 [[wang-2024-pcztbn-polymers|Wang 等的 PCzTBN]] 将 MR 发色核嵌入共轭聚咔唑主链：PCzTBN1／3／5 纯膜除 505–517 nm 的 MR 长波主峰外，还出现 400–453 nm 的主链短波峰，需在 SimCP2 中按 70 或 30 wt% 调优以抑制残余发射（PCzTBN5 峰值 EQE 22.2%，1,000 cd/m² 时 4.0%）。[[hua-2025-psi-polymers|Hua 等的 PSi1／PSi3／PSi6]] 改用饱和 Si–C 间隔基阻断共轭，mCP／30 wt% PSi3 薄膜 PLQY 达 97 ± 1%，直接溶液器件峰值 EQE 升至 28.8%（加入 10 wt% 5Cz-TRZ 敏化后为 30.2%），但在 1,000 cd/m² 下两套配方仍降至 2.2% 与 3.3%，说明隔离主链共轭并不能单独消除高分子发光层的高电流激子湮灭。[^4][^2][^1][^5]

| 聚合物体系 | 链结构特征 | 发光层优化配方 | EL 峰／FWHM（nm） | 峰值与高亮度 EQE（%） | 来源 |
|---|---|---|---|---|---|
| PCzDBN3 | 共轭聚咔唑主链 | 3Cz2BN: 70 wt% 聚合物 | 479／28 | 17.9（峰值）／4.0（500 cd/m²） | [^4] |
| PCzTBN5 | 共轭聚咔唑主链 | SimCP2: 30 wt% 聚合物 | 511／— | 22.2（峰值）／4.0（1,000 cd/m²） | [^6] |
| PSi3 | Si–C 饱和间隔基 | mCP: 10 wt% 5Cz-TRZ: 20 wt% PSi3 | 506／44 | 30.2（峰值）／3.3（1,000 cd/m²） | [^5] |
| TPOBN5%／10% | 非共轭半芳香聚酰亚胺 | 链内 5% 与 10% 单元组成系列 | —／33 → 47 | 25.3 → 9.5（峰值） | [^3][^7] |

## 链内单元含量与成膜掺杂比例不可混算

[[bian-2026-tpobn-polyimides|Bian 等的半芳香聚酰亚胺 TPOBN 系列]]以 TPOBN1%、3%、5%、10% 标记聚合物链内的发光单元组成：当单元含量从 5% 增至 10% 时，峰值 EQE 由 25.3% 跌至 9.5%，EL 半峰宽由 33 nm 扩至 47 nm。这里的百分数指合成阶段的共聚组成，另有独立的薄膜成膜配比，不能直接与小分子 OLED 中的客体掺杂质量分数（wt%）混排在同一浓度横轴上。[^3][^7]

::: wiki-related
- [[hua-2025-psi-polymers|PSi1／PSi3／PSi6 的聚合物窄带发光与溶液器件]]
- [[wang-2024-pcztbn-polymers|PCzTBN 共轭聚合物的溶液加工器件]]
- [[luo-2024-pczdbn-polymer|PCzDBN 共轭聚合物的溶液蓝光器件]]
- [[bian-2026-tpobn-polyimides|半芳香聚酰亚胺 TPOBN 的发光单元含量与器件]]
:::

::: wiki-sources
[^1]: PSi1／PSi3／PSi6 的聚合物窄带发光与溶液器件，[电子页 5，Table 1 纯膜与 mCP 掺杂膜光物理](../raw/imports/papers/hua-2025-psi-polymers.pdf#page=5)。
[^2]: PCzTBN 共轭聚合物的溶液加工器件，[电子页 5，Table 1 溶液与纯膜双峰光谱](../raw/imports/papers/wang-2024-pcztbn-polymers.pdf#page=5)。
[^3]: 半芳香聚酰亚胺 TPOBN 的发光单元含量与器件，[电子页 8，共聚组成窗口与聚集展宽讨论](../raw/imports/papers/bian-2026-tpobn-polyimides.pdf#page=8)。
[^4]: PCzDBN 共轭聚合物的溶液蓝光器件，[电子页 7，Table 2 器件效率与初始 200 cd/m² LT50](../raw/imports/papers/luo-2024-pczdbn-polymer.pdf#page=7)。
[^5]: PSi1／PSi3／PSi6 的聚合物窄带发光与溶液器件，[电子页 7，Table 2 直接组与 5Cz-TRZ 三元敏化器件](../raw/imports/papers/hua-2025-psi-polymers.pdf#page=7)。
[^6]: PCzTBN 共轭聚合物的溶液加工器件，[电子页 6，Table 2 SimCP2 优化掺杂器件数据](../raw/imports/papers/wang-2024-pcztbn-polymers.pdf#page=6)。
[^7]: 半芳香聚酰亚胺 TPOBN 的发光单元含量与器件，[电子页 7，Table 2 四种组成器件表](../raw/imports/papers/bian-2026-tpobn-polyimides.pdf#page=7)。
:::
