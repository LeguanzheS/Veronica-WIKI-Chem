# 含硼多重共振（MR-TADF）骨架的亲电硼化与后期酰化区域选择性控制：Wiki 知识库与结构化检索台核查报告

> **证据通道与边界说明**：本回答严格基于授权的 Wiki 词条库（`<WIKI_ROOT>/page/*.md` 与 `directory.json`）及结构化检索台数据库（`desk8.sqlite3`）。文中所有出处均标注 Wiki `slug` 及对应脚注号（`[^n]`）或 `record_id`；凡当前授权通道未收录的底层合成条件、反应机理、计算细节或光谱/动力学分项，均明确标注“**当前通道未记载该项**”，不作推测或补填。

---

## 一、同一前体的反应条件分流、大环内外硼化与非经典断键机理

当前 Wiki 通道收录了三组直接涉及“共用前体分流/位置选择性硼化”的核心研究，分别是含溴吲哚咔唑前体 `IDCz-Br` 的一锅温度分流硼化（`lee-2026-bn-gyr-one-pot`）、稠环吲哚咔唑共同前体的 `BBr₃` 温度分级硼化（`yang-2026-bntph-borylation`）以及氮杂杯芳烃大环前体 `ACCz` 的内外硼化位置异构研究（`keshri-2025-accz`）。

### 1.1 共用前体的反应温度调控与单硼/双硼分流产率

1. **含溴吲哚咔唑前体 `IDCz-Br` 的一锅温度分流（`lee-2026-bn-gyr-one-pot`）**  
   - **反应过程与产物归属**：`IDCz-Br` 经一锅锂化、硼化及关环，同时分流生成单硼产物 **BN-G** 与两个双硼区域异构体 **BN-Y** 和 **BN-R**（注：此处的 `BN-R` 指 Lee 等 2026 年的双硼分子，DOI `10.1002/anie.6875427`，须与 `cai-2023-bn-r` 区分）（`lee-2026-bn-gyr-one-pot` `[^2]`；`divergent-synthesis` `[^1]`；`late-stage-borylation` `[^2]`）。  
   - **温度对分支分离产率的显著调节**：  
     - **135 °C**：**BN-G** **27%**、**BN-Y** **8%**、**BN-R** **1%**；  
     - **165 °C**：**BN-G** **15%**、**BN-Y** **10%**、**BN-R** **6%**（`lee-2026-bn-gyr-one-pot` `[^2]`；`divergent-synthesis` `[^1]`）。  
     升温 30 °C（135 → 165 °C）使单硼 **BN-G** 产率明显下降（−12 个百分点），而双硼异构体 **BN-Y** 略升（+2 个百分点）、**BN-R** 提升至原来的 6 倍（+5 个百分点）。  
   - **构型与分流路径解释**：单晶显示代表二面角分别为 **BN-G** `21.4°`、**BN-Y** `18.8°`，**BN-R** 含一对方向相反的螺旋单元，代表二面角为 `±15.2°`。计算用于解释外侧先反应、中心 IDCz 后期分流形成两种双硼异构体的可能路径（`lee-2026-bn-gyr-one-pot` `[^2][^3][^4]`）。  
   - **证据边界**：关于 `IDCz-Br` 路线中**是否更换三卤化硼试剂种类**（如 `BCl₃` / `BBr₃` / `BI₃` 筛选）、具体硼试剂当量与溶剂，以及单硼 `BN-G` 是否被实验确证为后续双硼化的直接中间体，**当前通道未记载该项**（词条 `lee-2026-bn-gyr-one-pot` `[^7]` 亦注明详细合成步骤指向尚未并入的 SI 文件 `anie73797-sup-0001-SuppMat.pdf`；`late-stage-borylation` 指出尚需反应路径证据判断单硼产物是否确为中间体）。

