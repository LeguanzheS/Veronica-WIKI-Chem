结合当前授权知识库（Arm B：MR-TADF Wiki 词条及 `desk8.sqlite3` 结构化研究检索台）收录的机理实验与氘代器件对照研究，现分小节系统回答如下：

---

### 一、激子动力学/光解稳定性与器件实测寿命的脱钩及主导降解机制

#### 1. 延迟寿命 $\tau_{\mathrm{DF}}$、$k_{\mathrm{RISC}}$ 与效率滚降幅度无法可靠预测蓝光器件实测寿命排序
多组同架构或同条件对照实验表明，仅凭短延迟荧光寿命（高 $k_{\mathrm{RISC}}$）或低效率滚降并不能预测更长的器件工作寿命（LT95/LT80/LT50），甚至频繁出现**排序反转**：

- **Mamada 等（四种蓝光 TADF 直接器件对照，`mamada-blue-tadf-durability` 脚注 `[^1]`–`[^3]`；`desk8.sqlite3` 记录 `wiki:mamada-blue-tadf-durability-1/3/5/7`）**：在统一的 **20 wt% 发射体直接发光器件**、初始亮度 **$1,000\ \mathrm{cd/m^2}$** 条件下，20 wt% mCBP 薄膜延迟荧光寿命 $\tau_{\mathrm{DF}}$ 与器件实测 **LT95** 的排序完全脱钩，最长 $\tau_{\mathrm{DF}}$ 的材料反而给出了最长的 LT95：
  - `2Cz2PhCz2BN`：$\tau_{\mathrm{DF}} = 4.1\ \mu\mathrm{s}$，$\mathrm{LT95} = 0.3\ \mathrm{h}$
  - `4PhCz2BN`：$\tau_{\mathrm{DF}} = 1.6\ \mu\mathrm{s}$（最短），$\mathrm{LT95} = 1.3\ \mathrm{h}$
  - `HDT-1`：$\tau_{\mathrm{DF}} = 2.9\ \mu\mathrm{s}$，$\mathrm{LT95} = 29\ \mathrm{h}$
  - `3Cz2DPhCzBN`：$\tau_{\mathrm{DF}} = 5.7\ \mu\mathrm{s}$（最长），$\mathrm{LT95} = 200\ \mathrm{h}$
