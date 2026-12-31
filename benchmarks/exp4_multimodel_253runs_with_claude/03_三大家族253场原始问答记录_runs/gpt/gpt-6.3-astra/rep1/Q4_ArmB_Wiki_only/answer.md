# 含硼 MR-TADF 骨架中羰基锁定与氧桥替换的反转机制

**核心结论：决定色移方向的是 HOMO 与 LUMO 的相对稳定化幅度，决定谱宽的是激发态电子分布及其结构弛豫，而决定直接 OLED 高亮度表现的是三重态回收动力学。** 三者可以通过同一次结构修饰同时改变，但并不必然朝同一方向变化。

因此，羰基并环既可能得到 445 nm 的深蓝发射，也可能得到 508 nm 的绿光发射；氧桥既可能构成 23 nm 的窄带高效器件，也可能产生超过 50 nm 的宽带发射。

以下严格采用 Arm B 的 Wiki 词条与检索台记录。文中 `[^n]` 均指对应 Wiki slug 内的脚注，`wiki:…` 为检索台 record_id。

---

# 一、羰基并环的色移反转与敏化依赖反转

## 1.1 五组羰基化配对与一组几何锁定对照

首先统一采用**稀甲苯溶液 PL 峰值与波长半峰全宽（FWHM）**，避免混入薄膜极化、聚集及器件光学效应。

| 母体 → 修饰分子 | 母体 PL / FWHM（nm） | 修饰后 PL / FWHM（nm） | 峰位变化 | FWHM 变化 | ΔE_ST 变化（eV） |
|---|---:|---:|---:|---:|---:|
| BCz-BN → CO-BCzBN | 482 / 22 | 462 / 16 | **−20 nm** | −6 nm | 0.16 → 0.22 |
| t-DABNA → CO-DABNA | 460 / 23 | 445 / 18 | **−15 nm** | −5 nm | 0.18 → 0.22 |
| v-DABNAMe → CO-v-DABNAMe | 468 / 15 | 503 / 21 | **+35 nm** | +6 nm | 0.026 → 0.014 |
| v-DABNAMe → CO-v-DABNAPh | 468 / 15 | 508 / 21 | **+40 nm** | +6 nm | 0.026 → 0.015 |
| B2 → COB2 | 455 / 31 | 507 / 35 | **+52 nm** | +4 nm | 0.17 → 0.10 |
| B2 → AcB2，几何锁定对照 | 455 / 31 | 444 / 22 | **−11 nm** | −9 nm | 0.17 → 0.19 |

出处：

- 单硼组：`carbonyl-shift-reversal` [^1]；`zheng-2025-co-bczbn-dabna` [^1]；记录 `wiki:deepblue8-cobczbn-film-spec-pl`、`wiki:deepblue8-cobczbn-film-spec-plwidth`、`wiki:deepblue8-codabna-film-plqy`。
- v-DABNA 组：`zheng-2026-carbonyl-v-dabna` [^2][^6]。
- B2 组：`chen-2026-cob2` [^2]；记录 `wiki:device8-b2-tol-pl`、`wiki:device8-acb2-tol-pl`、`wiki:device8-cob2-tol-pl`。

这组数据揭示了两个同时发生的反转。

- 单硼羰基化伴随蓝移、窄化和 ΔE_ST 增大。
- 多硼羰基化伴随红移、波长谱宽增大和 ΔE_ST 减小。

其中，B2 → AcB2 与 B2 → COB2 尤其重要，因为它们在同一个母核上将几何刚化效应和羰基电子效应区分开来。

## 1.2 前线轨道决定峰位移动方向

### （1）单硼母核：削弱外围芳胺供电子共轭，扩大光学带隙

BCz-BN 和 t-DABNA 中，羰基并环产生两方面作用：

- 锁定外围芳胺及相关芳基的运动，降低激发后的构象弛豫与振动展宽。
- 改变芳胺原有的供电子共轭，使光学带隙扩大。

因此，CO-BCzBN 与 CO-DABNA 同时出现蓝移和窄化。其吸收峰也分别由 467 移至 453 nm、由 444 移至 436 nm，说明变化已经出现在电子吸收跃迁中，不能完全归因于发射态弛豫减小。

由 \(E=1239.84/\lambda\) 换算 PL 峰对应的光子能量：

| 配对 | 母体峰能量 | 羰基化峰能量 | 能量变化 |
|---|---:|---:|---:|
| BCz-BN → CO-BCzBN | 2.572 eV | 2.684 eV | +0.111 eV |
| t-DABNA → CO-DABNA | 2.695 eV | 2.786 eV | +0.091 eV |

