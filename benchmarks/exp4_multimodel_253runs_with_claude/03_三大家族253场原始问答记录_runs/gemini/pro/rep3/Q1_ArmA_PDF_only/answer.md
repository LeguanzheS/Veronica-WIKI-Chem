基于原始 PDF 文献库（Arm A：仅使用 `literature.sqlite3` 与 `research-pdf` 原始 PDF 字节核查），以下从**激发态循环动力学与参数可辨识性**、**含硒直接发光 OLED 成环拓扑与寿命分化**、以及**电致发光与光化学上转换反向筛选及双通道鉴别**三个层面系统作答。所有数据均标注精确实验/计算口径、测量条件、归一化约定与可核查 `file_id` + PDF 电子页码/表号。

---

### 一、微观 $k_{\mathrm{RISC}}$ 跃升与宏观延迟寿命/荧光产率的背离及代数可辨识性陷阱

#### 1.1 配对实验体系中的“$k_{\mathrm{RISC}}$ 剧增—$\tau_{\mathrm{DF}}$ 温缩—$\Phi_{\mathrm{PL}}$ 停滞/器件崩塌”现象

多组同主体配对实验证实，在硼氮（及硼羰）MR-TADF 体系中引入重原子（S/Se、Cl/Br）可在 $\Delta E_{\mathrm{ST}}$ 基本不变的前提下大幅提升自旋轨道耦合（SOC），使表观 $k_{\mathrm{RISC}}$ 跃升数倍至逾百倍，但有效延迟荧光寿命 $\tau_{\mathrm{DF}}$ 往往仅缩短 2–4 倍；在溴取代体系中，甚至出现单分子 $\Phi_{\mathrm{PL}}$ 停滞、直接电致发光效率与最大亮度严重崩塌。

| 体系与测试口径（出处） | 化合物 | $\Delta E_{\mathrm{ST}}$ (eV) | $\Phi_{\mathrm{PL}}$ / $\Phi_{\mathrm{PF}}$ / $\Phi_{\mathrm{DF}}$ (%) | $\tau_{\mathrm{PF}}$ (ns) | $\tau_{\mathrm{DF}}$ ($\mu$s) | $k_{\mathrm{r}}^{\mathrm{S}}$ ($\mathrm{s}^{-1}$) | $k_{\mathrm{ISC}}$ ($\mathrm{s}^{-1}$) | $k_{\mathrm{RISC}}$ ($\mathrm{s}^{-1}$) | 关键对比倍率 |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **O/S/Se 同主体配对**<br>1 wt% DMIC-TRZ 薄膜<br>(`2989b98a286aaa27dcbc`, PDF p.3, Table 1) | `2PXZBN` | 0.15 | 71 / 43* / 28 | 5.2 | 38.1 | $8.2\times10^7$ | $0.75\times10^8$ | $0.043\times10^6$ | 基准（O） |
| 同上 | `2PTZBN` | 0.13 | 91 / 23* / 68 | 5.1 | 20.7 | $4.5\times10^7$ | $1.5\times10^8$ | $0.19\times10^6$ | vs O: $k_{\mathrm{RISC}}$ 4.4×, $\tau_{\mathrm{DF}}$ ÷1.84 |
| 同上 | `BNSSe` | 0.12 | 99 / 13* / 86 | 3.0 | 12.7 | $4.3\times10^7$ | $2.9\times10^8$ | $0.60\times10^6$ | vs S: $k_{\mathrm{RISC}}$ 3.2×, $\tau_{\mathrm{DF}}$ ÷1.63 |
| 同上 | `BNSeSe` | 0.14 | 100 / 5* / 95 | 1.9 | 9.9 | $2.6\times10^7$ | $4.9\times10^8$ | $2.0\times10^6$ | vs O: $k_{\mathrm{RISC}}$ **46.5×**, $\tau_{\mathrm{DF}}$ 仅 ÷**3.85**；<br>vs S: $k_{\mathrm{RISC}}$ **10.5×**, $\tau_{\mathrm{DF}}$ 仅 ÷**2.09** |
| **H/Cl/Br 同主体配对**<br>10 wt% DPEPO 薄膜<br>(`0e468db24001309fe67d`, PDF p.4, Tables 2–3) | `MR` | 0.13<br>(Tol: 0.14) | 75 / 70 / 5 | 4.6 | 39 | $1.5\times10^8$ | $1.6\times10^7$ | $2.8\times10^4$ | 基准（$k_{\mathrm{IC}}=5.0\times10^7\ \mathrm{s}^{-1}$） |
| 同上 | `Cl-MR` | 0.13<br>(Tol: 0.14) | 85 / 51 / 34 | 4.1 | 17 | $1.2\times10^8$ | $9.8\times10^7$ | $9.8\times10^4$ | vs MR: $k_{\mathrm{RISC}}$ **3.5×**, $\tau_{\mathrm{DF}}$ ÷**2.29** ($k_{\mathrm{IC}}=2.2\times10^7$) |
| 同上 | `Br-MR` | 0.13<br>(Tol: 0.14) | **76** / **13** / **63** | 1.0 | 9.9 | $1.3\times10^8$ | $8.3\times10^8$ | $5.9\times10^5$ | vs MR: $k_{\mathrm{RISC}}$ **21.1×**, $k_{\mathrm{ISC}}$ **51.9×**, $\tau_{\mathrm{DF}}$ 仅 ÷**3.94** ($k_{\mathrm{IC}}=4.1\times10^7$)；<br>vs Cl-MR: $k_{\mathrm{RISC}}$ **6.0×**, $\tau_{\mathrm{DF}}$ 仅 ÷**1.72** |
| **S/Se 五元稠合配对**<br>溶液/动力学建模口径<br>(`6eff8b7628823bf0a05a`, PDF p.6) | `BCzS-G` | —† | —† | 5.1 | 56 | —† | —† | $8.0\times10^4$ | 基准（S） |
| 同上 | `BCzSe-G` | —† | $\Phi_p=0.3\%$, $\Phi_d=99\%$ | 0.7 | 19 | $5.0\times10^6$ | —† | **$1.5\times10^7$** | vs S: $k_{\mathrm{RISC}}$ **187.5×**, $\tau_{\mathrm{DF}}$ 仅 ÷**2.95**（$k_{\mathrm{RISC}}>k_{\mathrm{r}}$） |
| **O/Se 外围六元环配对**<br>5 wt% DMIC-TRZ 薄膜<br>(`6b264a18a201b1befbba`, PDF p.4, Table 1) | `BN-XTO` | 0.08 | 93 / 54* / 39 | 7.1 | 57.1 | $7.6\times10^7$ | $5.9\times10^7$ | $0.30\times10^5$ | 基准（$k_{\mathrm{nr}}^{\mathrm{S}}=5.7\times10^6\ \mathrm{s}^{-1}$） |
| 同上 | `BN-STO` | 0.13 | 96 / 31* / 65 | 5.4 | 25.3 | $5.7\times10^7$ | $12.5\times10^7$ | $1.2\times10^5$ | vs O: $k_{\mathrm{RISC}}$ **4.0×**, $\tau_{\mathrm{DF}}$ ÷**2.26** ($k_{\mathrm{nr}}^{\mathrm{S}}=2.4\times10^6$) |

