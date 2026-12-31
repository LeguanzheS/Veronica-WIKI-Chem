# 一、羰基并环在单硼与多硼 MR-TADF 母核上的色移反转

羰基并环同时具有两种作用：限制骨架构象弛豫，以及通过吸电子效应重新调节前线轨道能级。这两种作用可以分别控制光谱带宽和发射峰位。羰基接入母核的电子拓扑位置不同，最终甚至会产生方向完全相反的色移。

## 1.1 单硼体系与多硼体系的配对实验

以下均为室温、浓度为 \(10^{-5}\ \mathrm M\) 的稀甲苯溶液光致发光数据。

| 母体 | 桥连产物 | PL 峰值变化（nm） | 色移（nm） | FWHM 变化（nm） |
|---|---|---:|---:|---:|
| BCz-BN | CO-BCzBN | 482 → 462 | −20 | 22 → 16 |
| t-DABNA | CO-DABNA | 460 → 445 | −15 | 23 → 18 |
| v-DABNAMe | CO-v-DABNAMe | 468 → 503 | +35 | 15 → 21 |
| v-DABNAMe | CO-v-DABNAPh | 468 → 508 | +40 | 15 → 21 |
| B2 | AcB2（亚甲基桥） | 455 → 444 | −11 | 31 → 22 |
| B2 | COB2（羰基桥） | 455 → 507 | +52 | 31 → 35 |

出处：Wiki `carbonyl-shift-reversal`；原文 `zheng-2025-co-bczbn-dabna.pdf#page=6`（Table 1）、`zheng-2026-carbonyl-v-dabna.pdf#page=6`（Table 1）、`chen-2026-cob2.pdf#page=6`（Table 1）。

---

## 1.2 单硼母核：羰基削弱芳胺给电子作用，扩大能隙

在 CO-BCzBN 和 CO-DABNA 中，羰基接入原有 HOMO 分布区域，形成 N–π–C=O 共轭结构，削弱氮原子的给电子贡献并降低激发态电荷转移强度。

### 前线轨道及能隙变化

| 分子 | HOMO（eV） | LUMO（eV） | HOMO–LUMO 能隙（eV） |
|---|---:|---:|---:|
| BCz-BN | 当前通道未记载该项 | 当前通道未记载该项 | 2.58 |
| CO-BCzBN | −5.35 | −2.72 | 2.63 |
| t-DABNA | 当前通道未记载该项 | 当前通道未记载该项 | 2.64 |
| CO-DABNA | −5.43 | −2.70 | 2.73 |

羰基化使两组电化学相关能隙分别增大 0.05 和 0.09 eV。这里 HOMO 来自循环伏安测量，LUMO 为推算值。

独立由吸收边获得的光学带隙也同步增大：

- BCz-BN → CO-BCzBN：2.56 → 2.66 eV。
- t-DABNA → CO-DABNA：2.69 → 2.77 eV。

出处：Wiki `zheng-2025-co-bczbn-dabna`、`carbonyl-shift-reversal`；原文 `zheng-2025-co-bczbn-dabna.pdf#page=3`、`#page=4`（Fig. 1 及理论分析）。

### 几何刚化与光谱收窄

| 参数 | BCz-BN | CO-BCzBN | t-DABNA | CO-DABNA |
|---|---:|---:|---:|---:|
| S₀/S₁ 几何 RMSD（Å） | 0.082 | 0.043 | 0.189 | 0.098 |
| S₁–S₀ 重组能（eV） | 0.069 | 0.058 | 0.112 | 0.071 |
| PL FWHM（nm） | 22 | 16 | 23 | 18 |

CO-BCzBN 中外围咔唑与中央苯环相关扭转角由 49.56° 降至 1.03°。羰基桥同时抑制低频骨架弯曲及高频环骨架伸缩振动，使激发态结构弛豫及振动电子耦合减弱。

因此，电子效应扩大能隙产生蓝移，几何锁定降低重组能产生窄化，两种效应在这组单硼骨架上恰好协同。

