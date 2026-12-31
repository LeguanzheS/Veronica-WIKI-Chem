# 含硼多重共振（MR-TADF）骨架亲电硼化与后期酰化的区域选择性、效率–寿命权衡及通道边界综述

> **数据通道与口径声明**：本回答严格基于授权的 Arm B 通道（MR-TADF Wiki 词条 `<WIKI_ROOT>/page/*.md`、`directory.json` 及研究检索台只读数据库 `desk8.sqlite3`），未读取任何原始 PDF。凡引用具体实验/计算数据，均标注 Wiki `slug`、脚注号或 `record_id`（`desk8.sqlite3` `link.pg` 仅反映检索台记载的源文页位元数据）。**对于当前 Wiki 通道及 `desk8.sqlite3` 中确无收录的底层合成试剂、反应温度、机理细节或量化参数，下文均明确标示为“当前通道未记载该项”，不作推测或补写。**

---

## 一、同一前体的反应条件分流与非经典断键硼化

### 1.1 含溴稠环吲哚咔唑前体 `IDCz-Br` 的一锅温度分流（`lee-2026-bn-gyr-one-pot`）

在共用前体分流硼化中，Lee、Yang 与 Yasuda（*Angew. Chem. Int. Ed.* 65, 2026, e6875427，DOI：`10.1002/anie.6875427`）以含溴稠环吲哚咔唑前体 **`IDCz-Br`** 为起点，经一锅锂化、硼化及关环反应，同时分流获得单硼产物 **`BN-G`** 以及两个双硼区域异构体 **`BN-Y`** 与 **`BN-R`**（注：此 `BN-R` 指 Lee 等 2026 年双硼分子，须与 Cai 等 2023 年溶液法纯红发射体 `cai-2023-bn-r` 消歧区分）[`lee-2026-bn-gyr-one-pot`[^2]；`divergent-synthesis`[^1]]。

* **温度对单硼/双硼产率分流的调控**：
  * **135 °C** 条件下：`BN-G` 分离产率为 **27%**，`BN-Y` 为 **8%**，`BN-R` 为 **1%**[`lee-2026-bn-gyr-one-pot`[^2]；`divergent-synthesis`[^1]]。
  * **165 °C** 条件下：`BN-G` 分离产率降至 **15%**（下降 12 个百分点），`BN-Y` 升至 **10%**（增加 2 个百分点），`BN-R` 升至 **6%**（增至 135 °C 时的 6 倍）[`lee-2026-bn-gyr-one-pot`[^2]；`divergent-synthesis`[^1]]。
* **路径与中间体口径边界**：化学计算用于解释“外侧先反应、中心 IDCz 后期分流形成两个双硼异构体”的可能路径，但 Wiki 概念页特别限定：共用起点只能说明合成来源，某一种单硼产物是否确为后续双硼反应的真实中间体，仍需专门的反应路径证据[`lee-2026-bn-gyr-one-pot`[^2]；`late-stage-borylation`[^2]]。
* **单晶几何与振动耦合**：单晶结构显示 **`BN-G`** 和 **`BN-Y`** 的代表二面角分别为 **21.4°** 和 **18.8°**，而 **`BN-R`** 具有一对方向相反的螺旋单元，代表二面角为 **±15.2°**。计算给出的总 Huang–Rhys 因子从 **`BN-G` 的 2.24** 依次降至 **`BN-Y` 的 1.57** 和 **`BN-R` 的 1.49**，作者据此将长波发射仍能维持窄带归因于高频振动耦合减弱[`lee-2026-bn-gyr-one-pot`[^2][^3][^4]]。
* **三卤化硼试剂种类对照**：关于 `IDCz-Br` 一锅法中是否更换三卤化硼试剂种类（如 `BCl3` / `BBr3` / `BI3`）及其各自产率对比，**当前通道未记载该项**。

#### 补充对照：前体 `2` 的 `BBr3` 控温逐级硼化（`yang-2026-bntph-borylation`）

