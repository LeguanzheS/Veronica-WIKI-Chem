以下基于 Wiki 知识网络与原始 PDF 原页回查的协同取证结果，从激发态循环动力学、含硒成环化学键稳定性及跨场景分子筛选三个层面系统回答：

---

### 一、微观 $k_{\text{RISC}}$ 跃升与宏观延迟寿命/荧光产率的背离及参数可辨识性陷阱

#### 1. 跨文献配对体系的定量背离现象
在同主体配对的硫族/卤素重原子取代 MR-TADF 体系中，重原子增强自旋轨道耦合（SOC）往往在不显著改变单–三重态能隙 $\Delta E_{\text{ST}}$ 的前提下使表观 $k_{\text{RISC}}$ 跃升十余倍至近百倍，但有效延迟荧光寿命 $\tau_{\text{DF}}$ 仅缩短 2–4 倍，甚至出现总荧光量子产率停滞与直接电致发光（OLED）崩塌：

| 配对体系（介质/测试口径） | $\Delta E_{\text{ST}}$（eV） | $k_{\text{RISC}}$（$\text{s}^{-1}$）及提升倍数 | $\tau_{\text{DF}}$（$\mu\text{s}$）及缩短倍数 | $\Phi_{\text{PF}} / \Phi_{\text{DF}} / \Phi_{\text{PL}}$（%） | $k_r^S$（$10^7\ \text{s}^{-1}$）与 $k_{\text{ISC}}$（$10^8\ \text{s}^{-1}$） | 直接 OLED 效率与亮度边界 | 可核查出处 |
|---|---|---|---|---|---|---|---|
| **DBTBN → DBSeBN**（3 wt% p-PhBCzPh 膜） | $0.13 \to 0.13$（77 K 甲苯均 $0.11$） | $1.3\times 10^5 \to 1.11\times 10^7$（**85.4×**） | $20.8 \to 8.4$（**2.48×**） | $33/61/94 \to 1/89/90$ | $k_r^S: 9.4 \to 1.3$；$k_{\text{ISC}}: 1.9 \to 13.4$ | 3 wt% 直接器件：$\text{EQE}_{\max}=31.6\%\to 31.3\%$；1,000 cd/m²：$15.4\%\to 23.3\%$（保留率 $48.7\%\to 74.4\%$） | Wiki `chen-2025-dbsebn`、`risc-residence-bottleneck`；`chen-2025-dbsebn.pdf#page=4`（Table 1） |
| **mPXSe-BN → pPXSe-BN**（3 wt% pPhBCzPh 膜） | 活化能 $E_a^{\text{RISC}}: 134 \to 151\ \text{meV}$ | $3.70\times 10^4 \to 5.62\times 10^5$（**15.2×**） | $30.5 \to 10.0$（**3.05×**） | $77/20/97 \to 17/78/95$ | $k_r^S: 11.1 \to 6.19$；$k_{\text{ISC}}: 0.333 \to 3.09$ | 器件改用 pPhBCzPh/PO-T2T (1:1) 混合主体：$\text{EQE}_{\max}=33.1\%\to 31.7\%$；10,000 cd/m²：$13.5\%\to 18.8\%$（保留率 $40.8\%\to 59.3\%$） | Wiki `chen-2024-pxse-bn`、`risc-residence-bottleneck`；`chen-2024-pxse-bn.pdf#page=5`（Table 1） |
| **2PXZBN → 2PTZBN → BNSSe → BNSeSe**（1 wt% DMIC-TRZ 膜） | $0.15 \to 0.13 \to 0.12 \to 0.14$ | $0.043\times 10^6 \to 2.0\times 10^6$（**46.5×**） | $38.1 \to 20.7 \to 12.7 \to 9.9$（**3.85×**） | $\Phi_{\text{TADF}}: 28 \to 95$；$\Phi_{\text{PL}}: 71 \to 100$ | $k_r^S: 8.2 \to 2.6$；$k_{\text{ISC}}: 0.75 \to 4.9$ | 1 wt% 直接器件 $\text{EQE}_{\max}: 30.7\%\to 36.8\%$；1,000 cd/m²：$24.0\%\to 34.0\%$ | Wiki `hu-2022-bnsese-preprint`；`hu-2022-bnsese-preprint.pdf#page=3-5`（Table 1–2） |
| **DSBN → DSeBN**（2 wt% mCP 膜） | $0.10 \to 0.09$（77 K 甲苯） | $1.03\times 10^6 \to 1.98\times 10^6$（**1.92×**） | $1.36 \to 0.52$（**2.62×**） | $\Phi_{\text{PL}}: 93 \to 95$（$\Phi_{\text{DF}}: 74 \to 84$） | $k_r^S: 11.9 \to 14.9$；$k_{\text{ISC}}: 4.18 \to 11.3$ | 器件为 10 wt% TDBA-Ac 敏化超荧光（3 wt% 终端）：1,000 cd/m² EQE $17.28\%\to 25.05\%$ | Wiki `jin-2024-dsebn`、`risc-residence-bottleneck`；`jin-2024-dsebn.pdf#page=3,6-7`（Table 1–2） |
| **MR → Cl-MR → Br-MR**（10 wt% DPEPO 膜） | $0.13$ 均不变（甲苯均 $0.14$） | $2.8\times 10^4 \to 9.8\times 10^4 \to 5.9\times 10^5$（**21.1×**） | $39 \to 17 \to 9.9$（**3.94×**） | $70/5/75 \to 51/34/85 \to 13/63/76$ | $k_r^S: 15 \to 12 \to 13$；$k_{\text{ISC}}: 0.16 \to 0.98 \to 8.3$ | 直接 OLED（MR/Cl-MR 10 wt%，Br-MR 20 wt%）：$\text{EQE}_{\max}: 16\% \to 17\% \to \mathbf{4.2\%}$；$L_{\max}: 732 \to 209 \to \mathbf{10.3\ \text{cd/m}^2}$ | Wiki `lee-2022-halogen-mr`、`halogen-mr-upconversion-vs-oled`；`lee-2022-halogen-mr.pdf#page=4-6`（Tables 2–4） |

