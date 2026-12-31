# 重原子修饰硼氮多重共振（MR-TADF）体系的激发态循环动力学、化学键稳定性与跨场景反向筛选

> 说明：以下全部实验/计算数值、测量条件、单位与原始排印/口径警示均经 Wiki 知识页与授权原始 PDF 原页回查双重核实。对于当前通道中未记载或未抽提的底层细分参数，均逐项明确标示“当前通道未记载该项”。文末标注格式统一采用：**Wiki `slug`（脚注/数据库记录）｜原始 PDF 文件名 `#page=N` 及表/图号**。

---

## 一、微观 $k_{\mathrm{RISC}}$ 跃升与宏观延迟寿命/荧光产率的背离

### 1.1 多组同篇配对实验体系的定量对照

在保持 $\Delta E_{\mathrm{ST}}$ 基本不变的前提下，引入硒、氯、溴重原子或改变含硒基团共轭位点虽可使表观反向系间窜越速率常数 $k_{\mathrm{RISC}}$ 跃升数倍至逾八十倍，但有效延迟荧光寿命 $\tau_{\mathrm{DF}}$ 往往仅缩短约 $2\text{–}4$ 倍。表 1 汇总了五组经 PDF 原表核实的同篇配对数据（另附敏化体系 `DSBN/DSeBN` 与卤素体系 `MR/Cl-MR/Br-MR` 作为边界与极端对照）：

| 同篇配对体系（介质与掺杂条件） | $\Delta E_{\mathrm{ST}}$ (eV) | $\tau_{\mathrm{PF}}$ (ns) | $\tau_{\mathrm{DF}}$ ($\mu$s) | $\Phi_{\mathrm{PL}}$ / $\Phi_{\mathrm{PF}}$ / $\Phi_{\mathrm{DF}}$ (%) | $k_r^S$ ($10^7\text{ s}^{-1}$) | $k_{\mathrm{ISC}}$ ($10^8\text{ s}^{-1}$) | $k_{\mathrm{RISC}}$ ($10^5\text{ s}^{-1}$) | $k_{\mathrm{RISC}}$ 增幅 / $\tau_{\mathrm{DF}}$ 缩短倍数 | 器件效率保留率与口径边界 |
|---|---:|---:|---:|---|---:|---:|---:|---:|---|
| **DBTBN → DBSeBN**<br>（3 wt% p-PhBCzPh 膜） | 0.13 → 0.13 | 3.5 → 0.7 | 20.8 → 8.4 | 94 / 33 / 61 →<br>90 / 1 / 89 | 9.4 → 1.3 | 1.9 → 13.4 | 1.3 → 111 | **85.4× / 2.48×** | 3 wt% 直接器件 EQE$_{\max}$：31.6% → 31.3%（摘要将 DBSeBN 写作 31.6%）；1,000 cd m$^{-2}$：15.4% → 23.3%（保留率 **48.7% → 74.4%**）；$L_{\max}$：8,529 → 12,156 cd m$^{-2}$ |
| **BCzS-G → BCzSe-G**<br>（3 wt% DMIC-TRZ 膜） | 0.17 → 0.17 | 5.2 → 2.1 | 32 → 12 | 99 / 35 / 64 →<br>99 / 0.9 / 98 | 5.0 → 0.5 | 0.9 → 4.9 | 1.2 → 98 | **81.7× / 2.67×** | 非敏化直接器件 EQE$_{\max}$：31.8% → 33.2%；1,000 cd m$^{-2}$：24.0% → 30.3%（保留率 **75.5% → 91.3%**）；10,000 cd m$^{-2}$：12.4% → 21.8% |
| **mPXSe-BN → pPXSe-BN**<br>（3 wt% pPhBCzPh 膜） | —（原表未列；$E_a^{\mathrm{RISC}}$=134 / 151 meV） | 6.9 → 2.7 | 30.5 → 10.0 | 97 / 77 / 20 →<br>95 / 17 / 78 | 11.1 → 6.19 | 0.333 → 3.09 | 0.370 → 5.62 | **15.2× / 3.05×** | 动力学为单主体膜，器件改用 pPhBCzPh:PO-T2T（1:1）3 wt% 二元混合主体：EQE$_{\max}$ 33.1% → 31.7%，10,000 cd m$^{-2}$ 13.5% → 18.8%（**40.8% → 59.3%**）；1 wt% 三元主体（含 DspiroAc-TRZ）37.1% / 20.4% 不可混作同组配对 |
| **BN-XTO → BN-STO**<br>（5 wt% DMIC-TRZ 膜） | 0.08 → 0.13 | 7.1 → 5.4 | 57.1 → 25.3 | 93 / 54* / 39 →<br>96 / 31* / 65 | 7.6 → 5.7 | 0.59 → 1.25 | 0.30 → 1.20 | **4.00× / 2.26×** | 5 wt% 直接器件 EQE$_{\max}$：37.3% → 40.1%；1,000 cd m$^{-2}$：18.6% → 28.1%（**49.9% → 70.1%**）；但同为 $L_0$=1,000 cd m$^{-2}$ 下实测 LT50 **354 h → 35 h**（*注：$\Phi_{\mathrm{PF}}$ 系由 $\Phi_{\mathrm{PL}}-\Phi_{\mathrm{TADF}}$ 推算） |
| **DSBN → DSeBN**<br>（2 wt% mCP 膜） | 0.10 → 0.09<br>（甲苯 77 K） | 1.59 → 0.74 | 1.36 → 0.52<br>（结论段写 0.56） | 93 → 95（膜；甲苯 95 → 98）；Table 1 未分列 $\Phi_{\mathrm{PF}}/\Phi_{\mathrm{DF}}$ | 11.9 → 14.9 | 4.18 → 11.3 | 10.3 → 19.8 | **1.92× / 2.62×** | 器件为蒸镀 TDBA-Ac 敏化（10 wt% 敏化剂，终端 3 wt% 见 Wiki 口径）：EQE$_{\max}$ 32.08% → 35.31%，1,000 cd m$^{-2}$ 17.28% → 25.05%（**53.9% → 70.9%**）。此组 $\tau_{\mathrm{DF}}$ 缩短幅度大于 $k_{\mathrm{RISC}}$ 倍数，且测试环境与器件不同，不能与上述直接器件直接回归 |
| **MR → Cl-MR → Br-MR**<br>（10 wt% DPEPO 膜） | 0.13 / 0.13 / 0.13<br>（甲苯均 0.14） | 4.6 → 4.1 → 1.0 | 39 → 17 → 9.9 | 75 / 70 / 5 →<br>85 / 51 / 34 →<br>76 / 13 / 63 | 15 → 12 → 13 | 0.16 → 0.98 → 8.3 | 0.28 → 0.98 → 5.9 | Cl: **3.50× / 2.29×**<br>Br: **21.1× / 3.94×** | 直接 OLED（MR/Cl-MR 为 10 wt%，Br-MR 因过暗改 20 wt%）：EQE$_{\max}$ **16% → 17% → 4.2%**，$L_{\max}$ **732 → 209 → 10.3 cd m$^{-2}$**，$V_{\mathrm{on}}$ 4.0 → 4.2 → 5.0 V |

**出处核查**：
- `DBTBN`/`DBSeBN`：`chen-2025-dbsebn`、`risc-residence-bottleneck`（[^2]）｜`chen-2025-dbsebn.pdf#page=4`（Table 1、Fig. 3）、`#page=5`（Fig. 4）、`#page=6`（Table 2）。
- `BCzS-G`/`BCzSe-G`：`zhang-2026-selenophene`、`selenium-peripheral-bridge-selenophene`（[^3]）｜`zhang-2026-selenophene.pdf#page=5`（Table 1）、`#page=7`（Table 2）。
- `mPXSe-BN`/`pPXSe-BN`：`chen-2024-pxse-bn`、`risc-residence-bottleneck`（[^3]）｜`chen-2024-pxse-bn.pdf#page=4–5`（Table 1、$E_a^{\mathrm{RISC}}$ 正文及器件配方；`pPXSe-BN` $S_1\text{–}T_4$ SOC = 3.06 cm$^{-1}$、Se 占空穴轨道 15.11%，`mPXSe-BN` = 0.90 cm$^{-1}$、9.19%）、`#page=7`（结论）。
- `BN-XTO`/`BN-STO`：`hu-2023-bnsto`、`selenium-peripheral-bridge-selenophene`（[^1][^5]）｜`hu-2023-bnsto.pdf#page=4`（Table 1）、`#page=5`（Table 2 及脚注 `[i]`）。
- `DSBN`/`DSeBN`：`jin-2024-dsebn`、`risc-residence-bottleneck`（[^4]）｜`jin-2024-dsebn.pdf#page=3`（Table 1）、`#page=6`（正文）、`#page=7`（Table 2）。
- `MR`/`Cl-MR`/`Br-MR`：`lee-2022-halogen-mr`、`halogen-mr-upconversion-vs-oled`（[^1][^5]）｜`lee-2022-halogen-mr.pdf#page=3`（Table 1 SOC）、`#page=4`（Table 2、Table 3）、`#page=5–6`（正文与 Table 4）。

