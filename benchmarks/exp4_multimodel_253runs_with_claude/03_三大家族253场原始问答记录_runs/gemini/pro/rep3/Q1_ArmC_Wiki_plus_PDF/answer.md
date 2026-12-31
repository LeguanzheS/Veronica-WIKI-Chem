# 硼氮多重共振（MR-TADF）体系中重原子取代的激发态动力学、化学键稳定性与跨场景筛选机制

> **证据口径说明（Arm C：Wiki + 原始 PDF 协同核查）**：下文全部数值、公式、表注与文本异文均交叉核实自指定 Wiki 页面及其 `::: wiki-sources` 对应的原始 PDF 文件电子页（`#page=N`）或数据库记录。对原表排印异常、同篇正文/表格不一致、扫描件文本层缺失及授权通道未记载的底层细分参数均逐项明示，未作外推补造。

---

## 1. 微观 $k_{\mathrm{RISC}}$ 跃升与宏观延迟寿命/荧光产率的背离

### 1.1 四组同篇配对实验体系的定量对照

重原子效应（以 Se 替换 S，或引入 Cl/Br 取代）能显著增强自旋轨道耦合（SOC），使表观反向系间窜越速率常数 $k_{\mathrm{RISC}}$ 在单重态–三重态能隙 $\Delta E_{\mathrm{ST}}$ 基本不变的前提下提升数倍至近百倍；然而宏观延迟荧光寿命 $\tau_{\mathrm{DF}}$ 通常仅缩短 2–4 倍，甚至在溴取代下出现单分子总光致发光量子产率（$\Phi_{\mathrm{PL}}$）停滞、直接电致发光（OLED）效率与最大亮度严重崩塌的背离现象。

| 配对体系（低 → 高 $k_{\mathrm{RISC}}$） | 测试基质 / 浓度与 $\Delta E_{\mathrm{ST}}$ | $\tau_{\mathrm{PF}}$ / $\tau_{\mathrm{DF}}$ 变化 | $\Phi_{\mathrm{PF}}$ / $\Phi_{\mathrm{DF}}$ / $\Phi_{\mathrm{PL}}$ (%) | $k_r^S$ / $k_{\mathrm{ISC}}$ / $k_{\mathrm{RISC}}$ 变化 | $k_{\mathrm{RISC}}$ 倍数 vs $\tau_{\mathrm{DF}}$ 缩短倍数 | 直接/敏化 OLED 表现与口径边界 | 可核查出处 |
|---|---|---|---|---|---|---|---|
| **DBTBN → DBSeBN**（S → Se，五元稠合） | 3 wt% 掺杂 `p-PhBCzPh` 膜（$T_1$=3.48 eV）；$\Delta E_{\mathrm{ST}}$ 均为 **0.13 eV**；$\lambda_{\mathrm{PL}}$ 482→478 nm（FWHM 均为 23 nm） | 3.5→**0.7 ns** / 20.8→**8.4 μs** | 33→**1** / 61→**89** / 94→**90** | $k_r^S$: 9.4→1.3×10⁷ s⁻¹；$k_{\mathrm{ISC}}$: 1.9→13.4×10⁸ s⁻¹；$k_{\mathrm{RISC}}$: 1.3×10⁵→**1.11×10⁷ s⁻¹** | **85.38×** vs **2.48×** | 3 wt% 直接器件：$\mathrm{EQE}_{\max}$ 31.6%→31.3%（摘要概称 31.6%）；1,000 cd m⁻² 为 15.4%→23.3%（保留比 48.7%→74.4%）；$L_{\max}$ 8,529→12,156 cd m⁻² | Wiki `risc-residence-bottleneck`、`chen-2025-dbsebn`；PDF `chen-2025-dbsebn.pdf#page=4`（Table 1）、`#page=6`（Table 2） |
| **mPXSe-BN → pPXSe-BN**（Se 位点异构） | 3 wt% 掺杂 `pPhBCzPh` 单主体膜（Arrhenius $E_a^{\mathrm{RISC}}$: 134→151 meV；本次 PDF 提取片段未见 $\Delta E_{\mathrm{ST}}$ 单列值） | 6.9→**2.7 ns** / 30.5→**10.0 μs** | 77→**17** / 20→**78** / 97→**95** | $k_r^S$: 11.1→6.19×10⁷ s⁻¹；$k_{\mathrm{ISC}}$: 3.33→30.9×10⁷ s⁻¹；$k_{\mathrm{RISC}}$: 3.70×10⁴→**56.2×10⁴ s⁻¹**（$k_{nr}^T$: 4.25→6.01×10³ s⁻¹） | **15.19×** vs **3.05×** | **二元激基复合物共主体** 3 wt% 器件（与单主体膜不同）：$\mathrm{EQE}_{\max}$ 33.1%→31.7%（FWHM 32→33 nm）；1,000 cd m⁻² 为 22.2%→26.7%；10,000 cd m⁻² 为 13.5%→18.8%（保留比 40.8%→59.3%） | Wiki `risc-residence-bottleneck`、`chen-2024-pxse-bn`；PDF `chen-2024-pxse-bn.pdf#page=5`（Table 1）、`#page=7` |
| **DSBN → DSeBN**（S → Se） | 2 wt% `mCP` 膜测动力学；$\Delta E_{\mathrm{ST}}$（77 K 稀甲苯）：0.10→**0.09 eV**（$\lambda_{\mathrm{PL}}$ 472/18→473/16 nm） | 1.59→**0.74 ns** / 1.36→**0.52 μs**（结论段另写 0.56 μs） | 膜总 $\Phi_{\mathrm{PL}}$ 93→95%（正文给出 DF 效率 74%→84%；原表未分列 $\Phi_{\mathrm{PF}}$/$\Phi_{\mathrm{DF}}$） | $k_r$: 1.19→1.49×10⁸ s⁻¹；$k_{\mathrm{ISC}}$: 4.18→11.3×10⁸ s⁻¹；$k_{\mathrm{RISC}}$: 1.03→**1.98×10⁶ s⁻¹** | **1.92×** vs **2.62×** | **TDBA-Ac 敏化** 3 wt% 终端器件（非直接发光）：$\mathrm{EQE}_{\max/100/1000}$ 为 32.08/21.57/17.28% → 35.31/32.47/25.05%（保留比 53.9%→70.9%）；$L_{\max}$ 4,353→4,524 cd m⁻²；EL 478/17 nm | Wiki `risc-residence-bottleneck`、`jin-2024-dsebn`；PDF `jin-2024-dsebn.pdf#page=3`（Table 1）、`#page=7`（Table 2） |
| **MR → Cl-MR → Br-MR**（H → Cl → Br） | 10 wt% `DPEPO` 膜；$\Delta E_{\mathrm{ST}}$（膜）均为 **0.13 eV**（溶液均为 0.14 eV）；$\lambda_{\mathrm{PL}}$（膜）456→474→474 nm（FWHM 均 36 nm） | 4.6→4.1→**1.0 ns** / 39→17→**9.9 μs** | 70/5/75 → 51/34/85 → **13/63/76** | $k_r^S$: 1.5→1.2→1.3×10⁸ s⁻¹；$k_{\mathrm{IC}}$: 5.0→2.2→4.1×10⁷ s⁻¹；$k_{\mathrm{ISC}}$: 1.6→9.8→**83×10⁷ s⁻¹**；$k_{\mathrm{RISC}}$: 2.8→9.8→**59×10⁴ s⁻¹** | MR→Br: **21.07×** vs **3.94×**（MR→Cl: 3.50× vs 2.29×） | 直接 OLED（MR/Cl-MR 为 10 wt%，Br-MR 改用 **20 wt%**）：$\mathrm{EQE}_{\max}$ 16%→17%→**4.2%**；$L_{\max}$ 732→209→**10.3 cd m⁻²**；$V_{\mathrm{on}}$ 4.0→4.2→5.0 V | Wiki `lee-2022-halogen-mr`、`halogen-mr-upconversion-vs-oled`；PDF `lee-2022-halogen-mr.pdf#page=4`（Tables 2–3）、`#page=5–6`（Table 4） |

