# 多重共振（MR-TADF）体系中重原子效应的激发态动力学、成环化学稳定性与跨场景反向筛选研究

---

## 一、微观 $k_{\mathrm{RISC}}$ 跃升与宏观延迟寿命/荧光产率的背离

### 1.1 同主体配对体系的定量背离对照

在多重共振分子中引入重原子（Se、Cl、Br）主要通过增强自旋–轨道耦合（SOC）而非显著改变前线轨道空间分离度起作用，因此在多个同主体配对体系中观察到**单–三重态能隙 $\Delta E_{\mathrm{ST}}$ 基本保持不变、表观反向系间窜越速率 $k_{\mathrm{RISC}}$ 跃升十余倍至近百倍，但宏观有效延迟荧光寿命 $\tau_{\mathrm{DF}}$ 仅缩短 2–4 倍**的显著背离；引入溴原子时更会出现 $\tau_{\mathrm{DF}}$ 缩短但单分子总 $\Phi_{\mathrm{PL}}$ 停滞、直接电致发光（EL）效率与最大亮度崩塌的现象：

| 同篇配对体系（轻 $\to$ 重/异构） | 光物理测量介质与浓度 | $\Delta E_{\mathrm{ST}}$ (eV) | $k_{\mathrm{RISC}}$ 跃升 ($\mathrm{s}^{-1}$) | $\tau_{\mathrm{DF}}$ 缩短 ($\mu\mathrm{s}$) | $\Phi_{\mathrm{PF}} \to \Phi_{\mathrm{DF}} / \Phi_{\mathrm{PL}}$ (%) | $k_r^S$ ($\mathrm{s}^{-1}$) 与 $k_{\mathrm{ISC}}$ ($\mathrm{s}^{-1}$) 变化 | 器件效率与口径边界 | 核查出处（Wiki slug + PDF 页码/表号） |
|---|---|---|---|---|---|---|---|---|
| **DBTBN $\to$ DBSeBN**（S $\to$ Se） | `3 wt% p-PhBCzPh` 同主体膜（$T_1 = 3.48\ \mathrm{eV}$） | $0.13 \to 0.13$ | $1.3 \times 10^5 \to 1.11 \times 10^7$（**85.38 倍**） | $20.8 \to 8.4$（**2.48 倍**） | $\Phi_{\mathrm{PF}}: 33 \to 1$<br>$\Phi_{\mathrm{DF}}: 61 \to 89$<br>$\Phi_{\mathrm{PL}}: 94 \to 90$ | $k_r^S: 9.4\times 10^7 \to 1.3\times 10^7$<br>$k_{\mathrm{ISC}}: 1.9\times 10^8 \to 1.34\times 10^9$（**7.05 倍**） | `3 wt%` 直接器件 $\mathrm{EQE}_{\max}: 31.6\% \to 31.3\%$；$1,000\ \mathrm{cd\ m^{-2}}$ 保留率 $48.7\% \to 74.4\%$（$15.4\% \to 23.3\%$） | Wiki `chen-2025-dbsebn`、`risc-residence-bottleneck`；`chen-2025-dbsebn.pdf#page=4` Table 1、`#page=6` Table 2 |
| **mPXSe-BN $\to$ pPXSe-BN**（间位 $\to$ 对位 Se） | `3 wt% pPhBCzPh` 单主体膜 | —（文中以 Arrhenius $E_a^{\mathrm{RISC}}$ 计：$134 \to 151\ \mathrm{meV}$） | $3.70 \times 10^4 \to 5.62 \times 10^5$（**15.19 倍**） | $30.5 \to 10.0$（**3.05 倍**） | $\Phi_{\mathrm{PF}}: 77 \to 17$<br>$\Phi_{\mathrm{DF}}: 20 \to 78$<br>$\Phi_{\mathrm{PL}}: 97 \to 95$ | $k_r^S: 1.11\times 10^8 \to 6.19\times 10^7$<br>$k_{\mathrm{ISC}}: 3.33\times 10^7 \to 3.09\times 10^8$（**9.28 倍**） | **口径边界**：器件改用二元混合主体 `pPhBCzPh:PO-T2T (1:1)`（`3 wt%`），$\mathrm{EQE}_{\max}: 33.1\% \to 31.7\%$，$10,000\ \mathrm{cd\ m^{-2}}$ 保留率 $40.8\% \to 59.3\%$ | Wiki `chen-2024-pxse-bn`、`risc-residence-bottleneck`；`chen-2024-pxse-bn.pdf#page=5` Table 1、`#page=7` |
| **DSBN $\to$ DSeBN**（S $\to$ Se） | `2 wt% mCP` 薄膜（$\Delta E_{\mathrm{ST}}$ 取 77 K 甲苯起峰） | $0.10 \to 0.09$ | $1.03 \times 10^6 \to 1.98 \times 10^6$（**1.92 倍**） | $1.36 \to 0.52$（**2.62 倍**） | $\Phi_{\mathrm{DF}}: 74 \to 84$<br>$\Phi_{\mathrm{PL}}: 93 \to 95$ | $k_r^S: 1.19\times 10^8 \to 1.49\times 10^8$<br>$k_{\mathrm{ISC}}: 4.18\times 10^8 \to 1.13\times 10^9$（**2.70 倍**） | **口径边界**：器件为 `mCBP / 10 wt% TDBA-Ac / 3 wt%` 超荧光敏化，并非同主体直接发光（$1,000\ \mathrm{cd\ m^{-2}}$ 保留率 $53.9\% \to 70.9\%$） | Wiki `jin-2024-dsebn`、`risc-residence-bottleneck`；`jin-2024-dsebn.pdf#page=3` Table 1、`#page=7` |
| **MR $\to$ Cl-MR $\to$ Br-MR**（H $\to$ Cl $\to$ Br） | `10 wt% DPEPO` 薄膜（$T_1 = 3.0\ \mathrm{eV}$） | 膜均 $0.13$（甲苯均 $0.14$） | $2.8 \times 10^4 \to 9.8 \times 10^4 \to 5.9 \times 10^5$（**21.1 倍**） | $39 \to 17 \to 9.9$（**3.94 倍**） | $\Phi_{\mathrm{PF}}: 70 \to 51 \to 13$<br>$\Phi_{\mathrm{DF}}: 5 \to 34 \to 63$<br>$\Phi_{\mathrm{PL}}: 75 \to 85 \to 76$ | $k_r^S: 1.5\times 10^8 \to 1.2\times 10^8 \to 1.3\times 10^8$<br>$k_{\mathrm{IC}}: 5.0\times 10^7 \to 2.2\times 10^7 \to 4.1\times 10^7$<br>$k_{\mathrm{ISC}}: 1.6\times 10^7 \to 9.8\times 10^7 \to 8.3\times 10^8$（**51.9 倍**） | 同构直接 OLED（Br 组掺量因过暗提至 `20 wt%`）：$\mathrm{EQE}_{\max}: 16\% \to 17\% \to 4.2\%$；$L_{\max}: 732 \to 209 \to 10.3\ \mathrm{cd\ m^{-2}}$ | Wiki `lee-2022-halogen-mr`、`halogen-mr-upconversion-vs-oled`；`lee-2022-halogen-mr.pdf#page=4` Table 2–3、`#page=6` Table 4 |

