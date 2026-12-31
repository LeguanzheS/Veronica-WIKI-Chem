# 含硼 MR-TADF 分子设计中的“羰基并环色移反转”与“硼氧 vs 硼氮谱宽分叉”跨文献机理与器件对照分析

---

## 一、羰基并环在单硼与多硼母核上的色移及敏化依赖反转

### 1.1 稀甲苯溶液中的反向波长位移与定量光谱对照

在同一测试口径（室温 298 K、$1\times 10^{-5}\text{ M}$ 稀甲苯溶液）下，向单硼蓝光母核与多硼蓝光母核并入羰基桥（C=O），会产生截然相反的波长位移方向与带宽演化：

| 体系分类 | 配对分子（母体 → 衍生物） | 稀甲苯 $\lambda_{\text{abs}}$（nm） | 稀甲苯 $\lambda_{\text{em}}$（nm） | 峰位位移 $\Delta\lambda$（nm） | 稀甲苯 FWHM（nm / eV） | 文献与 PDF 出处 |
|---|---|---:|---:|---:|---|---|
| **单硼母核羰基化** | `BCz-BN` → `CO-BCzBN` | 467 → 453 | 482 → 462 | **−20（蓝移）** | 22 → 16 nm（eV 未单列） | Wiki `carbonyl-shift-reversal` / `zheng-2025-co-bczbn-dabna`；`zheng-2025-co-bczbn-dabna.pdf#page=6`（Table 1） |
| **单硼母核羰基化** | `t-DABNA` → `CO-DABNA` | 444 → 436 | 460 → 445 | **−15（蓝移）** | 23 → 18 nm（eV 未单列） | 同上，`zheng-2025-co-bczbn-dabna.pdf#page=6`（Table 1） |
| **多硼母核羰基化** | `v-DABNAMe` → `CO-v-DABNAMe` | 460 → 493 | 468 → 503 | **+35（红移）** | 15 → 21 nm（eV 未单列） | Wiki `carbonyl-shift-reversal` / `zheng-2026-carbonyl-v-dabna`；`zheng-2026-carbonyl-v-dabna.pdf#page=6`（Table 1） |
| **多硼母核羰基化** | `v-DABNAMe` → `CO-v-DABNAPh` | 460 → 498 | 468 → 508 | **+40（红移）** | 15 → 21 nm（eV 未单列） | 同上，`zheng-2026-carbonyl-v-dabna.pdf#page=6`（Table 1） |
| **多硼母核羰基化** | `B2` → `COB2` | 433 → 482 | 455 → 507 | **+52（红移）** | 31 / 0.18 → 35 / 0.16 | Wiki `carbonyl-shift-reversal` / `chen-2026-cob2`；`chen-2026-cob2.pdf#page=6`（Table 1） |
| **双硼亚甲基纯几何对照** | `B2` → `AcB2` | 433 → 425 | 455 → 444 | **−11（蓝移）** | 31 / 0.18 → 22 / 0.13 | Wiki `chen-2026-cob2`；`chen-2026-cob2.pdf#page=6`（Table 1） |

---

### 1.2 前线轨道（HOMO/LUMO）移动幅度与几何平面化对照（含亚甲基桥 `AcB2`）

色移方向的剧烈反转取决于**羰基接入位点在交替多重共振（MR）电子云中的角色**，以及**LUMO 稳定化幅度与芳胺给电子削弱之间的竞争**：

1. **单硼体系（蓝移 15–20 nm，外围 HOMO 削弱与刚性化主导）**：
   - 在 `CO-BCzBN` 与 `CO-DABNA` 中，羰基通过亲电 Friedel–Crafts 反应选择性并入外围芳胺氮原子的**对位（HOMO 主要局域位点）**，构建线性 `N–π–C═O` 构型（Wiki `zheng-2025-co-bczbn-dabna`；`zheng-2025-co-bczbn-dabna.pdf#page=2,4`）。该吸电子羰基将外围 N 上的 HOMO 电子云拉向自身，显著削弱氮原子的供电子能力并抑制激发态电荷转移（CT）特征，同时锁定分子平面性（`BCz-BN` 中 tCz 与中心苯环的二面角由 49.56° 锐减至 `CO-BCzBN` 的 1.03°，两 tCz 之间由 31.19° 降至 21.13°），大幅降低激发态几何弛豫（$S_1$–$S_0$ RMSD：0.082 Å → 0.043 Å，0.189 Å → 0.098 Å）与总重组能（$\lambda$：0.069 → 0.058 eV，0.112 → 0.071 eV）（`zheng-2025-co-bczbn-dabna.pdf#page=3,4`）。
   - 结果导致光学带隙拓宽：由循环伏安（CV）与吸收边推算，`BCz-BN → CO-BCzBN` 的实验带隙从 **2.58 eV 增至 2.63 eV**（`CO-BCzBN` 实测 $\text{HOMO}/\text{LUMO}=-5.35/-2.72\text{ eV}$），`t-DABNA → CO-DABNA` 从 **2.64 eV 增至 2.73 eV**（`CO-DABNA` $\text{HOMO}/\text{LUMO}=-5.43/-2.70\text{ eV}$；注：原文正文未单独列出母体 `BCz-BN` 与 `t-DABNA` 的分项 CV HOMO/LUMO 数值，当前通道未记载该项）；$S_1$ 态计算轨道能隙同样由 3.22 → 3.30 eV 及 3.40 → 3.43 eV 单调增大，实现显著蓝移与 FWHM 收窄 5–6 nm（`zheng-2025-co-bczbn-dabna.pdf#page=3,4`）。

