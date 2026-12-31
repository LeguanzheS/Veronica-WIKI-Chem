# 蓝光 MR-TADF OLED 降解机理、自由基阳离子路径与跨文献氘代寿命增益对账分析

---

## 一、激子动力学/光解稳定性与器件实测寿命的脱钩及自由基阳离子主导机制

### 1. 延迟荧光寿命（$\tau_{\text{DF}}$）、$k_{\text{RISC}}$、效率滚降及光解量子产率无法预测器件 LT95 排序

在 Jhun 等人（*Nat. Commun.* 2025）针对四种蓝光 1,4-氮硼杂芳烃（1,4-azaborine）MR-TADF 发射体 **1–4** 开展的**同架构器件老化与溶液机理对照实验**中（发射层均为 1.5 wt% 掺杂剂共蒸镀于 HT 主体 : ET 主体 = 6 : 4 体积比的三元主体中，器件结构完全一致：ITO / NDP-doped BCFA [10 nm] / BCFA [135 nm] / oCBP [5 nm] / mCPD [5 nm] / EML [40 nm] / mCP-2CN [10 nm] / DBFPO:LiQ [30 nm] / LiQ [9 nm] / Al [100 nm]，恒流驱动初始亮度 $L_0 = 1000\text{ cd m}^{-2}$ 或恒定电流密度 $5\text{ mA cm}^{-2}$），实测光物理、光解、电化学与器件老化数据彻底否定了“长 $\tau_{\text{DF}}$ / 高滚降 / 光化学断键直接决定寿命排序”的传统假设 `[Wiki: jhun-2025-degradation | PDF: jhun-2025-degradation.pdf#page=2-4, Table 1–2]`：

| 化合物（1.5 wt% 器件 / 2 wt% PMMA 膜） | $\lambda_{\text{em}}$ (nm) | $\Phi_{\text{PL}}$ (%) | $\tau_{\text{DF}}$ ($\mu\text{s}$) | $k_{\text{RISC}}$ ($10^5\text{ s}^{-1}$) | $\text{EQE}_{\max} / \text{EQE}_{1000}$ (%) | 单色光解 $\Phi_{\text{deg}}$ (%) | 氧化电解法拉第产率 (%) | $\Delta G^{\ddagger}_{\text{cyc}}$ ($\text{kcal mol}^{-1}$) | $\text{LT95}$ @ $1000\text{ cd m}^{-2}$ (h) | $\text{LT95}$ @ $5\text{ mA cm}^{-2}$ (h) |
|---|---|---|---|---|---|---|---|---|---|---|
| **1** (联苯修饰二氮硼杂并蒽) | 471 | 96 | 78 | 1.8 | 25.1 / 12.3 | 0.29 | **37** | 38.56 | **4.3** | 5.4 |
| **2** (**ν-DABNA**) | 467 | 98 | **3.8** | **6.2** | 23.7 / 17.4 | **0.92** | **46** | 37.19 | **3.2** | 3.3 |
| **3** (二芳氨基修饰 **1**) | 461 | 98 | 28 | 4.1 | 26.7 / 16.8 | 0.68 | **59** | 36.61 | **2.9** | 3.3 |
| **4** (**t-DABNA**) | 459 | 100 | 111 | 1.1 | 22.5 / 5.8 | **0.22** | **79** | 35.00 | **0.60** | 2.6 |

*数据口径说明：光物理参数测自 2 wt% PMMA 薄膜（300 K）；单色光解 $\Phi_{\text{deg}}$ 测自 Ar 饱和 THF 溶液（$100\text{ }\mu\text{M}$，450 nm 单色光持续辐照，正文第 4 页印刷为 $4.0 \times 10^8\text{ Einstein s}^{-1}$，方法部分第 11 页 Eq. 1 明确光子通量 $q = 4.0 \times 10^{-8}\text{ einstein s}^{-1}$，HPLC 配合二苯甲酮内标定量）；$\Delta G^{\ddagger}_{\text{cyc}}$ 计算级别为 B3LYP-D3/Def2-TZVP//B3LYP-D3/Def2-SVP。* `[Wiki: jhun-2025-degradation | PDF: jhun-2025-degradation.pdf#page=3-4, 8, 11, Table 1–3]`