> **口径边界提示**：`mPXSe-BN/pPXSe-BN` 与 `DSBN/DSeBN` 的薄膜动力学测于单主体（`pPhBCzPh`、`mCP`），而 OLED 分别使用二元混合主体与 `TDBA-Ac` 敏化三元架构；`lee-2022-halogen-mr.pdf#page=6` Table 4 表注将 EL 峰统一标为 $100\ \text{cd/m}^2$ 已超出 `Br-MR` 最大亮度 $10.3\ \text{cd/m}^2$（且表注 `d` 存在 `1 cd m^-1` 排印笔误），须按原表口径边界保留。

#### 2. 激发态自旋循环动力学与“循环逃逸概率”定量解释
1. **单重态准稳态下的循环抵消机制**：
   在单组 $(S_1, T_1)$ 准稳态近似下（Wiki `risc-residence-bottleneck`），激子经 $T_1 \xrightarrow{\text{RISC}} S_1$ 回到单重态后，并非一次即辐射发光，而是面临辐射衰变（$k_r^S$）、内转换（$k_{\text{IC}}$）与正向回流（$k_{\text{ISC}}$）的分支竞争。激子离开 $S_1 \leftrightarrow T_1$ 自旋循环的概率（逃逸概率）为：
   $$p_{\text{逃逸}} = \frac{k_r^S + k_{\text{IC}}}{k_r^S + k_{\text{IC}} + k_{\text{ISC}}} = 1 - \Phi_{\text{ISC}}$$
   从而三重态宏观有效衰减率（即延迟寿命的倒数 $k_{\text{DF}} = 1/\tau_{\text{DF}}$）近似满足：
   $$\frac{1}{\tau_{\text{DF}}} \approx k_{\text{loss}}^T + k_{\text{RISC}} \cdot p_{\text{逃逸}}$$
   其中 $k_{\text{loss}}^T = k_r^T + k_{nr}^T$。重原子增强 SOC 时，不仅提升 $k_{\text{RISC}}$，也同步剧烈推高 $k_{\text{ISC}}$（甚至压低 $k_r^S$，如 `DBSeBN` 的 $k_r^S$ 由 $9.4\times 10^7$ 降至 $1.3\times 10^7\ \text{s}^{-1}$，`BNSeSe` 由 $8.2\times 10^7$ 降至 $2.6\times 10^7\ \text{s}^{-1}$），导致瞬时分量 $\Phi_{\text{PF}}$ 与逃逸概率 $p_{\text{逃逸}}$ 暴跌，部分甚至大部抵消了 $k_{\text{RISC}}$ 提升带来的 $\tau_{\text{DF}}$ 缩短收益。
