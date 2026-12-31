含硼多重共振（MR-TADF）骨架的构建与后期官能团化高度依赖于动力学/热力学分流、空间位阻诱导以及多重共振特有的前线轨道定域化效应。结合相关 Wiki 知识页与原始文献原页核查，现从以下三个层面系统阐述：

---

### 1. 同一前体的反应条件分流与非经典断键硼化

#### 1.1 大环芳胺前体（氮杂杯[3]芳烃 ACCz）：三卤化硼试剂与温度翻转“腔内/外围”区域选择性及非经典 C–C 断键机理
* **出处核查**：Wiki `keshri-2025-accz`（`[^1][^2][^3]`）、`regioselective-borylation`（`[^1]`）；原始 PDF `keshri-2025-accz.pdf#page=2–4`（Fig. 1–2、Table 1）。
* **同一前体与条件分流**：以咔唑基官能化的氮杂杯[3]芳烃 **`ACCz`**（三步 Pd 催化 C–N 偶联制得，总产率约 30%）为共用大环芳胺前体，通过更换三卤化硼试剂种类及调节反应温度，可实现“腔内”与“外围”硼化的彻底翻转（`keshri-2025-accz.pdf#page=2`）：
  1. **腔内碳–氢硼化（`in-B-ACCz`）**：采用过量 **$\text{BBr}_3$（约 30 equiv.）** 于 1,2-二氯苯中在密闭耐压瓶内 **$220^\circ\text{C}$** 高温反应，随后以 Hünig 碱（$i\text{-Pr}_2\text{NEt}$）后处理，通过串联 bora-Friedel–Crafts 反应将大环空腔内三个 $\text{C–H}$ 键转化为三个 $\text{C–B}$ 键，形成近平面硼中心 4,8,12-三氮杂三角烯骨架，分离产率 **17%**。若使用 $\text{BBr}_3$ 在较温和的 **$160^\circ\text{C}$** 下反应，由于空间拥挤的大环空腔对亲电试剂反应活性较低，腔内硼化完全不发生，无法得到 `in-B-ACCz`。
  2. **外围硼化（`ex-B-ACCz`）**：换用更强亲电性的 **$\text{BI}_3$（2 equiv.）** 于 **$160^\circ\text{C}$** 下反应，区域选择性彻底翻转至大环外围，以 **29%** 分离产率得到外围单硼化产物 `ex-B-ACCz`，仅伴随极微量腔内产物 `in-B-ACCz`（**约 1%** 产率）。
* **非经典碳–碳断键成键机理与构象/前线轨道协同**：
  * **C–Me 断键成键过程**：在 $\text{BI}_3$ 体系中，初始步于外围咔唑邻位生成的含 $-\text{BI}_2$ 中间体具有极高亲电性，促使其在分子内直接进攻相邻均三甲苯基（Mes）的邻位甲基，发生**邻位脱甲基（*ortho*-demethylation）**——即经历一种**非经典亲电 $\text{C–Me}$ 断键 bora-Friedel–Crafts 路径（C–C 键断裂伴随 C–B 键形成）**实现外围关环（`keshri-2025-accz.pdf#page=2`）。
  * **动态构象调控前线轨道**：构象分析表明 `ACCz` 基态存在构象体 A（局部极小）与 B（全局极小），二者能量差仅 $1.24\text{ kJ mol}^{-1}$、翻转能垒仅 $7.75\text{ kJ mol}^{-1}$，在反应温度下处于热平衡；构象体 B 的 HOMO 电子密度富集于大环内腔氨基邻位（有利腔内硼化），而构象体 A 的 HOMO 最大程度定域于外围咔唑基团邻位，从而协同强亲电试剂 $\text{BI}_3$ 促进外围硼化（`keshri-2025-accz.pdf#page=3`，Fig. 2a）。
