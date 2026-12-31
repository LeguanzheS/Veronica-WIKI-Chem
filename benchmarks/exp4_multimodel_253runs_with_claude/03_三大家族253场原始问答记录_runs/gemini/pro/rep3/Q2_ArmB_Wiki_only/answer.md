以下基于当前实验通道（Arm B：仅限 MR-TADF Wiki 词条及结构化检索台 `desk8.sqlite3`）已完成全面检索与交叉核对。凡本通道未收录的底层细分实验数值或原始判据，均严格按事实边界标注“当前通道未记载该项”，不作推测或补填。

---

## 核心证据总览与 Arm B 通道边界说明

在当前 Wiki 与 `desk8.sqlite3` 通道中，与本题直接相关的核心机理文献为 `jhun-2025-degradation`（DOI：`10.1038/s41467-024-55620-0`，*Nature Communications* 2025；同研究预印本 Research Square v1 DOI：`10.21203/rs.3.rs-4184912/v1` 仅作版本去重索引，合并计一次；出处：`jhun-2025-degradation` `[^1]`–`[^3]`），以及关联专题与对照组研究（`deuteration-lifetime-location`、`deuteration-isotope`、`mamada-blue-tadf-durability`、`polaron-2024-sensitizer-aging`、`polaron-bond-polarization-degradation`、`jun-2026-vdabna-host-degradation`、`eqe-ranking-lifetime`、`lee-2026-chlorine-omega`、`dcz-anion-ebl`、`kiriyama-mestrz2-degradation`、`si-2026-photodegradation`、`wang-2024-deuterated-dbf`、`huang-2023-perdeuteration-preprint`、`jung-2023-deuterated-sensitizer`、`quan-2025-deuterated-odabna`、`quan-pab-deuteration`、`xue-2026-dbfsi`、`lee-2025-dipt-deuterated-sensitizers`、`song-2026-anthracene-tsct`、`bnpczphd-2026-deuterated-donor`、`chen-2025-azepine-blue`、`lifetime-extrapolation`、`blue-charge-lifetime-review`、`oled-stability` 等）。

**通道数据边界提示**：`desk8.sqlite3` 的 `record` 表中**未录入 `jhun-2025-degradation` 的任何结构化定量记录（0 条）**，`mention` 表仅挂载 3 个标注为 `source_match_unreviewed` 的未人工复核分子实体线索（`LIB-A501B12F12E27B46` = `DABNA-1`、`FIG-3CDFB9E2E68E92C0` = `MR-Cz-1`、`LIB-5F71C9B9DBA5FD33` = `LUMI-emission_sol-273`）。此外，`polaron-2024-sensitizer-aging` 在 `record` 表中亦为 0 条。下文在呈现全部已核实实测数据与定性机理结论的同时，逐项明确标注当前通道未记载的细分项。

---

## 一、激子动力学／光解稳定性与器件实测寿命的脱钩及主导化学降解路径

### 1.1 延迟寿命 $\tau_{\text{DF}}$、$k_{\text{RISC}}$ 与效率滚降能否预测蓝光 MR-TADF／TADF 器件实测寿命？

**明确结论：不能。** 当前通道收录的多组同架构对照与综述证据一致表明，延迟荧光寿命 $\tau_{\text{DF}}$（越短不一定寿命越长）、$k_{\text{RISC}}$、峰值 EQE 乃至极低的效率滚降幅度，均无法单调预测器件实测工作寿命（LT95／LT90／LT50）排序：

1. **蓝光 TADF 四材料配对对照（`mamada-blue-tadf-durability`）**：在 20 wt% mCBP 掺杂薄膜（表 1，出处：`mamada-blue-tadf-durability` `[^3]`）与 20 wt% 直接发光器件（初始 1,000 cd/m² 测 LT95，部分寿命引自此前研究，出处：`mamada-blue-tadf-durability` `[^2]`）的对照中，**$\tau_{\text{DF}}$ 最长的材料反而取得了最长的 LT95，而 $\tau_{\text{DF}}$ 最短的材料寿命倒数第二**：

| 材料 | 20 wt% mCBP 薄膜 $\tau_{\text{DF}}$（μs） | 初始 1,000 cd/m² 器件 LT95（h） | 可核查出处 |
|---|---:|---:|---|
| `2Cz2PhCz2BN` | 4.1 | 0.3 | `mamada-blue-tadf-durability` `[^2][^3]`；`wiki:mamada-blue-tadf-durability-1` |
| `4PhCz2BN` | 1.6（最短） | 1.3 | `mamada-blue-tadf-durability` `[^2][^3]`；`wiki:mamada-blue-tadf-durability-3` |
| `HDT-1` | 2.9 | 29 | `mamada-blue-tadf-durability` `[^2][^3]`；`wiki:mamada-blue-tadf-durability-5` |
| `3Cz2DPhCzBN` | 5.7（最长） | 200（最长） | `mamada-blue-tadf-durability` `[^2][^3]`；`wiki:mamada-blue-tadf-durability-7` |

   - 口径边界：该组仅含 4 个样品（20 wt% 直接器件），足以否定“仅按 $\tau_{\text{DF}}$ 越短越好筛选蓝光耐久性”的经验律，但本身不足以单独定论化学降解机制（`mamada-blue-tadf-durability` 正文）。

