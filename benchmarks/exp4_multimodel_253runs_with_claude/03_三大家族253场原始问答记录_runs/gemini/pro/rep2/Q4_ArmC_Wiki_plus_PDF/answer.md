# 含硼多重共振（MR-TADF）体系中羰基并环色移反转与硼氧/硼氮谱宽分叉机制

本回答基于 Wiki 知识页与原始 PDF 电子页码回查（Arm C 协同取证）完成。所有数值均区分测量口径（溶液 vs 掺杂膜 vs 器件；直接 vs 敏化；77 K 起始能 onset vs 峰值 maxima；波长尺度 nm vs 能量尺度 eV），对当前授权通道主文 PDF 未逐项披露的底层数据均作明确边界标注。

---

## 一、羰基并环在单硼与多硼母核上的色移及敏化依赖反转

### 1.1 跨文献配对体系光谱、前线轨道与器件数据总览

同一“羰基桥平面化锁定”策略在单硼蓝光母核（`BCz-BN`、`t-DABNA`）与多硼母核（`v-DABNAMe`、`B2`）上产生完全相反的稀甲苯（1.0×10⁻⁵ M，298 K）波长位移，且 `B2 → AcB2 → COB2` 三元对照进一步解耦了**纯粹几何平面化**（饱和亚甲基桥）与**电子结构工程**（羰基桥）的作用。

| 母体 → 衍生物（体系类型） | 稀甲苯 λ_abs / λ_em / FWHM（nm；括号为 eV） | Δλ_em（nm） | CV HOMO / LUMO（eV）〔ΔHOMO / ΔLUMO〕 | ΔE_ST（eV，77 K 口径） | 关键动力学：k_r / k_RISC（薄膜口径） | 器件表现：主机/模式，λ_EL / FWHM，EQE_max/100/1000（%），滚降₁₀₀₀ | 核查出处 |
|---|---|---:|---|---|---|---|---|
| **BCz-BN**（单硼对照） | 467 / 482 / 22 | — | 未分列单独值（CV 能隙 2.58；光学带隙 2.56） | 0.16（onset） | 1 wt% PhCzBCz：10.2×10⁷ / 1.4×10⁴ s⁻¹（PLQY 91%，τ_p 6.8 ns，τ_d 100.4 μs） | 主文 Table 2 未列 BCz-BN 对照行 | Wiki `zheng-2025-co-bczbn-dabna` / `carbonyl-shift-reversal`；`zheng-2025-co-bczbn-dabna.pdf` #page=3,4,6 (Table 1) |
| **CO-BCzBN**（单硼羰基化） | 453 / 462 / 16 | **−20** | −5.35 / −2.72（CV 能隙 2.63；光学带隙 2.66） | 0.22（onset；S₁=2.95, T₁=2.73） | 1 wt% PhCzBCz：23.5×10⁷ / 1.6×10⁴ s⁻¹（PLQY 97%，τ_p 4.0 ns，τ_d 65.9 μs） | 直接（PhCzBCz 1 wt%）：466 / 23 nm，35.1 / 18.0 / 7.0（滚降 80.1%）；HF（+35 wt% 4TCzBN）：465 / 27 nm，37.9 / 35.0 / 26.7（滚降 29.6%） | 同上；`zheng-2025-co-bczbn-dabna.pdf` #page=5,6,7 (Table 1, 2) |
| **t-DABNA**（单硼对照） | 444 / 460 / 23 | — | 未分列单独值（CV 能隙 2.64；光学带隙 2.69） | 0.18（onset） | 1 wt% PhCzBCz：6.0×10⁷ / 2.1×10⁴ s⁻¹（PLQY 88%，τ_p 7.5 ns，τ_d 93.7 μs） | 主文 Table 2 未列 t-DABNA 对照行 | 同上；`zheng-2025-co-bczbn-dabna.pdf` #page=3,4,6 (Table 1) |
| **CO-DABNA**（单硼羰基化） | 436 / 445 / 18 | **−15** | −5.43 / −2.70（CV 能隙 2.73；光学带隙 2.77） | 0.22（onset；S₁=2.83, T₁=2.61） | 1 wt% PhCzBCz：24.6×10⁷ / 3.9×10⁴ s⁻¹（PLQY 93%，τ_p 3.1 ns，τ_d 31.2 μs） | 直接（PhCzBCz 3 wt%）：449 / 21 nm，8.3 / 2.0 / —（1,000 cd/m² 记破折号）；HF（+15 wt% 3Cz2BN）：449 / 22 nm，22.8 / 14.5 / 9.3 | 同上；`zheng-2025-co-bczbn-dabna.pdf` #page=5,6,7 (Table 1, 2) |
| **v-DABNAMe**（多硼对照） | 460 / 468 / 15（0.083 eV） | — | −5.07 / −2.44（能隙 2.63） | 0.026（26 meV，onset） | 1 wt% PhCzBCz：16.1×10⁷ / 2.3×10⁵ s⁻¹（PLQY 92%，τ_p 4.6 ns，τ_d 5.4 μs）；1 wt% DMIC-TRZ：k_RISC=5.6×10⁵ s⁻¹（PLQY 92%） | 二元直接（DMIC-TRZ 1 wt%）：476 / 25 nm，27.0 / — / 21.6（滚降 20.0%）；CIE (0.12, 0.28) | Wiki `zheng-2026-carbonyl-v-dabna` / `carbonyl-shift-reversal`；`zheng-2026-carbonyl-v-dabna.pdf` #page=3,6,7,9 (Table 1, 2) |
| **CO-v-DABNAMe**（多硼羰基化） | 493 / 503 / 21（0.103 eV） | **+35** | −5.40 / −2.97（能隙 2.43）〔−0.33 / **−0.53**〕 | 0.014（14 meV，onset） | 1 wt% PhCzBCz：6.7×10⁷ / 5.2×10⁵ s⁻¹（PLQY 98%，τ_p 6.3 ns，τ_d 4.5 μs）；1 wt% DMIC-TRZ：k_RISC=8.4×10⁵ s⁻¹（PLQY 99%） | 二元直接（DMIC-TRZ 1 wt%）：516 / 26 nm，35.3 / — / 34.1（滚降 **3.4%**）；CIE (0.18, 0.72) | 同上；`zheng-2026-carbonyl-v-dabna.pdf` #page=3,6,7,9 (Table 1, 2) |
| **CO-v-DABNAPh**（多硼羰基化） | 498 / 508 / 21（0.099 eV） | **+40** | −5.44 / −3.03（能隙 2.41）〔−0.37 / **−0.59**〕 | 0.015（15 meV，onset） | 1 wt% PhCzBCz：6.1×10⁷ / 5.8×10⁵ s⁻¹（PLQY 99%，τ_p 6.0 ns，τ_d 4.7 μs）；1 wt% DMIC-TRZ：k_RISC=9.1×10⁵ s⁻¹（PLQY 99%） | 二元直接（DMIC-TRZ 1 wt%）：520 / 26 nm，36.2 / — / 34.8（滚降 **3.9%**）；CIE (0.19, 0.73) | 同上；`zheng-2026-carbonyl-v-dabna.pdf` #page=3,6,7,9 (Table 1, 2) |
| **B2**（双硼对照） | 433 / 455 / 31（0.18 eV） | — | −5.09 / −2.36（E_g=2.73） | 0.17（**maxima**；S₁=2.73, T₁=2.56） | 当前通道主文未印刷 B2 实测 k_r/k_RISC 数值（指向 SI Table S1） | 直接（**mCP 2 wt%**）：464 / 39 nm（0.23 eV），11.2 / — / 3.5（滚降 68.8%）；CIE (0.15, 0.15) | Wiki `chen-2026-cob2` / `carbonyl-shift-reversal`；`chen-2026-cob2.pdf` #page=6,7,8 (Table 1, 2) |
| **AcB2**（双硼**亚甲基桥**对照） | 425 / 444 / 22（0.13 eV） | **−11**（vs B2） | −5.04 / −2.25（E_g=2.79）〔+0.05 / +0.11 vs B2〕 | 0.19（**maxima**；S₁=2.79, T₁=2.60） | 实测 k_RISC = **5.6×10⁴ s⁻¹**（主文未单列 AcB2 之 k_r 与 PLQY，指向 SI Table S1） | 直接（**mCP 2 wt%**）：454 / 29 nm（0.19 eV），10.1 / — / 2.7（滚降 73.3%）；CIE (0.14, 0.09) | 同上；`chen-2026-cob2.pdf` #page=3,6,7,8 (Table 1, 2) |
| **COB2**（双硼**羰基桥**锁定） | 482 / 507 / 35（0.16 eV） | **+52**（vs B2）/ **+63**（vs AcB2） | −5.35 / −2.91（E_g=2.44）〔−0.26 / **−0.55** vs B2；−0.31 / **−0.66** vs AcB2〕 | 0.10（**maxima**；S₁=2.45, T₁=2.35） | 3 wt% SF3-TRZ：k_r^S = **4.0×10⁷ s⁻¹**，**k_RISC = 1.7×10⁶ s⁻¹**（PLQY 97%，τ_d **0.8 μs**） | 直接（**SF3-TRZ 3 wt%**）：532 / 47 nm（0.19 eV），37.3 / — / 27.6（滚降 **26%**）；CIE (0.31, 0.65) | 同上；`chen-2026-cob2.pdf` #page=5,6,7,8 (Table 1, 2) |