> *注：$\Phi_{\mathrm{PF}} = \Phi_{\mathrm{PL}} - \Phi_{\mathrm{TADF}}$ 为由原文两项差值推导；† `6eff8b7628823bf0a05a` PDF p.6 的 `Table 1` 未被 PDF 文本层提取完整，故仅引用 p.6 正文明确给出的数值，未填项视为当前通道未完整记载。另需说明：在 `0107` (`2989b98a286aaa27dcbc`, PDF p.3) 中，`BNSSe` 与 `BNSeSe` 的 PySOC 计算显示 $\langle\mathrm{S}_1|\hat{H}_{\mathrm{SOC}}|\mathrm{T}_1\rangle$ 分别达 **4.654** 与 **6.043 $\mathrm{cm}^{-1}$**（远高于 `2PXZBN` 的 0.070 和 `2PTZBN` 的 0.030 $\mathrm{cm}^{-1}$），$\langle\mathrm{S}_1|\hat{H}_{\mathrm{SOC}}|\mathrm{T}_2\rangle$ / $\langle\mathrm{S}_1|\hat{H}_{\mathrm{SOC}}|\mathrm{T}_3\rangle$ 更是高达 **84.46 / 95.75**（`BNSSe`）和 **112.7 / 235.1 $\mathrm{cm}^{-1}$**（`BNSeSe`），而 `2PTZBN` 仅为 1.003 / 1.351 $\mathrm{cm}^{-1}$。在另一组空间穿透（through-space）溴取代配对 `PCP-tCzBN` $\to$ `po-PCP-tCzBN-Br` / `pm-PCP-tCzBN-Br` 中，$k_{\mathrm{RISC}}$ 从 $2.79\times10^4\ \mathrm{s}^{-1}$ 增至 $5.29\times10^4$ 与 $4.1\times10^4\ \mathrm{s}^{-1}$（`8609995bf8ba053503cb`, PDF p.1, p.5）。*

- **溴取代的直接 OLED 崩塌实证**：在 `0e468db24001309fe67d`（PDF p.5–6, Table 4）中，同结构器件（ITO/NPB 80 nm/TCTA 20 nm/mCBP 30 nm/DPEPO:emitter 20 nm/TPBi 30 nm/LiF 1 nm/Al 100 nm）下：
  - `MR`（10 wt%）：$V_{\mathrm{on}}=4.0\ \mathrm{V}$，$\lambda_{\max}=456\ \mathrm{nm}$，FWHM = 30 nm，$\mathrm{EQE}_{\max}=16\%$（原文表注误印为 `at 1 cd m-1`，应指低亮度口径），$L_{\max}=732\ \mathrm{cd\ m}^{-2}$，CIE (0.14, 0.08)，C–H BDE = **4.82 / 4.82 / 4.83 eV**，$T_d = 384\ ^\circ\mathrm{C}$。
  - `Cl-MR`（10 wt%）：$V_{\mathrm{on}}=4.2\ \mathrm{V}$，$\lambda_{\max}=472\ \mathrm{nm}$，FWHM = 30 nm，$\mathrm{EQE}_{\max}=17\%$，$L_{\max}=209\ \mathrm{cd\ m}^{-2}$，CIE (0.12, 0.19)，C–Cl BDE = **3.97 / 3.93 / 3.96 eV**，$T_d = 450\ ^\circ\mathrm{C}$。
  - `Br-MR`（**注意掺杂浓度口径差异：因亮度极低被迫提高至 20 wt%**）：$V_{\mathrm{on}}=5.0\ \mathrm{V}$，$\lambda_{\max}=476\ \mathrm{nm}$，FWHM = 39 nm，$\mathrm{EQE}_{\max}$ 崩塌至 **4.2%**，$L_{\max}$ 暴跌至 **10.3 $\mathrm{cd\ m}^{-2}$**，CIE (0.14, 0.25)，C–Br BDE = **3.13 / 3.07 / 3.11 eV**，$T_d = 420\ ^\circ\mathrm{C}$。可见热失重温度 $T_d$ 并未下降，崩塌主因在于 C–Br 均裂键能（约 3.1 eV）已逼近自身激发态能量（薄膜 $S_1=2.71\ \mathrm{eV}$、溶液 $S_1=2.79\ \mathrm{eV}$，PDF p.4, Table 2），在 $\ge 5\ \mathrm{V}$ 下高能激子累积诱发化学键解离，导致像素随时间迅速衰减难以测量（PDF p.5）。
  - 在另一组外围溴取代体系 `Mes3-DiKTa` vs `dBr-tBu-DiKTa` / `tBr-DiKTa` 中（`5d23bee87bfc39ee615a`, PDF p.8–9），溴代还同时削弱空间位阻屏蔽、诱发客体–客体聚集淬灭（zeonex 中 `dBr-tBu-DiKTa` 随浓度 1→4 wt% 延迟寿命大幅缩短），叠加较弱 C–Br 键降解，导致 OLED 在 500 $\mathrm{cd\ m}^{-2}$（4 $\mathrm{mA\ cm}^{-2}$, 两者 $\mathrm{EQE}_{500}=6\%$ 交叉点）以上时溴代器件滚降急剧恶化。

#### 1.2 动力学定量解释：$k_{\mathrm{r}}^{\mathrm{S}}$、$k_{\mathrm{ISC}}$ 与 $\mathrm{S}_1\leftrightarrow\mathrm{T}_1$ 循环逃逸概率

1. **单重态分支比反转与“无效空转循环”**：
   - 在 `MR → Cl-MR → Br-MR`（`0e468db24001309fe67d`, PDF p.4 Table 3 & p.5）中，作者定义 $\Phi_{\mathrm{r}}^{\mathrm{S}} = k_{\mathrm{r}}^{\mathrm{S}}/\Sigma k$、$\Phi_{\mathrm{IC}} = k_{\mathrm{IC}}/\Sigma k$、$\Phi_{\mathrm{ISC}} = k_{\mathrm{ISC}}/\Sigma k$，并在 $\Phi_{\mathrm{RISC}}=1$ 假设下统计了由 $\mathrm{T}_1$ 经 RISC 返回 $\mathrm{S}_1$ 后的二次命运概率：
     - `MR`：$\Phi_{\mathrm{r}}^{\mathrm{S}}=70\%$、$\Phi_{\mathrm{IC}}=23\%$、$\Phi_{\mathrm{ISC}}=7\%$；回流后辐射概率 $\Phi_{\mathrm{r}}^{\mathrm{S}}\Phi_{\mathrm{ISC}}=5\%$，内转换 $\Phi_{\mathrm{IC}}\Phi_{\mathrm{ISC}}=1.7\%$，**再次返回 $\mathrm{T}_1$ 的概率 $\Phi_{\mathrm{ISC}}^2=0.55\%$**。
     - `Cl-MR`：$\Phi_{\mathrm{r}}^{\mathrm{S}}=51\%$、$\Phi_{\mathrm{IC}}=9\%$、$\Phi_{\mathrm{ISC}}=40\%$；回流后 $\Phi_{\mathrm{r}}^{\mathrm{S}}\Phi_{\mathrm{ISC}}=20\%$（4× MR），$\Phi_{\mathrm{IC}}\Phi_{\mathrm{ISC}}=3.6\%$（2.1×），$\Phi_{\mathrm{ISC}}^2=16\%$（29×）。由于动力学速率相对均衡，总 $\Phi_{\mathrm{PL}}$ 得以提升 +10%（75%→85%）。
     - `Br-MR`：$k_{\mathrm{ISC}}$ 剧增至 $8.3\times10^8\ \mathrm{s}^{-1}$（**51.9× MR**），而 $k_{\mathrm{r}}^{\mathrm{S}}$ 停滞在 $1.3\times10^8\ \mathrm{s}^{-1}$，导致 $\Phi_{\mathrm{r}}^{\mathrm{S}}$ 骤降至 **13%**、$\Phi_{\mathrm{IC}}=4\%$、$\Phi_{\mathrm{ISC}}$ 飙升至 **83%**！由 $\mathrm{T}_1$ 返回 $\mathrm{S}_1$ 后，辐射逃逸仅 $\Phi_{\mathrm{r}}^{\mathrm{S}}\Phi_{\mathrm{ISC}}=11\%$（2.2× MR），**高达 69%（$\Phi_{\mathrm{ISC}}^2$，125× MR）再次被拉回 $\mathrm{T}_1$**。因此大量激子被“锁死”在反复的 $\mathrm{S}_1\leftrightarrow\mathrm{T}_1$ 循环中，未能转化为更高总 $\Phi_{\mathrm{PL}}$（停滞于 76%），却延长了激子在化学脆弱激发态停留的总暴露风险。
