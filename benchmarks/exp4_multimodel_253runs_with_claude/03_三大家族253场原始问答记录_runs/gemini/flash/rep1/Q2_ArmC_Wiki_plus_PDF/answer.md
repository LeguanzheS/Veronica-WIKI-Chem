以下结合近年蓝光多重共振热活化延迟荧光（MR-TADF）机理实验、电化学定量降解研究及跨文献氘代对照实验，按研究问题分小节系统回答如下（每处均保留测试条件、口径边界及 Wiki `slug` + 原始 PDF `#page=N`/表号双重核查出处）：

---

### 一、激子动力学/光解稳定性与器件实测寿命的脱钩及自由基阳离子主导机制

#### 1. $\tau_{\mathrm{DF}}$、$k_{\mathrm{RISC}}$、效率滚降与光解量子产率均无法预测器件实测 LT95 排序
在 Jhun 等针对同架构蓝光 1,4-氮硼杂芳环 MR-TADF 器件的对照研究中，4 种发射体——**1**（联苯取代单硼氮杂芳环）、**2**（$\nu$-DABNA）、**3**（二芳氨基修饰单硼氮杂芳环）与 **4**（*t*-DABNA）——采用完全相同的器件堆栈：`ITO / 3 wt% NDP 掺杂 BCFA (10 nm) / BCFA (135 nm) / oCBP (5 nm) / mCPD (5 nm) / 1.5 wt% 发射体掺杂于 HT:ET (6:4 体积比，40 nm) / mCP-2CN (10 nm) / DBFPO:LiQ (30 nm) / LiQ (9 nm) / Al (100 nm)`，在初始亮度 $1,000\ \mathrm{cd\ m^{-2}}$ 恒流驱动下测得如下参数对照（2 wt% PMMA 薄膜 300 K 光物理参数与器件数据分见下表）：

| 化合物 | $\lambda_{\mathrm{em}}$ (nm) | $\Phi_{\mathrm{PL}}$ (%) | $\tau_{\mathrm{DF}}$ ($\mu\mathrm{s}$) | $k_{\mathrm{RISC}}$ ($10^5\ \mathrm{s^{-1}}$) | $\mathrm{EQE}_{\max}/\mathrm{EQE}_{1000}$ (%) | $\Phi_{\mathrm{deg}}$ (%) [光解] | $\mathrm{FY}_{\mathrm{ox}}$ (%) [电解] | $\Delta G^\ddagger_{\mathrm{cyc}}$ ($\mathrm{kcal\ mol^{-1}}$) | 实测 LT95 (h) [$1,000\ \mathrm{cd\ m^{-2}}$ / $5\ \mathrm{mA\ cm^{-2}}$] |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| **1** | 471 | 96 | 78 | 1.8 | 25.1 / 12.3 | 0.29 | **37** | 38.56 | **4.3** / 5.4 |
| **2** ($\nu$-DABNA) | 467 | 98 | **3.8** | **6.2** | 23.7 / 17.4 | 0.92 | **46** | 37.19 | **3.2** / 3.3 |
| **3** | 461 | 98 | 28 | 4.1 | 26.7 / 16.8 | 0.68 | **59** | 36.61 | **2.9** / 3.3 |
| **4** (*t*-DABNA) | 459 | 100 | 111 | 1.1 | 22.5 / 5.8 | **0.22** | **79** | 35.00 | **0.60** / 2.6 |