> **口径与混杂边界**：
> 1. `zheng-2025-co-bczbn-dabna.pdf` 与 `zheng-2026-carbonyl-v-dabna.pdf` 的 ΔE_ST 取自 77 K 甲苯荧光/磷光**起始能（onset）**之差；而 `chen-2026-cob2.pdf` Table 1 脚注 c 明确 ΔE_ST 取自 77 K 甲苯荧光/磷光**峰值（maxima）**之差，跨文献绝对值不可直接等同相减。
> 2. `zheng-2026` 中从 `v-DABNAMe` 到 `CO-v-DABNAMe` 在并入两个桥连羰基的同时还将下方 N-苯基换成了 N-Mes，并非纯粹单一官能团变量；另其寿命数据（LT50 从 19 h 增至 80 h @ 1,000 cd/m²）来自单独寿命样品，主文未完整披露层序与掺量（Wiki `carbonyl-lock-green` / `zheng-2026-carbonyl-v-dabna`；`zheng-2026-carbonyl-v-dabna.pdf` #page=3,9）。
> 3. `chen-2026-cob2.pdf` 直接器件使用了不同主体与掺量（蓝光 `B2/AcB2` 为 `mCP` 2 wt%，绿光 `COB2` 为 `SF3-TRZ` 3 wt%），且 `LT95 ≈ 214 h @ 1,000 cd/m²` 来自另行制备的**敏化器件**而非二元直接器件（`chen-2026-cob2.pdf` #page=7,8）。
> 4. `zheng-2025-co-bczbn-dabna.pdf` 主文未逐项列出母体 `BCz-BN`/`t-DABNA` 的单独 CV HOMO/LUMO 绝对值（仅给 CV 能隙与光学带隙对照），亦未列出 `BCz-BN`/`CO-BCzBN` 的具体 SOC 矩阵元数值（仅列 `t-DABNA`/`CO-DABNA` 数值，余见 SI）；当前通道未记载该两项主文细分数值（`zheng-2025-co-bczbn-dabna.pdf` #page=3,4）。

---

### 1.2 为何单硼母核蓝移收窄、多硼母核却大幅红移？——轨道位点与 ΔHOMO/ΔLUMO 反转机制

