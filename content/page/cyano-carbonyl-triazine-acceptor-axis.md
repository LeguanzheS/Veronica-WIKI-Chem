---
page_id: cyano-carbonyl-triazine-acceptor-axis.md
title: 给多重共振或咔唑腈骨架附加氰基、羰基或三嗪辅助受体，短程窄谱和长程快 RISC 如何取舍？
aliases:
  - 氰基、吡啶二甲腈、芳基羰基与三嗪辅助受体在直接发光及敏化中的长短轴效应
keywords:
  - 辅助受体
  - 氰基修饰
  - 三嗪外围
  - TPA-CN-BN
  - TCzBN-BP
  - TRZ-TBN
  - 4tCzBN-PhCN
---

# 给多重共振或咔唑腈骨架附加氰基、羰基或三嗪辅助受体，短程窄谱和长程快 RISC 如何取舍？

## 简介

::: wiki-intro
在硼氮多重共振核心或多咔唑苯甲腈骨架外围附加氰基（–CN）、吡啶二甲腈、二苯甲酮／芴酮羰基或三嗪（TRZ）受体，旨在引入混合长短程电荷转移以加速自旋翻转。横向比较五组体系可见：当受体与核刚性共轭过强时极易引发极性溶剂化红移展宽，而将其置于长短轴正交或分子内非共价锁定位点，则能在保持 23–35 nm 窄带的同时收获高亮度与百小时级敏化寿命。[^1][^2][^3][^4][^5]
:::

::: wiki-infobox
- 受体设计：长短轴氰基硼氮（Cz/TPA/PTZ-CN-BN）、吡啶二甲腈（BNPCN）、苯甲酰／芴酮基（TCzBN-BP/FP）、外围三嗪非共价作用（TRZ-TBN）、PhCN 辅助受体敏化剂
- 关键反差：TCzBN-FP 比 BP 更强长程极性敏感，EL 展宽至 56 nm 且 EQE 降；TRZ-TBN 以非共价锁定位阻在 5 wt% 敏化下获 40.5%／23 nm；4tCzBN-PhCN 敏化 LT95 达 454 h
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [Cz-CN-BN](/molecules/LIB-1D3C9126CFDAC617) |
| 分子与性质 | [TPA-CN-BN](/molecules/LIB-4EACB0BA781960B0) |
| 分子与性质 | [PTZ-CN-BN](/molecules/LIB-C268313B687DDB86) |
| 分子与性质 | [TCzBN-BP](/molecules/LIB-D0916F7755B5DE0D) |
| 分子与性质 | [TCzBN-FP](/molecules/LIB-127DBBEC68FCA363) |

## 长短轴电荷转移与羰基／吡啶二甲腈混合 CT 的谱宽边界

在直接接入吸电子基团的绿光体系中，电荷转移方向与刚性程度直接决定薄膜是否严重展宽：[[huang-2023-tczbn-bp-fp|Huang 等在 TCzBN 上引入二苯甲酮羰基（TCzBN-BP）与刚性平面芴酮羰基（TCzBN-FP）]]，虽然两者在 SF3TRZ 膜中的 k_RISC 均比母体 TCzBN（1.2 × 10⁴ s⁻¹）提速 4–6 倍至 7.7 × 10⁴ 与 5.1 × 10⁴ s⁻¹，但保留主导短程 CT 的 TCzBN-BP（3 wt%）维持了 512 nm／35 nm 窄带、97.6% 膜 PLQY 与 35.6%／16.0% 的器件峰值／1,000 cd/m² EQE；而长程极性敏感更强的 TCzBN-FP（5 wt%）在固态膜中显著红移展宽至 544 nm／56 nm，峰值／1,000 cd/m² EQE 反降至 27.2%／9.7%。[[liu-2025-cn-bn-hlsa|Liu 等沿长短轴分别布置电荷转移的 Cz-、TPA- 与 PTZ-CN-BN]] 则在统一 PhCzBCz∶5 wt% 器件中把 5 V EL 峰全部锁定在 504 nm（FWHM 依次 31、31、35 nm），TPA-CN-BN 取得 37.9%／21.8% 的峰值／1,000 cd/m² EQE，但初始 500 cd/m² 实测 LT50 中反而是咔唑取代 Cz-CN-BN 略占优（13.6 h 对 11.8 h 与 9.9 h）。[[sun-2026-bnpcn-hybrid-ct|接入吡啶二甲腈强受体的混合 CT 分子 BNPCN]] 直接器件峰值 EQE 为 22.46%，经 TADF 敏化后升至 32.11%（CIE (0.296, 0.587)）。[^2][^6][^1][^7][^3]

| 分子与受体策略 | 发光层配方 | EL 峰／FWHM（nm） | 峰值／1,000 cd/m² EQE（%） | 寿命或对比要点 | 来源 |
|---|---|---|---|---|---|
| TCzBN-BP 对 TCzBN-FP | SF3TRZ，3 wt% 对 5 wt% 直接 | 512／35 对 544／56 | 35.6／16.0 对 27.2／9.7 | 平面芴酮 FP 极性展宽显著，PLQY 97.6%→75.3% | [^2][^6] |
| Cz-／TPA-／PTZ-CN-BN | PhCzBCz，5 wt% 直接 | 均为 504；FWHM 31／31／35 | TPA 组：37.9／21.8 | 500 cd/m² LT50：Cz 13.6 > TPA 11.8 > PTZ 9.9 h | [^1][^7] |
| BNPCN（吡啶二甲腈受体） | 直接 → TADF 敏化绿光 | 敏化 CIE (0.296, 0.587) | 22.46／— → 32.11／— | 混合 LRCT/SRCT 终端仍受益于外部敏化 | [^3] |
| Cz-TBN 对 TRZ-TBN | mCPBC + 20% 5tCzBN，3% 对 5% | 478／~23 对 480／~23 | 34.1／27.8 对 40.5／31.9 | 外围三嗪非共价作用+位阻，1–10 wt% 峰移 <3 nm | [^4] |
| 4CzBN-PhCN／4tCzBN-PhCN | 敏化 t-BuCz-DABNA（TSF-DB／SB） | 均为 470；FWHM 18／21 | TSF-DB 1,000 cd/m² 表值 26.2% | 1,000 cd/m² 恒流 LT95 达 221 与 454 h | [^5][^8] |

