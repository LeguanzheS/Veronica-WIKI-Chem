# 硼氮多重共振（MR-TADF）分子中重原子取代的激发态动力学、键稳定性与跨场景筛选机制

> **取证说明（Arm C：Wiki + 原始 PDF 协同）**：以下所有数据均通过 Wiki 知识页与 `desk8.sqlite3` 检索锚点，并回查对应原始 PDF 电子页码及 `literature.sqlite3` 核实。文中保留原文报告单位与符号，若存在单位换算、计算复核或原文排印异文（如 PDF 提取中 `μs` 被识别为 `ms`、表注亮度误印、预印本与期刊版差异等），均单独标明。对当前通道未收录的底层参数，明确标注“当前通道未记载该项”。

---

## 一、微观 $k_{\mathrm{RISC}}$ 跃升与宏观延迟寿命 $\tau_{\mathrm{DF}}$、荧光产率及器件效率的背离

### 1.1 四组同主体配对体系的定量背离对照

引入硒、氯或溴重原子可显著增强自旋轨道耦合（SOC），在 $\Delta E_{\mathrm{ST}}$ 基本不变（甚至略微增大）的条件下使表观 $k_{\mathrm{RISC}}$ 提升十余倍至近百倍；然而，宏观延迟荧光寿命 $\tau_{\mathrm{DF}}$ 往往仅缩短 2–4 倍，而在溴取代时甚至出现 $\tau_{\mathrm{DF}}$ 缩短但单分子总荧光量子产率 $\Phi_{\mathrm{PL}}$ 停滞、直接电致发光效率与最大亮度严重崩塌的现象。核心配对数据汇总如下：

| 配对体系（低→高 $k_{\mathrm{RISC}}$） | 测量介质与口径 | $\Delta E_{\mathrm{ST}}$ (eV) | $k_{\mathrm{RISC}}$ ($\mathrm{s}^{-1}$) [倍数] | $\tau_{\mathrm{DF}}$ ($\mu\mathrm{s}$) [缩短倍数] | $\tau_{\mathrm{PF}}$ (ns) | $k_{\mathrm{r}}^{\mathrm{S}}$ ($\mathrm{s}^{-1}$) | $k_{\mathrm{ISC}}$ ($\mathrm{s}^{-1}$) [倍数] | $\Phi_{\mathrm{PF}} / \Phi_{\mathrm{DF}} / \Phi_{\mathrm{PL}}$ (%) | 直接/敏化 OLED 关键效率与保留率 | 出处 |
|---|---|---:|---|---|---|---|---|---|---|
| **DBTBN → DBSeBN**（S→Se 五元稠环） | 3 wt% p-PhBCzPh 薄膜；直接 OLED（同主体 3 wt%） | 0.13 → 0.13 | 1.3×10⁵ → 1.11×10⁷ [**85.38×**] | 20.8 → 8.4 [**2.48×**] | 3.5 → 0.7 | 9.4×10⁷ → 1.3×10⁷¹ | 1.9×10⁸ → 13.4×10⁸ [**7.05×**] | 33/61/94 → 1/89/90 | 峰值 EQE 31.6%→31.3%²；1,000 cd m⁻² 15.4%→23.3%（保留率 **48.7%→74.4%**）；$L_{\max}$ 8,529→12,156 cd m⁻² | `risc-residence-bottleneck`, `chen-2025-dbsebn.pdf` #page=4 (Table 1), #page=6 (Table 2) |
| **mPXSe-BN → pPXSe-BN**（吩硒嗪位点异构） | 动力学：3 wt% pPhBCzPh 单主体；器件：pPhBCzPh:PO-T2T (1:1) 二元主体 3 wt%³ | $E_{\mathrm{a}}^{\mathrm{RISC}}$: 134→151 meV（Table 1 未列 $\Delta E_{\mathrm{ST}}$） | 3.70×10⁴ → 5.62×10⁵ [**15.19×**] | 30.5 → 10.0 [**3.05×**] | 6.9 → 2.7 | 1.11×10⁸ → 6.19×10⁷ | 3.33×10⁷ → 3.09×10⁸ [**9.28×**] | 77/20/97 → 17/78/95 | 峰值 EQE 33.1%→31.7%；1,000 cd m⁻² 22.2%→26.7%；10,000 cd m⁻² 13.5%→18.8%（保留率 **40.8%→59.3%**） | `risc-residence-bottleneck`, `chen-2024-pxse-bn`, `chen-2024-pxse-bn.pdf` #page=5 (Table 1), #page=7 (Fig. 4 & text)；峰值取 `desk8` 关联记录 (#page=7) |
| **DSBN → DSeBN**（S→Se） | 动力学：2 wt% mCP 膜；器件：3 wt% 终端 + 10 wt% TDBA-Ac 敏化 | 0.10 → 0.09（77 K 稀甲苯起峰） | 1.03×10⁶ → 1.98×10⁶ [**1.92×**] | 1.36 → 0.52⁴ [**2.62×**] | 1.59 → 0.74 | 1.19×10⁸ → 1.49×10⁸ | 4.18×10⁸ → 1.13×10⁹ [**2.70×**] | 膜 $\Phi_{\mathrm{PL}}$ 93→95（DF 占比 74→84，见正文） | 敏化峰值 EQE 32.08%→35.31%；1,000 cd m⁻² 17.28%→25.05%（保留率 **53.9%→70.9%**）；$L_{\max}$ 4,353→4,524 cd m⁻² | `risc-residence-bottleneck`, `jin-2024-dsebn.pdf` #page=3 (Table 1 & 正文), #page=7 (Table 2) |
| **MR → Cl-MR → Br-MR**（H→Cl→Br） | 动力学：10 wt% DPEPO 膜；器件：MR/Cl-MR 10 wt%，**Br-MR 20 wt%** DPEPO 直接 OLED | 0.13 → 0.13 → 0.13（膜）；0.14 → 0.14 → 0.14（稀甲苯） | 2.8×10⁴ → 9.8×10⁴ [**3.50×**] → 5.9×10⁵ [**21.1×**] | 39 → 17 [**2.29×**] → 9.9 [**3.94×**] | 4.6 → 4.1 → 1.0 | 1.5×10⁸ → 1.2×10⁸ → 1.3×10⁸ | 1.6×10⁷ → 9.8×10⁷ [**6.13×**] → 8.3×10⁸ [**51.9×**] | 70/5/75 → 51/34/85 → 13/63/76 | 峰值 EQE 16% → 17% → **4.2%**；$L_{\max}$ 732 → 209 → **10.3 cd m⁻²**；$V_{\mathrm{on}}$ 4.0 → 4.2 → 5.0 V | `halogen-mr-upconversion-vs-oled`, `lee-2022-halogen-mr.pdf` #page=4 (Table 2–3), #page=5–6 (Table 4) |

> **表注与口径审计**：
> 1. `chen-2025-dbsebn.pdf` #page=4 正文概括 DBTBN 与 DBSeBN 的 $k_{\mathrm{r}}^{\mathrm{S}}$ “均约为 $10^7\ \mathrm{s}^{-1}$”，但原表 Table 1 实际列出 DBTBN 为 $9.4\times 10^7\ \mathrm{s}^{-1}$、DBSeBN 为 $1.3\times 10^7\ \mathrm{s}^{-1}$（下降约 7.2 倍）；该差异与 $\Phi_{\mathrm{PF}}$ 仅剩 1% 时的舍入敏感性密切相关。
> 2. `chen-2025-dbsebn.pdf` #page=6 Table 2 列出 3 wt% DBSeBN 的 $\mathrm{EQE}_{\max}$ 为 31.3%（Wiki 备注期刊摘要概括为 31.6%），此处以正文表格为准。
> 3. `chen-2024-pxse-bn` 的动力学测量（单主体 pPhBCzPh）与器件发光层（二元混合主体 pPhBCzPh:PO-T2T 1:1）不同；本文仅采用其二元 3 wt% 配对，不混入三元 1 wt% pPXSe-BN 的 37.1% 峰值数据。
> 4. `jin-2024-dsebn.pdf` Table 1 列明 DSeBN $\tau_{\mathrm{d}} = 0.52\ \mu\mathrm{s}$（Wiki 备注结论段写作 $0.56\ \mu\mathrm{s}$），且该组动力学（2 wt% mCP）与敏化器件（TDBA-Ac 敏化，3 wt% 终端）条件不一致；其 $\tau_{\mathrm{d}}$ 缩短倍数（2.62×）反而略大于 $k_{\mathrm{RISC}}$ 增幅（1.92×），说明不能忽略 $k_{\mathrm{r}}^{\mathrm{S}}$、$\Phi_{\mathrm{DF}}$ 与配方差异的共同作用。