2. **多硼体系（红移 35–52 nm，LUMO 深度拉低远超 HOMO 下移）**：
   - 在多硼共轭核心中，羰基桥直接融入扩展的缺电子硼–π共轭骨架，对 **LUMO 的稳定幅度远大于 HOMO**，净效应为大幅窄带隙红移：
     - **`v-DABNAMe → CO-v-DABNAMe / CO-v-DABNAPh`**（Wiki `carbonyl-shift-reversal` / `zheng-2026-carbonyl-v-dabna`；`zheng-2026-carbonyl-v-dabna.pdf#page=3,4`）：二氯甲烷 CV 与光学带隙法测得，实验 HOMO 从 **−5.07 eV** 分别下移至 **−5.40 eV（−0.33 eV）** 和 **−5.44 eV（−0.37 eV）**；而 LUMO 从 **−2.44 eV** 骤降至 **−2.97 eV（−0.53 eV）** 和 **−3.03 eV（−0.59 eV）**。DFT 计算趋势完全一致（HOMO：−4.55 → −5.13 / −5.17 eV，降 0.58–0.62 eV；LUMO：−1.16 → −1.98 / −2.10 eV，降 0.82–0.94 eV），计算 $E_g$ 从 3.39 eV 缩减至 3.15 / 3.07 eV（SCS-CC2 $S_1$：3.104 → 2.955 / 2.874 eV）。
     - **`B2 → COB2`**（Wiki `chen-2026-cob2`；`chen-2026-cob2.pdf#page=4,6,7`）：CV 结合光学吸收边测得，实验 HOMO 从 **−5.09 eV** 下移至 **−5.35 eV（−0.26 eV）**，而 LUMO 从 **−2.36 eV** 剧烈下移至 **−2.91 eV（−0.55 eV，下移幅度超 HOMO 两倍）**，光学带隙 $E_g$ 从 2.73 eV 骤降至 2.44 eV（77 K $S_1$：2.73 → 2.45 eV），导致 52 nm 的大幅红移。

3. **仅用饱和亚甲基桥对双硼母核做单纯几何平面化对照（`B2 → AcB2`）**：
   - 在 `chen-2026-cob2.pdf#page=3,4,6,8` 中，作者设计了用非共轭饱和亚甲基桥将扭曲 `B2`（外苯环二面角 56°）锁平的对照分子 **`AcB2`**，以解耦“纯几何平面化”与“羰基电子调制”：
   - **光谱与轨道**：`AcB2` 的纯平面化抑制了 71.4 与 109.2 cm⁻¹ 的扭转/剪式低频振动（压制至 89.4 cm⁻¹ 且 Huang–Rhys 因子减小），使实验 HOMO/LUMO 略微**上移**至 **−5.04 / −2.25 eV**（$E_g$ 由 2.73 增至 **2.79 eV**），稀甲苯 PL 峰从 455 nm **蓝移 11 nm 至 444 nm**，FWHM 从 **31 nm（0.18 eV）显著收窄至 22 nm（0.13 eV）**；在 mCP:2 wt% 直接器件中发出 454 nm / 29 nm（0.19 eV）的更深蓝窄带 EL（`chen-2026-cob2.pdf#page=3,6,8`）。
   - **动力学与器件恶化**：纯几何平面化因增强 π 共轭而拉大了电子交换能，导致 **77 K 实测 $\Delta E_{\text{ST}}$ 反而从 `B2` 的 0.17 eV 增至 `AcB2` 的 0.19 eV**（DFT 计算 0.20 → 0.23 eV），且 $T_2$ 态无法与 $S_1$ 形成近简并耦合（$S_1$–$T_2$ SOC 仅 0.14 cm⁻¹），导致其薄膜 $k_{\text{RISC}}$ 降至 **$5.6\times 10^4\text{ s}^{-1}$**（比 `B2` 的 $6.1\times 10^4\text{ s}^{-1}$ 更慢）。相应非敏化器件 $\text{EQE}_{\max}$ 不升反降至 **10.1%**（`B2` 为 11.2%），且高亮度下因亚甲基桥活性 C–H 键影响在长波段出现副发射峰（`chen-2026-cob2.pdf#page=3,4,6,8`；`matsumuro-2026-acylation.pdf#page=2`）。这证明单纯几何刚性化虽可蓝移并收窄谱带，但会恶化 TADF 动力学，无法独立解决三线态回收难题。

---

### 1.3 $\Delta E_{\text{ST}}$ 增减方向、$k_r$ 与 $k_{\text{RISC}}$（含高阶 $T_2/T_3$ SOC 通道）及敏化依赖反转

