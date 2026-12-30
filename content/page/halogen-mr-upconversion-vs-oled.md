---
page_id: halogen-mr-upconversion-vs-oled.md
title: 给多重共振分子引入氟、氯、溴卤素，对电致发光和三重态湮灭光化学上转换的优劣排序为什么相反？
aliases:
  - 卤素取代（F／Cl／Br）多重共振分子在深蓝 OLED 与 TTA 上转换中的反向筛选逻辑
keywords:
  - 卤素取代
  - 重原子效应
  - BNCzBr
  - TTA-UC
  - SPA-UC
  - 4FBN-Me
  - DFBP-DABNA
---

# 给多重共振分子引入氟、氯、溴卤素，对电致发光和三重态湮灭光化学上转换的优劣排序为什么相反？

## 简介

::: wiki-intro
在多重共振核心或外围引入氟、氯、溴卤素，会按原子序数产生截然不同的物理分流：氟取代主要通过强吸电子诱导效应拉深能级、实现 440–460 nm 深蓝色移；而溴取代凭借重原子自旋轨道耦合大幅加快系间窜越，虽常压垮单分子荧光产率与直接 OLED 亮度，却能在双组分光化学上转换（TTA-UC）中逆袭为高效三重态光敏剂。[^1][^2][^3][^4]
:::

::: wiki-infobox
- 应用分流：直接蓝光 OLED（MR／Cl-MR／Br-MR、4FBN-Me、DFBP 系列）对 溶液光化学上转换（BNCzBr + TIPS-Nph、BNOSe + DPA）
- 关键警示：按敏化剂自身 PLQY 筛上转换会漏掉最优溴代物；640 nm 激发双上转换带须用氧响应区分 TTA-UC 与 SPA-UC；深蓝 FWHM 不变时 CIE y 仍可翻倍
:::

## 溴重原子在直接 OLED 中的亮度崩塌与在光化学上转换中的七倍逆袭

将[[lee-2022-halogen-mr|Lee 与 Hong 在 DPEPO 膜中对比未取代 MR、Cl-MR 与 Br-MR]] 和[[gou-bnczbr-upconversion-thesis|勾昊东硕士论文中对比 BNCz 与溴代 BNCzBr 光敏剂]] 联读，可以清楚看到两种应用场景相反的分子筛选目标：在 DPEPO∶10 wt% 薄膜中，MR → Cl-MR → Br-MR 的 k_RISC 虽从 2.8 × 10⁴、9.8 × 10⁴ 跃升至 5.9 × 10⁵ s⁻¹（τ_d 由 39 缩至 9.9 μs），但做成直接 OLED 后，Br-MR（20% 掺量）最大 EQE 仅 4.2%、最大亮度跌至 10.3 cd/m²（MR 与 Cl-MR 10 wt% 峰值 EQE 为 16% 与 17%，最大亮度 732 与 209 cd/m²；注意该文 Table 4 统一标“100 cd/m² 测 EL 峰”已超出 Br-MR 的最大亮度，入库须保留原表排印异常说明）。然而转入固定湮灭剂 TIPS-Nph 的三重态湮灭光化学上转换体系后，自身 PLQY 从 0.86 骤降至 0.16 的 BNCzBr 因高效生成三重态，其上转换量子产率 Φ_UC′ 反而从 BNCz 的 1.7% 飙升逾 7 倍至 12.5%！此外，[[yi-bnose-dual-thesis|易凯硕士论文在 640 nm 激发含硒重原子 BNOSe／DPA 体系]]中同时观测到 412 nm 与 617 nm 两条上转换带，通过氩气／空气对照确认仅 412 nm 带对氧敏感（归属 TTA-UC），617 nm 带对氧不敏感（归属单光子吸收上转换 SPA-UC，且该体系无 TADF），警示长波发射带绝不可未经氧响应核验就当作延迟荧光。[^1][^5][^2][^6][^7]

