### 一、激子动力学/光解稳定性与器件实测寿命的脱钩及自由基阳离子主导降解机理

#### 1. 同架构器件老化中激子动力学、滚降与光解量子产率对 LT95 的预测失效

在针对蓝光 1,4-氮硼杂芳烃（1,4-azaborine）MR-TADF 发射体的严格同架构对比实验（Jhun 等，*Nat. Commun.* 2025；Wiki `jhun-2025-degradation`；`jhun-2025-degradation.pdf#page=2–4`）中，作者在同一叠层架构（ITO / 3 wt% NDP 掺杂 BCFA 10 nm / BCFA 135 nm / oCBP 5 nm / mCPD 5 nm / 1.5 wt% MR-TADF 掺杂剂 : HT 主体 : ET 主体 [6:4 vol] 40 nm / mCP-2CN 10 nm / DBFPO:LiQ 30 nm / LiQ 9 nm / Al 100 nm）下评估了 4 种蓝光 MR-TADF 分子（**1**、**2 = ν-DABNA**、**3**、**4 = t-DABNA**）。综合光物理（2 wt% PMMA 膜，300 K）、溶液单色光光解（Ar 饱和 THF，100 μM，450 nm 单色光照射，光通量 $4.0 \times 10^8\text{ Einstein s}^{-1}$，HPLC 定量）与恒流器件老化结果（`jhun-2025-degradation.pdf#page=3` Table 1–2、`#page=4`）：

| 化合物 | $\lambda_{\mathrm{em}}$ (PMMA / EL) [nm] | $\Phi_{\mathrm{PL}}$ [%] | $\tau_{\mathrm{DF}}$ [$\mu$s] | $k_{\mathrm{RISC}}$ [$10^5\text{ s}^{-1}$] | EQE$_{\max}$ / EQE$_{1000}$ [%] | $\Phi_{\mathrm{deg}}$ (450 nm 光解) [%] | 氧化电解法拉第产率 ($\text{FY}_{\mathrm{ox}}$) [%] | 计算环化能垒 $\Delta G^\ddagger_{\mathrm{cyc}}$ [kcal mol$^{-1}$] | 实测器件 LT95 ($L_0=1000\text{ cd m}^{-2}$ / $5\text{ mA cm}^{-2}$) [h] |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | 471 / 474 | 96 | 78 | 1.8 | 25.1 / 12.3 | 0.29 | 37 | 38.56 | **4.3** / 5.4 |
| **2 (ν-DABNA)** | 467 / 474 | 98 | 3.8 | 6.2 | 23.7 / 17.4 | 0.92 | 46 | 37.19 | **3.2** / 3.3 |
| **3** | 461 / 465 | 98 | 28 | 4.1 | 26.7 / 16.8 | 0.68 | 59 | 36.61 | **2.9** / 3.3 |
| **4 (t-DABNA)** | 459 / 462 | 100 | 111 | 1.1 | 22.5 / 5.8 | 0.22 | 79 | 35.00 | **0.60** / 2.6 |

*注：PMMA 膜 FWHM 为 $775\text{–}1130\text{ cm}^{-1}$，器件 EL FWHM 为 $890\text{–}1300\text{ cm}^{-1}$（未直接按 nm 并列，$\text{CIE}_y$ 均接近 0.10–0.17）；$k_{\mathrm{RISC}}$ 按 $\Phi_{\mathrm{total}}\cdot k_{\mathrm{PF}}\cdot k_{\mathrm{DF}}/k_r^{S_1}$ 计算，氧化电位 $E_{\mathrm{ox}}$ 为 $0.90\text{–}0.98\text{ V vs SCE}$（`jhun-2025-degradation.pdf#page=2–3`）。*