单硼与多硼羰基化体系在器件上呈现“单硼必须依赖敏化层、多硼在无敏化二元直接器件即实现高效低滚降”的反转，根源于 $\Delta E_{\text{ST}}$ 与高阶三线态 SOC 通道的相反演变：

| 分子（体系与测试介质） | $\Delta E_{\text{ST}}$（eV / meV） | 高阶 SOC 通道（$\text{cm}^{-1}$） | $k_r$（$10^7\text{ s}^{-1}$） | $k_{\text{RISC}}$（$\text{s}^{-1}$）与 $\tau_d$ | 直接器件 EQE（峰值 / 1,000 cd/m²） | 敏化（HF）器件 EQE（峰值 / 1,000 cd/m²） | 出处 |
|---|---|---|---|---|---|---|---|
| `BCz-BN`（1% PhCzBCz 膜） | 0.16 eV（77 K 甲苯） | 未单列数值 | 10.2 | $1.4\times 10^4$（100.4 μs） | — | — | `zheng-2025-co-bczbn-dabna.pdf#page=6`（Table 1） |
| `CO-BCzBN`（1% PhCzBCz 膜） | **0.22 eV**（增大） | n→π* 混入增强（正文定性） | **23.5** | **$1.6\times 10^4$**（65.9 μs） | **35.1% / 7.0%**（滚降 80%） | **37.9% / 26.7%**（35% 4TCzBN） | `zheng-2025-co-bczbn-dabna.pdf#page=4,6,7`（Table 1, 2） |
| `t-DABNA`（1% PhCzBCz 膜） | 0.18 eV（77 K 甲苯） | $S_1$–$T_{1/2/3}$: 0.04 / 0.37 / 0.29 | 6.0 | $2.1\times 10^4$（93.7 μs） | — | — | `zheng-2025-co-bczbn-dabna.pdf#page=4,6`（Table 1） |
| `CO-DABNA`（1% PhCzBCz 膜） | **0.22 eV**（增大） | $S_1$–$T_{1/2/3}$: **0.22 / 0.60 / 0.58** | **24.6** | **$3.9\times 10^4$**（31.2 μs） | **8.3% / —**（3 wt%，100 cd/m² 已跌至 2.0%） | **22.8% / 9.3%**（15% 3Cz2BN） | `zheng-2025-co-bczbn-dabna.pdf#page=4,6,7`（Table 1, 2） |
| `v-DABNAMe`（1% PhCzBCz / DMIC-TRZ） | 26 meV（77 K 甲苯） | $S_1$–$T_{1/2/3}$: 0.028 / 0.071 / 0.134 | 16.1（PhCzBCz） | $2.3\times 10^5$（5.4 μs）/ $5.6\times 10^5$（DMIC-TRZ） | **27.0% / 21.6%**（滚降 20.0%） | 无 | `zheng-2026-carbonyl-v-dabna.pdf#page=4-7,9`（Table 1, 2） |
| `CO-v-DABNAMe`（1% PhCzBCz / DMIC-TRZ） | **14 meV**（减小） | $S_1$–$T_{1/2/3}$: 0.059 / 0.098 / **0.456** | 6.7（PhCzBCz） | **$5.2\times 10^5$**（4.5 μs）/ **$8.4\times 10^5$**（DMIC-TRZ） | **35.3% / 34.1%**（滚降 **3.4%**） | 另制寿命组（详见注释） | `zheng-2026-carbonyl-v-dabna.pdf#page=4-7,9`（Table 1, 2） |
| `CO-v-DABNAPh`（1% PhCzBCz / DMIC-TRZ） | **15 meV**（减小） | $S_1$–$T_{1/2/3}$: 0.028 / 0.117 / **0.552** | 6.1（PhCzBCz） | **$5.8\times 10^5$**（4.7 μs）/ **$9.1\times 10^5$**（DMIC-TRZ） | **36.2% / 34.8%**（滚降 **3.9%**） | 另制寿命组 | `zheng-2026-carbonyl-v-dabna.pdf#page=4-7,9`（Table 1, 2） |
| `B2` / `AcB2`（2% mCP 膜/器件） | 0.17 / **0.19 eV** | `AcB2` $S_1$–$T_2$: 0.14 | 未单列 / 未单列 | $6.1\times 10^4$ / **$5.6\times 10^4$** | 11.2% / 10.1%（峰值） | — | `chen-2026-cob2.pdf#page=4,6,8`；`matsumuro-2026-acylation.pdf#page=2` |
| `COB2`（3% SF3-TRZ 膜/器件） | **0.10 eV**（计算 0.06 eV） | $S_1$–$T_2$: **0.80**（$\Delta E_{S_1T_2}=0.01\text{ eV}$） | 4.0 | **$1.7\times 10^6$**（**0.8 μs**） | **37.3% / 27.6%**（滚降 26%） | 敏化寿命 $\text{LT}_{95}\approx 214\text{ h}$（1,000 cd/m²） | `chen-2026-cob2.pdf#page=4-8`（Table 1） |