2. **稠环吲哚咔唑共同前体 2 的 `BBr₃` 温度分级硼化（`yang-2026-bntph-borylation`）**  
   - **反应过程与温度选择性**：由 5,12-二氢吲哚[3,2-a]咔唑母核经 Cu 催化 Ullmann 偶联和 Pd 催化 Buchwald–Hartwig 胺化得到共同前体 2，再用 **BBr₃** 进行一锅硼化：  
     - **160 °C**：以 6 位单硼化的 **1BNTPh** 为主要产物；  
     - **180 °C**：双硼化 **2BNTPh** 比例升高；  
     - **200 °C**：以三硼化 **3BNTPh** 为主要产物（`yang-2026-bntph-borylation` `[^3][^4]`）。  
     该文将分级顺序归因于母核位阻、热量和可达位点；同时明确注明**正文未给出各温度下的产物分布百分比**，且**是否更换其他三卤化硼试剂，当前通道未记载该项**。  
   - **晶体与光物理特征（口径区分）**：单晶（298 K 二氯甲烷/甲醇慢扩散）两处扭转角与代表二聚体质心距为：`1BNTPh` `56.9°/24.9°`（`3.3 Å`，CCDC 2486837）、`2BNTPh` `51.0°/20.3°`（`3.3 Å`，CCDC 2486838）、`3BNTPh` `57.8°/3.5°`（`2.2 Å`，CCDC 2486836）。在 5 wt% mCBP 掺杂膜（真空测得）中，`1BNTPh` / `2BNTPh` / `3BNTPh` 的 PL 峰与 FWHM 为 `461/23`、`468/22`、`479/25 nm`，PLQY 为 `90% / 92% / 90%`，低温提取 `ΔE_ST` 为 `0.16 / 0.13 / 0.23 eV`，`τDF` 为 `60.8 / 62.6 / 147.3 μs`，`k_RISC` 依次为 `6.68×10⁴ / 1.32×10⁴ / 0.97×10⁴ s⁻¹`；稀甲苯（`1×10⁻⁵ M`）PL/FWHM 分别为 `460/18`、`461/17`、`470/18 nm`，且 `3BNTPh` 存在显著溶剂致变色（正己烷 `459 nm` → DMF `495 nm`，FWHM 总范围 `11–50 nm`）（`yang-2026-bntph-borylation` `[^4][^5][^6]`）。  
   - **器件效率对比**：在直接器件 D′（`mCBP + 5 wt%` 终端）中，`1BNTPh` 峰值 EQE `34.1%`（`469/22 nm`），`2BNTPh` 峰值 EQE `35.4%`；在加入 `15 wt% 4TCzBN` 的敏化器件 D 中，`1BNTPh` 为 `467/22 nm`（EQE 峰值/100/1,000 cd/m²：`36.1% / 20.4% / 14.0%`），`2BNTPh` 峰值/100/1,000 cd/m² 达 `40.9% / 25.3% / 20.0%`，`3BNTPh` 为 `483/27 nm`（`34.2% / 21.2% / 14.0%`）（`yang-2026-bntph-borylation` `[^1][^6][^7]`）。

### 1.2 大环芳胺前体 `ACCz` 的内外硼化区域选择性翻转与非经典碳–碳断键成键机理

- **已收录的实验证据**：Keshri、Nomura 与 Yasuda（DOI `10.1002/adom.202501193`）以同一氮杂杯芳烃大环前体 **ACCz** 制备了两个位置异构硼发射体——内硼化的 **in-B-ACCz** 与外硼化的 **ex-B-ACCz**，并通过单晶 X 射线衍射确证了成键位置（`keshri-2025-accz` `[^1]`；`regioselective-borylation` `[^1]`；`divergent-synthesis` `[^2]`；检索台实体：`in-B-ACCz` 对应 `LIB-4C2691E6C52AF264` [已含结构]，`ex-B-ACCz` 对应 `WIKI-38779E17E40C0A2532F4` [结构待核]）。  
- **已收录的器件数据**：仅记载 **2 wt% ex-B-ACCz 掺杂 mCBP** 的直接 OLED 结果：EL 峰 **466 nm**（`wiki:accz-2wt-peak`）、EL 半峰全宽 **33 nm**（`wiki:accz-2wt-width`）、最大 EQE **23.1%**（`wiki:accz-2wt-max`），在 100 cd/m² 与 1,000 cd/m² 下的 EQE 分别为 **20.9%**（`wiki:accz-2wt-eqe100`）与 **13.0%**（`wiki:accz-2wt-eqe1000`）（`keshri-2025-accz` `[^3]`；`divergent-synthesis` `[^3]`）。  
- **另附同团队大环对照（`keshri-accz3-macrocycles`）**：在另一项硼掺杂氮杂杯[3]芳烃研究中（DOI `10.1002/adom.71298`），**B1-ACCz3** 与 **B2-ACCz3** 在 100 cd/m² 器件中的 EL 峰为 `460 nm` 对 `475 nm`（CIE `y`: `0.08` 对 `0.21`），EL FWHM 为 `30 nm`（`wiki:keshri-accz3-macrocycles-4`）对 `26 nm`（`wiki:keshri-accz3-macrocycles-8`），峰值 EQE 为 `22.4%`（`wiki:keshri-accz3-macrocycles-1`）对 `23.8%`（`wiki:keshri-accz3-macrocycles-5`），而 100 cd/m² EQE 反转为 `19.2%`（`wiki:keshri-accz3-macrocycles-2`）对 `16.6%`（`wiki:keshri-accz3-macrocycles-6`）（`keshri-accz3-macrocycles` `[^1]`）。  
- **关键核查缺口（诚实边界）**：对于 `keshri-2025-accz` 中以下底层细节，**当前通道未记载该项**（检索全库 1,369 篇词条与 49,989 条 `record` 记录均无 `BI₃`、`碳–碳断键` 或 `in-B-ACCz` 数值记录；`BCl₃` 仅见于 `gan-2026-pendulum-bn` 而与 `ACCz` 无关）：  
  1. 更换不同三卤化硼试剂（如 `BCl₃` / `BBr₃` / `BI₃`）翻转“腔内 C–H 硼化”与“外围硼化”区域选择性的具体条件与分离产率；  
  2. 强亲电三卤化硼诱导外围成环所经历的**非经典碳–碳断键成键机理**（含中间体/过渡态/重排细节）；  
  3. **in-B-ACCz** 与 **ex-B-ACCz** 在光物理测试中的精确 PL 峰位、波长单位（nm）及能量单位（eV/meV）下的半峰宽数值对照；  
  4. **in-B-ACCz** 与 **ex-B-ACCz** 各自的 `k_RISC` 实测/估算数值及倍数差。

