---
page_id: bnsese-solution-vs-el-fwhm.md
title: 同一含硒骨架报告 38 nm 和 48 nm 两个半峰宽时，怎样区分更正稿溶液值与预印本器件值？
aliases:
  - BNSeSe／BNSSe／DBSe-BN 的更正稿谱宽、计算基准与器件寿命核查
keywords:
  - BNSeSe
  - BNSSe
  - DBSe-BN
  - 更正
  - 半峰全宽
---

# 同一含硒骨架报告 38 nm 和 48 nm 两个半峰宽时，怎样区分更正稿溶液值与预印本器件值？

## 简介

::: wiki-intro
双硒取代绿光分子 BNSeSe 在后续重原子论文的正式更正稿中被明确修订为“半峰全宽 38 nm”，而在原始研究的本地预印本器件表中记为“48 nm”。38 nm 是溶液荧光半峰宽，48 nm 是 1 wt% DMIC-TRZ 绿光器件 D 的电致发光半峰宽，用更正稿去覆盖器件表反而会制造新的跨模态错误。[^1][^2]
:::

::: wiki-infobox
- 研究对象：六元环含硒 BNSSe／BNSeSe 与五元二苯并硒吩环 DBSe-BN
- 核查链条：溶液荧光 FWHM（38 nm）≠ 器件 EL FWHM（48 nm）；理论速率（1.77×10⁵ s⁻¹）≠ 薄膜估算速率（6.0×10⁵ s⁻¹）
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [BNSSe](/molecules/LIB-D31713413D0FE23A) |
| 分子与性质 | [BNSeSe](/molecules/LIB-9A118178D37F4C34) |

## 更正稿修订了哪一个数字、没有否定哪一个数字

[[ge-2026-heavy-atom-correction|Ge、Wu 与 Jiang 发布的期刊正式更正稿]]替换了其位点重原子论文的图 1 背景对照：除了将误印的 RISC 速率指数 `10⁻⁴–10⁻⁶ s⁻¹` 改回 `10⁴–10⁶ s⁻¹` 外，明确将图 1 引用的 BNSeSe **溶液态荧光**半峰宽由 48 nm 更正为 38 nm（吸收／荧光峰标为 467／502 nm）。回查[[hu-2022-bnsese-preprint|Hu 等的 BNSSe／BNSeSe 本地预印本]]即可看清原委：预印本中 1 wt% BNSeSe 掺入 DMIC-TRZ 制备的绿光直接器件 D 发出 512 nm EL，其**器件电致发光**半峰宽恰为 48 nm（峰值 EQE 36.8%，1,000 cd/m² 时 34.0%；另作 25 wt% 敏化剂驱动 1 wt% BN3 黄光器件 E 时，1,000 cd/m² EQE 从无敏化 20.4% 提至 32.4%）。原图误把器件 EL 的 48 nm 抄成了溶液荧光值；数据库维护时必须同时保留溶液 38 nm 与器件 D EL 48 nm，严禁拿更正稿批量抹改器件记录。[^2][^3][^1][^4]

| 材料与数据来源 | 测量模态与介质 | 峰位／FWHM（nm） | k_RISC（s⁻¹） | 器件效率或寿命读数 | 来源 |
|---|---|---|---|---|---|
| BNSeSe（Ge 等 2026 图 1 更正） | 溶液荧光引用对照 | 502／38 | 图注引 2.0×10⁶（未列全同介质） | 仅修订图 1 溶液引用标签 | [^2][^3] |
| BNSeSe（Hu 等 2022 预印本器件 D） | 1 wt% DMIC-TRZ 直接 OLED EL | 512／48 | 2.0×10⁶（1 wt% DMIC-TRZ 膜） | 峰值 36.8%，1,000 cd/m² 34.0% | [^1][^4] |
| BNSSe（Yin 等 2026 计算表 vs 实验列） | 室温理论模拟 vs 引自实验基准 | 504（计算）vs 520（实验） | 1.77×10⁵（计算）vs 6.00×10⁵（实验） | 同一 Table 5 并列计算与实验两列 | [^5][^6] |
| DBSe-BN（Liu 等 2026 五元硒吩环） | 稀甲苯 PL ／ DMIC-TRZ 直接 OLED EL | 514／21 ／ 517／24 | 2.5×10⁶（3 wt% DMIC-TRZ 膜） | 峰值 38.8%，1,000 cd/m² 33.7%，实测 LT50 = 1,341 h | [^7][^8] |

