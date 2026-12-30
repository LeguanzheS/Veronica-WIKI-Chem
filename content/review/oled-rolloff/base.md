---
page_id: oled-rolloff.md
title: OLED 外量子效率滚降
kind: entry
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
description: 在指定亮度下计算滚降，并追踪主体、掺杂和敏化配置。
legacy_kind: method
---

# OLED 外量子效率滚降


OLED 的外量子效率（EQE）会随驱动条件变化。比较效率滚降时，先从同一器件取最大 EQE 和指定亮度 L 下的 EQE，再计算相对下降百分比。论文器件表通常把最大值、100 cd/m² 和 1,000 cd/m² 的值放在同一组，具体含义见原表表注。[^tables]

## 用同一发射体比较直接发光与敏化

按 `(最大 EQE − 指定亮度 EQE) ÷ 最大 EQE × 100%` 计算，Hagai 等的 Cz-PAH-2 直接发光器件 B 由 24.0% 降到 1,000 cd/m² 时的 4.4%，相对滚降约 81.7%。采用 p4TCzPhBN 的同发射体器件 D 由 35.2% 降到 14.0%，相对滚降约 60.2%。这些百分比由 Table 1 的舍入值计算；比较对象为论文里的两套器件。[^hagai]

## 阅读对照数据

同列数值可以查到对应器件、掺杂比例、是否有敏化剂和亮度。需要讨论分子为什么影响滚降时，再结合原研究的薄膜动力学证据。Chen 等的预印本就把材料速率、综合动力学指标和无敏化剂器件的亮度曲线放在一起讨论。[^chen]

## 相关条目

- [[oled-evidence#蓝光器件|蓝光与敏化器件数据]]
- [[oled-evidence#绿光器件|绿光器件的指定亮度 EQE]]

## 来源信息

[^tables]: Lv 等（2022），[电子页 6，Table 3 表注](/moegirl-demo/raw-assets/papers/lv-2022-bn.pdf#page=6) · Zhang 等（2019），[电子页 4，Table 2 表注](/moegirl-demo/raw-assets/papers/zhang-2019-green.pdf#page=4)。
[^hagai]: Hagai 等（2026），[电子页 7，Table 1](/moegirl-demo/raw-assets/papers/hagai-2026-czpah.pdf#page=7) · [电子页 8，Fig. 5 和敏化讨论](/moegirl-demo/raw-assets/papers/hagai-2026-czpah.pdf#page=8)。
[^chen]: Chen 等，ChemRxiv v1，[电子页 6，动力学和器件讨论](/moegirl-demo/raw-assets/papers/chen-2026-rolloff.pdf#page=6)。