出处：Wiki `zheng-2025-co-bczbn-dabna`；原文 `zheng-2025-co-bczbn-dabna.pdf#page=3`、`#page=4`、`#page=5`（Figs. 1–2）。

---

## 1.3 多硼母核：羰基优先稳定 LUMO，缩小能隙

### v-DABNA 系列

在多硼 v-DABNA 骨架中，羰基显著参与 LUMO 分布，对 HOMO 的贡献相对较小。吸电子作用因而造成 LUMO 更大幅度的下降。

| 分子 | HOMO（eV） | LUMO（eV） | 能隙（eV） |
|---|---:|---:|---:|
| v-DABNAMe | −5.07 | −2.44 | 2.63 |
| CO-v-DABNAMe | −5.40 | −2.97 | 2.43 |
| CO-v-DABNAPh | −5.44 | −3.03 | 2.41 |

以 v-DABNAMe 为基准：

- CO-v-DABNAMe 的 HOMO 下降 0.33 eV，LUMO 下降 0.53 eV，能隙缩小 0.20 eV。
- CO-v-DABNAPh 的 HOMO 下降 0.37 eV，LUMO 下降 0.59 eV，能隙缩小 0.22 eV。

上述能级采用循环伏安确定 HOMO、结合光学吸收边推算 LUMO 的口径。羰基优先稳定受电子轨道，直接解释了 35–40 nm 的红移。

出处：Wiki `carbonyl-shift-reversal`、`zheng-2026-carbonyl-v-dabna`；原文 `zheng-2026-carbonyl-v-dabna.pdf#page=3`、`#page=6`（Table 1）。

### B2 系列：利用亚甲基桥解耦几何效应与电子效应

Chen 等的 B2、AcB2、COB2 三分子体系提供了尤其关键的控制变量实验。

| 参数 | B2 | AcB2 | COB2 |
|---|---:|---:|---:|
| 桥连类型 | 原始扭曲骨架 | 饱和亚甲基桥 | 羰基桥 |
| HOMO（eV） | −5.09 | −5.04 | −5.35 |
| LUMO（eV） | −2.36 | −2.25 | −2.91 |
| 光学带隙（eV） | 2.73 | 2.79 | 2.44 |
| PL 峰值（nm） | 455 | 444 | 507 |
| PL FWHM（nm） | 31 | 22 | 35 |
| PL FWHM（eV） | 0.18 | 0.13 | 0.16 |
| ΔE_ST（eV） | 0.17 | 0.19 | 0.10 |

COB2 相对于 B2，HOMO 下降 0.26 eV，LUMO 下降 0.55 eV，光学带隙缩小 0.29 eV。

如果以已经平面化的 AcB2 为参照，HOMO 下降 0.31 eV，LUMO 下降 0.66 eV，进一步证实羰基能够产生独立于几何刚化的电子效应。理论计算同样显示 AcB2 → COB2 的 LUMO 从 −0.21 降至 −0.85 eV，下降 0.64 eV。该计算绝对能级采用不同于循环伏安的口径。

出处：Wiki `chen-2026-cob2`、`carbonyl-shift-reversal`；原文 `chen-2026-cob2.pdf#page=4`（Fig. 2）、`#page=6`（Table 1）。

单纯采用饱和亚甲基桥得到 AcB2，可以使发射蓝移、谱带收窄，但 ΔE_ST 从 0.17 增至 0.19 eV，\(k_{\mathrm{RISC}}\) 进一步变慢至 \(5.6\times10^4\ \mathrm{s^{-1}}\)。这表明几何平面化本身不足以促进三重态回收。

出处：Wiki `chen-2026-cob2`；原文 `chen-2026-cob2.pdf#page=6`。

# 二、羰基化后的 ΔE_ST、辐射速率与高阶三重态通道

## 2.1 单硼与多硼体系的动力学反转