由上表可见三重明确脱钩：
1. **与 $\tau_{\text{DF}}$、$k_{\text{RISC}}$ 及效率滚降脱钩**：器件实测 $\text{LT95}$（$1000\text{ cd m}^{-2}$）排序为 **1 (4.3 h) > 2 (3.2 h) > 3 (2.9 h) > 4 (0.60 h)**。然而，**2 (ν-DABNA)** 拥有最短的延迟寿命（$3.8\text{ }\mu\text{s}$）、最快的 $k_{\text{RISC}}$（$6.2 \times 10^5\text{ s}^{-1}$）以及最小的 EQE 滚降（$23.7\% \to 17.4\%$），其 LT95（3.2 h）却短于滚降严重得多的 **1**（$\tau_{\text{DF}} = 78\text{ }\mu\text{s}$，$k_{\text{RISC}} = 1.8 \times 10^5\text{ s}^{-1}$，EQE 从 25.1% 降至 12.3%，LT95 = 4.3 h）；**1**、**3** 与 **4** 均存在明显滚降，但 **1** 与 **3** 的寿命远长于 **4** `[Wiki: jhun-2025-degradation | PDF: jhun-2025-degradation.pdf#page=3-4]`。此外，Mamada 等对四种蓝光 TADF 材料（20 wt% mCBP 膜）的对照也表明，$\tau_{\text{DF}}$ 最长的 3Cz2DPhCzBN（$5.7\text{ }\mu\text{s}$）反而对应最长的 $\text{LT95} = 200\text{ h}$（$1000\text{ cd m}^{-2}$），而 $\tau_{\text{DF}}$ 最短的 4PhCz2BN（$1.6\text{ }\mu\text{s}$）LT95 仅为 $1.3\text{ h}$ `[Wiki: mamada-blue-tadf-durability | PDF: mamada-blue-tadf-durability.pdf#page=8, 11, Table 1]`。
2. **与溶液单色光光解量子产率（$\Phi_{\text{deg}}$）完全脱钩（甚至反相关）**：化合物 **1–4** 的溶液光解量子产率均极低（$< 1\%$），且光稳定性最差的 **2**（$\Phi_{\text{deg}} = 0.92\%$）在器件中并非最短寿，反而 **4 (t-DABNA)** 具有最低的光解量子产率（$\Phi_{\text{deg}} = 0.22\%$），却对应最差的器件寿命（$\text{LT95} = 0.60\text{ h}$） `[Wiki: jhun-2025-degradation | PDF: jhun-2025-degradation.pdf#page=3-4]`。在敏化器件对照中也有完全一致的脱钩证据：在 TBRb 终端器件中，DABNA-1 与 DABNA-2 的单线态激子光解量子产率 $\Phi_1$ 仅为 $0.39\%$ 和 $0.29\%$（440 nm，$5.8 \times 10^{-8}\text{ einstein s}^{-1}$），远低于终端发射体 TBRb（$\Phi_1 = 2.3\%$、$\Phi_3 = 12\%$），但加入 MR-TADF 敏化剂反而缩短了器件寿命 `[Wiki: polaron-2024-sensitizer-aging | PDF: polaron-2024-sensitizer-aging.pdf#page=6-7, 10, Table 1]`。

---

### 2. 主导限寿的带电活性物种、分子内反应路径及定量电化学预测指标

#### （1）主导降解的活性物种：正极化子 / 自由基阳离子（$\text{M}^{\bullet+}$ / $\text{D}^{\bullet+}$）
* 在三元 EML 中，MR-TADF 掺杂剂具备“电子散射型”LUMO 能级（单电子器件显示仅电子传输电流密度几乎不随掺杂剂改变），但可从空穴传输主体以 **$0.4\text{–}0.5\text{ eV}$ 的驱动力俘获空穴**，导致显著空穴陷阱效应（器件理想因子 $[(k_B T/q)(\partial \ln J / \partial V)]^{-1} > 2$）。单空穴器件测得的空穴俘获倾向顺序为 **2 > 4 ~ 3 > 1** `[Wiki: jhun-2025-degradation | PDF: jhun-2025-degradation.pdf#page=4]`。
* 相比激发态（$\Phi_{\text{deg}} < 1\%$），MR-TADF 分子的**自由基阳离子（正极化子 $\text{M}^{\bullet+}$）**在氧化体相电解中表现出高出**两个数量级**的不稳定性，是决定器件老化的核心中间体 `[Wiki: jhun-2025-degradation | PDF: jhun-2025-degradation.pdf#page=4-5]`。