这些是依据实测 PL 峰换算的能量，不能直接等同于 CV 测得的 HOMO/LUMO 能隙。

**单硼两组各自的 HOMO、LUMO 绝对值和精确移动幅度，当前通道未记载该项。** 因此只能确认其净光学带隙增大的方向，不能用 PL 能量差代替轨道移动量。

出处：`carbonyl-shift-reversal` [^1][^4]；`zheng-2025-co-bczbn-dabna` [^1]；记录 `wiki:deepblue8-cobczbn-film-spec-pl`、`wiki:deepblue8-tdabna-co-tol-pl`、`wiki:deepblue8-codabna-tol-pl`。

### （2）多硼 v-DABNA 母核：LUMO 稳定化超过 HOMO

这是当前 Wiki 中轨道证据最完整的一组。

HOMO 来自无水二氯甲烷循环伏安测量，LUMO 由吸收起始光学能隙结合 HOMO 推算。

| 分子 | HOMO（eV） | LUMO（eV） | 相对母体 ΔHOMO | 相对母体 ΔLUMO | 能隙（eV） |
|---|---:|---:|---:|---:|---:|
| v-DABNAMe | −5.07 | −2.44 | — | — | 2.63 |
| CO-v-DABNAMe | −5.40 | −2.97 | −0.33 eV | **−0.53 eV** | 2.43 |
| CO-v-DABNAPh | −5.44 | −3.03 | −0.37 eV | **−0.59 eV** | 2.41 |

羰基化使两条前线轨道同时下降，但 LUMO 多下降了约 0.20–0.22 eV，因此能隙收缩，产生 35–40 nm 红移。

其 DFT 轨道仍保留 MR 特征的交替局域分布。羰基直接参与多硼核心的受电子电子结构，使最低未占轨道受到更强稳定化，同时保留较窄的发射带。

出处：`zheng-2026-carbonyl-v-dabna` [^1][^7]；`carbonyl-shift-reversal` [^7][^8]。

### （3）B2 → AcB2 / COB2：几何平面化与羰基电子效应的分离

| 参数 | B2 | AcB2 | COB2 |
|---|---:|---:|---:|
| 甲苯吸收峰（nm） | 433 | 425 | 482 |
| 甲苯 PL 峰（nm） | 455 | 444 | 507 |
| FWHM（nm） | 31 | 22 | 35 |
| FWHM（eV） | 0.18 | 0.13 | 0.16 |
| S₁（eV） | 2.73 | 2.79 | 2.45 |
| T₁（eV） | 2.56 | 2.60 | 2.35 |
| ΔE_ST（eV） | 0.17 | 0.19 | 0.10 |
| HOMO（eV） | −5.09 | −5.04 | 当前通道未记载该项 |
| LUMO（eV） | −2.36 | −2.25 | 当前通道未记载该项 |

出处：`chen-2026-cob2` [^1][^2]；记录 `wiki:device8-b2-tol-pl`、`wiki:device8-acb2-tol-pl`、`wiki:device8-cob2-tol-pl`、`wiki:device8-cob2-tol-plwidth`。

按题述将 AcB2 作为饱和桥几何锁定对照，其 HOMO 上移 0.05 eV、LUMO 上移 0.11 eV，净能隙增加 0.06 eV，表现为蓝移与明显窄化。

COB2 则使 S₁ 下降 0.28 eV，T₁ 下降 0.21 eV，最终 ΔE_ST 缩小 0.07 eV。

**同一个 B2 母核，仅改变锁定方式，发射峰就从 AcB2 的 444 nm 变为 COB2 的 507 nm，相差 63 nm。** 这说明刚性平面化可以解释部分谱带收窄，却不足以解释羰基化的大幅红移。

需要注明，当前 Wiki 词条对 AcB2 桥的具体化学连接描述有限，饱和亚甲基桥这一结构归类沿用题设。

---

## 1.3 单硼羰基化显著提升辐射速率，却没有同步解决三重态瓶颈

### 单硼体系的薄膜动力学

以下为同组 Table 1 的数据。薄膜采用 PhCzBCz 主体，发射体掺杂 1 wt%，298 K、氮气环境。速率根据光物理参数得到。

