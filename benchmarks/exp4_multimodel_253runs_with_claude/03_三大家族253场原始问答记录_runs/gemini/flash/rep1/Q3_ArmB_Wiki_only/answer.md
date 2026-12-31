基于当前授权的 Arm B（Wiki 词条 + 研究检索台 `desk8.sqlite3`）数据源，现对三个层面的研究问题分小节作答如下。为严守事实核查边界，所有数值均严格对照测量条件与口径给出，数据源中未收录的底层合成反应条件、断键/Fukui 机理或未转录光谱动力学参数均如实标注“当前通道未记载该项”。

---

### 一、同一前体的反应条件分流与非经典断键硼化

#### 1. 含溴稠环吲哚咔唑前体的一锅/分步温度分流硼化
在多反应位点吲哚咔唑前体的一锅或高温亲电硼化中，Wiki 收录了两套典型温度分流体系，均明确体现**反应温度对单硼/多硼产物分布的显著调控**：

1. **Lee 等（2026）`IDCz-Br` 一锅锂化–硼化–关环分流体系**（`lee-2026-bn-gyr-one-pot`[^2]；`divergent-synthesis`[^1]）：
   - **反应分流与温度效应**：共用前体 `IDCz-Br` 在一锅锂化、硼化及关环反应中，同时分流生成单硼产物 `BN-G` 以及一对双硼区域异构体 `BN-Y` 和 `BN-R`（Lee 2026 分子）。在 **135 °C** 条件下，三者的分离产率依次为 **27%**（`BN-G`）、**8%**（`BN-Y`）和 **1%**（`BN-R`）；当反应温度升至 **165 °C** 时，单硼产物产率下降而双硼异构体产率同步上升，分离产率依次变为 **15%**（`BN-G`）、**10%**（`BN-Y`）和 **6%**（`BN-R`）（`lee-2026-bn-gyr-one-pot`[^2]，`divergent-synthesis`[^1]）。
   - **结构与理论路径**：单晶 X 射线衍射显示 `BN-G` 和 `BN-Y` 的代表二面角分别为 **21.4°** 与 **18.8°**，而 `BN-R` 具有一对方向相反的螺旋单元，代表二面角为 **±15.2°**。量子化学计算被用于解释“外侧先反应、中心 IDCz 后期分流形成两个双硼异构体”的可能路径（`lee-2026-bn-gyr-one-pot`[^2][^3][^4]）。
   - **波长（nm）与能量（meV）半峰宽及 $k_{\mathrm{RISC}}$ 对照**：在脱氧甲苯（$10^{-5}\text{ M}$）、Film A（1 wt% mCBP 掺杂膜）及 Film B（1 wt% DMIC-Trz 掺杂膜）中，三者的实测光物理与模型估算动力学数据如下（`lee-2026-bn-gyr-one-pot`[^5] 及 `desk8.sqlite3` 记录）：
     - `BN-G`：PL 峰为 **516 / 517 / 519 nm**；PL FWHM 为 **20 nm（92 meV）/ 22 nm（101 meV）/ 24 nm（110 meV）**（`wiki:lee-bngyr-g-tol-M`、`wiki:lee-bngyr-g-a-M`、`wiki:lee-bngyr-g-b-M`）；PLQY 为 **≈100% / 96% / 98%**；延迟寿命 $\tau_{\mathrm{DF}}$ 为 **463 / 368 / 291 μs**；Table 1 模型估算 $k_{\mathrm{RISC}}$ 为 **3.3×10³ / 4.1×10³ / 3.4×10³ s⁻¹**（`xlsx:实验性质:26719` 等）。
     - `BN-Y`：PL 峰为 **538 / 542 / 540 nm**；PL FWHM 为 **19 nm（甲苯，meV 值当前通道未收录）/ 24 nm（96 meV，mCBP）/ 24 nm（99 meV，DMIC-Trz）**（`wiki:lee-bngyr-y-a-M`、`wiki:lee-bngyr-y-b-M`）；PLQY 为 **97% / ≈100% / 99%**；$\tau_{\mathrm{DF}}$ 为 **116 / 137 / 114 μs**；$k_{\mathrm{RISC}}$ 为 **1.7×10⁴ / 1.3×10⁴ / 2.0×10⁴ s⁻¹**（约为同介质 `BN-G` 的 **3.2–5.9 倍**）。
     - `BN-R`：PL 峰为 **594 / 601 / 600 nm**；PL FWHM 为 **22 nm（76 meV）/ 25 nm（86 meV）/ 25 nm（86 meV）**（`wiki:lee-bngyr-r-tol-M`、`wiki:lee-bngyr-r-a-M`、`wiki:lee-bngyr-r-b-M`）；PLQY 为 **98% / 98% / 97%**；$\tau_{\mathrm{DF}}$ 为 **327 / 200 / 272 μs**；$k_{\mathrm{RISC}}$ 为 **5.2×10³ / 7.5×10³ / 8.3×10³ s⁻¹**。同时计算总 Huang–Rhys 因子从 `BN-G`（**2.24**）降至 `BN-Y`（**1.57**）和 `BN-R`（**1.49**），解释了长波发射体在能量单位（76–86 meV）下保持窄带发射的原因（`lee-2026-bn-gyr-one-pot`[^3][^4][^5]）。
   - **三卤化硼试剂种类对照边界**：`lee-2026-bn-gyr-one-pot` 仅记录一锅锂化/硼化/关环条件及 135 °C vs 165 °C 温度分流（且文末标注 SI 细节待补充核验[^7]），**更换三卤化硼试剂种类对该分流产率的影响，当前通道未记载该项**。

