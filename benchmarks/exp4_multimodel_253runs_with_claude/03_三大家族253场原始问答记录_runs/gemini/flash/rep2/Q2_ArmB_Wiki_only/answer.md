以下严格依据当前实验通道（Arm B：MR-TADF Wiki 词条及 `desk8.sqlite3` 结构化检索台）中已核查收录的文献证据，分小节系统回答两个核心问题；对于当前通道未收录的底层细分数值与具体反应常数，均如实标注“当前通道未记载该项”。

---

### 一、激子动力学／光解稳定性与器件实测寿命的脱钩及主导降解路径

#### 1. 延迟寿命 $\tau_{\mathrm{DF}}$、$k_{\mathrm{RISC}}$、效率滚降与光解量子产率能否预测器件实测寿命排序？
**结论：不能。** 在同架构器件老化与对照研究中，敏化/直接发光体的激发态延迟动力学（$\tau_{\mathrm{DF}}$、$k_{\mathrm{RISC}}$）、高亮度效率滚降幅度以及中性激发态光稳定性（光解行为）均与器件实测工作寿命（如 LT95/LT80/LT50）排序发生显著脱钩，主要可核查证据如下：

1. **快能量转移／短激子驻留时间反获更短器件寿命（敏化剂极化子老化对照）**：
   - 在 **TBRb** 终端敏化 OLED 对照中（`polaron-2024-sensitizer-aging`[^1][^3]；`polaron-bond-polarization-degradation`[^1][^6]），作者将溶液光解（photolysis）、整体电解（bulk electrolysis）、液相色谱产物分析与器件老化并列比较，发现部分能量转移更快（激发态停留时间更短）的 MR-TADF 敏化剂，其 OLED 寿命反而短于给受体型（D-A）敏化剂。这证明仅靠中性三重态驻留时间或光解稳定性无法决定器件寿命排序。
   - *边界说明*：当前通道未记载该研究（`polaron-2024-sensitizer-aging`，`desk8.sqlite3` 中对应 `record` 数为 0）中各敏化剂具体分子代号、光解量子产率数值及具体寿命小时数。
2. **固定蓝光终端下效率／滚降与实测 LT50 的脱钩**：
   - 在以 **2 wt% $\nu$-DABNA** 为固定终端的蓝光敏化系列中，于相同初始亮度 **$L_0 = 1,000\ \mathrm{cd/m^2}$** 恒流测得（`sensitizer-aging-dose`[^1]）：
     - 无敏化组：峰值 EQE **24.6%**，$1,000\ \mathrm{cd/m^2}$ EQE **20.5%**，实测 **LT50 = 68.4 h**（相对值 1.00）；
     - **3tBuCz-2PhBN** 敏化：峰值 EQE 略升至 **25.0%**，$1,000\ \mathrm{cd/m^2}$ EQE 降至 **18.7%**，实测 **LT50 = 41.8 h**（相对值 **0.61**，寿命不升反降）；
     - **3PhCz-2PhBN** 敏化：峰值/$1,000\ \mathrm{cd/m^2}$ EQE 为 **28.5% / 24.7%**，实测 **LT50 = 105.0 h**（**1.54 倍**）；
     - **3ThCz-2PhBN** 敏化：峰值/$1,000\ \mathrm{cd/m^2}$ EQE 为 **31.0% / 25.6%**，实测 **LT50 = 175.4 h**（**2.56 倍**）。
   - 在 `eqe-ranking-lifetime`[^5] 引述的对照中（`liang-thqbn-thesis`），器件 5 与器件 6 在 $1,000\ \mathrm{cd/m^2}$ 下分别保持峰值的 **98.5%**（4.49/4.56）与 **97.9%**（5.16/5.27），但同亮度起测的 **LT90** 却分别为 **0.3 h** 与 **101 h**，说明低效率滚降（高保持率）不能预测寿命排序。
