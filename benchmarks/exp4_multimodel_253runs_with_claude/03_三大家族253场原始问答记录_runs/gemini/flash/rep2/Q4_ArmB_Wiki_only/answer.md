### 一、羰基并环在单硼与多硼母核上的色移及敏化依赖反转

#### 1. 稀甲苯光谱位移方向反转与饱和桥（`AcB2`）几何平面化对照

在相同测试口径（室温 298 K、稀甲苯溶液 $10^{-5}\text{ mol/L}$）下，将羰基（$\text{C=O}$）引入单硼母核与多硼母核会呈现出截然相反的波长移动与带宽变化（参见 Wiki `carbonyl-shift-reversal`[^1][^2][^3]）：

| 母体 → 修饰产物 | 核心类型 | 稀甲苯 PL 峰 / FWHM（nm） | 峰位位移（nm） | FWHM 变化（nm） | 出处（Wiki slug / record_id） |
|---|---|---:|---:|---:|---|
| `BCz-BN`（`DtBuCzB`）→ `CO-BCzBN` | 单硼 | 482 / 22 → 462 / 16 | **−20**（蓝移） | **−6**（收窄） | `zheng-2025-co-bczbn-dabna`[^1]；`carbonyl-shift-reversal`[^1]；`wiki:deepblue8-bczbn-co-tol-pl`、`wiki:deepblue8-cobczbn-tol-pl` |
| `t-DABNA` → `CO-DABNA` | 单硼 | 460 / 23 → 445 / 18 | **−15**（蓝移） | **−5**（收窄） | `zheng-2025-co-bczbn-dabna`[^1]；`carbonyl-shift-reversal`[^1]；`wiki:deepblue8-tdabna-co-tol-pl`、`wiki:deepblue8-codabna-tol-pl` |
| `v-DABNAMe` → `CO-v-DABNAMe` | 多硼 | 468 / 15 → 503 / 21 | **+35**（红移） | **+6**（增宽） | `zheng-2026-carbonyl-v-dabna`[^2]；`carbonyl-shift-reversal`[^2]；`wiki:cvl-v-sol-pl`、`wiki:cvl-co-me-sol-pl` |
| `v-DABNAMe` → `CO-v-DABNAPh` | 多硼 | 468 / 15 → 508 / 21 | **+40**（红移） | **+6**（增宽） | `zheng-2026-carbonyl-v-dabna`[^2]；`carbonyl-shift-reversal`[^2]；`wiki:cvl-co-ph-sol-pl` |
| `B2` → `COB2` | 双硼（羰基锁定） | 455 / 31 → 507 / 35 | **+52**（红移） | **+4**（增宽） | `chen-2026-cob2`[^2]；`carbonyl-shift-reversal`[^3]；`wiki:device8-b2-tol-pl`、`wiki:device8-cob2-tol-pl` |
| `B2` → `AcB2` | 双硼（桥梁刚化对照） | 455 / 31 → 444 / 22 | **−11**（蓝移） | **−9**（收窄） | `chen-2026-cob2`[^2]；`wiki:device8-acb2-tol-pl`、`wiki:device8-acb2-tol-plwidth` |

**机制解析与单纯几何平面化对照**：
- **单硼蓝光母核的蓝移机理**：羰基桥的接入位置主要削弱了外围芳胺的供电子共轭能力，同时羰基锁定抑制了外围基团的激发态结构弛豫并拉大光学带隙，从而带来 15–20 nm 的显著蓝移以及 5–6 nm 的波长半峰宽收窄（`carbonyl-shift-reversal`[^1][^7][^8]）。
- **多硼母核的红移机理**：在多硼 `v-DABNAMe` 与 `B2` 骨架上并入羰基桥后，羰基不再主要表现为外围弱化给体的作用，而是直接稳定多硼核心的最低未占轨道（LUMO），使光学带隙净减小，因而诱发 35–52 nm 的大幅红移与约 4–6 nm 的波长 FWHM 增宽（`carbonyl-shift-reversal`[^2][^3][^7]；`zheng-2026-carbonyl-v-dabna`[^1][^7]）。
- **几何平面化桥梁对照（`B2` → `AcB2` vs `COB2`）**：在 `chen-2026-cob2` 的同组对照中，未引入强吸电子羰基而采用桥梁刚化对照分子 `AcB2` 时，稀甲苯发射峰从 `B2` 的 455 nm / FWHM 31 nm 蓝移至 **444 nm / FWHM 22 nm**（位移 −11 nm，半峰宽收窄 9 nm）；在同主体的 **mCP / 2 wt% 直接器件**中，EL 也从 `B2` 的 **464 nm / 39 nm** 蓝移收窄至 `AcB2` 的 **454 nm / 29 nm**（`wiki:device8-b2-el`、`wiki:device8-acb2-el`、`wiki:device8-acb2-width`）。然而，单纯的几何刚化并未改善三线态激子上转换动力学，导致 `AcB2` 直接器件的最大 EQE（**10.1%**）与 1,000 cd/m² EQE（**2.7%**）仍与母体 `B2`（**11.2%** / **3.5%**）处于同一低效高滚降水平（`chen-2026-cob2`[^5][^6]；`wiki:device8-acb2-eqe`、`wiki:device8-acb2-eqe1000`、`wiki:device8-b2-eqe`、`wiki:device8-b2-eqe1000`）。
  - *通道边界说明*：当前授权通道（Wiki 词条及 `desk8.sqlite3`）未收录 `AcB2` 的 SMILES 化学结构（`has_smiles=0`）或其桥键是否为饱和亚甲基（$-\text{CH}_2-$）的具体基团名称，也未单独收录“用饱和亚甲基桥对双硼母核做平面化”的独立文献词条；此外 `AcB2` 的薄膜实测 $\Delta E_{\text{ST}}$ 与 $k_{\text{RISC}}$ 参数当前通道未记载该项。

