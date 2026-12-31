# 一、羰基并环的色移反转与敏化依赖反转

**核心结论：羰基桥具有几何刚性化和电子吸受两种作用，两者对发射能量的贡献可以相反。** 当羰基主要限制外围芳胺的共轭与构象弛豫时，表现为蓝移、窄化；当羰基直接参与多硼核心的前线轨道分布，尤其显著稳定 LUMO 时，则表现为红移。与此同时，决定高亮度效率滚降的关键还包括三重态能级排列及其自旋轨道耦合（SOC），不能仅凭分子的刚性或荧光量子产率判断。

出处：Wiki `carbonyl-shift-reversal` [^1–^9]、`zheng-2026-carbonyl-v-dabna` [^1,^2,^7]。

## 1.1 三组母核的光谱对照

以下统一采用稀甲苯溶液的 PL 峰值和波长半峰全宽（FWHM），避免混入薄膜 PL 或器件 EL。

| 母体→衍生物 | 母体 PL／FWHM（nm） | 衍生物 PL／FWHM（nm） | 峰位变化 | FWHM变化 |
|---|---:|---:|---:|---:|
| BCz-BN → CO-BCzBN | 482／22 | 462／16 | −20 nm | −6 nm |
| t-DABNA → CO-DABNA | 460／23 | 445／18 | −15 nm | −5 nm |
| v-DABNAMe → CO-v-DABNAMe | 468／15 | 503／21 | +35 nm | +6 nm |
| v-DABNAMe → CO-v-DABNAPh | 468／15 | 508／21 | +40 nm | +6 nm |
| B2 → AcB2（几何锁定对照） | 455／31 | 444／22 | −11 nm | −9 nm |
| B2 → COB2 | 455／31 | 507／35 | +52 nm | +4 nm |

出处：Wiki `carbonyl-shift-reversal` [^1–^3]、`zheng-2025-co-bczbn-dabna` [^1]、`zheng-2026-carbonyl-v-dabna` [^2]、`chen-2026-cob2` [^2]。

这六组数据中，**B2 → AcB2／COB2 是区分几何效应和电子效应非常重要的对照**。相对于同一个双硼母核，两种锁定方式产生了相反的色移，两个产物之间的发射峰甚至相差 **63 nm**。

---

## 1.2 单硼体系：光学带隙增大，辐射加快，但 ΔE_ST 同时增大

### （1）轨道与光谱机制

BCz-BN 和 t-DABNA 的外围芳胺参与供电子共轭。羰基并环限制其构象自由度，削弱外围给电子共轭贡献，同时减少激发态结构弛豫，从而提高发射能量并降低振动展宽。

这一方向可以由吸收和发射同时蓝移验证。

| 化合物 | 甲苯吸收峰（nm） | 甲苯 PL 峰（nm） | ΔE_ST（eV） |
|---|---:|---:|---:|
| BCz-BN | 467 | 482 | 0.16 |
| CO-BCzBN | 453 | 462 | 0.22 |
| t-DABNA | 444 | 460 | 0.18 |
| CO-DABNA | 436 | 445 | 0.22 |

两组 ΔE_ST 分别增加 **0.06 eV 和 0.04 eV**。

按 \(E=1239.84/\lambda\) 换算发射峰光子能量，两组分别升高约 **0.111 eV、0.091 eV**。这是根据实测峰位换算的发射能量变化，不能等同于电化学 HOMO–LUMO 能隙变化。

**证据边界：** 单硼四个化合物逐一对应的 HOMO、LUMO 绝对能级及其精确移动幅度，当前通道未记载该项，不能用上述峰位换算结果冒充轨道计算值。

出处：Wiki `carbonyl-shift-reversal` [^1,^7–^9]；record_id `wiki:deepblue8-bczbn-co-film-risc`、`wiki:deepblue8-cobczbn-film-risc`、`wiki:deepblue8-tdabna-co-film-plqy`、`wiki:deepblue8-codabna-film-plqy` 的结构化表行摘录。

### （2）辐射速率与反向系间窜越速率的不对称提升