* **内外硼化位置异构体的光谱半峰宽（nm vs eV）与 $k_\text{RISC}$ 倍数反差**（测量口径：脱氧甲苯溶液 $10^{-5}\text{ M}$，`keshri-2025-accz.pdf#page=4`，Table 1）：
  * **`in-B-ACCz`**（紫蓝光）：$\lambda_\text{PL} = 394\text{ nm}$，**$\text{FWHM} = 20\text{ nm} / 0.16\text{ eV}$**，$\Phi_\text{PL} = 37\%$（$\Phi_p = 35\%, \Phi_d = 2\%$），$\tau_p = 3.5\text{ ns}$，$\tau_d = 37\text{ }\mu\text{s}$，$\Delta E_\text{ST} = 0.17\text{ eV}$，**$k_\text{RISC} = 0.02 \times 10^5\text{ s}^{-1}$（$2.0 \times 10^3\text{ s}^{-1}$）**。
  * **`ex-B-ACCz`**（蓝光）：$\lambda_\text{PL} = 463\text{ nm}$，**$\text{FWHM} = 30\text{ nm} / 0.17\text{ eV}$**，$\Phi_\text{PL} = 97\%$（$\Phi_p = 32\%, \Phi_d = 65\%$），$\tau_p = 3.5\text{ ns}$，$\tau_d = 22\text{ }\mu\text{s}$，$\Delta E_\text{ST} = 0.13\text{ eV}$，**$k_\text{RISC} = 1.4 \times 10^5\text{ s}^{-1}$**。
  * **核心反差**：
    1. **半峰宽的波长与能量单位反差**：按波长计，`ex-B-ACCz` 的 FWHM（30 nm）比 `in-B-ACCz`（20 nm）宽了 50%（+10 nm）；但换算为能量单位后两者几乎完全相当（**0.17 eV vs 0.16 eV**，仅差 0.01 eV），系发射峰从 394 nm 红移至 463 nm 后 $\Delta E \propto \Delta\lambda/\lambda^2$ 导致的尺度效应，二者均保持优异的短程电荷转移窄带特性。
    2. **$k_\text{RISC}$ 倍数反差**：由于 `ex-B-ACCz` 扭曲的氮杂杯[3]芳烃大环构象为电子跃迁贡献了更大的自旋–轨道耦合（SOC）矩阵元，且具备更小的 $\Delta E_\text{ST}$（0.13 eV vs 0.17 eV），其 $k_\text{RISC}$ 达到 **`in-B-ACCz` 的 70 倍**（$1.4 \times 10^5\text{ s}^{-1}$ vs $0.02 \times 10^5\text{ s}^{-1}$）。

#### 1.2 含溴稠环吲哚咔唑前体（`IDCz-Br`）：一锅温度调控单硼/双硼分流产率
* **出处核查**：Wiki `lee-2026-bn-gyr-one-pot`（`[^1]–[^5]`）、`late-stage-borylation`（`[^2]`）；原始 PDF `lee-2026-bn-gyr-one-pot.pdf#page=2, 4, 6`（Fig. 1–2、Table 1）。
* **反应分流与温度调控**：含溴 5,11-二氢吲哚并[3,2-*b*]咔唑前体 **`IDCz-Br`** 经一锅锂–卤交换、过量 $\text{BBr}_3$ 硼化及分子内关环，并行分流生成单硼产物 **`BN-G`**（绿光，单晶代表扭转角 $21.4^\circ$）及一对双硼位置异构体 **`BN-Y`**（黄光，代表扭转角 $18.8^\circ$）和 **`BN-R`**（红光，含一对方向相反的 $(P)/(M)$ 螺旋单元，扭转角 $\pm 15.2^\circ$）（注：具体试剂精确投料当量原文归入 Supporting Information，当前授权通道未记载该项）。温度对单硼/双硼分流产率具有显著调控作用（`lee-2026-bn-gyr-one-pot.pdf#page=2`）：
  * 在 **$165^\circ\text{C}$**（438 K）下，**`BN-G` / `BN-Y` / `BN-R`** 的分离产率分别为 **15% / 10% / 6%**；
  * 当温度降至 **$135^\circ\text{C}$** 时，单硼产物 **`BN-G`** 产率升高至 **27%**，而双硼产物 **`BN-Y`** 与 **`BN-R`** 的产率则下降至 **8% 与 1%**。