---

#### 2. 前线轨道移动、$\Delta E_{\text{ST}}$、$k_r$ 与 $k_{\text{RISC}}$（含 $T_2/T_3$ SOC 通道）及敏化依赖反转

1. **前线轨道（HOMO / LUMO）移动幅度**：
   - **多硼体系（`v-DABNAMe` → `CO-v-DABNAMe` / `CO-v-DABNAPh`）**：无水二氯甲烷循环伏安（CV）测得 HOMO 从母体 **−5.07 eV** 分别下移至 **−5.40 eV** 和 **−5.44 eV**（下移 **0.33 / 0.37 eV**）；由吸收起始光学能隙推得的 LUMO 则从 **−2.44 eV** 大幅下移至 **−2.97 eV** 和 **−3.03 eV**（下移 **0.53 / 0.59 eV**，下降逾 0.5 eV）。由于 **LUMO 的稳定幅度明显大于 HOMO 的下移幅度**，净结果是能隙变窄、发射大幅红移（`zheng-2026-carbonyl-v-dabna`[^1][^5]；`carbonyl-shift-reversal`[^7]）。
   - **单硼体系（`BCz-BN / CO-BCzBN`、`t-DABNA / CO-DABNA`）及 `B2 / COB2` 体系**：Wiki 定性指明单硼羰基锁拉大光学带隙（`carbonyl-shift-reversal`[^7]），但具体分子的实测/计算 HOMO 与 LUMO 精确 eV 数值**当前通道未记载该项**。

2. **单三重态能隙 $\Delta E_{\text{ST}}$ 的增减方向**：
   - **多硼体系（`v-DABNAMe` 系列）**：77 K 荧光与磷光起始能之差（实验光谱起始 $\Delta E_{\text{ST}}$）从母体 `v-DABNAMe` 的 **26 meV** 进一步缩小至 `CO-v-DABNAMe` 的 **14 meV** 与 `CO-v-DABNAPh` 的 **15 meV**；在 B3LYP/6-31G(d,p) 构型上的 SCS-CC2 计算值同样由 **0.037 eV** 降至 **0.031 eV** 与 **0.034 eV**（`zheng-2026-carbonyl-v-dabna`[^2][^7]）。
   - **单硼配对（`CO-BCzBN`、`CO-DABNA`）及 `COB2`**：当前通道虽在其他关联文献中收录了母体参考值（如 `t-DABNA` 参考 $\Delta E_{\text{ST}} \approx 0.16\text{–}0.25\text{ eV}$、`B2` 参考 $\Delta E_{\text{ST}} \approx 0.12\text{–}0.218\text{ eV}$），但 `zheng-2025-co-bczbn-dabna` 与 `chen-2026-cob2` 原文配对的 `CO-BCzBN`、`CO-DABNA` 及 `COB2` 实测/计算 $\Delta E_{\text{ST}}$ **当前通道未记载该项**。

