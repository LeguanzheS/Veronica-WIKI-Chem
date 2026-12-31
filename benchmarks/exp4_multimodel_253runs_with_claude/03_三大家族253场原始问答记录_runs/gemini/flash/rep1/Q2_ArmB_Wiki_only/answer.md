以下基于当前授权 Wiki 知识库词条及结构化检索台 `desk8.sqlite3`（Arm B：Wiki-only）的取证结果，按两个研究问题分小节系统作答。对于当前通道中确实未收录的底层细分实验数值，均按实验规范明确标注“当前通道未记载该项”。

---

## 一、激子动力学 / 光解稳定性与器件实测寿命的脱钩及主导降解机制

### 1.1 延迟荧光寿命 $\tau_{\mathrm{DF}}$、$k_{\mathrm{RISC}}$ 与效率滚降幅度均不能预测器件实测工作寿命排序

多个同架构配对器件与薄膜对照实验直接推翻了“$\tau_{\mathrm{DF}}$ 越短（$k_{\mathrm{RISC}}$ 越高）或高亮度效率滚降越低，器件寿命就越长”的传统单因素预测逻辑：

1. **蓝光 TADF 同架构配对中的 $\tau_{\mathrm{DF}}$–$\mathrm{LT95}$ 脱钩（Mamada 等对照）**：
   在统一的 $20\ \mathrm{wt\%}$ mCBP 薄膜光物理测量与 $20\ \mathrm{wt\%}$ 直接发光器件（初始亮度 $L_0 = 1{,}000\ \mathrm{cd/m^2}$）老化口径下，四种蓝光 TADF 材料的实测数据如下（出处：`mamada-blue-tadf-durability` [^2][^3]；`desk8.sqlite3`：`wiki:mamada-blue-tadf-durability-1`、`-3`、`-5`、`-7`）：

   | 发射体代号 | $20\ \mathrm{wt\%}$ mCBP 薄膜 $\tau_{\mathrm{DF}}$（$\mathrm{\mu s}$） | 器件条件（直接发射） | 初始 $1{,}000\ \mathrm{cd/m^2}$ 实测 $\mathrm{LT95}$（$\mathrm{h}$） |
   |---|---:|---|---:|
   | `4PhCz2BN` | $1.6$ | $20\ \mathrm{wt\%}$ 直接发光（引用前作对比口径） | $1.3$ |
   | `HDT-1` | $2.9$ | $20\ \mathrm{wt\%}$ 直接发光 | $29$ |
   | `2Cz2PhCz2BN` | $4.1$ | $20\ \mathrm{wt\%}$ 直接发光 | $0.3$ |
   | `3Cz2DPhCzBN` | $5.7$ | $20\ \mathrm{wt\%}$ 直接发光 | $200$ |

   可见，$\tau_{\mathrm{DF}}$ 最长的 `3Cz2DPhCzBN`（$5.7\ \mathrm{\mu s}$）反而取得了最长的器件 $\mathrm{LT95}$（$200\ \mathrm{h}$），而 $\tau_{\mathrm{DF}}$ 最短的 `4PhCz2BN`（$1.6\ \mathrm{\mu s}$）$\mathrm{LT95}$ 仅 $1.3\ \mathrm{h}$，$\tau_{\mathrm{DF}} = 4.1\ \mathrm{\mu s}$ 的 `2Cz2PhCz2BN` 更低至 $0.3\ \mathrm{h}$。