| 分子 | ΔE_ST（eV） | \(k_r\)（10⁷ s⁻¹） | \(k_{\rm RISC}\)（s⁻¹） | 延迟寿命（μs） | PLQY |
|---|---:|---:|---:|---:|---:|
| BCz-BN | 0.16 | 10.2 | 1.4×10⁴ | 100.4 | 91% |
| CO-BCzBN | 0.22 | 23.5 | 1.6×10⁴ | 65.9 | 97% |
| t-DABNA | 0.18 | 6.0 | 2.1×10⁴ | 93.7 | 88% |
| CO-DABNA | 0.22 | 24.6 | 3.9×10⁴ | 31.2 | 93% |
| v-DABNAMe | 0.026 | 16.1 | 2.3×10⁵ | 5.4 | 92% |
| CO-v-DABNAMe | 0.014 | 6.7 | 5.2×10⁵ | 4.5 | 98% |
| CO-v-DABNAPh | 0.015 | 6.1 | 5.8×10⁵ | 4.7 | 99% |
| COB2 | 0.10 | 4.0 | 1.7×10⁶ | 0.8 | 97% |

**测量口径：**

- 前七种分子的速率、寿命及 PLQY 均来自 298 K、氮气气氛、1 wt% PhCzBCz 掺杂膜。
- ΔE_ST 根据低温荧光和磷光谱确定。v-DABNA 系列明确使用 77 K 光谱起始能量。
- COB2 的速率来自适配器件主体内的瞬态 PL 分析，ΔE_ST 采用 77 K 甲苯荧光与磷光峰值计算，因此与起始能量法存在口径差异。
- 表中动力学速率由 PLQY 和瞬态衰减参数推导。

出处：Wiki `zheng-2025-co-bczbn-dabna`、`zheng-2026-carbonyl-v-dabna`、`chen-2026-cob2`；原文 `zheng-2025-co-bczbn-dabna.pdf#page=6`（Table 1）、`zheng-2026-carbonyl-v-dabna.pdf#page=6`（Table 1）、`chen-2026-cob2.pdf#page=6`（Table 1 及正文）。

这组数据说明，单硼羰基化主要提高单重态辐射效率，而多硼羰基化主要改善三重态回收：

- CO-BCzBN 的 \(k_r\) 为母体的 2.30 倍，CO-DABNA 为母体的 4.10 倍，但 ΔE_ST 分别增大 60 和 40 meV。
- 两种 CO-v-DABNA 分子的 \(k_r\) 反而降至母体的约 42% 和 38%，然而 ΔE_ST 减小至 14–15 meV，\(k_{\rm RISC}\) 提高约 2.3–2.5 倍。
- COB2 的 \(k_{\rm RISC}\) 达到亚甲基对照 AcB2 的约 30.4 倍。

## 2.2 羰基引入的 n→π* 态及 T₂/T₃ 自旋轨道耦合

羰基氧的非键合电子轨道能够引入 \(n\rightarrow\pi^*\) 激发成分，增大不同性质单重态和三重态之间的自旋轨道耦合（SOC）。

### 单硼：t-DABNA → CO-DABNA

| 计算 SOC（cm⁻¹） | t-DABNA | CO-DABNA |
|---|---:|---:|
| S₁–T₁ | 0.04 | 0.22 |
| S₁–T₂ | 0.37 | 0.60 |
| S₁–T₃ | 0.29 | 0.58 |

虽然 SOC 明显增强，但增大的 ΔE_ST 限制了实际 RISC 的提升，最终 \(k_{\rm RISC}\) 仍只有 \(3.9\times10^4\ \mathrm{s^{-1}}\)。

出处：Wiki `zheng-2025-co-bczbn-dabna`；原文 `zheng-2025-co-bczbn-dabna.pdf#page=4`、`#page=6`。

### 多硼：v-DABNA 的高阶三重态通道

v-DABNAMe 的 S₁–T₃ SOC 为 0.134 cm⁻¹，羰基化后提高至 0.456–0.552 cm⁻¹。羰基同时降低 ΔE_ST，使高阶三重态参与的 RISC 更具可行性。