3. **单重态辐射速率 $k_r$ 与 $k_{\text{RISC}}$（含高阶 $T_2/T_3$ 自旋轨道耦合通道）**：
   - **$k_r$（单重态辐射速率）**：`zheng-2026-carbonyl-v-dabna` 报道了 1 wt% PhCzBCz 膜（298 K、$\text{N}_2$）的瞬时寿命 $\tau_p$ 为 **4.6 ns**（`v-DABNAMe`）、**6.3 ns**（`CO-v-DABNAMe`）、**6.0 ns**（`CO-v-DABNAPh`）与 PLQY 为 **92% / 98% / 99%**（`zheng-2026-carbonyl-v-dabna`[^2]）；但单硼与多硼羰基化配对体系明确的 $k_r$ 数值**当前通道未记载该项**（不作推算）。
   - **$k_{\text{RISC}}$ 与高阶三重态 SOC 通道的分水岭**：
     - **单硼羰基化体系（`k_RISC` 仍滞留 $10^4\text{ s}^{-1}$ 量级）**：在 1 wt% PhCzBCz 薄膜（298 K、$\text{N}_2$）中，`BCz-BN` → `CO-BCzBN` 的 $k_{\text{RISC}}$ 仅从 $1.4 \times 10^4\text{ s}^{-1}$ 微升至 **$1.6 \times 10^4\text{ s}^{-1}$**（PLQY 91% → 97%，延迟寿命 $\tau_d = 65.9\text{ }\mu\text{s}$）；`t-DABNA` → `CO-DABNA` 从 $2.1 \times 10^4\text{ s}^{-1}$ 升至 **$3.9 \times 10^4\text{ s}^{-1}$**（PLQY 88% → 93%，$\tau_d = 31.2\text{ }\mu\text{s}$）（`zheng-2025-co-bczbn-dabna`[^1]；`wiki:deepblue8-cobczbn-film-risc`、`wiki:deepblue8-codabna-film-risc`）。
     - **多硼羰基化体系（$T_2/T_3$ SOC 显著放大，驱动 $k_{\text{RISC}}$ 跃升至 $5\times 10^5\text{–}1.7\times 10^6\text{ s}^{-1}$）**：
       - `v-DABNAMe` → `CO-v-DABNAMe` / `CO-v-DABNAPh`（`zheng-2026-carbonyl-v-dabna`[^2][^6][^7]）：尽管计算 $S_1\text{–}T_1$ SOC 保持不变（`CO-v-DABNAPh` 与母体同为 **0.028 cm⁻¹**），但高阶 **$S_1\text{–}T_3$ SOC 从 0.134 cm⁻¹ 骤增至 0.456 和 0.552 cm⁻¹**，结合羰基氧附近差分密度体现的部分 $n\text{–}\pi^*$ 混合与较小的计算 $T_2\text{–}T_1$ 能隙，使 $k_{\text{RISC}}$ 在 PhCzBCz（1 wt%）膜中由 $2.3 \times 10^5\text{ s}^{-1}$ 增至 **$5.2 \times 10^5$ / $5.8 \times 10^5\text{ s}^{-1}$**（$\tau_d$ 由 5.4 μs 缩至 4.5 / 4.7 μs），在 DMIC-TRZ（1 wt%）膜中由 $5.6 \times 10^5\text{ s}^{-1}$ 增至 **$8.4 \times 10^5$ / $9.1 \times 10^5\text{ s}^{-1}$**（PLQY 达 99%）。
       - `COB2`（`chen-2026-cob2`[^1][^2][^3]）：计算指出 **$T_2$ 通道与自旋轨道耦合**加速了上转换，使 `COB2` 在 SF3-TRZ（3 wt%）掺杂膜中的室温 $\tau_d$ 缩短至 **0.8 μs**，$k_{\text{RISC}}$ 高达 **$1.7 \times 10^6\text{ s}^{-1}$**（PLQY 97%）。

4. **对“直接 OLED 滚降 vs 敏化依赖”反转的动力学解释**：

