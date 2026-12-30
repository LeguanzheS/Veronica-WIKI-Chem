---
page_id: near-uv-violet-mr.md
title: 近紫外与深紫光多重共振设计
aliases:
  - 近紫外 MR-TADF 发光体
  - 紫光多重共振骨架与高三重态主体
keywords:
  - 近紫外
  - 紫光
  - 膦氧
  - 氧桥硼
  - DPEPO
  - TSPO1
---

# 近紫外与深紫光多重共振设计

## 简介

::: wiki-intro
将多重共振发射推向 375–430 nm 的近紫外与深紫光波段，需要限制共轭长度或引入膦氧（P=O）、氧桥硼（O–B–O）等弱给体／强局域化单元以抬高单重态能级。随之而来的挑战是三重态能级同步升高，器件高度依赖超高三重态主体（mCP、TSPO1、CzSi、DPEPO）且对掺杂浓度极为敏感。[^1][^2][^3]
:::

::: wiki-infobox
- 代表骨架：芳基膦氧桥（CzP2PO）、多氧桥硼氮（DIDOBNA、BOID／BOBF、BO-2CzPh）
- 读表注意：近紫外／紫光区的光度亮度（cd/m²）受视见函数强烈压低，光谱采集电压或低亮度条件需随表记录
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [CzP2PO](/molecules/LIB-40978B34C709591D) |
| 分子与性质 | [tBCzP2PO](/molecules/LIB-7E54ADA5A6CA1C0E) |
| 分子与性质 | [DIDOBNA-N](/molecules/LIB-B33BD2BF70E2D22E) |
| 分子与性质 | [MesB-DIDOBNA-N](/molecules/LIB-EB4568FDB456AABC) |

## 膦氧骨架与多氧桥硼氮骨架的波段覆盖

[[ma-2024-czp2po|Ma 等的 CzP2PO／tBCzP2PO 研究]]利用环内膦氧桥在 mCP 主体中实现低于 385 nm 的近紫外电致发光：10% 掺杂时 CzP2PO 发出 379 nm／34 nm（峰值 EQE 8.01%），叔丁基修饰的 tBCzP2PO 发出 384 nm／32 nm，峰值与 1,000 cd/m² 的 EQE 分别达到 15.1% 与 14.7%（1% 低掺时带宽收窄至 26 nm，峰值 EQE 为 7.59%）。[[suresh-2023-didobna|Suresh 等的 DIDOBNA 系列]]则通过引入额外 MesB 硼位点把发射从深蓝拉入近紫外边界：在 TSPO1／1.5 wt% 器件中，DIDOBNA-N 为 429 nm／70 nm（峰值 EQE 15.2%），MesB-DIDOBNA-N 蓝移收窄至 402 nm／22 nm（峰值 EQE 9.3%）；改用 1:1 CzSi／TSPO1 双主体和 3 wt% 掺杂后，MesB-DIDOBNA-N 在保持 402 nm／21 nm 窄谱的同时将峰值 EQE 提至 16.2%，但 100 cd/m² 时降至 3.5%。[^1][^2]

| 发射体 | 主体与掺杂范围 | EL 峰／FWHM（nm） | 峰值 EQE 与指定亮度表现 | 来源 |
|---|---|---|---|---|
| CzP2PO／tBCzP2PO | mCP，10%（另测 1–20%） | 379／34；384／32 | 8.01%；15.1%（1,000 cd/m² 时 14.7%） | [^1] |
| MesB-DIDOBNA-N | TSPO1 1.5 wt% → CzSi:TSPO1 3 wt% | 402／22 → 402／21 | 9.3% → 16.2%（100 cd/m² 时 3.5%） | [^2] |
| BOID-Cz-Si／BOBF-Cz-Si | DPEPO，1 wt% → 10 wt% | 409／31 → 420／61；404／34 → 433／63 | 5.6% → 22.7%；6.0% → 16.8%（10 cd/m² 测谱） | [^3] |
| BO-2CzPh-2 | DPEPO，1 wt% → 10 wt% | 414／— → 432／50 | 14.3% → 25.6%（100 cd/m² 时 10.1%） | [^4] |

## DPEPO 主体中的提效与浓度展宽权衡

在固定 DPEPO 单主体的两组氧桥硼系列中，[[park-2026-boid-bobf|BOID-Cz-Si／BOBF-Cz-Si]] 与 [[park-2026-bo-2czph|p-BO-2Cz／BO-2CzPh]] 均在 10 cd/m² 统一记录 1、5、10 wt% 器件的 EL 光谱：掺量升至 10 wt% 可显著改善载流子传输并把峰值 EQE 从 5.6%–14.3% 推高至 16.8%–25.6%，但峰位红移 11–29 nm、半峰宽扩大至 50–63 nm。近紫外与紫光区的视见函数权重极低，同样光子通量对应的 cd/m² 读数远小于绿光，跨文比较效率滚降时不能忽视波长红移本身带来的光度亮度放大。[^3][^4]

::: wiki-related
- [[ma-2024-czp2po|CzP2PO／tBCzP2PO 的近紫外发光与掺杂筛选]]
- [[suresh-2023-didobna|DIDOBNA-N／MesB-DIDOBNA-N 从深蓝到近紫外]]
- [[park-2026-boid-bobf|BOID-Cz-Si 与 BOBF-Cz-Si 的紫光浓度对照]]
- [[park-2026-bo-2czph|p-BO-2Cz 与 BO-2CzPh 的紫光构象和浓度系列]]
:::

::: wiki-sources
[^1]: CzP2PO／tBCzP2PO 的近紫外发光与掺杂筛选，[电子页 6，Table 2 mCP 各浓度器件光谱与 EQE](../raw/imports/papers/ma-2024-czp2po.pdf#page=6)。
[^2]: DIDOBNA-N／MesB-DIDOBNA-N 从深蓝到近紫外，[电子页 8，Table 2 TSPO1 单主体与 CzSi/TSPO1 混合主体对比](../raw/imports/papers/suresh-2023-didobna.pdf#page=8)。
[^3]: BOID-Cz-Si 与 BOBF-Cz-Si 的紫光浓度对照，[电子页 7，Table 2 DPEPO 中 1–10 wt% 浓度与 10 cd/m² EL 参数](../raw/imports/papers/park-2026-boid-bobf.pdf#page=7)。
[^4]: p-BO-2Cz 与 BO-2CzPh 的紫光构象和浓度系列，[电子页 8，Table 2 三种发射体在 DPEPO 中的浓度梯度](../raw/imports/papers/park-2026-bo-2czph.pdf#page=8)。
:::
