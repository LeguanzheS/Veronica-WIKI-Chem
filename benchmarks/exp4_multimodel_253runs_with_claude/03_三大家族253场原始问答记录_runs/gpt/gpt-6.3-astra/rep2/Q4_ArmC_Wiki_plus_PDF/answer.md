# 含硼 MR-TADF 中羰基锁定与氧桥替换的光谱反转机制

## 一、核心结论

跨文献配对实验表明，**骨架刚性化、前线轨道重分布和激发态自旋转换是三个需要分别考察的设计变量**。羰基桥和氧桥都可能同时改变这三个变量，但改变方向取决于接入位置、母核拓扑及外围给体。

- **单硼羰基化**主要削弱芳胺的给电子贡献，抑制结构弛豫，使光学带隙增大、发射蓝移、辐射速率提高，但 ΔE_ST 增大，三重态回收仍然缓慢。
- **多硼羰基化**能够显著稳定 LUMO，缩小光学带隙，引起红移，并通过高阶三重态参与加速 RISC，从而支持高效率直接器件。
- **氧桥替换氮桥**虽然可以削弱给电子能力，却可能与外围强给体形成长程电荷转移（LRCT）激发态，导致明显展宽。要实现深蓝且 EL FWHM <30 nm，需要保持刚性、局域化的短程电荷转移（SRCT）多重共振拓扑，并控制固态极化和分子间相互作用。

**Wiki 总索引**：`mr-synthesis-atlas`、`carbonyl-shift-reversal`、`carbonyl-lock-green`、`obn-obo-acylation-packing-blue`。以下按各论文原始 PDF 电子页和表格分别核实。

---

# 二、羰基并环为何在单硼和多硼母核上产生相反色移？

## 2.1 六组配对实验直接展示色移反转

以下均为稀甲苯约 \(1\times10^{-5}\) M、298 K 的光致发光数据。ΔE_ST 的提取口径另列于表后。

| 母核及修饰方式 | PL峰/nm | FWHM/nm | 峰位变化 | ΔE_ST/eV |
|---|---:|---:|---:|---:|
| BCz-BN → CO-BCzBN | 482 → 462 | 22 → 16 | **−20 nm** | 0.16 → 0.22 |
| t-DABNA → CO-DABNA | 460 → 445 | 23 → 18 | **−15 nm** | 0.18 → 0.22 |
| v-DABNAMe → CO-v-DABNAMe | 468 → 503 | 15 → 21 | **+35 nm** | 0.026 → 0.014 |
| v-DABNAMe → CO-v-DABNAPh | 468 → 508 | 15 → 21 | **+40 nm** | 0.026 → 0.015 |
| B2 → AcB2，饱和亚甲基桥 | 455 → 444 | 31 → 22 | **−11 nm** | 0.17 → 0.19 |
| B2 → COB2，羰基桥 | 455 → 507 | 31 → 35 | **+52 nm** | 0.17 → 0.10 |

**出处**

- Wiki `carbonyl-shift-reversal` [^1]、`zheng-2025-co-bczbn-dabna`；PDF `zheng-2025-co-bczbn-dabna.pdf#page=5–6`，Table 1。
- Wiki `carbonyl-shift-reversal` [^2]、`zheng-2026-carbonyl-v-dabna`；PDF `zheng-2026-carbonyl-v-dabna.pdf#page=6`，Table 1。
- Wiki `carbonyl-shift-reversal` [^3]、`chen-2026-cob2`；PDF `chen-2026-cob2.pdf#page=5–6`，Figure 3、Table 1。

需要特别区分，单硼论文正文及 v-DABNA 论文采用 **77 K 荧光与磷光起始边**估算能隙，而 B2 论文 Table 1 明确采用 **77 K 荧光和磷光峰值**。三篇论文内部的变化方向具有明确可比性，跨论文绝对值不能忽略提取方法差异。

## 2.2 单硼体系：削弱氮供电子贡献，扩大带隙并抑制振动

### （1）前线轨道和带隙

Zheng 等在 BCz-BN 与 t-DABNA 上引入羰基锁后，形成具有局域化特征的 N–π–C＝O 电子结构，降低氮原子的给电子贡献，削弱激发态 CT 成分。

| 参数 | BCz-BN → CO-BCzBN | t-DABNA → CO-DABNA |
|---|---:|---:|
| 光学带隙/eV | 2.58 → 2.63 | 2.64 → 2.73 |
| 带隙增量/eV | +0.05 | +0.09 |
| 羰基产物 HOMO/eV | −5.35 | −5.43 |
| 羰基产物 LUMO/eV | −2.72 | −2.70 |
| 计算 S₁ 态前线轨道能量差/eV | 3.22 → 3.30 | 3.40 → 3.43 |
| 计算振子强度 \(f\) | 0.4042 → 0.3334 | 0.2295 → 0.2613 |