2. **效率峰值、滚降幅度与器件寿命的反转对照**：
   - **同亮度高保持率反对应极短寿命**：在梁凯淳论文的器件对照中（`eqe-ranking-lifetime` [^5]），器件 5（EL 峰 $465\ \mathrm{nm}$）与器件 6（EL 峰 $491\ \mathrm{nm}$）在 $1{,}000\ \mathrm{cd/m^2}$ 下相对峰值 EQE 的保持率几乎相同（分别为 $4.49\% / 4.56\% \approx 98.5\%$ 与 $5.16\% / 5.27\% \approx 97.9\%$），但在相同初始亮度 $1{,}000\ \mathrm{cd/m^2}$ 下，实测 $\mathrm{LT90}$ 分别为 $0.3\ \mathrm{h}$ 与 $101\ \mathrm{h}$，低滚降筛选反而指向寿命更短的器件。
   - **敏化剂引入导致的峰值 EQE 与工作寿命脱钩**：在固定 $2\ \mathrm{wt\%}$ `ν-DABNA` 终端、$L_0 = 1{,}000\ \mathrm{cd/m^2}$ 的实测对照中（`sensitizer-aging-dose` [^1]），无敏化剂组峰值 EQE 为 $24.6\%$（$1{,}000\ \mathrm{cd/m^2}$ 下 $20.5\%$），实测 $\mathrm{LT50} = 68.4\ \mathrm{h}$；加入 `3tBuCz-2PhBN` 敏化剂后峰值 EQE 略升至 $25.0\%$，但 $1{,}000\ \mathrm{cd/m^2}$ EQE 降至 $18.7\%$，实测 $\mathrm{LT50}$ 缩短至 $41.8\ \mathrm{h}$（仅无敏化组的 $0.61$ 倍），而换用 `3PhCz-2PhBN` 与 `3ThCz-2PhBN` 后实测 $\mathrm{LT50}$ 分别升至 $105.0\ \mathrm{h}$（$1.54$ 倍）与 $175.4\ \mathrm{h}$（$2.56$ 倍）。
   - **主体变更引起的 TADF 通道与稳定性反向**：在 $2\ \mathrm{wt\%}$ `ν-DABNA` 分别掺入 `MADN` 与 `mCBP` 主体的对照中（`jun-2026-vdabna-host-degradation` [^1][^2][^3][^5]），`mCBP` 薄膜保留了显著的延迟荧光（$\tau_{\mathrm{DF}} = 3.72\ \mathrm{\mu s}$，$k_{\mathrm{RISC}} = 3.81 \times 10^5\ \mathrm{s^{-1}}$，PLQY $= 85\%$），使器件峰值 EQE 达 $13.65\%$；`MADN` 薄膜单指数衰减未检出延迟组分（PLQY $= 75\%$），峰值 EQE 仅 $5.33\%$。然而在 $1{,}000\ \mathrm{cd/m^2}$ 实测 $\mathrm{LT50}$ 中，`MADN` 器件（$77.7\ \mathrm{min}$，滚降约 $0.6\%$，EQE $= 5.30\%$）反而显著长于 `mCBP` 器件（$31.5\ \mathrm{min}$，滚降约 $73\%$，EQE 降至 $3.70\%$）。

### 1.2 溶液单色光光解稳定性 vs 器件寿命，以及主导寿命排序的带电活性物种与化学降解路径

1. **中性激发态光解稳定性不能预测工作器件寿命排序**：
   - 在 `polaron-2024-sensitizer-aging`（[^1][^3]）与 `oled-stability`（[^1][^6]）中，研究者将**溶液单色光光解**（测试中性激发态稳定性）、**整体电解（bulk electrolysis）**、**液相色谱（LC）定量分析**与 **OLED 老化寿命**并列对照。在以 `TBRb` 为荧光终端的超荧光对照中，部分传能速率更快（理论上激子驻留更短）的 MR-TADF 敏化剂，其器件实测寿命反而明显更短；中性态光解稳定性无法替代工作态下极化子（带电态）的化学稳定性排序。
   - **口径与缺失边界说明**：关于 Jhun 等（2025，`jhun-2025-degradation` [^3]）及 `polaron-2024-sensitizer-aging`（[^3]）中具体配对分子的溶液单色光光解量子产率（$\Phi_{\mathrm{photolysis}}$）逐一数值，**当前通道未记载该项具体数字**（仅收录了实验设计、定量方法定位及核心机理结论）。此外，另一类羰基型 MR-TADF（如 `Acr-DiKTa` 与 `Iso-DiDiKTa`）在去氧甲苯中 $365\ \mathrm{nm}$ 照射 $3\ \mathrm{min}$ 发生三重态介导的向羰基氢原子转移光降解，而 `PhDPA-DiKTa` 与 `MeODPA-DiKTa` 在同等溶液照射下未见明显谱变，但这属于**溶液光照射实验口径**，不可直接等同于电致发光器件中的极化子寿命排序（`si-2026-photodegradation` [^1][^3]）。