| 分子 | ΔE_ST（eV） | PLQY | τₚ（ns） | τ_d（μs） | k_r（10⁷ s⁻¹） | k_RISC（10⁴ s⁻¹） |
|---|---:|---:|---:|---:|---:|---:|
| BCz-BN | 0.16 | 91% | 6.8 | 100.4 | 10.2 | 1.4 |
| CO-BCzBN | 0.22 | 97% | 4.0 | 65.9 | **23.5** | 1.6 |
| t-DABNA | 0.18 | 88% | 7.5 | 93.7 | 6.0 | 2.1 |
| CO-DABNA | 0.22 | 93% | 3.1 | 31.2 | **24.6** | 3.9 |

其中 k_r 列来自检索台保留的 Table 1 行摘录，属于表格字段还原，结构化独立指标主要为 PLQY、k_RISC。

出处：`zheng-2025-co-bczbn-dabna` [^1]；记录 `wiki:deepblue8-cobczbn-film-spec-pl`、`wiki:deepblue8-cobczbn-film-spec-plwidth`、`wiki:deepblue8-cobczbn-film-risc`、`wiki:deepblue8-tdabna-co-film-plqy`、`wiki:deepblue8-codabna-film-plqy`、`wiki:deepblue8-codabna-film-risc`。

由此可以得到：

- CO-BCzBN 的 k_r 从 \(1.02\times10^8\) 提升至 \(2.35\times10^8\ \mathrm{s^{-1}}\)，增加约 **2.30 倍**；k_RISC 仅提高约 1.14 倍。
- CO-DABNA 的 k_r 从 \(6.0\times10^7\) 提升至 \(2.46\times10^8\ \mathrm{s^{-1}}\)，增加约 **4.10 倍**；k_RISC 提高约 1.86 倍。
- 两个羰基产物尽管拥有 93%–97% 的 PLQY，k_RISC 仍处于 \(10^4\ \mathrm{s^{-1}}\) 量级，延迟寿命仍长达数十微秒。

这里的关键矛盾是：羰基锁定非常有效地改善了 S₁ → S₀ 的辐射过程，同时较大的 ΔE_ST 限制了 T₁ → S₁ 的热激活回收。

即使羰基氧引入能够增强部分自旋轨道耦合，其收益仍不足以完全抵消能隙增加带来的不利影响。

## 1.4 多硼羰基化通过小能隙与高阶三重态通道加速 RISC

### （1）CO-v-DABNAMe / CO-v-DABNAPh 的实验与计算对照

| 参数 | v-DABNAMe | CO-v-DABNAMe | CO-v-DABNAPh |
|---|---:|---:|---:|
| 实验 ΔE_ST，77 K 起始边（meV） | 26 | **14** | **15** |
| SCS-CC2 计算 ΔE_ST（meV） | 37 | 31 | 34 |
| 计算 SOC(S₁,T₃)（cm⁻¹） | 0.134 | **0.456** | **0.552** |
| PhCzBCz 膜 PLQY | 92% | 98% | 99% |
| PhCzBCz 膜 τₚ（ns） | 4.6 | 6.3 | 6.0 |
| PhCzBCz 膜 τ_d（μs） | 5.4 | 4.5 | 4.7 |
| PhCzBCz 膜 k_RISC（10⁵ s⁻¹） | 2.3 | 5.2 | 5.8 |
| DMIC-TRZ 膜 PLQY | 92% | 99% | 99% |
| DMIC-TRZ 膜 k_RISC（10⁵ s⁻¹） | 5.6 | **8.4** | **9.1** |

薄膜均为 1 wt% 掺杂。PhCzBCz 膜光物理测试采用 298 K、氮气环境。实验 ΔE_ST 取 77 K 荧光与磷光起始能之差。计算采用 B3LYP/6-31G(d,p) 构型上的 SCS-CC2。

出处：`zheng-2026-carbonyl-v-dabna` [^2][^6][^7]；记录 `wiki:cvl-co-me-dmic-krisc`、`wiki:cvl-co-ph-dmic-krisc`。

这个体系提供了三个重要的机制证据。

**第一，实验 ΔE_ST 已缩小到 14–15 meV。** 与单硼羰基产物的 220 meV 相比，热激活回收所面对的能量障碍显著降低。

**第二，高阶三重态 SOC 显著增强。** S₁–T₃ 耦合分别提升约 3.40 倍和 4.12 倍。尤其值得注意的是，CO-v-DABNAPh 与母体的 S₁–T₁ SOC 均为 0.028 cm⁻¹，因此仅考察最低单三重态之间的直接 SOC，无法解释其 RISC 加速。