2. **效率滚降保持率与 LT90／LT95 的剧烈脱钩**：
   - 在 `eqe-ranking-lifetime` 引述的 `liang-thqbn-thesis` 中，器件 5 和器件 6 在 1,000 cd/m² 下相对峰值的 EQE 保持率分别为 `4.49/4.56 ≈ 98.5%` 和 `5.16/5.27 ≈ 97.9%`（滚降极小且几乎相同），但相同初始亮度 1,000 cd/m² 下的 LT90 分别为 **`0.3 h` 和 `101 h`**（相差约 337 倍；同时二者 EL 峰分别为 465 nm 与 491 nm，相同光度亮度下的光子输出与驱动电流密度仍需单独拆解；出处：`eqe-ranking-lifetime` `[^5]`）。
   - 在 `lee-2026-chlorine-omega`（亦见 `oled-stability` 第 56 行）固定主体与敏化剂、仅更换 1 wt% 超荧光终端发射体的对照中：`ω-DABNA-4TBP` 与 `ω-DABNA-4CzP` 的最大 EQE 分别为 `36.1%` 与 `35.1%`，1,000 cd/m² 时 EQE 分别为 `33.2%` 与 `34.0%`（即 `4CzP` 滚降反而更低），但初始 1,000 cd/m² 实测 LT95 却分别为 **`384 h` 与 `3.9 h`**（相差约 98 倍；作者指出后者存在直接复合差异；出处：`lee-2026-chlorine-omega` `[^1][^3]`）。

3. **同一发射体 `ν-DABNA` 更换主体时的动力学–滚降–寿命对照（`jun-2026-vdabna-host-degradation`）**：
   - 层序均为 `ITO/TAPC(30 nm)/主体:2 wt% ν-DABNA(30 nm)/TmPyPB(40 nm)/LiF(1 nm)/Al(100 nm)`，EL 半峰宽均为 21 nm（正文未列精确 EL 峰位；`jun-2026-vdabna-host-degradation` `[^1][^2]`）：
     - `mCBP`（器件 B）：薄膜 PL 峰 `471 nm`、PLQY `85%`、$\tau_{\text{PF}} = 6.67\ \text{ns}$、$\tau_{\text{DF}} = 3.72\ \mu\text{s}$、$k_{\text{ISC}} = 4.40 \times 10^7\ \text{s}^{-1}$、$k_{\text{RISC}} = 3.81 \times 10^5\ \text{s}^{-1}$、$k_r^S = 1.06 \times 10^8\ \text{s}^{-1}$；峰值 EQE `13.65%`、1,000 cd/m² EQE `3.70%`（滚降约 `73%`），CIE `(0.1378, 0.1165)`，初始 1,000 cd/m² 实测 **LT50 = `31.5 min`**（`jun-2026-vdabna-host-degradation` `[^1]`–`[^3][^5]`）。
     - `MADN`（器件 A）：薄膜 PL 峰 `469 nm`、PLQY `75%`、单指数衰减 $\tau = 2.57\ \text{ns}$（未分辨出延迟组分，未给 $\tau_{\text{DF}}$ 与 $k_{\text{RISC}}$，归因于三重态转移给低 $T_1$ 的 MADN）、$k_{\text{ISC}} = 9.73 \times 10^7\ \text{s}^{-1}$、$k_r^S = 2.92 \times 10^8\ \text{s}^{-1}$；峰值 EQE `5.33%`、1,000 cd/m² EQE `5.30%`（滚降约 `0.6%`），CIE `(0.1292, 0.0872)`，初始 1,000 cd/m² 实测 **LT50 = `77.7 min`**（较 mCBP 延长至 `2.47` 倍；`jun-2026-vdabna-host-degradation` `[^1]`–`[^3][^5]`）。
   - 该对照显示即便无有效 TADF 延迟回收（$\tau_{\text{DF}}$ 消失、峰值 EQE 低 8.32 个百分点），通过改变主体 $T_1$ 驻留与电荷／激子退化环境仍可获得更低滚降与更长 LT50（注意单位为 **min** 且终点为 LT50，未报告寿命测试驱动电流，不可与小时级 LT95/LT80 直接混排）。

4. **针对 `jhun-2025-degradation` 中多种 1,4-氮硼杂芳环蓝光 MR-TADF 发射体的具体 $\tau_{\text{DF}}$、$k_{\text{RISC}}$、滚降幅度、LT95 与溶液单色光光解量子产率（photolysis quantum yield）预测能力**：
   - `jhun-2025-degradation` 词条确认原文在电子页 3（Tables 1–2 及表注）分列了 **2 wt% PMMA 中的光物理、溶液电化学和器件寿命**（出处：`jhun-2025-degradation` `[^3]`）。
   - **当前通道未记载以下底层细分参数**：
     - `jhun-2025-degradation` 中配对蓝光 MR-TADF 发射体系列的完整化合物代号清单、各分子在 2 wt% PMMA 中的具体 $\tau_{\text{DF}}$、$k_{\text{RISC}}$、效率滚降幅度与实测 LT95 数值（当前通道仅在 `mention` 表保留 3 条未复核实体线索：`DABNA-1`、`MR-Cz-1`、`LUMI-emission_sol-273`，无对应 Tables 1–2 行级记录）；
     - 溶液单色光光解量子产率的具体数值、激发波长、溶剂条件及光解排序与 LT95 排序的定量相关性。
   - **跨文献补充佐证（光解 vs 电解／带电物种对照）**：
     - `polaron-2024-sensitizer-aging`（DOI：`10.1002/adom.202302815`，电子页 8 及页 10 Conclusion）同样将**光解、整体电解、液相色谱及 TBRb 终端 OLED 老化并列**，明确用于区分中性激发态与带电物种降解，并发现某些能量转移更快的 MR-TADF 敏化剂器件寿命反而短于给受体型敏化剂（出处：`polaron-2024-sensitizer-aging` `[^1][^3]`）。但**当前通道未记载该文光解与电解定量速率／存活率的具体数值**。
     - `si-2026-photodegradation`（DOI：`10.1002/anie.2490607`）研究了**羰基型** MR-TADF 在去氧甲苯中经 `365 nm` 照射 3 min 的光降解（`Acr-DiKTa` 与 `Iso-DiDiKTa` 谱变明显，`PhDPA-DiKTa` 与 `MeODPA-DiKTa` 未见明显谱变），归因于三重态参与从溶剂向羰基的氢原子转移（HAT）；但该机制属于去氧溶液中性光激发态路径，不能替代 OLED 中的带电物种路径（出处：`si-2026-photodegradation` `[^1][^3]`；`jhun-2025-degradation` 与 `si-2026-photodegradation` 的 `method` 关联边）。