在 **1 wt% PhCzBCz 掺杂膜、298 K、氮气环境**下，可由检索台保存的光物理表行比较以下参数。

| 化合物 | PLQY | τₚ（ns） | τ_d（μs） | k_r（10⁷ s⁻¹） | k_RISC（10⁴ s⁻¹） |
|---|---:|---:|---:|---:|---:|
| BCz-BN | 91% | 6.8 | 100.4 | 10.2 | 1.4 |
| CO-BCzBN | 97% | 4.0 | 65.9 | 23.5 | 1.6 |
| t-DABNA | 88% | 7.5 | 93.7 | 6.0 | 2.1 |
| CO-DABNA | 93% | 3.1 | 31.2 | 24.6 | 3.9 |

出处：Wiki `zheng-2025-co-bczbn-dabna` [^1]；record_id `wiki:deepblue8-bczbn-co-film-risc`、`wiki:deepblue8-cobczbn-film-risc`、`wiki:deepblue8-tdabna-co-film-plqy`、`wiki:deepblue8-tdabna-co-film-risc`、`wiki:deepblue8-codabna-film-plqy`、`wiki:deepblue8-codabna-film-risc`。其中 k_r 据记录附带的动力学表行读取。

定量来看：

- **CO-BCzBN** 的 k_r 提高约 **2.30 倍**，k_RISC 仅提高约 **1.14 倍**。
- **CO-DABNA** 的 k_r 提高约 **4.10 倍**，k_RISC 提高约 **1.86 倍**。

这说明单硼羰基化非常有利于快速单重态发光，但 ΔE_ST 增大，使三重态热激活回流仍受到限制。即便羰基带来 SOC 增强，最终 k_RISC 仍停留在 \(10^4\ \mathrm{s^{-1}}\) 数量级，延迟寿命仍达数十微秒。

因此，高电流密度下容易发生三重态积累以及相应的激子湮灭损失。该解释与直接器件的严重效率滚降一致。单硼两套分子逐态的 S₁–T₂、S₁–T₃ SOC 矩阵元，当前通道未记载该项。

出处：同上，另见 record_id `wiki:deepblue8-codabna-film-risc` 中有关 SOC 与 RISC 的摘录。

---

## 1.3 多硼 v-DABNA 体系：LUMO 深度稳定，ΔE_ST 缩小，高阶三重态通道增强

### （1）HOMO 与 LUMO 的移动幅度直接解释红移

本组 HOMO 由无水二氯甲烷中的循环伏安法（CV）获得，LUMO 结合吸收起始光学能隙推得。

| 化合物 | HOMO（eV） | LUMO（eV） | 能隙（eV） | 相对母体 ΔHOMO／ΔLUMO（eV） |
|---|---:|---:|---:|---:|
| v-DABNAMe | −5.07 | −2.44 | 2.63 | — |
| CO-v-DABNAMe | −5.40 | −2.97 | 2.43 | −0.33／−0.53 |
| CO-v-DABNAPh | −5.44 | −3.03 | 2.41 | −0.37／−0.59 |

出处：Wiki `zheng-2026-carbonyl-v-dabna` [^1,^5]、`carbonyl-shift-reversal` [^7]。

羰基对 LUMO 的稳定作用分别比对 HOMO 的稳定作用多出 **0.20 eV、0.22 eV**，净结果是带隙缩小，产生 35–40 nm 红移。

计算仍显示交替局域化的 MR 前线轨道分布，说明明显红移可以发生在保留 MR 特征的骨架中。

还应注意，CO-v-DABNAMe 相对母体在引入两个桥连羰基的同时，下方 N-苯基也换成了 N-Mes，因此这组配对不能把全部差异严格归因于羰基这一单变量。

出处：Wiki `zheng-2026-carbonyl-v-dabna` [^7]、`carbonyl-lock-green` [^1–^3]。

### （2）实验与计算的 ΔE_ST 均减小