3. **同一客体在不同主体中的 $\tau_{\mathrm{DF}}$ / $k_{\mathrm{RISC}}$ 与 LT50 反向变化**：
   - 将 **2 wt% $\nu$-DABNA** 分别掺入 **MADN** 与 **mCBP**（`jun-2026-vdabna-host-degradation`[^1]–[^3]；`wiki:jun-2026-vdabna-host-degradation-madn-film-*`、`mcbp-film-*`）：
     - 薄膜光物理：mCBP 膜 PL 峰 **471 nm**、**PLQY = 85%**、瞬时/延迟寿命 **6.67 ns / 3.72 $\mu$s**、**$k_{\mathrm{RISC}} = 3.81 \times 10^5\ \mathrm{s^{-1}}$**；MADN 膜 PL 峰 **469 nm**、**PLQY = 75%**、瞬时寿命 **2.57 ns**（单指数衰减，未分辨出延迟组分，三线态转移至低 $T_1$ 的 MADN）。
     - 器件老化：mCBP 器件峰值 EQE（**13.65%**）显著高于 MADN（**5.33%**），但于 **$1,000\ \mathrm{cd/m^2}$ 实测起始**的恒流 **LT50** 却呈相反排序：MADN 器件为 **77.7 min**（$1,000\ \mathrm{cd/m^2}$ 下 EQE 保持 **5.30%**），而 mCBP 器件仅为 **31.5 min**（$1,000\ \mathrm{cd/m^2}$ 下 EQE 跌至 **3.70%**）。

#### 2. 决定器件寿命排序的带电活性物种、反应路径、传输影响与定量电化学指标
1. **主导带电活性物种与分子内化学反应路径**：
   - **自由基阳离子（极化子）路径**：在针对多种带 **1,4-氮硼杂芳环（1,4-azaborine）** 的 MR-TADF 发射体的机理与器件对比中（`jhun-2025-degradation`[^1][^3]；`deuteration-isotope`[^4]），Jhun 等将器件寿命差别归因于**自由基阳离子（radical cation）在氧化电解过程中的化学稳定性**，并结合降解产物分析与氘代对照，提出**氧化生成自由基阳离子 $\rightarrow$ 分子内环化（intramolecular cyclization）$\rightarrow$ 氢原子转移（hydrogen atom transfer, HAT）**的主导化学降解路径。
   - **敏化剂自由基阳离子极化子**：在 `polaron-2024-sensitizer-aging`[^1][^3] 中，空穴俘获后形成的不稳定敏化剂自由基阳离子被证实是限制 TBRb 敏化器件寿命的关键物种。
   - **相邻功能层的带电弱键与双极化子–激子协同（跨层补充对照）**：
     - 电子阻挡层（EBL）自由基阴离子最弱 **C–N 键解离能（BDE）** 计算排序为：**DCZ-2（1.893 eV） > DCZ-1（1.861 eV） > SiCzCz（1.627 eV）**，用于对照深蓝器件的稳定性排序（`dcz-anion-ebl`[^2]；`polaron-bond-polarization-degradation`[^2]）。
     - 在空穴阻挡层（HBL）与电子传输层（ETL）对照中，**MesTRZ2** 在电子单载流子电流与光激发协同作用下，置于紧邻发光层的 HBL 时寿命敏感度远高于 ETL，候选机制为两个孤立三嗪受体上形成双极化子并到达高能态（`kiriyama-mestrz2-degradation`[^2]；`polaron-bond-polarization-degradation`[^3]）。
     - 发光层薄膜自发极化调控：在 **25 wt% HDT-1 + 0.5 wt% $\nu$-DABNA** 敏化器件中，将主体从 **mCBP** 换为 **1DPCz** 后，虽然 HDT-1 薄膜 PLQY 从 **95%** 略降至 **90%**，但减轻了界面自发极化引起的电荷积累与激子–极化子猝灭，使 **$750\ \mathrm{cd/m^2}$ 实测 LT95 达到 42 h**（约为 mCBP 对照的 **2 倍**）（`tanaka-1dpcz-polarization`[^1][^3][^4]；`polaron-bond-polarization-degradation`[^4][^7]）。
