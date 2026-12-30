---
page_id: oled-rolloff.md
title: OLED 外量子效率滚降
aliases:
  - EQE 滚降
  - efficiency roll-off
  - EQE1000
keywords:
  - OLED
  - EQE
  - 效率滚降
  - 亮度
  - 敏化
---

# OLED 外量子效率滚降

## 简介

::: wiki-intro
OLED 的外量子效率（EQE）会随驱动条件变化。比较效率滚降时，先从同一器件取最大 EQE 和指定亮度 L 下的 EQE，再计算相对下降百分比。论文器件表通常把最大值、100 cd/m² 和 1,000 cd/m² 的值放在同一组，具体含义见原表表注。[^1]
:::

::: wiki-infobox
- 研究对象：有机发光二极管
- 对照内容：工作亮度与外量子效率的变化
:::

[[fatahi-2026-spac-dbn-fret|TRZ-SpAc-DBN超荧光]] 的峰值／1,000 cd/m² EQE为20.7%／20.2%，Table 3给相对滚降2.4%。[[tian-2026-bn-os-ss-so|BN-SS]] 从单主体换为混合主体后，相对滚降由约38%到约20%，但同亮度绝对EQE由20.8%变为19.9%；两个指标分别读取。

## 用同一发射体比较直接发光与敏化

按 `(最大 EQE − 指定亮度 EQE) ÷ 最大 EQE × 100%` 计算，Hagai 等的 Cz-PAH-2 直接发光器件 B 由 24.0% 降到 1,000 cd/m² 时的 4.4%，相对滚降约 81.7%。采用 p4TCzPhBN 的同发射体器件 D 由 35.2% 降到 14.0%，相对滚降约 60.2%。这些百分比由 Table 1 的舍入值计算；比较对象为论文里的两套器件。[^2]

[[hua-2022-ptzbn|PTZBN2 的直接与 USF 敏化器件]]在更换发光层后，最大 EQE 从 30.5% 升至 34.8%，在 1,000 cd/m² 时则从 23.0% 降为 19.5%。原表列出同一批发射体在两套发光层中的最大值和指定亮度值。

[[cai-2023-bn-r|BN-R 的两个溶液器件]]同样给出了 1 wt% 发射体的直接与敏化对照。1,000 cd/m² 的 EQE 分别为 7.1% 和 13.3%，按两台各自的峰值 22.0% 和 20.1% 计算，滚降约为 67.7% 和 33.8%。

[[cai-2023-m-dbcz|m-DBCz 的主体与磷光敏化对照]] 将同一发射体的测量延伸到 10,000 cd/m²。使用 DMIC-TRZ 时，直接发光和加入 Ir(ppy)₃ 的器件在这一亮度下分别为 23.4% 和 33.9%，峰值则分别为 37.1% 和 36.3%。[[huang-2023-pi-czbn|Π-CzBN 的混合主体筛选]]在固定 1 wt% 发射体时，将 mCP 器件的 5,000 cd/m² EQE 从 11.9% 提升至 mCP／PO-T2T 器件的 24.2%。

[[fan-2026-bn-co-cn|BN-CN 的磷光敏化器件]] 给出了 100,000 cd/m² 的 EQE。DMIC-TRZ 中采用 10 wt% Ir(ppy)₂(acac) 和 1.5 wt% BN-CN，峰值为 38.0%，在该亮度为 34.2%。沿用其架构仅加同浓度 Ir(ppy)₂(acac) 的对照分别为 28.2% 和 20.0%。

[[yin-2025-ptsf-dptic|DPT-IC 磷光辅助器件]] 同时给出高亮度 EQE、功率效率与驱动电压。pTSF 和 pTSF−1 在 100,000 cd/m² 时的 EQE 为 35.4% 和 33.3%，驱动电压为 5.15 和 4.25 V，功率效率为 92.5 和 103.3 lm/W。pTSF−1 的原报峰值冲突见论文页。

[[wang-2023-dczbn-au|DCzBN–Au]] 在 10,000 cd/m² 的 EQE 为 32.3%，十台重复器件的同亮度平均值为 31.4%。[[fu-2023-cco|CCO-2]] 在同一 DPEPO 主体中，从 20 到 50 wt% 时峰值 EQE 由 43.4% 变为 41.6%，而 1,000 cd/m² 的 EQE 由 31.3% 变为 33.7%。

[[luo-2022-nbo-nbnp|NBO／NBNP 与 BBCz‑SB]] 在同一 4 wt% mCBP 器件中对照 1,000、3,000 和 5,000 cd/m² 的 EQE。引用时可按原始 Table 2 区分各亮度档，分色综述的转录差异见论文页。

[[luo-2023-ltcz-bn|LTCz‑BN]] 在同样的 mCBP 主体中以 5 wt% 直接发光，在 3,000 与 5,000 cd/m² 保持 25.4% 与 23.5% 的 EQE。

## 阅读对照数据

同列数值可以查到对应器件、掺杂比例、是否有敏化剂和亮度。需要讨论分子为什么影响滚降时，再结合原研究的薄膜动力学证据。Chen 等的预印本就把材料速率、综合动力学指标和无敏化剂器件的亮度曲线放在一起讨论。[^3]

## 两种湮灭过程怎样分开测

[[dabna2-sta-tta-measurement|DABNA-2 在 mCBP 中的实验]] 通过变脉冲重复频率和背景照明测量 STA 与 TTA。10 wt% 时两者的速率常数相差约四个数量级，低浓度下的 TTA 低于检测限。器件效率损失还与单重态和三重态的实际密度有关。实验范围与模型结论[^4]。

[[dtczbcch-htl|DtCzBCCH 的不同空穴传输层]] 提供另一项检查。从各自峰值出发与从 1,000 cd/m² 出发，得到的效率保持率排名不同。要把曲线形状归因于湮灭，先核对传输层和峰值所在亮度。表 2 和峰值亮度脚注[^5]。

::: wiki-related
- [[oled-evidence#蓝光器件|蓝光与敏化器件数据]]
- [[oled-evidence#绿光器件|绿光器件的指定亮度 EQE]]
- [[diesing-2024-rolloff|J₉₀ 与单三线态平衡的动力学指标]]
- [[risc-evidence|薄膜 RISC 速率与器件证据]]
:::

::: wiki-sources
[^1]: Lv 等（2022），[电子页 6，Table 3 表注](../raw/imports/papers/lv-2022-bn.pdf#page=6) · Zhang 等（2019），[电子页 4，Table 2 表注](../raw/imports/papers/zhang-2019-green.pdf#page=4)。
[^2]: Hagai 等（2026），[电子页 7，Table 1](../raw/imports/papers/hagai-2026-czpah.pdf#page=7) · [电子页 8，Fig. 5 和敏化讨论](../raw/imports/papers/hagai-2026-czpah.pdf#page=8)。
[^3]: Chen 等，ChemRxiv v1，[电子页 6，动力学和器件讨论](../raw/imports/papers/chen-2026-rolloff.pdf#page=6)。
[^4]: DABNA-2 的单重态–三重态与三重态–三重态湮灭如何区分，[实验范围与模型结论](../raw/imports/papers/dabna2-sta-tta-measurement.pdf#page=1)，电子页 1。
[^5]: DtCzBCCH 的空穴传输层与峰值亮度，[表 2 和峰值亮度脚注](../raw/imports/papers/dtczbcch-htl.pdf#page=9)，电子页 9。
:::