- **速率与寿命脱钩的其他跨体系实证**：
  - **Song 等（2026，`song-2026-anthracene-tsct` 脚注 `[^5]`–`[^8]`；DOI `10.1002/adom.71374`）**：在 BH02 / 3 wt% 薄膜中，氘代分子 `D-U-NBN-tCz`（$k_{\mathrm{RISC}} = 7.7 \times 10^4\ \mathrm{s^{-1}}$）与 `D-U-OBN-tCz`（$k_{\mathrm{RISC}} = 1.24 \times 10^5\ \mathrm{s^{-1}}$）的 $k_{\mathrm{RISC}}$ 均低于各自未氘代母体 `U-NBN-tCz`（$1.62 \times 10^5\ \mathrm{s^{-1}}$）与 `U-OBN-tCz`（$1.87 \times 10^5\ \mathrm{s^{-1}}$），但同架构 BH02 / 3 wt% TTU 器件在初始 $1,000\ \mathrm{cd/m^2}$ 下的 **LT80** 却从 $24.17\ \mathrm{h}$ 增至 $93.9 \pm 10.0\ \mathrm{h}$、从 $44.52\ \mathrm{h}$ 增至 $147.0 \pm 12.0\ \mathrm{h}$。
  - **Wang 等（2024，`wang-2024-deuterated-dbf` 脚注 `[^1]`–`[^4]`；DOI `10.1002/adom.202401391`）**：化合物 1–3 在 1 wt% PhCzBCz 薄膜中的 $k_{\mathrm{RISC}}$ 为 $0.98 \times 10^4$、$1.18 \times 10^4$、$0.88 \times 10^4\ \mathrm{s^{-1}}$（化合物 3 最低），但在 mCBP / 7.5 wt% 5TCzBN / 1 wt% 终端寿命器件（初始 $1,000\ \mathrm{cd/m^2}$）中实测 **LT80** 单调升至 $3.4\ \mathrm{h}$、$5.7\ \mathrm{h}$、$24.3\ \mathrm{h}$。
  - **Liang 等（2026，`sensitizer-aging-dose` 脚注 `[^1]`）**：固定 2 wt% `ν-DABNA` 终端（初始 $1,000\ \mathrm{cd/m^2}$），`3tBuCz-2PhBN` 敏化组峰值 EQE（25.0%）略高于无敏化组（24.6%），但工作亮度（$1,000\ \mathrm{cd/m^2}$）EQE 降至 18.7%（低于无敏化组 20.5%），实测 **LT50** 从 $68.4\ \mathrm{h}$ 缩短至 $41.8\ \mathrm{h}$（0.61 倍）。
  - **Lee 等（2026，`oled-stability` 综述对比表）**：固定主体、敏化剂与 1 wt% 终端，初始 $1,000\ \mathrm{cd/m^2}$ 时 `4TBP` 与 `4CzP` 具有几乎相同的工作 EQE（33.2% 对 34.0%），但实测 **LT95** 相差近百倍（$384\ \mathrm{h}$ 对 $3.9\ \mathrm{h}$）。
  - **Jun 等（2026，`jun-2026-vdabna-host-degradation` 脚注 `[^1]`–`[^5]`；DOI `10.1002/adom.202503852`）**：2 wt% `ν-DABNA` 掺入 `MADN` 与 `mCBP` 时，`MADN` 组在 $1,000\ \mathrm{cd/m^2}$ 下几乎无效率滚降（EQE 从峰值 5.33% 降至 5.30%，滚降约 0.6%，薄膜未分辨出延迟组分），`mCBP` 组滚降达 73%（13.65% 降至 3.70%，$\tau_{\mathrm{DF}} = 3.72\ \mu\mathrm{s}$、$k_{\mathrm{RISC}} = 3.81 \times 10^5\ \mathrm{s^{-1}}$），但两组实测 **LT50** 分别为 $77.7\ \mathrm{min}$ 与 $31.5\ \mathrm{min}$（该例说明高 $T_1$ 主体延长三重态滞留与电荷/激子协同陷阱形成共同加剧退化）。

#### 2. 溶液单色光光解量子产率与器件寿命的关系、真正主导的带电活性物种、反应路径及电化学指标
1. **光解稳定性与器件寿命排序的脱钩，以及真正决定排序的带电活性物种**：
   - 在 `polaron-2024-sensitizer-aging`（DOI `10.1002/adom.202302815`，脚注 `[^1]`、`[^3]`）及 `polaron-bond-polarization-degradation`（脚注 `[^1]`、`[^6]`）中，研究将**溶液光解、整体电解（bulk electrolysis）、液相色谱产物定量与 OLED 老化**并列对照，以区分中性激发态光解与带电物种（极化子）降解。在以 `TBRb` 为终端的对照中，部分能量转移更快的 MR-TADF 敏化剂器件寿命反而更短；作者将其归因于**空穴俘获后敏化剂自由基阳离子（radical cation / 正极化子）的低化学稳定性**（并与给受体型敏化剂进行了对照）。
   - 在 **Jhun 等（2025，`jhun-2025-degradation`，*Nat. Commun.* 2025，DOI `10.1038/s41467-024-55620-0`，脚注 `[^1]`–`[^3]`）** 对多种含 **1,4-氮硼杂芳环（1,4-azaborine）** 的 MR-TADF 发射体的机理对照中，作者同样将器件工作寿命差异归因于**自由基阳离子在氧化电解中的稳定性**，而非单纯中性激发态的光化学稳定性。