在另一含吲哚咔唑共同母核体系（5,12-二氢吲哚[3,2-a]咔唑，经 Cu 催化 Ullmann 偶联和 Pd 催化 Buchwald–Hartwig 胺化制得共同前体 `2`）中，Yang 等（*Sci. China Chem.* 69, 2026, 4469–4476，DOI：`10.1007/s11426-025-3341-4`）采用 **`BBr3` 进行一锅硼化**，通过升高反应温度驱动硼化位点数逐级增加[`yang-2026-bntph-borylation` chunk #2]：
* **160 °C**：以 6 位单硼化的 **`1BNTPh`** 为主要生成物；
* **180 °C**：双硼化的 **`2BNTPh`** 比例升高；
* **200 °C**：以三硼化的 **`3BNTPh`** 为主要生成物。
* **口径限制**：Wiki 注明该原文正文未给出各温度下的具体产物分布百分比（`当前通道未记载该项`）；单晶（298 K 二氯甲烷/甲醇慢扩散）显示两处扭转角在 `1BNTPh`/`2BNTPh`/`3BNTPh` 中分别为 56.9°/24.9°、51.0°/20.3°、57.8°/3.5°（代表二聚体质心距为 3.3、3.3、2.2 Å），稀甲苯 PL 峰位分别为 460、461、470 nm[`yang-2026-bntph-borylation` chunk #1–#2]。

---

### 1.2 `BN-G` / `BN-Y` / `BN-R` 的双单位光谱带宽（nm vs meV/eV）与 `k_RISC` 差异

下表汇总 `lee-2026-bn-gyr-one-pot` 在三种介质（脱氧甲苯 10⁻⁵ M、Film A：1 wt% `mCBP` 膜、Film B：1 wt% `DMIC-Trz` 膜）中的光物理数据及直接器件结果。**注意单位与口径边界**：`k_RISC` 为 Table 1 原表模型估计值；Wiki 特别勘误指出，原文正文将 `k_RISC` 量级概括为 10⁴–10⁵ s⁻¹，但 Table 1 九行的实际数值范围为 **3.3 × 10³–2.0 × 10⁴ s⁻¹**[`lee-2026-bn-gyr-one-pot`[^5]]。此外，两套直接 OLED 的寿命起点亮度不同（`mCBP` 为 **200 cd/m²**，`DMIC-Trz` 为 **1,000 cd/m²**）且层序与开启电压（3.8–3.9 V 对 2.6 V）均不同，不可直接横向当作同一条件比较[`lee-2026-bn-gyr-one-pot`[^6][^7]]。

| 发射体（介质） | PL 峰 (nm) | PL FWHM (nm) | PL FWHM (meV / eV) | PLQY (%) | 延迟寿命 τ_d (μs) | k_RISC (10³ s⁻¹)［相对 BN-G 倍数］ | 关键 `record_id`（`desk8.sqlite3`） |
|---|---:|---:|---:|---:|---:|---:|---|
| **BN-G**（脱氧甲苯） | 516 | 20 | 92 / 0.092 | ≈100 | 463 | 3.3［1.00×］ | `wiki:lee-bngyr-g-tol-h/-M/-r` |
| **BN-G**（1 wt% mCBP） | 517 | 22 | 101 / 0.101 | 96 | 368 | 4.1（xlsx: 4.11）［1.00×］ | `wiki:lee-bngyr-g-a-h/-M/-r`、`xlsx:实验性质:28393` |
| **BN-G**（1 wt% DMIC-Trz） | 519 | 24 | 110 / 0.110 | 98 | 291 | 3.4（xlsx: 3.42）［1.00×］ | `wiki:lee-bngyr-g-b-h/-M/-r`、`xlsx:实验性质:28409` |
| **BN-Y**（脱氧甲苯） | 538 | 19 | 81 / 0.081 | 97 | 116 | 17［5.15×］ | `wiki:lee-bngyr-y-tol-h/-M/-r` |
| **BN-Y**（1 wt% mCBP） | 542 | 24 | 96 / 0.096 | ≈100 | 137 | 13（xlsx: 13.2）［3.17× / xlsx 3.21×］ | `wiki:lee-bngyr-y-a-h/-M/-r`、`xlsx:实验性质:28425` |
| **BN-Y**（1 wt% DMIC-Trz） | 540 | 24 | 99 / 0.099 | 99 | 114 | 20（xlsx: 19.8）［5.88× / xlsx 5.79×］ | `wiki:lee-bngyr-y-b-h/-M/-r`、`xlsx:实验性质:28441` |
| **BN-R**（脱氧甲苯） | 594 | 22 | 76 / 0.076 | 98 | 327 | 5.2［1.58×］ | `wiki:lee-bngyr-r-tol-h/-M/-r` |
| **BN-R**（1 wt% mCBP） | 601 | 25 | 86 / 0.086 | 98 | 200 | 7.5（xlsx: 7.51）［1.83×］ | `wiki:lee-bngyr-r-a-h/-M/-r`、`xlsx:实验性质:28457` |
| **BN-R**（1 wt% DMIC-Trz） | 600 | 25 | 86 / 0.086 | 97 | 272 | 8.3（xlsx: 8.33）［2.44×］ | `wiki:lee-bngyr-r-b-h/-M/-r`、`xlsx:实验性质:28473` |

* **nm 与 meV/eV 单位下的光谱半峰宽反转现象**：受 $\Delta E \propto \Delta\lambda / \lambda^2$ 换算关系支配，在长波红移过程中，**波长单位 FWHM 看似增大，而能量单位 FWHM 反而显著收窄**。以 1 wt% 直接发光 OLED（20 nm EML，1,000 cd/m² EL 谱）为例：
  * **`BN-G`**：`mCBP` 下 **516 nm / 21 nm（97 meV / 0.097 eV）**，max EQE **30.9%**（@100: 22.6%、@1,000: 10.9%），`LT50` **36 h**（初始 200 cd/m²）；`DMIC-Trz` 下 **519 nm / 24 nm（110 meV / 0.110 eV）**，max EQE **27.2%**（@100: 20.0%、@1,000: 10.4%），`LT50` **1,101 h**（初始 1,000 cd/m²）[`wiki:lee-bngyr-g-a/b-el-*`]。
  * **`BN-Y`**：`mCBP` 下 **541 nm / 22 nm（93 meV / 0.093 eV）**，max EQE **35.3%**（@100: 27.0%、@1,000: 14.5%），`LT50` **43 h**（初始 200 cd/m²）；`DMIC-Trz` 下 **541 nm / 24 nm（100 meV / 0.100 eV）**，max EQE **31.1%**（@100: 28.6%、@1,000: 20.4%），`LT50` **2,478 h**（初始 1,000 cd/m²）[`wiki:lee-bngyr-y-a/b-el-*`]。
  * **`BN-R`（Lee 2026）**：`mCBP` 下 **601 nm / 25 nm（86 meV / 0.086 eV）**，max EQE **34.0%**（@100: 23.7%、@1,000: 12.2%），`LT50` **38 h**（初始 200 cd/m²）；`DMIC-Trz` 下 **600 nm / 25 nm（87 meV / 0.087 eV）**，max EQE **30.3%**（@100: 23.1%、@1,000: 11.0%），`LT50` **1,561 h**（初始 1,000 cd/m²）[`wiki:lee-bngyr-r-a/b-el-*`]。

---

### 1.3 大环芳胺前体 `ACCz` 的内外硼化异构体及 Arm B 通道缺失边界（`keshri-2025-accz`）

针对大环前体 **`ACCz`**（氮杂杯芳烃），Keshri、Nomura 与 Yasuda（*Adv. Opt. Mater.* 13, 2025, 2501193，DOI：`10.1002/adom.202501193`）报道由同一大环前体制备了两个硼化位置异构体：**内硼化的 `in-B-ACCz`** 与**外硼化的 `ex-B-ACCz`**，并以单晶结构确证硼原子进入大环内侧或外侧的成键位置[`keshri-2025-accz`[^1]；`regioselective-borylation`[^1]；`divergent-synthesis`[^2][^3]]。

* **当前通道已记载的器件数据（仅 `ex-B-ACCz`）**：以 **2 wt% `ex-B-ACCz`** 掺杂 `mCBP` 的 OLED 器件中，EL 峰为 **466 nm**（`wiki:accz-2wt-peak`），EL 半峰全宽为 **33 nm**（`wiki:accz-2wt-width`），最大 EQE 为 **23.1%**（`wiki:accz-2wt-max`），100 cd/m² 与 1,000 cd/m² 时的 EQE 分别为 **20.9%**（`wiki:accz-2wt-eqe100`）和 **13.0%**（`wiki:accz-2wt-eqe1000`）[`keshri-2025-accz`[^3]]。
  * （注：同团队后续大环/空腔研究在 Wiki 中另收两篇：`keshri-2026-yellow` 记载将双硼嵌入 `TADBC` 空腔所得黄光纳米石墨烯 **`ch-TABNA`**，mCBP / 32aICTRZ 主体器件 EL 分别为 573 nm / 17 nm、max EQE 12.3% 与 572 nm / 17 nm、max EQE 21.4%，光激发下未检测到延迟荧光；`keshri-accz3-macrocycles` 对比 **`B1-ACCz3`**（460 nm / 30 nm，CIE y=0.08）与 **`B2-ACCz3`**（475 nm / 26 nm，CIE y=0.21），均属不同结构且不涉及断键机理记载。）
* **关键诚实边界说明（严格核查 `page`、`chunk`、`record` 与 `edge` 后）**：对于题目第一部分中关于大环前体内外硼化翻转的以下底层参数与机理，**当前通道（Arm B）均未记载**：
  1. 彻底翻转“腔内碳–氢硼化”（`in-B-ACCz`）与“外围硼化”（`ex-B-ACCz`）区域选择性的**具体三卤化硼试剂种类（`BCl3` / `BBr3` / `BI3`）、反应温度、当量及分离产率**——**当前通道未记载该项**；
  2. 强亲电三卤化硼诱导外围成环所经历的**非经典碳–碳断键成键机理**（断键位点、重排路径、中间体或计算能垒）——**当前通道未记载该项**（检索台全库对 `C–C cleavage` / `c-c cleavage` / `BI3` 为零命中，仅 `polaron-bond-polarization-degradation` 涉及器件极化子老化断键）；
  3. **`in-B-ACCz` 与 `ex-B-ACCz` 在波长单位（nm）与能量单位（eV）下的具体 PL/EL 半峰宽对比数值，以及两者 `k_RISC` 精确数值与倍数反差**——**当前通道未记载该项**（`keshri-2025-accz` 正文仅概述“列出 in-B-ACCz 和 ex-B-ACCz 不同的 PL 峰和带宽”，数据库仅收录上述 5 条 `ex-B-ACCz` 的 OLED 记录，**不能**以 `lee-2026-bn-gyr-one-pot` 的单/双硼异构体 `k_RISC` 倍数替代之）。

---

## 二、空间位阻引导的多位点关环与后期双硼化扩环的效率–寿命权衡

### 2.1 桥连双硼骨架的 `exo` / `endo` 异构关环与螺旋手性调控

#### （1）`23cIC` 桥接体系：`Tbu-exo` 与圆偏振 `(P)/(M)-Ad-tph-endo`（`fan-2026-23cic-borylation`）

Fan 等（*Angew. Chem. Int. Ed.* 65, 2026, e8856021，DOI：`10.1002/anie.8856021`）以 **`indolo[2,3-c]carbazole`（`23cIC`）** 作为桥接单元，依靠**电子效应与空间位阻**调控多位点硼化，获得 **`exo` 构型的 `Tbu-exo`** 与 **`endo` 构型的 `Ad-tph-endo`**；其中 `Ad-tph-endo` 展现出螺旋手性并分离出 **`(P)` 与 `(M)` 一对对映体**[`fan-2026-23cic-borylation`[^1][^2]；`regioselective-borylation`[^2]]。

* **归因边界提醒**：`regioselective-borylation`[^2] 明确提示，比较 `Tbu-exo` 与 `Ad-tph-endo` 时不仅关环方向不同，外围基团（`Tbu` 对 `Ad-tph`）也同时改变，因此二者光谱与动力学差异**不能全部归因于关环方向**。此外，具体合成步骤、分离产率、位阻引导关环方向的定量过渡态或单晶螺旋二面角，**当前通道未记载该项**。
* **溶液光物理与圆偏振特性**（1 × 10⁻⁵ M 甲苯，298 K，Table 1；注意 Wiki 保留了原文瞬时寿命表注标“充氧甲苯”而正文描述“通氮处理”的内部口径差异[`fan-2026-23cic-borylation`[^1][^2][^3]]）：
  * **`Tbu-exo`**：PL 峰 **524 nm**（`wiki:next2-tbu-tol-pl`）、FWHM **20 nm**（`wiki:next2-tbu-tol-plwidth`）；通氮 PLQY **95%**（`wiki:next2-tbu-n2-plqy`）、充氧 PLQY **66%**（表注，`wiki:next2-tbu-o2-plqy`）；延迟寿命 **116 μs**；估算 `k_RISC` **1.50 × 10⁴ s⁻¹**（`wiki:next2-tbu-n2-fit-risc`）。
  * **`Ad-tph-endo`**：PL 峰 **566 nm**（`wiki:next2-ad-tol-pl`）、FWHM **25 nm**（`wiki:next2-ad-tol-plwidth`）；通氮 PLQY **95%**（`wiki:next2-ad-n2-plqy`）、充氧 PLQY **75%**（表注，`wiki:next2-ad-o2-plqy`）；延迟寿命 **228 μs**；估算 `k_RISC` **6.15 × 10³ s⁻¹**（`wiki:next2-ad-n2-fit-risc`）。
  * **CPL / CPEL 手性表现**：1 × 10⁻⁵ M 甲苯中，`(P)-Ad-tph-endo` 与 `(M)-Ad-tph-endo` 的光致 `g_lum` 分别为 **+3.60 × 10⁻³** 与 **−3.61 × 10⁻³**；器件 CPEL 不对称因子绝对值分别为 **1.0 × 10⁻³** 与 **0.9 × 10⁻³**，但需注意正文给出的 **CPEL 峰位为 587 nm**，应与 Table 2 的**总 EL 峰位 568 nm** 严格分开读取[`fan-2026-23cic-borylation`[^2][^5][^6]]。
* **器件性能对照**（磷光敏化真空蒸镀均采用 `DMIC-TRZ` 主体、1 wt% 终端，光谱 @1,000 cd/m²[`fan-2026-23cic-borylation`[^3][^5][^6]]）：
  * **`(P)-Ad-tph-endo`**（12 wt% `PO-01`）：EL **568 / 33 nm**；EQE 最大 / 1,000 / 10,000 cd/m² 分别为 **30.8% / 28.3% / 24.8%**（`wiki:next2-ad-p-vac-*`）。
  * **`(M)-Ad-tph-endo`**（12 wt% `PO-01`）：EL **568 / 33 nm**；EQE 最大 / 1,000 / 10,000 cd/m² 分别为 **29.8% / 27.9% / 24.2%**（`wiki:next2-ad-m-vac-*`）。
  * **`Tbu-exo`**（12 wt% `Ir(ppy)₂(acac)`）：EL **530 / 27 nm**；EQE 最大 / 1,000 / 10,000 cd/m² 分别为 **30.4% / 29.3% / 21.0%**（`wiki:next2-tbu-vac-*`）。
  * **溶液加工顶发射器件**（`0.5% Tbu-exo`，独立架构，完整层结构指向 Fig. S43，@1,000 cd/m²）：EL **532 / 21 nm**（`wiki:next2-tbu-top-el/-width`），CIE **(0.21, 0.75)**；电流效率最大 **200.9 cd/A**、1,000 cd/m² **200.8 cd/A**、10,000 cd/m² 按 Table 2 为 **173.8 cd/A**（正文同页另写 173.6 cd/A）。

#### （2）同团队拓展对照：螺芴刚化吲哚咔唑双硼 `32b-exo` / `23c-endo` / `32b-endo`（`fan-2026-spirofluorene-32b-23c`）

作为同团队对吲哚咔唑双硼 `exo`/`endo` 稠合拓扑的另一独立研究（*Angew. Chem. Int. Ed.* 65, 2026, e5708575，DOI：`10.1002/anie.5708575`），将两个螺芴刚化 MR 单元稠合到吲哚咔唑上得到三个异构体：
* 1 × 10⁻⁵ M 甲苯（298 K，Table 1）：**`32b-exo`** **524 nm / 17 nm（84 meV）**、**`23c-endo`** **541 nm / 19 nm（82 meV）**、**`32b-endo`** **565 nm / 19 nm（73 meV）**；N₂ 饱和 PLQY 为 **95% / 94% / 94%**，延迟寿命 **24.1 / 48.0 / 32.7 μs**，估算 `k_RISC` 为 **5.3 × 10⁴ / 2.6 × 10⁴ / 4.2 × 10⁴ s⁻¹**（瞬时寿命从 Table 1 充氧表注）[`fan-2026-spirofluorene-32b-23c`[^1][^2][^3]；`wiki:next5-spiro32-*`]。
* 1 wt% `DMIC-TRZ` 膜水平跃迁偶极比例：**88.6% / 89.0% / 85.4%**（从 1 增至 6 wt%，FWHM 由 22/25/26 nm 仅微增至 23/26/28 nm）。
* 磷光敏化蒸镀器件（`DMIC-TRZ` / 1 wt% 终端；敏化剂依次为 8 wt% `Ir(ppy)₂(acac)`、10 wt% `Ir(mppy)₃`、10 wt% `PO-01`）：EL（@1,000 cd/m²）为 **530/22、546/25、573/26 nm**；最大 EQE 为 **32.5% / 36.2% / 31.3%**，10,000 cd/m² 为 **29.0% / 32.4% / 25.5%**，50,000 cd/m² 为 **27.0% / 30.1% / 21.9%**（Table 2 口径；摘要对 `23c-endo` 另写 30.2%，原文电子页 9 对 `32b-endo` 的 31.3% 误标为 `23c-endo`）[`fan-2026-spirofluorene-32b-23c`[^5][^6]]。
* **寿命口径（Ir 敏化、`LT90`，勿与下述 Pt 敏化 `LT80` 混淆）**：`23c-endo`（10 wt% `Ir(mppy)₃` 敏化）在初始 **10,000 cd/m²** 下**实测 `LT90` = 242 h**（`wiki:next5-spiro32-c-endo-measured-lt`，方法：`明确实测`）；原文按加速指数 **n = 1.70** 外推至初始 **1,000 cd/m²** 得 **`LT90` = 12,128 h**（`wiki:next5-spiro32-c-endo-projected-lt`，方法：`外推或折算`）。

---

### 2.2 既有二硼母核后期直接双硼化扩环的效率–寿命权衡（`hao-2025-late-borylation`）

Hao 等（*Nat. Commun.* 16, 2025, 8867，DOI：`10.1038/s41467-025-63908-y`）对既有二硼母核 **`ν-DABNA-M`** 实施**后期直接双硼化（late-stage direct double borylation）**，得到深蓝超窄带衍生物 **`ν-DABNA-M-B-Mes`**[`hao-2025-late-borylation`[^1][^2]；`late-stage-borylation`[^1]]。该研究在无敏化直接发光器件与铂配合物磷光敏化器件中呈现出**截然不同的寿命响应**：

| 器件体系与发射体 | 发光层配方（主体／敏化／终端） | EL 峰／FWHM (nm)［@1,000 cd/m²］ | 最大 EQE (%) | EQE @1,000 / @10,000 cd/m² (%) | LT80 (h) 及初始亮度 | 寿命测定口径（实测 vs 外推） | 关键 `record_id` |
|---|---|---:|---:|---:|---|---|---|
| **直接 OLED：`ν-DABNA-M`（母体）** | `mCBP` 与 `DOBNA-Tol`／无敏化／1 wt% | **477 / 16** | **33.0** | **16.5 / —** | **67 h**（初始 100 cd/m²） | 原文 Table 2 报告值（库标“方式未分”） | `wiki:hao-d1-*` |
| **直接 OLED：`ν-DABNA-M-B-Mes`** | `mCBP` 与 `DOBNA-Tol`／无敏化／1 wt% | **467 / 16** | **32.0** | **18.2 / —** | **15 h**（初始 100 cd/m²） | 原文 Table 2 报告值（库标“方式未分”） | `wiki:hao-d2-*` |
| **Pt 敏化 OLED：`ν-DABNA-M-B-Mes`** | **13 wt% `PtON-TBBI`**／1 wt% 终端 | **467 / 17** | **25.6** | **23.7 / 20.2** | **16 h**（初始 1,000 cd/m²） | **明确实测**（`p.7` 正文） | `wiki:hao-d3-measured-lt80` 等 |
| **Pt 敏化 OLED：`ν-DABNA-M-B-Mes`（外推）** | 同上（13 wt% `PtON-TBBI`／1 wt%） | 467 / 17 | 25.6 | 23.7 / 20.2 | **1,010 h**（折算至初始 100 cd/m²） | **外推/折算**：由 1,000 cd/m² 实测值按**加速指数 n = 1.8** 外推（$16 \times 10^{1.8} \approx 1010$ h） | `wiki:hao-d3-projected-lt80` |

* **核心权衡结论**：
  1. **无敏化直接器件中的“蓝移–短命”代价**：后期双硼化将 EL 峰值成功**深蓝移 10 nm**（477 → 467 nm）且**完全保持 16 nm 超窄半峰宽**，1,000 cd/m² 处 EQE 还从 16.5% 微增至 18.2%（峰值 EQE 由 33.0% 微降至 32.0%）；然而在初始 **100 cd/m²** 下，**`LT80` 从 67 h 骤降至 15 h**（缩短约 **77.6%**，仅为母体的 22.4%）。
  2. **铂配合物 `PtON-TBBI` 磷光敏化下的反转与口径纪律**：引入 **13 wt% `PtON-TBBI`** 后，尽管峰值 EQE 低于直接器件（25.6% 对 32.0%）且 EL FWHM 仅微宽 1 nm（16 → 17 nm），但高亮度滚降显著改善（1,000 cd/m² 时 EQE **23.7%** > 直接器件 18.2%；10,000 cd/m² 仍维持 **20.2%**）。更重要的是，**在初始 1,000 cd/m² 下直接实测的 `LT80` 已达 16 h**（在亮度高出 10 倍的条件下已与直接器件 100 cd/m² 下的 15 h 相当）；若按原文**加速指数 1.8 外推至初始 100 cd/m²**，**外推 `LT80` 为 1,010 h**（约为直接器件 15 h 的 **67.3 倍**、母体直接器件 67 h 的 **15.1 倍**）。**必须严守口径边界**：`1,010 h` 系亮度加速外推值而非 100 cd/m² 实测值，跨文献对比时必须同时披露初始亮度与加速指数（例如同样使用 `PtON-TBBI` 的 `tirupati-2025-cz-dabna` 中，12 wt% `PtON-TBBI` 敏化 1 wt% `tBu-Cz-DABNA` 将 1,000 cd/m² EQE 从直接器件 6.2% 提至 23.5%，EL 464/27 nm，而该文寿命则来自另一套 `DPFAn`/5 wt% TTA 器件且指标为 `LT90`：实测 81 h @1,000 cd/m²，按指数 1.75 外推 4,554 h @100 cd/m²）。
* **当前通道未记载的细分项**：`hao-2025-late-borylation` 后期双硼化步骤中**具体外围位阻取代基对骨架延伸/区域选择性的合成机理与反应产率**、`ν-DABNA-M` 与 `ν-DABNA-M-B-Mes` 的溶液光物理/`k_RISC`/能量单位 eV 半峰宽，以及母体 **`ν-DABNA-M` 在同配方 `PtON-TBBI` 敏化下的对照 `LT80`**，**当前通道未记载该项**。

---

## 三、后期无催化剂区域选择性酰化的反常条件与杂原子电子门槛

### 3.1 `p-tBu-DABNA` 后期区域选择性酰化与 SOC 放大近十倍（`matsumuro-2026-acylation`）

在当前 Arm B Wiki 通道中，与“对含硼氮多重共振母核进行后期直接芳酰化以构建羰基稠环深蓝发光体”直接对应的主文献为 Matsumuro 等（*Angew. Chem. Int. Ed.* 65, 2026, e2809640，DOI：`10.1002/anie.2809640`，原题 *Regioselective Acylation for the Versatile Synthesis of Carbonyl‐Functionalized Boron‐Based Multiple Resonance...*）[`matsumuro-2026-acylation`[^1][^2][^3]；`obn-obo-acylation-packing-blue`[^1][^9]]：

* **合成路径梗概**：对硼氮 MR 母核 **`p-tBu-DABNA`** 进行**后期区域选择性酰化**，得到酰化中间体 **`p-tBu-DABNA-CO`**，再由该中间体构建羰基稠环深蓝发光体 **`p-tBu-DABNA-CO-TBP`**[`matsumuro-2026-acylation`[^1]]。
* **计算自旋–轨道耦合（SOC）的阶跃式提升**：
  * 母体 **`p-tBu-DABNA`**：$S_1$–$T_1$ SOC = **0.046 cm⁻¹**
  * 酰化中间体 **`p-tBu-DABNA-CO`**：$S_1$–$T_1$ SOC = **0.367 cm⁻¹**（较母体放大 **7.98 倍**）
  * 羰基稠环产物 **`p-tBu-DABNA-CO-TBP`**：$S_1$–$T_1$ SOC = **0.434 cm⁻¹**（较母体放大 **9.43 倍**，近十倍）[`matsumuro-2026-acylation`[^1]；`obn-obo-acylation-packing-blue`[^1]]。
* **薄膜与敏化超荧光 OLED 性能**[`matsumuro-2026-acylation`[^3]；`obn-obo-acylation-packing-blue`[^1][^9]]：
  * **1 wt% `PhCzBCz` 薄膜 PL**：峰值 **454 nm**、FWHM **22 nm**。
  * **深蓝超荧光 OLED**（`PPF` 主体 / `m4TCzPhBN` 敏化剂，终端 **`p-tBu-DABNA-CO-TBP`**）：EL 峰 **451 nm**（`wiki:matsumuro-acylated-peak`）、EL FWHM **29 nm**（`wiki:matsumuro-acylated-width`），成功将器件半峰宽锁在 **<30 nm**；最大 EQE **27.9%**（`wiki:matsumuro-acylated-max`），100 cd/m² 时 EQE **19.6%**（`wiki:matsumuro-acylated-100`），1,000 cd/m² 时 EQE **11.6%**（`wiki:matsumuro-acylated-1000`）。（口径提醒：库内 `wang-2023-dbcz-mes` 也使用同一敏化剂 `m4TCzPhBN`，但主体改为 `mCBP`，不可混淆归因。）

### 3.2 跨文献对比背景：含羰基刚化与氧桥替换的光谱带宽效应

虽然与 `matsumuro-2026-acylation` 属于不同母体和独立引入路线，Wiki 收录的以下对照研究有助于界定“羰基锁定 / 氮→氧桥替换”在光物理和器件端的后果（`obn-obo-acylation-packing-blue`；`hu-2025-bno-carbonyl-rigidity`）：
* **逐步羰基刚化（`hu-2025-bno-carbonyl-rigidity`，DOI：`10.1002/adma.202510828`）**：`BNO` → `BNDO` → `BNTO` 中，单晶二面角从 **84.6° → 32.3° → 5.8°**，总 Huang–Rhys 因子从 **4.0 → 3.5 → 2.4**，SCS-CC2 计算 $S_1$–$T_1$ SOC 从 **0.066 → 0.372 → 0.896 cm⁻¹**（$S_1$–$T_2$ SOC 依次为 **0.059 / 1.161 / 0.195 cm⁻¹**）；`SiCzCz/SiTrzCz2` 共主体直接器件中 `BNDO` / `BNTO` 的 `LT70`（初始 1,000 cd/m²）为 **151.6 h / 66.5 h**，`5TCzBN` 敏化后增至 **567.6 h / 502.8 h**[`hu-2025-bno-carbonyl-rigidity`[^1][^2]]。
* **氧桥替换的展宽与收窄分流（`obn-obo-acylation-packing-blue`）**：
  * `BO-SAC` 对 `BN-SAC`（预印本）：同在 478 nm 发光，PL FWHM 由 **20 nm** 展宽至 **53 nm**（$\Delta E_{ST}$ 由 0.08 eV 增至 0.58 eV）[`obn-obo-acylation-packing-blue`[^5][^6]]；
  * `ODBN`（`O–B–N–B–N` 延伸，对 `OBN`/`NBN`）：甲苯 429/26 nm（计算 $S_1$–$T_2$ SOC 0.78 cm⁻¹），但在 10 wt% `DBFDPO` 器件中展宽至 **446/54 nm**（EQE 24.15%，对照 `OBN` 15.7%、`NBN` 23.02%）[`obn-obo-acylation-packing-blue`[^2][^7]]；
  * 相反，若通过后期酰化并环（`p-tBu-DABNA-CO-TBP`，EL 451/29 nm）或共价桥连协同共振（`BNCz-BOCz`/`BNA-BOCz`，直接器件 23 nm、EQE 40.2%/36.9%；超荧光 27 nm、EQE 42.6%/40.7%），则可守住 **<30 nm** 深蓝窄带[`obn-obo-acylation-packing-blue`[^1][^4][^9]]。

### 3.3 严格边界声明：第三问的“反常反应条件与杂原子电子门槛”在 Arm B 通道的缺失清单

经全面检索全部 1,369 篇 Wiki 词条及 `desk8.sqlite3` 全部表（`page`、`chunk`、`record`、`link`、`edge`、`mention`），对关键词 **`fukui`、`避光`、`室内光`、`room light`、`AlCl3`、`aroyl`、`benzoyl`、`catalyst-free`** 的检索均为 **0 命中**（`dark`/`ambient` 仅出现在其他论文的晶体测试温度或说明中，与酰化无关）。因此，就题目第三部分追问的以下全部底层反应条件与电子结构门槛，如实声明如下：

1. **最优无催化剂区域选择性芳酰化的酰化试剂种类、溶剂、碱、温度、当量及产率**：**当前通道未记载该项**；
2. **光照环境的反常要求（避光/黑暗条件 vs 暴露于室内光下产生的具体后果）**：**当前通道未记载该项**；
3. **加入传统路易斯酸催化剂（如 `AlCl3`、`FeCl3`、`SnCl4`、`BF3` 等）后的具体后果（失活、分解、脱硼、区域选择性丧失或产率变化）**：**当前通道未记载该项**；
4. **将母核中的氮桥原子逐个替换为氧原子时，酰化反应温度与分离产率的断崖式变化数值**：**当前通道未记载该项**；
5. **解释该杂原子电子门槛的前线轨道（HOMO/LUMO）能量/分布与亲核位点 Fukui 函数数据**：**当前通道未记载该项**。

---

## 四、可核查文献与数据库检索摘要

| 核心研究对象 | Wiki `slug` | DOI | 本回答核心证据来源（脚注 / `record_id`） | 通道覆盖度 |
|---|---|---|---|---|
| `ACCz`（`in-B-ACCz` / `ex-B-ACCz`） | `keshri-2025-accz` | `10.1002/adom.202501193` | `[^1]`–`[^3]`；`wiki:accz-2wt-*`（5 条） | 覆盖单晶归属与 `ex-B-ACCz` 器件；**缺 BX₃/C–C 断键机理、FWHM(eV) 与 `k_RISC`** |
| `IDCz-Br`（`BN-G`/`BN-Y`/`BN-R`） | `lee-2026-bn-gyr-one-pot` | `10.1002/anie.6875427` | `[^1]`–`[^7]`；`wiki:lee-bngyr-*`（含 nm/meV/k_RISC/LT50）及 `xlsx:实验性质:28393` 等 | 完整覆盖 135/165 °C 分流产率、双单位带宽、`k_RISC` 与两套器件；**缺 BX₃ 试剂更换表** |
| `1BNTPh`/`2BNTPh`/`3BNTPh` | `yang-2026-bntph-borylation` | `10.1007/s11426-025-3341-4` | chunk #1–#2（`BBr3` 160/180/200 °C） | 覆盖定性控温趋向与晶体角；**缺各温度分布百分比** |
| `23cIC`（`Tbu-exo`/`Ad-tph-endo`） | `fan-2026-23cic-borylation` | `10.1002/anie.8856021` | `[^1]`–`[^6]`；`wiki:next2-*`（27 条） | 覆盖光物理、CPL/CPEL、蒸镀与顶发射器件；**缺分离产率与过渡态机理** |
| 螺芴双硼 `32b-exo`/`23c-endo`/`32b-endo` | `fan-2026-spirofluorene-32b-23c` | `10.1002/anie.5708575` | `[^1]`–`[^6]`；`wiki:next5-spiro32-*` | 覆盖双单位 PL、Ir 敏化效率与 `LT90` 实测/外推（n=1.70） |
| `ν-DABNA-M` → `ν-DABNA-M-B-Mes` | `hao-2025-late-borylation` | `10.1038/s41467-025-63908-y` | `[^1]`–`[^3]`；`wiki:hao-d1-*`, `d2-*`, `d3-*`（17 条） | 完整覆盖直接 vs Pt 敏化、`LT80` 实测（16 h @1k）与外推（1,010 h @100, n=1.8）；**缺合成条件与母体敏化寿命** |
| `p-tBu-DABNA-CO` / `-CO-TBP` | `matsumuro-2026-acylation` | `10.1002/anie.2809640` | `[^1]`–`[^3]`；`wiki:matsumuro-acylated-*`（5 条） | 覆盖 SOC 放大近 10 倍、薄膜 PL 与 HF 器件；**缺酰化试剂、避光/室内光、路易斯酸、N→O 产率阶梯及 Fukui 函数** |
| `BNO`/`BNDO`/`BNTO` 羰基刚化 | `hu-2025-bno-carbonyl-rigidity` | `10.1002/adma.202510828` | `[^1]`–`[^3]` | 独立羰基锁定 SOC 与 `LT70` 对照 |
| 交叉概念与专题页 | `regioselective-borylation`、`late-stage-borylation`、`divergent-synthesis`、`obn-obo-acylation-packing-blue`、`synthesis-strategies` | — | 各页 `[^1]`–`[^9]` | 用于口径界定、跨文献对照与归因限制 |