**异常排印警示（Lee 2022 Table 4）**：`lee-2022-halogen-mr.pdf#page=6` Table 4 脚注 `b` 将三支器件的 EL 峰位统一标注为“at 100 cd m$^{-2}$”，但 `Br-MR` 的实测最大亮度 $L_{\max}$ 仅为 **10.3 cd m$^{-2}$**；脚注 `d` 还将 `EQE_max` 单位误印为“at 1 cd m$^{-1}$”（应为 m$^{-2}$）。跨库引用必须保留该原表排印异常说明。

---

### 1.2 单重态准稳态逃逸概率与 $S_1 \leftrightarrow T_1$ 自旋循环分支比模型

在仅考虑单一 $S_1/T_1$ 对、且 $S_1$ 弛豫远快于 $T_1$（准稳态近似）的动力学框架下，激子由 $T_1$ 经 RISC 跃迁回 $S_1$ 后，**“跨越一次 $T_1 \to S_1$”并不等于“永久逃离自旋循环”**。激子从 $S_1$ 逃离循环（发生辐射衰减或单重态内转换/非辐射衰减）的概率（分支比）为：

$$p_{\mathrm{escape}} \approx \frac{k_r^S + k_{nr}^S}{k_r^S + k_{nr}^S + k_{\mathrm{ISC}}} = 1 - \Phi_{\mathrm{ISC}}, \qquad p_{\mathrm{escape}}^{\mathrm{rad}} = \frac{k_r^S}{k_r^S + k_{nr}^S + k_{\mathrm{ISC}}} = \Phi_r^S$$

由此，三重态有效衰减速率 $k_d = 1/\tau_{\mathrm{DF}}$ 满足：

$$k_d \approx k_{\mathrm{loss}}^T + k_{\mathrm{RISC}}\cdot p_{\mathrm{escape}}$$

重原子取代不仅强化了 $T_1 \to S_1$（提高 $k_{\mathrm{RISC}}$），同时因 SOC 增强往往同步**急剧拉高 $k_{\mathrm{ISC}}$**，有时还伴随着**压低辐射跃迁速率 $k_r^S$**（如长程电荷转移成分增加或跃迁偶极矩降低）：
1. **DBTBN → DBSeBN（双管齐下压低逃逸概率）**：$k_{\mathrm{ISC}}$ 增加 **7.05 倍**（$1.9\times 10^8 \to 1.34\times 10^9\text{ s}^{-1}$），同时 $k_r^S$ 降至原来的 **0.138 倍**（$9.4\times 10^7 \to 1.3\times 10^7\text{ s}^{-1}$）。这使瞬时荧光产率 $\Phi_{\mathrm{PF}}$ 由 33% 坍缩至 **1%**，延迟组分 $\Phi_{\mathrm{DF}}$ 由 61% 飙升至 **89%**，纯辐射逃逸分支 $p_{\mathrm{escape}}^{\mathrm{rad}} = k_r^S/(k_r^S + k_{\mathrm{ISC}})$ 由 **0.331** 骤降 **34.5 倍**至 **0.0096**（若计入非辐射项，$\Phi_{\mathrm{PL}}$ 由 94% 降至 90%，$p_{\mathrm{escape}}$ 仍仅约 **0.011** 量级）。因此即使 $k_{\mathrm{RISC}}$ 提升 **85.4 倍**，乘积 $k_{\mathrm{RISC}} \cdot p_{\mathrm{escape}}$ 仅增长约 **2.5 倍**，与实测 $k_d$ 由 $4.8\times 10^4$ 升至 $1.19\times 10^5\text{ s}^{-1}$（$\tau_{\mathrm{DF}}$ 缩短 **2.48 倍**）处于同一量级（`chen-2025-dbsebn.pdf#page=4`；`risc-residence-bottleneck` [^2]）。
2. **BCzS-G → BCzSe-G（五元二苯并硒吩体系的同向证据）**：3 wt% DMIC-TRZ 膜中 $\Delta E_{\mathrm{ST}}$ 同为 0.17 eV，$k_r^S$ 下降 **10 倍**（$5.0\times 10^7 \to 0.5\times 10^7\text{ s}^{-1}$），$k_{\mathrm{ISC}}$ 升 **5.44 倍**（$0.9\times 10^8 \to 4.9\times 10^8\text{ s}^{-1}$），$\Phi_{\mathrm{PF}}$ 由 35% 降至 **0.9%**、$\Phi_{\mathrm{DF}}$ 由 64% 升至 **98%**，$p_{\mathrm{escape}}^{\mathrm{rad}}$ 由 **0.357** 跌至 **0.0101**，抵消了 $k_{\mathrm{RISC}}$ **81.7 倍** 的增长，使 $\tau_{\mathrm{DF}}$ 仅缩短 **2.67 倍**（32 → 12 $\mu$s）（`zhang-2026-selenophene.pdf#page=5` Table 1）。
3. **mPXSe-BN → pPXSe-BN（位点异构改变循环回流）**：$k_{\mathrm{ISC}}$ 升 **9.28 倍**（$3.33\times 10^7 \to 3.09\times 10^8\text{ s}^{-1}$），$k_r^S$ 降 **0.558 倍**（$1.11\times 10^8 \to 6.19\times 10^7\text{ s}^{-1}$），$\Phi_{\mathrm{PF}}/\Phi_{\mathrm{DF}}$ 由 77%/20% 翻转至 17%/78%，$p_{\mathrm{escape}}^{\mathrm{rad}}$ 由 **0.769** 降至 **0.167**（计入表 1 所列 $k_{nr}^T = 4.25\times 10^3 / 6.01\times 10^3\text{ s}^{-1}$ 后，$k_{\mathrm{RISC}}\cdot p_{\mathrm{escape}} + k_{nr}^T$ 分别精准吻合 $k_d$ = $3.28\times 10^4$ 与 $1.00\times 10^5\text{ s}^{-1}$），故 $k_{\mathrm{RISC}}$ 增 **15.2 倍** 仅换来 $\tau_{\mathrm{DF}}$ 缩短 **3.05 倍**（`chen-2024-pxse-bn.pdf#page=5` Table 1；`risc-residence-bottleneck` [^3]）。
4. **MR → Cl-MR → Br-MR（“溴化死循环”与发光停滞）**：Lee 与 Hong（2022）在 Table 3 直接给出了 $S_1 \leftarrow T_1$ 回填后各出口的二次分支比（假定 $\Phi_{\mathrm{RISC}}=1$）（`lee-2022-halogen-mr.pdf#page=4–5`）：
   - **MR**：$\Phi_r^S = 70\%$，$\Phi_{\mathrm{IC}} = 23\%$，$\Phi_{\mathrm{ISC}} = 7\%$；经一次 ISC 后返回 $S_1$ 的辐射/IC/再回流概率（$\Phi_r^S\Phi_{\mathrm{ISC}}$ / $\Phi_{\mathrm{IC}}\Phi_{\mathrm{ISC}}$ / $\Phi_{\mathrm{ISC}}^2$）分别为 **5% / 1.7% / 0.55%**；总逃逸概率 $p_{\mathrm{escape}} = 1 - \Phi_{\mathrm{ISC}} = \mathbf{93\%}$。
   - **Cl-MR**：$\langle S_1|\hat{H}_{\mathrm{SO}}|T_2\rangle$ 由 0.19 升至 0.68 cm$^{-1}$；$\Phi_r^S = 51\%$，$\Phi_{\mathrm{IC}} = 9\%$，$\Phi_{\mathrm{ISC}} = 40\%$；二次概率为 **20% / 3.6% / 16%**（分别增至 MR 的 4 / 2.1 / 29 倍）；总 $p_{\mathrm{escape}} = \mathbf{60\%}$。由于 $k_{\mathrm{IC}}$ 从 $5.0\times 10^7$ 降至 $2.2\times 10^7\text{ s}^{-1}$ 且动力学平衡，$\Phi_{\mathrm{PL}}$ 得以从 75% **净增至 85%**，器件 EQE$_{\max}$ 微升至 17%。
   - **Br-MR**：$\langle S_1|\hat{H}_{\mathrm{SO}}|T_1\rangle$ 由 0.06 升至 0.19 cm$^{-1}$，$\langle S_1|\hat{H}_{\mathrm{SO}}|T_2\rangle$ 激增至 **2.21 cm$^{-1}$**（Table 1）；$k_{\mathrm{ISC}}$ 猛增 **51.9 倍**（$1.6\times 10^7 \to 8.3\times 10^8\text{ s}^{-1}$），$\Phi_{\mathrm{ISC}}$ 高达 **83%**，而 $k_r^S$ 维持 $1.3\times 10^8\text{ s}^{-1}$、$k_{\mathrm{IC}}$ 反而回升至 $4.1\times 10^7\text{ s}^{-1}$。经一次 ISC 后返回 $S_1$ 的**辐射仅 11%、IC 3.4%，而再次回流 $T_1$ 的概率高达 69%（为 MR 的 125 倍！）**。总 $p_{\mathrm{escape}}$ 跌至 **17%**（较 MR 降低 5.47 倍），从而将 $k_{\mathrm{RISC}}$ 的 **21.1 倍** 增幅折损为 $\tau_{\mathrm{DF}}$ 仅缩短 **3.94 倍**（$21.1/5.47 \approx 3.86 \approx 3.94$）。**激发态长期被困于 $S_1 \leftrightarrow T_1$ 往返空转**，叠加每轮回返的小额非辐射损耗（$\Phi_{\mathrm{IC}}$ 累积），使 $\tau_{\mathrm{DF}}$ 虽大幅缩短、$\Phi_{\mathrm{DF}}$ 飙升至 63%，**总 $\Phi_{\mathrm{PL}}$ 却停滞在 76%**（相对 MR 的 75% 无实质提升）。