2. **真正决定寿命排序的带电活性物种与分子内反应路径**：
   - **主导带电活性物种**：空穴俘获后生成的**分子自由基阳离子（radical cation / 正极化子）**。`polaron-2024-sensitizer-aging`（[^1]）与 `oled-stability`（[^1][^6]）指出，敏化剂在空穴俘获后形成自由基阳离子，该阳离子物种的低稳定性直接导致器件寿命劣变；`jhun-2025-degradation`（[^1][^3]）在多种含 $1,4$-氮硼杂芳环（1,4-azaborine）的蓝光 MR-TADF 发射体中，进一步将器件寿命差异与**自由基阳离子在氧化电解中的稳定性**直接关联。
   - **分子内化学反应路径**：`jhun-2025-degradation`（[^1]）结合降解产物鉴定与同位素对照，提出氧化态自由基阳离子经历**分子内环化（intramolecular cyclization），随后发生氢原子转移（hydrogen atom transfer, HAT）**的化学降解路径。
   - **器件不同层中电荷极性边界的区分**：自由基阳离子路径主要归属发光层内受空穴俘获的 MR-TADF 发射体或敏化剂；而在电子阻挡层（EBL）或空穴阻挡层（HBL）及低 $T_1$ / 高 $T_1$ 主体界面，还存在自由基阴离子弱键解离或电子电流与激子协同作用。例如，`DCZ-1`、`DCZ-2`、`SiCzCz` 在 EBL 中的阴离子最弱 $\mathrm{C\text{–}N}$ 键计算解离能（BDE）分别为 $1.861$、$1.893$、$1.627\ \mathrm{eV}$（`dcz-anion-ebl` [^2]）；`MesTRZ2` 在紧邻发光层的 HBL 中对电子单载流子电流 + 光激发表现出比 ETL 更高的退化敏感度（候选机制为双极化子高能态，`kiriyama-mestrz2-degradation` [^2]）；在 `mCBP` 主体与 `ν-DABNA` 构成的 EOD（单电子器件，$2\ \mathrm{mA}$ 恒流 + $365\ \mathrm{nm}$ 照 $10\ \mathrm{h}$）中，B3LYP/6-31G\* 计算指出 `ν-DABNA` ④号键阴离子态 BDE 为 $1.43\ \mathrm{eV}$（$T_1$ 态 $0.61\ \mathrm{eV}$），`mCBP` ①号键阴离子态 BDE 为 $1.85\ \mathrm{eV}$（$T_1$ 态 $0.52\ \mathrm{eV}$），而 `MADN` 三处 $\mathrm{C\text{–}C}$ 键阴离子态高达 $4.25\text{–}4.26\ \mathrm{eV}$（$T_1$ 态 $2.93\text{–}3.16\ \mathrm{eV}$）（`jun-2026-vdabna-host-degradation` [^6][^7][^8][^9]）。

3. **副产物对载流子传输的影响与可定量预测寿命排序的电化学指标**：
   - **降解副产物对载流子传输的影响**：在电致发光或电化学/单载流子应力退化过程中，分子断键生成的碎片及加合物在 EML/ETL 界面形成深陷阱并导致电荷累积。在 `jun-2026-vdabna-host-degradation`（[^6][^7][^8][^9]）的 `mCBP` 基 EOD 中，老化后负离子 LDI-TOF MS 检测到源于 `mCBP` 咔唑的碎片 $m/z\ 166$（增 $7.6$ 倍）、保留部分 `mCBP` 骨架碎片 $m/z\ 318$（增 $4.4$ 倍）、`mCBP` 相关加合物 $m/z\ 649$（报告增 $1.8$ 倍）以及 `ν-DABNA` 脱苯基碎片 $m/z\ 1019$（增 $1.7$ 倍），同时引发 EOD 低频（$< 100\ \mathrm{Hz}$）电化学阻抗谱显著改变（空穴单载流子对照未见同类低频变化），表明陷阱生成与电荷累积恶化了载流子传输并诱发界面驱动电压漂移与非辐射淬灭。关于 `jhun-2025-degradation` 中具体环化/HAT 副产物对空穴或电子迁移率变化幅度的逐项实测数值，**当前通道未记载该项**。
   - **可定量预测寿命排序的电化学实验指标及配对分子实测数值**：在机理对照文献（`jhun-2025-degradation` [^1][^3]、`polaron-2024-sensitizer-aging` [^1][^3]）中，用来定量对比并预测器件寿命排序的电化学手段为**溶液氧化电解（oxidative / bulk electrolysis）中自由基阳离子的化学稳定性（配合液相色谱量化母体残余/产物生成）**。但对于 `jhun-2025-degradation` Table 1–2（$2\ \mathrm{wt\%}$ PMMA 光物理、溶液电化学、器件寿命）与 `polaron-2024-sensitizer-aging` 电子页 8（光解和整体电解量化）中**各具体蓝光 MR-TADF 配对分子的代号、精确 $\tau_{\mathrm{DF}}$、$k_{\mathrm{RISC}}$、电化学氧化半衰/降解速率常数及对应器件 $\mathrm{LT95}$ 逐行数据表，当前通道未记载该项**。

---

## 二、同位素效应级别与跨文献氘代寿命增益的对账

### 2.1 带电阳离子降解机理中的同位素效应及其与成键/断键路径的关系

