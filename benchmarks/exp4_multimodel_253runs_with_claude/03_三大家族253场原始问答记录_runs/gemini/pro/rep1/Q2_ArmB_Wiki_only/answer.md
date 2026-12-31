> **实验通道与证据边界声明（Arm B：仅 Wiki 词条 + `desk8.sqlite3` 结构化检索台）**  
> 本回答严格依据授权的 Wiki 词条（`<WIKI_ROOT>/page/*.md`）与 `desk8.sqlite3` 数据库记录整理，未读取任何原始 PDF。凡当前通道未收录的底层细分实验参数（尤其是 `jhun-2025-degradation` 与 `polaron-2024-sensitizer-aging` 两篇核心机理文献在 Wiki 摘要中省略的逐分子数值表、具体电化学指标、副产物结构及 KIE 数值/级别），均明确标注为**“当前通道未记载该项”**，绝不凭记忆补全或推测。以下引用统一标注 Wiki `slug` + 脚注号或 `desk8.sqlite3` 的 `record_id`。

---

## 一、激子动力学、光解稳定性与器件实测寿命的脱钩

### 1.1 延迟寿命 $\tau_{\mathrm{DF}}$、$k_{\mathrm{RISC}}$ 与效率滚降能否预测器件实测工作寿命排序？

**结论：不能。** 当前 Wiki 知识库汇集的多组同架构对照与跨体系证据表明，单一薄膜激子动力学参数（$\tau_{\mathrm{DF}}$、$k_{\mathrm{RISC}}$）、PLQY 或效率滚降幅度均无法单调预测 OLED 器件工作寿命（如 LT95、LT80、LT50）排序，甚至出现明确反向排列：

1. **直接蓝光 TADF 四分子配对（$\tau_{\mathrm{DF}}$ 与 LT95 反向排序）**：  
   在 `mamada-blue-tadf-durability` [^2][^3] 汇总的四种蓝光 TADF 材料配对测试中（`20 wt% mCBP` 薄膜测动力学，`20 wt%` 直接发光器件、初始亮度 `1,000 cd/m²` 下测 `LT95`，其中部分寿命引自此前研究）：
   - `2Cz2PhCz2BN`：$\tau_{\mathrm{DF}} = 4.1\ \mu\text{s}$，实测 $\mathrm{LT95} = 0.3\ \text{h}$（`wiki:mamada-blue-tadf-durability-1`）
   - `4PhCz2BN`：$\tau_{\mathrm{DF}} = 1.6\ \mu\text{s}$，实测 $\mathrm{LT95} = 1.3\ \text{h}$（`wiki:mamada-blue-tadf-durability-3`）
   - `HDT-1`：$\tau_{\mathrm{DF}} = 2.9\ \mu\text{s}$，实测 $\mathrm{LT95} = 29\ \text{h}$（`wiki:mamada-blue-tadf-durability-5`）
   - `3Cz2DPhCzBN`：$\tau_{\mathrm{DF}} = 5.7\ \mu\text{s}$，实测 $\mathrm{LT95} = 200\ \text{h}$（`wiki:mamada-blue-tadf-durability-7`）  
   延迟荧光寿命**最短**的 `4PhCz2BN`（`1.6 μs`）并非最耐久，而延迟荧光寿命**最长**的 `3Cz2DPhCzBN`（`5.7 μs`）反而给出最长的 `LT95`（`200 h`）。*口径边界*：该词条明确指出四个样品不足以单独定论降解机理，且当前通道未记载这四个分子的 $k_{\mathrm{RISC}}$、滚降幅度、光解量子产率与电化学稳定性指标。

2. **敏化器件中的传能速率与寿命背离**：  
   `polaron-2024-sensitizer-aging` [^1][^3]（综合归纳见 `polaron-bond-polarization-degradation` [^1][^6]）将光解、整体电解、液相色谱及 OLED 老化并列，在以 `TBRb` 为终端的对照中发现：某些能量转移更快的 MR-TADF 敏化剂，器件寿命反而短于给受体型敏化剂对照。这直接表明激发态传能/动力学效率无法决定寿命排序。  
   *数据缺口声明*：当前通道（`desk8.sqlite3` 中 `polaron-2024-sensitizer-aging` 关联记录数为 `0`）**未记载**该论文具体受试分子的代号、$\tau_{\mathrm{DF}}$、$k_{\mathrm{RISC}}$、效率滚降幅度、溶液单色光光解量子产率精确数值、整体电解残余率或器件寿命小时数。