此外，在穿空间重原子对照 **PCP-tCzBN → pm-PCP-tCzBN-Br → po-PCP-tCzBN-Br**（[2.2]-对环芳烷双层骨架）中，虽然发射光谱仍贴近母体（493 nm），$k_{\mathrm{RISC}}$ 从 $2.8\times 10^4\ \mathrm{s^{-1}}$（精细值 $2.79\times 10^4$）提高到 $4.1\times 10^4\ \mathrm{s^{-1}}$（$4.12\times 10^4$，$\tau_{d,\mathrm{avg}}=54.1\ \mu\mathrm{s}$）和 $5.3\times 10^4\ \mathrm{s^{-1}}$（$5.29\times 10^4$，$\tau_{d,\mathrm{avg}}=40.0\ \mu\mathrm{s}$），但直接 OLED 的 $\mathrm{EQE}_{\max}$ 反而从 **29.0%**（100/1,000 cd m⁻²: 24.8%/12.7%）跌至 **21.2%**（pm）与 **24.0%**（po，18.4%/8.24%），滚降毫无缓解（对比无溴拟邻位异双核 PCP-tCzBN–DiKTa 空间耦合，$k_{\mathrm{RISC}}$ 亦从 $1.73\times 10^4$ 增至 $5.31\times 10^4\ \mathrm{s^{-1}}$，2 wt% PMMA 膜 493/25→495/28 nm）。（Wiki `paracyclophane-dikta-bromine-risc`、`xu-preprint-pcp-bromine`；PDF `xu-preprint-pcp-bromine.pdf#page=1,5,13,15,16,18`）

另需注意两项排印/口径边界：
1. `lee-2022-halogen-mr.pdf#page=6` Table 4 中，脚注 `b` 统一标注 EL 峰位测于 `100 cd m⁻²`，已超出 **Br-MR** 本身的最大亮度（`10.3 cd m⁻²`）；且脚注 `d` 错印为 `1 cd m⁻¹`（应为 `cd m⁻²`），引述时必须保留异常提示。
2. 不可只看延迟绝对产率而忽略瞬时/延迟分配比例及器件光学取向：例如 `Np-2CzB` 两组介质中 $\Phi_{\mathrm{DF}}$ 同为 0.16，计入 $\Phi_{\mathrm{PF}}$ 后延迟占比分别为 `0.16/(0.27+0.16) ≈ 37%` 与 `0.16/(0.62+0.16) ≈ 21%`；`DTBA-BN2 → V-DTBA-BN4` 中 $\Delta E_{\mathrm{ST}}$ 同为 0.13 eV、$k_{\mathrm{RISC}}$ 升 2.17 倍而 $\tau_{\mathrm{DF}}$ 仅缩至 69%、延迟占比由 15.9% 升至 33.4%，且伴随水平取向因子变化（Wiki `risc-residence-bottleneck`；引 `gao-czb-interchromophore.pdf#page=4,9` 与 `wu-v-dtba-bn4.pdf#page=5,7`）。

### 1.2 单重态–三重态循环逃逸概率与分支比的定量解释

在单组 $S_1 \leftrightarrow T_1$ 准稳态简化模型（忽略高位态、激子迁移、非指数衰减及电荷/极化子淬灭）下，三重态经一次 RISC 返回 $S_1$ **并不等同于激子最终脱离自旋循环**。激子返回 $S_1$ 后永久离开循环（包括辐射发光与非辐射内转换 IC）的概率（逃逸概率 $p_{\mathrm{esc}}$）及三重态有效衰减速率 $k_{T,\mathrm{eff}}$ 为：

$$p_{\mathrm{esc}} \approx \frac{k_r^S + k_{nr}^S}{k_r^S + k_{nr}^S + k_{\mathrm{ISC}}}, \qquad k_{T,\mathrm{eff}} \approx k_{T,\mathrm{loss}} + k_{\mathrm{RISC}}\cdot p_{\mathrm{esc}}$$

（其中将 $k_{nr}^S$ 或 $k_{\mathrm{IC}}$ 计入逃逸只缩短驻留，**不代表有效发光**。）用原文表列速率直接验算（标注为“据原表参数计算”）：