---

### 1.2 激发态循环动力学、逃逸概率及溴取代双重崩塌的定量解释

1. **$S_1 \leftrightarrow T_1$ 循环逃逸概率与宏观衰减率抵消模型**：
   仅考虑一组单重态 $S_1$ 与三重态 $T_1$ 且 $S_1$ 快速达到准稳态时，重原子引起的强 SOC **双向放大自旋翻转速率**——不仅推高 $k_{\mathrm{RISC}}$，也同步放大正向系间窜越速率 $k_{\mathrm{ISC}}$（例如 DBTBN $\to$ DBSeBN 中 $k_{\mathrm{ISC}}$ 暴涨至 $1.34 \times 10^9\ \mathrm{s}^{-1}$，$\tau_{\mathrm{PF}}$ 由 $3.5\ \mathrm{ns}$ 缩至 $0.7\ \mathrm{ns}$；MR $\to$ Br-MR 中 $k_{\mathrm{ISC}}$ 暴涨 51.9 倍至 $8.3 \times 10^8\ \mathrm{s}^{-1}$，$\tau_{\mathrm{PF}}$ 由 $4.6\ \mathrm{ns}$ 缩至 $1.0\ \mathrm{ns}$）。因此，激子跨过一次 $T_1 \to S_1$ 并不等同于离开循环；回到 $S_1$ 后真正“逃离”自旋循环的概率为（Wiki `risc-residence-bottleneck`）：
   $$p_{\mathrm{escape}} \approx \frac{k_r^S + k_{\mathrm{nr}}^S}{k_r^S + k_{\mathrm{nr}}^S + k_{\mathrm{ISC}}}$$
   （其中将 $S_1$ 非辐射通道 $k_{\mathrm{nr}}^S$ 一并计入离开循环，因而“逃逸快”不自动等同于“发光好”，真正辐射逃逸概率为瞬时发光分支比 $\Phi_r^S = \frac{k_r^S}{k_r^S + k_{\mathrm{IC}} + k_{\mathrm{ISC}}}$）。对应的宏观三重态有效衰减率为：
   $$k_{\mathrm{eff}}^T \approx k_{\mathrm{loss},T} + k_{\mathrm{RISC}} \cdot p_{\mathrm{escape}}, \qquad \tau_{\mathrm{DF}} \approx \frac{1}{k_{\mathrm{eff}}^T}$$
   在 DBTBN $\to$ DBSeBN 中，$\Phi_{\mathrm{PF}}$ 由 $33\%$ 骤降至 $1\%$，且 $k_r^S$ 由 $9.4 \times 10^7$ 降至 $1.3 \times 10^7\ \mathrm{s}^{-1}$；回流分支比 $\Phi_{\mathrm{ISC}} \approx \frac{k_{\mathrm{ISC}}}{k_r^S + k_{\mathrm{IC}} + k_{\mathrm{ISC}}}$ 迫近 $99\%$，使得单次 RISC 后的绝大部分激子再次被快速 ISC 抓回 $T_1$，从而将微观 $k_{\mathrm{RISC}}$ 的 85.4 倍跃升在宏观驻留尺度上抵消为 $\tau_{\mathrm{DF}}$ 仅缩短 2.48 倍（`chen-2025-dbsebn.pdf#page=4`；Wiki `risc-residence-bottleneck`）。

