# 含硼多重共振（MR-TADF）骨架中“羰基并环锁定”与“氧桥替换氮桥”的反转机制及窄带设计准则

> **证据口径说明**：本文全部结论均经 Wiki 知识网络与对应原始 PDF 电子页双向回查核实；每处数据后同时标注 Wiki `slug` 与原始 PDF 文件名 + `#page=N` 电子页码/表号。跨文献对比器件效率与寿命时，不同主体（PhCzBCz、DMIC-TRZ、SF3-TRZ、mCP、SiTrzCz2、PPF、DBFDPO、PPT、DOBNA-Tol/OAr）、掺量、直接 vs 敏化（HF）架构及 ΔE_ST 取值口径（77 K 荧光/磷光起始边 onset vs 极大值 maxima）均已逐项剥离标注；当前授权通道未在主文中列出的底层细分参数（如仅索引至不可见 SI 表格的参数）一律如实注明“当前通道未记载该项”。

---

## 一、羰基并环在单硼与多硼母核上的色移及敏化依赖反转

### 1.1 同口径稀甲苯中的反向波长移动与带宽变化

将羰基（C=O）桥并入单硼蓝光母核与多硼（或扩展共轭）母核时，溶液光致发光（PL）峰位出现方向完全相反的大幅位移：

| 母体 → 羰基锁定产物 | 类型与核心变量 | 稀甲苯 λ_abs / λ_em（nm） | 峰位位移（nm） | 稀甲苯 FWHM（nm / eV） | 出处 |
|---|---|---:|---:|---:|---|
| BCz-BN → CO-BCzBN | 单硼，一步羰基锁 | 467/482 → 453/462 | **−20** | 22 → 16（−6 nm；eV 值当前通道未记载） | `zheng-2025-co-bczbn-dabna`；`zheng-2025-co-bczbn-dabna.pdf#page=6` Table 1 |
| t-DABNA → CO-DABNA | 单硼，一步羰基锁 | 444/460 → 436/445 | **−15** | 23 → 18（−5 nm；eV 值当前通道未记载） | `zheng-2025-co-bczbn-dabna`；`zheng-2025-co-bczbn-dabna.pdf#page=6` Table 1 |
| v-DABNAMe → CO-v-DABNAMe | 多硼（注：下方 N-Ph 同时换为 N-Mes） | 460/468 → 493/503 | **+35** | 15/0.083\* → 21/0.103\* | `zheng-2026-carbonyl-v-dabna`、`carbonyl-lock-green`；`zheng-2026-carbonyl-v-dabna.pdf#page=3,6` Table 1 |
| v-DABNAMe → CO-v-DABNAPh | 多硼（Me 换为 Ph，且 N-Ph 换 N-Mes） | 460/468 → 498/508 | **+40** | 15/0.083\* → 21/0.099\* | `zheng-2026-carbonyl-v-dabna`；`zheng-2026-carbonyl-v-dabna.pdf#page=6` Table 1 |
| B2 → COB2 | 双硼（由 AcB2 经 DDQ 氧化） | 433/455 → 482/507 | **+52**（较 AcB2 +63） | **31/0.18 → 35/0.16** | `chen-2026-cob2`；`chen-2026-cob2.pdf#page=6` Table 1 |
| B2 → AcB2（对照） | 双硼，非共轭饱和亚甲基桥纯平面化 | 433/455 → 425/444 | **−11** | **31/0.18 → 22/0.13** | `chen-2026-cob2`；`chen-2026-cob2.pdf#page=6` Table 1 |
| BNCZ → h-BNCO-1（辅助印证） | 扩展 B/N 双羰基杂化 | 458/477 → 489/516 | **+39** | **23/0.13 → 28/0.13** | `cheng-2024-h-bnco`；`cheng-2024-h-bnco.pdf#page=4` Table 1 |

- **测量口径**：上述三篇核心文献的稀甲苯稳态光谱均在 1 × 10⁻⁵ M（`chen-2026-cob2` 标 dilute toluene，298 K）条件下测得。\*`zheng-2026` 的能量带宽 `0.083 / 0.103 / 0.099 eV` 系 Wiki 读自 Fig. 3 图面标注（PDF 正文文本流未嵌入图内文字标签），按 λ_em 与 FWHM_nm 换算近似为 `0.085 / 0.103 / 0.101 eV`，量级一致。
- **结构变量边界**：`v-DABNAMe → CO-v-DABNAMe` 并入双桥连羰基的同时，下方 N-苯基亦更换为 N-Mes，因此其效应不能绝对归因为单一羰基变量（`carbonyl-lock-green`；`zheng-2026-carbonyl-v-dabna.pdf#page=3` Scheme 1b）。

### 1.2 前线轨道（HOMO/LUMO）移动幅度与位移反转机理

