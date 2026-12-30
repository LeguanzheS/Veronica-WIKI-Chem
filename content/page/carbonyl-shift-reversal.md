---
page_id: carbonyl-shift-reversal.md
title: 给含硼母体加羰基锁定，为什么有的蓝移、有的反而红移超过 30 nm？
aliases:
  - 含硼多共振骨架羰基锁定的蓝移与红移反转
keywords:
  - 羰基锁定
  - CO-BCzBN
  - CO-v-DABNAMe
  - COB2
  - 波长位移
---

# 给含硼母体加羰基锁定，为什么有的蓝移、有的反而红移超过 30 nm？

## 简介

::: wiki-intro
把羰基桥并入单硼与多硼骨架时，溶液发射峰既可能蓝移 15–20 nm，也可能红移 35–52 nm。位移方向取决于羰基接入位置是主要削弱外围芳胺供电子共轭，还是直接稳定多硼核心的最低未占轨道。[^1][^2][^3]
:::

::: wiki-infobox
- 研究对象：BCz-BN／t-DABNA、v-DABNAMe 与 B2 三组母体的羰基锁定配对
- 对照范围：稀甲苯光致发光位移、LUMO 能级变化与直接／敏化器件表现
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [DtBuCzB / tCzBN](/molecules/LIB-A291A632D42DD0F0) |
| 分子与性质 | [CO-BCzBN](/molecules/LIB-8DBA17B05D238C6C) |
| 分子与性质 | [t-DABNA](/molecules/LIB-BEE9CA9E9B6092AA) |
| 分子与性质 | [CO-DABNA](/molecules/LIB-EA4D7689DA4A9195) |
| 分子与性质 | [v-DABNAMe](/molecules/FIG-539C1CAC1705A1CA) |
| 分子与性质 | [CO-v-DABNAMe](/molecules/FIG-281946629350F6C5) |
| 分子与性质 | [CO-v-DABNAPh](/molecules/FIG-0B4D0BDC7F31252F) |

## 同组稀甲苯口径下的反向波长移动

[[zheng-2025-co-bczbn-dabna|Zheng 等 2025 年的单硼羰基锁定研究]]对 BCz-BN 与 t-DABNA 一步羰基化得到 CO-BCzBN 和 CO-DABNA，稀甲苯 PL 峰分别蓝移 20 nm 和 15 nm，半峰宽同步收窄 5–6 nm。同一团队随后在[[zheng-2026-carbonyl-v-dabna|多硼 v-DABNAMe 上融合羰基得到 CO-v-DABNAMe 与 CO-v-DABNAPh]]，稀甲苯 PL 峰却从 468 nm 红移至 503 和 508 nm（+35 与 +40 nm），带宽从 15 nm 增至 21 nm；[[chen-2026-cob2|Chen 等的 B2 → COB2 羰基锁定]]同样在稀甲苯中红移 52 nm。[^1][^2][^3]

| 母体 → 羰基锁定产物 | 稀甲苯 PL 峰／FWHM（nm） | 峰位位移（nm） | 薄膜或器件代表结果 | 来源 |
|---|---|---:|---|---|
| BCz-BN → CO-BCzBN | 482／22 → 462／16 | −20 | PhCzBCz + 35 wt% 4TCzBN 敏化 EQE 37.9%／26.7%（峰值／1,000 cd/m²） | [^1][^4] |
| t-DABNA → CO-DABNA | 460／23 → 445／18 | −15 | PhCzBCz + 15 wt% 3Cz2BN 敏化 EQE 22.8%／9.3% | [^1][^4] |
| v-DABNAMe → CO-v-DABNAMe | 468／15 → 503／21 | +35 | DMIC-TRZ 1 wt% 直接器件 EQE 27.0%／21.6% → 35.3%／34.1% | [^2][^5] |
| v-DABNAMe → CO-v-DABNAPh | 468／15 → 508／21 | +40 | DMIC-TRZ 1 wt% 直接器件 EQE 36.2%／34.8% | [^2][^5] |
| B2 → COB2 | 455／31 → 507／35 | +52 | SF3-TRZ 3 wt% 直接器件 k_RISC = 1.7×10⁶ s⁻¹，EQE 37.3%／27.6% | [^3][^6] |

## 前线轨道与高三重态耦合的分工