2. **溴取代（Br-MR）为何出现“$\tau_{\mathrm{DF}}$ 缩短但 $\Phi_{\mathrm{PL}}$ 停滞、EL 效率与 $L_{\max}$ 严重崩塌”**：
   - **单分子 $\Phi_{\mathrm{PL}}$ 停滞的动力学分支分解**：在 `MR → Cl-MR → Br-MR`（`10 wt% DPEPO`）中，$k_r^S$ 几乎恒定（$1.5 \to 1.2 \to 1.3 \times 10^8\ \mathrm{s}^{-1}$），但 $k_{\mathrm{ISC}}$ 从 $1.6 \times 10^7 \to 9.8 \times 10^7 \to 8.3 \times 10^8\ \mathrm{s}^{-1}$，导致单重态竞争分支发生剧变（`lee-2022-halogen-mr.pdf#page=4` Table 3、#page=5）：$\Phi_r^S$ 由 $70\% \to 51\% \to 13\%$，$\Phi_{\mathrm{IC}}$ 由 $23\% \to 9\% \to 4\%$，而 $\Phi_{\mathrm{ISC}}$ 由 $7\% \to 40\% \to 83\%$。按该文假设 $\Phi_{\mathrm{RISC}} \approx 1$ 计算，从 $T_1$ 经 RISC 返回 $S_1$ 后的去向分支比（即 $\Phi_r^S \Phi_{\mathrm{ISC}}$、$\Phi_{\mathrm{IC}} \Phi_{\mathrm{ISC}}$ 与 $\Phi_{\mathrm{ISC}} \Phi_{\mathrm{ISC}}$）依次为：
     - **Cl-MR**：辐射 $20\%$、内转换 $3.6\%$、重返 $T_1$ 占 $16\%$；因 $k_{\mathrm{IC}}$ 同时下降至 $2.2 \times 10^7\ \mathrm{s}^{-1}$ 且循环回流适度，总 $\Phi_{\mathrm{PL}}$ 得以从 $75\%$ 升至 $85\%$。
     - **Br-MR**：辐射仅 $11\%$、内转换占 $3.4\%$、高达 **$69\%$**（比 MR 的 $0.55\%$ 放大 **125 倍**）直接被超快 ISC 抓回 $T_1$！激发态被迫在 $S_1 \leftrightarrow T_1$ 间高频空转循环，每轮循环都持续经受 $k_{\mathrm{IC}}$（$4.1 \times 10^7\ \mathrm{s}^{-1}$）的非辐射消耗，故即便 $\tau_{\mathrm{DF}}$ 从 $39$ 缩至 $9.9\ \mu\mathrm{s}$、$\Phi_{\mathrm{DF}}$ 升至 $63\%$，总 $\Phi_{\mathrm{PL}}$ 仍停滞于 **$76\%$**（`lee-2022-halogen-mr.pdf#page=4-5`）。
   - **直接 OLED 效率与最大亮度崩塌的化学键断裂机制**：同构直接器件中，Br-MR（`20 wt%`）的 $\mathrm{EQE}_{\max}$ 跌至 $4.2\%$、$L_{\max}$ 仅 $10.3\ \mathrm{cd\ m^{-2}}$（$V_{\mathrm{on}} = 5.0\ \mathrm{V}$；且原文 Table 4 统一标“100 cd m⁻² 测 EL 峰”已超出 Br-MR 的 $L_{\max}$，属原表排印异常，Wiki `halogen-mr-upconversion-vs-oled`、`lee-2022-halogen-mr.pdf#page=6` Table 4）。均裂键解离能（BDE）计算表明（`lee-2022-halogen-mr.pdf#page=5-6`）：MR 的 $\mathrm{C-H}$ 键为 $4.82\text{–}4.83\ \mathrm{eV}$，Cl-MR 的 $\mathrm{C-Cl}$ 键为 $3.93\text{–}3.97\ \mathrm{eV}$，而 Br-MR 的 $\mathrm{C-Br}$ 键仅 **$3.07\text{–}3.13\ \mathrm{eV}$**，与自身的 $S_1$ 激发态能量（$2.79\ \mathrm{eV}$ 溶液 / $2.71\ \mathrm{eV}$ 膜）接近；一旦外加电压 $\ge 5\ \mathrm{V}$，累积的高能激子与电激发过程直接诱发 $\mathrm{C-Br}$ 键断裂，使像素迅速失去发光能力。该机制在对环芳烷桥穿空间溴化预印本中亦得到印证：拟间位/拟邻位溴取代虽将 $k_{\mathrm{RISC}}$ 从 $2.8 \times 10^4$ 提至 $4.1 \times 10^4 / 5.3 \times 10^4\ \mathrm{s}^{-1}$，但 OLED 峰值 EQE 反降且滚降未改善，归因于电驱动下 $\mathrm{C-Br}$ 弱键稳定性风险（Wiki `paracyclophane-dikta-bromine-risc`、`xu-preprint-pcp-bromine.pdf#page=1`）。

---

### 1.3 参数代数依赖（可辨识性）陷阱

在用表观反推速率检验“循环抵消模型”时，必须警惕**循环论证的代数重言式陷阱**（Wiki `risc-residence-bottleneck`、`concentration-rate-paradox`）：
- 文献中通常不直接独立测量 $k_{\mathrm{RISC}}$，而是利用瞬态 PL 与量子产率四项可观测量（$\tau_{\mathrm{PF}}, \tau_{\mathrm{DF}}, \Phi_{\mathrm{PF}}, \Phi_{\mathrm{DF}}$），在假设 $k_{\mathrm{nr}}^T \ll k_{\mathrm{RISC}}$（即 $\Phi_{\mathrm{RISC}} \approx 1$）及/或忽略 $k_{\mathrm{IC}}$ 的稳态近似下反推速率常数。例如 `song-2024-icz-bncz-rolloff.pdf#page=5` Table 1 脚注 j 明确采用：
  $$k_{\mathrm{RISC}} = \frac{\Phi_d}{(1 - \Phi_p)\,\tau_d\,\Phi_p}$$
  （`gou-bnczbr-upconversion-thesis.pdf#page=54` 式 (3-2)–(3-3) 亦给出等价的 $k_{\mathrm{ISC}} = k_p(1 - \Phi_p)$、$k_{\mathrm{RISC}} = \frac{k_p k_d}{k_{\mathrm{ISC}}}\frac{\Phi_d}{\Phi_p}$，其中 $k_p = 1/\tau_p$、$k_d = 1/\tau_d$）。
