基于 Arm B（Wiki 知识库词条及研究检索台 `desk8.sqlite3`）检索与核查的结果，围绕含硼多重共振（MR-TADF）骨架构建与后修饰的三个研究层面，系统总结如下；对于当前 Wiki 通道未收录的底层合成条件、反应机理或理论计算细分参数，均逐项明确标示为“当前通道未记载该项”。

---

### 一、同一前体的反应条件分流与非经典断键硼化

#### 1. 大环芳胺前体 `ACCz` 的内外硼化位置异构体对照
* **区域选择性结果与结构确证**：Keshri、Nomura 与 Yasuda（2025）从同一氮杂杯芳烃大环芳胺前体 `ACCz` 出发，构建了一对硼嵌入位置不同的位置异构体：硼原子进入大环内部空腔的腔内硼化产物 `in-B-ACCz` 与位于大环外侧的外围硼化产物 `ex-B-ACCz`；两者的成键位置均经单晶 X 射线衍射结构予以确证（`keshri-2025-accz` [^1]；`regioselective-borylation` [^1]；`divergent-synthesis` [^2]）。
* **光物理与直接器件性能**：Wiki 词条记录原文掺杂膜测试给出了 `in-B-ACCz` 与 `ex-B-ACCz` 不同的 PL 峰位与谱带宽度；在直接发光 OLED 器件（主体 `mCBP`、2 wt% `ex-B-ACCz`、无敏化剂）中，`ex-B-ACCz` 测得 EL 发射峰为 **466 nm**、EL 半峰全宽（FWHM）为 **33 nm**，最大 EQE 达 **23.1%**，在 100 cd/m² 与 1,000 cd/m² 实用亮度下的 EQE 分别为 **20.9%** 与 **13.0%**（`keshri-2025-accz` [^3]；`record_id`：`wiki:accz-2wt-peak`、`wiki:accz-2wt-width`、`wiki:accz-2wt-max`、`wiki:accz-2wt-eqe100`、`wiki:accz-2wt-eqe1000`）。
* **当前通道未记载边界**：
  * 三卤化硼试剂种类（如 $\text{BCl}_3$、$\text{BBr}_3$、$\text{BI}_3$）或反应温度对 `in-B-ACCz` 与 `ex-B-ACCz` 分流产率及区域选择性翻转的定量调控：**当前通道未记载该项**。
  * 强亲电三卤化硼诱导外围成环所经历的非经典碳–碳断键成键机理：**当前通道未记载该项**。
  * `in-B-ACCz` 与 `ex-B-ACCz` 在波长单位（nm）与能量单位（eV）下的具体光谱 FWHM 数值对比，以及两者在 $k_{\text{RISC}}$ 上的倍数对比：**当前通道未记载该项**（当前通道仅定性提及掺杂膜具有不同的 PL 峰与带宽，未收录具体数值与 `in-B-ACCz` 的结构化数据记录）。

#### 2. 含溴稠环吲哚咔唑前体 `IDCz-Br` 的一锅温度分流硼化
* **温度对单硼/双硼分流产率的调控**：Jun Hyeon Lee 等（2026）对含溴稠环吲哚咔唑前体 `IDCz-Br` 进行一锅锂化、硼化及关环反应，同时分流得到单硼发射体 `BN-G` 以及一对双硼区域位置异构体 `BN-Y` 和 `BN-R`（`lee-2026-bn-gyr-one-pot` [^2][^3][^4]；`divergent-synthesis` [^1]）：
  * **165 °C 反应条件**：`BN-G`、`BN-Y`、`BN-R` 的分离产率依次为 **15%、10%、6%**；
  * **135 °C 反应条件**：三者分离产率变为 **27%、8%、1%**。降低温度显著提高单硼产物 `BN-G` 比例并大幅压低双硼异构体（尤其是 `BN-R`）产率。
  * 路径与晶体构型：计算化学用于解释外侧位点先反应、中心 `IDCz` 骨架在后期分流形成两个双硼异构体的竞争路径；单晶显示 `BN-G` 与 `BN-Y` 的代表性扭转二面角分别为 **21.4°** 与 **18.8°**，而 `BN-R` 具有一对方向相反的螺旋单元，代表二面角为 **±15.2°**（`lee-2026-bn-gyr-one-pot` [^2][^3][^4]）。
  * （注：`IDCz-Br` 一锅反应所用的具体三卤化硼试剂种类及是否有非经典 C–C 断键过程：**当前通道未记载该项**。）
