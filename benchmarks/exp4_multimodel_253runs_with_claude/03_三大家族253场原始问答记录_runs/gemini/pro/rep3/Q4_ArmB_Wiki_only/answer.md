以下回答严格基于 Arm B 授权数据源（`<WIKI_ROOT>/page/*.md` 与只读 `desk8.sqlite3`）整理，未读取任何原始 PDF。凡当前授权通道中未记载的底层细分参数，均逐项明确标注为“当前通道未记载该项”。

---

### 一、羰基并环在单硼与多硼母核上的色移及敏化依赖反转

#### 1. 稀甲苯发射位移与单纯平面化对照（`BCz-BN`/`t-DABNA` vs `v-DABNAMe`/`B2`）

把羰基桥并入含硼多重共振（MR-TADF）母核时，位移方向与带宽演化随母核硼数及接入位点发生剧烈反转（`carbonyl-shift-reversal` [^1]–[^3]；`zheng-2025-co-bczbn-dabna` [^1]；`zheng-2026-carbonyl-v-dabna` [^2]；`chen-2026-cob2` [^2]）：

| 母体 → 衍生物（体系类型） | 稀甲苯 λ_abs（nm） | 稀甲苯 λ_em（nm） | 峰位位移（nm） | 稀甲苯 FWHM（nm / eV） | ΔE_ST（实验，含口径） | 关键出处（Wiki slug + 脚注 / record_id） |
|---|---:|---:|---:|---:|---:|---|
| `BCz-BN` → `CO-BCzBN`（单硼蓝光） | 467 → 453 | 482 → 462 | **−20** | 22 → 16 nm（−6 nm） | 0.16 → 0.22 eV（+0.06 eV）ᵃ | `zheng-2025-co-bczbn-dabna` [^1]；`wiki:deepblue8-bczbn-co-tol-pl`、`wiki:deepblue8-cobczbn-tol-pl` 及其 `record.extra` 摘录 |
| `t-DABNA` → `CO-DABNA`（单硼蓝光） | 444 → 436 | 460 → 445 | **−15** | 23 → 18 nm（−5 nm） | 0.18 → 0.22 eV（+0.04 eV）ᵃ | `zheng-2025-co-bczbn-dabna` [^1]；`wiki:deepblue8-tdabna-co-tol-pl`、`wiki:deepblue8-codabna-tol-pl` 及其 `record.extra` 摘录 |
| `v-DABNAMe` → `CO-v-DABNAMe`（多硼） | 460 → 493 | 468 → 503 | **+35** | 15/0.083 → 21/0.103 | 26 → 14 meVᵇ（计算 0.037→0.031 eV） | `zheng-2026-carbonyl-v-dabna` [^2][^7]；`wiki:cvl-v-sol-pl`、`wiki:cvl-co-me-sol-pl`、`wiki:cvl-v-fig3-fw-ev`、`wiki:cvl-co-me-fig3-fw-ev` |
| `v-DABNAMe` → `CO-v-DABNAPh`（多硼） | 460 → 498 | 468 → 508 | **+40** | 15/0.083 → 21/0.099 | 26 → 15 meVᵇ（计算 0.037→0.034 eV） | `zheng-2026-carbonyl-v-dabna` [^2][^7]；`wiki:cvl-co-ph-sol-pl`、`wiki:cvl-co-ph-fig3-fw-ev` |
| `B2` → `COB2`（多硼/双硼） | 433 → 482 | 455 → 507 | **+52** | 31/0.18 → 35/0.16 | 0.17 → 0.10 eV（−0.07 eV）ᶜ | `chen-2026-cob2` [^2]；`wiki:device8-b2-tol-pl`、`wiki:device8-cob2-tol-pl` 及其 `record.extra` 摘录 |
| `B2` → `AcB2`（双硼对照）ᵈ | 433 → 425 | 455 → 444 | **−11** | 31/0.18 → 22/0.13 | 0.17 → 0.19 eV（+0.02 eV）ᶜ | `chen-2026-cob2` [^2]；`wiki:device8-acb2-tol-pl` 及其 `record.extra` 摘录 |

