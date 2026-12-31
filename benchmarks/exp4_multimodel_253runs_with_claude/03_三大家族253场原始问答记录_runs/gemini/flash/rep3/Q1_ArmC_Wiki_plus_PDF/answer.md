以下结合 Wiki 知识网络与原始 PDF 原页/原表回查，从激发态循环动力学、化学键稳定性与成环拓扑、以及电致发光与光化学上转换的反向筛选及双通道鉴别三个层面，系统回答上述问题。

---

### 一、 微观 $k_{\text{RISC}}$ 跃升与宏观延迟寿命/荧光产率的背离及参数可辨识性陷阱

#### 1. 核心配对体系的定量背离现象
在多组同主体/同骨架配对的含硒、含卤素多重共振（MR-TADF）体系中，重原子取代在几乎不改变单-三重态能隙 $\Delta E_{\text{ST}}$ 的前提下使表观反向系间窜越速率 $k_{\text{RISC}}$ 跃升数倍至近百倍，但有效延迟荧光寿命 $\tau_{\text{DF}}$（$\tau_d$）的缩短幅度却远远落后，甚至伴随发光效率崩塌：

| 同篇配对体系（介质条件） | $\Delta E_{\text{ST}}$ (eV) | $k_{\text{RISC}}$ 变化（倍数） | $\tau_{\text{DF}}$ 变化（缩短倍数） | $k_{\text{ISC}}$ ($\text{s}^{-1}$) | $k_r^S$ ($\text{s}^{-1}$) | $\Phi_{\text{PF}} / \Phi_{\text{DF}} / \Phi_{\text{PL}}$ (%) | 器件效率与亮度边界 | 可核查出处 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :--- | :--- |
| **DBTBN → DBSeBN**<br>（3 wt% p-PhBCzPh 膜） | 0.13 → 0.13 | $1.3\times 10^5 \to 1.11\times 10^7\text{ s}^{-1}$<br>（**85.38 倍**） | $20.8 \to 8.4\ \mu\text{s}$<br>（**2.48 倍**） | $1.9\times 10^8 \to 13.4\times 10^8$ | $9.4\times 10^7 \to 1.3\times 10^7$ | PF: 33 → 1<br>DF: 61 → 89<br>PL: 94 → 90 | 3 wt% 直接 OLED $\text{EQE}_{\text{max}}$ 31.6% → 31.3%；$1,000\text{ cd m}^{-2}$ 15.4% → 23.3%（保留率 48.7% → 74.4%） | `chen-2025-dbsebn` / `risc-residence-bottleneck`；`chen-2025-dbsebn.pdf#page=4` Table 1、`#page=5-6` Table 2 |
| **mPXSe-BN → pPXSe-BN**<br>（动力学：3 wt% pPhBCzPh；器件：1:1 pPhBCzPh:PO-T2T） | — | $3.70\times 10^4 \to 5.62\times 10^5\text{ s}^{-1}$<br>（**15.19 倍**） | $30.5 \to 10.0\ \mu\text{s}$<br>（**3.05 倍**） | $3.3\times 10^7 \to 3.1\times 10^8$ | $1.1\times 10^8 \to 6.2\times 10^7$ | DF: 21 → 78<br>（pPXSe-BN $\Phi_{\text{PL}}=95\%$） | 3 wt% 二元混合主体 $\text{EQE}_{\text{max}}$ 33.1% → 31.7%；$10,000\text{ cd m}^{-2}$ 13.5% → 18.8%（保留率 40.8% → 59.3%） | `chen-2024-pxse-bn` / `risc-residence-bottleneck`；`chen-2024-pxse-bn.pdf#page=4-5` Table 1、`#page=7` |
| **DSBN → DSeBN**<br>（动力学：2 wt% mCP；器件：3 wt%+10 wt% TDBA-Ac/mCBP） | 0.10 → 0.09<br>（77 K 稀甲苯起始边） | $1.03\times 10^6 \to 1.98\times 10^6\text{ s}^{-1}$<br>（**1.92 倍**） | $1.36 \to 0.52\ \mu\text{s}$<br>（**2.62 倍**） | $4.18\times 10^8 \to 11.3\times 10^8$ | $1.19\times 10^8 \to 1.49\times 10^8$ | DF: 74 → 84<br>PL: 93 → 95 | TDBA-Ac 敏化蒸镀器件 $\text{EQE}_{\text{max}}$ 32.08% → 35.31%；$1,000\text{ cd m}^{-2}$ 17.28% → 25.05%（保留率 53.9% → 70.9%） | `jin-2024-dsebn` / `risc-residence-bottleneck`；`jin-2024-dsebn.pdf#page=3` Table 1、`#page=6-7` Table 2（$\tau_d$ 以 Table 1 与 Fig. 2 的 $0.52\ \mu\text{s}$ 为准，非结论段 $0.56\ \mu\text{s}$） |
| **MR → Cl-MR → Br-MR**<br>（10 wt% DPEPO 膜） | 0.13 → 0.13 → 0.13<br>（溶液均 0.14） | $2.8\times 10^4 \to 9.8\times 10^4 \to 5.9\times 10^5\text{ s}^{-1}$<br>（Br/MR **21.1 倍**） | $39 \to 17 \to 9.9\ \mu\text{s}$<br>（Br/MR **3.94 倍**） | $1.6\times 10^7 \to 9.8\times 10^7 \to 83\times 10^7$ | $1.5\times 10^8 \to 1.2\times 10^8 \to 1.3\times 10^8$ | PF: 70 → 51 → 13<br>DF: 5 → 34 → 63<br>PL: 75 → 85 → 76 | 直接 OLED（Br 组为 20 wt%，余为 10 wt%）：$\text{EQE}_{\text{max}}$ 16% → 17% → **4.2%**；$L_{\text{max}}$ 732 → 209 → **10.3 $\text{cd m}^{-2}$** | `lee-2022-halogen-mr` / `halogen-mr-upconversion-vs-oled`；`lee-2022-halogen-mr.pdf#page=4-6` Table 2–4（Table 4 标 100 $\text{cd m}^{-2}$ 测光谱超 Br-MR 上限，属排印异常） |

