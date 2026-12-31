# 含硼 MR-TADF 分子设计中“羰基并环锁定”与“氧桥替换氮桥”的反转机制与窄带拓扑准则

---

## 一、 羰基并环在单硼与多硼母核上的色移反转、饱和亚甲基桥对照及敏化依赖机制

### 1.1 稀甲苯光谱位移与半峰宽（FWHM）的反向演化，以及纯几何平面化对照（亚甲基桥）

在相同的室温稀甲苯（$1\times 10^{-5}\text{ M}$、298 K）测量口径下，向不同含硼母核引入羰基桥（$\text{C=O}$）呈现截然相反的光谱位移方向，且与仅进行几何平面化的饱和亚甲基桥（$\text{-CH}_2\text{-}$）形成鲜明对比（汇总见下表）：

| 母体 → 锁定产物 | 锁定类型与母核特征 | 稀甲苯 $\lambda_{\text{abs}} / \lambda_{\text{em}}$（nm） | 稀甲苯波长 $\text{FWHM}$（nm / eV） | 发射峰位移 $\Delta\lambda$（nm） | 77 K $\Delta E_{\text{ST}}$ | 来源出处 |
|---|---|---|---|---:|---|---|
| **BCz-BN → CO-BCzBN** | 单硼蓝光；羰基并入 N 对位 | 467/482 → 453/462 | 22 → 16 nm（eV 未单独列出） | **−20 nm** | 0.16 → **0.22 eV** | `zheng-2025-co-bczbn-dabna`（`zheng-2025-co-bczbn-dabna.pdf#page=6`, Table 1） |
| **t-DABNA → CO-DABNA** | 单硼蓝光；羰基并入 N 对位 | 444/460 → 436/445 | 23 → 18 nm（eV 未单独列出） | **−15 nm** | 0.18 → **0.22 eV** | `zheng-2025-co-bczbn-dabna`（`zheng-2025-co-bczbn-dabna.pdf#page=6`, Table 1） |
| **p-tBu-DABNA → p-tBu-DABNA-CO** | 单硼；后期酰化并环（1 wt% PhCzBCz 膜） | 膜 PL：463 → 448 | 膜：26 → 20 nm | **−15 nm**（膜） | 0.150 → **0.265 eV**（膜） | `matsumuro-2026-acylation`（`matsumuro-2026-acylation.pdf#page=4,5,7`） |
| **v-DABNAMe → CO-v-DABNAMe** | 多硼（$\nu$-DABNA 型）+ 双羰基 | 460/468 → 493/503 | 15 → 21 nm（eV 未单列） | **+35 nm** | 26 → **14 meV** | `zheng-2026-carbonyl-v-dabna`（`zheng-2026-carbonyl-v-dabna.pdf#page=6`, Table 1） |
| **v-DABNAMe → CO-v-DABNAPh** | 多硼 + 双羰基 + 苯环取代 | 460/468 → 498/508 | 15 → 21 nm（eV 未单列） | **+40 nm** | 26 → **15 meV** | `zheng-2026-carbonyl-v-dabna`（`zheng-2026-carbonyl-v-dabna.pdf#page=6`, Table 1） |
| **B2 → COB2** | 双硼母核 + 单羰基桥 | 433/455 → 482/507 | 31/0.18 → 35/0.16 | **+52 nm** | 0.17 → **0.10 eV** | `chen-2026-cob2`（`chen-2026-cob2.pdf#page=6`, Table 1） |
| **B2 → AcB2**（纯几何对照） | 双硼母核 + 饱和亚甲基桥（$\text{-CH}_2\text{-}$） | 433/455 → 425/444 | 31/0.18 → **22/0.13** | **−11 nm** | 0.17 → **0.19 eV** | `chen-2026-cob2`（`chen-2026-cob2.pdf#page=3,6`, Table 1） |

**饱和亚甲基桥纯几何平面化对照（B2 → AcB2）的光谱与动力学变化**：
- **几何与光谱收窄/蓝移**：`B2` 外围苯环存在 $56^\circ$ 扭转二面角；以非共轭饱和亚甲基桥将 `B2` 平面锁定为 `AcB2` 后，骨架高度平面化，抑制了 `B2` 中激烈的低频扭转/剪式振动（$\nu = 71.4$ 和 $109.2\text{ cm}^{-1}$ 削弱为 `AcB2` 的 $89.4\text{ cm}^{-1}$ 并降低 Huang–Rhys 因子），从而按照 MR 骨架平面化增宽光学带隙的规律使稀甲苯发射峰从 455 nm **蓝移 11 nm** 至 444 nm（光学带隙 $E_g$ 从 2.73 eV 增至 2.79 eV），半峰宽从 31 nm（0.18 eV）显著收窄至 **22 nm（0.13 eV）**；在 2 wt% mCP 非敏化直接 OLED 中，EL 峰也从 464 nm 蓝移至 454 nm，EL FWHM 从 39 nm（0.23 eV）收窄至 **29 nm（0.19 eV）**（`chen-2026-cob2`，`chen-2026-cob2.pdf#page=3,5,6,8`, Table 1 & Table 2）。
- **动力学恶化与器件失效**：由于亚甲基是非共轭饱和桥，仅提供单纯几何平面化而无法调控激发态电子结构，延长平面 $\pi$ 共轭反而使 $\Delta E_{\text{ST}}$ 略有**增大**（计算值从 `B2` 的 0.20 eV 升至 `AcB2` 的 0.23 eV；77 K 稀甲苯最大发射峰差实测从 **0.17 eV 升至 0.19 eV**），且与 `B2` 一样缺乏有效的 $T_2 \to S_1$ 高阶 RISC 通道（`AcB2` 的 $\text{SOC}_{S_1\text{–}T_2}$ 仅 $0.14\text{ cm}^{-1}$）。因此 `AcB2` 的实测 $k_{\text{RISC}}$ 降至仅 **$5.6 \times 10^4\text{ s}^{-1}$**（对照 `B2` 为 $6.1 \times 10^4\text{ s}^{-1}$，见 `matsumuro-2026-acylation.pdf#page=2` 引述文献 45；`chen-2026-cob2.pdf#page=6`），在 2 wt% mCP 无敏化直接 OLED 中 $\text{EQE}_{\max}$ / $\text{EQE}_{1000}$ 仅为 **10.1% / 2.7%**，甚至略逊于扭曲母体 `B2` 的 **11.2% / 3.5%**，且随亮度升高因亚甲基桥上活性氢原子作用导致长波区出现略微增强的肩峰发射（`chen-2026-cob2`，`chen-2026-cob2.pdf#page=3,4,6,8`, Table 2）。

