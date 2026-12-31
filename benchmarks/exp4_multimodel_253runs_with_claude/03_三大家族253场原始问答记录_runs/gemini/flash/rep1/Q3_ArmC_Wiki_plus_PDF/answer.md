以下结合 Wiki 知识网络与原始 PDF 原页/原表回查结果，按研究问题的三个层面分小节系统作答，并严格标注化合物代号、精确实验/计算数值与单位、测试口径边界及可核查出处（Wiki `slug` + PDF 文件名与 `#page=N` 页码/表号）。

---

### 一、 同一前体的反应条件分流与非经典断键硼化

#### 1. 含溴稠环吲哚咔唑前体（`IDCz-Br`）的温度调控单硼/双硼分流
以 `5,11-二氢吲哚并[3,2-b]咔唑`（IDCz）为母核的共用前体 **IDCz-Br**，在一锅顺序锂化–亲电硼化（过量 $\mathrm{BBr_3}$）–关环反应中，可同时分流生成单硼产物 **BN-G** 与两个双硼位置异构体 **BN-Y**、**BN-R**（Wiki `lee-2026-bn-gyr-one-pot`；`lee-2026-bn-gyr-one-pot.pdf#page=2`, Fig. 1a）：
- **反应温度对单硼/双硼分流产率的调控**：
  - **165 °C**：分离产率依次为 **BN-G 15%**、**BN-Y 10%**、**BN-R 6%**；
  - **135 °C**：分离产率变为 **BN-G 27%**、**BN-Y 8%**、**BN-R 1%**。
  - **规律与机理**：降低温度显著提高了单硼产物 `BN-G` 的比例（15% → 27%），同时大幅抑制双硼产物尤其是 `BN-R` 的形成（6% → 1%）。DFT 计算表明，卤素–锂交换生成的双锂化中间体与过量 $\mathrm{BBr_3}$ 反应形成 `Int-1`/`Int-1'` 后，首次分子内亲电 C–B 成键优先发生在外侧三苯胺位点（生成更稳定的 `Int-2`），随后对侧外侧三苯胺继续优先硼化，直至后期在中心 IDCz 核上发生路径分叉，生成能量接近的中间体 `Int-8` 与 `Int-9`，从而分流得到 `BN-Y` 与 `BN-R`（`lee-2026-bn-gyr-one-pot.pdf#page=2`）。三者在脱氧甲苯（$10^{-5}\text{ M}$）中分别呈现绿色（`BN-G`: $\lambda_{\mathrm{PL}}=516\text{ nm}$，FWHM = 20 nm / 92 meV，$k_{\mathrm{RISC}}=3.3\times 10^3\text{ s}^{-1}$）、黄色（`BN-Y`: $\lambda_{\mathrm{PL}}=538\text{ nm}$，FWHM = 19 nm / 81 meV，$k_{\mathrm{RISC}}=1.7\times 10^4\text{ s}^{-1}$）与红色（`BN-R`: $\lambda_{\mathrm{PL}}=594\text{ nm}$，FWHM = 22 nm / 76 meV，$k_{\mathrm{RISC}}=5.2\times 10^3\text{ s}^{-1}$）窄带发射（`lee-2026-bn-gyr-one-pot.pdf#page=6`, Table 1）。（注：该文献中 `IDCz-Br` 体系仅报道了 $\mathrm{BBr_3}$ 下的温度分流，未报道更换其他三卤化硼试剂的对照。）