2. **有效延迟速率公式与 $\tau_{\mathrm{DF}}$ 背离的定量核验**：
   - 在经典稳态近似（$\Phi_{\mathrm{RISC}}\approx 1$、$k_{\mathrm{p}}\gg k_{\mathrm{d}}$）下，宏观延迟荧光衰减速率 $k_{\mathrm{DF}} = 1/\tau_{\mathrm{DF}}$ 并非等于 $k_{\mathrm{RISC}}$，而是等于 $k_{\mathrm{RISC}}$ 与单重态**单次逃逸概率** $p_{\mathrm{esc}} = \Phi_{\mathrm{r}}^{\mathrm{S}} + \Phi_{\mathrm{IC}} = 1 - \Phi_{\mathrm{ISC}}$ 的乘积（即每循环一次真正通过辐射或 IC 离开 $\mathrm{S}_1\leftrightarrow\mathrm{T}_1$ 闭环的概率）：
     $$k_{\mathrm{DF}} = \tau_{\mathrm{DF}}^{-1} \approx k_{\mathrm{RISC}} \cdot (1 - \Phi_{\mathrm{ISC}}) = k_{\mathrm{RISC}} \cdot \frac{k_{\mathrm{r}}^{\mathrm{S}} + k_{\mathrm{IC}}}{k_{\mathrm{r}}^{\mathrm{S}} + k_{\mathrm{IC}} + k_{\mathrm{ISC}}}$$
   - 将表 1 与表 3 实测数据代入（以下乘积为基于原文数据计算的核验值）：
     - **`2PTZBN → BNSSe → BNSeSe`**（`2989b98a286aaa27dcbc`, PDF p.3 Table 1，$\Phi_{\mathrm{PL}}\approx 91\text{–}100\%$，近似 $p_{\mathrm{esc}}\approx k_{\mathrm{r}}^{\mathrm{S}}/(k_{\mathrm{r}}^{\mathrm{S}}+k_{\mathrm{ISC}})$）：$k_{\mathrm{r}}^{\mathrm{S}}$ 从 $4.5\times10^7$ 降至 $2.6\times10^7\ \mathrm{s}^{-1}$，同时 $k_{\mathrm{ISC}}$ 从 $1.5\times10^8$ 增至 $4.9\times10^8\ \mathrm{s}^{-1}$，使 $p_{\mathrm{esc}}$ 从 **0.231** 跌至 **0.129** 再跌至 **0.050**（平均循环次数 $N_{\mathrm{cyc}} = 1/p_{\mathrm{esc}}$ 从 **4.3 次 → 7.7 次 → 20 次**）。结果 $k_{\mathrm{RISC}}\cdot p_{\mathrm{esc}}$ 分别为 $4.38\times10^4$、$7.75\times10^4$、$1.00\times10^5\ \mathrm{s}^{-1}$，对应 $\tau_{\mathrm{DF}} = 22.8 / 12.9 / 10.0\ \mu\mathrm{s}$（实测 **20.7 / 12.7 / 9.9 $\mu$s**）——$k_{\mathrm{RISC}}$ 的 **10.5 倍** 增长被 $p_{\mathrm{esc}}$ 的 **4.6 倍** 塌缩抵消，最终 $\tau_{\mathrm{DF}}$ 仅缩短 **2.09 倍**。
     - **`MR → Cl-MR → Br-MR`**（`0e468db24001309fe67d`, PDF p.4 Table 3）：$p_{\mathrm{esc}} = \Phi_{\mathrm{r}}^{\mathrm{S}}+\Phi_{\mathrm{IC}}$ 从 **0.93 → 0.60 → 0.17**（缩减 **5.47 倍**），$k_{\mathrm{RISC}}\cdot p_{\mathrm{esc}}$ 分别给出 $2.60\times10^4$、$5.88\times10^4$、$1.003\times10^5\ \mathrm{s}^{-1}$，对应 $\tau_{\mathrm{DF}} = 38.4 / 17.0 / 9.97\ \mu\mathrm{s}$（实测 **39 / 17 / 9.9 $\mu$s**）——$k_{\mathrm{RISC}}$ 的 **21.1 倍** 跃升被 $p_{\mathrm{esc}}$ 的 **5.47 倍** 缩减大半抵消，$\tau_{\mathrm{DF}}$ 仅缩短 **3.94 倍**。
   - **滚降品质因数（FOM）视角**：Diesing 等人在 *Nature*（`a6a118db20279ef9b2b3`, PDF p.3 Eq. 3）及 Chen 等人（`2a8a81975f8312607fde`, PDF p.5 Eq. 3）指出，在 $k_{\mathrm{r}}^{\mathrm{T}}=0$ 近似下，决定电致发光滚降（$J_{90}$）的核心指标不是单独的 $k_{\mathrm{RISC}}$（相关性 $\rho=0.638$），而是品质因数（$\rho=0.700$）：
     $$\mathrm{FOM} = k_{\mathrm{r}}^{\mathrm{S}} K_{\mathrm{eq}} = \frac{4 k_{\mathrm{r}}^{\mathrm{S}} k_{\mathrm{RISC}}}{3 k_{\mathrm{r}}^{\mathrm{S}} + 4 k_{\mathrm{ISC}}}$$
     当重原子引入使 $k_{\mathrm{ISC}}\gg k_{\mathrm{r}}^{\mathrm{S}}$ 时，FOM 退化为 $\approx k_{\mathrm{r}}^{\mathrm{S}} k_{\mathrm{RISC}} / k_{\mathrm{ISC}}$；若 $k_{\mathrm{ISC}}$ 同步暴增且 $k_{\mathrm{r}}^{\mathrm{S}}$ 下滑，则器件抑制 $\mathrm{T}_1$ 累积与滚降的净收益远低于 $k_{\mathrm{RISC}}$ 的表观倍数。

#### 1.3 用表观反推速率验证“循环抵消模型”时的参数代数依赖（可辨识性）陷阱

上述 $k_{\mathrm{RISC}}\cdot p_{\mathrm{esc}} \approx 1/\tau_{\mathrm{DF}}$ 的“精确吻合”**不能作为循环抵消模型的独立实验证明**，因为它面临严重的**代数循环依赖与欠定可辨识性陷阱**：
1. **反推公式自带代数恒等式**：常规文献（如 `0e468db24001309fe67d` PDF p.5 假定 $\Phi_{\mathrm{RISC}}=1$；`b914c796a35ec47149d9` PDF p.54 Eq. 3-2 至 3-3 假定 $k_{\mathrm{IC}}\ll k_{\mathrm{r}}$ 并以 $k_{\mathrm{nr}}^{\mathrm{T}}$ 为主要损耗通道）仅从瞬态 PL 与稳态积分球测得 **4 个观测量**（$\tau_{\mathrm{PF}}, \tau_{\mathrm{DF}}, \Phi_{\mathrm{PF}}, \Phi_{\mathrm{DF}}$），却试图确定至少 **5–6 个基元速率常数**（$k_{\mathrm{r}}^{\mathrm{S}}, k_{\mathrm{IC}}, k_{\mathrm{ISC}}, k_{\mathrm{RISC}}, k_{\mathrm{r}}^{\mathrm{T}}, k_{\mathrm{nr}}^{\mathrm{T}}$）。在典型封闭近似公式 $k_{\mathrm{RISC}} = \frac{k_{\mathrm{p}} k_{\mathrm{d}}}{k_{\mathrm{ISC}}} \cdot \frac{\Phi_{\mathrm{DF}}}{\Phi_{\mathrm{PF}}}$ 中，若进一步代回 $k_{\mathrm{ISC}} = k_{\mathrm{p}}\Phi_{\mathrm{ISC}}$ 与 $\Phi_{\mathrm{RISC}}=1$ 条件下的 $\Phi_{\mathrm{DF}} = \Phi_{\mathrm{ISC}}(\Phi_{\mathrm{r}}^{\mathrm{S}}+\Phi_{\mathrm{IC}})$？（精确地，在 $\Phi_{\mathrm{DF}} = \frac{\Phi_{\mathrm{ISC}}\Phi_{\mathrm{r}}^{\mathrm{S}}}{1-\Phi_{\mathrm{ISC}}}$ 下），$k_{\mathrm{p}}$ 与 $\Phi_{\mathrm{r}}^{\mathrm{S}}$ 约去，直接退化为代数恒等式：
   $$k_{\mathrm{RISC}} \cdot (1 - \Phi_{\mathrm{ISC}}) \equiv k_{\mathrm{d}} = \tau_{\mathrm{DF}}^{-1}$$
   也就是说，**先用 $(\tau_{\mathrm{DF}}, \Phi_{\mathrm{PF}}, \Phi_{\mathrm{DF}})$ 反推出 $k_{\mathrm{RISC}}$，再把反推出的 $k_{\mathrm{RISC}}$ 和 $p_{\mathrm{esc}}$ 相乘去“验证” $\tau_{\mathrm{DF}}$ 只缩短 2–3 倍，在数学上是同义反复（循环论证）**。
