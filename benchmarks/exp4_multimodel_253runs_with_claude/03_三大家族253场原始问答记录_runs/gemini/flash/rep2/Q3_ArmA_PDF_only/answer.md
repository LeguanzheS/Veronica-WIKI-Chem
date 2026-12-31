基于对当前通道（Arm A：原始 PDF 文献库）的逐篇检索与正文/表格核查，以下从三个层面系统解答含硼多重共振（MR-TADF）骨架的亲电硼化、位阻/扩环调控与后期无催化剂芳酰化问题，并在每处结论后附可核查出处（`file_id` + PDF 电子页码/图表号）。

---

### 一、 同一前体的反应条件分流与非经典断键硼化

#### 1. 大环芳胺前体（`ACCz`）通过三卤化硼与温度切换翻转“腔内/外围”区域选择性及非经典 $\text{C–C}$ 断键机理
以咔唑基功能化氮杂杯[3]芳烃（azacalix[3]arene）大环前体 **`ACCz`** 为同一平台，通过更换硼试剂种类与调节温度可实现区域选择性的彻底翻转（出处：`file_id = dd36c32bf73f3d868fc8`，Keshri, Nomura, Yasuda, *Adv. Optical Mater.* 2025, 13, 2501193）：
* **条件 A（$\text{BBr}_3$ + 220 °C）$\rightarrow$ 腔内 $\text{C–H}$ 硼化（`in-B-ACCz`）**：将 `ACCz` 与过量 $\text{BBr}_3$（约 30 equiv）在邻二氯苯（1,2-dichlorobenzene）中于耐压管内加热至 **220 °C**，随后用 Hünig 碱（$i\text{-Pr}_2\text{NEt}$）处理，通过连续三次串联硼-Friedel–Crafts 反应将大环空腔内部的三个 $\text{C–H}$ 键转化为三个 $\text{C–B}$ 键，构筑平面化硼中心 4,8,12-三氮杂三角烯（4,8,12-triazatriangulene）核心，以 **17%** 分离产率得到腔内硼化产物 **`in-B-ACCz`**。若将 $\text{BBr}_3$ 反应温度降至 **160 °C**，因空间拥挤的大环空腔对亲电试剂反应活性较低，腔内硼化完全不发生，无法得到 `in-B-ACCz`（`dd36c32bf73f3d868fc8`, 第 2 页, Figure 1b）。
* **条件 B（$\text{BI}_3$ + 160 °C）$\rightarrow$ 外围硼化（`ex-B-ACCz`）与非经典 $\text{C–C}$ 断键成键机理**：改用强亲电试剂 **$\text{BI}_3$（2 equiv）在 160 °C** 下反应，区域选择性彻底翻转，以 **29%** 分离产率得到外围硼化产物 **`ex-B-ACCz`**（同时仅伴随约 **1%** 的 `in-B-ACCz`）（`dd36c32bf73f3d868fc8`, 第 2 页）。
  * **非经典 $\text{C–C}$ 断键成键机理**：外围亲电硼化第一步生成的含 $-\text{BI}_2$ 活性中间体具有足够高的亲电性，促使其在分子内进攻相邻均三甲苯基（mesityl, Mes）的邻位碳原子，发生**伴随邻位去甲基化（ortho-demethylation）的分子内硼化**，即作者提出的**“非经典亲电 $\text{C–Me}$ 硼-Friedel–Crafts 路由（non-classical electrophilic C–Me bora-Friedel–Crafts route）”**，通过断裂芳环–甲基 $\text{C–C}$ 键并形成 $\text{C–B}$ 键完成外围六元环闭合（`dd36c32bf73f3d868fc8`, 第 2 页, Figure 2a）。
  * **构象与前线轨道根源**：DFT 构象分析显示 `ACCz` 存在能量仅差 $1.24\text{ kJ mol}^{-1}$、翻转能垒仅 $7.75\text{ kJ mol}^{-1}$ 的两个热平衡构象——全局极小构象 **Conformer B**（HOMO 电子云集中于空腔内部氨基邻位，有利腔内硼化）与局部极小构象 **Conformer A**（HOMO 电子云最大化分布于大环外围咔唑基邻位，有利外围硼化）（`dd36c32bf73f3d868fc8`, 第 3 页, Figure 2a）。