* **分流路径与光谱特性**：DFT（`M06-2X/def2-SVP(SMD=toluene)//def2-TZVP(SMD=toluene)`，438 K，`lee-2026-bn-gyr-one-pot.pdf#page=2, 4`）表明锂化硼化生成二硼中间体 `Int-1` 后，先优先在外侧三苯胺侧翼发生两次分子内 $\text{C–B}$ 成键，直至后期在中心 `IDCz` 核关环时才在能量相近的 `Int-8` 与 `Int-9` 处发生路径分叉，分别形成 `BN-Y` 与 `BN-R`。在脱氧甲苯（$10^{-5}\text{ M}$）中，三者光物理数据（`lee-2026-bn-gyr-one-pot.pdf#page=6`，Table 1）为：`BN-G`（516 nm，**20 nm / 92 meV**，$k_\text{RISC} = 3.3 \times 10^3\text{ s}^{-1}$）、`BN-Y`（538 nm，**19 nm / 81 meV**，$k_\text{RISC} = 1.7 \times 10^4\text{ s}^{-1}$）、`BN-R`（594 nm，**22 nm / 76 meV**，$k_\text{RISC} = 5.2 \times 10^3\text{ s}^{-1}$）；同样体现出从绿光到红光波长半峰宽微增（20→22 nm）而能量半峰宽反而收窄（92→76 meV）的规律。

---

### 2. 空间位阻引导的多位点关环与后期双硼化扩环的效率–寿命权衡

#### 2.1 桥连双硼骨架的内/外向异构关环：外围位阻调控关环方向、螺旋手性与骨架延伸
* **出处核查**：Wiki `fan-2026-23cic-borylation`（`[^1]–[^6]`）、`regioselective-borylation`（`[^2]`）、`fan-2026-spirofluorene-32b-23c`（`[^1]`）；原始 PDF `fan-2026-23cic-borylation.pdf#page=2–3, 5`（Fig. 1–2）、同一研究预印本 `fan-2026-23cic-borylation-version-0499.pdf#page=6–7` 及 `fan-2026-spirofluorene-32b-23c.pdf#page=2`。
* **一锅串联硼化条件**：以多反应位点的吲哚并[2,3-*c*]咔唑（`23cIC`）桥连双硼母核，在无水二甲苯中经 9 equiv $t\text{-BuLi}$（X=Cl）或 $n\text{-BuLi}$（X=Br）锂化（$-20^\circ\text{C} \to 75^\circ\text{C}$，1 h），冷却至 $-30^\circ\text{C}$ 快速加入 12 equiv $\text{BBr}_3$ 低温搅拌 15 min 控制区域选择性，再加热至 $80^\circ\text{C}$ 反应 3 h（`fan-2026-23cic-borylation-version-0499.pdf#page=6`）。
* **外围位阻对关环方向（exo vs endo）与螺旋手性的调控**（`fan-2026-23cic-borylation.pdf#page=2–3`；`0499` 预印本 `#page=7`）：
  1. **较小位阻导向外向（exo）关环**：第一步亲电取代因中心苯环负电荷密度最高而优先发生在 `23cIC` 中心苯环。当外围引入相对较小的取代基（如叔丁基构筑 **`Tbu-exo`**；预印本中还包括 `Tbu-tph-exo`、`Ad-exo`，总产率 52%–73%）时，第二步硼化通过旋转向侧苯环关环以最小化空间位阻，在热力学和动力学上均占优势，排他性生成非对称（$C_1$）的 **exo** 异构体（一个硼原子连于 `23cIC` 中心苯环，另一个连于侧苯环），呈窄带绿光发射（`Tbu-exo` 稀甲苯中 $\lambda_\text{PL} = 524\text{ nm}$，$\text{FWHM} = 20\text{ nm}$，通氮 $\Phi_\text{PL} = 95\%$，$\tau_d = 116\text{ }\mu\text{s}$，$k_\text{RISC} = 1.50 \times 10^4\text{ s}^{-1}$）。
  2. **超大位阻逆转动力学能垒导向内向（endo）关环与螺旋手性锁定**：当同时引入超大位阻组合（$R_1 = \text{1-金刚烷基}$ adamantan-1-yl，$R_2 = \text{3,5-二叔丁基苯基}$）时，位阻排斥剧增使 **`Ad-tph-endo`** 成为动力学主产物（预印本中伴随次要产物 `Ad-tph-exo`）。`Ad-tph-endo` 两个硼位点均键合于 `23cIC` 中心苯环的邻位，构筑出 $C_2$ 对称的**手性硼氮 [7]螺烯（[7]helicene）骨架**，单晶测定其螺旋扭转角达 **$42.1^\circ$**。外围大位阻有效抑制了螺旋构型外消旋翻转，经手性 HPLC 成功拆分为 $(P)$ 与 $(M)$ 对映体（ee 值分别为 99.6% 和 99.3%），在甲苯（$10^{-5}\text{ M}$）中发射黄光（$\lambda_\text{PL} = 566\text{ nm}$，$\text{FWHM} = 25\text{ nm}$，$|g_\text{lum}| \approx 3.60 \times 10^{-3}$），在 PO-01 磷光敏化 OLED 中实现 30.8%/29.8% 的 $\text{EQE}_\text{max}$ 及 $|g_\text{EL}| = 1.0 \times 10^{-3}/0.9 \times 10^{-3}$ 的圆偏振电致发光（`fan-2026-23cic-borylation.pdf#page=3, 6`）。
