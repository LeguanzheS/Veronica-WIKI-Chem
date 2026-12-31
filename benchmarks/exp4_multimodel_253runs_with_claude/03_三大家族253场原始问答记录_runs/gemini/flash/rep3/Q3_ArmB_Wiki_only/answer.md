以下严格依据当前授权通道（Arm B：MR-TADF Wiki 词条及结构化检索台数据库 `desk8.sqlite3`）中可核查的文献与记录，按三个问题层面分小节系统作答；凡当前授权通道未收录的底层合成条件、反应机理或量化参数，均按实验规范如实标注“当前通道未记载该项”。

---

### 一、同一前体的反应条件分流与非经典断键硼化

#### 1. 含溴稠环吲哚咔唑前体（`IDCz-Br`）的温度分流硼化与光物理对比
- **一锅分流路径与温度调控产率**：在 Lee、Yang 与 Yasuda（2026）的合成体系中，同一含溴前体 `IDCz-Br` 经一锅锂化、硼化及关环反应发生分支分流，同时给出单硼发射体 **`BN-G`** 以及两个双硼区域位置异构体 **`BN-Y`** 与 **`BN-R`（Lee 2026）**（需与 Cai 等 2023 年溶液法器件中的同名材料 `BN-R` 严格区分）。量子化学计算用于解释外侧先反应、中心 IDCz 单元在后期发生分流从而生成两个双硼位置异构体的可能路径（`lee-2026-bn-gyr-one-pot`[^2]；`divergent-synthesis`[^1]；`bn-topology`[^3]）。
  - **135 °C 条件**：`BN-G`、`BN-Y`、`BN-R` 的分离产率分别为 **27%**、**8%** 和 **1%**，反应显著偏向单硼分支 `BN-G`（`lee-2026-bn-gyr-one-pot`[^2]；`divergent-synthesis`[^1]）。
  - **165 °C 条件**：三者分离产率转变为 **15%**、**10%** 和 **6%**，升温降低了单硼 `BN-G` 的分离产率，并提高了双硼异构体 `BN-Y` 与 `BN-R` 的分布比例（`lee-2026-bn-gyr-one-pot`[^2]；`divergent-synthesis`[^1]）。
  - **构型与光物理／动力学对照**（脱氧甲苯 $10^{-5}\ \text{M}$ ／ $1\ \text{wt\%}$ mCBP 膜 ／ $1\ \text{wt\%}$ DMIC-Trz 膜，`lee-2026-bn-gyr-one-pot`[^2][^5]）：
    - `BN-G`（单晶代表二面角 21.4°）：PL 峰 **516 / 517 / 519 nm**，PL FWHM **20 / 22 / 24 nm**，PLQY **≈100% / 96% / 98%**，延迟寿命 $\tau_{\text{DF}}$ **463 / 368 / 291 μs**，$k_{\text{RISC}}$ **3.3 / 4.1 / 3.4 × 10³ s⁻¹**。
    - `BN-Y`（单晶代表二面角 18.8°）：PL 峰 **538 / 542 / 540 nm**，PL FWHM **19 / 24 / 24 nm**，PLQY **97% / ≈100% / 99%**，$\tau_{\text{DF}}$ **116 / 137 / 114 μs**，$k_{\text{RISC}}$ **1.7 / 1.3 / 2.0 × 10⁴ s⁻¹**。
    - `BN-R`（Lee 2026，单晶含一对反向螺旋单元，代表二面角 ±15.2°）：PL 峰 **594 / 601 / 600 nm**，PL FWHM **22 / 25 / 25 nm**，PLQY **98% / 98% / 97%**，$\tau_{\text{DF}}$ **327 / 200 / 272 μs**，$k_{\text{RISC}}$ **5.2 / 7.5 / 8.3 × 10³ s⁻¹**。
  - **更换三卤化硼试剂种类的影响**：对于 `IDCz-Br` 体系更换三卤化硼试剂（如 $\text{BCl}_3$、$\text{BBr}_3$、$\text{BI}_3$）对分流产率的影响，**当前通道未记载该项**（仅 `yang-2026-bntph-borylation`[^3][^4] 另记载了在共同前体 5,12-二氢吲哚[3,2-a]咔唑衍生物 2 上使用 $\text{BBr}_3$ 一锅硼化，160 °C 主产单硼 `1BNTPh`、180 °C 提高双硼 `2BNTPh` 比例、200 °C 主产三硼 `3BNTPh`，且该文正文未给出各温度下的产率百分比）。