2. **闭合假设不可独立检验与高 $k_{\mathrm{RISC}}$ 近似失效**：在 $k_{\mathrm{nr}}^{\mathrm{T}}$ 不可忽略时，强制设 $\Phi_{\mathrm{RISC}}=1$ 会系统性偏置 $k_{\mathrm{RISC}}$ 与 $k_{\mathrm{IC}}$；而强制设 $k_{\mathrm{IC}}=0$（如 `1498` Eq. 3-2/3-3）则会将单重态内转换损失全部误归于 $k_{\mathrm{ISC}}$ 与 $k_{\mathrm{nr}}^{\mathrm{T}}$。此外，当 $k_{\mathrm{RISC}}$ 逼近或超过 $k_{\mathrm{r}}^{\mathrm{S}}$（如 `BCzSe-G`：$k_{\mathrm{RISC}}=1.5\times10^7\ \mathrm{s}^{-1} > k_{\mathrm{r}}=5.0\times10^6\ \mathrm{s}^{-1}$），传统稳态/快慢双指数分离近似本身即告失效（`6eff8b7628823bf0a05a` PDF p.6 明确指出 *"conventional kinetic approximations are no longer applicable"*）。
3. **破除简并的实验前提**：必须引入**独立于瞬态荧光的外部观测量**，例如纳秒瞬态吸收光谱（ns-TAS）直接追踪 $^3\mathrm{M}^*$ 浓度与寿命、单重态氧产率 $\Phi_{\Delta}$ 或三重态猝灭实验独立测定 $\Phi_{\mathrm{ISC}}$、变温 TRPL 及非近似的耦合微分方程全局拟合。

---

### 二、含硒直接发光 OLED 的成环拓扑、键能/芳香性机理与运行寿命分化

当硒原子以不同成环拓扑接入 MR-TADF 骨架时，直接发光 OLED 的工作寿命（$\mathrm{LT}_{50}$）跨越了 **3 个数量级（约 4 h $\to$ 35 h $\to$ 1341 h）**。

#### 2.1 三类典型成环拓扑的定量对比（含理论键能与芳香性）

| 成环拓扑类别 | 代表分子 | 环芳香性 `NICS(0)`<br>(B3LYP/6-31G*) | 基态 C–Se BDE<br>($\mathrm{kJ\ mol}^{-1}$) | 三重态 C–Se TBDE<br>(eV, Table S10) | 器件效率<br>$\mathrm{EQE}_{\max}/\mathrm{EQE}_{1000}/\mathrm{EQE}_{10000}$ (%) | 实测寿命（标明终点与 $L_0$） | 出处 (`file_id` + PDF 页/表) |
| :--- | :--- | :---: | :---: | :---: | :---: | :--- | :--- |
| **母核内嵌折叠六元吩硒嗪环 (PSeZ)** | `BNSSe` | −0.06<br>（非芳香性，PSeZ 单元） | **126.4**<br>（PSeZ 单元） | **0.631 / 0.994** | 35.7 / 32.0 / 18.9<br>（1 wt% DMIC-TRZ） | **$\mathrm{LT}_{50}=4.8\ \mathrm{h}$**<br>（$L_0=1000\ \mathrm{cd\ m}^{-2}$）* | 效率：`2989b98a286aaa27dcbc` p.5 Table 2；<br>TBDE/LT50：`6b264a18a201b1befbba` p.6；<br>NICS/BDE：`e112c88102df02a4da65` p.2 |
| 同上 | `BNSeSe` | −0.06<br>（PSeZ 单元） | **126.4**<br>（PSeZ 单元） | **0.619 / 0.983** | 36.8 / 34.0 / 21.9<br>（1 wt% DMIC-TRZ） | **$\mathrm{LT}_{50}=4.1\ \mathrm{h}$**<br>（$L_0=1000\ \mathrm{cd\ m}^{-2}$）* | 同上（另 `0137` p.6 亦报告其比 `BN-STO` 短 8.5×） |
| 同上（异构 N–*p*–N 母核） | `PSeZBN2` | —（当前通道未单独测算） | — | — | 29.5 / 29.0 / 25.1<br>（5 wt% DMIC-TRZ；100,000 $\mathrm{cd\ m}^{-2}$ 仍 15.1%，$L_{\max}=159,300$） | **$\mathrm{LT}_{50}=41\ \mathrm{h}$**<br>（$L_0=1000\ \mathrm{cd\ m}^{-2}$，综述转引） | 效率：`6c53d8d7a70c74d042cd` p.11；<br>LT50：`f76548dd34dd85b38431` p.18 |
| **外围六元含硒酮环（硒氧杂蒽酮环 STO）**† | `BN-STO`<br>（对照氧环 `BN-XTO`） | **+1.19**<br>（非芳香性，STO；另有 `BSe` 为 +0.38） | **166.9**<br>（STO；另 `BSe` 为 169.1） | **1.584 / 1.178**<br>（对照 `BN-XTO` C–O：**2.272 / 1.815**） | **40.1 / 28.1 / —**<br>（5 wt% DMIC-TRZ，$\mathrm{EQE}_{100}=39.0\%$，$L_{\max}=93,313$；`BN-XTO` 37.3/18.6%） | **$\mathrm{LT}_{50}=35\ \mathrm{h}$**<br>（对照 `BN-XTO` **354 h**，$L_0=1000\ \mathrm{cd\ m}^{-2}$） | 效率/LT50/TBDE：`6b264a18a201b1befbba` p.5 Table 2, p.6；<br>NICS/BDE：`e112c88102df02a4da65` p.2 |
| **稠合平面五元二苯并硒吩环 (DBSe)** | `DBSe-BN`<br>（二元直接发光） | **−6.87**<br>（典型芳香六隅体） | **277.9**<br>（DBSe 单元） | —（当前通道未列 DBSe-BN TBDE 数值） | **38.8 / 33.7 / 25.5**<br>（$\mathrm{EQE}_{100}=37.4\%$，CIE 0.18, 0.73，FWHM 24 nm） | **实测 $\mathrm{LT}_{50}=1341\ \mathrm{h}$**<br>（$L_0=1000\ \mathrm{cd\ m}^{-2}$） | `e112c88102df02a4da65` p.2, p.5–7, Tables 1–2 |
| 同上（磷光敏化三元） | `DBSe-BN` + `Ir(ppy)3` | −6.87 | 277.9 | — | 33.4 / 30.5 / —<br>（$\mathrm{EQE}_{100}=32.7\%$，CIE 0.22, 0.71） | **实测 $\mathrm{LT}_{90}=17\ \mathrm{h}$ / $\mathrm{LT}_{50}=318\ \mathrm{h}$**（$L_0=5000\ \mathrm{cd\ m}^{-2}$）；**外推 $\mathrm{LT}_{50}=5310\ \mathrm{h}$**（$L_0=1000$，假设 $n=1.75$） | `e112c88102df02a4da65` p.1, p.7 Table 2 |
| 五元 DBSe 稠合拓展系列（**注意指标为 $\mathrm{LT}_{80}$**） | `BCzSe-G` / `-Y` / `-R`<br>（对照 `BCzS-G`） | — | — | — | 绿 33.2/30.3/21.8（523 nm）；黄 30.5/28.7/20.3（551 nm）；红 33.6/26.7/13.3（595 nm） | **$\mathrm{LT}_{80}=127\ \mathrm{h}$ (G) / $317\ \mathrm{h}$ (Y) / $438\ \mathrm{h}$ (R)**（对照 `BCzS-G`: **104 h**，$L_0=1000\ \mathrm{cd\ m}^{-2}$） | `6eff8b7628823bf0a05a` p.7 Table 2 |
| 苯并硒吩并咔唑五元环（**HF 器件，$\mathrm{LT}_{80}$**） | `tSeCzBN`<br>（对照 `tBTCzBN` / `DtBuCzB`） | — | — | — | 二元 37.1/31.7/—（504 nm）；HF 21.7%（494 nm，FWHM 25 nm） | **HF $\mathrm{LT}_{80}=107.0\ \mathrm{h}$**（对照 `tBTCzBN` **128.3 h**、`DtBuCzB` **41.2 h**，$L_0=1000\ \mathrm{cd\ m}^{-2}$） | `2a8a81975f8312607fde` p.13, p.15–16 |
| 含螺/位阻硫硒修饰（**注意 $L_0=200$**） | `BN-FLS` / `BN-FLSe` / `BN-FLSSe` | — | — | — | 非敏化 5 wt% | **$\mathrm{LT}_{50}=4.59 / 4.40 / 4.28\ \mathrm{h}$**（**$L_0=200\ \mathrm{cd\ m}^{-2}$**，作者归因于主体与传输层不稳定） | `2d6c50398cee1538e0e0` p.8 |