* **空间刚性取代基协同骨架延伸与抗聚集**：在同团队另一工作（`fan-2026-spirofluorene-32b-23c.pdf#page=2`；Wiki `fan-2026-spirofluorene-32b-23c`）中，将刚性三维螺芴（spirofluorene）单元嵌入吲哚咔唑双硼桥连体系（`32b-exo`、`23c-endo`、`32b-endo`），既拓展了平面共轭以维持超窄谱宽（甲苯中 17/19/19 nm）与高水平偶极取向（88.6%/89.0%/85.4%），又依靠螺芴空间位阻抑制平面堆积，使 DMIC-TRZ 薄膜掺杂浓度从 1 wt% 升至 6 wt% 时光谱展宽仅 $\le 3\text{ nm}$。

#### 2.2 既有二硼母核的后期直接双硼化扩环：深蓝移超窄带及直接 vs 铂敏化 OLED 的 LT80 权衡
* **出处核查**：Wiki `hao-2025-late-borylation`（`[^1][^2][^3]`）、`late-stage-borylation`（`[^1]`）；原始 PDF `hao-2025-late-borylation.pdf#page=4–7`（Fig. 3, 5, 6、Table 1–2）。
* **后期直接双硼化扩环工艺与光物理跃升**：
  * **合成路径**（`hao-2025-late-borylation.pdf#page=4`，Fig. 3）：先以氯原子作可移除定位导向基，经 $\text{BI}_3$ 氯导向一锅双硼化得到 `ν-DABNA-M-Cl`（产率 40%），经 $\text{NiCl}_2(\text{dppe})/\text{NaBH}_4$ 脱氯得二硼母核 **`ν-DABNA-M`**（产率 90%）；随后在既有二硼母核上实施**后期直接双硼化**：以 $\text{BI}_3$ 直接在 HOMO 分布位点进行亲电硼化并以 $\text{Mes-MgBr}$ 淬灭，以 **48%** 产率精准接入两个均三甲苯基硼单元，获得完全共振共轭延伸的 **`ν-DABNA-M-B-Mes`**。
  * **蓝移与激发态动力学优化**（1 wt% PMMA 膜，Table 1，`hao-2025-late-borylation.pdf#page=5`）：相比母体 `ν-DABNA-M`，扩环产物 `ν-DABNA-M-B-Mes` 由于新增硼原子精准落位 HOMO 位点而拉宽能隙，实现显著蓝移（$\lambda_\text{max}$ 从 **473 nm** 移至 **463 nm**）、半峰宽收窄（**17 nm → 16 nm**，对应能量口径 **94 meV → 109 meV**）、$\Delta E_\text{ST}$ 缩小（**117 meV → 109 meV**）、辐射速率 $k_F$ 提升（$1.64 \times 10^8 \to 2.57 \times 10^8\text{ s}^{-1}$）、$k_\text{RISC}$ 提升（$1.22 \times 10^5 \to 2.05 \times 10^5\text{ s}^{-1}$），共蒸镀膜（mCBP:DOBNA-Tol）中水平偶极取向 $\Theta_h$ 也从 **80.4%** 提高至 **86.7%**（`#page=6`）。