HOMO 来自循环伏安测量，LUMO 由 HOMO 与光学带隙推算。原文正文给出了两种母体的带隙及羰基化产物的绝对能级，但两种母体各自完整的实验 HOMO/LUMO 配对绝对值，**当前通道未记载该项**，因此不能凭带隙变化反推出各轨道单独移动多少。

**出处**：Wiki `zheng-2025-co-bczbn-dabna`；PDF `zheng-2025-co-bczbn-dabna.pdf#page=3–4`，Figure 1f–i 及电子结构计算正文。

### （2）刚性化为何能够收窄谱带

BCz-BN 的晶体结构中，一组关键扭转角由 **49.56° 降至 1.03°**，另一组由 **31.19° 降至 21.13°**。

振动分析进一步表明：

- BCz-BN 约 57.25 cm⁻¹ 的低频剪切振动贡献为 0.0059 eV，CO-BCzBN 对应低频弯曲模式约 58.80 cm⁻¹，其贡献降为 0.0023 eV。
- t-DABNA 中 1640.43 cm⁻¹ 的中心环伸缩振动贡献为 0.0183 eV，羰基化后主要对应的 1663.65 cm⁻¹ 局域伸缩振动贡献降至 0.0016 eV。

由此可以解释两组分子 FWHM 分别收窄 6 nm 和 5 nm。羰基锁同时改变了电子结构和激发态振动弛豫，两项效应在这里共同指向蓝移窄带。

**出处**：Wiki `zheng-2025-co-bczbn-dabna`；PDF `zheng-2025-co-bczbn-dabna.pdf#page=3–5`，Figure 1、振动与重组能分析。

---

## 2.3 多硼体系：LUMO 优先稳定，压过几何平面化的蓝移贡献

### （1）v-DABNAMe 系列

该体系能够直接量化羰基对 HOMO、LUMO 的不对称稳定作用。

| 分子 | HOMO/eV | LUMO/eV | 光学带隙/eV | 相对母体 HOMO 变化/eV | 相对母体 LUMO 变化/eV |
|---|---:|---:|---:|---:|---:|
| v-DABNAMe | −5.07 | −2.44 | 2.63 | — | — |
| CO-v-DABNAMe | −5.40 | −2.97 | 2.43 | −0.33 | **−0.53** |
| CO-v-DABNAPh | −5.44 | −3.03 | 2.41 | −0.37 | **−0.59** |

两种羰基产物的 LUMO 分别比 HOMO 多稳定 **0.20 和 0.22 eV**，光学带隙随之缩小，最终得到 35 和 40 nm 的红移。

这里的 HOMO 来自氧化电位，LUMO 由吸收起始边所得光学带隙计算。论文另列的 DFT 轨道绝对值属于不同计算口径，不应与上述实验估算值混算。

**出处**：Wiki `carbonyl-shift-reversal` [^7]、`zheng-2026-carbonyl-v-dabna`；PDF `zheng-2026-carbonyl-v-dabna.pdf#page=3–4`，Figure 1 及 CV 正文。

### （2）B2 → AcB2 → COB2 提供了更严格的几何对照

Chen 等先用非共轭的饱和亚甲基桥锁定 B2 得到 AcB2，再以 DDQ 在室温氧化苄位亚甲基得到 COB2，从而在相近的平面化骨架上进一步分离羰基电子效应。

| 参数 | B2 | AcB2 | COB2 |
|---|---:|---:|---:|
| 桥连形式 | 未锁定 | –CH₂– | –C(＝O)– |
| 吸收峰/nm | 433 | 425 | 482 |
| PL峰/nm | 455 | 444 | 507 |
| FWHM/nm | 31 | 22 | 35 |
| FWHM/eV | 0.18 | 0.13 | 0.16 |
| S₁/eV | 2.73 | 2.79 | 2.45 |
| T₁/eV | 2.56 | 2.60 | 2.35 |
| ΔE_ST/eV | 0.17 | 0.19 | 0.10 |
| 光学带隙/eV | 2.73 | 2.79 | 2.44 |
| HOMO/eV | −5.09 | −5.04 | −5.35 |
| LUMO/eV | −2.36 | −2.25 | −2.91 |

这里存在两层重要对照。

**第一层，B2 → AcB2 的纯几何锁定。** B2 外围两个苯环的计算二面角约为 56°。引入亚甲基桥后，骨架平面化并抑制原先 71.4、109.2 cm⁻¹ 的扭曲和剪切振动。光学带隙增加 0.06 eV，发射蓝移 11 nm，FWHM 收窄 9 nm，但 ΔE_ST 反而增加 0.02 eV。

**第二层，AcB2 → COB2 的电子结构改变。** HOMO 降低 0.31 eV，LUMO 降低 **0.66 eV**，光学带隙缩小 0.35 eV，发射由 444 nm 红移至 507 nm。相对于最初 B2，COB2 的 HOMO、LUMO 分别降低 0.26 和 0.55 eV。

理论计算也给出一致方向，AcB2 → COB2 的计算 LUMO 从 −0.21 降至 −0.85 eV，下降 0.64 eV。计算 ΔE_ST 则按 B2、AcB2、COB2 顺序为 0.20、0.23、0.06 eV。