5. **Br-MR 直接 OLED 效率与最大亮度崩塌的双重机制（动力学空转 + C–Br 弱键电致解离）**：动力学停滞至多解释 $\Phi_{\mathrm{PL}}$ 停留在 76%，但绝不足以解释 Br-MR 器件 EQE$_{\max}$ 从 16–17% 崩塌至 **4.2%**、$L_{\max}$ 从 732 / 209 cd m$^{-2}$ 暴跌至 **10.3 cd m$^{-2}$** 且像素在 >5 V 时逐渐熄灭。Lee 等（2022）计算了三个取代位点的均裂键解离能（BDE，`lee-2022-halogen-mr.pdf#page=5–6` Table 4 & Fig. 4e）：
   - **MR（C–H）**：**4.82 / 4.82 / 4.83 eV**（约 4.8 eV）；
   - **Cl-MR（C–Cl）**：**3.97 / 3.93 / 3.96 eV**（约 3.9 eV）；
   - **Br-MR（C–Br）**：**3.13 / 3.07 / 3.11 eV**（约 3.1 eV）。
   由于 Br-MR 的 C–Br BDE（3.07–3.13 eV）**已逼近其自身 $S_1$ 激子能量（溶液 2.79 eV / 薄膜 2.71 eV）**，在电致发光高电压（≥5 V）与长时间 $S_1 \leftrightarrow T_1$ 滞留累积的高能激子/极化子环境下，C–Br 键极易发生不可逆均裂降解；Cl-MR 的 C–Cl BDE（~3.9 eV）介于两者之间，故低电压 EQE$_{\max}$ 略升至 17%，但高电压下同样滚降严重、$L_{\max}$ 降至 209 cd m$^{-2}$。这一结论得到独立预印本 `xu-preprint-pcp-bromine`（2026）的交叉印证：在 [2.2]对环芳烷桥连母体 `PCP-tCzBN`（2 wt% 旋涂 26DCzPPy 膜）引入拟间位（`pm-PCP-tCzBN-Br`）和拟邻位（`po-PCP-tCzBN-Br`）穿空间溴原子后，虽然 $\tau_{d,\mathrm{avg}}$ 由 62.5 $\mu$s 缩短至 54.1 / 40.0 $\mu$s、$k_{\mathrm{RISC}}$ 由 $2.8\times 10^4$ 升至 $4.1\times 10^4$ / $5.3\times 10^4\text{ s}^{-1}$（约 1.9 倍），但 2 wt% 直接 OLED 的 EQE$_{\max/100/1000}$ 反而由 `PCP-tCzBN` 的 **29.0 / 24.8 / 12.7%** 全线跌落至 `po-Br` 的 **24.0 / 18.4 / 8.24%** 与 `pm-Br` 的 **21.2 / 19.1 / 5.6%**，滚降毫无缓解，作者亦归因于 C–Br 键稳定性不利影响（`xu-preprint-pcp-bromine.pdf#page=1, 13–15, 18` Table 1–2；注：该预印本当前通道未记载 C–Br 的显式 BDE 计算值及 LT50）。

*(注：Wiki `paracyclophane-dikta-bromine-risc` 亦警示，Yan Xu 博士论文 `xu-cp-tadf-thesis.pdf#page=115–116` 中穿空间重原子章节在提交时尚注明 OLED 仍在制作，严禁将已发表的平面手性 DiKTa 章节器件数据移填其中。)*

---

### 1.3 参数代数依赖（可辨识性）陷阱与“自我验证”伪发现警示

利用常规稳态/瞬态 PL 反推的 $k_{\mathrm{RISC}}$ 去“验证”上述循环抵消公式 $k_d \approx k_{\mathrm{RISC}}\cdot p_{\mathrm{escape}}$ 时，存在严重的**代数循环论证（可辨识性）陷阱**（`risc-residence-bottleneck`；`song-2024-icz-bncz-rolloff.pdf#page=5` Table 1 脚注）：

1. **反演公式与循环模型本质同构**：文献普遍仅凭 4 个观测量（$\tau_{\mathrm{PF}}, \tau_{\mathrm{DF}}, \Phi_{\mathrm{PF}}, \Phi_{\mathrm{DF}}$）反演 4–5 个微观速率（如 Song 等 2024 Table 1 脚注明确列出：$k_r = \Phi_p/\tau_p$、$k_{nr} = [(1-\Phi_{\mathrm{PL}})/\Phi_{\mathrm{PL}}]k_r$、$k_{\mathrm{RISC}} = \Phi_d / [(1-\Phi_p)\tau_d\Phi_p]$；又如勾昊东论文式 3-2/3-3 假定 $k_{\mathrm{IC}}\ll k_r$ 并令 $k_{\mathrm{RISC}} = k_p k_d \Phi_d / (k_{\mathrm{ISC}}\Phi_p)$）。在 $k_{nr}^T \approx 0$、$\Phi_{\mathrm{RISC}} = 1$ 且 $p_{\mathrm{escape}} = 1 - \Phi_{\mathrm{ISC}} \approx \Phi_p$ 的标准假设下，反推所得 $k_{\mathrm{RISC}}$ **在代数定义上就强制满足** $k_{\mathrm{RISC}} \cdot (1-\Phi_{\mathrm{ISC}}) \equiv k_d$。
2. **本轮直接数值验算的铁证**：将各表报道参数直接代入 $k_{\mathrm{RISC}}\cdot p_{\mathrm{escape}} / k_d$ 可见：
   - **Lee 2022**（`MR` / `Cl-MR` / `Br-MR`）：比值分别为 **1.012 / 0.997 / 0.993**；
   - **Hu 2023**（`BN-XTO` / `BN-STO`）：比值分别为 **0.995 / 0.987**；
   - **Chen 2024**（`mPXSe-BN` / `pPXSe-BN`，加回表列 $k_{nr}^T$）：$k_{\mathrm{RISC}} p_{\mathrm{escape}} + k_{nr}^T$ 精准等于 $k_d$（$3.275\times 10^4$ vs $3.279\times 10^4$；$9.98\times 10^4$ vs $1.000\times 10^5\text{ s}^{-1}$）。
   - **Chen 2025**（`DBSeBN`）：因表格对 $\tau_{\mathrm{PF}}=0.7$ ns 四舍五入导致按 $1/\tau_{\mathrm{PF}} - k_r - k_{\mathrm{ISC}}$ 算出的虚假 $k_{nr}^S$ 偏高；若使用 $\Phi_{\mathrm{PF}}=1\%$ 与 $p_{\mathrm{escape}}^{\mathrm{rad}}=0.0096$，则 $1.11\times 10^7 \times 0.0106 \approx 1.18\times 10^5\text{ s}^{-1} \approx k_d = 1.19\times 10^5\text{ s}^{-1}$。
   - 因此，**把表列 $k_{\mathrm{RISC}}$ 与 $p_{\mathrm{escape}}$ 重新乘回去吻合 $\tau_{\mathrm{DF}}^{-1}$，仅仅是重现了作者的反演恒等式，绝不能当作“自旋循环抵消已被独立证实”的证据**！
