---
page_id: benzofuran-dbf-dbt-regioisomer-reversal.md
title: 苯并呋喃、二苯并呋喃与二苯并噻吩并入多重共振核，连接位点与对称性为何在 3 wt% 触发效率排名反转？
aliases:
  - 苯并呋喃／二苯并呋喃／二苯并噻吩位置异构与非对称 π 扩展的浓度及效率对照
keywords:
  - 苯并呋喃
  - 二苯并呋喃
  - 二苯并噻吩
  - 位置异构
  - BNFFA
  - A-BFCz
  - tQAO-2DBT
---

# 苯并呋喃、二苯并呋喃与二苯并噻吩并入多重共振核，连接位点与对称性为何在 3 wt% 触发效率排名反转？

## 简介

::: wiki-intro
苯并呋喃（BF）、二苯并呋喃（DBF）与二苯并噻吩（DBT）是构建刚性氧／硫杂芳多重共振骨架的高频模块。六组位置异构与对称／非对称对照证明：杂环连接位点的微小挪动不仅决定蓝绿发射波段，还会在 1→3 wt% 仅两个百分点的浓度跨度内使两个异构体的效率排名完全倒置；而非对称 BFCz 扩展则比对称 S-DBF 更耐 10 wt% 高浓度猝灭。[^1][^2][^3][^4]
:::

::: wiki-infobox
- 对照组合：BNFFA 对 BNFFC（1/2/3 wt%）、DABNA-2/3/4-DBF、非对称 A-BFCz 对 对称 S-DBF、BFCz-B-Cz 对 BFCz-B-O、tQAO-2DBT 对 2DBF、DBTBN-1/2
- 核心现象：BNFFA 在 2 wt% 达 29.8% 到 3 wt% 跌至 16.9%，BNFFC 却在 3 wt% 升至 28.8%；10 wt% 下非对称 A-BFCz（37.2%）远超对称 S-DBF（24.8%）
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [DABNA-2-DBF](/molecules/LIB-8C6690D340E056DE) |
| 分子与性质 | [DABNA-3-DBF](/molecules/LIB-5F39FFF608DE5067) |
| 分子与性质 | [DABNA-4-DBF](/molecules/LIB-0F4DF423D61B6369) |
| 分子与性质 | [tQAO-2DBF](/molecules/LIB-E70EFBFD6FBDA2E9) |
| 分子与性质 | [tQAO-2DBT](/molecules/LIB-49EFB7F3933D36A4) |

## 同主体浓度梯度中的异构体效率倒置与非对称高掺量优势

如果在单一固定掺杂浓度下给位置异构体打分，极易得出片面结论：[[huang-2026-bnffa-bnffc|Huang 等在同一 SiTrzCz2 主体中对苯并呋喃异构体 BNFFA（477 nm／22 nm）与 BNFFC（493 nm／24 nm）连测 1、2、3 wt% 三档]]，1 与 2 wt% 时均为 BNFFA 领先（23.2%、29.8% 对 21.5%、22.6%），但刚升至 3 wt%，BNFFA 峰值 EQE 骤降至 16.9%，BNFFC 反而攀升至 28.8% 实现彻底反超！在对称性与高浓度耐受关系上，[[chen-2026-a-bfcz|Chen 等对比非对称 A-BFCz 与对称 S-DBF]]：SiTRzCz2∶3 wt% 直接器件中两者发射峰相近（456 nm／28 nm 对 455 nm／33 nm），非对称 A-BFCz 峰值与 1,000 cd/m² EQE 均占优（42.8%／18.4% 对 38.7%／14.8%）；把掺量提至 10 wt% 后，非对称 A-BFCz 仍保持 37.2% 峰值 EQE，对称 S-DBF 则跌至 24.8%（PPF∶20% BO5tCz 超荧光架构中 3 wt% 与 10 wt% A-BFCz 峰值为 42.4%／34.8%，2 mA/cm² 恒流 LT80 为 2.78／1.09 h）。而在同一 BFCz 骨架另一侧切换氮氧桥时，[[song-2023-bfcz-asym|BFCz-B-Cz 与 BFCz-B-O]] 在 PhCzBCz∶5 wt% 器件中分别落于 492 nm／42 nm（峰值 EQE 26.0%）与 456 nm／45 nm（11.0%，换用 mCBP／26DCzPPy 后回升至 16.5%／16.3%）。[^1][^3][^5][^6]