#### 2. 大环芳胺前体（`ACCz`）的三卤化硼试剂/温度切换与区域选择性彻底翻转
在咔唑基修饰的氮杂杯[3]芳烃大环芳胺前体 **ACCz** 中，更换三卤化硼试剂种类（$\mathrm{BBr_3}$ vs $\mathrm{BI_3}$）与调节温度可实现“腔内 C–H 硼化”与“外围硼化”区域选择性的彻底翻转（Wiki `keshri-2025-accz`；`keshri-2025-accz.pdf#page=2, 6`, Fig. 1b & 2a）：
- **腔内 C–H 硼化路径（生成 `in-B-ACCz`）**：
  - **反应条件**：`ACCz`（1.03 mmol）在耐压封管中与过量 **$\mathrm{BBr_3}$**（30 mmol，约 **30 equiv**）于 **1,2-二氯苯**中 **220 °C 搅拌 24 h**，随后于 0 °C 缓慢加入 Hünig 碱（$i\text{-Pr}_2\text{NEt}$，5 mL）并在 130 °C 搅拌 15 h，通过连续三重串联硼–傅克反应将大环空腔内部的三个 C–H 键转化为三个 C–B 键，选择性得到硼居中心的 4,8,12-三氮杂三角烯内硼化产物 **in-B-ACCz**，分离产率为 **17%**（`keshri-2025-accz.pdf#page=2, 6`）。
  - **温度边界**：若在较低温度（如 **160 °C**）下使用 $\mathrm{BBr_3}$ 处理 `ACCz`，因大环空腔位阻拥挤导致反应活性较低，腔内硼化不发生，**未获得 `in-B-ACCz`**（`keshri-2025-accz.pdf#page=2`）。
- **外围硼化路径（选择性翻转为 `ex-B-ACCz`）**：
  - **反应条件**：`ACCz`（4.87 mmol）在 Schlenk 管中与 **$\mathrm{BI_3}$**（9.74 mmol，**2 equiv**）于 **1,2,4-三氯苯**中 **160 °C 搅拌 24 h**，随后 0 °C 加入 $i\text{-Pr}_2\text{NEt}$（10 mL）并在室温搅拌 4 h，区域选择性彻底翻转为外围硼化，以 **29% 分离产率**得到 **ex-B-ACCz**，仅伴随微量的腔内异构体 `in-B-ACCz`（**$\approx 1\%$ 产率**）（`keshri-2025-accz.pdf#page=2, 6`）。
- **非经典碳–碳断键成键机理与构象轨道根源**：
  - **非经典 C–Me 断键成键机理**：外围成环经历了一步**非经典亲电 C–Me 断键硼–傅克反应（non-classical electrophilic C–Me bora-Friedel–Crafts / ortho-demethylation）**。第一步硼化首先在外围咔唑基邻位生成含 $-\mathrm{BI_2}$ 基团的中间体；由于 $-\mathrm{BI_2}$ 具有极高的亲电性，诱导分子内亲电硼化进攻相邻均三甲苯基（mesityl）的邻位甲基取代碳，伴随**碳–碳（C–Me）键断裂与邻位去甲基化（ortho-demethylation）**完成外围 B–C 关环（`keshri-2025-accz.pdf#page=2`）。
  - **构象–前线轨道调控**：构象分析显示，`ACCz` 存在局域极小构象 **conformer A** 与全局极小构象 **conformer B**（基态能量差仅 **1.24 kJ mol⁻¹**，A→B 翻转活化能仅 **7.75 kJ mol⁻¹**，反应温度下热平衡共存）。构象 **B** 的 HOMO 电子云集中于空腔内部氨基邻位，有利腔内硼化；而构象 **A** 的 HOMO 最大程度分布在外部咔唑基邻位，在强亲电 $\mathrm{BI_3}$ 作用下优先触发外围硼化路径（`keshri-2025-accz.pdf#page=3`, Fig. 2a）。

#### 3. 内外硼化异构体在波长（nm）与能量（eV）半峰宽及 $k_{\mathrm{RISC}}$ 上的显著反差
根据 `keshri-2025-accz.pdf#page=4` Table 1（统一口径：**脱氧甲苯溶液 $10^{-5}\text{ M}$，300 K**）：