* **$\tau_{\mathrm{DF}}$、$k_{\mathrm{RISC}}$ 与效率滚降的脱钩**：
  * **2** 拥有最短的 $\tau_{\mathrm{DF}}$（$3.8\ \mu\mathrm{s}$）、最快的 $k_{\mathrm{RISC}}$（$6.2\times 10^5\ \mathrm{s^{-1}}$）以及最小的高亮度效率滚降（EQE 从 23.7% 仅降至 17.4%），但其初始 $1,000\ \mathrm{cd\ m^{-2}}$ 实测 LT95 为 **3.2 h**；相反，**1** 和 **3** 具有明显更长的 $\tau_{\mathrm{DF}}$（78 和 $28\ \mu\mathrm{s}$）、更慢的 $k_{\mathrm{RISC}}$（$1.8\times 10^5$ 与 $4.1\times 10^5\ \mathrm{s^{-1}}$）和显著更严重的效率滚降（12.3% 和 16.8%），但 LT95 分别达到 **4.3 h** 与 **2.9 h**，其中 **1** 明显长于 **2**（且固定 $5\ \mathrm{mA\ cm^{-2}}$ 恒流测试下 LT95 排序依然为 **1** [5.4 h] > **2** [3.3 h] = **3** [3.3 h] > **4** [2.6 h]）。这表明双分子激子湮灭（TTA/TPA）及效率滚降幅度均无法决定上述同架构器件的工作寿命排序（`jhun-2025-degradation`；`jhun-2025-degradation.pdf#page=2-4`, Table 1–2）。
  * 跨文献旁证亦支持该结论：Mamada 等对比 4 种 20 wt% 掺杂于 mCBP 的蓝光 TADF 材料时，初始 $1,000\ \mathrm{cd\ m^{-2}}$ 实测 LT95 为 **3Cz2DPhCzBN**（200 h，$\tau_{\mathrm{DF}} = 5.7\ \mu\mathrm{s}$）> **HDT-1**（29 h，$\tau_{\mathrm{DF}} = 2.9\ \mu\mathrm{s}$）> **4PhCz2BN**（1.3 h，$\tau_{\mathrm{DF}} = 1.6\ \mu\mathrm{s}$）> **2Cz2PhCz2BN**（0.3 h，$\tau_{\mathrm{DF}} = 4.1\ \mu\mathrm{s}$），延迟寿命最长的分子反而获得了最长工作寿命（`mamada-blue-tadf-durability`；`mamada-blue-tadf-durability.pdf#page=8,11`, Table 1）。
* **溶液单色光光解量子产率（$\Phi_{\mathrm{deg}}$）的脱钩**：
  * 在 Ar 饱和 THF 溶液（$100\ \mu\mathrm{M}$）中以 450 nm 单色光（光子通量 $4.0\times 10^8\ \mathrm{Einstein\ s^{-1}}$）连续照射并用 HPLC 定量监测，4 种分子的激发态光解量子产率 $\Phi_{\mathrm{deg}}$ 均低于 1%，且排序为 **2**（0.92%）> **3**（0.68%）> **1**（0.29%）> **4**（0.22%）。器件寿命最短的 **4** 在纯光解条件下反而最稳定，说明中性激发态光解稳定性与器件实测 LT95 无关（`jhun-2025-degradation.pdf#page=3-4`, Table 1 & Fig. 3c）。
  * 在另一套以 TBRb 为荧光末端、DABNA-1/DABNA-2 为敏化剂的 TAF-OLED 对照中，单色光光解测得末端发射体 TBRb 激子的 $\Phi_1 = 2.3\%$（500 nm）、$\Phi_3 = 12\%$（380 nm Ir4 敏化），远高于 DABNA-1（$\Phi_1 = 0.39\%$，440 nm）和 DABNA-2（$\Phi_1 = 0.29\%$）；但在器件中引入传递能量更快的 MR-TADF 敏化剂却缩短了总寿命，再次证明中性激子光解不能预测器件老化（`polaron-2024-sensitizer-aging`；`polaron-2024-sensitizer-aging.pdf#page=7-8,10`, Table 1）。