上述配对数据清晰证明**延迟寿命 $\tau_{\mathrm{DF}}$、$k_{\mathrm{RISC}}$、EQE 滚降幅度与单色光光解量子产率 $\Phi_{\mathrm{deg}}$ 均无法预测器件 LT95 排序**：
1. **$\tau_{\mathrm{DF}}$、$k_{\mathrm{RISC}}$ 与效率滚降的脱钩**：**2 (ν-DABNA)** 拥有全系列最短的延迟寿命（$\tau_{\mathrm{DF}} = 3.8\text{ }\mu\text{s}$）、最快的 $k_{\mathrm{RISC}}$（$6.2 \times 10^5\text{ s}^{-1}$）和最小的 EQE 滚降（由 23.7% 仅降至 17.4%），但其在 $L_0 = 1,000\text{ cd m}^{-2}$ 下的 LT95（3.2 h）不仅短于滚降显著更大的 **1**（$\tau_{\mathrm{DF}} = 78\text{ }\mu\text{s}$，EQE 从 25.1% 跌至 12.3%，LT95 = 4.3 h），在 $5\text{ mA cm}^{-2}$ 等电流测试下也仅为 3.3 h（同样短于 **1** 的 5.4 h，并与 **3** 的 3.3 h 持平）；此外，**1**、**3**、**4** 均表现出明显的 EQE 滚降，但 LT95 相差高达 7 倍以上（4.3 h vs 2.9 h vs 0.60 h）（`jhun-2025-degradation.pdf#page=3–4`）。类似地，Mamada 等比较的 4 种蓝光 TADF 材料（20 wt% 掺杂于 mCBP）中，延迟寿命最长（5.7 μs）的 **3Cz2DPhCzBN** 反而具有最长 LT95（200 h），而 $\tau_{\mathrm{DF}}$ 更短的 **2Cz2PhCz2BN**（4.1 μs，0.3 h）、**4PhCz2BN**（1.6 μs，1.3 h）和 **HDT-1**（2.9 μs，29 h）均更短（Wiki `mamada-blue-tadf-durability`；`mamada-blue-tadf-durability.pdf#page=8, 11`）。
2. **溶液单色光光解量子产率 $\Phi_{\mathrm{deg}}$ 的反位脱钩**：**1–4** 的 $\Phi_{\mathrm{deg}}$ 全部低于 1%（0.22%–0.92%），比极化子电解产率低约两个数量级；且光解排序（$\mathbf{2}\ [0.92\%] > \mathbf{3}\ [0.68\%] > \mathbf{1}\ [0.29\%] > \mathbf{4}\ [0.22\%]$）与器件寿命完全错位——光解最稳定的 **4**（0.22%）器件寿命最短（0.60 h），而光解最不稳定的 **2**（0.92%）寿命为 3.2 h（`jhun-2025-degradation.pdf#page=3–4`）。在同课题组对 TADF 敏化荧光（TAF-OLED）的研究中（Moon 等，*Adv. Opt. Mater.* 2024；Wiki `polaron-2024-sensitizer-aging`；`polaron-2024-sensitizer-aging.pdf#page=7–8` Table 1），纯荧光终端 **TBRb** 的单线态与三线态光解量子产率分别为 $\Phi_1 = 2.3\%$ 与 $\Phi_3 = 12\%$（由 Ir4 敏化测定），远高于 **DABNA-1**（$\Phi_1 = 0.39\%$）与 **DABNA-2**（$\Phi_1 = 0.29\%$），但向 TBRb 发光层中加入 20 wt% DABNA-1/2 反而大幅缩短了器件寿命。

---

#### 2. 决定器件寿命的带电活性物种、分子内反应路径与副产物效应

1. **主导活性物种——空穴俘获产生的自由基阳离子（$\text{D}^{\bullet+}$ / $\text{M}^{\bullet+}$，正极化子）**：
   - 在能级与载流子输运层面，**1–4** 相对于 HT 主体具有 $0.4\text{–}0.5\text{ eV}$ 的空穴俘获驱动力，而其 LUMO 能级对电子主要表现为散射而非深俘获。器件理想因子 $\eta = [(k_{\mathrm{B}}T/q)\cdot(\partial\ln J/\partial V)]^{-1}$ 均大于 2，单空穴器件（HOD）显示出强烈的掺杂剂依赖性空穴俘获电流衰减（空穴俘获程度排序：$\mathbf{2} > \mathbf{4} \sim \mathbf{3} > \mathbf{1}$），而单电子器件（EOD）几乎无电流变化（`jhun-2025-degradation.pdf#page=4`）。在 **DABNA-1/TBRb** 体系中，10 V 下 20 wt% DABNA-1 单空穴器件中受俘获空穴通量占比 $\Phi_{\mathrm{trap}}/\Phi_0$ 亦高达 67%（`polaron-2024-sensitizer-aging.pdf#page=8`）。
   - 相比激发态，**1–4** 的自由基阳离子在阳极氧化整体电解下表现出高出两个数量级的不稳定性（$\text{FY}_{\mathrm{ox}} = 37\%\text{–}79\%$ vs $\Phi_{\mathrm{deg}} = 0.22\%\text{–}0.92\%$）（`jhun-2025-degradation.pdf#page=3–4`）。