#### （2）分子内化学反应路径：自由基阳离子诱导的脱氢环化（氧化环化 $\to$ 氢原子转移 $\to$ 去质子化）
* **排除单分子 C–C 断键**：DFT 计算表明，从具有芳环间反键特征的 HOMO 失去一个电子氧化生成 $\text{M}^{\bullet+}$ 后，C–C 单键键级反而增大、键解离能升高，因此单分子断键并非主路径 `[Wiki: jhun-2025-degradation | PDF: jhun-2025-degradation.pdf#page=4-5]`。
* **主降解路径（Path c，以模型核心结构 $\text{M}$ 与截断主体 $\text{Host}$ 为例）** `[Wiki: jhun-2025-degradation | PDF: jhun-2025-degradation.pdf#page=5-8, Fig. 5–6, Table 3]`：
  1. **分子内环化（决速步，RDS）**：被氧化的 1,4-氮硼杂芳环母核（core ring）自由基阳离子 $\text{M}^{\bullet+}$ 对邻位中性悬挂苯环（pendant phenyl ring）发生**分子内自由基加成成环（C–C 成键）**，经过渡态 **A-TS**（模型能垒 $\Delta G^{\ddagger}_{\text{cyc}} = 37.42\text{ kcal mol}^{-1}$）生成环化中间体 **B**（$31.78\text{ kcal mol}^{-1}$）。此步将正电荷保留在母核上，同时将自旋密度转移至悬挂苯环，从而活化桥头 C–H 键。
     * 实测分子的环化能垒排序为：**1 ($38.56\text{ kcal mol}^{-1}$) > 2 ($37.19\text{ kcal mol}^{-1}$) > 3 ($36.61\text{ kcal mol}^{-1}$) > 4 ($35.00\text{ kcal mol}^{-1}$)**，与器件 LT95 排序完全一致。**2 (ν-DABNA)** 通过双硼氮稠合扩展 $\pi$-共轭使自旋最离域（Mulliken 自旋局域化程度 **2 < 1 ~ 3 < 4**），而 **3** 的二芳氨基在环化过程中稳定了正电荷，使能垒低于 **1** `[Wiki: jhun-2025-degradation | PDF: jhun-2025-degradation.pdf#page=7-8, Table 3]`。
  2. **与氧化态主体间的氢原子转移（HAT）**：中间体 **B** 与器件中的空穴主体自由基阳离子 $\text{Host}^{\bullet+}$ 结合形成加合物 **C**（$23.76\text{ kcal mol}^{-1}$），随后仅需越过极低能垒（**C-TS**，$26.16\text{ kcal mol}^{-1}$，分步能垒仅 **$2.4\text{ kcal mol}^{-1}$**）发生自由基耦合氢原子攫取，强放能且几乎不可逆地生成闭壳层阳离子中间体 $[\text{M}-\text{H}]^+ + [\text{HostH}]^+$（$-4.62\text{ kcal mol}^{-1}$）。相比之下，中性 Host 直接去质子化（path a，$\Delta G^{\ddagger} = 46.42\text{ kcal mol}^{-1}$）或直接 HAT（path b，$\Delta G^{\ddagger} = 54.40\text{ kcal mol}^{-1}$）在动力学上均受阻。
  3. **去质子化生成最终脱氢环化产物 $[\text{M}-2\text{H}]$**：$[\text{M}-\text{H}]^+$ 与中性 Host 形成加合物 **E**（$-3.83\text{ kcal mol}^{-1}$），经 **E-TS**（$4.84\text{ kcal mol}^{-1}$，分步能垒 $8.7\text{ kcal mol}^{-1}$）完成去质子化，最终生成不可逆脱氢环化产物 **$[\text{M}-2\text{H}]$**（总自由能变 $\Delta G = -9.60\text{ kcal mol}^{-1}$）。
  * **直接化学确证**：对 **4 (t-DABNA)** 电解液的 ESI-MS 检测到 $[4-2\text{H}]$ 峰（$m/z = 810.51\text{ amu}$）；$^1\text{H}$ NMR 与独立合成的环化产物 **4′** 完全吻合；光谱电化学及 $\text{FeCl}_3$ 氧化均在 $500\text{–}700\text{ nm}$ 出现环化产物的自由基阳离子宽吸收带；**2 (ν-DABNA)** 则检测出单环化至四环化的多步产物 `[Wiki: jhun-2025-degradation | PDF: jhun-2025-degradation.pdf#page=4, 6]`。