#### 2. 大环芳胺前体（`ACCz`）的内外硼化区域选择性翻转、非经典断键机理与光谱／动力学反差
- **已核查记载**：Keshri、Nomura 与 Yasuda（2025）以同一氮杂杯芳烃大环前体 **`ACCz`** 制备了两个位置异构体——内硼化产物 **`in-B-ACCz`** 与外硼化产物 **`ex-B-ACCz`**，并以单晶 X 射线衍射结构核实了各自的内/外成键位点（`keshri-2025-accz`[^1]；`regioselective-borylation`[^1]）。
  - 在 `desk8.sqlite3` 与 `keshri-2025-accz`[^3] 中，仅记录了 **`ex-B-ACCz`** 在 2 wt% 掺杂 mCBP 直接发光 OLED 中的器件指标：EL 峰值 **466 nm**（`wiki:accz-2wt-peak`）、EL FWHM **33 nm**（`wiki:accz-2wt-width`）、最大 EQE **23.1%**（`wiki:accz-2wt-max`）、100 cd/m² 时 EQE **20.9%**（`wiki:accz-2wt-eqe100`）、1,000 cd/m² 时 EQE **13.0%**（`wiki:accz-2wt-eqe1000`）。
- **当前通道未记载的底层细分参数**（经核查全库 1,369 篇词条及 `desk8.sqlite3` 全表，`in-B-ACCz` 在实体库中仅为未复核匹配条目 `LIB-4C2691E6C52AF264`，无对应定量 `record`）：
  1. 更换三卤化硼试剂种类（如 $\text{BBr}_3$ vs $\text{BI}_3$ / $\text{BCl}_3$）或调节反应温度如何彻底翻转 `ACCz`“腔内碳–氢硼化”与“外围硼化”的区域选择性产率：**当前通道未记载该项**。
  2. 强亲电三卤化硼诱导外围成环所经历的非经典碳–碳断键成键机理：**当前通道未记载该项**。
  3. `in-B-ACCz` 与 `ex-B-ACCz` 的具体溶液/薄膜 PL 峰位、波长单位（nm）与能量单位（eV）下的光谱半峰宽对比数值，以及二者的 $k_{\text{RISC}}$ 具体数值与倍数反差：**当前通道未记载该项**（`keshri-2025-accz` 仅定性提及原文掺杂膜测试列出了两者不同的 PL 峰和带宽）。
  - *方法学口径补充*：Wiki 专题 `linewidth-energy-ranking`[^1][^2] 从一般光学换算口径指出，按一阶展开 $\Delta E \approx 1239.84 \times \Delta\lambda / \lambda^2$（单位 nm），蓝光与长波发光体在 nm 与 eV 下的窄带排序可能发生拉平或反转（例如 `TpBN-tBuCz`：548 nm 下 55 nm 对应 0.22 eV，而 `TpBN-CzDPA`：620 nm 下 64 nm 对应 0.20 eV；`DBN-H`：446 nm / 27 nm 与 `DBN-S`：476 nm / 32 nm 换算至两位小数均为 0.17 eV），但具体到 `in-B-ACCz` / `ex-B-ACCz` 的双单位实测读数，当前通道未收录。

---

### 二、空间位阻引导的多位点关环与后期双硼化扩环的效率–寿命权衡