2. **分子内化学反应路径——氧化引发的分子内脱氢环化与氢原子转移（HAT）级联**：
   - **实验产物确证**：对 **4** 的氧化电解产物进行正离子 ESI-MS（检出 $m/z = 810.51\text{ amu}$，对应 $[\mathbf{4}-2\text{H}]$）、$^1\text{H}$ NMR（300 MHz, CD$_2$Cl$_2$）及化学氧化（1 equiv $\text{FeCl}_3$）与光谱电化学对照（500–700 nm 宽可见吸收带），并与独立合成的不对称环化参照物 **4′**（$0.80\text{ V vs SCE}$ 氧化）完全匹配；在 **2 (ν-DABNA)** 电解液中还检出了单、双、三及四环化多步脱氢产物（`jhun-2025-degradation.pdf#page=4, 6` Fig. 4）。
   - **DFT 机理与决速步**（B3LYP-D3/Def2-TZVP//B3LYP-D3/Def2-SVP，截断模型 $\text{M}^{\bullet+}$ 与 $\text{Host}$ / $\text{Host}^{\bullet+}$ 反应；`jhun-2025-degradation.pdf#page=5–7` Fig. 5–6、Table 3）：
     - 首先排除单分子直接断键：移除 HOMO（芳环间具反键特征）上一个电子后，碳–碳单键键级升高、解离能反而增大，因此单分子 C–C 键均裂不可行。
     - **决速步（路径起始）**：$\text{M}^{\bullet+}$（**A**, 0.00 kcal/mol）发生**分子内自由基环化**——被氧化的氮硼杂芳环核心（保留正电荷）向邻近中性悬挂苯环（转移自旋密度）进行自由基加成，经过渡态 **A-TS**（$\Delta G^\ddagger_{\mathrm{cyc}} = 37.42\text{ kcal/mol}$）形成环化中间体 **B**（$31.78\text{ kcal/mol}$）。
     - **主导后续路径（path c）**：**B** 与空穴传输主体自由基阳离子 $\text{Host}^{\bullet+}$ 结合形成加合物 **C**（$23.76\text{ kcal/mol}$），经极低过渡态 **C-TS**（$26.16\text{ kcal/mol}$，该步能垒仅 $2.4\text{ kcal/mol}$）发生不可逆的自由基耦合**氢原子转移（HAT）**，高度放能地生成闭壳层阳离子 $[\text{M}-\text{H}]^+$ 与 $[\text{HostH}]^+$（$-4.62\text{ kcal/mol}$）；随后由中性 **Host** 夺取质子（经 **E-TS** $4.84\text{ kcal/mol}$，步垒 $8.7\text{ kcal/mol}$）得到最终脱氢环化产物 $[\text{M}-2\text{H}]$（总反应自由能 $\Delta G = -9.60\text{ kcal/mol}$）。相比之下，无 $\text{Host}^{\bullet+}$ 参与的 $\text{Host}$ 直接去质子化（path a, **C′-TS1** = $46.42\text{ kcal/mol}$）、$\text{Host}$ 直接 HAT（path b, **C′-TS2** = $54.40\text{ kcal/mol}$）或 $\text{Host}^{\bullet+}$ 向 $\text{M}^{\bullet+}$ 加成 H 原子（path d, $\Delta G^\ddagger \approx 47\text{–}53.1\text{ kcal/mol}$）在动力学上均明显受阻。
     - 对 **1–4** 真实分子计算的 $\Delta G^\ddagger_{\mathrm{cyc}}$ 依次为 **1** ($38.56$) $>$ **2** ($37.19$) $>$ **3** ($36.61$) $>$ **4** ($35.00\text{ kcal/mol}$)，直接对应由自由基自旋离域（**2** 共轭最广、反应位点 Mulliken 自旋密度最低，**4** 最定域）及二芳胺对正电荷的稳定化效应决定的反应活性排序（`jhun-2025-degradation.pdf#page=7–8` Table 3）。

3. **副产物对载流子传输的影响机制**：
   - 环化脱氢副产物并非传统假说的“猝灭激子或非辐射复合中心”：参照化合物 **4′** 仍具有强荧光（PL 仅相对 **4** 红移 30 nm），且 **1–4** 器件老化至 LT80 与 LT50 时的 EL 光谱与初始器件几乎一致（`jhun-2025-degradation.pdf#page=7`）。
   - 真正导致亮度衰减的是**载流子陷阱效应**：循环伏安与电化学测试表明 **4′** 的 **HOMO 能级比母体 4 更浅**，因此会在发光层内捕获空穴形成稳定的**电荷载流子陷阱**；器件在 LT80/LT50 时电流密度显著下降、工作电压随老化持续上升，进而引起亮度、功率效率与 EQE 的同步衰退（`jhun-2025-degradation.pdf#page=7–8`）。

---

#### 3. 可定量预测器件寿命排序的电化学实验指标