#### （3）降解副产物对载流子传输的影响机制
* 独立合成的环化副产物 **4′** 仅比母体 **4** 红移约 30 nm，且依然保持**强荧光发射**；同时 **1–4** 器件老化至 LT80 和 LT50 时，电致发光（EL）光谱几乎未发生变形，这推翻了“副产物主要作为激子猝灭中心或非辐射复合中心直接毁坏发光”的传统设想 `[Wiki: jhun-2025-degradation | PDF: jhun-2025-degradation.pdf#page=7]`。
* 真正导致性能衰降的机制是**载流子陷阱效应**：**4′** 具有比母体 **4** **更浅的 HOMO 能级**，在发光层中充当**深空穴/载流子陷阱**。随着器件老化至 LT80 与 LT50，电流密度随工作时间明显下降，驱动电压持续攀升（电压升高幅度大致与 LT95 及法拉第产率相关），进而导致亮度、功率效率和 EQE 同步衰减 `[Wiki: jhun-2025-degradation | PDF: jhun-2025-degradation.pdf#page=7-8]`。

#### （4）可定量预测器件寿命排序的电化学实验指标
* **氧化体相电解的法拉第产率（Faradaic yield for oxidative bulk electrolysis，即消耗的发光体摩尔数与转移电子摩尔数之比）**：
  * 测试条件（Ar 饱和 THF，$100\text{ }\mu\text{M}$ [正文图 3 注] 或 $200\text{ }\mu\text{M}$ [方法部分] 样品，$0.10\text{ M TBAPF}_6$，Pt 网工作电极 / Pt 丝对电极 / $\text{Ag/AgNO}_3$ 参比电极，在略高于各化合物 $E_{\text{ox}}$ 的阳极电位 $0.98\text{–}1.04\text{ V vs SCE}$ 下恒电位电解并以 HPLC-内标定量初期线性衰减斜率）：
  * 实测数值：**1 (37%) < 2 (46%) < 3 (59%) < 4 (79%)**，与器件实测 LT95（**4.3 h > 3.2 h > 2.9 h > 0.60 h**）呈现明确的**负线性相关**；若结合空穴俘获浓度 $[\text{D}^{\bullet+}]$ 构成准一级动力学速率 $\text{rate} = k[\text{D}^{\bullet+}] = \exp(-E_a/k_B T)[\text{D}^{\bullet+}]$，可同时解释 **1**（法拉第产率最低 37% 且 $[\text{D}^{\bullet+}]$ 最低 $\to$ 最长寿）与 **4**（法拉第产率最高 79% 且高 $[\text{D}^{\bullet+}]$ $\to$ 最短寿）的动力学机制 `[Wiki: jhun-2025-degradation | PDF: jhun-2025-degradation.pdf#page=3-5, 11, Table 1–2, Fig. 3]`。
  * **同源交叉印证**：在另一项针对敏化剂极化子稳定性的独立研究中，氧化电解法拉第产率（$\text{FY}_{\text{ox}}$）同样成为预测 TADF 敏化剂器件 LT90 的核心指标：MR-TADF 敏化剂 DABNA-1（$\text{FY}_{\text{ox}} = 82\%$）和 DABNA-2（$\text{FY}_{\text{ox}} = 75\%$）以及不稳定的 D–A 敏化剂 DMAC-DPS（$\text{FY}_{\text{ox}} = 88\%$，LT90 = $0.049\text{ h}$ @ $3000\text{ cd m}^{-2}$）、DMAC-TRZ（$\text{FY}_{\text{ox}} = 73\%$，LT90 = $1.7\text{ h}$）均远差于稳定的 4CzIPN（$\text{FY}_{\text{ox}} = 6.0\%$，LT90 = $13\text{ h}$）和 TBRb（$\text{FY}_{\text{ox}} = 2.1\%$，单掺杂 LT90 = $3.4\text{ h}$） `[Wiki: polaron-2024-sensitizer-aging | PDF: polaron-2024-sensitizer-aging.pdf#page=7-10, Table 1, Fig. 7]`。

---

## 二、同位素效应级别与跨文献氘代寿命增益的对账

### 1. 模型发射体 **1** / **1D** 的同位素效应幅度、级别及成键/断键本质解释

