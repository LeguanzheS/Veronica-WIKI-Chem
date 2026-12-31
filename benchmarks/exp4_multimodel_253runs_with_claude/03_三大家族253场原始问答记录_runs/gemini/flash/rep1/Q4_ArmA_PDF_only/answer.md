# 含硼多重共振（MR-TADF）分子中“羰基锁定”与“氧桥替换”的构效反转及窄带深蓝拓扑设计准则

---

## 一、羰基并环在单硼与多硼母核上的色移反转、饱和亚甲基桥对照及敏化依赖机制

### 1. 稀甲苯发射峰色移与波长半峰宽（FWHM）的对比事实

在室温稀甲苯溶液（$1.0 \times 10^{-5}\text{ M}$）中，将羰基（$\text{C=O}$）桥并入**单硼蓝光 MR-TADF 母核**与**多硼 MR-TADF 母核**呈现截然相反的位移方向：

| 体系类别 | 母核/对照分子 | $\lambda_{\text{em}}$ (nm) | $\text{FWHM}$ (nm / eV) | 目标羰基化分子 | $\lambda_{\text{em}}$ (nm) | $\text{FWHM}$ (nm / eV) | 峰位位移 $\Delta\lambda_{\text{em}}$ | 出处 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 单硼母核 | `BCz-BN` | 482 | 22 / 未刊载 | `CO-BCzBN` | 462 | 16 / 未刊载 | **−20 nm（蓝移）** | `6373ebe247ba5fba37ff` P2, P6 Table 1 |
| 单硼母核 | `t-DABNA` | 460 | 23 / 未刊载 | `CO-DABNA` | 445 | 18 / 未刊载 | **−15 nm（蓝移）** | `6373ebe247ba5fba37ff` P2, P6 Table 1 |
| 多硼母核（对称双硼） | `v-DABNAMe` | 468 | 15 / 未刊载 | `CO-v-DABNAMe` / `CO-v-DABNAPh` | 503 / 508 | 21 / 未刊载（两者均 21 nm） | **+35 nm / +40 nm（红移）** | `00afa2c14bf3e729f265` P5, P6 Table 1 |
| 多硼母核（扭曲双硼） | `B2` | 455 | 31 / 0.18 | `COB2` | 507 | 35 / 0.16 | **+52 nm（大幅红移）** | `2c170824b682f22c42a6` P6 Table 1 |
| 双硼纯几何平面化对照 | `B2` | 455 | 31 / 0.18 | `AcB2`（饱和亚甲基桥） | 444 | 22 / 0.13 | **−11 nm（蓝移）** | `2c170824b682f22c42a6` P6 Table 1 |

---

### 2. 前线轨道（HOMO/LUMO）移动规律与色移方向反转的电子本质

1. **单硼蓝光母核（15–20 nm 蓝移与收窄机制）**：
   - **位点与轨道机制**：在 `CO-BCzBN` 与 `CO-DABNA` 中，羰基通过亲电反应高选择性地并环于**氮原子对位（即 HOMO 主要局域位点）**，形成线性 $\text{N–}\pi\text{–C=O}$ 共轭锁定构型（`6373ebe247ba5fba37ff` P2, P4）。该吸电子羰基使 HOMO 向 $\text{C=O}$ 方向延展并稳定化，削弱了氮原子的给电子能力，抑制了激发态电荷转移（CT）特征，从而拓宽了前线轨道带隙。
   - **定量轨道与几何数据**：循环伏安（CV）与吸收边估算表明，`CO-BCzBN` 的 $\text{HOMO}/\text{LUMO} = -5.35 / -2.72\text{ eV}$，$E_{\text{g}} = 2.63\text{ eV}$（大于母体 `BCz-BN` 的 $2.58\text{ eV}$）；`CO-DABNA` 的 $\text{HOMO}/\text{LUMO} = -5.43 / -2.70\text{ eV}$，$E_{\text{g}} = 2.73\text{ eV}$（大于母体 `t-DABNA` 的 $2.64\text{ eV}$；注：该文献正文未单独刊载母体 `BCz-BN` 与 `t-DABNA` 的绝对 HOMO/LUMO 数值，仅给出 $E_{\text{g}}$，当前通道未记载母体分项数值）。$S_1$ 态 TD-DFT 计算的 HOMO–LUMO 跃迁能隙亦同步递增：`BCz-BN` ($3.22\text{ eV}$) $\to$ `CO-BCzBN` ($3.30\text{ eV}$)；`t-DABNA` ($3.40\text{ eV}$) $\to$ `CO-DABNA` ($3.43\text{ eV}$)（`6373ebe247ba5fba37ff` P3–P4）。
   - **半峰宽收窄机制**：单晶 X 射线衍射显示，`BCz-BN` 中外围咔唑与中心苯环及两咔唑间 $\text{C–H}\cdots\text{H–C}$ 扭转角高达 $49.56^\circ$ 与 $31.19^\circ$，经羰基锁定为 `CO-BCzBN` 后锐减至 $1.03^\circ$ 与 $21.13^\circ$。$S_0\text{–}S_1$ 几何弛豫均方根偏差（RMSD）由 $0.082\text{ \AA}$（`BCz-BN`）和 $0.189\text{ \AA}$（`t-DABNA`）大幅降至 $0.043\text{ \AA}$（`CO-BCzBN`）和 $0.098\text{ \AA}$（`CO-DABNA`），总重组能 $\lambda$ 亦分别从 $0.069\text{ eV}$ 和 $0.112\text{ eV}$ 降至 $0.058\text{ eV}$ 和 $0.071\text{ eV}$，显著抑制了低频剪式弯曲振动（$\sim 58\text{ cm}^{-1}$）及高频中心环伸缩振动（$\sim 1640\text{–}1660\text{ cm}^{-1}$），故波长半峰宽显著收窄（`6373ebe247ba5fba37ff` P3–P5）。