- **核心预测指标**：**氧化恒电位整体电解法拉第产率（Faradaic yield for oxidative bulk electrolysis, $\text{FY}_{\mathrm{ox}}$）**——即在 Ar 饱和 THF 电解液（$100\text{ }\mu\text{M}$ 掺杂剂 + $0.10\text{ M TBAPF}_6$，Pt 网工作电极、Pt 丝对电极、$\text{Ag/AgNO}_3$ 参比电极）中于各分子氧化平台附近（$0.98\text{–}1.04\text{ V vs SCE}$）恒电位电解时，经 HPLC 定量得到的**“材料氧化消耗摩尔数与总转移电子摩尔数之比”**（`jhun-2025-degradation.pdf#page=3–5` Fig. 3、Table 1）。
- **定量排序与动力学耦合**：**1–4** 的 $\text{FY}_{\mathrm{ox}}$ 依次为 **1 (37%) $<$ 2 (46%) $<$ 3 (59%) $<$ 4 (79%)**，与器件实测 LT95（**4.3 h $>$ 3.2 h $>$ 2.9 h $>$ 0.60 h**）呈清晰的**负线性相关**；在伪一级动力学框架 $\text{rate} = k[\text{D}^{\bullet+}] = \exp(-E_a/k_{\mathrm{B}}T)[\text{D}^{\bullet+}]$ 下，**1** 同时具备最低的 $\text{FY}_{\mathrm{ox}}$（最大 $\Delta G^\ddagger_{\mathrm{cyc}}$）与最低的空穴俘获密度 $[\text{D}^{\bullet+}]$，因而获得最长 LT95，而 **4** 兼具最高 $\text{FY}_{\mathrm{ox}}$ 与高空穴俘获密度因而最先失效（`jhun-2025-degradation.pdf#page=4–5`）。
- **体系外延验证**：在 `polaron-2024-sensitizer-aging.pdf#page=7–8` Table 1（200 μM，1.01–1.09 V vs SCE）中，**TBRb** 的 $\text{FY}_{\mathrm{ox}}$ 仅为 **2.1%**（$\text{FY}_{\mathrm{red}} = 15\%$），而 **DABNA-1** 与 **DABNA-2** 的 $\text{FY}_{\mathrm{ox}}$ 高达 **82%** 与 **75%**（$\text{FY}_{\mathrm{red}}$ 为 4.3% 与 0.84%）；在进一步对比 3 种 D-A 型 TADF 敏化剂（**4CzIPN** $\text{FY}_{\mathrm{ox}}/\text{FY}_{\mathrm{red}} = 6.0\%/12\%$、**DMAC-TRZ** $73\%/18\%$、**DMAC-DPS** $88\%/24\%$）时，TBRb 超荧光器件的 LT90（初始 $3,000\text{ cd m}^{-2}$）同样受敏化剂极化子电解法拉第产率单调支配。

---

### 二、同位素效应级别与跨文献氘代寿命增益的对账

#### 1. 模型发射体 1 vs 1D 的同位素效应幅度、级别与机理本质

Jhun 等以极化子最稳定的 **1** 为母体合成了氘代衍生物 **1D**（ESI-MS 示 $\text{C}_{54}\text{H}_{10}\text{D}_{27}\text{BN}_2$ 对应峰，氘代度约 80%；2 wt% PMMA 中 $\lambda_{\mathrm{em}} = 473\text{ nm}$、$\Phi_{\mathrm{PL}} = 94\%$、$\tau_{\mathrm{DF}} = 62\text{ }\mu\text{s}$、$E_{\mathrm{ox}} = 0.95\text{ V vs SCE}$，与 **1** 高度相近；`jhun-2025-degradation.pdf#page=3, 10` Table 1）：
- **定量电化学降解与器件老化幅度**（`jhun-2025-degradation.pdf#page=8–9` Fig. 7）：
  - 氧化整体电解（$1.04\text{ V vs SCE}$）中，**1D** 的 $\text{FY}_{\mathrm{ox}}$ 为 **30%**，仅比 **1**（**37%**）降低约 7 个百分点（相对降幅约 **18.9%**）；
  - 在完全相同的多叠层 OLED 架构（$L_0 = 1,000\text{ cd m}^{-2}$ 恒流）中，**1D** 器件的 LT95 约为 **4.3 h**，较同批次 **1** 仅提升**约 20%（约 1.2 倍）**（注：超出实验误差范围 $\pm 0.1\%$；主文仅在 Fig. 7f 与正文给出相对 **1** 提升约 20% 至 ~4.3 h，同批次 **1** 精确小数及 Supplementary Table 3 未附于主文 14 页 PDF 内，当前通道未记载该底层细分表值）。