### 1.2 主导带电活性物种、分子内化学反应路径、副产物影响与电化学预测指标

1. **主导带电活性物种与分子内反应路径（`jhun-2025-degradation`）**：
   - 针对带 **1,4-氮硼杂芳环（1,4-B,N-heteroaryl）** 的 MR-TADF 发射体，`jhun-2025-degradation` 将器件寿命差异直接归因于**自由基阳离子（radical cation）在氧化电解中的稳定性**，并结合降解产物分析提出：**自由基阳离子经历分子内环化（intramolecular cyclization），随后发生氢原子转移（hydrogen atom transfer, HAT）**的化学降解路径（出处：`jhun-2025-degradation` `[^1]`，电子页 1 摘要、电子页 8 讨论；亦见 `deuteration-isotope` `[^4]`、`deuteration-lifetime-location` `[^3]`）。
   - 独立交叉佐证：`polaron-2024-sensitizer-aging` 亦将 MR-TADF 敏化剂器件寿命较差归因于**空穴俘获后自由基阳离子的低化学稳定性**（出处：`polaron-2024-sensitizer-aging` `[^1]`）。
   - **严禁混淆电荷极性与所在功能层**：如 `jhun-2025-degradation`、`polaron-bond-polarization-degradation` 所警示，阳离子路径不能被以下其他极性／层位的降解机制替代：
     - **自由基阴离子路径（电子阻挡层／发光层）**：`dcz-anion-ebl`（DOI：`10.1038/s43246-025-00973-2`）计算 EBL 材料阴离子态最弱 C–N 键解离能（BDE）：`DCZ-1` = `1.861 eV`、`DCZ-2` = `1.893 eV`、`SiCzCz` = `1.627 eV`（`dcz-anion-ebl` `[^2]`）；`jun-2026-vdabna-host-degradation` 在单电子器件（EOD，2 mA + 365 nm UV 10 h）中用负离子 LDI-TOF MS 观察到 `mCBP` 主体 EOD B 碎片显著增强（`m/z 166` 增强 `7.6` 倍、`m/z 318` 增强 `4.4` 倍、`m/z 649` 增强 `1.8` 倍、`ν-DABNA` 脱苯基 `m/z 1019` 增强 `1.7` 倍），并给出 Jaguar B3LYP/6-31G* 计算 BDE（`ν-DABNA` 键 ④ 阴离子 `1.43 eV`、$T_1$ `0.61 eV`；`mCBP` 键 ① 阴离子 `1.85 eV`、$T_1$ `0.52 eV`；`MADN` C–C 阴离子 `4.25–4.26 eV`、$T_1$ `2.93–3.16 eV`；出处：`jun-2026-vdabna-host-degradation` 正文及 `[^5]`）。
     - **电子流 + 激子协同（空穴阻挡层）**：`kiriyama-mestrz2-degradation` 发现双三嗪电子传输材料 `MesTRZ2` 置于紧邻发光层的 HBL 时比置于 ETL 更易在电子电流与激子共存下退化（提出孤立双受体形成双极化子至高能态的候选机制；出处：`kiriyama-mestrz2-degradation` `[^2]`）。
     - **中性三重态断键与可逆重组**：`zhang-2023-bnpa-dynamic-stability` 提示若断键片段能经近基态交叉区重新成键恢复原结构，则净不可逆损伤显著降低（`polaron-bond-polarization-degradation` `[^5]`）。

2. **降解副产物对载流子传输的影响**：
   - `tao-blue-stability-review`（电子页 15）在宏观层面指出，化学键断裂产物积累后可能形成非辐射复合或激子淬灭中心（出处：`tao-blue-stability-review` `[^3]`）。
   - `jun-2026-vdabna-host-degradation` 在单电子器件应力实验（10 Hz–1 MHz 阻抗谱，0.1 V AC 叠加于 0–2 V 偏置）中观测到老化后 `mCBP` EOD B 的低频（<100 Hz）阻抗显著变化（`MADN` EOD A 变化较小，空穴单载流子对照未呈同类低频变化），佐证电子／激子协同退化伴随电荷传输与界面阻抗演化。
   - **针对 `jhun-2025-degradation` 中具体降解产物的化学结构、质谱峰位（m/z），以及副产物对载流子传输（如空穴／电子俘获深度、单载流子迁移率衰减或驱动电压漂移量化数值）的实验证据**：**当前通道未记载该项。**

3. **可定量预测器件寿命排序的电化学实验指标**：
   - Wiki 已确认 `jhun-2025-degradation` 将器件寿命差异与**溶液氧化电解中自由基阳离子的稳定性**（`jhun-2025-degradation` `[^1][^3]`，Tables 1–2，电子页 3）联系起来，并在 `deuteration-isotope` 与 `deuteration-lifetime-location` 中将其归纳为“氧化电解稳定性／氧化电解产物对照”。
   - **当前通道未记载该项的具体量化电化学指标定义与配对实测数值**（例如具体的氧化电解测试方法名、电位／时间条件、自由基阳离子半衰期／衰减速率常数／循环伏安可逆度／存活率数值、与 LT95 排序的回归拟合 $R^2$ 或配对分子实测对照表）。

---

## 二、同位素效应级别与跨文献氘代寿命增益的严格对账

### 2.1 `jhun-2025-degradation` 模型体系的动力学同位素效应（KIE）与决速步本质