* **无敏化直接 OLED vs 铂配合物磷光敏化 OLED 的效率–寿命（LT80）权衡**（`hao-2025-late-borylation.pdf#page=6–7`，Table 2）：

| 器件类型（1 wt% 终端发射体） | 发射体与敏化剂 | $\lambda_\text{EL}$ / FWHM @1,000 cd/m² | CIE $(x,y)$ | $\text{EQE}_\text{max}$ / @1,000 cd/m² | LT80 实测口径与数值 | LT80 外推口径与数值 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TADF-D1（无敏化直接）** | `ν-DABNA-M` | 477 nm / 16 nm | (0.10, 0.16) | 33.0% / 16.5% | **直接实测 @100 cd/m²：67 h** | — |
| **TADF-D2（无敏化直接）** | `ν-DABNA-M-B-Mes` | 467 nm / 16 nm | (0.12, 0.09) | 32.0% / 18.2% | **直接实测 @100 cd/m²：15 h** | — |
| **PSF-D3（Pt 磷光敏化）** | `ν-DABNA-M-B-Mes` + 13 wt% `PtON-TBBI` | 467 nm / 17 nm（96 meV） | (0.12, 0.12) | 25.6% / 23.7%（@10,000 cd/m² 仍为 20.2%） | **直接实测 @1,000 cd/m²：16 h** | **外推 @100 cd/m²：1,010 h**（加速因子 $n=1.8$） |

  * **截然相反的寿命影响与机理边界**：
    1. **直接发光器件中寿命锐减（67 h → 15 h，同为 $100\text{ cd m}^{-2}$ 直接实测）**：尽管 `ν-DABNA-M-B-Mes` 改善了薄膜水平取向并降低了高亮度滚降，使其在无敏化直接器件（TADF-D2）中实现了逼近 NTSC 纯蓝标准（$y=0.08$）的深蓝窄带发射（467 nm，CIE $y=0.09$，FWHM = 16 nm），但其直接实测 $\text{LT80}@100\text{ cd m}^{-2}$ 从母体 `ν-DABNA-M` 的 **67 h** 大幅跌落至 **15 h**。作者归因于深蓝移带来的更高激发态光子能量（**467 nm / 2.65 eV vs 477 nm / 2.60 eV**）在直接电致激发下加速了器件降解。
    2. **铂配合物磷光敏化器件（PSF-D3）中实现高保效率与寿命量级跃升**：引入 13 wt% **`PtON-TBBI`** 铂配合物敏化剂后，器件开启电压从 3.4 V 降至 2.5 V，在 $1,000\text{ cd m}^{-2}$ 下 EQE 保持 **23.7%**（滚降仅 7%）、$10,000\text{ cd m}^{-2}$ 下仍达 **20.2%**（滚降 21%）。在寿命表现上，**PSF-D3 在 $1,000\text{ cd m}^{-2}$ 高初始亮度下的直接实测 LT80 为 16 h**（已高于直接器件在低 10 倍亮度 $100\text{ cd m}^{-2}$ 下的实测值 15 h）；论文据此采用基于 `ν-DABNA` 类 PSF 文献经验的加速指数 **$n = 1.8$**，按 $\text{LT80}@100\text{ cd m}^{-2} = 16\text{ h} \times (1000/100)^{1.8}$ 外推至 $100\text{ cd m}^{-2}$，得到 **1,010 h** 的折算寿命（须严格区分：16 h 为 $1,000\text{ cd m}^{-2}$ 实测终点，1,010 h 为 $n=1.8$ 亮度加速外推结果）。寿命大增源于 `PtON-TBBI` 的高效能量转移、`ν-DABNA-M-B-Mes` 较低的 HOMO 能级抑制了发射体上的空穴俘获，以及双硼化增强的化学键解离能（BDE）。