---

### 1.2 前线轨道（HOMO/LUMO）移动幅度、$\Delta E_{\text{ST}}$ 与 $k_r / k_{\text{RISC}}$（含 $T_2/T_3$ SOC 通道）定量对比

1. **色移反转的前线轨道（HOMO/LUMO）根源**：
   - **单硼蓝光体系（拓宽带隙 → 蓝移）**：在 `CO-BCzBN` 与 `CO-DABNA` 中，羰基通过亲电反应接入芳胺氮原子**对位（即 HOMO 主要局域位点）**，形成线性 $\text{N–}\pi\text{–C=O}$ 共轭，削弱了氮原子的给电子共轭能力并抑制激发态电荷转移（CT）特征，同时单晶扭转角显著减小（`BCz-BN` $49.56^\circ/31.19^\circ \to$ `CO-BCzBN` $1.03^\circ/21.13^\circ$），净效应是拉宽带隙。实验循环伏安（CV）结合光学带隙测得：`CO-BCzBN` 的 $\text{HOMO/LUMO} = -5.35 / -2.72\text{ eV}$（电化学 $E_g = 2.63\text{ eV}$，光学带隙 $2.66\text{ eV}$），`CO-DABNA` 为 $-5.43 / -2.70\text{ eV}$（电化学 $E_g = 2.73\text{ eV}$，光学带隙 $2.77\text{ eV}$），分别宽于母体 `BCz-BN`（电化学 $E_g = 2.58\text{ eV}$，光学带隙 $2.56\text{ eV}$）与 `t-DABNA`（电化学 $E_g = 2.64\text{ eV}$，光学带隙 $2.69\text{ eV}$）；$S_1$ 态计算 $\text{HOMO–LUMO}$ 差值同步由 3.22 eV（`BCz-BN`）升至 3.30 eV（`CO-BCzBN`），由 3.40 eV（`t-DABNA`）升至 3.43 eV（`CO-DABNA`）（注：当前通道 `zheng-2025-co-bczbn-dabna.pdf#page=3,4` 未单列两母体各自的实验 HOMO/LUMO 单个数值）。同时因抑制弛豫，$S_1\text{–}S_0$ 重组能 $\lambda$ 从 0.069 eV（`BCz-BN`）与 0.112 eV（`t-DABNA`）降至 0.058 eV 与 0.071 eV（RMSD 由 $0.082/0.189\text{ \AA}$ 降至 $0.043/0.098\text{ \AA}$），实现蓝移与 FWHM 收窄（`zheng-2025-co-bczbn-dabna`，`zheng-2025-co-bczbn-dabna.pdf#page=3,4`）。
   - **多硼体系（LUMO 剧烈下移远超 HOMO → 大幅红移）**：在多硼母核上，吸电子羰基直接融入并延展缺电子多硼共振核心（并固定共轭外围芳环），对 **LUMO 的稳定化幅度远大于 HOMO**，导致带隙大幅收窄：
     - `v-DABNAMe → CO-v-DABNAMe / CO-v-DABNAPh`（二氯甲烷 CV 与吸收起始边）：HOMO 从 $-5.07\text{ eV}$ 下移至 $-5.40$ 和 $-5.44\text{ eV}$（仅加深 **0.33–0.37 eV**）；而 **LUMO 从 $-2.44\text{ eV}$ 暴跌至 $-2.97$ 和 $-3.03\text{ eV}$（加深 0.53–0.59 eV）**，净带隙收窄 0.20–0.22 eV。DFT（B3LYP/6-31G(d,p)）趋势一致：HOMO 从 $-4.55\text{ eV}$ 降至 $-5.13/-5.17\text{ eV}$（降 0.58–0.62 eV），LUMO 从 $-1.16\text{ eV}$ 降至 $-1.98/-2.10\text{ eV}$（降 0.82–0.94 eV），$E_g$ 从 3.39 eV 降至 3.15 和 3.07 eV（`zheng-2026-carbonyl-v-dabna`，`zheng-2026-carbonyl-v-dabna.pdf#page=3,4`）。
     - `B2 / AcB2 → COB2`（CV 与吸收截止边）：HOMO 从 `B2` 的 $-5.09\text{ eV}$ / `AcB2` 的 $-5.04\text{ eV}$ 下移至 `COB2` 的 $-5.35\text{ eV}$（加深 **0.26 / 0.31 eV**）；而 **LUMO 从 `B2` 的 $-2.36\text{ eV}$ / `AcB2` 的 $-2.25\text{ eV}$ 剧烈下移至 `COB2` 的 $-2.91\text{ eV}$（加深 0.55 / 0.66 eV）**，实测光学带隙 $E_g$ 从 2.73 / 2.79 eV 骤降至 **2.44 eV**（DFT 计算 LUMO 亦从 `AcB2` 的 $-0.21\text{ eV}$ 降至 `COB2` 的 $-0.85\text{ eV}$）（`chen-2026-cob2`，`chen-2026-cob2.pdf#page=4,6,7`, Table 1）。

