## 一、羰基并环的色移反转：决定因素是羰基接入前线轨道的位置

跨文献的配对实验表明，羰基并环同时具有几何刚性化和电子结构调控两种作用。两种作用的相对强弱，取决于原有 MR 母核的拓扑结构以及羰基接入的位置。

### 1.1 单硼与多硼母核的光谱配对

下表均为室温稀甲苯溶液的 PL 数据，浓度为 \(1\times10^{-5}\ \mathrm{mol\,L^{-1}}\)。

| 母体 → 修饰产物 | PL 峰（nm） | FWHM（nm） | 波长位移 |
|---|---:|---:|---:|
| BCz-BN → CO-BCzBN | 482 → 462 | 22 → 16 | −20 nm |
| t-DABNA → CO-DABNA | 460 → 445 | 23 → 18 | −15 nm |
| v-DABNAMe → CO-v-DABNAMe | 468 → 503 | 15 → 21 | +35 nm |
| v-DABNAMe → CO-v-DABNAPh | 468 → 508 | 15 → 21 | +40 nm |
| B2 → AcB2（亚甲基桥） | 455 → 444 | 31 → 22 | −11 nm |
| B2 → COB2（羰基桥） | 455 → 507 | 31 → 35 | +52 nm |

**出处**：Wiki `carbonyl-shift-reversal` [^1–^3]；原始 PDF `zheng-2025-co-bczbn-dabna.pdf#page=6` Table 1；`zheng-2026-carbonyl-v-dabna.pdf#page=6` Table 1；`chen-2026-cob2.pdf#page=6` Table 1。

### 1.2 单硼体系：削弱芳胺供电子共轭，同时抑制振动弛豫

Zheng 等在 BCz-BN 和 t-DABNA 上引入羰基，使羰基参与原有 HOMO 分布区域的共轭，形成线性 N–π–C=O 排布。羰基的吸电子效应降低芳胺氮的供电子贡献，减弱激发态电荷转移程度，扩大光学带隙。

| 参数 | BCz-BN | CO-BCzBN | t-DABNA | CO-DABNA |
|---|---:|---:|---:|---:|
| 电化学 HOMO–LUMO 能隙（eV） | 2.58 | 2.63 | 2.64 | 2.73 |
| 光学带隙（eV） | 2.56 | 2.66 | 2.69 | 2.77 |
| 计算 S₁ 态 HOMO–LUMO 差（eV） | 3.22 | 3.30 | 3.40 | 3.43 |
| S₀/S₁ 几何 RMSD（Å） | 0.082 | 0.043 | 0.189 | 0.098 |
| S₁–S₀ 重组能（eV） | 0.069 | 0.058 | 0.112 | 0.071 |

羰基产物的 CV 测定 HOMO 与根据能隙推导的 LUMO 分别为：

- CO-BCzBN：−5.35、−2.72 eV。
- CO-DABNA：−5.43、−2.70 eV。

当前回查通道未取得两个单硼母体各自独立的 HOMO、LUMO 绝对值，因此其逐轨道移动幅度不能精确列出。

几何结构上，BCz-BN 中两组代表性扭转角由 49.56°、31.19° 分别下降至 CO-BCzBN 的 1.03°、21.13°。同时，重组能及激发态构型变化显著减小。

因此，单硼体系的蓝移主要来自芳胺供电子能力降低和带隙增大，而谱带收窄来自结构弛豫与振动耦合的减弱。两种机制共同实现了 15–20 nm 蓝移和 5–6 nm 收窄。

**出处**：Wiki `zheng-2025-co-bczbn-dabna`、`carbonyl-shift-reversal`；PDF `zheng-2025-co-bczbn-dabna.pdf#page=3` Figure 1、`#page=4`、`#page=5` Figure 2。

### 1.3 多硼体系：羰基更强烈地稳定 LUMO，造成大幅红移

在多硼母核中，羰基接入的共轭网络能够直接参与受体侧电子分布，使 LUMO 的稳定幅度显著超过 HOMO。

