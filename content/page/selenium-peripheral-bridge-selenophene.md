---
page_id: selenium-peripheral-bridge-selenophene.md
title: 把硒放到外围给体、硒吩稠环或间位桥上，快 RISC 换来的高亮效率会伴随寿命折损吗？
aliases:
  - 含硒多重共振分子的取代位置、百万级 RISC 与器件寿命得失
keywords:
  - 硒取代
  - BN-STO
  - PSeZBN2
  - 硒吩
  - DBNOSe
  - SeNBN
  - SBN-DPSe
---

# 把硒放到外围给体、硒吩稠环或间位桥上，快 RISC 换来的高亮效率会伴随寿命折损吗？

## 简介

::: wiki-intro
硒原子凭借强重原子自旋轨道耦合与较长的 C–Se 键诱导扭曲位阻，能够将硼氮多重共振分子的 k_RISC 从 10⁴ s⁻¹ 量级一举推升至 10⁵–10⁶ s⁻¹ 量级，显著压低高亮度效率滚降。但硒接入外围杂蒽酮、吩硒嗪、咔唑苯硒醚、硒吩稠环或间位硒桥时，对器件工作寿命与高掺量色坐标的影响并非单向利好。[^1][^2][^3][^4]
:::

::: wiki-infobox
- 硒接入方式：外围硒杂蒽酮（BN-STO）、吩硒嗪异构体（PSeZBN2）、硒吩稠环（BCzSe-G/Y/R）、间位硒桥（DBNOSe）、苯硒基／二苯硒（SeNBN、2SetCzBN、SBN-DPSe）
- 核心权衡：BN-STO 比氧对照 BN-XTO 高亮效率大幅领先，但实测 LT50 由 354 h 降至 35 h；跨表引用须排查十倍单位换算与亮度表注笔误
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [BN-STO](/molecules/LIB-7E2C0B447621BB6C) |
| 分子与性质 | [BN-XTO](/molecules/LIB-144262A3688C2480) |
| 分子与性质 | [PSeZBN2](/molecules/LIB-5ACDC7AC18BC6C3E) |
| 分子与性质 | [SeNBN](/molecules/LIB-515EB6B94CB1537D) |
| 分子与性质 | [SetBuNBN](/molecules/LIB-FAAD1A62E931653D) |
| 分子与性质 | [SBN-DP 参照](/molecules/LIB-894193E4C821E63A) |

## 同条件氧／硫／硒配对中的高亮度效率跃升与寿命反向剪刀差

最严格的同浓度氧–硒直接配对来自[[hu-2023-bnsto|Hu 等在外围接入硒杂蒽酮（BN-STO）与氧杂蒽酮（BN-XTO）的对照]]：5 wt% DMIC-TRZ 薄膜中，硒取代使 k_RISC 从 3.0 × 10⁴ 提速 4 倍至 1.2 × 10⁵ s⁻¹；5 wt% 直接 OLED 的峰值 EQE 由 37.3% 升至 40.1%，1,000 cd/m² 下更由 18.6% 跃升至 28.1%（1 wt% BN-STO 加 25 wt% 5TBuCzBN 敏化后 1,000 cd/m² 达 34.0%）；然而在同一初始亮度下，5 wt% 直接器件的实测 LT50 却从氧对照 BN-XTO 的 354 h 骤降至 BN-STO 的 35 h，清晰暴露了含硒外围 C–Se 键在长期电驱动下的化学脆弱性。在稠环硒吩方向，[[zhang-2026-selenophene|Zhang 等的 BCzSe-G 与硫对照 BCzS-G]] 将直接器件 1,000 cd/m² EQE 从 24.0% 提至 30.3%，并将同家族扩展至红光 BCzSe-R（595 nm／42 nm，峰值 EQE 33.6%）。[^1][^5][^3]