> **口径边界提示**：`mPXSe-BN/pPXSe-BN` 与 `DSBN/DSeBN` 的光物理动力学测试主体/浓度与最终器件发光层不同（`pPXSe-BN` 另有 1 wt% 三元主体器件 $\text{EQE}_{\text{max}}=37.1\%$，不可与 3 wt% 二元配对混并；`DSeBN` 为超荧光敏化终端），仅 `DBTBN/DBSeBN` 与 `MR/Cl-MR/Br-MR` 保持了薄膜与直接器件主体一致。

#### 2. 激发态循环动力学解释：单分子逃逸概率萎缩与 $S_1 \leftrightarrow T_1$ 反复回流
**“微观跨越一次 $T_1 \to S_1$”与“激子最终逃离 $S_1 \leftrightarrow T_1$ 自旋循环”是两个不同的物理事件。** 在重原子效应同时大幅放大自旋轨道耦合（SOC）时，不仅 $k_{\text{RISC}}$ 升高，正向系间窜越速率 $k_{\text{ISC}}$ 往往也同步剧增（甚至幅度与绝对量级远超 $k_r^S$），并且还可能伴随 $k_r^S$ 下降：
1. **循环逃逸概率模型**：在仅考虑一对单/三重态且 $S_1$ 快速达到准稳态的简化极限下，激子从 $T_1$ 反窜越回到 $S_1$ 后直接离开自旋循环（辐射或非辐射失活）的分支逃逸概率为：
   $$p_{\text{逃逸}} \approx \frac{k_r^S + k_{\text{nr}}^S}{k_r^S + k_{\text{nr}}^S + k_{\text{ISC}}}$$
   相应地，三重态的有效宏观衰减速率近似为：
   $$k_{\text{eff}, T} \approx k_{\text{loss}, T} + k_{\text{RISC}} \cdot p_{\text{逃逸}} \quad (\text{亦即 } \tau_{\text{DF}}^{-1})$$
   - 在 **DBTBN → DBSeBN** 中（`chen-2025-dbsebn.pdf#page=4` Table 1；`risc-residence-bottleneck`），$k_{\text{RISC}}$ 提升了 **85.4 倍**，但同时 $k_{\text{ISC}}$ 从 $1.9\times 10^8$ 跃升 **7.05 倍**至 $13.4\times 10^8\text{ s}^{-1}$，$k_r^S$ 反从 $9.4\times 10^7$ 降至 $1.3\times 10^7\text{ s}^{-1}$（下降 **7.23 倍**）。这使 $\Phi_{\text{PF}}$ 从 33% 跌至 1%、$\Phi_{\text{DF}}$ 从 61% 升至 89%，即回到 $S_1$ 的激子有近 99% 重新落回 $T_1$（$p_{\text{逃逸}}$ 急剧萎缩），迫使激子经历几十次 $S_1 \leftrightarrow T_1$ 循环才能最终辐射逃逸，从而将微观 $k_{\text{RISC}}$ 的 85.4 倍增益抵消大半，宏观 $\tau_{\text{DF}}$ 仅缩短 2.48 倍。