2. **$\Delta E_{\text{ST}}$ 方向、$k_r$ 与 $k_{\text{RISC}}$（含高阶三重态 SOC 通道）的动力学分化**：
   - **单硼羰基化（$\Delta E_{\text{ST}}$ 增大，$k_r$ 暴涨但 $k_{\text{RISC}}$ 仍局限在 $10^4\text{ s}^{-1}$）**：
     - 77 K 稀甲苯起始边 $\Delta E_{\text{ST}}$ 由 `BCz-BN`（0.16 eV）与 `t-DABNA`（0.18 eV）**均扩大至 0.22 eV**（`CO-BCzBN`: $S_1/T_1 = 2.95/2.73\text{ eV}$；`CO-DABNA`: $2.83/2.61\text{ eV}$）（`zheng-2025-co-bczbn-dabna.pdf#page=5,6`, Table 1）。
     - 尽管羰基氧 $n$ 轨道引入 $n \to \pi^*$ 特征使 `CO-DABNA` 的计算 SOC（$S_1\text{–}T_1 / S_1\text{–}T_2 / S_1\text{–}T_3$）从 `t-DABNA` 的 $0.04 / 0.37 / 0.29\text{ cm}^{-1}$ 提升至 **$0.22 / 0.60 / 0.58\text{ cm}^{-1}$**（注：`zheng-2025` 正文未单列 `BCz-BN`/`CO-BCzBN` 的具体 SOC 数值），且 1 wt% PhCzBCz 薄膜（298 K，$\text{N}_2$）中刚性平面化与高振子强度（$f = 0.3334$ 和 $0.2613$）使辐射速率 **$k_r$ 分别飙升至 $23.5 \times 10^7\text{ s}^{-1}$**（vs `BCz-BN` $10.2 \times 10^7\text{ s}^{-1}$）和 **$24.6 \times 10^7\text{ s}^{-1}$**（vs `t-DABNA` $6.0 \times 10^7\text{ s}^{-1}$），PLQY 达 97% 和 93%；但受制于增大的 $\Delta E_{\text{ST}}$（0.22 eV），实测 **$k_{\text{RISC}}$ 仅维持在 $1.6 \times 10^4\text{ s}^{-1}$**（`CO-BCzBN`，vs `BCz-BN` $1.4 \times 10^4\text{ s}^{-1}$）和 **$3.9 \times 10^4\text{ s}^{-1}$**（`CO-DABNA`，vs `t-DABNA` $2.1 \times 10^4\text{ s}^{-1}$），延迟寿命 $\tau_d$ 仍长达 **65.9 μs** 与 **31.2 μs**（`zheng-2025-co-bczbn-dabna`，`zheng-2025-co-bczbn-dabna.pdf#page=4,6`, Table 1）。
   - **多硼羰基化（$\Delta E_{\text{ST}}$ 减小 + 激活 $T_2/T_3$ 强 SOC 超通道，$k_{\text{RISC}}$ 跨入 $10^5\text{–}10^6\text{ s}^{-1}$）**：
     - **$\Delta E_{\text{ST}}$ 同步缩小**：`CO-v-DABNAMe / CO-v-DABNAPh` 77 K 稀甲苯起始边 $\Delta E_{\text{ST}}$ 从 `v-DABNAMe` 的 **26 meV 降至 14 和 15 meV**（SCS-CC2 计算从 0.037 eV 降至 0.031 和 0.034 eV）（`zheng-2026-carbonyl-v-dabna.pdf#page=4,6`, Table 1）；`COB2` 77 K 稀甲苯峰值差 $\Delta E_{\text{ST}}$ 从 `B2` 的 **0.17 eV**（`AcB2` 0.19 eV）**降至 0.10 eV**（计算从 0.20 / 0.23 eV 降至 0.06 eV）（`chen-2026-cob2.pdf#page=3,4,6`, Table 1）。
     - **高阶三重态 SOC 与动力学**：
       - 在 `CO-v-DABNAMe / CO-v-DABNAPh` 中，SCS-CC2 计算显示羰基引入局部 $n\text{–}\pi^*$ 混杂及空穴-电子空间差异，将 **$S_1\text{–}T_3$ SOC 从 `v-DABNAMe` 的 $0.134\text{ cm}^{-1}$ 大幅增至 $0.456$ 与 $0.552\text{ cm}^{-1}$**（$S_1\text{–}T_2$ 从 $0.071$ 增至 $0.098 / 0.117\text{ cm}^{-1}$，$S_1\text{–}T_1$ 为 $0.059 / 0.028\text{ cm}^{-1}$），且 $T_1\text{–}T_2$ 间距仅 0.081 / 0.072 eV 利于高三重态热布居。虽然 1 wt% PhCzBCz 膜中 $k_r$ 由 `v-DABNAMe` 的 $16.1 \times 10^7\text{ s}^{-1}$ 适度降至 **$6.7 \times 10^7$ 和 $6.1 \times 10^7\text{ s}^{-1}$**（仍保持高 $f > 0.4$ 与 98%–99% PLQY，$k_{\text{nr}}$ 大幅压低至 $1.4\times 10^6$ 与 $0.6\times 10^6\text{ s}^{-1}$），但 **$k_{\text{RISC}}$ 翻倍至 $5.2 \times 10^5$ 和 $5.8 \times 10^5\text{ s}^{-1}$**（vs `v-DABNAMe` $2.3 \times 10^5\text{ s}^{-1}$，$\tau_d = 4.5 / 4.7\ \mu\text{s}$）；在器件主体 1 wt% DMIC-TRZ 膜中，$k_{\text{RISC}}$ 更进一步达到 **$8.4 \times 10^5$ 与 $9.1 \times 10^5\text{ s}^{-1}$**（vs `v-DABNAMe` $5.6 \times 10^5\text{ s}^{-1}$）（`zheng-2026-carbonyl-v-dabna`，`zheng-2026-carbonyl-v-dabna.pdf#page=4–7`, Table 1）。
       - 在 `COB2` 中，STEOM-DLPNO-CCSD 计算表明 $S_1$（2.93 eV）与 $T_2$（2.92 eV）近简并（$\Delta E_{S_1\text{–}T_2} = 0.01\text{ eV}$），且因 $S_0 \to S_1/T_1$ 与 $S_0 \to T_2$ 在羰基上的电子密度增减相反，按 El-Sayed 规则激发出高达 **$\text{SOC}_{S_1\text{–}T_2} = 0.80\text{ cm}^{-1}$**（为 `AcB2` $0.14\text{ cm}^{-1}$ 的 5 倍以上，远高于直接 $\text{SOC}_{S_1\text{–}T_1} = 0.07\text{ cm}^{-1}$），Marcus 理论预测 $T_2 \to S_1$ 通道速率达 $2 \times 10^7\text{ s}^{-1}$（$T_1 \to S_1$ 为 $3 \times 10^4\text{ s}^{-1}$）。实测 3 wt% SF3-TRZ 薄膜中，尽管 $k_r^S = 4.0 \times 10^7\text{ s}^{-1}$，但室温延迟寿命 $\tau_d$ 剧缩至 **0.8 μs**，PLQY 达 **97%**，实测 **$k_{\text{RISC}} = 1.7 \times 10^6\text{ s}^{-1}$**（比 `AcB2` 快逾 30 倍，比 `B2` 快约 28 倍）（`chen-2026-cob2`，`chen-2026-cob2.pdf#page=4–6`, Fig. 3c）。