1. **当前通道已确认的定性证据边界**：
   - `deuteration-isotope` 指出：氢换成氘会改变相关振动的频率和零点能（zero-point energy）；研究者既可比较发光行为，也可利用反应速率变化追查可能涉及氢转移的降解路径（出处：`deuteration-isotope` `[^1]`）。
   - `jhun-2025-degradation` 利用**氘代同位素效应**为自由基阳离子分子内环化后发生氢原子转移的反应路径提供了额外证据（出处：`jhun-2025-degradation` `[^1][^3]`，电子页 1、3、8；`deuteration-isotope` `[^4][^5]`）。
   - `deuteration-isotope` 特别给出定量口径警示：**“器件寿命的倍率包含多个过程，不能直接当作某一步化学反应的速率比。”**（出处：`deuteration-isotope` `[^4][^5]`）。

2. **通道缺失项如实披露（严禁编造或越界引用）**：
   - **当前通道未记载** `jhun-2025-degradation` 中氘代模型发射体的具体分子代号、氘代位点与氘代率、在定量氧化电解降解测试与 OLED 器件老化中实测得到的 KIE（$k_H/k_D$）精确数值（及其误差范围）、原文对“一级（primary）对二级（secondary）动力学同位素效应（或反同位素效应）”的明确判定文本。
   - **当前通道未记载** `jhun-2025-degradation` 中关于反应决速步（RDS）具体成键／断键本质（例如环化 C–C 成键步与后续 C–H 断裂／HAT 步谁为决速步、过渡态杂化变化或势垒高度计算值）的原文推导细节。就物理有机原理而言（仅作一般概念性框架说明，不冒充该论文原文数值结论），若观察到接近 1 的弱同位素效应或二级 KIE 而未现典型显著的一级 KIE（即显著大于 1 的速率比），通常意味着 C–H／C–D 键的直接断裂／氢原子转移并非反应的总决速步，而是发生在决速的骨架成键（如阳离子分子内环化）步骤之后（或仅通过杂化重排／振动频率与零点能微扰产生二级同位素效应），从而与“分子内环化后发生氢原子转移”的分步机制相容——但**具体在 `jhun-2025-degradation` 中测得的数值归属与过渡态参数，仍须明确标注为当前通道未记载该项**。

### 2.2 是否与跨文献 1.7 倍至 7 倍以上的器件寿命增益报道相矛盾？

**明确结论：不矛盾。** 原因在于“单步电化学反应 KIE”与“整机 OLED 工作寿命倍率”属于不同物理层级与观测窗口，且各论文间的分子骨架、氘代位置、受测角色（敏化剂 vs 终端发射体）、主导退化机制与测试口径存在根本差异（`deuteration-isotope`、`deuteration-lifetime-location`）：
1. **多重耦合过程放大**：整机器件寿命同时受高频 C–H 振动非辐射失活（抑制热耗散与内转换，如 `huang-2023-perdeuteration-preprint` `[^3]`）、激子产率／PLQY 提升、载流子平衡／电压漂移、主体与界面退化以及化学降解速率等多因素控制。因此，哪怕某单一电化学降解基元步骤仅呈现温和或二级同位素效应，整机寿命仍可能通过多重小幅增益叠加或在不同骨架／不同降解路径下呈现出显著大于 1 的倍率（`deuteration-isotope` `[^4][^5]`；`deuteration-lifetime-location` `[^3]`）。
2. **分子骨架与主导降解反应位点不同**：不同骨架、不同取代位点上，究竟是 C–H 参与决速断键／氢转移、还是仅改善振动耦合，并不具备跨体系普适性（`deuteration-lifetime-location` 正文明确提醒：不能按 `7.15` 与 `1.71` 的倍数差给氘代位置排普适优先级）。
3. **跨文献“1.21 倍至 7.15 倍（甚至混入非同架构变更后更高）”的寿命增益必须先完成同论文内部配对核对**：以下汇总当前通道全部可核查的氘代器件寿命对照数据：