1. **现有通道内已核查的机理证据**：
   在 `jhun-2025-degradation`（[^1][^3]）、`deuteration-isotope`（[^4][^5]）及 `deuteration-lifetime-location`（[^3]）中，Jhun 等针对带 $1,4$-氮硼杂芳环的蓝光 MR-TADF 分子开展了**氧化电解、产物分析与氘代对照实验**，测得的氘代同位素效应为“**自由基阳离子先行发生分子内环化，随后发生氢原子转移（HAT）**”的双步串联反应路径提供了额外实验证据（`jhun-2025-degradation` [^1]）。同时，`deuteration-isotope`（[^4][^5]）明确指出：器件工作寿命的倍率耦合了多种物理与化学过程（化学降解、激发态振动损耗、载流子平衡及主体退化等），因此**器件寿命的提升倍数不能直接当作某一步化学反应的动力学速率比（KIE）**。
2. **关于具体 KIE 定量幅度、同位素效应级别与决速步成键/断键细节的边界声明**：
   当前通道（Arm B Wiki 与 `desk8.sqlite3`）未收录 `jhun-2025-degradation` 原文正文中模型发射体氘代后在定量电化学降解测试与器件老化中测得的具体 KIE 比值（如 $k_{\mathrm{H}}/k_{\mathrm{D}}$ 数值）、是否明确归类为二级动力学同位素效应（secondary KIE），以及分子内环化 $\mathrm{C\text{–}C}$/$\mathrm{C\text{–}N}$ 成键为决速步而 $\mathrm{C\text{–}H}$/$\mathrm{C\text{–}D}$ 断键处于决速步之后快速 HAT 步骤的底层动力学参数细节（**当前通道未记载该项**）。仅基于当前已核查内容，可确证该机理包含“分子内环化后发生氢原子转移”的两步顺序，且器件实测寿命倍率受多过程叠加影响而不可直接等价于基元反应的同位素速率比。

### 2.2 跨文献 1.7 倍至 7 倍以上氘代寿命增益的实证对账与物理逻辑一致性

**结论：低幅度的电化学/分子内环化同位素效应与文献中报道的 1.7 倍至 7.15 倍器件寿命增益并不矛盾。** 原因在于：
1. 器件工作寿命是由激发态非辐射跃迁（高频 $\mathrm{C\text{–}H}$ 伸缩振动耦合与零点能降低）、激发态与极化子化学断键速率、热/电化学陷阱累积速率以及主客体/传输层协同退化共同决定的积分结果；当器件老化处于电荷与激子长期协同累积、且存在自催化或界面陷阱正反馈时，微小的单步化学稳定性或振动损耗改善经长时积分后可放大至数倍的寿命差异（`deuteration-isotope` [^1][^4][^5]，`deuteration-lifetime-location` [^1][^2][^3]）。
2. 当前 Arm B 通道中已核查到的各独立研究**同条件内部配对**氘代寿命增益如下（严格区分分步氘代、母核/敏化剂全氘代与外围给体定点氘代）：