2. **溴取代“$\tau_{\text{DF}}$ 缩短但 $\Phi_{\text{PL}}$ 停滞、直接 EL 崩塌”的定量分支分解**：
   - 在 **MR → Cl-MR → Br-MR** 中（`lee-2022-halogen-mr.pdf#page=4-5` Table 3 及正文），$k_r^S$ 保持在 $(1.5 \to 1.2 \to 1.3)\times 10^8\text{ s}^{-1}$，但 $k_{\text{ISC}}$ 暴涨 **51.9 倍**（$1.6 \to 9.8 \to 83 \times 10^7\text{ s}^{-1}$），使首次单重态竞争分支比 $\Phi_r^S = k_r^S/(k_r^S+k_{\text{IC}}+k_{\text{ISC}})$ 从 **70% → 51% → 13%**，而 $\Phi_{\text{ISC}}$ 从 **7% → 40% → 83%**（$\tau_{\text{PF}}$ 从 4.6 ns 骤缩至 1.0 ns）。
   - 在假设 $\Phi_{\text{RISC}} \approx 1$ 时，作者定量给出经历一次 $T_1 \to S_1$ 返回后的三路分配概率（`lee-2022-halogen-mr.pdf#page=4-5` Table 3）：
     - 辐射逃逸 $\Phi_r^S \Phi_{\text{ISC}}$：MR **5%** → Cl-MR **20%** → Br-MR **11%**；
     - 非辐射内转换 $\Phi_{\text{IC}} \Phi_{\text{ISC}}$：MR **1.7%** → Cl-MR **3.6%** → Br-MR **3.4%**；
     - 再次回流三重态 $\Phi_{\text{ISC}} \Phi_{\text{ISC}}$：MR **0.55%** → Cl-MR **16%** → Br-MR **69%**（Br-MR 较 MR 放大 **125 倍**）。
   - 因此，Cl-MR 因速率平衡使总 $\Phi_{\text{PL}}$ 由 75% 提升至 85%；而 **Br-MR 虽将 $\tau_{\text{DF}}$ 缩至 $9.9\ \mu\text{s}$，但每次反窜越回 $S_1$ 后有 83%（含前步权重后净 69%）重新回流至 $T_1$**，激发态长期滞留于反复自旋循环中而未能有效辐射，导致总 $\Phi_{\text{PL}}$ 停滞在 76%。
   - 更致命的是直接 OLED 中（`lee-2022-halogen-mr.pdf#page=5-6` Table 4），C–Br 键均裂解离能（BDE）仅 **3.07–3.13 eV**（对比 MR C–H 键 **4.82–4.83 eV**、Cl-MR C–Cl 键 **3.93–3.97 eV**），已逼近其 $S_1$ 激发态能量（薄膜 2.71 eV / 溶液 2.79 eV）；在较高开启电压（$V_{\text{on}}=5.0\text{ V}$）和高密度激子循环累积下发生化学断键与激子猝灭，使直接器件 $\text{EQE}_{\text{max}}$ 崩塌至 **4.2%**、$L_{\text{max}}$ 跌至 **10.3 $\text{cd m}^{-2}$**。

#### 3. 用表观反推速率验证“循环抵消模型”的参数代数依赖（可辨识性）陷阱
大多数 TADF 论文并不直接独立测量微观 $k_{\text{RISC}}$ 与 $k_{\text{ISC}}$，而是通过单套瞬态与稳态光致发光观测量 $(\tau_p, \tau_d, \Phi_p, \Phi_d)$ 按闭合近似公式反推。例如：
- `song-2024-icz-bncz-rolloff.pdf#page=5` Table 1 脚注明确采用：$k_r = \Phi_p/\tau_p$，$k_{\text{RISC}} = \Phi_d / [(1 - \Phi_p)\tau_d \Phi_p]$；
- `gou-bnczbr-upconversion-thesis.pdf#page=54` 式 (3-2)–(3-3) 采用：$k_p = 1/\tau_p$，$k_d = 1/\tau_d$，$k_r^S = k_p \Phi_p$，$k_{\text{ISC}} = k_p(1 - \Phi_p)$，$k_{\text{RISC}} = (k_p k_d / k_{\text{ISC}})(\Phi_d/\Phi_p)$，$k_{\text{nr}}^T = k_d - k_{\text{RISC}}\Phi_p$（预设 $k_{\text{IC}} \ll k_r^S$ 或 $\Phi_{\text{RISC}} \approx 1$）。

**陷阱所在**（`risc-residence-bottleneck`）：上述公式中 $k_{\text{RISC}}$、$k_{\text{ISC}}$ 与 $p_{\text{逃逸}} \approx \Phi_p$ 本身就是由同一组 $(\tau_d, \Phi_p, \Phi_d)$ 代数反演得到的。若直接把表中反推出来的 $k_{\text{RISC}}$、$k_{\text{ISC}}$ 与 $\Phi_p$ 重新代回 $k_{\text{eff},T} \approx k_{\text{RISC}} \cdot p_{\text{逃逸}}$ 去“验证”模型，仅仅是在重现计算定义与代数恒等式（自我验证/循环论证），必然得出表面完美的一一对应，**绝不能当作“激发态循环抵消机理已被独立实验证实”的证据**；同时，标准单态简化式隐藏了上位三重态 $T_n$ 参与、非指数衰减与参数间共线性（不可辨识性）。独立检验必须联合变温 TRPL 与经过消光截面/种群标定的瞬态吸收（TA）进行全局拟合，并报告参数相关矩阵与置信区间。