- **DBTBN → DBSeBN**（`chen-2025-dbsebn.pdf#page=4` Table 1）：重原子 Se 并非只加速了 $k_{\mathrm{RISC}}$（×85.38），它**同时使 $k_{\mathrm{ISC}}$ 激增 7.05 倍**（1.9→13.4×10⁸ s⁻¹）并使 **$k_r^S$ 骤降 7.23 倍**（9.4→1.3×10⁷ s⁻¹）。由此 $p_{\mathrm{esc}} \approx k_r^S/(k_r^S+k_{\mathrm{ISC}})$（原表未单列 $k_{nr}^S$）从 **33.1%**（$\Phi_{\mathrm{PF}}=33\%$）剧降至 **0.96%**（$\Phi_{\mathrm{PF}}=1\%$），缩小约 **34.5 倍**！微观 RISC 的 85.4 倍增益被循环回流近乎抵消，$k_{\mathrm{RISC}}\cdot p_{\mathrm{esc}}$ 仅由 $4.30\times 10^4$ 增至 $1.07\times 10^5\ \mathrm{s^{-1}}$（**2.48 倍**，与原表 $k_d$ 4.8→11.9×10⁴ s⁻¹ 及 $\tau_{\mathrm{DF}}$ 缩短 **2.48 倍** 数值完全吻合）。
- **mPXSe-BN → pPXSe-BN**（`chen-2024-pxse-bn.pdf#page=5` Table 1）：$k_{\mathrm{ISC}}$ 增大 9.28 倍（3.33→30.9×10⁷ s⁻¹）、$k_r^S$ 下降至 0.56 倍（11.1→6.19×10⁷ s⁻¹），$p_{\mathrm{esc}}$ 由 **76.9%** 跌至 **16.7%**（缩小 4.61 倍），抵消了 $k_{\mathrm{RISC}}$ 的 15.19 倍增幅，使净逃逸增益约为 3.3 倍，与 $\tau_{\mathrm{DF}}$ 缩短 **3.05 倍** 一致。
- **MR → Cl-MR → Br-MR 的“循环空转”与键断裂双重崩塌**（`lee-2022-halogen-mr.pdf#page=4` Table 3、`#page=5–6` Table 4）：
  - **循环滞留定量证据**：`MR`、`Cl-MR`、`Br-MR` 的 $k_{\mathrm{ISC}}$ 从 $1.6\times 10^7$ 飙升至 $9.8\times 10^7$ 和 **$83\times 10^7\ \mathrm{s^{-1}}$**（**51.9 倍**），而 $k_r^S$ 仍为 $1.5/1.2/1.3\times 10^8\ \mathrm{s^{-1}}$。这使 $S_1$ 支路分配剧变（$\Phi_r^S/\Phi_{\mathrm{IC}}/\Phi_{\mathrm{ISC}}$）：MR 为 **70% / 23% / 7%**，Cl-MR 为 **51% / 9% / 40%**，Br-MR 为 **13% / 4% / 83%**；对应的再布居 $S_1$ 后单次循环分支概率为：
    - **MR**：$\Phi_r^S\Phi_{\mathrm{ISC}} = 5\%$，$\Phi_{\mathrm{IC}}\Phi_{\mathrm{ISC}} = 1.7\%$，$\Phi_{\mathrm{ISC}}\Phi_{\mathrm{ISC}} = \mathbf{0.55\%}$；
    - **Cl-MR**：$\Phi_r^S\Phi_{\mathrm{ISC}} = 20\%$（4×），$\Phi_{\mathrm{IC}}\Phi_{\mathrm{ISC}} = 3.6\%$（2.1×），$\Phi_{\mathrm{ISC}}\Phi_{\mathrm{ISC}} = \mathbf{16\%}$（29×）；
    - **Br-MR**：$\Phi_r^S\Phi_{\mathrm{ISC}} = \mathbf{11\%}$（2.2×），$\Phi_{\mathrm{IC}}\Phi_{\mathrm{ISC}} = 3.4\%$（2×），**$\Phi_{\mathrm{ISC}}\Phi_{\mathrm{ISC}} = 69\%$（较 MR 暴增 125 倍！）**。
  - 这解释了为何 Br-MR 的 $k_{\mathrm{RISC}}$ 提升 21.1 倍、$p_{\mathrm{esc}}=(k_r^S+k_{\mathrm{IC}})/(k_r^S+k_{\mathrm{IC}}+k_{\mathrm{ISC}})$ 却从 92.6% 跌至 17.1%，导致 $\tau_{\mathrm{DF}}$ 仅缩短 3.94 倍；且由于 69% 的返回激子立即经 ISC 滞留回 $T_1$ 循环空转，单分子总 $\Phi_{\mathrm{PL}}$ 停滞在 76%（对照 MR 75%，Cl-MR 因分支均衡反而升至 85%）。
  - **直接 OLED 效率与亮度崩塌的化学根因**：`lee-2022-halogen-mr.pdf#page=6` Table 4 计算了三个取代位点的基态均裂键解离能（BDE）：**MR** 的 C–H 键为 **4.82 / 4.82 / 4.83 eV**，**Cl-MR** 的 C–Cl 键为 **3.97 / 3.93 / 3.96 eV**，而 **Br-MR** 的 C–Br 键骤降至 **3.13 / 3.07 / 3.11 eV**，已与其 $S_1$ 能量（膜 2.71 eV / 溶液 2.79 eV）十分接近。当驱动电压升至 $\ge 5\ \mathrm{V}$ 时，高能激子累积诱发 C–Br 弱键断裂与器件像素失活（Cl-MR 则在高电流下显现滚降加剧与 $L_{\max}$ 偏低 209 cd m⁻²）。`xu-preprint-pcp-bromine.pdf#page=1,3` 同样将溴代 PCP-tCzBN 器件 $\mathrm{EQE}_{\max}$ 反降归因于 C–Br 键稳定性风险。

### 1.3 参数代数依赖（可辨识性）陷阱与独立验证方案

在绝大多数 MR-TADF 文献中，$k_r^S$、$k_{\mathrm{ISC}}$、$k_{\mathrm{RISC}}$ 并非直接测量值，而是基于瞬时/延迟 PL 数据通过准稳态公式代数反演。例如 `song-2024-icz-bncz-rolloff.pdf#page=5` Table 1 脚注明确写出：

$$k_r = \frac{\Phi_P}{\tau_p}, \qquad k_{nr} = \frac{1-\Phi_{\mathrm{PL}}}{\Phi_{\mathrm{PL}}}\,k_r, \qquad k_{\mathrm{RISC}} = \frac{\Phi_d}{(1-\Phi_P)\,\tau_d\,\Phi_P}$$