| 文献出处（Arm B `slug` + 脚注 / `record_id`） | 材料配对与氘代策略 | 器件配方与发射体系 | 寿命测试口径（$L_0$、终点、实测 vs 外推） | 氘代前后寿命数值 | 内部同条件增益倍数 |
|---|---|---|---|---|---:|
| `wang-2024-deuterated-dbf` [^2][^4]；`deuteration-lifetime-location` [^1] | 化合物 1 → 2 → 3（二苯并呋喃与 BN 骨架分步氘代） | `mCBP` / `7.5 wt% 5TCzBN` / `1 wt%` 终端（敏化三元） | $L_0 = 1{,}000\ \mathrm{cd/m^2}$，实测 $\mathrm{LT80}$ | $3.4\ \mathrm{h}$（正文一处 $3.1\ \mathrm{h}$）→ $5.7\ \mathrm{h}$ → $24.3\ \mathrm{h}$ | 化合物 3 / 1 ≈ **$7.15\times$**（注：$97.1\ \mathrm{h}$ 为另一混合主体/传输层架构，已剥离） |
| `song-2026-anthracene-tsct` [^7][^8] | `U-NBN-tCz` → `D-U-NBN-tCz`（蒽桥 U 形 TSCT 氘代） | `BH02 / 3 wt%` 发射体（$20\ \mathrm{nm}$，TTU 荧光 OLED） | $L_0 = 1{,}000\ \mathrm{cd/m^2}$，实测 $\mathrm{LT80}$ | $24.17\ \mathrm{h}$ → $93.9 \pm 10.0\ \mathrm{h}$（重复 $n=3$ 均值；代表 $92.00\ \mathrm{h}$） | 均值比 ≈ **$3.88\times$** |
| `song-2026-anthracene-tsct` [^7][^8] | `U-OBN-tCz` → `D-U-OBN-tCz`（蒽桥 U 形 TSCT 氘代，蓝光） | `BH02 / 3 wt%` 发射体（$20\ \mathrm{nm}$，TTU 荧光 OLED） | $L_0 = 1{,}000\ \mathrm{cd/m^2}$，实测 $\mathrm{LT80}$ | $44.52\ \mathrm{h}$ → $147.0 \pm 12.0\ \mathrm{h}$（重复 $n=3$ 均值；代表 $142.77\ \mathrm{h}$） | 均值比 ≈ **$3.30\times$** |
| `huang-2023-perdeuteration-preprint` [^5][^6]；`deuteration-isotope` [^2][^3]；`wiki:huang-d-device-5czbn-q1000` 等 | `5CzBN` → `D-5CzBN`（全氘代） | `SiCzCz:SiTrzCz2:发射体 = 53:27:20`（$24\ \mathrm{nm}$，直接 TADF） | $L_0 = 1{,}000\ \mathrm{cd/m^2}$，实测 $\mathrm{LT80}$ | $74\ \mathrm{h}$ → $210\ \mathrm{h}$ | **$2.84\times$** |
| `huang-2023-perdeuteration-preprint` [^5][^6]；`deuteration-isotope` [^2][^3]；`wiki:huang-d-device-5tczbn-q1000` 等 | `5tCzBN` → `D-5tCzBN`（全氘代） | `SiCzCz:SiTrzCz2:发射体 = 53:27:20`（$24\ \mathrm{nm}$，直接 TADF） | $L_0 = 1{,}000\ \mathrm{cd/m^2}$，实测 $\mathrm{LT80}$ | $390\ \mathrm{h}$ → $949\ \mathrm{h}$ | **$2.43\times$** |
| `lee-2025-dipt-deuterated-sensitizers` [^4] | `Di-Pt-CH3` → `Di-Pt-CD3`（双核 Pt 甲基定点氘代） | 磷光发光层（混合主体） | $L_0 = 1{,}000\ \mathrm{cd/m^2}$，实测（终点词条未单列） | 相对比例报导（对比 `Ir(cb)3` 为 $4.7\times$） | **$2.6\times$**（同 Pt 核氢/氘对比） |
| `jung-2023-deuterated-sensitizer` [^1][^3] | `DPA-BO` → `d-DPA-d-BO`（敏化剂供体与受体定点氘代） | `BN3` 终端 TADF 敏化器件 | 投影 $L_0 = 1{,}000\ \mathrm{cd/m^2}$，外推/投影 $\mathrm{LT90}$ | $12.3\ \mathrm{h}$ → $23.4\ \mathrm{h}$ | **$1.90\times$**（投影口径） |
| `jung-2023-deuterated-sensitizer` [^3] | `DPA-BO` → `d-DPA-d-BO` | `t-Bu-v-DABNA` 蓝光敏化器件 | 图表投影 $\mathrm{LT50}$（正文/图表 $L_0$ 标注在 $100$ 与 $1{,}000\ \mathrm{cd/m^2}$ 间存歧义） | $19.7\ \mathrm{h}$ → $27.3\ \mathrm{h}$ | **$1.39\times$**（投影口径） |
| `quan-pab-deuteration` [^3] | `PAB` → `PAB-d`（蓝光 MR 发射体氘代） | `1 wt%` 掺杂于 `SiTrzCz2` 主体（老化配方） | $L_0 = 1{,}000\ \mathrm{cd/m^2}$，实测 $\mathrm{LT50}$ | $5.8\ \mathrm{h}$ → $10.2\ \mathrm{h}$ | **$1.76\times$**（$100\ \mathrm{cd/m^2}$ 值为模型外推） |
| `quan-2025-deuterated-odabna` [^1][^3]；`deuteration-lifetime-location` [^2] | `ω′-DABNA` → `ω′-DABNA-D`（部分氘代纯绿三硼） | 二元直接发光器件 | $L_0 = 1{,}000\ \mathrm{cd/m^2}$，实测 $\mathrm{LT80}$ | $188\ \mathrm{h}$ → $321\ \mathrm{h}$ | **$1.71\times$** |
| `quan-2025-deuterated-odabna` [^1][^3]；`deuteration-lifetime-location` [^2] | `ω′-DABNA` → `ω′-DABNA-D` | 加入 `Ir(ppy)3` 磷光敏化三元器件 | $L_0 = 5{,}000\ \mathrm{cd/m^2}$，实测 $\mathrm{LT80}$ | $236\ \mathrm{h}$ → $394\ \mathrm{h}$（按 $n=1.7$ 外推至 $1{,}000\ \mathrm{cd/m^2}$ 为 $3{,}641$ / $6{,}078\ \mathrm{h}$） | **$1.67\times$** |
| `xue-2026-dbfsi` [^1][^3] | `m-DBFSi` → `m-DBFSi-d`（绿光局部氘代） | `DMIC-TRZ` 二元器件 / `Ir(ppy)3` 敏化三元（`2:10:88`） | 二元 $1{,}000\ \mathrm{cd/m^2}$ 实测 $\mathrm{LT50}$；三元 $5{,}000\ \mathrm{cd/m^2}$ 实测 $\mathrm{LT80}$ | 二元 $371 \to 450\ \mathrm{h}$；三元 $120 \to 149\ \mathrm{h}$（换算 $1{,}000\ \mathrm{cd/m^2}$：$2{,}006 \to 2{,}491\ \mathrm{h}$） | 二元 **$1.21\times$**；三元 **$1.24\times$** |
| `chen-2025-azepine-blue` [^1][^3]；`targeted-donor-azepine-deuteration` [^2][^5] | `tCzPAzBN-d10`（外围氮杂七元环/给体定点氘代） | 专门针对稳定性优化的寿命器件堆栈 | $L_0 = 1{,}000\ \mathrm{cd/m^2}$，$\mathrm{LT50}$ | $86\ \mathrm{h}$（未氘代同堆栈对照及该处外围氘代直接增益倍数，当前通道未记载） | 仅作专门寿命堆栈区分示警 |