**第三，羰基氧附近的电子密度变化、部分 n–π* 混合以及较小的 T₂–T₁ 能隙，为高阶三重态参与自旋翻转提供了计算依据。**

这些结果支持 T₂/T₃ 参与的自旋振动耦合机制。SOC 矩阵元是计算量，不能直接等同于实验 k_RISC，也不能简单按 SOC 平方比例预测器件效率。

出处：`zheng-2026-carbonyl-v-dabna` [^7]；`carbonyl-shift-reversal` [^8][^9]。

该系列的精确 k_r 数值，当前通道未记载该项。由于存在延迟荧光贡献，不能直接使用总 PLQY 除以瞬时寿命来冒充 k_r。

### （2）COB2 的 T₂ 辅助通道

COB2 在 SF3-TRZ 主体、3 wt% 掺杂的室温薄膜中达到：

- PLQY = **97%**；
- τ_d = **0.8 μs**；
- \(k_{\mathrm{RISC}}=1.7\times10^6\ \mathrm{s^{-1}}\)；
- ΔE_ST = **0.10 eV**。

计算将其快速 RISC 与 T₂ 通道联系起来。

按数值比较，COB2 的 k_RISC 约为 CO-BCzBN 的 106 倍、CO-DABNA 的 44 倍。但这些倍数涉及不同主体和掺杂条件，仅能用于比较动力学量级。

COB2 的具体 S₁–T₂ SOC 矩阵元、B2 与 AcB2 的对应 k_r、k_RISC 及延迟寿命，当前通道未记载该项。AcB2 可确认的是 ΔE_ST 从 0.17 增至 0.19 eV，直接器件也未表现出类似 COB2 的三重态回收收益。

出处：`chen-2026-cob2` [^1][^2][^3]；记录 `wiki:device8-cob2-film-plqy`、`wiki:device8-cob2-film-risc`。

---

## 1.5 为什么单硼体系高亮度依赖敏化，而多硼体系可以直接驱动？

### 单硼羰基产物的直接与超荧光器件

下表 EQE 依次采用峰值、100 cd/m²、1,000 cd/m² 三个口径。

| 发射体及结构 | EL 峰 / FWHM（nm） | EQE_max | EQE_100 | EQE_1000 |
|---|---:|---:|---:|---:|
| CO-BCzBN，1 wt% 直接 | 466 / 23 | 35.1% | 18.0% | **7.0%** |
| CO-BCzBN，1 wt% + 35 wt% 4TCzBN | 465 / 27 | 37.9% | 35.0% | **26.7%** |
| CO-DABNA，3 wt% 直接 | 449 / 21 | 8.3% | 2.0% | 未报告 |
| CO-DABNA，3 wt% + 15 wt% 3Cz2BN | 449 / 22 | 22.8% | 14.5% | **9.3%** |

两组敏化发光层均采用 PhCzBCz。

出处：`zheng-2025-co-bczbn-dabna` [^3]；记录 `wiki:deepblue8-cobczbn-dir-eqe1000`、`wiki:deepblue8-cobczbn-hf-eqe1000`、`wiki:deepblue8-codabna-dir-eqe`、`wiki:deepblue8-codabna-hf-eqe1000`。

采用相对峰值归一化的滚降定义：

\[
R_L=\frac{\mathrm{EQE}_{\max}-\mathrm{EQE}_{L}}
{\mathrm{EQE}_{\max}}\times100\%
\]

计算得到：

- CO-BCzBN 直接器件在 1,000 cd/m² 滚降 **80.1%**，加敏化剂后降低至 **29.6%**。
- CO-DABNA 直接器件仅在 100 cd/m² 就已滚降 **75.9%**；其 1,000 cd/m² 数据为破折号，不能记为零，也不能外推。
- 敏化 CO-DABNA 在 1,000 cd/m² 时相对滚降仍为 59.2%。

这些结果说明，极高的单重态辐射速率有助于实现高瞬时发光效率，但当电激发持续产生三重态时，数十微秒的延迟寿命容易造成三重态积累，增加三重态–三重态湮灭及三重态–极化子猝灭的机会。

引入 TADF 敏化剂后，其承担更多三重态回收任务，再通过能量转移激发窄带终端发射体，从而发挥 CO-BCzBN、CO-DABNA 的高 k_r 和窄谱优势。

这里的“必须依赖敏化”应限定为**所报道器件中实现较好的高亮度效率保持**。CO-BCzBN 本身已经可以在直接器件达到 35.1% 的峰值 EQE。