| 化合物（位置异构体） | $\lambda_{\mathrm{abs}}$ [nm] | $\lambda_{\mathrm{PL}}$ [nm] | FWHM（**nm / eV**） | $\Phi_{\mathrm{PL}}$ / $\Phi_p$ / $\Phi_d$ [%] | $\tau_p$ [ns] / $\tau_d$ [μs] | $\Delta E_{\mathrm{ST}}$ [eV] | $k_{\mathrm{RISC}}$ [$10^5\text{ s}^{-1}$] |
|---|---|---|---|---|---|---|---|
| **in-B-ACCz**（内硼化） | 380 | 394（紫光） | **20 nm / 0.16 eV** | 37 / 35 / 2 | 3.5 / 37 | 0.17 | **0.02**（即 $2.0\times 10^3\text{ s}^{-1}$） |
| **ex-B-ACCz**（外硼化） | 410, 440 | 463（蓝光） | **30 nm / 0.17 eV** | 97 / 32 / 65 | 3.5 / 22 | 0.13 | **1.4**（即 $1.4\times 10^5\text{ s}^{-1}$） |

- **波长 vs 能量单位的 FWHM 反差**：在波长尺度下，外硼化产物 `ex-B-ACCz` 的 FWHM（**30 nm**）比内硼化 `in-B-ACCz`（**20 nm**）明显宽出 10 nm（相对展宽 50%）；但在能量尺度下，两者的 FWHM 几乎完全一致（**0.17 eV vs 0.16 eV**，仅差 0.01 eV）。这表明波长域的展宽主要来自发射峰从 394 nm 红移至 463 nm 引起的 $\Delta\lambda \propto \lambda^2 \Delta E$ 尺度换算效应，其短程电荷转移窄谱本质依然保持。
- **$k_{\mathrm{RISC}}$ 倍数反差**：`ex-B-ACCz` 的 $k_{\mathrm{RISC}}$（$1.4\times 10^5\text{ s}^{-1}$）是 `in-B-ACCz`（$0.02\times 10^5\text{ s}^{-1}$）的 **70 倍**（超过一个数量级），直接驱动延迟荧光量子产率 $\Phi_d$ 从 2% 跃升至 65%、总 $\Phi_{\mathrm{PL}}$ 从 37% 提升至 97%，并使其在 2 wt% `ex-B-ACCz`:mCBP 真空蒸镀直接 OLED 中实现 466 nm / 33 nm 蓝光发射与 **23.1%** 最大 EQE（Wiki `keshri-2025-accz`；`keshri-2025-accz.pdf#page=4, 5`）。

---

### 二、 空间位阻引导的多位点关环与后期双硼化扩环的效率–寿命权衡

