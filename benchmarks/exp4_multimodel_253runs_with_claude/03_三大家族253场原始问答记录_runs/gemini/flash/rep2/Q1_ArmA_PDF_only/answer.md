以下基于严格授权的原始 PDF 文献库（Arm A）检索与核查结果，从激发态循环动力学、化学键稳定性与成环拓扑、以及跨场景分子筛选与双通道鉴别三个层面，结合具体可核查配对体系与定量数据系统作答。

---

## 一、微观 $k_{\text{RISC}}$ 跃升与宏观延迟寿命/荧光产率的背离及参数可辨识性陷阱

### 1. 典型同主体配对实验体系中的定量背离现象

在硼氮多重共振（MR-TADF）骨架中引入硫族（S $\to$ Se）或卤素（Cl/Br）重原子，虽可在单线态–三线态能隙（$\Delta E_{\text{ST}}$）基本不变的前提下将表观反向系间窜越速率常数（$k_{\text{RISC}}$）推高十余倍至近百倍，但宏观有效延迟荧光寿命（$\tau_{\text{DF}}$）的缩短幅度往往明显受限，且伴随总光致发光量子产率（$\Phi_{\text{PL}}$）停滞甚至直接电致发光（EL）器件性能崩塌：

1. **五元稠合硫/硒杂环配对体系：`DBTBN` vs `DBSeBN`（3 wt% 掺杂于高三线态主体 `p-PhBCzPh`，`file_id: 33c50bcdfa1e6a3a677c`, PDF P4, Table 1）**
   - **能隙不变、$k_{\text{RISC}}$ 暴增 85 倍**：两者掺杂薄膜的 $\Delta E_{\text{ST}}$ 完全相同（均为 $0.13\text{ eV}$），将 S 替换为 Se 后，$k_{\text{RISC}}$ 从 `DBTBN` 的 $1.3 \times 10^5\text{ s}^{-1}$ 跃升至 `DBSeBN` 的 $1.11 \times 10^7\text{ s}^{-1}$（提升约 **85.4 倍**）。
   - **$\tau_{\text{DF}}$ 仅缩短 2.48 倍、$\Phi_{\text{PL}}$ 略降**：`DBSeBN` 的 $\tau_{\text{DF}}$ 仅从 `DBTBN` 的 $20.8\ \mu\text{s}$ 缩短至 $8.4\ \mu\text{s}$（延迟衰减速率 $k_d$ 仅由 $4.8 \times 10^4\text{ s}^{-1}$ 升至 $11.9 \times 10^4\text{ s}^{-1}$）；同时单重态辐射跃迁速率 $k_r^S$ 由 $9.4 \times 10^7\text{ s}^{-1}$ 降至 $1.3 \times 10^7\text{ s}^{-1}$（降低 **7.2 倍**），正向系间窜越速率 $k_{\text{ISC}}$ 由 $1.9 \times 10^8\text{ s}^{-1}$ 暴增至 $1.34 \times 10^9\text{ s}^{-1}$（提升 **7.1 倍**），瞬时荧光寿命 $\tau_{\text{PF}}$ 从 $3.5\text{ ns}$ 缩至 $0.7\text{ ns}$。宏观上，瞬时荧光产率 $\Phi_{\text{PF}}$ 从 $33\%$ 骤降至 $1\%$，延迟荧光产率 $\Phi_{\text{DF}}$ 从 $61\%$ 升至 $89\%$，而总 $\Phi_{\text{PL}}$ 反而从 $94\%$ 略降至 $90\%$（`file_id: 33c50bcdfa1e6a3a677c`, PDF P4, Table 1）。

2. **刚性苯并硫/硒吩咔唑配对体系：`tBTCzBN` vs `tSeCzBN`（3 wt% 掺杂于 `PhCzBCz`，`file_id: 2a8a81975f8312607fde`, PDF P11–12, Table 1）**
   - $\Delta E_{\text{ST}}$ 基本一致（$0.15\text{ eV}$ vs $0.16\text{ eV}$），$k_{\text{RISC}}$ 从 $2.6 \times 10^5\text{ s}^{-1}$ 跃升至 $3.9 \times 10^6\text{ s}^{-1}$（提升 **15 倍**），而 $\tau_d$ 由 $8.5\ \mu\text{s}$ 缩短至 $1.7\ \mu\text{s}$（缩短 **5.0 倍**），$k_r^S$ 从 $1.7 \times 10^8\text{ s}^{-1}$ 降至 $7.9 \times 10^7\text{ s}^{-1}$（正文摘要亦记 $7.7 \times 10^7\text{ s}^{-1}$），总 $\Phi_{\text{PL}}$（$N_2$ 氛围）由 $86\%$ 略降至 $82\%$（延迟发光占比 $\Phi_d$ 从 $48\%$ 升至 $72\%$），并出现约 $580\text{ nm}$ 低温增强的室温磷光（RTP）伴峰（`file_id: 2a8a81975f8312607fde`, PDF P1, P11–12, Table 1）。