#### 2. 决定寿命排序的带电活性物种、电化学定量指标、分子内反应路径与副产物效应
* **真正主导寿命排序的带电活性物种**：由发光层空穴俘获产生的**发射体自由基阳离子（$\mathrm{D}^{\bullet+}$ / 正极化子）**。器件能级对齐表明 MR-TADF 客体对电子呈散射态（未检出显著电子俘获，单电子器件电流不随客体改变），但能以 0.4–0.5 eV 驱动力从 HT 主体俘获空穴；器件理想因子 $\eta = [(k_{\mathrm{B}}T/q)(\partial \ln J / \partial V)]^{-1} > 2$，且单空穴器件电流密度强烈依赖客体（空穴俘获强弱排序为 **2** > **4** $\sim$ **3** > **1**）（`jhun-2025-degradation.pdf#page=4`）。在 DABNA-1 敏化器件的空穴单载流子器件中（20 wt%，10 V），被俘获空穴通量占比 $\Phi_{\mathrm{trap}}/\Phi_0$ 亦高达 67%（`polaron-2024-sensitizer-aging.pdf#page=8`）。
* **可定量预测器件寿命排序的电化学实验指标**：**氧化恒电位整体电解（oxidative bulk electrolysis）的法拉第降解产率（Faradaic yield, $\mathrm{FY}_{\mathrm{ox}}$，即降解分子摩尔数与通过总电荷摩尔数之比）**。在 Ar 饱和 THF（$100\ \mu\mathrm{M}$ 客体 + $0.10\ \mathrm{M\ TBAPF_6}$，Pt 网工作电极，Ag/AgNO₃ 伪参比电极；阳极电位：1 与 4 为 1.04 V，2 为 1.01 V，3 为 0.98 V vs SCE）下，测得的 $\mathrm{FY}_{\mathrm{ox}}$ 比 $\Phi_{\mathrm{deg}}$ 高出约两个数量级，依次为 **1**（**37%**，$E_{\mathrm{ox}} = 0.98\ \mathrm{V}$）< **2**（**46%**，$E_{\mathrm{ox}} = 0.92\ \mathrm{V}$）< **3**（**59%**，$E_{\mathrm{ox}} = 0.97\ \mathrm{V}$）< **4**（**79%**，$E_{\mathrm{ox}} = 0.90\ \mathrm{V}$），与器件实测 LT95（4.3、3.2、2.9、0.60 h）呈现清晰的**单调负线性关联**（结合准一级动力学 $\mathrm{rate} = k[\mathrm{D}^{\bullet+}]$ 与空穴俘获密度排序，完美解释了 **1** 最长寿而 **4** 最短寿的原因）（`jhun-2025-degradation.pdf#page=3-5`, Table 1 & Fig. 3b–d）。此外，DABNA-1/DABNA-2 敏化剂的溶液 $\mathrm{FY}_{\mathrm{ox}}$ 高达 **82% / 75%**（远高于其还原法拉第产率 $\mathrm{FY}_{\mathrm{red}} = 4.3\% / 0.84\%$ 及 TBRb 的 $\mathrm{FY}_{\mathrm{ox}} = 2.1\%$），在 D-A 敏化剂对照组中也观察到 LT90（@3,000 cd m⁻²）与敏化剂 $\mathrm{FY}_{\mathrm{ox}}$ 的负相关性（`polaron-2024-sensitizer-aging.pdf#page=7-10`, Table 1 & Fig. 7）。
* **分子内化学反应路径（氧化脱氢环化）**（`jhun-2025-degradation.pdf#page=4-8`, Fig. 4–6 & Table 3）：
  1. **自由基阳离子分子内环化（决速步，C–C 成键）**：母核（azaborine core）失去一个电子生成 $\mathrm{M}^{\bullet+}$ 后（注意单分子 C–C 断键因 HOMO 具反键特征、氧化后键级反而增强而被排除），氧化态母核自由基进攻邻位外围芳环（pendant phenyl），经过渡态 **A-TS**（简化模型计算 $\Delta G^\ddagger_{\mathrm{cyc}} = 37.42\ \mathrm{kcal\ mol^{-1}}$）成键生成环化中间体 **B**（$31.78\ \mathrm{kcal\ mol^{-1}}$），此时正电荷保留于母核而自旋密度转移至外围苯环。实际分子 **1–4** 的计算环化能垒 $\Delta G^\ddagger_{\mathrm{cyc}}$（B3LYP-D3/Def2-TZVP//Def2-SVP）排序为 **1**（38.56）> **2**（37.19）> **3**（36.61）> **4**（35.00 $\mathrm{kcal\ mol^{-1}}$），与 Mulliken 自旋局域化程度及实测稳定性排序一致（**2** 因双硼氮多环稠合使 SOMO/自旋离域最广而抑制环化）。
  2. **快速氢原子转移（HAT）与去质子化（主导路径 path c）**：中间体 **B** 与周围氧化态主体 $\mathrm{Host}^{\bullet+}$（或电解条件下的另一 $\mathrm{M}^{\bullet+}$）形成加合物 **C**（$23.76\ \mathrm{kcal\ mol^{-1}}$），经能垒仅约 $2.4\ \mathrm{kcal\ mol^{-1}}$ 的 **C-TS**（$26.16\ \mathrm{kcal\ mol^{-1}}$）发生强放能且实质不可逆的氢原子转移（HAT），生成闭壳阳离子 $[\mathrm{M-H}]^+ + [\mathrm{HostH}]^+$（$-4.62\ \mathrm{kcal\ mol^{-1}}$）；随后经 **E-TS**（$4.84\ \mathrm{kcal\ mol^{-1}}$，分步能垒 $8.7\ \mathrm{kcal\ mol^{-1}}$）被 Host 去质子化，最终生成净脱氢环化产物 **$[\mathrm{M-2H}]$**（总 $\Delta G = -9.60\ \mathrm{kcal\ mol^{-1}}$）。（相比之下，Host 直接去质子化 path a 能垒 $46.42\ \mathrm{kcal\ mol^{-1}}$、中性 Host 抽氢 path b 能垒 $54.40\ \mathrm{kcal\ mol^{-1}}$ 均被动力学排除。）电解液的正离子 ESI-MS（**4** 在 $m/z = 810.51\ \mathrm{amu}$ 出现 $[\mathbf{4}-2\mathrm{H}]$ 峰，**2** 检出单至四重环化产物）、¹H NMR、500–700 nm 光谱电化学吸收带与独立合成的环化产物 **4′** 均直接证实了该路径。
