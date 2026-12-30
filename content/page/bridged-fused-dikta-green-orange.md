---
page_id: bridged-fused-dikta-green-orange.md
title: 把两个 DiKTa 羰基核做刚性稠合或桥连，谱带收窄后会牺牲反向系间窜越和量子产率吗？
aliases:
  - 双 DiKTa 稠合、成环锁定与芴／苯胺桥连的谱宽–延迟寿命反差
keywords:
  - DiKTa
  - 双 DiKTa 稠合
  - DDiKTa-F
  - DDiKTa-A
  - Iso-DiDiKTa
  - 延迟寿命
---

# 把两个 DiKTa 羰基核做刚性稠合或桥连，谱带收窄后会牺牲反向系间窜越和量子产率吗？

## 简介

::: wiki-intro
将羰基／氮多重共振单元 DiKTa 二聚或与吖啶酮进一步闭环，既可通过非共轭芴桥／供电子苯胺桥调出绿光与橙光，也可经芳环刚性稠合将溶液半峰宽压至 19 nm。多组实验一致警示：在羰基稠环家族中，成环收窄谱带往往伴随薄膜延迟寿命拉长数倍至二十余倍，甚至大幅压低空气下量子产率。[^1][^2][^3][^4]
:::

::: wiki-infobox
- 结构对照：芳核稠合双 DiKTa（Tol／Cz／Nap）、吖啶酮闭环（Acr-DiKTa → Iso-DiDiKTa）、桥连双核（芴桥 DDiKTa-F、苯胺桥 DDiKTa-A）
- 核心反差：Nap 稠合膜谱宽最窄（25 nm）但延迟寿命达 1,200.1 μs（Tol 的 22.8 倍）；Iso-DiDiKTa 闭环收窄 4 nm 但 PLQY 从 38% 跌至 3.9%
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [DDiKTa-F](/molecules/LIB-285556EE005A823B) |

## 刚性稠合与再成环中的“窄谱宽–慢延迟”权衡

两项独立对照揭示了羰基稠环过度刚性化对自旋转换的压制：[[choudhary-fused-dikta-comparison|Choudhary 等将两个 DiKTa 单元分别与甲苯（Tol）、咔唑（Cz）及萘（Nap）中心稠合]]（注意 ChemRxiv v1 表 2 首行印作 Ph 而摘要、图 7 与本地作者稿均为 Tol，且表题虽写纯膜、表注 b 实为 1 wt% mCP 掺杂旋涂膜；两稿只计一次）：萘稠合体在 10⁻⁶ M 甲苯与 1 wt% mCP 膜中半峰宽均最窄（19 与 25 nm，Tol 由 27 nm 展宽至 47 nm），但其薄膜延迟寿命高达 1,200.1 μs，约为 Tol 对照（52.7 μs）的 22.8 倍！同理，[[kalab-2025-acr-dikta-ring-fusion|Kalab 等对比接入吖啶酮的 Acr-DiKTa 与再经羰基桥闭环的 Iso-DiDiKTa]]：闭环虽使甲苯半峰宽从 38 nm 收窄至 34 nm，但在 298 K、1 wt% PMMA 膜中，延迟寿命从 554 μs 拉长至 2,200 μs，估算 k_RISC 从 1.81 × 10³ 跌至 0.45 × 10³ s⁻¹，空气下 PLQY 更由 38% 骤降至 3.9%。若仅按静态溶液线宽筛选分子，极易选出三重态严重滞留的低产率结构。[^1][^5][^2]

| 羰基二聚或成环分子 | 连接／成环方式 | 溶液 PL 峰／FWHM（nm） | 掺杂膜 FWHM 与延迟动力学 | 薄膜 PLQY 或 OLED 表现 | 来源 |
|---|---|---|---|---|---|
| DiKTa-Tol／Cz／Nap-DiKTa | 中心芳核刚性稠合 | 457／27；479／42；494／19 | 1% mCP：47／51／25 nm；τ_d = 52.7／68.1／1,200.1 μs | Nap 膜最窄但 τ_d 慢 22.8 倍；无器件滚降表 | [^1][^5] |
| Acr-DiKTa → Iso-DiDiKTa | 吖啶酮接入 → 再羰基成环 | —／38 → —／34 | 1% PMMA：τ_d 554 → 2,200 μs；k_RISC 1.81→0.45×10³ s⁻¹ | 空气下膜 PLQY：38% → 3.9% | [^2] |
| DDiKTa-F | 芴桥非共轭连接双 DiKTa | 绿光区 | 2 wt% mCP 膜 FWHM 49 nm | 直接 OLED 峰值 EQE 15.3%，100 cd/m² 9.9% | [^3][^6] |
| DDiKTa-A（预印本+期刊+学位论文） | 中央苯胺桥连接双 DiKTa | 橙光区（SRCT→LRCT 延伸） | 直接发光滚降大，需超荧光敏化 | 直接 EQE 20.3%／13.2% → 敏化 24.3%／22.5%（峰值／100 cd/m²；1,000 cd/m² 14.6%） | [^4][^7][^8] |

