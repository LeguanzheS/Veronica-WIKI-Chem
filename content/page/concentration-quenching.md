---
page_id: concentration-quenching.md
title: 掺杂浓度、光谱展宽与效率猝灭
aliases:
  - 浓度猝灭
  - 聚集猝灭
  - 高掺杂
  - ACQ
  - concentration quenching
keywords:
  - 掺杂比例
  - PL
  - EL
  - 位阻
  - 激基缔合物
---

# 掺杂浓度、光谱展宽与效率猝灭

## 简介

::: wiki-intro
判断浓度猝灭时，可以先在同一主体、同一发射体的浓度系列中检查峰位、带宽和效率，再对照薄膜的 PLQY 或延迟发光寿命。Huang 等在 SF3TRZ 中对比四种发射体，将谱带展宽与效率衰减对应到不同的实验信号。[^1]
:::

::: wiki-infobox
- 研究对象：掺杂薄膜和器件
- 对照内容：浓度、谱宽与效率
:::

[[zhang-2025-2czphqao-preprint|2CzphQAO 树枝状预印本]] 可与 [[lee-2025-bicz-dendritic|BICz 树枝状发射体]] 并读，区分聚集诱导发光增强、薄膜掺杂条件与器件浓度。[[wei-2026-bnpxz-bnptz-preprint|BNPXZ／BNPTZ 预印本]] 的直接和敏化器件存在正文与 Table 2 的效率口径差异，保留两处来源供回查。

[[wang-2025-steric-modulation-review|空间屏蔽综述]] 按外围体积、面边和面对面三类连接原始工作。[[tang-2026-helical-dt-bon|DT-BON1]] 的 1–20 wt% 器件均保持 482／24 nm 的 EL，但 20 wt% 的 EQE 从峰值 27.3% 降到 1,000 cd/m² 时的 7.4%；浓度适应性与亮度滚降需要分开评价。

[[wang-2026-4cztps|4CzTPS／2CzTPS]] 分开比较不同终端浓度的 PLQY、二元／三元膜取向及单／双主体器件。[[hua-2026-dcz-dan-mr|DCz／DAn-MR]] 的 1 wt% 与 3 wt% 薄膜表现不同，稀溶液超窄带不能自动推广到高掺杂膜或敏化 EL。

[[xing-2024-bncz-npo-nps-preprint|BNCz-NPO／NPS 预印本导读]] 连接已有正式版，标出溶液速率和器件表扩充的修订；正式结果沿原论文入口读取。[[chen-2026-mrin-dpcz|MRIN-DPCz]] 的 0.5 wt% 膜为 41 nm，敏化顶发射为 22 nm，器件微腔不能当成材料浓度效应。

[[xiao-2026-dbtpbn-preprint|2／3／4DBTPBN]] 比较5、10、20 wt%同主体系列。4DBTPBN从5到20 wt%的峰值EQE相对降幅为8.8%，这是浓度配方之间的比较；同一器件随亮度的滚降另用分档EQE读取。正文、表格和柱图中的带宽异文保留各自来源。

## 同一浓度下查找器件条件

| 20 wt% 发射体 | 直接器件主体 | EL 峰／宽 | 峰值 EQE | 1,000 cd/m² EQE |
| --- | --- | --- | --- | --- |
| 4tCz2B | PhCzBCz | 508／26 nm | 34.5% | 26.4%[^2] |
| BN-MP-CmCP | mCBP | 472／27 nm | 34.3% | —[^3] |
| BThPAc-2 | BIZ-6Me-TRZ | 517／33.0 nm | 22.4% | 15.5%[^4] |
| 5Cz-BN | mCBP | 502／29 nm | 29.7% | 10.0%[^5] |

各行可回到同一论文中查看其他掺杂档位。[[oled-evidence|OLED 器件数据]] 可以同时按发射体、浓度和指标筛选。不同主体与器件层结构也会影响效率，表中保留了每组条件。

## 从薄膜追到器件

- [[wang-2026-ipxz-tsct|BN1（IPXZ）／BN2（IPTZ）／BN3（IPSeZ）]] 在同一 26DCzPPy 中比较 2–20 wt%，同时列出 DtBuCzB 对照。
- [[liu-2026-bnct-white|BNCT]] 由 mCBP 掺杂膜追到纯膜，再用固定 20 wt% 的白光配方比较黄、红通道。