*(注：`deuteration-lifetime-location` [^1][^2] 明确警示：因为各文献母核骨架、氘代位置、主体/敏化配方各异，绝不能简单拿 `wang-2024-deuterated-dbf` 的 $7.15\times$ 与 `quan-2025-deuterated-odabna` 的 $1.71\times$ 跨篇相除来给氘代位点排普适优先级。)*

### 2.3 跨论文整合氘代寿命增益倍数时必须严格剥离的四类口径边界

在整合不同文献报道的氘代寿命提升倍数时，必须逐一剥离以下四个混杂变量，仅保留**同批次、同架构、同亮度、同实测终点**的内部配对商值：

1. **器件架构、主体/传输层与敏化/光学微腔变更**：
   - **跨堆栈拼装陷阱**：`wang-2024-deuterated-dbf`（[^2][^4]）中化合物 3 的 $97.1\ \mathrm{h}$ 采用了**混合主体与不同传输层**，若将其错误对照化合物 1 在 `mCBP / 5TCzBN` 架构下的 $3.4\ \mathrm{h}$，会把增益夸大至约 $28.6\times$（真实同架构增益为 $7.15\times$）。同样，`chen-2025-azepine-blue`（[^1][^3]）与 `targeted-donor-azepine-deuteration`（[^2][^5]）中，`tCzPAzBN` 加 $20\ \mathrm{wt\%}$ `DMACPTC` 敏化的 $40.1\%$ 效率器件与 `tCzPAzBN-d10` 的 $86\ \mathrm{h}$ 寿命器件分属不同堆栈；`huang-2023-perdeuteration-preprint`（[^6][^7]）中 `D-5tCzBN` 直接器件（$949\ \mathrm{h}$）与 `ν-DABNA` 敏化器件 `TSF-B`（$1{,}365\ \mathrm{h}$）及 `BD-02` 磷光对照（$65:35$ 主体、$15\ \mathrm{wt\%}$ 铂配合物，$505\ \mathrm{h}$）亦属不同体系。
   - **敏化剂物种替换 vs 纯同位素替换**：`lee-2025-dipt-deuterated-sensitizers`（[^4]）中 `Di-Pt-CD3` 相对 `Di-Pt-CH3` 的 $2.6\times$ 才是纯粹的氘代增益，相对 `Ir(cb)3` 的 $4.7\times$ 混入了金属敏化剂跨核替换。
   - **主体极化、HTL 界面与顶/底发射光学效应**：在不改变任何氘代修饰的前提下，仅将主体由 `mCBP` 换为 `1DPCz` 即可使 `HDT-1` + `ν-DABNA` 器件在 $750\ \mathrm{cd/m^2}$ 下的 $\mathrm{LT95}$ 提升约 $2\times$（$42\ \mathrm{h}$，`oled-stability` [^4]）；仅更换空穴传输层（`TDBFSBF1` → `4DBFHPB`）即可使 `PhPXZ-tCzBN` 折算 $\mathrm{LT95}$ 暴增 $112.0\times$（$5.6 \to 627\ \mathrm{h}$，`phpxz-lifetime-controls` [^2]）；`BN-Tpl-Ph` 仅因底发射切换为顶发射（$5{,}000\ \mathrm{cd/m^2}$），$\mathrm{LT80}$ 就由 $240\ \mathrm{h}$ 升至 $409\ \mathrm{h}$（`sensitizer-aging-dose` [^3]）。