### 1.2 分支比与 $S_1 \leftrightarrow T_1$ 自旋循环逃逸概率的定量解释

**单次 $T_1 \to S_1$ 跨跃（$k_{\mathrm{RISC}}$）与激子最终逃离 $S_1 \leftrightarrow T_1$ 循环（宏观衰减速率 $k_{\mathrm{d}} \approx 1/\tau_{\mathrm{DF}}$）是两个不同事件。** 在仅考虑一对 $S_1/T_1$ 且单重态满足准稳态近似的简化两态模型下，从 $T_1$ 经 RISC 返回 $S_1$ 的激子面临辐射跃迁（$k_{\mathrm{r}}^{\mathrm{S}}$）、内转换非辐射失活（$k_{\mathrm{IC}}$ 或 $k_{\mathrm{nr}}^{\mathrm{S}}$）和重新 ISC 回流至 $T_1$（$k_{\mathrm{ISC}}$）三路竞争。因此，返回 $S_1$ 后**单次逃离自旋循环的概率**为：

$$p_{\mathrm{escape}} = \frac{k_{\mathrm{r}}^{\mathrm{S}} + k_{\mathrm{IC}}}{k_{\mathrm{r}}^{\mathrm{S}} + k_{\mathrm{IC}} + k_{\mathrm{ISC}}} = 1 - \Phi_{\mathrm{ISC}}, \qquad k_{\mathrm{d}} = \frac{1}{\tau_{\mathrm{DF}}} \approx k_{\mathrm{loss}}^{\mathrm{T}} + k_{\mathrm{RISC}} \cdot p_{\mathrm{escape}}$$

其中，若重原子效应**同步大幅抬高 $k_{\mathrm{ISC}}$**（甚至压低 $k_{\mathrm{r}}^{\mathrm{S}}$），$p_{\mathrm{escape}}$ 将同步塌缩，平均每个激子在逃逸前经历的 $S_1 \leftrightarrow T_1$ 循环次数 $\langle N \rangle = 1/(1 - \Phi_{\mathrm{ISC}})$ 急剧攀升，微观 $k_{\mathrm{RISC}}$ 的跃升被高速回流严重抵消：

1. **MR / Cl-MR / Br-MR 的直接分支比证据（`lee-2022-halogen-mr.pdf` #page=4 Table 3 & #page=5 正文）**：
   原文假设 $\Phi_{\mathrm{RISC}} = 1$（忽略三重态失活）后，直接给出了 $S_1$ 三条退激分支产率（$\Phi_{\mathrm{r}}^{\mathrm{S}}$、$\Phi_{\mathrm{IC}}$、$\Phi_{\mathrm{ISC}}$）及回流后二次分配概率：
   - **MR**：$\Phi_{\mathrm{r}}^{\mathrm{S}} = 70\%$，$\Phi_{\mathrm{IC}} = 23\%$，$\Phi_{\mathrm{ISC}} = 7\%$ → 逃逸概率 $p_{\mathrm{escape}} = 93\%$（平均循环 1.08 次），再回流概率 $\Phi_{\mathrm{ISC}}\cdot\Phi_{\mathrm{ISC}} = \mathbf{0.55\%}$。复算 $k_{\mathrm{RISC}} \cdot (1-\Phi_{\mathrm{ISC}}) = 2.8\times 10^4 \times 0.93 = \mathbf{2.60\times 10^4\ \mathrm{s}^{-1}}$，与原表 $k_{\mathrm{DF}} = 2.6\times 10^4\ \mathrm{s}^{-1}$ 完全吻合。
   - **Cl-MR**：$k_{\mathrm{r}}^{\mathrm{S}}$ 微降至 $1.2\times 10^8\ \mathrm{s}^{-1}$，$k_{\mathrm{IC}}$ 降至 $2.2\times 10^7\ \mathrm{s}^{-1}$，$k_{\mathrm{ISC}}$ 升至 $9.8\times 10^7\ \mathrm{s}^{-1}$ → $\Phi_{\mathrm{r}}^{\mathrm{S}} = 51\%$，$\Phi_{\mathrm{IC}} = 9\%$，$\Phi_{\mathrm{ISC}} = 40\%$ → 逃逸概率 $60\%$（平均循环 1.67 次），$\Phi_{\mathrm{r}}^{\mathrm{S}}\Phi_{\mathrm{ISC}} = 20\%$（较 MR 增 4 倍），$\Phi_{\mathrm{IC}}\Phi_{\mathrm{ISC}} = 3.6\%$（2.1 倍），二次回流 $\Phi_{\mathrm{ISC}}^2 = \mathbf{16\%}$（29 倍）。因 $k_{\mathrm{IC}}$ 下降使辐射/内转换平衡改善，总 $\Phi_{\mathrm{PL}}$ 反而升至 **85%**。复算 $k_{\mathrm{RISC}}(1-\Phi_{\mathrm{ISC}}) = 9.8\times 10^4 \times 0.60 = \mathbf{5.88\times 10^4\ \mathrm{s}^{-1}}$（原表 $k_{\mathrm{DF}} = 5.8\times 10^4\ \mathrm{s}^{-1}$）。
   - **Br-MR**：$k_{\mathrm{r}}^{\mathrm{S}}$ 仅维持 $1.3\times 10^8\ \mathrm{s}^{-1}$，$k_{\mathrm{IC}}$ 反回升至 $4.1\times 10^7\ \mathrm{s}^{-1}$，而 $k_{\mathrm{ISC}}$ 飙升 51.9 倍至 $8.3\times 10^8\ \mathrm{s}^{-1}$ → 瞬时荧光 $\Phi_{\mathrm{PF}}=\Phi_{\mathrm{r}}^{\mathrm{S}}$ 暴跌至 **13%**，$\Phi_{\mathrm{DF}}$ 升至 **63%**，$\Phi_{\mathrm{ISC}}$ 高达 **83%**！因此 $p_{\mathrm{escape}}$ 骤降至 **17%**（平均循环 **5.88 次**）：从 $T_1$ 返回 $S_1$ 的激子中，仅 $\Phi_{\mathrm{r}}^{\mathrm{S}}\Phi_{\mathrm{ISC}} = 11\%$（2.2 倍）发出光子，$\Phi_{\mathrm{IC}}\Phi_{\mathrm{ISC}} = 3.4\%$（2 倍）内转换失活，高达 $\Phi_{\mathrm{ISC}}^2 = \mathbf{69\%}$（**较 MR 暴增 125 倍**）立即再度窜回 $T_1$！复算 $k_{\mathrm{RISC}}(1-\Phi_{\mathrm{ISC}}) = 5.9\times 10^5 \times 0.17 = \mathbf{1.003\times 10^5\ \mathrm{s}^{-1}}$（原表 $k_{\mathrm{DF}} = 1.0\times 10^5\ \mathrm{s}^{-1}$）。结果是尽管 $k_{\mathrm{RISC}}$ 提高了 21.1 倍，$\tau_{\mathrm{DF}}$ 只缩短 3.94 倍，单分子 $\Phi_{\mathrm{PL}}$（**76%**）较 MR（75%）停滞不前、反低于 Cl-MR（85%）。