2. **多硼母核（35–52 nm 大幅红移机制）**：
   - **LUMO 主导深度稳定化**：在多硼体系中，羰基桥同时将外围苯环锁定进缺电子硼骨架的扩展共轭体系，并**作为强吸电子共受体（co-acceptor）显著参与 LUMO 分布，而对 HOMO 贡献较小**，导致 **LUMO 下移幅度远大于 HOMO**，净结果是 $E_{\text{g}}$ 显著变窄、发射大幅红移。
   - **定量对比 1（`B2` $\to$ `COB2`，`2c170824b682f22c42a6` P4, P6 Table 1, P7）**：
     - 实验 CV/光学带隙测得：从 `B2` 到 `COB2`，**HOMO 仅下降 $0.26\text{ eV}$**（$-5.09\text{ eV} \to -5.35\text{ eV}$），而 **LUMO 暴降 $0.55\text{ eV}$**（$-2.36\text{ eV} \to -2.91\text{ eV}$），$E_{\text{g}}$ 从 $2.73\text{ eV}$ 缩窄至 $2.44\text{ eV}$（若与 `AcB2` 对比，HOMO 降 $0.31\text{ eV}$ [$-5.04 \to -5.35\text{ eV}$]，LUMO 降 $0.66\text{ eV}$ [$-2.25 \to -2.91\text{ eV}$]；DFT 气相 LUMO 亦从 `AcB2` 的 $-0.21\text{ eV}$ 骤降至 `COB2` 的 $-0.85\text{ eV}$）。
   - **定量对比 2（`v-DABNAMe` $\to$ `CO-v-DABNAMe` / `CO-v-DABNAPh`，`00afa2c14bf3e729f265` P3–P4）**：
     - 实验 CV（二氯甲烷）/光学带隙测得：相较 `v-DABNAMe`（$\text{HOMO} = -5.07\text{ eV}$，$\text{LUMO} = -2.44\text{ eV}$），`CO-v-DABNAMe` 与 `CO-v-DABNAPh` 的 **HOMO 分别下降 $0.33\text{ eV}$ 和 $0.37\text{ eV}$**（至 $-5.40$ 和 $-5.44\text{ eV}$），而 **LUMO 分别剧降 $0.53\text{ eV}$ 和 $0.59\text{ eV}$**（至 $-2.97$ 和 $-3.03\text{ eV}$）。DFT（B3LYP/6-31G(d,p)）趋势完全一致：HOMO $-4.55 \to -5.13 / -5.17\text{ eV}$（降 $0.58/0.62\text{ eV}$），LUMO $-1.16 \to -1.98 / -2.10\text{ eV}$（降 $0.82/0.94\text{ eV}$），$E_{\text{g}}$ 由 $3.39\text{ eV}$ 窄化至 $3.15 / 3.07\text{ eV}$。

---

### 3. 饱和亚甲基桥对照（`B2` $\to$ `AcB2`）：单纯几何平面化对光谱与动力学的影响

`2c170824b682f22c42a6` 通过将扭曲双硼原型 `B2`（外围苯环二面角 $56^\circ$）以非共轭饱和亚甲基（$-\text{CH}_2-$）桥锁为平面化对照 `AcB2`，剥离了“结构刚性化”与“电子调制”的贡献（P3, P5–P8, Table 1 & Table 2）：
1. **光谱变化（蓝移 + 显著窄化）**：单纯几何平面化抑制了 `B2` 中的扭转/剪式低频振动（$71.4$ 与 $109.2\text{ cm}^{-1}$ 归并为较弱的 $89.4\text{ cm}^{-1}$ 模式，Huang–Rhys 因子减小），同时共轭平面性增强拓宽了光学带隙（$2.73 \to 2.79\text{ eV}$；HOMO $-5.09 \to -5.04\text{ eV}$，LUMO $-2.36 \to -2.25\text{ eV}$）。因此稀甲苯发射从 `B2` 的 $455\text{ nm}$（$\text{FWHM} = 31\text{ nm} / 0.18\text{ eV}$）**蓝移 11 nm 至 $444\text{ nm}$**，半峰宽锐减至 **$22\text{ nm} / 0.13\text{ eV}$**。
2. **动力学与器件恶化（无加速效应且滚降剧烈）**：由于缺乏电子效应调控，平面化延伸共轭反而使 $\Delta E_{\text{ST}}$ **轻微增大**（77 K 稀甲苯实测从 `B2` 的 $0.17\text{ eV}$ 增至 `AcB2` 的 **$0.19\text{ eV}$**；计算值 $0.20 \to 0.23\text{ eV}$），且两者均缺乏有效的 $T_2$ 介导 RISC 通道（`AcB2` 的 $\text{SOC}_{S_1\text{–}T_2}$ 仅 $0.14\text{ cm}^{-1}$）。结果 `AcB2` 在掺杂膜中的 $k_{\text{RISC}}$ 反而慢至 **$5.6 \times 10^4\text{ s}^{-1}$**（对比文献 `B2` 为 $6.1 \times 10^4\text{ s}^{-1}$，见 `a62220da31f1be513569` P2）。在无敏化二元 OLED（$2\text{ wt\%}$ 掺杂于 `mCP`）中，`AcB2`（$\lambda_{\text{EL}} = 454\text{ nm}$，$\text{FWHM} = 29\text{ nm} / 0.19\text{ eV}$）的 $\text{EQE}_{\max}$ 仅 **$10.1\%$**，在 $1000\text{ cd m}^{-2}$ 下暴跌至 **$2.7\%$**（甚至略逊于 `B2` 的 $11.2\% \to 3.5\%$），且亚甲基上的活泼 $\text{C–H}$ 键在高亮度下还诱发了长波长寄生电致发光杂峰。

---