3. **母核氯化与溴化配对体系：`MR` vs `Cl-MR` vs `Br-MR`（10 wt% 掺杂于 `DPEPO` 薄膜与直接 OLED，`file_id: 0e468db24001309fe67d`, PDF P3–6, Tables 1–4）**
   - **能隙不变、$k_{\text{RISC}}$ 与 $k_{\text{ISC}}$ 同步剧增**：`MR`、`Cl-MR`、`Br-MR` 的 $\Delta E_{\text{ST}}$ 在甲苯中均为 $0.14\text{ eV}$、在 DPEPO 膜中均为 $0.13\text{ eV}$（Table 2）。随着重原子序数增大，计算 $\langle S_1 | \hat{H}_{\text{SO}} | T_2 \rangle$ 从 $0.19 \to 0.68 \to 2.21\text{ cm}^{-1}$（Table 1），实测 $k_{\text{RISC}}$ 从 $2.8 \times 10^4\text{ s}^{-1}$（`MR`）提升至 $9.8 \times 10^4\text{ s}^{-1}$（`Cl-MR`，3.5 倍）和 $5.9 \times 10^5\text{ s}^{-1}$（`Br-MR`，**21.1 倍**），而 $k_{\text{ISC}}$ 同步从 $1.6 \times 10^7\text{ s}^{-1}$ 猛增至 $9.8 \times 10^7\text{ s}^{-1}$（6.1 倍）与 $8.3 \times 10^8\text{ s}^{-1}$（**51.9 倍**）（Table 3, PDF P4）。
   - **$\tau_{\text{DF}}$ 仅缩短 2–4 倍，Br 取代后 PLQY 停滞且电致发光崩塌**：$\tau_{\text{DF}}$ 仅从 `MR` 的 $39\ \mu\text{s}$ 缩至 `Cl-MR` 的 $17\ \mu\text{s}$（**2.29 倍**）和 `Br-MR` 的 $9.9\ \mu\text{s}$（**3.94 倍**）。`Cl-MR` 的 $\Phi_{\text{PL}}$ 从 $75\%$ 升至 $85\%$（$\Phi_{\text{PF}}: 70\% \to 51\%$, $\Phi_{\text{DF}}: 5\% \to 34\%$），直接 OLED 的 $\text{EQE}_{\max}$ 从 $16\%$ 升至 $17\%$（但 $L_{\max}$ 从 $732$ 降至 $209\text{ cd m}^{-2}$）；而 `Br-MR` 虽然 $\Phi_{\text{DF}}$ 增至 $63\%$、$\tau_{\text{DF}}$ 降至 $9.9\ \mu\text{s}$，但其 $\Phi_{\text{PF}}$ 暴跌至 $13\%$，**总 $\Phi_{\text{PL}}$ 停滞在 $76\%$**（与 `MR` 的 $75\%$ 几乎无改善）。更为严重的是，采用相同器件结构（`Br-MR` 掺杂 20 wt% 因亮度过低而调高浓度）制作直接 OLED 时，`Br-MR` 的 $\text{EQE}_{\max}$ **从 $16\%/17\%$ 崩塌至 $4.2\%$**，开启电压 $V_{\text{on}}$ 升至 $5.0\text{ V}$，**最大亮度 $L_{\max}$ 从 $732\text{ cd m}^{-2}$ 暴跌至 $10.3\text{ cd m}^{-2}$**，且亮度随工作时间快速衰减（`file_id: 0e468db24001309fe67d`, PDF P4–6, Tables 2–4）。
   - 同类溴代直接 OLED 劣化现象亦见于外围溴修饰体系 `dBr-tBu-DiKTa` vs `Mes3-DiKTa`（超过 $500\text{ cd m}^{-2}$ / $4\text{ mA cm}^{-2}$ 后因 C–Br 弱键及聚集淬灭导致滚降急剧恶化，`file_id: 5d23bee87bfc39ee615a`, PDF P1, P8–9）以及穿空间溴代 `po/pm-PCP-tCzBN-Br` vs `PCP-tCzBN`（$k_{\text{RISC}}$ 虽由 $2.8 \times 10^4$ 升至 $5.3 \times 10^4\text{ s}^{-1}$，但直接 OLED 的 $\text{EQE}_{\max}$ 由 $29.0\%$ 降至 $24.0\%/21.2\%$，$\text{EQE}_{1000}$ 由 $12.7\%$ 降至 $8.24\%/5.6\%$，且 TGA 显示蒸镀加热前即发生质量损失分解，`file_id: 8609995bf8ba053503cb`, PDF P15–17, Tables 1–2）。

---

### 2. 激发态循环动力学与单次逃逸概率的定量机理解析

根据 Fermi 黄金定则与 TADF $S_1 \leftrightarrow T_1$ 动态平衡动力学（`file_id: 83a37a8139fdcf003027`, PDF P5–9; `file_id: 0e468db24001309fe67d`, PDF P4–5; `file_id: 6c53d8d7a70c74d042cd`, PDF P15）：

1. **SOC 的双向对称增强与 $k_r^S$ 竞争**：重原子通过 $Z^4$ 依赖性增大自旋–轨道耦合矩阵元 $\langle S_1 | \hat{H}_{\text{SO}} | T_n \rangle$，这一算符对正向（$S_1 \to T_n$）和反向（$T_n \to S_1$）跃迁具有**对称耦合效应**，因此在大幅拉升 $k_{\text{RISC}}$ 的同时必然伴随 $k_{\text{ISC}}$ 的同步甚至更剧烈的跃升；部分重原子掺杂（如 `DBSeBN`、`tSeCzBN`、`BNSeSe`）还会削弱前线轨道重叠或分散跃迁振子强度，使单重态辐射速率 $k_r^S$ 下降（`file_id: 33c50bcdfa1e6a3a677c`, PDF P4; `file_id: 2a8a81975f8312607fde`, PDF P11）。