2. **DBTBN / DBSeBN 与 mPXSe-BN / pPXSe-BN 的一致数值特征**：
   - **DBTBN → DBSeBN**（`chen-2025-dbsebn.pdf` #page=4 Table 1）：$k_{\mathrm{p}}$ 由 $2.9\times 10^8$ 增至 $13.5\times 10^8\ \mathrm{s}^{-1}$，$k_{\mathrm{ISC}}$ 由 $1.9\times 10^8$ 增至 $13.4\times 10^8\ \mathrm{s}^{-1}$（7.05×），而瞬时产率 $\Phi_{\mathrm{PF}}$ 由 33% 坍缩至 **1%**（$\Phi_{\mathrm{DF}}$ 由 61% 升至 **89%**，总 $\Phi_{\mathrm{PL}}$ 94%→90%）。按 $(k_{\mathrm{p}}-k_{\mathrm{ISC}})/k_{\mathrm{p}}$ 估算出逃概率从 **34.5%** 跌至 **0.74%**（降幅 46.5×；若用 $\Phi_{\mathrm{PF}}/\Phi_{\mathrm{PL}}$ 估算则从 35.1% 跌至 1.11%），使得 $k_{\mathrm{RISC}} \cdot p_{\mathrm{escape}}$ 仅从 $4.48\times 10^4$ 升至 $8.22\times 10^4\ \mathrm{s}^{-1}$（按 $\Phi_{\mathrm{PF}}/\Phi_{\mathrm{PL}}$ 为 $4.56\times 10^4 \to 1.23\times 10^5\ \mathrm{s}^{-1}$），与实测 $k_{\mathrm{d}} = 4.8\times 10^4 \to 11.9\times 10^4\ \mathrm{s}^{-1}$（仅缩短 2.48×）量级吻合。
   - **mPXSe-BN → pPXSe-BN**（`chen-2024-pxse-bn.pdf` #page=5 Table 1）：$k_{\mathrm{p}}$ 由 $1.44\times 10^8$ 增至 $3.70\times 10^8\ \mathrm{s}^{-1}$，$k_{\mathrm{ISC}}$ 由 $3.33\times 10^7$ 增至 $3.09\times 10^8\ \mathrm{s}^{-1}$（9.28×），同时 $k_{\mathrm{r}}^{\mathrm{S}}$ 从 $1.11\times 10^8$ 降至 $6.19\times 10^7\ \mathrm{s}^{-1}$，$\Phi_{\mathrm{PF}}/\Phi_{\mathrm{DF}}$ 从 77%/20% 翻转至 17%/78%。逃逸概率 $(k_{\mathrm{p}}-k_{\mathrm{ISC}})/k_{\mathrm{p}}$ 从 **76.9%** 跌至 **16.5%**，故 $k_{\mathrm{RISC}}\cdot p_{\mathrm{escape}}$ 由 $2.84\times 10^4$ 变为 $9.27\times 10^4\ \mathrm{s}^{-1}$（原表 $k_{\mathrm{d}} = 3.27\times 10^4 \to 10.0\times 10^4\ \mathrm{s}^{-1}$，$\tau_{\mathrm{DF}}$ 仅缩短 3.05×）。

3. **Br-MR 直接电致发光效率（4.2%）与最大亮度（10.3 cd m⁻²）彻底崩塌的化学叠因**：
   单分子 $\Phi_{\mathrm{PL}}$ 仍高达 76%，说明仅靠“循环锁死”本身不足以解释 EQE 从 16%（MR）/17%（Cl-MR）暴跌至 **4.2%** 及 $L_{\max}$ 从 732/209 cd m⁻² 崩塌至 **10.3 cd m⁻²**（即使把 Br-MR 掺杂浓度从 10 wt% 翻倍至 **20 wt%**，亮度仍极低且随时间衰减、难以测量）。`lee-2022-halogen-mr.pdf` #page=5–6（Table 4 及 Fig. 4e）给出关键的键解离能（BDE，均裂焓变计算）证据：
   - **MR（C–H）**：三个位点 BDE 均为 **4.82 / 4.82 / 4.83 eV**（TGA $T_{\mathrm{d}} = 384\ ^\circ\mathrm{C}$）；
   - **Cl-MR（C–Cl）**：**3.97 / 3.93 / 3.96 eV**（$T_{\mathrm{d}} = 450\ ^\circ\mathrm{C}$）；
   - **Br-MR（C–Br）**：**3.13 / 3.07 / 3.11 eV**（$T_{\mathrm{d}} = 420\ ^\circ\mathrm{C}$）。
   可见卤代物的常规热分解温度 $T_{\mathrm{d}}$ 甚至高于 MR，问题不在热稳定性，而在 **Br-MR 的 C–Br 键均裂 BDE（~3.1 eV）已逼近其自身 $S_1$ 激子能量（薄膜 2.71 eV、甲苯 2.79 eV）**！在电致发光器件施加 $\ge 5\ \mathrm{V}$ 电压时（Br-MR $V_{\mathrm{on}} = 5.0\ \mathrm{V}$），高能激子与三重态循环驻留/湮灭累积的能量足以诱发 C–Br 键均裂降解，使像素失光；Cl-MR 的 C–Cl 键（~3.95 eV）亦弱于 C–H，导致其虽峰值 EQE 略高（17%），高电压下滚降与稳定性依然变差（$L_{\max}$ 降至 209 cd m⁻²）。此外，`lee-2022-halogen-mr.pdf` #page=6 Table 4 存在两处排印/口径异常需记录：表注 `b` 标注“发射峰位于 100 cd m⁻²”（已超过 Br-MR 自身 $L_{\max}=10.3\ \mathrm{cd\ m}^{-2}$），表注 `d` 将 `1 cd m⁻²` 误印为 `1 cd m⁻¹`。

### 1.3 用表观反推速率验证“循环抵消模型”时的参数代数依赖（可辨识性）陷阱

上述 $k_{\mathrm{RISC}} \cdot p_{\mathrm{escape}} \approx k_{\mathrm{d}}$ 的高度吻合**绝不能直接作为“循环抵消机理已被独立证明”的证据**！原因在于绝大多数文献（如 `song-2024-icz-bncz-rolloff.pdf` #page=5 Table 1 脚注明确列出的估算式）并非独立测量微观 $k_{\mathrm{RISC}}$ 与 $k_{\mathrm{ISC}}$，而是通过稳态积分产率 $(\Phi_{\mathrm{PF}}, \Phi_{\mathrm{DF}}, \Phi_{\mathrm{PL}})$ 与双指数寿命 $(\tau_{\mathrm{p}}, \tau_{\mathrm{d}})$ **代数反推**得到的：

$$k_{\mathrm{r}}^{\mathrm{S}} = \frac{\Phi_{\mathrm{PF}}}{\tau_{\mathrm{p}}}, \quad k_{\mathrm{nr}}^{\mathrm{S}} = \frac{1-\Phi_{\mathrm{PL}}}{\Phi_{\mathrm{PL}}}\,k_{\mathrm{r}}^{\mathrm{S}}, \quad k_{\mathrm{RISC}} \approx \frac{\Phi_{\mathrm{DF}}}{(1-\Phi_{\mathrm{PF}})\,\tau_{\mathrm{d}}\,\Phi_{\mathrm{PF}}} \;\text{（或 }\frac{k_{\mathrm{p}} k_{\mathrm{d}} \Phi_{\mathrm{DF}}}{k_{\mathrm{ISC}} \Phi_{\mathrm{PF}}}\text{）}$$

1. **循环论证（代数恒等式重现）**：若近似忽略 $k_{\mathrm{nr}}^{\mathrm{T}}$ 并取 $1-\Phi_{\mathrm{ISC}} = p_{\mathrm{escape}} \approx \Phi_{\mathrm{PF}} / \Phi_{\mathrm{PL}}$，则把反推公式代入乘积 $k_{\mathrm{RISC}}\cdot p_{\mathrm{escape}}$ 时，**分母的 $\Phi_{\mathrm{PF}}$ 会与分子的 $\Phi_{\mathrm{PF}}$ 代数约去**：
   $$k_{\mathrm{RISC}} \cdot p_{\mathrm{escape}} \approx \frac{\Phi_{\mathrm{DF}}}{\Phi_{\mathrm{PF}}(1-\Phi_{\mathrm{PF}})\tau_{\mathrm{d}}} \cdot \frac{\Phi_{\mathrm{PF}}}{\Phi_{\mathrm{PL}}} \approx \frac{1}{\tau_{\mathrm{d}}} = k_{\mathrm{d}}$$
   因此，“重算乘积恰好等于实测 $k_{\mathrm{d}}$”实质只是**重现了文献的代数反推定义**，属于典型的参数不可辨识性（non-identifiability）伪验证；此外各论文采用的速率估算近似公式并不完全一致（如是否假设 $\Phi_{\mathrm{RISC}}=1$、是否计入 $k_{\mathrm{nr}}^{\mathrm{S}}$、如何处理双指数瞬时分量，例如 `gao-czb-interchromophore` 的反常例提示需逐一核验原公式）。
