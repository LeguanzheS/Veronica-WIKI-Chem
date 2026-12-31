# 蓝光 MR-TADF OLED 工作寿命瓶颈、带电降解路径与氘代同位素效应的跨文献对账（Arm B：Wiki 知识库取证报告）

> **取证范围与诚实边界声明**：本回答严格依据 Arm B 授权的 Wiki 知识库（`<WIKI_ROOT>/page/*.md` 与只读数据库 `desk8.sqlite3`）检索整理，未读取任何原始 PDF。**重要边界提示**：核心机理文献 `jhun-2025-degradation`（DOI：`10.1038/s41467-024-55620-0`；与 Research Square 预印本 `10.21203/rs.3.rs-4184912/v1` 为同一研究，合并数据时仅计一次）及 `polaron-2024-sensitizer-aging`（DOI：`10.1002/adom.202302815`）在当前 Wiki 词条中仅收录定性机理摘要，`desk8.sqlite3` 的 `link` 表中关联结构化数值记录均为 `0` 条（`jhun-2025-degradation` 下虽有 6 条 `mention`，但均标记为 `source_match_unreviewed` 的跨库结构匹配，不含原文测试数据）。因此，凡当前通道未记载的底层细分参数（具体配对系列代号、单色光光解量子产率、氧化电解稳定指标数值、具体电化学寿命预测指标、副产物结构与传输影响、以及定量的 $k_{\text{H}}/k_{\text{D}}$ 同位素比值等），本文均如实标注为**“当前通道未记载该项”**，严禁臆测或回填未经核查的数值。

---

## 一、激子动力学／光解稳定性与器件实测寿命的脱钩

### 1.1 延迟荧光寿命 $\tau_{\text{DF}}$、$k_{\text{RISC}}$ 与效率滚降能否预测器件工作寿命排序？

综合当前 Wiki 中多组同文配对实测数据，**仅凭更短的延迟寿命 $\tau_{\text{DF}}$、更高的 $k_{\text{RISC}}$ 或更低的效率滚降／更高的峰值 EQE，均不能普遍预测 OLED 器件实测工作寿命（LT95 / LT80 / LT50）的排序**，多组对照甚至呈反向或非单调关系：

| 研究体系与口径（出处） | 化合物／器件组 | $\tau_{\text{DF}}$（$\mu\text{s}$） | $k_{\text{RISC}}$（$\text{s}^{-1}$） | PLQY（%） | 峰值／1,000 cd/m² EQE（%）或滚降 | 实测／投影工作寿命（初始亮度与终点） | 与“短 $\tau_{\text{DF}}$/高 $k_{\text{RISC}}$/高 EQE 更长寿”是否一致 |
|---|---|---:|---:|---:|---|---|---|
| 蓝光 TADF 直接器件，20 wt%（薄膜为 20 wt% mCBP）<br>（`mamada-blue-tadf-durability`[^2][^3]；`wiki:mamada-blue-tadf-durability-1/-3/-5/-7`） | `2Cz2PhCz2BN`<br>`4PhCz2BN`<br>`HDT-1`<br>`3Cz2DPhCzBN` | 4.1<br>1.6<br>2.9<br>**5.7** | 当前通道未记载该项 | 当前通道未记载该项 | 当前通道未记载该项 | **LT95**（初始 1,000 cd/m²，部分引自前作）：<br>0.3 h<br>1.3 h<br>29 h<br>**200 h** | **不一致（反转）**：$\tau_{\text{DF}}$ 最长的 `3Cz2DPhCzBN`（5.7 $\mu\text{s}$）具有最长 LT95（200 h）；最快的 `4PhCz2BN`（1.6 $\mu\text{s}$）LT95 仅 1.3 h |
| 蒽桥 U 形 TSCT 体系，3 wt% BH02 薄膜与 20 nm TTU 荧光 OLED<br>（`song-2026-anthracene-tsct`[^5][^7][^8]；`wiki:song-anth-tsct-*-ttu-life-lt80`） | `L-NBN-tCz`<br>`U-NBN-tCz`<br>`D-U-NBN-tCz`<br>`U-OBN-tCz`<br>`D-U-OBN-tCz` | 5.5<br>5.4<br>**6.0**<br>4.3<br>**5.4** | $0.96 \times 10^5$<br>$1.62 \times 10^5$<br>**$0.77 \times 10^5$**<br>$1.87 \times 10^5$<br>**$1.24 \times 10^5$** | 66.3<br>90.3<br>91.8<br>89.4<br>93.6 | 4.80／3.90（推测 1,000 cd/m²）<br>8.37／7.63<br>8.97／7.92<br>8.24／7.55<br>8.17／6.90 | **LT80**（初始 1,000 cd/m²，实测）：<br>6.70 h（单值）<br>24.17 h（单值）<br>**93.9 ± 10.0 h**（$n=3$；代表 92.00 h）<br>44.52 h（单值）<br>**147.0 ± 12.0 h**（$n=3$；代表 142.77 h） | **不一致（反转）**：两对分子氘代后 $\tau_{\text{DF}}$ 均**延长**且 $k_{\text{RISC}}$ 均**下降**（如 `NBN` 组降逾半数），LT80 却分别提高至 **3.89 倍**与 **3.30 倍**（均值口径） |
| 分步氘代 DBF-BN 化合物 1–3，薄膜 1 wt% PhCzBCz；寿命堆栈 mCBP / 7.5 wt% 5TCzBN / 1 wt% 终端<br>（`wang-2024-deuterated-dbf`[^1][^2][^4]；`wiki:carbon8-dbf-d-*-film-risc/-life-lt80`） | 化合物 `1`<br>化合物 `2`<br>化合物 `3` | 当前通道未记载该项 | $0.98 \times 10^4$<br>$1.18 \times 10^4$<br>**$0.88 \times 10^4$** | 75.3<br>77.0<br>77.8 | 寿命器件 1,000 cd/m² EQE：<br>14.1%／15.2%／19.9%<br>（Table 3 中间列亮度未注） | **LT80**（初始 1,000 cd/m²，实测）：<br>3.4 h（正文一处作 3.1 h）<br>5.7 h<br>**24.3 h** | **与 $k_{\text{RISC}}$ 不一致**：化合物 `3` 的 $k_{\text{RISC}}$ **最低**（$0.88 \times 10^4\ \text{s}^{-1}$），但同架构 LT80 最长（24.3 h） |
| DPA-BO 敏化 `BN3`（mCBP / 15 wt% 敏化剂 / 10 wt% BN3）<br>（`jung-2023-deuterated-sensitizer`[^3]；`wiki:jung-yellow-*-lt90`、`xlsx:实验性质:27073/27080/27087/27094`） | `DPA-BO`<br>`d-DPA-BO`<br>`DPA-d-BO`<br>`d-DPA-d-BO` | 196.3<br>174.2<br>79.4<br>134 | 当前通道未记载该项 | 当前通道未记载该项 | 当前通道未记载该项（该列未提取） | **LT90**（初始 1,000 cd/m²，**投影**）：<br>12.3 h<br>15.4 h<br>19.1 h<br>23.4 h | **非单调**：敏化膜 $\tau_{\text{DF}}$ 最短的 `DPA-d-BO`（79.4 $\mu\text{s}$）并非寿命最长者（`d-DPA-d-BO` 为 134 $\mu\text{s}$ 且 LT90 最长） |
| `ν-DABNA`（2 wt%）换主体对照（30 nm EML，完整 OLED）<br>（`jun-2026-vdabna-host-degradation`[^1]–[^3][^5]；`wiki:jun-2026-vdabna-host-degradation-*`） | `A: MADN`<br>`B: mCBP` | 无延迟组分（$\tau_{\text{PF}}=2.57$ ns）<br>3.72（$\tau_{\text{PF}}=6.67$ ns） | —<br>$3.81 \times 10^5$ | 75<br>85 | 5.33／5.30（滚降 **0.6%**）<br>13.65／3.70（滚降 **73%**） | **LT50**（初始 1,000 cd/m²，**实测**，单位 **min**）：<br>77.7 min<br>31.5 min | 此例中低 T₁ 主体 `MADN` 淬灭延迟发光且显著压低滚降（0.6% vs 73%）并延长 LT50 约 2.47 倍；**但峰值 EQE 大幅牺牲（5.33% vs 13.65%）**，且作者提示主体自身稳定性与 EML/ETL 电荷累积同步改变 |
| `DtBuCzB` 多主体与双层 ETL 对照<br>（`tankeleviciute-2026-dtczb-stability`[^1]–[^3][^5]） | 峰值较高组<br>峰值较低组 | mCBP 120／26DCzPPy 127 | mCBP $9.7 \times 10^3$／26DCzPPy $1.0 \times 10^4$ | mCBP 87／26DCzPPy 81 | 峰值 EQE 跨 8%–25%（Fig. 2C 按 1,000 cd/m² EQE 横向比较） | **LT50**（初始 1,000 cd/m²，实测，单位 **min**）：<br>高效组 20–30 min<br>低效组 300–450 min | **反转**：`mCBP`/`26DCzPPy` 动力学几乎相同，而峰值效率较高的器件实测 LT50 远短于部分低效器件 |
| `ν-DABNA`（固定 2 wt%）换敏化剂<br>（`sensitizer-aging-dose`[^1]） | 无敏化<br>`3tBuCz-2PhBN`<br>`3PhCz-2PhBN`<br>`3ThCz-2PhBN` | 当前通道未记载该项 | 当前通道未记载该项 | 当前通道未记载该项 | 24.6／20.5<br>25.0／18.7<br>28.5／24.7<br>31.0／25.6 | **LT50**（初始 1,000 cd/m²，实测）：<br>68.4 h（1.00×）<br>41.8 h（0.61×）<br>105.0 h（1.54×）<br>175.4 h（2.56×） | **峰值 EQE 反转**：`3tBuCz-2PhBN` 峰值高于无敏化组，但 1,000 cd/m² EQE 与 LT50 均更差 |
| `ν-DABNA + HDT-1` 烃类主体对照<br>（`eqe-ranking-lifetime`[^8]–[^10]） | `1mqp` / `3mqp` / `4mqp` | 当前通道未记载该项 | 当前通道未记载该项 | 当前通道未记载该项 | 峰值最高 `1mqp`（25.3%）；1,000 cd/m² 最高 `4mqp`（12.8%） | 代表 **LT50** 最长为 `3mqp`（59.5 h；`4mqp` 少 11.2 h；表 S3 逐列 3mqp 最短 55.1 h > 4mqp 最长 48.1 h） | **指标错位**：峰值冠军、工作亮度冠军与寿命冠军并非同一主体 |