3. **跨公式不可比与内部异常诊断**：不同论文所采用的近似假设并不统一（例如 `Jin 2024` 的 `DSBN/DSeBN` 按上式检验出现 $0.470 / 0.169$ 偏离，提示其采用了不同速率估算近似或存在其他弛豫通道，当前通道未抽提出 `Jin 2024` 脚注/SI 公式正文）；而 Wiki `risc-residence-bottleneck` 同时警示 `Np-2CzB`（`gao-czb-interchromophore`）中绝对 $\Phi_d$ 同为 0.16 时延迟占比却因 $\Phi_p$ 不同而为 37% 与 21%，且脚注公式未通过复算；`DTBA-BN2/V-DTBA-BN4`（`wu-v-dtba-bn4`）则伴随水平取向因子变化。
4. **破除伪验证的独立实验路径**：必须引入不依赖单一 PL 反演的独立观测量——例如**温度依赖 TRPL + 经布居标定的瞬态吸收（TA）**进行全局拟合，直接约束 $T_1$ 真实布居衰减与 ISC 回流，并报告参数协方差与置信区间（`risc-residence-bottleneck`）。另需注意，在 `DBTBN/DBSeBN` 与 `BCzS-G/BCzSe-G` 等直接器件中，即使 $\tau_{\mathrm{DF}}$ 只缩短 2.5 倍左右，高亮度 EQE 保留率仍明显上升（48.7%→74.4%；75.5%→91.3%），且 $k_{\mathrm{RISC}}$ 与 $\Phi_{\mathrm{PL}}$、$\Theta_{\parallel}$、电荷平衡等因素耦合，须分项剥离建模。

---

## 二、含硒直接发光 OLED 的成环拓扑、化学键稳定性与运行寿命分化

当重原子硒以不同成环拓扑接入 MR 骨架时，虽然普遍将 $k_{\mathrm{RISC}}$ 推升至 $10^5\text{–}10^7\text{ s}^{-1}$ 量级、大幅抑制高亮度效率滚降，但**直接发光 OLED 的实测运行寿命却呈现横跨近三个数量级（约 4 h → 35 h → 1,341 h）的悬殊分化**。表 2 系统汇总了三类典型含硒成环拓扑的代表分子及同族参照：

| 含硒成环拓扑类别 | 代表分子（对比母体） | 膜态 $k_{\mathrm{RISC}}$ ($\text{s}^{-1}$) | 环芳香性 NICS(0) / C–Se BDE | 重组能 $\lambda$ / HR 因子 $S$ | 器件发光层配方与架构要点 | $\lambda_{\mathrm{EL}}$ / FWHM (nm) | EQE$_{\max}$ / 1,000 / 10,000 (%) | 实测（或外推）工作寿命及终点/亮度 |
|---|---|---:|---|---|---|---|---|---|
| **母核内嵌折叠六元吩硒嗪环（PSeZ / BSe）** | **BNSeSe** / **BNSSe**<br>（同文对照 2PXZBN 等） | 2.0×10$^6$ / 6.0×10$^5$<br>（1 wt% DMIC-TRZ） | **PSeZ**：NICS(0) = **−0.06**，BDE = **126.4 kJ mol$^{-1}$**<br>**BSe**：NICS(0) = **+0.38**，BDE = **169.1 kJ mol$^{-1}$** | BNSeSe：$\lambda$ = **2,908 cm$^{-1}$**；<br>$S$ = **7.79**（原文 p4 括注 DBSeSe） | 1 wt% DMIC-TRZ 直接绿光器件（具体各传输层厚度当前通道未打印） | BNSeSe 器件 D：512 / **48 nm**（注：更正稿 38 nm 系溶液 FWHM，非器件值）；BNSSe：515.7 nm | BNSeSe (D)：36.8 / 34.0 / 21.9；<br>BNSSe (C)：35.7 / 32.0 / 18.9 | **实测 LT50 @ 1,000 cd m$^{-2}$**：<br>BNSeSe = **4.1 h**<br>BNSSe = **4.8 h**<br>（2PXZBN = 158 h；器件 B = 5.6 h） |
| **外围六元含硒酮环（STO）** | **BN-STO**<br>（氧对照 **BN-XTO**） | 1.2×10$^5$<br>（对照 3.0×10$^4$；<br>5 wt% DMIC-TRZ） | **STO**：NICS(0) = **+1.19**（非芳香），<br>BDE = **166.9 kJ mol$^{-1}$**<br>（*注：BN-XTO 的 C–O BDE 当前通道未记载*） | BN-STO：$\lambda$ = **2,297 cm$^{-1}$**；<br>$S$ = **35.39**（Liu 2026）；<br>Hu 2023 低频模式 HR=5.33 vs BN-XTO 6.40 | ITO/HAT-CN(5)/TAPC(30)/TCTA(15)/mCBP(10)/5 wt% 发射体:DMIC-TRZ(50)/POT2T(20)/ANT-BIZ(30)/Liq(2)/Al(100) | BN-STO：517 / 34<br>BN-XTO：516 / 34<br>（CIE 均 0.19, 0.70） | BN-STO：**40.1 / 28.1** / —（$L_{\max}$=93,313）<br>BN-XTO：37.3 / 18.6 / —（$L_{\max}$=87,077）<br>（1% BN-STO+25% 5TBuCzBN 敏化：39.8 / 34.0） | **实测 LT50 @ 1,000 cd m$^{-2}$**：<br>BN-STO = **35 h**<br>BN-XTO = **354 h**（氧→硒骤降 **10.1×**） |
| **稠合平面五元二苯并硒吩环（DBSe）** | **DBSe-BN** | **2.5×10$^6$**<br>（3 wt% DMIC-TRZ） | **DBSe**：NICS(0) = **−6.87**（Clar π-六重态典型芳香性），<br>BDE = **277.9 kJ mol$^{-1}$** | DBSe-BN：$\lambda$ = **1,316 cm$^{-1}$**；<br>$S$ = **4.50** | **与 Hu 2023 同栈**：…/mCBP(10)/3 wt% DBSe-BN:DMIC-TRZ(50)/POT2T(20)/ANT-BIZ(30)/Liq(2)/Al；<br>三元敏化：3:7:90 DBSe-BN:Ir(ppy)$_3$:DMIC-TRZ | 二元：517 / **24 nm**（CIE 0.18, 0.73）；<br>三元：518 / 25 nm（0.22, 0.71） | 二元：**38.8 / 33.7** / —（$L_{\max}$ > 10$^5$）；<br>三元：33.4 / 30.5 / — | 二元**实测 @ 1,000 cd m$^{-2}$**：LT90 = **84 h**，**LT50 = 1,341 h**；<br>三元**实测 @ 5,000 cd m$^{-2}$**：LT90 = **17 h**，LT50 = **318 h**；<br>外推 @ 1,000（假定 $n$=1.75）：LT90 = 291 h，LT50 = **5,310 h** |
| **外围稠合五元芳香硒环（同向佐证）** | **BCzBNSSe**<br>（硫对照 BCzBNSS-1/2） | 2.0×10$^6$（p6/desk8；注另一记录写 3.6×10$^6$）<br>对照：1.2/1.1×10$^5$ | 正文注明芳香五元含硒片段 **C–Se BDE > 2.8 eV**（>270 kJ mol$^{-1}$） | 保持刚性，稀甲苯 FWHM 24–25 nm | ITO/HATCN(5)/NPB(30)/TCTA(10)/1 wt% 发射体:DMIC-TRZ(30)/CzPhpy(10)/DPPyA(30)/LiF(0.5)/Al(150) | BCzBNSSe：520 / 27；<br>SS-2：519 / 27；<br>SS-1：499 / 26 | BCzBNSSe：**31.3 / 31.2 / 25.6**；<br>SS-2：26.2 / 24.8 / 17.5；<br>SS-1：26.6 / 25.0 / 17.0 | **实测 LT90 @ 1,000 cd m$^{-2}$**（注意不是 LT50！）：<br>BCzBNSSe = **282 h**<br>SS-2 = **277 h**；SS-1 = **186 h** |
| **DBSe π-核稠合系列（绿→黄→红）** | **BCzSe-G / Y / R**<br>（硫对照 **BCzS-G**） | 9.8×10$^6$ / 4.6×10$^6$ / 2.6×10$^6$<br>（对照 1.2×10$^5$；3 wt% DMIC-TRZ） | 策略同为 DBSe π-核稠合（具体 BDE 数值当前通道未记载） | 绿至红 FWHM 维持 0.13–0.15 eV | 非敏化直接器件，3 wt% DMIC-TRZ（具体传输层厚度当前通道未打印） | G：523 / 31；Y：551 / 32；R：595 / 42；S-G：522 / 31 | G：33.2 / **30.3 / 21.8**；Y：30.5 / 28.7 / 20.3；R：33.6 / 26.7 / 13.3；S-G：31.8 / 24.0 / 12.4 | **实测 LT80 @ 1,000 cd m$^{-2}$**（注意不是 LT50！）：<br>S-G = **104 h**；Se-G = **127 h**；Se-Y = **317 h**；Se-R = **438 h** |
| **其它六元/吩硒嗪代表（高亮度补充）** | **PSeZBN2**（吩硒嗪）；<br>**pSeXBN**（硒羰基） | 2.2×10$^6$；<br>4.80×10$^7$（1% PhCzBCz） | 当前通道未记载二者 C–Se BDE | — | 5 wt% DMIC-TRZ（PSeZBN2）；<br>1/3 wt% 蒸镀或溶液加工（pSeXBN） | PSeZBN2：517 nm | PSeZBN2：29.5 / — / 25.1；<br>pSeXBN 1% 蒸镀：30.1 / 26.3 / —（3% 10,000 cd m$^{-2}$ 20.0%） | **当前通道未记载两者 LT50 数值** |