#### 1. 外围位阻取代基对桥连双硼骨架关环方向（exo/endo）、螺旋手性及骨架延伸的调控
1. **`23cIC` 桥连双硼体系中的位阻／电子效应导向 `exo` vs `endo` 关环与螺旋手性**（`fan-2026-23cic-borylation`、`regioselective-borylation`）：
   - **分子设计与手性**：Fan 等（2026）以 `indolo[2,3-c]carbazole`（`23cIC`）为桥接单元，利用电子效应与空间位阻控制多位点硼化方向：外围位阻取代使 **`Tbu-exo`** 采取 **exo 构型**，而 **`Ad-tph-endo`** 采取 **endo 构型**；后者因内向关环引入螺旋空间拥挤而产生本征手性，并成功拆分为 **(P)-Ad-tph-endo** 与 **(M)-Ad-tph-endo** 对映体（`fan-2026-23cic-borylation`[^1][^2]；`regioselective-borylation`[^2] 提示比较 `Tbu-exo` 与 `Ad-tph-endo` 时外围取代基同步发生变化，光谱差异不能单独归因于关环方向）。
   - **溶液光物理与动力学对比**（1 × 10⁻⁵ M 甲苯，298 K，`fan-2026-23cic-borylation`[^1][^2][^3]及 `desk8.sqlite3`）：
     - `Tbu-exo`：PL 峰/FWHM = **524 nm / 20 nm**，通氮 PLQY = **95%**，延迟寿命 $\tau_{\text{DF}}$ = **116 μs**，估算 $k_{\text{RISC}}$ = **1.50 × 10⁴ s⁻¹**。
     - `Ad-tph-endo`：PL 峰/FWHM = **566 nm / 25 nm**，通氮 PLQY = **95%**（充氧表注 PLQY = **75%**，`wiki:next2-ad-o2-plqy`），$\tau_{\text{DF}}$ = **228 μs**，估算 $k_{\text{RISC}}$ = **6.15 × 10³ s⁻¹**（`wiki:next2-ad-n2-fit-risc`）。*口径边界注*：Table 1 表注将瞬时寿命 $\tau_p$ 标示为充氧甲苯，而原文电子页 5 正文将瞬态实验描述为通氮处理。
   - **手性发光与磷光敏化真空蒸镀器件**（DMIC-TRZ / 12 wt% 磷光敏化剂 / 1 wt% 终端，`fan-2026-23cic-borylation`[^2][^3][^5][^6]）：
     - `(P)` / `(M)-Ad-tph-endo`：1 × 10⁻⁵ M 甲苯光致 CPL $g_{\text{lum}}$ 为 **+3.60 × 10⁻³** 与 **−3.61 × 10⁻³**；采用 **12 wt% PO-01** 敏化后，1,000 cd/m² 时总 EL 峰/FWHM 均为 **568 nm / 33 nm**（正文另报 CPEL 峰为 **587 nm**，须与 Table 2 总 EL 峰 568 nm 分开读取），峰值 / 1,000 / 10,000 cd/m² EQE 依次为 **30.8% / 28.3% / 24.8%** (`(P)`) 与 **29.8% / 27.9% / 24.2%** (`(M)`)，$|g_{\text{EL}}|$ 分别为 **1.0 × 10⁻³** 与 **0.9 × 10⁻³**。
     - `Tbu-exo`：采用 **12 wt% Ir(ppy)₂(acac)** 敏化，1,000 cd/m² 时 EL 峰/FWHM 为 **530 nm / 27 nm**，峰值 / 1,000 / 10,000 cd/m² EQE 为 **30.4% / 29.3% / 21.0%**（溶液加工 0.5% 顶发射器件在 1,000 cd/m² 时为 532/21 nm、CE 200.8 cd/A，10,000 cd/m² 时 Table 2 为 173.8 cd/A、正文同页作 173.6 cd/A）。
2. **螺芴刚化吲哚咔唑双硼的 `32b/23c` `exo/endo` 异构调控**（`fan-2026-spirofluorene-32b-23c`[^1][^2][^3][^5][^6] 及 `desk8.sqlite3`）：
   - 将两个螺芴刚化的 MR 单元与吲哚咔唑稠合得到 **`32b-exo`**、**`23c-endo`** 与 **`32b-endo`**：
   - **甲苯溶液（1 × 10⁻⁵ M，298 K，氮气饱和 PLQY）**：PL 峰/FWHM 依次为 **524 nm / 17 nm（84 meV）**、**541 nm / 19 nm（82 meV）**、**565 nm / 19 nm（73 meV）**；PLQY 为 **95% / 94% / 94%**；$\tau_{\text{DF}}$ 为 **24.1 / 48.0 / 32.7 μs**；作者估算 $k_{\text{RISC}}$ 为 **5.3 × 10⁴ / 2.6 × 10⁴ / 4.2 × 10⁴ s⁻¹**（瞬时寿命按 Table 1 充氧表注）。
   - **1 wt% DMIC-TRZ 薄膜水平偶极比例**：依次为 **88.6% / 89.0% / 85.4%**。
   - **磷光敏化器件（DMIC-TRZ + 1 wt% 终端）**：分别配 8 wt% Ir(ppy)₂(acac)、10 wt% Ir(mppy)₃、10 wt% PO-01，1,000 cd/m² EL 峰/FWHM 为 **530/22 nm**、**546/25 nm**、**573/26 nm**，峰值 / 50,000 cd/m² EQE 为 **32.5% / 27.0%**、**36.2% / 30.1%**（摘要作 30.2%）、**31.3% / 21.9%**。`23c-endo`（Ir(mppy)₃ 敏化）在 **初始亮度 10,000 cd/m² 实测 LT90 = 242 h**，按指数 **1.70** 外推至 **初始 1,000 cd/m² 得 12,128 h**（`oled-stability`）。
