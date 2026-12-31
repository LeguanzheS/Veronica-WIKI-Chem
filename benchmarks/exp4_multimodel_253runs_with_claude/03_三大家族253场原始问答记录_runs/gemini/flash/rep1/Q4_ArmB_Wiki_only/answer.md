### 一、羰基并环在单硼与多硼母核上的色移及敏化依赖反转

#### 1. 稀甲苯发射峰位与半峰宽的反向位移规律（含饱和/非羰基桥对照）

在含硼多重共振（MR-TADF）体系中，并入羰基桥（C=O）并非单一方向的调色手段，其在单硼与多硼母核上的稀甲苯光致发光（PL，浓度 $10^{-5}\text{ mol/L}$，温度 $298\text{ K}$）位移方向完全相反：

* **单硼蓝光母核：显著蓝移 15–20 nm，波长半峰宽（FWHM）同步收窄 5–6 nm**（[zheng-2025-co-bczbn-dabna](file:///<WIKI_ROOT>/page/zheng-2025-co-bczbn-dabna.md)[^1]，[carbonyl-shift-reversal](file:///<WIKI_ROOT>/page/carbonyl-shift-reversal.md)[^1]）
  * **`BCz-BN`（`DtBuCzB` / `tCzBN`）→ `CO-BCzBN`**：稀甲苯 PL 峰由 `482 nm`（FWHM `22 nm`，`wiki:deepblue8-bczbn-co-tol-pl` / `wiki:deepblue8-bczbn-co-tol-plwidth`）蓝移 **20 nm** 至 `462 nm`（FWHM `16 nm`，`wiki:deepblue8-cobczbn-tol-pl` / `wiki:deepblue8-cobczbn-tol-plwidth`），带宽收窄 6 nm。
  * **`t-DABNA` → `CO-DABNA`**：稀甲苯 PL 峰由 `460 nm`（FWHM `23 nm`，`wiki:deepblue8-tdabna-co-tol-pl` / `wiki:deepblue8-tdabna-co-tol-plwidth`）蓝移 **15 nm** 至 `445 nm`（FWHM `18 nm`，`wiki:deepblue8-codabna-tol-pl` / `wiki:deepblue8-codabna-tol-plwidth`），带宽收窄 5 nm。
  * **同向旁证**：以 `BNCz`（甲苯 `483/24 nm`）为母核引入含羰基与氮/氧辅助单元得到 `CBN-A`（`466/21 nm`）、`CBN-C`（`463/23 nm`）与 `CBN-P`（`458/22 nm`），同样表现为 17–25 nm 蓝移与 1–3 nm 收窄（[fu-2026-cbn-auxiliary](file:///<WIKI_ROOT>/page/fu-2026-cbn-auxiliary.md)[^1][^2]）。
  * **物理机制**：在这类单硼核上，羰基接入位置主要**削弱外围芳胺氮向硼中心的供电子共轭**，同时刚性羰基锁抑制外围基团的激发态几何弛豫并拉大光学带隙，从而带来蓝移与窄谱化（`carbonyl-shift-reversal`[^1][^7]）。

* **多硼母核：大幅红移 35–52 nm，波长半峰宽增大**（[zheng-2026-carbonyl-v-dabna](file:///<WIKI_ROOT>/page/zheng-2026-carbonyl-v-dabna.md)[^1][^2]，[chen-2026-cob2](file:///<WIKI_ROOT>/page/chen-2026-cob2.md)[^2]，[carbonyl-shift-reversal](file:///<WIKI_ROOT>/page/carbonyl-shift-reversal.md)[^2][^3]）
  * **`v-DABNAMe` → `CO-v-DABNAMe` 与 `CO-v-DABNAPh`**：稀甲苯（$1.0\times 10^{-5}\text{ M}$，$298\text{ K}$）吸收/PL 峰由母体 `460/468 nm`（FWHM `15 nm`，`wiki:cvl-v-sol-abs` / `wiki:cvl-v-sol-pl` / `wiki:cvl-v-sol-fw`）大幅红移 **+35 nm** 和 **+40 nm**，分别移至 `493/503 nm`（`CO-v-DABNAMe`，FWHM `21 nm`）和 `498/508 nm`（`CO-v-DABNAPh`，FWHM `21 nm`），波长 FWHM 增大 6 nm。掺入 `1 wt% DMIC-TRZ` 薄膜后，PL 峰由 `475 nm`（FWHM `20 nm`）红移至 `516 nm`（FWHM `26 nm`）与 `520 nm`（FWHM `25 nm`）（[carbonyl-lock-green](file:///<WIKI_ROOT>/page/carbonyl-lock-green.md)[^2]）。
  * **`B2` → `COB2`**：稀甲苯（$10^{-5}\text{ M}$，$298\text{ K}$）PL 峰由 `B2` 的 `455 nm`（FWHM `31 nm`，`wiki:device8-b2-tol-pl` / `wiki:device8-b2-tol-plwidth`）大幅红移 **+52 nm** 至 `COB2` 的 `507 nm`（FWHM `35 nm`，`wiki:device8-cob2-tol-pl` / `wiki:device8-cob2-tol-plwidth`），波长 FWHM 增至 35 nm。

* **双硼母核的单纯几何平面化对照（`B2` → `AcB2`）**（`chen-2026-cob2`[^2][^5]，`carbonyl-shift-reversal`）：
  * 在 `chen-2026-cob2` 中，`B2` 母体除了羰基桥连产物 `COB2` 外，还平行构筑了非羰基桥连的平面化对照体 **`AcB2`**（注：当前 Wiki 通道及 `desk8.sqlite3` 仅登记缩写 `AcB2`、`has_smiles=0`，未详细展开其桥联原子是否为饱和亚甲基/异丙叉基的具体化学全式，**当前通道未记载该项**化学结构细节）。
  * **光谱与器件变化**：与 `COB2` 的 +52 nm 红移截然相反，`AcB2` 在稀甲苯（$10^{-5}\text{ M}$，$298\text{ K}$）中发生 **11 nm 蓝移**，PL 峰由 `B2` 的 `455 nm` 移至 **`444 nm`**（`wiki:device8-acb2-tol-pl`），且 FWHM 由 `31 nm` 大幅**收窄 9 nm 至 `22 nm`**（`wiki:device8-acb2-tol-plwidth`）；在 `mCP / 2 wt%` 直接器件中，EL 峰也由 `B2` 的 `464 nm`（FWHM `39 nm`）蓝移并收窄至 **`454 nm` / `29 nm`**（`wiki:device8-acb2-el` / `wiki:device8-acb2-width`）。但在动力学与器件效率上，由于缺少羰基的吸电子与自旋轨道耦合强化作用，`AcB2` 的直接器件仍表现出低效率与严重高亮度滚降：最大 EQE 仅 **`10.1%`**，$1,000\text{ cd/m}^2$ 下跌至 **`2.7%`**（对照 `B2` 同条件为 `11.2%` 与 `3.5%`，`wiki:device8-acb2-eqe` / `eqe1000`、`wiki:device8-b2-eqe` / `eqe1000`）。关于 `AcB2` 在薄膜中的具体 `k_RISC`、`k_r` 与 `ΔE_ST` 数值，**当前通道未记载该项**（仅其他汇总收录了母体 `B2` 的 `CH2Cl2` 中 `ΔE_ST = 120 meV` 或文献汇编 `0.19 eV`，以及 RISC 速率 `41,000 s⁻¹`，分别见 `lee-2020-boron-blue-review`、`yin-2026-mr585-generation`、`hagai-risc-extended`）。

---

#### 2. 前线轨道（HOMO/LUMO）、$\Delta E_{\text{ST}}$、$k_r$ 与 $k_{\text{RISC}}$（含 $T_2/T_3$ SOC 通道）的定量对比

| 体系类别与配对分子 | 稀甲苯 PL 峰 / FWHM (nm) | HOMO / LUMO 移动 (eV) | $\Delta E_{\text{ST}}$ 变化 | 薄膜 $k_{\text{RISC}}$ ($\text{s}^{-1}$) 与 $\tau_d$ ($\mu\text{s}$) | 计算 SOC ($\text{cm}^{-1}$) 与 $k_r$ | 出处 |
| --- | --- | --- | --- | --- | --- | --- |
| **单硼**：`BCz-BN` → `CO-BCzBN` | 482/22 → 462/16 (-20 nm) | 当前通道未记载该项 | 当前通道未记载该项 | `PhCzBCz` 1 wt%: $1.4\times 10^4 \to \mathbf{1.6\times 10^4}$（$\tau_d = 65.9\ \mu\text{s}$） | 当前通道未记载该项 | `zheng-2025-co-bczbn-dabna`[^1]；`wiki:deepblue8-cobczbn-film-risc` |
| **单硼**：`t-DABNA` → `CO-DABNA` | 460/23 → 445/18 (-15 nm) | 当前通道未记载该项 | 母体基准：0.16–0.25 eV；产物当前通道未记载该项 | `PhCzBCz` 1 wt%: $2.1\times 10^4 \to \mathbf{3.9\times 10^4}$（$\tau_d = 31.2\ \mu\text{s}$） | 当前通道未记载该项 | `zheng-2025-co-bczbn-dabna`[^1]；`wiki:deepblue8-codabna-film-risc` |
| **多硼**：`v-DABNAMe` → `CO-v-DABNAMe` / `CO-v-DABNAPh` | 468/15 → 503/21 (+35 nm) / 508/21 (+40 nm) | HOMO: -5.07 → -5.40 / -5.44 (Δ = -0.33 / -0.37)<br>LUMO: -2.44 → -2.97 / -3.03 (**Δ = -0.53 / -0.59**) | 77 K 实测：**26 → 14 / 15 meV**（减半）；SCS-CC2: 0.037 → 0.031 / 0.034 eV | `PhCzBCz` 1 wt%: $2.3\times 10^5 \to \mathbf{5.2\times 10^5 / 5.8\times 10^5}$（$\tau_d$: 5.4 → 4.5 / 4.7 $\mu\text{s}$）<br>`DMIC-TRZ` 1 wt%: $5.6\times 10^5 \to \mathbf{8.4\times 10^5 / 9.1\times 10^5}$ | $S_1\text{–}T_1$: 0.028（Ph 与对照同）；<br>**$S_1\text{–}T_3$: 0.134 → 0.456 / 0.552**；$\tau_p$: 4.6 → 6.3 / 6.0 ns，PLQY 92%→98–99%（具体 $k_r$ 值未单列） | `zheng-2026-carbonyl-v-dabna`[^1][^2][^6][^7] |
| **多硼**：`B2` → `COB2` | 455/31 → 507/35 (+52 nm) | 当前通道未记载该项 | `B2` CH₂Cl₂ 记 120 meV；`COB2` 当前通道未记载该项 | `SF3-TRZ` 3 wt% (`COB2`): **$\mathbf{1.7\times 10^6}$**（$\tau_d = \mathbf{0.8\ \mu\text{s}}$，PLQY 97%） | 归因于 **$T_2$ 通道**及 SOC 提升；具体 SOC/$k_r$ 数值当前通道未记载该项 | `chen-2026-cob2`[^1][^2][^3]；`wiki:device8-cob2-film-risc` |

关键机制要点如下：
1. **LUMO 优先稳定主导红移**：在 `CO-v-DABNA` 系列中（`zheng-2026-carbonyl-v-dabna`[^1][^7]，`carbonyl-shift-reversal`[^7]），无水 CH₂Cl₂ 循环伏安（CV）测得 HOMO 下降 0.33–0.37 eV（$-5.07 \to -5.40 / -5.44\text{ eV}$），而由吸收起始推算的 LUMO 下移了 **0.53–0.59 eV**（$-2.44 \to -2.97 / -3.03\text{ eV}$）。DFT 前线轨道保留 MR 交替局域分布，羰基直接接管并深度稳定多硼核心的 LUMO，使光学能隙显著收窄，从而抵消局部刚化蓝移并净表现为 35–40 nm 大幅红移。
2. **$\Delta E_{\text{ST}}$ 压缩与高阶三重态（$T_2 / T_3$）SOC 通道**：多硼羰基化将 77 K 实测 $\Delta E_{\text{ST}}$（荧光与磷光起始能差）压低至 **`14–15 meV`**（较母体 `26 meV` 降低近半）；更重要的是，虽然 `CO-v-DABNAPh` 的直接 $S_1\text{–}T_1$ SOC 与对照同为 `0.028 cm⁻¹`，但高阶 **$S_1\text{–}T_3$ SOC** 由 `0.134 cm⁻¹` 跃升至 **`0.456–0.552 cm⁻¹`**（增长 3.4–4.1 倍），差分密度显示羰基氧引入了部分 $n\text{–}\pi^*$ 混合并与较小的 $T_2\text{–}T_1$ 能隙共同开辟高位三重态热平衡借道（`zheng-2026-carbonyl-v-dabna`[^7]）。类似地，`COB2` 的 $k_{\text{RISC}}$ 高达 `1.7 × 10⁶ s⁻¹`（$\tau_d = 0.8\ \mu\text{s}$）亦与 **$T_2$ 通道**及增强的 SOC 直接关联（`chen-2026-cob2`[^1]）。（需注意机理边界：在硼-羰基 `DDOBDiKTa` 中，虽然计算 $S_1\text{–}T_2$ SOC 高达 `2.46–2.52 cm⁻¹` 且室温薄膜 $k_r = 5.98\times 10^7\text{–}9.41\times 10^7\text{ s}^{-1}$、$k_{\text{RISC}} = 1.98\times 10^6\text{–}3.22\times 10^6\text{ s}^{-1}$，但变温阿伦尼乌斯活化能 `58 meV` 接近实测 $\Delta E_{\text{ST}} = 50\text{ meV}$；且计算动力学专题 `upper-triplet-conversion-loss-competition` 指出，只有当 $T_2\to S_1$ 能与极快的 $T_2\to T_1$ 内转换竞争或 $T_1\leftrightarrow T_2$ 能隙足够小时，高阶通道才有效，见 [wang-2026-ddobdikta](file:///<WIKI_ROOT>/page/wang-2026-ddobdikta.md)[^4][^9][^11] 与 [upper-triplet-conversion-loss-competition](file:///<WIKI_ROOT>/page/upper-triplet-conversion-loss-competition.md)[^1][^2]。）

---

#### 3. 为何单硼羰基化依赖敏化层而多硼羰基化在二元直接器件中实现高效率与低滚降

* **单硼羰基化：慢 RISC 导致直接器件高亮度严重滚降，必须依赖敏化层**（`zheng-2025-co-bczbn-dabna`[^3]）：
  * `CO-BCzBN` 与 `CO-DABNA` 在 1 wt% `PhCzBCz` 膜中的 $k_{\text{RISC}}$ 仍停留在 **`1.6 × 10⁴` 与 `3.9 × 10⁴ s⁻¹`**，延迟寿命长达 **`65.9 μs` 与 `31.2 μs`**。在单主体直接器件中，长寿命三重态激子在高电流密度下剧烈积累并发生三重态-三重态湮灭（TTA）与三重态-极化子湮灭（TPA）：
    * `CO-BCzBN`（单主体 1 wt% 直接器件，EL `466/23 nm`）：峰值 EQE 为 `35.1%`，`100 cd/m²` 降至 `18.0%`，`$1,000\text{ cd/m}^2$` 暴跌至 **`7.0%`**（相对滚降约 **80%**，`wiki:deepblue8-cobczbn-dir-eqe` / `eqe100` / `eqe1000`）。
    * `CO-DABNA`（单主体 3 wt% 直接器件，EL `449/21 nm`）：`100 cd/m²` 时 EQE 仅 **`2.0%`**，`$1,000\text{ cd/m}^2$` 栏以破折号标示（无法在该亮度下维持有效测量，`wiki:deepblue8-codabna-dir-eqe100`）。
  * 引入 TADF 敏化剂构建超荧光发光层后，`PhCzBCz / 35 wt% 4TCzBN / 1 wt% CO-BCzBN` 将峰值 / `100` / `1,000 cd/m²` EQE 提升至 **`37.9% / 35.0% / 26.7%`**（EL `465/27 nm`）；`PhCzBCz / 15 wt% 3Cz2BN / 3 wt% CO-DABNA` 提升至 **`22.8% / 14.5% / 9.3%`**（EL `449/22 nm`）。
* **多硼羰基化：百万级快速 RISC + 高 PLQY + 高水平偶极实现二元直接器件低滚降**（`zheng-2026-carbonyl-v-dabna`[^3][^6][^8]，`chen-2026-cob2`[^5][^6]）：
  * `CO-v-DABNAMe` 与 `CO-v-DABNAPh` 在 `DMIC-TRZ`（1 wt%）中的 $k_{\text{RISC}}$ 达 **`8.4 × 10⁵` 与 `9.1 × 10⁵ s⁻¹`**（比单硼快 1–2 个数量级），PLQY 达 **`99%`**，水平发射偶极比例高达 **`83%` 与 `85%`**，且 `DMIC-TRZ` 向发射体的理论 FRET 效率达 **`67.4%` 与 `68.1%`**。
  * 在无独立敏化剂的二元直接器件（`DMIC-TRZ: 1 wt%`）中：`CO-v-DABNAMe`（EL `516/26 nm`，CIE `(0.18, 0.72)`）实现峰值 EQE **`35.3%`**、`$1,000\text{ cd/m}^2$` EQE **`34.1%`**（相对滚降仅 **`3.4%`**，CE/PE 为 `123.0 cd/A` / `111.4 lm/W`）；`CO-v-DABNAPh`（EL `520/26 nm`，CIE `(0.19, 0.73)`）实现峰值 EQE **`36.2%`**、`$1,000\text{ cd/m}^2$` EQE **`34.8%`**（相对滚降仅 **`3.9%`**，CE/PE 为 `125.5 cd/A` / `119.0 lm/W`）；而未羰基化的母体 `v-DABNAMe` 同条件下峰值/`1,000 cd/m²` EQE 为 `27.0% / 21.6%`（滚降 **`20.0%`**，EL `476/25 nm`）。在另制独立寿命器件（初始 `1,000 cd/m²`）中，实测 $\text{LT}_{50}$ 也由 `v-DABNAMe` 的 `19 h` 升至 `80 h` 与 `94 h`。
  * 同理，`COB2` 在 `SF3-TRZ: 3 wt%` 二元直接器件中（EL `532/47 nm`）凭借 $1.7\times 10^6\text{ s}^{-1}$ 的高 $k_{\text{RISC}}$ 取得峰值 EQE **`37.3%`**、`$1,000\text{ cd/m}^2$` EQE **`27.6%`**（注：该文约 `214 h` 的 $\text{LT}_{95}$ 来自另一套敏化器件；且跨论文比较时需严守主体与掺量口径边界：`PhCzBCz`、`DMIC-TRZ`、`SF3-TRZ` 主体与 1 vs 3 wt% 掺杂比各不相同）。

---

#### 4. 多硼羰基化分子的波长（nm）vs 能量（eV）半峰宽与溶剂致变色行为

* **能量尺度（eV）带宽变化远小于波长（nm）表观增幅**：
  * 在 `zheng-2026-carbonyl-v-dabna`（Figure 3）的稀甲苯（$1.0\times 10^{-5}\text{ M}$，$298\text{ K}$）数据中，`v-DABNAMe` → `CO-v-DABNAMe` / `CO-v-DABNAPh` 的波长半峰宽从 `15 nm` 增至 `21 nm`（表观增长 **40%**）；但若换算为能量尺度，Figure 3 标注的带宽仅从 **`0.083 eV`** 增至 **`0.103 eV`** 和 **`0.099 eV`**（增量仅 `0.016–0.020 eV`，相对增幅约 19%–24%，`wiki:cvl-v-fig3-fw-ev` 等）。
  * 如谱宽标度专题 [normal-mode-overlap-bandwidth-shaping](file:///<WIKI_ROOT>/page/normal-mode-overlap-bandwidth-shaping.md)（引 `xiao-2025-bandwidth-shaping`[^2]）指出，根据 $\Delta\lambda \approx \frac{\lambda^2}{hc}\Delta E$，发射波长从 468 nm 红移至 503–508 nm 时，$\lambda^2$ 因子本身就会将近似不变的能量宽度放大约 $(508/468)^2 \approx 1.18$ 倍，因此多硼羰基化的纳米宽度增大有相当部分源自长波红移的标度效应；此外在 `1 wt% DMIC-TRZ` 薄膜中，直接器件 EL 带宽相比母体仅从 `25 nm` 增至 `26 nm`（`carbonyl-lock-green`[^3]）。
* **溶剂致变色行为**：
  * 对于 `CO-v-DABNAMe`、`CO-v-DABNAPh` 与 `COB2` 本身的多溶剂（极性梯度）溶剂致变色移动数据，**当前通道未记载该项**（仅见薄膜基质换为极性更强的 `PhCzBCz` / `DMIC-TRZ` 后，PL 峰由甲苯的 `503/508 nm` 红移至 `515/519 nm` 或 `516/520 nm`，带宽由 `21 nm` 增至 `25–27 nm`）。
  * 在同属于硼氮-羰基刚化对照的 `BNO` → `BNDO` → `BNTO` 系列中（[hu-2025-bno-carbonyl-rigidity](file:///<WIKI_ROOT>/page/hu-2025-bno-carbonyl-rigidity.md)[^6]，以及 [solvent-shift](file:///<WIKI_ROOT>/page/solvent-shift.md)），从非极性正己烷切换至极性二氯甲烷时，PL 峰的正溶剂致变色红移由单羰基 `BNO` 的 **`14 nm`** 大幅增大至双羰基刚化 `BNDO` 的 **`41 nm`**（高度对称的三羰基 `BNTO` 为 **`23 nm`**），表明羰基并入增加了激发态的电荷转移成分与偶极响应（正溶剂致变色增强）。

---

### 二、硼氧核对硼氮核的谱宽分叉与 $<30\text{ nm}$ 深蓝窄带拓扑条件

#### 1. 同外围强给体控制变量与固态掺杂器件中的谱宽及 $\Delta E_{\text{ST}}$ / $k_{\text{RISC}}$ 分叉机制

* **严格控制变量对照（相同外围强给体 + 室温稀甲苯峰位重合）**（[yang-preprint-bo-bn-sac-core](file:///<WIKI_ROOT>/page/yang-preprint-bo-bn-sac-core.md)[^2][^4]，[obn-obo-acylation-packing-blue](file:///<WIKI_ROOT>/page/obn-obo-acylation-packing-blue.md)[^5][^6]；注：该预印本未经同行评审且无 OLED 器件）：
  * 将完全相同的扭曲螺环吖啶（SAC）强给体分别接在硼氧（BO）与硼氮（BN）核心上，得到 `BO-SAC` 与 `BN-SAC`。室温甲苯 PL 中两者峰位**同为 `478 nm`**，却出现剧烈分叉：
    1. **半峰宽超过两倍展宽**：`BO-SAC` 的 FWHM 高达 **`53 nm`**（`wiki:yang-preprint-bo-sac-fwhm`），而 `BN-SAC` 仅 **`20 nm`**（`wiki:yang-preprint-bn-sac-fwhm`），前者是后者的 **2.65 倍**。
    2. **$\Delta E_{\text{ST}}$ 与 $k_{\text{RISC}}$ 悬殊分叉**：77 K 荧光/磷光起始边估算的 `ΔE_ST` 分别为 **`0.58 eV`**（`BO-SAC`）与 **`0.08 eV`**（`BN-SAC`），差距超过 **7 倍**；延迟寿命分别为 `2.03 μs` 与 `1.02 μs`，由 PLQY 与瞬态参数推算的 `k_RISC` 分别为 **`0.18 × 10⁷ s⁻¹`**（`wiki:yang-preprint-bo-sac-krisc`）与 **`1.96 × 10⁷ s⁻¹`**（`wiki:yang-preprint-bn-sac-krisc`），相差约 **10.9 倍**（需注意室温光谱、低温能隙与推导速率属不同条件测试的并列对照）。
  * **内在机理**：氧的电负性显著高于芳胺氮、供电子共轭能力弱。当 BO 核心外接扭曲的强给体（如 SAC）时，受体核内部的多重共振被外围强给体主导的**长程电荷转移（LRCT）**所淹没，导致电子-空穴过度空间分离、激发态结构弛豫与振动耦合剧增，进而同时诱发超过 50 nm 的宽谱、`0.58 eV` 的巨大 $\Delta E_{\text{ST}}$ 以及被拉慢一个数量级的 $k_{\text{RISC}}$；相反，BN 核心中的氮孤对电子能有效维持核心内部交替分布的**短程局域电荷转移（SRCT）**，锁定 20 nm 窄带、0.08 eV 小能隙和近 $2\times 10^7\text{ s}^{-1}$ 的高 $k_{\text{RISC}}$。

* **固态掺杂器件中的进一步展宽与聚集/极化分化**（`obn-obo-acylation-packing-blue`[^2][^3][^7][^8]）：
  * **氧桥导致 $\Delta E_{\text{ST}}$ 增大及极性主体中剧烈展宽**：[jin-2023-odbn](file:///<WIKI_ROOT>/page/jin-2023-odbn.md) 对比对称 N–B–N（`NBN`）、不对称 O–B–N（`OBN`）与延伸 O–B–N–B–N（`ODBN`）：稀甲苯中三者 `ΔE_ST` 分别为 `120 meV`（`NBN`）、`200 meV`（`OBN`）和 `190 meV`（`ODBN`），PL 峰/FWHM 尚保持 `440/29 nm`、`425/30 nm`、`429/26 nm`（`ODBN` PLQY `93%`，计算 $S_1\text{–}T_2$ SOC `0.78 cm⁻¹`）；但掺入 10 wt% 极性 `DBFDPO` 主体制作直接 OLED 后，由于氧硼核对固态极化环境更敏感，EL 峰剧烈红移并展宽超过两倍，分别达 **`452/40 nm`**（`NBN`，EQE `23.02%`）、**`437/44 nm`**（`OBN`，EQE `15.7%`）与 **`446/54 nm`**（`ODBN`，EQE `24.15%`，CIE `(0.15, 0.10)`）（`wiki:jin-odbn-odbn-width` 等）。
  * **高掺杂浓度下固态与分子间 CT 展宽**：
    * 氧桥硼受体 `3TBO` 与 `5TBO`（[meng-2022-3tbo-5tbo](file:///<WIKI_ROOT>/page/meng-2022-3tbo-5tbo.md)[^1][^2][^5]）在甲苯中 FWHM 已达 `39` / `44 nm`（峰 `462` / `457 nm`），30 wt% `mCBP` 膜中 $k_{\text{RISC}}$ 仅 `9.03 × 10⁴` / `5.89 × 10⁴ s⁻¹`（PLQY `78.4%` / `96.7%`，PL `476/47` 与 `466/43 nm`），在 `PPT: 30 wt%` 直接器件中红移至 `484 nm` 且 EL 半峰宽展宽至 **`47 nm` 与 `57 nm`**（峰值/`1,000 cd/m²` EQE 为 `17.3%/10.3%` 与 `26.2%/16.7%`）。
    * 氧桥甲基咔唑异构体 `BO-oMeCz / BO-mMeCz / BO-pMeCz`（[liu-2025-bo-mecz-packing](file:///<WIKI_ROOT>/page/liu-2025-bo-mecz-packing.md)[^3]）在稀甲苯中为深紫/近紫外区（`403/23`、`399/25`、`410/36 nm`），而在固态器件中受晶体堆积和分子间电荷转移主导，`BO-pMeCz` 虽取得邻/间位近两倍的峰值 EQE（**`31.75%`** vs `16.36%` / `16.03%`），EL 峰与 FWHM 也展宽至 **`435 nm / 45 nm`**（CIE `(0.170, 0.088)`）。

---

#### 2. 将深蓝 EL 半峰宽锁定在 $<30\text{ nm}$ 并兼顾高效率的拓扑准则与代表性体系

**核心结构设计准则**：要在引入强电负性氧桥或羰基（借助 $n\text{–}\pi^*$ 耦合提升 SOC 或蓝移/扩隙）的同时把深蓝 EL FWHM 严格压在 **`<30 nm`**，必须遵循：
1. **禁止“独立强扭曲外围给体 + 孤立 BO 核”的 D–A 拓扑**，防止 LRCT 压倒核心 SRCT；
2. **将氧桥或羰基直接嵌入/并环融合入刚性硼氮多重共振共轭主干**（构建桥连协同共振或原位后期酰化并环），使 HOMO/LUMO 保持在核心原子上交替局域，抑制几何弛豫与高频振电耦合，同时借杂原子提升 SOC 与辐射速率 $k_r$；
3. **配合低极性刚性主体（如 `DOBNA-tol` / `DOBNA-OAr`）及低掺杂比（1–2 wt%）或匹配的 TADF 敏化超荧光层**，抑制固态极化展宽与分子间堆积激基缔合。

以下列举三类满足 $<30\text{ nm}$ 深蓝窄带与高效率的代表性分子策略与定量器件数据：

1. **策略一：硼氮（BN）与硼氧咔唑（BOCz）共价融合的“桥连协同共振”拓扑**（[he-2026-bridged-bocz](file:///<WIKI_ROOT>/page/he-2026-bridged-bocz.md)[^1]，[obn-obo-acylation-packing-blue](file:///<WIKI_ROOT>/page/obn-obo-acylation-packing-blue.md)[^4]）
   * **代表分子**：**`BNCz-BOCz`** 与 **`BNA-BOCz`**。
   * **结构与动力学**：通过将传统 BN 窄带核与 BOCz 单元共价稠合桥连而非扭曲单键相连，维持了全分子协同的短程 SRCT 共振。在 `1 wt% SiTrzCz2` 薄膜中，两者测得极高的辐射速率 $k_r = \mathbf{3.8 \times 10^7\text{ s}^{-1}}$（`BNCz-BOCz`）与 $\mathbf{2.1 \times 10^7\text{ s}^{-1}}$（`BNA-BOCz`），极低的非辐射损耗 $k_{nr} = 1.1\times 10^5$ / $3.4\times 10^5\text{ s}^{-1}$，瞬时 PLQY 分别达 `95.4%` 与 `58%`（延迟 PLQY `4.3%` / `40.4%`，$\tau_p = 5.1 / 7.3\text{ ns}$，$\tau_d = 38.2 / 10.2\ \mu\text{s}$，$k_{\text{RISC}} = 0.5\times 10^5$ / $1.7\times 10^5\text{ s}^{-1}$）（`xlsx:实验性质:24314`–`24329`）。
   * **定量器件数据**：
     * **二元直接器件**：在 `~455 nm`（`BNA-BOCz` EL = `455 nm`）深蓝区取得仅 **`23 nm`** 的超窄 EL 半峰宽，峰值 EQE 分别高达 **`40.2%`（`BNCz-BOCz`）与 `36.9%`（`BNA-BOCz`）**。
     * **超荧光（HF）器件**：加入敏化剂后峰值 EQE 进一步提升至 **`42.6%` 与 `40.7%`**（`BNA-BOCz` EL = `454 nm`），EL 半峰宽略增但仍锁定在 **`27 nm`（$<30\text{ nm}$）**。

2. **策略二：DABNA 骨架的后期区域选择性酰化并环（刚性羰基稠环 + 超荧光敏化）**（[matsumuro-2026-acylation](file:///<WIKI_ROOT>/page/matsumuro-2026-acylation.md)[^1][^3]，[obn-obo-acylation-packing-blue](file:///<WIKI_ROOT>/page/obn-obo-acylation-packing-blue.md)[^1][^9]）
   * **代表分子**：**`p-tBu-DABNA-CO-TBP`**（以及 `zheng-2025-co-bczbn-dabna` 的 **`CO-DABNA`** / **`CO-BCzBN`**）。
   * **结构与动力学**：在保留 `p-tBu-DABNA` 短程共振骨架的同时进行后期区域选择性酰化闭环，将刚性羰基嵌于骨架侧翼，既使 `1 wt% PhCzBCz` 薄膜保持 **`454 nm / 22 nm`** 的本征窄谱，又将计算的 $S_1\text{–}T_1$ SOC 由母体 `0.046 cm⁻¹` 放大近十倍至 `0.367 cm⁻¹`（`p-tBu-DABNA-CO`）和 **`0.434 cm⁻¹`**（`p-tBu-DABNA-CO-TBP`）。
   * **定量器件数据**：
     * `p-tBu-DABNA-CO-TBP` 在 `PPF` 主体中经 `m4TCzPhBN` 敏化，实现深蓝 EL **`451 nm / 29 nm`**（$<30\text{ nm}$），峰值 EQE **`27.9%`**，$100\text{ cd/m}^2$ 为 `19.6%`，$1,000\text{ cd/m}^2$ 为 `11.6%`（`wiki:matsumuro-acylated-max` 等）。
     * 同路线单硼羰基锁定的 `CO-DABNA`（`PhCzBCz / 15 wt% 3Cz2BN / 3 wt%` 超荧光）达 EL **`449 nm / 22 nm`**、峰值 EQE **`22.8%`**；`CO-BCzBN`（`PhCzBCz / 35 wt% 4TCzBN / 1 wt%` 超荧光）达 EL **`465 nm / 27 nm`**、峰值/`1,000 cd/m²` EQE **`37.9% / 26.7%`**（`zheng-2025-co-bczbn-dabna`[^3]）。

3. **策略三（补充佐证）：刚性氧嵌多硼 / 梯形四硼（或氧硫杂环）+ 同源低极性硼氧主体低掺杂**（[bt2020-direct-vs-sensitized-dob](file:///<WIKI_ROOT>/page/bt2020-direct-vs-sensitized-dob.md)[^1][^2][^4]，[dob2-bodpab-sulfur-twist-retention](file:///<WIKI_ROOT>/page/dob2-bodpab-sulfur-twist-retention.md)[^1][^2][^4]）
   * **代表分子**：**`ν-DABNA-O-Me`**、**`DOB2-DABNA-A`**、**`DOB2-DABNA-C-NP` 含硫衍生物** 与 **`4F-BOB4`**。
   * **结构与器件数据**：将氧原位嵌入刚性多硼核心（而非外挂扭曲强给体），并在 1–2 wt% 低掺量下选用低极性刚性硼氧主体（`DOBNA-tol` 或 `DOBNA-OAr`）抑制固态极化展宽（对照扭曲螺旋型 `BO-DPAB4` 在 5 wt% `DOBNA-OAr` 中虽达 30.1% EQE，但 EL 展宽至 30–36 nm）：
     * **`ν-DABNA-O-Me`**（`DOBNA-tol`, `1 wt%` 直接器件）：EL **`465 nm / 23 nm`**，峰值/`1,000 cd/m²` EQE 达 **`29.5% / 26.9%`**，初始 `100 cd/m²` 实测 $\text{LT}_{50} = 314\text{ h}$。
     * **`DOB2-DABNA-A`**（`DOBNA-tol`, `1 wt%` 直接器件）：EL 推至 BT.2020 深蓝 **`452 nm / 24 nm`**，CIE `(0.145, 0.049)`，峰值/`1,000 cd/m²` EQE 为 **`24.1% / 21.6%`**，初始 `100 cd/m²` $\text{LT}_{50} = 52\text{ h}$。
     * **`DOB2-DABNA-C-NP` 含硫衍生物**（`DOBNA-tol`, `1 wt%` 直接器件；PS 膜 $k_{\text{RISC}} = 2.9\times 10^6\text{ s}^{-1}$）：EL **`461 nm / 22 nm`**，峰值/`1,000 cd/m²` EQE 高达 **`24.3% / 23.9%`**（保持率 $>98\%$，$10,000\text{ cd/m}^2$ 仍达 `18.7%`），初始 `500 cd/m²` $\text{LT}_{50} = 39\text{ h}$。
     * **`4F-BOB4`**（刚性梯形四硼氟化，`DOBNA-OAr` 5 wt% 膜 $k_{\text{RISC}} = 1.59\times 10^6\text{ s}^{-1}$）：在 `2 wt%` 低掺量直接器件中将紫蓝发射锁定至 **`442 nm / 16 nm`**（CIE $y = 0.025$）；提浓至 `5 wt%` 时峰值/`1,000 cd/m²` EQE 为 `20.9% / 12.8%`。

---

### 核查出处索引（Arm B：Wiki `slug` + 脚注 / `record_id`）
* `carbonyl-shift-reversal`（[^1]–[^9]）；`carbonyl-lock-green`（[^1]–[^4]）；`zheng-2025-co-bczbn-dabna`（[^1]–[^3]，`wiki:deepblue8-cobczbn-*`、`wiki:deepblue8-codabna-*`、`wiki:deepblue8-bczbn-co-*`、`wiki:deepblue8-tdabna-co-*`）；`zheng-2026-carbonyl-v-dabna`（[^1]–[^8]，`wiki:cvl-v-*`、`wiki:cvl-co-me-*`、`wiki:cvl-co-ph-*`）；`chen-2026-cob2`（[^1]–[^6]，`wiki:device8-b2-*`、`wiki:device8-acb2-*`、`wiki:device8-cob2-*`）；`fu-2026-cbn-auxiliary`（[^1]–[^8]）；`wang-2026-ddobdikta`（[^1]–[^18]）；`hu-2025-bno-carbonyl-rigidity`（[^1]–[^8]）；`upper-triplet-conversion-loss-competition`（[^1]–[^6]）；`normal-mode-overlap-bandwidth-shaping`（[^1]–[^8]）；`solvent-shift`（[^1]–[^3]）。
* `obn-obo-acylation-packing-blue`（[^1]–[^9]）；`yang-preprint-bo-bn-sac-core`（[^1]–[^5]，`wiki:yang-preprint-bo-sac-*`、`wiki:yang-preprint-bn-sac-*`）；`jin-2023-odbn`（[^1]–[^3]，`wiki:jin-odbn-*`、`xlsx:实验性质:1758–1807`）；`meng-2022-3tbo-5tbo`（[^1]–[^5]，`wiki:device8-3tbo-*`、`wiki:device8-5tbo-*`）；`liu-2025-bo-mecz-packing`（[^1]–[^3]，`wiki:liu-2025-bo-mecz-packing-eqe-*`、`xlsx:实验性质:763–772`）；`he-2026-bridged-bocz`（[^1]–[^2]，`wiki:he-2026-bridged-bocz-*`、`xlsx:实验性质:24314–24329`）；`matsumuro-2026-acylation`（[^1]–[^3]，`wiki:matsumuro-acylated-*`）；`bt2020-direct-vs-sensitized-dob`（[^1]–[^5]）；`dob2-bodpab-sulfur-twist-retention`（[^1]–[^8]）。