---

### 二、 含硒直接发光 OLED 的成环拓扑与运行寿命分化及化学键稳定性机制

#### 1. 三种含硒成环拓扑在高亮度效率滚降与实测工作寿命（$\text{LT}_{50}$）上的悬殊分化
以代表性绿光直接发光器件为轴线（并对照同五元拓扑在红/深蓝波段的表现），不同成环拓扑呈现从数小时、数十小时直至上千小时的三个数量级跨越：

| 含硒成环拓扑类型 | 代表分子与发光层配方 | $\text{EL}_{\text{peak}}/\text{FWHM}$ | $k_{\text{RISC}}$ ($\text{s}^{-1}$) | $\text{EQE}_{\text{max}} / \text{EQE}_{1000} / \text{EQE}_{10000}$ (%) | 实测工作寿命（1,000 $\text{cd m}^{-2}$） | 可核查出处 |
| :--- | :--- | :---: | :---: | :---: | :---: | :--- |
| **母核内嵌折叠六元吩硒嗪环（PSeZ）** | **BNSSe** / **BNSeSe**<br>（1 wt% DMIC-TRZ 直接器件） | 515 / 50 nm<br>512 / 48 nm | $6.0\times 10^5$<br>$2.0\times 10^6$ | BNSSe: 35.7 / — / —<br>BNSeSe: 36.8 / 34.0 / 21.9 | **$\text{LT}_{50} = 4.8\text{ h}$**（BNSSe）<br>**$\text{LT}_{50} = 4.1\text{ h}$**（BNSeSe）<br>（氧对照 2PXZBN 158 h；硫对照 2PTZBN 5.6 h） | `hu-2022-bnsese-preprint` / `liu-2026-dbse-bn`；`hu-2022-bnsese-preprint.pdf#page=4,6`、`hu-2023-bnsto.pdf#page=6`、`liu-2026-dbse-bn.pdf#page=5` |
| **外围连接/异构六元吩硒嗪环** | **PSeZBN1** / **PSeZBN2**<br>（1 wt% 与 5 wt% DMIC-TRZ 直接器件） | PSeZBN1 (1%): ~480 / <30 nm<br>PSeZBN2 (5%): 517 / 57 nm | $0.1\times 10^6$<br>$2.2\times 10^6$ | PSeZBN2 (1%): — / 26.5 / 20.4<br>PSeZBN2 (5%): 29.5 / 29.0 / 25.1 | **$\text{LT}_{50} = 0.3\text{ h}$**（PSeZBN1）<br>**$\text{LT}_{50} = 41.0\text{ h}$**（PSeZBN2，1 wt% 组） | `zou-2024-psezbn` / `selenium-peripheral-bridge-selenophene`；`zou-2024-psezbn.pdf#page=10-12` Table 1–2（注：Table 2 表注将 10,000 $\text{cd m}^{-2}$ 误重印为 1,000 $\text{cd m}^{-2}$） |
| **外围六元含硒酮环（STO）** | **BN-STO** vs 氧对照 **BN-XTO**<br>（5 wt% DMIC-TRZ 直接器件） | 517 / 34 nm<br>（BN-XTO: 516 / 34 nm） | $1.2\times 10^5$<br>（BN-XTO: $3.0\times 10^4$） | BN-STO: 40.1 / 28.1 / —<br>BN-XTO: 37.3 / 18.6 / — | **$\text{LT}_{50} = 35\text{ h}$**（BN-STO）<br>（氧对照 BN-XTO **354 h**，暴跌 10 倍） | `hu-2023-bnsto` / `selenium-peripheral-bridge-selenophene`；`hu-2023-bnsto.pdf#page=4-6` Table 1–2 |
| **稠合平面五元二苯并硒吩环（DBSe，纯绿光）** | **DBSe-BN**<br>（3 wt% DMIC-TRZ 直接二元器件） | 517 / 24 nm<br>CIE (0.18, 0.73) | $2.5\times 10^6$ | 38.8 / 33.7 / 25.5<br>（1,000 $\text{cd m}^{-2}$ 滚降仅 13.1%） | **实测 $\text{LT}_{50} = 1,341\text{ h}$**、**$\text{LT}_{90} = 84\text{ h}$**<br>（另作 Ir(ppy)$_3$ 三元敏化 3:7:90：5,000 $\text{cd m}^{-2}$ 实测 $\text{LT}_{50}=318\text{ h}$、$\text{LT}_{90}=17\text{ h}$，按 $n=1.75$ 外推至 1,000 $\text{cd m}^{-2}$ 为 5,310 / 291 h） | `liu-2026-dbse-bn`；`liu-2026-dbse-bn.pdf#page=2,5,7` Table 1–2 |
| **稠合平面五元二苯并硒吩环（边界拓展对照）** | **BCzSe-G / Y / R**（3 wt% DMIC-TRZ）<br>**DBDSe**（1 wt% SiTrzCz2，深蓝光） | BCzSe-G/Y/R: 523/551/595 nm<br>DBDSe: 456 / 18 nm | BCzSe-G: $1.5\times 10^7$<br>DBDSe: $3.0\times 10^6$ | BCzSe-G: 33.2 / 30.3 / 21.8<br>DBDSe: 40.5 / 28.2 / — | BCzSe-G/Y/R 实测 **$\text{LT}_{80}$** = **127 / 317 / 438 h**（硫对照 BCzS-G 104 h）<br>深蓝 DBDSe 实测 **$\text{LT}_{50} = 3.9\text{ h}$**（$n=1.75$ 外推至 100 $\text{cd m}^{-2}$ 为 217.1 h） | `zhang-2026-selenophene`、`lin-2025-dbdse`；`zhang-2026-selenophene.pdf#page=6-7` Table 2；`lin-2025-dbdse.pdf#page=7-8` Table 2 |

