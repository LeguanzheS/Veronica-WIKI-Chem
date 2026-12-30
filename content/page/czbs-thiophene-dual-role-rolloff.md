---
page_id: czbs-thiophene-dual-role-rolloff.md
title: 在硼氮骨架中嵌入硫桥或噻吩稠环，什么时候能把 1,000 cd/m² 滚降压到 11%、什么时候反而拉大能隙失去 TADF？
aliases:
  - 含硫 CzBS、硼硫桥与噻吩稠合 Th-Cz-BN 系列的动力学、双重角色及 S···S 作用边界
keywords:
  - 含硫骨架
  - Th-Cz-BN
  - CzBS
  - BS-CZ
  - Cz-BSN
  - S···S 非共价作用
---

# 在硼氮骨架中嵌入硫桥或噻吩稠环，什么时候能把 1,000 cd/m² 滚降压到 11%、什么时候反而拉大能隙失去 TADF？

## 简介

::: wiki-intro
将硫原子以六元硼硫杂环（B–S 桥／吩噻嗪类环化）或五元噻吩稠环并入多重共振核心，常被用来增强高位三重态自旋轨道耦合。跨七篇实验与理论对照可见：噻吩稠合与硫桥在恰当给体配对下能实现 5.4 μs 短延迟寿命、11.2% 低滚降并兼任低掺量绿光敏化剂；但若噻吩引入同步拉大单三重态能隙，或并环扩展至红光区，延迟荧光与高亮度保持率仍会显著退化。[^1][^2][^3][^4]
:::

::: wiki-infobox
- 含硫谱系：噻吩稠合（Th-Cz-BN、Th-Cz-BN3/6、Th-CzBN 敏化剂、S···S 噻吩模型）、单硼含硫（CzBS 全色系、BS-CZ/BS-N、Cz-BSN/DCz-BSN）
- 关键对比：3 wt% Th-Cz-BN 直接器件 1,000 cd/m² EQE（31.6%）甚至略高于 4TCzBN 敏化组（31.2%）；1 wt% 与 3 wt% Th-Cz-BN3 在 1,000 cd/m² 差逾两倍
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [Th-CzBN-Ph](/molecules/LIB-E2D7BFC97DD1F1CE) |
| 分子与性质 | [Th-CzBN-SF](/molecules/LIB-D0B6592683B1B7FC) |
| 分子与性质 | [BS-CZ](/molecules/LIB-FC44A52D9DC92F7F) |

## 噻吩稠合 Th-Cz-BN 的低滚降直接发光、敏化双重角色与浓度门槛

在噻吩稠合绿光体系中，[[nie-2026-thczbn-low-rolloff|Nie 等对比含硫 Th-Cz-BN 与无硫母体 Cz-BN]]（3 wt% PhCzBCz 膜中延迟寿命从 64.8 μs 压短逾十倍至 5.4 μs，Th-Cz-BN 兼具 k_r,S = 1.4 × 10⁸ s⁻¹ 与 k_RISC = 3.6 × 10⁵ s⁻¹）：3 wt% 直接器件峰值、100 与 1,000 cd/m² EQE 达 35.6%、35.5% 和 31.6%（相对滚降仅 11.2%，而 Cz-BN 为 25.1% 且 1,000 cd/m² 滚降达 62.5%；初始 1,000 cd/m² LT60 由 68.0 h 增至 168.9 h）。由于自身动力学已极快，再用 4TCzBN 敏化 Th-Cz-BN 时 1,000 cd/m² EQE（31.2%）甚至略低于直接器件；反过来把 Th-Cz-BN 用作敏化剂驱动窄带终端 tCzphB-Fl，峰值与 1,000 cd/m² EQE 达 37.8% 和 29.6%（注意该组寿命改报 LT80，不可与直接组 LT60 比时长）。[[th-czbn-2026-green-mr-sensitizers|延伸的 Th-CzBN-Ph／DBT／SF 系列]]更仅用 3 wt% 超低敏化剂掺量即可驱动 2 wt% BNTP-N3/N4 纯绿终端。此外，[[jiang-2025-th-cz-bn-green|同家族 Th-Cz-BN3]] 揭示了直接器件的浓度敏感性：1 wt% 与 3 wt% 峰值 EQE 相近（34.8% 对 36.4%），但 1,000 cd/m² 下 3 wt% 保持 30.3%（525 nm／31 nm），1 wt% 却跌至 13.7%。[^1][^5][^6][^7][^8]