2. **$S_1 \leftrightarrow T_1$ 循环分支比与单次逃逸概率的数学抵消**：
   在单重态 $S_1$ 上，辐射发光（$k_r^S$）、内转换（$k_{\text{IC}}$）与正向系间窜越（$k_{\text{ISC}}$）直接竞争，总速率为 $k_p = k_r^S + k_{\text{IC}} + k_{\text{ISC}}$，对应分支比分别为 $\Phi_r^S = k_r^S/k_p = \Phi_{\text{PF}}$、$\Phi_{\text{IC}} = k_{\text{IC}}/k_p$ 及 $\Phi_{\text{ISC}} = k_{\text{ISC}}/k_p$。激子经 $T_1 \xrightarrow{\text{RISC}} S_1$ 返回后，单次循环从 $S_1$ 不可逆退激（辐射或内转换）而**逃逸出 $S_1 \leftrightarrow T_1$ 循环的概率**为：
   $$\Phi_{\text{escape}} = 1 - \Phi_{\text{ISC}}\Phi_{\text{RISC}} \approx \frac{k_r^S + k_{\text{IC}}}{k_r^S + k_{\text{IC}} + k_{\text{ISC}}} \quad (\text{当 } \Phi_{\text{RISC}} \approx 1)$$
   宏观延迟荧光衰减速率 $k_d = \tau_{\text{DF}}^{-1}$ 近似满足（在 $k_r^T + k_{\text{nr}}^T \ll k_{\text{RISC}}$ 极限下）：
   $$k_d \approx k_{\text{RISC}} \cdot \Phi_{\text{escape}} = k_{\text{RISC}} \cdot \frac{k_r^S + k_{\text{IC}}}{k_p}$$
   - **对 `DBTBN` $\to$ `DBSeBN` 的定量解释**：由 Table 1（`file_id: 33c50bcdfa1e6a3a677c`, PDF P4）计算，`DBTBN` 的瞬时分支比 $\Phi_r^S \approx \Phi_{\text{PF}} = 33\%$，$\Phi_{\text{ISC}} = k_{\text{ISC}}/k_p = 1.9/2.9 \approx 65.5\%$，激子每次进入 $S_1$ 有约 $34.5\%$ 的概率逃逸出循环；而 `DBSeBN` 的 $k_{\text{ISC}}$ 增至 $1.34 \times 10^9\text{ s}^{-1}$ 且 $k_r^S$ 降至 $1.3 \times 10^7\text{ s}^{-1}$，使 $\Phi_{\text{ISC}} = 13.4/13.5 \approx 99.3\%$，$\Phi_{\text{PF}}$ 跌至 $1\%$（逃逸概率由约 $35\%$ 骤降至约 $1\%$，缩小逾 30 倍）。尽管 $k_{\text{RISC}}$ 暴增 **85 倍**，与缩小的逃逸概率相乘抵消后，宏观 $k_d$ 仅增大 **2.48 倍**（$\tau_{\text{DF}}$ 仅由 $20.8$ 缩至 $8.4\ \mu\text{s}$）。
   - **对 `MR` $\to$ `Cl-MR` $\to$ `Br-MR` 循环滞留的定量解释**：在 `0e468db24001309fe67d`（PDF P4–5, Table 3）中，假定 $\Phi_{\text{RISC}} \approx 1$ 后直接追踪由 $S_1 \to T_1 \to S_1$ 后的去向分支比：对于 `Cl-MR`，再次返回辐射衰减（$\Phi_r^S \Phi_{\text{ISC}}$）、内转换（$\Phi_{\text{IC}} \Phi_{\text{ISC}}$）与**再度折返 $T_1$（$\Phi_{\text{ISC}}^2$）**的概率分别为 $20\%$、$3.6\%$ 与 $16\%$；而在 `Br-MR` 中，因 $\Phi_{\text{ISC}}$ 高达 $83\%$（$\Phi_r^S$ 跌至 $13\%$），再次辐射概率仅为 $11\%$、内转换为 $3.4\%$，而**再度折返 $T_1$ 的概率 $\Phi_{\text{ISC}}^2$ 飙升至 $69\%$（是 `MR` 的 $0.55\%$ 的 125 倍）**！激子被锁定在高频 $S_1 \leftrightarrow T_1$ 空转循环中反复停驻，无法有效通过辐射通道逃逸，加之每次循环累积的 $k_{\text{IC}}$ 与三重态损耗，导致 `Br-MR` 的总 $\Phi_{\text{PL}}$ 停滞在 $76\%$。
   - **稳态平衡品质因数（FOM）视角**：Diesing 等人指出（`file_id: 83a37a8139fdcf003027`, PDF P7–9, Eqs. 1–3），器件在恒流激发下的稳态激子平衡常数 $K_{\text{eq}} = [S_1]/[T_1] = \frac{3 k_{\text{RISC}} + k_T}{3 k_S + k_{\text{ISC}}}$ 并不单独由 $k_{\text{RISC}}$ 决定，只有综合考虑辐射出光与 ISC/RISC 竞争的品质因数 $\text{FOM}_1 = k_r^S \frac{k_{\text{RISC}}}{k_{\text{ISC}}}$ 及 $\text{FOM}_2 = k_r^S K_{\text{eq}} = \frac{4 k_r^S k_{\text{RISC}}}{3 k_r^S + 4 k_{\text{ISC}}}$ 才与高亮度滚降指标 $J_{90}$ 显著相关（Spearman $\rho = 0.700$）。
   - **电致发光崩塌的键能瓶颈**：`Br-MR` 的直接 OLED 崩塌（$\text{EQE}_{\max} = 4.2\%$, $L_{\max} = 10.3\text{ cd m}^{-2}$）除动力学循环滞留加剧双激子湮灭外，决定性因素在于其计算 C–Br 键均裂解离能（BDE）仅为 **$3.07\text{–}3.13\text{ eV}$**（`Cl-MR` 为 $3.93\text{–}3.97\text{ eV}$，`MR` C–H 键为 $4.82\text{–}4.83\text{ eV}$；`file_id: 0e468db24001309fe67d`, PDF P5–6, Table 4），已逼近其 $S_1$ 能量（$2.71\text{–}2.79\text{ eV}$）与电致工作电压（$>5\text{ V}$）下的热激子/湮灭能态，直接诱发 C–Br 断键降解。

---

### 3. 用表观反推速率验证循环抵消模型时的参数代数依赖（可辨识性）陷阱

> *诚实边界说明：当前授权 PDF 文献库中未检索到以“参数可辨识性（identifiability）”为专论主题的独立方法学论文；以下严格依据库内各实验文献实际使用的动力学反推方程组剖析其代数结构陷阱。*

在标准双态动力学实验拟合中（如 `file_id: 6c53d8d7a70c74d042cd`, PDF P15, Eqs. 1–6；`file_id: 0e468db24001309fe67d`, PDF P4–5；`file_id: b914c796a35ec47149d9`, PDF P54, Eqs. 3-2~3-3），实验直接可测的独立宏观观测量仅有 **4 个**：$\tau_p$（或 $k_p = 1/\tau_p$）、$\tau_d$（或 $k_d = 1/\tau_d$）、$\Phi_p$ 与 $\Phi_d$（总 $\Phi_{\text{PL}} = \Phi_p + \Phi_d$）；而微观动力学模型包含 **5 个未知速率常数**：$k_r^S, k_{\text{nr}}^S, k_{\text{ISC}}, k_{\text{RISC}}, k_{\text{nr}}^T$，自由度本身**欠定（不可独立辨识）**。文献通常强制施加封闭假设（如假设 $k_r^T = k_{\text{nr}}^T = 0$，令 $\Phi_{\text{RISC}} = 1$；或如 `b914c796a35ec47149d9` 令 $k_{\text{IC}} \ll k_r^S$ 而忽略 $k_{\text{IC}}$）后采用如下反推链条：
$$k_p = \frac{1}{\tau_p}, \quad k_d = \frac{1}{\tau_d}, \quad k_{r,S} \approx \Phi_p k_p, \quad k_{\text{ISC}} = k_p - k_{r,S} - k_{\text{nr},S}, \quad k_{\text{RISC}} = \frac{k_p k_d \Phi_d}{k_{\text{ISC}} \Phi_p}$$