| 分子与器件架构（主体 / 掺杂） | EL 峰 / FWHM（nm） | 峰值 EQE（%） | 100 cd/m² EQE（%） | 1,000 cd/m² EQE（%） | 1,000 cd/m² 相对滚降 | 出处（Wiki slug / record_id） |
|---|---|---:|---:|---:|---:|---|
| `CO-BCzBN` 直接（单主体 / 1 wt%） | 466 / 23 | 35.1 | 18.0 | **7.0** | 约 80.1%（剧烈滚降） | `zheng-2025-co-bczbn-dabna`[^3]；`wiki:deepblue8-cobczbn-dir-eqe` / `eqe1000` |
| `CO-BCzBN` 超荧光（PhCzBCz + 35 wt% `4TCzBN` + 1 wt%） | 465 / 27 | **37.9** | 35.0 | **26.7** | 约 29.6% | `zheng-2025-co-bczbn-dabna`[^3]；`wiki:deepblue8-cobczbn-hf-eqe` / `eqe1000` |
| `CO-DABNA` 直接（单主体 / 3 wt%） | 449 / 21 | 8.3 | 2.0 | `—`（原表破折号） | 极剧烈滚降 | `zheng-2025-co-bczbn-dabna`[^3]；`wiki:deepblue8-codabna-dir-eqe100` |
| `CO-DABNA` 超荧光（PhCzBCz + 15 wt% `3Cz2BN` + 3 wt%） | 449 / 22 | **22.8** | 14.5 | **9.3** | 约 59.2% | `zheng-2025-co-bczbn-dabna`[^3]；`wiki:deepblue8-codabna-hf-eqe` / `eqe1000` |
| `v-DABNAMe` 二元直接（DMIC-TRZ / 1 wt%） | 476 / 25 | 27.0 | — | 21.6 | 20.0% | `zheng-2026-carbonyl-v-dabna`[^3]；`wiki:cvl-v-t2-roll` |
| `CO-v-DABNAMe` 二元直接（DMIC-TRZ / 1 wt%） | 516 / 26 | **35.3** | — | **34.1** | **3.4%** | `zheng-2026-carbonyl-v-dabna`[^3]；`wiki:cvl-co-me-t2-roll` |
| `CO-v-DABNAPh` 二元直接（DMIC-TRZ / 1 wt%） | 520 / 26 | **36.2** | — | **34.8** | **3.9%** | `zheng-2026-carbonyl-v-dabna`[^3]；`wiki:cvl-co-ph-t2-roll` |
| `COB2` 二元直接（SF3-TRZ / 3 wt%） | 532 / 47 | **37.3** | — | **27.6** | 约 26.0% | `chen-2026-cob2`[^5][^6]；`wiki:device8-cob2-eqe` / `eqe1000` |

- **归纳**：单硼羰基化分子因 $k_{\text{RISC}}$ 仅 $1.6\text{–}3.9 \times 10^4\text{ s}^{-1}$ 且 $\tau_d$ 达 $31.2\text{–}65.9\text{ }\mu\text{s}$，在无敏化直接器件中三线态激子在工作亮度下严重积累并发生湮灭，导致 1,000 cd/m² 效率暴跌（`CO-BCzBN` 从 35.1% 跌至 7.0%；`CO-DABNA` 甚至在 100 cd/m² 即跌至 2.0%），故必须引入 `4TCzBN` 或 `3Cz2BN` 敏化层以缩短三线态驻留；相反，多硼羰基化分子利用 $T_2/T_3$ 高阶 SOC 通道将 $k_{\text{RISC}}$ 推进至 $8.4\text{–}9.1 \times 10^5\text{ s}^{-1}$（`CO-v-DABNA` 系列，另兼具 83%–85% 水平偶极取向与 99% PLQY）乃至 $1.7 \times 10^6\text{ s}^{-1}$（`COB2`），使二元无敏化直接 OLED 即可高速回收三线态激子，实现高 EQE 与极低滚降（`CO-v-DABNA` 仅 3.4%–3.9%，且另制寿命器件在 1,000 cd/m² 下 $\text{LT}_{50}$ 从母体 19 h 提升至 80 / 94 h，`zheng-2026-carbonyl-v-dabna`[^3]）。*口径边界*：跨文献比较器件时，三篇所用的主体（PhCzBCz、DMIC-TRZ、SF3-TRZ）和掺量（1 wt% vs 3 wt%）各自不同，滚降改善需优先在各自同主体母体-产物配对内评判（`carbonyl-shift-reversal`）。

---

#### 3. 多硼羰基化分子波长展宽时的能量尺度（eV）带宽与溶剂致变色行为

