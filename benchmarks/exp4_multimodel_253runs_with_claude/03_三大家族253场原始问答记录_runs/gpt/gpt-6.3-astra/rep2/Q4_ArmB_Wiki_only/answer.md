# 一、核心结论

两条经验策略出现反转的根本原因，是**几何刚性、前线轨道能级、激发态电荷转移性质和三重态回收动力学并不总是同步变化**。

- **羰基并环**既能抑制外围芳胺的构象弛豫，也能作为电子受体稳定 LUMO。两种作用的相对强弱决定蓝移或红移；羰基引入的高阶三重态耦合则进一步决定直接器件的效率滚降。
- **氧桥替氮桥**能够调节电子结构，但如果破坏原有短程电荷转移（SRCT），使外围强给体与硼氧受体形成长程电荷转移（LRCT），或者增强固态分子间电荷转移，反而会显著展宽发射谱。

因此，真正具有跨体系指导意义的设计准则，是**维持刚性、局域、交替分布的多重共振激发态，同时独立优化三重态回收通道及固态堆积**。

出处：Wiki `carbonyl-shift-reversal` [^1–^9]；`obn-obo-acylation-packing-blue` [^1–^9]。

---

# 二、羰基并环为什么在单硼与多硼体系中产生相反色移？

## 2.1 五组配对实验及一个饱和桥对照

以下首先统一比较室温稀甲苯中的 PL，避免把薄膜极化、器件微腔及敏化剂贡献混入分子本征色移。

| 母体 → 修饰产物 | 母体 PL 峰/FWHM | 产物 PL 峰/FWHM | 峰位变化 | FWHM 变化 |
|---|---:|---:|---:|---:|
| BCz-BN → CO-BCzBN | 482/22 nm | 462/16 nm | **−20 nm** | −6 nm |
| t-DABNA → CO-DABNA | 460/23 nm | 445/18 nm | **−15 nm** | −5 nm |
| v-DABNAMe → CO-v-DABNAMe | 468/15 nm | 503/21 nm | **+35 nm** | +6 nm |
| v-DABNAMe → CO-v-DABNAPh | 468/15 nm | 508/21 nm | **+40 nm** | +6 nm |
| B2 → COB2 | 455/31 nm | 507/35 nm | **+52 nm** | +4 nm |
| B2 → AcB2，饱和桥对照 | 455/31 nm | 444/22 nm | **−11 nm** | −9 nm |

条件为甲苯约 \(10^{-5}\) mol/L、298 K。负值表示蓝移，正值表示红移。

出处：Wiki `zheng-2025-co-bczbn-dabna` [^1]；`zheng-2026-carbonyl-v-dabna` [^2,^6]；`chen-2026-cob2` [^1–^3]；`carbonyl-shift-reversal` [^1–^3]。结构化记录 `wiki:device8-acb2-tol-pl`、`wiki:device8-acb2-tol-plwidth`。

**最有诊断价值的是 B2、AcB2、COB2 三者。** 同一个双硼母核，饱和桥锁定使其蓝移11 nm、收窄9 nm，羰基锁定却红移52 nm。两种桥连产物之间相差63 nm，说明仅凭平面化或刚性增强无法解释羰基化的颜色。

出处：Wiki `chen-2026-cob2` [^1,^2]，上述三组溶液记录。

## 2.2 单硼体系：外围供电子共轭削弱，光学带隙增大

Zheng 等的单硼体系中，羰基桥锁定外围结构，削弱芳胺供电子共轭及其激发态构象弛豫。其结果是吸收、发射同步蓝移，发射带宽收窄。

| 分子 | 吸收峰 | PL峰 | FWHM | ΔE_ST |
|---|---:|---:|---:|---:|
| BCz-BN | 467 nm | 482 nm | 22 nm | 0.16 eV |
| CO-BCzBN | 453 nm | 462 nm | 16 nm | 0.22 eV |
| t-DABNA | 444 nm | 460 nm | 23 nm | 0.18 eV |
| CO-DABNA | 436 nm | 445 nm | 18 nm | 0.22 eV |

由此得到：

- BCz-BN 羰基化后，ΔE_ST **增加0.06 eV**。
- t-DABNA 羰基化后，ΔE_ST **增加0.04 eV**。
- 根据 \(E=1239.84/\lambda\) 换算，两组 PL 峰光子能量分别提高约 **0.111 eV、0.091 eV**。这是由发射峰换算的能量变化，不能直接当作 HOMO–LUMO 能隙变化。