- **同位素效应级别与决速步本质**：
  - 这一温和增益属于**二级动力学同位素效应（secondary kinetic isotope effect, secondary KIE）**，DFT 计算得出 **1 → 1D** 在环化过渡态 **A-TS** 的振动自由能校正差值仅为 **$\Delta\Delta G^\ddagger_{\mathrm{cyc}} = 0.06\text{ kcal mol}^{-1}$**，理论预测 **$\text{KIE} = 1.1$**（`jhun-2025-degradation.pdf#page=8`）。
  - **为何未出现显著一级 KIE（通常 $k_{\mathrm{H}}/k_{\mathrm{D}} \sim 2\text{–}7$）**：因为**该自由基阳离子降解路径的决速步（**A → A-TS → B**）是氧化核心与邻近苯环之间新 C–C $\sigma$ 键的分子内环化成键过程，决速步过渡态中并不直接发生 C–H/C–D 键的断裂或生成**。真正涉及 C–H/C–D 断键的分子间 HAT 步骤（**C → C-TS**，步垒仅 $2.4\text{ kcal mol}^{-1}$）和去质子化步骤（**E → E-TS**，步垒 $8.7\text{ kcal mol}^{-1}$）均发生在决速步之后且为高度放能（$-4.62$ 至 $-9.60\text{ kcal mol}^{-1}$）的不可逆快步骤，因此其 C–D 键零点能差异几乎无法通过速率方程传递到宏观表观降解速率上。

---

#### 2. 与跨文献 1.7 倍至 7 倍以上氘代寿命增益的对账：是否矛盾及必须剥离的口径边界

**结论：并不矛盾。** 器件表观寿命倍数（$\mathrm{LT}_{\mathrm{D}}/\mathrm{LT}_{\mathrm{H}}$）并非单一基元化学反应的同位素速率比（$k_{\mathrm{H}}/k_{\mathrm{D}}$），而是**多降解通道、非辐射振动耦合、载流子平衡/堆积密度以及测量与外推口径**的叠加结果：
1. **机理与主导通道差异**：当器件退化主要由“C–C 环化为决速步”的自由基阳离子氧化主导时（如 **1 vs 1D**），氘代仅提供 1.1–1.2 倍二级 KIE；而在其他骨架/架构中，若主导降解通道切换为**以 C–H 断键/质子夺取/自由基氢转移本身为决速步**、或**高频 C–H 振动诱导的高激发态无辐射内转换与键解离**、抑或氘代显著改变了**薄膜堆积密度与双极载流子注入平衡**（如 Wang 等测得密度上升且 $J_{\mathrm{EOD}}/J_{\mathrm{HOD}}$ 趋近于 1），则可产生 1.7 倍至 7 倍以上的综合增益。
2. **跨文献对账表与必须剥离的口径边界**（综合 Wiki 各专题与 PDF 原页核查）：

