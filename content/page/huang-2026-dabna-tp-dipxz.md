---
page_id: huang-2026-dabna-tp-dipxz.md
title: DABNA-TP-DiPXZ 的长短程电荷转移与 PPF 浓度对照
aliases:
  - Shan Huang
  - DABNA-TP-DiPXZ
  - TP-DiPXZ
  - LRCT–SRCT
keywords:
  - DABNA
  - 深蓝
  - 机器学习
  - RISC
  - 浓度
  - PPF
---

# DABNA-TP-DiPXZ 的长短程电荷转移与 PPF 浓度对照

## 简介

::: wiki-intro
Huang 等用多项式特征的逻辑回归估计外围给体 HOMO、骨架 LUMO 与夹角对带宽的共同影响，据此给 DABNA-1 核接上 TP-DiPXZ 外围给体。常温 1 × 10⁻⁵ M 甲苯的 PL 峰和半峰全宽为 445／19 nm；从环己烷换到 DMSO 仍保持单一主发射带。77 K 甲苯的荧光与磷光给出 ΔE_ST 为 0.15 eV。[^1][^2][^3]
:::

::: wiki-infobox
- DOI：10.1007/s11426-025-2892-y[^4]
- 原文篇幅：7 页（PDF）[^4]
:::

## 三档 PPF 薄膜

| 发射体 | PL 峰／半峰全宽 | PLQY | 瞬时寿命 | 延迟寿命 | k_r（s⁻¹） | k_ISC（s⁻¹） | k_RISC（s⁻¹） |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 3 wt% | 452／27 nm | 96% | 7.4 ns | 30.6 μs | 6.76 × 10⁷ | 6.48 × 10⁷ | 6.27 × 10⁴ |
| 6 wt% | 452／28 nm | 93% | 7.1 ns | 23.2 μs | 6.76 × 10⁷ | 6.82 × 10⁷ | 8.35 × 10⁴ |
| 9 wt% | 452／29 nm | 89% | 6.7 ns | 19.4 μs | 6.72 × 10⁷ | 7.38 × 10⁷ | 10.19 × 10⁴ |

光谱按补充资料 Fig. S16，瞬态与速率按 Table S4。正文 Table 1 列出同一 9 wt% 薄膜，并将 DABNA-1、TBE02、IPrBN-mCP、MePAB 和 pBP-DABNA-Me 的旧数据作为参照。Table 1 把 pBP-DABNA-Me 标成文献 36，参考文献 39 与原始研究相符。TBE02 行指向文献 47，该论文使用 BN-STO 等代号，未据此认定两者是同一材料。[^2][^5][^3][^6]

## 三档直接器件

三组均用 PPF 作为 20 nm 发光层的主体。按 3、6、9 wt% 顺序，EL 峰／带宽为 450／25、451／26、451／26 nm，峰值 EQE 为 16%、25%、32%，CIE y 为 0.05、0.06、0.06。Table 2 的效率均为最大值。Fig. 5c 以电流密度为横轴，未列指定亮度的 EQE。[^5][^7]

9 wt% 器件的色度效率为 367 cd/A，采用最大电流效率除以 CIE y 的定义。对应的角分辨薄膜拟合在 Fig. S17 标出水平偶极比例 80.5%。[^5][^7][^8][^9]

[[hatakeyama-2016|DABNA-1 原研究]]给出主骨架和 mCBP 薄膜；[[cheon-2022-dabna|pBP-DABNA-Me]] 提供立体屏蔽与局域三重态设计；[[zou-2024-psezbn|PSeZBN 异构体]] 是本文用于解释构象影响的对照。[[hall-2026-mr-primer|MR-TADF Primer]] 的机器学习部分引用本文。[^1][^5][^10]

::: wiki-sources
[^1]: Shan Huang 等，*Science China Chemistry* 69（2026），1040–1046 · [DOI](https://doi.org/10.1007/s11426-025-2892-y) · [电子页 2，Fig. 1 和筛选正文](../raw/imports/papers/huang-2026-dabna-tp-dipxz.pdf#page=2)。
[^2]: 同文 · [电子页 4，Fig. 4、溶液和薄膜正文](../raw/imports/papers/huang-2026-dabna-tp-dipxz.pdf#page=4)。
[^3]: 同文期刊补充资料 · [电子页 17，Fig. S15–S16，77 K 与三档 PL](../raw/imports/papers/huang-2026-dabna-tp-dipxz-si.pdf#page=17)。
[^4]: [原文电子页 1](../raw/imports/papers/huang-2026-dabna-tp-dipxz.pdf#page=1) · [DOI](https://doi.org/10.1007/s11426-025-2892-y)
[^5]: 同文 · [电子页 5，Table 1、Fig. 5、器件堆叠与 ChE](../raw/imports/papers/huang-2026-dabna-tp-dipxz.pdf#page=5)。
[^6]: 同文期刊补充资料 · [电子页 20，Table S4，三档 PPF 薄膜](../raw/imports/papers/huang-2026-dabna-tp-dipxz-si.pdf#page=20)。
[^7]: 同文 · [电子页 6，Table 2，三档直接器件与参考文献](../raw/imports/papers/huang-2026-dabna-tp-dipxz.pdf#page=6)。
[^8]: 同文期刊补充资料 · [电子页 18，Fig. S17，角分辨 PL](../raw/imports/papers/huang-2026-dabna-tp-dipxz-si.pdf#page=18)。
[^9]: 同文期刊补充资料 · [电子页 22，Table S6，ChE 与定义](../raw/imports/papers/huang-2026-dabna-tp-dipxz-si.pdf#page=22) · [期刊补充资料 PDF](https://static-content.springer.com/esm/art%3A10.1007%2Fs11426-025-2892-y/MediaObjects/11426_2025_2892_MOESM1_ESM.pdf)。
[^10]: 同文 · [电子页 6，文献 7、29、31、36、39](../raw/imports/papers/huang-2026-dabna-tp-dipxz.pdf#page=6) · [电子页 7，文献 47–50](../raw/imports/papers/huang-2026-dabna-tp-dipxz.pdf#page=7)。
:::