* **模型氘代对（1 vs 1D）的实测对照** `[Wiki: jhun-2025-degradation | PDF: jhun-2025-degradation.pdf#page=3, 8-10, Table 1, Fig. 7]`：
  * 作者将性能最稳定的化合物 **1** 进行氘代得到 **1D**（合成所得氘代率约 $80\%$，化学式记作 $\text{C}_{54}\text{H}_{10}\text{D}_{27}\text{BN}_2$；2 wt% PMMA 膜 $\lambda_{\text{em}} = 473\text{ nm}$，$\Phi_{\text{PL}} = 94\%$，$\tau_{\text{DF}} = 62\text{ }\mu\text{s}$，$k_{\text{RISC}} = 1.5 \times 10^5\text{ s}^{-1}$，$E_{\text{ox}} = 0.95\text{ V vs SCE}$，$\Phi_{\text{deg}} = 0.18\%$）。
  * **定量氧化体相电解（1.04 V vs SCE）**：**1D** 的氧化降解法拉第产率为 **30%**，仅比未氘代 **1**（**37%**）降低约 **7 个百分点**（相对下降约 $19\%$）。
  * **同架构器件老化（$L_0 = 1000\text{ cd m}^{-2}$ 恒流）**：除低电流密度（$0.01\text{ mA cm}^{-2}$）下 EQE 从 23.1% 微升至 24.0% 且滚降几乎一致外，**1D** 器件的 LT95 达到约 **4.3 h**，仅比同批次对照的 **1** 延长约 **20%**（大于测试误差 $\pm 0.1\%$）。
* **动力学同位素效应（KIE）级别与机理解释**：
  * **效应级别与幅度**：表现为典型的**二级动力学同位素效应（secondary kinetic isotope effect, SKIE）**。DFT 计算表明，从 **1** 氘代至 **1D**，决速步环化过渡态能垒 $\Delta G^{\ddagger}_{\text{cyc}}$ 的零点振动能修正差值仅为 **$0.06\text{ kcal mol}^{-1}$**，对应理论 **$\text{KIE} = 1.1$**（远低于通常 C–H 断键决速步的一级 KIE 值 $2\text{–}7$）。
  * **成键/断键本质解释**：在自由基阳离子脱氢环化机理中，**决速步（RDS）是 $\text{M}^{\bullet+}$ 芳环间的分子内 C–C 成键环化（A-TS）**，该过渡态**并不直接涉及 C–H/C–D 键的断裂或生成**（C–H 键仅随成环碳原子的杂化/空间位阻发生次级振动频率微调）；而真正涉及 C–H/C–D 键断裂的步聚——即氧化主体 $\text{Host}^{\bullet+}$ 对环化中间体 **B** 的氢原子攫取（**C-TS**，步垒仅 $2.4\text{ kcal mol}^{-1}$）——发生在决速步**之后**，且为极快、强放能、实质不可逆的后续快步骤。因此，在 **1/1D** 体系中氘代无法在决速步上产生显著的一级同位素效应 `[Wiki: jhun-2025-degradation | PDF: jhun-2025-degradation.pdf#page=8]`。

---

### 2. 与其他氘代研究报道的 1.7 倍至 >7 倍（甚至 14 倍）器件寿命增益是否矛盾？

**并不矛盾。** 原因在于“器件寿命增益倍数”并非单一基元化学反应速率比 $k_{\text{H}}/k_{\text{D}}$ 的直接映射，跨文献的巨大增益差异主要源于以下两类机制与实验口径分化 `[Wiki: deuteration-isotope, deuteration-lifetime-location | PDF: jhun-2025-degradation.pdf#page=8]`：

1. **分子骨架与限寿反应决速步不同**：
   * 在 Jhun 等的 **1/1D** 体系中，1,4-氮硼核心与邻位苯环在强空穴俘获下优先走 **C–C 环化决速步**，故仅呈 SKIE（约 1.2 倍 / KIE = 1.1）。
   * 若在特定 D–A 型敏化剂、含二苯并呋喃/咔唑外围取代基或特定受体的体系中，主导降解路径转为直接涉及 **C–H 键断裂、质子/氢原子转移或光激发态/极化子诱导弱键解离的决速步**，多处 C–D 键的零点能累积强化可直接抑制断键反应（例如 Jung 等测得电子顺磁共振自由基生成与光解速率随受体/给体氘代程度明显降低） `[Wiki: jung-2023-deuterated-sensitizer | PDF: jung-2023-deuterated-sensitizer.pdf#page=2, 7]`。