### 多硼羰基产物的二元直接器件

| 发射体 | 主体 / 掺杂 | EL 峰 / FWHM（nm） | EQE_max | EQE_1000 | 相对滚降 |
|---|---|---:|---:|---:|---:|
| v-DABNAMe | DMIC-TRZ / 1 wt% | 476 / 25 | 27.0% | 21.6% | 20.0% |
| CO-v-DABNAMe | DMIC-TRZ / 1 wt% | 516 / 26 | **35.3%** | **34.1%** | **3.4%** |
| CO-v-DABNAPh | DMIC-TRZ / 1 wt% | 520 / 26 | **36.2%** | **34.8%** | **3.9%** |
| B2 | mCP / 2 wt% | 464 / 39 | 11.2% | 3.5% | 68.8% |
| AcB2 | mCP / 2 wt% | 454 / 29 | 10.1% | 2.7% | 73.3% |
| COB2 | SF3-TRZ / 3 wt% | 532 / 47 | **37.3%** | **27.6%** | 26.0% |

出处：`zheng-2026-carbonyl-v-dabna` [^3][^6][^8]；`chen-2026-cob2` [^5][^6]；记录 `wiki:device8-b2-eqe1000`、`wiki:device8-acb2-eqe1000`、`wiki:device8-cob2-eqe1000`。

这里有三个值得强调的区别。

1. **CO-v-DABNA 系列是最严格的同主体直接器件反转证据。** 三种分子均采用 DMIC-TRZ、1 wt%，羰基化后滚降从 20.0% 降至不足 4%。
2. **AcB2 的几何锁定虽然收窄 EL，却没有改善直接器件效率。** 从 B2 到 AcB2，EL 带宽由 39 缩至 29 nm，但峰值 EQE 从 11.2% 降至 10.1%。
3. **COB2 的比较存在主体与掺杂量变化。** 其高效率支持快速 RISC 的设计方向，但不能将全部器件收益都归入羰基单一因素，且其 26.0% 滚降也不能与 CO-v-DABNA 的不足 4% 等同。

此外，CO-v-DABNAMe 和 CO-v-DABNAPh 的水平发射偶极比例分别达到 83% 和 85%，也有利于光提取。高 EQE 是激子利用、PLQY 和光提取共同作用的结果。

出处：`zheng-2026-carbonyl-v-dabna` [^8]。

**寿命口径也需要单独处理。** v-DABNAMe、CO-v-DABNAMe、CO-v-DABNAPh 另制寿命器件在初始 1,000 cd/m² 下实测 LT50 为 19、80、94 h；COB2 的约 214 h 则是另一套敏化器件在相同初始亮度下的 LT95。二者构型与寿命终点不同，不能直接排名，也不能把 214 h 归入上述 COB2 二元直接器件。

出处：`zheng-2026-carbonyl-v-dabna` [^3]；`chen-2026-cob2` [^6]。

---

## 1.6 波长半峰宽增大，能量尺度是否也展宽？

这个问题必须区分两个多硼系列。

| 分子 | 甲苯 PL（nm） | FWHM（nm） | 原记录 FWHM（eV） |
|---|---:|---:|---:|
| v-DABNAMe | 468 | 15 | 0.083 |
| CO-v-DABNAMe | 503 | 21 | 0.103 |
| CO-v-DABNAPh | 508 | 21 | 0.099 |
| B2 | 455 | 31 | 0.18 |
| AcB2 | 444 | 22 | 0.13 |
| COB2 | 507 | 35 | 0.16 |

出处：`zheng-2026-carbonyl-v-dabna` [^6]；记录 `wiki:device8-b2-tol-pl`、`wiki:device8-acb2-tol-pl`、`wiki:device8-cob2-tol-pl`。

对于较窄且近似对称的谱带，有一阶近似：

\[
\Delta E \approx
\frac{1239.84}{\lambda_{\mathrm{peak}}^2}\Delta\lambda
\]

其中波长单位为 nm，能量单位为 eV。表中采用 Wiki 保留的原记录值，公式仅用于解释尺度效应。

- **B2 → COB2**：波长带宽增加 12.9%，由 31 增至 35 nm；能量带宽反而下降 11.1%，由 0.18 降至 0.16 eV。
- **v-DABNAMe → CO-v-DABNAMe / Ph**：波长带宽均增加 40%，能量带宽实际增加约 24.1% 和 19.3%，真实展宽程度小于 nm 数值所呈现的幅度。