此外，在 `polaron-2024-sensitizer-aging`[^1] 对 TBRb 终端器件的敏化剂对照中，Wiki 明确记载：**部分能量转移更快的 MR-TADF 敏化剂，器件工作寿命反而短于给受体型敏化剂**（但该研究具体化合物代码、转移速率、滚降幅度与 LT95/LT50 数值：**当前通道未记载该项**）。上述多体系实证共同证明：**$\tau_{\text{DF}}$、$k_{\text{RISC}}$ 与效率滚降均不是器件工作寿命排序的充分或可靠预测因子**。同时，`mamada-blue-tadf-durability` 提醒，4 个样品亦不足以单独确定降解机制，仍需结合化学降解产物与带电物种稳定性验证。

**口径注意**：上述 `mamada-blue-tadf-durability`（`LT95`，h）、`song-2026-anthracene-tsct`（`LT80`，h）、`jun-2026-vdabna-host-degradation` 与 `tankeleviciute-2026-dtczb-stability`（`LT50`，min）以及 `jung-2023-deuterated-sensitizer`（`LT90`，投影，h）各有不同终点与器件架构，**仅可用于各自论文内部排序检验**，不可跨表拼排。

### 1.2 溶液单色光光解稳定性／光解量子产率能否预测器件寿命？