#### 1. 外围位阻取代基对桥连双硼骨架关环方向、螺旋手性与骨架延伸的调控
1. **调控桥连双硼的内/外向（endo/exo）关环方向与螺旋手性**（Wiki `fan-2026-23cic-borylation`；`fan-2026-23cic-borylation.pdf#page=2, 3, 6`）：
   - 以`5-苯基-5,8-二氢吲哚并[2,3-c]咔唑`（**23cIC**）为桥连单元实施无水二甲苯中的一锅串联傅克硼化。单取代中间体的静电势（ESP）与双描述符表明，动力学上第一次亲电硼化优先发生在电荷负性最高的 23cIC 中心苯环上。
   - 第二次硼化关环方向受外围位阻取代基主导：
     - **较小位阻取代基（`Tbu-exo`）**：含叔丁基的外围片段向侧翼苯环旋转时空间位阻最小（两个硼分别位于中心苯环与一侧苯环上），在热力学和动力学上均占优，选择性生成非对称、无手性拆分的 **exo** 异构体 **Tbu-exo**（甲苯 $10^{-5}\text{ M}$ 中 $\lambda_{\mathrm{PL}}=524\text{ nm}$，FWHM = 20 nm，$\Phi_{\mathrm{PL}}=95\%$ [$\mathrm{N_2}$]，$k_{\mathrm{RISC}}=1.50\times 10^4\text{ s}^{-1}$；`fan-2026-23cic-borylation.pdf#page=3, 6`, Table 1）。
     - **大位阻取代基（`Ad-tph-endo`，$R_1=$ 1-金刚烷基，$R_2=$ 3,5-二叔丁基苯基）**：庞大的 1-金刚烷基（adamantan-1-yl）显著增大了向侧翼扭转构型的空间排斥，使两个硼均连在 23cIC 中心苯环上（互为邻位、$C_2$ 对称）的 **endo** 异构体 **Ad-tph-endo** 成为动力学优势主产物（`fan-2026-23cic-borylation.pdf#page=3`）。
     - **螺旋手性与构型锁定**：巨大金刚烷基位阻迫使 `Ad-tph-endo` 形成高度扭曲的硼氮 **[7]螺旋烯（[7]helicene）** 骨架，螺旋扭转角高达 **42.1°**，构型翻转吉布斯自由能垒高达 **90.0 kcal/mol**。手性 HPLC 分离得到的 $(P)$- 与 $(M)$-`Ad-tph-endo` 对映体（初始纯度 99.8%/99.7%，ee 值 99.6%/99.3%）在 **250 °C、$1.3\times 10^{-4}\text{ Pa}$ 真空蒸镀后**仍保持 > 99.5% 纯度及 99.3%/99.2% 的 ee 值，抗外消旋能力极强（甲苯 CPL $g_{\mathrm{lum}}=+3.60\times 10^{-3} / -3.61\times 10^{-3}$；在 DMIC-TRZ + 12 wt% PO-01 + 1 wt% 终端蒸镀器件中 $\lambda_{\mathrm{EL}}=568\text{ nm}$，FWHM = 33 nm [Table 2] / 32 nm [第2页正文]，最大 EQE 30.8%/29.8%，$|g_{\mathrm{EL}}|=1.0\times 10^{-3}/0.9\times 10^{-3}$）（`fan-2026-23cic-borylation.pdf#page=2, 3, 6, 7, 8`）。
2. **外围位阻保护与可移除导向基引导的后期直接双硼化扩环**（Wiki `hao-2025-late-borylation`；`hao-2025-late-borylation.pdf#page=3, 4, 5`）：
   - 对既有双硼母核实施后期扩环时，作者先在 ν-DABNA 外围引入**甲基（Me）与均三甲苯基（Mes）进行位阻保护**，并利用对位氯原子作**可移除导向基**（经化学计量 $\mathrm{BI_3}$ 定向一锅双硼化以 40% 收率得 `ν-DABNA-M-Cl`，再经 $\mathrm{NiCl_2(dppe)/NaBH_4}$ 以 90% 收率脱氯得到母核 **ν-DABNA-M**）。随后对 **ν-DABNA-M** 用 $\mathrm{BI_3}$ 进行**后期直接双硼化**并用 **Mes-MgBr** 淬灭，以 **48% 收率**在原本受阻的 HOMO 分布位点精准引入两个 `-B-Mes` 单元，实现全共振 $\pi$-共轭骨架延伸，合成四硼深蓝发射体 **ν-DABNA-M-B-Mes**（`hao-2025-late-borylation.pdf#page=3, 4`）。
   - **光谱蓝移与窄带动力学增益**（1 wt% PMMA 掺杂膜，Table 1，`hao-2025-late-borylation.pdf#page=5`）：相比母体 `ν-DABNA-M`，`ν-DABNA-M-B-Mes` 的发射峰从 **473 nm** 蓝移至 **463 nm**，FWHM 从 **17 nm** 收窄至 **16 nm**，通氮 PLQY 保持 **92% → 93%**；$\Delta E_{\mathrm{ST}}$（77 K 荧光/磷光峰差）从 **117 meV** 降至 **109 meV**；$k_F$ 从 $1.64\times 10^8\text{ s}^{-1}$ 增至 $2.57\times 10^8\text{ s}^{-1}$，$k_{\mathrm{RISC}}$ 从 $1.22\times 10^5\text{ s}^{-1}$ 提高至 **$2.05\times 10^5\text{ s}^{-1}$**；在 mCBP:DOBNA-Tol 共沉积膜中的水平偶极取向度 $\Theta_h$ 从 **80.4%** 提升至 **86.7%**（`hao-2025-late-borylation.pdf#page=6`）。