2. **分子内化学反应路径**：
   - 根据 `jhun-2025-degradation`（脚注 `[^1]`、`[^3]`），作者结合氧化电解后的降解产物分析与氘代同位素效应，提出自由基阳离子发生**分子内环化（intramolecular cyclization），随后发生氢原子转移（hydrogen atom transfer, HAT）**的降解反应路径。
   - **机制边界区分**：需将该固态/阳离子电解主导路径与两类相近机制区分开：（a）`si-2026-photodegradation`（DOI `10.1002/anie.2490607`，脚注 `[^1]`、`[^3]`）报道的羰基型 MR-TADF（`Acr-DiKTa`、`Iso-DiDiKTa`）在去氧甲苯中 365 nm 光照 3 min 的降解属于**中性三重态参与从溶剂向羰基的 HAT**；（b）`jun-2026-vdabna-host-degradation`（脚注 `[^6]`–`[^10]`）与 `dcz-anion-ebl`（`polaron-bond-polarization-degradation` 脚注 `[^2]`）及 `kiriyama-mestrz2-degradation`（脚注 `[^3]`）则检验了**自由基阴离子 / 电子单载流子与激子协同**引起的 C–N 或外围键断裂（如 `ν-DABNA` 阴离子态键 ④ 计算 BDE 为 $1.43\ \mathrm{eV}$、$T_1$ 态为 $0.61\ \mathrm{eV}$；`DCZ-1` / `DCZ-2` / `SiCzCz` 阴离子态最弱 C–N 键计算 BDE 为 $1.861$ / $1.893$ / $1.627\ \mathrm{eV}$）。
3. **当前授权通道未记载的底层细分参数说明（诚实边界）**：
   - 经全库检索 `page/*.md` 与 `desk8.sqlite3`（`jhun-2025-degradation` 与 `polaron-2024-sensitizer-aging` 在 `record` 表中关联记录数均为 0，仅在 `mention` 表中关联 `DABNA-1`、`MR-Cz-1`、`DABNA-2`、`DMAC-DPS`、`DMAC-TRZ` 等实体名称），**以下底层细分数据在当前 Arm B 通道中未记载**，谨如实标明而不作猜测或补全：
     - （i）`jhun-2025-degradation` 与 `polaron-2024-sensitizer-aging` 中各具体配对分子系列的逐一实测数值（如溶液单色光光解量子产率 $\Phi_{\mathrm{photolysis}}$ 精确数值、2 wt% PMMA 膜 $\tau_{\mathrm{DF}}$ / $k_{\mathrm{RISC}}$ / 滚降值、对应 LT95 精确小时数）；
     - （ii）可定量预测器件寿命排序的电化学实验指标具体定义及实测读数（如氧化电解后母体保留率、氧化峰电流可逆比或定量降解速率常数等）；
     - （iii）分子内环化-HAT 副产物对载流子传输（如空穴/电子迁移率、陷阱态密度或器件电压漂移）的定量影响数值。

---

### 二、同位素效应级别与跨文献氘代寿命增益的对账

#### 1. 模型发射体氘代的同位素效应与反应决速步机制边界
- **当前通道已明确记载的机理证据**：`jhun-2025-degradation`（脚注 `[^2]`–`[^3]`）与 `deuteration-isotope`（脚注 `[^4]`–`[^5]`）、`deuteration-lifetime-location`（脚注 `[^3]`）指出，Jhun 等在自由基阳离子氧化电解稳定性与降解产物分析的基础上，结合**氘代同位素效应**为“**分子内环化后发生氢原子转移（HAT）**”的阳离子反应路径提供了额外证据。同时 `deuteration-isotope` 明确提示：**OLED 器件工作寿命的倍率包含多个耦合过程（化学降解、激发态振动损耗、载流子平衡、主体与界面退化等），不能直接当作某一步基元化学反应的动力学同位素速率比（KIE）**。
- **当前通道未记载该项的细分参数**：在当前授权的 Wiki 词条全文与 `desk8.sqlite3` 记录中，**未记载** Jhun 等对模型发射体氘代后在定量电化学降解测试与器件老化中所测得的**具体 KIE 数值、同位素效应级别（例如是否属于微弱二级 KIE 而非显著一级 KIE）以及基于成键/断键决速步（如 C–C 成键环化 vs C–H/C–D 断键）的量化解释**。按实验规范此处不予编造。

#### 2. 跨文献 1.67 倍至 7.15 倍氘代器件寿命增益的数据汇总与核对
尽管上述 KIE 细分数值在当前通道未录入，但当前 Wiki 知识库完整收录了多篇氘代研究的同条件器件对比数据（寿命增益涵盖约 **1.67×–7.15×**）：