1. **能量尺度（eV）带宽变化**：
   - 根据 `zheng-2026-carbonyl-v-dabna` 的 Figure 3（298 K、$1.0 \times 10^{-5}\text{ M}$ 甲苯溶液实测值）：虽然波长半峰宽从 `v-DABNAMe` 的 **15 nm** 增至 `CO-v-DABNAMe` 与 `CO-v-DABNAPh` 的 **21 nm**（相对增宽 **+40%**），但以能量单位标出的实测带宽分别为 **0.083 eV**（`v-DABNAMe`）、**0.103 eV**（`CO-v-DABNAMe`）与 **0.099 eV**（`CO-v-DABNAPh`），相对增幅仅为 **+24%** 与 **+19%**（`zheng-2026-carbonyl-v-dabna`[^2][^6]；`wiki:cvl-v-fig3-fw-ev`、`wiki:cvl-co-me-fig3-fw-ev`、`wiki:cvl-co-ph-fig3-fw-ev`）。
   - 物理标度律解释（`linewidth-energy-ranking`[^1]）：按一阶换算关系 $\Delta E \approx 1239.84 \times \Delta\lambda / \lambda^2$，由于羰基化引起 35–40 nm 的大幅红移（$\lambda$ 从 468 nm 移至 503 / 508 nm，$\lambda^2$ 分母增大约 15%–18%），波长尺度看似显著的展宽（+6 nm）在能量（eV）尺度上被部分抵消；同理，进入 `DMIC-TRZ` 1 wt% 薄膜与直接器件后，`CO-v-DABNAMe` 与母体 `v-DABNAMe` 的 EL 波长半峰宽分别为 **26 nm vs 25 nm**（几乎持平），即能量尺度带宽在器件中甚至未发生明显劣化（`carbonyl-lock-green`[^2][^3]）。对于 `B2`（455 nm / 31 nm）→ `COB2`（507 nm / 35 nm），原文 eV 带宽实测值当前通道未记载该项。
2. **溶剂致变色行为**：
   - `CO-v-DABNAMe`、`CO-v-DABNAPh` 与 `COB2` 在不同极性溶剂序列中的实测溶剂致变色峰位位移数据，**当前通道未记载该项**（`zheng-2026-carbonyl-v-dabna` 与 `chen-2026-cob2` 词条及 `desk8.sqlite3` 均未收录多溶剂位移序列，仅 `zheng-2026-carbonyl-v-dabna` 指出前线轨道保留 MR 交替局域分布特征）。按 Wiki 概念页 `solvent-shift`[^1][^2] 的一般边界，仅在长程电荷转移（LRCT）成分增强时才会随溶剂极性上升出现显著正溶剂致变色与展宽，而保留短程 MR 特征者极性响应受限。

---

### 二、硼氧核对硼氮核的谱宽分叉与 $<30\text{ nm}$ 深蓝窄带拓扑条件

#### 1. 同给体控制变量对照及固态器件中 BO（或 OBN）核相对 BN 核的展宽与动力学分叉

1. **相同外围强给体且室温稀甲苯峰位重合的控制变量对照（`BO-SAC` vs `BN-SAC`）**：
   - 来自 `yang-preprint-bo-bn-sac-core`（SSRN 7070492 预印本，未经同行评审，无 OLED 器件数据）与 `obn-obo-acylation-packing-blue`[^5][^6]：将完全相同的螺环吖啶（SAC）强给体分别接至 BO 与 BN 受体核心：

| 分子 | 受体核心 | 室温甲苯 PL 峰（nm） | 室温甲苯 FWHM（nm） | 77 K 估算 $\Delta E_{\text{ST}}$（eV） | $\tau_d$（$\mu\text{s}$） | 推导 $k_{\text{RISC}}$（$\text{s}^{-1}$） | 出处（Wiki slug / record_id） |
|---|---|---:|---:|---:|---:|---:|---|
| `BO-SAC` | 硼氧（BO） | **478** | **53** | **0.58** | 2.03 | **$0.18 \times 10^7$** | `yang-preprint-bo-bn-sac-core`[^4]；`wiki:yang-preprint-bo-sac-fwhm` / `krisc` |
| `BN-SAC` | 硼氮（BN） | **478** | **20** | **0.08** | 1.02 | **$1.96 \times 10^7$** | `yang-preprint-bo-bn-sac-core`[^4]；`wiki:yang-preprint-bn-sac-fwhm` / `krisc` |

   - **展宽与分叉机理**：在发射峰位完全重合于 **478 nm** 的严格变量控制下，BO 核心的 FWHM 达到 BN 核心的 **2.65 倍**（53 nm 对 20 nm），$\Delta E_{\text{ST}}$ 扩大至 **7.25 倍**（0.58 eV 对 0.08 eV），$k_{\text{RISC}}$ 却悬殊地低了一个数量级（相差 **10.9 倍**）。NTO 与态耦合计算表明，氧桥更高的电负性削弱了核内多重共振离域，使 `BO-SAC` 的 $S_1$ 态从局域化的短程电荷转移（SRCT）退化为较强的**长程电荷转移（LRCT）**；LRCT 伴随显著的激发态几何弛豫导致 53 nm 宽谱，同时空间分离与态属性差异使 $\Delta E_{\text{ST}}$ 剧增至 0.58 eV、抑制 $k_{\text{RISC}}$；而 `BN-SAC` 则维持局域 SRCT 共振特征，同时锁定 20 nm 窄带与 0.08 eV 小能隙（`yang-preprint-bo-bn-sac-core`[^2][^4]；`obn-obo-acylation-packing-blue`[^5]）。