2. **溴取代（`Br-MR`）产率停滞与直接 OLED 崩塌的双重机制**（`lee-2022-halogen-mr.pdf#page=4-6`, Tables 3–4）：
   - **动力学自旋捕获（Spin-cycling trapping）**：从 `MR` → `Cl-MR` → `Br-MR`，$k_{\text{ISC}}$ 暴增 **51.9 倍**（$1.6\times 10^7 \to 8.3\times 10^8\ \text{s}^{-1}$），而 $k_r^S$ 几乎停滞（$1.5\times 10^8 \to 1.3\times 10^8\ \text{s}^{-1}$），$k_{\text{IC}} = 4.1\times 10^7\ \text{s}^{-1}$。在 `Br-MR` 中，$S_1$ 分支比为 $\Phi_r^S = 13\%$、$\Phi_{\text{IC}} = 4\%$、$\Phi_{\text{ISC}} = \mathbf{83\%}$；当激子从 $T_1$ 返回 $S_1$ 后，**辐射发光概率仅为 11%（$\Phi_r^S\Phi_{\text{ISC}}$）、内转换 3.4%（$\Phi_{\text{IC}}\Phi_{\text{ISC}}$），而高达 69%（$\Phi_{\text{ISC}}^2$，是母体 `MR` 0.55% 的 125 倍）再次回流至 $T_1$**（`Cl-MR` 对应为 20%、3.6%、16%）。激子长期滞留于反复 $S_1 \leftrightarrow T_1$ 循环而无法有效辐射，导致总 $\Phi_{\text{PL}}$ 停滞在 76%（与母体 75% 持平）甚至不如 `Cl-MR`（85%）。
   - **弱 $\text{C–Br}$ 键解离崩塌**：在电致发光高电压驱动下（`Br-MR` 开启电压 $V_{\text{on}} = 5.0\ \text{V}$，对比 `MR` $4.0\ \text{V}$、`Cl-MR` $4.2\ \text{V}$），聚集的高能激子与极化激子能量逼近或超过 $\text{C–Br}$ 键解离能（$\text{BDE} = \mathbf{3.07\text{–}3.13\ \text{eV}}$，已接近 $S_1 = 2.71/2.79\ \text{eV}$；对比 $\text{C–Cl}$ 为 $3.93\text{–}3.97\ \text{eV}$，$\text{C–H}$ 为 $4.82\text{–}4.83\ \text{eV}$），引发电化学/激子致 $\text{C–Br}$ 断键降解，像素发光迅速衰减，导致 $\text{EQE}_{\max}$ 跌至 **4.2%**、$L_{\max}$ 崩塌至 **10.3 cd/m²**（`lee-2022-halogen-mr.pdf#page=5-6`, Table 4）。

#### 3. 验证循环抵消模型时的参数代数依赖（可辨识性）陷阱
绝大多数文献并非独立实测 $k_{\text{RISC}}$ 与 $k_{\text{ISC}}$，而是通过稳态/瞬态可观测量 $(\tau_{\text{PF}}, \tau_{\text{DF}}, \Phi_{\text{PF}}, \Phi_{\text{DF}})$ 在忽略 $k_{\text{IC}}^S$ 或 $k_{\text{loss}}^T$ 的假设下**代数反推**获得（Wiki `risc-residence-bottleneck`；具体公式可见 `song-2024-icz-bncz-rolloff.pdf#page=5` Table 1 脚注 j 及 `gou-bnczbr-upconversion-thesis.pdf#page=54` 式 3-2/3-3）：
$$k_{\text{ISC}} = \frac{1}{\tau_{\text{PF}}}(1 - \Phi_{\text{PF}}), \qquad k_{\text{RISC}} = \frac{\Phi_{\text{DF}}}{(1 - \Phi_{\text{PF}})\,\tau_{\text{DF}}\,\Phi_{\text{PF}}}, \qquad k_{nr}^T = \frac{1}{\tau_{\text{DF}}} - \Phi_{\text{PF}}\,k_{\text{RISC}}$$
由于 $k_{\text{RISC}}$ 与 $k_{nr}^T$ 本身就是由同一组 $(\tau_{\text{DF}}, \Phi_{\text{PF}}, \Phi_{\text{DF}})$ 联立反解出来的代数恒等式，若将反推得到的 $k_{\text{RISC}}$ 与 $p_{\text{逃逸}} \approx \Phi_{\text{PF}}$ 代回 $1/\tau_{\text{DF}} \approx k_{nr}^T + k_{\text{RISC}}\cdot\Phi_{\text{PF}}$ 去“验证”循环抵消模型，实际上只是**代数定义的同义反复（自我验证）**，参数之间存在严格共线与不可辨识性（identifiability）缺陷。要独立证伪或证实真实循环动力学，必须采用变温 TRPL 结合有激子布居标定的瞬态吸收（TA）光谱进行全局动力学拟合，并报告参数协方差与置信区间（Wiki `risc-residence-bottleneck`）。