由此产生两个严重的代数依赖陷阱：
1. **循环自证（重言式）陷阱**：将反推式 $k_{\text{RISC}} = \frac{k_p k_d \Phi_d}{k_{\text{ISC}} \Phi_p}$ 移项即得 $k_d \equiv k_{\text{RISC}} \cdot \frac{k_{\text{ISC}}}{k_p} \cdot \frac{\Phi_p}{\Phi_d} \approx k_{\text{RISC}} \cdot \Phi_{\text{escape}}$。由于 $k_{\text{RISC}}$ 并非独立直测所得，而是由实测 $k_d$ 除以极小的 $\Phi_p / \Phi_d$ 比值“放大”反算出来的，若再将反推得到的 $k_{\text{RISC}}$ 与 $\Phi_{\text{escape}}$ 代回相乘去“解释/验证”为何 $k_d$ 只缩短 2–3 倍，在逻辑上属于**代数恒等式循环自证**。
2. **极小 $\Phi_p$ 下的误差放大与强制近似偏差**：在重原子 MR-TADF 体系中（如 `DBSeBN` 的 $\Phi_{\text{PF}} = 1\%$、`BNCzBr` 的 $\Phi_p = 1\%$、`Br-MR` 的 $\Phi_{\text{PF}} = 13\%$），$\Phi_p$ 处于反推公式分母且接近时间分辨光谱（TCSPC）仪器响应与双指数劈分的噪声下限，$\Phi_p$ 或 $\tau_p$ 的微小测量误差会通过 $1/\Phi_p$ 被非线性放大几十倍并同步传导至 $k_{\text{RISC}}$ 与 $k_r^S$（导致假性的 $k_r^S$ 骤降或 $k_{\text{RISC}}$ 虚高）；同时一旦存在不可忽略的三重态非辐射衰变或室温磷光（如 `tSeCzBN` 中观测到的 580 nm RTP 成分，`file_id: 2a8a81975f8312607fde`, PDF P11），$\Phi_{\text{RISC}} = 1$ 假设失效，$k_{\text{RISC}}$ 与 $k_{\text{nr}}^T$ 将发生强参数混叠。因此，验证循环模型必须引入不依赖上述封闭方程组的独立观测量（如瞬态吸收光谱 TAS 直测 $\Phi_{\text{ISC}}$ 与 $^3M^*$ 衰减、变温动力学或氧/受体猝灭实验）。

---

## 二、含硒直接发光 OLED 的成环拓扑、高亮度滚降与工作寿命分化

### 1. 三类典型含硒成环拓扑的直接发光 OLED 性能与实测寿命对比

当 Se 原子以不同拓扑嵌入 MR-TADF 分子时，直接发光（未引入敏化剂的二进制发光层）OLED 的效率滚降与工作寿命跨越 **0.3 h 至 1341 h** 三个数量级：

1. **外围六元含硒酮环（Selenoxanthone, STO）：代表分子 `BN-STO`（对比 `BN-XTO`，`file_id: 6b264a18a201b1befbba`, PDF P5–7；`file_id: e112c88102df02a4da65`, PDF P2, P4–5）**
   - **效率与滚降**：3 wt% 主客体二进制纯绿光 OLED（$\lambda_{\text{EL}}$ 纯绿、FWHM $= 34\text{ nm}$、CIE $(0.19, 0.70)$）实现极高的 $\text{EQE}_{\max} = 40.1\%$、$\text{EQE}_{100} = 39.0\%$、$\text{EQE}_{1000} = 28.1\%$（滚降 $30\%$），$L_{\max} = 93,313\text{ cd m}^{-2}$；相比不含 Se 的 `BN-XTO`（$\text{EQE}_{\max} = 37.2\%$、$\text{EQE}_{1000} = 18.6\%$），$k_{\text{RISC}}$ 提升 4 倍至 $1.2 \times 10^5\text{ s}^{-1}$ 有效缓解了滚降（`file_id: 6b264a18a201b1befbba`, PDF P5–7）。
   - **实测寿命**：在 $L_0 = 1000\text{ cd m}^{-2}$ 下，**$\text{LT}_{50} = 35\text{ h}$**，远短于 `BN-XTO` 的 $\text{LT}_{50} = 354\text{ h}$（`file_id: 6b264a18a201b1befbba`, PDF P6）。

2. **母核内嵌折叠六元吩硒嗪环（Phenoselenazine, PSeZ / BSe）：代表体系 `BNSSe` / `BNSeSe` 与 `PSeZBN1` / `PSeZBN2`（`file_id: 2989b98a286aaa27dcbc`, PDF P4–5, Table 2；`file_id: 6c53d8d7a70c74d042cd`, PDF P10–13, Tables 1–2；`file_id: e112c88102df02a4da65`, PDF P2, P4–5）**
   - **效率与滚降**：
     - `BNSSe` 与 `BNSeSe`（1 wt% in `DMIC-TRZ`）：$k_{\text{RISC}}$ 分别达 $6.0 \times 10^5$ 与 $2.0 \times 10^6\text{ s}^{-1}$（`BNSeSe` 的 $\tau_{\text{DF}} = 1.0\ \mu\text{s}$），直接二进制 OLED 实现 $\text{EQE}_{\max}$ 为 $35.7\%$ 与 $36.8\%$，$\text{EQE}_{1000}$ 为 $32.0\%$ 与 $34.0\%$，$\text{EQE}_{10000}$ 仍维持 $18.9\%$ 与 $21.9\%$（超低滚降，`file_id: 2989b98a286aaa27dcbc`, PDF P4–5, Table 2）。
     - `PSeZBN1` vs `PSeZBN2`（in `DMIC-TRZ`）：拟平伏构象调控的 `PSeZBN2` 兼具 $k_{\text{RISC}} = 2.2 \times 10^6\text{ s}^{-1}$ 与 $k_r^S = 4.9 \times 10^7\text{ s}^{-1}$，在 5 wt% 二进制器件中获得 $\text{EQE}_{\max} = 29.5\%$、$\text{EQE}_{1000} = 29.0\%$、$\text{EQE}_{10000} = 25.1\%$、$100,000\text{ cd m}^{-2}$ 下仍达 $15.1\%$，以及 $L_{\max} = 159,300\text{ cd m}^{-2}$（`file_id: 6c53d8d7a70c74d042cd`, PDF P10–13）。
   - **实测寿命（数小时至数十小时）**：在 $L_0 = 1000\text{ cd m}^{-2}$ 下，直接母核内嵌六元环的 **`BNSSe` 仅 $\text{LT}_{50} = 4.8\text{ h}$**、**`BNSeSe` 仅 $\text{LT}_{50} = 4.1\text{ h}$**（`file_id: e112c88102df02a4da65`, PDF P5）；`PSeZBN1` 的 **$\text{LT}_{50}$ 仅 $0.3\text{ h}$**，经构象调控加速激子利用后的 `PSeZBN2` 提升至 **$\text{LT}_{50} = 41.0\text{ h}$**（仍止步于数十小时量级，`file_id: 6c53d8d7a70c74d042cd`, PDF P10）。