出处：Wiki `carbonyl-shift-reversal`、`zheng-2026-carbonyl-v-dabna`；原文 `zheng-2026-carbonyl-v-dabna.pdf#page=5`、`#page=6`。

### COB2：近简并 T₂ 通道主导 RISC

COB2 的高等级 STEOM-DLPNO-CCSD 理论计算揭示了更显著的机制变化。

| 计算参数 | 数值 |
|---|---:|
| S₁ 能量 | 2.93 eV |
| T₂ 能量 | 2.92 eV |
| S₁–T₂ 能隙 | 0.01 eV |
| S₁–T₁ SOC | 0.07 cm⁻¹ |
| S₁–T₂ SOC | 0.80 cm⁻¹ |
| AcB2 的 S₁–T₂ SOC | 0.14 cm⁻¹ |
| T₁→S₁ 计算 RISC 速率 | 3×10⁴ s⁻¹ |
| T₂→S₁ 计算 RISC 速率 | 2×10⁷ s⁻¹ |
| Boltzmann 加权计算 \(k_{\rm RISC}\) | 2×10⁶ s⁻¹ |
| 薄膜动力学推导 \(k_{\rm RISC}\) | 1.7×10⁶ s⁻¹ |

Marcus 理论计算表明，T₂ 通道的速率约为 T₁ 通道的 667 倍。接近简并的 S₁/T₂ 能级与较大的 SOC 共同使 T₂ 辅助自旋翻转成为有效的三重态回收途径。

出处：Wiki `chen-2026-cob2`；原文 `chen-2026-cob2.pdf#page=4`（Fig. 2）、`#page=5`、`#page=6`（理论与瞬态 PL）。

---

# 三、为什么单硼体系依赖敏化，而多硼体系能够直接发光？

## 3.1 单硼羰基分子的直接 OLED 与超荧光器件

| 发光体 | 器件方式 | EL 峰/FWHM（nm） | EQE 峰值/100/1000 cd·m⁻² |
|---|---|---:|---:|
| CO-BCzBN | 直接 | 466/23 | 35.1%/18.0%/7.0% |
| CO-BCzBN | 4TCzBN 敏化 | 465/27 | 37.9%/35.0%/26.7% |
| CO-DABNA | 直接 | 449/21 | 8.3%/2.0%/未报告 |
| CO-DABNA | 3Cz2BN 敏化 | 449/22 | 22.8%/14.5%/9.3% |

敏化发光层配方分别为：

- 1 wt% CO-BCzBN + 35 wt% 4TCzBN，主体 PhCzBCz。
- 3 wt% CO-DABNA + 15 wt% 3Cz2BN，主体 PhCzBCz。

敏化剂 4TCzBN 的延迟寿命为 3.9 μs，\(k_{\rm RISC}=7.4\times10^4\ \mathrm{s^{-1}}\)；3Cz2BN 分别为 6.2 μs 和 \(7.4\times10^5\ \mathrm{s^{-1}}\)。

CO-BCzBN 直接器件在 1,000 cd/m² 的相对效率滚降达到 80.1%，加入敏化剂后降至 29.6%。

出处：Wiki `zheng-2025-co-bczbn-dabna`、`carbonyl-shift-reversal`；原文 `zheng-2025-co-bczbn-dabna.pdf#page=7`（Table 2、Fig. 4）。

单硼羰基分子的高 \(k_r\) 可以迅速消耗已经形成的 S₁ 激子，但长达 31–66 μs 的延迟寿命意味着三重态仍容易在高电流密度下积累，促进三重态–三重态湮灭（TTA）和三重态–极化子湮灭（TPA）。敏化剂负责更高效地回收三重态，再经 Förster 能量转移激发窄带末端发光体。

CO-DABNA 直接器件还有相对较高的 4.5 V 开启电压，其器件性能亦受电荷注入、PLQY 和跃迁偶极取向影响。

## 3.2 多硼羰基分子的无敏化二元 OLED

v-DABNA 系列采用 DMIC-TRZ 主体、1 wt% 发光体的二元发光层。