> *注：*`0107` (`2989b98a286aaa27dcbc`) 原始论文正文未报告 `BNSSe`/`BNSeSe` 的 $\mathrm{LT}_{50}$；4.8 h 与 4.1 h 数值来自 `0137` (`6b264a18a201b1befbba`, PDF p.6) 与 `0506` (`e112c88102df02a4da65`, PDF p.5) 的平行对照记载。此外需透明指出一处文献转引误差：`0137` PDF p.4 正文将 `BNSSe` 的 $k_{\mathrm{RISC}}$ 写作 $1.9\times10^5\ \mathrm{s}^{-1}$，但 `0107` PDF p.3 Table 1 原表该值实为 `2PTZBN`，`BNSSe` 的原始值为 $0.60\times10^6\ \mathrm{s}^{-1}$。† 关于“外围六元含硒酮环”，当前通道核查到的精确数据对象为六元**硒氧杂蒽酮环（STO，`BN-STO`）**；当前通道未记载其他六元 $\mathrm{Se{=}O}$/$\mathrm{SeO}_2$ 硒亚砜/硒砜酮环 MR-TADF 的实测 $\mathrm{LT}_{50}$。*

#### 2.2 键能、芳香性与成环刚性的定量机理解释

1. **非芳香折叠六元环的脆弱性**：`PSeZ`（吩硒嗪）中硒原子半径大，诱导六元杂环呈现显著折叠构象，不仅带来更大的结构弛豫（$\mathrm{FWHM}>30\ \mathrm{nm}$），且缺乏芳香稳定化（`NICS(0) = −0.06`），其基态 C–Se BDE 低至 **126.4 $\mathrm{kJ\ mol}^{-1}$**（约 1.31 eV）；在三重态下进一步剧降至 **0.619–0.994 eV**（`TBDE` 远低于绿光光子能量 ~2.4 eV），因此即使 `BNSeSe` 的 $k_{\mathrm{RISC}}$ 高达 $2.0\times10^6\ \mathrm{s}^{-1}$、高亮度滚降极低（$\mathrm{EQE}_{10000}=21.9\%$），其直接器件 $\mathrm{LT}_{50}$ 仍崩塌至 **4.1 h**。
2. **平面化非芳香六元酮环的有限改善**：将 Se 移至外围较平面的六元硒氧杂蒽酮环（`STO`）后，基态 C–Se BDE 升至 **166.9 $\mathrm{kJ\ mol}^{-1}$**（+32%），三重态 TBDE 升至 **1.178–1.584 eV**（比 `BNSSe`/`BNSeSe` 高出约 0.55–0.6 eV），直接将 `BN-STO` 器件 $\mathrm{LT}_{50}$ 拉升 7.3–8.5 倍至 **35 h**；但由于 `STO` 仍属非芳香环（`NICS(0) = +1.19`），且 C–Se 三重态键能仍明显低于氧代对照 `BN-XTO` 的 C–O 键（TBDE **1.815 / 2.272 eV**），导致 `BN-STO` 寿命仍仅为 `BN-XTO`（**354 h**）的 **1/10**。
3. **芳香六隅体五元环的质变飞跃**：在 `DBSe-BN` 中，将 Se 嵌入五元二苯并硒吩环（`DBSe`），依据 Clar 规则构筑了刚性平面 $\pi$ 六隅体（`NICS(0) = −6.87`），C–Se BDE 跃升至 **277.9 $\mathrm{kJ\ mol}^{-1}$**（约为 `PSeZ` 的 **2.20 倍**、`STO` 的 **1.67 倍**）。刚性平面骨架同时抑制了低频振动弛豫（甲苯 FWHM 仅 **21 nm**，EL **24 nm**）并保持高热稳定性（$T_d=419\ ^\circ\mathrm{C}$）、优良氧化还原可逆性（50 圈 CV 几乎无变化）及 $2.5\times10^6\ \mathrm{s}^{-1}$ 的高速 $k_{\mathrm{RISC}}$（$E_a^{\mathrm{RISC}}=149\ \mathrm{meV}$），最终在无敏化二元 OLED 中实现 **实测 $\mathrm{LT}_{50}=1341\ \mathrm{h}$**（比 `BNSeSe` 提升逾 320 倍、比 `BN-STO` 提升 38 倍），超越了此前含重原子 MR-TADF 的典型水平（`e112c88102df02a4da65` PDF p.2, p.5, p.7）。

#### 2.3 跨论文比较 OLED 寿命时的器件条件边界

严禁将上表寿命数值脱离边界直接横向排列，必须严格区分以下 6 个口径维度：
1. **寿命终点定义**：`DBSe-BN`/`BN-STO`/`BNSeSe`/`BNSSe`/`PSeZBN2` 报告的是 **$\mathrm{LT}_{50}$**，而 `BCzSe-G/Y/R` 与 `tSeCzBN`/`tBTCzBN` 报告的是 **$\mathrm{LT}_{80}$**（衰减 20% 耗时明显短于衰减 50%）。
2. **初始亮度 $L_0$ 与加速因子外推**：`BN-FLS/FLSe/FLSSe` 在 **$L_0=200\ \mathrm{cd\ m}^{-2}$** 下测得（4.28–4.59 h），远非 1000 $\mathrm{cd\ m}^{-2}$ 口径；`DBSe-BN` 的 **5310 h** 是由 **$L_0=5000\ \mathrm{cd\ m}^{-2}$ 下实测 $\mathrm{LT}_{50}=318\ \mathrm{h}$** 按假定加速因子 **$n=1.75$** 外推得到，不可与实测 1341 h 混为一谈。
3. **二元直接发光 vs 三元敏化（HF/磷光敏化）**：`DBSe-BN` 三元器件引入 `Ir(ppy)3`、`tSeCzBN` HF 器件引入 TADF 敏化剂，借助 FRET 与高化学稳定性敏化剂显著降低客体激子滞留与降解压力；二元 `tSeCzBN` 直接器件因载流子注入/平衡障碍反而寿命很短（`2a8a81975f8312607fde` PDF p.15）。
4. **掺杂浓度与主体/传输层差异**：`BNSSe`/`BNSeSe` 主表为 **1 wt%**，`DBSe-BN` 表 1 薄膜为 **3 wt%**，`BN-STO` 与 `PSeZBN2` 为 **5 wt%**；`BN-FLSe` 系列的低寿命被作者直接归因于主体与电荷传输层稳定性差（`2d6c50398cee1538e0e0` PDF p.8）。
5. **发射波长与激子能量**：`BCzSe-G`（523 nm）$\to$ `-Y`（551 nm）$\to$ `-R`（595 nm）在同一骨架与同一器件口径下，$\mathrm{LT}_{80}$ 从 127 h 单调升至 317 h、438 h，说明激发态能量降低本身就能大幅缓解化学键断裂。
6. **数据来源等级**：须明确区分原始首报数值与后续论文平行对照/综述转引数值（如 `4.1/4.8 h` 与 `41 h`）。