**出处**：Wiki `chen-2026-cob2`、`carbonyl-shift-reversal` [^3]；PDF `chen-2026-cob2.pdf#page=3–4`，Figure 2；`chen-2026-cob2.pdf#page=6–7`，Table 1 及能级测量正文。

**由此可见，决定色移方向的核心是羰基接入后对前线轨道能量的差分影响。** 单硼与多硼是这些配对体系的重要结构背景，不能进一步简化成仅按硼原子数预测色移的普适规则。

---

# 三、辐射速率、RISC 与直接器件滚降为何同时反转？

## 3.1 薄膜动力学的原表定量比较

以下前七行均为 **1 wt% 发光体掺杂 PhCzBCz 薄膜、298 K、氮气环境**，因此尤其适合比较单硼与 v-DABNA 系列的动力学趋势。COB2 行另为 3 wt% SF3-TRZ 室温薄膜。

| 分子 | PLQY/% | τ_p/ns | τ_d/μs | \(k_r\)/s⁻¹ | \(k_{\rm RISC}\)/s⁻¹ |
|---|---:|---:|---:|---:|---:|
| BCz-BN | 91 | 6.8 | 100.4 | 1.02×10⁸ | 1.4×10⁴ |
| CO-BCzBN | 97 | 4.0 | 65.9 | **2.35×10⁸** | 1.6×10⁴ |
| t-DABNA | 88 | 7.5 | 93.7 | 6.0×10⁷ | 2.1×10⁴ |
| CO-DABNA | 93 | 3.1 | 31.2 | **2.46×10⁸** | 3.9×10⁴ |
| v-DABNAMe | 92 | 4.6 | 5.4 | 1.61×10⁸ | 2.3×10⁵ |
| CO-v-DABNAMe | 98 | 6.3 | 4.5 | 6.7×10⁷ | **5.2×10⁵** |
| CO-v-DABNAPh | 99 | 6.0 | 4.7 | 6.1×10⁷ | **5.8×10⁵** |
| COB2 | 97 | 17.9 | 0.8 | 4.0×10⁷ | **1.7×10⁶** |

**出处**

- Wiki `zheng-2025-co-bczbn-dabna`；PDF `zheng-2025-co-bczbn-dabna.pdf#page=6`，Table 1。
- Wiki `zheng-2026-carbonyl-v-dabna`；PDF `zheng-2026-carbonyl-v-dabna.pdf#page=6`，Table 1。
- Wiki `chen-2026-cob2`；PDF `chen-2026-cob2.pdf#page=5`，Figure 3C 原图及 `#page=6` 动力学正文。

这里需要注意两篇 Zheng 论文的表头倍率不同。单硼 Table 1 的 \(k_{\rm RISC}\) 单位为 **10⁴ s⁻¹**，多硼 Table 1 为 **10⁵ s⁻¹**。忽略这一差异会错误判断三重态回收能力。

### 单硼表现为快速单重态辐射、缓慢三重态回收

- CO-BCzBN 的 \(k_r\) 提高约 2.30 倍，但 \(k_{\rm RISC}\) 仅提高约 14%。
- CO-DABNA 的 \(k_r\) 提高约 4.10 倍，但 \(k_{\rm RISC}\) 仍只有 3.9×10⁴ s⁻¹。
- 两种羰基产物的 ΔE_ST 均达到 0.22 eV，延迟寿命仍长达 65.9 和 31.2 μs。

因此，即使 PLQY 已达 93%–97%，电激发条件下产生的大量三重态仍容易积累，造成三重态–三重态湮灭及三重态–极化子淬灭等高亮度损失。

### 多硼表现为辐射速率下降、三重态回收加快

v-DABNA 羰基化后，\(k_r\) 约降至母体的 38%–42%，但 \(k_{\rm RISC}\) 提升至母体的约 2.26–2.52 倍。

与此同时，原表中的非辐射速率 \(k_{nr}\) 从 14.0×10⁶ 降为 1.4×10⁶ 和 0.6×10⁶ s⁻¹，\(k_{\rm ISC}\) 从 4.3×10⁷ 增至 9.0×10⁷ 和 10.5×10⁷ s⁻¹，仍然能够维持 98%–99% 的高 PLQY。

**出处**：Wiki `carbonyl-shift-reversal`、`zheng-2026-carbonyl-v-dabna`；PDF `zheng-2026-carbonyl-v-dabna.pdf#page=6`，Table 1。

---

## 3.2 高阶三重态 SOC 通道才是区分回收能力的重要变量

### （1）单硼：SOC 增强仍受较大 ΔE_ST 制约

| 分子 | S₁–T₁ SOC/cm⁻¹ | S₁–T₂ SOC/cm⁻¹ | S₁–T₃ SOC/cm⁻¹ |
|---|---:|---:|---:|
| t-DABNA | 0.04 | 0.37 | 0.29 |
| CO-DABNA | 0.22 | 0.60 | 0.58 |