#### 2. 碳–杂原子键解离能（基态 BDE / 三重态 TBDE）与芳香性/成环张力定量解释
1. **基态 C–Se 键解离能与 Clar 芳香性/成环几何刚性**（`liu-2026-dbse-bn.pdf#page=2,4`）：
   - **六元含硒环（非芳香性+折叠张力）**：由于 Se 原子半径显著大于 C/N/O，嵌入六元环会引起显著非平面折叠并破坏共轭。NICS(0) 计算表明 `PSeZ`（-0.06）、`BSe`（0.38）与 `STO`（1.19）均呈非芳香性特征，其基态 C–Se 键解离能（BDE）仅分别为 **126.4 $\text{kJ mol}^{-1}$**（`PSeZ`）、**169.1 $\text{kJ mol}^{-1}$**（`BSe`）和 **166.9 $\text{kJ mol}^{-1}$**（`STO`）。同时较大的结构弛豫导致高 Huang-Rhys 因子 $S$ 与重组能 $\lambda$（`BNSeSe`：$S=7.79$，$\lambda=2,908\text{ cm}^{-1}$；`BN-STO`：$S=35.39$，$\lambda=2,297\text{ cm}^{-1}$）。
   - **五元二苯并硒吩环 DBSe（芳香 $\pi$-六隅体 + 平面无张力五元环）**：将大半径 Se 嵌入五元环后，单晶显示五元环内角和严格等于理想平面五边形的 **540°**，释放了六元含硒环的键角/折叠张力；同时形成符合 Clar 规则的芳香 $\pi$-六隅体（NICS(0) = **-6.87**），使 `DBSe` 中的 C–Se 基态 BDE 跃升至 **277.9 $\text{kJ mol}^{-1}$**（超过 `PSeZ` 的两倍）。刚性平面骨架将 `DBSe-BN` 的 Huang-Rhys 因子压低至 $S=4.50$、重组能压低至 $\lambda=1,316\text{ cm}^{-1}$，不仅维持了 21–24 nm 窄带发光，还通过快速 $k_{\text{RISC}}$（$2.5\times 10^6\text{ s}^{-1}$）抑制激发态高能湮灭，从而支撑实测 $\text{LT}_{50}=1,341\text{ h}$。
2. **三重激发态键解离能（TBDE）与同构氧/硒分化**（`hu-2023-bnsto.pdf#page=6`）：
   - 在实际决定激发态化学退化的三重态下，折叠六元吩硒嗪 `BNSSe`（**0.631 eV** 与 **0.994 eV**）和 `BNSeSe`（**0.619 eV** 与 **0.983 eV**）的 C–Se 键 TBDE 极低，解释了其 4.1–4.8 h 的极短寿命；
   - 平面性有所改善的六元含硒酮 `BN-STO` 中 C–Se 键 TBDE 升至 **1.584 eV** 与 **1.178 eV**，因此 $\text{LT}_{50}$（35 h）达到 `BNSSe`/`BNSeSe` 的 7.3–8.5 倍；但仍远低于同构氧代 `BN-XTO` 中 C–O 键的 TBDE（**2.272 eV** 与 **1.815 eV**），对应 `BN-STO` 寿命（35 h）较 `BN-XTO`（354 h）缩短一个数量级。（注：对于 `DBSe-BN` 的定量三重态 TBDE 数值，当前授权通道中未记载该项，原论文以基态 BDE 277.9 $\text{kJ mol}^{-1}$ 与 NICS(0) 解释其化学稳定性。）