- 注 ᵃ：`zheng-2025-co-bczbn-dabna` 缓存 Table 1 原表摘录列示 `0.16 / 0.22 / 0.18 / 0.22`，但表头测算口径（如 77 K 峰值或起始边）在缓存摘录中被截断，不擅自补定。
- 注 ᵇ：`zheng-2026-carbonyl-v-dabna` 实验 ΔE_ST 为 77 K 荧光/磷光起始能之差；SCS-CC2 // B3LYP/6-31G(d,p) 理论值单独列示。MOMAP 模拟 PL 峰/FWHM 为 `455/16`、`496/21`、`506/21 nm`（理论谱不替代实测）（`zheng-2026-carbonyl-v-dabna` [^7]）。
- 注 ᶜ：`chen-2026-cob2` Table 1 缓存摘录另给出 S₁ / T₁：`B2` 为 **2.73 / 2.56 eV**，`AcB2` 为 **2.79 / 2.60 eV**，`COB2` 为 **2.45 / 2.35 eV**（`wiki:device8-b2-tol-pl` 等 `record.extra`）。
- 注 ᵈ **关于“饱和亚甲基桥对照 `AcB2`”的结构边界说明**：`desk8.sqlite3` 中 `AcB2`（`WIKI-9C0CA71EE90AFD27F391`）和 `COB2`（`WIKI-EF30C6E02448294716F9`）的实体状态均为 `structure_pending`（`has_smiles=0`），Wiki 正文未显式写出 `AcB2` 桥基的“饱和亚甲基/C(CH₃)₂”化学名，但确系 `chen-2026-cob2` 中与 `B2` 母体及羰基锁定 `COB2` 同表对照的非羰基化锁定分子。其相对 `B2` 表现为**发射蓝移 −11 nm（455 → 444 nm）**、**FWHM 剧烈收窄（31 nm / 0.18 eV → 22 nm / 0.13 eV）**、**S₁/E_g 展宽 +0.06 eV（2.73 → 2.79 eV）**、**ΔE_ST 反而增大（0.17 → 0.19 eV）**；在 `mCP / 2 wt%` 直接器件（Table 2）中，`AcB2`（EL **454 nm / 29 nm (0.19 eV)**，L_max 5,282 cd/m²，CE 8.6 cd/A，PE 6.4 lm/W，EQE_max/1,000 cd/m² = **10.1% / 2.7%**，CIE `(0.14, 0.09)`）相较母体 `B2`（EL **464 nm / 39 nm (0.23 eV)**，L_max 2,797 cd/m²，CE 14.2 cd/A，PE 9.7 lm/W，EQE_max/1,000 cd/m² = **11.2% / 3.5%**，CIE `(0.15, 0.15)`）仅改善了色纯度和蓝移，却因 ΔE_ST 升高未能提高甚至略微降低了直接器件 EQE（`chen-2026-cob2` [^5][^6]；`wiki:device8-b2-eqe`、`wiki:device8-acb2-eqe` 及其 `record.extra`）。（当前通道未记载 `B2` 与 `AcB2` 的薄膜 PLQY、τ_p、τ_d、k_r、k_ISC、k_RISC 数值。）

另可参看邻近对照 `yang-2024-tczbao` [^1]：碳桥 `TCZBAC` 引入羰基转为 `TCZBAO` 时，稀甲苯 PL 从 `492 nm / 35 nm` 变为 `507 nm / 30 nm`（+15 nm，−5 nm），再次表明羰基化方向强烈依赖母核拓扑与并环位置。

#### 2. 色移反转与动力学分叉机制：前线轨道、ΔE_ST、k_r 与高阶三重态 SOC 通道

**（1）为什么单硼蓝移而多硼大幅红移（前线轨道 HOMO/LUMO 移动幅度）**
- 总体分工（`carbonyl-shift-reversal` 简介）：位移方向取决于羰基接入位置是主要**削弱外围芳胺供电子共轭**（并抑制外围基团弛豫、拉大带隙），还是**直接稳定多硼核心的 LUMO**。
- **多硼 `v-DABNAMe` → `CO-v-DABNAMe` / `CO-v-DABNAPh`**（无水二氯甲烷 CV 测 HOMO，吸收起始光学能隙推算 LUMO；`zheng-2026-carbonyl-v-dabna` [^1]；`carbonyl-shift-reversal` [^7]）：
  - HOMO：**−5.07 eV → −5.40 / −5.44 eV**（分别下移 **0.33 / 0.37 eV**）；
  - LUMO：**−2.44 eV → −2.97 / −3.03 eV**（分别下移 **0.53 / 0.59 eV**，降幅逾 0.5 eV）；
  - LUMO 稳定幅度明显超过 HOMO 下移幅度，光学带隙由 **2.63 eV** 收缩至 **2.43 / 2.41 eV**（−0.20 / −0.22 eV），DFT 仍保留 MR 交替局域分布，故净效应为大幅红移 +35 / +40 nm。
- **双硼 `B2` → `AcB2` / `COB2`**（`chen-2026-cob2` Table 1 缓存摘录）：
  - `B2` → `AcB2`：HOMO **−5.09 → −5.04 eV**（+0.05 eV），LUMO **−2.36 → −2.25 eV**（+0.11 eV），E_g **2.73 → 2.79 eV**（+0.06 eV），因而发生 −11 nm 蓝移；
  - `COB2`：S₁ 从 2.73 eV 大幅降至 **2.45 eV**（−0.28 eV），但其具体 HOMO/LUMO 数值在缓存摘录 `2.4` 处截断，**当前通道未记载该项**。
- **单硼 `BCz-BN`/`CO-BCzBN` 与 `t-DABNA`/`CO-DABNA`**：其具体实验或计算 HOMO/LUMO 数值及 ΔHOMO/ΔLUMO 移动幅度，**当前通道未记载该项**。

**（2）单重态辐射速率 k_r、ΔE_ST、k_RISC 及高阶三重态 SOC 通道定量对比**