---

### 二、含硒直接发光 OLED 的成环拓扑、效率滚降与运行寿命分化

#### 1. 三类含硒成环拓扑的器件效率滚降与实测 $\text{LT}_{50}$ 分化
将文献中三类典型含硒成环拓扑接入绿光（512–517 nm）`DMIC-TRZ` 主体直接发光 OLED（均在初始亮度 $L_0 = 1,000\ \text{cd/m}^2$ 下实测寿命）横向对比，可见高亮度滚降均被显著抑制，但器件工作寿命却跨越三个数量级（从数小时跃升至逾千小时）：

| 含硒拓扑类型与代表分子 | 薄膜 $k_{\text{RISC}}$（$\text{s}^{-1}$） | 直接器件 EL 峰 / FWHM（nm） | 峰值 EQE → 1,000 / 10,000 cd/m² EQE | 实测工作寿命（$L_0 = 1,000\ \text{cd/m}^2$） | 氧/硫对照寿命（同条件） | 可核查出处 |
|---|---|---|---|---|---|---|
| **母核内嵌折叠六元吩硒嗪环**：`BNSSe`、`BNSeSe` | `BNSSe`: $6.0\times 10^5$；`BNSeSe`: $2.0\times 10^6$（1 wt% DMIC-TRZ） | `BNSSe`: 515 / 50；`BNSeSe`: 512 / 48 | `BNSeSe`: **36.8% → 34.0% / 21.9%**（滚降极低）；`BNSSe`: 35.7% → 32.0% / 18.9% | `BNSeSe`: **4.1 h**；`BNSSe`: **4.8 h** | 硫 `2PTZBN`: **5.6 h**；氧 `2PXZBN`: **158 h** | Wiki `hu-2022-bnsese-preprint`、`bnsese-solution-vs-el-fwhm`；`hu-2022-bnsese-preprint.pdf#page=3-5`（Tables 1–2） |
| **外围六元含硒酮环（硒杂蒽酮）**：`BN-STO` | $1.2\times 10^5$（5 wt% DMIC-TRZ） | 517 / 34（CIE: 0.19, 0.70） | **40.1% → 28.1%**（1,000 cd/m²；100 cd/m² 为 39.0%） | `BN-STO`: **35 h** | 外围氧杂蒽酮 `BN-XTO`: **354 h**（40.1% vs 37.3%，1,000 cd/m² 18.6%） | Wiki `hu-2023-bnsto`、`selenium-peripheral-bridge-selenophene`；`hu-2023-bnsto.pdf#page=4-5`（Tables 1–2） |
| **稠合平面五元二苯并硒吩环**：`DBSe-BN` | $2.5\times 10^6$（3 wt% DMIC-TRZ） | 517 / **24**（CIE: 0.18, 0.73） | **38.8% → 33.7% / 25.5%**（100 cd/m² 为 37.4%） | 直接二元：**$\text{LT}_{50} = 1,341\ \text{h}$**，$\text{LT}_{90} = 84\ \text{h}$ | 同文敏化三元（+7 wt% $\text{Ir(ppy)}_3$）：$5,000\ \text{cd/m}^2$ 实测 $\text{LT}_{50} = 318\ \text{h}$（$\text{LT}_{90}=17\ \text{h}$）；按 $n=1.75$ 外推至 $1,000\ \text{cd/m}^2$ 为 $\text{LT}_{50}=5,310\ \text{h}$ | Wiki `liu-2026-dbse-bn`、`bnsese-solution-vs-el-fwhm`；`liu-2026-dbse-bn.pdf#page=5-7`（Tables 1–2） |