3. **吲哚咔唑单/双/三硼化骨架延伸**（`yang-2026-bntph-borylation`[^3][^4][^6]）：
   - 以 5,12-二氢吲哚[3,2-a]咔唑共同前体 2 经 $\text{BBr}_3$ 一锅硼化，依托母核位阻与反应温度依次实现单硼（160 °C 主产 `1BNTPh`）、双硼（180 °C 比例升高 `2BNTPh`）向三硼（200 °C 主产 `3BNTPh`）的骨架延伸；稀甲苯 PL 峰/FWHM 分别为 460/18、461/17、470/18 nm。至于“外围位阻取代基在关环选择中的定量产率分配或更细致的步进机理”，除上述已载体系外，**当前通道未记载其余未收录的细分数据**。

#### 2. 既有二硼母核后期直接双硼化扩环的深蓝移、超窄带及 `LT80` 效率–寿命权衡
以 Hao 等（2025）对二硼母核 **`ν-DABNA-M`** 实施后期直接双硼化得到 **`ν-DABNA-M-B-Mes`** 的对照研究为核心证据（`hao-2025-late-borylation`[^1][^3]；`late-stage-borylation`[^1]；`desk8.sqlite3`）：（注：该步后期双硼化的具体反应试剂、温度与化学产率等合成条件在当前 Wiki 通道中未展开记载。）
- **A. 无敏化直接发光 OLED（1 wt% 终端掺杂于 mCBP 与 DOBNA-Tol 主体，`hao-2025-late-borylation`[^1]）**：
  - **深蓝移与超窄带保持**：在 1,000 cd/m² 测定下，EL 峰位从母体 `ν-DABNA-M` 的 **477 nm**（`wiki:hao-d1-peak`）显著深蓝移 **10 nm** 至 `ν-DABNA-M-B-Mes` 的 **467 nm**（`wiki:hao-d2-peak`），且二者 EL 半峰全宽均严格保持在 **16 nm**（`wiki:hao-d1-width`, `wiki:hao-d2-width`）。
  - **效率对比**：最大 EQE 由 **33.0%**（`wiki:hao-d1-eqe`）略降至 **32.0%**（`wiki:hao-d2-eqe`），1,000 cd/m² 时 EQE 由 **16.5%**（`wiki:hao-d1-q1000`）提升至 **18.2%**（`wiki:hao-d2-q1000`）。
  - **直接实测工作寿命（LT80）显著劣化**：在 **初始亮度 100 cd/m² 直接实测** 条件下，母体 `ν-DABNA-M` 的 **LT80 = 67 h**（`wiki:hao-d1-lt80`），而后期双硼化扩环产物 `ν-DABNA-M-B-Mes` 的 **LT80 骤降至 15 h**（`wiki:hao-d2-lt80`），降幅超过 4 倍，凸显深蓝扩环后在直接激子复合通道下存在严峻的效率–寿命权衡。
- **B. 铂配合物磷光敏化 OLED（13 wt% `PtON-TBBI` + 1 wt% `ν-DABNA-M-B-Mes`，`hao-2025-late-borylation`[^3]）**：
  - **光谱与高亮度效率**：在 1,000 cd/m² 下 EL 峰保持深蓝 **467 nm**（`wiki:hao-d3-peak`），EL 半峰全宽为 **17 nm**（`wiki:hao-d3-width`）；峰值 EQE 为 **25.6%**（`wiki:hao-d3-eqe`），高亮度抗滚降能力显著改善，**1,000 cd/m² 时 EQE 为 23.7%**（`wiki:hao-d3-q1000`），**10,000 cd/m² 时仍维持 20.2%**（`wiki:hao-d3-measured-q10000`）。
  - **工作寿命（LT80）的实测与加速外推严格区分**：
    - **高亮度直接实测值**：在 **初始亮度 1,000 cd/m²** 条件下直接实测 **LT80 = 16 h**（`wiki:hao-d3-measured-lt80`）。
    - **亮度加速外推值**：原文采用亮度加速指数 **$n = 1.8$** 将上述 1,000 cd/m² 实测值外推至 **初始亮度 100 cd/m²** 口径，得到 **LT80 = 1,010 h**（`wiki:hao-d3-projected-lt80`），相较同为 100 cd/m² 起始口径的无敏化直接器件实测寿命（**15 h**）实现跨越式提升。

---

### 三、后期无催化剂区域选择性酰化的反常条件与杂原子电子门槛