2. **固态掺杂器件中的进一步展宽与 $\Delta E_{\text{ST}} / k_{\text{RISC}}$ 分叉**：
   - **极性主体固体溶剂化展宽（`OBN` / `NBN` / `ODBN`，`jin-2023-odbn`）**：在 $10^{-5}\text{ mol/L}$ 甲苯中，对称 N–B–N 核 `NBN` 为 440 nm / 29 nm（PLQY 90%，$\Delta E_{\text{ST}} = 120\text{ meV}$），不对称 O–B–N 核 `OBN` 为 425 nm / 30 nm（PLQY 85%，$\Delta E_{\text{ST}} = 200\text{ meV}$），延伸 O–B–N–B–N 双硼 `ODBN` 为 429 nm / 26 nm（PLQY 93%，$\Delta E_{\text{ST}} = 190\text{ meV}$，计算 $S_1\text{–}T_2$ SOC 为 $0.78\text{ cm}^{-1}$）。但掺入固态主体 `DBFDPO`（10 wt% 直接器件）后，`ODBN` 的 EL 峰红移且 FWHM 翻倍有余至 **446 nm / 54 nm**（CIE (0.15, 0.10)，峰值 EQE 24.15%），`OBN` 亦展宽至 **437 nm / 44 nm**（峰值 EQE 15.7%），均比全氮参考 `NBN`（**452 nm / 40 nm**，峰值 EQE 23.02%）更宽；同时含氧核的 $\Delta E_{\text{ST}}$（190–200 meV）也显著大于全氮 `NBN`（120 meV）（`jin-2023-odbn`[^1][^3]；`xlsx:实验性质:1761`、`1801`、`1807`；`wiki:jin-odbn-odbn-width`）。
   - **高掺杂分子间堆积与分子间 CT 展宽（`3TBO / 5TBO` 与 `BO-o/m/pMeCz`）**：
     - 氧桥硼受体 `3TBO` 与 `5TBO`（`meng-2022-3tbo-5tbo`[^1][^2][^5]）在甲苯中 FWHM 即达 39 nm / 44 nm（462 / 457 nm）；在 30 wt% `mCBP` 膜中为 476 nm / 47 nm（PLQY 78.4%，$k_{\text{RISC}} = 9.03 \times 10^4\text{ s}^{-1}$）与 466 nm / 43 nm（PLQY 96.7%，$k_{\text{RISC}} = 5.89 \times 10^4\text{ s}^{-1}$）；在 `PPT` 30 wt% 直接器件中红移至 484 nm，EL FWHM 展宽为 **47 nm** 与 **57 nm**（峰值 / 1,000 cd/m² EQE 分别为 17.3%/10.3% 与 26.2%/16.7%）。
     - `BO-o/m/pMeCz`（`liu-2025-bo-mecz-packing`[^1][^3]）：甲苯中邻/间/对位异构体 PL 分别为 403 nm / 23 nm、399 nm / 25 nm 与 410 nm / 36 nm（`xlsx:实验性质:763–772`）；受对位晶体堆积诱导的**分子间电荷转移（intermolecular CT）**影响，`BO-pMeCz` 器件虽取得高达 **31.75%** 的峰值 EQE（邻、间位仅 **16.36%**、**16.03%**），但 EL 红移展宽至 **435 nm / FWHM 45 nm**（CIE (0.170, 0.088)）。
   - **BO 与 BNO 核心动力学分叉补充（`TIC-BO` vs `TIC-BNO`，`he-2024-tic-bo`）**：稀甲苯中 `TIC-BO`（424 nm / 40 nm，$\Delta E_{\text{ST}} = 0.26\text{ eV}$）比引入氮桥的 `TIC-BNO`（463 nm / 27 nm，$\Delta E_{\text{ST}} = 0.19\text{ eV}$）带宽更大、能隙更宽；在薄膜中 `TIC-BO`（CzSi 4 wt%）的 $k_{\text{RISC}}$（$1.1 \times 10^4\text{ s}^{-1}$）比 `TIC-BNO`（mCPBC 3 wt%，$2.46 \times 10^5\text{ s}^{-1}$）低一个数量级以上，直接器件 EL 为 **428 nm / 43 nm**（EQE 20.50%）对 **476 nm / 38 nm**（EQE 34.58%）（注意两样品的主体与掺杂浓度不同，`he-2024-tic-bo`[^1][^3]）。

---