2. **Yang 等（2026）`5,12-二氢吲哚[3,2-a]咔唑`共同前体 2 的温度分级 $\mathrm{BBr_3}$ 硼化**（`yang-2026-bntph-borylation`[^3][^4]）：
   - 共同前体 2 使用 **$\mathrm{BBr_3}$** 进行一锅硼化时，反应温度逐级控制硼化数目：**160 °C** 下主要生成 6 位单硼化产物 `1BNTPh`；**180 °C** 时双硼化产物 `2BNTPh` 比例升高；**200 °C** 时主要生成三硼化产物 `3BNTPh`（`yang-2026-bntph-borylation`[^3][^4]）。作者将其归因于母核位阻、热量和可达位点的协同影响，但 Wiki 明确指出**各温度下的具体产物分布百分比在原文未给出（当前通道未记载具体产率数值）**，亦未记载更换其他三卤化硼试剂的对比。

#### 2. 大环芳胺前体 `ACCz` 的内外区域选择性硼化、非经典断键机理及光物理对比边界
- **已核实的结构与器件证据**：Keshri、Nomura 与 Yasuda（2025）以同一氮杂杯芳烃大环前体 `ACCz` 制备了两个硼化位置异构体，并以单晶结构明确区分和核实了腔内硼化产物 **`in-B-ACCz`** 与外围硼化产物 **`ex-B-ACCz`**（`keshri-2025-accz`[^1]；`regioselective-borylation`[^1]；`divergent-synthesis`[^2]）。在器件方面，以 **2 wt% `ex-B-ACCz` 掺杂 mCBP** 的直接 OLED 中，EL 峰为 **466 nm**、EL FWHM 为 **33 nm**、最大 EQE 为 **23.1%**，100 cd/m² 与 1,000 cd/m² 下 EQE 分别为 **20.9%** 与 **13.0%**（`keshri-2025-accz`[^3]；`wiki:accz-2wt-peak`、`wiki:accz-2wt-width`、`wiki:accz-2wt-max`、`wiki:accz-2wt-eqe100`、`wiki:accz-2wt-eqe1000`）。
- **当前通道缺失的底层细节（如实声明）**：
  1. 关于“更换三卤化硼试剂种类（如 $\mathrm{BBr_3}$、$\mathrm{BCl_3}$、$\mathrm{BI_3}$ 等）或调节温度如何彻底翻转 `ACCz` 腔内碳–氢硼化与外围硼化的区域选择性”的具体试剂与产率数据：**当前通道未记载该项**。
  2. 关于“强亲电三卤化硼诱导外围成环经历了何种非经典的碳–碳断键成键机理”：**当前通道未记载该项**（经核查全库 1,369 篇词条及 `desk8.sqlite3`，`keshri-2025-accz`、`regioselective-borylation` 与 `divergent-synthesis` 均未收录该断键–成键反应机理步骤）。
  3. 关于“`in-B-ACCz` 与 `ex-B-ACCz` 在波长（nm）与能量（eV）单位下的 PL 光谱半峰宽具体数值对比以及 $k_{\mathrm{RISC}}$ 倍数反差”：**当前通道未记载该项**（`keshri-2025-accz` 词条仅概述“原文的掺杂膜测试列出 `in-B-ACCz` 和 `ex-B-ACCz` 不同的 PL 峰和带宽”，未转录具体的 PL 峰位/带宽 nm 或 eV 数值，亦未收录 `in-B-ACCz` 和 `ex-B-ACCz` 的 $k_{\mathrm{RISC}}$ 实测数值或倍数差）。