出处：Wiki `zheng-2025-co-bczbn-dabna` [^1]；`carbonyl-shift-reversal` [^1,^7–^9]；检索台 `wiki:deepblue8-cobczbn-film-spec-pl`、`wiki:deepblue8-cobczbn-film-risc`、`wiki:deepblue8-tdabna-co-film-plqy`、`wiki:deepblue8-codabna-film-plqy` 的表格行摘录。

**单硼体系各自 HOMO、LUMO 的绝对值及精确下移幅度，当前通道未记载该项。** 能够核实的是外围芳胺共轭削弱、光学带隙增大及 ΔE_ST 增大的方向，不能由 PL 峰反推出两条轨道各自的移动量。

## 2.3 多硼 v-DABNA 体系：LUMO 稳定幅度超过 HOMO

该组提供了相当完整的能级证据。HOMO 来自无水二氯甲烷中的循环伏安测量，LUMO 由 HOMO 和吸收起始光学能隙推算。

| 分子 | HOMO / eV | LUMO / eV | HOMO 相对移动 | LUMO 相对移动 | 两轨道能级差 |
|---|---:|---:|---:|---:|---:|
| v-DABNAMe | −5.07 | −2.44 | — | — | 2.63 eV |
| CO-v-DABNAMe | −5.40 | −2.97 | −0.33 eV | **−0.53 eV** | 2.43 eV |
| CO-v-DABNAPh | −5.44 | −3.03 | −0.37 eV | **−0.59 eV** | 2.41 eV |

两种羰基衍生物的 LUMO 分别比 HOMO 多稳定0.20和0.22 eV，故净带隙缩小。对应吸收峰由460 nm 移至493、498 nm，PL 峰由468 nm 移至503、508 nm。

DFT 前线轨道仍呈现 MR 特征的交替局域分布。因此，这里可以在保留多重共振性质的同时，通过羰基参与受体轨道实现大幅红移。

出处：Wiki `zheng-2026-carbonyl-v-dabna` [^1,^2,^5–^7]；`carbonyl-shift-reversal` [^7–^9]。

需要注意，CO-v-DABNAMe 相对母体除了增加两个桥连羰基，下方 N-苯基也换成了 N-Mes。该组配对存在取代基变化，不能把全部差值严格归因于羰基一个变量。

出处：Wiki `carbonyl-lock-green` [^1–^4]。

## 2.4 B2、AcB2、COB2：单纯几何锁定与电子受体锁定的直接区分

检索台保留的光物理表格摘录给出了以下数据。

| 参数 | B2 | AcB2 | COB2 |
|---|---:|---:|---:|
| 吸收峰 / nm | 433 | 425 | 482 |
| PL 峰 / nm | 455 | 444 | 507 |
| FWHM / nm | 31 | 22 | 35 |
| FWHM / eV | 0.18 | 0.13 | 0.16 |
| S₁ / eV | 2.73 | 2.79 | 2.45 |
| T₁ / eV | 2.56 | 2.60 | 2.35 |
| ΔE_ST / eV | 0.17 | 0.19 | 0.10 |
| HOMO / eV | −5.09 | −5.04 | 未完整收录 |
| LUMO / eV | −2.36 | −2.25 | 未完整收录 |

出处：Wiki `chen-2026-cob2` [^1,^2]；检索台 `wiki:device8-b2-tol-pl`、`wiki:device8-acb2-tol-pl`、`wiki:device8-acb2-tol-plwidth`、`wiki:device8-cob2-tol-pl`、`wiki:device8-cob2-tol-plwidth` 的原表行摘录。

### 饱和桥 AcB2

相对于 B2：

- HOMO 上移0.05 eV，LUMO 上移0.11 eV，能隙扩大0.06 eV。
- S₁ 上升0.06 eV，T₁ 上升0.04 eV。
- ΔE_ST 从0.17增至0.19 eV。
- 发射蓝移11 nm，能量带宽从0.18降至0.13 eV。

这符合几何锁定抑制弛豫、收窄发射带的表现，但没有表现出缩小单三重态能隙的优势。

### 羰基桥 COB2

相对于 B2：

- S₁ 降低0.28 eV，T₁ 降低0.21 eV。
- ΔE_ST 从0.17降至0.10 eV，缩小0.07 eV。
- 发射红移52 nm，能量带宽却缩小0.02 eV。

COB2 的 HOMO/LUMO 绝对值及 AcB2 的具体瞬态速率常数，**当前通道未记载该项**。已有数据足以区分两种锁定方式对激发态能量和 ΔE_ST 的相反影响。

---

# 三、为什么单硼体系提高辐射速率仍依赖敏化，而多硼体系能够直接高效发光？