* **光物理、窄带谱宽与 $k_{\text{RISC}}$ 对比**（`lee-2026-bn-gyr-one-pot` [^5]；测试介质按序对应：① 脱氧甲苯溶液 $10^{-5}\text{ M}$ / ② 1 wt% `mCBP` 膜 A / ③ 1 wt% `DMIC-Trz` 膜 B）：
  * **`BN-G`**（单硼绿光）：PL 峰 **516 / 517 / 519 nm**；PL FWHM **20 / 22 / 24 nm**；PLQY **≈100% / 96% / 98%**；延迟寿命 $\tau_d$ **463 / 368 / 291 μs**；$k_{\text{RISC}}$ 为 **$3.3 \times 10^3$ / $4.1 \times 10^3$ / $3.4 \times 10^3\text{ s}^{-1}$**（`xlsx:实验性质:26719` 记膜 A 为 $4,110\text{ s}^{-1}$）。
  * **`BN-Y`**（双硼黄光）：PL 峰 **538 / 542 / 540 nm**；PL FWHM **19 / 24 / 24 nm**；PLQY **97% / ≈100% / 99%**；$\tau_d$ **116 / 137 / 114 μs**；$k_{\text{RISC}}$ 显著提升至 **$1.7 \times 10^4$ / $1.3 \times 10^4$ / $2.0 \times 10^4\text{ s}^{-1}$**（约为同介质下 `BN-G` 的 **3.2–5.9 倍**）。
  * **`BN-R`**（双硼红光）：PL 峰 **594 / 601 / 600 nm**；PL FWHM **22 / 25 / 25 nm**；PLQY **98% / 98% / 97%**；$\tau_d$ **327 / 200 / 272 μs**；$k_{\text{RISC}}$ 为 **$5.2 \times 10^3$ / $7.5 \times 10^3$ / $8.3 \times 10^3\text{ s}^{-1}$**。
  * **口径核查边界**：`lee-2026-bn-gyr-one-pot` 正文概括 $k_{\text{RISC}}$ 量级为 $10^4\text{–}10^5\text{ s}^{-1}$，但 Table 1 九行实测拟合范围为 $3.3 \times 10^3\text{–}2.0 \times 10^4\text{ s}^{-1}$（`risc-evidence`）。计算总 Huang–Rhys 因子从 `BN-G`（2.24）依次降至 `BN-Y`（1.57）与 `BN-R`（1.49），解释了红光发射仍维持 22–25 nm 窄带的现象（`lee-2026-bn-gyr-one-pot` [^3][^4]）。**能量单位（eV）下的 FWHM 对比：当前通道未记载该项**。
* **直接 OLED 器件性能与寿命口径**（1 wt% 终端、20 nm 发光层、直接发光架构，EL 谱关联 1,000 cd/m² 亮度，`lee-2026-bn-gyr-one-pot` [^6][^7]；`oled-stability`）：
  * `mCBP` 主体系列（寿命初始亮度 $L_0 = 200\text{ cd/m}^2$）：`BN-G`（516/21 nm，Max EQE 30.9%，@100/@1,000 cd/m² 为 22.6%/10.9%，LT50 = **36 h**）；`BN-Y`（541/22 nm，35.3%，27.0%/14.5%，LT50 = **43 h**）；`BN-R`（601/25 nm，34.0%，23.7%/12.2%，LT50 = **38 h**）。
  * `DMIC-Trz` 主体系列（寿命初始亮度 $L_0 = 1,000\text{ cd/m}^2$）：`BN-G`（519/24 nm，27.2%，20.0%/10.4%，LT50 = **1,101 h**）；`BN-Y`（541/24 nm，31.1%，28.6%/20.4%，LT50 = **2,478 h**）；`BN-R`（600/25 nm，30.3%，23.1%/11.0%，LT50 = **1,561 h**）。