| 文献（Wiki `slug` / DOI） | 氘代对象与策略 | 发光层架构与测试口径 | 未氘代 vs 氘代寿命实测/投影值 | 寿命增益倍数 | 关键对照与出处 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Wang 等 2024**<br>`wang-2024-deuterated-dbf`<br>`10.1002/adom.202401391` | 二苯并呋喃与 BN 骨架分步氘代（化合物 1 → 2 → 3） | `mCBP / 7.5 wt% 5TCzBN / 1 wt% 终端`，初始 $1,000\ \mathrm{cd/m^2}$，**实测 LT80** | **3.4 h** → **5.7 h** → **24.3 h**<br>（注：正文一处写作 3.1 h，Table 3 为 3.4 h；另 97.1 h 属不同混合主体架构） | **7.15×**<br>（3 vs 1，同架构） | 脚注 `[^1]`–`[^4]`；`deuteration-lifetime-location` 脚注 `[^1]`；`wiki:carbon8-dbf-d-1/2/3-life-lt80` |
| **Song 等 2026**<br>`song-2026-anthracene-tsct`<br>`10.1002/adom.71374` | 蒽桥 U 形 TSCT 分子氘代（`U-NBN-tCz` / `U-OBN-tCz` 及其 `D-` 衍生物） | `BH02 / 3 wt% 发射体`（20 nm）TTU 器件，初始 $1,000\ \mathrm{cd/m^2}$，**LT80** | NBN 组：**24.17 h** → **$93.9 \pm 10.0\ \mathrm{h}$**（代表值 92.00 h）<br>OBN 组：**44.52 h** → **$147.0 \pm 12.0\ \mathrm{h}$**（代表值 142.77 h） | **约 3.88×**（NBN）<br>**约 3.30×**（OBN） | 脚注 `[^7]`–`[^8]`；`wiki:song-anth-tsct-un/dun/uo/duo-ttu-life-lt80` |
| **Huang 等 2023（预印本）**<br>`huang-2023-perdeuteration-preprint`<br>`10.21203/rs.3.rs-3354760/v1` | 全氘代蓝光 TADF 敏化剂（`5CzBN` → `D-5CzBN`；`5tCzBN` → `D-5tCzBN`） | `SiCzCz:SiTrzCz2:发射体 = 53:27:20 wt%`（24 nm）直接 TADF 器件，初始 $1,000\ \mathrm{cd/m^2}$ 恒流，**实测 LT80** | `5CzBN`：**74 h** → **210 h**<br>`5tCzBN`：**390 h** → **949 h**<br>（敏化 1 wt% `ν-DABNA`：TSF-A 398 h，TSF-B 1,365 h） | **2.84×**（5CzBN）<br>**2.43×**（5tCzBN） | 脚注 `[^5]`–`[^7]`；`deuteration-isotope` 脚注 `[^1]`–`[^3]`；`wiki:huang-d-device-*-lt80` |
| **Lee 等 2025**<br>`lee-2025-dipt-deuterated-sensitizers`<br>`10.1002/adom.202402230` | 双核 Pt(II) 磷光敏化剂端基甲基氘代（`Di-Pt-CH3` → `Di-Pt-CD3`） | 磷光器件，初始 $1,000\ \mathrm{cd/m^2}$ | `Di-Pt-CD3` 对照 `Di-Pt-CH3`（未列出各自绝对小时数，仅报倍数；相对 `Ir(cb)3` 为 4.7×） | **2.6×** | 脚注 `[^4]` |
| **Jung 等 2023**<br>`jung-2023-deuterated-sensitizer`<br>`10.1038/s41467-023-42019-6` | `DPA-BO` 供体（`d-DPA-BO`）、受体（`DPA-d-BO`）及双侧（`d-DPA-d-BO`）定点氘代 | 1) 3 wt% BH 主体直接器件，**投影** $1,000\ \mathrm{cd/m^2}$ **LT90 / LT50**<br>2) `mCBP / 15 wt% 敏化剂 / 10 wt% BN3`，**投影** $1,000\ \mathrm{cd/m^2}$ **LT90**<br>3) `mCBP / 15 wt% / 1 wt% t-Bu-v-DABNA`，**投影 LT50** | 1) **LT90**：3.1 → 3.8 → 4.6 → **10.6 h**；**LT50**：102.2 → 159.1 → 151.7 → **208.6 h**<br>2) BN3 **LT90**：12.3 → 15.4 → 19.1 → **23.4 h**<br>3) 蓝光 **LT50**：19.7 → **27.3 h** | 1) **3.42×**（LT90）/ **2.04×**（LT50）<br>2) **1.90×**（BN3 LT90）<br>3) **1.39×**（蓝光 LT50） | 脚注 `[^3]`；`wiki:jung-yellow-3/4/5/6-lt90`、`jung-blue-1/2-lt50`、`xlsx:实验性质:27029–27066` |
| **Quan 等 2026**<br>`quan-pab-deuteration`<br>`10.1007/s11426-026-3545-x` | 深蓝 MR-TADF `PAB` → `PAB-d` | 专用老化器件：`1 wt% SiTrzCz2` 主体，初始 $1,000\ \mathrm{cd/m^2}$，**实测 LT50**（100 $\mathrm{cd/m^2}$ 为外推） | **5.8 h** → **10.2 h** | **1.76×** | 脚注 `[^3]`；`deuteration-lifetime-location` 脚注 `[^4]`–`[^5]` |
| **Quan 等 2025**<br>`quan-2025-deuterated-odabna`<br>`10.1002/anie.202512162` | 三硼绿光 `ω′-DABNA` → 部分氘代 `ω′-DABNA-D` | 1) 二元器件，初始 $1,000\ \mathrm{cd/m^2}$，**实测 LT80**<br>2) `Ir(ppy)₃` 敏化，初始 $5,000\ \mathrm{cd/m^2}$，**实测 LT80** | 1) 二元：**188 h** → **321 h**<br>2) 敏化：**236 h** → **394 h**（按指数 1.7 外推至 $1,000\ \mathrm{cd/m^2}$ 为 3,641 → 6,078 h） | 1) **1.71×**（二元）<br>2) **1.67×**（敏化） | 脚注 `[^1]`、`[^3]`；`deuteration-lifetime-location` 脚注 `[^2]` |