| 体系 | 测试/计算口径 | HOMO（eV，变化） | LUMO（eV，变化） | E_g（eV，变化） | 净效应方向与机理解释 | 出处 |
|---|---|---|---|---|---|---|
| BCz-BN → CO-BCzBN | CV + 计算 E_g（实测母体单项 HOMO/LUMO 当前通道未记载） | 母体未单列 → **−5.35** | 母体未单列 → **−2.72** | 2.58 → **2.63（+0.05）**；S₁ 态计算能隙 3.22 → **3.30（+0.08）** | 线性 N–π–C=O 构型局域化前线轨道，削弱芳胺 N 供电子性、抑制 CT，**拉宽带隙 → 蓝移** | `zheng-2025-co-bczbn-dabna.pdf#page=3-4` |
| t-DABNA → CO-DABNA | 同上 | 母体未单列 → **−5.43** | 母体未单列 → **−2.70** | 2.64 → **2.73（+0.09）**；S₁ 态计算能隙 3.40 → **3.43（+0.03）** | 同上，且单晶中二面角显著减小（BCz-BN 49.56°/31.19° → CO-BCzBN 1.03°/21.13°），S₁–S₀ RMSD 从 0.082/0.189 Å 降至 0.043/0.098 Å，重组能 λ 从 0.069/0.112 eV 降至 0.058/0.071 eV，**收窄波长 FWHM** | `zheng-2025-co-bczbn-dabna.pdf#page=3-4` |
| v-DABNAMe → CO-v-DABNAMe | 无水 DCM CV + 吸收起始 | −5.07 → **−5.40（−0.33）** | −2.44 → **−2.97（−0.53）** | 2.63 → **2.43（−0.20）** | 强吸电子羰基直接稳定多硼核心 LUMO，**LUMO 下移幅度比 HOMO 大 0.20 eV**，净带隙大幅收窄 → **红移 35 nm** | `zheng-2026-carbonyl-v-dabna`；`zheng-2026-carbonyl-v-dabna.pdf#page=3` |
| v-DABNAMe → CO-v-DABNAPh | 同上 | −5.07 → **−5.44（−0.37）** | −2.44 → **−3.03（−0.59）** | 2.63 → **2.41（−0.22）** | LUMO 下移幅度比 HOMO 大 0.22 eV（DFT：HOMO −4.55→−5.13/−5.17 eV [−0.58/−0.62]，LUMO −1.16→−1.98/−2.10 eV [−0.82/−0.94]，E_g 3.39→3.15/3.07 eV）→ **红移 40 nm** | `zheng-2026-carbonyl-v-dabna.pdf#page=3-4` |
| B2 → AcB2 | CV 氧化起始 + 吸收截止 | −5.09 → **−5.04（+0.05）** | −2.36 → **−2.25（+0.11）** | 2.73 → **2.79（+0.06）** | 纯平面化抑制扭曲但未引入强受体，LUMO 反而略微抬升，带隙微扩 → **蓝移 11 nm** | `chen-2026-cob2.pdf#page=6` Table 1 |
| AcB2 → COB2（B2 → COB2） | 同上 | −5.04 → **−5.35（−0.31；较 B2 −0.26）** | −2.25 → **−2.91（−0.66；较 B2 −0.55）** | 2.79 → **2.44（−0.35；较 B2 −0.29）** | 羰基桥强烈选择性稳定 LUMO（计算 LUMO 从 AcB2 −0.21 eV 骤降至 COB2 −0.85 eV，**−0.64 eV**），下移幅度约为 HOMO 的 2 倍 → **红移 52 nm**（较 AcB2 +63 nm） | `chen-2026-cob2.pdf#page=4,6` Table 1 |

因此，**“羰基锁定”并非单一方向的调色标签**：当羰基以 N–π–C=O 线性方式主要削弱单硼外围芳胺氮的供电子共轭并局域化轨道时，带隙拓宽、发射蓝移 15–20 nm 并收窄谱宽；当羰基直接并入多硼/扩展骨架充当主导受体、将 LUMO 稳定幅度（−0.53 至 −0.66 eV）拉开到 HOMO（−0.26 至 −0.37 eV）近两倍时，净效应逆转为带隙大幅收窄、红移 35–52 nm。

### 1.3 饱和亚甲基桥单纯几何平面化对照（B2 → AcB2 → COB2）

`chen-2026-cob2` 通过三段式设计解耦了“纯结构刚性平面化”与“电子结构调控”：以扭曲双硼母体 **B2** 为起点，先引入非共轭苯甲基亚甲基桥（benzylic methylene bridge）得到高度平面化对照 **AcB2**，再经室温 DDQ 温和氧化将该亚甲基桥转化为羰基桥得到 **COB2**（`chen-2026-cob2`；`chen-2026-cob2.pdf#page=1,3`）。

- **几何与光谱收益（纯平面化确实能蓝移和收窄）**：B2 两个外围苯环间二面角高达 **56°**，AcB2 将其锁为高度平面构象，抑制了低频扭转与剪刀振动（71.4 与 109.2 cm⁻¹ → 89.4 cm⁻¹，Huang–Rhys 因子降低）。结果稀甲苯发射峰由 **455 nm 蓝移至 444 nm（−11 nm）**，FWHM 从 **31 nm / 0.18 eV 收窄至 22 nm / 0.13 eV**；mCP（2 wt%）直接器件 EL 从 **464 nm / 39 nm（0.23 eV）** 蓝移收窄至 **454 nm / 29 nm（0.19 eV）**（`chen-2026-cob2.pdf#page=3,6,8` Table 1–2）。
- **热力学与动力学反而恶化**：纯平面化使 ΔE_ST（77 K 极大值）从 **0.17 eV 反增至 0.19 eV**（计算值 0.20 → 0.23 eV），且 **不存在有效的 T₂ 介导 RISC 通道**（SOC_S1T2 仅 **0.14 cm⁻¹**）；薄膜实测 k_RISC 仍低至 **5.6 × 10⁴ s⁻¹**（B2 与 AcB2 的完整薄膜 k_r、PLQY 与 τ_d 数值仅引至 SI Table S1，当前通道未记载该项）（`chen-2026-cob2.pdf#page=3-4,6`）。
- **器件表现停滞甚至小幅下降**：非敏化 mCP（2 wt%）直接 OLED 中，AcB2 的 EQE_max / EQE_1000 为 **10.1% / 2.7%**（略低于 B2 的 **11.2% / 3.5%**，CIE 从 (0.15, 0.15) 深蓝移至 (0.14, 0.09)），且随亮度增大出现长波杂峰（作者归因于亚甲基桥活性氢）。唯有将同一平面骨架上的亚甲基桥氧化为羰基桥（AcB2 → COB2），才真正打开 T₂→S₁ 高速通道并令 EQE 跃升约 **3.7 倍**（较 B2 约 3.3 倍）（`chen-2026-cob2.pdf#page=7-8` Table 2）。