2. **副产物对载流子传输的影响、可定量预测寿命排序的电化学指标及具体配对分子实测数值（Arm B 覆盖边界声明）**：
   - 经逐一核查 `jhun-2025-degradation` 词条、相关主题词条及 `desk8.sqlite3`（该文献在 `record` 表中记录数为 0），**当前通道未记载以下底层细分参数**：
     - Jhun 等（2025）所测试的**具体配对蓝光 1,4-氮硼杂芳环分子系列代号**及其**具体的 $\tau_{\mathrm{DF}}$、$k_{\mathrm{RISC}}$、溶液单色光光解量子产率数值和实测 LT95 数值**；
     - 能够定量预测器件寿命排序的**具体电化学实验指标定义（如循环伏安/计时电流/整体电解残留率或峰电流衰减参数）及其与 LT95 的定量相关性数值**；
     - 该分子内环化/HAT 降解副产物导致的具体载流子迁移率、陷阱态密度或驱动电压漂移定量表征细节（仅在 `polaron-bond-polarization-degradation` 与 `jun-2026-vdabna-host-degradation` 中一般性指出需联合驱动电压漂移、阻抗谱与单载流子器件碎片质谱加以佐证）。

---

### 二、同位素效应级别与跨文献氘代寿命增益的对账

#### 1. 带电物种主导降解机理下模型发射体氘代的 KIE 幅度、级别与决速步机制
1. **已核查记载**：
   - `jhun-2025-degradation`[^1][^3]、`deuteration-isotope`[^4][^5] 与 `deuteration-lifetime-location`[^3] 明确记载：Jhun 等对模型蓝光 MR-TADF 发射体进行了**氘代对照实验**，利用同位素效应为所提出的“自由基阳离子氧化 $\rightarrow$ 分子内环化 $\rightarrow$ 氢原子转移”反应路径提供了佐证；同时，`deuteration-isotope` 提示“器件寿命的倍率包含多个过程，不能直接当作某一步化学反应的速率比”。
2. **当前通道未记载的细分参数**：
   - 经核查 `jhun-2025-degradation` 词条及 `desk8.sqlite3` 全库，`jhun-2025-degradation` 中**模型发射体氘代后在定量电化学降解测试与器件老化中的具体 KIE 比值幅度、明确标定的一级或二级同位素效应级别，以及决速步究竟对应环化重键形成（C–C/C–N 成键）还是 C–H/C–D 断键的成键/断键动力学解析**，**当前通道未记载该项**，依实验规范不作猜测性补全。

#### 2. 与其他分步位点、母核全氘代及外围给体定点氘代 1.7×–7× 以上寿命增益是否矛盾？
**结论：并不矛盾。** 跨文献报道的约 **1.2 倍至 7.15 倍** 器件寿命增益并不能直接等同于单一化学反应步骤的一级动力学同位素效应（`deuteration-isotope`[^4][^5]；`deuteration-lifetime-location`[^1]–[^5]）：
1. **主导限寿机制存在体系差异**：不同骨架、不同氘代位点与不同器件组合中，氘代既可能通过抑制特定薄弱键断裂/自由基离子反应（如分子骨架关键位点）发挥作用，也可能通过降低 C–D 高频伸缩振动频率与零点能、抑制非辐射内转换（提高 PLQY 与 $k_{\mathrm{RISC}}$，减轻热/激子负荷）发挥作用，且二者常与器件层级的载流子平衡、电流密度变化和主体退化交织（`deuteration-isotope`[^1][^4]；`deuteration-lifetime-location`[^3][^5]）。
2. **当前 Arm B 收录的跨文献氘代寿命对照完整台账**（严格区分同架构对比、直接 vs 敏化、实测 vs 外推及寿命终点）：