| 含硫分子体系 | 结构特征与发光层条件 | 动力学或谱宽特征 | 峰值／1,000 cd/m² EQE（%） | 来源 |
|---|---|---|---|---|
| Cz-BN → Th-Cz-BN | 噻吩稠合，3 wt% PhCzBCz 直接 | τ_d：64.8 → 5.4 μs（k_RISC 3.6×10⁵ s⁻¹） | 25.1／~9.4 → 35.6／31.6（LT60：68.0→168.9 h） | [^1][^5][^6] |
| Th-Cz-BN3（1 wt% 对 3 wt%） | 含硫绿光异构，浓度对照 | 3 wt% EL 525 nm／31 nm | 34.8／13.7 对 36.4／30.3（低掺量高亮骤降） | [^8] |
| Th-CzBN-Ph／DBT／SF（敏化剂） | 仅 3 wt% 敏化剂 + 2 wt% BNTP 终端 | 自身发光 ~494–496 nm | 低掺量敏化纯绿器件显著优于无敏化对照 | [^7] |
| CzBS-Cz1／Cz2／IDCzBS | 单硼含硫全色，1 wt% mCBP | EL：464／28、493／42、617／64 nm | 21.4／12.0、20.7／12.7、11.9／2.1 | [^2][^9] |
| Cz-BSN／DCz-BSN 与 BS-CZ／BS-N | 硼硫氮与硼硫桥给体对照 | DCz-BSN mCBP 5%：473／29 nm；BS-CZ 0.16 对 BS-N 0.28 eV | Cz-BSN／DCz-BSN 峰值 18.9%／22.0%；BS-N 展宽至 57 nm | [^10][^3] |
| DABNA-1 噻吩 S···S 模型 1–3 | 非共价 S···S 作用理论模拟 | 模型 1 模拟 FWHM 35.8 nm（DABNA-1 41.3 nm） | 噻吩引入拉大 ΔE_ST，预测缺少明显室温 TADF | [^4] |

## 单硼含硫跨色退化、给体匹配与 S···S 非共价计算的反转提醒

把单硼含硫骨架向全色域推广或随意嫁接噻吩时，[[endo-2026-czbs-colors|Endo 与 Yasuda 在统一 1 wt% mCBP 中对比蓝光 CzBS-Cz1、绿光 CzBS-Cz2 与红光并环 IDCzBS]]：从蓝绿到红光，薄膜 PLQY 由 91%／91% 降至 53%（IDCzBS 膜 k_RISC 仅 1.8 × 10⁴ s⁻¹），EL 半峰宽由 28、42 nm 扩至 64 nm，1,000 cd/m² EQE 由 12.0%、12.7% 跌至 2.1%。在蓝光给体选择上，[[ye-2024-bs-cz-bs-n|硼硫桥联 BS-CZ（苯基咔唑）比 BS-N（三苯胺）]] 具有更小的实测能隙（0.16 对 0.28 eV）与更窄半峰宽（33 对 57 nm；[[li-2022-bsn|双咔唑 DCz-BSN 亦优于单咔唑 Cz-BSN]]）。[[kang-ss-thiophene-width|Kang 与 Kim 的振动分辨模拟]]更从理论端给出反例：利用 S···S 非共价作用抑制噻吩低频弯曲虽能把模型 1 的模拟谱宽压窄至 35.8 nm（同模型 DABNA-1 为 41.3 nm），但噻吩并入同步拉大了单三重态能隙，导致计算预测三个候选均缺乏显著 TADF——证明含硫修饰必须同时满足“压低振动位移”与“不撑大 ΔE_ST”两道门槛。[^2][^9][^3][^10][^4]