| 化合物 | 实验 ΔE_ST（meV） | SCS-CC2 计算 ΔE_ST（eV） | 计算 S₁–T₃ SOC（cm⁻¹） |
|---|---:|---:|---:|
| v-DABNAMe | 26 | 0.037 | 0.134 |
| CO-v-DABNAMe | 14 | 0.031 | 0.456 |
| CO-v-DABNAPh | 15 | 0.034 | 0.552 |

实验 ΔE_ST 取 **77 K 荧光与磷光起始能之差**，计算采用 B3LYP/6-31G(d,p) 构型上的 SCS-CC2 方法。

出处：Wiki `zheng-2026-carbonyl-v-dabna` [^2,^6,^7]、`carbonyl-shift-reversal` [^8,^9]。

值得强调的是：

- S₁–T₃ SOC 分别增强到母体的 **3.40 倍和 4.12 倍**。
- CO-v-DABNAPh 与母体的 S₁–T₁ SOC 却同为 **0.028 cm⁻¹**。
- 羰基氧附近的差分密度、部分 \(n\!-\!\pi^*\) 态混合以及较小的计算 T₂–T₁ 能隙，共同支持高阶三重态参与 RISC 的解释。

这组结果表明，只考察最低 S₁–T₁ 之间的 SOC 会遗漏重要的自旋转换通道。高阶态参与属于计算支持的机理解释，不能直接视作逐条通道完成了实验速率分离。

出处：Wiki `zheng-2026-carbonyl-v-dabna` [^2,^7]。

### （3）k_r 下降，k_RISC 反而显著提高

在 **PhCzBCz／1 wt%、298 K、氮气**下：

| 化合物 | PLQY | τₚ（ns） | τ_d（μs） | k_r（10⁷ s⁻¹） | k_RISC（10⁵ s⁻¹） |
|---|---:|---:|---:|---:|---:|
| v-DABNAMe | 92% | 4.6 | 5.4 | 16.1 | 2.3 |
| CO-v-DABNAMe | 98% | 6.3 | 4.5 | 6.7 | 5.2 |
| CO-v-DABNAPh | 99% | 6.0 | 4.7 | 6.1 | 5.8 |

出处：Wiki `zheng-2026-carbonyl-v-dabna` [^2,^6]；record_id `wiki:cvl-v-phczbcz-qy`、`wiki:cvl-co-me-phczbcz-krisc`、`wiki:cvl-co-ph-phczbcz-krisc` 的光物理表行。

这里出现了与单硼体系相反的动力学组合。多硼羰基化后，k_r 降为母体的约 42% 和 38%，k_RISC 却提高到约 2.26 倍和 2.52 倍。

当主体改为实际直接器件使用的 **DMIC-TRZ，仍为 1 wt%** 时：

| 化合物 | 薄膜 PL／FWHM（nm） | PLQY | k_RISC（s⁻¹） |
|---|---:|---:|---:|
| v-DABNAMe | 475／20 | 92% | 5.6×10⁵ |
| CO-v-DABNAMe | 516／26 | 99% | 8.4×10⁵ |
| CO-v-DABNAPh | 520／25 | 99% | 9.1×10⁵ |

出处：Wiki `zheng-2026-carbonyl-v-dabna` [^6]。

因此，不能将不同主体下的 k_RISC 混成同一条材料本征常数。即使限定在相同 PhCzBCz 膜中，多硼羰基产物的 k_RISC 也已经比两种单硼羰基产物快约 **13–36 倍**。

---

## 1.4 双硼 B2 的饱和桥对照：单纯平面化能收窄，却未必加快三重态回收

按照题设将 AcB2 作为饱和桥几何锁定对照，检索台保存的表行给出了以下结果。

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

出处：Wiki `chen-2026-cob2` [^2]；record_id `wiki:device8-b2-tol-pl`、`wiki:device8-acb2-tol-plwidth`、`wiki:device8-cob2-tol-pl`、`wiki:device8-cob2-tol-plwidth` 的表行摘录。

### AcB2 的作用

相对于 B2：

