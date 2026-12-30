---
page_id: spirofluorene-diboron-cis-trans-solution.md
title: 螺芴与多螺环接入双硼或氮硼骨架，顺反位点怎样拉开高掺量谱宽和 1,000 cd/m² 效率？
aliases:
  - 螺芴双硼（DB-SF、DBTN-SF）与正交双螺／多螺旋骨架的位点及高亮度对照
keywords:
  - 螺芴
  - 顺反异构
  - DB-SF2
  - DBTN-SF2
  - 正交双螺环
  - 多螺旋给体
---

# 螺芴与多螺环接入双硼或氮硼骨架，顺反位点怎样拉开高掺量谱宽和 1,000 cd/m² 效率？

## 简介

::: wiki-intro
将正交螺芴（spirofluorene）或多螺环笼接入多重共振发色核，旨在利用垂直于共轭平面的刚性芳环阻断 π–π 堆积。五组异构与多螺对照表明：同样带四个正交取代基或螺芴稠合环，顺式与反式（或不同稠合位点）在高掺量谱宽耐受和 1,000 cd/m² 效率保持上可相差三倍以上；而单靠多螺旋拉高水平偶极取向并不能消除慢延迟寿命引发的剧烈滚降。[^1][^2][^3][^4][^5]
:::

::: wiki-infobox
- 异构与螺环家族：螺芴稠合位点（DB-SF1/2）、正交顺反取代（DBTN-SF1/2）、绿光螺锁（LL80/108/125）、正交双螺全色系、Ds/Ts 多螺旋给体
- 关键对比：DB-SF1 对 DB-SF2 在 1,000 cd/m² 下 EQE 为 6.1% 对 20.7%；反式 DBTN-SF2 30 wt% 膜 PLQY >70%；Ts-NBN 峰值 39.1% 但 1,000 cd/m² 跌至 9.6%
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [DB-SF1](/molecules/LIB-D24F6BD39CC1081D) |
| 分子与性质 | [DB-SF2](/molecules/LIB-D2A5FDCF56479F92) |
| 分子与性质 | [DSBO](/molecules/LIB-FBE9261F28756A8C) |
| 分子与性质 | [DSBN](/molecules/LIB-80AB95755503519B) |
| 分子与性质 | [DSBNS](/molecules/LIB-D7BC1301C858C467) |
| 分子与性质 | [Ds-NBO](/molecules/LIB-D62F2EB89F6DAE52) |
| 分子与性质 | [Ts-NBO](/molecules/LIB-881889A845B41A12) |
| 分子与性质 | [Ds-NBN](/molecules/LIB-977751BCF0EF3118) |
| 分子与性质 | [Ts-NBN](/molecules/LIB-1978F62434B4305E) |

## 螺芴稠合位点与顺反多正交取代对浓度猝灭及寿命的分水岭

在蒸镀深蓝双硼体系中，[[xu-2024-db-sf|Ke Xu 等改变螺芴稠合位点得到 DB-SF1 与 DB-SF2]]：两者稀甲苯光谱极近（461 nm／22 nm 对 457 nm／21 nm），但 2 wt% PMMA 膜中 DB-SF2 的 k_RISC 比 DB-SF1 快 2.4 倍（2.4 × 10⁵ 对 1.0 × 10⁵ s⁻¹）；在统一 SiTrzCz2∶5 wt% 直接 OLED 中，DB-SF2 不仅峰值 EQE 更高（39.0% 对 32.2%），1,000 cd/m² 下的 EQE 更拉开逾三倍差距（20.7% 对 6.1%），初始 100 cd/m² LT50 亦翻倍有余（88.6 对 38.5 h；改用 DBFPO∶20% mMDBA-DI∶2% DB-SF2 敏化后 1,000 cd/m² 升至 28.4%，EL 462 nm／29 nm）。[^1][^6][^7]

在溶液加工双硼体系中，[[cheng-2026-dbtn-sf|Cheng 等固定同一双硼核，仅将四个正交位阻基团由顺式（DBTN-SF1）改为反式双侧立体遮蔽（DBTN-SF2）]]：PhCzBCz 薄膜从 1 wt% 增浓至 30 wt% 时，顺式 DBTN-SF1 的 PL 峰红移 13 nm（490→503 nm）、半峰宽由 28 nm 暴增至 49 nm，而反式 DBTN-SF2 仅移 8 nm（488→496 nm）且 30 wt% 膜 PLQY 仍高于 70%；在 PhCzBCz∶10% 5tCzBN∶2% 终端溶液敏化器件中，反式 DBTN-SF2 以 21 nm 窄带实现 31.4% 峰值 EQE，显著优于顺式对照的 30 nm 和 23.4%。[[li-2026-orthogonal-dispiro|正交双螺环全色设计（DSBO／DSBN／DSBNS 等）]] 进一步把双侧正交屏蔽推广至蓝、绿、红三基色，优化器件峰值 EQE 依次达 34.5%、40.4% 和 38.0%。[^2][^8][^4]