#### 2. 内外硼化位置异构体在波长（nm）vs 能量（eV）半峰宽与 $k_{\mathrm{RISC}}$ 上的显著反差
在脱氧甲苯溶液（$10^{-5}\text{ M}$）中实测的光物理数据对比如下（`dd36c32bf73f3d868fc8`, 第 4–5 页, Table 1）：
| 化合物 | $\lambda_{\mathrm{abs}}$ [nm] | $\lambda_{\mathrm{PL}}$ [nm] | FWHM（波长 / 能量） | $\Phi_{\mathrm{PL}}$ / $\Phi_{\mathrm{p}}$ / $\Phi_{\mathrm{d}}$ [%] | $\tau_{\mathrm{p}}$ [ns] / $\tau_{\mathrm{d}}$ [$\mu$s] | $\Delta E_{\mathrm{ST}}$ [eV] | $k_{\mathrm{RISC}}$ [$\text{s}^{-1}$] |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`in-B-ACCz`** | 380 | 394（紫光） | **20 nm / 0.16 eV** | 37 / 35 / 2 | 3.5 / 37 | 0.17 | **$2.0 \times 10^3$**（$0.02 \times 10^5$） |
| **`ex-B-ACCz`** | 410, 440 | 463（蓝光） | **30 nm / 0.17 eV** | 97 / 32 / 65 | 3.5 / 22 | 0.13 | **$1.4 \times 10^5$** |

* **光谱半峰宽（nm vs eV）的反差**：按波长单位（nm）比较，`ex-B-ACCz`（30 nm）看似比 `in-B-ACCz`（20 nm）展宽了 50%；但换算至能量单位（eV）后，两者的半峰宽几乎完全相当（**0.17 eV vs 0.16 eV**），表明波长标度的加宽主要源于蓝光区较紫光区更长的峰值波长换算效应（$\Delta \lambda \propto \lambda^2 \Delta E$），而非外围硼化导致电子–振动耦合本质劣化（`dd36c32bf73f3d868fc8`, 第 4–5 页, Table 1）。
* **$k_{\mathrm{RISC}}$ 倍数反差**：`ex-B-ACCz` 的扭曲 azacalix[3]arene 骨架提升了自旋–轨道耦合（SOC）矩阵元并略微压缩了 $\Delta E_{\mathrm{ST}}$（0.13 vs 0.17 eV），使其 **$k_{\mathrm{RISC}}$（$1.4 \times 10^5\text{ s}^{-1}$）达到 `in-B-ACCz`（$0.02 \times 10^5\text{ s}^{-1}$）的 70 倍**（超过一个数量级），从而将延迟荧光量子产率 $\Phi_{\mathrm{d}}$ 从 2% 跃升至 65%（总 $\Phi_{\mathrm{PL}}$ 从 37% 提升至 97%）（`dd36c32bf73f3d868fc8`, 第 4–5 页, Table 1）。

#### 3. 含溴稠环吲哚咔唑前体（`IDCz-Br`）一锅法硼化的温度分流效应
以 5,11-二氢吲哚并[3,2-b]咔唑基含溴前体 **`IDCz-Br`** 为单一平台，经一锅顺序锂化–过量 $\text{BBr}_3$ 硼化–关环反应，可同时分流得到单硼绿光发射体 **`BN-G`** 与两个双硼区域异构体 **`BN-Y`**（黄光）、**`BN-R`**（红光）（出处：`file_id = 4c78f84718fa722ceaae`，Lee, Yang, Yasuda, *Angew. Chem. Int. Ed.* 2026, 65, e6875427）：
* **温度对单硼/双硼分流产率的调控**：当一锅反应温度从 **165 °C 降至 135 °C** 时，单硼产物 **`BN-G`** 的分离产率由 **15% 提高至 27%**；相反，双硼区域异构体 **`BN-Y`** 与 **`BN-R`** 的分离产率分别从 **10% 和 6% 下降至 8% 和 1%**（`4c78f84718fa722ceaae`, 第 2 页）。DFT（M06-2X/def2-TZVP//def2-SVP, 438 K）表明，外围三苯胺位点先完成两次选择性硼化后，后期在 IDCz 核心处通过能量相近的中间体 `Int-8` 与 `Int-9` 发生动力学/热力学分叉，从而一锅产出 `BN-Y` 与 `BN-R`（`4c78f84718fa722ceaae`, 第 2、4 页, Figure 2）。
* **补充光物理参考（甲苯溶液 $10^{-5}\text{ M}$，nm vs meV）**：`BN-G`（$\lambda_{\mathrm{PL}}=516\text{ nm}$，FWHM = 20 nm / 92 meV，$k_{\mathrm{RISC}}=3.3\times 10^3\text{ s}^{-1}$）、`BN-Y`（538 nm，19 nm / 81 meV，$1.7\times 10^4\text{ s}^{-1}$）、`BN-R`（594 nm，22 nm / 76 meV，$5.2\times 10^3\text{ s}^{-1}$）（`4c78f84718fa722ceaae`, 第 6 页, Table 1）。注：该文献中仅考察了 $\text{BBr}_3$ 体系下的温度分流，未报道更换 $\text{BI}_3$ 或 $\text{BCl}_3$ 导致的产物翻转数据（`4c78f84718fa722ceaae`, 第 2 页）。