---

### 三、电致发光与光化学上转换的反向筛选、归一化口径与双通道鉴别

#### 3.1 溴/重原子修饰在 TTA-UC 光敏剂中的“价值反转”

在直接 OLED 中，分子筛选目标是**最大化 $\Phi_{\mathrm{PL}}$ 与 $k_{\mathrm{r}}^{\mathrm{S}}$、最大化键能稳定性并抑制过度循环**；而在双组分三重态–三重态湮灭光化学上转换（TTA-UC）中，MR-TADF 分子充当光敏剂（PS），评价标准发生**根本性反向翻转**：高 $\Phi_{\mathrm{PL}}$ 反而意味着光子在单重态辐射浪费，理想光敏剂需要的是**低荧光、极高系间窜越产率（$\Phi_{\mathrm{ISC}}\to 1$）、长三重态寿命（有利扩散碰撞 Dexter 传能 TTET）、高激发波长摩尔消光系数 $\varepsilon$ 以及极小的上转换发射重吸收**。

- **溴取代反向逆袭的定量配对证据**（`b914c796a35ec47149d9` 勾昊东 2024 硕论，PDF p.50–56，Table 3.4；`BNCz` vs `BNCzBr` 配对湮灭剂 `1,4-TIPS-Nph`，450 nm 激发，脱氧甲苯溶液）：
  - `BNCz`：$\varepsilon(450\ \mathrm{nm}) = 1.87\times10^4\ \mathrm{L\ mol}^{-1}\mathrm{cm}^{-1}$，**$\Phi_{\mathrm{PL}}=0.86$**（$\Phi_p=0.46, \Phi_d=0.40$），$\tau_p=6.3\ \mathrm{ns}$，$\tau_d=43.1\ \mu\mathrm{s}$，$k_{\mathrm{r}}=7.3\times10^7\ \mathrm{s}^{-1}$，$k_{\mathrm{ISC}}=8.6\times10^7\ \mathrm{s}^{-1}$，$k_{\mathrm{RISC}}=1.2\times10^5\ \mathrm{s}^{-1}$，$\Phi_{\mathrm{ISC}}=0.54$*，$\Phi_\Delta=0.68$，重叠积分 $A=2.5$，$k_{\mathrm{TTET}}=3.04\times10^{11}\ \mathrm{L\ mol}^{-1}\mathrm{s}^{-1}$，$I_{\mathrm{th}}=60.3\ \mathrm{mW\ cm}^{-2}$，**$\Phi_{\mathrm{UC}}'=1.7\%$**（归一化上限 100%；折合 50% 上限 $\Phi_{\mathrm{UC}}=0.85\%$）。
  - `BNCzBr`：$\varepsilon(450\ \mathrm{nm}) = 2.15\times10^4\ \mathrm{L\ mol}^{-1}\mathrm{cm}^{-1}$，**$\Phi_{\mathrm{PL}}$ 暴跌至 0.16**（−81%；$\Phi_p=0.01, \Phi_d=0.15$），$\tau_p=1.0\ \mathrm{ns}$，$\tau_d$ 反略延长至 **$48.2\ \mu\mathrm{s}$**，$k_{\mathrm{r}}$ 骤降至 **$0.7\times10^7\ \mathrm{s}^{-1}$**（÷10.4），**$k_{\mathrm{ISC}}$ 跃升至 $99.3\times10^7\ \mathrm{s}^{-1}$（11.5×）**，$k_{\mathrm{RISC}}=8.2\times10^5\ \mathrm{s}^{-1}$，**$\Phi_{\mathrm{ISC}}=0.99$***，单重态氧产率 $\Phi_\Delta$ 增至 **0.84**，重叠积分 $A=2.3$，$k_{\mathrm{TTET}}=1.18\times10^{11}\ \mathrm{L\ mol}^{-1}\mathrm{s}^{-1}$（仍极快），阈值功率密度 $I_{\mathrm{th}}$ 暴降至 **$9.8\ \mathrm{mW\ cm}^{-2}$（降低 6.2 倍）**，**$\Phi_{\mathrm{UC}}'$ 飙升至 12.5%（提升逾 7.3 倍**；折合 50% 上限 $\Phi_{\mathrm{UC}}=6.25\%$）。
  - *注：表 3.4 中的 $\Phi_{\mathrm{ISC}}$ 由作者忽略 $k_{\mathrm{IC}}$（假定 $k_{\mathrm{IC}}\ll k_{\mathrm{r}}$）反推获得，因此需结合独立测量的 $\Phi_\Delta$（0.68→0.84）交叉印证。*
  - 同时，在温和液相光激发下（450 nm，2.76 eV），光子能量低于 C–Br BDE（~3.1 eV）且无高偏压极化子–激子湮灭，使 OLED 中致命的 C–Br 解离问题在 TTA-UC 溶液中得到大幅规避。
- **含硒 MR-TADF 光敏剂配对实证**（`fe9cb5394315fe49ca15`，*高等学校化学学报* 2024, 45, 20240282，PDF p.1, p.5–7）：`BN-2O` / `BN-2S` / `BN-2Se`（0.1 mM）配对紫外湮灭剂 `1,4-DTNA`（1.5 mM），464 nm 激光激发（邻二甲苯，发光 361/373/394 nm，能量增益 0.75 eV）：
  - $\Phi_{\mathrm{ISC}}$ 由 **39.4%**（`BN-2O`）$\to$ **74.7%**（`BN-2S`）$\to$ **95.0%**（`BN-2Se`）；三重态寿命均 $>10\ \mu\mathrm{s}$（如 `BN-2O` 为 30.1 $\mu$s，ns-TAS）；$\Phi_{\mathrm{TTET}}$ 分别达 **98.7% / 98.2% / 96.0%**。
  - **$\Phi_{\mathrm{UC}}$（理论上限 50% 口径）** 由 **3.9%** $\to$ **5.9%** $\to$ **8.7%**（折合 100% 归一化 $\Phi_{\mathrm{UC}}'$ 分别为 7.8% / 11.8% / 17.4%）。
  - 阈值 $I_{\mathrm{th}}$：`BN-2S` 为 **6.2 $\mathrm{mW\ cm}^{-2}$**，`BN-2Se` 降至 **1.7 $\mathrm{mW\ cm}^{-2}$**（低于太阳光辐照度 2.7 $\mathrm{mW\ cm}^{-2}$）；（注：`BN-2O` 的 $I_{\mathrm{th}}$ 在该 PDF p.7 文本层呈 OCR 乱码，当前通道未精确读取，不予猜测。）

#### 3.2 跨文献比较上转换量子产率的两种归一化口径与外重原子效应（eHAE）