#### 3. 为何与单一步骤同位素效应分析不矛盾，以及跨文献整合必须剥离的四类口径边界
根据 `deuteration-lifetime-location`（脚注 `[^1]`–`[^5]`）、`deuteration-isotope`、`oled-stability`、`lifetime-extrapolation`、`sensitizer-aging-dose` 与 `blue-charge-lifetime-review` 的跨文献对账分析：

1. **机理层面并不矛盾**：
   - 即使在部分模型分子（如 Jhun 等的阳离子环化路径）中某一步环化或电荷主导反应未体现出极高的一级 KIE，不同分子骨架的主导限寿路径并不唯一——器件老化受**化学降解、高能 C–H 振动引发的非辐射衰减/局域热损耗（`deuteration-isotope`；如 `PAB-d` 在 3 wt% PPF 膜 PLQY 从 87% 升至 95%、`D-5CzBN` 从 75% 升至 88%、`D-5tCzBN` 从 87% 升至 96%）、载流子注入平衡与主体稳定性**共同控制。在特定位置确实参与限速断键或强烈耦合非辐射/高能态退化通道的体系中，同架构仍可获得数倍至 7 倍以上的寿命收益；但**不能根据 7.15× 与 1.71× 的跨文献倍数差异为氘代位置排定普适优先级**（`deuteration-lifetime-location`）。