### 1.4 ΔE_ST、k_r、k_RISC 与高阶三重态 SOC 通道对比及敏化依赖反转

| 发射体 | 实验 ΔE_ST（口径） | 薄膜主体/掺量 | Φ_PL / τ_p / τ_d | k_r（10⁷ s⁻¹） | k_nr（10⁶ s⁻¹） | k_RISC（s⁻¹） | 关键计算 SOC（cm⁻¹）与通道 | 出处 |
|---|---|---|---|---:|---:|---:|---|---|
| BCz-BN | **0.16 eV**（77 K 甲苯） | PhCzBCz 1 wt% | 91% / 6.8 ns / 100.4 μs | **10.2** | 7.7 | **1.4 × 10⁴** | 当前通道未记载该项 | `zheng-2025-co-bczbn-dabna.pdf#page=6` Table 1 |
| CO-BCzBN | **0.22 eV**（+0.06 eV）\* | PhCzBCz 1 wt% | 97% / 4.0 ns / **65.9 μs** | **23.5**（2.3×） | 7.2 | **1.6 × 10⁴** | 当前通道未记载该项（引 Table S1） | `zheng-2025-co-bczbn-dabna.pdf#page=4,6` Table 1 |
| t-DABNA | **0.18 eV**（77 K 甲苯） | PhCzBCz 1 wt% | 88% / 7.5 ns / 93.7 μs | **6.0** | 8.2 | **2.1 × 10⁴** | S₁–T₁/T₂/T₃: 0.04 / 0.37 / 0.29 | `zheng-2025-co-bczbn-dabna.pdf#page=4,6` Table 1 |
| CO-DABNA | **0.22 eV**（+0.04 eV）\* | PhCzBCz 1 wt% | 93% / 3.1 ns / **31.2 μs** | **24.6**（4.1×） | 1.8 | **3.9 × 10⁴** | S₁–T₁/T₂/T₃: 0.22 / 0.60 / 0.58（引入 n→π\*） | `zheng-2025-co-bczbn-dabna.pdf#page=4,6` Table 1 |
| v-DABNAMe | **26 meV**（77 K 起始；SCS-CC2 37 meV） | PhCzBCz 1 wt%（DMIC-TRZ 1 wt%） | 92% / 4.6 ns / 5.4 μs（92%） | **16.1** | 14.0 | **2.3 × 10⁵**（DMIC: **5.6 × 10⁵**） | S₁–T₁/T₂/T₃: 0.028 / 0.071 / **0.134** | `zheng-2026-carbonyl-v-dabna.pdf#page=4-7` Table 1 |
| CO-v-DABNAMe | **14 meV**（77 K 起始；SCS-CC2 31 meV） | PhCzBCz 1 wt%（DMIC-TRZ 1 wt%） | 98% / 6.3 ns / **4.5 μs**（99%） | **6.7**（下降） | **1.4**（降 10×） | **5.2 × 10⁵**（DMIC: **8.4 × 10⁵**） | S₁–T₁/T₂/T₃: 0.059 / 0.098 / **0.456**；ΔE_T1T2 = 0.081 eV | `zheng-2026-carbonyl-v-dabna.pdf#page=4-7` Table 1 |
| CO-v-DABNAPh | **15 meV**（77 K 起始；SCS-CC2 34 meV） | PhCzBCz 1 wt%（DMIC-TRZ 1 wt%） | 99% / 6.0 ns / **4.7 μs**（99%） | **6.1**（下降） | **0.6**（降 23×） | **5.8 × 10⁵**（DMIC: **9.1 × 10⁵**） | S₁–T₁/T₂/T₃: 0.028 / 0.117 / **0.552**；ΔE_T1T2 = 0.072 eV | `zheng-2026-carbonyl-v-dabna.pdf#page=4-7` Table 1 |
| B2 | **0.17 eV**（77 K 极大；计算 0.20 eV） | mCP（参数引 SI） | 当前通道未记载该项 | 当前通道未记载该项 | — | 当前通道未记载该项 | 无有效 T₂ 通道 | `chen-2026-cob2.pdf#page=3,6` Table 1 |
| AcB2 | **0.19 eV**（77 K 极大；计算 0.23 eV） | mCP（参数引 SI） | 当前通道未记载该项 | 当前通道未记载该项 | — | **5.6 × 10⁴** | SOC_S1T2 = **0.14**；无有效 T₂ 通道 | `chen-2026-cob2.pdf#page=3-4,6` Table 1 |
| COB2 | **0.10 eV**（77 K 极大；计算 0.06 eV） | SF3-TRZ 3 wt% | 97% / 当前未单列 / **0.8 μs** | **4.0**（k_r^S） | — | **1.7 × 10⁶**（>30× AcB2） | STEOM-DLPNO-CCSD: S₁ 2.93 / T₂ 2.92 eV（**ΔE_S1T2 = 0.01 eV**），**SOC_S1T2 = 0.80**（SOC_S1T1 = 0.07）† | `chen-2026-cob2.pdf#page=4-6` Table 1 |
| BNCZ → h-BNCO-1 | **0.11 → 0.03 eV**（77 K 极大） | mCBP 1 wt% | h-BNCO-1: 75.0%±2% | — | — | h-BNCO-1: **1.79 × 10⁵** | 双羰基缩小 ΔE_S1T1 与 ΔE_T1T2 并增大 T₂–S₁ SOC | `cheng-2024-h-bnco.pdf#page=4-5` Table 1 |