| 含硒体系与对照母体 | 硒位置与薄膜动力学 k_RISC | 直接／敏化器件效率亮点 | 寿命、色漂移或原表异文警示 | 来源 |
|---|---|---|---|---|
| BN-XTO → BN-STO（外围氧→硒） | 5% DMIC-TRZ：3.0×10⁴ → 1.2×10⁵ s⁻¹ | 5% 直接 EQE：37.3%／18.6% → 40.1%／28.1%（峰值／1,000 cd/m²） | 同初始亮度实测 LT50 由 354 h 降至 35 h | [^1][^5] |
| PSeZBN2（吩硒嗪位点异构） | 混合 SRCT/LRCT：2.2 × 10⁶ s⁻¹ | 5% 直接 517 nm，峰值 29.5%，10,000 cd/m² 25.1% | 作 25% 敏化剂驱动 DtCzB-DPTRZ 时 10,000 cd/m² EQE 6.0%→21.0%；表注亮度有重复笔误 | [^2][^6] |
| BCzS-G → BCzSe-G／BCzSe-R | 硒吩稠环绿至红光扩展 | 绿光 1,000 cd/m² EQE：24.0% → 30.3%；红光峰值 33.6% | 红光 EL 595 nm／42 nm；寿命按原表同亮度条件读取 | [^3] |
| NBN／tBuNBN → SeNBN／SetBuNBN | 1.48×10⁴ → 3.34×10⁵；0.99×10⁴ → 2.30×10⁵ s⁻¹ | 外围苯硒基将 k_RISC 放大逾 20 倍 | 本地为作者稿，速率随原文提取模型保留 | [^7] |
| 2SetCzBN（3,6-二苯硒基咔唑） | ΔE_ST = 0.14 eV，k_RISC = 2.49 × 10⁶ s⁻¹ | PhCzBCz + 15% FIrpic：27.6%／22.2%（调 ETL 厚峰值 31.3%） | 稀甲苯 FWHM 26 nm；两套 ETL 厚度峰值勿混并 | [^8] |
| SBN-DP／DPS → SBN-DPSe | 外围硒+位阻：5.1 × 10⁵ s⁻¹ | 1 wt% 与 3 wt% 带宽均 23 nm；1,000 cd/m² EQE 17.7% → 22.5% | 适度增浓（3 wt%）未展宽且改善工作亮度效率 | [^4] |
| BNO → DBNOSe（间位硒桥预印本） | 母体未检出延迟组分 → 1.35 × 10⁶ s⁻¹ | SiTrCz2 1%→5%→10% 峰值 EQE：24.5%→29.4%→29.0% | EL 从 483 移至 498 nm（CIE y 达 0.536）；转引 CzBSe k_r 正文与表差 10 倍 | [^9][^10] |

## 百万级 RISC 含硒分子的双重角色与原表笔误审计

当硒取代把 k_RISC 推至 10⁶ s⁻¹ 量级时（如[[zou-2024-psezbn|吩硒嗪异构体 PSeZBN2 达 2.2 × 10⁶ s⁻¹]]、[[wang-2026-2setczbn-selenium|2SetCzBN 达 2.49 × 10⁶ s⁻¹]]、[[liu-dbnose-meta-selenium-preprint|间位硒桥双核 DBNOSe 达 1.35 × 10⁶ s⁻¹]]，以及提速逾 20 倍的[[senbn-2024-peripheral-selenium|SeNBN／SetBuNBN]] 和耐掺量的[[zhang-2026-sbn-dpse|SBN-DPSe]]），材料不仅能直接发光，还可像 PSeZBN2 那样以 25 wt% 充当敏化剂，把 1 wt% DtCzB-DPTRZ 在 10,000 cd/m² 下的 EQE 从 6.0% 拉升至 21.0%。回查此类论文表格时须格外留心两处文本异文：一是 Zou 等 Table 2 列标题与正文为 10,000 cd/m²（25.1%，讨论段另写 25.4%），但表注误重复印出 1,000 cd/m²；二是 DBNOSe 预印本转引 CzBSe 辐射速率时正文写 5 × 10⁵ s⁻¹、表 1 单位换算为 5 × 10⁶ s⁻¹，且 DBNOSe 掺量从 1% 升至 10% 时 EL 由 483 nm 绿移至 498 nm（CIE y = 0.536），已脱离蓝光色域。[^2][^6][^8][^9][^10]