---

### 二、空间位阻引导的多位点关环与后期双硼化扩环的效率–寿命权衡

#### 1. 桥连双硼骨架的内/外向异构关环与位阻/螺旋手性调控
* **23cIC 多位点硼化：`Tbu-exo` 与 `(P)/(M)-Ad-tph-endo`（`fan-2026-23cic-borylation`；`regioselective-borylation`；`chiral-perturbation`）**：
  * **关环方向与手性形成**：Tianjiao Fan 等（2026）利用吲哚咔唑（23cIC）前体的电子效应与外围空间位阻调控多位点硼化关环方向，分别获得外向关环绿光分子 `Tbu-exo` 与内向关环黄光分子 `Ad-tph-endo`（`fan-2026-23cic-borylation` [^1]）。内向关环产物 `Ad-tph-endo` 构建了具有本征螺旋手性的骨架，经拆分可得到 `(P)-Ad-tph-endo` 与 `(M)-Ad-tph-endo` 对映体（`fan-2026-23cic-borylation` [^2][^3]；`chiral-perturbation` [^3][^4]）。**归因边界**：`regioselective-borylation` [^2] 明确指出，在比较 `Tbu-exo` 与 `Ad-tph-endo` 时，外围取代基也同步由叔丁基（`Tbu`）改变为 `Ad-tph`，故光谱偏移不能完全单独归因于关环方向。（注：外围位阻调节两异构体分离产率比例或异构化能垒的详细合成参数：**当前通道未记载该项**。）
  * **溶液光物理与 CPL 性能**（$1 \times 10^{-5}\text{ M}$ 甲苯，298 K，Table 1）：
    * `Tbu-exo`：PL 峰 **524 nm**、FWHM **20 nm**，通氮 PLQY **95%**（充氧表注 66%），$\tau_d = \mathbf{116\text{ }\mu\text{s}}$，估算 $k_{\text{RISC}} = \mathbf{1.50 \times 10^4\text{ s}^{-1}}$（`wiki:next2-tbu-tol-pl`、`wiki:next2-tbu-tol-plwidth`、`wiki:next2-tbu-n2-plqy`、`wiki:next2-tbu-n2-fit-risc`）。
    * `Ad-tph-endo`：PL 峰 **566 nm**、FWHM **25 nm**，通氮 PLQY **95%**（充氧表注 75%），$\tau_d = \mathbf{228\text{ }\mu\text{s}}$，估算 $k_{\text{RISC}} = \mathbf{6.15 \times 10^3\text{ s}^{-1}}$；其 `(P)` / `(M)` 对映体在甲苯溶液中的光致圆偏振发光不对称因子 $g_{\text{lum}}$ 分别为 **$+3.60 \times 10^{-3}$** 与 **$-3.61 \times 10^{-3}$**（`fan-2026-23cic-borylation` [^2]；`wiki:next2-ad-tol-pl`、`wiki:next2-ad-n2-fit-risc`）。
  * **磷光敏化真空蒸镀与顶发射器件**（EL 光谱均在 1,000 cd/m² 测量，`fan-2026-23cic-borylation` [^3][^5][^6]）：
    * 黄色对映体敏化器件（`DMIC-TRZ` / 12 wt% `PO-01` / 1 wt% 终端）：`(P)` / `(M)` 器件总 EL 峰均为 **568 nm**、FWHM **33 nm**（注意正文 CPEL 峰位另记为 **587 nm**，不可混同），峰值 EQE 分别为 **30.8% / 29.8%**，@1,000 cd/m² 为 **28.3% / 27.9%**，@10,000 cd/m² 为 **24.8% / 24.2%**；$|g_{\text{EL}}|$ 分别为 **$1.0 \times 10^{-3}$** 与 **$0.9 \times 10^{-3}$**（`wiki:next2-ad-p-vac-el`、`wiki:next2-ad-m-vac-el` 等）。
    * 绿色 `Tbu-exo` 敏化器件（`DMIC-TRZ` / 12 wt% $\text{Ir(ppy)}_2\text{(acac)}$ / 1 wt% 终端）：EL 峰 **530 nm**、FWHM **27 nm**，Max / @1,000 / @10,000 cd/m² EQE 分别为 **30.4% / 29.3% / 21.0%**；另在 0.5% 溶液加工顶发射器件中实现 **532 / 21 nm**（CIE (0.21, 0.75)）、1,000 cd/m² 电流效率 **200.8 cd/A**（`wiki:next2-tbu-vac-el`、`wiki:next2-tbu-top-el` 等）。