## 外围三嗪非共价位阻与 PhCN 辅助受体对长寿命蓝光敏化的贡献

把三嗪或苯甲腈受体用于蓝光体系时，有两种成功避免谱带劣化的范式：一是在多重共振终端外围利用三嗪构建分子内非共价作用与立体遮蔽，如[[qu-2026-cztbn-trztbn|Qu 等对比 Cz-TBN 与 TRZ-TBN]]，在 1–10 wt% 掺量区间内敏化器件 EL 半峰宽稳定在约 23 nm（峰位漂移 <3 nm），mCPBC∶20 wt% 5tCzBN∶5 wt% TRZ-TBN 器件在 480 nm 处实现 40.5% 峰值 EQE 与 31.9% 的 1,000 cd/m² EQE；二是把 PhCN 辅助受体装在多咔唑苯甲腈敏化剂上以匀化电子分布，如[[huang-2024-phcn-preprint|Huang 等的 4CzBN-PhCN 与 4tCzBN-PhCN 研究]]（预印本与《Nature Materials》发表版对应）：在 SiCzCz∶SiTrzCz2（20% 掺量）直发器件中初始 5,000 cd/m² LT95 已达 26.7 与 37.6 h（TPTRZ 对照 16.4 h，无辅助受体参照仅 6.9 h），转作 t-BuCz-DABNA 的敏化剂（470 nm／18 与 21 nm）后，初始 1,000 cd/m² 下的实测恒流 LT95 更推进至 221 h 与 454 h。[^4][^5][^8]

::: wiki-related
- [[liu-2025-cn-bn-hlsa|Cz／TPA／PTZ-CN-BN 的长短轴设计与 RISC 对照]]
- [[sun-2026-bnpcn-hybrid-ct|吡啶二甲腈受体 BNPCN 的混合电荷转移与器件]]
- [[huang-2023-tczbn-bp-fp|TCzBN-BP 与 TCzBN-FP 的电荷转移和绿光器件]]
- [[qu-2026-cztbn-trztbn|Cz-TBN 与 TRZ-TBN 的浓度耐受和蓝光器件]]
- [[huang-2024-phcn-preprint|PhCN 辅助受体的蓝光敏化与器件稳定性]]
- [[fan-preprint-bnco-bncn|BN-CO／BN-CN 的羰基调控与敏化器件]]
:::

::: wiki-sources
[^1]: Cz／TPA／PTZ-CN-BN 的长短轴设计与 RISC 对照，[电子页 5，PhCzBCz 5 wt% 器件配方与 Table 2](../raw/imports/papers/liu-2025-cn-bn-hlsa.pdf#page=5)。
[^2]: TCzBN-BP 与 TCzBN-FP 的电荷转移和绿光器件，[电子页 3，SF3TRZ 薄膜光谱](../raw/imports/papers/huang-2023-tczbn-bp-fp.pdf#page=3) · [电子页 4，薄膜 PLQY 与 RISC 速率](../raw/imports/papers/huang-2023-tczbn-bp-fp.pdf#page=4)。
[^3]: 吡啶二甲腈受体 BNPCN 的混合电荷转移与器件，[电子页 7，直接器件 22.46%](../raw/imports/papers/sun-2026-bnpcn-hybrid-ct.pdf#page=7) · [电子页 8，Fig. 4：敏化器件 32.11%](../raw/imports/papers/sun-2026-bnpcn-hybrid-ct.pdf#page=8)。
[^4]: Cz-TBN 与 TRZ-TBN 的浓度耐受和蓝光器件，[电子页 1，摘要：1–10 wt% ~23 nm 带宽](../raw/imports/papers/qu-2026-cztbn-trztbn.pdf#page=1) · [电子页 8，Fig. 6：5tCzBN 敏化器件效率](../raw/imports/papers/qu-2026-cztbn-trztbn.pdf#page=8)。
[^5]: PhCN 辅助受体的蓝光敏化与器件稳定性，[电子页 8，TSF-DB／SB 470 nm 器件与 221／454 h LT95；直接器件寿命见第 7 页](../raw/imports/papers/huang-2024-phcn-preprint.pdf#page=8)。
[^6]: TCzBN-BP 与 TCzBN-FP 的电荷转移和绿光器件，[电子页 5，Table 1：SF3TRZ 优化器件效率与滚降](../raw/imports/papers/huang-2023-tczbn-bp-fp.pdf#page=5)。
[^7]: Cz／TPA／PTZ-CN-BN 的长短轴设计与 RISC 对照，[电子页 6，初始 500 cd/m² 下三种分子的 LT50 排序](../raw/imports/papers/liu-2025-cn-bn-hlsa.pdf#page=6)。
[^8]: PhCN 辅助受体的蓝光敏化与器件稳定性，[电子页 15，Table 2：TADF 与 TSF 器件详细数据](../raw/imports/papers/huang-2024-phcn-preprint.pdf#page=15)。
:::
