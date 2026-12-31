针对传统观点将蓝光多重共振（MR-TADF）OLED 工作寿命瓶颈归咎于长延迟荧光寿命（低 $k_{\text{RISC}}$）及碳–氘（C–D）置换能带来普适大幅同位素寿命增益的认知，结合近年来多篇代表性机理实验与氘代器件对照研究（如 Jhun 等关于自由基阳离子与环化降解机制的研究 [Wiki `jhun-2025-degradation` / `jhun-2025-degradation.pdf#page=4`]、Huang 等关于 5CzBN/5tCzBN 全氘代与振动重组能的研究 [Wiki `huang-2023-perdeuteration-preprint` / `huang-2023-perdeuteration-preprint.pdf#page=2-6`]、Wang 等关于二苯并呋喃骨架分步氘代的研究 [Wiki `wang-2024-deuterated-dbf` / `wang-2024-deuterated-dbf.pdf#page=1`] 以及 Quan 等关于 $\omega'$-DABNA 部分氘代的研究 [Wiki `quan-2025-deuterated-odabna` / `quan-2025-deuterated-odabna.pdf#page=1`]），现系统回答如下：

---

### 一、 激子动力学/光解稳定性与器件实测寿命的脱钩

1. **能否预测？**
   在同架构蓝光 MR-TADF 发射体（如系列模型分子 1–4）的老化与机理对照实验中，**实验测得的延迟寿命 $\tau_{\text{DF}}$（及 $k_{\text{RISC}}$、EQE 效率滚降幅度）与溶液单色光光解量子产率（$\Phi_{\text{deg}} < 1\%$）均无法预测器件实测工作寿命（如 $\text{LT}_{95}$ 或 $\text{LT}_{80}$）的排序** [Wiki `jhun-2025-degradation` / `jhun-2025-degradation.pdf#page=3-4`]。例如，在 Jhun 等的研究中，尽管各个发射体的激子动力学和效率滚降表现各异，但其溶液光解量子产率普遍极低且与器件 $\text{LT}_{95}$ 无统计学相关性，说明激子主导的光化学断键并非器件老化的决定性因素 [Wiki `jhun-2025-degradation` / `jhun-2025-degradation.pdf#page=4`]。

2. **真正决定寿命排序的带电活性物种与化学反应路径：**
   * **活性物种**：真正导致器件快速降解的活性中间体是发射体捕获空穴后形成的**正极化子 / 自由基阳离子（$\text{M}^{\bullet+}$）** [Wiki `jhun-2025-degradation` / `jhun-2025-degradation.pdf#page=4`]。
   * **分子内化学反应路径**：在电荷捕获及随后的双分子相互作用下，氧化态分子经历**分子内脱氢环化路径**（即由硼-氮核心向外围芳环发生自由基加成，随后经氢原子夺取与去质子化形成环化副产物 $\text{[M–H]}^+$ 甚至 $\text{[M–2H]}$） [Wiki `jhun-2025-degradation` / `jhun-2025-degradation.pdf#page=6`]。
   * **副产物对载流子传输的影响**：环化副产物积聚后并不直接充当荧光猝灭中心（其光致发光光谱与基质保持高度一致），而是会在器件运行过程中**充当深能级载流子（空穴）陷阱** [Wiki `jhun-2025-degradation` / `jhun-2025-degradation.pdf#page=7-8`]，表现为工作电压随时间持续稳步上升、电流密度单调衰减 [Wiki `jhun-2025-degradation` / `jhun-2025-degradation.pdf#page=8`]。

3. **可定量预测器件寿命排序的电化学实验指标（含配对分子实测数值）：**
   * **电化学指标**：溶液氧化条件下的**恒电位氧化bulk electrolysis（电解）法测得的法拉第产效率（Faradaic Yield，即分解分子数与转移电子数之比）**，以及理论计算得到的**分子内环化反应决速步吉布斯活化能垒（$\Delta G^{\ddagger}_{\text{cyc}}$）** [Wiki `jhun-2025-degradation` / `jhun-2025-degradation.pdf#page=4, 7`]。
   * **配对分子系列实测与计算数值**：
     在 Jhun 等研究的模型分子 1–4 系列中：
     - 化合物 **1**：$\Delta G^{\ddagger}_{\text{cyc}} = 38.56\text{ kcal mol}^{-1}$，$\text{LT}_{95}$（初始亮度 $1,000\text{ cd m}^{-2}$）约为 **3.6–4.3 h** [Wiki `jhun-2025-degradation` / `jhun-2025-degradation.pdf#page=4, 8`]；
     - 化合物 **2**：$\Delta G^{\ddagger}_{\text{cyc}} = 37.19\text{ kcal mol}^{-1}$，$\text{LT}_{95}$ 约为 **3.2 h** [Wiki `jhun-2025-degradation` / `jhun-2025-degradation.pdf#page=4, 8`]；
     - 化合物 **3**：$\Delta G^{\ddagger}_{\text{cyc}} = 36.61\text{ kcal mol}^{-1}$，$\text{LT}_{95}$ 约为 **2.9 h** [Wiki `jhun-2025-degradation` / `jhun-2025-degradation.pdf#page=4, 8`]；
     - 化合物 **4**：$\Delta G^{\ddagger}_{\text{cyc}} = 35.00\text{ kcal mol}^{-1}$，$\text{LT}_{95}$ 约为 **0.6 h** [Wiki `jhun-2025-degradation` / `jhun-2025-degradation.pdf#page=4, 8`]（活化能越低、法拉第产效率越高，器件寿命越短，呈强相关性）。