| 螺环系列与异构对照 | 发光层与制程 | 光谱与浓度耐受表现 | 峰值／1,000 cd/m² EQE（%） | 来源 |
|---|---|---|---|---|
| DB-SF1 对 DB-SF2（螺芴位点） | SiTrzCz2 5 wt%，蒸镀直接 | 甲苯 461／22 对 457／21 nm | 32.2／6.1 对 39.0／20.7（LT50 38.5 对 88.6 h） | [^1][^6] |
| DBTN-SF1（顺）对 DBTN-SF2（反） | PhCzBCz + 10% 5tCzBN + 2%，旋涂 | 敏化 EL FWHM：30 对 21 nm（反式 30% 膜 PLQY >70%） | 23.4／— 对 31.4／—（无敏化 8% 反式 >20%，25 nm） | [^2][^8] |
| 正交双螺环全色系列 | 蒸镀蓝／绿／红优化配方 | 双侧正交抑制堆积并兼顾偶极取向 | 蓝 34.5%／绿 40.4%／红 38.0%（峰值） | [^4] |
| LL108 对 LL125（螺锁绿光） | DMIC-TRZ 5 wt%，蒸镀直接 | 517／29 对 516／29 nm（PPF 膜高能激发 τ_d ~255–262 μs） | 29.5／9.1 对 24.4／10.4（高亮微幅反转；加 Ir(ppy)₃ 升至 24%–25%@10k） | [^3][^9] |
| Ts-NBO／Ts-NBN（多螺旋给体） | mCBP 5 wt%，蒸镀直接 | 480／27 nm；510／25 nm | 31.5／7.9；39.1／9.6（高水平偶极获高峰值，长延迟致剧烈滚降） | [^5][^10] |

## 高水平取向多螺旋直接器件的高亮滚降与表注核查

螺环化带来高峰值 EQE 并不意味着直接器件就能耐受高电流：[[yang-2025-multispiral|多螺旋给体 Ts-NBO 与 Ts-NBN]] 在 mCBP∶5 wt% 直接器件中峰值 EQE 分别高达 31.5% 与 39.1%（EL 带宽 27 与 25 nm），但因薄膜延迟发光分量较长，到 1,000 cd/m² 时骤降至 7.9% 与 9.6%。同样，[[liu-2025-ll-spiro|螺环锁定绿光系列 LL80／LL108／LL125]] 在常规弱激发下甚至测不出 PPF∶1 wt% 膜延迟分量（需多脉冲高能量激发才测出 240–262 μs，且原表 Table 2 误带甲苯表注，阅读时以正文薄膜条件为准），5 wt% DMIC-TRZ 直接器件中峰值领先的 LL108（29.5% 对 LL125 的 24.4%）在 1,000 cd/m² 下反被微幅反超（9.1% 对 10.4%），直至加入 10 wt% Ir(ppy)₃ 敏化才在 10,000 cd/m² 下维持 24%–25% 高效率。[^5][^10][^3][^9]

::: wiki-related
- [[xu-2024-db-sf|DB-SF1／DB-SF2 的螺芴双硼骨架与深蓝 OLED]]
- [[cheng-2026-dbtn-sf|DBTN-SF1 与 DBTN-SF2 的顺反位阻和溶液器件]]
- [[liu-2025-ll-spiro|LL80／LL108／LL125 螺环锁定的绿光器件]]
- [[li-2026-orthogonal-dispiro|正交双螺环骨架抑制聚集与全色发光]]
- [[yang-2025-multispiral|Ds／Ts 多螺旋给体与 mCBP 直发器件]]
- [[concentration-rate-paradox|高掺杂浓度下的光谱保持与效率滚降悖论]]
:::

::: wiki-sources
[^1]: DB-SF1／DB-SF2 的螺芴双硼骨架与深蓝 OLED，[电子页 5，Fig. 4：甲苯光谱与 2 wt% PMMA 膜 RISC 速率](../raw/imports/papers/xu-2024-db-sf.pdf#page=5)。
[^2]: DBTN-SF1 与 DBTN-SF2 的顺反位阻和溶液器件，[电子页 8，PhCzBCz 1–30 wt% 掺杂薄膜浓度光谱演变](../raw/imports/papers/cheng-2026-dbtn-sf.pdf#page=8)。
[^3]: LL80／LL108／LL125 螺环锁定的绿光器件，[电子页 5，高能激发薄膜瞬态正文](../raw/imports/papers/liu-2025-ll-spiro.pdf#page=5) · [电子页 7，Table 3：DMIC-TRZ 5 wt% 器件](../raw/imports/papers/liu-2025-ll-spiro.pdf#page=7)。
[^4]: 正交双螺环骨架抑制聚集与全色发光，[电子页 7，Conclusion 及器件表：蓝绿红 34.5%／40.4%／38.0% 峰值 EQE](../raw/imports/papers/li-2026-orthogonal-dispiro.pdf#page=7)。
[^5]: Ds／Ts 多螺旋给体与 mCBP 直发器件，[电子页 4，Table 1 与 mCBP 5 wt% 器件结构](../raw/imports/papers/yang-2025-multispiral.pdf#page=4)。
[^6]: DB-SF1／DB-SF2 的螺芴双硼骨架与深蓝 OLED，[电子页 6，SiTrzCz2 5 wt% 直接器件效率与 LT50](../raw/imports/papers/xu-2024-db-sf.pdf#page=6)。
[^7]: DB-SF1／DB-SF2 的螺芴双硼骨架与深蓝 OLED，[电子页 7，Table 2：DBFPO + mMDBA-DI 敏化器件](../raw/imports/papers/xu-2024-db-sf.pdf#page=7)。
[^8]: DBTN-SF1 与 DBTN-SF2 的顺反位阻和溶液器件，[电子页 9，5tCzBN 敏化与无敏化溶液加工器件对照](../raw/imports/papers/cheng-2026-dbtn-sf.pdf#page=9)。
[^9]: LL80／LL108／LL125 螺环锁定的绿光器件，[电子页 8，10 wt% Ir(ppy)3 敏化配方与 10,000 cd/m² 效率范围](../raw/imports/papers/liu-2025-ll-spiro.pdf#page=8)。
[^10]: Ds／Ts 多螺旋给体与 mCBP 直发器件，[电子页 5，Fig. 4：峰值 EQE 与 1,000 cd/m² 滚降分析](../raw/imports/papers/yang-2025-multispiral.pdf#page=5)。
:::