## 3.1 单硼羰基化提高了快速辐射能力，但 RISC 仍慢

以下按同一篇羰基化研究的表格行比较，薄膜采用 PhCzBCz、1 wt% 发射体，298 K、氮气条件。

| 分子 | PLQY | τₚ / ns | τ_d / μs | \(k_r\) / 10⁷ s⁻¹ | \(k_{\rm RISC}\) / 10⁴ s⁻¹ |
|---|---:|---:|---:|---:|---:|
| BCz-BN | 91% | 6.8 | 100.4 | 10.2 | 1.4 |
| CO-BCzBN | 97% | 4.0 | 65.9 | 23.5 | 1.6 |
| t-DABNA | 88% | 7.5 | 93.7 | 6.0 | 2.1 |
| CO-DABNA | 93% | 3.1 | 31.2 | 24.6 | 3.9 |

出处：Wiki `zheng-2025-co-bczbn-dabna` [^1]；检索台 `wiki:deepblue8-cobczbn-film-spec-pl`、`wiki:deepblue8-cobczbn-film-risc`、`wiki:deepblue8-tdabna-co-film-plqy`、`wiki:deepblue8-tdabna-co-film-risc`、`wiki:deepblue8-codabna-film-plqy`、`wiki:deepblue8-codabna-film-risc`。其中 \(k_r\) 按结构化记录保留的表格行及速率量级还原，CO-BCzBN 的 RISC 记录另带指数待核标记。

这里有两个显著不同的变化：

1. **单重态辐射显著加快。** CO-BCzBN 的 \(k_r\) 提高约2.30倍，CO-DABNA 提高约4.10倍。
2. **三重态回收改善有限。** 对应 \(k_{\rm RISC}\) 仅提高约1.14倍和1.86倍，仍停留在 \(10^4\ \mathrm{s^{-1}}\) 量级。

尤其 CO-BCzBN 的 PLQY 已达97%，延迟寿命仍长达65.9 μs。它可以高效发出已进入 S₁ 的激子，但电激发产生的大量三重态仍需等待较慢的 RISC。

羰基带来的 SOC 增强可以部分抵消 ΔE_ST 增大的不利作用，因此两种分子的 RISC 仍有所提高；但这些改善不足以消除高亮度下的三重态积累风险。

出处：同上，特别是 `wiki:deepblue8-codabna-film-risc`；Wiki `carbonyl-shift-reversal` [^7–^9]。

## 3.2 多硼羰基化反过来以加速三重态回收为主要收益

### （1）单三重态能隙缩小

| 分子 | 实验 ΔE_ST，77 K 起始边 | SCS-CC2 计算 ΔE_ST | 计算 S₁–T₃ SOC |
|---|---:|---:|---:|
| v-DABNAMe | 26 meV | 37 meV | 0.134 cm⁻¹ |
| CO-v-DABNAMe | 14 meV | 31 meV | 0.456 cm⁻¹ |
| CO-v-DABNAPh | 15 meV | 34 meV | 0.552 cm⁻¹ |

实验 ΔE_ST 由77 K 荧光和磷光起始能之差得到。理论计算采用 B3LYP/6-31G(d,p) 几何结构上的 SCS-CC2，二者不能混成同一种测量值。

S₁–T₃ SOC 分别提高至母体的 **3.40倍和4.12倍**。尤其值得注意的是，CO-v-DABNAPh 与母体的 S₁–T₁ SOC 均为0.028 cm⁻¹。

这说明动力学改善的重要来源是高阶三重态参与。羰基氧附近的差分密度、部分 \(n\!-\!\pi^\ast\) 混合、较小的计算 T₂–T₁ 间隔及增强的 S₁–T₃ SOC，共同支持高三重态辅助 RISC 的解释。

出处：Wiki `zheng-2026-carbonyl-v-dabna` [^2,^7]。

### （2）辐射速率与 RISC 呈现不同的优化方向

| 分子 | PhCzBCz 膜 PLQY | τₚ / ns | τ_d / μs | \(k_r\) / 10⁷ s⁻¹ | PhCzBCz 中 \(k_{\rm RISC}\) / 10⁵ s⁻¹ | DMIC-TRZ 中 \(k_{\rm RISC}\) / 10⁵ s⁻¹ |
|---|---:|---:|---:|---:|---:|---:|
| v-DABNAMe | 92% | 4.6 | 5.4 | 16.1 | 2.3 | 5.6 |
| CO-v-DABNAMe | 98% | 6.3 | 4.5 | 6.7 | 5.2 | 8.4 |
| CO-v-DABNAPh | 99% | 6.0 | 4.7 | 6.1 | 5.8 | 9.1 |