2. **极小 $\Phi_{\mathrm{PF}}$ 的病态放大**：在 DBSeBN 中 $\Phi_{\mathrm{PF}}$ 仅报 **1%**（两位有效数字极缺），分母对 0.5%–1.4% 的微小测量误差或积分窗划分极为敏感，会同时放大 $k_{\mathrm{RISC}}$（$10^7\ \mathrm{s}^{-1}$ 量级）与 $k_{\mathrm{r}}^{\mathrm{S}}$ 的不确定度。
3. **独立证伪与解耦方案**（`risc-residence-bottleneck`）：必须引入独立观测量打破代数绑定——例如温度依赖 TRPL 结合**有激子种群标定的瞬态吸收（TA）**进行全局拟合，显式报告参数相关性矩阵与置信区间；同时在固定主体/浓度/膜厚下扫描电脉冲宽度与电流密度、结合瞬态 EL 与发光区分析，分离光物理循环与电荷/极化子瓶颈；对位点与重原子效应做同骨架 $2\times 2$ 正交对照而非跨骨架拼凑。

---

## 二、含硒直接发光 OLED 的成环拓扑、键解离能与运行寿命分化

### 2.1 三类含硒成环拓扑的器件效率滚降与运行寿命悬殊分化

在绿色 MR-TADF 含硒直接发光 OLED 体系中（均使用 DMIC-TRZ 作为主体），硒原子接入方式的不同导致器件实测工作寿命横跨**四个数量级**（0.3 h → 4–41 h → 35 h → 1,341 h）：

| 成环拓扑类别 | 分子代号（含对照） | 发光层配方（主体 / 掺量）与堆栈关键差异 | $k_{\mathrm{RISC}}$ ($\mathrm{s}^{-1}$) | $\lambda_{\mathrm{EL}}$ / FWHM (nm) | $\mathrm{EQE}_{\max}$ / 1,000 / 10,000 (%) | 实测工作寿命与终点（初始亮度 $L_0$） | 外推寿命 | 出处 |
|---|---|---|---|---|---|---|---|---|
| **母核内嵌折叠六元吩硒嗪环（PSeZ）** | **2PXZBN**（O 对照，`desk8` 别名 PBN）→ **2PTZBN**（S）→ **BNSSe**（S/Se）→ **BNSeSe**（Se/Se） | 1 wt% in DMIC-TRZ (50 nm)；**无 HAT-CN 层**（ITO/TAPC/TCTA/mCBP/EML/POT2T/ANT-BIZ/Liq/Al） | 0.043 → 0.19 → 0.60 → **2.0** (×10⁶) | BNSeSe: 512 / **48** | 2PXZBN: 30.7/24.0/11.6；2PTZBN: 34.6/29.5/15.4；BNSSe: 35.7/32.0/18.9；BNSeSe: **36.8/34.0/21.9** | $L_0 = 1,000\ \mathrm{cd\ m}^{-2}$ 实测 **$\mathrm{LT}_{50}$**：158 h → 5.6 h → **4.8 h** → **4.1 h** | — | `bnsese-solution-vs-el-fwhm`, `hu-2022-bnsese-preprint.pdf` #page=3 (Table 1), #page=4–5 (Table 2)⁵ |
| **内嵌折叠六元吩硒嗪环（异构体）** | **PSeZBN1** vs **PSeZBN2** | 含 HAT-CN (5 nm)；DMIC-TRZ 主体（Table 2 列 1/5/10 wt%，下表 EQE 为 **5 wt%**；寿命测于 $L_0=1,000\ \mathrm{cd\ m}^{-2}$） | 0.1×10⁶ vs **2.2×10⁶** | 475 / 27 vs **517 / 57**（1 wt%: 507/50） | PSeZBN1: 34.8/22.8/6.8；PSeZBN2: **29.5/29.0/25.1**⁶（$L_{\max}=159,300\ \mathrm{cd\ m}^{-2}$） | $L_0 = 1,000\ \mathrm{cd\ m}^{-2}$ 实测 **$\mathrm{LT}_{50}$**：**0.3 h** vs **41.0 h** | — | `selenium-peripheral-bridge-selenophene`, `zou-2024-psezbn.pdf` #page=10 (Table 1 & 正文), #page=12 (Table 2) |
| **外围六元含硒酮环（STO）** | **BN-XTO**（O 对照）vs **BN-STO**（Se） | **5 wt%** in DMIC-TRZ (50 nm)；含 HAT-CN (5 nm) | 3.0×10⁴ vs **1.2×10⁵** | 516 / 34 vs **517 / 34**（0.156 eV） | BN-XTO: 37.3⁷/18.6（1,000）；BN-STO: **40.1/28.1**（1,000；100 cd m⁻²: 39.0；$L_{\max}=93,313$） | $L_0 = 1,000\ \mathrm{cd\ m}^{-2}$ 实测 **$\mathrm{LT}_{50}$**：**354 h** (O) vs **35 h** (Se) | — | `selenium-peripheral-bridge-selenophene`, `hu-2023-bnsto.pdf` #page=4 (Table 1 & 堆栈), #page=5 (Table 2), #page=6 |
| **稠合平面五元二苯并硒吩环（DBSe）** | **DBSe-BN**（二元直接 / 三元敏化） | **3 wt%** in DMIC-TRZ (50 nm)；含 HAT-CN (5 nm)；三元加 7 wt% $\mathrm{Ir(ppy)_3}$ | **2.5×10⁶**（3 wt% DMIC-TRZ） | **517 / 24**（111 meV；稀甲苯 21 nm） | 二元：**38.8/33.7**（1,000；100 cd m⁻²: 37.4；$L_{\max}>10^5$）；三元：33.4/30.5（1,000） | 二元 $L_0=1,000\ \mathrm{cd\ m}^{-2}$ 实测 **$\mathrm{LT}_{50} = 1,341\ \mathrm{h}$**（Wiki/`desk8` 另有 $\mathrm{LT}_{90}=84\ \mathrm{h}$⁸）；三元 $L_0=5,000\ \mathrm{cd\ m}^{-2}$ 实测 **$\mathrm{LT}_{90}=17\ \mathrm{h}$ / $\mathrm{LT}_{50}=318\ \mathrm{h}$** | 三元 $n=1.75$ 外推 $1,000\ \mathrm{cd\ m}^{-2}$：**$\mathrm{LT}_{50}=5,310\ \mathrm{h}$**（Wiki/`desk8` $\mathrm{LT}_{90}=291\ \mathrm{h}$） | `bnsese-solution-vs-el-fwhm`, `liu-2026-dbse-bn.pdf` #page=5 (Table 1 & 正文), #page=7 (Table 2) |
| **辅助对照：五元硒吩稠环扩展族** | **BCzS-G**（S）→ **BCzSe-G / Y / R**（Se） | 非敏化直接发光 OLED（$L_0=1,000\ \mathrm{cd\ m}^{-2}$） | —（未在该页 Table 2 列出） | G: 523/31；Y: 551/32；R: 595/42 | BCzS-G: 31.8/24.0/12.4；BCzSe-G: **33.2/30.3/21.8**（滚降 8.7%@1,000）；Y: 30.5/28.7/20.3；R: 33.6/26.7/13.3 | **注意终点为 $\mathrm{LT}_{80}$**（$L_0=1,000\ \mathrm{cd\ m}^{-2}$）：BCzS-G **104 h** → BCzSe-G **127 h** → Y **317 h** → R **438 h** | — | `selenium-peripheral-bridge-selenophene`, `zhang-2026-selenophene.pdf` #page=7 (Table 2) |