| 文献（Wiki `slug`） | 体系类型／光色／氘代策略 | 发光层与器件配方（同条件配对） | 寿命指标与初始亮度口径 | 未氘代 → 氘代数值 | 同条件纯 H/D 倍率 | 关键风险／混杂边界与出处 |
|---|---|---|---|---|---:|---|
| `wang-2024-deuterated-dbf`（DOI: `10.1002/adom.202401391`） | 二苯并呋喃–BN 骨架**分步氘代**（终端发射体 1→2→3） | `mCBP / 7.5 wt% 5TCzBN / 1 wt% 终端`（专用寿命架构） | **实测 LT80**，初始 `1,000 cd/m²` | 1: `3.4 h`（正文一处误写 `3.1 h`）<br>2: `5.7 h`<br>3: `24.3 h` | 2/1: **1.68 倍**<br>3/1: **7.15 倍** | 另报化合物 3 的 **`97.1 h`** 改用混合主体 `SiCzCz(61 wt%)/SiTrzCz2(30.5 wt%)` 及不同传输层，**不可**作同架构氘代差值（相对 `24.3 h` 另有 4.00 倍架构增益）。PLQY（1 wt% PhCzBCz, N₂）为 `75.3%→77.0%→77.8%`。出处：`wang-2024-deuterated-dbf` `[^1][^2][^4]`；`wiki:carbon8-dbf-d-1-life-lt80`、`wiki:carbon8-dbf-d-2-life-lt80`、`wiki:carbon8-dbf-d-3-life-lt80`、`wiki:carbon8-dbf-d-3-hybrid-lt80`、`wiki:carbon8-dbf-d-1-film-plqy`、`wiki:carbon8-dbf-d-2-film-plqy`、`wiki:carbon8-dbf-d-3-film-plqy` |
| `huang-2023-perdeuteration-preprint`（DOI: `10.21203/rs.3.rs-3354760/v1`，v1 预印本） | **母核全氘代** TADF 敏化剂／直接发射体（`5CzBN→D-5CzBN`，`5tCzBN→D-5tCzBN`） | 直接器件：`SiCzCz:SiTrzCz2:发射体 = 53:27:20 wt%`（24 nm） | **实测 LT80**，恒流，初始 `1,000 cd/m²` | `5CzBN`: `74 → 210 h`<br>`5tCzBN`: `390 → 949 h` | **2.84 倍**<br>**2.43 倍** | 甲苯 `10⁻⁵ M` PLQY 分别从 `75%→88%`、`87%→96%`；$\tau_{\text{DF}}$ `11.4→11.0` 与 `9.8→9.1 μs`；$k_{\text{RISC}}$ `9.16→9.88` 与 `11.0→13.1 × 10⁵ s⁻¹`。另报超荧光 `TSF-A`（`D-5CzBN`+`ν-DABNA`）`398 h`、`TSF-B`（`D-5tCzBN`+`ν-DABNA`）`1,365 h` 与 `BD-02` 磷光对照（65:35, 15 wt%）`505 h`——**当前通道未记载**未氘代敏化 `ν-DABNA` 的 TSF 对照，且 `TSF` 与 `BD-02` 非同架构。出处：`huang-2023-perdeuteration-preprint` `[^4]`–`[^7]`；`wiki:huang-d-device-5czbn-lt80`、`wiki:huang-d-device-d-5czbn-lt80`、`wiki:huang-d-device-5tczbn-lt80`、`wiki:huang-d-device-d-5tczbn-lt80`、`wiki:huang-d-device-tsf-a-lt80`、`wiki:huang-d-device-tsf-b-lt80`、`wiki:huang-d-device-bd-02-lt80`、`wiki:huang-d-5czbn-qy`、`wiki:huang-d-d-5czbn-qy`、`wiki:huang-d-5tczbn-qy`、`wiki:huang-d-d-5tczbn-qy`、`wiki:huang-d-5czbn-risc`、`wiki:huang-d-d-5czbn-risc`、`wiki:huang-d-5tczbn-risc`、`wiki:huang-d-d-5tczbn-risc` |
| `song-2026-anthracene-tsct`（DOI: `10.1002/adom.71374`） | 蒽桥 U 形 NBN／OBN 氘代（TSCT，TTU 荧光器件） | `BH02 / 3 wt% 发射体`（20 nm，真空蒸镀） | **LT80**，初始 `1,000 cd/m²`（Table 2 为 `n=3` 重复值） | `U-NBN-tCz`: `24.17 → 93.9 ± 10.0 h`（代表曲线 `92.00 h`）<br>`U-OBN-tCz`: `44.52 → 147.0 ± 12.0 h`（代表曲线 `142.77 h`） | **3.88 倍**（代表 `3.81 倍`）<br>**3.30 倍**（代表 `3.21 倍`） | 3 wt% BH02 薄膜中氘代后 $k_{\text{RISC}}$ 反而**下降**（`1.62→0.77` 与 `1.87→1.24 × 10⁵ s⁻¹`），$\tau_{\text{DF}}$ 拉长（`5.4→6.0` 与 `4.3→5.4 μs`），PLQY 略升（`90.3%→91.8%`、`89.4%→93.6%`）。属 TTU 荧光架构（EQEmax ~8%），严禁与文内另一套 ~20% EQE 的 TADF 器件拼接。出处：`song-2026-anthracene-tsct` `[^5]`–`[^9]`；`wiki:song-anth-tsct-un-ttu-life-lt80`、`wiki:song-anth-tsct-dun-ttu-life-lt80`、`wiki:song-anth-tsct-dun-exemplar-lt80`、`wiki:song-anth-tsct-uo-ttu-life-lt80`、`wiki:song-anth-tsct-duo-ttu-life-lt80`、`wiki:song-anth-tsct-duo-exemplar-lt80` |
| `jung-2023-deuterated-sensitizer`（DOI: `10.1038/s41467-023-42019-6`） | **供体／受体定点氘代**（`DPA-BO` → `d-DPA-BO`／`DPA-d-BO`／`d-DPA-d-BO`） | ①直接：`3 wt% in BH`<br>②敏化黄绿：`mCBP / 15 wt% 敏化剂 / 10 wt% BN3`<br>③敏化蓝光：`mCBP / 15 wt% 敏化剂 / 1 wt% t-Bu-v-DABNA` | **全部为投影（projected）口径**：<br>①`LT90`／`LT50` @`1,000 cd/m²`<br>②`LT90` @`1,000 cd/m²`<br>③`LT50` @`100` 或 `1,000 cd/m²`（原文冲突） | ①LT90: `3.1→3.8 / 4.6 / 10.6 h`；LT50: `102.2→159.1 / 151.7 / 208.6 h`<br>②`12.3→15.4 / 19.1 / 23.4 h`<br>③`19.7→27.3 h` | ①LT90: `1.23` / `1.48` / **`3.42 倍`**；LT50: `1.56` / `1.48` / **`2.04 倍`**<br>②`1.25` / `1.55` / **`1.90 倍`**<br>③**`1.39 倍`** | 蓝光 `19.7→27.3 h` 存在原文正文与 Fig. 6／Table 3 表注在 `100` 与 `1,000 cd/m²` 间的亮度标注矛盾；全部寿命为图表投影值非直接实测值；当前通道未记载其光解量子产率精确数值。出处：`jung-2023-deuterated-sensitizer` `[^1][^3]`；`xlsx:实验性质:27029`、`27030`、`27041`、`27042`、`27053`、`27054`、`27065`、`27066`、`wiki:jung-yellow-3-lt90`、`wiki:jung-yellow-4-lt90`、`wiki:jung-yellow-5-lt90`、`wiki:jung-yellow-6-lt90`、`wiki:jung-blue-1-lt50`、`wiki:jung-blue-2-lt50` |
| `lee-2025-dipt-deuterated-sensitizers`（DOI: `10.1002/adom.202402230`） | 双核 Pt 磷光敏化剂甲基氘代（`Di-Pt-CH3` → `Di-Pt-CD3`；对照 `Ir(cb)3`） | 磷光器件对照（`ν-DABNA` 敏化效率组另有 A3/C3） | 初始 `1,000 cd/m²`（**当前通道未记载绝对小时数与 LT 终点定义**） | 相对值：`Di-Pt-CD3` vs `Di-Pt-CH3`；vs `Ir(cb)3` | 纯氘代：**~2.6 倍**<br>跨金属+氘代：**~4.7 倍** | **`4.7 倍`** 混入了 `Ir(cb)3 → Di-Pt` 金属敏化剂替换轴，**绝不可**记为纯氘代增益！出处：`lee-2025-dipt-deuterated-sensitizers` `[^4]`；`ir-carbene-dipt-blue-sensitizer-tradeoff` `[^2]` |
| `quan-2025-deuterated-odabna`（DOI: `10.1002/anie.202512162`） | 纯绿（517–519 nm）三硼核**部分氘代**（`ω′-DABNA→ω′-DABNA-D`） | ①二元：`DMIC-TRZ / 0.5 wt%`<br>②三元：`Ir(ppy)₃` 磷光敏化 | ①**实测 LT80** @`1,000 cd/m²`<br>②**实测 LT80** @`5,000 cd/m²`（外推 `n=1.7` 至 `1,000 cd/m²`） | ①`188 → 321 h`<br>②实测 `236 → 394 h`；外推 `3,641 → 6,078 h` | ①**1.71 倍**<br>②**1.67 倍** | 二元 1,000 cd/m² EQE `26.1%→30.7%`（峰值 `32.3%→34.6%`）；外推 `3,641/6,078 h` 不可与实测混列。出处：`quan-2025-deuterated-odabna` `[^1][^3]`；`wiki:quan-h-lt80`、`wiki:quan-d-lt80`、`wiki:quan-h-psf-lt80`、`wiki:quan-d-psf-lt80`、`wiki:quan-h-psf-project-lt80`、`wiki:quan-d-psf-project-lt80` |
| `quan-pab-deuteration`（DOI: `10.1007/s11426-026-3545-x`） | 深蓝（455 nm/29 nm）氘代（`PAB→PAB-d`） | 寿命架构：`1 wt% in SiTrzCz2`（25 nm EML）；薄膜为 `3 wt% in PPF` | **实测 LT50** @`1,000 cd/m²`（另报 `100 cd/m²` 外推值） | `5.8 → 10.2 h`（`PAB-d` 外推 @100 cd/m² 为 `574 h`） | **1.76 倍** | `3 wt% PPF` 膜 PLQY `87%→95%`，$\tau_{\text{DF}}$ `35.0→31.1 μs`，但 1,000 cd/m² 下 EQE 仅增 `+0.9` pp（未敏化 `6.4%→7.3%`）及 `+0.5` pp（TSF `15.8%→16.3%`），远小于敏化带来的 `+9.4/+9.0` pp。终点是 **LT50**，不能与 ω′-DABNA 的 **LT80** 等价比较。出处：`quan-pab-deuteration` `[^1][^3]`；`wiki:quan-pab-deuteration-1`、`wiki:quan-pab-deuteration-3`、`wiki:quan-pab-deuteration-4`、`wiki:quan-pab-deuteration-6`、`xlsx:实验性质:27016`、`xlsx:实验性质:27017` |
| `xue-2026-dbfsi`（DOI: `10.1002/adma.72684`） | 纯绿（517 nm/17 nm）四苯基硅间位双硼骨架**局部氘代**（`m-DBFSi→m-DBFSi-d`；对照位点异构体 `p-DBFSi`） | ①二元：`DMIC-TRZ`<br>②敏化：`2:10:88` 含 `10 wt% Ir(ppy)₃` | ①**实测 LT50** @`1,000 cd/m²`<br>②**实测 LT80** @`5,000 cd/m²`（同图标注外推至 `1,000 cd/m²`） | ①`371 → 450 h`（`p-DBFSi`: `299 h`）<br>②实测 `120 → 149 h`（`p`: `85 h`）；外推 `2,006 → 2,491 h`（`p`: `1,421 h`） | ①**1.21 倍**<br>②**1.24 倍** | 当前通道未记载 Fig. 5d 外推所用具体加速指数值；`p-DBFSi → m-DBFSi` 为取代连接位点差异，不可计入氘代增益。出处：`xue-2026-dbfsi` `[^1][^3]`；`wiki:xue-dbfsi-m-lt50`、`wiki:xue-dbfsi-md-lt50`、`wiki:xue-dbfsi-p-lt50`、`wiki:xue-dbfsi-m-lt80`、`wiki:xue-dbfsi-md-lt80`、`wiki:xue-dbfsi-p-lt80`、`wiki:xue-dbfsi-m-lt80-projected`、`wiki:xue-dbfsi-md-lt80-projected`、`wiki:xue-dbfsi-p-lt80-projected` |
| `bnpczphd-2026-deuterated-donor`（DOI: `10.1039/d6cc01209d`） | 绿光给体靶向氘代（`BN-pCzPh→BN-pCzPhD`） | `6 wt%` 直接绿光对照（EL `496/32→500/34 nm`） | 峰值 EQE `33.6%→37.6%`（氘代组 `1,000 cd/m²` EQE `14.7%`） | **当前通道未记载寿命值** | 无法计算 | 仅验证给体靶向氘代在固定 6 wt% 下提升峰值 EQE 但高亮度滚降仍显著。出处：`bnpczphd-2026-deuterated-donor` `[^1]` |
| `chen-2025-azepine-blue`（DOI: `10.1039/d5mh01084e`） | 蓝光氮杂七元环+氘代（`tCzPAzBN-d10`） | **专门寿命器件**（不同于 `mCPCN 2 wt%` 效率栈） | `LT50` @`1,000 cd/m²` | `tCzPAzBN-d10` = `86 h` | 无法计算 | **当前通道未记载**未氘代 `tCzPAzBN` 在同专门寿命架构中的 LT50 对照值。出处：`chen-2025-azepine-blue` `[^1][^3]`；`wiki:chen-2025-azepine-blue-1` |