---

### 1.3 敏化依赖反转与直接器件滚降差异的动力学解释

1. **单硼羰基化为何高亮度滚降剧烈并必须依赖敏化层**：
   在无敏化 PhCzBCz 直接器件中（`zheng-2025-co-bczbn-dabna.pdf#page=7`, Table 2），1 wt% `CO-BCzBN` 虽因高水平偶极取向（$\Theta_\parallel = 85.5\%$）和高 $k_r$ 获得 **$\text{EQE}_{\max} = 35.1\%$**（466 nm / 23 nm），但在 100 和 1,000 $\text{cd m}^{-2}$ 下暴跌至 **18.0% 和 7.0%**（滚降约 80%）；3 wt% `CO-DABNA`（$\Theta_\parallel = 81.6\%$）直接器件 $\text{EQE}_{\max}$ 仅 **8.3%**（449 nm / 21 nm），100 $\text{cd m}^{-2}$ 跌至 **2.0%**，1,000 $\text{cd m}^{-2}$ 因过早衰退在表 2 中以“–”标示。原因在于其 $\Delta E_{\text{ST}}$ 增至 0.22 eV、$k_{\text{RISC}}$ 停留在 $(1.6\text{–}3.9) \times 10^4\text{ s}^{-1}$ 且 $\tau_d$ 长达 31.2–65.9 μs，高电流密度下三重态激子大量积聚并发生剧烈 TTA/TPA 湮灭。仅当在 PhCzBCz 中引入快 RISC 敏化剂（`CO-BCzBN` 配 35 wt% `4TCzBN`：$k_{\text{RISC}} = 7.4 \times 10^4\text{ s}^{-1}, \tau_d = 3.9\ \mu\text{s}$；`CO-DABNA` 配 15 wt% `3Cz2BN`：$k_{\text{RISC}} = 7.4 \times 10^5\text{ s}^{-1}, \tau_d = 6.2\ \mu\text{s}$）构建超荧光（HF）器件后，方能将 $\text{EQE}_{\max} / 100 / 1000\text{ cd m}^{-2}$ 挽回至 **37.9% / 35.0% / 26.7%**（`CO-BCzBN (HF)`，465 nm / 27 nm）与 **22.8% / 14.5% / 9.3%**（`CO-DABNA (HF)`，449 nm / 22 nm）（`zheng-2025-co-bczbn-dabna`，`zheng-2025-co-bczbn-dabna.pdf#page=6,7`, Table 2）。
