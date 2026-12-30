---
page_id: chen-2026-mrin-dpcz.md
title: MRIN-DPCz 锁定给体、溶液绿光与敏化顶发射
aliases:
  - Zhiyuan Chen 2026 MRIN-DPCz
keywords:
  - MRIN-DPCz
  - DPCz
  - 锁定给体
  - CzBNIDID
  - 顶发射
  - 微腔
  - Ir(ppy)3
---

# MRIN-DPCz 锁定给体、溶液绿光与敏化顶发射

## 简介

::: wiki-intro
Zhiyuan Chen 等以 DPCz 锁定给体取代较松弛的外围单元，得到 MRIN-DPCz。作者并行计算 ICz、DPCz、MRIN-DPCz 与 CzBNIDID；CzBNIDID 的实验光物理由文献 [47] 引用，计算则在本研究重做。本页不把被引实验值登记成一组新测量。[^1][^2][^3]
:::

::: wiki-infobox
- DOI：10.1002/adom.71210[^4]
- 原文篇幅：10 页（PDF）[^4]
:::

## 实验与计算分别读取

1 × 10⁻⁵ M 甲苯中，吸收峰 502 nm、PL 517／33 nm、PLQY 93%，瞬时／延迟寿命 8.6 ns／26.4 μs。正文说明瞬态在氮气下测量，并用量子产率和寿命估算 k_r＝6.1 × 10⁷ s⁻¹、k_RISC＝4.2 × 10⁴ s⁻¹。实验荧光与 77 K 磷光起始位置差得到 ΔE_ST＝0.28 eV。mCBPC／0.5 wt% 膜 PL 为 527／41 nm。[^5][^6]

PBE0/def2-SVP 的 MRIN-DPCz 构型 RMSD 为 0.18 Å，CzBNIDID 为 0.25 Å；Figure 3 给总重组能 0.32 eV。图文有两处定义需要保留：Figure 2 的 ΔEg 数值与正文是 HOMO–LUMO 能隙，图注又称 S₀–S₁ transition energy；Figure 3 的 S₁＝2.74、T₁＝2.59 eV 相差 0.15 eV，图内及正文却写 ΔE_ST＝0.35 eV。本页保留各处原标注，未替作者更正，也不将它们与实验的 0.28 eV 合并。[^2][^7]

## 常规直接器件与敏化顶发射

| 条件 | EL 峰／带宽 | CIE | 最大 EQE |
| --- | --- | --- | --- |
| mCBPC／0.5 wt% MRIN-DPCz，非敏化、30 nm EML | 528／44 nm | (0.32, 0.65) | 22.9% |
| mCBPC／3 wt% Ir(ppy)₃／0.5 wt% MRIN-DPCz，30 nm EML、Ag 顶发射微腔、70 nm 覆盖层 | 529／22 nm | (0.21, 0.75) | 51.7% |

顶发射的 100／1,000 cd/m² EQE 为 50.1%／48.7%，相对峰值滚降为 3.2%／6.2%。Table 2 的色坐标脚注为 100 cd/m²，Figure 5c 的归一化 EL 在 1,000 cd/m²；正文采用 mCBPC，Figure 5a 的主体标签拼作 mCPBC。微腔和敏化同时变化，44→22 nm 不能单独归因于分子锁定或只归因于敏化。[^8][^9]

正文将 LT95 描述为初始亮度 81,283 cd/m²、超过 80 h，并指向 Figure S7 与 Table S6；这一亮度恰与 Table 2 的最大亮度相同。本次未取得补充 DOCX，无法进一步核对寿命曲线、实测／外推口径和驱动方式。数据保留主文声明与待核条件，不换算成其他亮度寿命。[^8]

正文在光谱重叠处使用 Dexter energy transfer（DET）标签，本页保留作者用语；未据此将其他论文的能量转移标签统一。[^8]

## 关联论文与缺项

[[luo-2022-vtczbn|VTCzBN／TCz-VTCzBN]] 是给体锁定设计的直接引用。[[liu-2026-cbd-dabna|CBD-DABNA]] 可对照另一种抑制结构松弛的分子路线；[[zeng-2026-dbndicz|DBNDICz 底／顶发射]] 可对照微腔与器件结构。各论文保留自身主体、敏化剂、掺量和亮度条件。

正文列出补充文件 adom71210-sup-0001-SuppMat.docx。未公开于主文的溶剂系列、曲线逐点读数及寿命细节留待核对。CzBNIDID 原始实验出处是 Dyes and Pigments 249（2026）113627，DOI 10.1016/j.dyepig.2026.113627。[^3]

::: wiki-sources
[^1]: Zhiyuan Chen 等，*Advanced Optical Materials* 14（2026），e71210 · [DOI](https://doi.org/10.1002/adom.71210) · [电子页 2–3，锁定设计与合成](../raw/imports/papers/chen-2026-mrin-dpcz.pdf#page=2)。
[^2]: 同文 · [电子页 4，Figure 2；PBE0/def2-SVP 方法见电子页 3](../raw/imports/papers/chen-2026-mrin-dpcz.pdf#page=4)。
[^3]: 同文 · [电子页 9–10，参考文献；文末列出补充文件](../raw/imports/papers/chen-2026-mrin-dpcz.pdf#page=10)。
[^4]: [原文电子页 1](../raw/imports/papers/chen-2026-mrin-dpcz.pdf#page=1) · [DOI](https://doi.org/10.1002/adom.71210)
[^5]: 同文 · [电子页 6，Table 1 与 Figure 4](../raw/imports/papers/chen-2026-mrin-dpcz.pdf#page=6)。
[^6]: 同文 · [电子页 7，低温能隙、氮气瞬态、0.5 wt% 膜与速率正文](../raw/imports/papers/chen-2026-mrin-dpcz.pdf#page=7)。
[^7]: 同文 · [电子页 5，Figure 3 与计算能隙、重组能及 NTO 正文](../raw/imports/papers/chen-2026-mrin-dpcz.pdf#page=5)。
[^8]: 同文 · [电子页 7，直接／顶发射层序、能量转移标签与寿命主文声明](../raw/imports/papers/chen-2026-mrin-dpcz.pdf#page=7)。
[^9]: 同文 · [电子页 8，Figure 5、Table 2 和各脚注](../raw/imports/papers/chen-2026-mrin-dpcz.pdf#page=8)。
:::