### 4. 激发态动力学（$\Delta E_{\text{ST}}$、$k_r$、$k_{\text{RISC}}$ 及 $T_2/T_3$ SOC 通道）与器件敏化依赖反转

#### （1）关键光物理与激发态动力学定量对照

| 分子 | 测试介质（速率口径） | $\Delta E_{\text{ST}}$ | $\text{SOC}(S_1\text{–}T_1 / T_2 / T_3)$ ($\text{cm}^{-1}$) | $k_r$ ($\text{s}^{-1}$) | $k_{\text{RISC}}$ ($\text{s}^{-1}$) | $\tau_d$ ($\mu\text{s}$) | $\Phi_{\text{PL}}$ (%) | 出处 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `BCz-BN` | 1 wt% `PhCzBCz` 膜 (298 K, $\text{N}_2$) | $0.16\text{ eV}$ (77 K 稀甲苯起始边) | 纯 $\pi\text{–}\pi^*$（未单独刊载数值） | $10.2 \times 10^7$ | $1.4 \times 10^4$ | 100.4 | 91 | `6373ebe247ba5fba37ff` P4–P6 Table 1 |
| `CO-BCzBN` | 1 wt% `PhCzBCz` 膜 (298 K, $\text{N}_2$) | **$0.22\text{ eV}$ (增大)** | 含 $n\text{–}\pi^*$（未单列具体值） | **$23.5 \times 10^7$** | **$1.6 \times 10^4$** | 65.9 | 97 | `6373ebe247ba5fba37ff` P4–P6 Table 1 |
| `t-DABNA` | 1 wt% `PhCzBCz` 膜 (298 K, $\text{N}_2$) | $0.18\text{ eV}$ (77 K 稀甲苯起始边) | $0.04 / 0.37 / 0.29$ | $6.0 \times 10^7$ | $2.1 \times 10^4$ | 93.7 | 88 | `6373ebe247ba5fba37ff` P4–P6 Table 1 |
| `CO-DABNA` | 1 wt% `PhCzBCz` 膜 (298 K, $\text{N}_2$) | **$0.22\text{ eV}$ (增大)** | **$0.22 / 0.60 / 0.58$** | **$24.6 \times 10^7$** | **$3.9 \times 10^4$** | 31.2 | 93 | `6373ebe247ba5fba37ff` P4–P6 Table 1 |
| `v-DABNAMe` | 1 wt% `PhCzBCz` 膜 (298 K, $\text{N}_2$) | $26\text{ meV}$ (77 K 稀甲苯起始边) | $0.028 / 0.071 / 0.134$ | $16.1 \times 10^7$ | $2.3 \times 10^5$ | 5.4 | 92 | `00afa2c14bf3e729f265` P4–P6 Table 1 |
| `CO-v-DABNAMe` | 1 wt% `PhCzBCz` 膜 (298 K, $\text{N}_2$) | **$14\text{ meV}$ (减小)** | **$0.059 / 0.098 / 0.456$** | $6.7 \times 10^7$ | **$5.2 \times 10^5$** | 4.5 | 98 | `00afa2c14bf3e729f265` P4–P6 Table 1 |
| `CO-v-DABNAPh` | 1 wt% `PhCzBCz` 膜 (298 K, $\text{N}_2$) | **$15\text{ meV}$ (减小)** | **$0.028 / 0.117 / 0.552$** | $6.1 \times 10^7$ | **$5.8 \times 10^5$** | 4.7 | 99 | `00afa2c14bf3e729f265` P4–P6 Table 1 |
| `AcB2` | 2 wt% `mCP` 膜 (298 K) | $0.19\text{ eV}$ (77 K 稀甲苯峰值) | $S_1\text{–}T_2$: $0.14$ | 未刊载具体数值 | $5.6 \times 10^4$ | 未刊载 | 未刊载 | `2c170824b682f22c42a6` P4, P6 Table 1 |
| `COB2` | 3 wt% `SF3-TRZ` 膜 (298 K) | **$0.10\text{ eV}$ (减小)** | $S_1\text{–}T_1$: $0.07$；**$S_1\text{–}T_2$: $0.80$** | $4.0 \times 10^7$ | **$1.7 \times 10^6$** | **0.8** | 97 | `2c170824b682f22c42a6` P4–P6 Table 1 |

#### （2）动力学分叉与“敏化依赖反转”的物理解释

1. **为什么单硼羰基化分子必须依赖敏化层且直接器件滚降剧烈？**
   - 尽管 `CO-BCzBN` 与 `CO-DABNA` 因刚性化大幅提升了 $k_r$（达 $2.35\text{–}2.46 \times 10^8\text{ s}^{-1}$），且羰基 $n\text{–}\pi^*$ 成分将 `CO-DABNA` 的 $S_1\text{–}T_{1,2,3}$ SOC 提升至 $0.22 / 0.60 / 0.58\text{ cm}^{-1}$，但其**局域化 HOMO 抑制了 CT 特征，使 $\Delta E_{\text{ST}}$ 反而扩大至 $0.22\text{ eV}$**（`6373ebe247ba5fba37ff` P4–P6）。指数热活化因子 $\exp(-\Delta E_{\text{ST}}/k_B T)$ 的恶化抵消了 SOC 增益，导致 $k_{\text{RISC}}$ 仍停留在 **$1.6 \times 10^4\text{ s}^{-1}$（`CO-BCzBN`）与 $3.9 \times 10^4\text{ s}^{-1}$（`CO-DABNA`）**，延迟寿命长达 $65.9$ 和 $31.2\ \mu\text{s}$。
   - **直接 OLED vs 超荧光（HF）敏化 OLED 实测（`6373ebe247ba5fba37ff` P7 Table 2）**：在无敏化直接器件（`PhCzBCz` 主体）中，长寿命三重态在高电流密度下剧烈累积并发生 TTA/TPA 猝灭：`CO-BCzBN`（$1\text{ wt\%}$，$\lambda_{\text{EL}}=466\text{ nm}$，$\text{FWHM}=23\text{ nm}$）虽达到 $\text{EQE}_{\max} = 35.1\%$，但在 $100$ 与 $1000\text{ cd m}^{-2}$ 下分别暴跌至 **$18.0\%$ 与 $7.0\%$**（滚降 $>80\%$）；`CO-DABNA`（$3\text{ wt\%}$，$449\text{ nm}$，$\text{FWHM}=21\text{ nm}$）直接器件 $\text{EQE}_{\max}$ 仅 **$8.3\%$**（$100\text{ cd m}^{-2}$ 仅 $2.0\%$）。引入高 $k_{\text{RISC}}$ TADF 敏化剂（`35 wt% 4TCzBN` 或 `15 wt% 3Cz2BN`）后，HF 器件 $\text{EQE}_{\max} / \text{EQE}_{100} / \text{EQE}_{1000}$ 跃升至 **`CO-BCzBN`: $37.9\% / 35.0\% / 26.7\%$**（$465\text{ nm}$，$\text{FWHM}=27\text{ nm}$，CIE $(0.133, 0.141)$）与 **`CO-DABNA`: $22.8\% / 14.5\% / 9.3\%$**（$449\text{ nm}$，$\text{FWHM}=22\text{ nm}$，CIE $(0.146, 0.078)$）。