* **补充对照——螺芴刚化吲哚咔唑双硼异构体 `32b-exo` / `23c-endo` / `32b-endo`（`fan-2026-spirofluorene-32b-23c`）**：同团队通过改变双硼单元在吲哚咔唑核上的稠合拓扑得到 `32b-exo`、`23c-endo` 与 `32b-endo`，甲苯 PL 依次覆盖 **524 / 17 nm**、**541 / 19 nm**、**565 / 19 nm**（N₂ PLQY 95%/94%/94%，$k_{\text{RISC}}$ 为 $5.3 \times 10^4$、$2.6 \times 10^4$、$4.2 \times 10^4\text{ s}^{-1}$），其中 `23c-endo` 在 `DMIC-TRZ` / 10 wt% $\text{Ir(mppy)}_3$ 敏化器件中峰值 EQE 达 **36.2%**（50,000 cd/m² 仍达 30.1%），在 $L_0 = 10,000\text{ cd/m}^2$ 实测 **$\text{LT90} = 242\text{ h}$**，按指数 1.70 外推至 $1,000\text{ cd/m}^2$ 为 **12,128 h**（`fan-2026-spirofluorene-32b-23c` [^1][^5][^6]）。

#### 2. 既有二硼母核后期直接双硼化扩环：深蓝超窄带与直接 vs 敏化器件的 LT80 反差
Jiping Hao 等（2025）对二硼母核 `ν-DABNA-M` 进行后期直接双硼化扩环，制得四硼深蓝发光体 `ν-DABNA-M-B-Mes`（`hao-2025-late-borylation` [^1][^3]；`late-stage-borylation` [^1]），在无敏化直接 OLED 与铂配合物磷光敏化 OLED 中展现出截然相反的工作寿命响应：
* **无敏化直接发光 OLED**（`mCBP` 与 `DOBNA-Tol` 主体 / 1 wt% 发射体；EL 谱在 1,000 cd/m² 测量）：
  * **母体 `ν-DABNA-M`**：EL 峰 **477 nm**，FWHM **16 nm**；最大 EQE **33.0%**，@1,000 cd/m² EQE **16.5%**；在初始亮度 **$L_0 = 100\text{ cd/m}^2$** 下直接实测 **$\text{LT80} = 67\text{ h}$**（`wiki:hao-d1-peak`、`wiki:hao-d1-width`、`wiki:hao-d1-eqe`、`wiki:hao-d1-q1000`、`wiki:hao-d1-lt80`）。
  * **后期双硼化产物 `ν-DABNA-M-B-Mes`**：成功实现 10 nm 深蓝移（EL 峰 **467 nm**）并维持 **16 nm** 超窄带；最大 EQE 为 **32.0%**，@1,000 cd/m² EQE 为 **18.2%**；然而其工作寿命严重劣化，在相同初始亮度 **$L_0 = 100\text{ cd/m}^2$** 下的直接实测 **LT80 从 67 h 骤降至 15 h**（缩短约 77.6%）（`wiki:hao-d2-peak`、`wiki:hao-d2-width`、`wiki:hao-d2-eqe`、`wiki:hao-d2-q1000`、`wiki:hao-d2-lt80`）。
