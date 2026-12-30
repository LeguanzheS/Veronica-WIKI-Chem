---
page_id: single-vs-double-boron-acridine-czcrs.md
title: 从单硼扩成双硼或拉长共轭轴，为什么有的骨架效率翻十倍、有的反而 RISC 变慢八倍？
aliases:
  - 单硼与双硼 DTACrs／CzCrs／SBON–DBSN／DB-DFN 的反向动力学与效率走向
keywords:
  - 单硼双硼对照
  - 1B-CzCrs
  - 2B-DTACrs
  - DBON
  - DB-DFN
  - 线性共轭扩展
---

# 从单硼扩成双硼或拉长共轭轴，为什么有的骨架效率翻十倍、有的反而 RISC 变慢八倍？

## 简介

::: wiki-intro
将同一氮／氧／硫杂芳骨架从单硼扩增为双硼，常被经验性地视为加速 RISC 与提效的标准动作。然而四组严格同主体同浓度的配对实验证明：双硼化在柔性芳胺吖啶框架中虽使峰值 EQE 跃升逾十倍，在咔唑刚性稠合的同类框架中却把薄膜 k_RISC 压低八倍并拉低器件效率，继续沿线性轴过度扩展共轭同样会导致效率折返。[^1][^2][^3][^4]
:::

::: wiki-infobox
- 四组同主体配对：1B/2B-DTACrs（mCP 5%）、1B/2B-CzCrs（mCP 5%）、SBON/SBSN 对 DBON/DBSN（mCBP 4%）、SB-DOP 至 DB-DFNP（SiTRzCz2 3%）
- 关键机制对比：对称双硼化削弱咔唑局域 T₂ 态自旋轨道耦合；线性电荷转移过度延伸触发非辐射损耗与滚降
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [1B-CzCrs](/molecules/LIB-6204DA2264EB6E8F) |
| 分子与性质 | [2B-CzCrs](/molecules/LIB-10FFA30F7F1FB72E) |
| 分子与性质 | [2B-DTACrs](/molecules/LIB-998CEFAF5143DBDE) |
| 分子与性质 | [SBON](/molecules/LIB-DF04115AB2D4BEBF) |
| 分子与性质 | [SBSN](/molecules/LIB-E1A0FA538D72687D) |
| 分子与性质 | [DBON](/molecules/LIB-B9DB68696DE6BEA0) |
| 分子与性质 | [DBSN](/molecules/LIB-F26CA4D7E451E5B2) |

## 芳胺吖啶与咔唑稠合框架中单／双硼排序的完全反转

将[[chan-2022-dtacrs|Chan 等的 1B-DTACrs／2B-DTACrs]] 与[[weerasinghe-2024-czcrs-boron|Weerasinghe 等将其芳胺稠合为咔唑后的 1B-CzCrs／2B-CzCrs]] 并排阅读，可以看到完全相反的单／双硼优劣次序：在前期 DTACrs 系列中，单硼 1B-DTACrs 缺乏可辨延迟荧光，mCP∶5 wt% 器件最大 EQE 仅 1.31%（440 nm／30 nm），双硼化后的 2B-DTACrs 激活 TADF 并将最大 EQE 推升逾 11 倍至 14.8%（447 nm／26 nm）。然而把外围稠合为咔唑后，不对称单硼 1B-CzCrs 因咔唑上含有更丰富的 T₂ 局域激发成分，气相 S₁–T₁ SOC（0.1187 对 0.0592 cm⁻¹）与 5 wt% mCBP 膜拟合 k_RISC（3.36 × 10³ 对 0.41 × 10³ s⁻¹）均显著高于对称双硼 2B-CzCrs；在相同 mCP∶5 wt% 蒸镀 OLED 中，单硼 1B-CzCrs 峰值 EQE 达 12.8%（451 nm，CIE y = 0.062），反超双硼 2B-CzCrs 的 8.4%（450 nm，CIE y = 0.143；注意两发射体在 mCP 膜中角分辨取向参数 Θ = 0.43／0.50 略偏竖直，估算出光率低于 20%）。[^1][^5][^2][^6][^7]