羰基氧的 n 轨道引入额外 n→π* 成分，确实显著增强 SOC。然而 ΔE_ST 同时由 0.18 增至 0.22 eV，使热激活回收仍受到限制。这解释了为何 SOC 增强与最终 \(k_{\rm RISC}\) 增幅并不成正比。

**出处**：Wiki `zheng-2025-co-bczbn-dabna`；PDF `zheng-2025-co-bczbn-dabna.pdf#page=4`，SOC 计算正文。

### （2）CO-v-DABNA：小能隙结合 S₁–T₃ 通道增强

| 分子 | S₁–T₁/cm⁻¹ | S₁–T₂/cm⁻¹ | S₁–T₃/cm⁻¹ |
|---|---:|---:|---:|
| v-DABNAMe | 0.028 | 0.071 | 0.134 |
| CO-v-DABNAMe | 0.059 | 0.098 | **0.456** |
| CO-v-DABNAPh | 0.028 | 0.117 | **0.552** |

S₁–T₃ 耦合分别提高约 **3.40 和 4.12 倍**，同时实验 ΔE_ST 降至 14 和 15 meV。

尤其值得注意的是，CO-v-DABNAPh 的 S₁–T₁ SOC 与母体同为 0.028 cm⁻¹，但 \(k_{\rm RISC}\) 仍由 2.3×10⁵ 增至 5.8×10⁵ s⁻¹。这直接说明只比较最低 S₁–T₁ SOC 会遗漏高阶态参与的贡献。

**出处**：Wiki `carbonyl-shift-reversal` [^8][^9]、`zheng-2026-carbonyl-v-dabna`；PDF `zheng-2026-carbonyl-v-dabna.pdf#page=4–5`，Figure 1 及 SOC 讨论。

### （3）COB2：近简并 S₁/T₂ 打开快速反向系间窜越通道

COB2 的 STEOM-DLPNO-CCSD 计算尤其具有说服力。

| 参数 | 数值 |
|---|---:|
| 计算 S₁ | 2.93 eV |
| 计算 T₂ | 2.92 eV |
| ΔE_S₁T₂ | **0.01 eV** |
| COB2 S₁–T₂ SOC | **0.80 cm⁻¹** |
| AcB2 S₁–T₂ SOC | 0.14 cm⁻¹ |
| COB2 S₁–T₁ SOC | 0.07 cm⁻¹ |
| 计算 T₁→S₁ 速率 | 3×10⁴ s⁻¹ |
| 计算 T₂→S₁ 速率 | **2×10⁷ s⁻¹** |
| Boltzmann 加权计算 \(k_{\rm RISC}\) | 2×10⁶ s⁻¹ |
| 薄膜实验推导 \(k_{\rm RISC}\) | 1.7×10⁶ s⁻¹ |

S₁ 和 T₁ 在羰基上的电子密度均增加，并具有一定 LRCT 性质。T₂ 在羰基上的电子密度则下降。不同轨道跃迁性质符合 El-Sayed 规则，使 S₁–T₂ 耦合显著增强。

这里的 **2×10⁷ s⁻¹ 是计算得到的单独 T₂→S₁ 通道速率**，不能直接当作实验测得的总体 RISC 速率。经热布居加权得到的 2×10⁶ s⁻¹ 才与实验值 1.7×10⁶ s⁻¹ 接近。

反观纯几何锁定的 AcB2，计算未发现有效 T₂ 介导通道，实验 \(k_{\rm RISC}\) 反而降至 **5.6×10⁴ s⁻¹**。COB2 比 AcB2 快约 30 倍。

**出处**：Wiki `chen-2026-cob2`；PDF `chen-2026-cob2.pdf#page=3–5`，Figure 2D、Figure 3C 及 Marcus 理论计算正文；`#page=6`，AcB2 与 COB2 动力学比较。

---

## 3.3 器件验证：单硼依赖敏化，多硼能够直接高效工作

### A. 单硼羰基发光体

| 发光体及器件 | EL峰/FWHM，nm | EQE峰值/% | EQE₁₀₀/% | EQE₁₀₀₀/% |
|---|---:|---:|---:|---:|
| CO-BCzBN，直接 | 466/23 | 35.1 | 18.0 | **7.0** |
| CO-BCzBN，HF | 465/27 | 37.9 | 35.0 | **26.7** |
| CO-DABNA，直接 | 449/21 | 8.3 | 2.0 | — |
| CO-DABNA，HF | 449/22 | 22.8 | 14.5 | **9.3** |

其中 EQE₁₀₀、EQE₁₀₀₀ 分别对应 100、1,000 cd·m⁻²。

发光层条件如下：

- CO-BCzBN 直接器件采用 1 wt% 发光体，HF 采用 PhCzBCz 中 1 wt% CO-BCzBN 与 35 wt% 4TCzBN。
- CO-DABNA 直接器件采用 3 wt% 发光体，HF 采用 PhCzBCz 中 3 wt% CO-DABNA 与 15 wt% 3Cz2BN。