在多硼 CO-v-DABNA 系列中，电化学与光谱起始能级显示 LUMO 从母体的 −2.44 eV 大幅下移至 −2.97 和 −3.03 eV（下降逾 0.5 eV），而 HOMO 从 −5.07 移至 −5.40／−5.44 eV，LUMO 稳定幅度更大因而净效应为红移；同时 S₁–T₃ 自旋轨道耦合从 0.134 cm⁻¹ 增至 0.456–0.552 cm⁻¹，使二元无敏化绿光器件在 1,000 cd/m² 下相对滚降仅 3.4%–3.9%。而在单硼蓝光 CO-BCzBN／CO-DABNA 中，羰基锁抑制外围基团弛豫并拉大光学带隙，高亮度工作仍需搭配 4TCzBN 或 3Cz2BN 敏化层。[^7][^8][^9][^5][^4]

## 证据边界

不能把“羰基锁定”当作单一方向的调色标签。跨论文比较器件效率时，三篇直接与敏化发光层的主体（PhCzBCz、DMIC-TRZ、SF3-TRZ）及掺量（1 wt% 与 3 wt%）各不相同，需先按各自母体–产物差值检验电子效应，再在同主体下评估滚降收益。

::: wiki-related
- [[zheng-2025-co-bczbn-dabna|羰基锁定的 CO-BCzBN 与 CO-DABNA 蓝光器件]]
- [[zheng-2026-carbonyl-v-dabna|羰基锁定 CO-v-DABNA 的纯绿光与低效率滚降]]
- [[chen-2026-cob2|COB2 羰基锁定与 SF3-TRZ 直接绿光]]
- [[carbonyl-lock-green|从蓝光到绿光，羰基锁定带来的 PL 展宽会等幅传到 EL 吗？]]
:::

::: wiki-sources
[^1]: 羰基锁定的 CO-BCzBN 与 CO-DABNA 蓝光器件，[电子页 6，Table 1 两组母体与羰基产物的甲苯及薄膜光物理](../raw/imports/papers/zheng-2025-co-bczbn-dabna.pdf#page=6)。
[^2]: 羰基锁定 CO-v-DABNA 的纯绿光与低效率滚降，[电子页 6，Table 1 v-DABNAMe 与羰基衍生物光谱对比](../raw/imports/papers/zheng-2026-carbonyl-v-dabna.pdf#page=6)。
[^3]: COB2 羰基锁定与 SF3-TRZ 直接绿光，[电子页 6，Table 1 B2、AcB2 与 COB2 的稀甲苯光谱及薄膜动力学](../raw/imports/papers/chen-2026-cob2.pdf#page=6)。
[^4]: 羰基锁定的 CO-BCzBN 与 CO-DABNA 蓝光器件，[电子页 7，Table 2 直接与超荧光器件效率](../raw/imports/papers/zheng-2025-co-bczbn-dabna.pdf#page=7)。
[^5]: 羰基锁定 CO-v-DABNA 的纯绿光与低效率滚降，[电子页 9，Table 2 DMIC-TRZ 二元直接器件与滚降](../raw/imports/papers/zheng-2026-carbonyl-v-dabna.pdf#page=9)。
[^6]: COB2 羰基锁定与 SF3-TRZ 直接绿光，[电子页 8，Table 2 SF3-TRZ 3 wt% 直接器件数据](../raw/imports/papers/chen-2026-cob2.pdf#page=8)。
[^7]: 羰基锁定 CO-v-DABNA 的纯绿光与低效率滚降，[电子页 3，循环伏安与吸收边测定的实验 HOMO／LUMO 能级](../raw/imports/papers/zheng-2026-carbonyl-v-dabna.pdf#page=3)。
[^8]: 羰基锁定 CO-v-DABNA 的纯绿光与低效率滚降，[电子页 4，Figure 1 计算前线轨道与高三重态自旋轨道耦合矩阵元](../raw/imports/papers/zheng-2026-carbonyl-v-dabna.pdf#page=4)。
[^9]: 羰基锁定 CO-v-DABNA 的纯绿光与低效率滚降，[电子页 5，S₁–T₃ 自旋轨道耦合 0.134 cm⁻¹ 对照讨论](../raw/imports/papers/zheng-2026-carbonyl-v-dabna.pdf#page=5)。
:::