- **可辨识性陷阱所在**：由上式直接移项可得恒等式：
  $$k_{\mathrm{RISC}} \cdot \Phi_p \equiv \frac{\Phi_d}{1 - \Phi_p} \cdot k_d$$
  当 $\Phi_{\mathrm{PL}} \approx 1$（即 $\Phi_d \approx 1 - \Phi_p$）时，上式更直接退化为 $k_{\mathrm{RISC}} \cdot \Phi_p \equiv k_d = 1/\tau_{\mathrm{DF}}$。这意味着，若将这类反推公式算出的表列 $k_{\mathrm{RISC}}$ 与 $\Phi_{\mathrm{PF}}$ 相乘再去解释或“预测”实测 $\tau_{\mathrm{DF}}$，只是在**代数上还原当初用来计算 $k_{\mathrm{RISC}}$ 的定义式本身**，绝不能作为“循环抵消机理已被独立实验证实”的证据。要打破该参数共线性，必须结合**变温 TRPL 与经过绝对种群标定的瞬态吸收（TA）**独立约束 $S_1 / T_1$ 布居交换并报告拟合置信区间与参数相关性（Wiki `risc-residence-bottleneck`、`limburg-2024-tadf-stern-volmer`）。

---

## 二、含硒直接发光 OLED 的成环拓扑与运行寿命分化

### 2.1 三类含硒成环拓扑的直接器件性能与 $\mathrm{LT}_{50}$ 悬殊分化

围绕深圳大学同一研究组在相同主体（`DMIC-TRZ`）及相近载流子传输/阻挡层架构（`TAPC/TCTA/mCBP` 与 `POT2T/ANT-BIZ`）下的直接发光绿光 OLED 平行数据，硒原子以不同成环拓扑接入多重共振骨架时，**高亮度效率保持率普遍显著优于无重原子对照，但色纯度（FWHM）与实测运行寿命 $\mathrm{LT}_{50}$（初始亮度 $L_0 = 1,000\ \mathrm{cd\ m^{-2}}$）出现跨越近三个数量级的悬殊分化**：

| 成环拓扑类别 | 代表分子 | 掺杂浓度 / 主体（直接器件） | $k_{\mathrm{RISC}}$ ($\mathrm{s}^{-1}$) / $\tau_{\mathrm{DF}}$ ($\mu\mathrm{s}$) | EL 峰位 / FWHM (nm) | $\mathrm{EQE}_{\max}$ / $\mathrm{EQE}_{1000}$ / $\mathrm{EQE}_{10000}$ (%) | 实测 $\mathrm{LT}_{50}$ @ $L_0 = 1,000\ \mathrm{cd\ m^{-2}}$ | 核查出处（Wiki slug + PDF 页码/表号） |
|---|---|---|---|---|---|---|---|
| **母核内嵌折叠六元吩硒嗪环（PSeZ）** | **BNSSe**（S–Se）<br>**BNSeSe**（Se–Se） | `1 wt%` in `DMIC-TRZ` | BNSSe: $6.0\times 10^5$ / —<br>BNSeSe: $2.0\times 10^6$ / $1.0$ | BNSSe: 515 / 50<br>BNSeSe: 512 / 48 | BNSSe: 35.7 / 32.0 / 18.9<br>BNSeSe: 36.8 / 34.0 / 21.9 | BNSSe: **4.8 h**<br>BNSeSe: **4.1 h**<br>（同组对照 `2PTZBN` 5.6 h、`2PXZBN` 158 h） | Wiki `hu-2022-bnsese-preprint`、`liu-2026-dbse-bn`；`hu-2022-bnsese-preprint.pdf#page=4-5` Table 2、`liu-2026-dbse-bn.pdf#page=5` |
| **外围六元含硒酮环（STO）** | **BN-STO**（Se 酮） | `5 wt%` in `DMIC-TRZ` | $1.2\times 10^5$ / $25.3$<br>（氧对照 `BN-XTO`: $3.0\times 10^4$ / $57.1$） | 517 / 34<br>CIE (0.19, 0.70) | BN-STO: 40.1 / 28.1 / —<br>（`BN-XTO`: 37.3 / 18.6 / —） | BN-STO: **35 h**<br>（同条件氧对照 `BN-XTO`: **354 h**） | Wiki `hu-2023-bnsto`、`selenium-peripheral-bridge-selenophene`；`hu-2023-bnsto.pdf#page=4-5` Table 1–2、`liu-2026-dbse-bn.pdf#page=5` |
| **稠合平面五元二苯并硒吩环（DBSe）** | **DBSe-BN** | `3 wt%` in `DMIC-TRZ` | $2.5\times 10^6$ / $14.3$ | 517 / 24<br>CIE (0.18, 0.73) | 38.8 / 33.7 / 25.5<br>（$\mathrm{EQE}_{100} = 37.4\%$） | **1,341 h**<br>（同条件实测 $\mathrm{LT}_{90} = 84\ \mathrm{h}$） | Wiki `liu-2026-dbse-bn`；`liu-2026-dbse-bn.pdf#page=5,7` Table 1–2、`#page=6` Fig. 4 |