- [[li-2024-sbno-spiral|SBNO／SBNOS 螺环锁定]] 比较 1–100 wt% 从稀掺杂到纯膜的 PL，EL 浓度系列可沿同一论文的 Fig. 6 核对。
- [[mu-2025-gcz-4b|GCz-4B1／4B2]] 在 DOBNA-oAr 中测试 1、2、3、5 wt%，光谱按 10 mA/cm² 采集，EQE 另按亮度分档。
- [[qi-2024-bn-ad-preprint|BN-Ad 与 BN-Ph 的 2–50 wt% 对照]] 可按相同 26DCzPPy 主体筛选；50 wt% BN-Ph 的最大亮度为 940 cd/m²。
- [[guo-2025-po-bczbn|PO-BCzBN／PO-tFBN]] 在 PhCzBCz 中从 1 到 20 wt%，EL 半峰全宽分别增加 4 和 1 nm。[[wang-2026-bn-methyl|BN-M1／M2／M3]] 在同主体另设 1–15 wt% 浓度序列。
- [[zhang-2025-d2-dbn|树枝状 8CzTPS／D2-DBN]] 用两种主体和两种终端组成四种二元膜，比较 0.2–30 wt% 的 PLQY；器件和取向另用三元配方。
- [[peethani-2024-4flczbn|4FlCzBN 与 BCzBN]] 在 mCP 直接器件中由 2 增至 16 wt%，EL 半峰全宽分别扩大 2 和 10 nm。薄膜系列可沿同页 Fig. 4 回查。
- [[yu-2022-boqao|BOQAO]] 在 CBP 中 1–30 wt% 的 PL 带宽由 31 增至 38 nm，直接器件的 1–10 wt% 则均为 32 nm。
- [[chen-2025-ab1me-ab2me|AB1Me／AB2Me]] 的 3–20 wt% 器件保持 25 和 22 nm 两组带宽，可查相同样品的两档亮度效率。
- [[xing-2025-ppcz-bridge|PPCz-N-DtCzB／POAtCzB]] 给出同主体的 5–30 wt% 系列，两个分支的 EL 带宽分别增加 3 和 4 nm。
- [[park-2022-b-dpa|B-dpa 蓝光异构骨架]] 在 mCBP／mCBP-CN 中比较 1–10 wt%。B-dpa-SpiroAc 的带宽从 32 nm 增到 33 nm，1,000 cd/m² 的 EQE 从 15.6% 降到 9.2%。
- [[ni-2024-bnnge|BNNGe／BNOGe／BNSGe]] 的 5–30 wt% 三个浓度系列要分别核对主体。mCBP 中的 BNOGe 带宽增加 17 nm，BNSGe 增加 4 nm。
- [[qu-2026-anchored-trz|TRZ-BN-TRZ]] 在 mCPBC／20 wt% 5tCzBN 中对照 1–15 wt% 终端，EL 带宽维持 20 nm。
- [[guo-2025-4tcz2b|4tCz2B 与 BBCz-DB]] 在 PhCzBCz 中用六档直接器件对照浓度。同一组的 4tCz2B EL 带宽从 3 到 50 wt% 始终为 26 nm，50 wt% 的效率仍低于 5 wt%。
- [[ming-2025-dpacz-2b|双硼区域异构体 Cz2B-DPA 和 DPACz-2B]] 采用 SiTrzCz2，在 5 与 20 wt% 对照薄膜延迟发光寿命，并在相同浓度的器件中测峰值 EQE。
- [[zhong-2024-bthpac|BThPAc-1 与 BThPAc-2]] 用 mCP 拍摄浓度系列的 PL，OLED 使用 BIZ-6Me-TRZ。查峰位变化时可分别进入薄膜图和器件表。
- [[jin-2024-idad-bncz|IDAD-BNCz 与 TIDAD-BNCz]] 使用与 4tCz2B 相同的 PhCzBCz 主体，直接器件浓度的交集为 3、10 和 20 wt%。
- [[fu-2023-cco|CCO 系列]] 在同一 DPEPO 主体中考察 10–50 wt%，还设置纯发射体器件。可沿各档数据比较峰值 EQE 和 1,000 cd/m² 的 EQE。
- [[wu-2025-dbnds|DBNDS 外围芳基对照]] 在 PhCzBCz 中比较 1、3、5 wt%。DBNDS-DFPh 的最高 CIE y 和最高峰值 EQE 分别来自 1 与 3 wt%。
- [[yan-2022-tdpa-dtczb|tDPA-DtCzB 的敏化浓度系列]] 在固定 5CzBN 或 FIrpic 配方内改变终端浓度，可检查 1、2、3 wt% 在 1,000 cd/m² 时的效率。
- [[luo-2023-pczbn|p‑1‑PCzBN／m‑1‑PCzBN 的位阻对照]] 在 2,6-DCzppy 中比较 2–30 wt%。从最低到最高浓度，p 位发射体的 EL 峰移动 3 nm，m 位移动 8 nm。
- [[du-2023-inbn|四种 InBN 终端]] 共用 mCPBC／30 wt% 4TCzBN。TMInBN 的终端浓度从 1 到 4 wt% 时，EL 半峰全宽由 31 nm 增至 68 nm。

## 跨文献研究问题

以下专题包含待验证的研究假设，不能视为本文已经证明的结论：

- [[concentration-brightness-crossover|提高掺杂量后，谱带更窄的异构体还更高效吗？]]

::: wiki-sources
[^1]: [[huang-2022-concentration-quenching|Huang 等的浓度猝灭论文页]] · [电子页 4，瞬态谱与效率](../raw/imports/papers/huang-2022-concentration-quenching.pdf#page=4)。
[^2]: [[guo-2025-4tcz2b|Guo 等，4tCz2B]] · [电子页 8，Table 2](../raw/imports/papers/guo-2025-4tcz2b.pdf#page=8)。
[^3]: [[wang-2024-bn-mp-cmcp|Wang 等，BN-MP-CmCP]] · [电子页 8，Table 2](../raw/imports/papers/wang-2024-bn-mp-cmcp.pdf#page=8)。
[^4]: [[zhong-2024-bthpac|Zhong 等，BThPAc]] · [电子页 6，Table 2](../raw/imports/papers/zhong-2024-bthpac.pdf#page=6)。
[^5]: [[an-2025-5cz-bn|An 等，5Cz-BN]] · [电子页 5，Table 1](../raw/imports/papers/an-2025-5cz-bn.pdf#page=5)。
:::