两种主体中均为1 wt% 发射体。PhCzBCz 膜在298 K、氮气条件下测试，RISC 根据量子产率和寿命推导。

出处：Wiki `zheng-2026-carbonyl-v-dabna` [^2,^6]；检索台 `wiki:cvl-v-sol-fw`、`wiki:cvl-co-me-phczbcz-krisc`、`wiki:cvl-co-ph-phczbcz-krisc` 的表格行摘录。\(k_r\) 同样依据保留的表格行及速率量级还原。

这里出现了与单硼体系相反的速率变化：

- 单硼羰基化使 \(k_r\) 增大，ΔE_ST 也增大。
- 多硼羰基化使 \(k_r\) 降低，ΔE_ST 却缩小，高阶 SOC 增强，\(k_{\rm RISC}\) 显著提高。
- 在实际采用的 DMIC-TRZ 主体中，CO-v-DABNAPh 的 \(k_{\rm RISC}\) 达 \(9.1\times10^5\ \mathrm{s^{-1}}\)，已接近 \(10^6\ \mathrm{s^{-1}}\)。

由此可见，高效率与低滚降需要同时考虑激子产生、辐射和三重态清空。只追求最大的 \(k_r\)，不能保证高亮度 OLED 性能。

### （3）COB2 的 T₂ 辅助通道

COB2 在 SF3-TRZ、3 wt% 掺杂膜中的室温数据为：

- PLQY **97%**；
- 延迟寿命 **0.8 μs**；
- \(k_{\rm RISC}=1.7\times10^6\ \mathrm{s^{-1}}\)；
- ΔE_ST 为0.10 eV。

研究将加速的自旋翻转与 T₂ 参与联系起来。它的 ΔE_ST 明显大于 CO-v-DABNA 系列的14–15 meV，但 RISC 仍然更快，再次说明 ΔE_ST 不是决定 RISC 的唯一参数。

COB2 的 S₁–T₂ SOC 精确矩阵元、T₂–T₁ 能量间隔及 \(k_r\) 数值，**当前通道未记载该项**。

出处：Wiki `chen-2026-cob2` [^1–^3]；检索台 `wiki:device8-cob2-film-plqy`、`wiki:device8-cob2-film-risc`、`wiki:device8-cob2-tol-pl`。

---

## 3.3 直接 OLED 与敏化 OLED 的实际滚降对照

以下 EQE 均为外量子效率。定义1,000 cd/m² 相对效率滚降为

\[
R_{1000}=
\left(1-\frac{\mathrm{EQE}_{1000}}
{\mathrm{EQE}_{\max}}\right)\times100\%.
\]

### 单硼蓝光体系

| 发射体及器件 | EL 峰/FWHM | EQE_max | EQE_100 | EQE_1000 | 相对滚降 |
|---|---:|---:|---:|---:|---:|
| CO-BCzBN，1 wt% 直接 | 466/23 nm | 35.1% | 18.0% | 7.0% | **80.1%** |
| CO-BCzBN，4TCzBN 敏化 | 465/27 nm | 37.9% | 35.0% | 26.7% | 29.6% |
| CO-DABNA，3 wt% 直接 | 449/21 nm | 8.3% | 2.0% | — | — |
| CO-DABNA，3Cz2BN 敏化 | 449/22 nm | 22.8% | 14.5% | 9.3% | 59.2% |

两套敏化配方分别为：

- PhCzBCz + 35 wt% 4TCzBN + 1 wt% CO-BCzBN；
- PhCzBCz + 15 wt% 3Cz2BN + 3 wt% CO-DABNA。

出处：Wiki `zheng-2025-co-bczbn-dabna` [^3]；检索台 `wiki:deepblue8-cobczbn-dir-eqe`、`wiki:deepblue8-cobczbn-dir-eqe1000`、`wiki:deepblue8-cobczbn-hf-eqe1000`、`wiki:deepblue8-codabna-dir-eqe100`、`wiki:deepblue8-codabna-hf-eqe1000` 及对应 `el`、`width` 记录。

CO-BCzBN 最能说明问题。直接器件峰值已经达到35.1%，但到1,000 cd/m² 仅剩7.0%；加入敏化剂后，同亮度 EQE 提高至26.7%，约为直接器件的3.81倍。

CO-DABNA 的直接器件在100 cd/m² 就已经从8.3%降至2.0%，相对滚降75.9%。原表在1,000 cd/m² 处为破折号，**不能填为0%，也不能外推滚降值**。