| 分子 | HOMO（eV） | LUMO（eV） | 能隙（eV） | 相对母体 HOMO/LUMO 位移（eV） |
|---|---:|---:|---:|---:|
| v-DABNAMe | −5.07 | −2.44 | 2.63 | — |
| CO-v-DABNAMe | −5.40 | −2.97 | 2.43 | −0.33 / −0.53 |
| CO-v-DABNAPh | −5.44 | −3.03 | 2.41 | −0.37 / −0.59 |
| B2 | −5.09 | −2.36 | 2.73 | — |
| AcB2 | −5.04 | −2.25 | 2.79 | +0.05 / +0.11 |
| COB2 | −5.35 | −2.91 | 2.44 | −0.26 / −0.55 |

这里的 HOMO 采用电化学测定口径，LUMO 结合光学能隙推导。

- CO-v-DABNAMe 和 CO-v-DABNAPh 的能隙分别缩小 0.20、0.22 eV。
- COB2 的 LUMO 降低 0.55 eV，HOMO 降低 0.26 eV，能隙净缩小 0.29 eV。
- AcB2 采用饱和亚甲基桥，LUMO 反而提高 0.11 eV，能隙扩大 0.06 eV。

AcB2 提供了重要的几何刚性化对照。它使 B2 的发射从 455 nm 蓝移至 444 nm，并使 FWHM 从 31 nm 缩小至 22 nm。换用能够参与电子共轭的羰基桥后，COB2 出现 52 nm 红移。这证明羰基对受体轨道的稳定作用足以压过几何平面化造成的蓝移趋势。

此外，CO-v-DABNA 系列还涉及外围取代基变化，其全部色移不能严格归因于羰基单一变量。

**出处**：Wiki `carbonyl-shift-reversal` [^7]、`carbonyl-lock-green`、`chen-2026-cob2`；PDF `zheng-2026-carbonyl-v-dabna.pdf#page=3`；`chen-2026-cob2.pdf#page=4` Figure 2、`#page=6` Table 1。

---

## 二、激子动力学反转：单硼羰基化增益集中于辐射跃迁，多硼羰基化增益集中于三重态回收

### 2.1 ΔE_ST、k_r 与 k_RISC 的定量对照

| 分子 | ΔE_ST（eV） | k_r（s⁻¹） | k_RISC（s⁻¹） | 延迟寿命（μs） |
|---|---:|---:|---:|---:|
| BCz-BN | 0.16 | 1.02×10⁸ | 1.4×10⁴ | 100.4 |
| CO-BCzBN | 0.22 | 2.35×10⁸ | 1.6×10⁴ | 65.9 |
| t-DABNA | 0.18 | 6.0×10⁷ | 2.1×10⁴ | 93.7 |
| CO-DABNA | 0.22 | 2.46×10⁸ | 3.9×10⁴ | 31.2 |
| v-DABNAMe | 0.026 | 1.61×10⁸ | 2.3×10⁵ | 5.4 |
| CO-v-DABNAMe | 0.014 | 6.7×10⁷ | 5.2×10⁵ | 4.5 |
| CO-v-DABNAPh | 0.015 | 6.1×10⁷ | 5.8×10⁵ | 4.7 |
| B2 | 0.17 | — | — | — |
| AcB2 | 0.19 | — | 5.6×10⁴ | — |
| COB2 | 0.10 | 4.0×10⁷ | 1.7×10⁶ | 0.8 |

**测量口径：**

- 前七种分子的动力学参数来自 PhCzBCz 中 1 wt% 掺杂薄膜，298 K、氮气环境，根据 PLQY 和瞬态衰减推导。
- COB2 的动力学参数来自 SF3-TRZ 中 3 wt% 掺杂膜。
- v-DABNA 系列 ΔE_ST 来自 77 K 荧光及磷光的起始能量。
- B2 系列 ΔE_ST 来自 77 K 荧光及磷光峰值，须注意与前者的口径差异。
- 表中的空白参数为当前回查通道未记载该项。