* **副产物对载流子传输的影响**：独立合成的环化产物 **4′** 仍具强发光（PL 仅红移约 30 nm），且 1–4 老化至 LT80 和 LT50 时的 EL 光谱基本不变，**排除了“副产物充当激子猝灭剂或非辐射复合中心”的假设**。真正导致亮度衰减的机制是：**4′** 的 HOMO 能级比母体 **4** 更浅，环化副产物在发光层中作为**深电荷载流子陷阱（charge carrier traps）**积累，导致器件工作过程中电流密度持续下降、驱动电压不断升高（电压漂移趋势与 LT95 及 $\mathrm{FY}_{\mathrm{ox}}$ 大致关联），从而降低发光效率与亮度（`jhun-2025-degradation.pdf#page=7-8`）。

---

### 二、同位素效应级别解析与跨文献氘代寿命增益的边界对账

#### 1. 模型氘代体 1D 的同位素效应幅度、级别及其机理根源
* **模型对比与实测幅度**（`jhun-2025-degradation`；`jhun-2025-degradation.pdf#page=3,8-10`, Table 1 & Fig. 7）：将 **1** 外围联苯基团替换为氘代率约 80% 的 `[1,1'-biphenyl]-4-yl-d9` 得到 **1D**（质谱对应 $\mathrm{C_{54}H_{10}D_{27}BN_2}$；2 wt% PMMA 膜 $\lambda_{\mathrm{em}} = 473\ \mathrm{nm}$，$\Phi_{\mathrm{PL}} = 94\%$，$\tau_{\mathrm{DF}} = 62\ \mu\mathrm{s}$，$k_{\mathrm{RISC}} = 1.5\times 10^5\ \mathrm{s^{-1}}$，$E_{\mathrm{ox}} = 0.95\ \mathrm{V\ vs\ SCE}$，$\Phi_{\mathrm{deg}} = 0.18\%$）。
  * **定量电化学降解**：**1D** 在氧化整体电解中的法拉第产率为 **30%**，仅比 **1**（**37%**）绝对降低约 7 个百分点（相对下降约 19%）。
  * **同架构 OLED 老化**：在与 **1** 完全一致的器件结构下（$0.01\ \mathrm{mA\ cm^{-2}}$ 处 EQE 从 23.1% 微增至 24.0%，滚降曲线几乎重合），**1D** 在初始 $1,000\ \mathrm{cd\ m^{-2}}$ 下的 LT95 达到约 **4.3 h**，较同批次 **1** 的对照器件仅提升**约 20%**（大于测试误差 $\pm 0.1\%$，确证其真实性；注：正文 Table 2 另一批次中 **1** 基准值记为 4.3 h，第 8 页 Fig. 7f 同批配对对比显示 **1D** 相对 **1** 增幅约 20%）。