| 配对系列与固定发光层 | 单硼代表结果 | 双硼及进一步扩展结果 | 排序走向与物理原因 | 来源 |
|---|---|---|---|---|
| 1B-DTACrs → 2B-DTACrs（mCP 5 wt%） | 440／30 nm，EQE 1.31%（缺 TADF） | 447／26 nm，EQE 14.8% | 双硼化激活延迟发光，峰值提效逾 11 倍 | [^1][^5] |
| 1B-CzCrs → 2B-CzCrs（mCP 5 wt%） | 451 nm，EQE 12.8%（k_RISC 3.36×10³ s⁻¹） | 450 nm，EQE 8.4%（k_RISC 0.41×10³ s⁻¹） | 排序反转：对称双硼化削弱咔唑局域 T₂ SOC | [^2][^6][^7] |
| SBON／SBSN → DBON／DBSN（mCBP 4 wt%） | 466／28 nm（13.7%）；492／31 nm（17.6%） | 510／29 nm（26.7%）；556／43 nm（21.8%） | 双硼红移提效；1,000 cd/m² 下含硫 DBSN（16.9%）反超 DBON（12.0%） | [^3] |
| SB-DOP → DB-DOP → DB-DFN → DB-DFNP（SiTRzCz2 3 wt%） | SB-DOP：CIE (0.13, 0.13) | DB-DOP 37.60% → DB-DFN 42.12% → DB-DFNP 21.03% | 适度双硼共轭达 42.12%（477／30 nm），过度延伸至 493 nm 骤降且滚降剧增 | [^4] |

## 氧硫双硼红移跨度与线性电荷转移扩展的效率折返点

在含氧／硫桥的多环体系中，[[luo-2022-sbon-dbsn|Luo 等在统一 mCBP∶4 wt% 直接器件中比较单硼 SBON／SBSN 与双硼 DBON／DBSN]]：双硼化同时带来红移和峰值 EQE 提升（氧系 13.7%→26.7%，硫系 17.6%→21.8%），且尽管峰值上含氧 DBON 高于含硫 DBSN，在 1,000 与 3,000 cd/m² 工作亮度下含硫 DBSN 却凭借更快三重态利用反超（16.9%／12.5% 对 12.0%／7.15%）。[[chen-2026-db-dfn|Chen 等在统一 SiTRzCz2∶3 wt% 直接器件中从单硼 SB-DOP 逐步延长至双硼 DB-DOP、DB-DFN 与 DB-DFNP]] 则标定了共轭扩展的折返边界：从 DB-DOP（462 nm／40 nm，峰值 37.60%，1,000 cd/m² 16.99%）到适度扩展的 DB-DFN（477 nm／30 nm），谱宽收窄且峰值／1,000 cd/m² EQE 升至本组最高的 42.12%／21.98%；继续延长为 DB-DFNP（493 nm／32 nm）后，峰值与 1,000 cd/m² EQE 反而跌至 21.03% 和 4.34%。[^3][^4]

::: wiki-related
- [[chan-2022-dtacrs|1B-DTACrs 与 2B-DTACrs 的单硼双硼对照]]
- [[weerasinghe-2024-czcrs-boron|咔唑稠合 1B-CzCrs／2B-CzCrs 与深蓝 TADF]]
- [[luo-2022-sbon-dbsn|SBON／SBSN 与 DBON／DBSN 的蓝至黄光器件]]
- [[chen-2026-db-dfn|SB-DOP 至 DB-DFNP 的电荷转移扩展与直接器件]]
:::

::: wiki-sources
[^1]: 1B-DTACrs 与 2B-DTACrs 的单硼双硼对照，[电子页 4，Table 1 与瞬态荧光讨论](../raw/imports/papers/chan-2022-dtacrs.pdf#page=4)。
[^2]: 咔唑稠合 1B-CzCrs／2B-CzCrs 与深蓝 TADF，[电子页 2，Fig. 1 基态与激发态计算](../raw/imports/papers/weerasinghe-2024-czcrs-boron.pdf#page=2) · [电子页 3，Table 1 与 SOC 分析](../raw/imports/papers/weerasinghe-2024-czcrs-boron.pdf#page=3)。
[^3]: SBON／SBSN 与 DBON／DBSN 的蓝至黄光器件，[电子页 7，Table 2：mCBP 4 wt% 四台直接器件峰值与高亮度效率](../raw/imports/papers/luo-2022-sbon-dbsn.pdf#page=7)。
[^4]: SB-DOP 至 DB-DFNP 的电荷转移扩展与直接器件，[电子页 8，Fig. 4 与 Table 2：SiTRzCz2 3 wt% 四组直接器件](../raw/imports/papers/chen-2026-db-dfn.pdf#page=8)。
[^5]: 1B-DTACrs 与 2B-DTACrs 的单硼双硼对照，[电子页 5，Table 2：mCP 5 wt% 器件效率 1.31% 对 14.8%](../raw/imports/papers/chan-2022-dtacrs.pdf#page=5)。
[^6]: 咔唑稠合 1B-CzCrs／2B-CzCrs 与深蓝 TADF，[电子页 4，Table 2 与角分辨 PL 取向参数 Θ 定义](../raw/imports/papers/weerasinghe-2024-czcrs-boron.pdf#page=4)。
[^7]: 咔唑稠合 1B-CzCrs／2B-CzCrs 与深蓝 TADF，[电子页 5，化学前作引文与数据记录](../raw/imports/papers/weerasinghe-2024-czcrs-boron.pdf#page=5)。
:::