::: wiki-related
- [[hu-2023-bnsto|BN-STO 外围硒取代的绿光效率与寿命]]
- [[zou-2024-psezbn|PSeZBN2 的快 RISC 与高亮度器件]]
- [[zhang-2026-selenophene|BCzSe 系列的硒吩融合与绿到红光器件]]
- [[liu-dbnose-meta-selenium-preprint|间位硒桥 DBNOSe 的辐射衰减与反向系间窜越]]
- [[senbn-2024-peripheral-selenium|NBN 与 tBuNBN 的外围硒取代引起的动力学变化]]
- [[wang-2026-2setczbn-selenium|3,6-二苯硒基咔唑 2SetCzBN 的动力学与绿光器件]]
- [[zhang-2026-sbn-dpse|外围硒与位阻并用的 SBN-DPSe 蓝光器件]]
:::

::: wiki-sources
[^1]: BN-STO 外围硒取代的绿光效率与寿命，[电子页 4，Table 1：5 wt% DMIC-TRZ 薄膜 RISC 速率对比](../raw/imports/papers/hu-2023-bnsto.pdf#page=4)。
[^2]: PSeZBN2 的快 RISC 与高亮度器件，[电子页 10，Table 1：PSeZBN2 2.2 × 10⁶ s⁻¹ 薄膜速率](../raw/imports/papers/zou-2024-psezbn.pdf#page=10)。
[^3]: BCzSe 系列的硒吩融合与绿到红光器件，[电子页 6，硫硒对照](../raw/imports/papers/zhang-2026-selenophene.pdf#page=6) · [电子页 7，Table 2：绿黄红器件效率](../raw/imports/papers/zhang-2026-selenophene.pdf#page=7)。
[^4]: 外围硒与位阻并用的 SBN-DPSe 蓝光器件，[电子页 6，Table 2 与 Conclusion：k_RISC 及 1／3 wt% 器件](../raw/imports/papers/zhang-2026-sbn-dpse.pdf#page=6)。
[^5]: BN-STO 外围硒取代的绿光效率与寿命，[电子页 5，Table 2：直接器件效率与 35 对 354 h LT50](../raw/imports/papers/hu-2023-bnsto.pdf#page=5) · [电子页 6，1 wt% 敏化器件](../raw/imports/papers/hu-2023-bnsto.pdf#page=6)。
[^6]: PSeZBN2 的快 RISC 与高亮度器件，[电子页 12，Table 2 直接发光](../raw/imports/papers/zou-2024-psezbn.pdf#page=12) · [电子页 13，Table 3 敏化 DtCzB-DPTRZ 与讨论](../raw/imports/papers/zou-2024-psezbn.pdf#page=13)。
[^7]: NBN 与 tBuNBN 的外围硒取代动力学变化，[电子页 10，Conclusion：母体与硒取代 k_RISC 对照](../raw/imports/papers/senbn-2024-peripheral-selenium.pdf#page=10)。
[^8]: 3,6-二苯硒基咔唑 2SetCzBN 的动力学与绿光器件，[电子页 1，摘要：光物性与 FIrpic 敏化器件](../raw/imports/papers/wang-2026-2setczbn-selenium.pdf#page=1) · [电子页 6，ETL 厚度优化讨论](../raw/imports/papers/wang-2026-2setczbn-selenium.pdf#page=6)。
[^9]: 间位硒桥 DBNOSe 预印本，[电子页 10，图 4 与速率正文](../raw/imports/papers/liu-dbnose-meta-selenium-preprint.pdf#page=10) · [电子页 11，表 1 转引单位差异](../raw/imports/papers/liu-dbnose-meta-selenium-preprint.pdf#page=11)。
[^10]: 间位硒桥 DBNOSe 预印本，[电子页 12，表 2：SiTrCz2 中 1%–10% 掺量红移与色坐标](../raw/imports/papers/liu-dbnose-meta-selenium-preprint.pdf#page=12)。
:::
