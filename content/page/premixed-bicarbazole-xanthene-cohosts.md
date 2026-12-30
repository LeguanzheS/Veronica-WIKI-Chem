---
page_id: premixed-bicarbazole-xanthene-cohosts.md
title: 预混蒸镀激基复合物共主体与氧杂蒽协同主体
aliases:
  - 单源预混激基复合物主体与联咔唑／氧杂蒽共主体
  - 激基复合物外围位阻与协同主体角色切换
keywords:
  - 预混蒸镀
  - 激基复合物共主体
  - 联咔唑
  - DPA-XA-TRZ
  - 空间阻隔
  - PhCzDPhCz
---

# 预混蒸镀激基复合物共主体与氧杂蒽协同主体

## 简介

::: wiki-intro
激基复合物（exciplex）与分子内／分子间杂化电荷转移主体能够提供零能垒双极注入和百万每秒级反向系间窜越，但双源共蒸镀的比例漂移与分子间非辐射复合常制约器件重现性。单源预混蒸镀、联咔唑连接拓扑与外围空间阻隔，以及平面氧杂蒽分子的角色切换，构成了共主体工程的三条主线。[^1][^2][^3][^4]
:::

::: wiki-infobox
- 工程策略：1∶1 单源预混蒸镀（PhCzDPhCz∶TRZ-ON）、联咔唑位点与空间阻隔（BCzPh、CzpPCzP）、平面氧杂蒽（DPA-XA-TRZ）
- 归档红线：共主体混合物勿建单一分子 SMILES、磷光基线 LT95 与 MR 终端 LT90 勿直接比大小、预印本与学位论文同数据去重
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [PhCzDPhCz:TRZ-ON / Ir(ppy)3 / m-Cz-BNCz 发光层](/molecules/WIKI-115CF8BCFC7CCFD03AF6) |
| 分子与性质 | [CzpPCz:SiTrzCz2 混合膜](/molecules/WIKI-AD2A361B8ADA464A513E) |
| 分子与性质 | [CzpPCzP:SiTrzCz2 混合膜](/molecules/WIKI-51F91F61D53AE7A02514) |

## 单源预混蒸镀重现性与加入多重共振终端后的寿命权衡

[[nie-2025-premixed-exciplex-host|Nie 等将给体 PhCzDPhCz 与受体 TRZ-ON 按 1∶1 预先混合装入单一蒸镀源]]（混合膜 ΔE_ST = 0.10 eV，τ_d = 1.89 μs，k_RISC = 1.92 × 10⁶ s⁻¹）：同一预混料多次蒸镀的 Ir(ppy)₃ 磷光器件 D1–D3 峰值 EQE 为 21.9 ± 0.1%、10,000 cd/m² 下为 20.9 ± 0.1%，10 mA/cm² 恒流 LT95 达 165.3 ± 5.0 h；进一步加入 3 wt% m-Cz-BNCz（配合 8 wt% Ir(ppy)₃）构成窄带终端器件 D4 后，EL 收窄至 522 nm／44 nm，峰值与 10,000 cd/m² EQE 分别升至 25.2% 和 22.4%，但滚降大于 D1–D3，且 10 mA/cm² 寿命改按 LT90 报告为 79.2 h——既不能将 D1–D3 的 LT95 当作 m-Cz-BNCz 性能，也不能把 LT95 与 LT90 直接相除。[^1][^5]

| 共主体或协同主体体系 | 对照变量与终端发光体 | 混合膜动力学或 PLQY | 终端器件效率与核查边界 | 来源 |
|---|---|---|---|---|
| PhCzDPhCz∶TRZ-ON（1∶1 单源预混） | 8% Ir(ppy)₃（D1–D3）→ 加 3% m-Cz-BNCz（D4） | k_RISC = 1.92×10⁶ s⁻¹ | D4：522／44 nm，EQE 25.2%／22.4%（峰值／10,000 cd/m²），LT90 = 79.2 h | [^1][^5] |
| BCzPh 对 BCzPh-31（配 PO-T2T） | 联咔唑连接拓扑，另测 DtBuCzB 终端 | 1∶1 膜 PL 537 → 508 nm；PLQY 37% → 55% | 主体混合膜自发光与 DtBuCzB 终端器件须分表读取 | [^2][^6] |
| CzpPCz 对 CzpPCzP（配 SiTrzCz2） | 外围空间阻隔，TBN-TPA 蓝光终端 | k_RISC：6.3×10⁶ → 8.3×10⁶ s⁻¹；PLQY 25% → 46% | TBN-TPA 峰值 EQE：12.4% → 29.9%（增幅 2.41 倍大于速率增幅 1.32 倍） | [^3][^7] |
| DPA-XA-TRZ（预印本与蒋思敏硕士论文） | PPF 中自发光 → 辅助主体敏化 DMAc-BN | 兼顾分子内与分子间电荷转移 | 自发光 496 nm 峰值 EQE 21.9% → 敏化 DMAc-BN 31.7%（两文献同数据只计一次） | [^4][^8] |