---

### 3. 后期无催化剂区域选择性酰化的反常条件与杂原子电子门槛

* **出处核查**：Wiki `matsumuro-2026-acylation`（`[^1]–[^3]`）、`obn-obo-acylation-packing-blue`（`[^9]`）；原始 PDF `matsumuro-2026-acylation.pdf#page=2–5, 7`（Fig. 2–8）。

#### 3.1 最优反应对酰化试剂、光照环境及路易斯酸催化剂的反常要求
以去除了侧芳基的 DABNA 仲胺底物 **`p-tBu-DABNA-NH`** 为模型进行后期直接芳酰化（最优条件：**苯甲酰氯、$120^\circ\text{C}$、18 h、暗处、无任何催化剂**，直接以 **99%** 产率在中心苯环氨基邻位完成 $\text{C–C}$ 键形成，随后经 Pd 催化分子内偶联构建深蓝发射体 `p-tBu-DABNA-CO` [$448\text{ nm}/20\text{ nm}$] 及 `p-tBu-DABNA-CO-TBP` [$454\text{ nm}/22\text{ nm}$]，后者在 m4TCzPhBN 敏化 PPF 器件中实现 451 nm / 29 nm 深蓝光与 27.9% 的 $\text{EQE}_\text{max}$，`matsumuro-2026-acylation.pdf#page=2, 4–5, 7`）：
1. **酰化试剂种类的严苛门槛**：仅高亲电性的**酰氯**（如苯甲酰氯及芳基/杂芳基/环己基酰氯）能够高效反应；当换用常规的**苯甲酸（benzoic acid）、苯甲酸甲酯（methyl benzoate ester）或苯甲酸酐（benzoic anhydride）**时，在相同最优条件下（暗处，$120^\circ\text{C}$）**完全不能生成目标 $\text{C–C}$ 酰化产物**。DFT 计算（`B3LYP-D3BJ/6-31+G(d)`，SMD = *o*-xylene，`#page=3`）显示苯甲酰氯经芳正离子型过渡态的活化自由能仅 **$\Delta G^\ddagger = 21.6\text{ kcal mol}^{-1}$**，而苯甲酸与苯甲酸酯的能垒分别高达 **$65.0\text{ kcal mol}^{-1}$** 和 **$64.2\text{ kcal mol}^{-1}$**。
2. **光照环境的反常要求（避光 vs 室内光）**：反应必须在**严格避光（dark conditions）**下进行（产率 **99%**）。若暴露于**室内荧光灯光照（ambient fluorescent light）**下，相同反应（$120^\circ\text{C}$，18 h）产率可重复性地下降至 **87%**，并伴随 **11% 的原料回收**。作者推测 MR 发光母核在室内光激发下可能诱发电子转移过程，从而促进竞争性副反应（`matsumuro-2026-acylation.pdf#page=2`）。
3. **路易斯酸催化剂的反常效应（无需且有害）**：与经典 Friedel–Crafts 酰化必须依赖路易斯酸活化酰氯截然不同，该反应**无需任何路易斯酸催化剂**。当反常加入传统路易斯酸催化剂 **$\text{AlCl}_3$** 时，虽然反应可在**室温**下启动，但**仅获中等产率并伴随多种副产物生成**，且继续增加 $\text{AlCl}_3$ 用量仍无法提升反应效率（`matsumuro-2026-acylation.pdf#page=3`）。