敏化层可以承担更多三重态收集与转换，再向终端发射体传递单重态能量，从而减轻终端分子慢 RISC 所造成的激子积累及湮灭风险。这是该组高亮度效率依赖敏化的合理动力学解释。

### 多硼及饱和桥体系

| 发射体 | 直接发光层 | EL 峰/FWHM | EQE_max | EQE_1000 | 相对滚降 |
|---|---|---:|---:|---:|---:|
| v-DABNAMe | DMIC-TRZ，1 wt% | 476/25 nm | 27.0% | 21.6% | 20.0% |
| CO-v-DABNAMe | DMIC-TRZ，1 wt% | 516/26 nm | 35.3% | 34.1% | **3.4%** |
| CO-v-DABNAPh | DMIC-TRZ，1 wt% | 520/26 nm | 36.2% | 34.8% | **3.9%** |
| B2 | mCP，2 wt% | 464/39 nm | 11.2% | 3.5% | 68.8% |
| AcB2 | mCP，2 wt% | 454/29 nm | 10.1% | 2.7% | 73.3% |
| COB2 | SF3-TRZ，3 wt% | 532/47 nm | 37.3% | 27.6% | 26.0% |

出处：Wiki `zheng-2026-carbonyl-v-dabna` [^3,^6,^8]；`chen-2026-cob2` [^5,^6]；检索台 `wiki:device8-b2-eqe`、`wiki:device8-b2-eqe1000`、`wiki:device8-acb2-eqe`、`wiki:device8-acb2-eqe1000`、`wiki:device8-cob2-eqe`、`wiki:device8-cob2-eqe1000` 及对应光谱记录。

有三点需要区分：

1. **CO-v-DABNA 是最严格的低滚降证据。** 三个分子使用相同主体、相同掺量、30 nm 二元发光层，羰基化后高亮度 EQE 从21.6%提高到34.1%和34.8%，相对滚降压到4%以内。
2. **AcB2 的几何锁定改善了光谱，却没有改善器件动力学表现。** 同一 mCP、2 wt% 条件下，EL 收窄10 nm，但峰值和高亮度 EQE 均略低于 B2。
3. **COB2 的高效率证据成立，但存在主体及掺量变化。** 其26.0%的滚降优于 B2/AcB2，却不能等同于 CO-v-DABNA 的约3%–4%滚降。

此外，DMIC-TRZ 可以向发射体进行能量转移，但该组发光层只有主体和发射体两种组分，没有另加第三种 TADF 敏化剂。文献计算的主体至发射体 FRET 效率依次为61.6%、67.4%、68.1%，后两者水平发射偶极比例为83%、85%。这些因素也有助于提高器件效率。

出处：Wiki `zheng-2026-carbonyl-v-dabna` [^3,^6,^8]。

### 寿命数据不能与最高效率器件混用

| 体系 | 初始亮度 | 寿命终点 | 寿命 |
|---|---:|---|---:|
| v-DABNAMe | 1,000 cd/m² | 实测 LT50 | 19 h |
| CO-v-DABNAMe | 1,000 cd/m² | 实测 LT50 | 80 h |
| CO-v-DABNAPh | 1,000 cd/m² | 实测 LT50 | 94 h |
| COB2，另制敏化器件 | 1,000 cd/m² | LT95 | 约214 h |

前三者属于另制寿命器件，峰值 EQE 分别为17.1%、27.6%、29.6%。COB2 的214 h 属于敏化器件，不能作为37.3%直接器件的寿命，也不能将 LT95 与 LT50 直接比较。214 h 的具体实测或外推方式，当前通道未明确记载。

出处：Wiki `zheng-2026-carbonyl-v-dabna` [^3]；`carbonyl-lock-green` [^4]；`chen-2026-cob2` [^6]；`wiki:device8-cob2-sens-life-lt95`。

---

# 四、波长半峰宽增加，是否意味着能量带宽一定增加？

**不一定。两个多硼系列给出了不同答案。**

| 分子 | 稀甲苯 PL 峰 | FWHM / nm | FWHM / eV |
|---|---:|---:|---:|
| v-DABNAMe | 468 nm | 15 | 0.083 |
| CO-v-DABNAMe | 503 nm | 21 | 0.103 |
| CO-v-DABNAPh | 508 nm | 21 | 0.099 |
| B2 | 455 nm | 31 | 0.18 |
| AcB2 | 444 nm | 22 | 0.13 |
| COB2 | 507 nm | 35 | 0.16 |