- 补充高掺敏化界限：在同体系下改用敏化结构时，`BNSeSe` 敏化黄光 `BN3` 虽将 $\mathrm{EQE}_{\max}$ 推至 $40.5\%$（$10,000\ \mathrm{cd\ m^{-2}}$ 仍保持 $23.3\%$），但 $1,000\ \mathrm{cd\ m^{-2}}$ 实测 $\mathrm{LT}_{50}$ 也仅 **$51\ \mathrm{h}$**（`hu-2022-bnsese-preprint.pdf#page=5`）；而 `DBSe-BN : Ir(ppy)3 : DMIC-TRZ = 3:7:90` 三元器件在初始 $5,000\ \mathrm{cd\ m^{-2}}$ 下实测 $\mathrm{LT}_{90} = 17\ \mathrm{h}$、$\mathrm{LT}_{50} = 318\ \mathrm{h}$，按加速因子 $n = 1.75$ 外推至 $1,000\ \mathrm{cd\ m^{-2}}$ 达 $\mathrm{LT}_{90} = 291\ \mathrm{h}$、$\mathrm{LT}_{50} = 5,310\ \mathrm{h}$（`liu-2026-dbse-bn.pdf#page=7` Table 2）。

---

### 2.2 芳香性、$\mathrm{C-Se}$ 键解离能与成环张力/刚性的定量物理解释

`liu-2026-dbse-bn.pdf#page=2-4`（Fig. 1）从电子结构与几何力学两方面定量揭示了上述跨越 300 余倍的寿命分化根源：

1. **基态芳香性（NICS(0)，B3LYP/6-31G\*）决定 $\mathrm{C-Se}$ 键解离能（BDE）**：
   - 含硒六元杂环呈现**非芳香性**特征：折叠吩硒嗪 `PSeZ` 的 $\mathrm{NICS}(0) = -0.06$，硼硒六元环 `BSe` 为 $+0.38$，外围硒杂蒽酮 `STO` 为 $+1.19$。因此其 $\mathrm{C-Se}$ 键十分脆弱，基态 BDE 依次仅为：**`PSeZ` $126.4\ \mathrm{kJ\ mol^{-1}}$**（约 $1.31\ \mathrm{eV}$）、**`STO` $166.9\ \mathrm{kJ\ mol^{-1}}$**（约 $1.73\ \mathrm{eV}$）、**`BSe` $169.1\ \mathrm{kJ\ mol^{-1}}$**（约 $1.75\ \mathrm{eV}$）。三者均明显低于绿光单激子能量（$\sim 2.4\ \mathrm{eV} \approx 230\ \mathrm{kJ\ mol^{-1}}$），在电驱动、自由基极化子或高能激子湮灭态下极易发生不可逆的 $\mathrm{C-Se}$ 键断裂，解释了为何 `BNSeSe` 与 `BN-STO` 虽有优异滚降（$10^5\text{–}10^6\ \mathrm{s}^{-1}$ 级 $k_{\mathrm{RISC}}$）却寿命短折，且 `BN-STO` 相比氧对照 `BN-XTO`（354 h）寿命暴跌逾 10 倍。
   - 相反，五元**二苯并硒吩 `DBSe`** 构建了符合 Clar 规则的**芳香六隅体（aromatic sextet）**，$\mathrm{NICS}(0)$ 达 **$-6.87$**，强芳香稳定化使 $\mathrm{C-Se}$ 键 BDE 跃升至 **$277.9\ \mathrm{kJ\ mol^{-1}}$**（约 $2.88\ \mathrm{eV}$），比 `PSeZ` 高逾 2.2 倍，并超过单重/三重态绿光激子能量。

2. **成环张力、平面刚性与振动重组能分化**：
   - 大原子半径 Se 嵌入六元环会诱发明显的折叠蝴蝶型扭曲与激发态几何弛豫；而将其纳入五元 `DBSe` 环时，DBSe-BN 单晶结构中五元环内角和实测为 **$540^\circ$**，与理想平面五元环完全一致，有效释放环张力并保持高度平面刚性（`liu-2026-dbse-bn.pdf#page=2`）。
   - 定量振动耦合对比（`liu-2026-dbse-bn.pdf#page=3-4` Fig. 1d–e）：DBSe-BN 的 $S_1 \to S_0$ 总 Huang–Rhys 因子 $S = 4.50$、总重组能 $\lambda = 1,316\ \mathrm{cm}^{-1}$，显著低于 BNSeSe（$S = 7.79, \lambda = 2,908\ \mathrm{cm}^{-1}$）和 BN-STO（$S = 35.39, \lambda = 2,297\ \mathrm{cm}^{-1}$）。更小的构象形变不仅将 EL 半峰宽由 $48\ \mathrm{nm}$ / $34\ \mathrm{nm}$ 收窄至 $24\ \mathrm{nm}$（溶液 21 nm），也抑制了非辐射失活与沿弱键坐标解离的动力学通道。同时，$k_{\mathrm{RISC}} = 2.5 \times 10^6\ \mathrm{s}^{-1}$（依托邻近 $T_2$ 自旋–振动通道，$\langle S_1|\hat{H}_{\mathrm{SOC}}|T_2\rangle = 0.28\ \mathrm{cm}^{-1}$）缩短了三重态驻留，从动力学上减少了形成高能解离态的湮灭概率。

---

### 2.3 跨论文比较 OLED 运行寿命的器件条件边界