数据揭示出两组相反的趋势：

1. **单硼羰基化**使 ΔE_ST 增大，k_r 增至原有的约 2.30 倍及 4.10 倍，但 k_RISC 仍停留在 \(10^4\ \mathrm{s^{-1}}\) 量级。
2. **多硼羰基化**使 ΔE_ST 减小。CO-v-DABNA 的 k_r 虽然下降约 58%–62%，k_RISC 却提高至 5×10⁵ s⁻¹ 以上；COB2 更达到 1.7×10⁶ s⁻¹。

**出处**：Wiki `zheng-2025-co-bczbn-dabna`、`zheng-2026-carbonyl-v-dabna`、`chen-2026-cob2`；PDF `zheng-2025-co-bczbn-dabna.pdf#page=6` Table 1；`zheng-2026-carbonyl-v-dabna.pdf#page=6` Table 1；`chen-2026-cob2.pdf#page=5` Figure 3、`#page=6` Table 1 及正文。

### 2.2 高阶三重态 T₂/T₃ 的 SOC 通道

羰基氧原子的孤对电子能够引入一定的 n–π* 激发成分，改变原有 MR 骨架的 π–π* 激发态性质。不同轨道性质的单、三重态依照 El-Sayed 规则可以产生更大的自旋轨道耦合（SOC）。

#### （1）单硼 t-DABNA 与 CO-DABNA

| 计算 SOC 通道 | t-DABNA（cm⁻¹） | CO-DABNA（cm⁻¹） |
|---|---:|---:|
| S₁–T₁ | 0.04 | 0.22 |
| S₁–T₂ | 0.37 | 0.60 |
| S₁–T₃ | 0.29 | 0.58 |

SOC 得到显著增强，但 ΔE_ST 同时由 0.18 增至 0.22 eV。因此实际 k_RISC 的提升受到热活化能垒限制，仅为 \(2.1\times10^4\rightarrow3.9\times10^4\ \mathrm{s^{-1}}\)。

**出处**：Wiki `zheng-2025-co-bczbn-dabna`；PDF `zheng-2025-co-bczbn-dabna.pdf#page=4`、`#page=6` Table 1。

#### （2）多硼 v-DABNA 系列

- 母体 v-DABNAMe 的 S₁–T₃ SOC 为 0.134 cm⁻¹。
- 羰基衍生物提高至 0.456–0.552 cm⁻¹。
- CO-v-DABNAMe 与 CO-v-DABNAPh 的 T₁–T₂ 能隙分别仅为 0.081、0.072 eV。

较小的高阶三重态能隙有利于 T₂ 的热布居。结合增强的 SOC 及减小的 ΔE_ST，高阶三重态辅助 RISC 更容易发生。

**出处**：Wiki `carbonyl-shift-reversal` [^8][^9]、`zheng-2026-carbonyl-v-dabna`；PDF `zheng-2026-carbonyl-v-dabna.pdf#page=4` Figure 1、`#page=5`。

#### （3）COB2：近简并 S₁/T₂ 通道

COB2 的理论计算更直接揭示了高阶三重态机制。

| 参数 | AcB2 | COB2 |
|---|---:|---:|
| S₁–T₂ SOC（cm⁻¹） | 0.14 | 0.80 |
| COB2 的 S₁–T₂ 能量差 | — | 0.01 eV |
| S₁–T₁ SOC（cm⁻¹） | — | 0.07 |

依据 Marcus 电子转移理论计算，COB2 的：

- T₁→S₁ 通道速率为 \(3\times10^4\ \mathrm{s^{-1}}\)。
- T₂→S₁ 通道速率为 \(2\times10^7\ \mathrm{s^{-1}}\)。
- Boltzmann 加权总 k_RISC 约为 \(2\times10^6\ \mathrm{s^{-1}}\)。

后者与实验瞬态动力学推导的 \(1.7\times10^6\ \mathrm{s^{-1}}\) 接近。