2. **初始亮度（$L_0$）与恒流/恒亮驱动方式差异**：
   - 跨文献的起测初始亮度横跨 $100\ \mathrm{cd/m^2}$（`xue-2022-bn-raman` [^2] 未封装空气测 `LT50`）、$420\ \mathrm{cd/m^2}$（`sensitizer-aging-dose` [^5]）、$750\ \mathrm{cd/m^2}$（`oled-stability` [^4]）、$1{,}000\ \mathrm{cd/m^2}$ 至 $5{,}000\ \mathrm{cd/m^2}$（`quan-2025-deuterated-odabna` [^3]、`xue-2026-dbfsi` [^3]）。若直接将 $5{,}000\ \mathrm{cd/m^2}$ 外推后的敏化 `ω′-DABNA-D`（$6{,}078\ \mathrm{h}$）除以 $1{,}000\ \mathrm{cd/m^2}$ 的二元 `ω′-DABNA`（$188\ \mathrm{h}$），会得出失真的 $32.3\times$（实际同架构氘代增益仅 $1.67\times$ 与 $1.71\times$）。
   - 此外，固定恒电流密度（如 $10\ \mathrm{mA/cm^2}$）与固定初始亮度（如 $1{,}000\ \mathrm{cd/m^2}$）不可混排（`eqe-ranking-lifetime` [^7]；`sensitizer-aging-dose` [^2][^4]）。例如固定 $10\ \mathrm{mA/cm^2}$ 时，不同发光效率或发射波长的器件对应的初始亮度（如 $919.2\ \mathrm{cd/m^2}$ 对 $1{,}798.1\ \mathrm{cd/m^2}$）与达到同一亮度所需的电流负荷（$\int J\,\mathrm{d}t$）完全不同。

3. **寿命衰减终点（$\mathrm{LT95}$ / $\mathrm{LT90}$ / $\mathrm{LT80}$ / $\mathrm{LT50}$）的非等价性**：
   - `blue-charge-lifetime-review`（[^1]）表 4 示例指出：同在 $1{,}000\ \mathrm{cd/m^2}$ 下，`p4TCzPhBN + t-DABNA` 报 $\mathrm{LT80} = 60\ \mathrm{h}$、双叠层 `HDT-1 + ν-DABNA` 报 $\mathrm{LT95} = 18\ \mathrm{h}$、`PCz-Trz + ν-DABNA` 报 $\mathrm{LT50} = 113\ \mathrm{h}$，三个不同终点与叠层结构无法直接比较绝对稳定度。
   - **不同终点之间甚至可发生排名反转**：在初始 $420\ \mathrm{cd/m^2}$ 恒定口径下，`M-tDABNA` 顶发射器件相对底发射具有更长的早期 $\mathrm{LT95}$（$2.10\ \mathrm{h}$ 对 $1.28\ \mathrm{h}$），但中后期 $\mathrm{LT50}$ 却显著更短（$13.7\ \mathrm{h}$ 对 $50.3\ \mathrm{h}$）（`sensitizer-aging-dose` [^5]）；`TBE02` 顶发射器件在 $1{,}260\ \mathrm{cd/m^2}$ 下 $\mathrm{LT95} = 33.3\ \mathrm{h}$、$\mathrm{LT50} = 681.5\ \mathrm{h}$（`oled-stability`）。由于不同退化阶段（早期界面陷阱 vs 后期体相化学降解）衰减曲线斜率各异，用 $\mathrm{LT50}$ 倍数代替 $\mathrm{LT95}$ 倍数会导致系统性偏差。