| 分子（薄膜条件） | PLQY（%） | τ_p（ns） | τ_d（μs） | k_r（×10⁷ s⁻¹） | k_ISC（×10⁷ s⁻¹） | k_RISC（s⁻¹） | 计算 SOC（cm⁻¹） | 出处 |
|---|---:|---:|---:|---:|---:|---:|---|---|
| `BCz-BN`（1 wt% PhCzBCz, 298 K, N₂） | 91 | 6.8 | 100.4 | **10.2** | 3.8 | **1.4 × 10⁴** | 当前通道未记载该项 | `zheng-2025-co-bczbn-dabna` [^1]；`wiki:deepblue8-bczbn-co-*` 及 `record.extra` |
| `CO-BCzBN`（1 wt% PhCzBCz, 298 K, N₂） | 97 | 4.0 | 65.9 | **23.5**（↑2.3×） | 1.1 | **1.6 × 10⁴**（↑1.14×） | 当前通道未记载该项 | `zheng-2025-co-bczbn-dabna` [^1]；`wiki:deepblue8-cobczbn-*` 及 `record.extra` |
| `t-DABNA`（1 wt% PhCzBCz, 298 K, N₂） | 88 | 7.5 | 93.7 | **6.0** | 6.5 | **2.1 × 10⁴** | 当前通道未记载该项 | `zheng-2025-co-bczbn-dabna` [^1]；`wiki:deepblue8-tdabna-co-*` 及 `record.extra` |
| `CO-DABNA`（1 wt% PhCzBCz, 298 K, N₂） | 93 | 3.1 | 31.2 | **24.6**（↑4.1×） | 5.8 | **3.9 × 10⁴**（↑1.86×） | 正文称 SOC 增大，具体 cm⁻¹ 当前通道未记载 | `zheng-2025-co-bczbn-dabna` [^1]；`wiki:deepblue8-codabna-*` 及 `record.extra` |
| `v-DABNAMe`（1 wt% PhCzBCz, 298 K, N₂） | 92 | 4.6 | 5.4 | **16.1** | 4.3 | **2.3 × 10⁵**（DMIC-TRZ 膜 **5.6 × 10⁵**） | S₁–T₃ = **0.134**；S₁–T₁ = **0.028** | `zheng-2026-carbonyl-v-dabna` [^2][^6][^7]；`wiki:cvl-v-*` 及 `record.extra` |
| `CO-v-DABNAMe`（1 wt% PhCzBCz, 298 K, N₂） | 98 | 6.3 | 4.5 | **6.7**（↓2.4×） | 9.0 | **5.2 × 10⁵**（DMIC-TRZ 膜 **8.4 × 10⁵**） | S₁–T₃ = **0.456**（↑3.4×） | `zheng-2026-carbonyl-v-dabna` [^2][^6][^7]；`wiki:cvl-co-me-*` 及 `record.extra` |
| `CO-v-DABNAPh`（1 wt% PhCzBCz, 298 K, N₂） | 99 | 6.0 | 4.7 | **6.1**（↓2.6×） | 10.5 | **5.8 × 10⁵**（DMIC-TRZ 膜 **9.1 × 10⁵**） | S₁–T₃ = **0.552**（↑4.1×）；S₁–T₁ = **0.028** | `zheng-2026-carbonyl-v-dabna` [^2][^6][^7]；`wiki:cvl-co-ph-*` 及 `record.extra` |
| `COB2`（3 wt% SF3-TRZ, RT） | 97 | 未记载 | **0.8** | 未记载 | 未记载 | **1.7 × 10⁶** | 正文归因 T₂ 通道；具体 cm⁻¹ 未记载 | `chen-2026-cob2` [^1]–[^3]；`wiki:device8-cob2-film-plqy`、`wiki:device8-cob2-film-risc` |

- **关键口径核验（非辐射速率 k_nr）**：
  - `zheng-2026-carbonyl-v-dabna` Table 1 缓存原表摘录中，k_nr（×10⁶ s⁻¹）由 `v-DABNAMe` 的 **14.0** 骤降至 `CO-v-DABNAMe` 的 **1.4** 与 `CO-v-DABNAPh` 的 **0.6**（按 `1/τ_p = k_r + k_nr + k_ISC` 与 `PLQY = k_r / (k_r + k_nr)` 核对均精确闭合：`16.1+1.40+4.3 = 21.8 ≈ 10²/4.6`、`6.7+0.14+9.0 = 15.84 ≈ 10²/6.3`、`6.1+0.06+10.5 = 16.66 ≈ 10²/6.0`）。
  - `zheng-2025-co-bczbn-dabna` Table 1 缓存原表摘录中，k_nr 列数值为 `7.7 / 7.2 / 8.2 / 1.8`，因单位表头被截断，由 `1/τ_p` 核对前三项量级约为 10⁶ s⁻¹（0.77/0.72/0.82 ×10⁷ s⁻¹）而 `CO-DABNA` 对应约 1.8 ×10⁷ s⁻¹ 量级，谨注明表头未完整保留。
  - DMIC-TRZ 薄膜数据系 `zheng-2026-carbonyl-v-dabna` 正文对补充图表的转述（Figures S33–S34 / Table S5）。