| 发光体 | EL 峰/FWHM（nm） | EQE 最大值 | EQE₁₀₀₀ | 相对滚降 |
|---|---:|---:|---:|---:|
| v-DABNAMe | 476/25 | 27.0% | 21.6% | 20.0% |
| CO-v-DABNAMe | 516/26 | 35.3% | 34.1% | 3.4% |
| CO-v-DABNAPh | 520/26 | 36.2% | 34.8% | 3.9% |

其中滚降定义为：

\[
\mathrm{Roll\!-\!off}_{1000}
=\frac{\mathrm{EQE}_{\max}-\mathrm{EQE}_{1000}}
{\mathrm{EQE}_{\max}}\times100\%.
\]

羰基化除了加快分子自身 RISC，还提高主体至客体的计算 Förster 能量转移效率，从 61.6% 提升至 67.4% 和 68.1%。这两种动力学改善均有助于减少激子积累。

另行制备的寿命测试器件在初始亮度 1,000 cd/m² 下，LT50 分别为 19、80 和 94 h。该寿命组采用独立器件构型，其 EQE 数值与上表最佳效率器件存在差别。

出处：Wiki `zheng-2026-carbonyl-v-dabna`；原文 `zheng-2026-carbonyl-v-dabna.pdf#page=9`（Table 2、寿命与 FRET 讨论）。

### 双硼 B2 系列的直接器件对照

| 发光体 | EL 峰/FWHM（nm） | EQE 最大值 | EQE₁₀₀₀ |
|---|---:|---:|---:|
| B2 | 464/39 | 11.2% | 3.5% |
| AcB2 | 454/29 | 10.1% | 2.7% |
| COB2 | 532/47 | 37.3% | 27.6% |

COB2 在 SF3-TRZ 主体中以 3 wt% 掺杂构建无敏化直接器件，相对滚降约为 26%。亚甲基刚化的 AcB2 虽具有 29 nm 深蓝窄带，但器件效率反而略低于 B2。

COB2 另有敏化结构的寿命测试，初始亮度 1,000 cd/m² 时 LT95 约 214 h。该寿命属于敏化器件，寿命终点是亮度下降至初始值的 95%。

出处：Wiki `chen-2026-cob2`、`carbonyl-shift-reversal`；原文 `chen-2026-cob2.pdf#page=8`（Table 2 及寿命正文）。

---

# 四、多硼羰基化的波长带宽、能量带宽和溶剂致变色

## 4.1 nm 带宽增大时，eV 带宽仍可能减小

光子能量与波长呈反比：

\[
E=\frac{hc}{\lambda}.
\]

在窄带近似下：

\[
\Delta E\approx\frac{1239.84}{\lambda_{\max}^{2}}\Delta\lambda,
\]

其中波长及波长带宽采用 nm，能量带宽采用 eV。相同能量宽度在长波区域对应更大的波长宽度。

B2 系列的原文同时报告了两种单位：

| 分子 | PL 峰（nm） | PL FWHM（nm） | PL FWHM（eV） | EL FWHM（nm/eV） |
|---|---:|---:|---:|---:|
| B2 | 455 | 31 | 0.18 | 39/0.23 |
| AcB2 | 444 | 22 | 0.13 | 29/0.19 |
| COB2 | 507 | 35 | 0.16 | 47/0.19 |

从 B2 到 COB2，波长带宽增加 4 nm，但能量带宽减少 0.02 eV。EL 中也出现类似现象。

出处：Wiki `chen-2026-cob2`、`carbonyl-lock-green`；原文 `chen-2026-cob2.pdf#page=6`（Table 1）、`#page=8`（Table 2）。

v-DABNA 系列则可依据上述近似式估算：

| 分子 | PL FWHM（nm） | 估算能量宽度（eV） |
|---|---:|---:|
| v-DABNAMe | 15 | 0.085 |
| CO-v-DABNAMe | 21 | 0.103 |
| CO-v-DABNAPh | 21 | 0.101 |