4. **实测寿命 vs 亮度加速外推及曲线虚线延长口径**：
   - 亮度加速外推模型 $\mathrm{LT}(L_{\mathrm{target}}) = \mathrm{LT}(L_0)\cdot(L_0 / L_{\mathrm{target}})^n$ 高度依赖人为设定或拟合的加速指数 $n$：例如 `zhang-2022-pcx` 用 $n = 1.7$ 将 $1{,}000\ \mathrm{cd/m^2}$ 实测 $\mathrm{LT95} \approx 15\ \mathrm{h}$ 外推为 $100\ \mathrm{cd/m^2}$ 约 $750\ \mathrm{h}$（`lifetime-extrapolation` [^1]）；`quan-2025-deuterated-odabna`（[^3]）用 $n = 1.7$ 将 $5{,}000\ \mathrm{cd/m^2}$ 实测 $\mathrm{LT80}$（$236 / 394\ \mathrm{h}$）外推为 $1{,}000\ \mathrm{cd/m^2}$ 的 $3{,}641 / 6{,}078\ \mathrm{h}$；`phpxz-lifetime-controls`（[^1][^2][^3]）与 `xue-2026-dbfsi`（[^3]）中三元器件则涉及 $n = 1.75$（换算系数 $\approx 16.7$）；`fu-2025-diqao-triplet-intermediate`（`oled-stability`）更存在先从 $5{,}000\ \mathrm{cd/m^2}$ 老化曲线**虚线延长**得 $177.5\ \mathrm{h}$、再以 $n = 1.8$ 换算至 $100\ \mathrm{cd/m^2}$ 得 $202{,}929\ \mathrm{h}$ 的二级外推。
   - 若直接对比不同论文外推至 $100$ 或 $1{,}000\ \mathrm{cd/m^2}$ 的估算值（例如 `jung-2023-deuterated-sensitizer` [^3] 全部采用投影寿命且蓝光 $100 / 1{,}000\ \mathrm{cd/m^2}$ 标注存在差异；`quan-pab-deuteration` [^3] $100\ \mathrm{cd/m^2}$ 为外推值），极易因指数选择（$1.7$ vs $1.8$）或曲线延长误差将模型偏差误读为材料的本征同位素稳定化能力。因此，跨论文统计氘代增益时，必须坚持**实测值仅与同文献同平台实测值做比，且完整保留 $L_0$、终点与架构注释**。

---

### 核查与引用出处索引（Arm B Wiki `slug` + 脚注号 / `desk8.sqlite3` `record_id`）
- `mamada-blue-tadf-durability`（[^2][^3]）；`desk8.sqlite3`：`wiki:mamada-blue-tadf-durability-1`、`-3`、`-5`、`-7`
- `eqe-ranking-lifetime`（[^5][^7][^8]）
- `jhun-2025-degradation`（[^1][^3]）
- `polaron-2024-sensitizer-aging`（[^1][^3]）
- `oled-stability`（[^1][^4][^6]）
- `dcz-anion-ebl`（[^2]）
- `kiriyama-mestrz2-degradation`（[^2]）
- `jun-2026-vdabna-host-degradation`（[^1][^2][^3][^5][^6][^7][^8][^9]）
- `si-2026-photodegradation`（[^1][^3]）
- `deuteration-isotope`（[^1][^2][^3][^4][^5]）
- `deuteration-lifetime-location`（[^1][^2][^3]）
- `wang-2024-deuterated-dbf`（[^1][^2][^4]）
- `song-2026-anthracene-tsct`（[^5][^7][^8]）
- `huang-2023-perdeuteration-preprint`（[^5][^6][^7]）；`desk8.sqlite3`：`wiki:huang-d-device-5czbn-q1000`、`wiki:huang-d-device-d-5czbn-q1000`、`wiki:huang-d-device-5tczbn-q1000`、`wiki:huang-d-device-d-5tczbn-q1000`、`wiki:huang-d-device-tsf-a-q1000`、`wiki:huang-d-device-tsf-b-q1000`、`wiki:huang-d-device-bd-02-q1000`
- `lee-2025-dipt-deuterated-sensitizers`（[^4]）
- `quan-pab-deuteration`（[^1][^2][^3]）
- `quan-2025-deuterated-odabna`（[^1][^3]）
- `jung-2023-deuterated-sensitizer`（[^1][^3]）
- `xue-2026-dbfsi`（[^1][^3]）
- `targeted-donor-azepine-deuteration`（[^1][^2][^5]）、`bnpczphd-2026-deuterated-donor`（[^1]）、`chen-2025-azepine-blue`（[^1][^3]）
- `sensitizer-aging-dose`（[^1][^2][^3][^4][^5]）
- `phpxz-lifetime-controls`（[^1][^2][^3]）
- `blue-charge-lifetime-review`（[^1]）
- `lifetime-extrapolation`（[^1]）
- `xue-2022-bn-raman`（[^2]）