* **铂配合物磷光敏化 OLED**（13 wt% `PtON-TBBI` 敏化剂 / 1 wt% 终端发射体 `ν-DABNA-M-B-Mes`；EL 谱在 1,000 cd/m² 测量）：
  * **光谱与滚降**：EL 峰保持深蓝 **467 nm**，FWHM 仅微增至 **17 nm**；最大 EQE 为 **25.6%**，@1,000 cd/m² 为 **23.7%**（显著高于无敏化器件的 18.2%），@10,000 cd/m² 仍维持 **20.2%**（`wiki:hao-d3-peak`、`wiki:hao-d3-width`、`wiki:hao-d3-eqe`、`wiki:hao-d3-q1000`、`wiki:hao-d3-measured-q10000`）。
  * **LT80 实测 vs 加速外推的严格区分**：
    1. **直接实测值**：在 **$L_0 = 1,000\text{ cd/m}^2$** 的高初始亮度下，敏化器件实测 **$\text{LT80} = 16\text{ h}$**（`wiki:hao-d3-measured-lt80`，method=`明确实测`）——即在 10 倍高初始亮度下，实测寿命数值仍略超无敏化器件在 100 cd/m² 下的 15 h。
    2. **亮度加速外推值**：作者采用加速指数 **$n = 1.8$**（按 $L_0^{1.8} \cdot \text{LT80} = \text{const}$），将 1,000 cd/m² 实测的 16 h 外推至 **$L_0 = 100\text{ cd/m}^2$**，得到 **$\text{LT80} = 1,010\text{ h}$**（`wiki:hao-d3-projected-lt80`，method=`外推或折算`），较无敏化直接器件同亮度下的 15 h 提升了约 67 倍。
  * （注：母体 `ν-DABNA-M` 在相同 `PtON-TBBI` 敏化架构下的对照数据，以及该后期双硼化步骤的具体反应条件与产率：**当前通道未记载该项**。）

---

### 三、后期无催化剂区域选择性酰化的反常条件与杂原子电子门槛

#### 1. 当前通道已记载的 DABNA 后期区域选择性酰化与硼氧对比研究
* **DABNA 后期酰化与深蓝器件性能（`matsumuro-2026-acylation`；`obn-obo-acylation-packing-blue`）**：
  * Yuta Matsumuro 等（2026）对 `p-tBu-DABNA` 骨架实施后期区域选择性酰化，随后由酰化中间体构建羰基稠环深蓝发射体 `p-tBu-DABNA-CO-TBP`（`matsumuro-2026-acylation` [^1]）。
  * **SOC 增强**：计算显示 `p-tBu-DABNA`、`p-tBu-DABNA-CO` 与 `p-tBu-DABNA-CO-TBP` 的 $S_1\text{–}T_1$ 自旋轨道耦合矩阵元（SOC）依次为 **0.046 cm⁻¹**、**0.367 cm⁻¹** 与 **0.434 cm⁻¹**（放大近十倍）（`matsumuro-2026-acylation` [^1]；`obn-obo-acylation-packing-blue` [^1]）。
  * **光物理与超荧光器件**：1 wt% `p-tBu-DABNA-CO-TBP` 掺杂于 `PhCzBCz` 薄膜中的 PL 为 **454 nm / 22 nm**；在 `PPF` 主体搭配 `m4TCzPhBN` 敏化剂的超荧光 OLED 中，测得 EL 峰 **451 nm**、FWHM **29 nm**、最大 EQE **27.9%**，100 cd/m² 时 EQE **19.6%**，1,000 cd/m² 时 EQE **11.6%**（`matsumuro-2026-acylation` [^3]；`wiki:matsumuro-acylated-peak`、`wiki:matsumuro-acylated-width`、`wiki:matsumuro-acylated-max`、`wiki:matsumuro-acylated-100`、`wiki:matsumuro-acylated-1000`）。