这里能量带宽也略有增加，但相对展宽明显小于以 nm 为单位的 40% 增幅。上述 eV 值为依据原文峰位和 FWHM 作出的近似换算，完整能量谱归一化及光谱密度 Jacobian 校正后的 FWHM 当前通道未记载该项。

出处：Wiki `zheng-2026-carbonyl-v-dabna`；原文 `zheng-2026-carbonyl-v-dabna.pdf#page=6`（Table 1），能量带宽为本回答计算值。

## 4.2 溶剂致变色揭示不同程度的长程电荷转移

COB2 从正己烷到高极性的 DMF 中，发射峰由 481 nm 移至 570 nm，产生高达 89 nm 的正溶剂致变色。这说明羰基电子受体参与激发态的程度较高，产生了适度长程电荷转移（LRCT）成分。

相比之下，CO-v-DABNAMe、CO-v-DABNAPh 在不同极性溶剂中仅表现出较弱的峰位变化，仍然保持短程电荷转移（SRCT）主导的发光性质。

出处：Wiki `chen-2026-cob2`、`zheng-2026-carbonyl-v-dabna`；原文 `chen-2026-cob2.pdf#page=6`、`zheng-2026-carbonyl-v-dabna.pdf#page=6`。

所以羰基化后的谱宽应结合波长、能量尺度、重组能和溶剂敏感性共同判断。COB2 与 CO-v-DABNA 即使同样向绿光移动，其发光态 CT 程度仍有明显区别。

# 五、硼氧核与硼氮核的谱宽及动力学分叉

## 5.1 相同强给体 SAC 下的控制变量实验

Yang 等分别将完全相同的螺环吖啶（SAC）强给体连接至 BO 和 BN 核，形成 BO-SAC 和 BN-SAC。

| 光物理参数 | BO-SAC | BN-SAC |
|---|---:|---:|
| 吸收峰（nm） | 377 | 464 |
| 室温甲苯 PL 峰（nm） | 478 | 478 |
| FWHM（nm） | 53 | 20 |
| ΔE_ST（eV） | 0.58 | 0.08 |
| PLQY | 59% | 68% |
| 瞬时寿命（ns） | 2.87 | 2.52 |
| 延迟寿命（μs） | 2.03 | 1.02 |
| \(k_r\)（10⁷ s⁻¹） | 0.80 | 1.36 |
| \(k_{\rm RISC}\)（10⁷ s⁻¹） | 0.18 | 1.96 |

两者的发射峰完全相同，但：

- BO-SAC 的 FWHM 为 BN-SAC 的 2.65 倍。
- BO-SAC 的 ΔE_ST 为 BN-SAC 的 7.25 倍。
- BN-SAC 的推导 RISC 速率为 BO-SAC 的约 10.9 倍。

ΔE_ST 根据 77 K 荧光与磷光谱起始位置估算，速率由 PLQY 和瞬态 PL 参数计算。该研究属于未经同行评议的预印本，未提供 OLED 器件实验。

出处：Wiki `yang-preprint-bo-bn-sac-core`、`obn-obo-acylation-packing-blue`；原文 `yang-preprint-bo-bn-sac-core.pdf#page=33`（补充 Table 1）。

### 分叉的电子结构原因

氧桥和芳胺氮桥对核心 π 共轭结构及外围给体之间的电子耦合作用不同。更换为 BO 核后，外围 SAC 强给体参与长程 CT 的程度增加，发光态更容易受构象变化和溶剂极化影响。BN-SAC 则在相同发射能量下保持更明显的核心短程共振特征，从而得到更窄的发射谱和更小的 ΔE_ST。

吸收峰 377 nm 与 464 nm 的巨大差异也表明，两种分子虽然最终发出相同波长的光，却具有不同的激发与弛豫过程。

BO-SAC 较大的 ΔE_ST 与其论文推导的绝对 RISC 速率之间存在需要进一步动力学验证之处，因此这些速率宜按原作者计算口径引用。

---

## 5.2 固态掺杂及器件中的氧桥展宽