| 文献出处（Wiki slug / PDF 页码） | 同位素配对与氘代对象 | 器件架构 / 发光层与发光通道 | 寿命终点与测试/外推口径 | 实测或报道寿命数值及倍率 | 跨文献整合必须剥离的混杂变量 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `jhun-2025-degradation` / `jhun-2025-degradation.pdf#page=8` | **1** vs **1D**（MR-TADF 模型，~80% 全氘代） | 严格同架构 1.5 wt% 掺杂双主体蓝光 | **LT95**，实测 $L_0=1,000\text{ cd m}^{-2}$ 恒流 | **1D** $\approx 4.3\text{ h}$（**~1.2 倍**，+20%） | 无架构/亮度变更；自由基阳离子 C–C 环化决速 $\rightarrow$ 二级 KIE（理论 1.1）。 |
| `wang-2024-deuterated-dbf` / `wang-2024-deuterated-dbf.pdf#page=9–11` (Table 3) | **1** (H) → **2** (DBF 氘代) → **3** (DBF+BN 核心均氘代) | `mCBP : 7.5 wt% 5TCzBN : 1 wt% 终端` 绿光 TSF（与效率表 `PhCzBCz` 架构不同） | **LT80**，$35\text{ mA cm}^{-2}$ 恒流加速老化后折算 $1,000\text{ cd m}^{-2}$（主文未明示加速因子 $n$） | **3.4 h → 5.7 h (1.68×) → 24.3 h (7.15×)**（正文一处误印 3.1 h） | ① **97.1 h**（28.6×）换用了 `BCFN / SiCzCz:SiTrzCz2 / mSiTrz` 4 掺杂复合主体与传输层，必须剥离；② 同架构内 EQE$_{1000}$ 同步由 14.1%→15.2%→19.9%（滚降 41.3%→30.2%），薄膜密度从 1.184 增至 $1.325\text{ g cm}^{-3}$ 且 EOD/HOD 电流比在 **3** 接近 1（载流子平衡改变）。 |
| `quan-2025-deuterated-odabna` / `quan-2025-deuterated-odabna.pdf#page=7–8` (Table 2) | **ω′-DABNA** vs **ω′-DABNA-D**（三硼 MR 部分氘代） | ① 二元非敏化绿光<br>② 引入 **Ir(ppy)$_3$** 磷光敏化 | **LT80**：① 实测 $L_0=1,000\text{ cd m}^{-2}$；② 实测 $L_0=5,000\text{ cd m}^{-2}$ 并用 $n=1.7$ 外推至 $1,000\text{ cd m}^{-2}$ | ① **188 → 321 h (1.71×)**<br>② $5000\text{ cd m}^{-2}$ 实测 **236 → 394 h (1.67×)**；外推 $1000\text{ cd m}^{-2}$ 为 **3,641 → 6,078 h** | ① 二元 vs Ir(ppy)$_3$ 敏化属于架构跃迁（非氘代本身贡献 3,641 h）；② 实测 $5,000\text{ cd m}^{-2}$ 与 $n=1.7$ 外推 $1,000\text{ cd m}^{-2}$ 不得混用；③ 轻度氘代对照 **DBN-NaPh-d/DBN-NaPh** 仅 1.1×。 |
| `huang-2023-perdeuteration-preprint` / `huang-2023-perdeuteration-preprint.pdf#page=7–9` (Table 2) | **5CzBN / D-5CzBN** 与 **5tCzBN / D-5tCzBN**（**TADF 敏化剂**全氘代） | ① 直接器件（SiCzCz:SiTrzCz2:20 wt%）<br>② **TSF-A/B**（+1 wt% **ν-DABNA**） | **LT80**，实测 $L_0=1,000\text{ cd m}^{-2}$ 恒流 | ① **74 → 210 h (2.84×)**；**390 → 949 h (2.43×)**<br>② TSF-A **398 h**、TSF-B **1,365 h** | ① 氘代对象是 D-A 型敏化剂而非 MR-TADF 终端；② TSF-A/B 相对直接器件的增益（如 210→398 h）是引入 1 wt% 窄带快速辐射终端 **ν-DABNA** 的架构增益，不可计入氘代倍数。 |
| `quan-pab-deuteration` / `quan-pab-deuteration.pdf#page=6` | **PAB** vs **PAB-d**（深蓝 MR） | 专换 `mCBP / SiTrzCz2:1 wt% 终端` 寿命栈（不同于效率表的 `PPF` 或 `PPF:BO5TCz`） | **LT50**，实测 $L_0=1,000\text{ cd m}^{-2}$；按 $n=1.75$ 外推至 $100\text{ cd m}^{-2}$ | 实测 **5.8 → 10.2 h (1.76×)**；外推 $100\text{ cd m}^{-2}$ **326 → 574 h** | ① 效率器件与寿命器件的主体/阻挡层/是否敏化完全不同；② 终点为 **LT50**（非 LT80/LT95）且含 $100\text{ cd m}^{-2}$ 外推值。 |
| `jung-2023-deuterated-sensitizer` / `jung-2023-deuterated-sensitizer.pdf#page=7–9` (Table 3) | **DPA-BO** 供/受体定点氘代（**TADF 敏化剂**） | mCBP 主体 + 15 wt% 敏化剂 + ① 10 wt% **BN3** 或 ② 1 wt% **t-Bu-v-DABNA** | ① **BN3**：**LT90**（投影 $1,000\text{ cd m}^{-2}$）<br>② **t-Bu-v-DABNA**：**LT50**（**口径冲突**：正文第 7 页标 $100\text{ cd m}^{-2}$，Table 3 注 i 标投影 $1,000\text{ cd m}^{-2}$） | ① **12.3 → 15.4 (1.25×) → 19.1 (1.55×) → 23.4 h (1.90×)**（无敏化 BN3 为 1.1 h）<br>② **19.7 → 27.3 h (1.39×)** | ① 相对无敏化 BN3（1.1 h）的 21.3× 是敏化机制收益，纯氘代贡献为 1.90×；② 蓝光系列同时存在 LT50 终点差异及 $100$ vs $1,000\text{ cd m}^{-2}$ 表述冲突。 |
| `targeted-donor-azepine-deuteration` / `chen-2025-azepine-blue.pdf#page=9–10` (Table 2) | **tCzPAzBN** vs **tCzPAzBN-d10**（给体定点氘代） | 效率表用 `mCPCN:2%`（EQE 35.2%）或 `+20% DMACPTC`（40.1%）；寿命测试采用 **SI 专门稳定性堆栈** | **LT50**，$1,000\text{ cd m}^{-2}$ | **86 h**（文中报道相对未氘代对照组为 **14 倍**） | **86 h / 14 倍**来自专门优化的寿命架构（SI Fig. S11/Table S13，主文未列未氘代绝对小时数及层序配方），不可与 35.2%/40.1% 效率器件拼接。 |
| `bnpczphd-2026-deuterated-donor` / `bnpczphd-2026-deuterated-donor.pdf#page=3–4` | **BN-pCzPh** vs **BN-pCzPhD**（给体靶向氘代绿光） | 固定 6 wt% 直接绿光器件 | **LT50**，$1,000\text{ cd m}^{-2}$ | **1.43 → 3.73 h (2.61×)** | 虽为严格同架构对比，但无敏化器件在 $1,000\text{ cd m}^{-2}$ 下 EQE 严重滚降至 14.7%（**BN-pCzPh** 13.5%），且采用 **LT50** 口径。 |
| `lee-2025-dipt-deuterated-sensitizers` / `lee-2025-dipt-deuterated-sensitizers.pdf#page=6–7` | **Di-Pt-CH3** vs **Di-Pt-CD3**（双核 Pt 磷光敏化剂甲基氘代） | `SiCzCz:SiTrzCz2` 混合主体，磷光器件（B1/C1）与 **ν-DABNA** 敏化（C3 vs A3 Ir(cb)$_3$） | $L_0=1,000\text{ cd m}^{-2}$（主文 Fig. 4g–i 未明示具体 LT 阈值百分比，底层数值记于 SI Table S6，当前通道未记载该项） | C1/B1（纯氘代）：**2.6×**；C1/A1：**~4.7×**；C3/A3：**6.4×** | **4.7×** 与 **6.4×** 混入了金属敏化剂更换（**Ir(cb)$_3$ → 双核 Pt**），纯氘代贡献应仅看 **C1/B1 的 2.6×**（且 C3 未与 B3 直接比对）。 |
| `song-2026-anthracene-tsct` / `song-2026-anthracene-tsct.pdf#page=9` (Table 2) | **U-NBN-tCz / D-U-NBN-tCz** 与 **U-OBN-tCz / D-U-OBN-tCz**（蒽桥氘代） | BH02 主体 + 3 wt% 掺杂 **TTU 上转换器件**（EQE ~8–9%，不同于约 20% 的 DPEPO 器件） | **LT80**，实测 $L_0=1,000\text{ cd m}^{-2}$ | **24.17 → 93.9±10.0 h (3.89×)**；**44.52 → 147.0±12.0 h (3.30×)** | 属于三线态-三线态上转换（**TTU**）低 EQE 专用架构，不可与高 EQE 超荧光/TADF 架构混比。 |