以 \((1-\mathrm{EQE}_{1000}/\mathrm{EQE}_{max})\times100\%\) 计算，CO-BCzBN 直接器件滚降约 **80.1%**，敏化后降至 **29.6%**。

CO-DABNA 直接器件在 1,000 cd·m⁻² 处原表为横线，不能按零值处理。其直接器件在仅 100 cd·m⁻² 时已滚降约 75.9%。

敏化剂承担较快的三重态回收，再通过单重态能量转移激发终端窄带分子，使其较大的 \(k_r\) 得到利用。因此这里的“依赖敏化”主要针对高亮度效率保持，单硼羰基分子本身仍能直接电致发光。

**出处**：Wiki `carbonyl-shift-reversal` [^4]、`zheng-2025-co-bczbn-dabna`；PDF `zheng-2025-co-bczbn-dabna.pdf#page=7`，Figure 4、Table 2。

### B. 多硼 v-DABNA 二元直接器件

均采用 **DMIC-TRZ 主体、1 wt% 发光体、无额外敏化剂**。

| 发光体 | EL峰/FWHM，nm | EQE峰值/% | EQE₁₀₀₀/% | 相对滚降 |
|---|---:|---:|---:|---:|
| v-DABNAMe | 476/25 | 27.0 | 21.6 | 20.0% |
| CO-v-DABNAMe | 516/26 | **35.3** | **34.1** | **3.4%** |
| CO-v-DABNAPh | 520/26 | **36.2** | **34.8** | **3.9%** |

后两者最高亮度分别达到 66,920 和 88,390 cd·m⁻²。

这组结果与薄膜中 14–15 meV 的小能隙、5.2–5.8×10⁵ s⁻¹ 的 RISC 及 4.5–4.7 μs 的延迟寿命相互印证。

**出处**：Wiki `carbonyl-shift-reversal` [^5]、`zheng-2026-carbonyl-v-dabna`；PDF `zheng-2026-carbonyl-v-dabna.pdf#page=8–9`，Table 2。

### C. B2、AcB2 与 COB2 直接器件

| 发光体 | 主体及最优掺量 | EL峰/FWHM，nm | FWHM/eV | EQE峰值/1000，% |
|---|---|---:|---:|---:|
| B2 | mCP，2 wt% | 464/39 | 0.23 | 11.2/3.5 |
| AcB2 | mCP，2 wt% | 454/29 | 0.19 | 10.1/2.7 |
| COB2 | SF3-TRZ，3 wt% | 532/47 | 0.19 | **37.3/27.6** |

AcB2 虽成功实现 29 nm 的深蓝 EL，峰值 EQE 反而低于 B2。COB2 则同时实现高效率与更好的高亮度保持，滚降约 **26%**，明显优于 B2 和 AcB2 的约 68.8% 和 73.3%。

需要注意，COB2 的滚降仍高于 CO-v-DABNA 的 3.4%–3.9%。此外，B2/AcB2 与 COB2 的主体不同。论文说明选用 mCP 是为了满足蓝光发光体的高三重态要求并避免不利激基复合物发射，绿光 COB2 则适配 SF3-TRZ。因此这组器件差异包含主体匹配的贡献。

**出处**：Wiki `chen-2026-cob2`、`carbonyl-shift-reversal` [^6]；PDF `chen-2026-cob2.pdf#page=7–8`，Table 2 及主体选择正文。

---

# 四、多硼羰基化后的波长展宽是否意味着真实能量展宽？

## 4.1 COB2 存在明确的 nm 与 eV 方向反转

由于

\[
E=\frac{hc}{\lambda},\qquad
\Delta E\approx\frac{1240\,\Delta\lambda}{\lambda^2}
\]

当发射峰明显红移时，即使能量分布变窄，波长尺度上的半峰宽仍可能增大。

| 比较对象 | 波长 FWHM | 能量 FWHM | 结论 |
|---|---:|---:|---|
| B2 → COB2，溶液 PL | 31 → 35 nm | **0.18 → 0.16 eV** | 波长展宽，能量收窄 |
| B2 → COB2，器件 EL | 39 → 47 nm | **0.23 → 0.19 eV** | 波长展宽，能量收窄 |
| AcB2 → COB2，器件 EL | 29 → 47 nm | **0.19 → 0.19 eV** | 波长增加，能量宽度相同 |

上述 eV 数据均为原文表列值。

但不能把这一结论无条件推广至所有多硼羰基体系。对 v-DABNAMe 的 468/15 nm 和两个羰基产物的 503/21、508/21 nm，按上式局部近似换算，分别约为 **0.085、0.103、0.101 eV**，提示该系列仍有一定能量展宽。这三个值是依据原表进行的近似换算，并非论文直接报告的能量域半峰宽。