1. **单硼蓝光母核（`BCz-BN → CO-BCzBN`、`t-DABNA → CO-DABNA`）——削弱 HOMO 芳胺供电子共轭，拉大带隙**：
   - 羰基并入位置处于经典 MR 母核 **HOMO 局域位点（N 原子邻近的线性 N–π–C=O 构型）**。吸电子羰基将 HOMO 电子云拉向羰基侧并使其局域化，显著削弱外围芳胺氮原子的供电子能力、抑制激发态 CT 成分，从而使光学带隙增大（`BCz-BN` 2.56 → `CO-BCzBN` 2.66 eV；`t-DABNA` 2.69 → `CO-DABNA` 2.77 eV），CV HOMO–LUMO 能隙增大（2.58 → 2.63 eV；2.64 → 2.73 eV），S₁ 态计算能隙同步增加（3.22 → 3.30 eV；3.40 → 3.43 eV），宏观表现为稀甲苯 PL 蓝移 **20 nm** 与 **15 nm**（`zheng-2025-co-bczbn-dabna.pdf` #page=3,4）。
   - 同时单晶结构证实刚性平面化大幅抑制振动弛豫：`BCz-BN` 外围 tCz 与中心苯环二面角由 **49.56°** 降至 **1.03°**（两 tCz 间由 31.19° 降至 21.13°）；S₀/S₁ 几何 RMSD 分别从 `BCz-BN` 0.082 Å、`t-DABNA` 0.189 Å 骤降至 **0.043 Å** 与 **0.098 Å**；总重组能 λ(S₁–S₀) 由 0.069 / 0.112 eV 降至 **0.058 / 0.071 eV**，低频剪式振动（57.25 → 58.80 cm⁻¹：0.0059 → 0.0023 eV）及高频骨架/中心环伸缩（t-DABNA 1640.43 cm⁻¹：0.0183 eV → 1663.65 cm⁻¹：0.0016 eV）显著受抑，因此稀甲苯 FWHM 由 22/23 nm 收窄至 **16/18 nm**（`zheng-2025-co-bczbn-dabna.pdf` #page=3,4,5）。

2. **多硼母核（`v-DABNAMe → CO-v-DABNAMe/Ph`、`B2 → COB2`）——选择性深度稳定 LUMO，压窄带隙**：
   - 在多硼体系中，羰基直接与缺电子多硼共轭核心强电子耦合，虽然同时拉低 HOMO 和 LUMO，但对 **LUMO 的稳定幅度远大于 HOMO**：
     - `v-DABNAMe → CO-v-DABNAMe / CO-v-DABNAPh`：CV HOMO 仅下移 **0.33 / 0.37 eV**（−5.07 → −5.40 / −5.44 eV），而 LUMO 大幅下移 **0.53 / 0.59 eV**（−2.44 → −2.97 / −3.03 eV），下降幅度约为 HOMO 的 1.6 倍，净能隙收窄 0.20–0.22 eV，驱动稀甲苯发射峰红移 **+35 / +40 nm**（468 → 503 / 508 nm）（Wiki `carbonyl-shift-reversal`；`zheng-2026-carbonyl-v-dabna.pdf` #page=3,6）。
     - `B2 → COB2`（以及同骨架 `AcB2 → COB2`）：CV HOMO 相对 `B2`/`AcB2` 下移 **0.26 / 0.31 eV**（−5.09 / −5.04 → −5.35 eV），LUMO 却骤降 **0.55 / 0.66 eV**（−2.36 / −2.25 → −2.91 eV；理论计算中 `AcB2 → COB2` 之 LUMO 亦由 −0.21 eV 骤降至 −0.85 eV，下降 0.64 eV），净带隙 E_g 由 2.73/2.79 eV 塌缩至 **2.44 eV**，稀甲苯峰位大幅红移 **+52 nm**（vs `B2`）/ **+63 nm**（vs `AcB2`）（`chen-2026-cob2.pdf` #page=4,6,7）。

3. **饱和亚甲基桥单纯几何平面化对照（`B2 → AcB2`）**：
   - `AcB2` 通过非共轭苄位亚甲基桥（−CH₂−）将 `B2` 中原本扭曲 **56°** 的两外侧苯环锁成高度平面构型，随后在室温下以 DDQ 温和氧化该亚甲基桥即可得到同平面骨架的 `COB2`（`chen-2026-cob2.pdf` #page=3）。
   - **仅做平面化（`B2 → AcB2`）的光谱与动力学后果**：
     - **光谱蓝移并显著收窄**：低频扭转/剪式振动（71.4 与 109.2 cm⁻¹）被抑制为 89.4 cm⁻¹，Huang–Rhys 因子减小，稀甲苯 PL 由 455 nm（31 nm / 0.18 eV）**蓝移 11 nm** 至 **444 nm**，FWHM 大幅收窄至 **22 nm / 0.13 eV**；EL 由 464 nm（39 nm / 0.23 eV）蓝移至 454 nm（**29 nm / 0.19 eV**）（`chen-2026-cob2.pdf` #page=3,6,7,8）。
     - **ΔE_ST 反而增大，RISC 与器件效率恶化**：由于平面化延展了 π 共轭却缺乏吸电子羰基对 LUMO 的选择性稳定，计算 ΔE_S1T1 由 `B2` 的 0.20 eV **略增至 0.23 eV**，77 K 实验 ΔE_ST（峰值口径）由 0.17 eV **升至 0.19 eV**，且仍**不存在可用的 T₂ 介导 RISC 通道**（`SOC_S1T2 = 0.14 cm⁻¹`）。因此实测 `k_RISC` 仅 **5.6×10⁴ s⁻¹**（慢于 COB2 逾 30 倍），`mCP` 2 wt% 直接器件 EQE_max/1000 由 `B2` 的 **11.2% / 3.5%** 进一步微降至 **10.1% / 2.7%**；且随亮度升高出现长波长杂峰增强，作者推测与亚甲基桥上的活泼氢原子有关（`chen-2026-cob2.pdf` #page=3,4,6,8）。
   - 这一对照证明：**单纯几何平面化只能改善色纯度（蓝移与收窄），无法打开自旋翻转瓶颈；真正翻转动力学与色移方向的是羰基的吸电子/n–π* 电子效应。**

---

### 1.3 ΔE_ST、k_r、k_RISC（含 T₂/T₃ 高阶三重态 SOC 通道）分化与敏化依赖根源

