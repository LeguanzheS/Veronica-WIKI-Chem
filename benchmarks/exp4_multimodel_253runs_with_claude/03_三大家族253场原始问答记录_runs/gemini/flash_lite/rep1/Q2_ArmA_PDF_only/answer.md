根据严格双盲科学消融实验（Arm A：仅原始 PDF 途径）对文献数据库的检索与深度解析，现就蓝光多重共振（MR-TADF）OLED 工作寿命瓶颈、激子动力学与化学降解机制、以及碳–氘（C–D）替换同位素效应的跨文献对账，系统回答如下：

### 1. 激子动力学/光解稳定性与器件实测寿命的脱钩

*   **激子动力学与光解稳定性无法预测器件寿命排序**：
    在针对多种蓝光 MR-TADF 发射体（如化合物系列 $1 \sim 4$）的同架构器件老化与机理对照研究中，实验测得的延迟荧光寿命 $\tau_{\text{DF}}$（及速率常数 $k_{\text{RISC}}$、效率滚降幅度、单色光光解量子产率 $\Phi_{\text{deg}}$）与器件实测工作寿命（如 $\text{LT}_{95}$）**无直接正相关或因果预测关系**（出处：[aaebd4d553bfc43ccceb](file:///<WIKI_ROOT>/special/mr-tadf/research/literature.sqlite3#page=6-7)）。例如，化合物 $1$、$3$ 与 $4$ 在 PMMA 膜中的 $\tau_{\text{DF}}$ 分别为 $78\,\mu\text{s}$、$28\,\mu\text{s}$ 和 $111\,\mu\text{s}$，其光解量子产率 $\Phi_{\text{deg}}$ 均低于 $1\%$ 且无规律可循，但其器件实测 $\text{LT}_{95}$（在 $1000\,\text{cd}\,\text{m}^{-2}$ 初始亮度下）分别为 $4.3\,\text{h}$、$2.9\,\text{h}$ 和优于短寿命表现，说明 unimolecular 激子解离或纯光化学断键并非器件老化的主导决速步（出处：[aaebd4d553bfc43ccceb](file:///<WIKI_ROOT>/special/mr-tadf/research/literature.sqlite3#page=5,7)）。
*   **真正决定寿命排序的带电活性物种与化学反应路径**：
    真正决定器件寿命排序的核心活性物种是**MR-TADF分子的单电子氧化态（即正极化子 / 自由基阳离子 $D^{\bullet+}$）**。由于 MR-TADF 分子具有较深的 HOMO 能级，器件工作时极易从空穴传输（HT）主体材料中捕获空穴（驱动势达 $0.4 \sim 0.5\,\text{eV}$，且器件的空穴电流 ideality factor 显著大于 $2$）。其核心化学降解路径为：由空穴传输层自由基阳离子（$\text{Host}^{\bullet+}$）进攻发起，对 MR-TADF 自由基阳离子（$D^{\bullet+}$）邻近氮原子的特定 $\text{C-H}$ 键进行**分子间氢原子转移（HAT）**，随后发生由 $\pi$ 键延展驱动的分子内不可逆环化反应，生成在 $m/z = 810.51\,\text{amu}$ 等处的环化副产物（如化合物 $4'$）及脱氢副产物（出处：[aaebd4d553bfc43ccceb](file:///<WIKI_ROOT>/special/mr-tadf/research/literature.sqlite3#page=7-10)）。
*   **副产物对电学性能的影响**：
    环化副产物虽不表现为强荧光猝灭中心，但由于其 HOMO 能级变浅、带电俘获特性改变，会在器件运行过程中逐渐积累并形成**深空穴/电子陷阱**，导致工作电压随时间持续上升（$\Delta V$ 增大）、电流密度与效率（EQE、功率效率）逐渐衰减（出处：[aaebd4d553bfc43ccceb](file:///<WIKI_ROOT>/special/mr-tadf/research/literature.sqlite3#page=11-12））。
*   **可定量预测器件寿命排序的电化学实验指标**：
    溶液恒电位/恒电流**氧化型大电解法测得的法拉第产率（Faradaic yield，即降解分子数与转移电子数之比）**与器件实测 $\text{LT}_{95}$ 呈现出高度一致的**负相关趋势**（Faradaic yield 越低，自由基阳离子越稳定，器件寿命越长），结合理论计算决速步环化活化能（$\Delta G^{\ddagger}_{\text{cyc}}$，数值范围在 $4.91 \sim 8.17\,\text{kcal}\,\text{mol}^{-1}$ 之间），可实现对器件寿命排序的精准预测（出处：[aaebd4d553bfc43ccceb](file:///<WIKI_ROOT>/special/mr-tadf/research/literature.sqlite3#page=5,7,10））。

---

### 2. 同位素效应级别与跨文献氘代寿命增益的对账

*   **同位素效应级别与机理本质**：
    在模型发射体（如化合物 $1$ 及其部分氘代衍生物 $1D$）的对照研究中，对活性位点进行碳–氘（C–D）替换后，在溶液氧化大电解中法拉第产率仅从原先的 $37\%$ 小幅降至 $30\%$，在多层 OLED 器件老化测试中使 $\text{LT}_{95}$ 从 $3.6\,\text{h}$ 延长至约 $4.3\,\text{h}$（**增益约 $20\%$ 或 $1.2$ 倍**）（出处：[aaebd4d553bfc43ccceb](file:///<WIKI_ROOT>/special/mr-tadf/research/literature.sqlite3#page=5,11-12））。
    **为何未出现显著的一级动力学同位素效应（KIE）**：因为在自由基阳离子降解路径中，决速步骤（Rate-Determining Step）并非单纯的 $\text{C-H}$ 键同裂断键（$\Delta G_{\text{HAT}}$ 的初始断键能垒高达约 $57\,\text{kcal}\,\text{mol}^{-1}$ 且各分子差异极小），而是后续由 $\pi$ 电子离域驱动的**分子内成环过渡态（$\Delta G^{\ddagger}_{\text{cyc}}$）**。因此，初级 $\text{C-H}/\text{C-D}$ 动力学同位素效应在此复杂多步反应中被严重掩盖，未表现出经典一级同位素效应的大幅寿命提升（出处：[aaebd4d553bfc43ccceb](file:///<WIKI_ROOT>/special/mr-tadf/research/literature.sqlite3#page=10-12））。
*   **与跨文献报道的 1.7 倍至 7 倍以上寿命增益是否矛盾？**：
    并不矛盾。不同文献中报道的氘代寿命增益存在巨大跨度（例如最新纯绿高阶 MR-TADF 体系中，$\omega'-\text{DABNA-D}$ 相比非氘代对照组在 $1000\,\text{cd}\,\text{m}^{-2}$ 下 $\text{LT}_{80}$ 从 $188\,\text{h}$ 提升至 $321\,\text{h}$，**增益约为 $1.7$ 倍**；若引入 $\text{Ir(ppy)}_3$ 敏化并在初始亮度 $5000\,\text{cd}\,\text{m}^{-2}$ 下测试，外推至 $1000\,\text{cd}\,\text{m}^{-2}$ 的寿命可达 $6078\,\text{h}$ vs $3641\,\text{h}$，出处：[25a8c873c2b15d0d87d6](file:///<WIKI_ROOT>/special/mr-tadf/research/literature.sqlite3#page=7-8）），其差异源于以下关键口径与架构变更，在跨论文整合时必须严格剥离：
    1.  **氘代位点与母核完整度**：部分研究采用外围给体定点局部氘代，而另一些研究采用母核全芳环/多重共振骨架高阶稠环深度氘代，直接改变了局域自旋密度与多重共振骨架抗氧化能力。
    2.  **器件架构与敏化机制**：是否引入磷光敏化剂（如 $\text{Ir(ppy)}_3$）或 TADF 敏化主体（如 $\text{DMIC-TRZ}$）。敏化器件通过快速消耗三线态激子，显著降低了激子浓度与三线态湮灭（TTA/TPA）几率，从而与化学结构氘代产生协同叠加效应。
    3.  **寿命衰减终点定义**：各文献选用的老化终点标准不同（$\text{LT}_{95}$ 敏感捕捉早期电压上升与极化子捕获，而 $\text{LT}_{80}$ 或 $\text{LT}_{50}$ 包含更复杂的复合衰减过程）。
    4.  **亮度加速外推口径**：不同文献采用的加速老化指数公式 $\text{LT}(L_0) = \text{LT}_{\text{ref}} \times [L_{\text{ref}}/L_0]^n$ 中的加速因子 $n$（通常取 $1.5 \sim 1.9$ 之间）存在主观假定差异，跨文献对账时必须还原至相同的基准初始亮度（如 $1000\,\text{cd}\,\text{m}^{-2}$）与统一物理终点口径（出处：[25a8c873c2b15d0d87d6](file:///<WIKI_ROOT>/special/mr-tadf/research/literature.sqlite3#page=8））。