跨文献并列评估 $\mathrm{LT}_{50}$ 等器件寿命时，必须逐项对齐以下边界条件（Wiki `oled-stability`、`blue-charge-lifetime-review`、`liu-2026-dbse-bn`）：
1. **衰减终点不可混读**：$\mathrm{LT}_{95}$、$\mathrm{LT}_{90}$、$\mathrm{LT}_{80}$ 与 $\mathrm{LT}_{50}$ 分别对应衰减至初始亮度的 $95\%$、$90\%$、$80\%$ 和 $50\%$（如 DBSe-BN 直接器件 $\mathrm{LT}_{90} = 84\ \mathrm{h}$ vs $\mathrm{LT}_{50} = 1,341\ \mathrm{h}$），不能用不同终点直接折算材料寿命倍数。
2. **初始亮度与实测 vs 外推口径**：同为实测 $L_0 = 1,000\ \mathrm{cd\ m^{-2}}$ 才具直接可比性；若在更高亮度（如 $5,000\ \mathrm{cd\ m^{-2}}$）或固定电流（如 $10\ \mathrm{mA\ cm^{-2}}$）下测得后按 $L_0^n \cdot \mathrm{LT}$ 外推（如 DBSe-BN 三元器件在 $5,000\ \mathrm{cd\ m^{-2}}$ 实测 $\mathrm{LT}_{50} = 318\ \mathrm{h}$，**假设加速因子 $n = 1.75$** 外推至 $1,000\ \mathrm{cd\ m^{-2}}$ 得 $5,310\ \mathrm{h}$），结果对未独立实测的指数 $n$（各文献取 1.7–1.8 不等）与衰减曲线拟合段极其敏感，必须明确标注“实测”抑或“外推及 $n$ 值”。此外，不同发光波长（如深蓝 vs 纯绿）在相同光度亮度（$\mathrm{cd\ m^{-2}}$）下的激子能量与驱动电流密度也完全不同。
3. **器件配方、敏化方式与测试环境**：客体浓度（如 BNSeSe 为 $1\ \mathrm{wt\%}$、DBSe-BN 为 $3\ \mathrm{wt\%}$、BN-STO 为 $5\ \mathrm{wt\%}$）、直接发光 vs 磷光/TADF 敏化（敏化剂本身的化学稳定性及 FRET 速率会重塑界面载流子平衡）、主体与界面层序（如 `DMIC-TRZ` vs `SiTrzCz2`）以及封装/恒流方式均会显著改变寿命。例如同属五元二苯并硒吩拓扑的深蓝 `DBDSe`（`1 wt% in SiTrzCz2`，456 nm / 18 nm，$\mathrm{EQE}_{\max} = 40.5\%$），当前通道原文未报告运行寿命 $\mathrm{LT}_{50}$ 数值（`lin-2025-dbdse.pdf#page=1,7`），严禁将绿光 `DBSe-BN` 的寿命直接套用至不同主体与蓝光激子能量的体系。

---

## 三、电致发光与光化学上转换的反向筛选及双通道鉴别

### 3.1 为什么重原子（尤其溴代）在直接 OLED 崩塌却在 TTA-UC 中实现数倍逆袭？

将 `MR/Cl-MR/Br-MR` 直接 OLED 对照与勾昊东硕士论文（`BNCz` vs `BNCzBr` 配对紫外湮灭剂 `TIPS-Nph`，Wiki `gou-bnczbr-upconversion-thesis`、`halogen-mr-upconversion-vs-oled`）及魏亚雄等（`BN-2O/2S/2Se` 配对 `1,4-DTNA`，Wiki `wei-bn2-heavy-upconversion`、`tta-quantum-yield-convention`）联读，可清晰揭示两类应用的**反向目标函数**：

1. **定量逆袭实证（`BNCz → BNCzBr + TIPS-Nph`，450 nm 激发脱氧甲苯溶液，光敏剂 $10\ \mu\mathrm{M}$）**（`gou-bnczbr-upconversion-thesis.pdf#page=4,53-56,58`）：
   - **自身发光大幅恶化**：引入 Br 后，光敏剂总荧光产率 $\Phi_{\mathrm{PL}}$ 从 `BNCz` 的 **$0.86$ 暴跌至 `BNCzBr` 的 $0.16$**（$\Phi_{\mathrm{PF}}: 0.46 \to 0.01$，$\Phi_{\mathrm{DF}}: 0.40 \to 0.15$，$k_r^S: 7.3 \times 10^7 \to 0.7 \times 10^7\ \mathrm{s}^{-1}$）。
   - **三重态敏化效率满格跃升**：内重原子效应（iHAE）将 $k_{\mathrm{ISC}}$ 提升近 12 倍（$8.6 \times 10^7 \to 9.93 \times 10^8\ \mathrm{s}^{-1}$），$\Phi_{\mathrm{ISC}}$ 由 **$0.54$ 跃升至 $0.99$**（单线态氧产率 $\Phi_\Delta = 0.84$），且光敏剂自身 $\tau_d$ 维持在 $48.2\ \mu\mathrm{s}$（对照 BNCz 为 $43.1\ \mu\mathrm{s}$），并向 `TIPS-Nph` 高效进行三重态能量转移（$k_{\mathrm{TTET}} = 1.18 \times 10^{11}\ \mathrm{L\ mol^{-1}\ s^{-1}}$，使受体在 373 nm 产生长达 $1.0\ \mathrm{ms}$ 的延迟上转换，高于 BNCz 组的 $0.2\ \mathrm{ms}$）。
   - **上转换产率七倍逆袭**：最终双组分归一上转换量子产率 $\Phi'_{\mathrm{UC}}$ 从 `BNCz/TIPS-Nph` 的 **$1.7\%$ 飙升逾 7 倍至 `BNCzBr/TIPS-Nph` 的 $12.5\%$**，阈值功率密度 $I_{\mathrm{th}}$ 从 **$60.3$ 降至 $9.8\ \mathrm{mW\ cm^{-2}}$**。