> **关键观察**：上表中严格剔除架构变更、仅做同论文同架构 H/D 配对后的**纯氘代倍率**横跨 **`1.21 倍`（`m-DBFSi-d` 二元 LT50）→ `1.67–1.76 倍`（`ω′-DABNA-D` LT80 / `PAB-d` LT50）→ `2.43–2.84 倍`（`D-5tCzBN`/`D-5CzBN` 直接 LT80）→ `2.6 倍`（`Di-Pt-CD3` vs `Di-Pt-CH3`）→ `3.30–3.88 倍`（蒽桥 TTU LT80）→ `7.15 倍`（Wang 2024 分步氘代 LT80，且注意 `1/2/3` 同步提升了同架构 1,000 cd/m² EQE `14.1%→15.2%→19.9%`，`wiki:carbon8-dbf-d-1-life-eqe1000`、`wiki:carbon8-dbf-d-2-life-eqe1000`、`wiki:carbon8-dbf-d-3-life-eqe1000`）**。若在阅读时误将 `wang-2024` 换主体/传输层后的 `97.1 h` 对 `3.4 h`（虚高为 `28.6 倍`）或 `lee-2025` 换金属后的 `4.7 倍` 混作纯氘代收益，就会严重高估 C–D 替换的独立贡献。

---