| 研究体系与氘代类型 | 对比化合物 | 器件架构与测量口径（初始亮度 $L_0$ / 实测 vs 外推） | 寿命终点与数值 | 同条件下氘代增益倍数 | Arm B 可核查出处 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **分步位点氘代**<br>（二苯并呋喃–BN 骨架） | 化合物 **1** $\rightarrow$ **2** $\rightarrow$ **3** | 同架构：mCBP / 7.5 wt% 5TCzBN / 1 wt% 终端；**$L_0 = 1,000\ \mathrm{cd/m^2}$ 恒流实测** | **LT80**：**3.4**（正文一处作 3.1）$\rightarrow$ **5.7** $\rightarrow$ **24.3 h** | 3 对 1 约 **7.15 倍** | `wang-2024-deuterated-dbf`[^2][^4]；`deuteration-lifetime-location`[^1]；`wiki:carbon8-dbf-d-1/2/3-life-lt80` |
| *（同文跨架构对照，不可混入上述增益）* | 化合物 **3** | 变更架构：SiCzCz(61 wt%)/SiTrzCz2(30.5 wt%)/7.5 wt% 5TCzBN/1 wt% 终端 + 不同传输层；$L_0 = 1,000\ \mathrm{cd/m^2}$ | **LT80**：**97.1 h** | （含主体与传输层变更，非纯氘代差值） | `wang-2024-deuterated-dbf`[^2][^4]；`deuteration-lifetime-location`[^1]；`wiki:carbon8-dbf-d-3-hybrid-lt80` |
| **部分氘代三硼 MR 终端**<br>（纯绿光） | **$\omega'$-DABNA** vs **$\omega'$-DABNA-D** | 二元器件：DMIC-TRZ / 0.5 wt% 发射体；**$L_0 = 1,000\ \mathrm{cd/m^2}$ 实测**（$1,000\ \mathrm{cd/m^2}$ EQE：26.1% vs 30.7%） | **LT80**：**188 h** vs **321 h** | **1.71 倍** | `quan-2025-deuterated-odabna`[^1]；`deuteration-lifetime-location`[^2]；`wiki:quan-h-lt80`、`wiki:quan-d-lt80` |
| *（同文磷光敏化器件，高亮度实测 + 外推）* | **$\omega'$-DABNA** vs **$\omega'$-DABNA-D** | $\mathrm{Ir(ppy)_3}$ 磷光敏化；**$L_0 = 5,000\ \mathrm{cd/m^2}$ 实测** / 按 **$n = 1.7$** 外推至 $1,000\ \mathrm{cd/m^2}$ | 实测 **LT80**：**236 h** vs **394 h**<br>外推 **LT80**：**3,641 h** vs **6,078 h** | **1.67 倍** | `quan-2025-deuterated-odabna`[^3]；`deuteration-lifetime-location`[^2]；`wiki:quan-h/d-psf-lt80`、`wiki:quan-h/d-psf-project-lt80` |
| **模型蓝光 MR-TADF 氘代**<br>（EL 455 nm, FWHM 29 nm） | **PAB** vs **PAB-d** | 寿命器件：1 wt% in SiTrzCz2（25 nm EML）；**$L_0 = 1,000\ \mathrm{cd/m^2}$ 实测**（Table S8 另含 PAB-d 外推 $100\ \mathrm{cd/m^2}$ LT50 = 574 h） | **LT50**：**5.8 h** vs **10.2 h** | **1.76 倍** | `quan-pab-deuteration`[^3]；`deuteration-lifetime-location`[^4]；`wiki:quan-pab-deuteration-3/6`、`xlsx:实验性质:27017` |
| **全氘代蓝光 D-A 敏化剂** | **5CzBN** vs **D-5CzBN**<br>**5tCzBN** vs **D-5tCzBN** | 直接 TADF 器件：SiCzCz:SiTrzCz2:发射体 = 53:27:20 wt%（24 nm）；**$L_0 = 1,000\ \mathrm{cd/m^2}$ 恒流实测**（峰 EQE：25.8%$\rightarrow$29.0%；26.0%$\rightarrow$29.2%） | **LT80**：<br>5CzBN **74 h** $\rightarrow$ D-5CzBN **210 h**<br>5tCzBN **390 h** $\rightarrow$ D-5tCzBN **949 h** | **2.84 倍**<br>**2.43 倍** | `huang-2023-perdeuteration-preprint`[^5][^6]；`deuteration-isotope`[^1]–[^3] |
| **供体／受体定点氘代敏化剂** | **DPA-BO** / **d-DPA-BO**（供体）/ **DPA-d-BO**（受体）/ **d-DPA-d-BO**（全） | 直接器件（BH 中 3 wt%，**投影**至 $1,000\ \mathrm{cd/m^2}$）；<br>敏化 BN3 黄光（mCBP / 15 wt% 敏化剂 / 10 wt% BN3，**投影** $1,000\ \mathrm{cd/m^2}$）；<br>敏化 t-Bu-v-DABNA 蓝光（mCBP / 15 wt% / 1 wt%，**投影**口径，亮度标注 100 vs $1,000\ \mathrm{cd/m^2}$ 有文表差异） | 直接 **LT50**：102.2 / 159.1 / 151.7 / 208.6 h<br>直接 **LT90**：3.1 / 3.8 / 4.6 / 10.6 h<br>黄光 **LT90**：12.3 / 15.4 / 19.1 / 23.4 h<br>蓝光 **LT50**：19.7 vs 27.3 h | 直接 LT50 最高 **2.04 倍**；<br>直接 LT90 最高 **3.42 倍**；<br>黄光 LT90 最高 **1.90 倍**；<br>蓝光 LT50 **1.39 倍** | `jung-2023-deuterated-sensitizer`[^3]；`wiki:jung-yellow-3/4/5/6-lt90`、`wiki:jung-blue-1/2-lt50`、`xlsx:实验性质:27029–27066` |
| **局部氘代四苯基硅–DBN 绿光体** | **m-DBFSi** vs **m-DBFSi-d**（对照邻对位 p-DBFSi） | 二元器件（DMIC-TRZ 主体，**$L_0 = 1,000\ \mathrm{cd/m^2}$ 恒流实测**）；<br>三元敏化（发射体/$\mathrm{Ir(ppy)_3}$/DMIC-TRZ = 2:10:88，**$L_0 = 5,000\ \mathrm{cd/m^2}$ 实测**及 $1,000\ \mathrm{cd/m^2}$ 换算） | 二元 **LT50**：**371 h** vs **450 h**（p-DBFSi 299 h）<br>三元 **LT80**（5,000 nit）：**120 h** vs **149 h**（换算 1,000 nit：**2,006** vs **2,491 h**） | 二元 LT50 **1.21 倍**<br>三元 LT80 **1.24 倍** | `xue-2026-dbfsi`[^3]；`wiki:xue-dbfsi-m/md-lt50`、`wiki:xue-dbfsi-m/md-lt80`、`wiki:xue-dbfsi-m/md-lt80-projected` |
| **双核 Pt 敏化剂配体甲基氘代** | **Di-Pt-CH3** vs **Di-Pt-CD3**（对比 $\mathrm{Ir(cb)_3}$） | 磷光器件，**$L_0 = 1,000\ \mathrm{cd/m^2}$** 起始 | 相对寿命比 | 纯氘代：**约 2.6 倍**（对比 $\mathrm{Ir(cb)_3}$ 为 **4.7 倍**，属换敏化剂轴） | `lee-2025-dipt-deuterated-sensitizers`[^4] |
| **外围给体靶向／氮杂七元环氘代** | **BN-pCzPh** vs **BN-pCzPhD**；<br>**tCzPAzBN-d10** | 同掺量 6 wt% 器件仅见 EL 与 EQE；<br>tCzPAzBN-d10 专用寿命器件（$L_0 = 1,000\ \mathrm{cd/m^2}$） | tCzPAzBN-d10 **LT50 = 86 h**（BN-pCzPhD 寿命及 tCzPAzBN 氢代对照当前通道未记载） | 当前通道缺同条件对照倍数 | `bnpczphd-2026-deuterated-donor`[^1]；`chen-2025-azepine-blue`[^9]；`targeted-donor-azepine-deuteration`[^5]；`wiki:chen-2025-azepine-blue-1` |