1. **ΔE_ST 增减方向相反**：
   - 单硼羰基化（`BCz-BN → CO-BCzBN`、`t-DABNA → CO-DABNA`）：SRCT 局域性增强、CT 减弱使交换积分变化，77 K ΔE_ST（onset）**反而增大**，分别由 0.16 → **0.22 eV**（+0.06 eV）和 0.18 → **0.22 eV**（+0.04 eV）（`zheng-2025-co-bczbn-dabna.pdf` #page=6）。
   - 多硼羰基化（`v-DABNAMe → CO-v-DABNAMe/Ph`、`B2/AcB2 → COB2`）：**显著减小**，分别由 26 meV → **14 / 15 meV**（SCS-CC2//B3LYP/6-31G(d,p) 计算值 0.037 → 0.031 / 0.034 eV）与 0.17 / 0.19 eV → **0.10 eV**（STEOM-DLPNO-CCSD 计算值 0.20 / 0.23 → 0.06 eV）（`zheng-2026-carbonyl-v-dabna.pdf` #page=4,6；`chen-2026-cob2.pdf` #page=3,4,6）。

2. **k_r 与 k_RISC 及高阶三重态 SOC（T₂/T₃）对比**：
   - **单硼羰基化**：刚性平面化显著提高振子强度（`CO-BCzBN` f=0.3334，`CO-DABNA` f=0.2613）与水平偶极取向（Θ_∥ = 85.5% 与 81.6%），**k_r 暴增 2.3–4.1 倍**（`BCz-BN` 10.2×10⁷ → `CO-BCzBN` **23.5×10⁷ s⁻¹**；`t-DABNA` 6.0×10⁷ → `CO-DABNA` **24.6×10⁷ s⁻¹**）。尽管羰基氧 n 轨道混入使 `t-DABNA → CO-DABNA` 的 S₁–T₁/T₂/T₃ SOC 由 **0.04 / 0.37 / 0.29 cm⁻¹** 增至 **0.22 / 0.60 / 0.58 cm⁻¹**，但由于 **ΔE_ST 反而扩大到 0.22 eV**，室温上转换速率依然受限在 **10⁴ s⁻¹ 量级**（`CO-BCzBN` **1.6×10⁴ s⁻¹**，τ_d = **65.9 μs**；`CO-DABNA` **3.9×10⁴ s⁻¹**，τ_d = **31.2 μs**）（`zheng-2025-co-bczbn-dabna.pdf` #page=4,6）。
   - **多硼羰基化（打开高阶 T₃/T₂ 通道）**：
     - **`CO-v-DABNAMe / CO-v-DABNAPh`**：虽然 `k_r`（1 wt% PhCzBCz）由 `v-DABNAMe` 的 16.1×10⁷ s⁻¹ 降至 **6.7×10⁷ / 6.1×10⁷ s⁻¹**，但 ΔE_ST 减半（14/15 meV）、T₁–T₂ 能隙仅 **0.081 / 0.072 eV**，且高阶 **S₁–T₃ SOC 放大 3.4–4.1 倍**（S₁–T₁/T₂/T₃：`v-DABNAMe` **0.028 / 0.071 / 0.134 cm⁻¹** → `CO-v-DABNAMe` **0.059 / 0.098 / 0.456 cm⁻¹**、`CO-v-DABNAPh` **0.028 / 0.117 / 0.552 cm⁻¹**），源于 El-Sayed 规则允许的局部羰基 n–π* 成分混入及 T₂/T₃ 与 S₁ 间明显的空穴-电子空间差异。最终 `k_RISC` 达 **5.2×10⁵ / 5.8×10⁵ s⁻¹**（1 wt% PhCzBCz，较母体 2.3×10⁵ s⁻¹ 提升逾 2 倍），在 **DMIC-TRZ 1 wt%** 主体中更达 **8.4×10⁵ / 9.1×10⁵ s⁻¹**（母体 5.6×10⁵ s⁻¹），τ_d 缩短至 **4.5–4.7 μs**（`zheng-2026-carbonyl-v-dabna.pdf` #page=4,5,6,7）。
     - **`COB2`**：STEOM-DLPNO-CCSD 显示 **S₁（2.93 eV）与 T₂（2.92 eV）近简并（ΔE_S1T2 = 0.01 eV）**，且 S₀→S₁/T₁ 使羰基电子密度增加（轻微 LRCT），而 S₀→T₂ 使羰基电子密度降低，构成极强的 El-Sayed 允许跃迁，**SOC_S1T2 高达 0.80 cm⁻¹**（为 `AcB2` 0.14 cm⁻¹ 的 **5.7 倍**，而 SOC_S1T1 仅 0.07 cm⁻¹）。Marcus 理论预测 T₂→S₁ 通道速率达 **2×10⁷ s⁻¹**（远高于 T₁→S₁ 的 3×10⁴ s⁻¹），玻尔兹曼平均 `k_RISC ≈ 2×10⁶ s⁻¹`；实验在 SF3-TRZ 3 wt% 膜中测得 **τ_d = 0.8 μs**、**k_RISC = 1.7×10⁶ s⁻¹**（较 `AcB2` 提升 >30 倍），同时保留高单重态辐射速率 **k_r^S = 4.0×10⁷ s⁻¹**（`chen-2026-cob2.pdf` #page=4,5,6）。