出处：Wiki `zheng-2026-carbonyl-v-dabna` [^2,^6]；检索台 `wiki:device8-b2-tol-pl`、`wiki:device8-acb2-tol-plwidth`、`wiki:device8-cob2-tol-plwidth`。

对于较窄的光谱，可以用

\[
|\Delta E|\approx
\frac{1239.84}{\lambda_{\mathrm{peak}}^2}\Delta\lambda
\]

理解波长宽度与能量宽度的非线性关系，其中波长单位为 nm，能量单位为 eV。

- **CO-v-DABNA 系列**的波长宽度增加40%，能量宽度分别增加约24.1%和19.3%。确实存在能量展宽，但幅度小于 nm 口径所显示的变化。
- **COB2** 的波长宽度从31增至35 nm，增加12.9%，能量宽度却从0.18降至0.16 eV，缩小11.1%。

以上采用 Wiki 或结构化表格记载的 eV 数值，不用近似公式覆盖原始记录。光谱是否进行了波长到能量坐标的强度雅可比校正、具体归一化方法，当前通道未记载该项。

还应区分溶液 PL、薄膜 PL 与器件 EL。v-DABNAMe → CO-v-DABNAMe 在 DMIC-TRZ 膜中从475/20 nm 变为516/26 nm，薄膜展宽6 nm，而直接器件仅从476/25 nm 变为516/26 nm，EL 展宽1 nm。

出处：Wiki `carbonyl-lock-green` [^2,^3]。

**关于溶剂致变色**，当前允许通道没有完整记录上述羰基系列在不同极性溶剂中的峰位序列、极性拟合斜率及最大位移，因而不能定量断言其正负溶剂致变色或增强倍数。现有证据支持 CO-v-DABNA 保留 MR 交替局域轨道以及部分 \(n\!-\!\pi^\ast\) 混合，但不能直接代替溶剂致变色实验证据。

出处：Wiki `zheng-2026-carbonyl-v-dabna` [^2,^7]。

---

# 五、BO 核与 BN 核为何在相同给体、相同峰位下仍产生两倍以上谱宽差异？

## 5.1 最严格的控制变量实验：BO-SAC 对 BN-SAC

Yang 等将相同的螺环吖啶强给体 SAC 接到 BO 与 BN 两种 MR 受体核心。

| 参数 | BO-SAC | BN-SAC |
|---|---:|---:|
| 外围给体 | SAC | SAC |
| 室温甲苯 PL 峰 | **478 nm** | **478 nm** |
| PL FWHM | **53 nm** | **20 nm** |
| 77 K 起始边 ΔE_ST | **0.58 eV** | **0.08 eV** |
| 延迟寿命 | 2.03 μs | 1.02 μs |
| 推导 \(k_{\rm RISC}\) | \(0.18\times10^7\ \mathrm{s^{-1}}\) | \(1.96\times10^7\ \mathrm{s^{-1}}\) |
| 主要激发态特征 | LRCT 成分较强 | 较局域的 SRCT |

出处：Wiki `yang-preprint-bo-bn-sac-core` [^1–^4]；`obn-obo-acylation-packing-blue` [^5,^6]。

由此得到三个直接比值：

- BO-SAC 的半峰宽为 BN-SAC 的 **2.65倍**；
- ΔE_ST 为 **7.25倍**；
- BN-SAC 的推导 RISC 速率约为 BO-SAC 的 **10.89倍**。

两个分子具有完全相同的478 nm 发射峰，因而这里的谱宽差异无法用红移导致的 nm/eV 换算效应解释。

### 机制解释

BO 核改变了核心与外围强给体的电子耦合，使激发态包含更多跨给体—受体的 LRCT 成分。此时外围扭转、激发态几何重组及环境极化更容易参与发射能量分布，谱带随之展宽。

BN-SAC 保留了更局域的 SRCT 特征，因而在相同发射颜色下维持20 nm 的窄带。

这里的 ΔE_ST 分叉还说明，不能简单套用“LRCT 越强，ΔE_ST 必然越小”的经验关系。两种核心的单重态、三重态组成及相关能级排序也发生变化，需要结合 NTO 与自旋轨道耦合计算解释。

出处：Wiki `yang-preprint-bo-bn-sac-core` [^2,^4]。

**证据等级限制：**该研究为未经同行评审的 SSRN 预印本。ΔE_ST 来自77 K 荧光和磷光起始边，\(k_{\rm RISC}\) 由 PLQY 与瞬态参数推导；文章没有 OLED 器件结果。其氟离子检测限也不能当成器件性能。

出处：Wiki `yang-preprint-bo-bn-sac-core` [^3–^5]。

---