1. **两种理论上限归一化口径（严禁相差 2 倍的直接比较）**：
   - **原始双光子口径 $\Phi_{\mathrm{UC}}$（理论上限 50%）**：因 TTA-UC 需吸收 2 个低能光子才产生至多 1 个高能光子，$\Phi_{\mathrm{UC}} = \frac{1}{2} f \Phi_{\mathrm{ISC}} \Phi_{\mathrm{TTET}} \Phi_{\mathrm{TTA}} \Phi_{\mathrm{F}}$（如 `f3f46d4ba0495b2569a6` PDF p.1/p.4 及 `fe9cb5394315fe49ca15` PDF p.1 采用）。
   - **归一化口径 $\Phi_{\mathrm{UC}}' = 2\Phi_{\mathrm{UC}}$（理论上限 100%）**：$\Phi_{\mathrm{UC}}' = f \Phi_{\mathrm{ISC}} \Phi_{\mathrm{TTET}} \Phi_{\mathrm{TTA}} \Phi_{\mathrm{F}}$（如 `b914c796a35ec47149d9` PDF p.4, p.11 Eq. 1-1, p.56 明确采用）。
   - **实操校验警示**：跨论文引用时除核查是否声明 50% vs 100% 外，还须核查参比公式是否显式包含因子 2（例如 `0a40489d4f8ef82a0d26` PDF p.45/p.55 声明 $\Phi_{\mathrm{TTA\text{-}UC}}=19.3\%$、$\Phi_{\mathrm{SPA\text{-}UC}}=13.4\%$ 为“最大值 100%”，但 PDF p.46 Eq. 4-3 仅列未乘 2 的通用参比式，跨文比对时必须予以注明）。
2. **内重原子效应（iHAE）与外重原子效应（eHAE）的迥异影响**：
   - **iHAE**（如 `BNCzBr` 中共价接入 Br）：将 SOC 扰动精准局域在**光敏剂**单分子上，选择性放大光敏剂 $k_{\mathrm{ISC}}$，同时不干扰湮灭剂 `1,4-TIPS-Nph` 的高荧光产率 $\Phi_{\mathrm{F}}$。
   - **eHAE**（含卤重原子溶剂/添加剂，如 `b914c796a35ec47149d9` PDF p.56–58 对比甲苯 `Tol`、氯苯 `ClB`、1,2,4-三氯苯 `TCB`、溴苯 `BrB`）：缺乏选择性，会对体系中的**湮灭剂**同样诱发重原子猝灭与极性副作用——`TCB` 和 `BrB` 会严重猝灭 `TIPS-Nph` 的荧光发射（直接压低公式中的 $\Phi_{\mathrm{F}}$）；即使 `ClB` 未猝灭反而略微增强了 `TIPS-Nph` 发射，但其更高的溶剂极性仍导致 `BNCzBr` 的 $\varepsilon$ 由 $2.15\times10^4$ 降至 $1.81\times10^4\ \mathrm{L\ mol}^{-1}\mathrm{cm}^{-1}$、$\Phi_\Delta$ 由 **0.84** 降至 **0.71**，最终使 `BNCzBr/TIPS-Nph` 的 $\Phi_{\mathrm{UC}}'$ 由 **12.5%（Tol）逆降至 8.9%（ClB）**。因此 eHAE 往往对 TTA-UC 产生负面效应，不能替代定向 iHAE。

#### 3.3 红光激发含硒 MR-TADF 双上转换发射带的多维鉴别判据

在 `0a40489d4f8ef82a0d26`（易凯 2024 硕论，第四章 PDF p.45–55）报道的 **`BNOSe / DPA`** 体系中（1,2-二甲苯溶剂，$[\mathrm{BNOSe}]=0.02\ \mathrm{mM}$，$[\mathrm{DPA}]=0.9\ \mathrm{mM}$），采用 **640 nm（1.94 eV）** 红光激发后同时出现两条显著反斯托克斯发射带：
- **412 nm（3.01 eV）蓝紫带**：对应湮灭剂 `DPA` 荧光，源于双分子 **TTA-UC**（反斯托克斯位移正文 p.50 记 **1.07 eV** [$3.01-1.94\ \mathrm{eV}$]，p.55 小结记 1.05 eV；$\Phi_{\mathrm{TTA\text{-}UC}}=19.3\%$，作者声明 100% 口径）。
- **617 nm（2.01 eV）红橙带**：对应 `BNOSe` 自身 $S_1\to S_0$ 荧光（$\lambda_{\mathrm{abs}}=594\ \mathrm{nm}$、$\varepsilon=5.2\times10^4\ \mathrm{M}^{-1}\mathrm{cm}^{-1}$、斯托克斯位移 23 nm），源于单分子/单光子热振动态吸收上转换 **SPA-UC**（$\mathrm{S}_0(\nu=1)\xrightarrow{h\nu}\mathrm{S}_1(\nu=0)\to\mathrm{S}_0$，即 Kohata 等人 `e7c43550a0e35c818ede` PDF p.1–2 所定义的 HBA-ASPL；$\Phi_{\mathrm{SPA\text{-}UC}}=13.4\%$，作者声明 100% 口径）。

为严格区分双分子湮灭通道（TTA-UC）与单分子/单光子通道（SPA-UC），并彻底排除假阳性延迟荧光（DF/TADF）及双光子吸收（2PA）干扰，须联合以下 **6 维实验判据**：

| 鉴别维度 | 412 nm 双分子 TTA-UC 通道实测表现 | 617 nm 单分子 SPA-UC 通道实测表现 | 排除的伪影/鉴别结论 |
| :--- | :--- | :--- | :--- |
| **1. 激发功率密度双对数斜率** (`1501` p.51–52) | **2.08 $\to$ 1.68**（二次向线性过渡；因 640 nm 吸收弱及激光最大功率受限未完全到达 1.0） | 全功率范围内维持线性（**斜率 = 1.06**） | 严格区分双光子过程（TTA/2PA）与单光子线性过程（SPA-UC），并排除 617 nm 来自 2PA 或自发 TTA |
| **2. 变温强度依赖与 Arrhenius 活化能** (`1501` p.52–53) | 受扩散粘度与三重态衰减竞争影响 | 190–300 K 下随温度升高显著增强（$\nu=1$ 热布居遵循玻尔兹曼分布）；$\mathrm{N}_2$ 饱和甲苯下测得 **$E_a = 0.06\ \mathrm{eV}$**，与 $E(617\ \mathrm{nm})-E(640\ \mathrm{nm}) = 2.01-1.94 = \mathbf{0.07\ \mathrm{eV}}$ 高度吻合 | 证实 617 nm 来自基态热振动能级辅助的单光子吸收，而非高能端杂质荧光或 TADF 热活化 |
| **3. 氧气敏感性对比（Ar vs Air）** (`1501` p.49, p.53–54) | 空气条件下被**完全猝灭**（$^3\mathrm{BNOSe}^*$ 与 $^3\mathrm{DPA}^*$ 被 $\mathrm{O}_2$ 扩散猝灭） | 空气条件下**几乎不变**（可与 412 nm 组成比率型氧传感信号 $I_{\mathrm{TTA\text{-}UC}}/I_{\mathrm{SPA\text{-}UC}}$）；常规激发下 `BNOSe` 稳态荧光亦对氧气不敏感 | 直接排除涉及长寿命三重态的假阳性延迟荧光（TADF 对 $\mathrm{O}_2$ 高度敏感） |
| **4. $\Delta E_{\mathrm{ST}}$ 能隙与 TR-PL 延迟成分** (`1501` p.49–50) | 经 $^3\mathrm{DPA}^*$ 产生微秒–亚毫秒级延迟上转换发光 | 77 K 磷光峰 710 nm（1.75 eV），**$\Delta E_{\mathrm{ST}}=0.26\ \mathrm{eV}$**（过大不利于室温 RISC）；Ar 气氛下 TR-PL（$\lambda_{\mathrm{ex}}=470\ \mathrm{nm}$, 0.01 mM）**无任何延迟荧光衰减成分** | 在光物理源头上排除 `BNOSe` 本身具有 TADF/假阳性延迟荧光 |
| **5. 纳秒瞬态吸收（ns-TAS）与 Stern–Volmer 猝灭** (`1501` p.51–52) | 532 nm 激发见 `BNOSe` GSB（580 nm）与 $\mathrm{T}_1\to\mathrm{T}_n$（380/460/650 nm，$\tau_{\mathrm{T}}\approx 18\ \mu\mathrm{s}$）；加入 0.9 mM `DPA` 后 660 nm 迅速衰减（$\tau_{\mathrm{decay}}=2.4\ \mu\mathrm{s}$）与 425/455 nm 新生 $^3\mathrm{DPA}^*$ 吸收同步上升（$\tau_{\mathrm{increase}}=2.2\ \mu\mathrm{s}$，慢衰减 $\tau_{\mathrm{decay}}=213\ \mu\mathrm{s}$*），给出 $k_q=4.9\times10^9\ \mathrm{M}^{-1}\mathrm{s}^{-1}$、$\Phi_{\mathrm{TTET}}=85\%$ | 无需任何三重态能量转移与受体参与（无 `DPA` 的纯 `BNOSe` 溶液中亦独立存在） | 直接捕获暗态双分子 Dexter TTET 中间体链条，确证 412 nm 的双分子来源 |
| **6. 光谱指纹匹配与无受体对照实验** (`1501` p.50, p.53) | 与 `DPA` 稳态荧光光谱一致，缺受体时消失 | 与 `BNOSe` 稳态荧光光谱（617 nm）一致，缺受体时仍完整存在（变量温度实验即于纯 `BNOSe` 甲苯溶液完成） | 排除受体直接被激发、激基复合物或拉曼散射假信号 |