**核心机理解析与口径边界**：
1. **单硼体系为何依赖敏化层**：在 `CO-BCzBN` 与 `CO-DABNA` 中，羰基削弱 CT 特征使 $\Delta E_{\text{ST}}$ 反而增至 **0.22 eV**（`zheng-2025-co-bczbn-dabna.pdf#page=6`）。虽然氧孤对电子引入部分 $n\to\pi^*$ 成分将计算 SOC 提升了数倍（如 `CO-DABNA` 的 $S_1$–$T_{1/2/3}$ 达 0.22/0.60/0.58 $\text{cm}^{-1}$），且高刚性使 $k_r$ 暴增至 **2.35–2.46 × $10^8\text{ s}^{-1}$**，但增大的 $\Delta E_{\text{ST}}$ 仍将热活化上转换速率限制在 $k_{\text{RISC}}\approx 1.6\text{–}3.9\times 10^4\text{ s}^{-1}$（$\tau_d=31.2\text{–}65.9\ \mu\text{s}$）。在无敏化直接 OLED 中，长寿命三线态激子随电流密度升高严重累积并引发三线态–三线态湮灭（TTA）与三线态–极化子湮灭（TPA），致使 `CO-BCzBN` 在 1,000 cd/m² 下 EQE 从 35.1% 坍塌至 7.0%（`zheng-2025-co-bczbn-dabna.pdf#page=7`）。只有引入快速 RISC 的 TADF 敏化剂（`4TCzBN` $k_{\text{RISC}}=7.4\times 10^4\text{ s}^{-1}$ 或 `3Cz2BN` $k_{\text{RISC}}=7.4\times 10^5\text{ s}^{-1}$）先行完成自旋翻转并通过 Förster 共振能量转移（FRET）将单线态传给终端，才得以维持高亮度效率（`zheng-2025-co-bczbn-dabna.pdf#page=7`）。
2. **多硼体系为何在二元直接器件即实现高效低滚降**：在 `CO-v-DABNAMe/Ph` 与 `COB2` 中，羰基引发的轨道重组同时压缩了 $\Delta E_{\text{ST}}$（分别降至 **14–15 meV** 与 **0.10 eV**）并在羰基氧附近引入局域 $n$–$\pi^*$ 电子云差异，大幅强化高阶三线态自旋轨道耦合通道——`CO-v-DABNA` 系列激活了 $S_1$–$T_3$（0.456–0.552 $\text{cm}^{-1}$）与近简并 $T_1$–$T_2$（$\Delta E_{T_1T_2}=0.072\text{–}0.081\text{ eV}$）通道（`zheng-2026-carbonyl-v-dabna.pdf#page=4-5`）；`COB2` 更通过 STEOM-DLPNO-CCSD 计算证实 $S_1$（2.93 eV）与 $T_2$（2.92 eV）**几乎简并（$\Delta E_{S_1T_2}=0.01\text{ eV}$）且 $S_1$–$T_2$ SOC 高达 0.80 $\text{cm}^{-1}$**（`chen-2026-cob2.pdf#page=4`）。这使其 $k_{\text{RISC}}$ 跃升至 **$5.2\times 10^5\text{–}1.7\times 10^6\text{ s}^{-1}$**、$\tau_d$ 缩短至 0.8–4.7 μs，结合 97%–99% 薄膜 PLQY、83%–85% 水平偶极取向（`CO-v-DABNA`）与主体高效 FRET（DMIC-TRZ 传能效率 67.4%–68.1%），无需额外敏化剂即可在二元发光层中极速消耗三线态激子，实现 **35.3%–37.3% 的直接器件 $\text{EQE}_{\max}$ 与最低 3.4%–3.9% 的滚降**（`zheng-2026-carbonyl-v-dabna.pdf#page=7-9`；`chen-2026-cob2.pdf#page=6-8`）。
   - **口径边界提示**：`CO-v-DABNA` 系列的 80/94 h 实测 $\text{LT}_{50}$（$L_0=1,000\text{ cd/m}^2$）与 `COB2` 的 ~214 h 实测 $\text{LT}_{95}$（$L_0=1,000\text{ cd/m}^2$）分别来自**另制寿命器件组**（对应 $\text{EQE}_{\max}/\text{EQE}_{1000}=27.6\%/25.8\%$ 与 $29.6\%/28.0\%$）和**敏化寿命器件**，不可直接与主效率二元直接器件的数据混为一谈（Wiki `carbonyl-lock-green` / `zheng-2026-carbonyl-v-dabna`；`zheng-2026-carbonyl-v-dabna.pdf#page=9`；`chen-2026-cob2.pdf#page=8`）。此外，三组论文所用主体与掺量不同（PhCzBCz 1/3 wt%、DMIC-TRZ 1 wt%、SF3-TRZ 3 wt%），应以各组“母体–产物差值”为基准比较机制效应（Wiki `carbonyl-shift-reversal`）。

---

### 1.4 多硼羰基化分子波长半峰宽增大时的能量尺度（eV）带宽与溶剂致变色行为