> \*`zheng-2025-co-bczbn-dabna.pdf#page=5` 正文将 77 K 起始边 S₁/T₁ 写为 CO-BCzBN 2.95/2.73 eV 与 CO-DABNA 2.83/2.61 eV；因 CO-DABNA 溶液峰更蓝（445 vs 462 nm），原文该句可能将两分子标签对调，但二者 ΔE_ST 均为 0.22 eV，与 Table 1 一致。
> †`chen-2026-cob2.pdf#page=5` 原文末尾写有 “large SOC_S1T1 values”，结合前一句 SOC_S1T1 = 0.07 cm⁻¹ 与第 4 页 SOC_S1T2 = 0.80 cm⁻¹，该处系笔误，实指 **SOC_S1T2**。Marcus 计算给出 COB2 的 T₁→S₁ 速率为 3 × 10⁴ s⁻¹，而 **T₂→S₁ 高达 2 × 10⁷ s⁻¹**（玻尔兹曼平均 2 × 10⁶ s⁻¹）。

**三大动力学方向反转直接决定了器件是否依赖敏化层**：
1. **ΔE_ST 反向**：单硼羰基化使 ΔE_ST **升高**（+0.04 至 +0.06 eV，达 0.22 eV），抑制热活化上转换；多硼/扩展羰基化则因 LUMO 剧烈稳定与轻微 LRCT/n–π\* 混入使 ΔE_ST **大幅下降**（v-DABNAMe 26 → 14–15 meV；B2/AcB2 0.17/0.19 → COB2 0.10 eV；BNCZ 0.11 → h-BNCO-1 0.03 eV）。
2. **k_r 反向**：单硼羰基化靠刚性平面化把 k_r 推高 2.3–4.1 倍（最高 2.46 × 10⁸ s⁻¹），利于瞬态辐射；多硼 CO-v-DABNA 的 k_r 反而从 16.1 × 10⁷ s⁻¹ 降至 6.1–6.7 × 10⁷ s⁻¹（下降逾半），但因 k_nr 暴降 10–23 倍而令 PLQY 反升至 98%–99%。
3. **k_RISC 差出 1–2 个数量级**：单硼 CO-BCzBN/CO-DABNA 尽管计算 SOC 增加，但受困于 0.22 eV 的 ΔE_ST，实测 k_RISC 仍停留在 **1.6–3.9 × 10⁴ s⁻¹**、τ_d 长达 **31.2–65.9 μs**；高亮度下三重态激子严重积聚引发 TTA/TPA 湮灭，因而**无敏化直接器件滚降剧烈**——CO-BCzBN（PhCzBCz 1 wt%）EL 466/23 nm 峰值 EQE 达 35.1%，但 100 / 1,000 cd/m² 暴跌至 18.0% / **7.0%**（相对滚降 **80.1%**）；CO-DABNA（3 wt%）仅 8.3% / 2.0% / 1,000 cd/m² 未达或标为“–”。接入快敏化剂后（35 wt% 4TCzBN，τ_d 3.9 μs，k_RISC 7.4×10⁴ s⁻¹；或 15 wt% 3Cz2BN，τ_d 6.2 μs，k_RISC 7.4×10⁵ s⁻¹），方才分别提升至 **37.9% / 26.7%**（CO-BCzBN HF，465/27 nm，CIE (0.133, 0.141)）和 **22.8% / 9.3%**（CO-DABNA HF，449/22 nm，CIE (0.146, 0.078)）（`zheng-2025-co-bczbn-dabna.pdf#page=7` Table 2）。
4. **多硼羰基化二元无敏化直接 OLED 的高效率与低滚降**：
   - **CO-v-DABNAMe / CO-v-DABNAPh**（DMIC-TRZ 1 wt%，主体到客体计算 FRET 67.4%/68.1%，水平偶极 83%/85%，k_RISC 8.4/9.1 × 10⁵ s⁻¹）：EL 分别在 **516/26 nm**（CIE (0.18, 0.72)）与 **520/26 nm**（CIE (0.19, 0.73)）达 **EQE_max/1000 = 35.3%/34.1%**（相对滚降仅 **3.4%**）与 **36.2%/34.8%**（滚降 **3.9%**），远优于同架构母体 v-DABNAMe 的 **27.0%/21.6%**（滚降 20.0%，476/25 nm）。*口径边界*：实测 LT50 = **80 / 94 h**（母体 19 h，初始 1,000 cd/m²）来自**另制寿命器件**（对应 EQE_max/1000 为 27.6%/25.8%、29.6%/28.0% 与 17.1%/13.5%），不可与主效率表混拼（`zheng-2026-carbonyl-v-dabna`；`zheng-2026-carbonyl-v-dabna.pdf#page=8-9` Table 2）。
   - **COB2**（SF3-TRZ 3 wt% 直接器件）：EL **532/47 nm**（CIE (0.31, 0.65)），**EQE_max/1000 = 37.3%/27.6%**（相对滚降 ~26%，CE_max 147.9 cd/A，PE_max 140.1 lm/W），而 B2/AcB2 在 mCP 2 wt% 仅 11.2%/3.5% 与 10.1%/2.7%。*口径边界*：约 **214 h LT95**（初始 1,000 cd/m²）来自**另制敏化器件**（`chen-2026-cob2.pdf#page=8` Table 2）。
   - **h-BNCO-1 辅助印证**（DMIC-TRZ 1 wt% 直接器件）：EL **528/39 nm**（CIE (0.24, 0.71)），**EQE_max/1000 = 40.1%/34.6%**（BNCZ 对照 12.1%/5.96%，484/35 nm）；**LT95 ≈ 140 h**（BNCZ 0.81 h，初始 1,000 cd/m²）来自**另制 PIC-TRZ2 寿命架构**（EQE 25.0%）（`cheng-2024-h-bnco`；`cheng-2024-h-bnco.pdf#page=4-5` Table 2）。

### 1.5 波长半峰宽增大时的能量尺度（eV）带宽与溶剂致变色行为

由于能量带宽满足近似非线性换算 ΔE ≈ (hc/λ²)Δλ，波长从蓝区（~455 nm）大幅红移至绿区（~507–532 nm）时，相同的能量展宽会对应更大的纳米宽度，因此**必须同时核对 eV 带宽与溶剂致变色**：