#### 3. 跨论文整合氘代寿命增益倍数时必须严格剥离的四大口径边界
依据 `deuteration-lifetime-location`、`oled-stability`、`lifetime-extrapolation`、`polaron-bond-polarization-degradation` 与 `blue-charge-lifetime-review`，跨文献汇总时严禁直接拼装绝对小时数或倍数值，必须逐一剥离：

1. **器件架构与辅助层／掺杂配方变更**：
   - **主体与传输层替换**：如 `wang-2024-deuterated-dbf`[^1][^2][^4] 中化合物 3 从 mCBP 换为 SiCzCz/SiTrzCz2 混合主体后 LT80 由 24.3 h 升至 97.1 h，此部分增量属主体/传输层工程，不能记入氘代增益；`quan-pab-deuteration`[^2][^3] 中效率测试（3 wt% PPF 或 TSF）与寿命测试（1 wt% SiTrzCz2）使用不同主体，不能直接用 PPF 薄膜 PLQY 提升（87% $\rightarrow$ 95%）单向解释 SiTrzCz2 器件寿命增益（`deuteration-lifetime-location`[^4][^5]）。
   - **敏化剂替换 vs 纯氘代**：如 `lee-2025-dipt-deuterated-sensitizers`[^4] 中 4.7 倍包含从 $\mathrm{Ir(cb)_3}$ 换为双核 Pt 敏化剂的效应，仅 2.6 倍才是 Di-Pt-CH3 $\rightarrow$ Di-Pt-CD3 的纯氘代效应；`huang-2023-perdeuteration-preprint`[^6] 中 BD-02 磷光对照（65:35 主体、15 wt% 敏化剂、LT80 = 505 h）与 TSF-A/B（53:27 主体、20 wt% 敏化剂 + 1 wt% 终端、LT80 = 398 / 1,365 h）比例与机制均不同。
   - **叠层数与光学微腔（底发射 vs 顶发射）**：单叠层与双叠层器件不可并排比较（`blue-charge-lifetime-review`[^1]）；同一三元发光层采用顶发射或底发射时即使匹配初始亮度，电流密度负荷与光学增益仍不同（如 BN-Tpl-Ph 在 $5,000\ \mathrm{cd/m^2}$ 下 LT80 为 409 h vs 240 h，`sensitizer-aging-dose`[^3]），甚至会导致早期 LT95 与后期 LT50 排序反转（`wang-2026-sc-htu` 在 $420\ \mathrm{cd/m^2}$ 下顶/底发射 LT95 为 2.10 vs 1.28 h，而 LT50 却为 13.7 vs 50.3 h，`sensitizer-aging-dose`[^5]）。
