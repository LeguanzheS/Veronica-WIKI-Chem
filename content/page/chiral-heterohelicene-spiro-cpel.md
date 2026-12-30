---
page_id: chiral-heterohelicene-spiro-cpel.md
title: 从杂六螺烯扩到杂九螺烯或改用螺碳锁定，圆偏振不对称因子放大后会拖累窄谱宽和寿命吗？
aliases:
  - 手性杂螺烯（DB-O／S、B4ONA、BNFN）与螺碳锁定（BN-FLCz／FLTPA）的 CP-OLED 对照
keywords:
  - 杂螺烯
  - 螺碳锁定
  - 圆偏振 OLED
  - B4ONA
  - BNFN
  - BN-FLTPA
  - g_EL
---

# 从杂六螺烯扩到杂九螺烯或改用螺碳锁定，圆偏振不对称因子放大后会拖累窄谱宽和寿命吗？

## 简介

::: wiki-intro
本征手性多重共振圆偏振发光体主要通过螺旋稠合（杂六螺烯至杂九螺烯）或不对称螺碳锁定打破镜面对称。横跨深蓝与纯绿波段的四组对映体器件显示：延长螺烯圈数或提高螺碳发光体掺量可将 |g_EL| 从 10⁻⁴ 推升至 2–3 × 10⁻³ 量级，但薄膜 g_lum 与器件 g_EL 幅度未必同步，且氧硫杂原子替换在效率与寿命间存在反向权衡。[^1][^2][^3][^4]
:::

::: wiki-infobox
- 手性骨架：深蓝杂六螺烯（DB-O／DB-S）、深蓝四硼杂九螺烯（B4ONA）、绿光 BNO 杂九螺烯（BNFN）、绿光不对称螺碳锁定（BN-FLCz／BN-FLTPA）
- 核查准则：薄膜 g_lum（5.03×10⁻³）不可直接当作器件 g_EL（~0.7×10⁻³）；高掺量放大 |g_EL| 时须同步记录峰位红移；区分外消旋与纯对映体寿命
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [DB 母体](/molecules/LIB-9A390A73DD6DC729) |
| 分子与性质 | [DB-O](/molecules/LIB-75509727C9E70D61) |
| 分子与性质 | [DB-S](/molecules/LIB-EECE78BED0C89E74) |

## 深蓝杂六螺烯至四硼杂九螺烯的效率、寿命与薄膜／器件偏振落差

在深蓝手性螺烯体系中，[[ye-2024-db-helicene|Ye 等用杂六螺烯扩展母体 DB 得到 DB-O 与 DB-S]]：DOBNA-OAr∶2 wt% 直接器件分别在 445 nm／24 nm 和 447 nm／24 nm 发出窄带深蓝光，含硫 (M)-DB-S 的峰值与 1,000 cd/m² EQE 均略高于含氧 (M)-DB-O（29.3%／12.2% 对 27.5%／11.4%），成对 g_EL 亦小幅提升（±2.6 × 10⁻⁴ 对 ±2.2 × 10⁻⁴），但在初始 100 cd/m² 下含氧 (M)-DB-O 的实测 LT50 反而更长（24.9 h 对 (M)-DB-S 的 16.1 h，母体 DB 13.4 h）。[[hua-2026-b4ona|Hua 等通过邻位双硼强化构建四硼杂九螺烯 B4ONA]]，进一步把深蓝 EL 半峰宽压至 21 nm（464 nm，SiTrzCz2∶4 wt%），(P)／(M)-B4ONA 对映体器件峰值 EQE 达 34.0%／32.8%，g_EL 提高至 −0.65／+0.77 × 10⁻³（优化器件初始 100 cd/m² LT50 达 91.7 h，原文未分列 P/M 各自寿命）；尤其值得注意的是 B4ONA 薄膜的光致 |g_lum| 高达 5.03 × 10⁻³，约为电致发光 |g_EL| 的 7 倍，提示电注入复合区与金属电极反射会显著衰减出射圆偏振度，两者绝不可混填。[^1][^2][^5]