---

### 二、空间位阻引导的多位点关环与后期双硼化扩环的效率–寿命权衡

#### 1. 桥连双硼骨架的内/外向异构关环、位阻调控与手性/骨架延伸
1. **`23cIC`（indolo[2,3-c]carbazole）桥连双硼的多位点关环与手性构型分流**（`fan-2026-23cic-borylation`[^1][^2][^3][^5][^6]；`regioselective-borylation`[^2]）：
   - **位阻与电子调控及比较边界**：Fan 等（2026）以 `23cIC` 作为桥接单元，利用电子效应与空间位阻控制多位点硼化关环方向，分别获得外向关环构型 **`tBu-exo`**（绿光）与内向关环构型 **`Ad-TPh-endo`**（黄光）；后者具有螺旋手性并可进一步手性分离为 **`(P)` 与 `(M)` 对映体**（`fan-2026-23cic-borylation`[^1]）。需要特别注意比较边界：正如 `regioselective-borylation`[^2] 所指出，`tBu-exo` 与 `Ad-TPh-endo` 在外围取代基（`tBu` vs `Ad-TPh`）和关环方向上同时存在差异，因此两者光物理差别不能完全归因于单一的关环方向。（注：关于外围 `tBu` 与 `Ad-TPh` 空间位阻如何具体阻断对应反应位点、引导 exo/endo 分流的反应机理与各步产率，**当前通道未记载该项**。）
   - **光物理、圆偏振手性与磷光敏化器件性能**：
     - 稀甲苯（$1\times10^{-5}\text{ M}$）中，`tBu-exo` 的 PL 峰/FWHM 为 **524 nm / 20 nm**，通氮 PLQY 为 **95%**，延迟寿命 $\tau_{\mathrm{DF}}$ 为 **116 μs**，估算 $k_{\mathrm{RISC}}$ 为 **1.50×10⁴ s⁻¹**；`Ad-TPh-endo` 的 PL 峰/FWHM 为 **566 nm / 25 nm**，通氮 PLQY 为 **95%**，$\tau_{\mathrm{DF}}$ 为 **228 μs**，估算 $k_{\mathrm{RISC}}$ 为 **6.15×10³ s⁻¹**（口径提示：Table 1 表注按充氧甲苯标示瞬时寿命，正文则将瞬态实验描述为通氮处理）（`fan-2026-23cic-borylation`[^1][^2][^3]）。
     - 在 $1\times10^{-5}\text{ M}$ 甲苯溶液光致 CPL 中，`(P)`/`(M)`-`Ad-TPh-endo` 的不对称因子 $g_{\mathrm{lum}}$ 分别为 **+3.60×10⁻³** 和 **−3.61×10⁻³**。采用 DMIC-TRZ 主体 + 12 wt% PO-01 磷光敏化剂 + 1 wt% 终端的真空蒸镀黄光器件，总 EL 峰/FWHM 为 **568 nm / 33 nm**（1,000 cd/m²），CPEL 峰为 **587 nm**，$|g_{\mathrm{EL}}|$ 分别为 **1.0×10⁻³** 与 **0.9×10⁻³**；`(P)`/`(M)` 器件峰值 EQE 为 **30.8% / 29.8%**，1,000 cd/m² 时为 **28.3% / 27.9%**，10,000 cd/m² 时为 **24.8% / 24.2%**。绿光 `tBu-exo` 在 DMIC-TRZ + 12 wt% Ir(ppy)₂(acac) + 1 wt% 终端器件中（1,000 cd/m²）EL 峰/FWHM 为 **530 nm / 27 nm**，峰值 / 1,000 / 10,000 cd/m² 的 EQE 为 **30.4% / 29.3% / 21.0%**（`fan-2026-23cic-borylation`[^2][^3][^5][^6]）。