2. **初始亮度（$L_0$）与电驱动条件（恒流亮度 vs 恒流密度 vs 恒压）**：
   - 不同研究起始亮度跨越 $100\ \mathrm{cd/m^2}$（如 `xue-2022-bn-raman`[^2]）、$750\ \mathrm{cd/m^2}$（如 `tanaka-1dpcz-polarization`[^3]）、$1,000\ \mathrm{cd/m^2}$（多数直接与敏化寿命基准）至 $5,000\ \mathrm{cd/m^2}$（如 `quan-2025-deuterated-odabna`[^3]、`xue-2026-dbfsi`[^3] 磷光敏化组），且高亮度下大电流密度引入的双分子湮灭与焦耳热比例不同。
   - 恒定初始亮度老化与恒定电流密度老化（如 10 mA/cm² 下的累计电荷密度 $\int J\mathrm{d}t$，见 `sensitizer-aging-dose`[^2][^4]）、恒定电压老化（如 5 V 恒压，`oled-stability`）亦不可直接混比；若不同分子发射光谱峰位（nm）与视见函数差异大，相同光度亮度（$\mathrm{cd/m^2}$）对应的光子通量与工作电流密度截然不同（`eqe-ranking-lifetime`[^5]；`sensitizer-aging-dose`）。此外，`jung-2023-deuterated-sensitizer`[^3] 蓝光器件的正文与 Fig. 6/Table 3 表注在 100 与 $1,000\ \mathrm{cd/m^2}$ 标注上本身存在冲突，提取时须单列校验。