1. **直接回答与 Arm B 缺失说明**：针对问题中“在同架构器件老化中，溶液单色光光解量子产率能否预测蓝光 MR-TADF 的 LT95 排序”，`jhun-2025-degradation` 词条未收录其溶液光解实验协议、单色光波长、光解量子产率数值或 LT95 配对相关性数据（**当前通道未记载该项**）。
2. **当前 Wiki 已收录的相关光解对照证据及其适用边界**：
   - **`polaron-2024-sensitizer-aging`[^1][^3]**：该研究将光解、整体电解、液相色谱（HPLC）及 OLED 老化并列，用于区分中性激发态降解与带电物种降解，最终结论指向空穴俘获后敏化剂自由基阳离子稳定性决定器件寿命（具体光解量子产率与液相色谱数值：**当前通道未记载该项**）。
   - **`si-2026-photodegradation`[^1][^3]**：针对**羰基型** MR-TADF（DiKTa 系列）在去氧甲苯溶液中的 365 nm 光照实验（3 min），`Acr-DiKTa` 与 `Iso-DiDiKTa` 出现明显谱变，而 `PhDPA-DiKTa` 与 `MeODPA-DiKTa` 在相同条件下未见明显谱变；作者提出这是三重态参与从溶剂（甲苯）向羰基的氢原子转移（HAT）导致的溶液光降解。该结论**严格限于去氧甲苯溶液与 365 nm 照射条件**，Wiki 未给出对应固态 OLED 实测寿命，故不能直接外推预测固态器件 LT95。
   - **`dtbuczb-dmap-rebinding`[^2]–[^4]**：表明 `DtBuCzB` 与 DMAP 加合物在出现 368 nm 吸收带变化后，荧光仍接近游离分子，系发生光解离后又可重新结合（465 nm 信号重新结合时间常数 13.9 $\mu\text{s}$，受浓度、温度与黏度控制，并非延迟荧光寿命）。这也说明溶液光物理表观变化未必对应不可逆断键损伤。
   - **`zhang-2023-bnpa-dynamic-stability`[^1][^3]**：对 `BNPA` 邻位取代蓝光体系的激发态动力学计算表明，即使在 $T_1$ 态发生断键解离，片段仍可能经近基态交叉区重新成键恢复原结构；因此仅看静态光解或断键势垒可能高估净不可逆器件损伤。

### 1.3 真正决定寿命排序的带电活性物种、反应路径、副产物影响与电化学预测指标

当前 Wiki 中关于带电物种主导 MR-TADF 与邻近功能层降解的证据呈现清晰的**极性与功能层分工**（详见 `polaron-bond-polarization-degradation`[^1]–[^7]）：

1. **发射体／敏化剂层的自由基阳离子主导路径（与本题最直接相关）**
   - **`jhun-2025-degradation`[^1][^3]**：Jhun 等比较多种带 **1,4-氮硼杂芳环**骨架的 MR-TADF 发射体，结合 **2 wt% PMMA 薄膜光物理、溶液电化学与器件寿命**，将器件寿命差别直接与**自由基阳离子在氧化电解中的稳定性**联系起来；基于降解产物分析与氘代同位素效应，作者提出**自由基阳离子发生分子内环化（intramolecular cyclization），随后发生氢原子转移（HAT）**的化学降解路径。
   - **`polaron-2024-sensitizer-aging`[^1][^3]**：通过光解、整体电解、液相色谱与 TBRb 终端 OLED 老化并列对照，同样将传能更快但寿命更短的 MR-TADF 敏化剂失稳归因于**空穴俘获后形成的敏化剂自由基阳离子化学稳定性差**。
   - **Arm B 底层数据缺口（如实声明）**：关于 Jhun 2025 中具体配对分子系列代号（如是否包含不同给体/取代位点衍生物）、实测 LT95 小时数、自由基阳离子氧化电解后的剩余率／稳定性排序数值、可定量预测器件寿命排序的具体电化学实验指标名称与公式/阈值、环化/HAT 具体副产物分子结构及分子量，以及副产物作为深陷阱/猝灭中心对载流子传输（如迁移率、电压漂移、空间电荷）的定量影响——**当前通道均未记载该项**。

2. **相邻阻挡层／主体层的阴离子、双极化子与电子–激子协同路径（须与阳离子路径严格区分）**
   - **阴离子弱键（电子阻挡层 EBL）**：`dcz-anion-ebl`[^2] 计算了 `DCZ-1`、`DCZ-2` 与 `SiCzCz` 在**自由基阴离子态**下最弱 C–N 键的解离能（BDE），依次为 **1.861、1.893 与 1.627 eV**，并将该排序与深蓝 OLED 稳定性关联（Wiki 注明计算 BDE 不能直接换算为器件小时数，须结合驱动电压漂移与电流核验）。
   - **电子电流 + 激子协同（空穴阻挡层 HBL vs ETL）**：`kiriyama-mestrz2-degradation`[^2] 将双三嗪材料 `MesTRZ2` 分别置于 HBL 与 ETL，结合电子单载流子器件（EOD）与光激发实验，发现其放在紧邻发光层的 HBL 时寿命敏感度远高于 ETL，提出两个孤立受体形成**双极化子**并到达高能态的候选机制（仍待直接辨认中间态）。
   - **主体依赖的 EML/ETL 陷阱形成与质谱碎片**：`jun-2026-vdabna-host-degradation`[^6]–[^10] 在单电子器件（ITO/Yb(1.3 nm)/EML(30 nm)/TmPyPB/LiF/Al，恒流 2 mA + 365 nm 照射产生 20% 最大光电流，共 10 h）中发现，老化后 `mCBP` 组（EOD B）低频（`< 100 Hz`）阻抗明显变化而 `MADN` 组（EOD A）变化较小，空穴单载流子对照无同类变化，表明 `mCBP` 体系的 EML/ETL 附近更易发生**陷阱形成和电荷累积**。负离子 LDI-TOF MS 检出四类碎片，在 EOD B 受应力后按正文报告值增强如下：
     - `m/z 166`（mCBP 咔唑相关离子）：**7.6 倍**
     - `m/z 318`（保留部分 mCBP 骨架碎片）：**4.4 倍**
     - `m/z 649`（作者指派的 mCBP 相关加合物）：**1.8 倍**（注：粉末基准未检出，正文兼有未检出/初始信号很弱两种表述）
     - `m/z 1019`（`ν-DABNA` 脱苯基片段）：**1.7 倍**
     （另：Fig. 6b 的 “mCBP” 柱高与正文“完整分子离子下降、解离组分增 4.2 倍”存在图表归属口径保留，不能把 4.2 倍确定归到完整 mCBP 峰。）
     同文 Jaguar B3LYP/6-31G\* 计算的键解离能（BDE）显示：`ν-DABNA` 标注键 ④ 的阴离子态为 **1.43 eV**、$T_1$ 态为 **0.61 eV**；`mCBP` 标注键 ① 的阴离子态为 **1.85 eV**、$T_1$ 态为 **0.52 eV**；而 `MADN` 三个 C–C 键阴离子态高达 **4.25–4.26 eV**、$T_1$ 态为 **2.93–3.16 eV**。
   - **薄膜自发取向极化与界面电荷累积**：`tanaka-1dpcz-polarization`[^1][^3][^4] 将主体从 `mCBP` 换为 `1DPCz` 后，尽管 `HDT-1` 共蒸膜 PLQY 从 95% 略降至 90%（直接器件峰值 EQE 25.3%→26.4%），但在 `25 wt% HDT-1 + 0.5 wt% ν-DABNA` 敏化器件中，初始 **750 cd/m²** 下实测 **LT95 达 42 h**（约为 `mCBP` 对照的两倍），证明控制复合区位置与界面极化电荷积累可独立提升寿命（但不可将直接器件 26.4% 与敏化寿命拼成同一行）。