- HOMO 上移 0.05 eV，LUMO 上移 0.11 eV。
- 光学能隙由 2.73 增至 2.79 eV。
- ΔE_ST 由 0.17 增至 0.19 eV。
- PL 蓝移 11 nm，带宽从 31 nm 收窄至 22 nm。

这说明几何平面化本身可以有效压缩谱宽，却没有带来有利的单三重态能隙变化。

### COB2 的作用

羰基并环后，S₁ 降低 0.28 eV，T₁ 降低 0.21 eV，ΔE_ST 缩小至 **0.10 eV**。

在 **SF3-TRZ／3 wt% 掺杂膜、室温**下，COB2 达到：

- PLQY **97%**；
- 延迟寿命 **0.8 μs**；
- \(k_{\mathrm{RISC}}=1.7\times10^6\ \mathrm{s^{-1}}\)。

计算将这种加速与 **T₂ 参与的自旋轨道耦合通道**联系起来。AcB2、B2 的同论文完整 k_r、k_RISC、延迟寿命及三者逐态 SOC 矩阵元，当前通道未记载该项，不能凭器件 EQE 反推。

出处：Wiki `chen-2026-cob2` [^1–^3]；record_id `wiki:device8-cob2-film-plqy`、`wiki:device8-cob2-film-risc`。

---

## 1.5 为什么单硼依赖敏化，而多硼可以直接实现低滚降？

以下 EQE 均按**峰值／1,000 cd·m⁻²**排列，相对滚降按

\[
R_{1000}=\left(1-\frac{\mathrm{EQE}_{1000}}{\mathrm{EQE}_{\max}}\right)\times100\%
\]

计算，以各器件自己的峰值进行归一化。

### 单硼直接器件与超荧光器件

| 发射体及器件 | 发光层条件 | EL／FWHM（nm） | EQEmax／EQE₁₀₀₀ | 相对滚降 |
|---|---|---:|---:|---:|
| CO-BCzBN 直接 | 1 wt% 终端 | 466／23 | 35.1%／7.0% | 80.1% |
| CO-BCzBN 敏化 | PhCzBCz＋35 wt% 4TCzBN＋1 wt% 终端 | 465／27 | 37.9%／26.7% | 29.6% |
| CO-DABNA 直接 | 3 wt% 终端 | 449／21 | 8.3%／未报告 | — |
| CO-DABNA 敏化 | PhCzBCz＋15 wt% 3Cz2BN＋3 wt% 终端 | 449／22 | 22.8%／9.3% | 59.2% |

出处：Wiki `zheng-2025-co-bczbn-dabna` [^3]；record_id `wiki:deepblue8-cobczbn-dir-eqe`、`wiki:deepblue8-cobczbn-dir-eqe1000`、`wiki:deepblue8-cobczbn-hf-eqe1000`、`wiki:deepblue8-codabna-dir-eqe`、`wiki:deepblue8-codabna-hf-eqe1000`，以及对应 `-el`、`-width` 记录。

CO-DABNA 直接器件在 **100 cd/m²** 时 EQE 已从 8.3% 降至 **2.0%**，相对滚降约 75.9%。其 1,000 cd/m² 数据在表中为破折号，不能填成零。

出处：record_id `wiki:deepblue8-codabna-dir-eqe100`；Wiki `zheng-2025-co-bczbn-dabna` [^3]。

### 多硼无敏化二元直接器件

| 发射体 | 主体／掺量 | EL／FWHM（nm） | EQEmax／EQE₁₀₀₀ | 相对滚降 |
|---|---|---:|---:|---:|
| v-DABNAMe | DMIC-TRZ／1 wt% | 476／25 | 27.0%／21.6% | 20.0% |
| CO-v-DABNAMe | DMIC-TRZ／1 wt% | 516／26 | 35.3%／34.1% | **3.4%** |
| CO-v-DABNAPh | DMIC-TRZ／1 wt% | 520／26 | 36.2%／34.8% | **3.9%** |
| B2 | mCP／2 wt% | 464／39 | 11.2%／3.5% | 68.8% |
| AcB2 | mCP／2 wt% | 454／29 | 10.1%／2.7% | 73.3% |
| COB2 | SF3-TRZ／3 wt% | 532／47 | 37.3%／27.6% | 26.0% |