## 联咔唑空间阻隔与氧杂蒽协同主体的双文献去重

在给体结构修饰上，[[bczph-2026-exciplex-cohosts|改变联咔唑连接拓扑的 BCzPh-31∶PO-T2T]] 将 1∶1 混合膜发光从 537 nm（PLQY 37%）蓝移提效至 508 nm（55%）以匹配 DtBuCzB 终端；[[czppczp-exciplex-block|外围引入空间阻隔的 CzpPCzP∶SiTrzCz2]] 使混合膜 k_RISC 由 6.3 × 10⁶ 升至 8.3 × 10⁶ s⁻¹（×1.32）、PLQY 由 25% 升至 46%，并使 TBN-TPA 蓝光器件峰值 EQE 由 12.4% 跃升至 29.9%（×2.41，说明量子产率与空间防猝灭贡献同样关键；注意原表 S₁ = 3.19 eV、T₁ = 3.15 eV 而能隙列印 0.03 eV 含舍入差异）。此外，[[preprint-dpa-xa-trz-cohost|平面氧杂蒽三嗪 DPA-XA-TRZ 的 SSRN 预印本]]与[[jiang-xa-trz-thesis|蒋思敏硕士学位论文]]记录的是同一组实验（PPF 中自发光峰值 EQE 21.9%，转作辅助主体敏化 DMAc-BN 后为 31.7%），跨库统计独立器件样本时必须去重合并。[^2][^6][^3][^7][^4][^8]

::: wiki-related
- [[nie-2025-premixed-exciplex-host|预混激基复合物共主体的器件与 MR 终端]]
- [[bczph-2026-exciplex-cohosts|联咔唑连接拓扑和 PO-T2T 激基复合主体]]
- [[czppczp-exciplex-block|外围空间阻隔 · 激基复合物与 TBN-TPA 蓝光器件]]
- [[preprint-dpa-xa-trz-cohost|平面 DPA-XA-TRZ 的自发光与协同主体角色]]
- [[jiang-xa-trz-thesis|蒋思敏硕士论文｜DPA-XA-TRZ 在发光和敏化中的不同角色]]
:::

::: wiki-sources
[^1]: 预混激基复合物共主体的器件与 MR 终端，[电子页 5，PhCzDPhCz∶TRZ-ON 混合膜光物理与 Table 1](../raw/imports/papers/nie-2025-premixed-exciplex-host.pdf#page=5)。
[^2]: 联咔唑连接拓扑和 PO-T2T 激基复合主体，[电子页 6，Table 2：1∶1 混合薄膜峰位与量子产率](../raw/imports/papers/bczph-2026-exciplex-cohosts.pdf#page=6)。
[^3]: 外围空间阻隔 · 激基复合物与 TBN-TPA 蓝光器件，[电子页 5，表 1：等摩尔混合膜 k_RISC、PLQY 与能级精度](../raw/imports/papers/czppczp-exciplex-block.pdf#page=5)。
[^4]: 平面 DPA-XA-TRZ 的自发光与协同主体角色，[电子页 13，Conclusion：21.9% 自发光与 31.7% 敏化 DMAc-BN](../raw/imports/papers/preprint-dpa-xa-trz-cohost.pdf#page=13)。
[^5]: 预混激基复合物共主体的器件与 MR 终端，[电子页 7，Table 2：D1–D3 重现性与 D4 m-Cz-BNCz 终端器件](../raw/imports/papers/nie-2025-premixed-exciplex-host.pdf#page=7)。
[^6]: 联咔唑连接拓扑和 PO-T2T 激基复合主体，[电子页 7，共主体自发光与 DtBuCzB 终端器件对照](../raw/imports/papers/bczph-2026-exciplex-cohosts.pdf#page=7)。
[^7]: 外围空间阻隔 · 激基复合物与 TBN-TPA 蓝光器件，[电子页 7，表 2：TBN-TPA 蓝光终端器件效率](../raw/imports/papers/czppczp-exciplex-block.pdf#page=7)。
[^8]: 蒋思敏硕士论文，[电子页 83，DPA-XA-TRZ 直接发光与辅助主体小结](../raw/imports/papers/jiang-xa-trz-thesis.pdf#page=83)。
:::
