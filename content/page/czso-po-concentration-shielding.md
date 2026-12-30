---
page_id: czso-po-concentration-shielding.md
title: 同样给硼氮核心引入含氧四面体基团，砜基螺环与外围膦氧在浓膜中的抗展宽表现相同吗？
aliases:
  - CzSO 砜基螺环接枝与 PO 氧化膦外围修饰的浓度序列对照
keywords:
  - CzSO-DtCzB
  - CzSO-BNO
  - PO-BCzBN
  - 砜基
  - 氧化膦
  - 浓度猝灭
---

# 同样给硼氮核心引入含氧四面体基团，砜基螺环与外围膦氧在浓膜中的抗展宽表现相同吗？

## 简介

::: wiki-intro
四面体砜基（O=S=O）螺环与三芳基氧化膦（P=O）都能在硼氮平面外张开立体保护伞，使直接器件在 20–30 wt% 高掺量下仍维持窄带发光；但由于两者本身的反向系间窜越速率均处在 10³–10⁴ s⁻¹ 量级，单靠抗聚集位阻并不能消除直接器件在 1,000 cd/m² 下的严重滚降。[^1][^2]
:::

::: wiki-infobox
- 研究对象：CzSO-DtCzB／CzSO-BNO（5–30 wt%）与 PO-BCzBN／PO-tFBN（1–20 wt%）
- 共同瓶颈：浓膜谱宽控制优异，但毫秒–数十微秒级慢延迟均需额外敏化才能稳住高亮度效率
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [PO-BCzBN](/molecules/LIB-5819022C451D901E) |
| 分子与性质 | [PO-tFBN](/molecules/LIB-0BAA0134CA948BBD) |

## 砜基螺环跨 5–30 wt% 的极小谱移与高亮度掉效

[[xing-2026-czso-dtczb-bno|Xing 等把含砜基螺环 CzSO 分别接到 DtCzB 与 BNO 核心上]]：5 wt% 薄膜（主体分别为 2,6-DCzPPy 与 mCBP）PLQY 达 95% 与 87%，但延迟寿命长达 108 与 391 μs（k_RISC 仅 1.65 × 10⁴ 与 5.8 × 10³ s⁻¹）。在 5、10、20、30 wt% 四档直接蒸镀器件中（5 V 测谱），CzSO-DtCzB 的 EL 仅从 504 nm／28 nm 微移至 509 nm／32 nm，CzSO-BNO 仅从 473 nm／35 nm 变为 477 nm／40 nm，30 wt% 下仍分别保有 19.3% 与 17.8% 的峰值 EQE；然而回到 5 wt% 器件的 1,000 cd/m² 读数，两者 EQE 分别跌至 9.6% 与 2.0%，与峰值（28.2% 与 23.5%）拉开巨大落差。[^1][^3][^4]

| 分子与四面体位阻单元 | 主体与测试浓度范围 | 薄膜 τ_d（μs） | 低掺峰值／1,000 cd/m² EQE（%） | 高掺谱宽或敏化补救结果 | 来源 |
|---|---|---:|---|---|---|
| CzSO-DtCzB（砜基螺环） | 2,6-DCzPPy，5 → 30 wt% | 108（5 wt%） | 28.2 ／ 9.6（5 wt%） | 30 wt% EL 仅展宽 4 nm 至 32 nm，峰值 19.3% | [^3][^4] |
| CzSO-BNO（砜基螺环） | mCBP，5 → 30 wt% | 391（5 wt%） | 23.5 ／ 2.0（5 wt%） | 30 wt% EL 仅展宽 5 nm 至 40 nm，峰值 17.8% | [^3][^4] |
| PO-BCzBN（外围氧化膦） | PhCzBCz，3 wt%（测 1–20 wt%） | 68.0（3 wt%） | 34.2 ／ 9.8（直接） | 加 4TCzBN 敏化后 1,000 cd/m² 升至 18.5% | [^2][^5] |
| PO-tFBN（外围氧化膦） | PhCzBCz，3 wt%（测 1–20 wt%） | 55.4（3 wt%） | 35.8 ／ 19.6（直接） | 加 4TCzBN 敏化后 1,000 cd/m² 升至 23.5% | [^2][^5] |

## 外围氧化膦系列的同规律对照与敏化验证

[[guo-2025-po-bczbn|Guo 等的氧化膦修饰 PO-BCzBN 与 PO-tFBN]] 在 PhCzBCz 主体（1–20 wt% 序列）中复现了完全一致的分工边界：3 wt% 薄膜 PLQY 高达 98% 与 99%，延迟寿命为 68.0 与 55.4 μs；3 wt% 直接器件峰值 EQE 达 34.2% 与 35.8%，1,000 cd/m² 时同样滑落至 9.8% 与 19.6%。固定 3 wt% 终端并引入 4TCzBN 敏化后，1,000 cd/m² 效率升至 18.5% 与 23.5%（但敏化组初始 1,000 cd/m² 实测 LT50 仅 0.2 与 0.9 h，提示 C–P 键与蓝光敏化体系的运行稳定性仍待单独攻关）。[^2][^5]

## 证据边界

高浓度下“EL 半峰宽几乎不展宽”证明的是分子间激基缔合物被几何位阻抑制，不能用来推断器件在高电流密度下滚降小；评价非重原子四面体位阻基团时，必须把抗浓度展宽能力、薄膜三重态驻留时间与敏化后的运行寿命三项分开记账。

::: wiki-related
- [[xing-2026-czso-dtczb-bno|CzSO 螺环接枝的 DtCzB 与 BNO 抗猝灭对照]]
- [[guo-2025-po-bczbn|氧化膦修饰的 PO-BCzBN 与 PO-tFBN]]
- [[concentration-quenching|掺杂浓度、光谱展宽与效率猝灭]]
- [[czbn-shielding-window|甲苯里同为 24 nm 的两种 CzBN，做成高掺量膜还能一样窄吗？]]
:::

::: wiki-sources
[^1]: CzSO 螺环接枝的 DtCzB 与 BNO 抗猝灭对照，[电子页 4，Table 1 甲苯与 5 wt% 掺杂膜光谱](../raw/imports/papers/xing-2026-czso-dtczb-bno.pdf#page=4)。
[^2]: 氧化膦修饰的 PO-BCzBN 与 PO-tFBN，[电子页 5，Table 1 甲苯与 PhCzBCz 3 wt% 薄膜数据](../raw/imports/papers/guo-2025-po-bczbn.pdf#page=5)。
[^3]: CzSO 螺环接枝的 DtCzB 与 BNO 抗猝灭对照，[电子页 5，薄膜动力学与 5–30 wt% 四档浓度设置](../raw/imports/papers/xing-2026-czso-dtczb-bno.pdf#page=5)。
[^4]: CzSO 螺环接枝的 DtCzB 与 BNO 抗猝灭对照，[电子页 6，Table 2 5 V EL 谱移与各亮度效率](../raw/imports/papers/xing-2026-czso-dtczb-bno.pdf#page=6)。
[^5]: 氧化膦修饰的 PO-BCzBN 与 PO-tFBN，[电子页 8，Table 2 1–20 wt% 浓度系列、4TCzBN 敏化与 LT50](../raw/imports/papers/guo-2025-po-bczbn.pdf#page=8)。
:::