3. **其他同体系脱钩辅证（主体与同位素对照）**：
   - **主体变更使效率/PLQY 与寿命脱钩**：`jun-2026-vdabna-host-degradation` [^1][^2][^3][^5] 将同一 `2 wt% ν-DABNA` 分别掺入 `MADN`（器件 A）与 `mCBP`（器件 B，`30 nm EML`，`ITO/TAPC/EML/TmPyPB/LiF/Al`）：`MADN` 膜 `PLQY = 75%` 且呈单指数衰减（未分辨出延迟组分，未给 $\tau_{\mathrm{DF}}$ 与 $k_{\mathrm{RISC}}$），完整器件 A 峰值 EQE 仅 `5.33%`（`1,000 cd/m²` 时 `5.30%`，滚降 `0.6%`），但初始 `1,000 cd/m²` 实测 $\mathrm{LT50} = 77.7\ \text{min}$（`wiki:jun-2026-vdabna-host-degradation-a-life-lt50m`）；而 `mCBP` 膜 `PLQY = 85%`、$\tau_{\mathrm{DF}} = 3.72\ \mu\text{s}$、$k_{\mathrm{RISC}} = 3.81 \times 10^5\ \text{s}^{-1}$，器件 B 峰值 EQE `13.65%`（`1,000 cd/m²` 时 `3.70%`，滚降 `73%`），实测 $\mathrm{LT50}$ 仅 `31.5 min`（`wiki:jun-2026-vdabna-host-degradation-b-life-lt50m`），A 寿命为 B 的 `2.47` 倍。*边界*：此例对照的是不同主体与电子/激子协同退化，且作者以较短滚降和低 $T_1$ 主体导走三重态解释差异，单位为分钟、无老化电流密度记载。
   - **薄膜极化调控使 PLQY 与 LT95 反向变化**：据 `polaron-bond-polarization-degradation` [^4][^7] 转引 `tanaka-1dpcz-polarization`，将主体由 `mCBP` 换为 `1DPCz` 后，`HDT-1` 共蒸膜 PLQY 由 `95%` 略降至 `90%`（直接器件峰值 EQE 由 `25.3%` 升至 `26.4%`），而在 `25 wt% HDT-1 + 0.5 wt% ν-DABNA` 敏化器件中初始 `750 cd/m²` 实测 `LT95` 达 `42 h`（约为 `mCBP` 对照的 `2` 倍）。
   - **同位素系列中 $k_{\mathrm{RISC}}$ 下降但寿命大增**：
     - `wang-2024-deuterated-dbf` [^1][^2][^4] 中，化合物 1、2、3 在 `1 wt% PhCzBCz` 薄膜（`298 K`，PLQY 通氮测）的 $k_{\mathrm{RISC}}$ 依次为 `0.98 × 10⁴`、`1.18 × 10⁴`、`0.88 × 10⁴ s⁻¹`（`wiki:carbon8-dbf-d-1/2/3-film-risc`），化合物 3 的 $k_{\mathrm{RISC}}$ 反而**最低**，但其同架构实测 `LT80`（`24.3 h`）却是三者最高（`3.4 / 5.7 / 24.3 h`）。
     - `song-2026-anthracene-tsct` [^5][^7] 的 `3 wt% BH02` 薄膜中，氘代使 `U-NBN-tCz → D-U-NBN-tCz` 的 $\tau_{\mathrm{DF}}$ 从 `5.4` **延长**至 `6.0 μs`、$k_{\mathrm{RISC}}$ 从 `1.62` **下降**至 `0.77 × 10⁵ s⁻¹`，`U-OBN-tCz → D-U-OBN-tCz` 的 $\tau_{\mathrm{DF}}$ 从 `4.3` **延长**至 `5.4 μs`、$k_{\mathrm{RISC}}$ 从 `1.87` **下降**至 `1.24 × 10⁵ s⁻¹`，然而对应 `BH02 / 3 wt%` TTU 荧光器件（`1,000 cd/m²`）实测 `LT80` 却大幅升至 `3.88×` 与 `3.30×`（详见 §2.2）。
   - **溶液单色光光解量子产率能否预测 LT95 排序？**  
     当前通道**未记载**蓝光 MR-TADF 同架构配对系列的溶液单色光光解量子产率数值及与 `LT95` 的定量回归结果。定性证据上，`polaron-2024-sensitizer-aging` [^1][^3] 将光解与整体电解并列用于**区分中性激发态降解与带电物种降解**，并将较差器件寿命归因于**自由基阳离子**的低稳定性；而 `si-2026-photodegradation` [^1][^3]（`DiKTa` 羰基型 MR-TADF 在去氧甲苯中 `365 nm` 光照 `3 min` 观察到 `Acr-DiKTa`、`Iso-DiDiKTa` 显著谱变而 `PhDPA-DiKTa`、`MeODPA-DiKTa` 无明显谱变）明确属于溶液三重态参与从溶剂向羰基的氢原子转移（HAT）光降解，在 Wiki 关联边中被刻意与电致发光中的自由基阳离子降解路径区分开来（见 `jhun-2025-degradation` 与 `si-2026-photodegradation` 的方法对照边）。

---

### 1.2 主导降解的带电活性物种、反应路径、副产物影响与电化学预测指标

1. **核心机制文献已记载的定性结论**：
   - **`jhun-2025-degradation`** [^1][^2][^3]（DOI：`10.1038/s41467-024-55620-0`，正式发表版；Research Square v1 预印本 `10.21203/rs.3.rs-4184912/v1` 为同一研究，合并统计仅计一次）：比较多种带 **`1,4-氮硼杂芳环`**（1,4-azaborine）的 MR-TADF 发射体，在文中分列 `2 wt% PMMA` 光物理、溶液电化学与器件寿命。作者将器件寿命差别归因于**自由基阳离子（radical cation）在氧化电解中的稳定性差异**，并结合降解产物分析提出**“分子内环化后发生氢原子转移（HAT）”**的化学降解路径，氘代同位素效应为该阳离子反应路径提供了额外证据。
   - **`polaron-2024-sensitizer-aging`** [^1][^3]（DOI：`10.1002/adom.202302815`）：结合光解、整体电解、液相色谱和 OLED 老化，将敏化剂在 `TBRb` 终端器件中较差的寿命归因于**空穴俘获后形成的敏化剂自由基阳离子**稳定性不足。