### 1.3 波长（nm）vs 能量（meV/eV）光谱半峰宽反转与 `k_RISC` 倍数对照（以通道内已收录的分流异构体为例）

虽然 `in-B-ACCz` vs `ex-B-ACCz` 的 nm/eV 谱宽与 `k_RISC` 倍数在当前通道未记载，但 `desk8.sqlite3` 中 **`lee-2026-bn-gyr-one-pot` 的 BN-G / BN-Y / BN-R** 完整收录了波长（nm）与能量（meV）双口径 FWHM 及 `k_RISC` 数据（均为 `Table 1` 原表模型估计值，`method=外推或折算`），清晰呈现了“按 nm 变宽、按能量（meV）反而变窄”的反差及显著的 `k_RISC` 倍数差异：

| 分子（介质） | PL 峰（nm） | PL FWHM（nm） | PL FWHM（meV） | PLQY（%） | 延迟寿命 `τDF`（μs） | `k_RISC`（s⁻¹，Table 1 取整 / xlsx 未取整） | 相对 `BN-G` 的 `k_RISC` 倍数（按 Table 1 核算） | 出处 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **BN-G**（脱氧甲苯 `10⁻⁵ M`） | 516 | 20 | 92 | ≈100 | 463 | `3.3×10³` | 1.00× | `lee-2026-bn-gyr-one-pot` `[^5]`; `wiki:lee-bngyr-g-tol-h/M/r` |
| **BN-G**（Film A: 1% mCBP） | 517 | 22 | 101 | 96 | 368 | `4.1×10³` / `4,110` | 1.00× | `wiki:lee-bngyr-g-a-h/M/r`; `xlsx:实验性质:28393` |
| **BN-G**（Film B: 1% DMIC-Trz） | 519 | 24 | 110 | 98 | 291 | `3.4×10³` / `3,420` | 1.00× | `wiki:lee-bngyr-g-b-h/M/r`; `xlsx:实验性质:28409` |
| **BN-Y**（脱氧甲苯 `10⁻⁵ M`） | 538 | 19 | 81 | 97 | 116 | `1.7×10⁴` | **5.15×** | `wiki:lee-bngyr-y-tol-h/M/r` |
| **BN-Y**（Film A: 1% mCBP） | 542 | 24 | 96 | ≈100 | 137 | `1.3×10⁴` / `13,200` | **3.17×** | `wiki:lee-bngyr-y-a-h/M/r`; `xlsx:实验性质:28425` |
| **BN-Y**（Film B: 1% DMIC-Trz） | 540 | 24 | 99 | 99 | 114 | `2.0×10⁴` / `19,800` | **5.88×** | `wiki:lee-bngyr-y-b-h/M/r`; `xlsx:实验性质:28441` |
| **BN-R**（脱氧甲苯 `10⁻⁵ M`） | 594 | 22 | 76 | 98 | 327 | `5.2×10³` | **1.58×** | `wiki:lee-bngyr-r-tol-h/M/r` |
| **BN-R**（Film A: 1% mCBP） | 601 | 25 | 86 | 98 | 200 | `7.5×10³` / `7,510` | **1.83×** | `wiki:lee-bngyr-r-a-h/M/r`; `xlsx:实验性质:28457` |
| **BN-R**（Film B: 1% DMIC-Trz） | 600 | 25 | 86 | 97 | 272 | `8.3×10³` / `8,330` | **2.44×** | `wiki:lee-bngyr-r-b-h/M/r`; `xlsx:实验性质:28473` |