**出处**：Wiki `carbonyl-lock-green`、`chen-2026-cob2`；PDF `chen-2026-cob2.pdf#page=6`，Table 1，`#page=8`，Table 2；Wiki `zheng-2026-carbonyl-v-dabna`；PDF `zheng-2026-carbonyl-v-dabna.pdf#page=6`，Table 1。

## 4.2 两类多硼羰基分子的溶剂致变色也存在分叉

- **COB2** 从非极性正己烷的 481 nm 移至高极性 DMF 的 570 nm，出现 **89 nm 正溶剂致变色**。作者据此判断具有一定 LRCT 成分。
- **CO-v-DABNAMe/Ph** 从正己烷到二氯甲烷仍保持较尖锐的谱带，峰位对极性变化响应较弱，支持 SRCT 主导的发射性质。具体各溶剂峰位与 FWHM 的完整数值列在其补充 Table S3，本次核实的正文页未列出全部数值，当前通道未记载该项。

因此，羰基诱导红移与 LRCT 增强之间并不具有固定的一一对应关系。差分轨道稳定能够在保持 SRCT 的同时引起明显红移，而 COB2 又说明适度 LRCT 与刚性窄能量带宽可以共存。

**出处**：Wiki `chen-2026-cob2`；PDF `chen-2026-cob2.pdf#page=6`，Figure S24 相关正文；Wiki `zheng-2026-carbonyl-v-dabna`；PDF `zheng-2026-carbonyl-v-dabna.pdf#page=5–6`，Figure S30、Table S3 相关正文。

---

# 五、氧桥替换氮桥为何出现两倍以上谱宽分叉？

## 5.1 最干净的控制变量实验：BO-SAC 与 BN-SAC

Yang 等将完全相同的螺环吖啶强给体 SAC 分别连接到 BO 和 BN 核心，得到非常有辨识力的同峰位对照。

### 原始补充 Table 1

| 光物理参数 | BO-SAC | BN-SAC |
|---|---:|---:|
| 吸收峰/nm | 377 | 464 |
| 室温甲苯 PL峰/nm | **478** | **478** |
| FWHM/nm | **53** | **20** |
| ΔE_ST/eV | **0.58** | **0.08** |
| 绝对 PLQY/% | 59 | 68 |
| τ_p/ns | 2.87 | 2.52 |
| τ_d/μs | 2.03 | 1.02 |
| \(k_r\)/s⁻¹ | 8.0×10⁶ | 1.36×10⁷ |
| \(k_{nr}\)/s⁻¹ | 5.57×10⁶ | 6.24×10⁶ |
| \(k_{\rm RISC}\)/s⁻¹ | **1.8×10⁶** | **1.96×10⁷** |

在相同 478 nm 发射峰下：

- BO-SAC 的半峰宽为 BN-SAC 的 **2.65 倍**。
- ΔE_ST 为 BN-SAC 的 **7.25 倍**。
- BN-SAC 的 \(k_{\rm RISC}\) 为 BO-SAC 的约 **10.9 倍**。
- 按表列吸收峰与发射峰之差计算，BO-SAC 的表观 Stokes 位移为 101 nm，BN-SAC 仅 14 nm。

测量口径为室温甲苯吸收和 PL，ΔE_ST 采用 77 K 荧光与磷光起始边估算，绝对 PLQY 由积分球测量，速率常数由 PLQY 和瞬态衰减参数推导。

这篇文献为**未经同行评议的预印本**。尤其 BO-SAC 的 0.58 eV 大能隙与较高表观 \(k_{\rm RISC}\) 同时出现，需要保留其原始拟合和动力学模型边界，不能将表列速率直接解释成单一 T₁→S₁ 热激活过程的独立测量。

**出处**：Wiki `obn-obo-acylation-packing-blue` [^5]、`yang-preprint-bo-bn-sac-core`；PDF `yang-preprint-bo-bn-sac-core.pdf#page=33`，补充 Table 1 及脚注 a–e。

## 5.2 溶剂致变色揭示同峰位背后的不同激发态

| 分子 | 正己烷 PL峰/FWHM | 二氯甲烷 PL峰/FWHM | 峰位红移 | FWHM增加 |
|---|---:|---:|---:|---:|
| BO-SAC | 439/53 nm | 543/88 nm | **104 nm** | **35 nm** |
| BN-SAC | 472/22 nm | 484/28 nm | 12 nm | 6 nm |

BO-SAC 中强 SAC 给体与 BO 受体之间形成更显著的空间电荷分离，激发后能够弛豫至较低能的 LRCT 主导发光态。极性溶剂对其稳定作用更强，因而产生巨大红移和展宽。

BN-SAC 则保留较强的局域短程多重共振特征，电子密度重排局限于较刚性的核心，溶剂和构象变化对发射能量的扰动较小。

这也是为什么**相同给体、相同甲苯 PL 峰位并不能保证相同的谱宽及 RISC 性质**。氧桥改变了整个给体–核心体系的激发态排序和电子分布。