出处：Wiki `zheng-2026-carbonyl-v-dabna` [^3,^6,^8]、`chen-2026-cob2` [^5,^6]；record_id `wiki:device8-b2-eqe1000`、`wiki:device8-acb2-eqe1000`、`wiki:device8-cob2-eqe1000` 及对应 `-eqe`、`-el`、`-width` 记录。

**因果解释可以归纳为三点。**

1. 单硼 CO-BCzBN／CO-DABNA 的高 k_r 和高 PLQY 使其适合作快速终端发射体，但自身三重态回收慢。
2. TADF 敏化剂承担较多的三重态转化，通过单重态能量转移向窄带终端供能，减轻终端长寿命三重态积累。
3. 多硼羰基分子通过较小 ΔE_ST 和增强的高阶三重态耦合，已经具备较快的自身三重态回收能力，因而可以采用二元直接发光层。

其中 CO-v-DABNA 系列提供了同主体、同掺量的强对照。COB2 与 B2／AcB2 同时改变了主体和掺量，不能把全部器件收益归因于分子结构。

此外，COB2 的约 **214 h LT95** 来自另一套敏化寿命器件，初始亮度为 1,000 cd/m²。v-DABNAMe／CO-v-DABNAMe／CO-v-DABNAPh 的 **19／80／94 h LT50** 也来自另制寿命器件，初始亮度同为 1,000 cd/m²。两组寿命终点不同，均不能与最高效率直接器件拼接或直接比较。

出处：Wiki `chen-2026-cob2` [^5,^6]、`zheng-2026-carbonyl-v-dabna` [^3]、`carbonyl-lock-green` [^4]。

---

## 1.6 波长带宽增大，不代表能量带宽等比例增大

波长和能量之间存在非线性关系。窄谱近似下：

\[
\Delta E \approx \frac{1239.84}{\lambda_{\rm peak}^{2}}\Delta\lambda
\]

因此，相同的能量展宽在较长波长下会表现为更大的 nm 数值。下面优先列出 Wiki 和结构化表行保存的能量带宽，未用近似换算替代原报告值。

| 化合物 | PL 峰（nm） | FWHM（nm） | FWHM（eV） |
|---|---:|---:|---:|
| v-DABNAMe | 468 | 15 | 0.083 |
| CO-v-DABNAMe | 503 | 21 | 0.103 |
| CO-v-DABNAPh | 508 | 21 | 0.099 |
| B2 | 455 | 31 | 0.18 |
| AcB2 | 444 | 22 | 0.13 |
| COB2 | 507 | 35 | 0.16 |

出处：Wiki `zheng-2026-carbonyl-v-dabna` [^6]；record_id `wiki:device8-b2-tol-plwidth`、`wiki:device8-acb2-tol-plwidth`、`wiki:device8-cob2-tol-plwidth`。

由此可以看到两种不同情形：

- v-DABNA 系列的波长带宽增加 40%，能量带宽仅增加约 24.1% 和 19.3%。
- **B2 → COB2 的波长带宽从 31 增至 35 nm，能量带宽却从 0.18 降至 0.16 eV。** 这是真正的尺度反转。

在器件中，B2 → COB2 的 EL 带宽也从 39 增至 47 nm，而表行给出的能量带宽从 0.23 降至 0.19 eV。

出处：record_id `wiki:device8-b2-width`、`wiki:device8-cob2-width`。

**溶剂致变色方面的证据边界：** 当前允许通道未记载上述羰基化系列在不同极性溶剂中的逐点峰位、位移幅度或 Lippert–Mataga 斜率，故不能可靠断言其溶剂致变色增强或减弱。甲苯到掺杂膜的峰位变化也不能直接充当溶剂致变色实验，因为其中还包含固态极化、堆积及主客体相互作用。

---

# 二、氧桥替换氮桥的谱宽分叉与深蓝窄带拓扑条件

## 2.1 最严格的控制变量实验：BO-SAC 与 BN-SAC