2. **为什么多硼羰基化分子能在无敏化二元直接器件中实现高效率与低滚降？**
   - 在 `COB2` 中，羰基不仅把 $\Delta E_{S_1T_1}$ 压低至 $0.10\text{ eV}$（计算 $0.06\text{ eV}$），更重要的是高阶耦合簇计算（STEOM-DLPNO-CCSD）表明其 **$S_1$（$2.93\text{ eV}$）与 $T_2$（$2.92\text{ eV}$）近乎简并（$\Delta E_{S_1T_2} = 0.01\text{ eV}$）**，且差分电子密度分析显示 $S_0 \to S_1$ 时羰基上电子密度增加（适度 LRCT），而 $S_0 \to T_2$ 时羰基上电子密度减少——完全满足 **El-Sayed 规则**的轨道类型差异，爆发出高达 **$0.80\text{ cm}^{-1}$ 的 $\text{SOC}(S_1\text{–}T_2)$**（超过 `AcB2` 的 5 倍，也远大于 $\text{SOC}_{S_1T_1}=0.07\text{ cm}^{-1}$）。Marcus 理论计算得出 $T_2 \to S_1$ 超级通道速率高达 $2 \times 10^7\text{ s}^{-1}$（对比 $T_1 \to S_1$ 仅 $3 \times 10^4\text{ s}^{-1}$），Boltzmann 平均理论 $k_{\text{RISC}} = 2 \times 10^6\text{ s}^{-1}$，实验测得 $\tau_d = 0.8\ \mu\text{s}$、**$k_{\text{RISC}} = 1.7 \times 10^6\text{ s}^{-1}$**（较 `AcB2` 提升 $>30$ 倍）（`2c170824b682f22c42a6` P4–P6）。
   - 在 `CO-v-DABNAMe` / `CO-v-DABNAPh` 中，多硼骨架结合羰基部分 $n\text{–}\pi^*$ 混入及骨架微弱扭曲（晶态 MPP/SDP 从 $0.61/3.02\text{ \AA}$ 微增至 $0.79/3.39\text{ \AA}$），将 $\Delta E_{\text{ST}}$ 压至 **$14\text{–}15\text{ meV}$**，同时保持 $\Delta E_{T_1T_2} = 0.081 / 0.072\text{ eV}$ 可热布居，且高阶三重态 SOC 显著增强（$\text{SOC}_{S_1T_3}$ 从 $0.134\text{ cm}^{-1}$ 升至 **$0.456 / 0.552\text{ cm}^{-1}$**），使实测 $k_{\text{RISC}}$ 翻倍至 **$5.2 \times 10^5$ 与 $5.8 \times 10^5\text{ s}^{-1}$**（`00afa2c14bf3e729f265` P4–P7）。
   - **无敏化二元直接器件实测表现**：
     - **`COB2`（$3\text{ wt\%}$ 掺杂于 `SF3-TRZ`，`2c170824b682f22c42a6` P8 Table 2）**：$\lambda_{\text{EL}} = 532\text{ nm}$，$\text{FWHM} = 47\text{ nm} / 0.19\text{ eV}$，**$\text{EQE}_{\max} = 37.3\%$**，$1000\text{ cd m}^{-2}$ 下保持 **$27.6\%$**（滚降 $26\%$，较 `B2`/`AcB2` 提升 $>3.3$ 倍）。
     - **`CO-v-DABNAMe` / `CO-v-DABNAPh`（二元共混于 `DMIC-TRZ` 主体，`00afa2c14bf3e729f265` P8–P9 Table 2）**：$\lambda_{\text{EL}} = 516 / 520\text{ nm}$，$\text{FWHM} = 26 / 26\text{ nm}$，CIE $(0.18, 0.72)$ / $(0.19, 0.73)$，**$\text{EQE}_{\max} = 35.3\% / 36.2\%$**，$1000\text{ cd m}^{-2}$ 下高达 **$34.1\% / 34.8\%$**（**超低滚降仅 $3.4\% / 3.9\%$**，远优于 `v-DABNAMe` 的 $27.0\% \to 21.6\%$，滚降 $20.0\%$）。

---

### 5. 多硼羰基化分子的波长（nm）与能量尺度（eV）带宽及溶剂致变色分叉