#### 1. 已收录的合成策略与光物理／器件结果
- **后期区域选择性酰化及羰基稠环深蓝发光体构建**：Matsumuro 等（2026）对硼基多重共振骨架 **`p-tBu-DABNA`** 进行后期区域选择性酰化，并由酰化中间体进一步构建羰基稠环深蓝发射体 **`p-tBu-DABNA-CO`** 与 **`p-tBu-DABNA-CO-TBP`**（`matsumuro-2026-acylation`[^1]；`obn-obo-acylation-packing-blue`[^1]）。
- **自旋轨道耦合（SOC）增益**：计算表明，从母体 `p-tBu-DABNA` 到 `p-tBu-DABNA-CO` 再到 `p-tBu-DABNA-CO-TBP`，$S_1\text{–}T_1$ 自旋轨道耦合常数依次从 **0.046 cm⁻¹** 增大至 **0.367 cm⁻¹** 和 **0.434 cm⁻¹**（放大近十倍）（`matsumuro-2026-acylation`[^1]）。
- **光谱与超荧光器件表现**：`p-tBu-DABNA-CO-TBP` 在 1 wt% `PhCzBCz` 薄膜中的 PL 峰/FWHM 为 **454 nm / 22 nm**；采用 `PPF` 主体与 `m4TCzPhBN` TADF 敏化剂的超荧光器件实现 EL 峰/FWHM **451 nm / 29 nm**（`wiki:matsumuro-acylated-peak`, `wiki:matsumuro-acylated-width`），最大 EQE **27.9%**（`wiki:matsumuro-acylated-max`），100 cd/m² 时 EQE **19.6%**（`wiki:matsumuro-acylated-100`），1,000 cd/m² 时 EQE **11.6%**（`wiki:matsumuro-acylated-1000`）（`matsumuro-2026-acylation`[^3]）。
- （注：专题 `obn-obo-acylation-packing-blue` 另汇总了氧桥替换氮桥对光物理带宽及器件堆叠的影响，如 `BO-SAC` vs `BN-SAC` 在 478 nm 下半峰宽分别为 53 nm vs 20 nm、$\Delta E_{\text{ST}}$ 分别为 0.58 eV vs 0.08 eV，但其讨论口径为激发态电荷转移与分子间堆积，而非氧桥替换对后期酰化反应活性的影响。）

#### 2. 当前通道（Arm B）未收录的反应条件与计算根源明细
经核查 `matsumuro-2026-acylation`、`obn-obo-acylation-packing-blue`、全库 1,369 篇词条及 `desk8.sqlite3` 全表，上述问题第三部分所询问的以下底层合成与电子结构细节，**当前通道未记载该项**：
1. 最优无催化剂后期芳酰化对**酰化试剂种类**的具体选择、对**光照环境**（如避光 vs 暴露于室内光下的副反应/转化率差异）的要求，以及加入**传统路易斯酸催化剂**后对反应区域选择性或母核稳定性的具体后果：**当前通道未记载该项**。
2. 将母核中的**氮桥原子逐个替换为氧原子**时，酰化反应所需的**反应温度**与**分离产率**的阶梯式/断崖式变化数值：**当前通道未记载该项**。
3. 解释上述杂原子电子门槛的**前线轨道（HOMO/LUMO）定量能级与分布**及**亲核位点（Fukui 函数）**计算数值：**当前通道未记载该项**。

---

### 核查出处索引（Arm B Wiki `slug` ＋ 脚注／`desk8.sqlite3` `record_id`）
- `lee-2026-bn-gyr-one-pot`（[^2][^3][^4][^5]）；`divergent-synthesis`（[^1]）；`bn-topology`（[^3]）；`yang-2026-bntph-borylation`（[^3][^4][^6]）
- `keshri-2025-accz`（[^1][^3]）；`regioselective-borylation`（[^1][^2]）；`linewidth-energy-ranking`（[^1][^2]）；`desk8` 记录 `wiki:accz-2wt-peak` / `width` / `max` / `eqe100` / `eqe1000`
- `fan-2026-23cic-borylation`（[^1][^2][^3][^5][^6]）；`desk8` 记录 `wiki:next2-ad-o2-plqy` / `wiki:next2-ad-n2-fit-risc` 等
- `fan-2026-spirofluorene-32b-23c`（[^1][^2][^3][^5][^6]）；`oled-stability`
- `hao-2025-late-borylation`（[^1][^3]）；`late-stage-borylation`（[^1]）；`desk8` 记录 `wiki:hao-d1-*`、`wiki:hao-d2-*`、`wiki:hao-d3-*`（含 `wiki:hao-d3-measured-lt80`、`wiki:hao-d3-projected-lt80`）
- `matsumuro-2026-acylation`（[^1][^3]）；`obn-obo-acylation-packing-blue`（[^1][^5][^9]）；`desk8` 记录 `wiki:matsumuro-acylated-100` / `1000` / `max` / `peak` / `width`