- **COB2（波长增宽，能量反而收窄 + 强正溶剂致变色）**：稀甲苯中从 B2 的 **31 nm / 0.18 eV** 变为 COB2 的 **35 nm / 0.16 eV**（+4 nm 但 **−0.02 eV**）；直接 OLED 中从 B2 的 **39 nm / 0.23 eV** 变为 COB2 的 **47 nm / 0.19 eV**（+8 nm 但 **−0.04 eV**）。同时 COB2 从正己烷（481 nm）至高极性 DMF（570 nm）出现高达 **89 nm 的显著正溶剂致变色红移**，证明羰基桥引入了**中等程度的 LRCT 特征**（`chen-2026-cob2.pdf#page=6,8` Table 1–2）。
- **h-BNCO-1（波长增宽，能量保持或微收窄）**：稀甲苯从 BNCZ 的 **23 nm / 0.13 eV** 增至 **28 nm / 0.13 eV**（+5 nm，**eV 带宽完全持平**）；直接 OLED 中从 **35 nm / 182 meV** 变为 **39 nm / 173 meV**（+4 nm 但 **−9 meV**）（`cheng-2024-h-bnco.pdf#page=4-5` Table 1–2）。逐溶剂位移表当前通道未记载该项。
- **CO-v-DABNAMe / CO-v-DABNAPh（重要边界：eV 亦微增，但溶剂致变色微弱）**：由于母体 v-DABNAMe 本身极窄（15 nm），引入羰基及 N-Mes 后稀甲苯 nm 从 15 增至 21 nm（+6 nm），**eV 带宽亦真实微增**（Wiki 读 Fig. 3 为 **0.083 → 0.103 / 0.099 eV**，约 +0.016–0.020 eV）；但与 COB2 的 89 nm 强位移截然不同，其**溶剂致变色依然微弱（weak solvatochromic response）**，说明仍以 **SRCT 主导**（仅混入局部 n–π\*）。值得注意的是，成膜展宽并未等幅传递到 EL：DMIC-TRZ 1 wt% 膜 PL 带宽从 20 增至 26 nm（+6 nm），而直接器件 EL 带宽仅从 **25 nm 增至 26 nm（+1 nm）**（`zheng-2026-carbonyl-v-dabna.pdf#page=6-7,9`；`carbonyl-lock-green`；单硼 CO-BCzBN/CO-DABNA 亦仅呈轻度溶剂致变色，`zheng-2025-co-bczbn-dabna.pdf#page=5`；各文完整逐溶剂峰位表均引至 SI，当前通道未记载该项）。

---

## 二、硼氧核对硼氮核的谱宽分叉与 <30 nm 深蓝窄带拓扑条件

### 2.1 相同外围强给体且室温甲苯同波长下的控制变量对照：BO-SAC vs BN-SAC

目前最干净的“氧桥核 vs 氮桥核”控制变量配对是将**完全相同的螺环吖啶（SAC）强给体**分别连接在 BO 与 BN 受体核心上构成的 **BO-SAC** 与 **BN-SAC**（**证据层级声明**：来源为 SSRN 7070492 **未经同行评审预印本**，无 OLED 器件数据；文中另测溶液 F⁻ 荧光滴定检测限 1.49×10⁻⁷ / 4.39×10⁻⁸ M，不可外推为器件性能）（`yang-preprint-bo-bn-sac-core`、`obn-obo-acylation-packing-blue`；`yang-preprint-bo-bn-sac-core.pdf#page=1,21,33` Supp Table 1）。

| 指标（测试口径） | BO-SAC（氧桥核） | BN-SAC（氮桥核） | 分叉倍率/差值 |
|---|---:|---:|---|
| 室温甲苯 λ_abs / λ_em（nm） | **377 / 478** | **464 / 478** | **发射完全重合（478 nm）**；Stokes 位移 **101 nm vs 14 nm** |
| 室温甲苯 FWHM（nm） | **53** | **20** | **2.65 倍**（超过两倍展宽！） |
| 77 K 起始边 ΔE_ST（eV） | **0.58** | **0.08** | **7.25 倍**（差距 0.50 eV） |
| Φ_PL（积分球，%） / τ_p（ns） / τ_d（μs） | 59 / 2.87 / 2.03 | 68 / 2.52 / 1.02 | τ_d 慢 2 倍 |
| k_r（10⁷ s⁻¹）/ k_nr（10⁶ s⁻¹） | 0.80 / 5.57 | 1.36 / 6.24 | k_r 弱 41% |
| **推导 k_RISC（10⁷ s⁻¹）** | **0.18** | **1.96** | **慢 10.9 倍** |
| 计算 HOMO / E_g（eV） | −4.78 / 2.93 | −4.86 / 3.00 | 近似，氧核能隙略窄 0.07 eV |
| 计算 SOCME: S₁–T₁ / S₁–T₂ / S₁–T₃（cm⁻¹） | **≈0 / 0.01 / 0.30** | **0.61 / 0.89 / 0.02** | 低位自旋翻转通道完全截断 |