Yang 等在同一外围螺环吖啶强给体（SAC）下改变 MR 受体核心，给出了尤其有说服力的对照。

| 参数 | BO-SAC | BN-SAC |
|---|---:|---:|
| 室温甲苯 PL 峰 | 478 nm | 478 nm |
| FWHM | **53 nm** | **20 nm** |
| 77 K 起始边 ΔE_ST | 0.58 eV | 0.08 eV |
| 延迟寿命 | 2.03 μs | 1.02 μs |
| 推导 k_RISC | 0.18×10⁷ s⁻¹ | 1.96×10⁷ s⁻¹ |
| 主要激发态特征 | 较强 LRCT | 较局域 SRCT |

出处：Wiki `yang-preprint-bo-bn-sac-core` [^1,^2,^4]、`obn-obo-acylation-packing-blue` [^5,^6]。

在发射峰完全相同的情况下：

- BO-SAC 的带宽是 BN-SAC 的 **2.65 倍**。
- ΔE_ST 是其 **7.25 倍**。
- BN-SAC 的 k_RISC 是 BO-SAC 的约 **10.9 倍**。

### 为什么会发生这种分叉？

氧桥较强的电负性改变了核心的电子接受能力，以及外围强给体与核心之间的激发态耦合方式。

BO-SAC 更容易形成具有较大长程电荷转移（LRCT）贡献的激发态，对构象变化及环境极化更敏感，因而产生较宽的发射带。BN-SAC 则较好地维持短程电荷转移（SRCT）及局域多重共振特征。

这也说明，**相同的发射峰只约束了跃迁能量，不能保证相同的电子态性质、重组能、振动耦合或三重态排列。**

需要注意，LRCT 本身并不构成所有体系中 ΔE_ST 必然增大的普遍规律。这里的能隙与速率分叉是特定 BO-SAC／BN-SAC 分子对的实验和模型结果。

该研究为未经同行评审的预印本，ΔE_ST 来自低温光谱起始边，k_RISC 由 PLQY 和瞬态参数推导。该稿没有 OLED 器件数据。

出处：Wiki `yang-preprint-bo-bn-sac-core` [^1–^5]。

---

## 2.2 固态掺杂器件：氧桥骨架仍可能因极化与堆积而显著展宽

### （1）OBN、NBN、ODBN 的对照

Jin 等比较了对称 N–B–N 核、非对称 O–B–N 核及进一步延伸的 O–B–N–B–N 双硼核。

| 分子 | 器件 EL 峰（nm） | EL FWHM（nm） | EQEmax |
|---|---:|---:|---:|
| OBN | 437 | 44 | 15.7% |
| NBN | 452 | 40 | 23.02% |
| ODBN | 446 | 54 | 24.15% |

出处：Wiki `jin-2023-odbn` [^1,^3]；record_id `wiki:jin-odbn-obn-width`、`wiki:jin-odbn-nbn-width`、`wiki:jin-odbn-odbn-width`。

ODBN 的跨环境变化尤其明显：

- \(10^{-5}\ \mathrm{mol/L}\) 甲苯溶液中，PL 为 **429 nm／26 nm**。
- 计算 S₁–T₂ SOC 为 **0.78 cm⁻¹**。
- DBFDPO／10 wt% 直接器件中，EL 为 **446 nm／54 nm**，CIE 为 **(0.15, 0.10)**，峰值 EQE 为 **24.15%**。

由溶液到器件，峰位红移 17 nm，FWHM 增至原来的 **2.08 倍**。

出处：Wiki `jin-2023-odbn` [^1,^3]。

这里必须区分两个“超过两倍”的比较口径。BO-SAC／BN-SAC 是同一溶液环境下的核结构比较，而 ODBN 的两倍展宽属于同一分子从溶液 PL 到器件 EL 的变化。ODBN 与 NBN 的器件带宽实际为 54／40 nm，即 1.35 倍。

### （2）高掺量氧桥受体和堆积异构体