2. **当前通道对 `jhun-2025-degradation` 底层定量参数的记载边界（诚实声明）**：  
   经全面核查 `jhun-2025-degradation.md`、`deuteration-lifetime-location.md`、`deuteration-isotope.md`、`polaron-bond-polarization-degradation.md`、`oled-stability.md` 及 `desk8.sqlite3` 全部表（其中 `jhun-2025-degradation` 关联的 `record` 数为 `0`，仅在 `mention` 表中存在 3 个待核实体 `LIB-A501B12F12E27B46` / `DABNA-1`、`FIG-3CDFB9E2E68E92C0` / `MR-Cz-1`、`LIB-5F71C9B9DBA5FD33` / `LUMI-emission_sol-273`，标记均为 `source_match_unreviewed`），**当前授权通道（Arm B）未记载以下细分内容**：
   - 该配对研究中的完整受试发射体化合物代号及其逐一对应的 `τ_DF`、`k_RISC`、效率滚降、光解量子产率及 `LT95` 数值；
   - 氧化电解实验中用于定量预测器件寿命排序的具体电化学实验指标名称、电位/时间/循环条件与配对实测数值（`desk8.sqlite3` 检索 `oxidation`/`氧化` 记录仅收录常规 CV/DPV 起始或峰电位，无对应电解衰减速率常数或稳定性预测回归值）；
   - 自由基阳离子环化–氢原子转移所生成具体副产物的分子结构、质量数以及副产物如何定量影响载流子迁移率、陷阱态密度、电流密度或驱动电压升高的实测数据。

3. **Wiki 中已收录的其他极性/层位带电降解与副产物证据（供机理边界对照，不可替代阳离子氧化电解路径）**：  
   知识库在 `jhun-2025-degradation`、`polaron-bond-polarization-degradation` [^2][^3][^5] 与各独立词条中特别强调须区分**电荷极性、受损层位与计算 vs 实测证据**：
   - **电子与激子协同及阴离子碎片/阻抗陷阱证据（`jun-2026-vdabna-host-degradation` [^6][^7][^8][^9]）**：在 `ν-DABNA` 单电子器件（EOD：`ITO/Yb (1.3 nm)/EML/TmPyPB/LiF/Al`，恒定 `2 mA` + `365 nm` 照射 `10 h`，光电流设为最大值的 `20%`）中，`mCBP` 体系（EOD B）老化后低频（`< 100 Hz`）阻抗明显改变（`10 Hz–1 MHz`，`0.1 V` 交流叠加 `0–2 V` 偏置），而 `MADN` 体系（EOD A）变化较小，且空穴单载流子对照未呈同类变化，作者据此推断 `EML/ETL` 附近更易发生**陷阱形成和电荷累积**。负离子 LDI-TOF MS 在 EOD B 中检出 `m/z 166`（mCBP 咔唑相关离子，`7.6×`）、`m/z 318`（保留部分 mCBP 骨架，`4.4×`）、`m/z 649`（mCBP 相关加合物，`1.8×`，注：正文对初始信号存在未检出/很弱两种表述）及 `m/z 1019`（ν-DABNA 脱苯基片段，`1.7×`）。Jaguar `B3LYP/6-31G*` 计算的键解离能（BDE）给出：`ν-DABNA` ④ 键阴离子态 `1.43 eV`、`T₁` 态 `0.61 eV`；`mCBP` ① 键阴离子态 `1.85 eV`、`T₁` 态 `0.52 eV`；`MADN` 三个 C–C 键阴离子态 `4.25–4.26 eV`、`T₁` 态 `2.93–3.16 eV`。
   - **阻挡层/发射体自由基阴离子计算弱键**：`dcz-anion-ebl` [^2] 报告 EBL 材料自由基阴离子态最弱 `C–N` 键计算 BDE：`DCZ-1 = 1.861 eV`、`DCZ-2 = 1.893 eV`、`SiCzCz = 1.627 eV`（计算值不可直接换算为器件小时数）。`shiga-2026-dpsi-blue-lifetime` [^1][^4][^6] 计算显示硅桥 MR 外围取代（`DPSi-4BP-BN`、`DPSi-3DBT-BN` 对比 `DPSi-Ph-BN`）可提高脆弱 `C–N` 键在自由基阴离子态的 BDE；在 `3 wt% mCBP` 未敏化膜中延迟寿命仍达约 `249` 和 `261 μs`，经 `PtON-TBBI` 敏化后降至 `3.4` 和 `15.3 μs`，四组分器件按 `n = 1.75` 外推至 `1,000 cd/m²` 的估算 `LT80` 分别为 `213 / 75.5 / 52.2 h`（无敏化对照约 `4 h LT80`）。
   - **电子传输/阻挡层位置敏感性**：`kiriyama-mestrz2-degradation` [^2] 发现双三嗪 `MesTRZ2` 在电子单载流子电流与光激发协同下，置于空穴阻挡层（HBL）比电子传输层（ETL）更敏感（双极化子为候选机制，尚待直接辨认中间态）。
   - **激子构象扭转与解离重组模型**：`xue-2022-bn-raman` [^1][^2][^4] 在 `mCBP` 中对比 `BN-PhOH`（`1 wt%`，峰值 EQE `19.0%`）、`BN-PhOCH₃`（`3 wt%`，`25.6%`）、`BN-PhN(CH₃)₂`（`3 wt%`，`24.1%`），无封装空气测初始 `100 cd/m²` 的 `LT50` 为 `1.7 / 4.4 / 7.7 h`，结合原位 Raman 关联外围苯基与 BN 核的扭转幅度。`zhang-2023-bnpa-dynamic-stability`（经 `polaron-bond-polarization-degradation` [^5] 引述）则提出 `T₁` 断键后若能经近基态交叉区重新成键恢复原结构，净不可逆损伤将显著低于无回反应通道的断裂。
   - **上转换器件寿命对比**：`wang-2023-dbcz-mes` [^3] 在 `α,β-ADN` 三重态上转换器件（`12 mA/cm²` 恒流）中测得 `1 wt%` `DBCz-Mes`、`BCz-BN`、`t-DABNA` 的 `LT97` 分别为 `177.9`、`9.2`、`45.0 h`。