**为何同处 478 nm 却出现 >2 倍带宽与 10.9 倍 k_RISC 悬殊分叉？**（`yang-preprint-bo-bn-sac-core.pdf#page=9-10` Fig. 2）
- 尽管二者基态前线轨道分布表观相似（HOMO 均在 SAC 给体，LUMO 均在 BO/BN 核），但**强电负性氧桥削弱了硼氧核心内部的共振局域化与电子缓冲能力**，使 BO-SAC 的 S₁ 与 T₁ 演化为轨道特征高度一致的**长程电荷转移（LRCT）态**（空穴在 SAC、电子在 BO 核），因此伴随巨大 Stokes 位移（101 nm）、严重结构弛豫与 **53 nm 宽谱**，且 ΔE_ST 飙升至 0.58 eV；同时据 El-Sayed 规则，同属性 LRCT 使 `⟨S₁|Ĥ_SOC|T₁⟩ ≈ 0 cm⁻¹`、T₂（SAC 局域 LE 态）与 S₁ 的耦合也仅 **0.01 cm⁻¹**，只能借助 SRCT 性质的 T₃ 通道（0.30 cm⁻¹），致使 k_RISC 暴跌逾一个数量级。
- 相反，BN-SAC 仍保持强 **SRCT** 特征（Stokes 仅 14 nm，FWHM 仅 **20 nm**），且 T₁/T₂ 主要局域于 SAC 的螺芴片段而 S₁ 离域于整个 SAC 单元，明显的空间轨道差异激活了极强的 `⟨S₁|Ĥ_SOC|T₁⟩ = 0.61 cm⁻¹` 与 **`⟨S₁|Ĥ_SOC|T₂⟩ = 0.89 cm⁻¹`**（T₃ 仅 0.02 cm⁻¹），赋予其 0.08 eV 小 ΔE_ST 与 **1.96 × 10⁷ s⁻¹** 的超高推导 k_RISC（*口径提示*：室温光谱、77 K 起始能隙与基于 Φ_PL/τ 推导的速率非同一次直接测量）。

### 2.2 固态掺杂器件中氧桥／氧硼氮核心的谱宽展宽证据

即使溶液发射很窄，氧桥或氧硼氮分子在固态极化或高掺量下仍极易因平面堆积与分子间 CT 展宽至 **45–57 nm**：

- **ODBN（O–B–N–B–N 双硼延伸）vs OBN / NBN**：稀甲苯中 ODBN 为 **429 nm / 26 nm** 窄带紫蓝光（Stokes 11 nm，计算 S₁–T₂ SOC = **0.78 cm⁻¹**，为 OBN/NBN 的 ~4×/~2×）；但掺入 **DBFDPO（10 wt%）** 固态器件后红移并剧烈展宽逾两倍至 **446 nm / 54 nm**（OBN **437/44 nm**，NBN **452/40 nm**，三者 77 K ΔE_ST 为 0.19 / 0.20 / 0.12 eV，DBFDPO 膜 PLQY 86%/50%/71%，k_RISC 2.1×10⁴ / 1.3×10⁴ / 2.9×10⁴ s⁻¹），峰值 EQE 依次为 **24.15% / 15.7% / 23.02%**（`jin-2023-odbn`；`jin-2023-odbn.pdf#page=3-5`）。
- **3TBO vs 5TBO（高掺杂氧桥硼受体）**：稀甲苯 462/39 nm 与 457/44 nm；30 wt% mCBP 膜 PL 为 476/47 nm（PLQY 78.4%）与 466/43 nm（96.7%）；进入 **PPT（30 wt%）直接 OLED** 后，两者峰值同为 484 nm，EL 半峰宽分别达 **47 nm（3TBO）与 57 nm（5TBO）**（注意原表 Table 5 为 **57 nm**，勿与 mCBP 膜的 43 nm 混用），EQE_max/1000 为 **17.3%/10.3%** 与 **26.2%/16.7%**（`meng-2022-3tbo-5tbo`；`meng-2022-3tbo-5tbo.pdf#page=4,7` Table 1, Table 5）。
- **BO-o/m/pMeCz（堆积异构与分子间 CT）**：氧桥甲基咔唑位点异构体中，对位 **BO-pMeCz** 靠最优晶体堆积（PLQY 98%，k_RISC 6.7 × 10⁵ s⁻¹）取得 **31.75%** 峰值 EQE（435 nm，CIE (0.170, 0.088)），接近邻位（16.36%，439 nm）与间位（16.03%，423 nm）的两倍；然而三者 EL FWHM 仍滞留于 **45–54 nm**（邻/间/对位分别为 54 / 45 / 45 nm）（`liu-2025-bo-mecz-packing`；`liu-2025-bo-mecz-packing.pdf#page=11` Table 2；正文末误重复印作 BO-oMeCz 16.03%，应以 Table 2 的 BO-mMeCz 为准）。

### 2.3 引入氧桥或羰基并把深蓝 EL 锁在 <30 nm 的分子拓扑准则与代表性策略

要利用氧桥或羰基拓宽带隙、引入 n–π\* 或激活高三重态自旋耦合，同时严防半峰宽突破 30 nm，**分子拓扑必须同时满足三条准则**：① **避免“扭曲外围强给体—孤立氧/羰基受体”推拉型 LRCT 结构**，通过共价融合/桥连将激发态牢牢锚定在短程局域共振（SRCT）域；② **构筑跨子单元异质态或局部 n–π\* 杂化**，在不增大基态–激发态偶极矩与重组能的前提下，利用高阶三重态（T₂/T₃）与 S₁ 的轨道特征差异放大 SOC；③ **依托刚性大位阻外围屏蔽（叔丁基、间位/氟代芳基等）抑制固态共面 π–π 分子间 CT 堆积与浓度展宽**。

以下三类（外加两类佐证）代表性策略给出了严格的定量器件验证：