1. **能量尺度（eV）带宽非但未等幅恶化，反而收窄或保持不变**：
   - 根据光子能量与波长换算关系 $\Delta\lambda \approx \frac{\lambda^2}{hc}\Delta E$，发射峰大幅红移 35–52 nm 后，即便能量半峰宽（$\Delta E_{\text{FWHM}}$）保持不变甚至减小，波长尺度（$\Delta\lambda_{\text{FWHM}}$）仍会因 $\lambda^2$ 放大效应而自然增大：
   - **`B2 → COB2` 直接实测对照**（`chen-2026-cob2.pdf#page=6,8`，Table 1 & 正文）：稀甲苯中波长 FWHM 从 31 nm 增至 35 nm（+4 nm），但原表明确报道其能量尺度 FWHM 反而从 **0.18 eV 降至 0.16 eV**；在直接器件 EL 中，波长 FWHM 从 `B2`（464 nm）的 39 nm 增至 `COB2`（532 nm）的 47 nm，而能量尺度 FWHM 从 **0.23 eV 降至 0.19 eV**，与蓝移的纯平面化对照分子 `AcB2`（454 nm / 29 nm，**0.19 eV**）完全持平！
   - **`v-DABNAMe → CO-v-DABNAMe / CO-v-DABNAPh`**（`zheng-2026-carbonyl-v-dabna.pdf#page=6,8,9`；Wiki `carbonyl-lock-green`）：在 1 wt% DMIC-TRZ 直接器件中，虽然溶液 PL 带宽由 15 nm 增至 21 nm、DMIC-TRZ 薄膜 PL 由 20 nm 增至 26/25 nm，但 EL 波长带宽几乎未展宽（仅从 25 nm 微增至 **26 nm**，分别位于 476、516 与 520 nm）。原文未直接列出 eV 尺度半峰宽数值（当前通道未记载该项实测换算表，仅报告 nm 数值；按 $\Delta E$ 物理尺度其 516–520 nm / 26 nm 对应的能量带宽实际上窄于 476 nm / 25 nm）。

2. **溶剂致变色行为取决于羰基是否诱导出中/长程电荷转移（LRCT）成分**：
   - **`CO-v-DABNAMe / CO-v-DABNAPh`（弱溶剂致变色，保持 SRCT 主导）**：在多硼梯形平面框架内，羰基与 B/N 仍保持交替的原子分布特征；从非极性正己烷（n-hexane）到高极性二氯甲烷（DCM），发射光谱仅发生**微弱的极性红移并保持尖锐峰形**，证实其仍以短程局域共振（SRCT）为主（`zheng-2026-carbonyl-v-dabna.pdf#page=5-6`）。
   - **`COB2`（强正向溶剂致变色，引入中等 LRCT 成分）**：相比之下，`COB2` 的强吸电子羰基锁在双硼缺电子核心一侧诱导出明显的**中等程度长程电荷转移（moderate LRCT）**特征——随着溶剂从非极性正己烷（481 nm）切换至强极性 $N,N$-二甲基甲酰胺（DMF，570 nm），其发射峰**大幅红移 89 nm**，表现出显著的正向溶剂致变色效应（`chen-2026-cob2.pdf#page=6`）。

---

## 二、硼氧核对硼氮核的谱宽分叉与 <30 nm 深蓝窄带拓扑条件

### 2.1 外围强给体相同且室温稀甲苯发射峰几乎重合下的控制变量对照（`BO-SAC` vs `BN-SAC`）

最严谨的单变量核替换对照来自 Yang 等将**完全相同的螺环吖啶（SAC）强给体**分别连接至硼氧（BO）与硼氮（BN）受体核心的对比研究（Wiki `obn-obo-acylation-packing-blue` / `yang-preprint-bo-bn-sac-core`；`yang-preprint-bo-bn-sac-core.pdf#page=12-18,21,33`，注意该稿为未经过同行评审的预印本，无 OLED 器件数据且另含氟离子荧光滴定数据）：

| 对比参数（测试口径） | `BO-SAC`（氧桥硼氧核心 + SAC 给体） | `BN-SAC`（氮桥硼氮核心 + SAC 给体） | 差异倍数与物理归因 | 出处 |
|---|---|---|---|---|
| 室温甲苯 $\lambda_{\text{abs}}$（nm） | **377**（高能局域 MR 吸收） | **464**（低能 MR-SRCT 吸收） | 吸收峰相差 87 nm | `yang-preprint-bo-bn-sac-core.pdf#page=13,18`（Table 1） |
| 室温甲苯 $\lambda_{\text{em}}$（nm） | **478** | **478** | **发射波长完全重合** | 同上 |
| 室温甲苯 FWHM（nm） | **53** | **20** | **BO-SAC 展宽达 2.65 倍（>2 倍）** | 同上 |
| Stokes 位移 | **0.70 eV**（101 nm） | **0.08 eV**（14 nm） | BO-SAC 发生剧烈激发态结构弛豫至 LRCT 态 | `yang-preprint-bo-bn-sac-core.pdf#page=14` |
| CV $\text{HOMO}$ / 光学推导 $\text{LUMO}$（eV） | −5.84 / **−2.65** | −5.83 / **−3.24** | HOMO 均定域于 SAC 给体；BO 核心吸收蓝移致 LUMO 较浅且形成大能隙局域态 | `yang-preprint-bo-bn-sac-core.pdf#page=12` |
| 77 K onset $S_1 / T_1$ 与 $\Delta E_{\text{ST}}$（eV） | 3.53 / 2.95 → **0.58** | 2.58 / 2.50 → **0.08** | **$\Delta E_{\text{ST}}$ 相差超 7 倍** | `yang-preprint-bo-bn-sac-core.pdf#page=16,18`（Table 1） |
| 纯膜（neat film）$\Phi_{\text{PL}}$ / $\tau_p$ / $\tau_d$ | 59%（58.85%）/ 2.87 ns* / 2.03 μs | 68%（68.47%）/ 2.52 ns / 1.02 μs | *注：正文行 304 印为 20.87 ns，Table 1 印为 2.87 ns | `yang-preprint-bo-bn-sac-core.pdf#page=17,18`（Table 1） |
| 推导动力学 $k_r$ / $k_{\text{RISC}}$（$\text{s}^{-1}$） | $0.80\times 10^7$ / **$0.18\times 10^7$**（$1.75\times 10^6$） | $1.36\times 10^7$ / **$1.96\times 10^7$** | **$k_{\text{RISC}}$ 相差逾 10 倍（约 11 倍）** | `yang-preprint-bo-bn-sac-core.pdf#page=17,18`（Table 1） |