---

### 二、 空间位阻引导的多位点关环与后期双硼化扩环的效率–寿命权衡

#### 1. 桥连双硼骨架（`23cIC`）内/外向（endo/exo）异构关环中的位阻调控与手性 [7]螺烯构筑
以具有多反应位点的吲哚并[2,3-c]咔唑（`23cIC`）桥联双硼骨架，在一锅串联锂–卤交换（9 equiv $t\text{-BuLi}$ 或 $n\text{-BuLi}$）后于 $-30\text{ }^\circ\text{C}$ 加入 12 equiv $\text{BBr}_3$、80 °C 反应 3 h，再于 0 °C 加入 18 equiv DIPEA 并于 135 °C 反应 12 h，在第二次分子内关环时面临 `exo`（硼分处中心苯环与侧苯环，不对称）与 `endo`（两个硼均连于中心苯环，呈 $C_2$ 对称）的竞争（出处：`file_id = 4ca9935a1e6c23d6d1cd` ChemRxiv 2025 与正式发表版 `file_id = ba9d98ee37f5102df12d` *Angew. Chem. Int. Ed.* 2026, 65, e8856021）：
* **中小位阻或单一外围位阻取代基 $\rightarrow$ `exo` 异构主导（绿光窄带）**：
  * `23cIC` 中心苯环具有更高的负电荷密度（ESP 与双描述符验证），首先在中心苯环形成第一组 N-B-N 核心；随后进行第二次关环时，当咔唑端基为 $R_1 = \text{tert-butyl}$（`Tbu-exo`）、$R_1 = \text{1-adamantyl}, R_2 = \text{H}$（`Ad-exo`）或 $R_1 = \text{tert-butyl}, R_2 = 3,5\text{-di-}t\text{-BuPh}$（`Tbu-tph-exo`）时，产物均专一或主要为绿光 `exo` 构型（**分离产率 52%–73%**；甲苯中 $\lambda_{\mathrm{PL}} = 524\text{–}528\text{ nm}$，FWHM $\approx 20\text{ nm}$）（`4ca9935a1e6c23d6d1cd`, 第 2、7、10–13 页）。其中 `Tbu-exo` 与 `Ad-exo` 兼具热力学与动力学优势；而 `Tbu-tph-exo` 虽因对位 `3,5-di-tBuPh`（$R_2$）旋转靠近侧苯环产生略高的动力学排斥，但因 `exo` 产物的单点能显著低于 `endo`，反应仍受热力学主导而主要生成 `Tbu-tph-exo`（`4ca9935a1e6c23d6d1cd`, 第 12–13 页）。
* **双大位阻协同翻转关环方向 $\rightarrow$ `endo` 主导与手性硼氮 [7]螺烯**：
  * 当同时将 $R_1$ 替换为更大位阻的 **1-金刚烷基（adamantan-1-yl）** 并保留对位 **$R_2 = 3,5\text{-di-tert-butylphenyl}$** 时，反应中间体旋转靠近外侧苯环会触发 1-金刚烷基与 3,5-二叔丁基苯基之间的剧烈空间位阻排斥，使关环方向发生动力学翻转，从而以 **46%** 分离产率主产黄光 **`Ad-tph-endo`**（仅伴随 **11%** 的 `Ad-tph-exo`）（`4ca9935a1e6c23d6d1cd`, 第 6–7、13 页）。
  * **螺旋手性调控**：超大位阻迫使 $C_2$ 对称的 `Ad-tph-endo` 形成高度扭曲的**手性硼–氮 [7]螺烯（chiral boron–nitrogen [7]helicene）结构，螺旋扭转角高达 42.1°**（准平面的 `Tbu-exo` 仅呈 29.6°/21.8° 小扭转），经手性 HPLC 成功拆分为 `(P)-` 与 `(M)-Ad-tph-endo`（纯度 99.8%/99.7%，$ee = 99.6\% / 99.3\%$；甲苯中 $\lambda_{\mathrm{PL}} = 566\text{ nm}$，FWHM = 25 nm），用于制备圆偏振电致发光器件（`4ca9935a1e6c23d6d1cd`, 第 8 页；`ba9d98ee37f5102df12d`, 第 1、3 页）。