::: wiki-related
- [[endo-2026-czbs-colors|单硼含硫 CzBS 骨架的蓝、绿、红发射]]
- [[nie-2026-thczbn-low-rolloff|Th-Cz-BN 的高亮度低滚降与双重器件角色]]
- [[th-czbn-2026-green-mr-sensitizers|低掺量 Th-CzBN 系敏化剂的纯绿器件]]
- [[jiang-2025-th-cz-bn-green|Th-Cz-BN3 与 Th-Cz-BN6 的纯绿光器件]]
- [[kang-ss-thiophene-width|硫原子间的非共价作用能同时改善谱宽和反向系间窜越吗]]
- [[ye-2024-bs-cz-bs-n|硼硫桥联 BS-CZ 与 BS-N 的光谱对照]]
- [[li-2022-bsn|Cz-BSN／DCz-BSN 的硼硫氮骨架和蓝光器件]]
- [[li-2026-chalcogen-review|硫与硒调节 OLED 发光材料的综述]]
:::

::: wiki-sources
[^1]: Th-Cz-BN 的高亮度低滚降与双重器件角色，[电子页 5，Table 1：5.4 对 64.8 μs 薄膜衰减与速率](../raw/imports/papers/nie-2026-thczbn-low-rolloff.pdf#page=5)。
[^2]: 单硼含硫 CzBS 骨架的蓝、绿、红发射，[电子页 2，Table 1：1 wt% mCBP 薄膜光物理](../raw/imports/papers/endo-2026-czbs-colors.pdf#page=2)。
[^3]: 硼硫桥联 BS-CZ 与 BS-N 的光谱对照，[电子页 3，0.16 对 0.28 eV 能隙与 33 对 57 nm 半峰宽](../raw/imports/papers/ye-2024-bs-cz-bs-n.pdf#page=3) · [电子页 5，BS-CZ 器件光谱](../raw/imports/papers/ye-2024-bs-cz-bs-n.pdf#page=5)。
[^4]: 硫原子间非共价作用计算研究，[电子页 9，模拟谱宽与低频弯曲模式](../raw/imports/papers/kang-ss-thiophene-width.pdf#page=9) · [电子页 10，能隙增大限制 TADF 结论](../raw/imports/papers/kang-ss-thiophene-width.pdf#page=10)。
[^5]: Th-Cz-BN 的高亮度低滚降与双重器件角色，[电子页 7，3 wt% 直接器件 35.6%／31.6% 与 11.2% 低滚降](../raw/imports/papers/nie-2026-thczbn-low-rolloff.pdf#page=7)。
[^6]: Th-Cz-BN 的高亮度低滚降与双重器件角色，[电子页 8，两种敏化角色与 LT60／LT80 寿命口径](../raw/imports/papers/nie-2026-thczbn-low-rolloff.pdf#page=8)。
[^7]: 低掺量 Th-CzBN 系敏化剂的纯绿器件，[电子页 8，Fig. 6 与 Conclusions：3 wt% 敏化剂驱动 2 wt% BNTP 终端](../raw/imports/papers/th-czbn-2026-green-mr-sensitizers.pdf#page=8)。
[^8]: Th-Cz-BN3 与 Th-Cz-BN6 的纯绿光器件，[电子页 7，Table 2：1 wt% 与 3 wt% Th-Cz-BN3 高亮效率落差](../raw/imports/papers/jiang-2025-th-cz-bn-green.pdf#page=7)。
[^9]: 单硼含硫 CzBS 骨架的蓝、绿、红发射，[电子页 3，Fig. 3 与 Table 2：三基色 OLED 效率与带宽](../raw/imports/papers/endo-2026-czbs-colors.pdf#page=3)。
[^10]: Cz-BSN／DCz-BSN 的硼硫氮骨架和蓝光器件，[电子页 3，Table 1 薄膜速率](../raw/imports/papers/li-2022-bsn.pdf#page=3) · [电子页 4，mCBP 5 wt% 器件](../raw/imports/papers/li-2022-bsn.pdf#page=4)。
:::