2. **多硼羰基化为何在无敏化二元直接器件中实现高效率与极低滚降**：
   多硼羰基化通过缩小 $\Delta E_{\text{ST}}$ 并开启 $T_2/T_3$ 通道使 $k_{\text{RISC}}$ 跃升至 $10^5\text{–}10^6\text{ s}^{-1}$，有效清空三重态激子：
   - **CO-v-DABNAMe / CO-v-DABNAPh（1 wt% DMIC-TRZ 无敏化二元器件）**：结合高 $k_{\text{RISC}}$（$8.4\text{–}9.1 \times 10^5\text{ s}^{-1}$）、近 100% PLQY（99%）、高水平偶极取向（$\Theta_\parallel = 83\% / 85\%$）以及光谱红移后与双极主体 `DMIC-TRZ` 显著增强的 FRET（$\Phi_{\text{FRET}} = 67.4\% / 68.1\%$，$k_{\text{FRET}} = 6.7\text{–}6.9 \times 10^7\text{ s}^{-1}$，高于 `v-DABNAMe` 的 $61.6\%$ 与 $5.2 \times 10^7\text{ s}^{-1}$），分别在 516 nm / 26 nm 与 520 nm / 26 nm 取得 **$\text{EQE}_{\max} = 35.3\%$ 和 $36.2\%$**，在 1,000 $\text{cd m}^{-2}$ 下仍维持 **$34.1\%$ 和 $34.8\%$**，相对滚降分别低至 **3.4% 和 3.9%**（显著优于母体 `v-DABNAMe` 的 27.0% / 21.6%，滚降 20.0%）；另制寿命器件（$L_0 = 1,000\text{ cd m}^{-2}$）$\text{LT}_{50}$ 由 19 h 延至 80 和 94 h（`zheng-2026-carbonyl-v-dabna` / `carbonyl-lock-green`，`zheng-2026-carbonyl-v-dabna.pdf#page=7–9`, Table 2）。
   - **COB2（3 wt% SF3-TRZ 无敏化直接器件）**：凭借 $1.7 \times 10^6\text{ s}^{-1}$ 的超高 $k_{\text{RISC}}$ 与最优 $\text{FOM}$（$k_r^S K_{\text{eq}}$），在 532 nm / 47 nm 处取得 **$\text{EQE}_{\max} = 37.3\%$** 与 $\text{EQE}_{1000} = 27.6\%$（相对滚降 ~26%，$L_{\max} = 11,840\text{ cd m}^{-2}$），较 `B2`（11.2%/3.5%）和 `AcB2`（10.1%/2.7%）实现逾 3.3–3.7 倍的效率飞跃；另制敏化稳定性器件在 $L_0 = 1,000\text{ cd m}^{-2}$ 下测得 $\text{LT}_{95} \approx 214\text{ h}$（`chen-2026-cob2`，`chen-2026-cob2.pdf#page=7,8`, Table 2）。

---

### 1.4 波长半峰宽增大时的能量尺度（eV）带宽与溶剂致变色行为

1. **能量尺度（eV）带宽不升反降**：由于波长尺度与能量尺度满足近似换算关系 $\Delta E \propto \Delta\lambda / \lambda^2$，且羰基平面锁定抑制了低频振动，多硼羰基化伴随的大幅红移会导致波长 FWHM 看起来略微增大，但真实物理**能量尺度（eV）FWHM 反而收窄或保持更低水平**。`chen-2026-cob2` 直接对比了两类口径：`B2 → COB2` 在稀甲苯中波长 FWHM 从 31 nm 增至 35 nm（+4 nm），但**能量 FWHM 从 0.18 eV 降至 0.16 eV**；在直接器件 EL 中波长 FWHM 从 39 nm 增至 47 nm（+8 nm），而**能量 FWHM 从 0.23 eV 降至 0.19 eV**（与蓝光平面锁定体 `AcB2` 的 0.19 eV 持平）（`chen-2026-cob2.pdf#page=6,8`, Table 1 & Table 2）。（注：`zheng-2026-carbonyl-v-dabna` 正文未直接给出 eV 口径的 FWHM 实测数值，仅报道了 nm 口径）。
2. **溶剂致变色行为的分化**：多硼羰基化分子的溶剂致变色强弱取决于羰基引入的长程电荷转移（LRCT）比重：
   - **SRCT 主导、弱溶剂致变色型**：`CO-v-DABNAMe` 与 `CO-v-DABNAPh` 在多种极性溶剂（从非极性正己烷到极性二氯甲烷）中保持尖锐发射且仅表现出**微弱的极性依赖红移**（Stokes 位移仅约 8–10 nm），说明双羰基在四硼对称体系中仍主要维持短程局域共振（SRCT）特征（类似于单硼 `CO-BCzBN`/`CO-DABNA` 从正己烷到 DMF 仅轻度红移与微展宽）（`zheng-2026-carbonyl-v-dabna.pdf#page=5–6`；`zheng-2025-co-bczbn-dabna.pdf#page=5`）。
   - **LRCT 混入、显著正溶剂致变色型**：`COB2` 中因单侧强吸电子羰基打破部分局域对称并诱导温和的 LRCT 成分（$S_0 \to S_1$ 差分密度在羰基处电子密度明显增加），从非极性正己烷（481 nm）到高极性 DMF（570 nm）发射峰大幅红移 **89 nm**，呈现**显著的正溶剂致变色效应**（`chen-2026-cob2.pdf#page=5`）。

---

## 二、 硼氧核对硼氮核的谱宽分叉机理与 $<30\text{ nm}$ 深蓝窄带拓扑设计准则

### 2.1 控制变量对照与固态掺杂器件中硼氧/氧硼氮核心的谱宽及 $\Delta E_{\text{ST}} / k_{\text{RISC}}$ 分叉机理