#### 策略一：sp² 氮桥连协同共振（BRC）整合硼氮核与氧桥 BOCz 单元
- **拓扑设计**：**BNA-BOCz** 与 **BNCz-BOCz** 将经典 MR 核（BNA/DABNA-1 或 BNCz/CzBN）与硼氧咔唑辅助单元（BOCz，源自 DOBNA）经 **sp² 杂化氮原子** 共价桥连，替代游离扭曲给体（`he-2026-bridged-bocz`；`he-2026-bridged-bocz.pdf#page=2,4` Fig. 1–2）。分立于两子单元的 SRCT/LE 激发态大幅增强高阶三重态耦合（BNA-BOCz：⟨S₁|Ĥ_SOC|T₃⟩ = **0.340 cm⁻¹**，ΔE_S1T3 = 0.0453 eV；BNCz-BOCz：⟨S₁|Ĥ_SOC|T₂⟩ = **0.173 cm⁻¹**，ΔE_S1T2 = 0.0646 eV）。
- **光物理与定量器件数据**（1 wt% SiTrzCz2 膜及 Table 2）：
  - **BNA-BOCz**：甲苯 **449 / 18 nm**（Stokes ~10 nm），薄膜 **451 / 21 nm**，ΔE_ST **0.11 eV**（母体 DABNA-1 0.20 eV），Φ_PL **98.4%**，τ_p/τ_d = 7.3 ns / **10.2 μs**（母体 93.7 μs），k_r **2.1 × 10⁷ s⁻¹**，k_RISC **1.7 × 10⁵ s⁻¹**（比 DABNA-1 的 9.9×10³ s⁻¹ 快 >17×）。**直接器件**（SiTrzCz2 5 wt%）：EL **455 / 23 nm**，CIE (0.15, 0.08)，**EQE_max = 36.9%**（蓝光指数 CE/CIE_y = 368）；**超荧光器件**（PPF + 25 wt% BO5TCz/mMDBA-DI + 1 wt% 客体）：EL **454 / 27 nm**（微增 4 nm 仍 <30 nm），**EQE_max/100/1000 = 40.7% / 30.8% / 22.7%**（CIE (0.14, 0.08)）。
  - **BNCz-BOCz**：甲苯 **473 / 21 nm**，薄膜 **475 / 22 nm**，ΔE_ST **0.10 eV**，Φ_PL **99.7%**，τ_p/τ_d = 5.1 ns / **38.2 μs**，k_r **3.8 × 10⁷ s⁻¹**，k_RISC **0.5 × 10⁵ s⁻¹**。**直接器件**（3 wt%）：EL **478 / 23 nm**，CIE (0.10, 0.21)（正文 p6 写 0.11, 0.21），**EQE_max = 40.2%**；**超荧光器件**：EL **482 / 27 nm**，**EQE_max/100/1000 = 42.6% / 36.2% / 25.0%**（`he-2026-bridged-bocz.pdf#page=5-8` Table 1–2）。

#### 策略二：DABNA 核心后期区域选择性酰化并环（刚性稠合羰基）
- **拓扑设计**：在 DABNA MR 骨架上经无路易斯酸区域选择性酰化并进一步分子内偶联构建完全稠合的羰基环 **`p-tBu-DABNA-CO-TBP`**，既不外挂独立扭曲给体，又能借助羰基 n 轨道将计算 **S₁–T₁ SOC 放大近十倍**（`p-tBu-DABNA` 0.046 → `p-tBu-DABNA-CO` 0.367 → `p-tBu-DABNA-CO-TBP` **0.434 cm⁻¹**），从而在 ΔE_ST 仍达 **0.235 eV** 的情况下激活 TADF（k_RISC = **3.08 × 10⁴ s⁻¹**）（`matsumuro-2026-acylation`；`matsumuro-2026-acylation.pdf#page=6-7`）。
- **定量器件数据**：1 wt% PhCzBCz 薄膜 PL 为 **454 / 22 nm**；在 PPF 主体中配 **m4TCzPhBN** 敏化剂的超荧光器件实现深蓝 **EL = 451 / 29 nm（严格 <30 nm）**，**EQE_max/100/1000 = 27.9% / 19.6% / 11.6%**（CE 22.1/15.8/9.9 cd/A，PE 24.2/12.2/5.4 lm/W）（`matsumuro-2026-acylation.pdf#page=6-7` Fig. 8）。

#### 策略三：全刚性大位阻梯形四硼氧骨架（配合氟化与位阻芳基屏蔽）
- **拓扑设计**：**`4F-BOB4`**（对照 **`4M-BOB4`**）将四个硼氧节点嵌入刚性梯形共轭平面，同时以多个叔丁基及二氟苯/二甲基苯立体基团抑制 π–π 聚集，消除固态与高掺量极化展宽（`wu-2026-4f-bob4`、`bt2020-direct-vs-sensitized-dob`；`wu-2026-4f-bob4.pdf#page=5-6`）。
- **定量器件数据**：甲苯 FWHM 仅 **14 nm**（4M-BOB4 为 12 nm）；5 wt% DOBNA-OAr 膜 PLQY **82%**、τ_p **5.53 ns**、τ_d **4.85 μs**（*注*：PDF 原页 Symbol 字体提取文本易误显为 `ms`，同句明确注明“microsecond-scale lifetime”且 k_RISC 达 10⁶ 量级）、k_r **1.85 × 10⁷ s⁻¹**、k_ISC **1.56 × 10⁸ s⁻¹**、**k_RISC = 1.59 × 10⁶ s⁻¹**（4M-BOB4 为 2.22 × 10⁶ s⁻¹）。无敏化 DOBNA-OAr **直接器件**在 2 wt% 时交付超窄紫蓝光 **EL = 442 / 16 nm**、**CIE_y = 0.025**、**EQE_max/100/1000 = 19.1% / 17.9% / 12.5%**；提浓至 5 wt% 获 **EQE_max = 20.9%**（1,000 cd/m² 滚降 38.8%，即约 12.8%，CIE_y = 0.030）。反观采用螺旋扭曲拓扑的同主体氧硼体系 **BO-DPAB3 / BO-DPAB4** 虽在 5 wt% 获更高 EQE（25.3% / 30.1%），但 EL FWHM 展宽至 **30–36 nm**（`bt2020-direct-vs-sensitized-dob`；`wu-2026-bo-dpab.pdf#page=4,7`），进一步证明**“刚性平面化锁谱 + 立体位阻隔绝堆积”**对锁死 <30 nm 的决定作用。