> *注：`0a40489d4f8ef82a0d26` PDF p.51 原始文本层显示 `2 13 μs`（排版空格），按上下文长寿命 $^3\mathrm{DPA}^*$ 衰减归读为 213 $\mu$s；`BNOSe` 具体化学结构全名在所提取文本页中以示意图展示，当前通道未提取其 IUPAC 命名。*

---

### 四、核心文献出处索引（Arm A：`file_id` + PDF 电子页码）

- **`2989b98a286aaa27dcbc`** (*Selenium-integrated MR-TADF emitters boost EQE...*, `2PXZBN`/`2PTZBN`/`BNSSe`/`BNSeSe`)：PDF p.3 (PySOC, Table 1), p.4–5 (器件结构, Table 2)。
- **`0e468db24001309fe67d`** (*J. Mater. Chem. C*, 2022, 10, 11855–11861, `MR`/`Cl-MR`/`Br-MR`)：PDF p.4 (Tables 2–3), p.5 ($\Phi_{\mathrm{RISC}}=1$ 假设、循环概率、$T_d$、20 wt% 掺杂差异与 C–Br 解离分析), p.6 (Table 4 OLED 与 BDE)。
- **`6eff8b7628823bf0a05a`** (*Angew. Chem. Int. Ed.*, 2026, *Selenophene $\pi$-Core Fusion*, `BCzS-G`/`BCzSe-G/Y/R`)：PDF p.6 (高速 $k_{\mathrm{RISC}}>k_{\mathrm{r}}$ 与常规近似失效提示), p.7 (Table 2, $\mathrm{LT}_{80}$)。
- **`6b264a18a201b1befbba`** (*Angew. Chem. Int. Ed.*, 2023, 62, e202302478, `BN-STO`/`BN-XTO`)：PDF p.3–4 (Table 1, 另含 `BNSSe` 转引误差提示), p.5 (Table 2), p.6 (TBDE 与 `BNSSe`/`BNSeSe` 4.8/4.1 h 对照)。
- **`e112c88102df02a4da65`** (*Adv. Mater.*, 2026, 38, e13987, `DBSe-BN`)：PDF p.1–2 (`NICS(0)` 与基态 C–Se BDE), p.5 (Table 1, $T_d$, $E_a^{\mathrm{RISC}}$, 二元实测 $\mathrm{LT}_{50}=1341\ \mathrm{h}$), p.7 (Table 2, 三元实测 $\mathrm{LT}_{90}=17\ \mathrm{h}$/$\mathrm{LT}_{50}=318\ \mathrm{h}$ 与 $n=1.75$ 外推 5310 h)。
- **`2a8a81975f8312607fde`** (*Beyond The RISC Rate*, `tBTCzBN`/`tSeCzBN`/`DtBuCzB`)：PDF p.5 (FOM Eq. 3), p.13, p.15–16 (二元 vs HF 器件与 $\mathrm{LT}_{80}$)。
- **`a6a118db20279ef9b2b3`** (*Nature*, 2024, 627, 747, Diesing et al.)：PDF p.1, p.3 (FOM Eq. 3 与 $J_{90}$ 相关性)。
- **`2d6c50398cee1538e0e0`** (`BN-FLS`/`BN-FLSe`/`BN-FLSSe`)：PDF p.8 ($\mathrm{LT}_{50}$ at $200\ \mathrm{cd\ m}^{-2}$)。
- **`6c53d8d7a70c74d042cd`** (*Chem*, 2024, 10, 1485–1501, `PSeZBN1`/`PSeZBN2`)：PDF p.11 (器件效率与滚降)。
- **`f76548dd34dd85b38431`** (*Heavy Chalcogen Elements in OLEDs* 综述)：PDF p.18 (`PSeZBN2` $\mathrm{LT}_{50}=41\ \mathrm{h}$ 转引)。
- **`5d23bee87bfc39ee615a`** (*J. Mater. Chem. C*, 2024, 12, 1996–2006, `Mes3-DiKTa`/`dBr-tBu-DiKTa`/`tBr-DiKTa`)：PDF p.8–9 (聚集淬灭与 500 $\mathrm{cd\ m}^{-2}$ 交叉点)。
- **`8609995bf8ba053503cb`** (`PCP-tCzBN`/`po-`/`pm-PCP-tCzBN-Br`)：PDF p.1, p.5。
- **`b914c796a35ec47149d9`** (勾昊东 2024 硕士论文, `BNCz`/`BNCzBr` + `1,4-TIPS-Nph`)：PDF p.4, p.11 (50% vs 100% 归一化 Eq. 1-1), p.50–58 (Table 3.4, Eq. 3-2/3-3, $k_{\mathrm{TTET}}$, $I_{\mathrm{th}}$, $\Phi_{\mathrm{UC}}'$, eHAE 溶剂对比)。
- **`fe9cb5394315fe49ca15`** (*高等学校化学学报*, 2024, 45, 20240282, `BN-2O`/`BN-2S`/`BN-2Se` + `1,4-DTNA`)：PDF p.1, p.5–7 ($\Phi_{\mathrm{ISC}}$, $\tau_{\mathrm{T}}$, $\Phi_{\mathrm{TTET}}$, $\Phi_{\mathrm{UC}}$ 50% 口径, $I_{\mathrm{th}}$)。
- **`0a40489d4f8ef82a0d26`** (易凯 2024 硕士论文, `BNOSe`/`DPA` 双通道上转换)：PDF p.45–46 ($\Phi_{\mathrm{TTA\text{-}UC}}$, $\Phi_{\mathrm{SPA\text{-}UC}}$, Eq. 4-3 口径说明), p.49–55 (稳态光谱、TR-PL、ns-TAS/Stern–Volmer、功率斜率、Arrhenius、Ar/Air 氧敏实验)。
- **`f3f46d4ba0495b2569a6`** (Zhang et al., *MR-TADF Molecules for TTA-UC*)：PDF p.1, p.4 ($\Phi_{\mathrm{UC}}$ 50% 上限约定)。
- **`e7c43550a0e35c818ede`** (Kohata et al., *Anti-Stokes Luminescence in MR-TADF Molecules*)：PDF p.1–2 (HBA-ASPL 机制界定)。