---

## 二、同位素效应级别与跨文献氘代寿命增益的对账

### 2.1 自由基阳离子主导降解机理中的同位素效应幅度、级别与决速步本质

基于当前授权通道（Arm B）：
1. **已核查记载的定性表述**：  
   - `jhun-2025-degradation` [^1][^3] 提出 `1,4-氮硼杂芳环` MR-TADF 自由基阳离子的降解经历**“分子内环化后发生氢原子转移”**路径，并指出“氘代同位素效应为所提出的阳离子反应路径提供了额外证据”。
   - `deuteration-isotope` [^4][^5] 同时指出，氢换为氘会改变相关振动频率和零点能，并且**器件寿命的倍率包含多个过程，不能直接当作某一步化学反应的速率比**。
2. **当前通道未记载的底层细分参数（严禁编造）**：  
   - **氘代模型发射体具体代号**：当前通道未记载该项。
   - **定量电化学降解测试与器件老化中的精确 `k_H/k_D` 幅度与误差**：当前通道未记载该项。
   - **同位素效应级别判定（一级 primary KIE vs 二级 secondary KIE）**：当前通道中检索“一级同位素 / 二级同位素 / primary KIE / secondary KIE”均为 `0` 命中，未记载该项判定。
   - **反应决速步（RDS）成键/断键本质的详细论证（如环化 C–C 成键 vs 后续 C–H/C–D 断键的过渡态与势垒分配）**：当前通道未记载该项原文细节。  
   *(注：按 Wiki 已给出的反应序列“分子内环化后发生氢原子转移”仅能定性看出反应包含环化与氢转移两个阶段，但究竟哪一步为决速步及对应何种级别 KIE，必须在受授权的原文或扩展知识库中核实，当前 Arm B 通道不能代替原文作出断言。)*

---

### 2.2 跨文献报道的 1.2×–7.15× 氘代寿命增益汇总与是否矛盾的辨析

虽然当前通道缺少 `jhun-2025-degradation` 自身的 KIE 数值，但 Wiki 与 `desk8.sqlite3` 完整收录了 **8 篇**含氘代对照的发光体/敏化剂研究（另含 2 篇仅报效率或单组寿命的对照研究）。逐项核对精确数值与测量口径如下表：