- **双单位排序反转**：在电致发光（`1,000 cd/m²`）下同样出现反向排序——Film A（mCBP）中 `BN-G` / `BN-Y` / `BN-R` 的 EL FWHM 按波长为 `21 / 22 / 25 nm`（`BN-R` 最宽），按能量却为 `97 / 93 / 86 meV`（`BN-R` 最窄）；Film B（DMIC-Trz）中按波长为 `24 / 24 / 25 nm`，按能量为 `110 / 100 / 87 meV`（`wiki:lee-bngyr-{g,y,r}-{a,b}-el-w/W`；`lee-2026-bn-gyr-one-pot` `[^6][^7]`）。作者计算的总体 Huang–Rhys 因子也从 **BN-G** 的 `2.24` 降至 **BN-Y** 的 `1.57` 与 **BN-R** 的 `1.49`（`lee-2026-bn-gyr-one-pot` `[^3][^4]`）。另请注意口径差异：该文正文将 `k_RISC` 概称为 `10⁴–10⁵ s⁻¹`，但 `Table 1` 九行实际范围为 `3.3×10³–2.0×10⁴ s⁻¹`；且 Film A 与 Film B 的 `LT50` 测量初始亮度不同（Film A 初始 **200 cd/m²** 下为 `36 / 43 / 38 h`，Film B 初始 **1,000 cd/m²** 下为 `1,101 / 2,478 / 1,561 h`，`record` 标记 `method=方式未分`）（`lee-2026-bn-gyr-one-pot` `[^5][^6][^7]`；`wiki:lee-bngyr-{g,y,r}-{a,b}-el-LT`）。此外，纯膜吸收边光学能隙为 `2.37 / 2.25 / 2.06 eV`，光电子产额阈值为 `5.45 / 5.43 / 5.34 eV`（`xlsx:实验性质:28477–28480` 等）。

---

## 二、空间位阻引导的多位点关环与后期双硼化扩环的效率–寿命权衡

### 2.1 桥连双硼骨架的内/外向（exo/endo）异构关环与螺旋手性调控

当前 Wiki 通道收录了同团队关于桥连双硼骨架 `exo/endo` 多位点硼化的两项核心研究（`fan-2026-23cic-borylation` 与 `fan-2026-spirofluorene-32b-23c`）：

1. **`indolo[2,3-c]carbazole`（23cIC）桥连多位点硼化：`Tbu-exo` 与 `Ad-tph-endo`（`fan-2026-23cic-borylation`）**  
   - **位阻与电子效应调控**：Fan 等（DOI `10.1002/anie.8856021`）以 `23cIC` 为桥接单元，借助电子效应与外围位阻控制多位点硼化方向：**Tbu-exo** 采取 `exo` 构型，而 **Ad-tph-endo** 采取 `endo` 构型并产生可拆分获得 `(P)` 与 `(M)` 对映体的螺旋手性体系（`fan-2026-23cic-borylation` `[^1]`；`chiral-perturbation` `[^3][^4]`）。  
   - **混杂变量警示**：`regioselective-borylation`（`[^2]`）特别提示，对比 **Tbu-exo** 与 **Ad-tph-endo** 时，外围取代基也同时发生改变（`Tbu` 对 `Ad-tph`），因此二者的光谱与性质差异不能全部归因于关环方向本身。  
   - **光物理参数与口径差异**：稀甲苯（`1×10⁻⁵ M`，298 K，`Table 1`）中，**Tbu-exo** 的 PL 峰/FWHM 为 **524 / 20 nm**（`wiki:next2-tbu-tol-pl/plwidth`），**Ad-tph-endo** 为 **566 / 25 nm**（`wiki:next2-ad-tol-pl/plwidth`）。通氮饱和甲苯中二者 PLQY 均为 **95%**（`wiki:next2-tbu-n2-plqy`、`wiki:next2-ad-n2-plqy`；按表注充氧条件下分别为 `66%` 与 `75%`），延迟寿命 `τDF` 为 **116 μs** 对 **228 μs**，按 PLQY 与寿命估算的 `k_RISC` 为 **1.50×10⁴ s⁻¹**（`wiki:next2-tbu-n2-fit-risc`）对 **6.15×10³ s⁻¹**（`wiki:next2-ad-n2-fit-risc`）。（注：原文 `Table 1` 表注将瞬时寿命 `τp` 标为充氧甲苯，但正文第 5 页描述瞬态实验为通氮处理，Wiki 保留了该口径冲突。）（`fan-2026-23cic-borylation` `[^2][^3]`）  
   - **手性与器件性能**：`1×10⁻⁵ M` 甲苯 PL-CPL 中，`(P)/(M)-Ad-tph-endo` 的 `g_lum` 分别为 **`+3.60×10⁻³`** 与 **`−3.61×10⁻³`**。真空蒸镀磷光敏化 OLED（`DMIC-TRZ` 主体、`1 wt%` 终端；黄色器件含 `12 wt% PO-01`，绿色器件含 `12 wt% Ir(ppy)₂(acac)`）在 1,000 cd/m² 下：  
     - `(P)-Ad-tph-endo`：EL `568 / 33 nm`，EQE 峰值 / 1,000 / 10,000 cd/m² = **`30.8% / 28.3% / 24.8%`**（`wiki:next2-ad-p-vac-*`）；  
     - `(M)-Ad-tph-endo`：EL `568 / 33 nm`，EQE = **`29.8% / 27.9% / 24.2%`**（`wiki:next2-ad-m-vac-*`）；对应 CPEL 峰 `587 nm`（须与 `Table 2` 总 EL 峰 `568 nm` 区分），`|g_EL|` 分别为 `1.0×10⁻³` 与 `0.9×10⁻³`；  
     - `Tbu-exo`：EL `530 / 27 nm`，EQE = **`30.4% / 29.3% / 21.0%`**（`wiki:next2-tbu-vac-*`）。另在 `0.5% Tbu-exo` 溶液加工顶发射器件中（1,000 cd/m²），EL 为 `532 / 21 nm`、CIE `(0.21, 0.75)`，电流效率峰值 / 1,000 / 10,000 cd/m² 为 `200.9 / 200.8 / 173.8 cd/A`（`Table 2`；正文同页另写作 `173.6 cd/A`）（`fan-2026-23cic-borylation` `[^5][^6]`）。  
   - **缺口标注**：`23cIC` 体系中具体的关环步骤反应条件/产率以及各外围位阻取代基改变如何定量翻转 `exo/endo` 比例与手性消旋能垒，**当前通道未记载该项**。