> **表注与原文核查**：
> 5. `hu-2022-bnsese-preprint.pdf` 为 Research Square v1 预印本（DOI `10.21203/rs.3.rs-1145606/v1`）；文中称 O/S 对照为 **2PXZBN / 2PTZBN**（`desk8` 记录曾标为 PBN / 2PTz-BN）。另需区分其溶液 FWHM（更正稿 `ge-2026-heavy-atom-correction.pdf` #page=1 明确溶液态为 38 nm）与预印本器件 D 的 EL FWHM（48 nm），不可混读。
> 6. `zou-2024-psezbn.pdf` #page=12 Table 2 列标题为 `EQEmax/1,000/10,000`，正文确证 25.1% 为 10,000 cd m⁻² 值，但表注 `c`/`d` 误重复印为 `1,000, 1,000 cd m⁻²`；且 #page=10 Table 1 中 $\tau_{\mathrm{d}}$ 单位在文本层被提取为 `ms`，按 $k_{\mathrm{RISC}}$ 量级应为 **$\mu\mathrm{s}$**（3.1 $\mu\mathrm{s}$ 与 11.3 $\mu\mathrm{s}$）。
> 7. `hu-2023-bnsto.pdf` #page=5 正文写 BN-XTO $\mathrm{EQE}_{\max}$ 为 37.2%，同页 Table 2 写 37.3%。
> 8. `liu-2026-dbse-bn.pdf` 正文文字层明确记载二元实测 $\mathrm{LT}_{50}=1,341\ \mathrm{h}$、三元实测 $\mathrm{LT}_{90}=17\ \mathrm{h}/\mathrm{LT}_{50}=318\ \mathrm{h}$ 及外推 $\mathrm{LT}_{50}=5,310\ \mathrm{h}$；二元 $\mathrm{LT}_{90}=84\ \mathrm{h}$ 与外推 $\mathrm{LT}_{90}=291\ \mathrm{h}$ 取自 Wiki `liu-2026-dbse-bn` / `desk8` 对图 4 的收录记录（#page=6）。

由表可见悬殊的拓扑分化：
- **折叠六元吩硒嗪（PSeZ）**虽能将 $k_{\mathrm{RISC}}$ 拉升至 $2.0\text{–}2.2\times 10^6\ \mathrm{s}^{-1}$、实现极低效率滚降（如 BNSeSe 10,000 cd m⁻² 仍保留 21.9%，PSeZBN2 甚至达 25.1%），但光谱明显展宽（EL FWHM 48–57 nm），且直接器件 $\mathrm{LT}_{50}$ 仅 **0.3–41 h**（核心双嵌入 BNSSe/BNSeSe 仅 **4.8 / 4.1 h**）；
- **外围平面化六元硒杂蒽酮（STO）**将 $\mathrm{LT}_{50}$ 提升至 **35 h**（分别是 BNSSe/BNSeSe 的 **7.3 倍与 8.5 倍**），并将 EL FWHM 压至 34 nm、峰值 EQE 推至 40.1%，但同条件氧对照 BN-XTO 的 $\mathrm{LT}_{50}$ 高达 **354 h**，硒替换仍付出约 **10 倍寿命折损**；
- **稠合平面五元二苯并硒吩（DBSe）**实现了“效率–色纯度–寿命”同步突破：DBSe-BN 将 EL FWHM 压窄至 **24 nm**（比 BNSeSe 减半），1,000 cd m⁻² EQE 保持 **33.7%**，实测 $\mathrm{LT}_{50}$ 跃升至 **1,341 h**（分别是 BN-STO 的 **38.3 倍**、BNSeSe 的 **327 倍**、BNSSe 的 **279 倍**）！同属五元硒吩稠环的 `BCzSe-G` 也在同文对比中同时超越硫对照 `BCzS-G` 的滚降表现与 $\mathrm{LT}_{80}$（127 h > 104 h）。

### 2.2 基态/激发态碳–杂原子 BDE、芳香性、重组能与成环张力的定量机理

一般芳基 C–Se 单键本征上明显弱于 C–Br 或 C–O（如 `literature.sqlite3` 中 `file_id = adeaee0cb292dd25d831` p.3 引用的参考基准：**C–Br 为 285 kJ mol⁻¹，C–Se 仅 245 kJ mol⁻¹**）。不同成环拓扑之所以呈现 3 个数量级的寿命跃迁，源于**杂环芳香性/键解离能、激发态三重态键解离能（TBDE）、成环张力与几何刚性重组能**的剧烈分化：

| 含硒/氧片段 | 基态 $\mathrm{NICS}(0)$（B3LYP/6-31G\*） | 基态 C–Se BDE（$\mathrm{kJ\ mol}^{-1}$） | 激发态三重态 TBDE（eV）[折算 $\mathrm{kJ\ mol}^{-1}$⁹] | 总重组能 $\lambda = \lambda_{S_1}+\lambda_{S_0}$ ($\mathrm{cm}^{-1}$) | 几何与芳香性特征 | 出处 |
|---|---:|---:|---|---:|---|---|
| **PSeZ（折叠六元吩硒嗪）** | **−0.06**（非芳香） | **126.4**（~1.31 eV） | BNSSe: **0.631 / 0.994** [60.9/95.9]<br>BNSeSe: **0.619 / 0.983** [59.7/94.8] | BNSeSe: **2,908** | 折叠蝶形、严重结构弛豫、无 $\pi$ 六隅体稳定化 | `liu-2026-dbse-bn.pdf` #page=2, #page=4；`hu-2023-bnsto.pdf` #page=6 |
| **BSe（六元含硒环单元）** | **+0.38**（非芳香） | **169.1**（~1.75 eV） | 当前通道未记载该项 | 当前通道未记载该项 | 非芳香六元含硒环 | `liu-2026-dbse-bn.pdf` #page=2 |
| **STO（六元硒杂蒽酮）** | **+1.19**（非芳香） | **166.9**（~1.73 eV） | BN-STO C–Se: **1.584 / 1.178** [152.8/113.7] | BN-STO: **2,297** | 较 PSeZ 更平面，但仍非芳香，C–Se 显著弱于 C–O | `liu-2026-dbse-bn.pdf` #page=2, #page=4；`hu-2023-bnsto.pdf` #page=6 |
| **XTO（对照：六元氧杂蒽酮）** | — | — | BN-XTO C–O: **2.272 / 1.815** [219.2/175.1] | — | C–O 三重态键能显著高于 C–Se，故 $\mathrm{LT}_{50}$ 达 354 h | `hu-2023-bnsto.pdf` #page=6 |
| **DBSe（稠合五元二苯并硒吩）** | **−6.87**（典型芳香 $\pi$ 六隅体） | **277.9**（~2.88 eV） | 当前通道未记载该项 | DBSe-BN: **1,316** | 刚性平面（$S_0/S_1$ RMSD 0.1120 Å），减缓大原子 Se 成环张力 | `liu-2026-dbse-bn.pdf` #page=2, #page=4, #page=7 |

> ⁹ 按 $1\ \mathrm{eV} = 96.485\ \mathrm{kJ\ mol}^{-1}$ 折算，仅供量级参考；因计算方法与基/激发态定义不同（基态 BDE vs 激发态 TBDE），两篇文献数值不可直接相减混用。