#### 3. 跨论文比较器件寿命的边界条件
跨工作比对 OLED 寿命时，不可将小时数直接排榜，必须同时对齐五项边界（`oled-stability`、`polaron-bond-polarization-degradation`、`liu-2026-dbse-bn.pdf#page=5,7`、`lin-2025-dbdse.pdf#page=8`、`zhang-2026-selenophene.pdf#page=7`）：
1. **寿命衰减终点**：`BCzSe-G/Y/R` 报告的是 **$\text{LT}_{80}$**（127/317/438 h），而 `BN-STO`、`BNSeSe`、`DBSe-BN`、`DBDSe` 报告 **$\text{LT}_{50}$**（`DBSe-BN` 另有 $\text{LT}_{90}=84\text{ h}$）。
2. **实测 vs 加速外推**：`DBSe-BN` 二元器件（1,341 h）、`BN-STO`（35 h）、`BNSeSe`（4.1 h）、`DBDSe`（3.9 h）均为初始 **1,000 $\text{cd m}^{-2}$** 下实测；而 `DBSe-BN` 三元敏化器件 5,310 h 是由 5,000 $\text{cd m}^{-2}$ 实测 318 h 按加速指数 $n=1.75$ 外推，深蓝 `DBDSe` 的 217.1 h 是由 3.9 h 按 $n=1.75$ 外推至 100 $\text{cd m}^{-2}$。
3. **器件架构与敏化/主体体系**：直接二元器件（如 `DMIC-TRZ` 主体）与磷光/TADF 敏化三元器件（如 `Ir(ppy)3` 接管三重态）不能混同比较；宽带隙深蓝主体 `SiTrzCz2` 与双极性绿光主体 `DMIC-TRZ` 亦引入不同载流子/极化子应力。
4. **掺杂浓度与层序**：`BNSSe/BNSeSe` 为 1 wt%、`DBSe-BN` 为 3 wt%、`BN-STO` 为 5 wt%。
5. **光子能量/光色边界**：同样是五元二苯并硒吩稠合与 $1,000\text{ cd m}^{-2}$ 实测 $\text{LT}_{50}$，绿光 `DBSe-BN`（517 nm，约 2.40 eV）达 1,341 h，而深蓝 `DBDSe`（456 nm，约 2.72 eV）仅为 3.9 h，体现了深蓝高激发态能量对化学键与主体界面的严苛放大效应。

---

### 三、 电致发光与光化学上转换（TTA-UC）的反向筛选及双通道鉴别

#### 1. 重原子修饰在直接 OLED 与 TTA-UC 光敏剂中的反向筛选逻辑
- **为何直接 OLED 恶劣而在 TTA-UC 中逆袭**：直接发光 OLED 要求发射体本身具有高单重态辐射产率与快有效辐射逃逸，重原子（尤其是溴）在放大 $k_{\text{ISC}}$、制造强烈 $S_1 \leftrightarrow T_1$ 循环驻留并削弱 C–Br 键（BDE 3.07–3.13 eV）时，会严重压垮直接 OLED 亮度与效率（如 `Br-MR`：$\text{EQE}_{\text{max}}=4.2\%$，$L_{\text{max}}=10.3\text{ cd m}^{-2}$；`lee-2022-halogen-mr.pdf#page=6`）。相反，在双组分三重态–三重态湮灭光化学上转换（TTA-UC）中，MR 分子仅扮演**光敏剂（吸光 + $S_1 \to T_1$ 系间窜越 + 三重态–三重态能量转移 TTET）**角色，最终上转换光子由长寿命湮灭剂（受体）辐射；因此光敏剂自身的荧光辐射（$k_r^S$）反而与系间窜越（$k_{\text{ISC}}$）直接竞争，压低光敏剂自身荧光产率恰能把几乎全部激发单重态转化为可用于传能的三重态。
- **溴取代定量逆袭实例（BNCz → BNCzBr + TIPS-Nph）**（`gou-bnczbr-upconversion-thesis`；`gou-bnczbr-upconversion-thesis.pdf#page=4,53-56,58`）：
  - 在 450 nm 激发的脱氧甲苯溶液中，溴引入产生的**内重原子效应（iHAE）**使光敏剂自身总 $\Phi_{\text{PL}}$ 从 **0.86（BNCz）暴跌至 0.16（BNCzBr）**（$\Phi_p$: 0.46 → 0.01，$\Phi_d$: 0.40 → 0.15，$k_r$: $7.3\times 10^7 \to 0.7\times 10^7\text{ s}^{-1}$，$\tau_p$: 6.3 → 1.0 ns），但 $k_{\text{ISC}}$ 从 $8.6\times 10^7$ 跃升约 **11.5 倍**（原文约 12 倍）至 **$99.3\times 10^7\text{ s}^{-1}$**，$\Phi_{\text{ISC}}$ 由 **0.54 增至 0.99**（单线态氧产率 $\Phi_\Delta=0.84$），且仍保有 $48.2\ \mu\text{s}$ 延迟寿命（BNCz 为 $43.1\ \mu\text{s}$）。
  - 与固定湮灭剂 **TIPS-Nph** 配对后，两者均实现高效分子间 TTET（$k_{\text{TTET}}=3.04\times 10^{11}$ 与 $1.18\times 10^{11}\text{ L mol}^{-1}\text{ s}^{-1}$），使 TIPS-Nph 在 373 nm 处的延迟寿命由 0.2 ms 延长至 **1.0 ms**，阈值激光功率密度 $I_{\text{th}}$ 由 **60.3 骤降至 9.8 $\text{mW cm}^{-2}$**，最终使归一化上转换量子产率 $\Phi'_{\text{UC}}$ 从 BNCz 的 **1.7% 飙升逾 7 倍至 12.5%**。