#### 2. 无敏化直接 OLED vs 铂配合物磷光敏化 OLED 中的工作寿命（LT80）截然对照
根据 `hao-2025-late-borylation.pdf#page=6, 7` Table 2（寿命终点统一为初始亮度的 80%，即 **LT80**）：

| 器件编号与类型 | 发光层（EML）配方 | $\lambda_{\mathrm{EL}}$ / FWHM (@1,000 cd/m²) | CIE (x, y) | $V_{\mathrm{on}}$ (@1 cd/m²) | EQE（最大 / @1,000 / @10,000 cd/m²） | **LT80 与测量/外推口径** |
|---|---|---|---|---|---|---|
| **TADF-D1**（无敏化直接） | 1 wt% `ν-DABNA-M` : mCBP : DOBNA-Tol | 477 nm / 16 nm | (0.10, 0.16) | 3.3 V | 33.0% / 16.5% / — | **67 h**（**直接实测**，$L_0 = 100\text{ cd/m}^2$） |
| **TADF-D2**（无敏化直接） | 1 wt% `ν-DABNA-M-B-Mes` : mCBP : DOBNA-Tol | 467 nm / 16 nm | (0.12, 0.09) | 3.4 V | 32.0% / 18.2% / — | **15 h**（**直接实测**，$L_0 = 100\text{ cd/m}^2$） |
| **PSF-D3**（Pt 磷光敏化） | **13 wt% PtON-TBBI** + 1 wt% `ν-DABNA-M-B-Mes` | 467 nm / 17 nm（96 meV） | (0.12, 0.12) | 2.5 V | 25.6% / 23.7% / 20.2% | **16 h**（**直接实测**，$L_0 = 1,000\text{ cd/m}^2$）<br>**1,010 h**（**亮度加速外推至 $100\text{ cd/m}^2$**，加速因子 $n=1.8$） |

- **截然不同的寿命影响与边界解析**：
  1. **无敏化直接 OLED 中寿命大幅恶化（67 h → 15 h @ 100 cd/m² 直接实测）**：尽管 `ν-DABNA-M-B-Mes` 的单分子热分解温度（$T_d$：455 °C vs 443 °C）和计算 C–N/C–B 键解离能（BDE）均高于母体，且 1,000 cd/m² 下的 EQE 滚降有所改善（18.2% vs 16.5%），但其在直接器件 `TADF-D2` 中的实测 LT80（15 h）却比母体 `TADF-D1`（67 h）缩短超过 4 倍。作者指出，深蓝移导致更高的单重态光子能量（**2.65 eV @ 467 nm vs 2.60 eV @ 477 nm**），在直接电激发长寿命三重态激子累积下加速了材料降解（`hao-2025-late-borylation.pdf#page=6, 7`）。
  2. **铂配合物磷光敏化 OLED（PSF-D3）中寿命实现数量级逆转**：改用 **13 wt% PtON-TBBI** 磷光敏化后，不仅在 1,000 cd/m² 下的滚降压低至 7%（EQE = 23.7%）、开启电压降至 2.5 V，而且在 **1,000 cd/m² 高初始亮度下的直接实测 LT80 即达到 16 h**（已超过无敏化器件在 100 cd/m² 下的实测值 15 h）；按文献经验加速公式 $\mathrm{LT80}@100 = \mathrm{LT80}@1,000 \times (1000/100)^n$（取加速因子 **$n = 1.8$**）外推至 $100\text{ cd/m}^2$ 时，折算寿命高达 **1,010 h**。该寿命飞跃源于 PtON-TBBI 的高效能量传递迅速消耗三重态激子，同时 `ν-DABNA-M-B-Mes` 更低的 HOMO 能级有效抑制了发光层上的空穴捕获（`hao-2025-late-borylation.pdf#page=7`）。