3. **寿命衰减终点（LT95 / LT90 / LT80 / LT70 / LT50）差异**：
   - 不同衰减终点对早期界面退化、自发极化电荷积累与后期体相分子降解的敏感度不同，**同一组对比器件在不同终点下的增益倍数亦显著不同**。例如在 `jung-2023-deuterated-sensitizer` 直接器件中，DPA-BO $\rightarrow$ d-DPA-d-BO 的 LT50 倍数为 **2.04 倍**（102.2 $\rightarrow$ 208.6 h），而同一系列按 LT90 口径则为 **3.42 倍**（3.1 $\rightarrow$ 10.6 h）（`xlsx:实验性质:27029–27066`）。因此，PAB-d 的 1.76×（LT50）、$\omega'$-DABNA-D 的 1.71×（LT80）与 DPA-BO 的 1.90×（LT90）绝不能直接横向比较或用来给氘代位点排优劣（`deuteration-lifetime-location`[^4]；`blue-charge-lifetime-review`[^1]；`polaron-bond-polarization-degradation`）。
4. **实测寿命 vs 亮度加速模型外推（$L_0^n \cdot \mathrm{LT} = \mathrm{const}$）**：
   - 多项长寿命报道是将 $5,000\ \mathrm{cd/m^2}$ 或 $1,000\ \mathrm{cd/m^2}$ 高亮实测曲线按经验加速指数（如 $n = 1.7$ 或 $n = 1.8$）外推至 $1,000\ \mathrm{cd/m^2}$ 或 $100\ \mathrm{cd/m^2}$（例如 `lifetime-extrapolation`[^1] 中 23PCX 敏化 $\nu$-DABNA 实测 $1,000\ \mathrm{cd/m^2}$ LT95 $\approx 15\ \mathrm{h}$ 按 $n=1.7$ 外推至 $100\ \mathrm{cd/m^2}$ 得 $\approx 750\ \mathrm{h}$；`quan-2025-deuterated-odabna`[^3] 中 236/394 h 由 $5,000\ \mathrm{cd/m^2}$ 按 $n=1.7$ 外推至 $1,000\ \mathrm{cd/m^2}$ 得 3,641/6,078 h；`xue-2026-dbfsi`[^3] 中 120/149 h 换算为 2,006/2,491 h；`oled-stability` 中 DIQAO 由 $5,000\ \mathrm{cd/m^2}$ 延长曲线 177.5 h 再按 $n=1.8$ 换算至 $100\ \mathrm{cd/m^2}$ 得 202,929 h）。模型外推结果（`computed`）依赖于器件特定加速因子 $n$ 的普适性假设，**不得**与低亮度下的长时恒流实测寿命混并比较（`mr-research-lab`[^2]；`deuteration-lifetime-location`[^2]）。