2. **双螺芴刚化吲哚咔唑双硼异构体：`32b-exo` / `23c-endo` / `32b-endo`（`fan-2026-spirofluorene-32b-23c`）**  
   - **构型与骨架延伸效应**：将两个螺芴刚化的 MR 单元与吲哚咔唑稠合得到三种异构体（DOI `10.1002/anie.5708575`）。室温 `1×10⁻⁵ M` 甲苯中按 `32b-exo` / `23c-endo` / `32b-endo` 排列：PL 峰 `524 / 541 / 565 nm`，FWHM `17 / 19 / 19 nm`，通氮 PLQY `95% / 94% / 94%`，`τDF` `24.1 / 48.0 / 32.7 μs`，估算 `k_RISC` `5.3×10⁴ / 2.6×10⁴ / 4.2×10⁴ s⁻¹`（`fan-2026-spirofluorene-32b-23c` `[^1][^2][^3]`）。  
   - **抗聚集与偶极取向**：`DMIC-TRZ` 膜由 `1 wt%` 增至 `6 wt%` 时，PL 峰/FWHM 分别由 `529/22`、`545/25`、`573/26 nm` 仅微移至 `531/23`、`547/26`、`575/28 nm`；`1 wt%` 膜水平跃迁偶极比例依次为 **`88.6% / 89.0% / 85.4%`**（`[^2][^5]`）。  
   - **器件与寿命（实测 vs 外推严格区分）**：均在 `DMIC-TRZ` + `1 wt%` 终端中分别配 `8 wt% Ir(ppy)₂(acac)`、`10 wt% Ir(mppy)₃`、`10 wt% PO-01`。1,000 cd/m² EL 为 `530/22`、`546/25`、`573/26 nm`；峰值 EQE 为 **`32.5% / 36.2% / 31.3%`**（原文第 9 页误把 `31.3%` 标给 `23c-endo`，Wiki 依 `Table 2` 归给 `32b-endo`），50,000 cd/m² 下仍保持 **`27.0% / 30.1% / 21.9%`**（摘要另写 `30.2%`）。其中 `23c-endo`（`Ir(mppy)₃` 敏化）在初始 **`10,000 cd/m²`** 下**实测 `LT90` = `242 h`**，按加速指数 **`1.70`** 外推至初始 **`1,000 cd/m²`** 得 **`12,128 h`**（`[^5][^6]`；原图 Fig. S44 / Table S3 未并入主文）。  
   - **缺口标注**：关于该双硼扩环路线具体的外围位阻取代基如何逐步引导关环方向与螺旋手性拆分细节，**当前通道未记载该项**。

### 2.2 后期直接双硼化扩环（`ν-DABNA-M` → `ν-DABNA-M-B-Mes`）：直接 vs 铂配合物磷光敏化 OLED 的效率–寿命权衡