---

## 二、同位素效应级别与跨文献氘代寿命增益的对账

### 2.1 模型发射体氘代的 KIE 幅度、级别与决速步机制分析

1. **当前 Arm B 通道的直接记载**：
   - `jhun-2025-degradation`[^1][^3] 与 `deuteration-isotope`[^4][^5]、`deuteration-lifetime-location`[^3] 明确记载：Jhun 等结合自由基阳离子的氧化稳定性、降解产物和氘代对照，讨论了**分子内环化后发生氢原子转移（HAT）**的降解路径，并指出“氘代同位素效应为所提出的阳离子反应路径提供了额外证据”。
   - **关键方法学警示**：`deuteration-isotope`[^4][^5] 特别指出——**“器件寿命的倍率包含多个过程，不能直接当作某一步化学反应的速率比。”**
2. **Arm B 未记载的底层数值缺口（如实声明）**：
   - 模型发射体在**定量电化学降解测试**中的 $k_{\text{H}}/k_{\text{D}}$ 精确数值、在**器件老化测试**中的寿命比值精确数值，以及原文将观测到的效应明确归属为**一级动力学同位素效应（primary KIE）还是二级/次级动力学同位素效应（secondary KIE）**的具体表述与 DFT 过渡态/键能数据——**当前通道未记载该项**。
3. **基于反应决速步的机理原则辨析（仅作理论框架说明，非冒充 Jhun 2025 原文数值）**：
   - 按照物理有机化学动力学同位素效应的一般原理：若某基元步骤中 C–H / C–D 键的**断裂或形成本身处于决速步（RDS）**，零点能（ZPE）差异（Wiki `deuteration-isotope`[^1] 亦指出氢换氘改变振动频率和零点能）将导致显著的**一级 KIE**（通常远大于 1）。
   - 反之，若反应遵循**“前置分子内环化／成键（如涉及碳中心由 $\text{sp}^2 \to \text{sp}^3$ 杂化转变或骨架形变）→ 后续快步氢原子转移（HAT）”**的分步路径，且**环化成键为决速步、HAT 发生在决速步之后**，则 C–H/C–D 断键不参与决速步过渡态，动力学测试中便**不会出现显著的一级 KIE**，而仅可能表现出接近 1（略大于 1 或略小于 1，如杂化重排导致的逆/弱次级效应）的微弱同位素效应。
   - **再次申明**：当前 Arm B 通道**仅记载了“分子内环化后发生氢原子转移”这一反应顺序及“器件倍率 ≠ 单步化学速率比”的原则**；关于 Jhun 2025 具体测得的是正向还是逆向二级 KIE、以及其精确数值范围，当前通道未记载该项。

### 2.2 与 1.7 倍至 7 倍以上氘代器件寿命增益文献的跨研究对账

当前 Wiki 收录了 **8 项代表性氘代对照研究**（含不同母核、氘代位点、发光/敏化角色与寿命终点），同论文内部配对比较如下：