| Wiki `slug` 与体系（氘代位置/对象） | 器件架构与发光层配方 | 寿命指标与初始亮度 $L_0$（实测 vs 外推） | 未氘代 → 氘代寿命 | 纯同位素增益倍数 | 光物理/效率伴随变化与核查说明（`record_id`） |
| :--- | :--- | :--- | :--- | :---: | :--- |
| **`wang-2024-deuterated-dbf`** [^1][^2][^4] <br>化合物 1 → 2 → 3（DBF 与 BN 骨架分步氘代） | `mCBP / 7.5 wt% 5TCzBN / 1 wt% 终端` | **LT80**，`1,000 cd/m²`，**实测** | `3.4 h`（1）→ `5.7 h`（2）→ `24.3 h`（3） | **1.68×**（2/1）<br>**7.15×**（3/1）<br>**4.26×**（3/2） | `wiki:carbon8-dbf-d-1/2/3-life-lt80`；正文一处将 1 写作 `3.1 h`，表 3 为 `3.4 h`。同期 `1,000 cd/m²` EQE `14.1% → 15.2% → 19.9%`；`1 wt% PhCzBCz` 膜 PLQY `75.3/77.0/77.8%`，$k_{\mathrm{RISC}}$ `0.98/1.18/0.88 × 10⁴ s⁻¹`。另报化合物 3 换 `SiCzCz(61%)/SiTrzCz2(30.5%)` 等后的 **`97.1 h`**（`wiki:carbon8-dbf-d-3-hybrid-lt80`）**不可计入氘代增益**。 |
| **`quan-2025-deuterated-odabna`** [^1][^3] <br>三硼 `ω′-DABNA` → 部分氘代 `ω′-DABNA-D` | 二元：`DMIC-TRZ / 0.5 wt%` | **LT80**，`1,000 cd/m²`，**实测** | `188 h` → `321 h` | **1.71×** | `wiki:quan-h-lt80`, `wiki:quan-d-lt80`；`1,000 cd/m²` EQE `26.1% → 30.7%`。 |
| 同上（磷光敏化组） | 三元：加 `Ir(ppy)₃` 磷光敏化 | **LT80**，`5,000 cd/m²`，**实测** | `236 h` → `394 h` | **1.67×** | `wiki:quan-h-psf-lt80`, `wiki:quan-d-psf-lt80`；按加速指数 **`n = 1.7`** 外推至 `1,000 cd/m²` 为 `3,641 → 6,078 h`（`wiki:quan-h/d-psf-project-lt80`，比值仍 `1.67×`）。 |
| **`quan-pab-deuteration`** [^1][^3] <br>深蓝 `PAB` → `PAB-d` | 老化：`1 wt% in SiTrzCz2`，`25 nm EML` | **LT50**，`1,000 cd/m²`，**实测** | `5.8 h` → `10.2 h` | **1.76×** | `wiki:quan-pab-deuteration-3/6`；`3 wt% PPF` 膜 PLQY `87% → 95%`，$\tau_{\mathrm{DF}}$ `35.0 → 31.1 μs`（`wiki:quan-pab-deuteration-1/4`）；未敏化 `1,000 cd/m²` EQE 仅差 `0.9` pp（TSF 差 `0.5` pp，而未敏化→TSF 增 `9.4/9.0` pp）。`PAB-d` 的 `100 cd/m²` `574 h`（`xlsx:实验性质:27017`）为模型外推。 |
| **`xue-2026-dbfsi`** [^1][^3] <br>纯绿 `m-DBFSi` → 局部氘代 `m-DBFSi-d`（另列异构体 `p-DBFSi`） | 二元：`DMIC-TRZ` 主体 | **LT50**，`1,000 cd/m²`，恒流**实测** | `371 h` → `450 h`（`p-DBFSi`: `299 h`） | **1.21×**（`m-d/m`）<br>*混入异构体为 1.51×* | `wiki:xue-dbfsi-p/m/md-lt50`；EL 均 `517/17 nm`，峰值 EQE `40.1% → 41.9%`，`1,000 cd/m²` `24.6% → 26.3%`。 |
| 同上（磷光敏化组） | 三元：`2:10:88 Ir(ppy)₃/DMIC-TRZ` | **LT80**，`5,000 cd/m²`，**实测** | `120 h` → `149 h`（`p-DBFSi`: `85 h`） | **1.24×**（`m-d/m`）<br>*混入异构体为 1.75×* | `wiki:xue-dbfsi-p/m/md-lt80`；Fig. 5d 标注换算至 `1,000 cd/m²` 为 `1,421 / 2,006 / 2,491 h`（`wiki:xue-dbfsi-p/m/md-lt80-projected`；数值核验匹配 $5^{1.75}$，但 Wiki 原文未明文记载指数值）。 |
| **`huang-2023-perdeuteration-preprint`** [^4][^5][^6][^7] <br>D–A 敏化剂全氘代：`5CzBN` → `D-5CzBN`；`5tCzBN` → `D-5tCzBN` | 直接 TADF：`SiCzCz:SiTrzCz2:发射体 = 53:27:20 wt%`，`24 nm` | **LT80**，`1,000 cd/m²`，恒流**实测** | `5CzBN`: `74 → 210 h`<br>`5tCzBN`: `390 → 949 h` | **2.84×**<br>**2.43×** | `wiki:huang-d-device-5czbn/d-5czbn/5tczbn/d-5tczbn-lt80`；预印本 v1（正式版 DOI `10.1038/s41566-024-01379-1`，合并仅计一次）。甲苯 `10⁻⁵ M` 通氮：PLQY `75→88%`、`87→96%`，$\tau_{\mathrm{DF}}$ `11.4→11.0`、`9.8→9.1 μs`，$k_{\mathrm{RISC}}$ `9.16→9.88`、`11.0→13.1 × 10⁵ s⁻¹`。敏化 `1 wt% ν-DABNA`：`TSF-A` `398 h`、`TSF-B` `1,365 h`（名义 `53:27:20:1`，`EL 468/19 nm`；对照 `BD-02` 为 `65:35/15 wt%`，`505 h`）。 |
| **`song-2026-anthracene-tsct`** [^5][^7][^8][^9] <br>蒽桥 U 形 TSCT：`U-NBN-tCz` / `U-OBN-tCz` 及其氘代体 | **TTU 荧光 OLED**：`BH02 / 3 wt%`，`20 nm`（非 TADF 架构） | **LT80**，`1,000 cd/m²` | NBN: `24.17 → 93.9±10.0 h`（代表 `92.00 h`）<br>OBN: `44.52 → 147.0±12.0 h`（代表 `142.77 h`） | **3.88×**（代表 `3.81×`）<br>**3.30×**（代表 `3.21×`） | `wiki:song-anth-tsct-un/dun/uo/duo-ttu-life-lt80`；线形对照 `L-NBN-tCz` 仅 `6.70 h`。重复制备 `n = 3`。**氘代后薄膜 $\tau_{\mathrm{DF}}$ 变长且 $k_{\mathrm{RISC}}$ 下降**（见 §1.1）。另报独立 `5TCzBN` 敏化 / `DPEPO` TADF 器件效率（无寿命合并）。 |
| **`jung-2023-deuterated-sensitizer`** [^1][^3] <br>D–A 敏化剂 `DPA-BO` 给体（`d-DPA-BO`）、受体（`DPA-d-BO`）、双氘代（`d-DPA-d-BO`） | (a) 直接：`BH / 3 wt%` | **LT90 / LT50**，`1,000 cd/m²`，**投影** | LT90: `3.1 / 3.8 / 4.6 / 10.6 h`<br>LT50: `102.2 / 159.1 / 151.7 / 208.6 h` | LT90: **3.42×**<br>LT50: **2.04×** | `xlsx:实验性质:27029/27041/27053/27065`（LT90）与 `27030/27042/27054/27066`（LT50）。**同一系列因终点不同倍率相差显著！** `DPEPO/10 wt%` 298 K $\tau_{\mathrm{DF}}$ 为 `67.2/65.4/64.1/59.5 μs`。 |
| 同上 | (b) `mCBP / 15 wt% 敏化剂 / 10 wt% BN3` | **LT90**，`1,000 cd/m²`，**投影** | `12.3 → 15.4 / 19.1 / 23.4 h` | **1.25× / 1.55× / 1.90×** | `wiki:jung-yellow-3/4/5/6-lt90`。 |
| 同上 | (c) `mCBP / 15 wt% 敏化剂 / 1 wt% t-Bu-v-DABNA` | **LT50**，**图表投影**（亮度标注存冲突：`100` vs `1,000 cd/m²`） | `19.7 → 27.3 h` | **1.39×** | `wiki:jung-blue-1/2-lt50`；正文、Fig. 6 与 Table 3 表注对该蓝光亮度标注不一致。 |
| **`lee-2025-dipt-deuterated-sensitizers`** [^4] <br>双核 Pt 磷光敏化剂 `Di-Pt-CH3` → `Di-Pt-CD3` | 磷光器件对照（非 MR 直接器件） | 寿命，`1,000 cd/m²` | 相对倍数报道 | **2.6×**（vs `Di-Pt-CH3`）<br>*4.7× vs `Ir(cb)₃`* | 必须剥离同配体氘代（`2.6×`）与金属敏化剂替换（`4.7×`）；以 `ν-DABNA` 为终端的 `A3`/`C3` 敏化器件仅比峰值 EQE（`26.6%` vs `25.4%`）与 `1,000 cd/m²` 滚降（`17.6%` vs `9.8%`）。 |
| 仅作范围边界提示（无完整寿命倍比） | `bnpczphd-2026-deuterated-donor` [^1]（`6 wt%`）；`chen-2025-azepine-blue` [^1][^3]（`tCzPAzBN-d10`） | 前者**当前通道未记载寿命**；后者仅报 `LT50 = 86 h`（`1,000 cd/m²`，专门稳定性堆栈） | — | — | `BN-pCzPh → BN-pCzPhD` 峰值 EQE `33.6% → 37.6%`（氘代组 `1,000 cd/m²` 仍降至 `14.7%`）；`tCzPAzBN-d10` 无同架构未氘代寿命对照，且 `86 h` 不可与效率表 `40.1%`（均值 `40.6 ± 1.0%`）拼成同一器件（见 `targeted-donor-azepine-deuteration` [^1][^2][^5]）。 |