因此，COB2 的 35 nm 不能直接解读成比 B2 更强的振动展宽。CO-v-DABNA 系列则确实存在一定能量尺度展宽。

**溶剂致变色方面**，当前允许通道未记载这些配对分子的完整不同极性溶剂峰位、溶致位移及 Lippert–Mataga 斜率，因而不能定量断言其溶剂致变色增强或减弱。现有证据可确认的是 CO-v-DABNA 保留 MR 交替局域轨道特征，以及 COB2 的能量带宽收窄。甲苯到掺杂膜的位移还包含固态环境效应，不能直接作为溶剂致变色数据。

出处：`zheng-2026-carbonyl-v-dabna` [^2][^6][^7]；`chen-2026-cob2` [^2][^3]。

---

# 二、硼氧核与硼氮核的谱宽分叉

## 2.1 最严格的核心对照：BO-SAC 与 BN-SAC

Yang 等将完全相同的螺环吖啶强给体 SAC 接到 BO 与 BN 两种 MR 受体核心上，从而控制外围给体变量。

| 指标 | BO-SAC | BN-SAC |
|---|---:|---:|
| 外围给体 | SAC | SAC |
| 室温甲苯 PL 峰 | **478 nm** | **478 nm** |
| FWHM | **53 nm** | **20 nm** |
| 77 K ΔE_ST | 0.58 eV | 0.08 eV |
| 延迟寿命 | 2.03 μs | 1.02 μs |
| 推导 k_RISC | \(1.8\times10^6\ \mathrm{s^{-1}}\) | \(1.96\times10^7\ \mathrm{s^{-1}}\) |
| 主要激发态特征 | 较强 LRCT | 较局域 SRCT |

出处：`yang-preprint-bo-bn-sac-core` [^1][^2][^4]；`obn-obo-acylation-packing-blue` [^5][^6]。

两者峰位完全相同，排除了不同中心波长导致 nm 带宽不宜直接比较的问题。

计算可得：

- BO-SAC 的 FWHM 是 BN-SAC 的 **2.65 倍**。
- BO-SAC 的 ΔE_ST 是 BN-SAC 的 **7.25 倍**。
- BN-SAC 的 k_RISC 是 BO-SAC 的约 **10.89 倍**。

### 为什么同一发射峰仍能出现如此大的谱宽分叉？

氧桥改变了 MR 核心的电子受体性质以及外围 SAC 与核心之间的电子耦合。

当外围强给体和硼氧受体形成较明显的长程电荷转移（LRCT）时，激发后的电子密度变化涉及更大的分子空间尺度，给受体相对构象、介质极化和结构弛豫更容易参与发射过程，产生更宽的能量分布。

BN-SAC 则保留较局域的短程电荷转移（SRCT）特征，使发射更多地受限于刚性 MR 骨架，最终得到相同峰位下的 20 nm 窄带。

这里不宜进一步推广为“LRCT 必然增大 ΔE_ST”。ΔE_ST 还取决于具体的单三重态组成、交换作用与电子相关。该配对的 NTO 与 SOC 计算支持激发态性质不同，其具体数值关系以本组结果为准。

**证据边界**：该研究是未经同行评审的预印本。ΔE_ST 来自 77 K 荧光和磷光起始边，k_RISC 由 PLQY 与瞬态参数推导，未报告 OLED 器件结果。

出处：`yang-preprint-bo-bn-sac-core` [^2][^3][^4][^5]。

---

## 2.2 固态反转：ODBN 在溶液中窄带，进入器件后展宽超过两倍

Jin 等比较了对称 N–B–N 核 NBN、非对称 O–B–N 核 OBN，以及进一步延伸的 O–B–N–B–N 双硼结构 ODBN。

| 分子 | 核心拓扑 | 直接 EL 峰（nm） | EL FWHM（nm） | EQE_max |
|---|---|---:|---:|---:|
| NBN | N–B–N | 452 | 40 | 23.02% |
| OBN | O–B–N | 437 | 44 | 15.7% |
| ODBN | O–B–N–B–N | 446 | **54** | **24.15%** |

主体为 DBFDPO，ODBN 的最优器件掺量为 10 wt%。

出处：`jin-2023-odbn` [^1][^3]；记录 `wiki:jin-odbn-nbn-peak`、`wiki:jin-odbn-nbn-width`、`wiki:jin-odbn-obn-peak`、`wiki:jin-odbn-obn-width`。