**跨文献综合剥离准则**：汇总整合氘代寿命增益时，必须严格剥离四大混杂维度——
1. **器件架构与激发/能量转移通道变更**：如将双元/非敏化换为磷光敏化（`quan-2025-deuterated-odabna`）、TADF 敏化（`huang-2023-perdeuteration-preprint`、`jung-2023-deuterated-sensitizer`）、更换金属敏化剂（`lee-2025-dipt-deuterated-sensitizers`）、更换四掺杂复合主体/传输层（`wang-2024-deuterated-dbf` 的 97.1 h 与 `quan-pab-deuteration` 的寿命栈）或另设专门寿命堆栈（`chen-2025-azepine-blue`）；同时须辨析氘代导致的**载流子迁移率平衡/薄膜密度与 EQE 变化**（相同亮度下驱动电流密度下降本身就会降低电应力剂量）。
2. **初始亮度 $L_0$ 差异**：如 $100\text{ cd m}^{-2}$、$1,000\text{ cd m}^{-2}$ 与 $5,000\text{ cd m}^{-2}$ 不可直接横向比对，且须核查表注与正文对 $L_0$ 是否存在口径冲突（`jung-2023-deuterated-sensitizer.pdf#page=7, 9`）。
3. **寿命衰减终点差异（LT95 vs LT80 vs LT50）**：OLED 初期老化常伴随快速非线性衰减段，因此 LT95 极为严苛（如 `jhun-2025-degradation` 的 0.60–4.3 h），而 LT80（`wang-2024`、`quan-2025`、`huang-2023`、`song-2026`）和 LT50（`quan-pab`、`bnpczphd-2026`、`chen-2025`）的绝对小时数与倍率均不可直接跨阈值混排（参见 `oled-stability` 警示）。
4. **实测与亮度/电流加速外推口径**：必须区分恒流实测 $1,000\text{ cd m}^{-2}$（如 `jhun-2025`、`huang-2023`、`quan-2025` 二元组）与高电流/高亮度加速外推（如 `wang-2024` 的 $35\text{ mA cm}^{-2}$ 恒流加速折算但主文未明示 $n$ 值、`quan-2025` Ir(ppy)$_3$ 组从 $5,000\text{ cd m}^{-2}$ 按 $n=1.7$ 外推至 $1,000\text{ cd m}^{-2}$、`quan-pab-deuteration` 从 $1,000\text{ cd m}^{-2}$ 按 $n=1.75$ 外推至 $100\text{ cd m}^{-2}$），不得将外推寿命直接充当同口径实测值比较。