Hao 等（*Nature Communications* 16 (2025), 8867；DOI `10.1038/s41467-025-63908-y`）对既有的二硼母核 **ν-DABNA-M** 实施后期直接双硼化，构建扩环深蓝发射体 **ν-DABNA-M-B-Mes**（`hao-2025-late-borylation` `[^1][^2][^3]`；`late-stage-borylation` `[^1]`）。检索台数据库 `desk8.sqlite3` 完整记录了两组直接器件与一组铂配合物磷光敏化器件的定量对照：

| 发光体 | 器件类型与发光层配方 | EL 峰（nm）@1,000 cd/m² | EL FWHM（nm）@1,000 cd/m² | 最大 EQE（%） | EQE @1,000 cd/m²（%） | EQE @10,000 cd/m²（%） | LT80 与初始亮度 | 实测 / 外推口径标记 | `record_id` 与 Wiki 出处 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **ν-DABNA-M**（母核） | 直接 OLED，`mCBP` 与 `DOBNA-Tol`／`1 wt%` 发射体 | **477** | **16** | **33.0** | **16.5** | 未记载 | **67 h** @ **`100 cd/m²`** | `record` 标 `方式未分`（Wiki 未细分是否直测） | `wiki:hao-d1-peak/width/eqe/q1000/lt80`；`hao-2025-late-borylation` `[^1]` |
| **ν-DABNA-M-B-Mes**（后期双硼化） | 直接 OLED，`mCBP` 与 `DOBNA-Tol`／`1 wt%` 发射体 | **467**（蓝移 **10 nm**） | **16**（保持不变） | **32.0** | **18.2** | 未记载 | **15 h** @ **`100 cd/m²`**（骤降至母核约 22.4%） | `record` 标 `方式未分`（Wiki 未细分是否直测） | `wiki:hao-d2-peak/width/eqe/q1000/lt80`；`hao-2025-late-borylation` `[^1]` |
| **ν-DABNA-M-B-Mes**（后期双硼化） | 磷光敏化 OLED，**`13 wt% PtON-TBBI`**／`1 wt%` 终端发射体（`record` 未复述主体名） | **467** | **17**（仅微宽 1 nm） | **25.6** | **23.7** | **20.2** | **16 h** @ **`1,000 cd/m²`** | **明确实测**（`method=明确实测`） | `wiki:hao-d3-peak/width/eqe/q1000/measured-q10000/measured-lt80`；`hao-2025-late-borylation` `[^3]` |
| **ν-DABNA-M-B-Mes**（后期双硼化） | 同上磷光敏化 OLED | （467） | （17） | （25.6） | （23.7） | （20.2） | **1,010 h** @ **`100 cd/m²`** | **亮度加速外推**（由 `1,000 cd/m²` 实测 `16 h` 按加速指数 **`n = 1.8`** 折算；`16 × 10¹·⁸ ≈ 1,010 h`） | `wiki:hao-d3-projected-lt80`；`hao-2025-late-borylation` `[^3]`；`oled-stability` |

- **截然不同的效率–寿命权衡**：  
  1. **在无敏化直接 OLED 中**：后期双硼化成功将 EL 峰从 `477 nm` 深蓝移 10 nm 至 **`467 nm`**，并完美保持 **`16 nm`** 超窄半峰宽；峰值 EQE 仅微降（`33.0%` → `32.0%`），高亮度 `1,000 cd/m²` EQE 反而小幅上升（`16.5%` → `18.2%`）。但 **LT80（初始 `100 cd/m²`）发生大幅恶化**，从 **`67 h` 断崖式降至 `15 h`**（下降约 77.6%）。  
  2. **在 `13 wt% PtON-TBBI` 磷光敏化 OLED 中**：虽然峰值 EQE 由直接器件的 `32.0%` 降至 **`25.6%`**、FWHM 微增 1 nm 至 **`17 nm`**，但效率滚降被显著压制——`1,000 cd/m²` EQE 升至 **`23.7%`**（相对直接器件 +5.5 个百分点），`10,000 cd/m²` 仍维持 **`20.2%`**；更重要的是，工作寿命实现逆转：**初始 `1,000 cd/m²` 实测 `LT80` 已达 `16 h`**（数值上已高于直接器件在低一个数量级初始亮度 `100 cd/m²` 下的 `15 h`），按加速指数 **`1.8`** 外推至同一基准 `100 cd/m²` 时达 **`1,010 h`**（相对直接器件的 `15 h` 放大约 67 倍，且显著超过母核直接器件的 `67 h`）。  