- **动力学反转本质**：
  - **单硼羰基化**使 **k_r 飙升 2.3–4.1 倍**（达 23.5–24.6 × 10⁷ s⁻¹），但 **ΔE_ST 反而增大 0.04–0.06 eV 至 0.22 eV**，**k_RISC 仍困于 10⁴ s⁻¹ 量级**（1.6–3.9 × 10⁴ s⁻¹），τ_d 长达 31.2–65.9 μs。
  - **多硼羰基化**则呈镜像反转：在 `v-DABNAMe` 体系中 **k_r 下降 2.4–2.6 倍**（16.1 → 6.7 / 6.1 × 10⁷ s⁻¹），但 **k_ISC 加倍以上**（4.3 → 9.0 / 10.5 × 10⁷ s⁻¹），**ΔE_ST 显著收窄**（26 → 14–15 meV；`B2`→`COB2` 0.17 → 0.10 eV），且**高阶三重态 SOC 通道打开**（`CO-v-DABNA` 的 S₁–T₁ SOC 与母体同样仅 0.028 cm⁻¹，但 S₁–T₃ SOC 激增至 0.456–0.552 cm⁻¹，结合羰基氧附近差分密度与较小计算 T₂–T₁ 能隙，提示部分 n–π* 混合与高阶三重态参与；`COB2` 与另文 `cheng-2024-h-bnco` 的双羰基 `h-BNCO-1`（k_RISC = 1.79 × 10⁵ s⁻¹）亦将加速归因于 **T₂ 通道**），从而将 k_RISC 推升至 **5.2–9.1 × 10⁵ s⁻¹** 乃至 **1.7 × 10⁶ s⁻¹**、τ_d 压低至 **4.5–4.7 μs** 甚至 **0.8 μs**。

#### 3. 直接 OLED 与敏化（HF）OLED 的效率滚降反转

| 发射体（架构、主体、掺量） | EL 峰 / FWHM（nm） | V_on（V） | EQE max / 100 / 1,000 cd/m²（%） | 滚降 / 亮度 / 寿命备注 | CIE (x, y) | 出处 |
|---|---|---:|---|---|---:|---|
| `CO-BCzBN`（直接，1 wt%） | 466 / 23 | 3.0 | **35.1 / 18.0 / 7.0** | 1,000 cd/m² 相对滚降约 **80%** | (0.125, 0.105) | `zheng-2025-co-bczbn-dabna` [^3]；`wiki:deepblue8-cobczbn-dir-*` |
| `CO-BCzBN`（HF：PhCzBCz + 35 wt% 4TCzBN + 1 wt%） | 465 / 27 | 2.9 | **37.9 / 35.0 / 26.7** | 1,000 cd/m² EQE 提至近 3.8 倍（CE 43.7 cd/A，PE 47.3 lm/W） | (0.133, 0.141) | `zheng-2025-co-bczbn-dabna` [^3]；`wiki:deepblue8-cobczbn-hf-*` |
| `CO-DABNA`（直接，3 wt%） | 449 / 21 | 4.5 | **8.3 / 2.0 / —** | 1,000 cd/m² 原表标“—”（CE 4.8 cd/A，PE 3.4 lm/W） | (0.144, 0.064) | `zheng-2025-co-bczbn-dabna` [^3]；`wiki:deepblue8-codabna-dir-*` |
| `CO-DABNA`（HF：PhCzBCz + 15 wt% 3Cz2BN + 3 wt%） | 449 / 22 | 3.9 | **22.8 / 14.5 / 9.3** | CE 16.7 cd/A，PE 13.5 lm/W | (0.146, 0.078) | `zheng-2025-co-bczbn-dabna` [^3]；`wiki:deepblue8-codabna-hf-*` |
| `v-DABNAMe`（二元直接：DMIC-TRZ / 1 wt%） | 476 / 25 | 2.50 | **27.0 / — / 21.6** | 相对滚降 **20.0%**；L_max 49,600 cd/m²；另制寿命组 LT50=19 hᵃ | (0.12, 0.28) | `zheng-2026-carbonyl-v-dabna` [^3][^8]；`wiki:cvl-v-t2-*`、`wiki:cvl-v-life-*` |
| `CO-v-DABNAMe`（二元直接：DMIC-TRZ / 1 wt%） | 516 / 26 | 2.55 | **35.3 / — / 34.1** | 相对滚降仅 **3.4%**；L_max 66,920 cd/m²；水平偶极 83%；另制寿命组 LT50=80 hᵃ | (0.18, 0.72) | `zheng-2026-carbonyl-v-dabna` [^3][^8]；`wiki:cvl-co-me-t2-*` |
| `CO-v-DABNAPh`（二元直接：DMIC-TRZ / 1 wt%） | 520 / 26 | 2.55 | **36.2 / — / 34.8** | 相对滚降仅 **3.9%**；L_max 88,390 cd/m²；水平偶极 85%；另制寿命组 LT50=94 hᵃ | (0.19, 0.73) | `zheng-2026-carbonyl-v-dabna` [^3][^8]；`wiki:cvl-co-ph-t2-*` |
| `COB2`（直接：SF3-TRZ / 3 wt%） | 532 / 47（0.19 eV） | 未记载 | **37.3 / — / 27.6** | L_max 11,840 cd/m²，CE 147.9 cd/A，PE 140.1 lm/W；LT95≈214 hᵇ | (0.31, 0.65) | `chen-2026-cob2` [^5][^6]；`wiki:device8-cob2-*` |