Jin 等研究的不对称氧硼氮延伸体系 ODBN，在稀甲苯中可以实现紫蓝窄带 PL，但固态器件出现明显展宽。

| 发光体 | 直接 EL 峰（nm） | EL FWHM（nm） | 峰值 EQE |
|---|---:|---:|---:|
| OBN | 437 | 44 | 15.7% |
| NBN | 452 | 40 | 23.02% |
| ODBN | 446 | 54 | 24.15% |

ODBN 的稀甲苯 PL 为 429 nm、FWHM 26 nm，在 DBFDPO 中以 10 wt% 掺杂制作直接器件后，EL 移至 446 nm，FWHM 扩大至 54 nm，为溶液 PL 带宽的 2.08 倍。

ODBN 计算的 S₁–T₂ SOC 达到 0.78 cm⁻¹，帮助提升三重态利用效率，但固态电荷转移态、主体极化和局部环境分布仍可能造成较大的谱宽。

出处：Wiki `jin-2023-odbn`、`obn-obo-acylation-packing-blue`；原文 `jin-2023-odbn.pdf#page=3`（Table 1）、`#page=4`、`#page=5`（器件正文）。

需要区分两种倍数关系。BO-SAC/BN-SAC 是不同核心在相同发射峰下的 2.65 倍谱宽分叉，而 ODBN 是从溶液到固态器件的 2.08 倍展宽。同一固态器件研究中，OBN、ODBN 与 NBN 的谱宽倍率分别为 1.10 和 1.35。

# 六、实现严格小于 30 nm 深蓝 EL 的拓扑设计条件

综合上述配对实验，关键是保持发光 S₁ 态的短程交替共振拓扑，抑制独立外围强给体产生的低能 LRCT 态，同时允许高阶三重态具有不同的轨道性质以增强 SOC 和 RISC。

以下两类策略已有明确器件数据支持。

## 6.1 策略一：区域选择性羰基并环，保持原有硼氮共振骨架

Matsumuro 等通过后期区域选择性酰化与分子内交叉偶联，得到羰基并环发光体 p-tBu-DABNA-CO-TBP。

| 计算 S₁–T₁ SOC | 数值（cm⁻¹） |
|---|---:|
| p-tBu-DABNA | 0.046 |
| p-tBu-DABNA-CO | 0.367 |
| p-tBu-DABNA-CO-TBP | 0.434 |

最终产物 SOC 约为原母体的 9.43 倍，同时具有以下性能：

| 参数 | p-tBu-DABNA-CO-TBP |
|---|---:|
| 1 wt% PhCzBCz 膜 PL 峰 | 454 nm |
| PL FWHM | 22 nm |
| ΔE_ST | 0.235 eV |
| 延迟寿命 | 37.6 μs |
| \(k_{\rm ISC}\) | 5.33×10⁷ s⁻¹ |
| \(k_{\rm RISC}\) | 3.08×10⁴ s⁻¹ |

采用 PPF 主体及 m4TCzPhBN 敏化剂的超荧光 OLED 实现：

- EL 峰值 451 nm，FWHM 29 nm。
- CIE 坐标 (0.144, 0.083)。
- 最大 EQE 27.9%。
- 100 和 1,000 cd/m² 下的 EQE 分别为 19.6% 和 11.6%。

这一策略保持原有 MR 骨架的窄带发光特征，通过区域选择性羰基化增强 SOC，再利用外部敏化提高器件三重态利用效率。

出处：Wiki `matsumuro-2026-acylation`、`obn-obo-acylation-packing-blue`；原文 `matsumuro-2026-acylation.pdf#page=6`（Fig. 8）、`#page=7`。

## 6.2 策略二：硼氮发光核心与硼氧辅助共振单元的桥连协同

He 等将 BNCz 或 BNA 核心与 BOCz 单元桥连，获得 BNCz-BOCz 和 BNA-BOCz。

该设计保留以 BNCz 或 BNA 为主的 S₁ 短程共振发光态，同时让 BOCz 参与高阶激发态，形成多个 RISC 通道。