**出处核查**：
- `BNSeSe`/`BNSSe`：`hu-2022-bnsese-preprint`、`bnsese-solution-vs-el-fwhm`、`ge-2026-heavy-atom-correction`｜`hu-2022-bnsese-preprint.pdf#page=4–5`（Table 2 及 LT50 正文）；`liu-2026-dbse-bn.pdf#page=2, 4, 5`（NICS、BDE、$\lambda$、$S$ 及并行引述的 LT50）。
- `BN-STO`/`BN-XTO`：`hu-2023-bnsto`、`selenium-peripheral-bridge-selenophene`｜`hu-2023-bnsto.pdf#page=4–6`（Table 1、Table 2 及脚注 `[i]`）；`liu-2026-dbse-bn.pdf#page=2, 4, 5`。
- `DBSe-BN`：`liu-2026-dbse-bn`｜`liu-2026-dbse-bn.pdf#page=2`（B3LYP/6-31G* NICS(0) 与 C–Se BDE）、`#page=3`（Fig. 1）、`#page=4`（HR $S$、总 $\lambda$、光物理）、`#page=5`（Table 1、器件结构、LT50=1,341 h）、`#page=6`（Fig. 4）、`#page=7`（Table 2、三元敏化 LT90/LT50 及 $n=1.75$ 外推）。
- `BCzBNSSe`/`BCzBNSS-1/2`：`cheng-2026-bczbnss`｜`cheng-2026-bczbnss.pdf#page=5–8`（Table 1/2、器件栈、LT90 与 BDE > 2.8 eV）。
- `BCzSe-G/Y/R`/`BCzS-G`：`zhang-2026-selenophene`｜`zhang-2026-selenophene.pdf#page=5–7`（Table 1/2 及 LT80）。
- `PSeZBN2` / `pSeXBN`：`zou-2024-psezbn`（[^1][^3]）与 `yang-2026-psexbn`（[^1][^3][^4]）（`yang-2026-psexbn.pdf#page=5, 7–8`）。

### 2.1 从芳香性、C–Se 键解离能与成环张力/刚性解释百倍级寿命分化

1. **基态芳香性与 C–Se 键解离能（BDE）跃迁**：`liu-2026-dbse-bn.pdf#page=2` 在 Gaussian 16 B3LYP/6-31G* 水平下量化了四类含硒环单元的基态核独立化学位移 $\mathrm{NICS}(0)$ 与 C–Se 键能：
   - 六元含硒杂环**均属非芳香性环**：`PSeZ` $\mathrm{NICS}(0) = -0.06$、`BSe` $= +0.38$、`STO` $= +1.19$；其 C–Se BDE 极低，仅为 **126.4 kJ mol$^{-1}$**（1.31 eV，`PSeZ`）、**166.9 kJ mol$^{-1}$**（1.73 eV，`STO`）与 **169.1 kJ mol$^{-1}$**（1.75 eV，`BSe`）——**全部显著低于绿光单重态/三重态激子能量（~2.34–2.47 eV）！** 这直接解释了为何六元含硒体系（`BNSeSe` 4.1 h、`BNSSe` 4.8 h、`BN-STO` 35 h）在电驱动下发生灾难性 C–Se 键断裂（`BN-STO` 虽比氧对照 `BN-XTO` 在 1,000 cd m$^{-2}$ 的 EQE 高出 9.5 个百分点，寿命却暴跌 **10.1 倍**）。
   - 五元二苯并硒吩环 **`DBSe` 满足 Clar 规则构成典型芳香 π-六重态**：$\mathrm{NICS}(0) = \mathbf{-6.87}$，C–Se BDE 飙升至 **277.9 kJ mol$^{-1}$**（≈ **2.88 eV**），不仅比 `PSeZ` 高出 **151.5 kJ mol$^{-1}$ (>2.2 倍)**、比 `STO` 高出 **111.0 kJ mol$^{-1}$**，且**反超了绿光 $S_1$ 激子能量（2.40 eV / 514 nm ≈ 232 kJ mol$^{-1}$）**！同样，五元芳香含硒稠合的 `BCzBNSSe` 正文也报道其 C–Se BDE **> 2.8 eV**（`cheng-2026-bczbnss.pdf#page=7`），并在同系列内首次实现含硒分子 LT90（282 h）反超含硫对照（186 / 277 h）；`BCzSe-G` 的 LT80（127 h）亦反超 `BCzS-G`（104 h），红移至 `BCzSe-R`（激子能量更低）后 LT80 进一步升至 **438 h**。*(说明：当前通道未记载上述含硒分子的**激发态**或极化子态 C–Se BDE 计算值，上述量化数据均为基态 BDE。)*
2. **成环张力、折叠弛豫与重组能差异**：大原子半径的 Se 嵌入六元环会诱发严重折叠构象与结构弛豫，在 `DBSe-BN` / `BNSeSe` / `BN-STO` 同方法计算对比中（`liu-2026-dbse-bn.pdf#page=4`），`DBSe-BN` 的总黄-里斯因子（Huang-Rhys factor）$S$ 骤降至 **4.50**（对照 `BNSeSe` 为 **7.79**，`BN-STO` 高达 **35.39**），总重组能 $\lambda$ 降至 **1,316 cm$^{-1}$**（对照 `BNSeSe` **2,908 cm$^{-1}$**、`BN-STO` **2,297 cm$^{-1}$**）。把大半径 Se 嵌入五元芳香环不仅降低了成环张力、锁住刚性平面 π-六重态，也同步压窄了谱宽（DBSe-BN 溶液 FWHM 21 nm / EL 24 nm，对比六元 Se 环溶液/EL 通常 ≥33–48 nm）并减少因振动耦合和激子湮灭引发的高能态化学解离（`liu-2026-dbse-bn.pdf#page=5, 7`；另见 DBSe-BN 热分解温度 $T_d$ = 419 °C 及 50 圈 CV 稳定性）。