2. **物理机制分流**：
   - 在**直接 OLED** 中，发射体既是载流子复合中心也是最终辐射体：电激发产生 $75\%$ 三重态并伴随高密度极化子/高能态，过快 $k_{\mathrm{ISC}}$ 会把回到 $S_1$ 的激子反复拉回 $T_1$ 累积非辐射损失（如 Br-MR），而脆弱的 $\mathrm{C-Br}$ 键（$\mathrm{BDE} \approx 3.1\ \mathrm{eV}$）在电驱动下直接断裂。
   - 在**双组分 TTA-UC** 中，光敏剂**并不负责最终光子发射**（由高荧光产率湮灭剂完成辐射），分子间 TTET 不断把敏化剂 $T_1$ 抽空至受体，因此无需强迫光敏剂经 RISC 辐射回 $S_1$，也不受 OLED 双极电荷注入与极化子高能裂解威胁；相反，真正决定上转换产率的是**吸光能力（摩尔消光系数 $\varepsilon$）、敏化剂 $\Phi_{\mathrm{ISC}}$、有效 $\Phi_{\mathrm{TTET}}$ 及抑制反向 TTET**。光敏剂自身 $\Phi_{\mathrm{PL}}$ 暴跌往往正是 $k_{\mathrm{ISC}}$ 压倒辐射跃迁、实现 $\Phi_{\mathrm{ISC}} \to 1$ 的直接伴随结果——魏亚雄等 `BN-2O / BN-2S / BN-2Se + 1,4-DTNA`（464 nm 蓝 $\to$ 紫外）亦证实：尽管三者 TTET 效率（$98.7\% > 98.2\% > 96.0\%$）反序，但 $\Phi_{\mathrm{ISC}}$（$39.4\% \to 74.7\% \to 95.0\%$）与 $\varepsilon$（$14,100 \to 17,800 \to 22,000\ \mathrm{L\ mol^{-1}\ cm^{-1}}$）的跃升主导了 $\Phi_{\mathrm{UC}}$ 从 $3.9\% \to 5.9\% \to 8.7\%$ 递进、$I_{\mathrm{th}}$ 从 $15 \to 6.2 \to 1.7\ \mathrm{mW\ cm^{-2}}$ 骤降（`wei-bn2-heavy-upconversion.md`、`tta-quantum-yield-convention.md`）。

---

### 3.2 $\Phi_{\mathrm{UC}}$ 两种理论上限归一化口径与外重原子效应差异

1. **两种理论上限归一化口径的 2 倍换算边界**（Wiki `tta-quantum-yield-convention`）：
   由于双分子 TTA 至少消耗 2 个低能光子才产生 1 个高能上转换光子，文献并存两套定义：
   - **原始双光子化学计量口径 $\Phi_{\mathrm{UC}}$（理论上限 $50\%$）**：如 `BN-2O/2S/2Se + 1,4-DTNA`（464 nm，$0.1/1.5\ \mathrm{mM}$ 氩饱和邻二甲苯）报告 $\Phi_{\mathrm{UC}} = 3.9\% / 5.9\% / 8.7\%$；近红外 `BNS + perylene/TIPS-BEA`（721 nm）报告 $\Phi_{\mathrm{UC}} = 1.5\% / 2.9\%$（`li-2023-bns-upconversion.md`、`li-2023-bns-upconversion.pdf#page=4`）。
   - **乘 2 归一口径 $\Phi'_{\mathrm{UC}} = 2\,\Phi_{\mathrm{UC}}$（理论上限 $100\%$）**：如 `BN-2Cz + 1,4-DTNA`（517 nm 绿 $\to$ 紫外）报告 $\Phi'_{\mathrm{UC}} = 8.6\%$（`wei-2022-green-uv-upconversion.pdf#page=7`）；`BNCz/BNCzBr + TIPS-Nph`（450 nm）报告 $\Phi'_{\mathrm{UC}} = 1.7\% / 12.5\%$（`gou-bnczbr-upconversion-thesis.pdf#page=56`）。将 `BN-2Se` 的 $8.7\%$ 换算为归一口径即 $\Phi'_{\mathrm{UC}} = 17.4\%$；跨文比较必须先对齐上限约定，并同步控制激发波长、$\varepsilon$、敏化剂/受体浓度与 $I_{\mathrm{th}}$。
2. **内重原子效应（iHAE）与外重原子效应（eHAE）的不同影响**（Wiki `gou-bnczbr-upconversion-thesis`；`gou-bnczbr-upconversion-thesis.pdf#page=56-58`）：
   - iHAE 将重原子共价固定于光敏剂骨架，定向放大敏化剂 $\Phi_{\mathrm{ISC}}$ 而不直接干扰游离受体。
   - **eHAE**（使用重原子卤代溶剂如溴苯 `BrB`、1,2,4-三氯苯 `TCB`、氯苯 `ClB` 替代甲苯 `Tol`）则会**损害 TTA-UC 性能**：一方面，`BrB` 与 `TCB` 直接显著**猝灭湮灭剂 `TIPS-Nph` 自身的荧光**；另一方面，即便在未淬灭 `TIPS-Nph` 荧光的 `ClB` 中，因溶剂极性升高导致 `BNCzBr` 的摩尔消光系数 $\varepsilon$ 下降（$1.81 \times 10^4\ \mathrm{L\ mol^{-1}\ cm^{-1}}$）及三重态敏化效率 $\Phi_\Delta$ 由甲苯中的 $0.84$ 降至 $0.71$，`BNCzBr/TIPS-Nph` 的 $\Phi'_{\mathrm{UC}}$ 仍从甲苯中的 **$12.5\%$ 降至氯苯中的 $8.9\%$**。因此，iHAE 与 eHAE 在 TTA-UC 中不可等价替换。

---

### 3.3 红光激发含硒体系双上转换带的多维判据与假阳性 TADF 排除