**分叉机制**：由于氧原子的电负性显著高于氮原子、共振给电子能力较弱，BO 核本身的本征 MR 短程电荷转移态（$^1\text{SRCT}$，吸收位于 377 nm）能量大幅升高；当外围接上与骨架近正交扭曲的强给体 SAC（HOMO 完全定域于 SAC）时，BO 核作为强缺电子受体的分子内**长程电荷转移态（$^1\text{LRCT}$）能量反而显著低于 $^1\text{SRCT}$ 态**。因此，`BO-SAC` 激发后快速弛豫并从极具极性的 $^1\text{LRCT}$ 态辐射（478 nm，表现为强溶剂致变色、0.70 eV 巨大 Stokes 位移、FWHM 展宽至 53 nm），同时长程电子-空穴分离与 $^1\text{SRCT}$/$^3\text{LE}$ 失配导致 77 K 估算 $\Delta E_{\text{ST}}$ 暴涨至 **0.58 eV**、$k_{\text{RISC}}$ 跌落一个数量级；相反，`BN-SAC` 保持了低位 $^1\text{SRCT}$ 短程局域 MR 发光（Lippert–Mataga 偶极矩变化仅 ~6.1 D，弱溶剂致变色，0.08 eV 极小 Stokes 位移），从而锁定 20 nm 窄带、0.08 eV 极小能隙与 $1.96\times 10^7\text{ s}^{-1}$ 高速 $k_{\text{RISC}}$（`yang-preprint-bo-bn-sac-core.pdf#page=9-16`）。

---

### 2.2 固态掺杂器件中硼氧 / 氧硼氮核心的展宽与分叉实证

即便在没有外围大扭曲强给体的体系中，氧桥（BO/OBN）平面分子在固态主体与器件中也极易因**固态极化效应（solid solvation）**、**分子间 $\pi$–$\pi$ 堆积**与**分子间电荷转移（intermolecular CT）**而剧烈展宽至 45–57 nm（Wiki `obn-obo-acylation-packing-blue`）：

1. **平面化 `O–B–N–B–N` 骨架从溶液 26 nm 展宽逾倍至固态器件 54 nm（`ODBN` vs `OBN`/`NBN`）**：
   - 在 Jin 等的研究中（Wiki `jin-2023-odbn`；`jin-2023-odbn.pdf#page=3-5`），`ODBN` 在 $10^{-5}\text{ mol/L}$ 稀甲苯中呈现 429 nm / **26 nm** 的窄带紫蓝光发射（比单硼 `OBN` 的 30 nm 与对称 `NBN` 的 29 nm 更窄），77 K $\Delta E_{\text{ST}}$ 分别为 0.19 eV（`ODBN`）、0.20 eV（`OBN`）、0.12 eV（`NBN`），计算 $S_1$–$T_2$ SOC 达 **0.78 $\text{cm}^{-1}$**（约为 `OBN` 的 4 倍、`NBN` 的 2 倍），在 10 wt% DBFDPO 膜中 PLQY 达 86%（`OBN` 50%，`NBN` 71%），$k_{\text{RISC}}=2.1\times 10^4\text{ s}^{-1}$（$\tau_d=35.9\ \mu\text{s}$；其中 `NBN` 拥有最快的 RISC 速率，而 `OBN` 因低 PLQY 与弱 TADF 性能最差）。
   - 然而掺入极性磷氧主体 DBFDPO（10 wt%）制备直接 OLED 后，由于 `ODBN` 高度平面的骨架缩短了分子间距离，显著放大了主客体固态极化与浓度依赖聚集效应，使其 EL 峰红移至 446 nm 并**展宽超过两倍至 FWHM = 54 nm**（$\text{EQE}_{\max}=24.15\%$，CIE (0.15, 0.10)；对照 `OBN` 为 437 nm / 44 nm，EQE 15.7%；`NBN` 为 452 nm / 40 nm，EQE 23.02%）（`jin-2023-odbn.pdf#page=4-5`）。