- 注 ᵃ：`zheng-2026-carbonyl-v-dabna` 的 LT50（初始亮度 1,000 cd/m² 实测 19 / 80 / 94 h）来自另制独立寿命器件（正文指 Figure S42/S43），对应峰值/1,000 cd/m² EQE 分别为 `17.1%/13.5%`、`27.6%/25.8%`、`29.6%/28.0%`，主体/掺量未在主文列出，严禁与 Table 2（35.3%/34.1%、36.2%/34.8%）混拼。另 `v-DABNAMe` / `CO-v-DABNAMe` / `CO-v-DABNAPh` 由 DMIC-TRZ 主体向客体的计算光谱重叠 FRET 效率分别为 61.6% / 67.4% / 68.1%。
- 注 ᵇ：`COB2` 的 `LT95 ≈ 214 h`（初始 1,000 cd/m²）来自**另一套敏化器件**（`chen-2026-cob2` [^6]；`wiki:device8-cob2-sens-life-lt95`），不可当作直接器件寿命。
- **物理因果**：单硼羰基化分子虽有高 k_r 与高 PLQY，但 ΔE_ST 扩大且 k_RISC 慢至 10⁴ s⁻¹ 量级，直接器件中高亮度三重态堆积导致剧烈滚降（如 `CO-BCzBN` 从 35.1% 崩至 7.0%），必须依赖 4TCzBN/3Cz2BN 敏化剂分流三重态回收。相反，多硼羰基化分子凭借小 ΔE_ST 与 T₂/T₃ SOC 增强把 k_RISC 拉高 1–2 个数量级（~10⁵–10⁶ s⁻¹）、配合 97–99% PLQY 及高水平偶极取向（83%–85%），无需敏化剂即可在二元直接器件中维持高效率与极低滚降。此外需守住口径边界：三篇论文主体（PhCzBCz、DMIC-TRZ、SF3-TRZ）与掺量（1 wt% vs 3 wt%）各不相同，跨文比较必须先在各篇母体–产物对内部核对差值（`carbonyl-shift-reversal` 证据边界）。

#### 4. 多硼羰基化分子的“能量尺度（eV）带宽”与“溶剂致变色行为”

- **能量尺度（eV）带宽呈现两种截然不同的结果**（由 `E = hc/λ` 得一阶关系 `ΔE ≈ 1239.84 Δλ / λ²`，`linewidth-energy-ranking`）：
  1. **`v-DABNAMe` → `CO-v-DABNAMe` / `CO-v-DABNAPh`（真实能量展宽）**：稀甲苯 FWHM 由 **15 nm → 21 nm / 21 nm**（增幅 +40%），远超红移导致的 λ² 标度因子（`(503/468)² = 1.155`，`(508/468)² = 1.178`），因此**能量尺度带宽同步增大：0.083 eV → 0.103 eV / 0.099 eV**（+0.020 / +0.016 eV；`zheng-2026-carbonyl-v-dabna` Figure 3）。不过从甲苯进入 DMIC-TRZ 薄膜和直接器件 EL 时，羰基化分子的固态额外展宽反而被抑制：`v-DABNAMe` 从 15 → 20（膜）→ 25 nm（EL，+10 nm），而 `CO-v-DABNAMe` / `CO-v-DABNAPh` 为 21 → 26 → 26 nm 与 21 → 25 → 26 nm（+5 nm；`carbonyl-lock-green`）。
  2. **`B2` → `COB2`（波长增宽、能量尺度反而变窄）**：稀甲苯中波长 FWHM 从 **31 nm 增至 35 nm**（+4 nm），但峰位红移 +52 nm（455 → 507 nm，`(507/455)² = 1.24`），折算为能量尺度后 **`COB2`（0.16 eV）反而窄于母体 `B2`（0.18 eV）**（−0.02 eV，`chen-2026-cob2` Table 1 缓存摘录）。同样的反转也出现在直接器件 EL 中：`COB2` 的 **47 nm（@ 532 nm）折合 0.19 eV**，与蓝光刚化对照 `AcB2`（29 nm @ 454 nm = **0.19 eV**）持平，并**窄于** `B2`（39 nm @ 464 nm = **0.23 eV**）（Table 2 缓存摘录）。
- **溶剂致变色行为（诚实边界）**：经完整检索 `zheng-2025-co-bczbn-dabna`、`zheng-2026-carbonyl-v-dabna`、`chen-2026-cob2` 的全部词条、`chunk`、`record` 与 `record.extra`，**当前通道未记载** `CO-v-DABNAMe`、`CO-v-DABNAPh`、`COB2`（以及 `CO-BCzBN`、`CO-DABNA`）在正己烷至 DMF/乙腈等多极性溶剂中的溶剂致变色位移定量数据（`当前通道未记载该项`）。当前通道仅记载了从非极性甲苯到固态主体的介质红移（如 `v-DABNAMe` 468 → 474/475 nm、`CO-v-DABNAMe` 503 → 515/516 nm、`CO-v-DABNAPh` 508 → 519/520 nm，伴随单晶 π–π 距从 3.90–4.24 Å 缩短至 3.35–4.12 Å；`zheng-2026-carbonyl-v-dabna` [^2][^5][^6]）。

---

### 二、硼氧核对硼氮核的谱宽分叉与 `<30 nm` 深蓝窄带拓扑条件

#### 1. 相同外围强给体、同波长控制变量对照：`BO-SAC` vs `BN-SAC`

最干净的对照来自将**完全相同的螺环吖啶（SAC）强给体**分别接到硼氧（BO）与硼氮（BN）核心的预印本（**SSRN 7070492，未经同行评审**，`yang-preprint-bo-bn-sac-core` [^1]–[^5]；`obn-obo-acylation-packing-blue` [^5][^6]）：