**为什么低/不显著同位素效应的机理结果与上述 1.7×–7.15×（乃至部分 1.2×）器件寿命增益并不矛盾？**（基于 Wiki 现有证据的严格逻辑对账）：
1. **单步基元反应速率比 $\neq$ 整机运行寿命倍率**：`deuteration-isotope` [^5] 明确指出，器件运行寿命的倍率**包含多个耦合过程**（如零点能/高频振动抑制导致的非辐射损耗变化、PLQY 上升、恒亮度老化下驱动电流密度下降带来的电荷剂量减轻、以及其他并发降解通道的权重变化），不能直接等价于某一步基元化学反应的速率比 $k_H/k_D$。例如 `quan-2025-deuterated-odabna` 中 `1,000 cd/m²` EQE 同步从 `26.1%` 升至 `30.7%`，`wang-2024-deuterated-dbf` 寿命架构中 `1,000 cd/m²` EQE 也从 `14.1%` 升至 `19.9%`，同亮度下器件实际承受的电流负荷已明显改变（参见 `sensitizer-aging-dose` 的剂量辨析框架）。
2. **氘代对象、分子母核、位点与器件工作机制各异**：`jhun-2025-degradation` 针对特定 `1,4-氮硼杂芳环` MR-TADF 体系的自由基阳离子氧化路径；而上表中 `2.43–2.84×`（`huang-2023-perdeuteration-preprint`）与 `1.25–3.42×`（`jung-2023-deuterated-sensitizer`）作用于 **D–A 型 TADF 敏化剂**，`2.6×`（`lee-2025-dipt-deuterated-sensitizers`）作用于**双核 Pt 磷光敏化剂甲基**，`3.21–3.88×`（`song-2026-anthracene-tsct`）处于 **TTU 荧光器件**，`1.21–1.24×`（`xue-2026-dbfsi`）、`1.67–1.71×`（`quan-2025-deuterated-odabna`）、`1.76×`（`quan-pab-deuteration`）与 `1.68× / 7.15×`（`wang-2024-deuterated-dbf`）也分属不同母核、位点与主体矩阵。正如 `deuteration-lifetime-location` 强调，现有跨论文数据无法将振动损耗、载流子平衡、主体退化与特定位点化学降解分离，更**不能按 `7.15` 与 `1.71` 的数字差值给氘代位置排普适优先级**。
3. **跨文高倍数中往往混入非同位素变量与统计口径差异**：严格剥离后，同一母核单纯局部氘代的同架构增益可低至 `1.21–1.24×`（`xue-2026-dbfsi`）或 `1.25–1.90×`（`jung-2023-deuterated-sensitizer` BN3 敏化器件），与极高倍数案例形成完整谱系。