---

### 三、可核查文献出处索引（Arm C：Wiki slug + 原文 PDF 页码/表号）

1. **Wiki `jhun-2025-degradation`** ↔ `jhun-2025-degradation.pdf`（DOI: `10.1038/s41467-024-55620-0`）：`#page=2–3`（Tables 1–2、同架构器件条件）、`#page=4–6`（光解 $\Phi_{\mathrm{deg}}$、电解 $\text{FY}_{\mathrm{ox}}$、HOD/EOD、产物 4′ 鉴定与 DFT 机理路径 a–d）、`#page=7–8`（Table 3 $\Delta G^\ddagger_{\mathrm{cyc}}$、副产物 4′ 浅 HOMO 陷阱效应、**1 vs 1D** 电解与 LT95、$\text{KIE}=1.1$）、`#page=9–10`（Fig. 7 与 1D 合成表征）。
2. **Wiki `polaron-2024-sensitizer-aging`** ↔ `polaron-2024-sensitizer-aging.pdf`（DOI: `10.1002/adom.202302815`）：`#page=7–8`（Table 1、TBRb/DABNA-1/DABNA-2/D-A 敏化剂 $\Phi_1,\Phi_3,\text{FY}_{\mathrm{ox}},\text{FY}_{\mathrm{red}}$ 与空穴俘获占比）。
3. **Wiki `mamada-blue-tadf-durability`** ↔ `mamada-blue-tadf-durability.pdf`：`#page=8`（4 种蓝光材料 LT95）、`#page=11`（Table 1 薄膜延迟寿命）。
4. **Wiki `wang-2024-deuterated-dbf` & `deuteration-lifetime-location`** ↔ `wang-2024-deuterated-dbf.pdf`（DOI: `10.1002/adom.202401391`）：`#page=9–11`（$35\text{ mA cm}^{-2}$ 加速老化、Table 3 1–3 号 LT80、97.1 h 4 掺杂架构、密度与 EOD/HOD 比）。
5. **Wiki `quan-2025-deuterated-odabna` & `deuteration-lifetime-location`** ↔ `quan-2025-deuterated-odabna.pdf`（DOI: `10.1002/anie.202512162`）：`#page=7–8`（Table 2、二元实测 LT80 与 Ir(ppy)$_3$ 敏化 $5,000\text{ cd m}^{-2}$ 实测及 $n=1.7$ 外推）。
6. **Wiki `huang-2023-perdeuteration-preprint` & `deuteration-isotope`** ↔ `huang-2023-perdeuteration-preprint.pdf`（DOI: `10.21203/rs.3.rs-3354760/v1`）：`#page=7–9`（直接器件与 TSF-A/B Table 2 实测 LT80）。
7. **Wiki `quan-pab-deuteration`** ↔ `quan-pab-deuteration.pdf`（DOI: `10.1007/s11426-026-3545-x`）：`#page=5–6`（效率栈 vs `SiTrzCz2` 寿命栈、LT50 及 $n=1.75$ 外推）。
8. **Wiki `jung-2023-deuterated-sensitizer`** ↔ `jung-2023-deuterated-sensitizer.pdf`（DOI: `10.1038/s41467-023-42019-6`）：`#page=7–9`（Table 3、BN3 LT90 与蓝光 LT50 亮度标注口径差异）。
9. **Wiki `targeted-donor-azepine-deuteration` & `chen-2025-azepine-blue`** ↔ `chen-2025-azepine-blue.pdf`（DOI: `10.1039/d5mh01084e`）：`#page=9–10`（Table 2 与专门稳定性堆栈 `tCzPAzBN-d10` LT50 = 86 h）。
10. **Wiki `bnpczphd-2026-deuterated-donor`** ↔ `bnpczphd-2026-deuterated-donor.pdf`（DOI: `10.1039/d6cc01209d`）：`#page=3–4`（6 wt% 直接器件 EQE 与 LT50）。
11. **Wiki `lee-2025-dipt-deuterated-sensitizers`** ↔ `lee-2025-dipt-deuterated-sensitizers.pdf`（DOI: `10.1002/adom.202402230`）：`#page=6–7`（A1/B1/C1、A2/C2、A3/C3 寿命倍率及 Ir/Pt 轴拆分）。
12. **Wiki `song-2026-anthracene-tsct` & `oled-stability`** ↔ `song-2026-anthracene-tsct.pdf`（DOI: `10.1002/adom.71374`）：`#page=9`（Table 2 TTU 器件 LT80）。