| 手性分子与构型类别 | 发光层配方 | EL 峰／FWHM（nm） | 峰值／1,000 cd/m² EQE（%） | 成对器件 g_EL（× 10⁻³）与寿命 | 来源 |
|---|---|---|---|---|---|
| (M)/(P)-DB-O（杂六螺烯） | DOBNA-OAr，2 wt% | 445／24 | (M) 27.5／11.4 | +0.22／−0.22；100 cd/m² LT50 = 24.9 h | [^1] |
| (M)/(P)-DB-S（杂六螺烯） | DOBNA-OAr，2 wt% | 447／24 | (M) 29.3／12.2 | +0.26／−0.26；100 cd/m² LT50 = 16.1 h | [^1] |
| (P)/(M)-B4ONA（四硼杂九螺烯） | SiTrzCz2，4 wt% | 464／21 | 34.0／—；32.8／—（外消旋 34.4／6.5） | −0.65／+0.77（膜 |g_lum| 5.03）；优化器件 100 cd/m² LT50 = 91.7 h | [^2][^5] |
| BNFN（BNO 杂九螺烯） | 绿光蒸镀器件 | 520／—（甲苯 516／24） | 外消旋 32.6／— | +3.4／−3.3（甲苯 P/M g_PL +2.4／−2.6） | [^3][^6] |
| BN-FLCz／BN-FLTPA（螺碳锁定） | PhCzBCz，5 wt%（另扫至纯膜） | 512／26；516／27 | 37.9／—；39.8／— | 5 wt%：+0.85／−1.19 及 +0.84／−1.22（30 wt% 达 −2.44）；500 cd/m² LT50 23.8／33.1 h | [^4][^7] |

## 绿光杂九螺烯与螺碳锁定的高掺量偏振放大效应

进入绿光波段后，[[xu-2026-bnfn-helicene|BNO 杂九螺烯 BNFN]] 在保持稀甲苯 516 nm／24 nm 窄谱与外消旋器件 32.6% 峰值 EQE 的同时，对映体 520 nm 器件实现了 +3.4／−3.3 × 10⁻³ 的高对称性 g_EL（略高于稀甲苯 g_PL 的 +2.4／−2.6 × 10⁻³）。另一条非螺烯路线是[[xu-2026-bn-flcz-fltpa|Yangze Xu 等的不对称螺碳锁定分子 BN-FLCz 与 BN-FLTPA]]（系统扫查 1–30 wt% 及无主体纯膜）：5 wt% PhCzBCz 器件兼顾 512／26 nm 与 516／27 nm 窄带、37.9%／39.8% 高峰值 EQE 以及初始 500 cd/m² 下 23.8／33.1 h 的实测 LT50；当把 BN-FLTPA 提浓至 30 wt% 时，负向 g_EL 幅度可从 1.22 × 10⁻³ 进一步放大至 2.44 × 10⁻³，同时 6 V 下 EL 峰移至 520 nm。因此比较 CP-OLED 偏振优值时必须锁定掺杂浓度。[^3][^6][^4][^7]

::: wiki-related
- [[ye-2024-db-helicene|DB-O／DB-S 手性杂螺烯的深蓝圆偏振器件]]
- [[hua-2026-b4ona|B4ONA 邻位双硼强化杂九螺烯和圆偏振 EL]]
- [[xu-2026-bnfn-helicene|BNO 杂螺烯 BNFN 的绿光与圆偏振发光]]
- [[xu-2026-bn-flcz-fltpa|BN-FLCz 与 BN-FLTPA 的螺碳锁定和绿光圆偏振]]
- [[circular-polarized-oled|圆偏振 OLED 证据与测量条件]]
:::

::: wiki-sources
[^1]: DB-O／DB-S 手性杂螺烯的深蓝圆偏振器件，[电子页 9，DOBNA-OAr 2 wt% 发光层](../raw/imports/papers/ye-2024-db-helicene.pdf#page=9) · [电子页 10，Table 2：效率、g_EL 与 LT50](../raw/imports/papers/ye-2024-db-helicene.pdf#page=10)。
[^2]: B4ONA 邻位双硼强化杂螺烯，[电子页 7，SiTrzCz2 4 wt% 外消旋及 P/M 对映体器件与 g_EL](../raw/imports/papers/hua-2026-b4ona.pdf#page=7)。
[^3]: BNO 杂螺烯 BNFN 的绿光与圆偏振发光，[电子页 9，Conclusion：单晶构型、甲苯 g_PL 与器件 g_EL](../raw/imports/papers/xu-2026-bnfn-helicene.pdf#page=9)。
[^4]: BN-FLCz 与 BN-FLTPA 的螺碳锁定和绿光圆偏振，[电子页 9，Table 2：5 wt% 器件效率、成对 g_EL 与 500 cd/m² LT50](../raw/imports/papers/xu-2026-bn-flcz-fltpa.pdf#page=9)。
[^5]: B4ONA 邻位双硼强化杂螺烯，[电子页 8，Table 2：薄膜 5.03 × 10⁻³ g_lum 与优化器件 91.7 h LT50](../raw/imports/papers/hua-2026-b4ona.pdf#page=8)。
[^6]: BNO 杂螺烯 BNFN 的绿光与圆偏振发光，[电子页 8，外消旋与对映体器件性能讨论](../raw/imports/papers/xu-2026-bnfn-helicene.pdf#page=8)。
[^7]: BN-FLCz 与 BN-FLTPA 的螺碳锁定和绿光圆偏振，[电子页 10，30 wt% 浓度下 g_EL 放大与 520 nm 峰位移动](../raw/imports/papers/xu-2026-bn-flcz-fltpa.pdf#page=10)。
:::