- **硫族重原子协同验证（BN-2O / BN-2S / BN-2Se + 1,4-DTNA）**（`tta-quantum-yield-convention`、`wei-bn2-heavy-upconversion`、`yi-bnose-dual-thesis.pdf#page=3`）：在 464 nm 激发、1.5 mmol/L 受体条件下，三者的 TTET 效率（98.7% > 98.2% > 96.0%）与最终上转换产率完全反向；真正驱动 $\Phi_{\text{UC}}$ 从 **3.9% → 5.9% → 8.7%**、$I_{\text{th}}$ 从 **15 → 6.2 → 1.7 $\text{mW cm}^{-2}$** 逐级优化的，是 $\Phi_{\text{ISC}}$（**39.4% → 74.7% → 95.0%**）和激发波长摩尔消光系数（$14,100 \to 17,800 \to 22,000\text{ L mol}^{-1}\text{ cm}^{-1}$）的同步跃升，以及避免 `BN-2O/1,4-DTNA` 仅 0.21 eV 三重态能隙引起的反向 TTET 损耗。

#### 2. 跨文献比较 $\Phi_{\text{UC}}$ 的两种理论上限归一化口径与外重原子效应差异
1. **50% 原始上限 vs 100% 乘 2 归一化上限**（`tta-quantum-yield-convention`）：
   - 双分子 TTA-UC 依据化学计量至少吸收 2 个低能光子才能生成 1 个高能光子，因此文献并存两套约定：
     - **50% 原始理论上限（$\Phi_{\text{UC}} \le 50\%$）**：如 `BN-2O/2S/2Se + 1,4-DTNA`（464 nm 激发）报 $\Phi_{\text{UC}} = 3.9\%/5.9\%/8.7\%$（`wei-bn2-heavy-upconversion.pdf#page=1`、`yi-bnose-dual-thesis.pdf#page=3`）；`BNS + perylene / TIPS-BEA`（721 nm 近红外激发）报 $\Phi_{\text{UC}} = 1.5\% / 2.9\%$（`li-2023-bns-upconversion.pdf#page=4`）。
     - **100% 归一化上限（$\Phi'_{\text{UC}} = 2\Phi_{\text{UC}} \le 100\%$）**：如 `BN-2Cz + 1,4-DTNA`（517 nm 激发）报 $\Phi'_{\text{UC}} = 8.6\%$（`wei-2022-green-uv-upconversion.pdf#page=7`）；`BNCz/BNCzBr + TIPS-Nph` 报 $\Phi'_{\text{UC}} = 1.7\% / 12.5\%$（`gou-bnczbr-upconversion-thesis.pdf#page=4,56`）。
   - 若直接跨论文对比，`BN-2Se` 的 $8.7\%$ 折算为 100% 上限口径实为 **$17.4\%$**；不对齐口径会引入整整 **2 倍** 的系统误差。
2. **外重原子效应（eHAE）与内重原子效应（iHAE）的迥异影响**（`gou-bnczbr-upconversion-thesis.pdf#page=56-58`）：
   - 共价键合的 iHAE（如 `BNCzBr`）把 SOC 增强局域在光敏剂自身，促进其 $\Phi_{\text{ISC}}$ 却不损及湮灭剂三重态与发射寿命。
   - 相反，若通过重原子卤代溶剂引入 **eHAE**（如 1,2,4-三氯苯 `TCB`、溴苯 `BrB`、氯苯 `ClB`），则往往对 TTA-UC 产生负面效应：一方面 `TCB` 与 `BrB` 直接通过溶剂重原子猝灭显著压低湮灭剂 `TIPS-Nph` 的荧光产率；另一方面，即便在未淬灭 `TIPS-Nph` 荧光的 `ClB` 溶剂中，`BNCzBr/TIPS-Nph` 体系的 $\Phi'_{\text{UC}}$ 仍从甲苯中的 **12.5%** 降至 **8.9%**，原因是 `ClB` 更高的溶剂极性降低了光敏剂 `BNCzBr` 在激发处的摩尔消光系数（$\varepsilon = 1.81\times 10^4\text{ L mol}^{-1}\text{ cm}^{-1}$）与三重态/单线态氧产率（$\Phi_\Delta$ 由甲苯中的 **0.84** 降至 **0.71**）。