| 指标（测定条件与口径） | `BO-SAC`（硼氧核） | `BN-SAC`（硼氮核） | 分叉倍数 / 差值 | 出处（record_id / 脚注） |
|---|---:|---:|---|---|
| 稀甲苯吸收峰 λ_abs（RT） | **377 nm** | **464 nm** | 差 −87 nm（Stokes 位移 **101 vs 14 nm**） | `yang-preprint-bo-bn-sac-core` [^4] `record.extra` |
| 稀甲苯发射峰 λ_em（RT） | **478 nm** | **478 nm** | 完全重合（0 nm） | `yang-preprint-bo-bn-sac-core` [^4] |
| 稀甲苯 PL FWHM（RT） | **53 nm** | **20 nm** | **2.65 倍**（超过两倍） | `wiki:yang-preprint-bo-sac-fwhm`、`wiki:yang-preprint-bn-sac-fwhm` |
| ΔE_ST（77 K 荧光/磷光起始边估算） | **0.58 eV** | **0.08 eV** | **7.25 倍**（+0.50 eV） | `yang-preprint-bo-bn-sac-core` [^4] `record.extra` |
| PLQY（%） | **59%** | **68%** | −9 个百分点 | 同上 |
| τ_p / τ_d | 2.87 ns / **2.03 μs** | 2.52 ns / **1.02 μs** | τ_d 慢约 2 倍 | 同上 |
| 推导 k_RISC（由 PLQY 与瞬态估算） | **0.18 × 10⁷ s⁻¹**（1.8 × 10⁶） | **1.96 × 10⁷ s⁻¹** | **10.9 倍**（差逾一个数量级） | `wiki:yang-preprint-bo-sac-krisc`、`wiki:yang-preprint-bn-sac-krisc` |

- **注**：缓存摘录另含两列 `0.80 / 5.57`（`BO-SAC`）与 `1.36 / 6.24`（`BN-SAC`），表头可见 `k_nr (10⁶ s⁻¹)`（核验 `0.80/(0.80+0.557)=59.0%`、`1.36/(1.36+0.624)=68.5%`，与 PLQY 吻合，但因前列表头截断，谨慎标注单位表头不完整）。
- **机制与证据边界**：强电负性氧桥削弱了受体核心的交替共振局域性，当与强给体 SAC 相连时，NTO/SOC 计算（模型证据）指出 **`BO-SAC` 转为更重的长程电荷转移（LRCT）特征**（与高达 101 nm 的 Stokes 位移、53 nm 宽谱和 0.58 eV 大 ΔE_ST 相互印证），而 **`BN-SAC` 维持短程局域共振（SRCT）**（14 nm 小 Stokes 位移、20 nm 窄谱、0.08 eV 小 ΔE_ST 及逾十倍快 k_RISC）。须注意该预印本**无 OLED 器件数据**，其另报的 F⁻ 荧光滴定检测限（1.49 × 10⁻⁷ vs 4.39 × 10⁻⁸ M）属于溶液分析指标，不可视作电致发光性能（`yang-preprint-bo-bn-sac-core` [^5]）。

#### 2. 固态掺杂器件中的硼氧/氧硼氮展宽与堆积效应

在固态器件中，氧桥与氧硼氮分子同样极易受到固态极化环境、LRCT 混入与分子间堆积/分子间 CT 影响而急剧展宽（`obn-obo-acylation-packing-blue` [^2][^3][^7][^8]）：

1. **不对称 O–B–N 延伸（`OBN`、`NBN`、`ODBN`）**（`jin-2023-odbn` [^1][^3]；`xlsx:实验性质:1758–1807`、`wiki:jin-odbn-*`）：
   - 稀甲苯（10⁻⁵ mol/L）：`OBN` **425 nm / 30 nm**（PLQY 85%，ΔE_ST **0.20 eV**）；对称全氮 `NBN` **440 nm / 29 nm**（PLQY 90%，ΔE_ST **0.12 eV**）；延伸 `O–B–N–B–N` 骨架的 `ODBN` **429 nm / 26 nm**（PLQY 93%，ΔE_ST **0.19 eV**，计算 S₁–T₂ SOC = **0.78 cm⁻¹**）。即使稀溶液中 `ODBN` 很窄（26 nm），含氧核 `OBN`/`ODBN` 的 ΔE_ST（0.20/0.19 eV）仍明显高于 `NBN`（0.12 eV）。
   - 固态极性主体 **DBFDPO** 直接器件（`ODBN` 10 wt%）：`OBN` EL **437 nm / 44 nm**（EQE_max **15.7%**），`NBN` **452 nm / 40 nm**（EQE_max **23.02%**），而 `ODBN` 从稀甲苯 26 nm **剧烈红移并展宽逾两倍至 446 nm / 54 nm**（+17 nm / +28 nm，CIE `(0.15, 0.10)`），EQE_max **24.15%**。