2. **非化学反应动力学因素对 OLED 寿命的放大效应（物理/传输/堆积贡献）**：
   * **降低非辐射复合与工作电流密度**：氘代高频 C–H 伸缩振动转为低频 C–D 振动后，若显著提升薄膜 $\Phi_{\text{PL}}$ 与器件 EQE（例如 $\text{EQE}_{1000}$ 提高），在**同初始亮度 $L_0$**（而非同电流密度）测试时，器件所需驱动电流密度 $J$ 降低，直接成倍削减器件内部的极化子浓度 $[\text{D}^{\bullet+}]$ 与激子密度。
   * **薄膜堆积密度与双极载流子传输平衡改善**：Wang 等（2024）直接证实，从 **1 $\to$ 2 $\to$ 3** 分步氘代后，纯膜实验密度从 $1.184 \to 1.218 \to 1.325\text{ g cm}^{-3}$ 递增（晶体学估算 $1.206 \to 1.216 \to 1.325\text{ g cm}^{-3}$），8 V 下电子/空穴单载流子电流比（EOD/HOD）从 $0.62$、$0.87$ 改善至接近 $1$，mCBP 器件 $1000\text{ cd m}^{-2}$ 滚降从 $41.3\%$ 降至 $30.2\%$，从而与 BN 骨架氘代的抗降解作用叠加，将同架构 LT80 推升至 **7.15 倍** `[Wiki: wang-2024-deuterated-dbf | PDF: wang-2024-deuterated-dbf.pdf#page=9-10]`。
   * **主体/敏化剂主导老化 vs 终端发射体老化**：部分研究氘代的是 20 wt% 高掺杂的敏化剂（如 5CzBN、5tCzBN、DPA-BO、Di-Pt）而非 1 wt% 终端 MR 客体，二者在发光层中承担的电荷传输与激子管理权重完全不同。

---

### 3. 跨论文整合氘代寿命增益倍数时必须严格剥离的四大实验口径

在横向对比或汇总不同论文的氘代寿命增益倍数时，必须逐一核查并剥离以下**器件架构变更、初始亮度差异、寿命衰减终点与亮度加速外推口径**：