---

### 2.3 跨论文整合氘代寿命增益倍数时必须严格剥离的混杂因素

结合 Wiki 各对比专题（`deuteration-lifetime-location`、`lifetime-extrapolation`、`polaron-bond-polarization-degradation` [^8]、`targeted-donor-azepine-deuteration`、`blue-charge-lifetime-review` [^1]），在横向比较或汇总氘代倍数前必须强制剥离以下五类口径变量：

1. **器件架构、主体/传输层、敏化剂类型与掺杂浓度变更**：
   - 切勿把**主体/传输层替换**算作氘代增益：`wang-2024-deuterated-dbf` 中化合物 3 由 `mCBP`（`24.3 h`，`7.15×`）改为 `SiCzCz:SiTrzCz2` 混合主体及不同传输层后的 `97.1 h` 绝不可计入同位素倍率；`jun-2026-vdabna-host-degradation` 仅换主体（`mCBP → MADN`）就使 `LT50` 改变 `2.47×`；`tanaka-1dpcz-polarization` 仅换主体（`mCBP → 1DPCz`）使敏化 `LT95` 提升约 `2×`。
   - 切勿把**区域异构体替换或金属替换**混入氘代增益：`xue-2026-dbfsi` 中 `m-DBFSi-d / m-DBFSi` 为 `1.21–1.24×`，而对 `p-DBFSi` 则虚增为 `1.51–1.75×`；`lee-2025-dipt-deuterated-sensitizers` 中 `Di-Pt-CD3` 对 `Di-Pt-CH3` 为 `2.6×`，对 `Ir(cb)3` 为 `4.7×`；`song-2026-anthracene-tsct` 须将 `U-` 与 `L-` 构型变更同氘代分离。
   - 切勿把**不同配方/专门稳定性堆栈与效率器件混排**：`huang-2023-perdeuteration-preprint` 中 `TSF-A/B`（`53:27:20:1`）与 `BD-02` 磷光对照（`65:35/15 wt%`）配方不同；`chen-2025-azepine-blue` 的 `tCzPAzBN-d10` `86 h LT50` 为专门优化的寿命器件；`quan-pab-deuteration` 薄膜用 `3 wt% PPF` 而老化器件用 `1 wt% SiTrzCz2`（`25 nm`）。

2. **初始亮度（$L_0$）、恒流/恒亮度驱动模式与老化电荷剂量**：
   - 不同文献实测起点悬殊：`xue-2022-bn-raman` 为 `100 cd/m²` 无封装空气老化；`tanaka-1dpcz-polarization` 为 `750 cd/m²`；`quan-2025-deuterated-odabna` 二元器件为 `1,000 cd/m²` 而 `Ir(ppy)₃` 敏化器件为 `5,000 cd/m²`；`kim-2022-tbe-phosphor-sensitized` 底发射为 `1,000 cd/m²`、顶发射为 `1,260 cd/m²`（见 `oled-stability`）；`wang-2023-dbcz-mes` 采用恒流 `12 mA/cm²` 而非固定初始亮度。
   - 须核查**同篇文献内的亮度标注冲突**：`jung-2023-deuterated-sensitizer` [^3] 蓝光 `t-Bu-v-DABNA` 器件正文、Fig. 6 与 Table 3 表注同时出现 `100` 与 `1,000 cd/m²` 不一致标注。
   - 等亮度测试下，若氘代同步提高工作点 EQE，器件实际驱动电流密度降低，会将“电荷剂量减小”与“本征化学/振动稳定性提升”叠加在同一倍率中（`sensitizer-aging-dose`）。

3. **寿命衰减终点（LT97 / LT95 / LT90 / LT80 / LT60 / LT50）**：
   - `blue-charge-lifetime-review` 表 4（经 `polaron-bond-polarization-degradation` [^8] 转引）给出典型警示：同在标称 `1,000 cd/m²` 下，`p4TCzPhBN + t-DABNA` 报 `LT80 = 60 h`、`HDT-1 + ν-DABNA` 双叠层报 `LT95 = 18 h`、`PCz-Trz + ν-DABNA` 报 `LT50 = 113 h`，不同终点与单/双叠层绝对不可横比排序。
   - **同一器件的氘代倍率随衰减终点大幅漂移**：`jung-2023-deuterated-sensitizer` 中 `BH / 3 wt%` 直接器件（`d-DPA-d-BO / DPA-BO`）按 `LT90` 算为 **`3.42×`**（`10.6 / 3.1 h`），而按 `LT50` 仅 **`2.04×`**（`208.6 / 102.2 h`）。因此 `quan-pab-deuteration` 的 `LT50`（`1.76×`）与 `quan-2025-deuterated-odabna` 的 `LT80`（`1.71×`）虽数值相近，却不可视为等价或归因于同一退化路径（`deuteration-lifetime-location` [^4]）。