### 2.2 跨论文比较运行寿命数值的器件条件边界

严禁直接把各论文标称的“LT 数值”排成一条单轴榜单，至少须核查以下五类边界：
1. **寿命终点定义不同**：`BNSeSe` (4.1 h)、`BNSSe` (4.8 h)、`BN-STO` (35 h)、`BN-XTO` (354 h) 与 `DBSe-BN` 二元 (1,341 h) 为 **LT50**；`BCzS-G`/`BCzSe-G/Y/R` (104/127/317/438 h) 为 **LT80**；`BCzBNSS-1/2` 与 `BCzBNSSe` (186/277/282 h) 为 **LT90**！显然 LT90 远短于同一器件的 LT50（如 `DBSe-BN` 二元 LT90 = 84 h 仅为 LT50 = 1,341 h 的 **1/16**）。
2. **实测 vs 外推与加速因子假设**：`DBSe-BN` 二元 **1,341 h** 系在 $L_0 = 1,000\text{ cd m}^{-2}$ 下**实测**；其三元 `Ir(ppy)3` 敏化器件的 **5,310 h** 系由 $L_0 = 5,000\text{ cd m}^{-2}$ 下实测 **318 h** 采用 $L_0^n \cdot \mathrm{LT} = \mathrm{const}$ 经验方程、**假定 $n = 1.75$ 外推**得到，不可与实测值混为一谈。
3. **直接发光 vs 磷光敏化及掺量差异**：`DBSe-BN` 与 `BN-STO` 虽共享完全相同的传输层堆叠与 DMIC-TRZ 主体，但掺量分别为 **3 wt%** 与 **5 wt%**；`BCzBNSSe` 为 **1 wt%** 并更换了 NPB/CzPhpy/DPPyA 传输/阻挡层；`DBSe-BN` 三元体系引入了化学稳定性优异的 `Ir(ppy)3`（7 wt%）。
4. **初始亮度与发光颜色（激子/电流密度）差异**：即使同标 $L_0 = 1,000\text{ cd m}^{-2}$，绿光（`DBSe-BN` 517 nm，视见函数高）与红光（`BCzSe-R` 595 nm）或蓝绿光（`BCzBNSS-1` 499 nm）所需的电流密度与激子能量显著不同（`BCzSe-R` 能量低、驱动电压 2.3 V 也是其 LT80 高达 438 h 的贡献因素之一）。
5. **同族不同主体交叉验证与未刊载参数**：`liu-2026-dbse-bn.pdf#page=5` 提及更换为更宽带隙、弱 TADF 的 `SiTrzCz2` 主体时 `DBSe-BN` 仍远优于对照（但正文未打印具体小时数，当前通道未记载该项）；此外 `BNSeSe` 的 4.1 h 源自 Research Square 预印本及后续引述，器件总层厚配方在当前通道未打印。

---

## 三、电致发光与光化学上转换的反向筛选及双通道鉴别

### 3.1 溴重原子在直接 OLED 与 TTA-UC 光敏剂之间的反向筛选逻辑

为什么溴修饰在直接 OLED 中遭遇毁灭性失败，转入双组分三重态–三重态湮灭光化学上转换（TTA-UC）中却能逆袭？根本原因在于**两者对激发态分支比与单分子寿命窗口的诉求截然相反**：

- **直接 OLED 要求**：高 $p_{\mathrm{escape}}^{\mathrm{rad}}$（高 $\Phi_{\mathrm{PL}}$、低非辐射损耗、快 $k_r^S$）、适度平衡的 ISC/RISC 循环以避免三重态长期滞留，以及高 C–X 键稳定性抵御高电压（>5 V）极化子/双激子解离（否则如 `Br-MR`：$\Phi_{\mathrm{ISC}}=83\%$、回流概率 69%、C–Br BDE ~3.1 eV → EQE$_{\max}$ 4.2%、$L_{\max}$ 10.3 cd m$^{-2}$）。
- **TTA-UC 光敏剂要求**：**根本不指望敏化剂自己发光！** 光敏剂只需在激发波长处高摩尔消光系数 $\varepsilon$、极高的三重态产率 $\Phi_{\mathrm{ISC}}$（恰恰对应**压低自身 $\Phi_{\mathrm{PL}}$**！）、足够长的本征三重态寿命以供分子间扩散碰撞，以及较低的激发态/反向 TTET 损耗；随后在溶液中通过光激发低能量稳态（远低于 C–Br 键电致断键阈值，且无电荷注入与极化子攻击）将三重态能量传递给高荧光产率的湮灭剂发光。

**核心定量配对：勾昊东硕士论文 `BNCz` → `BNCzBr` 配对 `TIPS-Nph`**（脱氧甲苯，450 nm 激发，固定光敏剂 $10^{-5}\text{ M}$，最佳 TIPS-Nph 浓度 0.8 mM / 1.0 mM，吖啶黄参比；`gou-bnczbr-upconversion-thesis.pdf#page=4, 49, 52–56, 58` Table 3.3 & Table 3.4；`halogen-mr-upconversion-vs-oled` [^2][^6]）：

| 参数 | 未溴化母体 **BNCz** | 溴代光敏剂 **BNCzBr** | 变化倍数与物理含义 |
|---|---:|---:|---|
| 450 nm 消光系数 $\varepsilon$ (M$^{-1}$ cm$^{-1}$) | $1.87\times 10^4$ | **$2.15\times 10^4$** | 1.15×（略增强光捕获） |
| $S_1 / T_1 / \Delta E_{\mathrm{ST}}$ (eV, 77 K 2Me-THF) | 2.57 / 2.43 / 0.14 | 2.61 / 2.45 / 0.16 | MR 特性保持 |
| 计算 $\langle S_1|\hat{H}_{\mathrm{SOC}}|T_3\rangle$ (cm$^{-1}$) | 0.19（$T_1/T_2$ 为 0.03/0.07） | **2.86** | **15.1×**（内重原子效应 iHAE） |
| 自身 $\tau_p$ (ns) / $\tau_d$ ($\mu$s) | 6.3 / 43.1 | 1.0 / 48.2 | $\tau_p$ 大幅缩短、$\tau_d$ 仍长 |
| 自身 $k_r$ / $k_{\mathrm{ISC}}$ / $k_{\mathrm{RISC}}$ (s$^{-1}$) | $7.3\times 10^7$ / $8.6\times 10^7$ / $1.2\times 10^5$ | $0.7\times 10^7$ / **$99.3\times 10^7$** / $8.2\times 10^5$ | $k_r$ 降 **10.4×**，$k_{\mathrm{ISC}}$ 暴涨 **11.5×** |
| 自身 **PLQY** ($\Phi_p$ / $\Phi_d$) | **0.86** (0.46 / 0.40) | **0.16** (0.01 / 0.15) | 暴跌 **5.38×**（按 PLQY 筛选会被误杀！） |
| $\Phi_{\mathrm{ISC}}$（动力学估算） / $\Phi_{\Delta}$（蒽标定 0.70） | 0.54 / 0.68 | **0.99 / 0.84** | $\Phi_{\mathrm{ISC}}$ 近乎 100%（**1.83×**） |
| 双分子 $k_{\mathrm{TTET}}$ (L mol$^{-1}$ s$^{-1}$) / TIPS-Nph $\tau_d$ (ms) | $3.04\times 10^{11}$ / 0.2 | $1.18\times 10^{11}$ / **1.0** | 转移均极快，TIPS-Nph 寿命更长 |
| 阈值激发功率密度 $I_{\mathrm{th}}$ (mW cm$^{-2}$) | 60.3 | **9.8** | 降低 **6.15×** |
| **$\Phi_{\mathrm{UC}}'$（100% 理论上限归一口径）** | **1.7%** | **12.5%** | **逆袭飙升 7.35 倍！** |