2. **高掺杂氧桥硼受体（`3TBO` vs `5TBO`）**（`meng-2022-3tbo-5tbo` [^1][^2][^4][^5]；`wiki:device8-3tbo-*`、`wiki:device8-5tbo-*`）：
   - 稀甲苯 PL：`3TBO` **462 nm / 39 nm**，`5TBO` **457 nm / 44 nm**；
   - 30 wt% mCBP 膜：`3TBO` **476 nm / 47 nm**（S₁/T₁/ΔE_ST = 2.78/2.63/0.15 eV，PLQY **78.4%**，k_RISC **9.03 × 10⁴ s⁻¹**），`5TBO` **466 nm / 43 nm**（2.76/2.60/0.16 eV，PLQY **96.7%**，k_RISC **5.89 × 10⁴ s⁻¹**）；
   - 30 wt% PPT 直接 OLED（PPF 邻接层）：二者均红移至 **484 nm**，其中 **`3TBO` EL FWHM 47 nm**（V_on 4.1 V，L_max 4,249 cd/m²，EQE max/1,000 = **17.3% / 10.3%**，CIE `(0.120, 0.294)`），**`5TBO` EL FWHM 展宽至 57 nm**（V_on 3.5 V，L_max 5,544 cd/m²，EQE max/1,000 = **26.2% / 16.7%**，CIE `(0.125, 0.275)`）。（口径区分：`obn-obo-acylation-packing-blue` 文内 `47/43 nm` 系 30 wt% mCBP 膜 PL 值，PPT 器件 Table 5 实测 EL FWHM 为 `47/57 nm`。）
3. **甲基位点调控堆积与分子间 CT（`BO-o/m/pMeCz`）**（`liu-2025-bo-mecz-packing` [^1][^3]；`xlsx:实验性质:763–772`、`wiki:liu-2025-bo-mecz-packing-eqe-*`）：
   - 稀甲苯 PL：`BO-oMeCz` **403 nm / 23 nm**，`BO-mMeCz` **399 nm / 25 nm（0.195 eV）**，`BO-pMeCz` **410 nm / 36 nm（0.266 eV）**；
   - 器件 Table 2（p.11）：`BO-oMeCz` EQE_max **16.36%**（CIE `(0.186, 0.111)`）；`BO-mMeCz` EL **423 nm / 45 nm**（L_max 87 cd/m²，EQE_max **16.03%**，CIE `(0.170, 0.070)`）；`BO-pMeCz` EL **435 nm / 45 nm**（CIE `(0.170, 0.088)`），借助对位异构体的晶体堆积与分子间 CT 差异取得 **31.75%** 峰值 EQE（接近邻、间位的两倍），但 EL 带宽仍宽达 **45 nm**。
4. **跨核极性与柔性佐证**：在 `jin-2024-nbo-saf` 中，同一 SAF 给体接于 N/B/O 核（`NBO-mSAF`/`NBO-pSAF`，稀甲苯 458/28 nm、446/28 nm）在极性 DMF 与乙腈中均裂分出 552–562 nm 的长波 ¹LRCT 宽带；在 `li-2026-czbno-heterocycle` 中，BO 杂环扩展 `CzBNBO`（PL/EL FWHM 21/26 nm，k_RISC 2.45 × 10⁵ s⁻¹，EQE 30.9%）相比 `CzBNNO`（k_RISC 7.02 × 10⁵ s⁻¹，EQE 32.7% 但红移展宽）同样说明一旦激活 LRCT 或增加柔性即付出谱宽代价。

#### 3. 将含氧/羰基深蓝 EL 半峰宽严格锁在 `<30 nm` 并兼顾高效率的拓扑准则

**核心设计准则**：严禁把氧桥或羰基做成弱共振受体去悬挂独立扭曲强给体（避免触发强 LRCT），也需抑制无位阻平面堆积诱发的分子间 CT；必须通过**共价并环刚化、短程协同共振或刚性梯形多硼锁平面**将激子约束于局域 MR 骨架内，并配合低极性刚性主体或敏化通道（`obn-obo-acylation-packing-blue`）。当前通道中有三类代表性策略兑现了 `<30 nm` 深蓝窄带：

1. **策略一：MR 骨架后期区域选择性酰化并环（刚性羰基稠合 + 超荧光敏化）**
   - **代表分子**：`p-tBu-DABNA-CO-TBP`（`matsumuro-2026-acylation` [^1][^3]；`wiki:matsumuro-acylated-*`）。
   - **拓扑机制**：直接在已刚性成型的 `p-tBu-DABNA` MR 骨架上后期区域选择性酰化并构建羰基稠环，在不引入独立扭曲给体的前提下利用羰基将计算 **S₁–T₁ SOC** 逐级放大近十倍：**`p-tBu-DABNA` 0.046 cm⁻¹ → `p-tBu-DABNA-CO` 0.367 cm⁻¹ → `p-tBu-DABNA-CO-TBP` 0.434 cm⁻¹**。
   - **定量数据**：1 wt% PhCzBCz 薄膜 PL 为 **454 nm / 22 nm**；PPF 主体搭配 **m4TCzPhBN** 敏化剂的超荧光深蓝 OLED 实现 **EL 451 nm / 29 nm**（严格 `<30 nm`），**EQE max / 100 / 1,000 cd/m² = 27.9% / 19.6% / 11.6%**（高亮度仍有滚降，说明深蓝单羰基端仍需持续优化三重态管理）。