亚甲基桥 AcB2 虽然改善几何刚性和色纯度，却使 ΔE_ST 从 0.17 增至 0.19 eV，k_RISC 降至 \(5.6\times10^4\ \mathrm{s^{-1}}\)。羰基桥则通过引入新的激发态轨道成分和近简并高阶三重态，建立高效的三重态回收通道。

**出处**：Wiki `chen-2026-cob2`、`carbonyl-shift-reversal` [^3]；PDF `chen-2026-cob2.pdf#page=4` Figure 2、`#page=5`、`#page=6`。

---

## 三、为何单硼羰基化高度依赖敏化，而多硼羰基化能够直接发光

### 3.1 单硼羰基体系的直接与超荧光器件

EQE 单位为 %，中间两项分别对应 100 和 1,000 cd/m²。

| 发光体及架构 | EL 峰/FWHM（nm） | EQE_max/100/1000 |
|---|---:|---:|
| CO-BCzBN，直接 | 466/23 | 35.1/18.0/7.0 |
| CO-BCzBN，HF | 465/27 | 37.9/35.0/26.7 |
| CO-DABNA，直接 | 449/21 | 8.3/2.0/— |
| CO-DABNA，HF | 449/22 | 22.8/14.5/9.3 |

直接及 HF 器件的主体均为 PhCzBCz，CO-BCzBN 与 CO-DABNA 的发光体掺量分别为 1 wt% 与 3 wt%。

对应敏化剂为：

- CO-BCzBN：35 wt% 4TCzBN，敏化剂 k_RISC = 7.4×10⁴ s⁻¹。
- CO-DABNA：15 wt% 3Cz2BN，敏化剂 k_RISC = 7.4×10⁵ s⁻¹。

CO-BCzBN 直接器件在 1,000 cd/m² 下相对效率滚降约为 80.1%，敏化后下降至 29.6%。

单硼体系虽然拥有很快的单重态辐射衰减，但较慢的 RISC 导致三重态积累，引起三重态–三重态湮灭、三重态–极化子湮灭等高亮度损失。HF 敏化剂承担三重态回收，并经 Förster 能量转移向窄带终端发光体传递单重态激子，从而利用其高 k_r 与高色纯度。

**出处**：Wiki `carbonyl-shift-reversal` [^4]、`zheng-2025-co-bczbn-dabna`；PDF `zheng-2025-co-bczbn-dabna.pdf#page=7` Table 2、Figure 4。

### 3.2 多硼羰基体系的直接二元器件

| 发光体 | 主体与掺量 | EL 峰/FWHM（nm） | EQE_max（%） | EQE_1000（%） | 相对滚降 |
|---|---|---:|---:|---:|---:|
| v-DABNAMe | DMIC-TRZ，1 wt% | 476/25 | 27.0 | 21.6 | 20.0% |
| CO-v-DABNAMe | DMIC-TRZ，1 wt% | 516/26 | 35.3 | 34.1 | 3.4% |
| CO-v-DABNAPh | DMIC-TRZ，1 wt% | 520/26 | 36.2 | 34.8 | 3.9% |
| COB2 | SF3-TRZ，3 wt% | 532/47 | 37.3 | 27.6 | 约26% |

相对滚降定义为：

\[
R_{1000}=
\frac{\mathrm{EQE}_{max}-\mathrm{EQE}_{1000}}
{\mathrm{EQE}_{max}}\times100\%
\]

CO-v-DABNAMe 和 CO-v-DABNAPh 在器件主体 DMIC-TRZ 中的 k_RISC 分别为 \(8.4\times10^5\) 与 \(9.1\times10^5\ \mathrm{s^{-1}}\)，PLQY 均为 99%。

与此同时，DMIC-TRZ 向发光体的计算 Förster 能量转移效率从母体的 61.6% 提高至 67.4% 和 68.1%，转移速率从 \(5.2\times10^7\) 提高至 \(6.7\times10^7\) 和 \(6.9\times10^7\ \mathrm{s^{-1}}\)。