3. **稠合平面五元二苯并硒吩环（Dibenzoselenophene, DBSe）：代表体系 `DBSe-BN`、`DBSeBN`、`BCzBNSSe`、`tSeCzBN`（`file_id: e112c88102df02a4da65`, PDF P2–7；`file_id: 33c50bcdfa1e6a3a677c`, PDF P4–6；`file_id: 0c08a01b91d873fe495e`, PDF P7–8；`file_id: 2a8a81975f8312607fde`, PDF P13–16）**
   - **效率与滚降**：
     - **`DBSe-BN`**（3 wt% in `DMIC-TRZ`）：$k_{\text{RISC}} = 2.5 \times 10^6\text{ s}^{-1}$、$\Phi_{\text{PL}} = 99\%$、$k_r = 2.8 \times 10^8\text{ s}^{-1}$、水平偶极比 $\Theta_{\parallel} = 98\%$。二进制直接纯绿光 OLED（$\lambda_{\text{EL}} = 517\text{ nm}$, FWHM $= 24\text{ nm}$, CIE $(0.18, 0.73)$）达到 **$\text{EQE}_{\max} = 38.8\%$**、$\text{EQE}_{100} = 37.4\%$、$\text{EQE}_{1000} = 33.7\%$（仅衰减 $13.1\%$）、$\text{EQE}_{10000} = 25.5\%$（`file_id: e112c88102df02a4da65`, PDF P5, P7 Table 2）。
     - **`DBSeBN`**（蓝光 480 nm，3 wt% in `p-PhBCzPh`）：$k_{\text{RISC}} = 1.11 \times 10^7\text{ s}^{-1}$，$\text{EQE}_{\max}/\text{EQE}_{1000}/\text{EQE}_{10000} = 31.3\% / 23.3\% / 8.6\%$（显著优于 `DBTBN` 的 $15.4\%$ @ 1000；`file_id: 33c50bcdfa1e6a3a677c`, PDF P6, Table 2）。
     - **`BCzBNSSe`**（520 nm，外围稠合五元 Se 芳环）：$\text{EQE}_{\max}/\text{EQE}_{1000}/\text{EQE}_{10000} = 31.3\% / 31.2\% / 25.6\%$（`file_id: 0c08a01b91d873fe495e`, PDF P8, Table 2）。
   - **实测寿命（数百至上千小时量级）**：
     - **`DBSe-BN`** 二进制直接发光 OLED 在 $L_0 = 1000\text{ cd m}^{-2}$ 下实测 **$\text{LT}_{50} = 1341\text{ h}$**，较 `BNSeSe`（4.1 h）和 `BN-STO`（35 h）分别提升 **327 倍与 38 倍**；在 $L_0 = 5000\text{ cd m}^{-2}$ 的 `Ir(ppy)3` 磷光敏化三元器件中测得 $\text{LT}_{50} = 318\text{ h}$（`file_id: e112c88102df02a4da65`, PDF P5, P7 Table 2）。
     - **`BCzBNSSe`** 在 $L_0 = 1000\text{ cd m}^{-2}$ 下实测 **$\text{LT}_{90} = 282\text{ h}$**（`file_id: 0c08a01b91d873fe495e`, PDF P7）。
     - **`tSeCzBN`**（苯并硒吩咔唑五元环，超荧光 HF 器件）在 $L_0 = 1000\text{ cd m}^{-2}$ 下测得 **$\text{LT}_{80} = 107.0\text{ h}$**（`file_id: 2a8a81975f8312607fde`, PDF P15）。

---

### 2. 化学键解离能（BDE/TBDE）、芳香性与成环张力/刚性的定量机理

上述寿命悬殊分化的物理化学根源在于**五元环芳香六隅体稳定化 vs 六元环非芳香褶皱张力导致的键强落差**：

1. **芳香性（NICS）与键解离能（BDE / TBDE）对比**：
   - 在基态 B3LYP/6-31G* 计算中（`file_id: e112c88102df02a4da65`, PDF P2–3, Fig. 1a），六元含硒环单元均呈现**非芳香性**：$\text{NICS}(0)$ 分别为 $-0.06$（吩硒嗪 `PSeZ`）、$+0.38$（`BSe`）与 $+1.19$（硒杂氧杂蒽酮 `STO`）；相应的 C–Se 键基态 BDE 分别低至 **$126.4\text{ kJ mol}^{-1}$**（`PSeZ`，约 $1.31\text{ eV}$）、**$169.1\text{ kJ mol}^{-1}$**（`BSe`，约 $1.75\text{ eV}$）和 **$166.9\text{ kJ mol}^{-1}$**（`STO`，约 $1.73\text{ eV}$）。在激发三重态下键强进一步削弱：`BN-STO` 中两条 C–Se 键的三重态解离能（TBDE）仅 **$1.584\text{ eV}$ 与 $1.178\text{ eV}$**（远低于 `BN-XTO` C–O 键的 $2.272\text{ eV}$ 与 $1.815\text{ eV}$，`file_id: 6b264a18a201b1befbba`, PDF P6）。这些数值**远低于绿光/蓝光 MR-TADF 激子能量（$>2.4\text{ eV}$）**，因此在电致发光运行过程中极易发生 C–Se 键均裂解离。
   - 相反，五元二苯并硒吩环（`DBSe`）依据 Clar 规则引入大半径 Se 原子构建了**典型芳香性六隅体五元环**，其 $\text{NICS}(0) = -6.87$，使 C–Se 键基态 BDE 跃升至 **$277.9\text{ kJ mol}^{-1}$**（约 **$2.88\text{ eV}$**，`file_id: e112c88102df02a4da65`, PDF P2；`BCzBNSSe` 亦报告五元环 C–Se BDE $> 2.8\text{ eV}$，`file_id: 0c08a01b91d873fe495e`, PDF P7），**显著超越自身绿光单/三线态激子能量（$S_1 = 2.40\text{ eV}, T_1 = 2.55\text{ eV}$）**，从而从化学键热力学上抑制激发态断键。