| 文献（Wiki `slug` + 脚注 / `record_id`） | 体系与氘代位点／角色 | 对照架构与关键光物理变化 | 寿命终点与初始亮度口径 | 对照组 → 氘代组数值 | 同条件氘代寿命增益倍数 | 关键口径边界／警示 |
|---|---|---|---|---|---:|---|
| **`wang-2024-deuterated-dbf`**[^1][^2][^4]<br>`wiki:carbon8-dbf-d-1/-2/-3-life-lt80`、`wiki:carbon8-dbf-d-3-hybrid-lt80` | 二苯并呋喃–BN 骨架分步氘代终端（化合物 `1`→`2`→`3`） | 同寿命架构：`mCBP / 7.5 wt% 5TCzBN / 1 wt% 终端`；1 wt% PhCzBCz 膜 PLQY：`75.3%→77.0%→77.8%`；$k_{\text{RISC}}$：`0.98→1.18→0.88 × 10⁴ s⁻¹` | **LT80**，初始 **1,000 cd/m²**，**实测** | `1`: **3.4 h**（正文一处作 3.1 h）<br>`2`: **5.7 h**<br>`3`: **24.3 h** | `2/1`：**1.68×**<br>`3/1`：**7.15×** | **另报 97.1 h** 为 `SiCzCz(61%)/SiTrzCz2(30.5%)/7.5% 5TCzBN/1% 化合物 3` 且更换传输层，相对 24.3 h 又多 **4.00×**（若误比 3.4 h 会虚高至 28.56×），**绝不可算作氘代差值**！ |
| **`song-2026-anthracene-tsct`**[^5][^7][^8]<br>`wiki:song-anth-tsct-*-ttu-life-lt80`、`*-exemplar-lt80` | 蒽桥 U 形 `NBN`/`OBN` TSCT 荧光发射体（`U-` → `D-U-`） | 真空蒸镀 TTU 荧光 OLED：`BH02 / 3 wt% 发射体`（20 nm）；PLQY：`90.3→91.8%`、`89.4→93.6%`；$\tau_{\text{DF}}$ 变长（`5.4→6.0`、`4.3→5.4 μs`），$k_{\text{RISC}}$ **下降**（`1.62→0.77`、`1.87→1.24 × 10⁵ s⁻¹`） | **LT80**，初始 **1,000 cd/m²**，**实测** | `U-NBN-tCz`: **24.17 h** → `D-U-NBN-tCz`: **93.9 ± 10.0 h**（代表 92.00 h）<br>`U-OBN-tCz`: **44.52 h** → `D-U-OBN-tCz`: **147.0 ± 12.0 h**（代表 142.77 h） | NBN：**3.89×**（均值）/ 3.81×（代表）<br>OBN：**3.30×**（均值）/ 3.21×（代表） | TTU 荧光器件（非敏化蓝绿/深蓝 MR），另有独立 TADF 器件（`Table S10` 缺失未入库，不可与 TTU 寿命合并）。 |
| **`huang-2023-perdeuteration-preprint`**[^3]–[^7]<br>`wiki:huang-d-device-*-lt80`（v1 预印本；正式版 *Nat. Photon.* 2024 `10.1038/s41566-024-01379-1`） | 供受型 `5CzBN`/`5tCzBN` 全氘代（`D-5CzBN`/`D-5tCzBN`），先直接发射、后作敏化剂 | 直接器件：`SiCzCz:SiTrzCz2:发射体 = 53:27:20 wt%`（24 nm）；10⁻⁵ M N₂ 甲苯 PLQY：`75→88%`、`87→96%`；EQE_max：`25.8→29.0%`、`26.0→29.2%`；EQE_1000：`22.4→25.2%`、`22.7→25.7%` | **LT80**，初始 **1,000 cd/m²**，恒流**实测** | `5CzBN`: **74 h** → `D-5CzBN`: **210 h**<br>`5tCzBN`: **390 h** → `D-5tCzBN`: **949 h**<br>（另：`TSF-A` 398 h，`TSF-B` 1,365 h，`BD-02` 505 h） | `5CzBN`：**2.84×**<br>`5tCzBN`：**2.43×** | **预印本 v1 口径**；`TSF-A/B`（含 1 wt% `ν-DABNA`）在 Table 2 **无未氘代 TSF 对照行**，不可将其相对直接器件的增寿归为纯粹氘代效应；EL 峰 Table 2 作 468 nm、正文 p.8 作 469 nm。 |
| **`lee-2025-dipt-deuterated-sensitizers`**[^4]；`ir-carbene-dipt-blue-sensitizer-tradeoff`[^2] | 双核 Pt(II) 敏化剂 `Di-Pt-CH3` → `Di-Pt-CD3`（对照 `Ir(cb)₃`） | **直接磷光器件**（绝对小时数：**当前通道未记载该项**）；另敏化 `ν-DABNA`（`A3`/`C3`）使 1,000 cd/m² 相对滚降由 17.6% 降至 9.8%（峰值 26.6% vs 25.4%） | 初始 **1,000 cd/m²**（**具体 LT 终点在 Wiki 正文未明示，当前通道未记载该项**） | 仅记载相对倍数 | 相对 `Di-Pt-CH3`：**~2.6×**（纯氘代轴）<br>相对 `Ir(cb)₃`：**~4.7×**（**含换金属+氘代双轴**） | 严禁把 4.7× 当作纯氘代收益；该体系为双核铂磷光敏化剂，不可推广到无金属 MR 直接器件。 |
| **`jung-2023-deuterated-sensitizer`**[^1][^3]<br>`wiki:jung-yellow-*-lt90`、`wiki:jung-blue-*-lt50`、`xlsx:实验性质:27029–27066` | `DPA-BO` 供体／受体／全氘代（`d-DPA-BO` / `DPA-d-BO` / `d-DPA-d-BO`） | ①直接：`3 wt% in BH`<br>②黄光敏化 `BN3`：`mCBP / 15% 敏化剂 / 10% BN3`<br>③蓝光敏化 `t-Bu-v-DABNA`：`mCBP / 15% 敏化剂 / 1% 终端` | 全部为**投影口径**：<br>① LT50/LT90 @ 1,000 cd/m²<br>② LT90 @ 1,000 cd/m²<br>③ LT50（**亮度标注冲突：100 vs 1,000 cd/m²**） | ① LT50：`102.2 → 159.1 / 151.7 / 208.6 h`<br>① LT90：`3.1 → 3.8 / 4.6 / 10.6 h`<br>② LT90：`12.3 → 15.4 / 19.1 / 23.4 h`<br>③ LT50：`19.7 → 27.3 h` | ① LT50：1.56× / 1.48× / **2.04×**<br>① LT90：1.23× / 1.48× / **3.42×**<br>② LT90：1.25× / 1.55× / **1.90×**<br>③ LT50：**1.39×** | 同一组 `DPA-BO` 器件在 **LT50（2.04×）与 LT90（3.42×）** 下倍数差异显著；且蓝光正文与 Fig. 6/Table 3 表注在 `100` 与 `1,000 cd/m²` 标注上存在矛盾，**严禁未经核查并入 1,000 cd/m² 基准表**。 |
| **`quan-pab-deuteration`**[^1]–[^3]<br>`wiki:quan-pab-deuteration-1/-3/-4/-6`、`xlsx:实验性质:27016/27017` | 深蓝 `PAB` → `PAB-d` | 3 wt% PPF 膜：PLQY `87%→95%`，$\tau_{\text{DF}}$ `35.0→31.1 μs`；老化器件：`1 wt% in SiTrzCz2`（25 nm EML）；1,000 cd/m² EL 455 nm／29 nm | **LT50**，初始 **1,000 cd/m²**，**实测**（另 100 cd/m² 为外推：`PAB-d` 574 h） | `PAB`: **5.8 h** → `PAB-d`: **10.2 h** | **1.76×** | 与 `ω′-DABNA` 的 1.71× 数值接近，但终点不同（**LT50 vs LT80**）；且效率收益主要来自换用 TSF（+9.4/+9.0 pp），而非氘代（仅 +0.9/+0.5 pp），PPF 与老化主体浓度亦不同。 |
| **`quan-2025-deuterated-odabna`**[^1][^3]<br>`wiki:quan-h/-d-lt80`、`-psf-lt80`、`-psf-project-lt80` | 三硼纯绿 `ω′-DABNA` → 部分氘代 `ω′-DABNA-D` | ①二元：`DMIC-TRZ / 0.5 wt% 发射体`（1,000 cd/m² EQE：`26.1%→30.7%`）<br>②三元：加 `Ir(ppy)₃` 磷光敏化 | **LT80**：<br>①初始 **1,000 cd/m²** **实测**<br>②初始 **5,000 cd/m²** **实测**（另按 $n=1.7$ 外推至 1,000 cd/m²） | ① `188 h → 321 h`<br>②实测：`236 h → 394 h`<br>②外推：`3,641 h → 6,078 h` | ① **1.71×**<br>②实测 **1.67×**<br>②外推 **1.67×** | 二元与磷光敏化两组起始亮度差 5 倍；**3,641／6,078 h 均为 $n=1.7$ 模型外推值**，不可当作实测值直接横比。 |
| **`xue-2026-dbfsi`**[^1][^3]<br>`wiki:xue-dbfsi-*-lt80(-projected)` | 四苯基硅间位双硼绿光 `p-DBFSi`、`m-DBFSi` → 局部氘代 `m-DBFSi-d` | ①二元：`DMIC-TRZ`（`m-` 峰值 EQE `40.1→41.9%`，1,000 cd/m² `24.6→26.3%`）<br>②三元：`发射体/Ir(ppy)₃/DMIC-TRZ = 2:10:88` | ①**LT50** @ **1,000 cd/m²**（实测）<br>②**LT80** @ **5,000 cd/m²**（实测；换算 1,000 cd/m²） | ① `p-`: 299 h / `m-`: **371 h** / `m-d`: **450 h**<br>②实测：`p-`: 85 h / `m-`: **120 h** / `m-d`: **149 h**<br>②换算：`1,421 / 2,006 / 2,491 h` | 纯氘代 `m-d/m-`：<br>① **1.21×**<br>② **1.24×** | 若误将 `m-DBFSi-d` 与对位异构体 `p-DBFSi` 对比，会混入连接位点效应而高估为 `1.51×`（二元）／`1.75×`（三元）。 |
| 补充参照：`bnpczphd-2026-deuterated-donor`[^1]；`chen-2025-azepine-blue`[^2][^5]（`wiki:chen-2025-azepine-blue-1`） | 给体靶向氘代 `BN-pCzPhD`；氮杂七元环 `tCzPAzBN-d10` | `BN-pCzPh/D` 固定 6 wt% 直接绿光（峰值 `33.6%→37.6%`，但 `BN-pCzPhD` 在 1,000 cd/m² 仍跌至 `14.7%`）；`tCzPAzBN-d10` 为专门寿命堆栈 | `BN-pCzPhD` 寿命：**当前通道未记载该项**<br>`tCzPAzBN-d10`：**LT50** @ **1,000 cd/m²** = **86 h** | `tCzPAzBN-d10` 未氘代同寿命堆栈对照：**当前通道未记载该项** | 不可计算纯氘代倍数 | 严禁将 `tCzPAzBN` 的 mCPCN 效率器件（直接 35.2%、敏化 40.1%）与 `tCzPAzBN-d10` 专门寿命堆栈（86 h）拼成同一台样品（`targeted-donor-azepine-deuteration`[^2][^5]）。 |