1. **nm 增大 vs eV 保持窄化甚至减小的尺度转换效应**：由于能量带宽与波长存在雅可比换算关系 $\Delta E \approx \frac{hc}{\lambda^2}\Delta\lambda$，红移 35–52 nm 后即便能量尺度不变或变窄，波长尺度也会显得更宽：
   - 在 `2c170824b682f22c42a6`（P6 Table 1 & P8 Table 2）中，`COB2` 在稀甲苯中波长 FWHM 从 `B2` 的 $31\text{ nm}$ 增至 **$35\text{ nm}$**，但其**能量尺度 FWHM 反而从 $0.18\text{ eV}$ 减小至 $0.16\text{ eV}$**；在非敏化 OLED 中，EL 波长 FWHM 从 `B2` 的 $39\text{ nm}$ 增至 $47\text{ nm}$，但**能量尺度 FWHM 亦从 $0.23\text{ eV}$ 降至 $0.19\text{ eV}$**（与高度刚性的 `AcB2` 的 $0.19\text{ eV}$ 持平）。
   - 在 `00afa2c14bf3e729f265`（P6 Table 1）中，`CO-v-DABNAMe` 与 `CO-v-DABNAPh` 的稀甲苯波长 FWHM 从 `v-DABNAMe` 的 $15\text{ nm}$（$468\text{ nm}$）增至 $21\text{ nm}$（$503 / 508\text{ nm}$）（注：该文献未直接刊载 eV 口径半峰宽数值，当前通道未记载该项；按波数换算，其能量展宽幅度远小于波长增幅）。
2. **溶剂致变色行为取决于羰基引入的 LRCT 与核心 SRCT 的相对权重**：
   - **`COB2` 呈强正溶剂致变色**（`2c170824b682f22c42a6` P6）：由于羰基仅在一侧引入较强的推-拉电子长程电荷转移（LRCT）特征，其发射峰从非极性正己烷（$481\text{ nm}$）到高极性 DMF（$570\text{ nm}$）**大幅红移 89 nm**。
   - **`CO-v-DABNAMe` / `CO-v-DABNAPh` 呈弱溶剂致变色**（`00afa2c14bf3e729f265` P5–P6）：由于 `v-DABNA` 双硼中心共轭网络较强，羰基融合后仍以短程电荷转移（SRCT）为主导，从正己烷到二氯甲烷（DCM）仅出现微弱的极性位移，且光谱依然尖锐。

---

## 二、硼氧（及氧硼氮）核与硼氮核的谱宽/动力学分叉及 $\text{FWHM} < 30\text{ nm}$ 深蓝拓扑准则

### 1. 同外围强给体、同峰位控制变量对照下的 2 倍以上展宽与 $\Delta E_{\text{ST}} / k_{\text{RISC}}$ 剧烈分叉

`e8219ef0a64f29f7f5da`（P1, P8–P18, P33 Table 1）构建了严格的控制变量对照体系：将**完全相同的强给体——高空间位阻螺吖啶（SAC，二面角约 $89.73^\circ$）**分别连接于经典硼氧核心（BO，5,9-二氧杂-13b-硼萘并[3,2,1-de]蒽）与硼氮核心（BN），得到 `BO-SAC` 与 `BN-SAC`。在室温稀甲苯（$1 \times 10^{-5}\text{ M}$）中两者**发射峰位完全重合于 $478\text{ nm}$**，却呈现悬殊分叉：

| 对照指标（室温稀甲苯 / 77 K / 纯膜） | `BO-SAC`（硼氧核 + SAC） | `BN-SAC`（硼氮核 + SAC） | 对比分叉 | 出处 |
| :--- | :--- | :--- | :--- | :--- |
| 稀甲苯吸收峰 $\lambda_{\text{abs}}$（SRCT 带） | $377\text{ nm}$ | $464\text{ nm}$ | BO 核心 SRCT 蓝移 87 nm | `e8219ef0a64f29f7f5da` P13–P14, Table 1 |
| 稀甲苯发射峰 $\lambda_{\text{em}}$ | **$478\text{ nm}$** | **$478\text{ nm}$** | **峰位完全重合** | `e8219ef0a64f29f7f5da` P14, Table 1 |
| 稀甲苯 $\text{FWHM}$ | **$53\text{ nm}$** | **$20\text{ nm}$** | **展宽 2.65 倍（$>2\times$）** | `e8219ef0a64f29f7f5da` P14, Table 1 |
| Stokes 位移 | $0.70\text{ eV}$ | $0.08\text{ eV}$ | 近 9 倍差异 | `e8219ef0a64f29f7f5da` P14 |
| 溶剂致变色（正己烷 $\to$ DCM） | $439 \to 543\text{ nm}$（$+104\text{ nm}$），FWHM $53 \to 88\text{ nm}$ | $472 \to 484\text{ nm}$（$+12\text{ nm}$），FWHM $22 \to 28\text{ nm}$ | BO 为强极性 LRCT，BN 为 SRCT | `e8219ef0a64f29f7f5da` P15 |
| CV $\text{HOMO} / \text{LUMO}$ | $-5.84 / -2.65\text{ eV}$ ($E_{\text{g}}=3.19\text{ eV}$) | $-5.83 / -3.24\text{ eV}$ ($E_{\text{g}}=2.59\text{ eV}$) | HOMO 同在 SAC，BO LUMO 浅 $0.59\text{ eV}$ | `e8219ef0a64f29f7f5da` P12 |
| 77 K $\Delta E_{\text{ST}}$（起始边，$S_1/T_1$） | **$0.58\text{ eV}$**（$3.53/2.95\text{ eV}$） | **$0.08\text{ eV}$**（$2.58/2.50\text{ eV}$） | **相差 >7 倍** | `e8219ef0a64f29f7f5da` P16, Table 1 |
| 纯膜 $\Phi_{\text{PL}}$ / $\tau_p$ / $\tau_d$ | $59\%$（正文 58.85%）/ $2.87\text{ ns}$ (Table 1; 正文写作 20.87 ns) / $2.03\ \mu\text{s}$ | $68\%$（正文 68.47%）/ $2.52\text{ ns}$ / $1.02\ \mu\text{s}$ | BN 辐射更强、延迟更短 | `e8219ef0a64f29f7f5da` P17–P18, Table 1 |
| 纯膜 $k_r$ / $k_{\text{RISC}}$ | $0.80 \times 10^7\text{ s}^{-1}$ / **$0.18 \times 10^7\text{ s}^{-1}$**（摘要 $1.75 \times 10^6\text{ s}^{-1}$） | $1.36 \times 10^7\text{ s}^{-1}$ / **$1.96 \times 10^7\text{ s}^{-1}$** | **$k_{\text{RISC}}$ 相差 $>10$ 倍** | `e8219ef0a64f29f7f5da` P1–P2, P18 Table 1 |