**反向动力学佐证（TTET 高 ≠ 上转换高）**：同一湮灭剂 `1,4-DTNA`（1.5 mmol L$^{-1}$，氩饱和邻二甲苯，464 nm 激发，0.1 mmol L$^{-1}$ 敏化剂）下的 `BN-2O / BN-2S / BN-2Se` 系列（`wei-bn2-heavy-upconversion`、`tta-quantum-yield-convention` [^2][^3][^5]；注：该 PDF 在 pymupdf 中文本层为空，以下数值直接取自 Wiki 知识页对原页电子页 1、6、7 的摘录及 `yi-bnose-dual-thesis.pdf#page=55` 交叉核对）：**TTET 效率顺序为 98.7% > 98.2% > 96.0%，与最终上转换产率（3.9% < 5.9% < 8.7%，$I_{\mathrm{th}}$ = 15 / 6.2 / 1.7 mW cm$^{-2}$）完全反向**！真正决定排序的是重原子效应推高的 $\Phi_{\mathrm{ISC}}$（**39.4% < 74.7% < 95.0%**）与 $\varepsilon$（14,100 < 17,800 < 22,000 L mol$^{-1}$ cm$^{-1}$），且 `BN-2O` 与 `1,4-DTNA` 三重态能隙仅 0.21 eV 造成反向 TTET 损耗。*(跨载体细微差异：易凯论文 p55 将 `BN-2Se` 产率写作 8.2%、`BN-2S` $I_{\mathrm{th}}$ 写作 6.7 mW cm$^{-2}$，Wiki 对应期刊原页摘录为 8.7% / 6.2 mW cm$^{-2}$，引用时须注明出处。)*

### 3.2 跨文献比较 $\Phi_{\mathrm{UC}}$ 的两种理论上限归一化口径

因 TTA 需**两个**低能光子（经三重态融合）才能产生**一个**高能单重态光子，学术界并存两套定义，不对齐即会产生**整整 2 倍的系统偏差**（`tta-quantum-yield-convention`）：
- **原始双光子上限口径 $\Phi_{\mathrm{UC}}$（理论上限 = 50%）**：直接按“发射高能光子数 / 吸收低能光子数”计算，如：
  - `BN-2O / BN-2S / BN-2Se + 1,4-DTNA`（464 nm 蓝→紫外）：**3.9% / 5.9% / 8.7%**（`wei-bn2-heavy-upconversion` [^1][^2]；**折合 100% 归一为 7.8% / 11.8% / 17.4%**）；
  - `BNS + perylene` / `TIPS-BEA`（721 nm 近红外→蓝光，10 $\mu$M BNS + 210 / 50 $\mu$M 受体，氩饱和甲苯）：**1.5% / 2.9%**（$I_{\mathrm{th}}$ = 125 / 165 mW cm$^{-2}$，反斯托克斯位移 1.01 / 1.03 eV；`li-2023-bns-upconversion.pdf#page=3–4`）。
- **乘 2 归一化口径 $\Phi_{\mathrm{UC}}' = 2\,\Phi_{\mathrm{UC}}$（理论上限 = 100%）**：如：
  - `BN-2Cz + 1,4-DTNA`（517 nm 绿→紫外，0.01 mM 敏化剂）：**$\Phi_{\mathrm{UC}}' = 8.6\%$**（BN-2Cz 增至 0.1 mM 时 $I_{\mathrm{th}}$ 由 209 降至 15.8 mW cm$^{-2}$；`wei-2022-green-uv-upconversion.pdf#page=7`）；
  - `BNCz / BNCzBr + TIPS-Nph`（450 nm 蓝→紫外）：**$\Phi_{\mathrm{UC}}' = 1.7\% \to 12.5\%$**（`gou-bnczbr-upconversion-thesis.pdf#page=4, 52, 56`；**若折回 50% 上限即为 0.85% / 6.25%**）。
- **额外警示**：对比同一受体（如 `1,4-DTNA`）的不同论文时，除乘/除 2 外还必须保留**激发波长（464 nm vs 517 nm）、敏化剂/受体浓度、$\varepsilon$、除氧方式及参比标准**差异。对于 `yi-bnose-dual-thesis.pdf#page=46` 式 (4-3)，其公式未显式写出乘 2 因子且未声明 50% 或 100% 约定，因此 p55 所报 `SPA-UC 13.4% / TTA-UC 19.3%` 的理论上限口径在当前通道内属**未明确记载项**，不可擅自乘除 2。

### 3.3 外重原子效应（eHAE）与内重原子效应（iHAE）的截然不同影响

勾昊东论文进一步在同一 `BNCzBr/TIPS-Nph` 体系中对照了**溶剂外重原子效应（eHAE）**（甲苯 `Tol`、氯苯 `ClB`、1,2,4-三氯苯 `TCB`、溴苯 `BrB`；`gou-bnczbr-upconversion-thesis.pdf#page=56–58` Fig. 3.11–3.12）：
- **iHAE（共价内嵌溴）**：精准提升光敏剂自身的 $\Phi_{\mathrm{ISC}}$（0.54 → 0.99），而**不猝灭湮灭剂 `TIPS-Nph` 的荧光**，反而维持其长延迟寿命（1.0 ms），最终使 $\Phi_{\mathrm{UC}}'$ 提高 7.35 倍。
- **eHAE（重原子卤代溶剂）**：无选择性地作用于溶液中的**所有组分（包括湮灭剂！）**。与 `Tol` 相比，`TCB` 和 `BrB` 造成湮灭剂 `TIPS-Nph` 本身出现**严重荧光猝灭**（故甚至无法有效测出上转换增益；当前通道未记载 `TCB/BrB` 下的具体 $\Phi_{\mathrm{UC}}'$ 百分比）。即便在反而使 `TIPS-Nph` 自身荧光增强的 `ClB` 中，`BNCzBr/TIPS-Nph` 的 $\Phi_{\mathrm{UC}}'$ 仍由 `Tol` 的 **12.5% 跌落至 8.9%**，作者将其归因于溶剂极性升高压低了 `BNCzBr` 在 450 nm 处的 $\varepsilon$（由 $2.15\times 10^4$ 降至 **$1.81\times 10^4\text{ L mol}^{-1}\text{ cm}^{-1}$**）和 $\Phi_{\Delta}$（由 0.84 降至 **0.71**）。因此**“重原子有利于 TTA-UC”仅严格适用于定向修饰光敏剂的 iHAE，而非不加区分的 eHAE。**

### 3.4 红光激发含硒体系双上转换发射带的多维鉴别与排除假阳性延迟荧光

易凯硕士论文（`yi-bnose-dual-thesis`；`yi-bnose-dual-thesis.pdf#page=3, 49–55`）以 **640 nm（1.94 eV）** 红光激发含硒 MR 敏化剂 **`BNOSe`（0.02 mM）+ 受体 `DPA`（0.9 mM）**（1,2-二甲苯），同时观察到 **412 nm（3.01 eV，蓝紫光；反斯托克斯位移 1.07 eV，总结段记作 1.05 eV）** 与 **617 nm（2.01 eV，红橙光，与 `BNOSe` 稳态荧光峰完全重合）** 两条反斯托克斯发射带。若仅凭发射波长短于激发光就归为同一机制，或把 617 nm 误判为 TADF 延迟荧光，将造成严重误读。必须通过以下**六维实验判据**联合鉴别：