## 同骨架理论基准与五元硒吩环窄带长寿对照

围绕这组含硒基准还有两处跨文献连接需要区分口径：第一，[[yin-2026-bnsse-heteroatom|Yin 等以 BNSSe 为母体设计七种蓝／红候选分子]]时，在 Table 2 与 Table 5 同时列出了 BNSSe 的理论计算值（504 nm，ΔE_ST = 0.103 eV，k_RISC = 1.77 × 10⁵ s⁻¹）和带表注引用的实验值（520 nm，0.120 eV，6.00 × 10⁵ s⁻¹），抽取训练标签时不能把同表两列混读；第二，将六元环硒嵌入改为五元二苯并硒吩稠环后，[[liu-2026-dbse-bn|Liu 等的 DBSe-BN]] 在同一 DMIC-TRZ 主体直接器件中既保持了 2.5 × 10⁶ s⁻¹ 的高速 RISC 和 33.7% 的 1,000 cd/m² EQE，又把器件 EL 半峰宽从 BNSeSe 器件 D 的 48 nm 压窄一半至 24 nm（517 nm），并在初始 1,000 cd/m² 下取得实测 LT90 = 84 h、LT50 = 1,341 h（加入 Ir(ppy)₃ 敏化后初始 5,000 cd/m² 实测 LT50 = 318 h，外推 1,000 cd/m² 为 5,310 h）。这证明含硒骨架的宽谱并非硒原子不可避免的宿命，成环几何刚性同样决定固态电致发光线宽。[^5][^6][^7][^8]

::: wiki-related
- [[hu-2022-bnsese-preprint|BNSeSe 的绿光发射与黄光敏化]]
- [[ge-2026-heavy-atom-correction|位点重原子研究的图1更正]]
- [[yin-2026-bnsse-heteroatom|BNSSe 骨架的杂原子位置与蓝红发光计算]]
- [[liu-2026-dbse-bn|DBSe-BN 的五元含硒环、同文对照与寿命]]
- [[selenium-loading-brightness|含硒发射体提高掺量后，高亮效率和谱宽能否同时改善？]]
:::

::: wiki-sources
[^1]: BNSeSe 的绿光发射与黄光敏化，[电子页 4，1 wt% DMIC-TRZ 薄膜速率与器件 D 的 512 nm／48 nm EL](../raw/imports/papers/hu-2022-bnsese-preprint.pdf#page=4)。
[^2]: 位点重原子研究的图1更正，[电子页 1，更正正文明确溶液态 FWHM 为 38 nm 及速率数量级](../raw/imports/papers/ge-2026-heavy-atom-correction.pdf#page=1)。
[^3]: 位点重原子研究的图1更正，[电子页 2，替换后的 Figure 1 对照标注](../raw/imports/papers/ge-2026-heavy-atom-correction.pdf#page=2)。
[^4]: BNSeSe 的绿光发射与黄光敏化，[电子页 5，Table 2 器件 D（36.8%／34.0%）、黄光敏化器件 E 与无敏化对照 F](../raw/imports/papers/hu-2022-bnsese-preprint.pdf#page=5)。
[^5]: BNSSe 骨架的杂原子位置与蓝红发光计算，[电子页 10，Table 2 理论发射波长与母体实验表注](../raw/imports/papers/yin-2026-bnsse-heteroatom.pdf#page=10)。
[^6]: BNSSe 骨架的杂原子位置与蓝红发光计算，[电子页 13，Table 5 BNSSe 室温计算速率与实验速率并列对照](../raw/imports/papers/yin-2026-bnsse-heteroatom.pdf#page=13)。
[^7]: DBSe-BN 的五元含硒环、同文对照与寿命，[电子页 5，Table 1 稀甲苯 21 nm PL 与 3 wt% DMIC-TRZ 薄膜速率](../raw/imports/papers/liu-2026-dbse-bn.pdf#page=5)。
[^8]: DBSe-BN 的五元含硒环、同文对照与寿命，[电子页 7，Table 2 24 nm 直接器件、Ir(ppy)₃ 敏化与实测／外推寿命](../raw/imports/papers/liu-2026-dbse-bn.pdf#page=7)。
:::