因此，较快的三重态回收、近单位 PLQY 及主体–客体能量转移共同支持无敏化直接 OLED 的高效率和低滚降。

**出处**：Wiki `carbonyl-shift-reversal` [^5][^6]、`carbonyl-lock-green`；PDF `zheng-2026-carbonyl-v-dabna.pdf#page=7`、`#page=9` Table 2；`chen-2026-cob2.pdf#page=8` Table 2。

---

## 四、多硼羰基化的带宽与溶剂致变色

### 4.1 波长带宽和能量带宽的反转

波长与光子能量具有非线性关系：

\[
E=\frac{hc}{\lambda}
\]

窄带近似下：

\[
\Delta E\approx\frac{1240\,\Delta\lambda}{\lambda^2}
\]

其中波长以 nm 表示，能量以 eV 表示。

B2 系列的原文同时报告了两种带宽单位：

| 分子 | PL 峰（nm） | FWHM（nm） | 原文 FWHM（eV） |
|---|---:|---:|---:|
| B2 | 455 | 31 | 0.18 |
| AcB2 | 444 | 22 | 0.13 |
| COB2 | 507 | 35 | 0.16 |

COB2 的波长带宽从 31 增至 35 nm，能量带宽却由 0.18 减至 0.16 eV。因此，在考虑激发态能量弛豫和振动展宽时，能量尺度更适合跨颜色比较。

v-DABNA 系列按峰值近似换算，能量带宽分别为 0.085、0.103 和 0.101 eV，表现为一定程度的能量展宽。这些数值是根据原文 nm 数据换算的近似结果。

**出处**：Wiki `chen-2026-cob2`、`carbonyl-lock-green`；PDF `chen-2026-cob2.pdf#page=6` Table 1；`zheng-2026-carbonyl-v-dabna.pdf#page=6` Table 1。

### 4.2 羰基接入后的 SRCT 与 LRCT 分化

不同多硼拓扑保留短程电荷转移（SRCT）的程度存在明显差异。

- **CO-v-DABNAMe、CO-v-DABNAPh**：从正己烷至二氯甲烷，仅有较小的溶剂极性依赖发射位移，Stokes 位移约 8–10 nm，表明原有 MR 型 SRCT 仍占主导。
- **COB2**：从正己烷至 DMF，发射峰由 481 nm 移至 570 nm，红移达到 89 nm。说明羰基受体引入了明显的长程电荷转移（LRCT）成分。

因此 COB2 即使通过刚性约束降低了能量尺度的带宽，仍具有较强的环境极性敏感性，固态 EL 波长带宽也可达到 47 nm。

**出处**：Wiki `zheng-2026-carbonyl-v-dabna`、`chen-2026-cob2`；PDF `zheng-2026-carbonyl-v-dabna.pdf#page=5`、`#page=6`；`chen-2026-cob2.pdf#page=6`、`#page=8`。

---

## 五、硼氧核与硼氮核的光谱宽度分叉

### 5.1 相同 SAC 外围给体下的严格配对

Yang 等采用同一种螺环吖啶强给体 SAC，分别连接 BO 核与 BN 核。两者在室温甲苯中的发射峰完全相同，均为 478 nm。

| 参数 | BO-SAC | BN-SAC |
|---|---:|---:|
| 吸收峰（nm） | 377 | 464 |
| 发射峰（nm） | 478 | 478 |
| FWHM（nm） | 53 | 20 |
| ΔE_ST（eV） | 0.58 | 0.08 |
| PLQY（%） | 59 | 68 |
| 瞬时寿命（ns） | 2.87 | 2.52 |
| 延迟寿命（μs） | 2.03 | 1.02 |
| k_r（s⁻¹） | 8.0×10⁶ | 1.36×10⁷ |
| k_nr（s⁻¹） | 5.57×10⁶ | 6.24×10⁶ |
| k_RISC（s⁻¹） | 1.8×10⁶ | 1.96×10⁷ |