---

### 三、 后期无催化剂区域选择性酰化的反常条件与杂原子电子门槛

#### 1. 最优条件及对酰化试剂、光照环境与路易斯酸催化剂的反常要求
在对 `p-tBu-DABNA-NH` 等含硼氮多重共振母核实施后期直接芳酰化以构建羰基稠环深蓝发光体的研究中（Wiki `matsumuro-2026-acylation`、`obn-obo-acylation-packing-blue`；`matsumuro-2026-acylation.pdf#page=2, 3, 4`）：
- **最优反应条件**：以**高亲电性苯甲酰氯（benzoyl chloride）**为酰化试剂，在**完全无路易斯酸催化剂（catalyst-free）**且**避光（dark conditions）**的条件下于 **120 °C 反应 18 h**（溶剂如邻二甲苯等），专一发生 N 原子邻位的 **C–C 芳酰化**（不发生 N–酰化生成酰胺），产率高达 **99%**（无叔丁基母体 `DABNA-NH` 需升温至 **150 °C** 反应，`matsumuro-2026-acylation.pdf#page=2, 3`）。经邻卤代芳酰氯酰化及后续 Pd 催化分子内交叉偶联（如 $\mathrm{Pd_2(dba)_3}$ 10 mol% / Xantphos 20 mol%，81% 分离产率）关环并修饰后，所得 `p-tBu-DABNA-CO-TBP` 的 $S_1\text{–}T_1$ SOC 从母体 `p-tBu-DABNA` 的 **0.046 cm⁻¹** 放大近十倍至 **0.434 cm⁻¹**，在 PPF + m4TCzPhBN 超荧光器件中实现 **451 nm / 29 nm**、CIE (0.144, 0.083)、最大 EQE **27.9%**（@1,000 cd/m² 为 11.6%）的深蓝窄带发光（`matsumuro-2026-acylation.pdf#page=4, 6, 7`）。
- **三项反常条件及偏离后果**：
  1. **酰化试剂种类的刚性要求**：在相同最优条件（避光、120 °C）下，若改用**苯甲酸、苯甲酸甲酯或苯甲酸酐**，**完全不能生成目标 C–C 酰化产物（0% 生成）**（`matsumuro-2026-acylation.pdf#page=2`）。DFT 计算（B3LYP-D3BJ/6-31+G(d), SMD o-xylene）表明，苯甲酰氯经芳鎓离子型过渡态（成键 C–C 距离 1.593 Å）的活化自由能 $\Delta G^\ddagger = \mathbf{21.6\text{ kcal mol}^{-1}}$（低于竞争性 N–酰胺化的 **25.3 kcal mol⁻¹**），而苯甲酸与苯甲酸酯对应的 $\Delta G^\ddagger$ 分别高达 **65.0 kcal/mol** 和 **64.2 kcal mol⁻¹**（`matsumuro-2026-acylation.pdf#page=3`, Fig. 4a,b）。
  2. **暴露于室内荧光灯（ambient fluorescent light）下的后果**：在室内光照射下（120 °C, 18 h），目标产物收率从黑暗条件下的 **99% 下降至 87%**，并伴随 **11% 原料回收**。作者推测，MR 底物吸收室内光后发生光激发，可能诱发竞争性电子转移过程及副反应，因此必须避光操作（`matsumuro-2026-acylation.pdf#page=2`）。
  3. **加入传统路易斯酸催化剂（$\mathrm{AlCl_3}$）的后果**：虽然加入 $\mathrm{AlCl_3}$ 能使反应温度降至**室温**，但**仅能获得中等产率（moderate yields），同时伴随大量副产物生成（multiple byproducts）**，且增加 $\mathrm{AlCl_3}$ 当量也无法提高反应效率（`matsumuro-2026-acylation.pdf#page=2, 3`）。（注：正文提及详细筛选数据见支持信息 Table S2、S5，主文 PDF 未逐一列出 $\mathrm{AlCl_3}$ 组的具体百分比数值，当前授权通道未收录该项细分数值。）