#### 3.2 氮桥原子逐个替换为氧原子的温度–产率断崖式变化
通过系统比较全氮与氧原子替换的 DABNA 骨架衍生物，反应活性随氧原子引入呈现断崖式下跌（`matsumuro-2026-acylation.pdf#page=3`，Fig. 3）：
* **全氮母核（含叔丁基 `p-tBu-DABNA-NH`）**：**$120^\circ\text{C}$** 下即可获得 **99%** 产率；若去除叔丁基（无 *tert*-butyl 取代的 `DABNA-NH`），给电子能力下降，需升温至 **$150^\circ\text{C}$** 才能顺利反应（注：正文未单独列出无 *tert*-butyl 底物在 $150^\circ\text{C}$ 下的具体数字产率，当前通道未记载该项具体数值）。
* **替换 1 个氮桥原子为氧原子（单氧代 N/O-杂化底物）**：反应活性骤降，即使将温度大幅升至 **$200^\circ\text{C}$**，分离产率也**断崖式跌落至仅 12%**。
* **替换 2 个氮桥原子为氧原子（全氧桥 `DOBNA`）**：反应活性彻底归零，即使在 **$200^\circ\text{C}$** 高温下也**完全不发生反应（无目标产物生成）**。

#### 3.3 前线轨道（FMO）与亲核位点（Fukui 函数）根源
* **HOMO 能级降低导致的亲核门槛**：氧原子的电负性强于氮原子且给电子共振能力显著弱于氮原子，随着氮桥被逐个替换为氧原子，芳香体系的 **HOMO 能级不断下降**，大幅削弱了母核的整体亲核性，从而导致无催化剂条件下对酰氯的亲核进攻能垒急剧升高、反应活性断崖式衰减（`matsumuro-2026-acylation.pdf#page=3`）。
* **多重共振定域化反转凝聚 Fukui 函数亲核中心（C–C 酰化胜过 N–酰化）**（`B3LYP/def2-SVP`，isovalue = 0.005，`matsumuro-2026-acylation.pdf#page=3–4`，Fig. 4c）：
  * 在**常规二芳胺类化合物**（如苯胺、二苯胺、咔唑、吩噁嗪）中，凝聚 Fukui 函数显示**氮原子本身是亲核性最强的位点**，因此与苯甲酰氯在较低温度下即排他性地生成 $\text{N–}$酰化酰胺产物，完全不发生 $\text{C–C}$ 键成键。
  * 相反，在 **`DABNA-NH`** 中，由硼氮相反共振效应所塑造的**MR 型定域前线轨道电子结构**，使**中心苯环上位于氮原子邻位的两个碳原子的亲核性反常高于 $\text{N–H}$ 氮原子本身**（凝聚 Fukui 函数最大亲核位点定域于该邻位碳）。结合氮原子周围的空间位阻效应，使得 $\text{C–C}$ 芳酰化过渡态的活化自由能垒（**$\Delta G^\ddagger = 21.6\text{ kcal mol}^{-1}$**）显著低于竞争性 $\text{N–}$酰化路径（**$\Delta G^\ddagger = 25.3\text{ kcal mol}^{-1}$**），从而在无催化剂条件下高选择性地完成碳–碳芳酰化。