此外，不能简单推断所有 LRCT 均必然缩小 ΔE_ST。本对照的实际 77 K 光谱估算结果恰好是 BO-SAC 的能隙更大，需要同时考虑所比较的单、三重态各自性质及能量排序。

**出处**：Wiki `yang-preprint-bo-bn-sac-core`；PDF `yang-preprint-bo-bn-sac-core.pdf#page=9`，激发态分析，`#page=14–16`，Figure 4 溶剂致变色及 LRCT 讨论。

**证据边界**：该预印本未提供 OLED 器件结果，不能把上述溶液 \(k_{\rm RISC}\) 或半峰宽写成固态器件性能。

---

## 5.3 固态反例：ODBN 在稀溶液窄带，在器件中展宽至 54 nm

Jin 等以不对称 O–B–N–B–N 拓扑构造双硼 ODBN，并与 OBN、NBN 比较。

| 参数 | OBN | ODBN | NBN |
|---|---:|---:|---:|
| 稀甲苯 PL峰/nm | 425 | **429** | 440 |
| 直接 EL峰/nm | 437 | **446** | 452 |
| 直接 EL FWHM/nm | 44 | **54** | 40 |
| 峰值 EQE/% | 15.7 | **24.15** | 23.02 |

ODBN 的其他关键数据为：

- 稀甲苯吸收峰 418 nm，发射 429 nm，FWHM **26 nm**，Stokes 位移 11 nm。
- 溶液/掺杂膜 PLQY 为 93%/86%。
- τ_p 为 3.13 ns，τ_d 为 35.9 μs，ΔE_ST 为 0.19 eV。
- 计算 S₁–T₂ SOC 达 **0.78 cm⁻¹**。
- DBFDPO 中 10 wt% 直接器件为 446/54 nm，CIE (0.15, 0.10)。

由稀甲苯到器件，其 FWHM 从 26 nm 增至 54 nm，扩大 **2.08 倍**。原文指出固态溶剂化会引起红移和展宽。最终电致发光还需考虑掺杂环境和实际发光层中的分子间相互作用。

这里的“超过两倍”对应 **ODBN 自身溶液 PL 与器件 EL 的比较**。同一组直接器件中 ODBN 与 NBN 的宽度为 54 对 40 nm，并未达到两倍。两个比较基准需要严格区分。

**出处**：Wiki `obn-obo-acylation-packing-blue` [^2][^7]、`jin-2023-odbn`；PDF `jin-2023-odbn.pdf#page=3`，Table 1，`#page=4`，SOC 与固态光谱分析，`#page=5`，OLED 性能。

### 另一项固态证据：BO-MeCz 位点异构

| 分子 | EL峰/nm | FWHM/nm | 峰值 EQE/% |
|---|---:|---:|---:|
| BO-oMeCz | 439 | 54 | 16.36 |
| BO-mMeCz | 423 | 45 | 16.03 |
| BO-pMeCz | 435 | 45 | **31.75** |

BO-pMeCz 的固态 PLQY 达 98%，\(k_{\rm RISC}=6.7\times10^5\ \mathrm{s^{-1}}\)，但 EL 半峰宽仍为 45 nm。甲基位置改变产生的分子堆积和分子间 CT 差异能够显著改变效率，且高效率与超窄带并不自动同步。

**出处**：Wiki `obn-obo-acylation-packing-blue` [^3]、`liu-2025-bo-mecz-packing`；PDF `liu-2025-bo-mecz-packing.pdf#page=11`，Table 2 及结论。

---

# 六、如何在引入氧桥或羰基后实现深蓝 EL FWHM <30 nm？

## 6.1 策略一：在既有 DABNA 核上进行区域选择性羰基酰化并环

代表分子为 Matsumuro 等的 **p-tBu-DABNA-CO-TBP**。

该策略在已有刚性多重共振骨架上实施后期酰化，使羰基成为受约束的并环组成部分，同时利用其 n 轨道提高自旋轨道耦合。

| 分子 | S₁–T₁ SOC/cm⁻¹ |
|---|---:|
| p-tBu-DABNA | 0.046 |
| p-tBu-DABNA-CO | 0.367 |
| p-tBu-DABNA-CO-TBP | **0.434** |

最终产物的 SOC 约为母体的 9.43 倍，ΔE_ST 为 0.235 eV。即使能隙没有显著缩小，增强的 SOC 仍可以激活 ISC/RISC。

代表性器件表现如下：

- 1 wt% PhCzBCz 薄膜 PL 为 **454/22 nm**。
- 采用 PPF 主体与 m4TCzPhBN 敏化的 HF 器件，EL 为 **451/29 nm**。
- EQE 峰值、100、1,000 cd·m⁻² 分别为 **27.9%、19.6%、11.6%**。

该例说明后期羰基并环可以保持深蓝窄带，但其高效率器件仍使用敏化设计。

**出处**：Wiki `obn-obo-acylation-packing-blue` [^1][^9]、`matsumuro-2026-acylation`；PDF `matsumuro-2026-acylation.pdf#page=6`，Figure 8，`#page=7`，SOC 与器件正文。

