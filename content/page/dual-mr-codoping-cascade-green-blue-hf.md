---
page_id: dual-mr-codoping-cascade-green-blue-hf.md
title: 从双 MR 双向共掺到绿光超荧光与多级传能，换敏化剂翻五倍寿命时付出了多少效率和谱宽代价？
aliases:
  - 双 MR 互补共掺、多路径传能绿光 PSF 与 ω-DABNA-PH／W-DABNA-Cz／BTC-BNCz 敏化权衡
keywords:
  - 双 MR 共掺
  - 多路径能量转移
  - ω-DABNA-PH
  - W-DABNA-Cz
  - BTC-BNCz
  - LT95
---

# 从双 MR 双向共掺到绿光超荧光与多级传能，换敏化剂翻五倍寿命时付出了多少效率和谱宽代价？

## 简介

::: wiki-intro
为破解高掺量猝灭或高亮度三重态堆积，发光层工程除常规“单一敏化剂 + 低掺终端”外，还探索了“两种互补多重共振发光体等总掺量双向共掺”以及“激基复合主体 + 磷光敏化多路径级联传能”。而在固定绿光终端更换 TADF 敏化剂的多组对照中，5 倍的实测 LT95 寿命增益与高亮度效率提升背后，各自对应着明确的工作点 EQE 取舍或 3 nm 谱带展宽。[^1][^2][^3][^4]
:::

::: wiki-infobox
- 工程方案：A-MR／T-MR 固定 8 wt% 总掺量共掺、激基复合+磷光多路径绿光 PSF、ω-DABNA-PH 换敏化剂、W-DABNA-Cz 敏化展宽、BTC-BNCz 双敏化体系核查
- 关键权衡：ω-DABNA-PH 换用 4CzIPN 使 LT95 从 109 增至 580 h，但 1,000 cd/m² EQE 从 23.1% 降至 18.5%；跨文比较 BTC-BNCz 勿忽略无敏化基线差异
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [BTC-BNCz](/molecules/LIB-A994017E7EE3E3DE) |

## 固定总掺量的双 MR 互补共掺与激基复合–磷光级联传能

在不引入宽谱第三敏化剂的前提下，[[lee-2026-dual-mr-cage|Lee 等在 mCBP 中固定 8 wt% 总客体浓度，对比纯 A-MR、纯 T-MR 与 5 wt% A-MR + 3 wt% T-MR 共掺]]：单掺 8 wt% A-MR 在 1,000 cd/m² 下严重展宽至 57 nm（峰值 EQE 11.3%），单掺 8 wt% T-MR 虽保住 23 nm 窄带但峰值 EQE 亦仅 11.5%；按 5% + 3% 互补共掺构建双向能量传递笼后，既守住了 24 nm 窄带，又将峰值 EQE 提升至 16.0%。在绿光高亮度端，[[green-2025-multiple-transfer-high-brightness|结合激基复合主体与磷光敏化的多路径能量转移绿光 OLED]] 在峰值 36.0% 基础上，于 5,000 和 10,000 cd/m² 超高亮度下仍维持 30.4% 与 27.7% 的高效率；[[kumar-2026-green-psf-review|Kumar 等的绿色磷光敏化荧光（PSF）综述]]将其设计约束归纳为四项耦合条件——促进 FRET（受谱重叠、距离与偶极取向因子 κ² 共同支配）、压低短程 Dexter 转移、减少终端电荷俘获以及用高 T₁ 激基复合主体阻断反向传能，单靠拉高终端浓度缩短距离反而会触发 Dexter 与电荷俘获折损。[^1][^5][^2][^6]

| 终端与发光层架构对比 | 关键配方变量 | EL 峰／FWHM（nm） | 效率与高亮度表现 | 寿命或谱宽代价核查 | 来源 |
|---|---|---|---|---|---|
| 8% A-MR／8% T-MR → 5% A + 3% T | mCBP 固定 8 wt% 总掺量共掺 | 1,000 cd/m² FWHM：57／23 → 24 | 峰值 EQE：11.3%／11.5% → 16.0% | 互补双向 FRET 同时抑制聚集展宽与猝灭 | [^1][^5] |
| 多路径传能绿光 PSF | 激基复合主体 + 磷光敏化级联 | 窄带绿光 | 峰值 36.0%；5k／10k cd/m² 30.4%／27.7% | 需配合[[kumar-2026-green-psf-review|PSF 综述]]四参数平衡 Dexter 与俘获 | [^2][^6] |
| 1% ω-DABNA-PH：器件 I 对 K | 20% 3Cz2DPhCzBN（I）对 20% 4CzIPN（K） | 均为 522 | 1,000 cd/m² EQE：23.1%（I）对 18.5%（K） | 1,000 cd/m² LT95：109 h（I）→ 580 h（K），5.3 倍寿命换 4.6% 效率折损 | [^3][^7] |
| W-DABNA-Cz 直接 → 敏化（手稿） | 引入 4tCzBN-PhCN 敏化剂 | 515／27 → 515／30 | 峰值／1k：31.0%／26.5% → 36.1%／34.3%（10k 29.5%） | 峰位不变但谱宽增 3 nm；1,000 cd/m² LT95 = 202 h | [^4] |
| BTC-BNCz 两组敏化论文并读 | PPF+20% CzO-TRZ+1% 终端 对 DPEPO+30% DspiroAc-TRZ+0.7% | 496／39 对 494／37 | 峰值 EQE：30.3% 对 35.2%（后者 1k 26.7%） | 主体、敏化剂与终端掺量全变；CzO-TRZ 自发光 33.4% 属另一发光物种 | [^8][^9] |

## 绿光超荧光换敏化剂的效率–寿命跷跷板与跨文基线核对