三大定量因果链清晰可见：
1. **为何折叠吩硒嗪寿命最短（0.3–4.8 h）？** PSeZ 非芳香（$\mathrm{NICS}(0) = -0.06$），基态 C–Se BDE 低至 **126.4 kJ mol⁻¹**，激发态 TBDE 更跌至 **0.619–0.994 eV**（仅约 60–96 kJ mol⁻¹），远低于可见光激子能量（~2.4 eV），在三重态长驻留与高能湮灭下极易断键；且其折叠形变导致总重组能高达 **2,908 cm⁻¹**，同步带来 48–57 nm 的宽谱。
2. **为何外围硒杂蒽酮居中（35 h）？** 平面化的 STO 使 TBDE 升至 **1.178–1.584 eV**，高于 BNSeSe/BNSSe 近 0.56–0.96 eV，从而换来 7.3–8.5 倍寿命提升；但由于六元环仍属非芳香（$\mathrm{NICS}(0)=+1.19$），其基态 BDE（**166.9 kJ mol⁻¹**）与 TBDE 仍大幅低于氧杂蒽酮 C–O 键（**1.815–2.272 eV**），重组能仍达 **2,297 cm⁻¹**，无法摆脱较氧对照 10 倍的寿命惩罚。
3. **为何五元二苯并硒吩跃升至千小时（1,341 h）？** 将大半径 Se 原子嵌入五元环构建 **DBSe 芳香 $\pi$ 六隅体**（$\mathrm{NICS}(0) = -6.87$），既通过芳香离域将基态 C–Se BDE 推高至 **277.9 kJ mol⁻¹**（约为 PSeZ 的 2.20 倍、STO 的 1.67 倍，甚至高于参考 C–Se 键能 245 kJ mol⁻¹），又有效缓解了大尺寸 Se 原子嵌入六元杂环的几何张力与非平面褶皱，令 $S_0/S_1$ RMSD 降至 **0.1120 Å**、总重组能骤减至 **1,316 cm⁻¹**（较 BNSeSe 降 54.7%），协同快速 RISC（$2.5\times 10^6\ \mathrm{s}^{-1}$）抑制了诱发化学解离的湮灭高能态生成；同时 `liu-2026-dbse-bn.pdf` #page=7 证实 DBSe-BN 经 50 圈 CV 几乎无衰减、48 h 光照稳态 PL 仅中等下降。

### 2.3 跨论文比较上述寿命数值的器件条件边界

跨工作直接将 `0.3 / 4.1 / 4.8 / 35 / 41 / 127 / 354 / 1,341 / 5,310 h` 排成单一线性序列时，必须严控以下 **六重口径边界**：
1. **寿命终点不同**：`hu-2022-bnsese-preprint`、`hu-2023-bnsto`、`zou-2024-psezbn`、`liu-2026-dbse-bn` 报告 **$\mathrm{LT}_{50}$**（亮度衰减至 50%），而 `zhang-2026-selenophene` Table 2 报告 **$\mathrm{LT}_{80}$**（衰减至 80%），两者不可等同比较。
2. **实测 vs 经验外推**：DBSe-BN 的 **1,341 h**（二元，$L_0=1,000\ \mathrm{cd\ m}^{-2}$）与 **318 h**（三元，$L_0=5,000\ \mathrm{cd\ m}^{-2}$）为**实测值**，而 **5,310 h** 为假设经验加速因子 **$n = 1.75$** 按 $L_0^n \cdot \mathrm{LT} = \mathrm{const}$ 外推至 1,000 cd m⁻² 的结果，对 $n$ 的取值高度敏感。
3. **初始亮度与发光波长的激子通量差异**：同样 $1,000\ \mathrm{cd\ m}^{-2}$ 在蓝光（如 475 nm PSeZBN1）、绿光（517 nm DBSe-BN/BN-STO）与红光（595 nm BCzSe-R）中因人眼视见函数 $V(\lambda)$ 权重不同，对应的电流密度与激子生成率悬殊，蓝光通常承受更高电应力，这也是 `BCzSe-G → Y → R` 的 $\mathrm{LT}_{80}$ 从 127→317→438 h 递增的叠加背景之一。
4. **器件堆栈并非完全相同**：`hu-2022-bnsese-preprint.pdf` #page=4 的 ITO 阳极上**未使用 HAT-CN 空穴注入层**（直接接 TAPC 30 nm），而 `hu-2023-bnsto.pdf` #page=4、`zou-2024-psezbn.pdf` #page=10 与 `liu-2026-dbse-bn.pdf` #page=5 均包含 **HAT-CN (5 nm)** 层；注入平衡差异本身即可显著影响寿命。
5. **掺杂浓度与发光模式差异**：EML 掺杂浓度跨度为 1 wt%（BNSSe/BNSeSe）、3 wt%（DBSe-BN）、5 wt%（BN-STO/BN-XTO）；直接二元器件与引入 $\mathrm{Ir(ppy)_3}$（7 wt%）的三元磷光敏化器件老化机制亦不相同。虽然 `liu-2026-dbse-bn.pdf` #page=7 声明在同一平台并行制备了 BNSeSe 与 BN-STO 对照器件（Fig. S13、S17）并定性证实 DBSe-BN 远优，但**该并行对照的具体 LT50 数值位于 SI 中，当前通道未记载该项**。
6. **同行评审状态**：`hu-2022-bnsese-preprint` 为 Research Square v1 预印本，而 `hu-2023-bnsto`（*Angew. Chem. Int. Ed.* 2023）、`zou-2024-psezbn`（*Chem* 2024）、`liu-2026-dbse-bn`（*Adv. Mater.* 2026）与 `zhang-2026-selenophene`（*Angew. Chem. Int. Ed.* 2026）为正式期刊稿。

---

## 三、电致发光与光化学上转换的反向筛选及双通道鉴别

### 3.1 重原子溴代从“OLED 灾变”到“TTA-UC 逆袭”的底层反转机制

直接发光 OLED 与双组分三重态–三重态湮灭光化学上转换（TTA-UC）对光敏剂/发光体的激发态分支比要求**恰好相反**：
- **直接 OLED 发光体**要求高 $\Phi_{\mathrm{PL}}$、适中的 $k_{\mathrm{ISC}}/k_{\mathrm{r}}^{\mathrm{S}}$（避免过多循环锁死）以及高化学键能（防止 $\ge 5\ \mathrm{V}$ 电激发与双激子湮灭引发 C–Br 均裂）。因此 `Br-MR` 在直接 OLED 中沦为最差选项（$\mathrm{EQE}_{\max}=4.2\%$，$L_{\max}=10.3\ \mathrm{cd\ m}^{-2}$）。
- **TTA-UC 光敏剂**不需要自身发光，而是**追求接近 100% 的 $\Phi_{\mathrm{ISC}}$**（故自身 $\Phi_{\mathrm{PL}}$ 越低越好）、激发波长处高摩尔消光系数 $\varepsilon$、长三重态寿命以及低光谱自吸收重叠。

勾昊东硕士论文（`halogen-mr-upconversion-vs-oled`, `gou-bnczbr-upconversion-thesis.pdf` #page=4, #page=50–53 Table 3.3, #page=56, #page=58）提供了极其清晰的同骨架溴化逆袭对照（脱氧甲苯，450 nm 激发，固定光敏剂 $10^{-5}\ \mathrm{M}$，受体 TIPS-Nph 分别为 BNCz 0.8 mM / BNCzBr 1.0 mM，吖啶黄参比）：

| 光敏剂 | $\varepsilon_{450\ \mathrm{nm}}$ ($\mathrm{M}^{-1}\mathrm{cm}^{-1}$) | 自身 PLQY（脱气甲苯） | $\Phi_\Delta$（$^{1}\mathrm{O}_2$ 产率） | 估算 $\Phi_{\mathrm{ISC}}$ | $S_1 / T_1 / \Delta E_{\mathrm{ST}}$ (eV, 77 K 2Me-THF) | 光敏剂 $\tau_{\mathrm{d}}$ ($\mu\mathrm{s}$) | 受体 TIPS-Nph $\tau_{\mathrm{d}}$@373 nm (ms) | $I_{\mathrm{th}}$ ($\mathrm{mW\ cm}^{-2}$) | $\Phi_{\mathrm{UC}}'$（100% 归一） |
|---|---:|---:|---:|---:|---|---:|---:|---:|---:|
| **BNCz**（无溴前驱体） | 1.87×10⁴ | **0.86** | 0.68 | **0.54** | 2.57 / 2.43 / 0.14 | 43.1 | 0.2 | 60.3 | **1.7%** |
| **BNCzBr**（溴代，iHAE） | **2.15×10⁴** | **0.16** | **0.84** | **0.99** | 2.61 / 2.45 / 0.16 | 48.2 | **1.0** | **9.8** | **12.5%**（**7.35×**） |