2. **螺芴刚化吲哚咔唑双硼异构体 `32b-exo` / `23c-endo` / `32b-endo` 与多核位阻延伸**（`fan-2026-spirofluorene-32b-23c`[^1]–[^6]；`spirofluorene-diboron-cis-trans-solution`[^1]–[^5]；`chiral-heterohelicene-spiro-cpel`[^1][^2]）：
   - Fan 等（2026）将螺芴刚化 MR 单元与吲哚咔唑稠合构筑 `32b-exo`、`23c-endo` 和 `32b-endo`，室温稀甲苯（$1\times10^{-5}\text{ M}$）PL 峰/FWHM 依次为 **524/17 nm**、**541/19 nm**、**565/19 nm**，氮气饱和 PLQY 为 **95%、94%、94%**，延迟寿命缩短至 **24.1、48.0、32.7 μs**，估算 $k_{\mathrm{RISC}}$ 达 **5.3×10⁴、2.6×10⁴、4.2×10⁴ s⁻¹**；在 1 wt% DMIC-TRZ 膜中水平跃迁偶极比例达 **88.6%、89.0%、85.4%**（从 1 增至 6 wt% 仅红移 2 nm、展宽 1–2 nm）。在三种对应磷光敏化器件中，1,000 cd/m² EL 峰/FWHM 为 **530/22 nm**、**546/25 nm**、**573/26 nm**，峰值 EQE 达 **32.5%、36.2%、31.3%**，在 50,000 cd/m² 下仍保持 **27.0%、30.1%、21.9%**；其中 `23c-endo`（10 wt% Ir(mppy)₃ 敏化）在 **初始亮度 10,000 cd/m² 实测 LT90 = 242 h**，按指数 **1.70** 换算至 **初始 1,000 cd/m² 外推 LT90 = 12,128 h**（`fan-2026-spirofluorene-32b-23c`[^5][^6]）。
   - 外围位阻取代基对骨架延伸与堆积屏蔽的一般性调控，还可见于顺反/稠合异构体（如 `DB-SF1` vs `DB-SF2` 在 1,000 cd/m² 下 EQE 为 6.1% vs 20.7%；反式 `DBTN-SF2` 30 wt% 膜 PLQY >70%，`spirofluorene-diboron-cis-trans-solution`[^1]）以及邻位双硼强化构建四硼杂九螺烯 `B4ONA`（464 nm / 21 nm，峰值 EQE 34.0%/32.8%，`chiral-heterohelicene-spiro-cpel`[^2]）。但关于“对既有二硼母核实施后期直接双硼化扩环时，外围位阻取代基如何精确调控硼化骨架延伸位点”的具体合成定位机理细节，**当前通道未记载该项**。

#### 2. 后期直接双硼化扩环（`ν-DABNA-M` → `ν-DABNA-M-B-Mes`）的效率–寿命权衡：直接实测 vs 铂配合物磷光敏化外推
Hao 等（2025）对二硼母核 `ν-DABNA-M` 进行后期双硼化扩环获得深蓝超窄带发射体 **`ν-DABNA-M-B-Mes`**（`hao-2025-late-borylation`[^1][^3]；`late-stage-borylation`[^1]），清楚揭示了后期扩环蓝移在**无敏化直接器件**与**铂配合物磷光敏化器件**中对工作寿命（LT80）的截然不同影响（以下严格区分**实测值**与**加速外推值**，以及 **100 cd/m²** 与 **1,000 cd/m²** 初始亮度口径）：