（Wiki `risc-residence-bottleneck` 同时指出不同论文的具体近似式未必一致，须逐篇回查。）由此产生两重致命的**可辨识性 / 循环论证陷阱**：
1. **反演恒等式的自我验证（Tautology）**：由上式立得 $k_{\mathrm{RISC}}\cdot \Phi_P = \frac{\Phi_d}{(1-\Phi_P)\tau_d}$，而准稳态模型中 $p_{\mathrm{esc}} \approx \Phi_P$。因此，把反推出来的 $k_{\mathrm{RISC}}$ 与 $p_{\mathrm{esc}}$ 相乘去“验证”延迟衰减速率 $k_d = 1/\tau_{\mathrm{DF}}$，在数学上只是**重现参数估算定义本身**，不能构成“循环抵消机理已被独立证明”的证据。此外，不可跨论文将多组配对合并拟合所谓“普适速率–寿命饱和律”。
2. **极小 $\Phi_{\mathrm{PF}}$ 区域的病态误差放大**：如 DBSeBN 的 $\Phi_{\mathrm{PF}}$ 仅 1%，分母中微小的绝对误差（如 0.7% 与 1.4% 之差）即可令反推 $k_{\mathrm{RISC}}$ 波动一倍以上；同时公式往往隐含假设 $\Phi_{\mathrm{RISC}}=1$（如 `lee-2022-halogen-mr.pdf#page=5` 明确假设 $k_{\mathrm{RISC}} \gg k_r^T + k_{nr}^T$）或忽略 $k_{nr}^S$。
3. **破局验证方案**：需采用**独立观测量约束参数空间**——(a) 变温时间分辨光致发光（TRPL）结合经种群标定的瞬态吸收（TA）光谱，对 $S_1$/$T_1$ 交换动力学做全局拟合，并报告参数协方差相关性与置信区间；(b) 在固定主体、掺杂浓度、膜厚与功能层顺序下做电流密度与脉冲宽度扫描，同步记录瞬态电致发光（TrEL）与发光区漂移，将分子循环动力学与器件极化子/电荷失衡退化彻底解耦（Wiki `risc-residence-bottleneck`）。

---

## 2. 含硒直接发光 OLED 的成环拓扑与运行寿命分化

### 2.1 三类含硒成环拓扑的键能、芳香性、光物理与 OLED 寿命对照

含硒 MR-TADF 分子的稳定性并非仅由“是否含硒”决定，而是高度依赖**硒原子嵌入的成环拓扑、局部芳香性（Clar 六隅体）、成环张力及 C–Se 键解离能（BDE）**。`liu-2026-dbse-bn.pdf#page=2` 在统一计算口径（Gaussian 16，**B3LYP/6-31G\*** 基态）下量化了四类含硒单元的环电流核独立化学位移 $\mathrm{NICS}(0)$ 与 C–Se 键均裂 BDE；配合各篇实测器件数据，呈现出从 **4 h → 35 h → 1,341 h** 跨越两个半数量级的剧烈分化：