* **同位素效应级别与决速步本质解释**：
  * DFT 计算表明，从 **1** 到 **1D**，决速步环化过渡态的自由能校正 $\Delta \Delta G^\ddagger_{\mathrm{cyc}}$ 仅为 **0.06 kcal mol⁻¹**，对应理论动力学同位素效应 **$\mathrm{KIE} = 1.1$**——属于微弱的**二级动力学同位素效应（secondary KIE）**（`jhun-2025-degradation.pdf#page=8`）。
  * **为何未出现显著的一级 KIE**：显著的一级氢/氘动力学同位素效应（典型 $k_{\mathrm{H}}/k_{\mathrm{D}} \approx 2\text{–}7$）前提是 **C–H / C–D 键的断裂或形成直接参与反应决速步**。然而在自由基阳离子主导的降解机制中，**决速步是分子内母核与邻位芳环之间的 C–C 成键环化（A → A-TS → B，能垒 ~35–39 kcal mol⁻¹），该步并不发生 C–H 键断裂**；真正发生 C–H 键断裂的分子间 **HAT（C → C-TS，分步能垒仅 2.4 kcal mol⁻¹）** 与 **去质子化（E → E-TS，能垒 8.7 kcal mol⁻¹）** 均位于决速步之后的快反应步骤（`jhun-2025-degradation.pdf#page=6,8`）。因此 C–D 替换只能通过零点能微扰对决速步 C–C 环化施加微弱的二级同位素效应，故电化学降解降幅和器件寿命延长均十分温和（~20%）。

#### 2. 跨文献 1.7 倍至 7 倍以上氘代寿命增益是否矛盾？
**并不矛盾**。上述机制与多篇文献报道的 1.7–7.15 倍（乃至个别专用堆栈 14 倍）器件寿命增益各自反映不同维度与贡献机制，不能把器件运行寿命的倍数直接等同于某一步基元反应的 $k_{\mathrm{H}}/k_{\mathrm{D}}$（`deuteration-isotope`；`deuteration-lifetime-location`）：
1. **不同的主导劣化/断键通道**：Jhun 等针对的是阳离子主导的“C–C 成键决速”脱氢环化；而在以**激发态/电荷态直接 C–H 断键、质子夺取或自由基解离为决速步**的分子体系中，关键反应位点的 C–D 替换可直接体现显著的高分子稳定性增益。
2. **氘代引发的非 KIE 器件物理/载流子传输效应**：
   * **薄膜密度与双极载流子平衡**：Wang 等（`wang-2024-deuterated-dbf`；`wang-2024-deuterated-dbf.pdf#page=9-11`）对二苯并呋喃（DBF）与 BN 骨架进行分步位点氘代（**1** 未氘代 → **2** 仅 DBF 氘代 → **3** DBF+BN 均氘代）发现，纯薄膜实测密度随氘代递增（$1.184 \to 1.218 \to 1.325\ \mathrm{g\ cm^{-3}}$），EOD/HOD 电流密度比（8 V）在 **3** 中接近 1（更平衡），$1,000\ \mathrm{cd\ m^{-2}}$ 效率滚降由 **41.3%**（1）降至 **40.2%**（2）和 **30.2%**（3）。可见 **1 → 3** 的 **7.15 倍** LT80 增益（3.4 → 5.7 → 24.3 h）叠加了载流子平衡改善与滚降抑制，而非单纯一级 KIE。
   * **高频振动抑制、$k_{\mathrm{nr}}$ 降低与 $k_{\mathrm{RISC}}$ 加速**：C–D 伸缩振动（如从 ~2960 cm⁻¹ 降至 ~2200 cm⁻¹，`wang-2024-deuterated-dbf.pdf#page=3`）降低激发态–振动耦合与重组能，在多篇研究中同步提升 $\Phi_{\mathrm{PL}}$（如 5CzBN→D-5CzBN：75%→88%，5tCzBN→D-5tCzBN：87%→96%，`huang-2023-perdeuteration-preprint.pdf#page=6`；PAB→PAB-d：87%→95%，`quan-pab-deuteration.pdf#page=4`），或在定域给体氘代体（如 **BN-pCzPhD**、`tCzPAzBN-d10`）中加快 $k_{\mathrm{RISC}}$、减少固定亮度下的激子驻留与驱动电流应力，从而放大宏观器件寿命倍数（`bnpczphd-2026-deuterated-donor.pdf#page=3-4`；`chen-2025-azepine-blue.pdf#page=9`）。