1. **无敏化直接发光 OLED（1 wt% 终端，mCBP 与 DOBNA-Tol 主体）**：
   - **光谱深蓝移与窄带保持**：EL 峰位由母体 `ν-DABNA-M` 的 **477 nm** 显著蓝移 10 nm 至 `ν-DABNA-M-B-Mes` 的 **467 nm**（1,000 cd/m²），而两者的 EL 半峰全宽均严格保持在超窄带的 **16 nm**（`hao-2025-late-borylation`[^1]；`wiki:hao-d1-peak`、`wiki:hao-d2-peak`、`wiki:hao-d1-width`、`wiki:hao-d2-width`）。
   - **效率与滚降变化**：`ν-DABNA-M` 与 `ν-DABNA-M-B-Mes` 的最大 EQE 分别为 **33.0%** 与 **32.0%**，在 1,000 cd/m² 时的 EQE 分别为 **16.5%** 与 **18.2%**（`wiki:hao-d1-eqe`、`wiki:hao-d1-q1000`、`wiki:hao-d2-eqe`、`wiki:hao-d2-q1000`）。
   - **工作寿命权衡（直接实测，初始亮度 100 cd/m²）**：在**初始亮度 100 cd/m² 直接实测**条件下，母体 `ν-DABNA-M` 的 **LT80 = 67 h**，而后期双硼化产物 `ν-DABNA-M-B-Mes` 的 **LT80 骤降至 15 h**（下降至母体的 22.4%，暴露出直接器件中深蓝移伴随寿命急剧缩短的尖锐权衡）（`hao-2025-late-borylation`[^1]；`wiki:hao-d1-lt80`、`wiki:hao-d2-lt80`）。

2. **铂配合物磷光敏化 OLED（PSF-D3：13 wt% `PtON-TBBI` 敏化剂 + 1 wt% `ν-DABNA-M-B-Mes`）**：
   - **光谱与高亮度效率**：引入 13 wt% 铂配合物敏化剂 `PtON-TBBI` 后，器件 EL 峰仍维持在深蓝 **467 nm**（1,000 cd/m²），EL FWHM 为 **17 nm**，CIE 为 **(0.12, 0.12)**；虽然最大 EQE（**25.6%**）低于直接器件（32.0%），但高亮度滚降被显著抑制：**1,000 cd/m² 时 EQE 提升至 23.7%**，在 **10,000 cd/m² 时仍保持 20.2%**（`hao-2025-late-borylation`[^3]；`wiki:hao-d3-eqe`、`wiki:hao-d3-q1000`、`wiki:hao-d3-measured-q10000`、`wiki:hao-d3-peak`、`wiki:hao-d3-width`）。
   - **工作寿命大幅逆转（严格区分实测与外推）**：
     - **直接实测值（初始亮度 1,000 cd/m²）**：`PtON-TBBI` 敏化器件在 **1,000 cd/m²** 高初始亮度下直接实测的 **LT80 = 16 h**（即在高出 10 倍的初始亮度下仍略高于直接器件在 100 cd/m² 实测的 15 h）（`hao-2025-late-borylation`[^3]；`wiki:hao-d3-measured-lt80`）。
     - **亮度加速外推值（外推至初始亮度 100 cd/m²）**：论文基于 1,000 cd/m² 实测寿命，采用亮度加速指数 **$n = 1.8$** 外推换算至 **初始亮度 100 cd/m²**，得到外推 **LT80 = 1,010 h**（同在 100 cd/m² 基准口径下，约为未敏化直接器件实测 15 h 的 **67.3 倍**，并远高于母体 `ν-DABNA-M` 直接器件的 67 h）（`hao-2025-late-borylation`[^3]；`wiki:hao-d3-projected-lt80`，该记录摘录同时提及 `ν-DABNA-M-B-Mes` 较低的 HOMO 能级对抑制退化相关过程的贡献）。

---

### 三、后期无催化剂区域选择性酰化的反常条件与杂原子电子门槛