**物理机制分叉根源**：
1. **$^{1}\text{SRCT}$ 与 $^{1}\text{LRCT}$ 能级反转（溶液展宽及 $\Delta E_{\text{ST}}$ 剧增根源）**：氧原子的强电负性与更低的孤对电子轨道能量（相较氮原子）削弱了分子内 $\pi$ 共轭及核内给体效应（`ffce4ba53fb29148432f` P11）。在 `BO-SAC` 中，核心自身的 $^{1}\text{SRCT}$ 跃迁被大幅推高至 $377\text{ nm}$（LUMO 浅至 $-2.65\text{ eV}$），当外围连接强给体 `SAC`（HOMO 锚定于 $-5.84\text{ eV}$）时，给体到 BO 核的宽谱长程电荷转移态 **$^{1}\text{LRCT}$ 落到了 $^{1}\text{SRCT}$ 之下**。光激发后分子发生快速内转换与构象弛豫（$0.70\text{ eV}$ 巨大 Stokes 位移），从 **$^{1}\text{LRCT}$ 主导态**辐射发光，导致 FWHM 暴增至 $53\text{ nm}$ 及 $+104\text{ nm}$ 强溶剂致变色；同时由于 BO 核局域态能级偏高、$^{1}\text{LRCT}$ 与 BO 局域 $T_1$ 能量失配，造成实测 $\Delta E_{\text{ST}}$ 飙升至 $0.58\text{ eV}$（主要依赖 $\text{SOC}=0.30\text{ cm}^{-1}$ 的高阶 $T_3$ 辅助通道，使 $k_{\text{RISC}}$ 比依赖 $T_2$ 通道的 `BN-SAC` 慢 10 倍以上）。相反，`BN-SAC` 的 BN 核心将 $^{1}\text{SRCT}$ 稳定在低能量区（$464\text{ nm}$ 吸收），发射仍由 **$^{1}\text{SRCT}$ 主导**，从而同时锁定窄带（$20\text{ nm}$）、微 $\Delta E_{\text{ST}}$（$0.08\text{ eV}$）与超高 $k_{\text{RISC}}$（$1.96 \times 10^7\text{ s}^{-1}$）（`e8219ef0a64f29f7f5da` P10–P16）。
2. **固态掺杂膜及 OLED 器件中的进一步展宽与效率/动力学分叉**：
   - 在未修饰平面结构或传统高极性主体中，氧原子的弱给电子性使 `O–B–N` 核心在保持低 $\Delta E_{\text{ST}}$ 与高发光效率上天生劣势：例如同前驱体区域选择性硼化对照 `OBN`（$\text{O–B–N}$）与 `NBN`（$\text{N–B–N}$）（`4a5bde7fb49aa153641b` P3–P5 Table 1），虽然 `OBN` 稀甲苯发射蓝移至 $425\text{ nm}$（`NBN` $440\text{ nm}$），但其 $\Delta E_{\text{ST}}$ 扩大至 $0.20\text{ eV}$（`NBN` $0.12\text{ eV}$），在 $10\text{ wt\%}$ `DBFDPO` 掺杂膜中 $\Phi_{\text{PL}}$ 跌至 $50\%$（`NBN` $71\%$），单极简三层 OLED 中 `OBN` 的 $\text{EQE}_{\max}$ 仅 $15.7\%$（`NBN` $23.02\%$），EL 半峰宽展宽至 $44\text{ nm}$（`NBN` $40\text{ nm}$）。而将其扩展为无位阻保护的平面 `ODBN`（$\text{O–B–N–B–N}$）后，虽然稀甲苯保持 $429\text{ nm} / \text{FWHM}=26\text{ nm}$，但在 $10\text{ wt\%}$ `DBFDPO` 固态器件中因平面 $\pi\text{–}\pi$ 堆叠及主体-客体强偶极相互作用，**EL 半峰宽从溶液 $26\text{ nm}$ 剧烈展宽 $>2$ 倍至 $54\text{ nm}$**（`4a5bde7fb49aa153641b` P4–P5）。同样地，中心全氧替换的 `BOBO-Z`（甲苯 $441\text{ nm}, \text{FWHM}=15\text{ nm}$）因 TADF 性能较差且 $\Phi_{\text{PL}}=76\%$，其 OLED $\text{EQE}_{\max}$ 受限于 $\sim 14\%$（`bad85fdc80c7b751c8d4` P2, P6）。（注：`e8219ef0a64f29f7f5da` 对 `BO-SAC`/`BN-SAC` 仅测试了稀溶液与纯膜，未制备 OLED 器件，当前通道未记载该对分子的器件数据。）

---

### 2. 引入氧桥或羰基的同时将深蓝 EL $\text{FWHM}$ 锁定在 $< 30\text{ nm}$ 的分子拓扑准则与代表案例