*(辅助佐证)*：① **单硼羰基锁 + 超荧光**（`CO-BCzBN` HF **465/27 nm**、37.9%/26.7%；`CO-DABNA` HF **449/22 nm**、22.8%/9.3%，`zheng-2025-co-bczbn-dabna.pdf#page=7`）；② **不对称 DOB2 氧硫局部替换**（`DOB2-DABNA-C-NP` 母体与含硫体在 DOBNA-Tol 1 wt% 直接器件分别保持 **458/23 nm** [21.7%/20.8%] 与 **461/22 nm** [24.3%/23.9%]，1 wt% PS 膜 k_RISC 由 9.0×10⁵ 升至 2.9×10⁶ s⁻¹，500 cd/m² LT50 12 → 39 h，跨文对比需核对传输层完整堆栈，`bt2020-direct-vs-sensitized-dob`；`ochi-dob2-c-np.pdf#page=8-9`、`ochi-2025-dob2-sulfur.pdf#page=3-5`）。

---

## 三、核心汇总对照表

| 科学维度 | 负向/展宽/强依赖范式（原因） | 正向/窄带/高保持范式（机制） | 代表性定量反差 |
|---|---|---|---|
| **羰基并环位移方向** | 单硼蓝光核：线性 N–π–C=O 削弱芳胺供电子性、拓宽带隙 | 多硼/扩展核：强吸电子羰基直接稳定 LUMO（−0.53 至 −0.66 eV），幅度近 HOMO 2 倍 | −15/−20 nm（CO-DABNA/CO-BCzBN） vs **+35/+40/+52 nm**（CO-v-DABNA/COB2） |
| **单纯平面化 vs 电子工程** | 饱和亚甲基桥（AcB2）：锁平面收窄蓝移但 ΔE_ST 反增且无 T₂ 通道 | 氧化为羰基桥（COB2）：打开近简并 T₂→S₁（ΔE_S1T2 0.01 eV，SOC 0.80 cm⁻¹） | AcB2 **10.1%/2.7%**（k_RISC 5.6×10⁴） vs COB2 **37.3%/27.6%**（1.7×10⁶ s⁻¹） |
| **直接 vs 敏化 OLED** | 单硼羰基体：ΔE_ST 升至 0.22 eV，k_RISC 困在 10⁴ s⁻¹，依赖 HF 抑滚降 | 多硼羰基体：ΔE_ST 骤降 + 高阶三重态 SOC 飙升，二元直接器件低滚降 | CO-BCzBN 直接 1,000 cd/m² **7.0%**（HF 26.7%） vs CO-v-DABNAPh 直接 **34.8%**（滚降 3.9%） |
| **BO vs BN 相同强给体** | BO-SAC：强氧桥诱导 LRCT，Stokes 101 nm，ΔE_ST 巨幅扩大 | BN-SAC：维持 SRCT，T₁/T₂–S₁ 强耦合（SOC 0.61/0.89 cm⁻¹） | 同 478 nm：FWHM **53 vs 20 nm**，ΔE_ST **0.58 vs 0.08 eV**，k_RISC **0.18 vs 1.96 ×10⁷ s⁻¹**（预印本） |
| **含氧/羰基 <30 nm 拓扑** | 游离扭曲给体或共面堆积：ODBN 54 nm、5TBO 57 nm、BO-pMeCz 45 nm | BRC 协同共振 / 后期酰化并环 / 刚性大位阻梯形四硼氧 | BNA-BOCz **455/23 nm（36.9%）**；p-tBu-DABNA-CO-TBP **451/29 nm（27.9%）**；4F-BOB4 **442/16 nm（19.1%）** |

---

## 主要参考出处（Wiki Slug + 回查 PDF 页码）
1. `carbonyl-shift-reversal`、`zheng-2025-co-bczbn-dabna`（`zheng-2025-co-bczbn-dabna.pdf#page=3,4,5,6,7` Table 1–2）
2. `zheng-2026-carbonyl-v-dabna`、`carbonyl-lock-green`（`zheng-2026-carbonyl-v-dabna.pdf#page=3,4,5,6,7,8,9` Scheme 1b, Fig. 1–3, Table 1–2）
3. `chen-2026-cob2`（`chen-2026-cob2.pdf#page=1,3,4,5,6,7,8` Fig. 2–3, Table 1–2）
4. `cheng-2024-h-bnco`（`cheng-2024-h-bnco.pdf#page=4,5` Table 1–2）
5. `obn-obo-acylation-packing-blue`、`yang-preprint-bo-bn-sac-core`（`yang-preprint-bo-bn-sac-core.pdf#page=1,9,10,11,21,33` Fig. 2, Supp Table 1；*SSRN 7070492 未经同行评审预印本*）
6. `jin-2023-odbn`（`jin-2023-odbn.pdf#page=3,4,5`）
7. `meng-2022-3tbo-5tbo`（`meng-2022-3tbo-5tbo.pdf#page=4,7` Table 1, Table 5）
8. `liu-2025-bo-mecz-packing`（`liu-2025-bo-mecz-packing.pdf#page=11` Table 2）
9. `he-2026-bridged-bocz`（`he-2026-bridged-bocz.pdf#page=2,3,4,5,6,7,8` Fig. 1–2, Table 1–2）
10. `matsumuro-2026-acylation`（`matsumuro-2026-acylation.pdf#page=6,7` Fig. 8）
11. `bt2020-direct-vs-sensitized-dob`、`wu-2026-4f-bob4`（`wu-2026-4f-bob4.pdf#page=5,6` Table 1–2）、`wu-2026-bo-dpab`（`wu-2026-bo-dpab.pdf#page=4,7`）、`ochi-dob2-c-np`（`ochi-dob2-c-np.pdf#page=8,9`）、`ochi-2025-dob2-sulfur`（`ochi-2025-dob2-sulfur.pdf#page=3,4,5`）