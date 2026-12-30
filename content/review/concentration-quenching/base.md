---
page_id: concentration-quenching.md
title: 掺杂浓度、光谱展宽与效率猝灭
kind: entry
description: 按主体与掺杂比例查看薄膜光谱、瞬态发光和 OLED 效率的对应关系。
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
legacy_kind: method
---

# 掺杂浓度、光谱展宽与效率猝灭


判断浓度猝灭时，可以先在同一主体、同一发射体的浓度系列中检查峰位、带宽和效率，再对照薄膜的 PLQY 或延迟发光寿命。Huang 等在 SF3TRZ 中对比四种发射体，将谱带展宽与效率衰减对应到不同的实验信号。[^huang]

## 同一浓度下查找器件条件

| 20 wt% 发射体 | 直接器件主体 | EL 峰／宽 | 峰值 EQE | 1,000 cd/m² EQE |
| --- | --- | --- | --- | --- |
| 4tCz2B | PhCzBCz | 508／26 nm | 34.5% | 26.4%[^guo] |
| BN-MP-CmCP | mCBP | 472／27 nm | 34.3% | —[^wang] |
| BThPAc-2 | BIZ-6Me-TRZ | 517／33.0 nm | 22.4% | 15.5%[^zhong] |
| 5Cz-BN | mCBP | 502／29 nm | 29.7% | 10.0%[^an] |

各行可回到同一论文中查看其他掺杂档位。[[oled-evidence|OLED 器件数据]] 可以同时按发射体、浓度和指标筛选。不同主体与器件层结构也会影响效率，表中保留了每组条件。

## 从薄膜追到器件

- [[guo-2025-4tcz2b|4tCz2B 与 BBCz-DB]] 在 PhCzBCz 中用六档直接器件对照浓度。同一组的 4tCz2B EL 带宽从 3 到 50 wt% 始终为 26 nm，50 wt% 的效率仍低于 5 wt%。
- [[ming-2025-dpacz-2b|双硼区域异构体 Cz2B-DPA 和 DPACz-2B]] 采用 SiTrzCz2，在 5 与 20 wt% 对照薄膜延迟发光寿命，并在相同浓度的器件中测峰值 EQE。
- [[zhong-2024-bthpac|BThPAc-1 与 BThPAc-2]] 用 mCP 拍摄浓度系列的 PL，OLED 使用 BIZ-6Me-TRZ。查峰位变化时可分别进入薄膜图和器件表。

## 来源信息

[^huang]: [[huang-2022-concentration-quenching|Huang 等的浓度猝灭论文页]] · [电子页 4，瞬态谱与效率](/moegirl-demo/raw-assets/papers/huang-2022-concentration-quenching.pdf#page=4)。
[^guo]: [[guo-2025-4tcz2b|Guo 等，4tCz2B]] · [电子页 8，Table 2](/moegirl-demo/raw-assets/papers/guo-2025-4tcz2b.pdf#page=8)。
[^wang]: [[wang-2024-bn-mp-cmcp|Wang 等，BN-MP-CmCP]] · [电子页 8，Table 2](/moegirl-demo/raw-assets/papers/wang-2024-bn-mp-cmcp.pdf#page=8)。
[^zhong]: [[zhong-2024-bthpac|Zhong 等，BThPAc]] · [电子页 6，Table 2](/moegirl-demo/raw-assets/papers/zhong-2024-bthpac.pdf#page=6)。
[^an]: [[an-2025-5cz-bn|An 等，5Cz-BN]] · [电子页 5，Table 1](/moegirl-demo/raw-assets/papers/an-2025-5cz-bn.pdf#page=5)。