BO-SAC 的 FWHM 为 BN-SAC 的 **2.65 倍**，ΔE_ST 为其 7.25 倍，BN-SAC 的推导 k_RISC 则约为 BO-SAC 的 10.9 倍。

BO-SAC 中吸电子性更强的 BO 核与外围 SAC 给体形成更显著的 LRCT，改变了激发态电子分布及弛豫行为。其吸收–发射峰差达到 101 nm，而 BN-SAC 仅为 14 nm。BN-SAC 较好地保留了局域 MR 型 SRCT 激发。

这说明简单提高核心吸电子能力，可能使独立外围给体与核心之间的电荷转移占据主导，并破坏实现窄带发射所需要的局域交替电子密度分布。

**证据口径**：该研究为预印本。ΔE_ST 来自 77 K 荧光及磷光起始能量，k_RISC 为 PLQY 与瞬态寿命推导值。论文研究荧光传感性质，未报告 OLED 器件。

**出处**：Wiki `obn-obo-acylation-packing-blue` [^5][^6]、`yang-preprint-bo-bn-sac-core`；PDF `yang-preprint-bo-bn-sac-core.pdf#page=33` Supplementary Table 1。

### 5.2 固态掺杂中的氧桥展宽

Jin 等的 OBN、NBN 与不对称双硼 ODBN 系列进一步显示固态环境对带宽的影响。

| 分子 | EL 峰（nm） | EL FWHM（nm） | EQE_max（%） |
|---|---:|---:|---:|
| OBN | 437 | 44 | 15.7 |
| NBN | 452 | 40 | 23.02 |
| ODBN | 446 | 54 | 24.15 |

其中 ODBN：

- 稀甲苯中 PL 峰为 429 nm，FWHM 为 26 nm。
- DBFDPO 中 10 wt% 掺杂直接器件 EL 峰为 446 nm，FWHM 为 54 nm。
- 计算 S₁–T₂ SOC 为 0.78 cm⁻¹。

因此 ODBN 从溶液至器件的 FWHM 增大至约 2.08 倍，而其更有效的高阶三重态耦合和较高 PLQY 仍可提供 24.15% 的峰值 EQE。随着掺量增加，平面骨架引起的分子间相互作用及固态环境影响加剧了红移和展宽。

需要区分两种对照关系：**53/20 nm 的两倍以上展宽来自 BO-SAC/BN-SAC 的同给体对照；54/26 nm 来自 ODBN 的固态/溶液对照。** 同一 OLED 系列中的 OBN/NBN 宽度差为 44/40 nm。

**出处**：Wiki `obn-obo-acylation-packing-blue` [^2][^7]、`jin-2023-odbn`；PDF `jin-2023-odbn.pdf#page=3`、`#page=4`、`#page=5`。

---

## 六、将深蓝 EL 半峰宽严格控制在 30 nm 以内的拓扑策略

### 策略一：在原有 MR 共轭骨架中进行区域选择性羰基并环

代表分子为 Matsumuro 等的 **p-tBu-DABNA-CO-TBP**。

其结构设计使羰基参与刚性稠合骨架，同时保留 DABNA 的局域多重共振电子结构。

- S₁–T₁ 计算 SOC：母体 0.046 cm⁻¹，提高至 0.434 cm⁻¹。
- PhCzBCz 中 1 wt% 掺杂膜：PL 峰 454 nm、FWHM 22 nm。
- PPF 主体与 m4TCzPhBN 敏化器件：EL 峰 451 nm、FWHM 29 nm。
- EQE_max：27.9%。
- EQE_1000：11.6%。

该策略同时实现了羰基辅助 SOC 增强和深蓝窄带发射。

**出处**：Wiki `obn-obo-acylation-packing-blue` [^1][^9]、`matsumuro-2026-acylation`；PDF `matsumuro-2026-acylation.pdf#page=6` Figure 8、`#page=7`。