| 文献与分子对 | 氘代策略与发光波段 | 器件架构（必须剥离架构变更） | 初始亮度 $L_0$ 与实测/外推口径 | 寿命终点 | 原始对比数值与同条件增益倍数 | 必须剥离的混杂因素与口径红线 |
|---|---|---|---|---|---|---|
| **Jhun 等 2025**<br>**1** vs **1D** | 母核/外围约 80% 氘代（蓝光 471/473 nm） | 1.5 wt% 三元 EML 同架构 | $1000\text{ cd m}^{-2}$ **实测**（恒流） | **LT95** | **~1.2 倍**（**1D** 达 ~4.3 h，比同批 **1** 提升约 20%；KIE = 1.1） | 二级同位素效应基准；**不可**直接与 LT80/LT50 倍数等权混算 `[Wiki: jhun-2025-degradation | PDF: jhun-2025-degradation.pdf#page=3, 8-9]` |
| **Wang 等 2024**<br>**1 $\to$ 2 $\to$ 3** | 分步氘代：未氘代 (**1**) $\to$ 仅 DBF 氘代 (**2**) $\to$ DBF+BN 核氘代 (**3**)（绿光 496–500 nm） | 同架构：1 wt% 发射体 : 7.5 wt% 5TCzBN : mCBP<br>优化架构：**3** 改用 4 掺杂激基复合物主体（SiCzCz:SiTrzCz2）及 BCFN/SiCzCz/mSiTrz/DPPyA 层 | $1000\text{ cd m}^{-2}$ **实测**（恒流 $35\text{ mA cm}^{-2}$ 加速测试折算/标注于 $1000\text{ cd m}^{-2}$） | **LT80** | 同架构：**3.4 h (1) $\to$ 5.7 h (2, 1.68×) $\to$ 24.3 h (3, 7.15×)**（正文一处作 3.1 h，Table 3 为 3.4 h）<br>跨架构：**97.1 h (3)** | **严禁将 97.1 h 计入氘代倍数**（该增益叠加了主体与传输层替换）；同架构 7.15× 同时含膜密度与载流子平衡增益 `[Wiki: wang-2024-deuterated-dbf, deuteration-lifetime-location | PDF: wang-2024-deuterated-dbf.pdf#page=9, 11, Table 3]` |
| **Quan 等 2025**<br>**$\omega'$-DABNA** vs **$\omega'$-DABNA-D** | 高阶 MR 核部分氘代（纯绿 517/519 nm） | 二元器件：0.5 wt% 掺杂于 DMIC-TRZ<br>PSF 器件：加入 $\text{Ir(ppy)}_3$ 磷光敏化剂 | 二元：$1000\text{ cd m}^{-2}$ **实测**<br>PSF：$5000\text{ cd m}^{-2}$ **实测**，并外推至 $1000\text{ cd m}^{-2}$（$n = 1.7$） | **LT80** | 二元实测：**188 h $\to$ 321 h (1.71×)**<br>PSF 实测 ($5000$)：**236 h $\to$ 394 h (1.67×)**<br>PSF 外推 ($1000$)：**3641 h $\to$ 6078 h** | **严禁将二元 321 h 与 PSF 外推 6078 h 混比**（跨架构且跨实测/外推口径）；两次同架构倍率稳定在 ~1.7× `[Wiki: quan-2025-deuterated-odabna, deuteration-lifetime-location | PDF: quan-2025-deuterated-odabna.pdf#page=7-8, Table 2]` |
| **Quan 等**<br>**PAB** vs **PAB-d** | 深蓝 MR 骨架一锅硼化氘代（453/454 nm） | 效率器件：PPF : 25 wt% BO5TCz : 1 wt% 发射体<br>寿命器件：**切换为双极主体 SiTrzCz2 : 1 wt% 二元器件** | $1000\text{ cd m}^{-2}$ **实测**；并按 $n = 1.75$ 外推至 $100\text{ cd m}^{-2}$ | **LT50** | $1000\text{ cd m}^{-2}$ 实测：**5.8 h $\to$ 10.2 h (1.76×)**<br>$100\text{ cd m}^{-2}$ 外推：**326 h $\to$ 574 h**（对比轻度氘代 DBN-NaPh-d 仅 1.1×） | 寿命与高效率器件**架构不同**；**LT50 终点不可直接与 LT80/LT95 等价比较** `[Wiki: quan-pab-deuteration, deuteration-lifetime-location | PDF: quan-pab-deuteration.pdf#page=6]` |
| **Huang 等 2023（预印本）**<br>**5CzBN/5tCzBN** 全氘代 | D–A 型蓝光敏化剂/发射体全氘代（470–476 nm） | 直接器件：20 wt% 掺杂于 SiCzCz:SiTrzCz2 (53:27)<br>TSF 器件：加入 1 wt% $\nu$-DABNA 终端（468 nm） | $1000\text{ cd m}^{-2}$ **实测**（恒流） | **LT80** | 直接器件：**5CzBN: 74 $\to$ 210 h (2.84×)**；**5tCzBN: 390 $\to$ 949 h (2.43×)**<br>TSF：**398 h (TSF-A) / 1365 h (TSF-B)** | 属于 **D–A 骨架全氘代**，EQE 同步由 25.8%/26.0% 升至 29.0%/29.2%；TSF 寿命提升包含 $\nu$-DABNA 快辐射消耗与能量转移效应 `[Wiki: huang-2023-perdeuteration-preprint, deuteration-isotope | PDF: huang-2023-perdeuteration-preprint.pdf#page=7-9, Table 2]` |
| **Jung 等 2023**<br>**DPA-BO** 系列 | 给体/受体定点氘代敏化剂（敏化 BN3 572 nm 或 t-Bu-v-DABNA 461–462 nm） | 15 wt% 敏化剂 + 10 wt% BN3（或 1 wt% t-Bu-v-DABNA）于 mCBP | **外推投影（projected）**亮度：BN3 组标称 $1000\text{ cd m}^{-2}$；蓝光组正文称 $100\text{ cd m}^{-2}$，图 6/表 3 表注标为 $1000\text{ cd m}^{-2}$ | BN3：**LT90**<br>蓝光：**LT50** | BN3 LT90：**12.3 h (DPA-BO) $\to$ 15.4 h (d-DPA-BO, 1.25×) $\to$ 19.1 h (DPA-d-BO, 1.55×) $\to$ 23.4 h (d-DPA-d-BO, 1.90×)**<br>蓝光 LT50：**19.7 $\to$ 27.3 h (1.39×)** | 属于**外推投影寿命**而非直接实测；同篇内蓝光与黄红光**寿命终点（LT50 vs LT90）不同**，且蓝光初始亮度标注存在 $100\text{ vs }1000\text{ cd m}^{-2}$ 内部口径冲突 `[Wiki: jung-2023-deuterated-sensitizer | PDF: jung-2023-deuterated-sensitizer.pdf#page=7-9, Table 3]` |
| **Chen 等 2025**<br>**tCzPAzBN-d10** | 蓝光氮杂七元环 MR-TADF 外围定点氘代 | **专门寿命器件**（SI Fig. S11/Table S13，独立于表 2 效率及 DMACPTC 超荧光器件） | $1000\text{ cd m}^{-2}$ | **LT50** | 相对未氘代 tCzPAzBN 报道 **14 倍**提升，**LT50 = 86 h** | **不可把表 2 的效率/超荧光堆叠直接套用于 86 h 寿命器件**；需以 SI 专门寿命堆叠内同配对为准 `[Wiki: chen-2025-azepine-blue, targeted-donor-azepine-deuteration | PDF: chen-2025-azepine-blue.pdf#page=9-10]` |
| **Lee 等 2025**<br>**Di-Pt-CH3** vs **Di-Pt-CD3** | 双核 Pt(II) 磷光敏化剂甲基氘代（敏化 $\nu$-DABNA 为 A3/C3） | 混合主体磷光（B1/C1）与 $\nu$-DABNA 敏化（A3/C3）架构 | $1000\text{ cd m}^{-2}$ 恒流 | **LT（PhOLED 对比轴）** | 磷光器件：**Di-Pt-CD3 (C1) 为 Di-Pt-CH3 (B1) 的 2.6 倍**（而 C1 为 Ir(cb)$_3$ A1 的 4.7 倍） | **4.7× 反映的是金属敏化剂替换轴（Ir $\to$ Pt）**，只有 **2.6×** 属于氘代效应轴 `[Wiki: lee-2025-dipt-deuterated-sensitizers | PDF: lee-2025-dipt-deuterated-sensitizers.pdf#page=7]` |