#### 2. 引入氧桥或羰基的同时将深蓝 EL 半峰宽严格锁定在 $<30\text{ nm}$ 的拓扑准则与代表性策略

要在利用强电负性氧桥或羰基调节带隙/增强自旋轨道耦合的同时，把深蓝 OLED 电致发光半峰宽严格锁死在 **30 nm 以内**并维持高效率，分子拓扑与器件设计必须满足以下准则（`obn-obo-acylation-packing-blue`[^1][^4][^9]）：
1. **将氧/羰基或共共振单元刚性并环/桥连嵌入短程多重共振（SRCT）共轭骨架**：杜绝以大二面角单键连接外围强给体（避免产生如 `BO-SAC` 类的长程 CT 弛豫展宽），从电子结构上保持交替局域的 HOMO/LUMO 分布。
2. **借局部羰基 $n\text{–}\pi^*$ 杂化或外围杂原子轨道参与提升高阶 SOC（而非拉大 D–A 分离）**：在不破坏骨架刚性与窄带特征的前提下放大 $S_1\text{–}T_n$ 自旋轨道耦合，或通过共价桥连协同共振维持高 $k_r$。
3. **配合非极性/匹配的宽带隙主体（或激基复合物共主体）、低掺杂浓度及敏化策略**：抑制固态极化展宽（如 `ODBN` 在 `DBFDPO` 中由 26 nm 展宽至 54 nm）和浓度/分子间 CT 堆积，并缓解低 $k_{\text{RISC}}$ 体系在高亮度下的激子滚降。

以下举出 Wiki 中已验证的四类代表性分子策略及定量器件数据（含核心推荐的两类策略及两类补充策略）：

1. **策略一：DABNA 骨架后期区域选择性酰化并环策略**（`matsumuro-2026-acylation`[^1][^3]；`obn-obo-acylation-packing-blue`[^1][^9]）
   - **分子结构与拓扑**：对 `p-tBu-DABNA` 骨架进行后期区域选择性酰化并环构建刚性羰基稠环，制得 `p-tBu-DABNA-CO-TBP`。该稠环拓扑把羰基刚性锁死在 MR 母核上，既无自由旋转外围强给体，又将计算 $S_1\text{–}T_1$ SOC 从母体的 **0.046 cm⁻¹** 放大近十倍至 **0.434 cm⁻¹**（中间体 `p-tBu-DABNA-CO` 为 0.367 cm⁻¹）。
   - **定量光物理与器件数据**：1 wt% PhCzBCz 薄膜 PL 为 **454 nm / FWHM 22 nm**；在 `PPF` 主体中搭配 `m4TCzPhBN` 敏化剂的超荧光器件实现深蓝发射 **451 nm / EL FWHM 29 nm**（$<30\text{ nm}$），峰值 EQE **27.9%**，100 cd/m² 下为 **19.6%**，1,000 cd/m² 下为 **11.6%**（`wiki:matsumuro-acylated-peak` / `width` / `max` / `100` / `1000`）。

2. **策略二：硼氮单元与硼氧咔唑（BOCz）共价桥连协同共振策略**（`he-2026-bridged-bocz`[^1]；`obn-obo-acylation-packing-blue`[^4]）
   - **分子结构与拓扑**：将高窄带 BN 骨架与含氧桥的 BOCz 单元通过共价桥连融合为单一协同共振体系，构建 `BNCz-BOCz` 与 `BNA-BOCz`。在 SiTrzCz2（1 wt%）薄膜中，`BNCz-BOCz` 保持高达 $k_r = 3.8 \times 10^7\text{ s}^{-1}$ 的快辐射速率（瞬时 PLQY 95.4%、$\tau_p = 5.1\text{ ns}$；延迟 PLQY 4.3%、$\tau_d = 38.2\text{ }\mu\text{s}$、$k_{\text{RISC}} = 0.5 \times 10^5\text{ s}^{-1}$），`BNA-BOCz` 具有 $k_r = 2.1 \times 10^7\text{ s}^{-1}$ 与 $k_{\text{RISC}} = 1.7 \times 10^5\text{ s}^{-1}$（瞬时/延迟 PLQY 58%/40.4%，$\tau_p = 7.3\text{ ns}$、$\tau_d = 10.2\text{ }\mu\text{s}$）（`xlsx:实验性质:24314–24329`）。
   - **定量器件数据**：
     - **直接器件**：EL 峰值约 **455 nm**（`BNA-BOCz` 为 455 nm），两者的 EL FWHM 均严格锁定在 **23 nm**（$<30\text{ nm}$），峰值 EQE 分别高达 **40.2%**（`BNCz-BOCz`）与 **36.9%**（`BNA-BOCz`）（`wiki:he-2026-bridged-bocz-1`、`3`）。
     - **超荧光（HF）器件**：EL 峰值约 **454 nm**（`BNA-BOCz` 为 454 nm），EL FWHM 保持在 **27 nm**（$<30\text{ nm}$），峰值 EQE 进一步升至 **42.6%**（`BNCz-BOCz`）与 **40.7%**（`BNA-BOCz`）（`wiki:he-2026-bridged-bocz-2`、`4`）。