2. **成环张力、几何刚性与重组能**：
   - 大原子半径的 Se 强行嵌入六元环时引起显著的蝶形褶皱（如 `BNSSe`、`BNSeSe` 的非平面扭曲结构，`file_id: 2989b98a286aaa27dcbc`, PDF P3）与较大骨架振动弛豫，总重组能 $\lambda$ 高达 $2908\text{ cm}^{-1}$（`BNSeSe`，$S = 7.79$）和 $2297\text{ cm}^{-1}$（`BN-STO`，$S = 35.39$）（`file_id: e112c88102df02a4da65`, PDF P3–4）。
   - 而平面五元芳香环 `DBSe-BN` 的五元环内角和实测单晶值为精确的 **$540^\circ$**，有效释放了大原子成环张力并抑制 C–N 单键旋转等脆弱自由度（如 `BCzBNSSe` 亦消除了 C–N 旋转不稳定键，`file_id: 0c08a01b91d873fe495e`, PDF P7），使总重组能 $\lambda$ 骤降至 **$1316\text{ cm}^{-1}$**（$S = 4.50$），同时凭借快速 $k_{\text{RISC}}$（$2.5 \times 10^6\text{ s}^{-1}$）与 $k_r$（$2.8 \times 10^8\text{ s}^{-1}$）抑制了高能态三线态–三线态湮灭（TTA）诱发的化学解离，将寿命推升至 $1341\text{ h}$ 量级（`file_id: e112c88102df02a4da65`, PDF P2–5, P7）。

---

### 3. 跨论文比较工作寿命数值时的器件条件边界

不同文献间的 $\text{LT}$ 数值受外在器件边界条件强烈影响，不能脱离实验口径直接横向等同比较：
1. **寿命衰减终点与初始亮度 $L_0$ 口径差异**：如 `DBSe-BN` 二进制（$\text{LT}_{50} = 1341\text{ h}$ @ $1000\text{ cd m}^{-2}$）vs 三元敏化（$\text{LT}_{50} = 318\text{ h}$ @ $5000\text{ cd m}^{-2}$，`file_id: e112c88102df02a4da65`, PDF P7 Table 2）、`BCzBNSSe` 报道的是 **$\text{LT}_{90} = 282\text{ h}$** @ $1000\text{ cd m}^{-2}$（`file_id: 0c08a01b91d873fe495e`, PDF P7）、而 `tSeCzBN` HF 报道的是 **$\text{LT}_{80} = 107.0\text{ h}$** @ $1000\text{ cd m}^{-2}$（`file_id: 2a8a81975f8312607fde`, PDF P15），衰减百分比终点及 $L_0$ 加速退化系数不同。
2. **发光层体系边界（直接二进制 vs 敏化三元 HF/磷光敏化）**：`tSeCzBN` 的直接二进制 OLED 因载流子注入势垒和复合平衡问题“器件寿命仍然偏低（problematically low）”，其 $107.0\text{ h}$ 的 $\text{LT}_{80}$ 是在引入 TADF 敏化剂的超荧光（HF）器件中获得的（`file_id: 2a8a81975f8312607fde`, PDF P15）；因此直接二进制寿命与 HF 寿命不可混比。
3. **主体选择与 HOMO/LUMO 载流子平衡效应**：`BNSSe`、`BNSeSe`、`PSeZBN1/2`、`DBSe-BN` 均采用双极性 TADF 主体 `DMIC-TRZ`（有助于激子快速回收），而 `e112c88102df02a4da65`（PDF P5–6）指出将主体换为弱 TADF 宽带隙主体 `SiTrzCz2` 会改变寿命；同时 `2a8a81975f8312607fde`（PDF P15）通过反偏瞬态 EL 实验证明，即便分子光稳定性相反，加深 HOMO（`tSeCzBN` $-5.48\text{ eV}$ vs `DtBuCzB` $-5.34\text{ eV}$）缩小主体/敏化剂/客体间 HOMO 势垒差（$0.50\text{ eV}$ vs $0.64\text{ eV}$）可大幅抑制空穴捕获，从而主导寿命差异。
4. **激子能量波段与载流子传输堆栈/工艺**：纯绿光（517–520 nm，$S_1 \sim 2.40\text{ eV}$）与天蓝/深蓝光（480 nm）所承受的高能激子负载、激发波长及功能层堆栈（如 `HAT-CN/TAPC/TCTA/mCBP/POT2T/ANT-BIZ` vs `TmPyPB`）和真空蒸镀/封装条件不同，均会直接影响最终实测 $\text{LT}$。

---

## 三、电致发光与光化学上转换的反向筛选、归一化口径及双通道鉴别

### 1. 重原子（尤其溴）在直接 OLED 与 TTA-UC 中的反向筛选机制与定量逆袭

1. **反向筛选的物理逻辑**：
   - **直接 OLED**：需要尽可能抑制正向 $k_{\text{ISC}}$、维持高 $k_r^S$ 与快 $k_{\text{RISC}}$，且对电致激子能量下的化学键强度要求极高（如前述 `Br-MR` C–Br BDE 仅 $3.07\text{–}3.13\text{ eV}$，直接导致 $\text{EQE}_{\max}$ 跌至 $4.2\%$、$L_{\max}$ 崩塌至 $10.3\text{ cd m}^{-2}$；`file_id: 0e468db24001309fe67d`, PDF P6）。
   - **TTA-UC 光敏剂**：工作机理为光敏剂吸收低能光子 $\xrightarrow{\text{ISC}}$ 生成 $^3\text{PS}^*$ $\xrightarrow{\text{TTET}}$ 将三线态能量传递给湮灭剂 $\xrightarrow{\text{TTA}}$ 由湮灭剂发出上转换荧光。因此光敏剂**自身不需要发光**（高 PLQY 与快 RISC 反而与 TTET 竞争造成单重态辐射耗散），而是追求高摩尔消光系数 $\varepsilon$、**趋近 100% 的 $\Phi_{\text{ISC}}$**、微秒级长三线态寿命以及尽量低的自身重吸收重叠（`file_id: b914c796a35ec47149d9`, PDF P4, P49, P52–54；`file_id: f3f46d4ba0495b2569a6`, PDF P5）。

