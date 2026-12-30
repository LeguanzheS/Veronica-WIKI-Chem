---
page_id: tian-2026-bn-os-ss-so.md
title: BN-OS／BN-SS／BN-SO 的硫位点、荷移与 RISC
kind: entry
description: 比较硫原子数和对位位置、实测薄膜动力学、单主体与激基复合主体的效率序列。
aliases:
- Yingrui Tian 2026
- BN-OS
- BN-SS
- BN-SO
- Strategic Heavy-Atom Engineering
- e71419
keywords:
- 重原子效应
- 硫
- O/S 异构
- SOC
- RISC
- PhCzBCz
- SiTrzCz2
legacy_kind: paper
---

# BN-OS／BN-SS／BN-SO 的硫位点、荷移与 RISC


Yingrui Tian 等以 DABNA-1 为母核构建三种硫族杂环衍生体。BN-OS 的两个 S 位于对应 N 的对位，BN-SO 的两个 S 位于对应 B 的对位，BN-SS 在两类位置均放入 S，共四个 S。三种材料采用 Buchwald–Hartwig 偶联及一次硼化，主文指向补充图中的合成路线。[^design]

## 光谱、动力学与计算

| 发射体 | 300 K 甲苯 λabs／λPL／FWHM | 1 wt% PhCzBCz 膜 λPL／FWHM | 膜 PLQY／τ_d | 膜 k_RISC |
| --- | --- | --- | --- | ---: |
| BN-OS | 454／469／23 nm | 475／24 nm | 95%／25.4 μs | 7.45 × 10⁴ s⁻¹ |
| BN-SS | 463／479／23 nm | 486／28 nm | 84%／25.7 μs | 1.12 × 10⁵ s⁻¹ |
| BN-SO | 471／483／20 nm | 489／23 nm | 93%／88.0 μs | 1.21 × 10⁴ s⁻¹ |

77 K 下由荧光／磷光得到的 ΔEₛₜ 在溶液是 0.10／0.10／0.16 eV，在 1 wt% PhCzBCz 膜是 0.10／0.10／0.17 eV。Figure 2c 的膜能级来自实验。Figure 2d 的能级及 SOC 是计算值，分别存档。[^figure2][^table1]

| 计算例 | 电子–空穴重心距离 | SOC(S₁,T₁) | SOC(S₁,T₂) |
| --- | ---: | ---: | ---: |
| BN-OS | 0.213 Å | 0.12 cm⁻¹ | 0.40 cm⁻¹ |
| BN-SS | 0.729 Å | 0.14 cm⁻¹ | 0.63 cm⁻¹ |
| BN-SO | 0.784 Å | 0.45 cm⁻¹ | 0.23 cm⁻¹ |

电子–空穴重心距离增加，与三种发射体逐步红移相符。与 BN-OS 相比，BN-SS 的计算 S₁–T₂ SOC 较大，实测膜推得的 k_RISC 约快 1.5 倍，k_ISC 没有增加。BN-SO 的 S₁–T₁ SOC 最高，仍具有最慢的 k_RISC。原文讨论了较大 ΔEₛₜ 的作用，并借 DABNA 类的理论文献解释 T₂ 可能参与的多步过程。Figure 2d 未给逐路径速率。[^figure2][^table1][^ct][^refs38]

## 单主体与激基复合主体的器件

单主体层序为 ITO／HAT-CN (5 nm)／TAPC (30 nm)／TCTA (10 nm)／PhCzBCz (10 nm)／PhCzBCz:终端 (25 nm)／PPF (10 nm)／TmPyPB (40 nm)／LiF (1 nm)／Al (150 nm)。研究筛选 1、3、5、10 wt% 终端，Table 2 的三行都是 1 wt%。Table 3 改用 SiCzCz:SiTrzCz2 65:35 激基复合主体，三行也都是 1 wt% 终端。两组均由各 BN 发射体作为终端。[^stack][^table2][^table3]