3. **策略三（补充佐证）：保留核心氧的刚性双硼母核外围对位杂环稠合策略**（`nie-2026-para-chalcogen-bn`[^5][^6][^7][^8][^9]）
   - **分子结构与拓扑**：`para-O-BN` 与 `para-S-BN` 在保留双硼核心氧原子的同时，外围对位共平面稠合苯并呋喃（BF）或苯并噻吩（BZT）（优化/单晶扭转角约 3°–21°），既抑制构象松弛，又借助外围杂原子参与高阶三重态 SOC 通道（$S_1\text{–}T_2/T_3/T_4$ SOC 在 `para-S-BN` 达 0.21 / 0.202 / 0.10 cm⁻¹），使 SiTrzCz2（2 wt%）膜 $k_{\text{RISC}}$ 达 $2.10 \times 10^5$ / $6.00 \times 10^5\text{ s}^{-1}$（甲苯 PL 463 / 464 nm，FWHM 18 / 19 nm）。
   - **定量器件数据**：在激基复合物共主体 `SiCzCz:SiTrzCz2`（65:35:2 wt%）直接器件 D1/D2 中，EL 为 **465 nm / FWHM 20 nm**（CIE (0.13, 0.11)）与 **467 nm / FWHM 21 nm**（CIE (0.13, 0.12)），峰值 EQE **34.1% / 40.2%**（1,000 cd/m² 16.7% / 18.7%）；加入 8 wt% 磷光敏化剂 `BD-02`（PES-1/PES-2）后，EL 为 **465 nm / 21 nm** 与 **467 nm / 23 nm**，峰值 EQE **34.5% / 35.2%**，1,000 cd/m² 下跃升至 **30.6% / 29.8%**，实测 $\text{LT}_{50}$（初始 1,000 cd/m²）分别达 **121.5 h** 与 **244.1 h**。

4. **策略四（补充佐证）：含氧构象锁定多硼 $\nu$-DABNA-O 与磷光敏化联用策略**（`cai-2026-v-dabna-o`[^1][^3]）
   - **分子与定量器件数据**：`ν-DABNA-O`（298 K 甲苯 PL **460.4 nm / FWHM 12.0 nm**，PLQY 98.0%）在 `SiCzCz/SiTRzCz`（3:2）混合主体 1.0 wt% 直接器件中即实现 **464 nm / EL FWHM 16.5 nm**（峰值 EQE 23.9%，1,000 cd/m² 降至 5.5%）；引入 15 wt% `BD-02` 敏化后，EL 仍保持 **464 nm / FWHM 17.9 nm**，峰值 EQE 提升至 **36.1%**，1,000 与 10,000 cd/m² 下分别维持 **27.7%** 与 **20.2%**。

---

### 三、当前通道未记载参数清单（信息边界声明）
严格依据 Arm B（Wiki 词条 + `desk8.sqlite3`）检索核验，以下细分参数在当前授权通道中未见收录，特此明示而不作猜测：
1. `AcB2` 的 SMILES 结构与桥键精确化学基团名，以及 `AcB2` 的薄膜 $\Delta E_{\text{ST}}$ 与 $k_{\text{RISC}}$（仅有稀甲苯 PL 与 mCP/2 wt% 直接器件 EL/EQE 数据，`chen-2026-cob2`）。
2. `CO-BCzBN / BCz-BN`、`CO-DABNA / t-DABNA` 及 `B2 / AcB2 / COB2` 各自配对的实测/计算 HOMO、LUMO 精确 eV 数值；以及 `CO-BCzBN`、`CO-DABNA`、`COB2` 在对应原文中的实测/计算 $\Delta E_{\text{ST}}$ 数值。
3. 单硼与多硼羰基化配对体系（`CO-BCzBN`、`CO-DABNA`、`CO-v-DABNAMe/Ph`、`COB2`）明确的 $k_r$（单重态辐射速率）文献数值。
4. `CO-v-DABNAMe/Ph` 与 `COB2` 在不同极性溶剂中的多溶剂致变色位移数值，以及 `COB2` 实测的能量尺度（eV）半峰宽数值。