此外，在化学稳定性维度上，光化学溶液激发采用温和可见光光子能量（450 nm ≈ **2.76 eV**），低于 C–Br 均裂键能（~3.1 eV），避免了 OLED 高压电应力下的极化子与高能复合退化，因此内重原子效应（iHAE）带来的 $\Phi_{\mathrm{ISC}}$ 跃升（0.54→0.99）与 $\varepsilon$ 提高、阈值降低（60.3→9.8 mW cm⁻²）和受体延迟寿命延长（0.2→1.0 ms）得以纯粹转化为 **7 倍以上的上转换效率逆袭**（1.7%→12.5%）。（注：该论文未直接对比 BNCz/BNCzBr 各自的直接 OLED 数据，且 BNCzBr 绝对 $k_{\mathrm{ISC}}/k_{\mathrm{RISC}}$ 速率常数在所核验章节中未单列，当前通道未记载该项。）

### 3.2 跨文献比较上转换量子产率的两种理论上限归一化口径与外重原子效应

1. **50% 原始上限（$\Phi_{\mathrm{UC}}$）vs 100% 归一化上限（$\Phi_{\mathrm{UC}}'$）**：
   因双分子 TTA-UC 遵循“吸收 2 个低能光子至多产生 1 个高能发射光子”的化学计量守恒，原始上转换量子产率 $\Phi_{\mathrm{UC}}$ 的理论上限为 **50%**；部分文献为便于横向直观对比而乘以 2 定义归一化产率 $\Phi_{\mathrm{UC}}' = 2\Phi_{\mathrm{UC}}$，其理论上限为 **100%**。**跨工作比较前必须先统一口径**，绝不可将 $\Phi_{\mathrm{UC}}'$ 直接与 $\Phi_{\mathrm{UC}}$（或电驱动 TTA OLED 的 EQE）混读（`tta-quantum-yield-convention`）：
   - **BN-2Cz + 1,4-DTNA**（517 nm 绿→紫外，`wei-2022-green-uv-upconversion.pdf` #page=7）：采用 **100% 归一上限**，报 $\Phi_{\mathrm{UC}}' = \mathbf{8.6\%}$（对应原始 50% 上限 4.3%），$I_{\mathrm{th}} = 209\ \mathrm{mW\ cm}^{-2}$（0.01 mM）→ 15.8 mW cm⁻²（0.1 mM）。
   - **BN-2O / BN-2S / BN-2Se + 1,4-DTNA**（464 nm 蓝→紫外，0.1/1.5 mM，`wei-bn2-heavy-upconversion`；*注：本地 PDF 为无文本层扫描件，数据核自 Wiki 词条及 `#page=1, 6, 7` 锚点*）：采用 **50% 原始上限**，报 $\Phi_{\mathrm{UC}} = \mathbf{3.9\% / 5.9\% / 8.7\%}$（折算 100% 归一为 **7.8% / 11.8% / 17.4%**），$I_{\mathrm{th}} = 15 / 6.2 / 1.7\ \mathrm{mW\ cm}^{-2}$。值得警惕的是，1.5 mmol L⁻¹ 受体下的 **TTET 效率排序为 98.7% (O) > 98.2% (S) > 96.0% (Se)，与最终 $\Phi_{\mathrm{UC}}$ 排序恰好相反！** 真正决定排序的是 $\Phi_{\mathrm{ISC}}$（39.4% → 74.7% → 95.0%）、激发波长 $\varepsilon$（14,100 → 17,800 → 22,000 L mol⁻¹ cm⁻¹）以及 BN-2O/1,4-DTNA 仅 0.21 eV 的三重态能级差造成的反向 TTET 损耗。
   - **BNS + perylene / TIPS-BEA**（721 nm 近红外→蓝光，`li-2023-bns-upconversion.pdf` #page=3–4）：采用 **50% 原始上限**，报 $\Phi_{\mathrm{UC}} = \mathbf{1.5\% / 2.9\%}$（折算 100% 归一为 3.0% / 5.8%），$I_{\mathrm{th}} = 125 / 165\ \mathrm{mW\ cm}^{-2}$。
   - **BNCz / BNCzBr + TIPS-Nph**（450 nm 蓝→紫外，`gou-bnczbr-upconversion-thesis.pdf` #page=4, #page=56）：明确采用 **100% 归一上限**（$\Phi_{\mathrm{UC}}' = 1.7\% / 12.5\%$，折算 50% 上限为 0.85% / 6.25%）。

2. **内重原子效应（iHAE）与外重原子效应（eHAE）的迥异后果**：
   与分子内共价引入溴原子（iHAE）显著提升 $\Phi_{\mathrm{UC}}'$ 不同，**通过含卤溶剂引入外重原子效应（eHAE）往往对 TTA-UC 产生负面效果**（`gou-bnczbr-upconversion-thesis.pdf` #page=56–58）：在 1,2,4-三氯苯（TCB）和溴苯（BrB）中，湮灭剂 **TIPS-Nph 自身的荧光发射被显著猝灭**（破坏了双分子上转换的最终辐射步骤）；即使在未猝灭 TIPS-Nph 的氯苯（ClB）中，由于溶剂极性上升，BNCzBr 在 450 nm 处的 $\varepsilon$ 由 $2.15\times 10^4$ 降至 **$1.81\times 10^4\ \mathrm{L\ mol}^{-1}\mathrm{cm}^{-1}$**、$\Phi_\Delta$ 由 0.84 降至 **0.71**，最终导致 BNCzBr/TIPS-Nph 的归一化 $\Phi_{\mathrm{UC}}'$ 从甲苯中的 **12.5%** 跌落至 **8.9%**。可见选择重原子策略时，必须区分“仅增强光敏剂 ISC 的局域 iHAE”与“可能同步猝灭湮灭剂并改变极性/消光系数的非选择性 eHAE”。

### 3.3 长波红光激发含硒体系双上转换发射带的多维鉴别判据（排除假阳性延迟荧光）

在易凯硕士论文（`halogen-mr-upconversion-vs-oled`, `yi-bnose-dual-thesis.pdf` #page=3, #page=49–54）中，红光激发（$\lambda_{\mathrm{ex}} = 640\ \mathrm{nm}$，1.94 eV）含硒多重共振光敏剂 **BNOSe**（0.02 mM）与受体 **DPA**（0.9 mM）的 1,2-二甲基苯溶液时，同时观测到两条上转换发射带：**412 nm**（3.01 eV，反斯托克斯位移 **1.07 eV**）和 **617 nm**（2.01 eV，较激发光蓝移 **0.07 eV**）。若仅凭“长波激发出现短波发射”便将 617 nm 带归属为 TADF 或 TTA-UC，极易产生假阳性误判。必须联合以下**六维实验判据**严格甄别：