2. **跨论文整合氘代寿命增益时必须严格剥离的四个口径变量**：
   - **① 器件架构、主体/传输层、敏化剂与发光单元数变更**：
     - 典型反例为 **Wang 等（2024，`wang-2024-deuterated-dbf`）**：化合物 3 在 `SiCzCz (61 wt%) / SiTrzCz2 (30.5 wt%) / 7.5 wt% 5TCzBN / 1 wt% 终端` 与另一传输层下的 LT80 达 **97.1 h**（相对于化合物 1 在 mCBP 架构下的 3.4 h 看似 ~28.6×），但这包含了**主体与传输层替换的贡献，绝不可计作同架构氘代增益（同架构真实倍数为 $24.3/3.4 = 7.15\times$）**。
     - 类似地，`chen-2025-azepine-blue`（脚注 `[^1]`、`[^3]`）中 `tCzPAzBN-d10` 的 LT50 = $86\ \mathrm{h}$ 来自**专门寿命器件**而非效率表的 `mCPCN` 器件；`song-2026-anthracene-tsct` 的 LT80 来自 `BH02` TTU 器件而非约 20% EQE 的 TADF 器件；`lee-2025-dipt-deuterated-sensitizers` 明确要求将**配体氘代倍数（2.6×）与金属中心替换倍数（4.7×）**分轴对照；`blue-charge-lifetime-review`（脚注 `[^1]`）与 `tanaka-1dpcz-polarization`（脚注 `[^4]`）亦强调单单元与双叠层（tandem）、不同主体（如 `1DPCz` 调控薄膜自发极化即带来约 2× LT95 提升）必须隔离。
   - **② 初始亮度（$L_0$）差异及等亮度 vs 等电流负荷耦合**：
     - 不同研究甚至同一研究内部采用不同起始亮度：`Quan 2025` 二元器件从 $1,000\ \mathrm{cd/m^2}$ 起测，加入 `Ir(ppy)₃` 后改从 $5,000\ \mathrm{cd/m^2}$ 起测；此外跨蓝/绿文献还常见 $750\ \mathrm{cd/m^2}$（`tanaka-1dpcz-polarization`）、$500\ \mathrm{cd/m^2}$（`oda-2023-v-dabna`）、$420\ \mathrm{cd/m^2}$（`wang-2026-sc-htu`）、$200\ \mathrm{cd/m^2}$（`lee-2026-bn-gyr-one-pot`）和 $100\ \mathrm{cd/m^2}$（`mamada-dabna-az-manuscript`）。
     - 同时，`sensitizer-aging-dose` 指出：在**等初始亮度**测试下，EQE 更高的氘代组（如 `ω′-DABNA-D` 30.7% vs 26.1%；`D-5CzBN` 25.2% vs 22.4%）所需驱动电流密度 $J$ 更低，累计电荷负荷 $\int J\,\mathrm{d}t$ 更小；若未补充等电流密度老化与顶/底微腔光学增益校正，无法将“效率提升带来的驱动剂量下降”与“本征化学键稳定性提升”完全分离。
   - **③ 寿命衰减终点（LT95 / LT90 / LT80 / LT50）不同**：
     - 不同衰减终点对应不同的衰减动力学区间，增益倍数不可跨终点直接合并：`PAB-d` 的 1.76× 为 **LT50**，`ω′-DABNA-D` 的 1.71× 为 **LT80**（`deuteration-lifetime-location`）；更关键的是，**同一器件在不同终点上的增益倍数本身就不同**——例如 `Jung 2023`（`xlsx:实验性质:27029–27066`）中 `d-DPA-d-BO` 在 BH 主体下 **LT90** 增益达 $10.6/3.1 = 3.42\times$，而 **LT50** 增益仅为 $208.6/102.2 = 2.04\times$；甚至 `wang-2026-sc-htu`（`sensitizer-aging-dose` 脚注 `[^5]`）表明在 $420\ \mathrm{cd/m^2}$ 下顶发射比底发射 **LT95 更长（2.10 vs 1.28 h）但 LT50 更短（13.7 vs 50.3 h）**。
   - **④ 实测寿命 vs 亮度加速外推口径与外推指数（$n$）**：
     - 许多高亮度测试文献使用幂律亮度加速外推公式 $\mathrm{LT}(L_{\mathrm{target}}) = \mathrm{LT}(L_0) \times (L_0 / L_{\mathrm{target}})^n$（如 `lifetime-extrapolation` 中 `23PCX` 敏化 `ν-DABNA` 器件从 $1,000\ \mathrm{cd/m^2}$ 实测 ~15 h 按 $n=1.7$ 外推至 $100\ \mathrm{cd/m^2}$ 约 750 h；`Quan 2025` 敏化组从 $5,000\ \mathrm{cd/m^2}$ 实测 236 / 394 h 按 $n=1.7$ 外推至 $1,000\ \mathrm{cd/m^2}$ 得 3,641 / 6,078 h；`Quan 2026` $100\ \mathrm{cd/m^2}$ 数值为外推；`Jung 2023` Table 3 为**投影值**且正文与图表对蓝光初始亮度标注存在 100 vs $1,000\ \mathrm{cd/m^2}$ 差异）。跨文献对账时必须严格区分**恒流直接实测值**与**基于假定加速指数的模型外推值**，禁止混为一谈。