#### 3. 红光激发含硒体系双上转换发射带的识别及排除假阳性延迟荧光的多维实验判据
在 `yi-bnose-dual-thesis`（`yi-bnose-dual-thesis.pdf#page=3,50-54`）中，以红光吸收含硒分子 **BNOSe**（0.02 mM）敏化 **DPA**（0.9 mM）于脱氧 1,2-二甲苯中受 **640 nm（1.94 eV）** 激发，同时观测到 **412 nm（3.01 eV，反斯托克斯位移 1.07 eV）** 与 **617 nm（2.01 eV）** 两条上转换发射带。要严格区分双分子 TTA-UC（412 nm）与单光子/单分子通道（单光子吸收上转换 SPA-UC，617 nm），并彻底排除将 617 nm 误判为 TADF 的假阳性结论，需联用以下**五维实验判据**：

1. **激发功率密度双对数斜率（线性 vs 二次-线性转折）**（`yi-bnose-dual-thesis.pdf#page=51-52`，图 4.7e,f）：
   - 双分子 TTA-UC（412 nm）在双对数图上呈现特征的**由二次向线性过渡**：低功率区斜率为 **2.08**，高功率区逐步降至 **1.68**（因 640 nm 吸收较弱，未完全进入斜率=1 的饱和平台）；
   - 单分子 SPA-UC（617 nm）在整个激光功率密度范围内严格保持**一次线性依赖（斜率 = 1.06）**，证实为单光子过程而非双激子湮灭。
2. **氧敏感性对照（脱氧 Ar vs 空气）**（`yi-bnose-dual-thesis.pdf#page=53-54`，图 4.11）：
   - 412 nm 通道依赖长寿命扩散三重态（$^\text{3}\text{BNOSe}^* / ^\text{3}\text{DPA}^*$），在空气下被氧气**完全猝灭**；
   - 617 nm 通道在 Ar 与空气条件下发射强度**几乎不变（对氧不敏感）**，表明无微秒级三重态中间体参与，直接排除了 TTA 与 TADF 通道（注：若拟利用双峰强度比做定量氧传感，仍须先校验不同激光功率下两者响应标定曲线的稳定性）。
3. **$\Delta E_{\text{ST}}$ 测定与瞬态荧光（TR-PL）直接核验排除假阳性 TADF**（`yi-bnose-dual-thesis.pdf#page=50`，图 4.4–4.5）：
   - 77 K 低温磷光测得 `BNOSe` 的 $T_1$ 在 710 nm（1.75 eV），与其 $S_1$（617 nm，2.01 eV）之间的 $\Delta E_{\text{ST}}$ 高达 **0.26 eV**，热力学上难以发生有效 RISC；
   - 在 470 nm 脉冲激发脱氧 `BNOSe` 溶液的 TR-PL 中**未观察到任何延迟荧光组分**，直接否定了 617 nm 为热活化延迟荧光（TADF）的可能。
4. **变温上转换光谱与 Arrhenius 活化能校验**（`yi-bnose-dual-thesis.pdf#page=52-53`，图 4.10）：
   - 617 nm 发射强度在 190–300 K 随温度升高而增强，源自基态高振动态（$\nu=1$）玻尔兹曼热布居吸收 640 nm 光子直接跃迁至 $S_1$（$1 \leftarrow 0$ 热振动吸收带）；
   - 由 Arrhenius 图（$I \propto A\exp(-\Delta E / k_B T)$）拟合得到的活化能为 **0.06 eV**，与激发光子能量（1.94 eV）及 0–0 发射峰（2.01 eV）之差 **0.07 eV** 高度一致，确证其 SPA-UC 归属。
5. **纳秒瞬态吸收光谱（TAS）与 Stern-Volmer 动力学追踪三重态传能**（`yi-bnose-dual-thesis.pdf#page=51`，图 4.7a–d, 4.8–4.9）：
   - 532 nm 激发 `BNOSe` 本身出现 380 / 460 / 650 nm 三个同步微秒衰减正吸收带（$\tau \approx 18\ \mu\text{s}$，归属 $^\text{3}\text{BNOSe}^*$ $T_1 \to T_n$）及 580 nm 基态漂白；
   - 加入 0.9 mM DPA 后，660 nm 处 $^\text{3}\text{BNOSe}^*$ 吸收的快速猝灭（$\tau_{\text{decay}} = 2.4\ \mu\text{s}$）与 425 / 455 nm 处 $^\text{3}\text{DPA}^*$ 新生 $T_1 \to T_n$ 吸收带的上升（$\tau_{\text{increase}} = 2.2\ \mu\text{s}$，随后慢衰减 $\tau_{\text{decay}} = 213\ \mu\text{s}$）严格同步；Stern-Volmer 拟合给出双分子猝灭速率 $k_q = 4.9\times 10^9\text{ M}^{-1}\text{ s}^{-1}$ 及 $\Phi_{\text{TTET}} = 85\%$，为 412 nm 通道的双分子 `BNOSe → DPA` 三重态传能提供了直接的中间体光谱证据。