| 鉴别维度 | 412 nm 带（**TTA-UC 双分子湮灭通道**） | 617 nm 带（**SPA-UC 单光子热振动带吸收通道**） | 如何排除假阳性 TADF 延迟荧光 | 核验出处 |
|---|---|---|---|---|
| **1. 氧气响应（Ar vs Air）** | 氩气下强发射，**空气条件下被完全猝灭**（$^{3}\mathrm{BNOSe}^*$ 与 $^{3}\mathrm{DPA}^*$ 均被 $\mathrm{O}_2$ 猝灭） | 空气与氩气条件下强度**几乎不变**，对氧不敏感 | 典型 TADF 依赖三重态回收而对氧敏感；BNOSe 稳态荧光在空气/Ar 下一致，直接否决 TADF 归属 | `yi-bnose-dual-thesis.pdf` #page=3, #page=49, #page=53–54 (Fig. 4.11) |
| **2. 激光功率密度双对数斜率** | 呈典型**二次→线性过渡**（实测斜率由 **2.08** 随功率增加变为 **1.68**；因 640 nm 吸收弱，激光最大功率尚未进入纯线性区） | 全功率范围内呈严格**线性依赖**（斜率 = **1.06**） | 双分子湮灭本质为双光子（低功率斜率≈2），单光子吸收为斜率≈1（但仅靠斜率 1 无法区分 SPA-UC 与线性区 TTA/TADF，必须配合氧与温度判据） | `yi-bnose-dual-thesis.pdf` #page=51–52 (Fig. 4.7e,f) |
| **3. 变温光谱与 Arrhenius 活化能** | 未给出 412 nm 的 Arrhenius 拟合（当前通道未记载该项） | 190–300 K 随温度升高发射增强（基态 $\nu=1$ 振动能级玻尔兹曼布居增加）；拟合 $E_{\mathrm{a}} = \mathbf{0.06\ \mathrm{eV}}$¹⁰ | **$E_{\mathrm{a}}$ (0.06 eV) 精准匹配光学能级差** $h\nu_{617\ \mathrm{nm}}(2.01\ \mathrm{eV}) - h\nu_{640\ \mathrm{nm}}(1.94\ \mathrm{eV}) = \mathbf{0.07\ \mathrm{eV}}$，直接指向基态热振动带 $1\to 0$ 吸收（SPA-UC），而非 $T_1 \to S_1$ 热活化 | `yi-bnose-dual-thesis.pdf` #page=52–53 (Fig. 4.10) |
| **4. 单–三重态能级差 $\Delta E_{\mathrm{ST}}$ 与 TRPL** | 依托双分子 TTET 与 TTA，非光敏剂自身 $\Delta E_{\mathrm{ST}}$ 控制 | 源自 BNOSe 自身 $S_1 \to S_0$ 荧光（23 nm 小斯托克斯位移，594 nm 吸收 $\varepsilon=5.2\times 10^4\ \mathrm{M}^{-1}\mathrm{cm}^{-1}$） | 77 K 磷光位于 **710 nm (1.75 eV)**，与荧光 617 nm (2.01 eV) 相差 **$\Delta E_{\mathrm{ST}} = 0.26\ \mathrm{eV}$**，且 TRPL 未观察到延迟荧光组分，排除 TADF | `yi-bnose-dual-thesis.pdf` #page=3, #page=49–50 (Fig. 4.4b) |
| **5. 纳秒瞬态吸收（ns-TAS）中间体证据** | 532 nm 激发检出 $^{3}\mathrm{BNOSe}^*$（380/460/650 nm 正吸收，$\tau=18\ \mu\mathrm{s}$）；加 0.9 mM DPA 后 660 nm 猝灭至 **2.4 $\mu\mathrm{s}$**，同步于 425/455 nm 生长出 **$^{3}\mathrm{DPA}^*$**（$\tau_{\mathrm{rise}}=2.2\ \mu\mathrm{s}$，$\tau_{\mathrm{decay}}=213\ \mu\mathrm{s}$），$k_{\mathrm{q}}=4.9\times 10^9\ \mathrm{M}^{-1}\mathrm{s}^{-1}$，$\Phi_{\mathrm{TTET}}=85\%$ | 无需三重态中间体或受体参与（不依赖 DPA） | 直接从态布居与上升动力学证实了 $^{3}\mathrm{BNOSe}^* + \mathrm{DPA} \to \mathrm{BNOSe} + {}^3\mathrm{DPA}^*$ 的双分子扩散 TTET 通道 | `yi-bnose-dual-thesis.pdf` #page=51–52 (Fig. 4.7a–d, Fig. 4.8–4.9) |
| **6. 发射谱归属与能量守恒** | 与受体 **DPA** 的稳态荧光峰一致；反斯托克斯位移 **1.07 eV**（需双光子能量） | 与光敏剂 **BNOSe** 的 $S_1\to S_0$ 荧光峰一致；蓝移 **0.07 eV**（热能 $k_{\mathrm{B}}T$ 可补偿） | 排除了双光子同时吸收或伪延迟发射；此外，若拟将 $I_{\mathrm{TTA\text{-}UC}}/I_{\mathrm{SPA\text{-}UC}}$ 用作比率型氧传感探针，因两通道功率依赖斜率不同（1.68–2.08 vs 1.06），`halogen-mr-upconversion-vs-oled` 明确警示**仍须进行严格的激发功率标定** | `yi-bnose-dual-thesis.pdf` #page=50, #page=54；`halogen-mr-upconversion-vs-oled` |

> ¹⁰ 注：`yi-bnose-dual-thesis.pdf` #page=53 存在一处实验气氛描述异文——前段称“在空气条件下对样品的上转换光谱的温度依赖性（190–300 K）进行测试”，后段又写“在 $\mathrm{N}_2$ 饱和条件下的 BNOSe 的活化能被确定为 0.06 eV”（溶剂标为甲苯，而 #page=50–51 主体 UC 实验为 1,2-二甲基苯）。此外，640 nm 脉冲激发下 617 nm 发射带的直接纳秒寿命衰减曲线及 BNOSe/DPA 体系的 $\Phi_{\mathrm{UC}}$ 数值在当前所核验通道页面中未见记载（当前通道未记载该项）。

---

## 四、核心结论综合

1. **动力学层面**：重原子（Se、Br）在抬升 $k_{\mathrm{RISC}}$（十余至近百倍）的同时常令 $k_{\mathrm{ISC}}$ 同步剧增（数倍至逾五十倍），造成 $S_1\leftrightarrow T_1$ 循环逃逸概率 $p_{\mathrm{escape}}$ 骤降（如 Br-MR 仅剩 17%，69% 返回 $S_1$ 的激子立即再回流），故 $\tau_{\mathrm{DF}}$ 仅缩短 2–4 倍。更重要的是，须警惕由稳态/瞬态数据代数反推速率再复算 $k_{\mathrm{RISC}}\cdot p_{\mathrm{escape}}\approx k_{\mathrm{d}}$ 的参数可辨识性陷阱，真正的循环归因必须依托温度依赖 TRPL 与种群标定 TA 的联合全局拟合。
2. **稳定性和拓扑层面**：含硒直接发光 OLED 的运行寿命并非由硒原子本身宿命决定，而是由**成环拓扑引发的芳香性与 C–Se 键强度**主导——非芳香折叠六元吩硒嗪（BDE 126.4 kJ mol⁻¹，TBDE 0.62–0.99 eV，$\lambda$ = 2,908 cm⁻¹）$\mathrm{LT}_{50}$ 仅 **0.3–4.8 h**（异构体最高 41 h）；非芳香外围六元硒杂蒽酮（BDE 166.9 kJ mol⁻¹，TBDE 1.18–1.58 eV，$\lambda$ = 2,297 cm⁻¹）提升至 **35 h**（仍比氧对照 354 h 低十倍）；一旦改为芳香 $\pi$ 六隅体稠合平面五元二苯并硒吩（$\mathrm{NICS}(0)=-6.87$，BDE 277.9 kJ mol⁻¹，$\lambda$ = 1,316 cm⁻¹），不仅谱宽压半至 24 nm，实测 $\mathrm{LT}_{50}$ 更飙升至 **1,341 h**（敏感化外推 5,310 h，但跨文比较须严守终点、$L_0$、堆栈与评审状态边界）。
3. **跨场景筛选与鉴别层面**：电致发光与光化学上转换对重原子存在天然的“反向筛选”——在 OLED 中因循环滞留及 C–Br 弱键（~3.1 eV 逼近 $S_1$）而彻底崩塌的溴代设计，转作温和可见光激发的 TTA-UC 光敏剂（BNCzBr）时，反而凭自身 PLQY 暴跌（0.86→0.16）换取 $\Phi_{\mathrm{ISC}}\approx 0.99$ 与逾 7 倍的上转换效率跃升（$\Phi_{\mathrm{UC}}'$ 1.7%→12.5%）。跨文比对产率须严分 50%（$\Phi_{\mathrm{UC}}$）与 100%（$\Phi_{\mathrm{UC}}'$）两种上限约定，并提防溶剂 eHAE 引起的湮灭剂猝灭与极性减益；面对含硒上转换双发射带（如 BNOSe/DPA 的 412 nm 与 617 nm），唯有联合氧响应、双对数功率斜率、变温 Arrhenius 拟合、$\Delta E_{\mathrm{ST}}$/TRPL 与 ns-TAS 态中间体证据，才能严格区分 TTA-UC 与 SPA-UC 并彻底排除假阳性延迟荧光。