2. **溴修饰 MR-TADF 的定量逆袭配对数据：`BNCz` vs `BNCzBr` 配对 `TIPS-Nph`（脱氧甲苯，450 nm 激发，`file_id: b914c796a35ec47149d9`, PDF P4, P49, P52–56, 表 3.3–3.4）**
   - 引入溴原子通过内重原子效应（iHAE）将 $\langle S_1 | \hat{H}_{\text{SO}} | T_3 \rangle$ 从 $0.19\text{ cm}^{-1}$（`BNCz`）拉升至 $2.86\text{ cm}^{-1}$（`BNCzBr`），使 $k_{\text{ISC}}$ 提升 **11.5 倍**（$8.6 \times 10^7 \to 99.3 \times 10^7\text{ s}^{-1}$），$\Phi_{\text{ISC}}$ 由 $0.54$ 跃升至 **$0.99$**（单重态氧产率 $\Phi_\Delta$ 由 $0.68$ 升至 $0.84$），而 $k_r^S$ 由 $7.3 \times 10^7$ 降至 $0.7 \times 10^7\text{ s}^{-1}$。
   - **自身 PLQY 暴跌而 UC 效率暴涨**：`BNCzBr` 自身 $\Phi_{\text{PL}}$ 从 `BNCz` 的 **$0.86$ 暴跌至 $0.16$**（$\Phi_p: 0.46 \to 0.01$, $\Phi_d: 0.40 \to 0.15$），同时维持了 $\tau_d = 48.2\ \mu\text{s}$ 的长三线态延迟寿命（`BNCz` 为 $43.1\ \mu\text{s}$）、略微扩大的 $\Delta E_{\text{ST}}$（$0.16$ vs $0.14\text{ eV}$）以阻抑无效 RISC、以及更强的吸收（$\varepsilon = 2.15 \times 10^4$ vs $1.87 \times 10^4\text{ M}^{-1}\text{ cm}^{-1}$）和低光谱重叠积分（$A = 2.3$ vs $2.5$）。
   - 在配对紫外湮灭剂 `TIPS-Nph`（$T_1 = 2.12\text{ eV}$，最佳浓度 $0.8 / 1.0\text{ mM}$）后，归一化上转换量子产率 $\Phi_{\text{UC}}'$ 从 **`BNCz/TIPS-Nph` 的 $1.7\%$ 逆袭跃升至 `BNCzBr/TIPS-Nph` 的 $12.5\%$（提高 7.35 倍）**，阈值激发功率密度 $I_{\text{th}}$ 由 $60.3\text{ mW cm}^{-2}$ 骤降至 $9.8\text{ mW cm}^{-2}$（`file_id: b914c796a35ec47149d9`, PDF P52, P54, P56）。
   - 相似的重原子促进趋势亦见于 `BN-2O` / `BN-2S` / `BN-2Se` + `1,4-DTNA` 蓝转紫外 TTA-UC 体系：O $\to$ S $\to$ Se 使 $\Phi_{\text{ISC}}$ 依次升至 $39.4\% \to 74.7\% \to 95.0\%$，绝对 $\Phi_{\text{UC}}$（50% 上限口径）从 $3.9\% \to 5.9\% \to 8.7\%$（`0a40489d4f8ef82a0d26`, PDF P43 记 8.7%，P55 总结记 8.2%；`fe9cb5394315fe49ca15`, PDF P1 记 8.7%），$I_{\text{th}}$ 从 $15 \to 6.2 \to 1.7\text{ mW cm}^{-2}$（低于太阳辐照度 $2.7\text{ mW cm}^{-2}$）。

---

### 2. $\Phi_{\text{UC}}$ 的两种理论上限归一化口径与外重原子效应（eHAE）的差异化影响

1. **两种理论上限归一化口径（差值正好为 2 倍）**：
   - **绝对上转换量子产率口径（$\Phi_{\text{UC}}$，理论上限 $50\%$ 或 $0.5$）**：双分子 TTA 过程中两个三线态激子碰撞最多产生 1 个高能单重态发射光子，故光子转化效率物理极限为 $50\%$（如 `fe9cb5394315fe49ca15`, PDF P1 和 `0a40489d4f8ef82a0d26`, PDF P43 报道 `BN-2Se/1,4-DTNA` 的 $\Phi_{\text{UC}} = 8.7\%$ 时明确标注“最大值为 50%”）。
   - **归一化上转换效率口径（$\Phi_{\text{UC}}'$，理论上限 $100\%$ 或 $1.0$）**：将理论极限定为 $100\%$，即 $\Phi_{\text{UC}}' = 2 \Phi_{\text{UC}}$（如 `b914c796a35ec47149d9`, PDF P4, P52 报道 `BNCzBr/TIPS-Nph` 的 $\Phi_{\text{UC}}' = 12.5\%$ 与 `f3f46d4ba0495b2569a6`, PDF P8 报道 `MR-1/DPA` 的 $\Phi_{\text{UC}}' = 14.0\%$；若折算为 50% 绝对口径则分别为 $6.25\%$ 与 $7.0\%$）。跨文献对标时若忽视是否乘以系数 2，将直接引入 2 倍偏差。

2. **内重原子效应（iHAE）vs 外重原子效应（eHAE）的相反作用**：
   - iHAE 通过共价键将重原子精准锚定在光敏剂骨架上，选择性增强光敏剂的 $\Phi_{\text{ISC}}$ 而不损伤湮灭剂的荧光辐射；
   - 而采用含重原子卤代溶剂（如氯苯 `ClB`、1,2,4-三氯苯 `TCB`、溴苯 `BrB`）引入 **eHAE 会显著劣化 TTA-UC 性能**（`b914c796a35ec47149d9`, PDF P5, P56–58）：（i）含多氯或溴原子溶剂（`TCB`、`BrB`）通过分子间碰撞直接淬灭湮灭剂 `TIPS-Nph` 的激发态荧光；（ii）即使在未淬灭 `TIPS-Nph` 的 `ClB` 中，由于溶剂极性升高，导致光敏剂 `BNCzBr` 在 450 nm 处的 $\varepsilon$ 由甲苯中的 $2.15 \times 10^4$ 降至 $1.81 \times 10^4\text{ M}^{-1}\text{ cm}^{-1}$，$\Phi_\Delta$ 由 $0.84$ 降至 $0.71$，最终使 `BNCzBr/TIPS-Nph` 的 $\Phi_{\text{UC}}'$ 从甲苯中的 **$12.5\%$ 降至 `ClB` 中的 $8.9\%$**。

---

### 3. 长波红光激发含硒 MR-TADF 双上转换发射带的通道鉴别与排除假阳性 TADF