ODBN 本身具有以下特点：

- \(10^{-5}\ \mathrm{mol/L}\) 甲苯中 PL 为 **429 nm / 26 nm**。
- 计算 S₁–T₂ SOC 为 **0.78 cm⁻¹**。
- 10 wt% DBFDPO 直接器件 EL 为 **446 nm / 54 nm**，CIE 为 (0.15, 0.10)。

由溶液到器件，峰位红移 17 nm，FWHM 增加 28 nm，变为原来的 **2.08 倍**。

这说明有利于自旋翻转的高阶三重态耦合和高器件效率，并不能保证固态发射仍然窄带。主体极化、分子间相互作用、掺杂浓度引起的局部环境分布均可能对谱宽产生影响。

需要精确区分，ODBN 器件相对于 NBN 器件为 54/40 = 1.35 倍；超过两倍的是 ODBN 自身从稀溶液到器件的变化。

出处：`jin-2023-odbn` [^1][^3]；`obn-obo-acylation-packing-blue` [^2][^7]。

## 2.3 另外两组固态证据：高掺杂与分子间 CT

### 3TBO / 5TBO

| 指标 | 3TBO | 5TBO |
|---|---:|---:|
| 稀甲苯 PL / FWHM | 462 / 39 nm | 457 / 44 nm |
| 30 wt% mCBP 膜 FWHM | 47 nm | 43 nm |
| 膜 PLQY | 78.4% | 96.7% |
| 30 wt% PPT 直接器件 EL 峰 | 484 nm | 484 nm |
| EQE_max | 17.3% | 26.2% |
| EQE_1000 | 10.3% | 16.7% |

即使 5TBO 具有接近 97% 的薄膜 PLQY，仍然没有达到 30 nm 以内的窄带目标。另需注意，上表薄膜与 OLED 使用了不同主体。

出处：`meng-2022-3tbo-5tbo`；`obn-obo-acylation-packing-blue` [^8]。

### BO-oMeCz / BO-mMeCz / BO-pMeCz

甲基取代位置改变晶体堆积和分子间 CT 条件，三种异构体的峰值 EQE 分别为：

- BO-oMeCz：16.36%；
- BO-mMeCz：16.03%；
- BO-pMeCz：31.75%。

最优 BO-pMeCz 在 **435 nm / 45 nm**、CIE (0.170, 0.088) 下获得高效率。

这组结果表明，外围位点工程能够显著改变固态效率，却仍可能留下 45 nm 的宽带问题。分子间 CT 与晶体堆积必须和分子内部 MR 电子结构一起考虑。

出处：`liu-2025-bo-mecz-packing` [^1][^3]。

---

# 三、如何在引入氧桥或羰基后，严格满足深蓝 EL FWHM < 30 nm？

上述反例共同指向一个设计原则：

**将氧或羰基嵌入刚性、连续的 MR 共振网络，保持短程电荷转移，限制独立给受体扭转和分子间 CT，并在实际掺杂发光层中验证谱宽。**

以下两类结构已经给出了明确的器件验证。

## 3.1 策略一：DABNA 后期区域选择性酰化并环

代表分子为 **p-tBu-DABNA-CO-TBP**。

Matsumuro 等在已形成的硼基 MR 骨架上进行区域选择性酰化，再由酰化中间体构建羰基稠环，使羰基成为刚性共轭拓扑的一部分。

计算 SOC(S₁,T₁) 的变化为：

| 分子 | SOC(S₁,T₁)（cm⁻¹） |
|---|---:|
| p-tBu-DABNA | 0.046 |
| p-tBu-DABNA-CO | 0.367 |
| p-tBu-DABNA-CO-TBP | **0.434** |

最终分子的直接单三重态 SOC 提高约 **9.43 倍**。

器件及薄膜结果：

| 测试条件 | 结果 |
|---|---|
| 1 wt% PhCzBCz 薄膜 | PL 454 nm / 22 nm |
| PPF 主体、m4TCzPhBN 敏化 | **EL 451 nm / 29 nm** |
| EQE_max | **27.9%** |
| EQE_1000 | 11.6% |

该路线证明，通过区域选择性羰基稠合，可以在增强 SOC 的同时维持窄带深蓝发射。其高效器件属于敏化构型。

出处：`matsumuro-2026-acylation` [^1][^3]；`obn-obo-acylation-packing-blue` [^1][^9]。

## 3.2 策略二：BN 与 BOCz 单元共价桥连，构建协同共振骨架