**这些 1.21×–7.15×（乃至跨架构误算的更高倍数）是否与“未出现显著一级 KIE”的结论矛盾？——不必然矛盾，核心原因有四**：
1. **物理口径根本不同**：`deuteration-isotope`[^4][^5] 明确指出，**器件整机寿命倍率耦合了多重物理化学过程，绝不能直接等同于某一步基元化学反应的动力学速率比 $k_{\text{H}}/k_{\text{D}}$**。
2. **光物理与电流负荷的间接杠杆效应**：氘代常同步提升 PLQY 和器件工作亮度 EQE（如 `huang-2023-perdeuteration-preprint` 中 `5CzBN` 的 PLQY 由 75% 升至 88%、1,000 cd/m² EQE 由 22.4% 升至 25.2%；`wang-2024-deuterated-dbf` 化合物 `1→3` 寿命器件 1,000 cd/m² EQE 由 14.1% 升至 19.9%；`quan-2025-deuterated-odabna` 二元器件由 26.1% 升至 30.7%）。在**恒定初始亮度（1,000 cd/m²）**老化下，EQE 提高意味着驱动电流密度 $J$ 与极化子/三重态密度下降，在非线性老化律下仅凭电流负荷降低即可放大寿命倍数。相反，在 `bnpczphd-2026-deuterated-donor` 中单纯抑制 C–H 高频振动虽把峰值 EQE 从 33.6% 抬到 37.6%，1,000 cd/m² 仍跌至 14.7%，说明它不能替代快自旋回收或敏化消除高电流湮灭。
3. **分子骨架、氘代位置／比例与主导降解通道不同**：`deuteration-lifetime-location` 明确指出，**各论文的 7.15×、1.71×、1.76× 仅反映各自论文内部的同条件差值，不能跨骨架给氘代位置排普适优先级**。例如 `wang-2024-deuterated-dbf` 是二苯并呋喃–BN 分步氘代、`huang-2023-perdeuteration-preprint` 是供受型 `5CzBN`/`5tCzBN` 全氘代、`song-2026-anthracene-tsct` 是蒽桥 TSCT 体系、`lee-2025-dipt-deuterated-sensitizers` 是双核 Pt(II) 敏化剂——它们的主导降解通道、反应决速步与极化子分布未必与 Jhun 2025 的 1,4-氮硼杂芳环自由基阳离子模型一致。
4. **可能混杂非氘代变量或未分离的主体／批次效应**：例如将 `wang-2024-deuterated-dbf` 的 97.1 h（换主体与传输层）或 `lee-2025-dipt-deuterated-sensitizers` 的 4.7×（换金属敏化剂）或 `xue-2026-dbfsi` 相对 `p-DBFSi` 的 1.51×/1.75×（含异构化）归入“氘代增益”，都会人为制造表观矛盾。

### 2.3 跨论文整合氘代寿命增益倍数时必须严格剥离的混杂因素

结合 Wiki 各专题（`deuteration-lifetime-location`、`lifetime-extrapolation`、`oled-stability`、`blue-charge-lifetime-review`、`targeted-donor-azepine-deuteration`），跨文献整合前必须逐项剥离以下 **4 类核心混杂口径**（另附版本与统计口径核查）：

1. **器件架构、主体、传输层、掺量与微腔变更**
   - **主体与传输层变更**：`wang-2024-deuterated-dbf` 化合物 `3` 在 `mCBP` 架构下 LT80 为 **24.3 h**，更换为混合主体 `SiCzCz(61%)/SiTrzCz2(30.5%)` 与不同传输层后跃升至 **97.1 h**（**4.00×**，纯粹是架构变更而非氘代效果）；`tang-2024-bn-ge-oled` 预印本 Table 3 仅把中心原子由 `BN-C` 换为 `BN-Ge`（初始 1,000 cd/m²），LT50 即由 1.7 h 升至 **5.4 h**（**3.18×**）；`zhang-2026-bni2s` 在 `DMIC-TRZ/2% 发射体/5% Ir(ppy)₃` 中仅引入多芳基硅位阻（`BN-IP` → `BN-I2S`），初始 5,000 cd/m² LT80 即由 322 h 升至 **723 h**（**2.25×**）。
   - **金属敏化剂替换与敏化剂掺量**：`lee-2025-dipt-deuterated-sensitizers` 中 `Di-Pt-CD3` 相对 `Ir(cb)₃` 的 **4.7×** 混杂了金属配合物替换，必须与相对 `Di-Pt-CH3` 的 **2.6×**（纯氘代）剥离。`hwang-preprint-bd02-dose`（见 `ir-carbene-dipt-blue-sensitizer-tradeoff`[^4][^8]）亦显示 `BD-02` 从 5→10→15→20 wt% 扫描时，最长 LT80 均在 10 wt%（87.1／127.7 h），升至 20 wt% 反降至 71.1／89.4 h。
   - **底发射 vs 顶发射微腔与效率／寿命双堆栈**：`liu-2026-bn-tpl-ph`（引自 `oled-stability` 与 `sensitizer-aging-dose`[^3]）同一三元发光层在初始 5,000 cd/m² 下，底发射 LT80 为 **240 h**、顶发射微腔达 **409 h**（**1.70×**），仅靠微腔光学增益即可改变等亮度寿命负荷；`chen-2025-azepine-blue` 中 `tCzPAzBN-d10` 的 **86 h** LT50 与未氘代 40.1% EQE 器件属于不同堆栈。