| 异构或对称性配对 | 器件主体与掺量条件 | EL 峰／FWHM（nm） | 峰值 EQE 对比（及工作点） | 来源 |
|---|---|---|---|---|
| BNFFA 对 BNFFC（苯并呋喃） | SiTrzCz2，1 → 2 → 3 wt% | 477／22 对 493／24（3 wt%） | BNFFA：23.2%→29.8%→16.9%；BNFFC：21.5%→22.6%→28.8% | [^1] |
| A-BFCz（非对称）对 S-DBF（对称） | SiTRzCz2，3 wt% → 10 wt% 直接 | 3 wt%：456／28 对 455／33 | 3 wt%：42.8%（18.4%@1k）对 38.7%（14.8%@1k）；10 wt%：37.2% 对 24.8% | [^3][^5] |
| BFCz-B-Cz 对 BFCz-B-O | PhCzBCz，5 wt%（后者另测 mCBP） | 492／42 对 456／45 | 26.0% 对 11.0%（BFCz-B-O 换 mCBP 为 16.5%） | [^6] |
| DABNA-2／3／4-DBF | DABNA 核二苯并呋喃位点异构 | DABNA-3-DBF：475／25 | DABNA-3-DBF 峰值 EQE 25.9% | [^2] |
| tQAO-2DBT 对 tQAO-2DBF | 羰基氮核接双 DBT 或双 DBF | —／36 对 —／37 | 28.1% 对 28.9%（含硫 2DBT k_RISC > 10⁵ s⁻¹） | [^4] |
| DBTBN-1 对 DBTBN-2（预印本） | DABNA 核双 DBT 连接位点，三元敏化 | 绿光（直接与敏化分列） | 三元敏化峰值 EQE：31.2% 对 31.9% | [^7] |

## 二苯并呋喃与二苯并噻吩在硼氮核及羰基氮核上的平行对照

当把五元并六元杂环扩展为二苯并呋喃（DBF）与二苯并噻吩（DBT）时：在硼氮核上，[[dabna-2023-dbf-regioisomers|DABNA-2/3/4-DBF 三种连接位点异构体]]以 3-位连接的 DABNA-3-DBF 兼顾 475 nm／25 nm 窄谱与 25.9% 峰值 EQE；[[li-preprint-dbtbn-regioisomers|双 DBT 稠合的绿光异构体 DBTBN-1／2 预印本]]在三元敏化器件中峰值 EQE 均逾 31%（31.2% 与 31.9%）。转到无硼的羰基氮核上，[[tqao-2025-dbt-dbf|tQAO-2DBT 与 tQAO-2DBF]] 同样维持相近的 36 与 37 nm 天蓝半峰宽及 28.1%／28.9% 峰值 EQE，含硫 tQAO-2DBT 则凭借硫重原子效应将 k_RISC 推过 10⁵ s⁻¹ 门槛。[^2][^7][^4]

::: wiki-related
- [[huang-2026-bnffa-bnffc|苯并呋喃发光体 BNFFA 与 BNFFC 的掺量反转]]
- [[dabna-2023-dbf-regioisomers|二苯并呋喃连接位点调节 DABNA 器件光谱]]
- [[chen-2026-a-bfcz|A-BFCz 与 S-DBF 的非对称 π 扩展及高浓度蓝光器件]]
- [[song-2023-bfcz-asym|BFCz-B-Cz 与 BFCz-B-O 的非对称蓝绿发光]]
- [[tqao-2025-dbt-dbf|羰基氮 tQAO 的二苯并噻吩和二苯并呋喃对照]]
- [[li-preprint-dbtbn-regioisomers|双二苯并噻吩稠合 DBTBN-1／2 的绿光器件]]
- [[connectivity-color-lifetime|连接位点异构对波长与寿命的影响]]
:::

::: wiki-sources
[^1]: 苯并呋喃发光体 BNFFA 与 BNFFC 的掺量反转，[电子页 6，Table 1：SiTrzCz2 主体 1／2／3 wt% 排名反转](../raw/imports/papers/huang-2026-bnffa-bnffc.pdf#page=6)。
[^2]: 二苯并呋喃连接位点调节 DABNA 器件光谱，[电子页 5，Fig. 3 与 Table 2：DABNA-3-DBF 475 nm／25 nm 与 25.9% EQE](../raw/imports/papers/dabna-2023-dbf-regioisomers.pdf#page=5)。
[^3]: A-BFCz 与 S-DBF 的非对称 π 扩展，[电子页 9，Fig. 5 与 Table 2：3 wt% 直接器件效率对比](../raw/imports/papers/chen-2026-a-bfcz.pdf#page=9)。
[^4]: 羰基氮 tQAO 的二苯并噻吩和二苯并呋喃对照，[电子页 7，Fig. 5 与 Conclusion 续页：速率与器件谱宽对比](../raw/imports/papers/tqao-2025-dbt-dbf.pdf#page=7)。
[^5]: A-BFCz 与 S-DBF 的非对称 π 扩展，[电子页 10，10 wt% 高浓度直接器件、PPF 超荧光与恒流 LT80](../raw/imports/papers/chen-2026-a-bfcz.pdf#page=10)。
[^6]: BFCz-B-Cz 与 BFCz-B-O 的非对称蓝绿发光，[电子页 3，PhCzBCz 薄膜与优化器件；Table 1 续见第 4 页](../raw/imports/papers/song-2023-bfcz-asym.pdf#page=3)。
[^7]: 双二苯并噻吩稠合 DBTBN-1／2 预印本，[电子页 17，Table 2：直接与三元敏化器件](../raw/imports/papers/li-preprint-dbtbn-regioisomers.pdf#page=17) · [电子页 19，Conclusion](../raw/imports/papers/li-preprint-dbtbn-regioisomers.pdf#page=19)。
:::