#### 2. 既有二硼母核（`ν-DABNA-M`）后期直接双硼化扩环的位阻/导向调控及直接 OLED vs 铂配合物 PSF OLED 的 LT80 截然对比
针对经典二硼母核的深蓝移与超窄带扩环，Hao 等报道了位阻保护与可移除导向基协同的后期直接双硼化策略（出处：`file_id = 6ceae849e72a482c79ae`，Hao 等, *Nat. Commun.* 2025, 16, 8867）：
* **外围位阻取代基与氯导向基调控精准扩环**：
  * 在前体 3 上引入 **甲基（Me）与均三甲苯基（Mes）作为外围位阻保护基**以屏蔽非目标反应位点，并引入 **氯（Cl）原子作为可移除的对位导向基**；经化学计量 $\text{BI}_3$ 氯导向一锅双硼化得到 `ν-DABNA-M-Cl`（产率 40%）后，以 $\text{NiCl}_2(\text{dppe})/\text{NaBH}_4$ 还原脱氯再生 $\text{C–H}$ 键，以 **90%** 产率得母核 **`ν-DABNA-M`**（`6ceae849e72a482c79ae`, 第 4 页, Fig. 3）。
  * 随后对 **`ν-DABNA-M`** 实施**后期直接双硼化**（$\text{BI}_3$ 亲电硼化，再以 $\text{Mes-MgBr}$ 淬灭），在位阻限定的 HOMO 位点精准引入两个额外的 `B-Mes` 基团，以 **48%** 产率构筑全共振 $\pi$-扩环产物 **`ν-DABNA-M-B-Mes`**（`6ceae849e72a482c79ae`, 第 4 页）。
  * **光物理与取向优化（1 wt% PMMA 薄膜）**：相比母核 `ν-DABNA-M`（$\lambda_{\mathrm{PL}} = 473\text{ nm}$，FWHM = 17 nm，$\Phi_{\mathrm{PL}} = 92\%$，$\Delta E_{\mathrm{ST}} = 117\text{ meV}$，$k_{\mathrm{F}} = 1.64\times 10^8\text{ s}^{-1}$，$k_{\mathrm{RISC}} = 1.22\times 10^5\text{ s}^{-1}$），扩环后的 `ν-DABNA-M-B-Mes` 实现明显深蓝移（**$\lambda_{\mathrm{PL}} = 463\text{ nm}$**），FWHM 进一步收窄至 **16 nm**，$\Phi_{\mathrm{PL}} = 93\%$，$\Delta E_{\mathrm{ST}}$ 降至 **109 meV**，$k_{\mathrm{F}}$ 增至 **$2.57\times 10^8\text{ s}^{-1}$**，$k_{\mathrm{RISC}}$ 提速至 **$2.05\times 10^5\text{ s}^{-1}$**；在 `mCBP:DOBNA-Tol` 共蒸镀膜中水平偶极取向 $\Theta_{\mathrm{h}}$ 由 **80.4% 提升至 86.7%**（`6ceae849e72a482c79ae`, 第 5–6 页, Table 1）。
* **效率–寿命权衡：无敏化直接 OLED vs 铂配合物磷光敏化 OLED（PSF）中的 LT80 截然对比**（`6ceae849e72a482c79ae`, 第 6–7 页, Table 2）：