| 主体 | 发射体 | EL 峰／FWHM，1,000 cd/m² | 最大／1,000 cd/m² EQE | 最大亮度 |
| --- | --- | --- | --- | ---: |
| PhCzBCz | BN-OS | 473／26 nm | 32.0／13.9% | 5,815 cd/m² |
| PhCzBCz | BN-SS | 483／27 nm | 33.7／20.8% | 9,323 cd/m² |
| PhCzBCz | BN-SO | 486／24 nm | 32.6／10.5% | 7,930 cd/m² |
| SiCzCz:SiTrzCz2 | BN-OS | 473／26 nm | 25.6／16.6% | 16,854 cd/m² |
| SiCzCz:SiTrzCz2 | BN-SS | 481／28 nm | 25.0／19.9% | 17,113 cd/m² |
| SiCzCz:SiTrzCz2 | BN-SO | 486／24 nm | 27.6／12.5% | 18,089 cd/m² |

更换为双主体后三组最大亮度均提高，峰值 EQE 均下降。BN-SS 在 1,000 cd/m² 的相对滚降从约 38% 降至约 20%，这一档的绝对 EQE 由 20.8% 到 19.9%。开启电压按 Table 3 的 2.8／2.7／2.7 V 登记。主文的 Figure 4f 提供另三个浓度的图形对照，补充文件本次未取得，精确档位留待 Table S6。主文未给器件运行寿命。[^table2][^table3]

## 关联论文

- [[hatakeyama-2016|DABNA-1]] 是 Figure 1 母核的直接引文。[[shizu-2022|DABNA 的多步 RISC 理论]]是本文解释 T₂ 通道的来源。[^design][^refs][^refs38]
- [[liu-2025-bns-bnse|BN-S／BN-Se 的元素替换及 PhCzBCz]]与 [[chen-2025-dbsebn|DBTBN／DBSeBN 的硫硒对照]]是直接引文。可沿薄膜主体、浓度与跃迁条件并读。[^refs][^refs38]
- [[li-2023-sulfur-oxidation|硫醚、亚砜和砜的氧化态调控]]提供硫氧化态的另一组直接引用对照。[^refs]

## 来源信息

[^design]: Yingrui Tian 等，*Advanced Optical Materials* 14（2026），e71419 · [DOI](https://doi.org/10.1002/adom.71419) · [电子页 2，Figure 1 与合成](/moegirl-demo/raw-assets/papers/tian-2026-bn-os-ss-so.pdf#page=2)。
[^figure2]: [电子页 3，Figure 2，不同相态、能隙及计算 SOC](/moegirl-demo/raw-assets/papers/tian-2026-bn-os-ss-so.pdf#page=3)。
[^table1]: [电子页 4，Table 1 与重原子动力学](/moegirl-demo/raw-assets/papers/tian-2026-bn-os-ss-so.pdf#page=4)。
[^ct]: [电子页 5，Figure 3，电荷转移及电子–空穴重心距离](/moegirl-demo/raw-assets/papers/tian-2026-bn-os-ss-so.pdf#page=5)。
[^stack]: [电子页 5，OLED 层序与 PhCzBCz](/moegirl-demo/raw-assets/papers/tian-2026-bn-os-ss-so.pdf#page=5)。
[^table2]: [电子页 6，Figure 4、Table 2 与浓度范围](/moegirl-demo/raw-assets/papers/tian-2026-bn-os-ss-so.pdf#page=6)。
[^table3]: [电子页 7，Figure 5、Table 3 与混合主体](/moegirl-demo/raw-assets/papers/tian-2026-bn-os-ss-so.pdf#page=7)。
[^refs]: [电子页 8，参考文献 13、26、28–29](/moegirl-demo/raw-assets/papers/tian-2026-bn-os-ss-so.pdf#page=8)。
[^refs38]: [电子页 9，参考文献 38–40](/moegirl-demo/raw-assets/papers/tian-2026-bn-os-ss-so.pdf#page=9)。