2. **初始亮度 $L_0$ 与驱动电流密度 $J$ 差异**
   - 同一论文不同系列常使用不同起测亮度：`quan-2025-deuterated-odabna` 二元器件从 **1,000 cd/m²** 起测（188 vs 321 h），磷光敏化器件从 **5,000 cd/m²** 起测（236 vs 394 h）；`xue-2026-dbfsi` 二元器件为 **1,000 cd/m²**（LT50：371 vs 450 h），三元器件为 **5,000 cd/m²**（LT80：120 vs 149 h）。
   - `tanaka-1dpcz-polarization` 使用 **750 cd/m²**（LT95 = 42 h），`oled-stability` 中的 `cz-o-bn`/`dmac-o-bn` 使用 **500 cd/m²**（LT50 约 27/21 h），`mamada-dabna-az-manuscript`（见 `targeted-donor-azepine-deuteration`[^6]）在 1,000 cd/m² 测光谱而在 **100 cd/m²** 测寿命。
   - **亮度标注冲突警示**：`jung-2023-deuterated-sensitizer`[^3] 的蓝光 `t-Bu-v-DABNA` 器件（19.7 vs 27.3 h），正文与 Fig. 6／Table 3 表注出现 **100 与 1,000 cd/m²** 的不一致标注，跨库整合时必须单列存疑。
   - **等亮度 vs 等电流区分**：如 `sensitizer-aging-dose` 指出，即使亮度匹配（如顶/底发射），电流密度与光学增益仍可能不同，必须同步记录电流密度 $J$ 与温度，并区分固定 10 mA/cm² 恒流测试（如 `liang-2025-carbazole-ct-preprint` 固定 10 mA/cm² 测 LT90）与固定 $L_0$ 恒流测试。

3. **寿命衰减终点（LT95 / LT90 / LT80 / LT70 / LT50 / LT97 / LT99）与单位**
   - `blue-charge-lifetime-review`[^1]（表 4 警示）列出同在 1,000 cd/m² 标称亮度下的三条记录：`p4TCzPhBN + t-DABNA` 为 **LT80 = 60 h**、`HDT-1 + ν-DABNA` **双叠层**为 **LT95 = 18 h**、`PCz-Trz + ν-DABNA` 为 **LT50 = 113 h**——衰减终点与单/双叠层均不同，**绝对无法直接排名**。
   - 更关键的是，**即便在同一对氘代分子上，改变寿命终点也会改变“增益倍数”本身**！最典型的反例是 `jung-2023-deuterated-sensitizer`（`xlsx:实验性质:27029–27066`）中 `DPA-BO` → `d-DPA-d-BO`：投影 LT50 增益为 **2.04×**（102.2→208.6 h），而早期衰减终点 LT90 增益却达 **3.42×**（3.1→10.6 h），说明衰减曲线形状本身随氘代发生变化。
   - 另须严格核查时间单位（**min vs h**）：如 `jun-2026-vdabna-host-degradation`（77.7／31.5 **min**）与 `tankeleviciute-2026-dtczb-stability`（20–30／300–450 **min**）切忌误抄为小时；近红外体系还有按初始**辐亮度**而非光度亮度定义的 LT97/LT90（`oled-stability` 提及 `hua-2024-pxz-r-bn`）。

4. **亮度加速外推口径、实测 vs 投影／延长曲线、加速指数 $n$ 与版本／统计口径**
   - **实测与外推混用风险**：`lifetime-extrapolation`[^1] 以 `zhang-2022-pcx` 为例说明，按 $L_1 / L_2$ 幂律 $T_2 = T_1 (L_1 / L_2)^n$（$n=1.7$），将 `1,000 cd/m²` 实测 LT95 = **15 h** 外推至 `100 cd/m²` 即放大 $10^{1.7} \approx 50.12$ 倍，得约 **752 h**（文中报 ~750 h）。同样地：
     - `quan-2025-deuterated-odabna` 用 **$n = 1.7$** 将 5,000 cd/m² 实测 236／394 h 外推至 1,000 cd/m² 的 **3,641／6,078 h**（放大 $5^{1.7} \approx 15.43$ 倍）；
     - `xue-2026-dbfsi` 用约 **$n = 1.75$**（$5^{1.75} \approx 16.72$；`149 × 16.719 = 2,491 h`）将 5,000 cd/m² 实测 85／120／149 h 换算至 1,000 cd/m² 的 **1,421／2,006／2,491 h**；
     - `zhang-2026-bni2s` 用 **$n = 1.75$** 将 5,000 cd/m² 实测 723 h 外推至 1,000 cd/m² 的 **12,087 h**；
     - `fu-2025-diqao-triplet-intermediate`（见 `oled-stability`）先由初始 5,000 cd/m² 曲线虚线延长至 **177.5 h**，再按 **$n = 1.8$** 换算至 100 cd/m² 的 **202,929 h**！
     虽然**同一文献对配对组使用相同 $n$ 时会保留相对比值**（如 `quan-2025` 实测与外推比值均为 1.67×、`xue-2026` 均为 1.24×），但**若跨论文误拿 A 文的外推值除以 B 文的实测值，或混用 $n = 1.7$、$1.75$、$1.8$，倍数将失真一个数量级以上**。
   - **统计值 vs 代表器件、预印本 vs 正式版、表文冲突**：需保留如 `song-2026-anthracene-tsct` 的重复均值（`93.9 ± 10.0` / `147.0 ± 12.0 h`）与单台代表器件（`92.00` / `142.77 h`）之别；`wang-2024-deuterated-dbf` 正文 `3.1 h` 与 Table 3 `3.4 h` 的差异；以及预印本（如 `huang-2023-perdeuteration-preprint` v1、`jhun-2025-degradation` v1）与正式版合并去重（同一研究只计一次）。