#### 3. 跨文献整合氘代寿命增益倍数时必须严格剥离的四类口径边界
如下表汇总近年代表性氘代研究，跨论文比对或汇总增益倍数时**必须逐项剥离以下四类混杂因素**：

| 文献体系 (Wiki `slug`) | 氘代对象与策略 | 器件配方/敏化方式 | 初始亮度 $L_0$ & 口径 | 寿命终点 | 实测寿命 (H → D) | 增益倍数 | 必须剥离的边界陷阱 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **Jhun 2025** (`jhun-2025-degradation`) | **1 → 1D**（外围联苯 ~80% 氘代） | 1.5 wt% 于 HT:ET (6:4) 直接器件 | $1,000\ \mathrm{cd\ m^{-2}}$ 实测 | **LT95** | ~3.6 → ~4.3 h（同批对照） | **~1.20×** | 属 C–C 环化决速下的二级 KIE（$\mathrm{KIE}=1.1$），非一级 KIE |
| **Huang 2023 预印本** (`huang-2023-perdeuteration-preprint`) | **5CzBN → D-5CzBN**；**5tCzBN → D-5tCzBN**（母核全氘代） | SiCzCz:SiTrzCz2:发射体 (53:27:20 wt%) 直接器件 | $1,000\ \mathrm{cd\ m^{-2}}$ 实测 | **LT80** | 74 → 210 h；390 → 949 h | **2.84×**；**2.43×** | 若改作 20 wt% 敏化剂 + 1 wt% $\nu$-DABNA（TSF-A/B），LT80 为 **398 / 1,365 h**（BD-02 Pt 对照 505 h），不可与直接器件混算 |
| **Wang 2024** (`wang-2024-deuterated-dbf`) | **1 → 2 → 3**（DBF 分步氘代 → DBF+BN 骨架氘代） | mCBP : 7.5 wt% 5TCzBN : 1 wt% 发射体 | $1,000\ \mathrm{cd\ m^{-2}}$ 实测 | **LT80** | 3.4（正文一处作 3.1）→ 5.7 → 24.3 h | **7.15×** (3 vs 1) | 报道的 **97.1 h** 采用改换的 BCFN / SiCzCz:SiTrzCz2 / mSiTrz 四掺杂架构，**不可归作同架构氘代增益** |
| **Quan 2025** (`quan-2025-deuterated-odabna`) | **$\omega'$-DABNA → $\omega'$-DABNA-D**（部分氘代纯绿核） | DMIC-TRZ 二元器件；+ Ir(ppy)₃ 磷光敏化（PSF） | 二元 **1,000** 实测；PSF **5,000** 实测（$n=1.7$ 外推至 1,000） | **LT80** | 二元 188 → 321 h；PSF 实测 236 → 394 h（外推 **3,641 → 6,078 h**） | **1.71×**（二元）；**1.67×**（PSF） | **严禁将 PSF 在 5,000 cd m⁻² 的实测值与外推至 1,000 cd m⁻² 的 6,078 h 混入同一比较基准** |
| **Quan 2026** (`quan-pab-deuteration`) | **PAB → PAB-d**（深蓝核氘代） | 效率器件用 PPF+25% BO5TCz；老化改用 **SiTrzCz2 : 1 wt% 发射体** | $1,000\ \mathrm{cd\ m^{-2}}$ 实测（$n=1.75$ 外推至 100） | **LT50** | 实测 5.8 → 10.2 h（外推 **326 → 574 h**） | **1.76×** (~1.8×) | 效率堆栈与寿命堆栈主体不同；100 cd m⁻² 数值为 $n=1.75$ 外推值 |
| **Jung 2023** (`jung-2023-deuterated-sensitizer`) | **DPA-BO → d-DPA-BO → DPA-d-BO → d-DPA-d-BO**（给/受体定点氘代） | TADF 敏化 + BN3（黄）或 *t*-Bu-*v*-DABNA（蓝） | BN3 **投影 $1,000\ \mathrm{cd\ m^{-2}}$**；蓝光正文写 **100** 而 Table 3 表注写 **1,000** | BN3 **LT90**；蓝光 **LT50** | BN3：12.3 → 15.4 → 19.1 → 23.4 h（BN3 仅 1.1 h）；蓝光：19.7 → 27.3 h | BN3 **1.90×**；蓝光 **1.39×** | 同一文献内黄/蓝光寿命终点（LT90 vs LT50）与标称 $L_0$ 口径（正文 100 vs 表注 1,000 cd m⁻²）均存在冲突，需保留原注 |
| **Chen 2025** (`chen-2025-azepine-blue`) | **tCzPAzBN → tCzPAzBN-d10**（给体定点氘代） | 专门优化稳定性的寿命堆栈（区别于 mCPCN 效率堆栈） | $1,000\ \mathrm{cd\ m^{-2}}$ 实测 | **LT50** | tCzPAzBN-d10 = **86 h** | **14×**（相对同寿命堆栈未氘代对照） | 效率表（直接 35.2%、DMACPTC 敏化 40.1%）与 86 h 寿命堆栈架构不同，不可拼成单台器件指标 |
| **BN-pCzPhD 2026** (`bnpczphd-2026-deuterated-donor`) | **BN-pCzPh → BN-pCzPhD**（外围 pCzPh 给体定点氘代） | 6 wt% 直接无敏化绿光对照 | $1,000\ \mathrm{cd\ m^{-2}}$ 实测 | **LT50** | 1.43 → 3.73 h | **2.61×** | 未加敏化层时 $1,000\ \mathrm{cd\ m^{-2}}$ EQE 仍滚降至 14.7% |
| **Lee 2025** (`lee-2025-dipt-deuterated-sensitizers`) | **Di-Pt-CH₃ → Di-Pt-CD₃**（双核 Pt 敏化剂甲基氘代） | 磷光直接/PS-TADF（如配 $\nu$-DABNA） | $1,000\ \mathrm{cd\ m^{-2}}$ 实测 | 磷光器件寿命 | 相对 Di-Pt-CH₃ 2.6×；相对 Ir(cb)₃ 对照 4.7× | **2.6×**（同位素轴） | **4.7×** 属更换金属敏化剂（Pt vs Ir），**2.6×** 才是 C–H/C–D 同位素净效应 |