| 含硒成环拓扑与代表分子 | 单元 $\mathrm{NICS}(0)$ 与基态 C–Se BDE（B3LYP/6-31G\*） | 薄膜动力学与 $\mathrm{FWHM}$ | 器件结构、掺量与亮度条件 | 峰值/工作亮度 EQE 与 $L_{\max}$ | 实测寿命（及外推标注） | 可核查出处 |
|---|---|---|---|---|---|---|
| **母核内嵌折叠六元环（PSeZ）**：**PSeZBN1 / PSeZBN2**（吩硒嗪） | **PSeZ**: $\mathrm{NICS}(0)=-0.06$（非芳香）；**BDE = 126.4 kJ mol⁻¹**（最低） | PSeZBN2: $\Delta E_{\mathrm{ST}}=0.07\ \mathrm{eV}$，SOC=$1.49\ \mathrm{cm^{-1}}$（>7× PSeZBN1），$\tau_d=3.1\ \mu\mathrm{s}$（注：PDF 字体提取 `μ` 为 `m`，Wiki 核为 μs），$k_{\mathrm{RISC}}=2.2\times 10^6\ \mathrm{s^{-1}}$；EL FWHM 显著展宽至 **50/57/63 nm**（1/5/10 wt%） | HAT-CN/TAPC/TCTA/mCBP/**DMIC-TRZ (50 nm)**/POT2T/ANT-BIZ/Liq/Al；5 wt% 直接器件 | PSeZBN2 (5 wt%): $\mathrm{EQE}_{\max/1000/10000}$ = 29.5% / 29.0% / **25.1%**（讨论段另写 25.4%，Table 2 脚注误印 1,000 cd m⁻²）；$L_{\max}$ = **159,300 cd m⁻²**（517 nm）；另作 25 wt% 敏化剂将 DtCzB-DPTRZ 10,000 cd m⁻² EQE 由 6.0%→21.0% | **当前通道未记载该项**（全文检索 `zou-2024-psezbn.pdf` 未见 LT50/LT90 实测值；`liu-2026-dbse-bn` 泛指六元折叠 Se 体系通常 FWHM>30 nm、LT50<50 h） | Wiki `zou-2024-psezbn`；PDF `zou-2024-psezbn.pdf#page=7,9,10,12,13`、`liu-2026-dbse-bn.pdf#page=2`（BDE/NICS） |
| **母核内嵌非芳香六元环（BSe）**：**BNSSe / BNSeSe** | **BSe**: $\mathrm{NICS}(0)=0.38$（非芳香）；**BDE = 169.1 kJ mol⁻¹** | `hu-2023-bnsto` 引述 $k_{\mathrm{RISC}}$：BNSSe $1.9\times 10^5\ \mathrm{s^{-1}}$、BNSeSe $2.0\times 10^6\ \mathrm{s^{-1}}$ | `liu-2026-dbse-bn` 正文引述（原 Hu 2022 SI Table 8；`desk8` 标 1 wt% BNSeSe in DMIC-TRZ），$L_0 = 1,000\ \mathrm{cd\ m^{-2}}$ | 跨篇参数不混入同表比较（见 `hu-2022-bnsese-preprint`） | **BNSSe: LT50 = 4.8 h；BNSeSe: LT50 = 4.1 h**（实测，$L_0$=1,000 cd m⁻²） | Wiki `hu-2022-bnsese-preprint`、`bnsese-solution-vs-el-fwhm`、`desk8`；PDF `liu-2026-dbse-bn.pdf#page=2,5`、`hu-2023-bnsto.pdf#page=4` |
| **外围六元含硒酮环（STO）**：**BN-STO**（对照氧代 **BN-XTO**） | **STO**: $\mathrm{NICS}(0)=1.19$（非芳香）；**BDE = 166.9 kJ mol⁻¹** | 5 wt% DMIC-TRZ 膜：$k_{\mathrm{RISC}}$ 3.0×10⁴（XTO）→**1.2×10⁵ s⁻¹**（STO）；$\Phi_{\mathrm{PL}}$ 93%→96%；$\Theta_\parallel=92\%$；低频 HR 因子 6.40→5.33（<50 cm⁻¹） | 与 PSeZBN2/DBSe-BN 同层序，**5 wt% DMIC-TRZ (50 nm)** 直接器件，$L_0 = 1,000\ \mathrm{cd\ m^{-2}}$ | BN-STO: 517/34 nm (0.156 eV), $L_{\max}$=93,313 cd m⁻², $\mathrm{EQE}_{\max/100/1000}$=**40.1/39.0/28.1%**；BN-XTO: 516/34 nm, $L_{\max}$=87,077 cd m⁻², **37.3**（正文误写 37.2）**/34.1/18.6%** | **BN-STO: LT50 = 35 h**；**BN-XTO: LT50 = 354 h**（实测，$L_0$=1,000 cd m⁻²；引入 Se 后寿命缩至 1/10.1） | Wiki `hu-2023-bnsto`、`oled-stability`；PDF `hu-2023-bnsto.pdf#page=4,5`（Table 2）、`liu-2026-dbse-bn.pdf#page=2,5` |
| **稠合平面五元二苯并硒吩环（DBSe）**：**DBSe-BN**（核心标杆） | **DBSe**: $\mathrm{NICS}(0)=\mathbf{-6.87}$（典型芳香六隅体）；**BDE = 277.9 kJ mol⁻¹**（PSeZ 的 2.20×，STO 的 1.67×，BSe 的 1.64×） | 3 wt% DMIC-TRZ 膜：$\Phi_{\mathrm{PL}}=99\%$（$\Phi_{\mathrm{DF}}=96.2\%$），$\tau_p=3.6\ \mathrm{ns}$，$\tau_d=14.3\ \mu\mathrm{s}$，$k_r=2.8\times 10^8\ \mathrm{s^{-1}}$，$k_{\mathrm{RISC}}=2.5\times 10^6\ \mathrm{s^{-1}}$，$\Delta E_{\mathrm{ST}}=0.15\ \mathrm{eV}$（稀甲苯），$E_a^{\mathrm{RISC}}=149\ \mathrm{meV}$；$T_d=419\,^\circ\mathrm{C}$ | 同层序，二元 **3 wt% DMIC-TRZ (50 nm)**；另测三元 `DBSe-BN/Ir(ppy)₃/DMIC-TRZ = 3:7:90` | 二元: 517/**24 nm** (111 meV), $\mathrm{EQE}_{\max/100/1000/10000}$=**38.8/37.4/33.7/25.5%**（1,000 滚降仅 13.1%）；三元: 518/25 nm, 33.4/32.7/30.5% | 二元（$L_0$=1,000 cd m⁻² 实测）：**LT90 = 84 h，LT50 = 1,341 h**（为 BNSSe 279×、BNSeSe 327×、BN-STO 38.3×）；三元（5,000 实测）：LT90=17 h, **LT50=318 h**；按 $n=1.75$ 外推至 1,000：LT90=291 h, **LT50=5,310 h** | Wiki `liu-2026-dbse-bn`、`oled-stability`；PDF `liu-2026-dbse-bn.pdf#page=2,5,6,7`（Tables 1–2，Fig. 4） |
| **同拓扑横向佐证（五元硒吩稠合）**：**BCzSe-G/Y/R**（对照 **BCzS-G**） | 当前通道未单列其 BDE（属稠合五元硒吩拓扑） | 绿→黄→红窄带可调，FWHM 31–42 nm | 非敏化直接器件，$L_0 = 1,000\ \mathrm{cd\ m^{-2}}$（**终点为 LT80！**） | BCzS-G: 522/31 nm, $\mathrm{EQE}_{\max/1000/10000}$=31.8/24.0/12.4%；BCzSe-G: 523/31 nm, 33.2/30.3/21.8% ($L_{\max}$=145,000)；Y: 551/32 nm, 30.5/28.7/20.3%；R: 595/42 nm, 33.6/26.7/13.3% | **LT80**（非 LT50！）：BCzS-G **104 h**；BCzSe-G **127 h**；BCzSe-Y **317 h**；BCzSe-R **438 h** | Wiki `zhang-2026-selenophene`、`selenium-peripheral-bridge-selenophene`；PDF `zhang-2026-selenophene.pdf#page=7`（Table 2） |
| **同拓扑横向佐证（五元稠合）**：**BCzBNSSe** | 当前通道未单列其 BDE | 1 wt% DMIC-TRZ 膜 $k_{\mathrm{RISC}}=2.0\times 10^6\ \mathrm{s^{-1}}$（溶液 $3.6\times 10^6\ \mathrm{s^{-1}}$） | DMIC-TRZ 中 1 wt% 终端器件，$L_0 = 1,000\ \mathrm{cd\ m^{-2}}$（**终点为 LT90！**） | 520/27 nm, CIE y=0.72, $\mathrm{EQE}_{\max/1000/10000}$ = 31.3/31.2/25.6% | **LT90**（非 LT50！）：**282 h**（同文硫对照 BCzBNSS-1/2 为 186/277 h） | Wiki `cheng-2026-bczbnss`、`desk8`；PDF `cheng-2026-bczbnss.pdf#page=5,6` |

### 2.2 键解离能、芳香稳定化与成环张力/刚性的物理机制

1. **芳香六隅体大幅巩固 C–Se 共价键**：大原子半径的硒嵌在六元环（PSeZ、BSe、STO）中破坏局部芳香性（$\mathrm{NICS}(0)$ 在 $-0.06$ 至 $+1.19$ 之间），造成极弱的 C–Se 键（126.4–169.1 kJ mol⁻¹），电驱动下极易发生化学键解离；而按 Clar 规则把硒并入五元二苯并硒吩环（DBSe）则形成典型芳香 $\pi$ 六隅体（$\mathrm{NICS}(0)=-6.87$），基态 C–Se BDE 跃升至 **277.9 kJ mol⁻¹**，为器件千小时级耐受性奠定热力学基础（`liu-2026-dbse-bn.pdf#page=2`）。
2. **成环张力、平面刚性与振动弛豫抑制**：硒的较大原子半径在六元杂环中迫使骨架折叠弯曲，一方面带来明显的几何张力与非辐射结构弛豫（致光谱展宽至 FWHM > 30 nm 乃至 PSeZBN2 的 57–63 nm）；另一方面在五元环中更能有效释放成环张力并锁死平面刚性骨架，压低 Huang–Rhys 因子与总重组能、抑制无用振动弛豫（`liu-2026-dbse-bn.pdf#page=2,7`），并配合 50 圈 CV 几乎无变化的电化学可逆性与加速的激子动力学，降低三重态湮灭产生高能解离态的概率。
3. **数据口径诚实说明**：`liu-2026-dbse-bn.pdf#page=2` 提供的是 **B3LYP/6-31G\* 基态均裂 BDE**；**当前授权通道未记载 PSeZ、BSe、STO、DBSe 单元在激发态（$S_1/T_1$）或自由基阴阳离子（极化子）态下的具体 C–Se BDE 数值**。此外 `hu-2023-bnsto` 原文将 `BN-STO`（35 h）与 `BN-XTO`（354 h）同炉对比，证实即使采用外围非直嵌硒杂蒽酮拓扑，引入弱 C–Se 键仍会以 10 倍寿命折损为代价换取效率与滚降优势。

### 2.3 跨论文比较运行寿命时的器件条件边界

严禁直接把跨文献寿命数字排成单一排行榜，必须逐项对齐六条边界条件：
1. **寿命终点不同**：`LT50`、`LT80`、`LT90` 不可直接横向相除（例如 `BCzSe-G` 的 `LT80 = 127 h` 与 `BCzBNSSe` 的 `LT90 = 282 h` 不能与 `DBSe-BN` 的 `LT50 = 1,341 h` 直接比倍数）。
2. **实测 vs 亮度外推与加速因子 $n$**：如 `DBSe-BN` 三元器件 `318 h` 是 `5,000 cd m⁻²` 实测，`5,310 h` 则是按假设加速因子 **$n = 1.75$** 外推至 `1,000 cd m⁻²` 的估算值（`liu-2026-dbse-bn.pdf#page=7`）；外推值不可冒充实测值。
3. **初始亮度 $L_0$ 与发光波段**：绿光（517 nm）、黄光（551 nm）、红光（595 nm）与蓝光（475 nm）的光视效能与激子能量截然不同；相同 `cd m⁻²` 并不代表相同电流密度、激子生成率或化学键应力。
4. **掺杂浓度与敏化角色**：二元直接发光（1、3、5 wt%）与含 `Ir(ppy)₃`（如 `3:7:90`）或 TADF 敏化的三元超荧光器件衰减路径完全不同（如 `DBSe-BN` 由 1,341 h 增至外推 5,310 h 的部分贡献源自 `Ir(ppy)₃` 自身化学稳定性及高效 FRET 缩短激子寿命）。
5. **主体材料与传输层堆叠差异**：虽 `hu-2023-bnsto`、`zou-2024-psezbn`、`liu-2026-dbse-bn` 均采用 `HAT-CN/TAPC/TCTA/mCBP/DMIC-TRZ/POT2T/ANT-BIZ/Liq/Al`，但 `liu-2026-dbse-bn.pdf#page=5` 特别在另一套 `SiTrzCz2` 主体与不同传输层中重测对照 `BNSeSe` 和 `BN-STO` 以排除单架构偶然性；跨实验室比较若主体/封装不同则结论失效。
6. **数据缺失与同源文本差异**：`PSeZBN2` 原文缺失 LT50；`BN-XTO` $\mathrm{EQE}_{\max}$ Table 2 为 37.3%、正文为 37.2%；`PSeZBN2` 5 wt% $\mathrm{EQE}_{10000}$ 表头/正文为 25.1%、讨论段为 25.4%、表注误印 1,000 cd m⁻²。

---

## 3. 电致发光与光化学上转换的反向筛选及双通道鉴别

### 3.1 溴代重原子在 OLED 中的劣势与在 TTA-UC 中的七倍逆袭

同一套重原子设计规则在 **直接 OLED** 与 **双组分三重态–三重态湮灭光化学上转换（TTA-UC）** 中触发了**完全相反的分子筛选排序**：
- **直接 OLED 的目标**：最大化单分子 $S_1 \to S_0$ 辐射发光（高 $\Phi_{\mathrm{PL}}$、高 $k_r^S$、高 $p_{\mathrm{esc}}$），同时在高电压与极化子应力下确保化学键不断裂。引入 Br 使 $k_{\mathrm{ISC}}$ 暴涨至 $8.3\times 10^8\ \mathrm{s^{-1}}$、$\Phi_{\mathrm{ISC}}^2=69\%$ 空转、并引入 C–Br 弱键（3.07–3.13 eV），导致直接 OLED 效率与亮度崩塌（`Br-MR`: $\mathrm{EQE}_{\max}=4.2\%$，$L_{\max}=10.3\ \mathrm{cd\ m^{-2}}$）。
- **双组分 TTA-UC 光敏剂的目标**：在无高电压极化子注入的温和光激发溶液中，**光敏剂自身荧光反而是损耗通道！** 最优敏化剂应最大化不可逆的 $S_1 \to T_1$ 布居（高 $\Phi_{\mathrm{ISC}}$、强摩尔消光系数 $\varepsilon$、适当更大的 $\Delta E_{\mathrm{ST}}$ 以抑制 RISC 回流、低紫外重吸收），再经三重态能量转移（TTET）把三重态交给高荧光湮灭剂发光。

**核心溴代配对实例——`BNCz → BNCzBr` 配对湮灭剂 `1,4-TIPS-Nph`**（脱氧甲苯，`[PS]=10⁻⁵ M`，450 nm 激发，最佳 `[TIPS-Nph]=0.8 mM` / `1.0 mM`；Wiki `gou-bnczbr-upconversion-thesis`、`halogen-mr-upconversion-vs-oled`；PDF `gou-bnczbr-upconversion-thesis.pdf#page=49,52,56` Table 3.3）：

| 光敏剂 | $\varepsilon_{450}$ ($\mathrm{M^{-1}\ cm^{-1}}$) | 自身 $\mathrm{PLQY}$ | $\Phi_\Delta$（DPBF/蒽=0.70） | $S_1/T_1/\Delta E_{\mathrm{ST}}$ (eV, 77 K 2Me-THF) | 计算 $\mathrm{SOC}(S_1\text{–}T_3)$ | $\Phi_{\mathrm{ISC}}$ | 重叠积分 $A$ | 阈值 $I_{\mathrm{th}}$ ($\mathrm{mW\ cm^{-2}}$) | $\Phi_{\mathrm{UC}}'$（100% 归一） |
|---|---:|---:|---:|---|---:|---:|---:|---:|---:|
| **BNCz** | $1.87\times 10^4$ | **0.86** | 0.68 | 2.57 / 2.43 / 0.14 | 0.19 cm⁻¹ | **0.54** | 2.5 | 60.3 | **1.7%** |
| **BNCzBr** | $2.15\times 10^4$ | **0.16**（↓81%） | 0.84 | 2.61 / 2.45 / 0.16 | **2.86 cm⁻¹** | **0.99** | 2.3 | **9.8**（↓6.2×） | **12.5%（↑7.35×！）** |

**硫族重原子系列佐证与动力学反例——`BN-2O / BN-2S / BN-2Se + 1,4-DTNA`**（464 nm 激发，0.1/1.5 mM，氩饱和邻二甲苯；Wiki `wei-bn2-heavy-upconversion`、`tta-quantum-yield-convention`，DOI: `10.7503/cjcu20240282`；注：原 PDF 为扫描件无文本层，以下数据经 Wiki 核对原图记录摘录）：
- $\Phi_{\mathrm{ISC}}$：`39.4% → 74.7% → 95.0%`；$\varepsilon$：`14,100 → 17,800 → 22,000 L mol⁻¹ cm⁻¹`；$I_{\mathrm{th}}$：`15 → 6.2 → 1.7 mW cm⁻²`；**$\Phi_{\mathrm{UC}}$（50% 上限口径）：`3.9% → 5.9% → 8.7%`**。
- **反直觉动力学排序**：在 1.5 mmol/L 受体浓度下，三重态能量转移效率 $\eta_{\mathrm{TTET}}$ 依次为 **`98.7% > 98.2% > 96.0%`**，与最终 $\Phi_{\mathrm{UC}}$ 排序**完全相反**！且 `BN-2O/1,4-DTNA` 的三重态能级差仅 `0.21 eV`，存在反向 TTET 损耗。因此绝不可仅凭单一 $\eta_{\mathrm{TTET}}$ 或光敏剂自身 $\mathrm{PLQY}$ 筛选 TTA-UC 敏化剂。

### 3.2 两种上转换量子产率归一化口径及外重原子效应（eHAE）的相反作用

1. **50% 原始上限 vs 100% 归一上限的严格对齐**（Wiki `tta-quantum-yield-convention`）：
   TTA-UC 理论上至少吸收 2 个低能光子才能生成 1 个高能发射光子，因此文献并存两套口径：
   - **原始双光子上限 50% 口径（$\Phi_{\mathrm{UC}} \le 50\%$）**：如 **`BN-2O/2S/2Se + 1,4-DTNA`**（464 nm，$\Phi_{\mathrm{UC}} = \mathbf{3.9\% / 5.9\% / 8.7\%}$）与近红外敏化 **`BNS + perylene / TIPS-BEA`**（721 nm，210 μM/50 μM，$\Phi_{\mathrm{UC}} = \mathbf{1.5\% / 2.9\%}$，反斯托克斯位移 `1.01 / 1.03 eV`，$I_{\mathrm{th}} = 125 / 165\ \mathrm{mW\ cm^{-2}}$；Wiki `li-2023-bns-upconversion`、`tta-quantum-yield-convention`）。
   - **乘以 2 归一至 100% 上限口径（$\Phi'_{\mathrm{UC}} = 2\Phi_{\mathrm{UC}} \le 100\%$）**：如 **`BN-2Cz + 1,4-DTNA`**（517 nm，$\Phi'_{\mathrm{UC}} = \mathbf{8.6\%}$，敏化剂 0.01→0.1 mM 时 $I_{\mathrm{th}}$ 209→15.8 mW cm⁻²；PDF `wei-2022-green-uv-upconversion.pdf#page=7`）及 **`BNCz/BNCzBr + TIPS-Nph`**（$\Phi'_{\mathrm{UC}} = \mathbf{1.7\% / 12.5\%}$；PDF `gou-bnczbr-upconversion-thesis.pdf#page=52,56`）。
   - **跨文献对比警示**：若将 `BN-2Se`（8.7%，50% 口径）换算至 100% 归一口径应为 **`17.4%`**；忽略口径差异会造成**整整 2 倍的系统偏差**。同时仍须并列保留激发波长（464 nm vs 517 nm）、敏化剂/受体浓度、除氧方式（Ar/He/N₂）与 $I_{\mathrm{th}}$，且不得与电驱动 TTA OLED 的 EQE 混读。
2. **内重原子效应（iHAE） vs 外重原子效应（eHAE）的截然分化**：
   在 `gou-bnczbr-upconversion-thesis.pdf#page=46,57–58` 中，作者对比了共价溴化（iHAE）与引入卤代溶剂——氯苯（ClB）、1,2,4-三氯苯、溴苯（eHAE）：与 iHAE 使产率飙升 7.35 倍**截然相反，eHAE 反而损害 `BNCzBr/TIPS-Nph` 上转换性能**（如改用氯苯溶剂后 $\Phi'_{\mathrm{UC}}$ 由 **12.5% 降至 8.9%**）。机制归因于两重负面效应：(a) 溶剂极性升高导致光敏剂 `BNCzBr` 的摩尔消光系数（降至 $1.81\times 10^4\ \mathrm{L\ mol^{-1}\ cm^{-1}}$）与 $\Phi_\Delta$（从 0.84 降至 **0.71**）双双下降；(b) 外重原子无差别地作用到溶液中的**湮灭剂 `1,4-TIPS-Nph` 并猝灭其荧光**，破坏了双组分体系“敏化剂快 ISC、湮灭剂高荧光”的职责分工。（注：溴苯与 1,2,4-三氯苯的具体 $\Phi'_{\mathrm{UC}}$ 数值本次提取片段未覆盖，不作编造。）

### 3.3 长波红光激发含硒 MR 上转换双发射带的多维鉴别与假阳性排除

在 **640 nm（1.94 eV）红光激发**脱氧 1,2-二甲基苯溶液中的含硒 MR 光敏剂 **`BNOSe` + 湮灭剂 `DPA`** 时，同时观测到 **412 nm（蓝紫）** 与 **617 nm（红橙）** 两条上转换发射带（Wiki `yi-bnose-dual-thesis`、`halogen-mr-upconversion-vs-oled`；PDF `yi-bnose-dual-thesis.pdf#page=49–54`）。严禁未经核验便将长波反斯托克斯带归因于 TADF 或延迟荧光，必须建立以下五维以上正交实验判据：

| 鉴别维度 | 412 nm 蓝紫上转换带 → **TTA-UC（双分子湮灭）** | 617 nm 红橙上转换带 → **SPA-UC（单光子热吸收）** | 物理意义与排除假阳性 DF/TADF 作用 | 原文出处 |
|---|---|---|---|---|
| **1. 氧气响应（Ar vs Air 对照）** | 氩气下强烈发光，空气下**被完全猝灭** | 空气下强度**几乎不变**（对氧不敏感） | 确证 412 nm 经由长寿命三重态中间体，而 617 nm 绕过三重态，排除三重态主导路径 | `yi-bnose-dual-thesis.pdf#page=53–54`（Fig. 4.11） |
| **2. 激光功率密度双对数斜率（$I \propto P^n$）** | 斜率由 **2.08** 随功率升高渐变为 **1.68**（因 640 nm 吸收弱与激光器上限，未达纯线性区 1） | 整个功率范围内呈**严格线性（斜率 = 1.06）** | 区分双分子二次→线性阈值动力学与单光子单分子线性响应 | `yi-bnose-dual-thesis.pdf#page=52`（Fig. 4.7e） |
| **3. 变温依赖性与 Arrhenius 活化能（190–300 K）** | — | 强度随升温显著增强；Arrhenius 拟合活化能 **$E_a = 0.06\ \mathrm{eV}$**，与激发（640 nm, 1.94 eV）到 0–0 发射（617 nm, 2.01 eV）之能级差 **0.07 eV** 高度吻合 | 证实为基态高振动能级（$\nu=1$）Boltzmann 布居驱动的单光子 $\nu=1 \to S_1$ 热反斯托克斯吸收（注：p.53 首句写“空气条件”，数行后写“N₂ 饱和条件测定 0.06 eV”，保留原文内部不一致警示） | `yi-bnose-dual-thesis.pdf#page=53`（Fig. 4.10） |
| **4. 稳态能隙与 TR-PL 排除假阳性 TADF** | $\Delta E_{\mathrm{ST}} = \mathbf{0.26\ \mathrm{eV}}$（难以发生 TADF）；氩气下 TR-PL（0.01 mM，$\lambda_{\mathrm{ex}}=470\ \mathrm{nm}$）**无任何延迟荧光** | 同右——**BNOSe 本身无 TADF** | 直接否证“617 nm 带来自假阳性 TADF 延迟荧光”的误判 | `yi-bnose-dual-thesis.pdf#page=50`（Fig. 4.5） |
| **5. 纳秒/微秒瞬态吸收（TA）确认三重态转移** | 532 nm 激发出现 380/460/650 nm 正吸收带与 580 nm 基态漂白，寿命约 **18 μs**；660 nm 衰减随 `[DPA]` 升高而加快 | 与三重态寿命淬灭无关 | 独立锚定 $^3\mathrm{BNOSe}^*$ 三重态存在及向 DPA 的 TTET | `yi-bnose-dual-thesis.pdf#page=51–52`（Figs. 4.7–4.9） |
| **6. 附加干扰排除（RTET 诱导 $\mathrm{DF}'$ 与功率标定）** | 若改用 $\Delta E_{\mathrm{ST}}$ 更小、确具 TADF 的敏化剂（如 `BN-2Cz-tBu`），还须排查受体→敏化剂反向能量转移（RTET）产生的长寿命延迟荧光（如 $\tau_{\mathrm{DF}'}=144\ \mu\mathrm{s}$） | 用 $I_{\mathrm{TTA\text{-}UC}}/I_{\mathrm{SPA\text{-}UC}}$ 作比率型氧传感时，因两带功率斜率不同（1.68–2.08 vs 1.06），**定量测氧前必须固定或标定激发功率密度** | 防止把 RTET 的 $\mathrm{DF}'$ 混入本体 TADF，或因激光功率抖动扭曲比率氧读数 | `wei-2022-green-uv-upconversion.pdf#page=7`；Wiki `halogen-mr-upconversion-vs-oled` |

---

## 4. 总结：重原子 MR-TADF 的跨场景分子设计准则

1. **动力学层面**：评价重原子提速效果时，不可单凭 $k_{\mathrm{RISC}}$ 排序或用反演公式自我验证；必须联合审查 $k_r^S$、$k_{\mathrm{ISC}}$、循环逃逸概率 $p_{\mathrm{esc}}$（及 $\Phi_{\mathrm{ISC}}^2$）与经独立观测（TA/变温 TRPL/TrEL）约束的动力学模型。
2. **器件稳定性层面**：含硒直接发光 OLED 需通过**平面芳香五元稠合拓扑**（如 DBSe 单元：$\mathrm{NICS}(0)=-6.87$，基态 C–Se BDE 277.9 kJ mol⁻¹）替代非芳香/折叠六元含硒环（PSeZ 126.4、STO 166.9、BSe 169.1 kJ mol⁻¹），方能把 LT50 从数小时–数十小时级跃升至千小时级（`DBSe-BN`: 1,341 h 实测 @ 1,000 cd m⁻²），同时跨篇对比务必锁定寿命终点、$L_0$、实测/外推及敏化层序。
3. **跨场景反向筛选层面**：直接 OLED 忌用弱 C–Br 键与过高循环滞留（如 `Br-MR`、`PCP-tCzBN-Br`），而双组分 TTA-UC 光敏剂恰需**共价内重原子效应**（如 `BNCzBr`）牺牲自身 $\Phi_{\mathrm{PL}}$ 以换取近 100% $\Phi_{\mathrm{ISC}}$，并避开损害湮灭剂荧光的**外重原子效应**（卤代溶剂）；在定量对比与双峰归属中，必须严格对齐 50%/100% 量子产率口径，并以氧响应 + 功率斜率 + 变温 Arrhenius + TR-PL + TA 多维证据闭环区分 TTA-UC、SPA-UC 与假阳性延迟荧光。