2. **高掺杂极性主体与堆积异构下的宽带深蓝发射（`3TBO`/`5TBO` 与 `BO-o/m/pMeCz`）**：
   - **高掺杂氧桥硼受体 `3TBO` / `5TBO`**（Wiki `meng-2022-3tbo-5tbo`；`meng-2022-3tbo-5tbo.pdf#page=4,7`，Table 1–2, Table 5）：在稀甲苯中因强 CT 特性已达 462 nm / 39 nm 与 457 nm / 44 nm；在 30 wt% mCBP 薄膜中展宽至 476 / 47 nm（PLQY 78.4%）与 466 / 43 nm（PLQY 96.7%）；在极性主体 PPT:30 wt% 直接器件中同红移至 **484 nm**，EL FWHM 分别为 **47 nm 与 57 nm**（$\text{EQE}_{\max}/\text{EQE}_{1000}=17.3\%/10.3\%$ 与 $26.2\%/16.7\%$）。
   - **堆积调控型氧桥甲基咔唑异构体 `BO-oMeCz` / `BO-mMeCz` / `BO-pMeCz`**（Wiki `liu-2025-bo-mecz-packing`；`liu-2025-bo-mecz-packing.pdf#page=11`，Table 2）：三种异构体虽在深蓝紫区发光，但受晶体堆积与分子间 CT 影响，EL 半峰宽均落在 **45–54 nm**（`BO-oMeCz` 439 nm / 54 nm, $\text{EQE}_{\max}=16.36\%$；`BO-mMeCz` 423 nm / 45 nm, $\text{EQE}_{\max}=16.03\%$；`BO-pMeCz` 435 nm / 45 nm, CIE (0.170, 0.088), $\text{EQE}_{\max}=31.75\%$, $k_{\text{RISC}}=6.7\times 10^5\text{ s}^{-1}$）。

---

### 2.3 引入氧桥或羰基后将深蓝 EL 严格锁定在 <30 nm 并兼顾高效率的拓扑准则与代表分子

要克服氧桥诱发的 LRCT 展宽以及平面骨架构筑引起的固态聚集展宽，在保留氧桥/羰基蓝移带隙或强 SOC 增益的同时将深蓝 EL 半峰宽严格锁死在 **30 nm 以内**，分子拓扑设计必须满足以下三项核心准则：

1. **准则一：杜绝“独立扭曲外围强给体 + 强缺电子氧硼核”的给受体空间脱节设计**，必须通过**桥连氮介导的双向共轭杂化**或**非给体位点的边缘刚性酰化并环**，让氧/羰基单元直接耦合进交替共振网络，锁定低弛豫的 $^1\text{SRCT}$ 态为最低激发态。
2. **准则二：利用羰基局域 $n\to\pi^*$ 混合或氧杂螺旋/多硼位点工程补偿 $\Delta E_{\text{ST}}$**，避免如 `AcB2` 或弱耦合 BO 分子般失去 $k_{\text{RISC}}$，确保直接器件或高效 FRET 敏化体系的三线态快速捕获。
3. **准则三：通过三维螺旋拓扑、邻位大位阻/外围包覆取代以及低掺杂（~1 wt%）与高三线态弱相互作用主体匹配（如 `DOBNA-Tol`）**，阻断平面分子在薄膜态的 $\pi$–$\pi$ 堆积与固态极化展宽。

以下列出三类已获器件定量验证的代表性分子策略（Wiki `obn-obo-acylation-packing-blue`、`bt2020-direct-vs-sensitized-dob` 及各对应原始论文）：