以红光 **640 nm（1.94 eV）** 激发含硒 MR 光敏剂 `BNOSe`（$S_1 = 2.01\text{ eV}$ @ 617 nm，$T_1 = 1.75\text{ eV}$ @ 710 nm，$\Delta E_{\text{ST}} = 0.26\text{ eV}$）与受体/湮灭剂 `DPA`（$T_1 = 1.72\text{–}1.76\text{ eV}$，$S_1 = 3.01\text{ eV}$ @ 412 nm）的脱氧 1,2-二甲苯溶液为例，体系同时观测到两条上转换发射带（`file_id: 0a40489d4f8ef82a0d26`, PDF P3, P6, P49–55）：
- **412 nm（3.01 eV）蓝紫光带**：反斯托克斯位移达 $1.07\text{ eV}$（文中小结记 $1.05\text{ eV}$），$\Phi_{\text{UC}} = 19.3\%$（P55），归属为**双分子 `TTA-UC` 通道**；
- **617 nm（2.01 eV）红橙光带**：反斯托克斯位移 $0.07\text{ eV}$，$\Phi_{\text{UC}} = 13.4\%$（P55），归属为光敏剂自身的**单分子/单光子热带吸收上转换（HBA-ASPL / `SPA-UC`）通道**（从 $S_0$ 热布居振动能级 $v=1$ 吸收 640 nm 光子跃迁至 $S_1$ 后辐射回落）。

严格区分上述双分子通道与单分子/单光子通道，并排除“假阳性延迟荧光（TADF）”需联合以下 **五维实验判据**：

1. **激发光功率密度的双对数斜率判据（区分双分子/双光子 vs 单光子）**：
   - **TTA-UC 通道（412 nm）**：低激发功率密度下上转换发光强度对功率密度呈二次方依赖（双对数图实测斜率 **$2.08$**），随激光功率升高逐渐向线性区过渡（斜率变为 **$1.68$**，`file_id: 0a40489d4f8ef82a0d26`, PDF P52, 图 4.7e）。
   - **SPA-UC 通道（617 nm）**：在整个测试功率密度范围内严格保持**线性依赖（双对数斜率 $= 1.06$）**（PDF P52, 图 4.7f），直接证实其为单光子过程，既排除了双分子 TTA 机制，也排除了双光子吸收（TPA-ASPL，其斜率应为 2）。

2. **氧气敏感性对照判据（直接锁定三线态介入并排除假阳性 TADF）**：
   - **TTA-UC（412 nm）**：依赖长寿命三线态（$^3\text{BNOSe}^*$ 与 $^3\text{DPA}^*$），在 Ar 脱氧条件下发射强烈，而在**空气条件下被分子氧完全淬灭**（`file_id: 0a40489d4f8ef82a0d26`, PDF P53–54, 图 4.11）。
   - **SPA-UC（617 nm）**：仅在 $S_0(v=1) \leftrightarrow S_1$ 单重态流形内完成，不经由 $T_1$ 态，因此**在空气和 Ar 氛围中发射强度几乎完全不变（对氧气不敏感）**。这一特性构成了排除假阳性 TADF 的关键判据——若 617 nm 光子由 $T_1 \xrightarrow{\text{RISC}} S_1$ 的 TADF 通道产生，必将在空气中遭氧剧烈淬灭（对照 `e7c43550a0e35c818ede`, PDF P3–4 中对 `CzBSe` 高氧敏性的论述）。

3. **变温稳态发光与 Arrhenius 热活化能校验**：
   - 根据玻尔兹曼分布，$S_0(v=1)$ 振动态布居随温度升高而增大。在 190–300 K 空气条件下测得 617 nm **SPA-UC 强度随温度升高而单调增强**，经 $I \propto \exp(-\Delta E_a / k_B T)$ 拟合获得活化能 $\Delta E_a = 0.06\text{ eV}$，与激发光子能量（$1.94\text{ eV}$ @ 640 nm）和 0–0 发射能量（$2.01\text{ eV}$ @ 617 nm）之间的能量差 **$0.07\text{ eV}$** 高度吻合（`file_id: 0a40489d4f8ef82a0d26`, PDF P52–53, 图 4.10；亦与 `file_id: e7c43550a0e35c818ede`, PDF P4 在有氧条件下测得 `DABNA-2` 和 `CzBN` 纯 HBA-ASPL 活化能 $0.087$ 和 $0.089\text{ eV}$ 排除 RISC 干扰的策略一致）。

4. **时间分辨瞬态荧光（TR-PL）与低温磷光/$\Delta E_{\text{ST}}$ 排伪检验**：
   - 对单组分 `BNOSe` 在脱氧（Ar）条件下测量的 TR-PL 曲线（`file_id: 0a40489d4f8ef82a0d26`, PDF P50, 图 4.5）**完全未观测到微秒级延迟荧光成分**，且由 77 K 磷光（710 nm, $1.75\text{ eV}$）与室温荧光（617 nm, $2.01\text{ eV}$）测得的 **$\Delta E_{\text{ST}} = 0.26\text{ eV}$** 显著过大，室温下热激活 RISC 被能垒阻塞，从而彻底排除了“经三线态 RISC 产生假阳性 TADF 上转换”的可能性（此外还可通过对比 ASPL 与 Stokes 激发瞬态荧光瞬发衰减曲线的一致性确认共源于 $S_1 \to S_0$，`file_id: e7c43550a0e35c818ede`, PDF P3）。

5. **纳秒瞬态吸收光谱（ns-TAS）与 Stern–Volmer 动力学同步追踪**：
   - 单组分 `BNOSe` 在 532 nm 脉冲激发下于 380、460、650 nm 呈现 $^3\text{BNOSe}^*$ 的 $T_1 \to T_n$ 瞬态吸收（寿命 $18\ \mu\text{s}$）及 580 nm 基态漂白；加入 `DPA`（0.9 mM）后，660 nm 处 $^3\text{BNOSe}^*$ 衰减（$\tau_{\text{decay}} = 2.4\ \mu\text{s}$）与 425 / 455 nm 处新生成的 $^3\text{DPA}^*$ 特征吸收上升（$\tau_{\text{increase}} = 2.2\ \mu\text{s}$）**在时间动力学上严格同步**，随后 $^3\text{DPA}^*$ 以 $\tau_{\text{decay}} = 213\ \mu\text{s}$ 缓慢衰减；Stern–Volmer 拟合得 $k_q = 4.9 \times 10^9\text{ M}^{-1}\text{ s}^{-1}$、$\Phi_{\text{TTET}} = 85\%$（`file_id: 0a40489d4f8ef82a0d26`, PDF P51, 图 4.7–4.9）。由此在微观粒子数演化层面直接实证了 412 nm 通道的双分子 TTET–TTA 机制，而 617 nm 通道无需受体 `DPA` 参与即可独立存在。