- **口径与缺口边界**：  
  1. 必须严格区分：`16 h @ 1,000 cd/m²` 为**实测值**，而 `1,010 h @ 100 cd/m²` 为按经验加速指数 **`1.8`** **外推折算值**，二者不可混作同一实测口径；且 `ν-DABNA-M` 与 `ν-DABNA-M-B-Mes` 在直接器件下的 `LT80`（`67 h` / `15 h` @ `100 cd/m²`）在 `record` 中标为 `方式未分`。  
  2. `ν-DABNA-M` 母核在相同 `13 wt% PtON-TBBI` 敏化器件中的对照数据、后期双硼化步骤的产率与位阻基团 `Mes` 引导扩环方向的反应条件/机理细节（含直接器件寿命下降的分子级降解机制），**当前通道未记载该项**。

---

## 三、后期无催化剂区域选择性酰化的反常条件与杂原子电子门槛

### 3.1 当前 Wiki 通道已收录的后期区域选择性酰化与氧桥替换对照证据

1. **DABNA 骨架后期区域选择性酰化并环（`matsumuro-2026-acylation`）**  
   - **分子演化与自旋轨道耦合放大**：Matsumuro 等（*Angewandte Chemie International Edition* 65 (2026), e2809640；DOI `10.1002/anie.2809640`）对硼基 MR 骨架 `p-tBu-DABNA` 实施后期区域选择性酰化得到中间体 `p-tBu-DABNA-CO`，再进一步构建羰基稠环深蓝发射体 **`p-tBu-DABNA-CO-TBP`**。文中计算的 `S₁–T₁` 自旋轨道耦合（SOC）依次为：**`p-tBu-DABNA` `0.046 cm⁻¹`** → **`p-tBu-DABNA-CO` `0.367 cm⁻¹`** → **`p-tBu-DABNA-CO-TBP` `0.434 cm⁻¹`**（放大近十倍，约 9.4×）（`matsumuro-2026-acylation` `[^1]`；`obn-obo-acylation-packing-blue` `[^1]`）。  
   - **薄膜光谱与超荧光器件**：**`p-tBu-DABNA-CO-TBP`** 在 `1 wt% PhCzBCz` 薄膜中的 PL 峰/FWHM 为 **`454 / 22 nm`**；采用 `PPF` 主体与 `m4TCzPhBN` 敏化剂的超荧光 OLED 中，EL 峰/FWHM 为 **`451 / 29 nm`**（`wiki:matsumuro-acylated-peak/width`），最大 EQE 为 **`27.9%`**（`wiki:matsumuro-acylated-max`），`100 cd/m²` 下为 **`19.6%`**（`wiki:matsumuro-acylated-100`），`1,000 cd/m²` 下为 **`11.6%`**（`wiki:matsumuro-acylated-1000`）（`matsumuro-2026-acylation` `[^3]`；`obn-obo-acylation-packing-blue` `[^1][^9]`）。

2. **氮桥替换为氧桥对光物理、电荷转移与光谱带宽的影响（`obn-obo-acylation-packing-blue`）**  
   - **控制变量对比（预印本 `BO-SAC` vs `BN-SAC`）**：将完全相同的螺环吖啶（SAC）强给体分别接在氧桥 BO 核与氮桥 BN 核上，室温甲苯发射峰恰好同为 `478 nm`，但 **BO-SAC** 因长程电荷转移（LRCT）成分更重，FWHM 达 **`53 nm`**、`ΔE_ST`（77 K 估算）高达 **`0.58 eV`**（推导 `k_RISC` **`0.18×10⁷ s⁻¹`**），而 **BN-SAC** 保持短程局域共振，FWHM 仅 **`20 nm`**、`ΔE_ST` **`0.08 eV`**（推导 `k_RISC` **`1.96×10⁷ s⁻¹`**）（`obn-obo-acylation-packing-blue` `[^5][^6]`；注：该体系无 OLED 数据）。  
   - **延伸/高掺杂氧桥对照**：不对称 `O–B–N–B–N` 分子 **ODBN** 稀甲苯为 `429 / 26 nm`（计算 `S₁–T₂` SOC `0.78 cm⁻¹`），掺入 `10 wt% DBFDPO` 直接器件后展宽至 `446 / 54 nm`（峰值 EQE `24.15%`，对比 `OBN` `15.7%`、`NBN` `23.02%`）；氧桥 **3TBO** / **5TBO**（`PPT: 30 wt%` 直接器件）同在 `484 nm` 发光，峰值/`1,000 cd/m²` EQE 为 `17.3%/10.3%` 对 `26.2%/16.7%`；堆积异构体 **BO-pMeCz** 在 `435 / 45 nm` 达 `31.75%` 峰值 EQE（邻/间位 `16.36% / 16.03%`）（`obn-obo-acylation-packing-blue` `[^2][^3][^7][^8]`）。（另有 `hu-2025-bno-carbonyl-rigidity`、`zheng-2025-co-bczbn-dabna`、`yu-2024-dpqao-lock-shield` 涉及羰基并环路线对照，其中 `DPQAO-M/F` 末步酰化分离收率为 `65.6% / 52.3%`，属不同母核 `synthesis-strategies`。）