### 2.3 跨论文整合氘代寿命增益倍数时必须严格剥离的四类混杂口径

结合 `deuteration-lifetime-location`、`oled-stability`、`lifetime-extrapolation`、`blue-charge-lifetime-review` 及 `polaron-bond-polarization-degradation`，跨文献对账必须强制执行以下四项剥离：

1. **剥离器件架构与发光层配方变更**：
   - **主体与传输层替换**：如 `wang-2024-deuterated-dbf` 化合物 3 从 `mCBP` 改为混合主体 `SiCzCz(61 wt%)/SiTrzCz2(30.5 wt%)` 并更换传输层后，LT80 从 `24.3 h` 暴增至 `97.1 h`（`4.00` 倍架构增益；出处：`wang-2024-deuterated-dbf` `[^2][^4]`）。另如 `polaron-bond-polarization-degradation` 引述 `tanaka-1dpcz-polarization`（`HDT-1 + ν-DABNA` 从 `mCBP` 换为低自发极化 `1DPCz` 主体，初始 `750 cd/m²` LT95 约翻倍至 `42 h`）、`oled-stability` 第 88 行引述 `li-2026-host-guest-exciplex`（更换 ETL 后 LT50 从 `2.8 h` 变至 `73.6 h`），均证明宿主／界面可造成数倍至数十倍寿命跳变。
   - **敏化剂种类／浓度与发光机制替换**：`lee-2025-dipt-deuterated-sensitizers` 中 `4.7 倍`（vs `Ir(cb)3`）与 `2.6 倍`（vs `Di-Pt-CH3`）必须拆开；`sensitizer-aging-dose` 中固定 2 wt% `ν-DABNA` 仅换敏化剂即让 LT50 在 `41.8–175.4 h`（相对无敏化 `68.4 h` 为 `0.61–2.56 倍`）之间剧烈波动；`song-2026-anthracene-tsct` 的 TTU 器件（~8% EQE）与 TADF 器件（~20% EQE）不可混并；`quan-2025-deuterated-odabna` 二元 vs `Ir(ppy)₃` 三元必须分开读数。
   - **发射模式、叠层数与掺量**：`blue-charge-lifetime-review` 表 4 中同为 `1,000 cd/m²` 的 `HDT-1 + ν-DABNA` `LT95 = 18 h` 实为**双发光单元叠层**，不可与单单元比较；`sensitizer-aging-dose` 中 `liu-2026-bn-tpl-ph` 同一三元发光层在初始 `5,000 cd/m²` 下**顶发射 LT80 `409 h` vs 底发射 `240 h`**；`ir-carbene-dipt-blue-sensitizer-tradeoff` 亦警示效率最高点与最长寿命掺量未必重合（如 `BD-02` `5–20 wt%` 中最长 LT80 在 `10 wt%` 而非最高峰值 EQE 的 `20 wt%`）。
   - **封装与测试气氛**：如 `xue-2022-bn-raman`（空气中无封装测 100 cd/m² LT50：`1.7 / 4.4 / 7.7 h`）、`wang-2026-4tczbncn`（未封装）与封装器件之间不得直接横向比较。

2. **剥离初始亮度 $L_0$、恒流／恒压驱动方式与电荷剂量差异**：
   - 各研究初始亮度横跨 `100`、`200`、`500`、`750`、`1,000`、`1,260`、`5,000`、`10,000` 乃至 `25,000 cd/m²`（如 `polaron-bond-polarization-degradation` 的 `1DPCz` 为 `750 cd/m²`；`quan-2025-deuterated-odabna` 敏化组与 `xue-2026-dbfsi` 敏化组实测在 `5,000 cd/m²`；`tang-2025-cu-naicz` 实测在 `25,000 cd/m²`）。
   - **`jung-2023-deuterated-sensitizer` 的内部亮度冲突**：蓝光 `t-Bu-v-DABNA` 的 `19.7 h` 与 `27.3 h` LT50，原文正文与 Fig. 6／Table 3 表注出现 `100` 对 `1,000 cd/m²` 的标注不一致（出处：`jung-2023-deuterated-sensitizer` `[^3]`）。
   - **等亮度 vs 等电流密度与光色光度效应**：`eqe-ranking-lifetime` 与 `sensitizer-aging-dose` 均强调，不同发射峰波长（如深蓝 `455 nm`、天蓝 `468 nm`、纯绿 `517–519 nm`）在相同光度亮度（cd/m²）下对应的光子通量与电流密度 $J$ 差异极大；在 `hwang-2026-bn-tph-tpa` 中，同在 `10 mA/cm²` 下 `BN-TPh-TPA` 与 `t-DABNA` 的 LT50 为 `108` 与 `80 h`，但对应亮度为 `919.2` 与 `1,798.1 cd/m²`，累计电荷为 `3,888` 与 `2,880 C/cm²`（`sensitizer-aging-dose` 正文）。故理想对账需同步记录 `J`、温度、驱动电压漂移并核对累计电荷 $\int J\,\mathrm{d}t$ 与累计光子数。

