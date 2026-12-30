---
page_id: sulfur-bridge-bs-vs-thiophene.md
title: 硫直接连硼形成 B–S 桥，与并入苯并噻吩环相比，蓝光带宽和滚降怎样变化？
aliases:
  - B–S 桥键、苯并噻吩稠合与深蓝硫硒替换对照
keywords:
  - B–S 键
  - 苯并噻吩
  - MesO2S2-B3N
  - SS-2B
  - DBDSe
---

# 硫直接连硼形成 B–S 桥，与并入苯并噻吩环相比，蓝光带宽和滚降怎样变化？

## 简介

::: wiki-intro
把硫原子引入蓝光多硼骨架有不同成键方式：既可直接构成核心内的 B–S 硫桥替换 B–O 氧桥，也可作为外围苯并噻吩稠合环或硫／硒桥嵌入。三类路径都能加快自旋翻转，但在波长保持、带宽控制与 1,000 cd/m² 效率保留上各有边界。[^1][^2][^3]
:::

::: wiki-infobox
- 研究对象：O4-B3N／O2S2-B3N／MesO2S2-B3N（B–S 桥）、SS-B／SS-2B（噻吩稠合）、DBDS／DBDSe（π 扩展硫硒对照）
- 对照条件：区分 mCBP／5 wt% 与 SiTrzCz2／1 或 3 wt% 三套直接器件配方
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [DBDS](/molecules/LIB-BF84AA2BF48BA131) |
| 分子与性质 | [DBDSe](/molecules/LIB-0FE85D2E0E247BB7) |

## 核心 B–S 桥替换 B–O 桥与苯并噻吩稠合的比较

[[wang-2026-bs-bond|Yashu Wang 等在同一三硼一氮骨架内用 B–S 键部分替换 B–O 键]]：从全氧桥 O4-B3N 到含硫桥 O2S2-B3N 与位阻版 MesO2S2-B3N，室温甲苯 k_RISC 从 0.74 × 10⁵ 升至 2.61 × 10⁵ 和 3.35 × 10⁵ s⁻¹，mCBP／5 wt% 直接器件的峰值 EQE 从 15.3% 倍增至 25.7% 和 30.2%（MesO2S2-B3N 在 1,000 cd/m² 下保 16.9%，3–10 wt% 范围内 EL 稳定在 472 nm、带宽 26–27 nm）。[[wang-2026-ssb|Runting Wang 等则以苯并噻吩稠合构建单硼 SS-B 与双硼 SS-2B]]：在 SiTrzCz2／3 wt% 直接器件中，双硼化使 EL 从 480 nm／26 nm 略微蓝移至 476 nm／29 nm，峰值与 1,000 cd/m² 的 EQE 由 34.34%／17.03% 提高到 37.23%／20.01%。[^1][^4][^2]

| 分子与含硫成键方式 | 发光层直接器件条件 | EL 峰／FWHM（nm） | 峰值 EQE（%） | 1,000 cd/m² EQE（%） | 来源 |
|---|---|---|---:|---:|---|
| O4-B3N → O2S2-B3N → MesO2S2-B3N（B–S 桥） | mCBP，5 wt% | 472／26–27（Mes 版） | 15.3 → 25.7 → 30.2 | Mes 版: 16.9 | [^4] |
| SS-B → SS-2B（苯并噻吩稠合单／双硼） | SiTrzCz2，3 wt% | 480／26 → 476／29 | 34.34 → 37.23 | 17.03 → 20.01 | [^2] |
| DBDS → DBDSe（同主体 π 扩展硫→硒） | SiTrzCz2，1 wt% | 456／18 → 456／18 | 39.6 → 40.5 | 23.9 → 28.2 | [^3] |

## 同在 SiTrzCz2 主体下向 456 nm 深蓝与硒替换延伸

对比同样采用 SiTrzCz2 直接发光主体的[[lin-2025-dbdse|Lin 等 DBDS／DBDSe 研究]]（1 wt% 掺杂，1,000 cd/m² 测谱）：π 扩展配合硫或硒嵌入将波长保持在更深蓝的 456 nm／18 nm，且由硫换硒（DBDSe，薄膜估算 k_RISC = 3.0 × 10⁶ s⁻¹）在不改变峰位和 18 nm 线宽的前提下，把 1,000 cd/m² 的直接器件效率从 23.9% 进一步提升至 28.2%。[^5][^3]

## 证据边界

SS-2B（3 wt%）与 DBDS（1 wt%）虽共用 SiTrzCz2 主体，但掺杂浓度相差 3 倍，MesO2S2-B3N 则测于 mCBP／5 wt% 且 k_RISC 报自甲苯溶液而非掺杂薄膜；比较不同硫成键方式对 RISC 的提升倍数前，必须先对齐溶液或同主体薄膜介质。

::: wiki-related
- [[wang-2026-bs-bond|B–S 硫桥、B–O 对照与 MesO2S2-B3N 的蓝光器件]]
- [[wang-2026-ssb|SS-B 与 SS-2B 的噻吩稠合和蓝光器件]]
- [[lin-2025-dbdse|DBDSe 的硒取代与直接发光深蓝 OLED]]
- [[oxygen-sulfur-risc-width|只替换外围两个氧，能否加快三重态回收而少改蓝光谱形？]]
:::

::: wiki-sources
[^1]: B–S 硫桥、B–O 对照与 MesO2S2-B3N 的蓝光器件，[电子页 6，Table 1 甲苯中 O4-B3N 与含硫分子的速率对照](../raw/imports/papers/wang-2026-bs-bond.pdf#page=6)。
[^2]: SS-B 与 SS-2B 的噻吩稠合和蓝光器件，[电子页 8，Table 2 SiTrzCz2 3 wt% 直接器件光谱与效率](../raw/imports/papers/wang-2026-ssb.pdf#page=8)。
[^3]: DBDSe 的硒取代与直接发光深蓝 OLED，[电子页 7，Table 2 SiTrzCz2 1 wt% DBDS 与 DBDSe 器件对比](../raw/imports/papers/lin-2025-dbdse.pdf#page=7)。
[^4]: B–S 硫桥、B–O 对照与 MesO2S2-B3N 的蓝光器件，[电子页 7，mCBP 5 wt% 效率与 3–10 wt% 光谱稳定性](../raw/imports/papers/wang-2026-bs-bond.pdf#page=7)。
[^5]: DBDSe 的硒取代与直接发光深蓝 OLED，[电子页 5，Table 1 1 wt% SiTrzCz2 薄膜光谱与 RISC 速率](../raw/imports/papers/lin-2025-dbdse.pdf#page=5)。
:::