#### 1. `DABNA` 后期区域选择性酰化构建羰基稠环深蓝发光体的已记载证据
- **反应路线与自旋轨道耦合放大**：Matsumuro 等（2026）对硼氮多重共振骨架 `p-tBu-DABNA` 进行后期区域选择性酰化，再由酰化中间体闭环构建羰基稠环深蓝发光体 `p-tBu-DABNA-CO` 和 `p-tBu-DABNA-CO-TBP`（`matsumuro-2026-acylation`[^1]）。理论计算显示，沿着 `p-tBu-DABNA` → `p-tBu-DABNA-CO` → `p-tBu-DABNA-CO-TBP`，$\mathrm{S_1–T_1}$ 自旋轨道耦合（SOC）常数依次放大近十倍，分别为 **0.046 cm⁻¹**、**0.367 cm⁻¹** 和 **0.434 cm⁻¹**（`matsumuro-2026-acylation`[^1]；`obn-obo-acylation-packing-blue`[^1]）。
- **光谱与超荧光器件表现**：`p-tBu-DABNA-CO-TBP` 在 1 wt% PhCzBCz 薄膜中的 PL 峰/FWHM 为 **454 nm / 22 nm**；采用 PPF 主体和 `m4TCzPhBN` 敏化剂制备的超荧光 OLED 中，EL 峰/FWHM 为 **451 nm / 29 nm**，最大 EQE 为 **27.9%**，100 cd/m² 时 EQE 为 **19.6%**，1,000 cd/m² 时 EQE 为 **11.6%**（`matsumuro-2026-acylation`[^3]；`wiki:matsumuro-acylated-peak`、`wiki:matsumuro-acylated-width`、`wiki:matsumuro-acylated-max`、`wiki:matsumuro-acylated-100`、`wiki:matsumuro-acylated-1000`）。
- **与氧桥替换路线的光物理对照**：跨文献专题 `obn-obo-acylation-packing-blue`（[^1][^2][^4][^5][^7][^9]）对比了氧桥直接替换氮桥与后期羰基酰化并环两类深蓝设计：直接氧桥替换或扭曲给体若引入长程电荷转移（LRCT）或固态聚集，容易使器件 EL 半峰全宽展宽至 50 nm 以上（如不对称 `O–B–N` 发射体 `ODBN` 在甲苯中为 429 nm / 26 nm、SOC 为 0.78 cm⁻¹，但 10 wt% DBFDPO 器件 EL 展宽至 446 nm / 54 nm；相同 `SAC` 给体下 `BO` 核心 vs `BN` 核心为 53 nm vs 20 nm）；而 `matsumuro-2026-acylation` 通过后期区域选择性酰化并环将深蓝器件 EL 半峰全宽锁在 **29 nm**（<30 nm）。

#### 2. 合成反应条件反常性、氧原子逐个替换的温度/产率断崖及前线轨道/Fukui 根源（当前通道边界声明）
经逐表检索 `matsumuro-2026-acylation.md`、`obn-obo-acylation-packing-blue.md`、`synthesis-strategies.md`、`hu-2025-bno-carbonyl-rigidity.md`、`yu-2024-dpqao-lock-shield.md`、`zheng-2025-co-bczbn-dabna.md` 及 `desk8.sqlite3` 全库（1,369 篇词条与 49,989 条结构化记录），上述合成细节并未收录于 Arm B 知识库中，现严格如实标注如下：
1. **最优酰化反应对酰化试剂种类、光照环境及无路易斯酸催化剂的反常要求（以及加入传统路易斯酸催化剂或暴露于室内光下的具体后果）**：**当前通道未记载该项**。
2. **将母核中的氮桥原子逐个替换为氧原子时，酰化反应温度与分离产率呈现的断崖式变化数值**：**当前通道未记载该项**。
3. **前线轨道（HOMO/LUMO 分布或能级变化）与亲核位点（Fukui 函数数值）对杂原子电子门槛的机理解释**：**当前通道未记载该项**（全库检索无 `Fukui`、避光/室内光反应条件或路易斯酸淬灭/副反应记录）。