| 卤素／重原子体系 | 应用模式与测试条件 | 动力学或自身产率 | 终端器件效率或上转换产率 | 核查与排印边界 | 来源 |
|---|---|---|---|---|---|
| MR → Cl-MR → Br-MR | DPEPO 膜及直接蓝光 OLED | k_RISC：2.8×10⁴ → 9.8×10⁴ → 5.9×10⁵ s⁻¹ | 最大 EQE：16% → 17% → 4.2%（Br 组 L_max 仅 10.3 cd/m²） | Table 4 标 100 cd/m² 测光谱超 Br-MR 上限，保留说明 | [^1][^5] |
| BNCz → BNCzBr（配 TIPS-Nph） | 溶液双组分 TTA-UC 光敏剂 | 光敏剂自身 PLQY：0.86 → 0.16 | Φ_UC′（原文口径）：1.7% → 12.5% | 自身低荧光恰对应高 ISC 产率；外重原子另涉溶剂猝灭 | [^2][^6] |
| BNOSe + DPA（640 nm 激发） | 双通道光化学上转换 | 412 nm 氧敏感；617 nm 氧不敏感 | 区分 412 nm TTA-UC 与 617 nm SPA-UC | 617 nm 非 TADF；双峰强度比测氧尚待功率标定 | [^7] |
| 4FBN-Me（器件 I／II／IV） | 440 nm 深蓝氟化器件架构对比 | 器件 I/II：440 nm，CIE y 0.036／0.040 | 峰值 EQE：II 12.71% > I 10.39% > IV 4.84% | 1,000 cd/m² 反转为 IV 3.20% > I 1.76% > II 1.25% | [^3] |
| DFBP-DABNA／CzDABNA／CzDB | 氟化二苯甲酮／联苯修饰浓度序列 | DFBP-CzDABNA 5%→20% 维持 460 nm／33–34 nm | DFBP-DABNA 10% EQE 13.3%（y=0.043）；后两者 15% 17.6%／19.1% | 峰位与 FWHM 不变时 CIE y 仍从 0.084 升至 0.133（长波尾） | [^4] |

## 氟化深蓝器件的工作点排名反转与长波拖尾色度漂移

在专攻深蓝色度的氟取代路线中，两项实验揭示了峰值效率与主峰半峰宽的盲区：[[deepblue-2026-4fbn-me|4FBN-Me 的四组 440 nm 深蓝器件对照]]中，峰值最高的器件 II（12.71%，CIE y = 0.040）到 1,000 cd/m² 时跌至 1.25%，不仅低于器件 I（峰值 10.39% → 1.76%），更被峰值仅 4.84% 的器件 IV（1,000 cd/m² 达 3.20%）大幅反超。而在[[wu-dfbp-dabna-blue|Wu 等的 DFBP-DABNA／DFBP-CzDABNA／DFBP-CzDB 十二组浓度器件表]]中，DFBP-CzDABNA 从 5% 增浓至 20% 时主峰停在 460 nm、半峰宽仅由 33 nm 微变为 34 nm，但 CIE y 却从 0.084 恶化至 0.133——因为在 450–460 nm 深蓝边缘，人眼视见函数对 500 nm 以上的微弱聚集长波拖尾呈指数级放大，即使低于半高宽截线不影响 FWHM 读数，也会彻底改变深蓝色坐标。[^3][^4]

::: wiki-related
- [[lee-2022-halogen-mr|MR／Cl-MR／Br-MR 的卤素与蓝光器件]]
- [[gou-bnczbr-upconversion-thesis|勾昊东硕士论文｜溴化对光敏剂荧光和上转换的相反影响]]
- [[yi-bnose-dual-thesis|易凯硕士论文｜同一激发下的两条上转换路径]]
- [[deepblue-2026-4fbn-me|氟化 4FBN-Me 深蓝器件的色度与工作点]]
- [[wu-dfbp-dabna-blue|DFBP 修饰蓝光分子的浓度与色度窗口]]
- [[tta-quantum-yield-convention|三重态湮灭上转换的量子产率口径]]
:::

::: wiki-sources
[^1]: MR／Cl-MR／Br-MR 的卤素与蓝光器件，[电子页 4，Table 2–3：DPEPO 10 wt% 薄膜延迟寿命与速率](../raw/imports/papers/lee-2022-halogen-mr.pdf#page=4)。
[^2]: 勾昊东硕士论文，[电子页 4，摘要：BNCz 与 BNCzBr 荧光量子产率对比](../raw/imports/papers/gou-bnczbr-upconversion-thesis.pdf#page=4)。
[^3]: 氟化 4FBN-Me 深蓝器件的色度与工作点，[电子页 6，Table 2：440 nm 器件峰值与 1,000 cd/m² 效率反转](../raw/imports/papers/deepblue-2026-4fbn-me.pdf#page=6)。
[^4]: DFBP 修饰蓝光分子的浓度与色度窗口，[电子页 6，表 2：十二组浓度器件效率、半峰宽与长波侧 CIE y 漂移](../raw/imports/papers/wu-dfbp-dabna-blue.pdf#page=6)。
[^5]: MR／Cl-MR／Br-MR 的卤素与蓝光器件，[电子页 6，Table 4：三台 OLED 效率、最大亮度与表注异常](../raw/imports/papers/lee-2022-halogen-mr.pdf#page=6)。
[^6]: 勾昊东硕士论文，[电子页 58，固定 TIPS-Nph 下的上转换产率 1.7% 对 12.5% 小结](../raw/imports/papers/gou-bnczbr-upconversion-thesis.pdf#page=58)。
[^7]: 易凯硕士论文，[电子页 3，摘要：两条上转换通道](../raw/imports/papers/yi-bnose-dual-thesis.pdf#page=3) · [电子页 54，图 4.11：412 nm 与 617 nm 氧响应对照](../raw/imports/papers/yi-bnose-dual-thesis.pdf#page=54)。
:::