2. **策略二：硼氮单元与硼氧咔唑（BOCz）共价桥连协同共振**
   - **代表分子**：`BNA-BOCz`（深蓝）与 `BNCz-BOCz`（蓝/天蓝对照）（`he-2026-bridged-bocz` [^1]；`wiki:he-2026-bridged-bocz-1~4`、`xlsx:实验性质:24314–24329`）。
   - **拓扑机制**：将含氧硼的 BOCz 单元与硼氮单元（BNA/BNCz）共价融合成刚性桥连协同共振骨架，从源头上杜绝“弱 BO 核 + 扭曲给体”的 LRCT 展宽。
   - **定量薄膜动力学**（1 wt% SiTrzCz2 膜，SI Table 1）：
     - `BNA-BOCz`：τ_p **7.3 ns**，τ_d **10.2 μs**，Φ_PF **58%**，Φ_DF **40.4%**，k_r **2.1 × 10⁷ s⁻¹**，k_nr **3.4 × 10⁵ s⁻¹**，k_ISC **14.7 × 10⁶ s⁻¹**，k_RISC **1.7 × 10⁵ s⁻¹**；
     - `BNCz-BOCz`：τ_p **5.1 ns**，τ_d **38.2 μs**，Φ_PF **95.4%**，Φ_DF **4.3%**，k_r **3.8 × 10⁷ s⁻¹**，k_nr **1.1 × 10⁵ s⁻¹**，k_ISC **1.7 × 10⁶ s⁻¹**，k_RISC **0.5 × 10⁵ s⁻¹**。
   - **定量器件数据**（Table 2，严格区分峰位）：
     - `BNA-BOCz`（**深蓝**）：直接器件 **EL 455 nm / 23 nm**（V_on 3.1 V，L_max 20,560 cd/m²，CE 29.4 cd/A，CIE `(0.15, 0.08)`，CE/CIE_y 368），**EQE_max = 36.9%**；改超荧光后 **EL 454 nm / 27 nm**（仍 `<30 nm`），**EQE_max = 40.7%**。
     - `BNCz-BOCz`（**蓝/天蓝**）：直接器件 **EL 478 nm / 23 nm**（V_on 3.1 V，L_max 45,910 cd/m²，CE 49.4 cd/A，CIE `(0.10, 0.21)`，CE/CIE_y 235），**EQE_max = 40.2%**；改超荧光后 EL FWHM 由 23 略增至 **27 nm**，**EQE_max = 42.6%**。

3. **策略三（补充佐证）：刚性梯形多硼氧/氧硫替换骨架 + 低极性刚性硼氧主体（DOBNA 类）**
   - `dob2-bodpab-sulfur-twist-retention` 汇总的二元无敏化深蓝/紫蓝路线同样印证“刚性锁平面 + 低极性刚性主体 + 控制低掺量”的必要性：
     - `DOB2-DABNA-C-NP`（1 wt% DOBNA-Tol 直接器件）：**EL 458 nm / 23 nm**，CIE `(0.137, 0.069)`，EQE max/100/1,000 = **21.7% / 21.4% / 20.8%**，初始 500 cd/m² LT50 = 12 h；氧硫替换含硫衍生物（1 wt% PS 膜 k_RISC 由 9.0 × 10⁵ 升至 **2.9 × 10⁶ s⁻¹**）同主体 1 wt% 直接器件：**EL 461 nm / 22 nm**，EQE max/1,000/10,000 = **24.3% / 23.9% / 18.7%**，500 cd/m² LT50 = 39 h（跨文归因寿命差前仍需核对传输层堆栈）。
     - 刚性梯形四硼 `4F-BOB4`（DOBNA-OAr 主体，5 wt% 膜 k_RISC **1.59 × 10⁶ s⁻¹**，甲苯 FWHM 14 nm）：2 wt% 直接器件将紫蓝 EL 锁在 **442 nm / 16 nm**（CIE y = **0.025**），提浓至 5 wt% 换取 EQE_max **20.9%** / 1,000 cd/m² **12.8%**；反观扭曲拓扑 `BO-DPAB4` 虽在 5 wt% 达 30.1%，EL FWHM 却已放宽至 **30–36 nm**。

---

### 三、当前通道信息边界汇总（诚实声明）

以下细分参数在 Arm B（Wiki 词条 + `desk8.sqlite3`）中未完整收录，本文均未作任何猜测或外推：
1. `zheng-2025-co-bczbn-dabna` 中 `BCz-BN`/`CO-BCzBN`、`t-DABNA`/`CO-DABNA` 的具体实验/计算 **HOMO/LUMO 数值**、精确 **ΔE_ST 测定口径表头**、**k_nr 单位表头**（`CO-DABNA` 等原表缓存摘录截取不全）以及具体 **S₁–T₁/T₂/T₃ SOC 数值（cm⁻¹）**。
2. `zheng-2026-carbonyl-v-dabna`、`chen-2026-cob2` 及 `zheng-2025-co-bczbn-dabna` 中各分子的**多极性溶剂致变色（solvatochromism）定量位移数据**。
3. `chen-2026-cob2` 中 `AcB2` 的完整化学结构 SMILES 与桥基文字命名、`COB2` 的精确 **HOMO/LUMO 数值**、`B2`/`AcB2` 的薄膜 PLQY、τ_p、τ_d、k_r、k_ISC、k_RISC，以及 `COB2` 的 **k_r** 与 **T₂ SOC 具体数值（cm⁻¹）**。
4. `yang-preprint-bo-bn-sac-core` 中 `k_r` 列完整单位表头及 OLED 器件数据（原预印本无器件结果，且尚未经过同行评审）。