同属这一设计方向的 CO-DABNA 也实现了 **449/22 nm、峰值 EQE 22.8%** 的敏化深蓝 EL。

**出处**：Wiki `zheng-2025-co-bczbn-dabna`；PDF `zheng-2025-co-bczbn-dabna.pdf#page=7`，Table 2。

## 6.2 策略二：将 BN 与 BOCz 共价融合为桥连协同多重共振体系

He 等构建了 **BNCz-BOCz 与 BNA-BOCz**。设计重点是使含氧单元参与刚性桥连共振网络，维持 SRCT 发光特征，避免额外形成具有较大构象自由度的独立强给体–受体界面。

原始 Table 2 对两种分子的波长区分非常重要。

| 分子与器件 | 发光层条件 | EL峰/FWHM，nm | 峰值 EQE/% |
|---|---|---:|---:|
| BNCz-BOCz，直接 | SiTrzCz2，3 wt% | 478/23 | 40.2 |
| **BNA-BOCz，直接** | SiTrzCz2，5 wt% | **455/23** | **36.9** |
| BNCz-BOCz，HF | PPF，25 wt% 敏化剂，1 wt% 终端发光体 | 482/27 | 42.6 |
| **BNA-BOCz，HF** | PPF，25 wt% 敏化剂，1 wt% 终端发光体 | **454/27** | **40.7** |

HF 器件采用的敏化剂为 mMDBA-DI 或 BO5TCz。

其中 **BNA-BOCz** 是真正满足题目深蓝定位的代表，直接器件 CIE 为 (0.15, 0.08)，并且不需要额外敏化即可实现 455 nm、23 nm 半峰宽及 36.9% 峰值 EQE。

BNCz-BOCz 虽然效率更高且同样窄带，但直接器件峰位为 478 nm，不能将其 40.2% EQE 与 BNA-BOCz 的 455 nm 峰位拼接为同一器件结果。

**出处**：Wiki `obn-obo-acylation-packing-blue` [^4]、`he-2026-bridged-bocz`；PDF `he-2026-bridged-bocz.pdf#page=6–7`，直接及 HF 发光层组成，`#page=8`，Table 2。

---

# 七、可归纳的分子拓扑设计准则

综合上述配对实验，可以提炼出四条具有实际筛选价值的准则。

| 设计目标 | 优先采用的结构或判据 | 反例及验证 |
|---|---|---|
| 保持深蓝 | 使桥连主要削弱外围给电子共轭，避免受体轨道过度稳定 | CO-DABNA 蓝移 15 nm，COB2 红移 52 nm |
| 保持窄谱 | 采用稠合刚性桥连，保持局域交替的 SRCT 共振网络，限制独立扭曲强给体带来的 LRCT | BN-SAC 20 nm，BO-SAC 53 nm |
| 保持固态色纯度 | 限制分子间 CT、聚集和固态极化，直接检查目标主体及实际掺量下的 EL | ODBN 从溶液 26 nm 展宽到器件 54 nm |
| 保持高亮度效率 | 同时考察 ΔE_ST、高阶 T_n 态能量匹配、SOC、\(k_{\rm RISC}\) 和延迟寿命 | AcB2 仅几何锁定后 EQE 10.1%，COB2 达 37.3% |

对应证据为 Wiki `carbonyl-shift-reversal`、`obn-obo-acylation-packing-blue`；PDF `zheng-2025-co-bczbn-dabna.pdf#page=6–7`、`chen-2026-cob2.pdf#page=4–8`、`yang-preprint-bo-bn-sac-core.pdf#page=15`及`#page=33`、`jin-2023-odbn.pdf#page=3–5`、`he-2026-bridged-bocz.pdf#page=8`。

## 最终判断

如果目标限定为**深蓝、EL 半峰宽严格小于 30 nm、同时具备高 EQE**，本组文献中最有代表性的两条成功路线是：

1. **DABNA 区域选择性羰基并环并结合敏化**：p-tBu-DABNA-CO-TBP 实现 451/29 nm、27.9%，CO-DABNA 实现 449/22 nm、22.8%。
2. **BN–BOCz 刚性桥连协同共振**：BNA-BOCz 无敏化实现 455/23 nm、36.9%，敏化后实现 454/27 nm、40.7%。

而如果目标优先转向低滚降直接器件，CO-v-DABNAMe/Ph 的 3.4%–3.9% 滚降和 COB2 的 1.7×10⁶ s⁻¹ RISC 提供了重要证据，但这些成果伴随向绿光区的明显迁移。

**最终的设计原则是让几何锁定负责抑制振动弛豫，让轨道拓扑决定发射能量和 CT 类型，让合适的高阶三重态通道负责三重态回收。** 只有分别验证这三个条件，才能判断引入羰基或氧桥后，分子究竟会成为深蓝窄带发光体、宽带 CT 发光体，还是快速回收三重态的绿色 MR-TADF 发光体。