### 策略二：由桥连氮原子实现 BN 与 BO 多重共振单元的协同共振

He 等构建了 **BNCz-BOCz** 和 **BNA-BOCz**。通过具有孤对电子的桥连氮原子，使两个非等价 MR 单元形成协同共振网络，扩展局域激发态分布并产生多样化的 T_n 态，促进 RISC。

| 发光体及架构 | EL 峰（nm） | FWHM（nm） | EQE_max（%） | CIE (x,y) |
|---|---:|---:|---:|---|
| BNCz-BOCz，直接 | 478 | 23 | 40.2 | (0.10, 0.21) |
| BNA-BOCz，直接 | 455 | 23 | 36.9 | (0.15, 0.08) |
| BNCz-BOCz，HF | 482 | 27 | 42.6 | (0.10, 0.29) |
| BNA-BOCz，HF | 454 | 27 | 40.7 | (0.14, 0.08) |

其中：

- 直接器件使用 SiTrzCz2 主体，BNCz-BOCz 和 BNA-BOCz 掺量分别为 3 wt% 和 5 wt%。
- 二者水平跃迁偶极比例分别达到 98% 和 94%，显著提高光取出效率。
- HF 器件使用 PPF 主体、25 wt% TADF 敏化剂和 1 wt% 终端发光体。
- BNA-BOCz HF 器件在 100 和 1,000 cd/m² 下的 EQE 分别保持为 30.8% 和 22.7%。

**BNA-BOCz 是其中满足严格深蓝条件的代表**，其直接器件在 455 nm 实现 23 nm 半峰宽和 36.9% 峰值 EQE，敏化器件则在 454 nm 实现 27 nm 半峰宽和 40.7% 峰值 EQE。

**出处**：Wiki `obn-obo-acylation-packing-blue` [^4]、`he-2026-bridged-bocz`；PDF `he-2026-bridged-bocz.pdf#page=6`、`#page=7`、`#page=8` Table 2。

### 综合结构准则

两类成功策略具有以下共同特征：

1. **保持局域多重共振拓扑。** 氧桥或羰基应接入能够维持交替电子密度分布的 MR 共轭网络。
2. **限制外围独立强给体诱导的 LRCT。** 尤其需要避免强给体与吸电子 BO 核之间形成占主导地位的远距离电荷转移。
3. **通过稠合或桥连降低激发态结构弛豫。** 同时保持适宜的固态分子间距离，控制堆积导致的额外展宽。
4. **兼顾三重态动力学。** 利用氧或羰基引入适量不同轨道性质的激发态，增强 S₁–T_n SOC，同时确保可热布居的三重态能级及适宜的 ΔE_ST。
5. **在实际掺杂 EL 条件下验证带宽。** 稀溶液 FWHM 小于 30 nm 并不能保证固态 EL 同样满足这一条件，ODBN 的 26→54 nm 展宽就是直接证据。

---

## 七、结论

两条经验策略的反转可以归结为三个不同层面的结构–性质关系。

| 设计层面 | 决定性因素 | 代表性证据 |
|---|---|---|
| 发射色移 | HOMO 与 LUMO 的相对稳定幅度 | CO-BCzBN 蓝移 20 nm，COB2 红移 52 nm |
| 光谱带宽 | 重组能、SRCT/LRCT 比例及固态环境 | BO-SAC/BN-SAC 为 53/20 nm；ODBN 溶液/EL 为 26/54 nm |
| 高亮度效率 | ΔE_ST、S₁–T_n SOC 与实际 k_RISC | CO-BCzBN 为 1.6×10⁴ s⁻¹，COB2 为 1.7×10⁶ s⁻¹ |

羰基和氧桥的功能必须结合其接入位置及完整 MR 拓扑理解。只有同时控制前线轨道能级、激发态电荷转移距离、振动重组能和高阶三重态耦合，才有可能在深蓝波段实现小于 30 nm 的 EL 半峰宽，并兼顾高效率及较低的高亮度效率滚降。