3. **剥离寿命衰减终点（LT95／LT90／LT80／LT50）**：
   - `oled-stability`（第 28 行）与 `blue-charge-lifetime-review`（表 4）给出经典警示：同在 `1,000 cd/m²` 标称亮度下，`p4TCzPhBN + t-DABNA` 报 **`LT80 = 60 h`**，`HDT-1 + ν-DABNA` 双叠层报 **`LT95 = 18 h`**，`PCz-Trz + ν-DABNA` 报 **`LT50 = 113 h`**——终点完全不同（衰减 5% vs 10% vs 20% vs 50%），绝不可直接排名或跨终点拼算氘代倍数（如不可把 `quan-pab-deuteration` 的 LT50 `1.76 倍` 与 `quan-2025-deuterated-odabna` 的 LT80 `1.71 倍` 直接等同于同一降解速率机制；出处：`deuteration-lifetime-location` `[^4]`）。
   - 此外，同一器件内部早期退化（LT95/LT90，常更敏感于界面缺陷或初始电老化）与后期退化（LT50，包含体相劣化）的相对排序亦可能分离（`sensitizer-aging-dose`）。

4. **剥离亮度加速外推模型、加速指数 $n$ 与图表投影口径**：
   - 亮度加速外推公式 $\mathrm{LT}(L_{\text{target}}) = \mathrm{LT}(L_0)\cdot(L_0/L_{\text{target}})^n$ 中，当前通道各论文采用的加速指数 $n$ 并不统一：例如 **`n = 1.7`**（`quan-2025-deuterated-odabna` `[^3]`：`5,000 → 1,000 cd/m²`；`lifetime-extrapolation` `[^1]` 引 `zhang-2022-pcx`：`15 → ~750 h`）、**`n = 1.70`**（`oled-stability` 第 38 行引 `fan-2026-spirofluorene-32b-23c`：`10,000 → 1,000 cd/m²`）、**`n = 1.75`**（`oled-stability` 第 75 行引 `tang-2025-cu-naicz`：`25,000 → 1,000 cd/m²`；第 86 行 `cao-2026-qb-topology`）、**`n = 1.8`**（`oled-stability` 第 84 行引 `hao-2025-late-borylation`；`oled-stability` 引用 `fu-2025-diqao-triplet-intermediate` 甚至结合曲线虚线延长再按 `1.8` 外推）。
   - **论文内部配对 vs 跨论文绝对值**：当同一论文对未氘代与氘代器件使用相同的 $L_0$、目标亮度与指数 $n$ 时，相对倍数得以保留（如 `quan-2025-deuterated-odabna` 实测 `394/236 = 1.67` 与外推 `6,078/3,641 = 1.67` 一致）；但若混用实测值与外推／投影值（如 `jung-2023-deuterated-sensitizer` 全部为图表投影值、`quan-pab-deuteration` 的 `574 h` 为外推值、`xue-2026-dbfsi` 的 `2,006/2,491 h` 为 Fig. 5d 标注外推值且当前通道未记载所用指数），或在跨文献间混用不同 $n$、不同虚线延拓方法及 `100` vs `1,000 cd/m²` 折算口径，则会引入数倍乃至数量级的系统偏差。

---

## 三、本通道信息缺口清单（供后续补证或 Arm C 回查）

以下关键底层数据在当前 Arm B 通道（Wiki 词条 + `desk8.sqlite3`）中未记载，需后续回查原始论文全文或补录结构化表格后方可闭环：
1. `jhun-2025-degradation`（Tables 1–2，电子页 3；电子页 8）：具体配对分子代号清单、2 wt% PMMA 膜 $\tau_{\text{DF}}$ 与 $k_{\text{RISC}}$、滚降幅度、实测 LT95、溶液单色光光解量子产率、氧化电解定量稳定性指标与回归拟合、降解产物结构／质谱峰位与载流子传输影响、氘代模型分子代号／位点、定量电化学与器件老化 KIE 精确数值及一级／二级同位素效应判定文本与过渡态计算详情。
2. `polaron-2024-sensitizer-aging`（电子页 8、10）：光解、整体电解与 HPLC 的定量降解数值与具体分子配对清单。
3. `jung-2023-deuterated-sensitizer`：定量光解速率数据，以及蓝光 `19.7 / 27.3 h` LT50 对应的唯一确定初始亮度（解决正文与 Fig. 6／Table 3 表注在 `100` vs `1,000 cd/m²` 的冲突）。
4. `huang-2023-perdeuteration-preprint`：未氘代 `5CzBN`／`5tCzBN` 与 `ν-DABNA` 配对的 TSF 寿命对照（若正式发表版 *Nature Photonics* `10.1038/s41566-024-01379-1` 有增补）。
5. `lee-2025-dipt-deuterated-sensitizers`（电子页 6–7，Fig. 4）：`Di-Pt-CD3` 相对 `Di-Pt-CH3`（2.6 倍）与 `Ir(cb)3`（4.7 倍）的绝对寿命小时数及 LT 终点定义。
6. `xue-2026-dbfsi`（Fig. 5d）：由 5,000 cd/m² 外推至 1,000 cd/m² 所用的显式加速指数。
7. `bnpczphd-2026-deuterated-donor` 与 `chen-2025-azepine-blue`：同架构未氘代器件的 LT50 对照数值。