> 补充对照：`cheng-2026-bczbnss` 中的五元稠合体系 `BCzBNSSe`（1 wt% DMIC-TRZ 器件，520 nm / 27 nm，1,000 cd/m² EQE 31.2%）在初始 $1,000\ \text{cd/m}^2$ 下亦达到 $\text{LT}_{90} = 282\ \text{h}$（Wiki `cheng-2026-bczbnss`；`cheng-2026-bczbnss.pdf#page=7-8`）。

#### 2. 芳香性、$\text{C–Se}$ 键解离能（BDE）与成环张力/刚性的定量解释
`liu-2026-dbse-bn.pdf#page=2`（Fig. 1a 及 Table S2 引用）在 B3LYP/6-31G* 水平下对基态几何、核独立化学位移 $\text{NICS}(0)$ 与 $\text{C–Se}$ 键均裂解离能进行了直接定量对照（当前授权通道收录为基态计算值，激发态具体 BDE 数值**当前通道未记载该项**，原文指出高速率动力学抑制了湮灭生成易引发解离的高位激发态）：
1. **非芳香性六元环 vs Clar $\pi$-六隅体五元环**：
   - 六元含硒单元的 $\text{NICS}(0)$ 分别为 `PSeZ`（吩硒嗪）$= \mathbf{-0.06}$、`BSe` $= \mathbf{0.38}$、`STO`（硒杂蒽酮）$= \mathbf{1.19}$，均表现为**非芳香性**；
   - 五元二苯并硒吩单元 `DBSe` 的 $\text{NICS}(0) = \mathbf{-6.87}$，呈典型芳香性，符合 Clar 芳香 $\pi$-六隅体规则。
2. **$\text{C–Se}$ 键解离能（BDE）的梯度跃迁与寿命排序一一对应**：
   - `PSeZ`（内嵌折叠吩硒嗪）：$\text{BDE} = \mathbf{126.4\ \text{kJ/mol}}$ $\longrightarrow$ 对应 `BNSeSe` 仅 **4.1 h**（`BNSSe` 4.8 h）；
   - `STO`（外围六元硒杂蒽酮）：$\text{BDE} = \mathbf{166.9\ \text{kJ/mol}}$（`BSe` 为 $169.1\ \text{kJ/mol}$）$\longrightarrow$ 对应 `BN-STO` **35 h**（仍比氧对照 `BN-XTO` 354 h 缩短 10 倍）；
   - `DBSe`（稠合平面五元二苯并硒吩）：$\text{BDE} = \mathbf{277.9\ \text{kJ/mol}}$（超过 `PSeZ` 的 2.2 倍、较 `STO` 提升 +111 kJ/mol）$\longrightarrow$ 对应 `DBSe-BN` 跃升至 **1,341 h**。
3. **成环张力与几何刚性**：Se 原子半径显著大于 O/S，嵌入六元环会引发严重折叠构象与环张力，不仅削弱 $\text{C–Se}$ 键，还放大激发态结构弛豫，导致直接器件 EL 半峰宽展宽至 34–48 nm；而将 Se 纳入五元芳香环 `DBSe` 能有效释放大原子引发的成环张力、利用芳香稳定化强化 $\text{C–Se}$ 键并维持刚性平面骨架，将 EL FWHM 压窄至 24 nm，同时 $k_{\text{RISC}} = 2.5\times 10^6\ \text{s}^{-1}$ 抑制了三重态–三重态/极化子湮灭产生的高位激发态化学断键（`liu-2026-dbse-bn.pdf#page=2,5,7`）。

#### 3. 跨论文比较器件寿命时的条件边界
虽然三篇论文均采用绿光（512–517 nm）`DMIC-TRZ` 这一 TADF 活性主体及相同的传输/阻挡层序列，且实测寿命均以 $L_0 = 1,000\ \text{cd/m}^2$ 为基准，但跨文比较仍须标明以下边界：
- **发光层掺杂浓度差异**：`BNSeSe` 为 **1 wt%**（`hu-2022-bnsese-preprint.pdf#page=4`），`DBSe-BN` 为 **3 wt%**（`liu-2026-dbse-bn.pdf#page=5`），`BN-STO` 为 **5 wt%**（`hu-2023-bnsto.pdf#page=4`）。
- **空穴注入层（HIL）差异**：`BNSeSe` 器件 A–D 为 `ITO/TAPC (30 nm)/TCTA (15 nm)/mCBP (10 nm)/EML (50 nm)/POT2T (20 nm)/ANT-BIZ (30 nm)/Liq (2 nm)/Al`，未列 `HAT-CN`；而 `BN-STO`（注明含 `HAT-CN`）与 `DBSe-BN`（明确为 `HAT-CN (5 nm)`）均引入了 `HAT-CN` HIL（注：`hu-2023-bnsto.pdf#page=4` 正文中存在将 `TCTA` 误印为 `TATC` 的笔误）。
- **实测 vs 外推及主体泛化边界**：必须区分直接二元器件在 $1,000\ \text{cd/m}^2$ 下的**实测值**（1,341 h）与 `Ir(ppy)3` 敏化三元器件在 $5,000\ \text{cd/m}^2$ 实测（318 h）后按加速因子 $n=1.75$ **外推**至 $1,000\ \text{cd/m}^2$ 的数值（5,310 h）；此外 `liu-2026-dbse-bn.pdf#page=5` 亦在宽带隙非 TADF 主体 `SiTrzCz2` 中制备对照器件以排除单一主体架构偶然性。