## 5.2 固态中的第二种展宽来源：极化及分子间电荷转移

### 案例一：OBN、NBN 与 ODBN

Jin 等以对称 N–B–N 骨架的 NBN 为参照，构建不对称 O–B–N 的 OBN，并进一步延伸为 O–B–N–B–N 的双硼 ODBN。

ODBN 的数据为：

| 测量项目 | 数值 |
|---|---:|
| \(10^{-5}\) mol/L 甲苯 PL | 429 nm |
| 溶液 FWHM | 26 nm |
| 计算 S₁–T₂ SOC | 0.78 cm⁻¹ |
| DBFDPO、10 wt% 直接 EL | 446 nm |
| EL FWHM | **54 nm** |
| CIE | (0.15, 0.10) |
| EQE_max | 24.15% |

同研究的 OBN、NBN 最大 EQE 分别为15.7%、23.02%。

出处：Wiki `jin-2023-odbn` [^1,^3]；`obn-obo-acylation-packing-blue` [^2,^7]。

ODBN 从稀溶液到器件红移17 nm，FWHM 增加28 nm，达到原来的 **2.08倍**。

这说明，氧硼氮拓扑能够同时实现溶液窄带及较强的高阶 SOC，但这些性质不能保证固态 EL 保持窄带。这里比较的是溶液 PL 与掺杂器件 EL，包含主体极化、分子间作用和器件光学环境等多个变量。

### 案例二：BO-oMeCz、BO-mMeCz 与 BO-pMeCz

| 分子 | 最大 EQE | 代表性器件光谱 |
|---|---:|---|
| BO-oMeCz | 16.36% | 当前通道未记载该项 |
| BO-mMeCz | 16.03% | 当前通道未记载该项 |
| BO-pMeCz | **31.75%** | 435 nm / 45 nm |

BO-pMeCz 的 CIE 为(0.170, 0.088)。甲基位置改变分子堆积及分子间 CT，能够显著提高效率，却仍留下45 nm 的宽带。

出处：Wiki `liu-2025-bo-mecz-packing` [^1,^3]。

### 案例三：3TBO 与 5TBO

在 PPT 主体、30 wt% 高掺杂条件下：

| 分子 | 溶液 PL 峰/FWHM | EL 峰 | EQE_max | EQE_1000 |
|---|---:|---:|---:|---:|
| 3TBO | 462/39 nm | 484 nm | 17.3% | 10.3% |
| 5TBO | 457/44 nm | 484 nm | 26.2% | 16.7% |

出处：Wiki `obn-obo-acylation-packing-blue` [^8]。

这三组说明，氧桥结构、高掺杂耐受性、高 EQE、深蓝颜色及窄谱带是需要分别检验的指标。

---

# 六、怎样在引入氧桥或羰基后仍将深蓝 EL 严格控制在30 nm以内？

## 6.1 策略一：在原有 DABNA 局域共振骨架上区域选择性酰化并环

代表分子为 **p-tBu-DABNA-CO-TBP**。

Matsumuro 等采用后期区域选择性酰化，再构建羰基稠环，使羰基嵌入刚性共振框架。

| 分子 | 计算 S₁–T₁ SOC |
|---|---:|
| p-tBu-DABNA | 0.046 cm⁻¹ |
| p-tBu-DABNA-CO | 0.367 cm⁻¹ |
| p-tBu-DABNA-CO-TBP | **0.434 cm⁻¹** |

最终衍生物的 SOC 达到母体的约9.43倍。

对应光谱及器件：

- 1 wt% PhCzBCz 薄膜 PL 为 **454/22 nm**；
- PPF 主体、m4TCzPhBN 敏化器件 EL 为 **451/29 nm**；
- EQE_max 为 **27.9%**；
- 1,000 cd/m² 时 EQE 为 **11.6%**。

出处：Wiki `matsumuro-2026-acylation` [^1,^3]；`obn-obo-acylation-packing-blue` [^1,^9]。

该策略的结构意义是把羰基放在能够参与自旋耦合、同时限制构象重组的位置。它证明羰基引入与深蓝窄谱可以共存，但上述27.9%属于敏化器件。

## 6.2 策略二：BN 与 BOCz 共价桥连，形成协同多重共振

代表分子为 **BNCz-BOCz、BNA-BOCz**。

该策略将 BN 单元与硼氧咔唑单元桥连融合，使两个单元参与连续的局域多重共振，避免形成彼此独立、可大幅扭转的强给体—受体结构。