要在保留氧桥（深蓝移、防过度红移）或羰基（平面锁定、高 $k_r$ / 加速 RISC）的同时，将深蓝电致发光半峰宽严格锁定于 $< 30\text{ nm}$ 并兼顾高 EQE，分子拓扑设计需满足以下结构准则：
1. **能级排序准则（$E(^{1}\text{SRCT}) < E(^{1}\text{LRCT})$）**：控制外围给体强度与取代位点（如将弱化型螺环给体置于 B 对位或采用核心内并环），确保激发态辐射仍由核内 $^{1}\text{SRCT}$ 主导（抑制宽带 $^{1}\text{LRCT}$），仅借高阶 $^{3}\text{LRCT}$ 或 $n\text{–}\pi^*$ 通道辅助自旋翻转。
2. **B–O 键介导的非对称片段间轨道耦合准则**：将深 HOMO 的 $\text{BO–PAH}$ 片段与高 HOMO 的 `DABNA` 片段并环，使两片段空轨道（LUMO）能量接近并离域以压低 $\Delta E_{\text{ST}}$，同时阻断 HOMO 过度耦合以防止带隙过度红移，锁定深蓝窄带与低重组能。
3. **N 对位区域选择性羰基锁定与外围三维位阻封装准则**：在单硼母核 N 对位构筑线性 $\text{N–}\pi\text{–C=O}$ 锁消除海湾扭曲（降低 RMSD），并配合均三甲苯基（Mesityl）正交位阻或螺旋全共振骨架抑制固态 $\pi\text{–}\pi$ 聚集展宽。

以下列举 **四类代表性分子策略及其定量实验器件数据**（均满足 $\text{EL FWHM} < 30\text{ nm}$）：

| 策略类别 | 代表分子 | 器件类型与掺杂主体 | $\lambda_{\text{EL}}$ (nm) | $\text{EL FWHM}$ (nm / meV) | $\text{CIE}\ (x, y)$ | $\text{EQE}_{\max} / \text{EQE}_{100} / \text{EQE}_{1000}$ (%) | 关键动力学与寿命参数 | 出处 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **策略一：B–O 键介导的非对称 $\pi$-扩展** | `DB-MO` | 无敏化深蓝 OLED（`DOBNA-OAr` 主体） | 452 | **21** / 130 | $(0.145, 0.050)$ | **34.7 / 27.4 / 17.5** | $\Delta E_{\text{ST}}=0.063\text{ eV}$；$k_{\text{RISC}}=2.18\times 10^5\text{ s}^{-1}$；外推 $\text{LT}_{90}(@100\text{ nit}, n=1.75)=926\text{ h}$ | `41bf9947a3dbcd931ea7` P7–P9 Table 1–2 |
| **策略一：B–O 键介导的非对称 $\pi$-扩展** | `TB-DO` | 无敏化深蓝 OLED（`DOBNA-OAr` 主体） | 459 | **17** / 102 | $(0.137, 0.059)$ | **33.2 / 29.4 / 20.9** | $\Delta E_{\text{ST}}\approx 0$；$k_{\text{RISC}}=2.39\times 10^5\text{ s}^{-1}$；外推 $\text{LT}_{90}(@100\text{ nit}, n=1.75)=1915\text{ h}$ | `41bf9947a3dbcd931ea7` P7–P9 Table 1–2 |
| **策略二：$^{1}\text{LRCT} > {}^{1}\text{SRCT}$ 能级排序与 N/B/O 异构位点修饰** | `NBO-pSAF` / `NBO-mSAF` | 无敏化单主体（6 wt% 于 `26DCzPPy`） | 446 / 458（甲苯）；EL 深蓝（约 446–458 范围） | **26–28**（甲苯均 28） | `pSAF`: **$(0.147, 0.048)$**；`mSAF`: $(0.128, 0.114)$ | `pSAF`: **20.5**（HF 敏化 25.2）；`mSAF`: **29.5**（HF 26.7） | `pSAF` 膜 $k_{\text{RISC}}=3.41\times 10^5\text{ s}^{-1}$（$3\text{LRCT}$ 助推），$\Delta E_{\text{ST}}=0.19\text{ eV}$；`mSAF` $6.4\times 10^4\text{ s}^{-1}$ | `ae2212e86e02b717aa2a` P1, P5–P8 Table 1–2 |
| **策略三A：双硼 N–B–O + 外围多均三甲苯基防聚集** | `DMBNO` | 无敏化 OLED（5 / 10 wt% 于 `SiTrzCz2`）及敏化 HF | 448 / 449 | **24 / 25** | $(0.149, 0.041)$ / **$(0.148, 0.046)$** | 无敏化 10 wt%: **32.3 / 20.7 / 5.5**；HF 敏化: **36.8 / 33.0 / 23.5** | 5 wt% 膜 $\Phi_{\text{PL}}=99\%$，$\Theta_\parallel=95\%$，$k_{\text{RISC}}=4.62\times 10^4\text{ s}^{-1}$，$\Delta E_{\text{ST}}=0.18\text{ eV}$ | `fd7b222006b5908e4c0c` P5–P6 Table 1–2 |
| **策略三B：螺旋全共振 O–B–N 双硼体系** | `DOB2-DABNA-A` | 直接深蓝 OLED | 452 | **24** | **$(0.145, 0.049)$** | **24.1** / 未单列 / **21.6**（$1000\text{ nit}$ 滚降仅 $10.4\%$） | 1 wt% PMMA 膜 $\Delta E_{\text{ST}}=3.6\text{ meV}$，$k_{\text{RISC}}=1.12\times 10^6\text{ s}^{-1}$，$\tau_d=1.55\ \mu\text{s}$；实测 $\text{LT}_{50}(@100\text{ nit})=52\text{ h}$ | `ebcd379a7124b568bd68` P1, P3–P5 Table 1 |
| **策略四：N 对位线性 $\text{N–}\pi\text{–C=O}$ 羰基锁定** | `CO-BCzBN` / `CO-DABNA` | 无敏化直接 vs `4TCzBN`/`3Cz2BN` 敏化 HF（`PhCzBCz` 主体） | `CO-BCzBN`: 466 (直接) / 465 (HF)；`CO-DABNA`: 449 | `CO-BCzBN`: **23** (直接) / **27** (HF)；`CO-DABNA`: **21** (直接) / **22** (HF) | `CO-BCzBN`: $(0.125, 0.105)$ / $(0.133, 0.141)$；`CO-DABNA`: $(0.144, 0.064)$ / $(0.146, 0.078)$ | `CO-BCzBN` (HF): **37.9 / 35.0 / 26.7**（直接 35.1 / 18.0 / 7.0）；`CO-DABNA` (HF): **22.8 / 14.5 / 9.3**（直接 8.3） | $\text{RMSD}$ 减半至 $0.043/0.098\text{ \AA}$，$\Theta_\parallel=85.5\% / 81.6\%$，$k_r=2.35\text{–}2.46\times 10^8\text{ s}^{-1}$ | `6373ebe247ba5fba37ff` P4–P7 Table 1–2 |