以易凯硕士论文中 **`640 nm`（$1.94\ \mathrm{eV}$）红光激发脱氧 $1,2$-二甲苯溶液中的含硒重原子光敏剂 `BNOSe`（$0.02\ \mathrm{mM}$）+ 湮灭剂 `DPA`（$0.9\ \mathrm{mM}$）** 为实证（Wiki `yi-bnose-dual-thesis`、`halogen-mr-upconversion-vs-oled`；`yi-bnose-dual-thesis.pdf#page=3,49-55`）：激发后同时出现 **`412 nm`（$3.01\ \mathrm{eV}$，蓝紫光）** 与 **`617 nm`（$2.01\ \mathrm{eV}$，红橙光）** 两条反斯托克斯发射带。应采用以下**五维正交实验判据**严格鉴别双分子湮灭通道（TTA-UC）与单分子/单光子通道（SPA-UC），并彻底排除假阳性 TADF：

1. **氧气敏感性对照（氩气 Ar vs 空气 Air）**（`#page=53-54` 图 4.11）：
   - `412 nm` 发射带在空气条件下**被氧气完全猝灭**，证实其必经长寿命三重态中间体（归属 **TTA-UC**）。
   - `617 nm` 发射带在空气中**几乎无变化、对氧不敏感**，排除三重态主导的 TTA 或 TADF 路径（归属 **SPA-UC**）。
2. **激光激发功率密度双对数斜率测试（光子阶数判据）**（`#page=51-52` 图 4.7e–f）：
   - `412 nm` 带的 $\log I_{\mathrm{UC}}$–$\log P_{\mathrm{ex}}$ 曲线呈现双分子湮灭特征的**二次向线性过渡**（低功率斜率 **$2.08$**，随功率提高降至 **$1.68$**；因 640 nm 弱吸收与激光器上限，未完全抵达斜率 1 饱和区）。
   - `617 nm` 带在整个功率区间保持严格**线性依赖（斜率 $= 1.06$）**，确证其为单光子过程（SPA-UC）。
3. **变温上转换发光与 Arrhenius 热活化能拟合（振动态热布居判据）**（`#page=52-53` 图 4.10）：
   - 在 $190\text{–}300\ \mathrm{K}$ 范围内，`617 nm` 上转换强度随温度升高单调增强；Arrhenius 拟合（$I \propto A\exp(-\Delta E/k_B T)$）得热活化能 **$\Delta E = 0.06\ \mathrm{eV}$**，与激发光子能量（$640\ \mathrm{nm} = 1.94\ \mathrm{eV}$）和 $0\text{-}0$ 跃迁发射（$617\ \mathrm{nm} = 2.01\ \mathrm{eV}$）的能量差 **$0.07\ \mathrm{eV}$** 高度一致，证实其源自基态热布居的高振动能级（$\nu = 1$）直接单光子吸收跃迁至 $S_1$ 的 SPA-UC 机理。
4. **能隙 $\Delta E_{\mathrm{ST}}$ 与时间分辨光致发光（TRPL）排除假阳性 TADF**（`#page=49-50` 图 4.4b、图 4.5）：
   - 室温荧光峰位于 $617\ \mathrm{nm}$（$2.01\ \mathrm{eV}$），77 K 磷光峰位于 $710\ \mathrm{nm}$（$1.75\ \mathrm{eV}$），**$\Delta E_{\mathrm{ST}}$ 高达 $0.26\ \mathrm{eV}$**（不利于热活化反向系间窜越）。
   - 对脱氧氩气样品进行 470 nm 激发 TRPL 测试，**未观测到任何微秒级延迟荧光组分**；稳态荧光（常规 Stokes 激发）在空气与氩气中也无氧气猝灭差异，从而排除了将 `617 nm` 错判为延迟荧光（TADF）的假阳性风险。
5. **纳秒瞬态吸收光谱（TAS）与 Stern–Volmer 三重态传递验证**（`#page=51` 图 4.7a–d、图 4.8–4.9）：
   - 532 nm 激发下，单独 `BNOSe` 在 $580\ \mathrm{nm}$ 呈现基态漂白，并在 $380\ \mathrm{nm}$、$460\ \mathrm{nm}$、$650\ \mathrm{nm}$ 处展现共同微秒寿命（$\approx 18\ \mu\mathrm{s}$）的 $^3\mathrm{BNOSe}^*$（$T_1 \to T_n$）瞬态吸收。
   - 加入 $0.9\ \mathrm{mM}$ `DPA` 后，$660\ \mathrm{nm}$ 处 $^3\mathrm{BNOSe}^*$ 衰减（$\tau_{\mathrm{decay}} = 2.4\ \mu\mathrm{s}$）与 $425\ \mathrm{nm}$、$455\ \mathrm{nm}$ 处 $^3\mathrm{DPA}^*$ 吸收上升（$\tau_{\mathrm{increase}} = 2.2\ \mu\mathrm{s}$，随后缓慢衰减 $\tau_{\mathrm{decay}} = 213\ \mu\mathrm{s}$）严格同步，Stern–Volmer 拟合得双分子猝灭速率 $k_q = 4.9 \times 10^9\ \mathrm{M^{-1}\ s^{-1}}$（$\Phi_{\mathrm{TTET}} = 85\%$），形成 412 nm TTA-UC 通道的动力学闭环。（注意使用 $I_{412}/I_{617}$ 作比率氧传感读数时，因两峰功率依赖阶数不同，尚须标定激发功率变化并排除溶剂对受体的影响，Wiki `yi-bnose-dual-thesis`、`yi-bnose-dual-thesis.pdf#page=54`）。