**跨文献剥离四原则总结**：
1. **剥离器件架构变更**：同一论文中“高效率超荧光/敏化架构”与“专门老化架构”常更换主体（如 `PPF` $\to$ `SiTrzCz2`、`mCBP` $\to$ `SiCzCz:SiTrzCz2`）或传输层；唯有完全共享同一堆叠的对照（如 Wang 2024 的 3.4/5.7/24.3 h、Jhun 2025 的 1/1D）才能计算纯氘代倍率，如 Wang 2024 的 97.1 h 必须剔除架构红利。
2. **剥离初始亮度 $L_0$ 差异**：$5000\text{ cd m}^{-2}$ 实测（Quan 2025 PSF）、$3000\text{ cd m}^{-2}$（Polaron 2024）、$1000\text{ cd m}^{-2}$ 与 $100\text{ cd m}^{-2}$ 下的老化时间不可跨档直接比较。
3. **剥离寿命衰减终点**：在恒流衰减曲线初期往往呈快速衰退（如极化子陷阱积累引起的早期陡降），**LT95**（仅衰降 5%）、**LT90**、**LT80** 与 **LT50**（衰降 50%）的绝对数值与相对倍数不具有线性换算关系（例如 Jhun 2025 测 LT95，Quan 2025 与 Wang 2024 测 LT80，Quan PAB 与 Chen 2025 测 LT50）。
4. **剥离亮度加速外推口径**：实测值与按经验公式 $\text{LT}(L_{\text{target}}) = \text{LT}(L_0) \times (L_0 / L_{\text{target}})^n$ 算得的“投影值（projected）”必须分列（如 Quan 2025 设 $n=1.7$ 将 5000 $\to$ 1000 cd m$^{-2}$；Quan PAB 设 $n=1.75$ 将 1000 $\to$ 100 cd m$^{-2}$；Jung 2023 投影值及蓝光 $100/1000\text{ cd m}^{-2}$ 标注冲突）。加速因子 $n$ 本身随材料老化机理与滚降而变，假设 $n$ 外推极易人为放大器件寿命表现。