（另可参考单氧替换的 `n-DABNA-O-Me` [`be8af4b75903b7f0b79c` P1, P3–P4] 在器件中实现 $\lambda_{\text{EL}}=465\text{ nm}$、$\text{FWHM}=23\text{ nm}$、$\text{CIE}=(0.13, 0.10)$、$\text{EQE}_{\max}=29.5\%$ 及 $\text{LT}_{50}(@100\text{ cd m}^{-2})=314\text{ h}$；以及对位氧杂/硫杂融合策略中的 `para-O-BN` [`a38f7ccba294f75a0a8c` P8–P9 Table 2] 在无敏化器件中实现 $465\text{ nm}$、$\text{FWHM}=20\text{ nm}$、$\text{CIE}=(0.13, 0.11)$、$\text{EQE}_{\max}=34.1\%$，磷光敏化器件实现 $\text{EQE}_{\max}/\text{EQE}_{1000}/\text{EQE}_{10000}=34.5\%/30.6\%/23.7\%$、$\text{LT}_{50}(@1000\text{ cd m}^{-2})=121.5\text{ h}$。）

---

## 三、本文回答所依据的原始文献索引（Arm A）
- `6373ebe247ba5fba37ff`：*One-Step Carbonyl-Locking Strategy for Multi-Resonance Emitters Enabling Efficient, Narrowband Blue OLEDs*（Angew. Chem. Int. Ed. 2025, 64, e202518419；P2–P7, Table 1–2）
- `2c170824b682f22c42a6`：*Carbonyl lock enables multi-resonant organoboron framework with substantially enhanced spin-flip and reduced emission bandwidth*（FlexMat 2026；P1–P8, Table 1–2）
- `00afa2c14bf3e729f265`：*Carbonyl-Locking Strategy for Multi-Resonance Emitters Enables Efficient Pure-Green OLEDs With Ultralow Efficiency Roll-Off*（Angew. Chem. Int. Ed. 2026, 65, e5771174；P3–P9, Table 1–2）
- `a62220da31f1be513569`：*Regioselective Acylation for the Versatile Synthesis of Carbonyl-Functionalized Boron-Based Multiple Resonance Emitters*（Angew. Chem. Int. Ed. 2026, 65, e2809640；P2）
- `e8219ef0a64f29f7f5da`：*Multiple-Resonance Core Engineering of BO/BN-Based MR-TADF Blue Emitters with Narrowband Emission, Fast Reverse Intersystem Crossing, and Ultrasensitive Fluoride-Ion Detection*（P1–P20, P33 Table 1）
- `4a5bde7fb49aa153641b`：*Integrating Asymmetric O-B-N Unit in Multi-Resonance Thermally Activated Delayed Fluorescence Emitters towards High-Performance Deep-Blue Organic Light-Emitting Diodes*（P1–P6, Table 1）
- `ffce4ba53fb29148432f`：*Organoboron-based multiple-resonance emitters: synthesis, structure–property correlations, and prospects*（Chem. Soc. Rev., 2024, 53, 1624–1692；P11, P21, P42 Table 28）
- `bad85fdc80c7b751c8d4`：*Tailoring Extremely Narrow FWHM in Hypsochromic and Bathochromic Shift of Polycyclo-Heteraborin MR-TADF Materials for High-Performance OLEDs*（P1–P2, P5–P7）
- `41bf9947a3dbcd931ea7`：*B-O-Bond-Mediated π-Extension Enables Concurrent High Efficiency and Spectral Purity Toward BT.2020-Standard Deep-Blue MR-TADF OLEDs*（Adv. Mater. 2026；P3–P9, Table 1–2）
- `ae2212e86e02b717aa2a`：*Donor-modified asymmetric N/B/O multi-resonance TADF emitters for high-performance deep-blue OLEDs with the BT.2020 color gamut*（P1–P8, Table 1–2）
- `fd7b222006b5908e4c0c`：*A mesityl-functionalized double-boron–nitrogen–oxygen-embedded multi-resonance framework achieves anti-quenching narrowband deep-blue electroluminescence with EQE over 30% and CIEy of 0.046*（Chem. Sci. 2025；P1–P6, Table 1–2）
- `ebcd379a7124b568bd68`：*Highly efficient multi-resonance thermally activated delayed fluorescence material toward a BT.2020 deep-blue emitter*（Nat. Commun. 2024, 15:2361；P1, P3–P5, Table 1）
- `be8af4b75903b7f0b79c`：*Hypsochromic Shift of Multiple-Resonance-Induced Thermally Activated Delayed Fluorescence by Oxygen Atom Incorporation*（P1–P4）
- `a38f7ccba294f75a0a8c`：*Peripheral Para-Chalcogen-π-Oxygen Fusion Strategy for High-Performance Deep-Blue Narrowband MR-TADF OLEDs*（Laser & Photonics Reviews 2026；P6–P9, Table 2）