---

### 三、电致发光与光化学上转换的反向筛选、归一化口径及双通道鉴别

#### 1. 溴重原子在直接 OLED 与双组分 TTA-UC 中的反向筛选与动力学逻辑
- **直接 OLED 的死穴恰是 TTA-UC 的优势**：在直接 OLED（如 `Br-MR`）中，高效电致发光需要单重态辐射通道胜出（高 $k_r^S$、高 $p_{\text{逃逸}}$），溴原子导致 $k_{\text{ISC}}$ 暴涨至 $8.3\times 10^8\ \text{s}^{-1}$、$\Phi_{\text{PF}}$ 跌至 13%、激子在自旋循环中滞留并因弱 $\text{C–Br}$ 键降解（`lee-2022-halogen-mr.pdf#page=4-6`）。相反，在双组分三重态–三重态湮灭光化学上转换（TTA-UC）中，光敏剂本身**无需辐射发光**，其核心使命是高效生成三重态并经三重态–三重态能量转移（TTET）传递给湮灭剂。
- **定量逆袭实例（`BNCz` vs `BNCzBr` + `TIPS-Nph`）**：
  在脱氧甲苯溶液（$10^{-5}\ \text{M}$ 光敏剂，$\lambda_{\text{ex}} = 450\ \text{nm}$，配体湮灭剂 `TIPS-Nph`）中（Wiki `gou-bnczbr-upconversion-thesis`、`halogen-mr-upconversion-vs-oled`；`gou-bnczbr-upconversion-thesis.pdf#page=4,54-58`, Table 3.4）：
  - 引入溴原子（内重原子效应 iHAE）后，`BNCzBr` 的 $k_{\text{ISC}}$ 较 `BNCz` 提升 **11.5 倍**（$8.6\times 10^7 \to 99.3\times 10^7\ \text{s}^{-1}$），$k_r^S$ 下降约 10 倍（$7.3\times 10^7 \to 0.7\times 10^7\ \text{s}^{-1}$），使自身荧光量子产率 $\Phi_{\text{PL}}$ 从 **0.86** 暴跌至 **0.16**（$\Phi_p: 0.46 \to 0.01$，$\Phi_d: 0.40 \to 0.15$）；
  - 但其系间窜越效率 $\Phi_{\text{ISC}}$ 却从 **0.54** 跃升至 **0.99**（单线态氧量子产率 $\Phi_\Delta = 0.84$），与 `TIPS-Nph` 保持高效 TTET（$k_{\text{TTET}} = 1.18\times 10^{11}\ \text{L}\cdot\text{mol}^{-1}\cdot\text{s}^{-1}$，延迟寿命达 $1.0\ \text{ms}$），使上转换阈值功率密度 $I_{\text{th}}$ 从 $60.3\ \text{mW/cm}^2$ 降至 **$9.8\ \text{mW/cm}^2$**，归一化上转换量子产率 $\Phi'_{\text{UC}}$ 从 `BNCz` 的 **1.7%** 逆袭飙升逾 **7 倍**至 **12.5%**。