### 激发态计算与光物理对照

| 参数 | BNCz-BOCz | BNA-BOCz |
|---|---:|---:|
| 甲苯 PL 峰（nm） | 473 | 449 |
| PL FWHM（nm） | 21 | 18 |
| 振子强度 \(f\) | 0.4584 | 0.2762 |
| 77 K 光谱 ΔE_ST（eV） | 0.10 | 0.11 |
| 计算 S₁–T₁ SOC（cm⁻¹） | 0.030 | 0.046 |
| 计算 S₁–T₂ SOC（cm⁻¹） | 0.173 | 0.032 |
| 计算 S₁–T₃ SOC（cm⁻¹） | 0.105 | 0.340 |

BNCz-BOCz 的计算 S₁–T₂ 能隙为 0.0646 eV，BNA-BOCz 的计算 S₁–T₃ 能隙为 0.0453 eV。接近 S₁ 的高阶三重态增强了 T₁→Tₙ→S₁ 的多路径自旋翻转能力。

出处：Wiki `he-2026-bridged-bocz`；原文 `he-2026-bridged-bocz.pdf#page=3`、`#page=4`（Figs. 2–3）。

### 器件性能

| 分子 | 器件类型 | EL 峰（nm） | FWHM（nm） | 峰值 EQE | CIE (x,y) |
|---|---|---:|---:|---:|---|---|
| BNCz-BOCz | 直接 | 478 | 23 | 40.2% | (0.10, 0.21) |
| BNCz-BOCz | HF | 482 | 27 | 42.6% | (0.10, 0.29) |
| BNA-BOCz | 直接 | 455 | 23 | 36.9% | (0.15, 0.08) |
| BNA-BOCz | HF | 454 | 27 | 40.7% | (0.14, 0.08) |

其中 BNA-BOCz 是符合题目所述严格深蓝和小于 30 nm 带宽条件的代表。直接器件已经达到 36.9% EQE，并在 455 nm 保持 23 nm 的窄带 EL。

出处：Wiki `he-2026-bridged-bocz`、`obn-obo-acylation-packing-blue`；原文 `he-2026-bridged-bocz.pdf#page=8`（Table 2、Fig. 6）。

# 七、综合结论：可用于分子设计的结构准则

| 结构调控目标 | 应满足的电子及几何条件 | 实验代表 |
|---|---|---|
| 羰基化实现蓝移 | 羰基优先削弱 HOMO 区域的芳胺给电子共轭，使有效光学带隙增大 | CO-BCzBN、CO-DABNA |
| 羰基化促进快速 RISC | 降低 ΔE_ST，并引入性质不同、接近 S₁ 的高位三重态 | CO-v-DABNAMe、COB2 |
| 保持窄带 | 限制激发态几何弛豫，保持交替共振电子分布，控制长程 CT 成分 | CO-DABNA、AcB2 |
| 氧桥深蓝高效率 | 保留 BN 发光核心，使 BO 单元参与协同共振及高阶激发态 | BNA-BOCz |
| 羰基深蓝高效率 | 在适当位点区域选择性酰化并环，必要时结合快速 TADF 敏化剂 | p-tBu-DABNA-CO-TBP |

**最重要的结构准则是同时优化低能发光态的局域短程共振和高阶三重态的自旋翻转通道。**

仅优化几何刚性可以得到 AcB2 的深蓝窄带，但无法改善三重态回收。仅增强受体性质又可能造成 COB2 的明显红移和溶剂致变色，或 BO-SAC 的长程 CT 展宽。正确的共振拓扑组合能够让 S₁ 保持窄带、高振子强度的短程电荷转移性质，同时通过具有适当能级和轨道性质的 T₂/T₃ 态实现快速 RISC。

---

**取证边界：** 本回答依照 Arm C 协议使用 Wiki 专题页及对应原始 PDF 电子页进行回查。单硼母体独立 HOMO/LUMO 数值、部分高阶 SOC 分项以及完整能量归一化光谱参数未从本次回查页中取得，相关数值未作猜测。