| 器件类型（代号） | 发光层核心组成 | $\lambda_{\mathrm{EL}}$ / FWHM | CIE (x, y) | $\text{EQE}_{\max}$ / $@1000\text{ cd m}^{-2}$ | **实测 LT80（口径与初始亮度）** | **外推 LT80（口径与系数）** |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **无敏化直接 TADF（`TADF-D1`）** | 1 wt% `ν-DABNA-M` in `mCBP:DOBNA-Tol` | 477 nm / 16 nm | (0.10, 0.16) | 33.0% / 16.5% | **67 h**（**直接实测 $@100\text{ cd m}^{-2}$**） | — |
| **无敏化直接 TADF（`TADF-D2`）** | 1 wt% `ν-DABNA-M-B-Mes` in `mCBP:DOBNA-Tol` | 467 nm / 16 nm | (0.12, 0.09) | 32.0% / 18.2% | **15 h**（**直接实测 $@100\text{ cd m}^{-2}$**） | — |
| **铂配合物敏化 PSF（`PSF-D3`）** | 13 wt% **`PtON-TBBI`** + 1 wt% `ν-DABNA-M-B-Mes` | 467 nm / 17 nm（96 meV） | (0.12, 0.12) | 25.6% / 23.7%（$@10000$ 仍 20.2%） | **16 h**（**高亮度直接实测 $@1000\text{ cd m}^{-2}$**） | **1010 h**（外推至 **$100\text{ cd m}^{-2}$**，$n=1.8$） |

  * **无敏化直接 OLED 中的寿命劣势**：后期双硼化虽保持 32.0% 高 $\text{EQE}_{\max}$、实现 CIE $y = 0.09$ 深蓝纯度并改善了 $1000\text{ cd m}^{-2}$ 滚降（18.2% vs 16.5%），但因蓝移后光子能量升高（$467\text{ nm} / 2.65\text{ eV}$ vs $477\text{ nm} / 2.60\text{ eV}$），在无敏化直接器件中加速了激子诱导降解，致使 **$100\text{ cd m}^{-2}$ 实测 LT80 从母核的 67 h 骤降至 15 h**（`6ceae849e72a482c79ae`, 第 6–7 页, Table 2）。
  * **铂配合物磷光敏化 OLED（PSF）中的寿命跃升**：引入 13 wt% 铂配合物磷光敏化剂 **`PtON-TBBI`** 后，凭借快速能量转移（得益于 `ν-DABNA-M-B-Mes` 高消光系数 $\log\varepsilon = 5.46$）与更低 HOMO 能级抑制空穴俘获，开启电压降至 **2.5 V**，效率滚降大幅缓解，在 **$1000\text{ cd m}^{-2}$ 下直接实测 LT80 达 16 h**；按文献经验加速公式 $\text{LT80}@100\text{ cd m}^{-2} = \text{LT80}@1000\text{ cd m}^{-2} \times (1000/100)^n$（采用假设加速因子 **$n = 1.8$**），外推换算得到 **$100\text{ cd m}^{-2}$ 下 $\text{LT80} = 1010\text{ h}$**，较无敏化直接器件实测的 15 h 提升逾 67 倍（`6ceae849e72a482c79ae`, 第 6–7 页, Table 2）。

---

### 三、 后期无催化剂区域选择性酰化的反常条件与杂原子电子门槛

以 `p-tBu-DABNA-NH` 为代表性含硼氮多重共振母核进行后期直接 $\text{C–C}$ 芳酰化构建羰基稠环深蓝发光体时，其反常反应条件与杂原子电子门槛由 Hatakeyama 课题组系统阐明（出处：`file_id = a62220da31f1be513569`，Matsumuro 等, *Angew. Chem. Int. Ed.* 2026, 65, e2809640）：

#### 1. 最优无催化剂芳酰化的反常条件及偏离后果
以 `p-tBu-DABNA-NH` 与苯甲酰氯（120 °C, 18 h, 无催化剂）为基准（`a62220da31f1be513569`, 第 2–3 页, Figure 2 & Figure 4）：
* **酰化试剂种类的严格限定**：必须使用高亲电性的**酰氯（acid chlorides，如苯甲酰氯，99% 产率）**；若更换为**苯甲酸（benzoic acid）、苯甲酸甲酯（methyl benzoate ester）或苯甲酸酐（benzoic anhydride）**，在相同最优条件下（避光、120 °C）**完全不能生成目标 $\text{C–C}$ 酰化产物（0%）**（`a62220da31f1be513569`, 第 2 页）。DFT（B3LYP-D3BJ/6-31+G(d), SMD = *o*-xylene）计算证实，苯甲酰氯通过芳正离子型过渡态（arenium ion-type TS，成键距离 1.593 Å）的活化自由能 $\Delta G^\ddagger$ 仅为 **$21.6\text{ kcal mol}^{-1}$**（低于竞争性 N-酰化路径的 $25.3\text{ kcal mol}^{-1}$），而苯甲酸与苯甲酸酯的 $\Delta G^\ddagger$ 分别高达 **$65.0\text{ kcal mol}^{-1}$** 与 **$64.2\text{ kcal mol}^{-1}$**（`a62220da31f1be513569`, 第 3 页, Figure 4a–b）。
* **光照环境的反常要求（避光优于室内光）**：在**室内荧光灯（ambient fluorescent light）**下进行反应，目标产物产率降至 **87%**（伴随 **11%** 原料回收）；而在**严格避光（dark conditions）**下，产率可稳定提升至 **99%**。作者推断室内光诱导的 MR 底物光激发会促进电子转移过程，从而引发竞争性副反应消耗底物（`a62220da31f1be513569`, 第 2 页）。
* **路易斯酸催化剂（$\text{AlCl}_3$）的负效应**：该反应无需任何路易斯酸催化剂即可高区域选择性完成；若**额外加入传统路易斯酸 $\text{AlCl}_3$** 以期活化苯甲酰氯，反应虽可在**室温**下发生，但**仅得中等产率，并伴随多种副产物生成**，且**增加 $\text{AlCl}_3$ 用量仍无法改善反应效率**（`a62220da31f1be513569`, 第 3 页；注：Table S5 所在 Supporting Information 未收录于本 PDF 正文，具体副产物比例与百分比数字当前通道未记载该项）。