- **跨步长瓶颈对照**：同理，在 `BN-2O` / `BN-2S` / `BN-2Se` + `1,4-DTNA`（464 nm 激发，0.1 / 1.5 mmol/L，氩饱和邻二甲苯）中，三者 TTET 效率为 $98.7\% > 98.2\% > 96.0\%$（与上转换产率排序完全相反），真正决定最终 $\Phi_{\text{UC}}$ 从 $3.9\% \to 5.9\% \to 8.7\%$（$I_{\text{th}}$ 从 $15 \to 6.2 \to 1.7\ \text{mW/cm}^2$）的是敏化剂自身 $\Phi_{\text{ISC}}$（$39.4\% \to 74.7\% \to 95.0\%$）、激发波长摩尔消光系数（$14,100 \to 17,800 \to 22,000\ \text{L}\cdot\text{mol}^{-1}\cdot\text{cm}^{-1}$）以及避免 `BN-2O` 与受体仅 $0.21\ \text{eV}$ 能级差引发的反向 TTET 损耗（Wiki `wei-bn2-heavy-upconversion`、`tta-quantum-yield-convention`；`wei-bn2-heavy-upconversion.pdf#page=1,6-7`）。

#### 2. 两种理论上限归一化口径与外重原子效应（eHAE）的影响
1. **两种理论上限归一化口径（严禁跨口径直接比大小）**（Wiki `tta-quantum-yield-convention`）：
   - **原始双光子理论上限 50%（$\Phi_{\text{UC}} \le 50\%$）**：因两个低能光子最多湮灭产生一个高能光子。如 `BN-2O/2S/2Se + 1,4-DTNA`（$3.9\% / 5.9\% / 8.7\%$，`wei-bn2-heavy-upconversion.pdf#page=1`）及近红外 `BNS`（721 nm 激发）配对 `perylene` / `TIPS-BEA`（$\Phi_{\text{UC}} = 1.5\% / 2.9\%$，$I_{\text{th}} = 125 / 165\ \text{mW/cm}^2$，`li-2023-bns-upconversion.pdf#page=3-4`）采用此口径。
   - **乘 2 归一化上限 100%（$\Phi'_{\text{UC}} = 2\Phi_{\text{UC}} \le 100\%$）**：如 `BN-2Cz + 1,4-DTNA`（517 nm 激发，$\Phi'_{\text{UC}} = 8.6\%$，`wei-2022-green-uv-upconversion.pdf#page=7`）及 `BNCz/BNCzBr + TIPS-Nph`（$1.7\% / 12.5\%$，`gou-bnczbr-upconversion-thesis.pdf#page=4,56`）采用此口径。若不对齐口径直接比较（如 `BN-2Se` 的 $8.7\%$ 折合 100% 口径实为 **17.4%**），会引入整整两倍的系统偏差。
2. **内重原子效应（iHAE）vs 外重原子效应（eHAE）的迥异效果**（`gou-bnczbr-upconversion-thesis.pdf#page=56-58`, Fig. 3.11–3.12）：
   不同于共价键合溴原子的 iHAE 正向提升 TTA-UC，通过卤代溶剂引入 eHAE 对 `BNCzBr/TIPS-Nph` 体系产生**净负面影响**：在 `1,2,4-三氯苯`（TCB）与`溴苯`（BrB）中，强 eHAE 直接**严重猝灭湮灭剂 `TIPS-Nph` 自身的荧光发射**；即便在未明显猝灭 `TIPS-Nph` 荧光的`氯苯`（ClB）中，更高溶剂极性导致 `BNCzBr` 的摩尔消光系数（降至 $1.81\times 10^4\ \text{L}\cdot\text{mol}^{-1}\cdot\text{cm}^{-1}$）与 $\Phi_\Delta$（由甲苯中的 $0.84$ 降至 $0.71$）双双下降，使 $\Phi'_{\text{UC}}$ 从脱氧甲苯中的 **12.5%** 跌至氯苯中的 **8.9%**。

#### 3. 红光激发含硒体系双上转换发射带的多维鉴别判据与假阳性 TADF 排除
在 `BNOSe`（$0.02\ \text{mM}$，$S_1 = 2.01\ \text{eV}$ / $617\ \text{nm}$，$T_1 = 1.75\ \text{eV}$ / $710\ \text{nm}$）+ `DPA`（$0.9\ \text{mM}$，$E_{T_1} = 1.72\text{–}1.76\ \text{eV}$）的脱氧 1,2-二甲苯体系中，以 $\lambda_{\text{ex}} = 640\ \text{nm}$（$1.94\ \text{eV}$）红光激发时，同时观测到 **412 nm（$3.01\ \text{eV}$）** 与 **617 nm（$2.01\ \text{eV}$）** 两条反斯托克斯发射带（Wiki `yi-bnose-dual-thesis`、`halogen-mr-upconversion-vs-oled`；`yi-bnose-dual-thesis.pdf#page=3,49-54`）。必须通过以下五维实验判据严格区分双分子 TTA-UC（412 nm）与单分子单光子吸收上转换 SPA-UC（617 nm），并排除假阳性延迟荧光（TADF）：