4. **实测 vs 亮度加速外推口径与加速指数 $n$**：
   - 亮度加速公式 $L_0^n \cdot \mathrm{LT} = \text{const}$ 中，Wiki 记录的不同论文采用不同经验指数：$n = 1.7$（`quan-2025-deuterated-odabna`、`zhang-2022-pcx` 见 `lifetime-extrapolation` [^1]）、$n = 1.75$（`shiga-2026-dpsi-blue-lifetime`、`du-2026-bn5h-bn7h`、`kori-2025-phpxz-htl-interface` 见 `oled-stability`）、$n = 1.80$（`cai-2022-au-bn`、`fu-2025-diqao-triplet-intermediate` 见 `oled-stability`，其中 `fu-2025` 还叠加了曲线虚线延长段）。
   - `xue-2026-dbfsi` 的 `1,421 / 2,006 / 2,491 h`（数值上对应 $5,000 \to 1,000\ \text{cd/m}^2$ 下 $n = 1.75$，Wiki 未明文打印该指数）、`quan-pab-deuteration` 的 `100 cd/m²` `574 h`、`jung-2023-deuterated-sensitizer` Table 3 中标注的投影（projected）`LT90`/`LT50`，都**绝不能与直接实测寿命混为一组**；若氢/氘体系各自的真实加速指数并不相等，外推后的增益倍数本身也会随目标亮度偏移。

5. **单台代表值 vs 重复统计值及预印本/正式版去重**：
   - `song-2026-anthracene-tsct` [^7][^8] 同时给出代表器件单值（`92.00`、`142.77 h`）与 `n = 3` 统计值（`93.9 ± 10.0`、`147.0 ± 12.0 h`）；`wang-2024-deuterated-dbf` 存在正文 `3.1 h` 与 Table 3 `3.4 h` 的内部轻微出入；`jhun-2025-degradation` 与 `huang-2023-perdeuteration-preprint` 均存在 Research Square v1 预印本与期刊正式版对应关系，跨文献 Meta 汇总时须严格去重、仅计一次。

---

## 三、核查出处索引（Arm B Wiki `slug` 与 `record_id`）

- **核心机理与综述专题**：`jhun-2025-degradation`（[^1][^2][^3]）、`polaron-2024-sensitizer-aging`（[^1][^3]）、`polaron-bond-polarization-degradation`（[^1]–[^8]）、`deuteration-isotope`（[^1]–[^5]）、`deuteration-lifetime-location`（[^1]–[^5]）、`lifetime-extrapolation`（[^1]）、`oled-stability`、`blue-charge-lifetime-review`（[^1]）、`sensitizer-aging-dose`、`targeted-donor-azepine-deuteration`（[^1][^2][^5]）。
- **脱钩/带电弱键/光解对照论文词条**：`mamada-blue-tadf-durability`（[^2][^3]，`wiki:mamada-blue-tadf-durability-1/3/5/7`）、`jun-2026-vdabna-host-degradation`（[^1]–[^9]，`wiki:jun-2026-vdabna-host-degradation-a/b-life-lt50m` 等）、`dcz-anion-ebl`（[^2]）、`kiriyama-mestrz2-degradation`（[^2]）、`shiga-2026-dpsi-blue-lifetime`（[^1][^4][^6]）、`si-2026-photodegradation`（[^1][^3]）、`xue-2022-bn-raman`（[^1][^2][^4]）、`wang-2023-dbcz-mes`（[^3]）、`tanaka-1dpcz-polarization`（经 `polaron-bond-polarization-degradation` [^4][^7] 引述）。
- **氘代寿命对照论文词条**：`wang-2024-deuterated-dbf`（[^1][^2][^4]，`wiki:carbon8-dbf-d-1/2/3-life-lt80`、`wiki:carbon8-dbf-d-3-hybrid-lt80`、`wiki:carbon8-dbf-d-1/2/3-film-risc`）、`quan-2025-deuterated-odabna`（[^1][^3]，`wiki:quan-h/d-lt80`、`wiki:quan-h/d-psf-lt80`、`wiki:quan-h/d-psf-project-lt80`）、`quan-pab-deuteration`（[^1][^3]，`wiki:quan-pab-deuteration-1/3/4/6`、`xlsx:实验性质:27017`）、`xue-2026-dbfsi`（[^1][^3]，`wiki:xue-dbfsi-p/m/md-lt50/lt80/lt80-projected`）、`huang-2023-perdeuteration-preprint`（[^4]–[^7]，`wiki:huang-d-device-5czbn/d-5czbn/5tczbn/d-5tczbn/tsf-a/tsf-b/bd-02-lt80`）、`song-2026-anthracene-tsct`（[^5]–[^9]，`wiki:song-anth-tsct-un/dun/uo/duo-ttu-life-lt80`）、`jung-2023-deuterated-sensitizer`（[^1][^3]，`wiki:jung-yellow-3/4/5/6-lt90`、`wiki:jung-blue-1/2-lt50`、`xlsx:实验性质:27029/27030/27041/27042/27053/27054/27065/27066`）、`lee-2025-dipt-deuterated-sensitizers`（[^4]）、`bnpczphd-2026-deuterated-donor`（[^1]）、`chen-2025-azepine-blue`（[^1][^3]）。