#### 策略 A：桥连协同共振（Bridged Resonance Construction, BRC）——BN 核心与氧桥咔唑（BOCz）双向融合
- **代表分子**：`BNCz-BOCz` 与 `BNA-BOCz`（He 等 2026，Wiki `he-2026-bridged-bocz`；`he-2026-bridged-bocz.pdf#page=3,5,7,8`，Table 2）。
- **拓扑原理**：以桥连氮原子串联主体 BN-MR 单元与辅助 `BOCz`（硼氧咔唑）MR 单元，形成三种共振态量子叠加（主 MR 核电荷分离态、辅助单元局域态及氮桥介导的跨单元同步重排共振态），完全消除 LRCT 弛豫并维持极高水平偶极取向（$\Theta_{//}=98\%$）与 $\Phi_{\text{PL}}\approx 100\%$，同时使 $\Delta E_{\text{ST}}$ 降至 **0.10 / 0.11 eV**（$k_{\text{RISC}}>10^5\text{ s}^{-1}$）。
- **定量器件数据（Table 2）**：
  - **非敏化直接器件**：`BNCz-BOCz` 与深蓝 `BNA-BOCz`（$\lambda_{\text{EL}}=455\text{ nm}$）均将 EL 半峰宽严格锁定在 **23 nm**（CIE $y=0.21$ 与 **$0.08$**），峰值 EQE 分别高达 **40.2% 与 36.9%**。
  - **TADF 敏化超荧光（HF）器件**（PPF + 25 wt% mMDBA-DI 或 BO5TCz + 1 wt% 终端）：$\text{EQE}_{\max}$ 进一步推升至 **42.6% 与 40.7%**（`BNA-BOCz` $\lambda_{\text{EL}}=454\text{ nm}$），EL 半峰宽微增至 **27 nm**（仍严格 $<30\text{ nm}$）。

#### 策略 B：DABNA 骨架后期区域选择性酰化并环（边缘碳骨架锁入刚性羰基稠环）
- **代表分子**：`p-tBu-DABNA-CO-TBP`（Matsumuro 等 2026，Wiki `matsumuro-2026-acylation`；`matsumuro-2026-acylation.pdf#page=6,7`，Fig. 8）。
- **拓扑原理**：不破坏 DABNA 原生 B–N 交替核心，在边缘特定碳位点进行无路易斯酸催化的区域选择性酰化并进一步分子内交叉偶联关环，将羰基以完全刚性的共轭稠环锁定在分子外缘。该设计既避免了强极性长程 CT 展宽（1 wt% PhCzBCz 薄膜 PL 为 454 nm / **22 nm**），又将 $S_1$–$T_1$ SOC 从母体 `p-tBu-DABNA` 的 0.046 $\text{cm}^{-1}$ 放大近十倍至 **0.434 $\text{cm}^{-1}$**（1 wt% PhCzBCz 膜 $\Delta E_{\text{ST}}=0.235\text{ eV}$，$\tau_d=37.6\ \mu\text{s}$，$k_{\text{ISC}}=5.33\times 10^7\text{ s}^{-1}$，$k_{\text{RISC}}=3.08\times 10^4\text{ s}^{-1}$）。
- **定量器件数据**：采用 PPF 主体搭配 `m4TCzPhBN` 敏化剂的超荧光器件中，获得 **$\lambda_{\text{EL}}=451\text{ nm}$、FWHM = 29 nm（$<30\text{ nm}$）**、CIE (0.144, 0.083) 的深蓝发光，$\text{EQE}_{\max}$ 达 **27.9%**（100 cd/m² 为 19.6%，1,000 cd/m² 为 11.6%）。

#### 策略 C：多硼氧杂精准嵌入 / 螺旋稠环扩展配合 `DOBNA-Tol` 低掺杂主体抑制堆积
- **代表分子 1**：`DOB2-DABNA-A`（Ochi 等 2024，Wiki `ochi-2024-dob2` / `bt2020-direct-vs-sensitized-dob`；`ochi-2024-dob2.pdf#page=4,5`）。
  - **拓扑原理**：将氧桥双硼（DOBNA）嵌入并构筑**三维螺旋扩展骨架**，既阻断平面 $\pi$–$\pi$ 聚集，又凭借螺旋扭曲加快 $k_{\text{RISC}}$（在 DOBNA-Tol 主体中达 $6.0\times 10^5\text{ s}^{-1}$，在部分测定口径中达 $1.1\times 10^6\text{ s}^{-1}$）。
  - **定量器件数据**（1 wt% 掺杂 `DOBNA-Tol` **非敏化直接器件**）：超纯深蓝 **$\lambda_{\text{EL}}=452\text{ nm}$、FWHM = 24 nm（146 meV）**，CIE **(0.145, 0.049)**（接近 BT.2020 深蓝标准），$\text{EQE}_{\max}$ = **24.1%**（1,000 cd/m² 维持 **21.6%**），$L_0=100\text{ cd/m}^2$ 下实测 $\text{LT}_{50}=52\text{ h}$。
- **代表分子 2**：`ν-DABNA-O-Me`（Tanaka 等 2021，Wiki `tanaka-2021-dabna-ome` / `bt2020-direct-vs-sensitized-dob`；`tanaka-2021-dabna-ome.pdf#page=3,4`）。
  - **拓扑原理**：在双硼 `ν-DABNA` 骨架特定外围引入氧桥并配合甲基取代，既通过限制 HOMO 共轭实现蓝移，又使 $\Delta E_{T_2\text{–}S_1}$ 缩小至 59 meV（原 ν-DABNA 为 80 meV）且 SOC 提升（$S_1$–$T_1/T_2$: 0.032 / 0.054 $\text{cm}^{-1}$），维持高速 $k_{\text{RISC}}=1.6\times 10^5\text{ s}^{-1}$ 与极低活化能（$\Delta E_a^{\text{RISC}}=19\text{ meV}$ vs ν-DABNA 70 meV）。
  - **定量器件数据**（1 wt% 掺杂 `DOBNA-Tol` **非敏化直接器件**）：**$\lambda_{\text{EL}}=465\text{ nm}$、FWHM = 23 nm**，$\text{EQE}_{\max}$ = **29.5%**（1,000 cd/m² 维持 **26.9%**），$L_0=100\text{ cd/m}^2$ 下实测 $\text{LT}_{50}=314\text{ h}$（注：该寿命与旧版 ν-DABNA 对比时邻接层与主体材料存在差异，须在相同层序口径下解耦评估）。