1. **氧气敏感性对照（Ar vs Air）**（`yi-bnose-dual-thesis.pdf#page=49,53-54`, Fig. 4.11）：
   - 412 nm 带在空气中**被 $\text{O}_2$ 完全猝灭**，证明其依赖长寿命三重态中间体（归属双分子 **TTA-UC**）；
   - 617 nm 带在空气与 Ar 条件下强度**几乎无变化（对氧不敏感）**，直接排除三重态介导的 TTA 或 TADF 贡献。
2. **激发功率密度依赖的双对数斜率**（`yi-bnose-dual-thesis.pdf#page=51-52`, Fig. 4.7e–f）：
   - 412 nm 带呈现 TTA 特征的二次方至线性过渡（双对数斜率由低功率区的 **2.08** 随功率增大降至 **1.68**，反映双分子双光子过程）；
   - 617 nm 带在整个功率范围内保持严格线性（双对数斜率 **$= 1.06$**），证实为单光子吸收（**SPA-UC**）过程。
3. **变温光致发光与热活化能标定（Arrhenius 分析）**（`yi-bnose-dual-thesis.pdf#page=52-53`, Fig. 4.10）：
   - 在空气条件下于 190–300 K 测得 617 nm 发射随温度升高而增强，Arrhenius 拟合给出活化能 $E_a = \mathbf{0.06\ \text{eV}}$，与激发光子能量（$640\ \text{nm}, 1.94\ \text{eV}$）和 $0\text{–}0$ 跃迁能（$617\ \text{nm}, 2.01\ \text{eV}$）之差 $\mathbf{0.07\ \text{eV}}$ 高度吻合，确证其源于基态热布居高振动态（$v=1$）吸收单光子跃迁至 $S_1$ 的“热吸收带”SPA-UC。
4. **瞬态时间分辨荧光（TR-PL）与能隙校验排除假阳性 TADF**（`yi-bnose-dual-thesis.pdf#page=49-50`, Fig. 4.4b & 4.5）：
   - 单独测定脱氧 `BNOSe`（$0.01\ \text{mM}$, $\lambda_{\text{ex}} = 470\ \text{nm}$）的 TR-PL 衰减曲线**未检出任何微秒级延迟荧光组分**，且其 $\Delta E_{\text{ST}}$ 高达 **0.26 eV**（$2.01\ \text{eV}$ vs $1.75\ \text{eV}$），热力学与动力学上均不支持有效 TADF，防止将 617 nm 上转换发射误判为 TADF。
5. **瞬态吸收（TA）中间体追踪与 Stern–Volmer 双分子猝灭动力学**（`yi-bnose-dual-thesis.pdf#page=51-52`, Fig. 4.8–4.9）：
   - 532 nm 纳秒瞬态吸收显示，加入 $0.9\ \text{mM}$ `DPA` 后，$^{3}\text{BNOSe}^*$ 特征三重态吸收（460 nm、650 nm；单独寿命 $18\ \mu\text{s}$）被快速猝灭（660 nm 衰减寿命 $\tau_{\text{decay}} = 2.4\ \mu\text{s}$，Stern–Volmer 猝灭速率 $k_q = 4.9\times 10^9\ \text{M}^{-1}\cdot\text{s}^{-1}$，$\Phi_{\text{TTET}} = 85\%$），同步伴随 $^{3}\text{DPA}^*$ 的 $T_1 \to T_n$ 新吸收带（425 nm、455 nm）上升（$\tau_{\text{increase}} = 2.2\ \mu\text{s}$）及长寿命衰减（$\tau_{\text{decay}} = 213\ \mu\text{s}$），直接锚定了 412 nm 发射的敏化–湮灭双分子传能链路。（此外，Wiki `halogen-mr-upconversion-vs-oled` 亦提醒：若利用 $I_{\text{TTA-UC}}/I_{\text{SPA-UC}}$ 作比率型氧传感，因前者呈二次功率依赖而后者呈线性依赖，实际应用必须先完成激发功率密度标定。）