---

## 三、当前通道（Arm B）缺失明细汇总与可检验实验协议

### 3.1 当前通道未记载的底层细分参数清单
经全面核查 Wiki 词条及 `desk8.sqlite3`（`page`、`chunk`、`record`、`link`、`mention`、`edge`），下列来自问题追问的底层细分参数在当前 Arm B 通道中**明确缺失（标注“当前通道未记载该项”）**：
1. `jhun-2025-degradation` 中具体配对蓝光 MR-TADF 发射体系列代号、实测 $\tau_{\text{DF}}$、$k_{\text{RISC}}$、效率滚降与 LT95 数值表；
2. `jhun-2025-degradation` 与 `polaron-2024-sensitizer-aging` 的单色光光解实验条件与光解量子产率数值；
3. `jhun-2025-degradation` 中可定量预测器件 LT95 排序的具体电化学实验指标名称、数值、自由基阳离子氧化电解衰减曲线/半衰期及循环伏安电位（`E_ox`）；
4. `jhun-2025-degradation` 提出之分子内环化与氢原子转移降解路径的具体副产物化学结构、质谱/液相色谱证据，以及副产物对载流子传输影响的定量参数；
5. `jhun-2025-degradation` 中模型发射体氘代后在定量电化学降解与器件老化中的精确 KIE 幅度（$k_{\text{H}}/k_{\text{D}}$）数值、以及原文明确判定其为“二级/非显著一级 KIE”的过渡态细节与键能/频率计算；
6. `lee-2025-dipt-deuterated-sensitizers` 的绝对寿命数值（仅记载 2.6×／4.7× 倍数）与具体 LT 衰减终点；`chen-2025-azepine-blue` 中 `tCzPAzBN-d10` 同寿命堆栈的未氘代对照值；`bnpczphd-2026-deuterated-donor` 的器件工作寿命值。

### 3.2 跨文献整合建议的可检验实验方案（据 `deuteration-lifetime-location` 与 `sensitizer-aging-dose`）
- **定位主导化学路径与位点效应**：在同一母体骨架上制备**不同位置、相近氘代比例**的样品，使用同批次发光层与完整器件同时测 **LT80**（完整记录初始亮度、电流密度 $J$、工作亮度 EQE 与电压漂移），并在**寿命器件的同一主体与浓度**下复测 PLQY 与瞬态动力学，避免出现薄膜与器件主体错配（如 `quan-pab-deuteration` 中 3 wt% PPF vs 1 wt% SiTrzCz2）。
- **分离电流负荷与化学降解**：并行开展**等初始亮度**与**等电流密度（同温）**双轨老化，将 EL 衰减分别对累计电荷面密度 $\int J\,\mathrm{d}t$ 与累计出射光子数重绘；同步测光解稳定性、氧化电解产物及老化前后质谱（并配合单载流子器件低频阻抗与负/正离子质谱排查界面与主体退化，如 `jun-2026-vdabna-host-degradation`）。若最增寿的氘代位点同步显著抑制预先指定的降解产物且在独立批次复现，方可确立其化学限寿归因。

---

**主要核查出处（Arm B Wiki `slug` + 脚注 / `desk8.sqlite3` `record_id`）**：
`jhun-2025-degradation`[^1]–[^3]；`polaron-2024-sensitizer-aging`[^1]–[^3]；`polaron-bond-polarization-degradation`[^1]–[^7]；`dcz-anion-ebl`[^1]–[^2]；`kiriyama-mestrz2-degradation`[^1]–[^2]；`zhang-2023-bnpa-dynamic-stability`[^1]–[^3]；`tanaka-1dpcz-polarization`[^1]–[^4]；`si-2026-photodegradation`[^1]–[^3]；`dtbuczb-dmap-rebinding`[^1]–[^4]；`jun-2026-vdabna-host-degradation`[^1]–[^11]；`mamada-blue-tadf-durability`[^1]–[^3]（`wiki:mamada-blue-tadf-durability-1/-3/-5/-7`）；`tankeleviciute-2026-dtczb-stability`[^1]–[^5]；`sensitizer-aging-dose`[^1]–[^3]；`eqe-ranking-lifetime`[^8]–[^13]；`deuteration-isotope`[^1]–[^5]；`deuteration-lifetime-location`[^1]–[^5]；`targeted-donor-azepine-deuteration`[^1]–[^7]；`lifetime-extrapolation`[^1]；`blue-charge-lifetime-review`[^1]–[^2]；`oled-stability`；`wang-2024-deuterated-dbf`[^1]–[^4]（`wiki:carbon8-dbf-d-*-life-lt80`、`*-hybrid-lt80`、`*-film-plqy/-risc`）；`huang-2023-perdeuteration-preprint`[^1]–[^7]（`wiki:huang-d-device-*-lt80/-q1000`、`wiki:huang-d-*-qy/-risc`）；`quan-2025-deuterated-odabna`[^1]–[^3]（`wiki:quan-h/-d-lt80`、`*-psf-lt80`、`*-psf-project-lt80`）；`quan-pab-deuteration`[^1]–[^4]（`wiki:quan-pab-deuteration-1/-3/-4/-6`、`xlsx:实验性质:27016/27017`）；`jung-2023-deuterated-sensitizer`[^1]–[^3]（`wiki:jung-yellow-*-lt90`、`wiki:jung-blue-*-lt50`、`xlsx:实验性质:27029/27030/27041/27042/27053/27054/27065/27066/27073/27080/27087/27094`）；`xue-2026-dbfsi`[^1]–[^4]（`wiki:xue-dbfsi-*-lt80(-projected)`）；`lee-2025-dipt-deuterated-sensitizers`[^1]–[^4]；`ir-carbene-dipt-blue-sensitizer-tradeoff`[^2][^4][^8]；`song-2026-anthracene-tsct`[^1]–[^9]（`wiki:song-anth-tsct-*-ttu-life-lt80`、`*-exemplar-lt80`、`*-film-r`）；`bnpczphd-2026-deuterated-donor`[^1]–[^2]；`chen-2025-azepine-blue`（`wiki:chen-2025-azepine-blue-1`）；`zhang-2026-bni2s`[^1][^3][^4]（`wiki:zhang-bni2s-ip/-i2s-lt80`、`*-i2s-lt80-projected`）；`liu-2026-bn-tpl-ph`[^4]；`tang-2024-bn-ge-oled`[^1]–[^3]。