| 发射体 | 器件模式 | EL 峰 | EL FWHM | EQE_max |
|---|---|---:|---:|---:|
| BNCz-BOCz | 直接 | 478 nm | **23 nm** | **40.2%** |
| BNCz-BOCz | 超荧光 | 当前通道未记载该项 | **27 nm** | **42.6%** |
| BNA-BOCz | 直接 | 455 nm | **23 nm** | **36.9%** |
| BNA-BOCz | 超荧光 | 454 nm | **27 nm** | **40.7%** |

出处：Wiki `he-2026-bridged-bocz` [^1]；检索台 `wiki:he-2026-bridged-bocz-1`、`wiki:he-2026-bridged-bocz-2`、`wiki:he-2026-bridged-bocz-3`、`wiki:he-2026-bridged-bocz-4`。

这里需要纠正 Wiki 综合专题中的一个概括性偏差。专题将两者笼统归为约455 nm 深蓝体系，但结构化 Table 2 行摘录显示：

- BNCz-BOCz 直接器件实际为478/23 nm，CIE (0.10, 0.21)；
- BNA-BOCz 直接器件为455/23 nm，CIE (0.15, 0.08)。

因此，**严格同时要求深蓝峰位、EL FWHM <30 nm 和高效率时，应优先引用 BNA-BOCz**。BNCz-BOCz 则是同拓扑实现极高效率和窄带的补充证据。

## 6.3 策略三：外围羰基锁定配合独立敏化

前述 CO-DABNA 也提供了符合严格深蓝要求的独立例证。

| 条件 | EL 峰/FWHM | EQE_max | EQE_1000 |
|---|---:|---:|---:|
| CO-DABNA 直接 | 449/21 nm | 8.3% | 未报 |
| CO-DABNA + 3Cz2BN 敏化 | **449/22 nm** | **22.8%** | 9.3% |

它表明终端分子可以专门承担深蓝窄带发射，由敏化剂改善三重态利用。代价是依赖三元发光层，而且高亮度滚降仍较明显。

出处：Wiki `zheng-2025-co-bczbn-dabna` [^3]；检索台 `wiki:deepblue8-codabna-dir-width`、`wiki:deepblue8-codabna-hf-width`、`wiki:deepblue8-codabna-hf-eqe1000`。

---

# 七、由跨文献配对得到的结构设计准则

| 设计维度 | 推荐准则 | 关键反例或正例 |
|---|---|---|
| 前线轨道 | 分别评估 HOMO、LUMO 的变化，避免羰基过度稳定核心 LUMO | CO-v-DABNAMe 的 LUMO 下移0.53 eV，发射红移35 nm |
| 激发态拓扑 | 保持刚性、交替局域的 SRCT，抑制独立扭曲给体产生 LRCT | BO-SAC 53 nm，BN-SAC 20 nm |
| 几何锁定 | 限制激发态构象弛豫，同时检查桥连基团是否引入新的低能受体轨道 | AcB2 蓝移11 nm，COB2 红移52 nm |
| 三重态管理 | 同时优化 ΔE_ST、S₁–T₂/T₃ SOC 与实际薄膜 \(k_{\rm RISC}\) | CO-v-DABNAPh 的 S₁–T₃ SOC 为0.552 cm⁻¹ |
| 固态堆积 | 抑制分子间 CT、过强聚集及主体诱导的谱带展宽 | ODBN 由26 nm PL 展宽至54 nm EL |
| 器件验证 | 在实际 EL 条件下核实 <30 nm，并分别报告直接与敏化效率 | BNA-BOCz 直接455/23 nm、36.9%；敏化454/27 nm、40.7% |

出处：Wiki `carbonyl-shift-reversal` [^1–^9]；`obn-obo-acylation-packing-blue` [^1–^9]；`zheng-2026-carbonyl-v-dabna` [^2,^3,^7]；`he-2026-bridged-bocz` [^1]。

**最终判断：** 如果目标是无敏化、低滚降的高效发射，应重点优化羰基参与的高阶三重态通道，CO-v-DABNA 系列是有力证据。如果目标进一步限定为430–460 nm 深蓝、EL FWHM 严格小于30 nm，则更值得优先采用 **BNA-BOCz 式桥连协同共振拓扑**，或者 **DABNA 区域选择性羰基稠环配合敏化**。前者已经给出455 nm、23 nm、36.9%的直接器件结果，后者给出451 nm、29 nm、27.9%的敏化器件结果。

上述结论均限于 Arm B 的 Wiki 和只读检索台。对于未完整收录的单硼前线轨道、COB2 高阶 SOC 矩阵元、AcB2 详细动力学及多溶剂致变色序列，未以推测值补齐。