| 分子 | 溶液 PL／FWHM（nm） | 30% mCBP 膜 FWHM／PLQY | PPT／30 wt% 直接器件 EL | EQEmax／EQE₁₀₀₀ |
|---|---:|---:|---:|---:|
| 3TBO | 462／39 | 47 nm／78.4% | 484 nm | 17.3%／10.3% |
| 5TBO | 457／44 | 43 nm／96.7% | 484 nm | 26.2%／16.7% |

出处：Wiki `obn-obo-acylation-packing-blue` [^8]、`meng-2022-3tbo-5tbo`。

另一组 BO-oMeCz／BO-mMeCz／BO-pMeCz 通过甲基位置改变分子堆积及分子间 CT。对位异构体 BO-pMeCz 实现 **435 nm／45 nm、CIE (0.170, 0.088)、EQEmax 31.75%**，邻位和间位异构体的峰值 EQE 分别为 16.36% 和 16.03%。

出处：Wiki `obn-obo-acylation-packing-blue` [^3]、`liu-2025-bo-mecz-packing`。

这些体系说明，氧桥能够帮助获得较短波长或较高效率，但固态中的分子间电荷转移、局部极化环境和堆积方式仍可能使带宽停留在 40–50 nm 以上。

---

# 三、怎样在引入氧桥或羰基时实现严格小于 30 nm 的深蓝 EL？

从上述反例和成功案例归纳，至少需要同时考虑以下三个结构准则。

1. **将氧桥或羰基纳入刚性的共价稠合 MR 骨架。** 限制低频扭转、外围芳基旋转和激发态结构重组。
2. **维持交替局域化的短程共振拓扑。** 尽量避免氧桥受体与独立、强烈扭曲的外围强给体形成占主导地位的 LRCT 发射态。
3. **同时控制分子间作用和三重态通道。** 降低固态分子间 CT、聚集及环境非均匀展宽，同时通过适当的羰基轨道混合或协同共振调节 SOC 和三重态回收。

出处：Wiki `obn-obo-acylation-packing-blue` [^1–^9]、`yang-preprint-bo-bn-sac-core` [^2,^4]、`jin-2023-odbn` [^1,^3]。

## 策略一：DABNA 后期区域选择性酰化并环

代表分子为 **p-tBu-DABNA-CO-TBP**。

该路线在既有 DABNA 多重共振骨架上进行区域选择性酰化，再形成羰基稠环，在保持结构刚性的同时引入有利于 SOC 的轨道成分。

| 分子 | 计算 S₁–T₁ SOC（cm⁻¹） |
|---|---:|
| p-tBu-DABNA | 0.046 |
| p-tBu-DABNA-CO | 0.367 |
| p-tBu-DABNA-CO-TBP | 0.434 |

最终产物的 SOC 约为母体的 **9.43 倍**。

其发光性能为：

- 1 wt% PhCzBCz 薄膜 PL **454 nm／22 nm**。
- PPF 发光层、m4TCzPhBN 敏化器件 EL **451 nm／29 nm**。
- 峰值 EQE **27.9%**，1,000 cd/m² 时 EQE **11.6%**。

该分子满足严格的深蓝 EL FWHM <30 nm 条件，但高效率结果对应敏化架构。

出处：Wiki `matsumuro-2026-acylation` [^1,^3]、`obn-obo-acylation-packing-blue` [^1,^9]。

## 策略二：BN 与 BOCz 共价桥连，形成协同多重共振

代表分子为 **BNCz-BOCz 和 BNA-BOCz**。

这种设计将硼氮单元与硼氧咔唑单元共价整合，使两套共振单元协同参与激发态分布，降低形成独立扭曲 D–A 长程 CT 发射态的风险。

| 分子 | 器件架构 | EL 峰（nm） | EL FWHM（nm） | EQEmax |
|---|---|---:|---:|---:|
| BNCz-BOCz | 直接 | 478 | 23 | **40.2%** |
| BNCz-BOCz | 超荧光 | 当前通道未记载该项 | 27 | **42.6%** |
| BNA-BOCz | 直接 | 455 | 23 | **36.9%** |
| BNA-BOCz | 超荧光 | 454 | 27 | **40.7%** |