1. **相同外围强给体、稀甲苯发射峰重合的洁净控制变量对照（BO-SAC vs BN-SAC）**：
   `yang-preprint-bo-bn-sac-core`（注意：该文献为未经同行评审的 SSRN 7070492 预印本，无 OLED 器件数据；`yang-preprint-bo-bn-sac-core.pdf#page=9–18,33`, Table 1）将完全相同的螺环吖啶（SAC）强给体分别连接在 `BO` 与 `BN` 核心上，得到极其清晰的对比：
   - **同峰位但谱宽与动力学悬殊分叉**：298 K 稀甲苯中，**`BO-SAC` 与 `BN-SAC` 发射峰恰巧同为 478 nm**，但 `BO-SAC` 的 **FWHM 达 53 nm**（为 `BN-SAC` **20 nm** 的 **2.65 倍**）；77 K 荧光/磷光起始边估算的 **$\Delta E_{\text{ST}}$ 为 0.58 eV（$S_1/T_1 = 3.53/2.95\text{ eV}$）对 0.08 eV（$2.58/2.50\text{ eV}$）**（相差 7 倍以上）。固态膜瞬态动力学（室温，空气下测得，$\Phi_{\text{PL}}$ 为积分球实测）显示：`BO-SAC` 的 $\Phi_{\text{PL}} = 58.85\%$（表 1 记 59%），$\tau_p / \tau_d = 2.87\text{ ns}$ (Table 1; 正文 p17 排版作 20.87 ns) / $2.03\ \mu\text{s}$，$k_r = 0.80 \times 10^7\text{ s}^{-1}$（正文 $7.96 \times 10^6\text{ s}^{-1}$），**推导 $k_{\text{RISC}} = 0.18 \times 10^7\text{ s}^{-1}$**（正文 $1.75 \times 10^6\text{ s}^{-1}$）；而 `BN-SAC` 的 $\Phi_{\text{PL}} = 68.47\%$（表 1 记 68%），$\tau_p / \tau_d = 2.52\text{ ns} / 1.02\ \mu\text{s}$，$k_r = 1.36 \times 10^7\text{ s}^{-1}$，**推导 $k_{\text{RISC}} = 1.96 \times 10^7\text{ s}^{-1}$**（相差逾 **10 倍**）（`yang-preprint-bo-bn-sac-core.pdf#page=16–18,33`, Table 1）。
   - **激发态物理机理（LRCT 劫持发射 vs SRCT 局域共振）**：
     - 氧原子电负性远强于氮原子、供电子能力弱，使 `BO` 核心自身 MR 激发态能级被大幅推高（`BO-SAC` 吸收峰 $\lambda_{\text{abs}} = 377\text{ nm}$，光学带隙 $E_g = 2.80\text{ eV}$；vs `BN-SAC` $\lambda_{\text{abs}} = 464\text{ nm}$，$E_g = 2.57\text{ eV}$）。光激发后，`BO-SAC` 高能级核内 MR 态无法维持为最低发射态，而是经内转换与大幅几何弛豫（Stokes 位移高达 **0.70 eV** vs `BN-SAC` 仅 **0.08 eV**）跌落至由外围扭曲 SAC 给体向缺电子 BO 核转移的**长程电荷转移（$^1\text{LRCT}$）态**（NTO 显示 $S_1$ 空穴主要在 SAC、电子在 BO 核）。
     - 该 $^1\text{LRCT}$ 态伴随剧烈溶剂化弛豫与高激发态偶极矩（Lippert–Mataga 拟合 **$\mu_e = 13.95\text{ D}$**，从正己烷 439 nm / 53 nm 到 DCM 543 nm / 88 nm 红移 **104 nm** 且展宽 35 nm），导致发射谱带大幅展宽；同时 $S_1$ 与 $T_1$ 均为同特征 LRCT 态使 $\text{SOC}_{S_1\text{–}T_1} \approx 0\text{ cm}^{-1}$（仅靠 $T_3$ 的 $0.30\text{ cm}^{-1}$），且低能极化/低温构象差异拉开 77 K 实测 $\Delta E_{\text{ST}}$ 至 0.58 eV。相反，`BN-SAC` 保持核内短程局域共振（**$^1\text{SRCT}$ 主导**，$\mu_e = 6.61\text{ D}$，接近 BN 母核 6.1 D；正己烷→DCM 仅红移 12 nm、展宽 6 nm），并拥有强 $S_1\text{–}T_2$ SOC（$0.89\text{ cm}^{-1}$）与极小 $\Delta E_{\text{ST}}$（0.08 eV），从而兼具 20 nm 窄带与高 $k_{\text{RISC}}$（`yang-preprint-bo-bn-sac-core.pdf#page=9,10,14–16`）。