代表分子为 **BNCz-BOCz、BNA-BOCz**。

这类设计将硼氮单元和硼氧咔唑共同纳入桥连的共振体系，通过拓扑连接限制独立给受体相对运动，保持深蓝区的局域 MR 发射。

| 分子 | 器件类型 | EL 峰 | EL FWHM | EQE_max |
|---|---|---:|---:|---:|
| BNCz-BOCz | 直接 | 约 455 nm | **23 nm** | **40.2%** |
| BNCz-BOCz | 超荧光 | 约 455 nm | **27 nm** | **42.6%** |
| BNA-BOCz | 直接 | 455 nm | **23 nm** | **36.9%** |
| BNA-BOCz | 超荧光 | 454 nm | **27 nm** | **40.7%** |

BNCz-BOCz 的精确逐构型峰位当前通道未记载该项，约 455 nm 沿用专题词条的范围表述。

出处：`he-2026-bridged-bocz` [^1]；`obn-obo-acylation-packing-blue` [^4]。

这组分子的价值在于：

- 无敏化直接器件已经达到 23 nm 的 EL 带宽和 36.9%–40.2% 的峰值 EQE。
- 引入敏化后，峰值 EQE 进一步提高至 40.7%–42.6%。
- 敏化造成 4 nm 的带宽代价，但最终仍严格低于 30 nm。

在本题涉及的含氧拓扑中，这是兼顾直接驱动、高峰值效率和窄带深蓝最有代表性的正例。

## 3.3 策略三：单硼羰基锁定与敏化剂分工

前述 CO-DABNA 和 CO-BCzBN 也是补充案例。

| 分子 | 敏化方案 | EL / FWHM | EQE_max / EQE_1000 |
|---|---|---|---|
| CO-DABNA | 15 wt% 3Cz2BN + 3 wt% 终端发射体 | **449 / 22 nm** | 22.8% / 9.3% |
| CO-BCzBN | 35 wt% 4TCzBN + 1 wt% 终端发射体 | **465 / 27 nm** | 37.9% / 26.7% |

其中 CO-DABNA 更符合严格深蓝峰位要求；CO-BCzBN 则展示了窄带和高亮度保持之间的较好平衡，其 465 nm 已略超出常用的 430–460 nm 深蓝设计范围。

出处：`zheng-2025-co-bczbn-dabna` [^3]；记录 `wiki:deepblue8-codabna-hf-eqe1000`、`wiki:deepblue8-cobczbn-hf-eqe1000`。

---

# 四、综合设计准则

| 设计目标 | 应优先满足的结构与动力学条件 | 关键配对证据 |
|---|---|---|
| 保持深蓝峰位 | 控制羰基接入位置，避免 LUMO 过度稳定化 | CO-BCzBN 与 CO-v-DABNAMe 的反向位移 |
| 保持 EL FWHM < 30 nm | 稠环或共价桥连，使氧、羰基参与连续刚性 MR 网络 | p-tBu-DABNA-CO-TBP、BNCz-BOCz |
| 避免 LRCT 展宽 | 限制独立扭曲强给体与 BO 受体之间的长程电荷转移 | BO-SAC 53 nm 对 BN-SAC 20 nm |
| 避免固态展宽 | 同时优化取代位置、分子间距离、主体及掺杂浓度 | ODBN、BO-pMeCz |
| 提高直接器件效率 | 兼顾较小 ΔE_ST、高阶三重态 SOC 和快速 RISC | CO-v-DABNA、COB2 |
| 解决慢 RISC | 使用高效敏化剂回收三重态，终端分子负责窄带辐射 | CO-BCzBN、CO-DABNA |
| 正确评价谱宽 | 同时报告 nm 和 eV，并区分溶液 PL、薄膜 PL 与器件 EL | B2 → COB2、v-DABNAMe 系列 |

综合出处：`carbonyl-shift-reversal` [^1]–[^9]；`obn-obo-acylation-packing-blue` [^1]–[^9]。

**最终判断是，羰基锁定和氧桥替换均属于高度依赖连接拓扑的设计手段。** 单硼体系体现了刚化、削弱供电子共轭和增强辐射的收益；多硼体系体现了 LUMO 深度稳定化、小 ΔE_ST 与高阶三重态耦合的协同收益。对于严格深蓝窄带器件，最可靠的方向是让氧或羰基成为刚性 MR 骨架内部的共振组成部分，同时保留 SRCT 特征，并独立验证三重态动力学与固态谱宽。