* **氮桥替换氧桥对光谱与电荷转移的对比背景（`obn-obo-acylation-packing-blue`）**：
  * 当前通道的专题页聚焦于氧桥（O–B–O / O–B–N）与氮桥核心在光物理与堆积中的差异：例如将完全相同的螺环吖啶（SAC）给体接在 BO 核与 BN 核上，室温甲苯同为 478 nm 发射时，`BO-SAC` 的 FWHM 为 **53 nm**（$\Delta E_{\text{ST}} = 0.58\text{ eV}$，$k_{\text{RISC}} = 0.18 \times 10^7\text{ s}^{-1}$），而 `BN-SAC` 仅 **20 nm**（$\Delta E_{\text{ST}} = 0.08\text{ eV}$，$k_{\text{RISC}} = 1.96 \times 10^7\text{ s}^{-1}$）（`obn-obo-acylation-packing-blue` [^5]）；不对称 `ODBN` 在甲苯中为 429 / 26 nm，而在 10 wt% `DBFDPO` 直接器件中红移展宽至 446 / 54 nm（EQE 24.15%）（`obn-obo-acylation-packing-blue` [^2][^7]）。

#### 2. 当前通道未记载的反应条件与理论电子根源边界
经全面检索全部 1,369 篇 Wiki 词条及 `desk8.sqlite3` 全表（含 `page`、`chunk`、`record`、`edge`），下列后期无催化剂酰化的底层合成条件、杂原子替换反应数据及量化分析参数在当前 Wiki 通道中均未展开收录：
1. **最优反应对酰化试剂种类、光照环境及路易斯酸催化剂的反常要求（包括加入传统路易斯酸催化剂或暴露于室内光下分别带来的具体后果）**：**当前通道未记载该项**（检索“无催化 / catalyst-free”“路易斯酸 / Lewis acid”“室内光 / ambient light”均无对应 `matsumuro-2026-acylation` 合成反应机理记载）。
2. **将母核中的氮桥原子逐个替换为氧原子时，后期酰化反应的温度与分离产率断崖式变化数值**：**当前通道未记载该项**（Wiki 仅记载氧桥 vs 氮桥在 `OBN`/`NBN`/`ODBN`/`BO-SAC` 等体系中的光物理、$\Delta E_{\text{ST}}$ 及器件效率，未收录其酰化反应的温度–产率对比数据）。
3. **前线轨道特征与亲核位点 Fukui 函数根源**：**当前通道未记载该项**（全库检索 `Fukui` 返回为空）。

---

### 核查出处索引（Arm B）
* **Wiki 词条（`<WIKI_ROOT>/page/*.md`）**：`keshri-2025-accz`（[^1][^3]）、`lee-2026-bn-gyr-one-pot`（[^2][^3][^4][^5][^6][^7]）、`fan-2026-23cic-borylation`（[^1][^2][^3][^5][^6]）、`fan-2026-spirofluorene-32b-23c`（[^1][^2][^3][^5][^6]）、`hao-2025-late-borylation`（[^1][^3]）、`matsumuro-2026-acylation`（[^1][^3]）、`regioselective-borylation`（[^1][^2]）、`divergent-synthesis`（[^1][^2][^3]）、`late-stage-borylation`（[^1][^2]）、`chiral-perturbation`（[^3][^4]）、`obn-obo-acylation-packing-blue`（[^1][^2][^5][^7][^9]）、`risc-evidence`、`oled-stability`。
* **结构化检索台记录（`desk8.sqlite3` `record_id`）**：`wiki:accz-2wt-peak` / `-width` / `-max` / `-eqe100` / `-eqe1000`；`xlsx:实验性质:26719`；`wiki:next2-tbu-tol-pl` / `-plwidth` / `-n2-plqy` / `-n2-fit-risc` / `-vac-el` / `-top-el`；`wiki:next2-ad-tol-pl` / `-n2-fit-risc` / `-p-vac-el` / `-m-vac-el`；`wiki:hao-d1-peak` / `-width` / `-eqe` / `-q1000` / `-lt80`；`wiki:hao-d2-peak` / `-width` / `-eqe` / `-q1000` / `-lt80`；`wiki:hao-d3-peak` / `-width` / `-eqe` / `-q1000` / `-measured-q10000` / `-measured-lt80` / `-projected-lt80`；`wiki:matsumuro-acylated-peak` / `-width` / `-max` / `-100` / `-1000`。