出处：Wiki `he-2026-bridged-bocz` [^1]；record_id `wiki:he-2026-bridged-bocz-1`、`wiki:he-2026-bridged-bocz-2`、`wiki:he-2026-bridged-bocz-3`、`wiki:he-2026-bridged-bocz-4`。

**这里有一处值得校正的 Wiki 口径差异。** 跨文献专题将两种桥连分子概括为约 455 nm，但研究检索台保存的具体器件表行给出 BNCz-BOCz 直接器件为 **478 nm、CIE (0.10, 0.21)**，BNA-BOCz 为 **455 nm、CIE (0.15, 0.08)**。因此，若严格要求深蓝色坐标，应优先将 BNA-BOCz 作为成功案例。

两种材料在 1 wt% SiTrzCz₂ 膜中的 k_RISC 分别为 **0.5×10⁵、1.7×10⁵ s⁻¹**。

出处：record_id `wiki:he-2026-bridged-bocz-1`、`wiki:he-2026-bridged-bocz-3`、`xlsx:实验性质:24321`、`xlsx:实验性质:24329`。

## 策略三：单硼刚性羰基终端与外部敏化剂分工

前述 CO-DABNA 本身也构成第三种达到目标的方案：

- t-DABNA 经羰基锁定后，甲苯 PL 达到 **445 nm／18 nm**。
- 直接器件达到 **449 nm／21 nm**，峰值 EQE 为 8.3%。
- 加入 15 wt% 3Cz2BN 敏化剂后，3 wt% CO-DABNA 终端仍保持 **449 nm／22 nm**，峰值 EQE 提升至 **22.8%**。

这种设计证明，终端发射体可以专门承担深蓝窄带与快速辐射功能，将较慢的三重态回收交给敏化剂。

出处：Wiki `zheng-2025-co-bczbn-dabna` [^1,^3]；record_id `wiki:deepblue8-codabna-dir-width`、`wiki:deepblue8-codabna-hf-width`、`wiki:deepblue8-codabna-hf-eqe`。

---

# 四、综合判断

| 设计路线 | 主导电子效应 | 光谱后果 | 动力学与器件后果 |
|---|---|---|---|
| 单硼外围羰基锁定 | 抑制芳胺共轭及结构弛豫 | 蓝移15–20 nm，收窄5–6 nm | k_r 显著增加，ΔE_ST 增大，适合敏化终端 |
| 双硼饱和桥锁定 | 几何平面化，带隙增大 | 蓝移11 nm，收窄9 nm | ΔE_ST 增至0.19 eV，直接器件滚降仍严重 |
| 多硼核心羰基并环 | LUMO 优先稳定，高阶态耦合增强 | 红移35–52 nm，nm 带宽增加 | ΔE_ST 缩小，k_RISC 达10⁵–10⁶ s⁻¹，可直接发光 |
| BO 核连接外围强给体 | LRCT 成分增强 | 同为478 nm时，53 对20 nm | ΔE_ST、k_RISC 出现显著分叉 |
| 稠合酰化或 BN–BO 协同共振 | 保持刚性和短程局域共振 | 深蓝 EL 22–29 nm | 可同时获得较高 EQE，部分体系无需敏化 |

出处：Wiki `carbonyl-shift-reversal` [^1–^9]、`obn-obo-acylation-packing-blue` [^1–^9]，具体数值见上述各节对应记录。

**最终设计判据是同时检查前线轨道的相对稳定化幅度、激发态的空间拓扑、振动重组、高阶三重态耦合以及固态堆积。** 羰基和氧桥只是实现这些调控的结构工具。真正能够兼顾深蓝、窄带和高效率的分子，需要在保持短程多重共振发射的前提下，独立解决三重态回收及固态展宽问题。

本回答仅使用指定 Wiki 词条、目录及只读研究检索台。单硼精确轨道移动量、COB2 完整轨道能级、部分高阶 SOC 数值及多溶剂致变色数据在当前通道中未获得可核查记录，均未作猜测性补填。