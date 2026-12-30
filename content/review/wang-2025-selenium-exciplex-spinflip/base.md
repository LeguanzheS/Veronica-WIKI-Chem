---
page_id: wang-2025-selenium-exciplex-spinflip.md
kind: entry
title: 含硒给体加速激基复合物 RISC 与 ν-DABNA 蓝光器件
description: Wang 等比较间位和对位含硒给体，分开原位激基复合物、自旋耦合计算、掺 ν-DABNA 薄膜与器件。
aliases:
- mSeCzCz
- pSeCzCz
- mSe-EX
- pSe-EX
- Si-EX（Wang 2025）
- 10.1039/d5sc06200d
keywords:
- 激基复合物主体
- 硒异构体
- 自旋轨道耦合
- ν-DABNA
- RISC
- CCDC 2408523
- 高亮度 EQE
legacy_kind: paper
---

# 含硒给体加速激基复合物 RISC 与 ν-DABNA 蓝光器件


Wang 等比较两个含硒给体及其激基复合物，研究纯共主体膜和ν-DABNA掺杂膜的自旋回收与蓝光器件。单晶、薄膜速率及前作转引各自保留来源。[原文](/moegirl-demo/raw-assets/papers/wang-2025-selenium-exciplex-spinflip.pdf#page=1)

## 含硒给体、激基复合物与单晶

mSeCzCz 与 pSeCzCz 各含一个二苯并硒吩和二咔唑，区别是连接在二苯并硒吩 3 位或 2 位。SI 描述芳基硼酸、含硒闭环和 Buchwald–Hartwig 偶联，末步分离收率分别为 78% 与 29%。两者蒸镀纯膜的 PL 为 386、406 nm，77 K 磷光起始 T₁ 为 2.77、2.84 eV，氮气下 5% 失重温度为 420、408 °C，DSC 玻璃化温度为 143、144 °C。5 nm 膜 UPS 电离势为 5.56、5.42 eV。作者选 SiTrzCz₂ 作共受体（e2 给 T₁ 2.89 eV），与 mSeCzCz 或 pSeCzCz 共混为 mSe-EX、pSe-EX，光物理膜的 Se 组按 1:1 摩尔比。参考 Si-EX 用 SiCzCz 和同一 SiTrzCz₂。[Figure 1、供受体及光物理](/moegirl-demo/raw-assets/papers/wang-2025-selenium-exciplex-spinflip.pdf#page=2) · [合成与两种异构体的表征](/moegirl-demo/raw-assets/papers/wang-2025-selenium-exciplex-spinflip-si.pdf#page=4) · [Figure S13，热分析](/moegirl-demo/raw-assets/papers/wang-2025-selenium-exciplex-spinflip-si.pdf#page=22) · [Figure S14，纯膜磷光](/moegirl-demo/raw-assets/papers/wang-2025-selenium-exciplex-spinflip-si.pdf#page=23) · [Figure S22，UPS](/moegirl-demo/raw-assets/papers/wang-2025-selenium-exciplex-spinflip-si.pdf#page=31)

mSeCzCz 的单晶为 CCDC 2408523（170 K），SI 给空间群 P2₁/c、Z = 8。独立 CIF 的数据块为 `data_240929_msed`。第 65 行 `_space_group_name_H-M_alt` 为 `P 1 21/c 1`，第 74–80 行记录 a = 8.2538(6)、b = 36.109(3)、c = 17.2295(13) Å、β = 92.671(3)°、V = 5129.4(7) Å³，第 81、83 行分别为 Z = 8、170 K。Figure S12 给两环骨架间角 67.5°，两条 Se–C 为 1.900、1.885 Å。两异构体的优化分子角 55.1°/56.1°属于 DFT，单晶证据仅针对 mSeCzCz。[CCDC 编号](/moegirl-demo/raw-assets/papers/wang-2025-selenium-exciplex-spinflip.pdf#page=6) · [单晶实验与精修](/moegirl-demo/raw-assets/papers/wang-2025-selenium-exciplex-spinflip-si.pdf#page=5) · [Figure S12，单晶几何](/moegirl-demo/raw-assets/papers/wang-2025-selenium-exciplex-spinflip-si.pdf#page=21) · [晶体 CIF 原件](/moegirl-demo/raw-assets/papers/wang-2025-selenium-exciplex-spinflip-crystal.cif) · [CCDC 2408523](https://doi.org/10.5517/ccdc.csd.cc2lv891)

## 无客体薄膜与 SOC 计算

| 激基复合物 | PL (nm) | PLQY (%) | τPF (ns) / τDF (μs) | kᵣ,ₛ / kₙᵣ,ₛ / k_ISC (10⁶ s⁻¹) | k_RISC (10⁶ s⁻¹) | 计算 S₁–T₁ SOC (cm⁻¹) |
|---|---:|---:|---|---|---:|---:|
| mSe-EX | 467 | 31 | 58.5 / 0.3 | 3.0 / 5.4 / 6.1 | 4.9 | 3.606 |
| pSe-EX | 467 | 29 | 72.0 / 0.4 | 2.9 / 6.8 / 3.3 | 3.1 | 3.136 |
| Si-EX | 470 | 30 | 186.8 / 1.9 | 1.3 / 2.9 / 1.0 | 0.69 | 0.265 |

PLQY 用充干氩积分球（320 nm 激发），寿命在 298 K 取自瞬态（375 nm 激发）。视觉核对，原表/正文的 τDF 单位为 μs。动力学速率由 SI 模型及 PLQY、瞬态分量推得，和计算的 SOC 区分。基态优化是 B3LYP-D3(BJ)，激发态用 CAM-B3LYP，Se 用 Stuttgart–Dresden ECP，SOC 用 PySOC。三者的 S₁ 均显示 CT。pSe-EX 的 T₁ 主要在二苯并硒吩，mSe-EX 的 T₁ 延伸到间位相连的咔唑，作者据此以额外的轨道角动量解释更强 SOC。[Figure 1d–e，瞬态及速率](/moegirl-demo/raw-assets/papers/wang-2025-selenium-exciplex-spinflip.pdf#page=2) · [Table 1 及 Figure 2](/moegirl-demo/raw-assets/papers/wang-2025-selenium-exciplex-spinflip.pdf#page=3) · [光谱测试及速率模型](/moegirl-demo/raw-assets/papers/wang-2025-selenium-exciplex-spinflip-si.pdf#page=6) · [模型与量化计算方法](/moegirl-demo/raw-assets/papers/wang-2025-selenium-exciplex-spinflip-si.pdf#page=7) · [Figure S15，S₁ 转移密度](/moegirl-demo/raw-assets/papers/wang-2025-selenium-exciplex-spinflip-si.pdf#page=24)

## ν-DABNA 掺杂薄膜

三者的窄带 PL 均约 470 nm / 17 nm。两个 Se 主体的发光与 ν-DABNA 在 10⁻⁵ M 甲苯中的吸收重叠，支持激基复合物向终端体发生 Förster 传能。Figure 3 和 Figure S16 的光物理图注没有单列客体质量分数，器件另按下面的配方。掺杂膜 k_RISC 是对该膜的模型估计，和游离 ν-DABNA 的本征动力学分开。表中 S 是角分辨偏振 PL 拟合的无量纲取向参数。[光谱与延迟分量](/moegirl-demo/raw-assets/papers/wang-2025-selenium-exciplex-spinflip.pdf#page=3) · [Figure 3 与薄膜动力学](/moegirl-demo/raw-assets/papers/wang-2025-selenium-exciplex-spinflip.pdf#page=4) · [Figure S16，膜与溶液吸收对比](/moegirl-demo/raw-assets/papers/wang-2025-selenium-exciplex-spinflip-si.pdf#page=25) · [Figure S21，取向拟合](/moegirl-demo/raw-assets/papers/wang-2025-selenium-exciplex-spinflip-si.pdf#page=30)

| 发光膜 | PLQY (%) | τDF (μs) | 延迟分量贡献 (%) | k_RISC (10⁶ s⁻¹) | 取向参数 S |
|---|---:|---:|---:|---:|---:|
| mSe-EX:ν-DABNA | 99 | 2.8 | 91 | 3.9 | -0.46 |
| pSe-EX:ν-DABNA | 97 | 3.0 | 80 | 1.7 | -0.39 |
| Si-EX:ν-DABNA | 99 | 4.0 | 45 | 0.45 | -0.40 |

## 器件及对照

A/B 采用 m/p Se 给体的 35 nm EML（Se 给体:SiTrzCz₂:ν-DABNA = 49.5:49.5:1 wt%），Se 给体另用作 15 nm 电子阻挡层，SiTrzCz₂ 另用作 15 nm 空穴阻挡层。完整层序为 ITO (50 nm)/HATCN (5 nm)/TAPC (30 nm)/TCTA (15 nm)/电子阻挡层/EML/空穴阻挡层/ANT-BIZ (30 nm)/Liq (2 nm)/Al (100 nm)。Si-EX 对照同样用 ν-DABNA 和 SiCzCz:SiTrzCz₂，原文只在 A/B 的 Se 器件层序明写这套厚度和 49.5:49.5:1 配比。该架构通过主体激基复合物向终端体传能，没有独立加入 Pt(II) 等磷光敏化剂。[器件制备与材料角色](/moegirl-demo/raw-assets/papers/wang-2025-selenium-exciplex-spinflip.pdf#page=4) · [Figure 4，堆栈和能级](/moegirl-demo/raw-assets/papers/wang-2025-selenium-exciplex-spinflip.pdf#page=5) · [器件蒸镀和测试](/moegirl-demo/raw-assets/papers/wang-2025-selenium-exciplex-spinflip-si.pdf#page=8)

| OLED | 最大亮度 (cd/m²) | EQE 最大 / 1,000 cd/m² / 滚降 (%) | CE 最大 / 1,000 cd/m² (cd/A) | PE 最大 / 1,000 cd/m² (lm/W) | EL / FWHM (nm) | CIE (x, y) | 开启 / 1,000 cd/m² 电压 (V) |
|---|---:|---|---|---|---|---|---|
| 器件 A | 36,603 | 40.9 / 33.6 / 17.8 | 39.7 / 32.2 | 39.0 / 23.9 | 470 / 17 | (0.13, 0.12) | 3.2 / 4.2 |
| 器件 B | 33,204 | 33.7 / 26.2 / 22.3 | 31.1 / 23.9 | 27.1 / 14.4 | 470 / 17 | (0.12, 0.12) | 3.6 / 5.0 |
| Si-EX 对照 | 30,511 | 34.1 / 22.4 / 34.3 | 35.8 / 23.1 | 40.2 / 16.5 | 470 / 17 | (0.13, 0.12) | — |

Table 2 的波长表头印作 λPL，脚注明确为 1,000 cd/m² 的 EL 峰，SI Figure S18 也显示相同条件的 EL。A 的 11 个独立样品平均峰值 EQE 为 40.45 ± 0.29%。器件随电压的谱形稳定性与运行寿命属于不同测试，原主文和 SI 未报告器件 LT。[Table 2，完整性能](/moegirl-demo/raw-assets/papers/wang-2025-selenium-exciplex-spinflip.pdf#page=6) · [Figure S18，1,000 cd/m² EL](/moegirl-demo/raw-assets/papers/wang-2025-selenium-exciplex-spinflip-si.pdf#page=27) · [Figure S19，电压扫描](/moegirl-demo/raw-assets/papers/wang-2025-selenium-exciplex-spinflip-si.pdf#page=28) · [Figure S20，独立样品分布](/moegirl-demo/raw-assets/papers/wang-2025-selenium-exciplex-spinflip-si.pdf#page=29)

## 文献关联

- [[nam-2021-pton7-dtb-hyperfluorescence|Nam 的 PtON7-dtb/ν-DABNA]] 与 Wang 使用同终端分子。Wang 的 SI Table S1（Ref. 16）转引 Nam **底发射** 32.2%（峰值）和 25.4%（1,000 cd/m²），与 Nam 主文 Table 1 一致。Nam 的 Pt(II) 磷光敏化、基质和顶发射寿命是另一套器件。[SI Table S1，Nam 的转引](/moegirl-demo/raw-assets/papers/wang-2025-selenium-exciplex-spinflip-si.pdf#page=33) · [SI Ref. 16](/moegirl-demo/raw-assets/papers/wang-2025-selenium-exciplex-spinflip-si.pdf#page=36) · [Nam 原始底发射表](/moegirl-demo/raw-assets/papers/nam-2021-pton7-dtb-hyperfluorescence.pdf#page=5)
- [[kim-2022-tbe-phosphor-sensitized|Kim 的 PtON-TBBI/TBE]] 采用同化学结构的 SiCzCz、SiTrzCz₂，但其配比为 65:35，并加入 PtON-TBBI 和 TBE02。Wang 的 SI Table S1（Ref. 20）将此底发射器件的 25.8% 列为峰值、约 22% 列为 1,000 cd/m²；Kim 的 Table 2 明载 **25.8% 为 1,000 cd/m²**。两项独立实验保留各自原始记录，Wang 的该行数值不用作 Wang 实测数据。[SI Table S1，Kim 的转引](/moegirl-demo/raw-assets/papers/wang-2025-selenium-exciplex-spinflip-si.pdf#page=33) · [SI Ref. 20](/moegirl-demo/raw-assets/papers/wang-2025-selenium-exciplex-spinflip-si.pdf#page=36) · [Kim 的主体结构](/moegirl-demo/raw-assets/papers/kim-2022-tbe-phosphor-sensitized.pdf#page=4) · [Kim 的 Table 2](/moegirl-demo/raw-assets/papers/kim-2022-tbe-phosphor-sensitized.pdf#page=5)
- [[cho-2024-dexter|Cho 的共价包覆]] 是限制 Dexter 的直接引文，所改动的是末端发光体。[[zou-2024-psezbn|Zou 的 PSeZBN]] 是在末端单分子引入硒的 RISC 先例，Wang 的硒在共主体给体内。[[huang-2024-5tczbn-white|Huang 对辐射和上转换的平衡]] 是速率分析引文，[[fan-2025-fmo-blue|Fan 的蓝光前线轨道设计]] 提供激子形成背景。[Ref. 4](/moegirl-demo/raw-assets/papers/wang-2025-selenium-exciplex-spinflip.pdf#page=6) · [Ref. 22](/moegirl-demo/raw-assets/papers/wang-2025-selenium-exciplex-spinflip.pdf#page=7) · [Refs. 39、43](/moegirl-demo/raw-assets/papers/wang-2025-selenium-exciplex-spinflip.pdf#page=8) · [Cho 摘要及结构](/moegirl-demo/raw-assets/papers/cho-2024-dexter.pdf#page=1) · [Zou 的单体动力学](/moegirl-demo/raw-assets/papers/zou-2024-psezbn.pdf#page=10)

## 来源信息

Mengcheng Wang、Zhanxiang Chen、Manli Huang 等，《Chemical Science》16, 23095–23102（2025）。主文电子第 1 页为印刷 23095 页。官方档案 S1–S36 为 PDF，独立 CIF 是同文 CCDC 2408523 的原件。[主文及 DOI](/moegirl-demo/raw-assets/papers/wang-2025-selenium-exciplex-spinflip.pdf#page=1) · [SI PDF 原件](/moegirl-demo/raw-assets/papers/wang-2025-selenium-exciplex-spinflip-si.pdf#page=1) · [晶体结构 CIF](/moegirl-demo/raw-assets/papers/wang-2025-selenium-exciplex-spinflip-crystal.cif) · [出版 DOI](https://doi.org/10.1039/d5sc06200d)