3. **为何单硼必须依赖敏化层、多硼可直接二元高效低滚降？**
   - 单硼 `CO-BCzBN` 与 `CO-DABNA` 虽有高 k_r（>2.3×10⁸ s⁻¹）与高 PLQY（97%/93%），但 **k_RISC 仅 1.6–3.9×10⁴ s⁻¹、τ_d 长达 31.2–65.9 μs**，高电流密度下三重态激子严重堆积引发 TTA/TPA 湮灭。因此无敏化直接器件中 `CO-BCzBN` EQE 从 **35.1% 骤降至 7.0%（1,000 cd/m²，滚降 80.1%）**，`CO-DABNA` 峰值仅 8.3%、100 cd/m² 跌至 2.0%、1,000 cd/m² 无法标出数值；引入快 RISC 敏化剂 **4TCzBN**（35 wt%，τ_d=3.9 μs，k_RISC=7.4×10⁴ s⁻¹）或 **3Cz2BN**（15 wt%，τ_d=6.2 μs，k_RISC=7.4×10⁵ s⁻¹）绕过客体慢 RISC 后，`CO-BCzBN (HF)` 在 1,000 cd/m² 提升至 **26.7%**（峰值 37.9%），`CO-DABNA (HF)` 提升至 **22.8% / 9.3%**（`zheng-2025-co-bczbn-dabna.pdf` #page=7）。
   - 多硼 `CO-v-DABNAMe/Ph`（1 wt% DMIC-TRZ：k_RISC = **8.4–9.1×10⁵ s⁻¹**，叠加高 FRET 效率 Φ_FRET = 67.4%–68.1%、k_FRET = 6.7–6.9×10⁷ s⁻¹）与 `COB2`（3 wt% SF3-TRZ：k_RISC = **1.7×10⁶ s⁻¹**，τ_d = 0.8 μs）自身即具备快速清空三重态的能力，因而无需第三组分敏化剂，即可在二元直接器件中取得 **35.3%/34.1%（滚降 3.4%）**、**36.2%/34.8%（滚降 3.9%）** 与 **37.3%/27.6%（滚降 26%）** 的高效率低滚降表现（`zheng-2026-carbonyl-v-dabna.pdf` #page=7,9；`chen-2026-cob2.pdf` #page=6,8）。

---

### 1.4 多硼羰基化分子波长半峰宽增大时的能量尺度（eV）带宽与溶剂致变色分化

由于能量与波长换算满足 ΔE ≈ (hc/λ²)·Δλ，红移本身会放大波长单位（nm）的视觉宽度，但两个多硼羰基体系的**本征能量带宽（eV）与激发态极性响应**其实呈明显分化：

| 体系 | 溶液 λ_em / FWHM（nm） | 溶液 FWHM（eV）变化 | 器件 EL λ_EL / FWHM（nm 与 eV） | 溶剂致变色（低极性 → 高极性） | 激发态性质判定 | 核查出处 |
|---|---|---|---|---|---|---|
| `v-DABNAMe → CO-v-DABNAMe / CO-v-DABNAPh` | 468/15 → 503/21、508/21 | **0.083 → 0.103 / 0.099 eV**（略微展宽，但仍属超窄 SRCT 区间） | DMIC-TRZ 1 wt%：476/25 → 516/26、520/26 nm（注：薄膜 PL 增 6 nm，EL 仅增 1 nm） | 正己烷至高极性溶剂仅呈**弱极性红移**（主文引用 SI Fig. S30/Table S3，未印具体 nm 数值） | **SRCT 主导**（仅局部混入弱 n–π*） | Wiki `zheng-2026-carbonyl-v-dabna` / `carbonyl-lock-green`；`zheng-2026-carbonyl-v-dabna.pdf` #page=5,6,7,9 |
| `B2 → COB2` | 455/31 → 507/35 | **0.18 → 0.16 eV**（波长宽 +4 nm，**能量带宽反而收窄 0.02 eV！**） | mCP→SF3-TRZ：464/39（**0.23 eV**）→ 532/47（**0.19 eV**）（波长宽 +8 nm，**能量带宽反而收窄 0.04 eV！**） | **强正溶剂致变色**：正己烷 **481 nm** → DMF **570 nm**，红移 **89 nm** | **中等 LRCT 特征**（激发态羰基电子密度增加） | Wiki `chen-2026-cob2`；`chen-2026-cob2.pdf` #page=5,6,8 (Table 1, 2) |

这说明：判断羰基化是否破坏“窄带”本征性质，必须换算到**能量尺度（eV）**并结合溶剂致变色核验——`COB2` 的 35 nm（溶液）/47 nm（EL）展宽实为红移几何因子导致的表观放大，能量尺度反而比母体 `B2` 更窄（0.16 vs 0.18 eV；0.19 vs 0.23 eV），但其 89 nm 溶剂致变色暴露了明显 LRCT 成分；而 `CO-v-DABNA` 系列在波长与能量两尺度均小幅增宽（0.083 → 0.103/0.099 eV），但保持弱溶剂致变色与纯正 SRCT 主导特性。

---

## 二、硼氧核对硼氮核的谱宽分叉与 <30 nm 深蓝窄带拓扑条件

### 2.1 控制变量对照（相同外围强给体、稀甲苯发射峰重合）与固态掺杂分叉

在 Wiki `obn-obo-acylation-packing-blue` 与 `yang-preprint-bo-bn-sac-core` 收录的严格控制变量配对中，**BO-SAC 与 BN-SAC** 连接完全相同的强螺环吖啶给体（SAC），且室温稀甲苯（1×10⁻⁵ M）PL 峰位完全重合于 **478 nm**，却表现出逾 2.6 倍的谱宽分叉与逾一个数量级的 RISC 分化：