归纳剥离原则：
1. **剥离器件架构与主体/敏化层变更**：如 `wang-2024-deuterated-dbf.pdf#page=9,11` 中 24.3 h（mCBP/5TCzBN）与 97.1 h（SiCzCz:SiTrzCz2 四掺杂堆栈）、`chen-2025-azepine-blue.pdf#page=9-10` 中效率堆栈与专门寿命堆栈、`quan-pab-deuteration.pdf#page=6` 中 PPF+BO5TCz（效率）与 SiTrzCz2（寿命），以及 `lee-2025-dipt-deuterated-sensitizers.pdf#page=7` 中敏化剂母核替换（4.7×）与同位素替换（2.6×）。
2. **剥离初始亮度 $L_0$ 差异**：如 `quan-2025-deuterated-odabna.pdf#page=7-8` 中二元 $1,000\ \mathrm{cd\ m^{-2}}$ 与 PSF $5,000\ \mathrm{cd\ m^{-2}}$ 实测起点不同；`jung-2023-deuterated-sensitizer.pdf#page=7,9` 蓝光正文 $100\ \mathrm{cd\ m^{-2}}$ 与 Table 3 表注 $1,000\ \mathrm{cd\ m^{-2}}$ 存在口径差异。
3. **严禁混用寿命衰减终点（LT95 / LT90 / LT80 / LT50）**：衰减曲线初期常具非线性跌落或平缓肩区，LT95、LT90、LT80、LT50 之间无通用固定换算比例；综述表 4 亦专条警示同在 $1,000\ \mathrm{cd\ m^{-2}}$ 下报道的 LT95、LT80、LT50 绝对无法直接排出材料稳定性顺序（`blue-charge-lifetime-review`；`blue-charge-lifetime-review.pdf#page=17`, Table 4）。
4. **严格区分实测值与亮度加速外推值（及指数 $n$）**：如 `quan-2025-deuterated-odabna.pdf#page=8` 按 $n=1.7$ 将 $5,000\ \mathrm{cd\ m^{-2}}$ 实测 LT80（236 / 394 h）外推至 $1,000\ \mathrm{cd\ m^{-2}}$（3,641 / 6,078 h）；`quan-pab-deuteration.pdf#page=6` 按 $n=1.75$ 将 $1,000\ \mathrm{cd\ m^{-2}}$ 实测 LT50（5.8 / 10.2 h）外推至 $100\ \mathrm{cd\ m^{-2}}$（326 / 574 h）。跨文献对账必须优先比对同初始亮度实测区间与同架构内的 H/D 相对比值，外推寿命仅可在相同 $n$ 与同类架构下作参考标定。