### 3.2 问题核心合成条件与电子门槛机制的证据边界说明

针对第 3 问所询问的后期无催化剂区域选择性芳酰化底层反应参数与理论解释，经全面检索 Wiki 全部 1,369 篇词条及 `desk8.sqlite3` 全部 `record` / `chunk` 记录（`Fukui`、`避光`、`黑暗`、`室内光`、`AlCl₃` 均为 0 命中），**必须如实标注以下各项在当前授权通道中未记载**：

1. **最优酰化试剂种类**（如特定酰氯/酸酐或高活性芳酰化试剂的名称与当量）：**当前通道未记载该项**。  
2. **光照环境反常要求及暴露于室内光的后果**（如是否须严格避光、室温或室内光下发生何种分解/副反应/产率损失）：**当前通道未记载该项**。  
3. **路易斯酸催化剂要求及加入传统路易斯酸催化剂的后果**（如无催化剂条件下是否优于 `AlCl₃` / `FeCl₃` / `TiCl₄` 等，以及加入后是否引发络合失活、去硼化、副位点酰化或聚合等）：**当前通道未记载该项**。  
4. **将母核氮桥原子逐个替换为氧原子（`BN` → `OBN` → `OBO` 类）后的反应温度与分离产率断崖式变化数值**：**当前通道未记载该项**。  
5. **上述反应活性门槛对应的前线轨道（HOMO 能级与分布）与局部亲核位点（Fukui 函数 $f^-$）量化计算根源**：**当前通道未记载该项**。

---

## 四、可核查证据汇总与通道缺口清单

| 子问题 | Wiki 中已核查核心出处（`slug` + `[^n]` / `record_id`） | 当前 Arm B 通道明确未记载的底层细分项 |
| --- | --- | --- |
| **1. 条件分流、内外硼化、非经典断键与 nm/eV/`k_RISC` 对比** | `lee-2026-bn-gyr-one-pot` `[^2]`–`[^7]`（`wiki:lee-bngyr-*`, `xlsx:实验性质:28393–28480`）；`yang-2026-bntph-borylation` `[^1]`–`[^7]`；`keshri-2025-accz` `[^1]`–`[^3]`（`wiki:accz-2wt-*`）；`keshri-accz3-macrocycles` `[^1]`（`wiki:keshri-accz3-macrocycles-1/2/4/5/6/8`）；`divergent-synthesis` `[^1]`–`[^3]`；`regioselective-borylation` `[^1]` | `ACCz` 的 `BCl₃`/`BBr₃`/`BI₃` 试剂翻转条件与产率；强亲电三卤化硼诱导外围成环的非经典 C–C 断键机理；`in-B-ACCz` vs `ex-B-ACCz` 的 PL FWHM（nm vs eV）与 `k_RISC` 倍数；`yang-2026-bntph-borylation` 各温度定量产率分布；`IDCz-Br` 合成 SI 细节与中间体实证路径 |
| **2. 位阻引导 `exo/endo`/手性与后期双硼化的效率–寿命权衡** | `fan-2026-23cic-borylation` `[^1]`–`[^6]`（`wiki:next2-*`）；`fan-2026-spirofluorene-32b-23c` `[^1]`–`[^6]`；`chiral-perturbation` `[^3][^4]`；`hao-2025-late-borylation` `[^1]`–`[^3]`（`wiki:hao-d1/d2/d3-*`）；`late-stage-borylation` `[^1]`；`oled-stability` | `23cIC` / 双螺芴体系位阻引导关环方向与手性消旋/分离的合成条件与产率；`ν-DABNA-M` → `ν-DABNA-M-B-Mes` 后期双硼化的反应条件/产率、`ν-DABNA-M` 同条件 PtON-TBBI 敏化对照、直接器件 LT80 `67/15 h` 的实测/外推标签细分与分子降解路径 |
| **3. 后期无催化区域选择性酰化的反常条件与氧替换门槛** | `matsumuro-2026-acylation` `[^1]`–`[^3]`（`wiki:matsumuro-acylated-*`）；`obn-obo-acylation-packing-blue` `[^1]`–`[^9]`；`synthesis-strategies` | 最优芳酰化试剂种类；光照/避光条件及室内光副反应；传统路易斯酸催化剂加入后果；逐个 N→O 替换时的反应温度与分离产率断崖变化；前线轨道与 Fukui 函数亲核位点数值 |