| 指标（测试口径） | **BO-SAC**（硼氧核 + SAC） | **BN-SAC**（硼氮核 + SAC） | 比值 / 差值 | 核查出处 |
|---|---:|---:|---:|---|
| λ_abs / λ_em（稀甲苯，298 K） | **377 nm** / **478 nm** | **464 nm** / **478 nm** | 吸收蓝移 87 nm；发射完全重合 | `yang-preprint-bo-bn-sac-core.pdf` #page=13,14,33 (Table 1) |
| Stokes 位移 | **101 nm（0.70 eV）** | **14 nm（0.08 eV）** | BO 为 BN 的 **8.8 倍（eV）** | 同上 #page=14,15 |
| **FWHM（稀甲苯，298 K）** | **53 nm** | **20 nm** | **2.65×**（超过两倍！） | 同上 #page=1,33 (Table 1) |
| 光学带隙 E_g / CV HOMO（eV） | 2.80 / −4.78（计算 E_g 2.93） | 2.57 / −4.86（计算 E_g 3.00） | BO 光学带隙高 0.23 eV | 同上 #page=9,14 |
| 给体–核心二面角（DFT S₀） | **89.73°**（近正交） | **78.36°** | BO 扭转更极端，削弱轨道重叠 | 同上 #page=8 |
| S₁ / T₁ / **ΔE_ST**（77 K onset） | 3.53 / 2.95 / **0.58 eV** | 2.58 / 2.50 / **0.08 eV** | **7.25×** | 同上 #page=16,33 (Table 1) |
| Φ_PL / τ_p / τ_d | 59% / 2.87 ns / 2.03 μs | 68% / 2.52 ns / 1.02 μs | BN 量子产率更高、寿命减半 | 同上 #page=33 (Table 1) |
| k_r / k_nr（s⁻¹） | 0.80×10⁷ / 5.57×10⁶ | 1.36×10⁷ / 6.24×10⁶ | BN 辐射速率 1.7× | 同上 #page=33 (Table 1) |
| **k_RISC（s⁻¹）** | **0.18×10⁷**（摘要记 1.75×10⁶） | **1.96×10⁷** | BN 快 **10.9–11.2×** | 同上 #page=1,2,33 (Table 1) |
| 溶剂致变色（正己烷 → DCM） | 439 nm (53 nm) → 543 nm (88 nm)〔**+104 nm / +35 nm**〕 | 472 nm (22 nm) → 484 nm (28 nm)〔**+12 nm / +6 nm**〕 | BO 极性敏感度近 9× | 同上 #page=15 |
| 激发态偶极矩 μ_e（Lippert–Mataga） | **13.95 D** | **6.61 D**（接近 BN 母核 ¹SRCT 6.1 D） | BO 强极性 ¹LRCT 特征 | 同上 #page=15 |
| 计算 SOC（S₁–T₁ / T₂ / T₃，cm⁻¹） | ≈**0** / 0.01 / 0.30（S₁,T₁ 同为 LRCT；T₃ 为 SRCT） | **0.61 / 0.89** / 0.02 | BN 低阶通道强 1–2 量级 | 同上 #page=9,10 |

> **文献状态与边界**：`yang-preprint-bo-bn-sac-core.pdf` 为未同行评审的 SSRN 预印本（#7070492），**未报道 OLED 器件数据**（原文另评估了对 F⁻ 的荧光传感，BN-SAC 检出限 LOD = 4.39×10⁻⁸ M，`#page=6,21`）。此外，主文 Table 1 对 BO-SAC 之 k_RISC 四舍五入写为 `0.18×10⁷ s⁻¹`，而摘要 p1 写为 `1.75×10⁶ s⁻¹`。

**核心物理机制——为何强电负性氧桥反而诱发 >2× 展宽与 ΔE_ST / k_RISC 分叉？**
强电负性氧原子的弱供电子能力使 **BO 核本身的亮态 ¹SRCT 吸收被大幅推向高能区**（377 nm，光学带隙 2.80 eV；比 BN 核 464 nm / 2.57 eV 蓝移 87 nm）。一旦外围接上强给体（SAC），HOMO 集中于 SAC 而 LUMO 局域于缺电子 BO 核且二面角达 89.73°，激发态内转换后发生**能序反转**——发光不再来自受限的局域 MR-SRCT 态，而是坠入更低能的、强极性（μ_e = 13.95 D）**¹LRCT 态（SAC → BO）**，剧烈结构弛豫使 Stokes 位移扩大至 0.70 eV、FWHM 展宽逾 2.6 倍至 53 nm；同时 S₁ 与 T₁ 同为长程 CT 但与局域激发 T₁（3LE，2.95 eV）能量失配导致实验 ΔE_ST 飙升至 0.58 eV、S₁–T₁ SOC 趋近于 0，阻滞 RISC。相反，`BN-SAC` 的 BN 核有效稳定低能 ¹SRCT 态，保持窄带（20 nm）、小 ΔE_ST（0.08 eV）、大 SOC（0.61/0.89 cm⁻¹）及 >10⁷ s⁻¹ 的快 RISC（`yang-preprint-bo-bn-sac-core.pdf` #page=8,9,10,14,15,16）。

**固态掺杂器件中的进一步展宽与堆积陷阱**：
即便溶液态通过刚性延伸保持窄带，含氧桥分子进入**高极性主体、高掺杂浓度或易堆积晶相**后，极易因分子间电荷转移（intermolecular CT）或极性化再次展宽至 40–54 nm：
- **`OBN / NBN / ODBN` 对比**（`jin-2023-odbn.pdf` #page=3,4,5）：稀甲苯中三者均窄带深蓝——`OBN` 425/30 nm（ΔE_ST 0.20 eV, Φ_PL 0.85），`NBN` 440/29 nm（ΔE_ST 0.12 eV, Φ_PL 0.90），延伸 O–B–N–B–N 骨架 `ODBN` **429/26 nm**（ΔE_ST 0.19 eV, Φ_PL 0.93，计算 S₁–T₂ SOC 高达 **0.78 cm⁻¹**，为 OBN/NBN 的 ~4×/~2×，RMSD 从 OBN 1.05 Å 骤降至 0.11 Å）。但在 **10 wt% 极性主体 DBFDPO** 薄膜/器件中，Φ_PL 依次为 0.50/0.71/0.86，k_RISC 为 1.3×10⁴ / 2.9×10⁴ / 2.1×10⁴ s⁻¹，`NBN` 为 452/40 nm（EQE_max 23.02%），`OBN` 为 437/44 nm（EQE_max 15.7%），而平面骨架最强的 `ODBN` **EL FWHM 却从溶液 26 nm 翻倍展宽至 54 nm**（446 nm，EQE_max 24.15%，CIE (0.15, 0.09)），明确体现了高掺量极性主体及平面分子堆积造成的固态展宽！
- **高掺杂氧桥受体 `3TBO / 5TBO`**（`meng-2022-3tbo-5tbo.pdf` #page=4,7）：稀甲苯 462/39 nm 与 457/44 nm；在 30 wt% mCBP 膜中为 476/47 nm（PLQY 78.4%）与 466/43 nm（PLQY 96.7%）；在 PPT 30 wt% 高掺杂器件中均于 484 nm 发光，FWHM 高达 **47 / 43 nm**，EQE_max/1000 分别为 17.3%/10.3% 与 26.2%/16.7%。
- **位点异构氧桥堆积 `BO-o/m/pMeCz`**（`liu-2025-bo-mecz-packing.pdf` #page=11 Table 2）：`BO-oMeCz` 439/54 nm（EQE_max 16.36%），`BO-mMeCz` 423/45 nm（EQE_max 16.03%），`BO-pMeCz` 凭借对位堆积与分子间 CT 协同实现 435/45 nm（CIE (0.170, 0.088)，k_RISC 6.7×10⁵ s⁻¹，PLQY 98%，EQE_max **31.75%**），但 FWHM 仍全面 ≥45 nm。