2. **固态掺杂器件中氧桥分子的极化展宽与分子间堆积展宽**：
   - **极性主体溶剂化与平面聚集展宽（ODBN 对照 OBN/NBN）**：不对称 `O–B–N–B–N` 双硼分子 `ODBN` 在稀甲苯中虽呈现 429 nm / **26 nm** 极窄深蓝发射（$\Delta E_{\text{ST}} = 0.19\text{ eV}$，计算 $\text{SOC}_{S_1\text{–}T_2} = 0.78\text{ cm}^{-1}$），但掺入高极性主体 `DBFDPO`（10 wt%）制成直接 OLED 后，由于高极性主体的固态溶剂化效应以及平面分子在 10 wt% 下的浓度聚集效应，EL 红移并展宽逾两倍至 **446 nm / 54 nm**，CIE $(0.15, 0.10)$，峰值 EQE 24.15%（对照单硼 `OBN`：甲苯 425/30 nm → 器件 437/44 nm，EQE 15.7%；对称 `NBN`：甲苯 440/29 nm → 器件 452/40 nm，EQE 23.02%）（`jin-2023-odbn`，`jin-2023-odbn.pdf#page=3–5`, Table 1）。
   - **高掺量多供体氧桥分子的 CT 与堆积展宽（3TBO/5TBO、BO-o/m/pMeCz）**：
     - 氧桥三给体硼受体 `3TBO` 和 `5TBO` 在甲苯中即具有较宽 CT 带（462/39 nm 与 457/44 nm，正己烷→DCM 红移 44/36 nm），在 PPT∶30 wt% 直接器件中因高浓度极性环境展宽至 **484 nm / 47 nm**（`3TBO`）和 **484 nm / 57 nm**（`5TBO`；在 30 wt% mCBP 膜中分别为 476/47 nm 和 466/43 nm），峰值 / 1,000 $\text{cd m}^{-2}$ EQE 分别为 17.3% / 10.3% 和 26.2% / 16.7%（`meng-2022-3tbo-5tbo`，`meng-2022-3tbo-5tbo.pdf#page=4,7`, Table 1 & Table 5）。
     - 氧桥甲基咔唑位点异构体 `BO-o/m/pMeCz` 在稀甲苯中较窄（403/23 nm、399/25 nm、410/36 nm），但在 30 wt% DPEPO 极性主体高掺杂薄膜及器件中，受极性主体和聚集态**分子间电荷转移（intermolecular CT）**堆积驱动，EL 展宽至 **439/54 nm**（`BO-oMeCz`，$\text{EQE}_{\max} = 16.36\%$）、**423/45 nm**（`BO-mMeCz`，16.03%）与 **435/45 nm**（`BO-pMeCz`，31.75%，CIE (0.170, 0.088)；其分子间 D–A 堆积将 $\Delta E_{\text{ST}}$ 降至 0.15 eV、$k_{\text{RISC}}$ 提至 $6.7 \times 10^5\text{ s}^{-1}$）（`liu-2025-bo-mecz-packing`，`liu-2025-bo-mecz-packing.pdf#page=7,10,11`, Table 1 & Table 2）。

---

### 2.2 引入氧桥或羰基的同时将深蓝 EL $\text{FWHM} < 30\text{ nm}$ 的分子拓扑准则与代表性策略

**核心分子拓扑设计准则**：
1. **消除自由扭转外围强给体诱导的 LRCT 发射态**：不得将独立扭转的强给体直接挂在强缺电子 `BO` 或 `B=O` 核心上形成长程 D–A 转移态，必须通过**共价稠环并环锁定**或**全 MR 亚单元双桥连协同共振**，迫使前线轨道维持在短程局域共振（SRCT）框架内，压低 $\mu_e$ 与溶剂化/极性主体展宽；
2. **利用羰基/氧桥提升 SOC、偶极取向并抑制聚集**：通过把羰基直接嵌入刚性共轭稠环或将辅助氧桥 MR 单元（如 BOCz）与主核协同共价桥连，利用 $n\text{–}\pi^*$ 杂化或跨亚单元多三重态（$T_2/T_3$）在不大度牺牲带隙与 FWHM 的前提下提升 $\text{SOC}$ 与 $k_{\text{RISC}}$，同时保持高水平偶极取向（$\Theta_\parallel$）与刚性空间构型以抑制浓膜 $\pi\text{–BO}$ 堆积展宽。

以下列举满足深蓝 EL $\text{FWHM} < 30\text{ nm}$（实测 21–29 nm）且兼具高效率的三类（至少两类）代表性分子拓扑策略：

1. **策略一：区域选择性后期酰化并环策略（羰基共价锁死芳环，抑制扭转弛豫与 LRCT）**
   - **代表体系**：`p-tBu-DABNA-CO-TBP`（`matsumuro-2026-acylation`，`matsumuro-2026-acylation.pdf#page=4–7`, Fig. 7 & Fig. 8）。
   - **拓扑机制**：在 `p-tBu-DABNA` 氮对位做无路易斯酸催化后期酰化并经分子内交叉偶联关环为羰基稠合结构，后续接枝芳基取代（`TBP`）微调色度。羰基锁死共轭骨架、避免形成独立扭转给体引起的 LRCT，将计算 $\text{SOC}_{S_1\text{–}T_1}$ 从母体 `p-tBu-DABNA` 的 $0.046\text{ cm}^{-1}$ 放大近十倍至 $0.367\text{ cm}^{-1}$（`p-tBu-DABNA-CO`）与 **$0.434\text{ cm}^{-1}$**（`p-tBu-DABNA-CO-TBP`）。
   - **定量光物理与器件数据**：1 wt% PhCzBCz 膜中维持 $\lambda_{\text{PL}} = 454\text{ nm}$、$\text{FWHM} = 22\text{ nm}$，$\Phi_{\text{PL}} = 0.917$，$\Delta E_{\text{ST}} = 0.235\text{ eV}$，$\tau_d = 37.6\ \mu\text{s}$，$k_{\text{RISC}} = 3.08 \times 10^4\text{ s}^{-1}$。在以 `PPF` 为主体、`m4TCzPhBN` 为敏化剂的超荧光（HF）器件中，实现 **$\lambda_{\text{EL}} = 451\text{ nm}$、$\text{FWHM} = 29\text{ nm}$（$<30\text{ nm}$）**、CIE $(0.144, 0.083)$，峰值 / 100 / 1,000 $\text{cd m}^{-2}$ EQE 达 **27.9% / 19.6% / 11.6%**（CE/PE 最高达 22.1 cd A⁻¹ / 24.2 lm W⁻¹）。

