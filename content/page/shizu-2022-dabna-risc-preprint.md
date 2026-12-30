---
page_id: shizu-2022-dabna-risc-preprint.md
title: DABNA-1 激发态动力学计算的 Research Square 预印本
aliases:
  - Katsuyuki Shizu 2022
  - Hironori Kaji
  - rs-1360800/v1
  - DABNA-1 EOM-CCSD 预印本
keywords:
  - DABNA-1
  - 理论计算
  - EOM-CCSD
  - RISC
  - 费米黄金规则
  - Research Square
---

# DABNA-1 激发态动力学计算的 Research Square 预印本

## 简介

::: wiki-intro
Research Square v1 发布于 2022 年 2 月 15 日。封面明确指向 2022 年 4 月 14 日的 [[shizu-2022|Communications Chemistry 发表版]]。两版研究同一 DABNA-1 分子、沿用相同的 Fig. 1 路径和 Table 1 的原始／修正主数据。预印本是量子化学与动力学原始研究，表中实验参照来自 [[hatakeyama-2016|Hatakeyama 等的薄膜光物理]]。预印本与发表版相同的表值统一由 [[dabna-data#动力学速率|动力学数据表]] 提供，预印本页保留自己的图表定位和表注差异。[^1][^2]
:::

::: wiki-infobox
- 版本：Research Square v1，2022-02-15[^3]
- DOI：10.21203/rs.3.rs-1360800/v1[^3]
- 原文篇幅：20 页（PDF）[^3]
:::

## 从几何和耦合到瞬态发光

作者用 TPSSh/6-31+G(d) 优化 S₀，以 TD-TPSSh/6-31+G(d) 优化 S₁、T₁、T₂，几何和频率计算在 Gaussian 16 中采用二氯甲烷 PCM。随后以 Q-Chem 的 EOM-CCSD 波函数求激发能、SOC、振电耦合及偶极矩。计算保留 S₀、S₁、T₁、T₂ 在 S₁T₁ 与 T₂ 两组几何上的状态，按费米黄金规则计算单步速率，再由布居方程生成 trPL 衰减。[^4][^5]

Fig. 1 原始计算在 S₁T₁ 几何给出 S₁–T₁ 能差 260 meV，在 T₂ 几何给出 240 meV。Table 1 原始／修正列的 240／180 meV 对应 Fig. 1 的 T₂ 几何；S₁T₁ 几何的对应读数是 260／200 meV。方法段记作 EOM-CCSD/6-31G，预印本 Table 1 表注使用 6-31G(d)，正式版 Table 1 表注改为 6-31G。复核基组时应同时查发表版 Methods 与补充材料。[^4][^6][^2]

## 分清单步 RISC 与整条路径的速率

原始计算中，S₁→T₂ 的 ISC 为 5.4 × 10⁶ s⁻¹，快于 S₁→T₁ 的 1.7 × 10⁵ s⁻¹，作者据此提出先经 S₁→T₂→T₁ 形成 T₁ 布居。回程中，T₁ 先热活化内转换到 T₂，再经 T₂→S₁ RISC。直接 T₁→S₁ 的单步值只有 2.5 s⁻¹。将 T₂ 几何中的 T₁→T₂ 能差由 252 修正到 192 meV 后，模型中的 k(T₁→T₂→S₁) 由 1.7 × 10³ 变为 1.9 × 10⁴ s⁻¹。Fig. 2 的曲线来自原始速率模型，所列延迟寿命 5.2 × 10⁻⁴ s。Table 1 的 Expt. 栏取自 2016 年 1 wt% mCBP 膜的瞬态分析，不能当作独立测得的 T₂ 通道速率。[^5][^6][^7][^2]

[[pershin-2019-exchange|Pershin 等的 SCS-CC2 研究]]与 [[hall-2022-correlation|Hall 等的电子相关基准]]可用于比较低位能级与能隙的计算口径。[[kim-2021-vibronic-resonance|Kim 等的振动共振模型]]采用不同激发态编号及动力学假设。[[shizu-2024-rate-prediction|同团队 2024 年的多态布居工作]]则进一步区分单步速率、路径贡献和总 RISC。[^8]

::: wiki-sources
[^1]: Katsuyuki Shizu 与 Hironori Kaji，Research Square v1（2022） · [DOI](https://doi.org/10.21203/rs.3.rs-1360800/v1) · [电子页 1，封面与 Version of Record](../raw/imports/papers/shizu-2022-dabna-risc-preprint.pdf#page=1)。
[^2]: 同文 · [电子页 19，Table 1，原始计算、修正计算及实验参照](../raw/imports/papers/shizu-2022-dabna-risc-preprint.pdf#page=19) · [发表版电子页 3，Table 1 与基组表注](../raw/imports/papers/shizu-2022.pdf#page=3) · [2016 年论文电子页 4，Table 2，动力学参照](../raw/imports/papers/hatakeyama-2016.pdf#page=4)。
[^3]: [原文电子页 1](../raw/imports/papers/shizu-2022-dabna-risc-preprint.pdf#page=1) · [DOI](https://doi.org/10.21203/rs.3.rs-1360800/v1) · [题录来源](https://www.researchsquare.com/article/rs-1360800/v1)
[^4]: 同文 · [电子页 6，几何优化及频率分析](../raw/imports/papers/shizu-2022-dabna-risc-preprint.pdf#page=6) · [电子页 7，PCM、Q-Chem 和态空间](../raw/imports/papers/shizu-2022-dabna-risc-preprint.pdf#page=7)。
[^5]: 同文 · [电子页 8，直接／间接 ISC 和 SOC](../raw/imports/papers/shizu-2022-dabna-risc-preprint.pdf#page=8) · [电子页 9，布居动力学和量子产率](../raw/imports/papers/shizu-2022-dabna-risc-preprint.pdf#page=9) · [电子页 10–11，速率关系与 60 meV 修正](../raw/imports/papers/shizu-2022-dabna-risc-preprint.pdf#page=10)。
[^6]: 同文 · [电子页 12，Fig. 1，两组几何和单步速率](../raw/imports/papers/shizu-2022-dabna-risc-preprint.pdf#page=12) · [发表版电子页 2，Fig. 1](../raw/imports/papers/shizu-2022.pdf#page=2)。
[^7]: 同文 · [电子页 13，Fig. 2，计算 trPL 衰减](../raw/imports/papers/shizu-2022-dabna-risc-preprint.pdf#page=13)。
[^8]: 同文 · [电子页 14，参考文献 10](../raw/imports/papers/shizu-2022-dabna-risc-preprint.pdf#page=14) · [电子页 16，参考文献 40–45](../raw/imports/papers/shizu-2022-dabna-risc-preprint.pdf#page=16) · [电子页 20，预印本的附件索引](../raw/imports/papers/shizu-2022-dabna-risc-preprint.pdf#page=20)。
:::