---

### 2.2 将含氧/含羰基深蓝电致发光半峰宽严格锁定在 <30 nm 的拓扑结构准则

综合跨文献正反对照，要在引入强电负性氧桥或吸电子羰基以拓宽带隙、增强 SOC 的同时，把 **OLED 器件 EL FWHM 严格压制在 <30 nm**，分子拓扑必须遵循三条核心准则：**（1）避免外围悬挂大扭曲独立强给体（防止 BO/C=O 核能级错配触发 ¹LRCT 反转）；（2）通过共价稠环并合或桥连协同共振将 O/C=O 直接纳入刚性 SRCT 共轭骨架，同时打开高阶 T_n 或 n–π* SOC 通道；（3）配合低掺量与能量匹配的非过极性/高三线态主体抑制平面堆积展宽。**

以下列举**两类经过器件验证的代表性 <30 nm 分子策略**（并辅以一类边界对照说明溶液窄带与器件窄带的鸿沟）：

#### 策略 A：后期区域选择性酰化并环（刚性羰基直接稠合于 MR 骨架，而非外挂扭曲给体）
- **代表分子**：`p-tBu-DABNA-CO-TBP`（母体对照 `p-tBu-DABNA`、`p-tBu-DABNA-CO`）（Wiki `matsumuro-2026-acylation` / `obn-obo-acylation-packing-blue`；`matsumuro-2026-acylation.pdf` #page=5,6,7）。
- **拓扑与电子机制**：无需路易斯酸催化剂，利用 DABNA 自身 MR 电荷分布进行高区域选择性酰化并经分子内交叉偶联把羰基刚性并环在核心外缘，避免扭曲 D–A LRCT 形成。理论计算 S₁–T₁ SOC 放大近 **10 倍**：`p-tBu-DABNA` **0.046 cm⁻¹** → `p-tBu-DABNA-CO` **0.367 cm⁻¹** → `p-tBu-DABNA-CO-TBP` **0.434 cm⁻¹**。即使 ΔE_ST 扩大（`p-tBu-DABNA` 0.150 → `CO` 0.265 eV；`CO-TBP` **0.235 eV**），SOC 仍显著激活 TADF（τ_d 由 0.36 ms 缩短至 5.26 μs / **37.6 μs**；k_RISC 由 3.42×10³ 提升至 1.93×10⁵ / **3.08×10⁴ s⁻¹**，k_ISC = 5.33×10⁷ s⁻¹）。
- **定量薄膜与器件数据**：
  - 1 wt% `PhCzBCz` 薄膜：λ_em = **454 nm**，FWHM = **22 nm**，Φ_PL = **91.7%**（0.917）。
  - HF-OLED（`PPF` 主体 + `m4TCzPhBN` 敏化剂，Fig. 8e–j）：**λ_EL = 451 nm，FWHM = 29 nm（<30 nm）**，CIE **(0.144, 0.083)**，EQE_max/100/1000 = **27.9% / 19.6% / 11.6%**，CE = 22.1/15.8/9.9 cd A⁻¹，PE = 24.2/12.2/5.4 lm W⁻¹。
  - **同类佐证**：前述 `zheng-2025-co-bczbn-dabna` 单硼羰基锁定同样通过核心并环实现 <30 nm 蓝光/深蓝 EL——`CO-DABNA` 直接/HF 器件均维持 **449 nm / 21–22 nm**（HF EQE 22.8%/9.3%），`CO-BCzBN` 直接/HF 为 **466/23 nm** 与 **465/27 nm**（HF EQE 37.9%/26.7%）（`zheng-2025-co-bczbn-dabna.pdf` #page=7 Table 2）。
  - **边界提示**：单硼羰基并环体系高亮度滚降仍显著，需借助 TADF 敏化层改善高亮度效率保持率。