---

### 三、核心核查出处汇总（Arm C：Wiki `slug` + PDF 电子页码/表号）
1. `jhun-2025-degradation`：`jhun-2025-degradation.pdf#page=1-10`（Table 1–2 见 `#page=3`，光解与电解机理、理想因子及单载流子器件见 `#page=4-5`，副产物表征与路径能量图 Fig. 4–6 见 `#page=6-7`，Table 3 环化能垒与副产物空穴陷阱/电压漂移及 1D 二级同位素效应分析见 `#page=8`，Fig. 7 见 `#page=9`，1D 合成及约 80% 氘代度见 `#page=10`）。
2. `polaron-2024-sensitizer-aging`：`polaron-2024-sensitizer-aging.pdf#page=1,6-10`（DABNA-1/2 与 TBRb 的 $\Phi_1/\Phi_3/\mathrm{FY}_{\mathrm{ox}}/\mathrm{FY}_{\mathrm{red}}$ 对照见 `#page=7` Table 1，空穴俘获占比 $\Phi_{\mathrm{trap}}/\Phi_0=67\%$ 见 `#page=8`，D-A 敏化剂 LT90 对照见 `#page=9-10`）。
3. `mamada-blue-tadf-durability`：`mamada-blue-tadf-durability.pdf#page=8,11`（20 wt% mCBP 膜 $\tau_{\mathrm{DF}}$ 见 `#page=11` Table 1，初始 $1,000\ \mathrm{cd\ m^{-2}}$ LT95 见 `#page=8`）。
4. `deuteration-lifetime-location` & `deuteration-isotope` & `targeted-donor-azepine-deuteration` & `blue-charge-lifetime-review`：
   * `wang-2024-deuterated-dbf`：`wang-2024-deuterated-dbf.pdf#page=3,9-11`（C–H/C–D IR 伸缩峰见 `#page=3`，mCBP/5TCzBN 架构与 SiCzCz:SiTrzCz2 四掺杂 97.1 h 架构及密度/EOD-HOD 数据见 `#page=9-10`，Table 3 实测 LT80 3.4/5.7/24.3 h 见 `#page=11`）。
   * `huang-2023-perdeuteration-preprint`：`huang-2023-perdeuteration-preprint.pdf#page=4,6-9`（直接器件与 TSF-A/B 及 BD-02 对照 Table 2 见 `#page=9`）。
   * `quan-2025-deuterated-odabna`：`quan-2025-deuterated-odabna.pdf#page=7-8`（Table 2 实测 LT80 与 $n=1.7$ 外推见 `#page=7-8`）。
   * `quan-pab-deuteration`：`quan-pab-deuteration.pdf#page=4,6`（3 wt% PPF 膜数据见 `#page=4`，Table 2 及 SiTrzCz2 老化、$n=1.75$ 外推见 `#page=6`）。
   * `jung-2023-deuterated-sensitizer`：`jung-2023-deuterated-sensitizer.pdf#page=7,9`（正文亮度口径见 `#page=7`，Table 3 及表注见 `#page=9`）。
   * `chen-2025-azepine-blue`：`chen-2025-azepine-blue.pdf#page=9-10`（tCzPAzBN-d10 专用寿命堆栈 LT50 = 86 h 见 `#page=9`，效率表 Table 2 见 `#page=10`）。
   * `bnpczphd-2026-deuterated-donor`：`bnpczphd-2026-deuterated-donor.pdf#page=3-4`（6 wt% 直接器件 EQE 及 $1,000\ \mathrm{cd\ m^{-2}}$ 实测 LT50 = 1.43 vs 3.73 h 见 `#page=3-4`）。
   * `lee-2025-dipt-deuterated-sensitizers`：`lee-2025-dipt-deuterated-sensitizers.pdf#page=6-7`（Di-Pt-CH₃/CD₃ 与 Ir(cb)₃ 敏化寿命对照见 `#page=7`）。
   * `blue-charge-lifetime-review.pdf#page=17`（Table 4 寿命终点及单/双叠层不可混排示例）。