#### 2. 氮桥原子逐个替换为氧原子的断崖式衰减及前线轨道与 Fukui 函数根源
* **反应温度与分离产率的断崖式变化**（`a62220da31f1be513569`, 第 2–3 页, Figure 3）：
  1. **全氮桥母核（`p-tBu-DABNA-NH`）**：**120 °C** 下 18 h 即可达到 **99%** 产率（若去除对位 $t\text{-Bu}$ 给电子基，则需升温至 **150 °C** 方可进行反应）。
  2. **1 个氮桥替换为氧原子（单氧代 DABNA 衍生物）**：反应活性断崖式下降，即使将反应温度大幅提高至 **200 °C**，分离产率也**骤降至 12%**。
  3. **2 个氮桥全部替换为氧原子（`DOBNA`）**：即使在 **200 °C** 下也**完全不发生反应（无产物生成，0%）**。
  *(注：Figure 3 与 Figure 4c 的示意图为嵌入 PDF 页面的位图图像，图像内部标注的单点精确 HOMO 能级数字及原子级凝聚 Fukui 函数具体数值在 PDF 文本层中未提取为字符，故当前通道未记载这些图内精确数值。)*
* **前线轨道与亲核位点（Fukui 函数）根源**：
  * **前线轨道（HOMO）根源**：随着给电子能力较强的氮桥原子被电负性更强的氧原子逐个取代，MR 骨架的 **HOMO 能级逐渐下降**，直接削弱了芳环体系的电子云密度与亲核性，从而造成反应门槛急剧攀升及产率断崖式归零（`a62220da31f1be513569`, 第 3 页）。
  * **亲核位点（凝聚 Fukui 函数）根源**：B3LYP/def2-SVP 水平下计算的凝聚 Fukui 函数（isovalue = 0.005）揭示了 `DABNA-NH` 颠覆传统芳胺化学选择性的本质——在普通二芳胺（如二苯胺、咔唑、吩噁嗪）中，亲核性最强位点位于**氮原子**，因此与苯甲酰氯在低温下即专一发生 N-酰化生成酰胺、不生成 $\text{C–C}$ 产物；而在 `DABNA-NH` 中，MR 型电子构型使前线轨道高度定域于交替碳位点上，致使**中心苯环上相对于 $\text{N–H}$ 处于邻位（ortho）的两个碳原子具有比 $\text{N–H}$ 氮原子更高的亲核性**，结合空间位阻效应，促使酰氯高选择性地在该碳位点发生 $\text{C–C}$ 芳酰化而非 N-酰化（`a62220da31f1be513569`, 第 3–4 页, Figure 4c）。（后续经分子内 Pd 催化交叉偶联关环及 Suzuki 偶联可得深蓝羰基稠环发光体 `p-tBu-DABNA-CO-TBP`，在 1 wt% `PhCzBCz` 膜中 $\lambda_{\mathrm{PL}}=454\text{ nm}$、FWHM = 22 nm、$\Phi_{\mathrm{PL}}=91.7\%$，超敏化器件 `m4TCzPhBN` 中 $\lambda_{\mathrm{EL}}=451\text{ nm}$、FWHM = 29 nm、CIE (0.144, 0.083)、$\text{EQE}_{\max}=27.9\%$，`a62220da31f1be513569`, 第 5–7 页, Figure 8）。