2. **策略二：桥连协同共振工程（Bridged Resonance Co-engineering，将 BNA/BNCz 主核与氧桥 MR 单元 BOCz 双桥连融合）**
   - **代表体系**：`BNA-BOCz`（深蓝）与 `BNCz-BOCz`（纯蓝）（`he-2026-bridged-bocz`，`he-2026-bridged-bocz.pdf#page=3–8`, Table 2）。
   - **拓扑机制**：放弃“孤立扭曲给体 + BO 核”模式，改用两个刚性 MR 亚单元（主发光核心 `BNA` 或 `BNCz` 与氧桥辅助 MR 单元 `BOCz`）通过桥连氮原子实现双向 $\pi$ 共轭协同共振。该拓扑将电子-空穴约束在融合的刚性局域 SRCT 框架内（稀甲苯 `BNA-BOCz` 449 nm / 18 nm、`BNCz-BOCz` 473 nm / 21 nm，甚至比母核 `DABNA-1` 462/33 nm 与 `CzBN` 475/25 nm 更蓝更窄），同时引入跨亚单元杂化的高三重态（`BNA-BOCz` $\text{SOC}_{S_1\text{–}T_3} = 0.340\text{ cm}^{-1}$、`BNCz-BOCz` $\text{SOC}_{S_1\text{–}T_2} = 0.173\text{ cm}^{-1}$），使 $k_{\text{RISC}}$ 达 **$1.7 \times 10^5\text{ s}^{-1}$**（`BNA-BOCz`）与 **$0.5 \times 10^5\text{ s}^{-1}$**（`BNCz-BOCz`）（超 `DABNA-1` $9.9\times 10^3\text{ s}^{-1}$ 一个数量级以上），薄膜 PLQY 达 **98.4% 与 99.7%**，且平面伸展结构赋予超高水平偶极取向 **$\Theta_\parallel = 94\%$ 与 $98\%$**。
   - **定量器件数据**：
     - **无敏化直接器件（双极主体 `SiTrzCz2`）**：5.0 wt% `BNA-BOCz` 实现 **$\lambda_{\text{EL}} = 455\text{ nm}$、$\text{FWHM} = 23\text{ nm}$（$<30\text{ nm}$）**、CIE $(0.15, 0.08)$、**$\text{EQE}_{\max} = 36.9\%$**（蓝光指数 $\text{BI} = 368$，$L_{\max} = 20,560\text{ cd m}^{-2}$）；3.0 wt% `BNCz-BOCz` 实现 $\lambda_{\text{EL}} = 478\text{ nm}$、**$\text{FWHM} = 23\text{ nm}$**、CIE $(0.11, 0.21)$、**$\text{EQE}_{\max} = 40.2\%$**（$L_{\max} = 45,910\text{ cd m}^{-2}$）。
     - **超荧光器件（`PPF` + 25 wt% `BO5TCz` 或 `mMDBA-DI` + 1 wt% 客体）**：`BNA-BOCz (HF)` 保持 **$\lambda_{\text{EL}} = 454\text{ nm}$、$\text{FWHM} = 27\text{ nm}$（$<30\text{ nm}$）**、CIE $(0.14, 0.08)$，**$\text{EQE}_{\max}$ 升至 40.7%**（100 / 1,000 $\text{cd m}^{-2}$ 保持 30.8% / 22.7%，$\text{BI} = 375$）；`BNCz-BOCz (HF)` 为 482 nm / **27 nm**、**$\text{EQE}_{\max} = 42.6\%$**（100 / 1,000 $\text{cd m}^{-2}$ 为 36.2% / 25.0%）。

3. **策略三（补充验证）：单硼氮对位直接羰基锁定 + 超荧光敏化策略**
   - **代表体系**：`CO-DABNA` 与 `CO-BCzBN`（`zheng-2025-co-bczbn-dabna`，`zheng-2025-co-bczbn-dabna.pdf#page=6,7`, Table 1 & Table 2）。
   - **定量数据**：将羰基直接并入 `t-DABNA` 与 `BCz-BN` 氮对位锁死外围苯环、维持线性 $\text{N–}\pi\text{–C=O}$ 局域共振。在 `PhCzBCz` 中，直接器件 EL 分别处于 **449 nm / 21 nm**（`CO-DABNA`，$\text{EQE}_{\max} = 8.3\%$，CIE (0.144, 0.064)）与 **466 nm / 23 nm**（`CO-BCzBN`，$\text{EQE}_{\max} = 35.1\%$，CIE (0.125, 0.105)）；结合快 RISC 敏化剂（`3Cz2BN` / `4TCzBN`）构建超荧光器件后，在保持 **$\text{FWHM} = 22\text{ nm}$**（`CO-DABNA (HF)`，449 nm，$\text{EQE}_{\max}/1000 = 22.8\%/9.3\%$）与 **$\text{FWHM} = 27\text{ nm}$**（`CO-BCzBN (HF)`，465 nm，$\text{EQE}_{\max}/1000 = 37.9\%/26.7\%$）的同时实现了高亮度效率的维持。