---

### 二、 同位素效应级别与跨文献氘代寿命增益的对账

1. **同位素效应级别与决速步成键/断键本质：**
   * **测得的同位素效应幅度**：对模型发射体进行靶向氘代（如 Jhun 等将化合物 1 氘代为 1D）时，在电化学氧化降解与器件老化测试中仅表现出**约 7% 的法拉第产效率降低**及**约 1.2 倍（提升 20%）的 $\text{LT}_{95}$ 寿命延长**（实测 $\text{LT}_{95}$ 从 ~3.6 h 增至 4.3 h） [Wiki `jhun-2025-degradation` / `jhun-2025-degradation.pdf#page=8`]。
   * **本质解释（为何未出现一级同位素效应）**：该降解途径的决速步是分子内未直接涉及碳-氢键断裂的**初始 C–C 偶联环化加成（$\Delta G^{\ddagger}_{\text{cyc}}$）**，C–H/C–D 键的断裂发生在后续较快的去质子化或氢原子夺取阶段 [Wiki `jhun-2025-degradation` / `jhun-2025-degradation.pdf#page=6, 8`]。因此，同位素效应属于仅由零点能和振动耦合微调引起的**二级动力学同位素效应（SKIE，计算振动修正差值仅 $0.06\text{ kcal mol}^{-1}$，KIE 约为 1.1）**，故未出现显著的一级同位素效应（$\text{KIE} \approx 2\text{--}7$） [Wiki `jhun-2025-degradation` / `jhun-2025-degradation.pdf#page=8`]。

2. **与其他文献报道的 1.7 倍至 7 倍以上寿命增益是否矛盾？**
   * **不矛盾**。其他文献中报道的较大寿命增益源于不同的物理化学机制或复合因素：
     - **全氘代/大范围热振动抑制**：例如 Huang 等对 5CzBN/5tCzBN 进行全氘代（D-5CzBN / D-5tCzBN），在初始 $1,000\text{ cd m}^{-2}$ 下 $\text{LT}_{80}$ 分别由 74 h 提升至 210 h（约 **2.84 倍**）和由 390 h 提升至 949 h（约 **2.43 倍**），其增益主要归因于**抑制高频振动、收窄振动能级重组能、减少无辐射跃迁及光热解损耗** [Wiki `huang-2023-perdeuteration-preprint` / `huang-2023-perdeuteration-preprint.pdf#page=2, 6, 9`]；
     - **分步/特定位点取代**：Wang 等对二苯并呋喃与 BN 骨架分步氘代报道的约 **7.15 倍**增益（$\text{LT}_{80}$ 从 3.4 h 增至 24.3 h）以及 Quan 等对 $\omega'$-DABNA 报道的约 **1.71 倍**增益（$\text{LT}_{80}$ 从 188 h 增至 321 h），由于其分子骨架、氘代子结构（如给体端 vs 受体核心）及主体配方存在本质差异，各自包含不同权重的振动损耗抑制与局部电子密度重构 [Wiki `deuteration-lifetime-location` / `deuteration-lifetime-location.pdf#page=1`, `wang-2024-deuterated-dbf` / `wang-2024-deuterated-dbf.pdf#page=1`, `quan-2025-deuterated-odabna` / `quan-2025-deuterated-odabna.pdf#page=1`]。

3. **跨论文整合时必须严格剥离的混淆口径：**
   在对账跨文献氘代寿命增益倍数时，必须严格剥离以下边界条件差异，切忌直接按倍数排序：
   * **器件架构与主体变更**：如单层/多层传输层、主体材料（如 mCBP vs MADN）对电荷平衡与激子传能效率的根本影响 [Wiki `blue-charge-lifetime-review` / `blue-charge-lifetime-review.pdf#page=1`, `jun-2026-vdabna-host-degradation` / `jun-2026-vdabna-host-degradation.pdf#page=1`]；
   * **初始亮度差异**：不同测试是在 $1,000\text{ cd m}^{-2}$ 直接实测还是在更高亮度（如 $5,000\text{ cd m}^{-2}$）下进行 [Wiki `deuteration-lifetime-location` / `deuteration-lifetime-location.pdf#page=1`, `quan-2025-deuterated-odabna` / `quan-2025-deuterated-odabna.pdf#page=1`]；
   * **寿命衰减终点不统一**：混淆了 $\text{LT}_{95}$、$\text{LT}_{80}$ 与 $\text{LT}_{50}$ [Wiki `blue-charge-lifetime-review` / `blue-charge-lifetime-review.pdf#page=1`]；
   * **亮度加速外推口径**：严禁将基于非线性加速指数（如加速因子 $n \approx 1.7$ 等）外推得到的理论寿命与直接实测寿命混为一谈 [Wiki `quan-2025-deuterated-odabna` / `quan-2025-deuterated-odabna.pdf#page=1`]。