在固定 1 wt% 纯绿终端 ω-DABNA-PH（EL 峰均为 522 nm）的严格对照中，[[lee-2024-green-hf|Lee 等将 20 wt% 敏化剂从 3Cz2DPhCzBN（器件 I）换为 4CzIPN（器件 K）]]：初始 1,000 cd/m² 下的实测 LT95 从 109 h 跃升逾五倍至 580 h，但同一亮度下的 EQE 则由 23.1% 降至 18.5%（注意原文个别正文段落把亮度分母面积排印为 cm² 而漏印 cd/m²，读数以 Table 2 为准），直观展示了高能量敏化剂与更稳健敏化剂之间的效率–寿命跷跷板。[[tanaka-w-dabna-cz|Tanaka 等的 W-DABNA-Cz 手稿]]引入 4tCzBN-PhCN 敏化剂后，515 nm 峰位不变，1,000 cd/m² EQE 从直接器件的 26.5% 提至 34.3%（峰值 31.0%→36.1%，10,000 cd/m² 29.5%，1,000 cd/m² LT95 = 202 h），代价是 EL 半峰宽由 27 nm 增至 30 nm。此外，把[[zhang-czotrz-btc|PPF 中 CzO-TRZ 敏化 1 wt% BTC-BNCz（峰值 30.3%，496 nm／39 nm）]] 与[[li-2023-btc-bncz|DPEPO 中 DspiroAc-TRZ 敏化 0.7 wt% BTC-BNCz（峰值 35.2%，494 nm／37 nm；3 wt% PhCzBCz 直接器件 27.0%）]] 并读时须注意：前一篇中 20 wt% CzO-TRZ 自发光虽达 33.4%（天蓝），不能直接拿 30.3% 减 33.4% 认为“敏化降效”，而必须对照同主体同终端浓度的无敏化 BTC-BNCz 基线。[^3][^7][^4][^8][^9]

::: wiki-related
- [[lee-2026-dual-mr-cage|A-MR／T-MR 共掺蓝光器件的浓度与器件寿命对照]]
- [[green-2025-multiple-transfer-high-brightness|多路径能量转移的高亮窄带绿光 OLED]]
- [[kumar-2026-green-psf-review|绿色磷光敏化荧光 OLED 的能量转移与寿命约束]]
- [[lee-2024-green-hf|ω-DABNA-PH 纯绿超荧光器件的敏化剂对照]]
- [[tanaka-w-dabna-cz|W-DABNA-Cz 引入敏化剂后峰位不变，谱带变宽]]
- [[zhang-czotrz-btc|CzO-TRZ 从天蓝发光体到 BTC-BNCz 敏化剂]]
- [[li-2023-btc-bncz|BTC-BNCz 稠合硫骨架与 DspiroAc-TRZ 辅助主体]]
- [[jeon-2026-napbf-green|扩展稠环绿光终端的效率与 LT95 排序]]
:::

::: wiki-sources
[^1]: A-MR／T-MR 共掺蓝光器件研究，[电子页 7，Table 1：固定 8 wt% 总掺量单掺与 5%+3% 共掺对比](../raw/imports/papers/lee-2026-dual-mr-cage.pdf#page=7)。
[^2]: 多路径能量转移的高亮窄带绿光 OLED，[电子页 1，摘要：36.0% 峰值与 5,000／10,000 cd/m² 效率](../raw/imports/papers/green-2025-multiple-transfer-high-brightness.pdf#page=1) · [电子页 7，Conclusion](../raw/imports/papers/green-2025-multiple-transfer-high-brightness.pdf#page=7)。
[^3]: ω-DABNA-PH 纯绿超荧光器件的敏化剂对照，[电子页 5，Table 2：器件 I 与 K 在 1,000 cd/m² 下的效率及单位核对](../raw/imports/papers/lee-2024-green-hf.pdf#page=5)。
[^4]: W-DABNA-Cz 手稿，[电子页 7，表 2 与图 6：直接 27 nm 对敏化 30 nm 及 202 h LT95](../raw/imports/papers/tanaka-w-dabna-cz.pdf#page=7)。
[^5]: A-MR／T-MR 共掺蓝光器件研究，[电子页 9，Conclusion：互补重叠与双向能量转移机制](../raw/imports/papers/lee-2026-dual-mr-cage.pdf#page=9)。
[^6]: 绿色磷光敏化荧光 OLED 综述，[电子页 3，§2.1 四项设计约束](../raw/imports/papers/kumar-2026-green-psf-review.pdf#page=3) · [电子页 9，FRET、Dexter 与电荷俘获折衷](../raw/imports/papers/kumar-2026-green-psf-review.pdf#page=9)。
[^7]: ω-DABNA-PH 纯绿超荧光器件的敏化剂对照，[电子页 6，109 h 对 580 h LT95 寿命与敏化剂讨论](../raw/imports/papers/lee-2024-green-hf.pdf#page=6)。
[^8]: CzO-TRZ 天蓝发光与 BTC-BNCz 敏化研究，[电子页 5，直接器件 33.4%](../raw/imports/papers/zhang-czotrz-btc.pdf#page=5) · [电子页 6，敏化 1 wt% BTC-BNCz 30.3%](../raw/imports/papers/zhang-czotrz-btc.pdf#page=6)。
[^9]: BTC-BNCz 稠合硫骨架与 DspiroAc-TRZ 辅助主体，[电子页 3，Table 1 薄膜参数](../raw/imports/papers/li-2023-btc-bncz.pdf#page=3) · [电子页 5，Fig. 4：0.7 wt% 敏化器件 35.2%／26.7%](../raw/imports/papers/li-2023-btc-bncz.pdf#page=5)。
:::
