---
page_id: risc-evidence.md
title: 薄膜 RISC 速率与器件证据
kind: entry
description: 从掺杂膜的瞬态发光追到速率估算与同一材料的高亮度器件数据。
aliases:
- 薄膜 RISC
- 快速 RISC
- k_RISC
- 反向系间窜越速率
- 延迟发光寿命
keywords:
- RISC
- 延迟发光
- 重原子
- 位阻
- 器件滚降
legacy_kind: method
---

# 薄膜 RISC 速率与器件证据


薄膜中的 RISC 速率通常由瞬态发光、不同发光分量的量子产率和动力学模型估算。读数时要同时查主体、浓度、温度和拟合口径。[[dabna-risc|DABNA-1 的多态路径]]给出了理论布居模型的一个例子，下面则从实验掺杂膜出发，追踪与后续 OLED 数据的关联。

## 同一研究内可直接核对的结构对照

| 薄膜和材料 | k_RISC（s⁻¹） | 相应器件证据 |
| --- | --- | --- |
| DMIC-TRZ／3 wt%，CzO-BN → CzS-BN | 3.3 × 10⁵ → 5.10 × 10⁶ | 同主体和浓度，10,000 cd/m² 的 EQE 从 12.4% 到 25.2%。[^os] |
| SiCzCz／SiTrzCz2（2:1）／1.5 wt%，BBCz-1Te → BBCz-2Te | 3.2 × 10⁵ → 2.8 × 10⁶ | 同一混合主体，10,000 cd/m² 的 EQE 为 10.0% 和 25.4%。[^te] |
| 2,6-DCzPPy／2 wt%，DiKTaSe → tBuCz-DiKTaSe | 9.97 × 10⁴ → 1.65 × 10⁵ | 同主体和浓度，1,000 cd/m² 的 EQE 分别为 6.5% 和 10.2%。[^se] |

## 从速率估算追到效率

[[cheng-2025-tbo-4b|tBO-4B]] 的真空沉积掺杂膜给出 4.23 × 10⁶ s⁻¹ 的拟合值，论文还对照了两种制备方式的取向与器件数据。[[jin-2024-idad-bncz|IDAD-BNCz 与 TIDAD-BNCz]] 的薄膜速率来自 1 wt% 掺杂膜，直接器件使用 3–20 wt%。沿同一论文的两个表分开核对即可查到各样品的条件。

可在 [[spectral-evidence|光物理数据]] 按材料名和 `k_RISC` 筛选，再到 [[oled-evidence|器件数据]] 用发射体和亮度找对应记录。器件 EQE 同时受电荷平衡、取向、光取出和猝灭影响。

## 来源信息

[^os]: [[yang-2026-czso-bn|CzO-BN 与 CzS-BN]] · [电子页 5，Table 1](/moegirl-demo/raw-assets/papers/yang-2026-czso-bn.pdf#page=5) · [电子页 7，Table 2](/moegirl-demo/raw-assets/papers/yang-2026-czso-bn.pdf#page=7)。
[^te]: [[yang-2026-bbcz-te|BBCz 碲杂环系列]] · [电子页 4，Table 1](/moegirl-demo/raw-assets/papers/yang-2026-bbcz-te.pdf#page=4) · [电子页 7，Table 2](/moegirl-demo/raw-assets/papers/yang-2026-bbcz-te.pdf#page=7)。
[^se]: [[wang-2025-diktase|DiKTaSe 系列]] · [电子页 3，Table 1](/moegirl-demo/raw-assets/papers/wang-2025-diktase.pdf#page=3) · [电子页 8，Table 2](/moegirl-demo/raw-assets/papers/wang-2025-diktase.pdf#page=8)。