#### 2. 氮桥原子逐个替换为氧原子后的反应温度与产率断崖式变化
在相同无催化剂苯甲酰氯酰化体系下，将 DABNA 母核中的氮（N）桥原子逐个替换为氧（O）原子，反应活性呈现断崖式下跌（`matsumuro-2026-acylation.pdf#page=3`, Fig. 3）：
- **双氮母核（`p-tBu-DABNA-NH` / `DABNA-NH`）**：`p-tBu-DABNA-NH` 在 **120 °C** 下产率高达 **99%**；去除叔丁基的 `DABNA-NH` 需升温至 **150 °C** 方可进行反应（注：主文 Fig. 3 为光栅图像，当前文本通道未直接提取出 `DABNA-NH` 与双氮对照在 Fig. 3 中的独立括号数字，仅正文明确给出 150 °C 温度条件）。
- **单氮单氧杂化核（1 个 N 被 O 替换）**：反应活性骤降，即使将温度大幅升至 **200 °C**，分离产率也**仅剩 12%**（`matsumuro-2026-acylation.pdf#page=3`）。
- **全氧桥核（`DOBNA`，2 个 N 均被 O 替换）**：即便加热至 **200 °C**，**完全不发生反应（no reaction / 0%）**（`matsumuro-2026-acylation.pdf#page=3`）。
- **普通芳胺对照**：而苯胺、二苯胺、咔唑、吩噁嗪等非 MR 芳胺在相同苯甲酰氯条件下于更低温度即**专一发生 N–酰化生成酰胺**，无任何 C–C 酰化产物（`matsumuro-2026-acylation.pdf#page=3`）。

#### 3. 前线轨道（FMO）与亲核位点（凝聚 Fukui 函数）根源
上述杂原子门槛与异常区域选择性源于多重共振骨架重塑的前线轨道分布与亲核位点反转（`matsumuro-2026-acylation.pdf#page=3, 4`, Fig. 4c）：
1. **前线轨道（HOMO 能级）门槛**：`DABNA-NH` 的多重共振电子结构将 HOMO 高度局域在 N 原子及其邻/对位碳上，使芳香体系保持足够高的亲核性以直接活化酰氯；当用吸电子能力更强/给电子共振显著更弱的**氧原子（O）逐个取代氮原子（N）**时，分子的 **HOMO 能级显著下降**，芳香环亲核性急剧减弱，导致活化门槛急剧升高，1 个 O 时需 200 °C 才勉强得 12%，2 个 O（`DOBNA`）时完全丧失反应活性（`matsumuro-2026-acylation.pdf#page=3`）。
2. **凝聚 Fukui 函数（condensed Fukui function, B3LYP/def2-SVP, isovalue = 0.005）揭示的亲核位点反转**：
   - 在传统二芳基胺（二苯胺、咔唑、吩噁嗪）中，凝聚 Fukui 函数表明**氮原子（N）自身是全分子亲核性最强的位点**，因而优先进攻酰氯发生 N–酰化；
   - 相反，在 **DABNA-NH** 中，多重共振效应使**中心苯环上相对于氮原子处于邻位（ortho）的两个碳原子**展现出**高于 N–H 氮原子的局域亲核性**（叠加 N 位点的空间位阻效应后，C–C 邻位酰化能垒 21.6 kcal/mol 显著低于 N–酰化的 25.3 kcal/mol），从而从电子结构根源上解释了无催化剂条件下专一且高效的区域选择性 C–C 芳酰化（`matsumuro-2026-acylation.pdf#page=3, 4`）。