| 鉴别维度 | **412 nm 通道（双分子 TTA-UC）** | **617 nm 通道（单光子热活化 SPA-UC）** | 排除假阳性 TADF / 机理意义 |
|---|---|---|---|
| **1. 敏化剂本征光谱与 TRPL（排除 TADF）** | `BNOSe` 吸收 594 nm（$\varepsilon=5.2\times 10^4\text{ M}^{-1}\text{ cm}^{-1}$），荧光 617 nm，77 K 磷光 710 nm（1.75 eV） | 与 `BNOSe` $S_1\to S_0$（617 nm）完全一致 | `BNOSe` **$\Delta E_{\mathrm{ST}} = 0.26\text{ eV}$ 极大**；常规激发（470 nm）下荧光对空气/Ar 无响应且 **TRPL 无延迟荧光组分**，直接排除 617 nm 来自 TADF |
| **2. 氧气敏感性对照（Ar vs Air）** | 氩气下强烈发射，**空气下完全猝灭**（极度氧敏感） | 氩气与空气条件下**几乎无变化**（对氧不敏感） | 三重态被 $^3\mathrm{O}_2$ 猝灭是双分子 TTA 的铁证；617 nm 氧不敏感进一步证伪其依赖长寿命 $T_1$ 的 TADF/TTA 来源 |
| **3. 激发功率密度双对数斜率** | 640 nm 下斜率随功率升高从 **2.08 渐降至 1.68**（二次→线性过渡趋势；受 640 nm 弱吸收与激光上限所限未完全到达 1.0） | 全功率范围内保持**严格线性，斜率 = 1.06** | 双分子融合满足 $I_{\mathrm{UC}}\propto P^2$（低功率）$\to P^1$（强湮灭）；单光子吸收在全功率段严格 $I\propto P^1$ |
| **4. 变温荧光与 Arrhenius 活化能** | —（论文仅测 617 nm 变温以验热带吸收） | 190–300 K 随温度升高发射增强；Arrhenius 拟合活化能 **$E_a = 0.06\text{ eV}$**（注：p53 前文写空气测试、拟合段写 N$_2$ 饱和） | 与激发/发射光子能量差 $E(617)-E(640) = 2.01-1.94 = \mathbf{0.07\text{ eV}}$ 高度吻合，证实源于基态热布居振动态 $S_0(\nu=1)\xrightarrow{640\text{ nm}} S_1$ 的热带吸收（SPA-UC） |
| **5. 纳秒瞬态吸收（ns-TA）与中间体追踪** | 532 nm 激发（0.01 mM BNOSe + 0.9 mM DPA）：660 nm $^3\mathrm{BNOSe}^*$ 吸收（本征 $\tau_T \approx 18\ \mu$s）被迅速猝灭（**$\tau_{\mathrm{decay}} = 2.4\ \mu$s**），与 **425/455 nm $^3\mathrm{DPA}^*$ 新吸收带上升（$\tau_{\mathrm{increase}} = 2.2\ \mu$s）同步**，随后慢衰减（**$\tau_{\mathrm{decay}} = 213\ \mu$s**）；Stern–Volmer 拟合 **$k_q = 4.9\times 10^9\text{ M}^{-1}\text{ s}^{-1}$**、**$\Phi_{\mathrm{TTET}} = 85\%$** | 不经 $^3\mathrm{DPA}^*$ 生成路径 | 直接在光谱上“抓获”敏化剂→受体的三重态能量转移（TTET）动力学配对上升/下降指纹 |
| **6. 发射衰减寿命与比率传感校准边界** | TTA-UC 通常具长寿命延迟衰减特征（参考 `gou` 体系 `TIPS-Nph` 373 nm $\tau_d = 0.2/1.0\text{ ms}$）；但 `yi-bnose-dual-thesis` 当前通道**未记载 412 nm 与 617 nm 的实测发射寿命数值** | 应呈瞬时单重态寿命特征（当前通道未记载实测值） | **应用警示**：虽可将氧敏感 412 nm 与氧不敏感 617 nm 构成比率氧传感探针（$I_{\mathrm{TTA\text{-}UC}}/I_{\mathrm{SPA\text{-}UC}}$），但因两者功率指数不同（~2 vs 1），**定量测氧前必须先完成激发功率密度标定**（`halogen-mr-upconversion-vs-oled` [^7]） |

---

## 四、当前授权通道未记载项汇总

为确保科学严谨性，下列底层参数在本次核查的 Wiki 与授权 PDF 文本中未见明确记载或未能抽提，本文未作任何推测或插值：
1. `jin-2024-dsebn.pdf` 中 Table 1 所用 $k_{\mathrm{RISC}}$ 估算脚注公式及 $\Phi_{\mathrm{PF}}/\Phi_{\mathrm{DF}}$ 分项值；
2. `chen-2025-dbsebn.pdf`、`chen-2024-pxse-bn.pdf`、`zou-2024-psezbn.pdf` 与 `yang-2026-psexbn.pdf` 的 C–Se/C–S 键 BDE 数值及实测 LT50 寿命；
3. `hu-2023-bnsto.pdf` 原文中 `BN-XTO` 的 C–O 键 BDE 与 `BN-STO` 的 C–Se 键 BDE（STO 片段的 C–Se BDE 系引自 `liu-2026-dbse-bn.pdf#page=2`）；
4. 所有含硒分子的**激发态 / 极化子态** C–Se BDE（`liu-2026-dbse-bn.pdf#page=2` 报告的 126.4 / 166.9 / 169.1 / 277.9 kJ mol$^{-1}$ 均为**基态** BDE）；
5. `liu-2026-dbse-bn.pdf` 更换为 `SiTrzCz2` 主体后的具体 LT50 小时数，以及 `hu-2022-bnsese-preprint.pdf` 与 `zhang-2026-selenophene.pdf` 器件的完整逐层厚度配方；
6. `xu-preprint-pcp-bromine.pdf` 中 C–Br 键的显式 BDE 计算值与 LT50；
7. `gou-bnczbr-upconversion-thesis.pdf` 在 `TCB` 和 `BrB` 溶剂中 `BNCzBr/TIPS-Nph` 的具体 $\Phi_{\mathrm{UC}}'$ 数值；
8. `yi-bnose-dual-thesis.pdf` 中 412 nm 与 617 nm 发射带的直接实测时间分辨衰减寿命，以及式 (4-3) 计算 13.4% / 19.3% 时是否乘以 2 的理论上限归一化声明。

---

## 主要核查文献清单（Arm C：Wiki `slug` + PDF 电子页锚点）

- `risc-residence-bottleneck`、`chen-2025-dbsebn` ｜ `chen-2025-dbsebn.pdf#page=4–6`（Table 1、Table 2）
- `chen-2024-pxse-bn` ｜ `chen-2024-pxse-bn.pdf#page=2, 4–5, 7`（Table 1、SOC 计算与器件配方）
- `jin-2024-dsebn` ｜ `jin-2024-dsebn.pdf#page=3, 6–7`（Table 1、Table 2）
- `song-2024-icz-bncz-rolloff` ｜ `song-2024-icz-bncz-rolloff.pdf#page=5`（Table 1 脚注速率反演公式）
- `halogen-mr-upconversion-vs-oled`、`lee-2022-halogen-mr` ｜ `lee-2022-halogen-mr.pdf#page=1, 3–6`（Tables 1–4、Fig. 4e BDE）
- `paracyclophane-dikta-bromine-risc`、`xu-preprint-pcp-bromine`、`xu-cp-tadf-thesis` ｜ `xu-preprint-pcp-bromine.pdf#page=1, 13–15, 18`（Tables 1–2）；`xu-cp-tadf-thesis.pdf#page=79–80, 115–116`
- `liu-2026-dbse-bn` ｜ `liu-2026-dbse-bn.pdf#page=2–7`（NICS(0)、C–Se BDE、HR $S$、$\lambda$、Tables 1–2、Fig. 4、外推 $n=1.75$）
- `selenium-peripheral-bridge-selenophene`、`hu-2023-bnsto` ｜ `hu-2023-bnsto.pdf#page=4–6`（Tables 1–2）
- `hu-2022-bnsese-preprint`、`bnsese-solution-vs-el-fwhm` ｜ `hu-2022-bnsese-preprint.pdf#page=4–5`（Table 2、LT50）
- `cheng-2026-bczbnss` ｜ `cheng-2026-bczbnss.pdf#page=5–8`（Table 2、LT90、BDE > 2.8 eV）
- `zhang-2026-selenophene` ｜ `zhang-2026-selenophene.pdf#page=5–7`（Tables 1–2、LT80）
- `zou-2024-psezbn`、`yang-2026-psexbn` ｜ `yang-2026-psexbn.pdf#page=5, 7–8`
- `gou-bnczbr-upconversion-thesis` ｜ `gou-bnczbr-upconversion-thesis.pdf#page=4, 49, 52–58`（Tables 3.3–3.4、eHAE 溶剂对照）
- `tta-quantum-yield-convention`、`wei-2022-green-uv-upconversion`、`wei-bn2-heavy-upconversion`、`li-2023-bns-upconversion` ｜ `wei-2022-green-uv-upconversion.pdf#page=7`；`li-2023-bns-upconversion.pdf#page=3–4`
- `yi-bnose-dual-thesis` ｜ `yi-bnose-dual-thesis.pdf#page=3, 46, 49–55`（式 4-3、ns-TA、变温 Arrhenius、双对数功率斜率、Ar/Air 对照）