#### 策略 B：共价桥连协同共振（将硼氮 BN 单元与刚性硼氧咔唑 BOCz 单元直接共价融合）
- **代表分子**：`BNCz-BOCz`（纯蓝）与 **`BNA-BOCz`（深蓝，CIE_y=0.08）**（Wiki `he-2026-bridged-bocz` / `obn-obo-acylation-packing-blue`；`he-2026-bridged-bocz.pdf` #page=3,4,5,6,7,8 Table 1, 2）。
- **拓扑与电子机制**：不把 BO 核作为与扭曲给体相连的孤立受体，而是将缺电子硼氧咔唑（BOCz）与富电子/窄带硼氮（BN）骨架**共价桥连为扩展的杂化 MR 共振体**，维持主导 SRCT 特征并多元杂化 T_n 态（M06-2X/6-31G(d,p)）：`BNCz-BOCz` 之 ⟨S₁|Ĥ_SOC|T₂⟩ = **0.173 cm⁻¹**（vs T₁ 0.030 cm⁻¹）；`BNA-BOCz` 之 ⟨S₁|Ĥ_SOC|T₃⟩ = **0.340 cm⁻¹**（vs T₁ 0.046 cm⁻¹）。
- **定量光物理与器件数据（Table 1 & Table 2）**：
  - **稀甲苯与 1 wt% 膜**：
    - `BNCz-BOCz`：λ_abs/λ_em/FWHM = 462/473/**21 nm**；E_S1/E_T1/ΔE_ST = 2.64/2.54/**0.10 eV**（onset）；Φ_PL = **99.7%**，τ_p 5.1 ns，τ_d 38.2 μs，k_r = 3.8×10⁷ s⁻¹，k_RISC = **0.5×10⁵ s⁻¹**。
    - `BNA-BOCz`：λ_abs/λ_em/FWHM = 439/449/**18 nm**；E_S1/E_T1/ΔE_ST = 2.83/2.72/**0.11 eV**（onset）；Φ_PL = **98.4%**，τ_p 7.3 ns，τ_d 10.2 μs，k_r = 2.1×10⁷ s⁻¹，k_RISC = **1.7×10⁵ s⁻¹**（较传统 CzBN 1.2×10⁴、DABNA-1 9.9×10³、BNA-Cz 2.4×10⁴ s⁻¹ 高逾一个数量级）。
  - **无敏化直接器件（`SiTrzCz2` 主体；`BNCz-BOCz` 3.0 wt%，`BNA-BOCz` 5.0 wt%）**：
    - `BNCz-BOCz`：V_on 3.1 V，**λ_EL = 478 nm，FWHM = 23 nm**，L_max 45,910 cd m⁻²，CE_max 49.4 cd A⁻¹，**EQE_max = 40.2%**，CIE (0.10, 0.21)（正文 p6 记为 (0.11, 0.21)），蓝光指数 CE/CIE_y = 235。
    - `BNA-BOCz`：V_on 3.1 V，**λ_EL = 455 nm，FWHM = 23 nm**，L_max 20,560 cd m⁻²，CE_max 29.4 cd A⁻¹，**EQE_max = 36.9%**，CIE **(0.15, 0.08)**，CE/CIE_y = **368**。
  - **超荧光敏化器件（`PPF` 主体 + 25 wt% `mMDBA-DI` 或 `BO5TCz` + 1 wt% 末端发射体）**：
    - `BNCz-BOCz (HF)`：V_on 2.9 V，**λ_EL = 482 nm，FWHM = 27 nm**，L_max 59,940 cd m⁻²，CE_max 65.3 cd A⁻¹，**EQE_max/100/1000 = 42.6% / 36.2% / 25.0%**，CIE (0.10, 0.29)，CE/CIE_y = 225。
    - `BNA-BOCz (HF)`：V_on 3.1 V，**λ_EL = 454 nm，FWHM = 27 nm**，L_max 21,700 cd m⁻²，CE_max 30.0 cd A⁻¹，**EQE_max/100/1000 = 40.7% / 30.8% / 22.7%**，CIE **(0.14, 0.08)**，CE/CIE_y = **375**。

#### 边界对照：仅靠扭曲多硼氧拓扑 + 低极性刚性主体（溶液/膜 <30 nm，但 EL 略越线）
- `BO-DPAB3 / BO-DPAB4`（Wiki `wu-2026-bo-dpab`；`wu-2026-bo-dpab.pdf` #page=3,4,5,7,8）在稀甲苯实现 **453/24 nm** 与 **449/20 nm**（μ_e 7.34/6.43 D，ΔE_ST 0.14/0.16 eV，计算 SOC 达 1.24 cm⁻¹），5 wt% `DOBNA-OAr` 薄膜亦维持 <30 nm、k_RISC 达 3.23×10⁵ / 2.95×10⁵ s⁻¹；然而进入 **OLED 器件后 EL FWHM 轻微放宽至 30–36 nm**（`BO-DPAB4`：452 nm，EQE_max **30.1%**，CIE (0.132, 0.073)；`BO-DPAB3`：460 nm，EQE_max **25.3%**，CIE (0.132, 0.094)）。该对照再次凸显“溶液/薄膜窄带 ≠ 器件 EL <30 nm”的严格口径边界。

---

## 三、主要核查出处汇总（Arm C）

1. **单硼羰基化**：Wiki `zheng-2025-co-bczbn-dabna` / `carbonyl-shift-reversal`；PDF `zheng-2025-co-bczbn-dabna.pdf` #page=3–7（DOI: 10.1002/anie.202518419；Table 1 @ p6，Table 2 @ p7）。
2. **多硼 v-DABNA 羰基化**：Wiki `zheng-2026-carbonyl-v-dabna` / `carbonyl-lock-green` / `carbonyl-shift-reversal`；PDF `zheng-2026-carbonyl-v-dabna.pdf` #page=3–9（DOI: 10.1002/anie.5771174；Table 1 @ p6，Table 2 @ p9）。
3. **双硼亚甲基桥 vs 羰基桥解耦**：Wiki `chen-2026-cob2` / `carbonyl-shift-reversal`；PDF `chen-2026-cob2.pdf` #page=3–8（DOI: 10.1002/flm2.70077；Table 1 @ p6，Table 2 @ p8）。
4. **BO-SAC vs BN-SAC 严格控制对照（预印本）**：Wiki `yang-preprint-bo-bn-sac-core` / `obn-obo-acylation-packing-blue`；PDF `yang-preprint-bo-bn-sac-core.pdf` #page=1,2,6,8–10,13–16,21,33（SSRN 7070492；Table 1 @ p33）。
5. **固态氧桥/OBN 展宽与堆积对照**：
   - Wiki `jin-2023-odbn` / `obn-obo-acylation-packing-blue`；PDF `jin-2023-odbn.pdf` #page=3–5（DOI: 10.1002/anie.202218947；Table 1 @ p3）。
   - Wiki `meng-2022-3tbo-5tbo`；PDF `meng-2022-3tbo-5tbo.pdf` #page=4,7（Table 1–2 @ p4，Table 5 @ p7）。
   - Wiki `liu-2025-bo-mecz-packing`；PDF `liu-2025-bo-mecz-packing.pdf` #page=11（Table 2 @ p11）。
6. **<30 nm 深蓝含羰基/含氧策略与边界对照**：
   - Wiki `matsumuro-2026-acylation`；PDF `matsumuro-2026-acylation.pdf` #page=5–7（DOI: 10.1002/anie.2809640；Fig. 8 @ p6）。
   - Wiki `he-2026-bridged-bocz`；PDF `he-2026-bridged-bocz.pdf` #page=3–8（DOI: 10.1038/s41467-026-78234-0；Table 1 @ p5，Table 2 @ p8）。
   - Wiki `wu-2026-bo-dpab`；PDF `wu-2026-bo-dpab.pdf` #page=3–5,7,8。