## 芴桥与苯胺桥双核器件滚降及学位论文多版本去重

改用单键桥连两个 DiKTa 核时，[[sun-2024-ddikta-f|芴桥 DDiKTa-F]]（2 wt% mCP 膜 FWHM 49 nm；馆藏 0188 预印本不重复计数）在直接绿光器件中峰值 EQE 为 15.3%、100 cd/m² 下跌至 9.9%；[[wu-2023-ddikta-a-preprint|中央苯胺桥供电子调至橙光的 DDiKTa-A]] 直接器件同样从峰值 20.3% 跌至 100 cd/m² 的 13.2%，改用超荧光敏化后才提升至峰值 24.3%、100 cd/m² 22.5% 与 1,000 cd/m² 14.6%。注意 DDiKTa-A 同时出现在本地 ChemRxiv 预印本、正式期刊版以及[[wu-dikta-rainbow-thesis|Sen Wu 的博士学位论文]]中（该学位论文其余章节还分别对应外围给体强度调控 SRCT/LRCT、3TPA/3DPA-DiKTa 与硼羰基融合 DOBDiKTa 四篇已发表论文），跨文献统计羰基器件样本量时必须严格执行同源合并。[^3][^6][^4][^7][^8]

::: wiki-related
- [[choudhary-fused-dikta-comparison|双 DiKTa 稠合骨架的谱宽与延迟寿命]]
- [[kalab-2025-acr-dikta-ring-fusion|Acr-DiKTa 与 Iso-DiDiKTa 的成环对照]]
- [[sun-2024-ddikta-f|芴桥 DDiKTa-F 的绿光与器件滚降]]
- [[wu-2023-ddikta-a-preprint|苯胺桥 DDiKTa-A 橙光 OLED 的直接与敏化对照]]
- [[wu-dikta-rainbow-thesis|Wu 博士论文：DiKTa 激发态调控与多色发射]]
- [[dikta-materials|DiKTa 系羰基多重共振材料]]
:::

::: wiki-sources
[^1]: 双 DiKTa 稠合骨架的谱宽与延迟寿命，[电子页 16，表 2：Tol／Cz／Nap 三种稠合分子的甲苯与 1 wt% mCP 膜数据](../raw/imports/papers/choudhary-fused-dikta-comparison.pdf#page=16)。
[^2]: Acr-DiKTa 与 Iso-DiDiKTa 的成环对照，[电子页 1，甲苯谱宽](../raw/imports/papers/kalab-2025-acr-dikta-ring-fusion.pdf#page=1) · [电子页 7，Table 2：1 wt% PMMA 膜延迟寿命、k_RISC 与 PLQY](../raw/imports/papers/kalab-2025-acr-dikta-ring-fusion.pdf#page=7)。
[^3]: 芴桥 DDiKTa-F 的绿光与器件滚降，[电子页 2，2 wt% mCP 膜 49 nm 谱宽](../raw/imports/papers/sun-2024-ddikta-f.pdf#page=2)。
[^4]: 苯胺桥 DDiKTa-A 橙光 OLED 对照，[电子页 3，直接与超荧光器件效率概述](../raw/imports/papers/wu-2023-ddikta-a-preprint.pdf#page=3)。
[^5]: 双 DiKTa 稠合骨架的谱宽与延迟寿命，[电子页 17，图 7 掺杂膜说明与两稿命名核对](../raw/imports/papers/choudhary-fused-dikta-comparison.pdf#page=17)。
[^6]: 芴桥 DDiKTa-F 的绿光与器件滚降，[电子页 5，器件峰值与 100 cd/m² 效率结论](../raw/imports/papers/sun-2024-ddikta-f.pdf#page=5)。
[^7]: 苯胺桥 DDiKTa-A 橙光 OLED（正式期刊版），[电子页 6，Table 2：24.3%／22.5%／14.6% 超荧光效率确认](../raw/imports/papers/wu-2023-ddikta-a-preprint-journal.pdf#page=6)。
[^8]: Wu 博士论文，[电子页 192，橙光苯胺桥部分与预印本对应声明](../raw/imports/papers/wu-dikta-rainbow-thesis.pdf#page=192)。
:::
