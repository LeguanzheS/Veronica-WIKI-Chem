以下基于已授权的 MR-TADF Wiki 词条与 `desk8.sqlite3` 结构化检索台证据，按研究问题分小节给出定量分析、机理阐释、口径边界及可核查出处（均标明 Wiki `slug` 与对应脚注号或 `record_id`；对于本通道未收录的底层细分参数，已明确标注“当前通道未记载该项”）。

---

## 一、羰基并环在单硼与多硼母核上的色移及敏化依赖反转

### 1. 稀甲苯光谱位移与非羰基平面化对照

同一研究团队与跨团队在**室温（298 K）、稀甲苯溶液（$10^{-5}\ \mathrm{mol/L}$ 或 $1.0 \times 10^{-5}\ \mathrm{M}$）**同一测量口径下，羰基并环在单硼蓝光母核与多硼母核上表现出方向完全相反的波长位移与带宽演化：

| 体系分类 | 母体 → 衍生物 | 稀甲苯 PL 峰／FWHM（nm） | 峰位位移（nm） | 带宽变化（nm） | 出处（Wiki `slug` + 脚注 / `record_id`） |
|---|---|---|---:|---:|---|
| 单硼蓝光（羰基锁定） | `BCz-BN → CO-BCzBN` | `482 / 22` → `462 / 16` | **$-20$（蓝移）** | $-6$（收窄） | `zheng-2025-co-bczbn-dabna` [^1]；`carbonyl-shift-reversal` [^1]；`wiki:deepblue8-bcz-bn-po-tol-pl`/`plwidth`、`wiki:deepblue8-cobczbn-tol-pl`/`plwidth` |
| 单硼蓝光（羰基锁定） | `t-DABNA → CO-DABNA` | `460 / 23` → `445 / 18` | **$-15$（蓝移）** | $-5$（收窄） | `zheng-2025-co-bczbn-dabna` [^1]；`carbonyl-shift-reversal` [^1]；`wiki:deepblue8-tdabna-co-tol-pl`/`plwidth`、`wiki:deepblue8-codabna-tol-pl`/`plwidth` |
| 多硼体系（羰基锁定） | `v-DABNAMe → CO-v-DABNAMe` | `468 / 15` → `503 / 21` | **$+35$（红移）** | $+6$（展宽） | `zheng-2026-carbonyl-v-dabna` [^2]；`carbonyl-shift-reversal` [^2]；`wiki:cvl-v-sol-pl`/`fw`、`wiki:cvl-co-me-sol-pl`/`fw` |
| 多硼体系（羰基锁定） | `v-DABNAMe → CO-v-DABNAPh` | `468 / 15` → `508 / 21` | **$+40$（红移）** | $+6$（展宽） | `zheng-2026-carbonyl-v-dabna` [^2]；`carbonyl-shift-reversal` [^2]；`wiki:cvl-co-ph-sol-pl`/`fw` |
| 双硼体系（羰基锁定） | `B2 → COB2` | `455 / 31` → `507 / 35` | **$+52$（红移）** | $+4$（展宽） | `chen-2026-cob2` [^2]；`carbonyl-shift-reversal` [^3]；`wiki:device8-b2-tol-pl`/`plwidth`、`wiki:device8-cob2-tol-pl`/`plwidth` |
| 双硼体系（非羰基刚性桥对照） | `B2 → AcB2` | `455 / 31` → `444 / 22` | **$-11$（蓝移）** | $-9$（收窄） | `chen-2026-cob2` [^2]；`wiki:device8-acb2-tol-pl`/`plwidth` |

**机制与非羰基平面化对照边界说明**：
1. **蓝移 vs 红移的物理根源**：在单硼母核（`BCz-BN`、`t-DABNA`）中，羰基桥的接入位置主要**削弱外围芳胺的供电子共轭**，抑制外围基团弛豫并拉大光学带隙，从而实现 15–20 nm 蓝移与 5–6 nm 收窄（`carbonyl-shift-reversal` [^1][^7][^8][^9]）。相反，在多硼母核（`v-DABNAMe`、`B2`）中，强吸电子羰基直接深度稳定多硼共轭核心的最低未占轨道（LUMO），净效应为光学带隙收窄、显著红移 35–52 nm（`carbonyl-shift-reversal` [^2][^3][^7]）。此外需注意结构控制变量口径：在 `v-DABNAMe → CO-v-DABNAMe` 引入两个桥连羰基时，下方 $N$-苯基也同步更换为 $N$-Mes（`carbonyl-lock-green` [^1]）。
2. **双硼刚性桥平面化对照（`AcB2`）**：在 `chen-2026-cob2` [^2][^5][^6] 中，以同母体 `B2` 的非羰基桥联对照分子 `AcB2` 为例（注：`AcB2` 在 `desk8.sqlite3` 中实体状态为 `structure_pending` [`WIKI-9C0CA71EE90AFD27F391`]，其具体饱和桥联基团化学名称如亚甲基/二甲基亚甲基等**当前通道未记载该项**），去除吸电子羰基诱导的 LUMO 深度稳定效应后，光谱与器件表现为：
   - **光谱变化**：稀甲苯中 `AcB2` 相比 `B2` 反而**蓝移 11 nm**（`455 → 444 nm`）且波长 FWHM **大幅收窄 9 nm**（`31 → 22 nm`）；在同条件 `mCP / 2 wt%` 直接器件中，EL 峰也由 `B2` 的 `464 nm / 39 nm` 蓝移并收窄至 **`454 nm / 29 nm`**（`wiki:device8-b2-el`/`width`、`wiki:device8-acb2-el`/`width`）。
   - **动力学与器件表现**：`AcB2` 虽成功收窄光谱，但未获得羰基体系的快 RISC 通道（`AcB2` 与 `B2` 在 `chen-2026-cob2` 同文口径下的薄膜 `k_RISC` 实测值**当前通道未记载该项**；`xlsx:实验性质:23378` 仅另录有 `B2` 的 `RISC 速率 = 41000 s⁻¹`），在 `mCP / 2 wt%` 直接器件中表现出与 `B2` 相似的严重效率滚降：`AcB2` 峰值 EQE 为 `10.1%`、1,000 cd/m² 骤降至 `2.7%`（对比 `B2` 峰值 `11.2%`、1,000 cd/m² `3.5%`），与 `SF3-TRZ / 3 wt% COB2` 直接器件的 `37.3% / 27.6%` 形成鲜明反差（`chen-2026-cob2` [^5][^6]；`wiki:device8-acb2-eqe`/`eqe1000`、`wiki:device8-b2-eqe`/`eqe1000`、`wiki:device8-cob2-eqe`/`eqe1000`）。

---

### 2. 前线轨道（HOMO/LUMO）、$\Delta E_{\mathrm{ST}}$、$k_r$、$k_{\mathrm{RISC}}$ 与高阶三重态 SOC 通道定量对比

1. **前线轨道（HOMO / LUMO）移动幅度**：
   - **多硼 `CO-v-DABNA` 系列**（无水二氯甲烷 CV 测 HOMO，结合吸收起始光学能隙推算 LUMO，`zheng-2026-carbonyl-v-dabna` [^1]，`carbonyl-shift-reversal` [^7]）：
     - `v-DABNAMe`：$\mathrm{HOMO} = -5.07\ \mathrm{eV}$，$\mathrm{LUMO} = -2.44\ \mathrm{eV}$。
     - `CO-v-DABNAMe`：$\mathrm{HOMO} = -5.40\ \mathrm{eV}$（**下移 0.33 eV**），$\mathrm{LUMO} = -2.97\ \mathrm{eV}$（**下移 0.53 eV**）。
     - `CO-v-DABNAPh`：$\mathrm{HOMO} = -5.44\ \mathrm{eV}$（**下移 0.37 eV**），$\mathrm{LUMO} = -3.03\ \mathrm{eV}$（**下移 0.59 eV**）。
     - **净效应**：虽然 DFT 前线轨道仍保留 MR 交替局域分布，但羰基对 LUMO 的稳定幅度（**$>0.5\ \mathrm{eV}$**）显著超过对 HOMO 的稳定幅度（`0.33–0.37 eV`），光学带隙净缩小约 `0.20–0.22 eV`，从而驱动 35–40 nm 红移（`zheng-2026-carbonyl-v-dabna` [^1][^7]；`carbonyl-shift-reversal` [^7][^8]）。
   - **单硼 `CO-BCzBN / CO-DABNA` 与双硼 `B2 / AcB2 / COB2` 精确 HOMO/LUMO 数值**：**当前通道未记载该项**（仅知单硼羰基化使光学带隙增大而发生蓝移，`carbonyl-shift-reversal`）。

2. **单三重态能隙 $\Delta E_{\mathrm{ST}}$ 增减方向**：
   - **多硼 `CO-v-DABNA` 系列**（`zheng-2026-carbonyl-v-dabna` [^2][^7]）：77 K 荧光/磷光起始能差实测 $\Delta E_{\mathrm{ST}}$ 由母体 `v-DABNAMe` 的 **`26 meV`** 进一步**降低**至 `CO-v-DABNAMe` 的 **`14 meV`** 和 `CO-v-DABNAPh` 的 **`15 meV`**；在 B3LYP/6-31G(d,p) 构型下的 SCS-CC2 理论计算 $\Delta E_{\mathrm{ST}}$ 亦同步由 **`0.037 eV`** 降至 **`0.031 eV`** 与 **`0.034 eV`**。
   - **单硼 `CO-BCzBN / CO-DABNA` 与双硼 `B2 / AcB2 / COB2` 在对应配对文献中的 $\Delta E_{\mathrm{ST}}$ 实测/计算值**：**当前通道未记载该项**（`desk8.sqlite3` 中仅另录有一般数据集口径下母体 `t-DABNA` 的 $\Delta E_{\mathrm{ST}} = 0.16\text{–}0.25\ \mathrm{eV}$ 与 `B2` 的 $\Delta E_{\mathrm{ST}} = 120\ \mathrm{meV}$ / $0.19\text{–}0.218\ \mathrm{eV}$，均非同文配对增量，`xlsx:实验性质:401/406/2200/2202/3046/3724`）。

3. **单重态辐射速率 $k_r$、$k_{\mathrm{RISC}}$ 与高阶三重态（$T_2 / T_3$）SOC 通道差异**：
   - **单重态辐射速率 $k_r$**：`zheng-2025-co-bczbn-dabna`、`zheng-2026-carbonyl-v-dabna`、`chen-2026-cob2` 三篇核心配对文献中的精确 $k_r$ 数值**当前通道未记载该项**。三组材料在薄膜中的激发态寿命与 PLQY 边界如下：
     - 单硼（1 wt% PhCzBCz 膜，298 K 氮气，`zheng-2025-co-bczbn-dabna` [^1]）：`CO-BCzBN` PLQY `97%`、延迟寿命 $\tau_d = 65.9\ \mathrm{\mu s}$；`CO-DABNA` PLQY `93%`、$\tau_d = 31.2\ \mathrm{\mu s}$（同主体下 `BCz-BN` 3 wt% 膜 PLQY `93%`、`t-DABNA` 1 wt% 膜 PLQY `88%`，`wiki:deepblue8-bcz-bn-po-film-plqy`、`wiki:deepblue8-tdabna-co-film-plqy`）。
     - 多硼（1 wt% PhCzBCz 膜，298 K 氮气，`zheng-2026-carbonyl-v-dabna` [^2]）：`v-DABNAMe` PLQY `92%`、$\tau_p / \tau_d = 4.6\ \mathrm{ns} / 5.4\ \mathrm{\mu s}$；`CO-v-DABNAMe` PLQY `98%`、$\tau_p / \tau_d = 6.3\ \mathrm{ns} / 4.5\ \mathrm{\mu s}$；`CO-v-DABNAPh` PLQY `99%`、$\tau_p / \tau_d = 6.0\ \mathrm{ns} / 4.7\ \mathrm{\mu s}$（在 1 wt% DMIC-TRZ 膜中三者 PLQY 依次为 `92% / 99% / 99%`）。
     - 双硼（SF3-TRZ / 3 wt% 膜，室温，`chen-2026-cob2` [^2][^3]）：`COB2` PLQY `97%`、$\tau_d = 0.8\ \mathrm{\mu s}$。
   - **$k_{\mathrm{RISC}}$（跨体系量级相差 1–2 个数量级）**：
     - **单硼羰基化分子仍滞留于 $10^4\ \mathrm{s^{-1}}$ 量级**：在 1 wt% PhCzBCz 膜（298 K 氮气）中，`CO-BCzBN` 的 $k_{\mathrm{RISC}} = 1.6 \times 10^4\ \mathrm{s^{-1}}$（对照 3 wt% PhCzBCz 下 `BCz-BN` 为 $1.0 \times 10^4\ \mathrm{s^{-1}}$）；`CO-DABNA` 为 $3.9 \times 10^4\ \mathrm{s^{-1}}$（对照 1 wt% PhCzBCz 下 `t-DABNA` 为 $2.1 \times 10^4\ \mathrm{s^{-1}}$）（`wiki:deepblue8-cobczbn-film-risc`、`wiki:deepblue8-bcz-bn-po-film-risc`、`wiki:deepblue8-codabna-film-risc`、`wiki:deepblue8-tdabna-co-film-risc`）。
     - **多硼羰基化分子跃升至 $10^5\text{–}10^6\ \mathrm{s^{-1}}$ 量级**：`v-DABNAMe → CO-v-DABNAMe / CO-v-DABNAPh` 在 1 wt% PhCzBCz 膜中由 `2.3 × 10⁵ s⁻¹` 增至 `5.2 × 10⁵` 与 `5.8 × 10⁵ s⁻¹`，在 1 wt% DMIC-TRZ 膜中由 `5.6 × 10⁵ s⁻¹` 增至 **`8.4 × 10⁵`** 与 **`9.1 × 10⁵ s⁻¹`**（`zheng-2026-carbonyl-v-dabna` [^2][^6]；`wiki:cvl-v-*/cvl-co-*`）；`COB2` 在 SF3-TRZ / 3 wt% 膜中高达 **`1.7 × 10⁶ s⁻¹`**（`chen-2026-cob2` [^2][^3]；`wiki:device8-cob2-film-risc`）。
   - **高阶三重态（$T_2 / T_3$）SOC 通道**：
     - 在 `CO-v-DABNA` 系列中（`zheng-2026-carbonyl-v-dabna` [^7]，`carbonyl-shift-reversal` [^8][^9]），`CO-v-DABNAPh` 与母体 `v-DABNAMe` 的基态至第一三重态 $S_1\text{–}T_1$ SOC 同为微弱的 **`0.028 cm⁻¹`**，但高阶 **$S_1\text{–}T_3$ SOC** 从母体的 **`0.134 cm⁻¹`** 大幅提升至 **`0.456–0.552 cm⁻¹`**。作者结合羰基氧附近差分电荷密度、较小的计算 $T_2\text{–}T_1$ 能隙及显著增强的 $S_1\text{–}T_3$ SOC，指出部分 $n\text{–}\pi^*$ 混合与高阶三重态通道协同加速了 RISC。
     - 在 `COB2` 中，理论计算同样将 $k_{\mathrm{RISC}}$ 达 $1.7 \times 10^6\ \mathrm{s^{-1}}$ 与 **$T_2$ 中间态耦合及自旋轨道耦合提升**联系起来（`chen-2026-cob2` [^1]；具体 `COB2` 的 SOC 精确数值当前通道未记载）。（注：单硼 `CO-BCzBN / CO-DABNA` 的计算 SOC 矩阵元数值**当前通道未记载该项**。）

---

### 3. 直接 OLED 效率滚降与敏化层依赖反转的器件验证

由于 $k_{\mathrm{RISC}}$ 存在 1–2 个数量级的本质差异，两类羰基化体系在器件层级展现出截然不同的敏化依赖性：

- **单硼羰基化蓝光（高亮度滚降剧烈，必须依赖敏化层）**：受限于 $k_{\mathrm{RISC}}$ 仅 $1.6 \times 10^4\text{–}3.9 \times 10^4\ \mathrm{s^{-1}}$ 及微秒级长延迟寿命（`31.2–65.9 μs`），高亮度下三重态激子严重积聚并发生湮灭。在 `zheng-2025-co-bczbn-dabna` [^3]（`wiki:deepblue8-cobczbn-*`、`wiki:deepblue8-codabna-*`）中：
  - `CO-BCzBN` 单主体 1 wt% **直接器件**（EL `466 nm / 23 nm`）：峰值 EQE 为 `35.1%`，100 cd/m² 降至 `18.0%`，**1,000 cd/m² 剧烈滚降至 `7.0%`**（相对滚降约 80%）；改用 `PhCzBCz / 35 wt% 4TCzBN / 1 wt% CO-BCzBN` **超荧光敏化器件**（EL `465 nm / 27 nm`）后，峰值 EQE 为 `37.9%`，100 与 1,000 cd/m² 分别维持 **`35.0%`** 与 **`26.7%`**。
  - `CO-DABNA` 单主体 3 wt% **直接器件**（EL `449 nm / 21 nm`）：峰值 EQE 仅 `8.3%`，100 cd/m² 降至 `2.0%`，1,000 cd/m² 因滚降过重在原表 Table 2 以破折号标示；改用 `PhCzBCz / 15 wt% 3Cz2BN / 3 wt% CO-DABNA` **超荧光敏化器件**（EL `449 nm / 22 nm`）后，峰值、100 与 1,000 cd/m² EQE 恢复至 **`22.8%`**、**`14.5%`** 与 **`9.3%`**。
- **多硼羰基化绿光（无敏化二元直接器件实现高效率与低滚降）**：凭借接近或超过 $10^6\ \mathrm{s^{-1}}$ 的 $k_{\mathrm{RISC}}$、接近 100% 的薄膜 PLQY、向主体高效的 FRET（DMIC-TRZ 向 `v-DABNAMe / CO-v-DABNAMe / CO-v-DABNAPh` 光谱重叠计算 FRET 效率为 `61.6% / 67.4% / 68.1%`）以及高水平偶极取向（`CO-v-DABNAMe / CO-v-DABNAPh` 水平发光偶极比例达 **`83%`** 和 **`85%`**，`zheng-2026-carbonyl-v-dabna` [^6][^8][^3]）：
  - `CO-v-DABNAMe`（DMIC-TRZ / 1 wt% 二元直接器件，EL `516 nm / 26 nm`，CIE `(0.18, 0.72)`）：峰值 EQE **`35.3%`**，1,000 cd/m² 保持 **`34.1%`**（CE `123.0 cd/A`，PE `111.4 lm/W`），**1,000 cd/m² 相对滚降仅 `3.4%`**；同构型对照母体 `v-DABNAMe`（EL `476 nm / 25 nm`）峰值 `27.0%`、1,000 cd/m² `21.6%`，相对滚降达 `20.0%`。在另制寿命器件（1,000 cd/m² 初始亮度）中，实测 LT50 由母体 `19 h` 延长至 **`80 h`**（注意该寿命构型主文未列主体/掺量且峰值/1,000 cd/m² EQE 独立为 `27.6% / 25.8%`，不可与主效率构型混拼，`zheng-2026-carbonyl-v-dabna` [^3]，`carbonyl-lock-green`）。
  - `CO-v-DABNAPh`（DMIC-TRZ / 1 wt% 二元直接器件，EL `520 nm / 26 nm`，CIE `(0.19, 0.73)`）：峰值 EQE **`36.2%`**，1,000 cd/m² 保持 **`34.8%`**（CE `125.5 cd/A`，PE `119.0 lm/W`），**相对滚降仅 `3.9%`**（另制寿命器件 1,000 cd/m² 实测 LT50 为 **`94 h`**，寿命构型 EQE `29.6% / 28.0%`）。
  - `COB2`（SF3-TRZ / 3 wt% 直接器件，EL `532 nm / 47 nm`）：峰值 EQE **`37.3%`**，1,000 cd/m² 保持 **`27.6%`**（`chen-2026-cob2` [^5][^6]；其约 `214 h` 的 LT95 来自另一套 1,000 cd/m² 初始亮度的敏化器件，非二元直接寿命）。
- **跨文献主体口径边界**：三篇对照的发光层主体（`PhCzBCz`、`mCP`、`DMIC-TRZ`、`SF3-TRZ`）与掺量（`1 wt%`、`2 wt%`、`3 wt%`）并不相同，机制归因应优先基于同文同主体母体–产物差值。

---

### 4. 多硼羰基化分子的能量尺度（eV）带宽与溶剂致变色行为

1. **波长 FWHM 增大时的能量尺度（eV）带宽演化**：
   - 按光谱一阶变换关系 $\Delta E \approx 1239.84\,\Delta\lambda / \lambda^2$（$\lambda$ 单位为 nm，`linewidth-energy-ranking` [^1]），发射峰大幅红移本身会在等能量宽度下放大波长读数（nm）。但实测数据表明，在 `CO-v-DABNA` 系列中，**能量尺度带宽确实也发生了真实但温和的增宽**：在 298 K、$1.0 \times 10^{-5}\ \mathrm{M}$ 甲苯中，`zheng-2026-carbonyl-v-dabna` Figure 3 [^6] 直接标出 `v-DABNAMe`、`CO-v-DABNAMe`、`CO-v-DABNAPh` 的能量带宽分别为 **`0.083 eV`**（对应 468 nm / 15 nm）、**`0.103 eV`**（503 nm / 21 nm）和 **`0.099 eV`**（508 nm / 21 nm），即能量宽度增加约 `0.016–0.020 eV`（`wiki:cvl-v-fig3-fw-ev`、`wiki:cvl-co-me-fig3-fw-ev`）。而在 1 wt% DMIC-TRZ 直接器件中，虽然薄膜 PL FWHM 由 20 nm 增至 26 nm（+6 nm），**电致发光 EL FWHM 仅由 25 nm 微增至 26 nm（仅 +1 nm）**，未将 PL 展宽等幅传入 EL（`carbonyl-lock-green` [^2][^3]）。
   - 对于 `B2 → COB2`，当前通道未记载 `COB2` 的实测 eV 带宽数值；若仅按上述一阶公式由稀甲苯标量（455/31 nm 与 507/35 nm）作敏感性估算（推算值，非原表实测值），两者分别约为 `0.186 eV` 与 `0.169 eV`——即 `COB2` 在波长尺度展宽 4 nm 的表象下，按能量尺度反而未增宽甚至略窄。
2. **溶剂致变色行为**：
   - 针对 `CO-v-DABNAMe`、`CO-v-DABNAPh` 与 `COB2` 自身的多溶剂（如正己烷至二氯甲烷/乙腈）溶剂致变色位移定量表，**当前通道未记载该项**（`zheng-2026-carbonyl-v-dabna` [^7] 仅记录前线轨道保留 MR 交替局域特征并伴随羰基氧附近的局部 $n\text{–}\pi^*$ 混合）。
   - 作为同库关联体系的机制参照，逐步羰基桥联的硼氮体系 `BNO → BNDO → BNTO`（`hu-2025-bno-carbonyl-rigidity` [^6]）实测了从正己烷切换至二氯甲烷的溶剂致变色位移：三者 PL 红移依次为 **`14 nm`**（`BNO`，单晶二面角 84.6°）、**`41 nm`**（`BNDO`，二面角 32.3°）和 **`23 nm`**（`BNTO`，二面角 5.8°），其 298 K 甲苯 FWHM 相应由 `20 nm` 增至 `36 nm` 与 `37 nm`。这印证了羰基引入往往增加激发态电荷转移（CT）成分并放大正溶剂致变色效应，且其幅度受共轭扩展、片段二面角及局域/长程 CT 权重共同调节。

---

## 二、硼氧核对硼氮核的谱宽分叉与 <30 nm 深蓝窄带拓扑条件

### 1. 控制变量下的剧烈分叉（相同外围强给体且室温甲苯发射峰重合）与固态器件展宽

1. **相同外围强给体（SAC）且发射峰同处 478 nm 的控制变量对照**：
   - 最干净的控制变量对比来自 `yang-preprint-bo-bn-sac-core`（SSRN 7070492 预印本，未经同行评审；`obn-obo-acylation-packing-blue` [^5][^6]）：作者将**完全相同的螺环吖啶（SAC）强给体**分别接入硼氧（BO）核心与硼氮（BN）核心，得到 `BO-SAC` 与 `BN-SAC`：
     - **谱宽分叉逾两倍**：室温甲苯 PL 发射峰恰好同为 **`478 nm`**，但 `BO-SAC` 的 FWHM 高达 **`53 nm`**，而 `BN-SAC` 仅为 **`20 nm`**（相差 2.65 倍，`wiki:yang-preprint-bo-sac-fwhm`、`wiki:yang-preprint-bn-sac-fwhm`）。
     - **$\Delta E_{\mathrm{ST}}$ 与 $k_{\mathrm{RISC}}$ 悬殊分叉**：由 77 K 荧光/磷光起始边估算的 $\Delta E_{\mathrm{ST}}$，**`BO-SAC` 高达 `0.58 eV`**，而 **`BN-SAC` 仅为 `0.08 eV`**（相差逾 7 倍）；室温甲苯延迟寿命为 `2.03 μs` 对 `1.02 μs`，由 PLQY 与瞬态参数推导的 $k_{\mathrm{RISC}}$ 分别为 **`0.18 × 10⁷ s⁻¹`**（`1.8 × 10⁶ s⁻¹`）对 **`1.96 × 10⁷ s⁻¹`**（相差逾 10 倍，`yang-preprint-bo-bn-sac-core` [^4]，`wiki:yang-preprint-bo-sac-krisc`/`bn-sac-krisc`）。（边界备注：由于室温光谱、低温能隙与推导速率来源于不同测量条件，不能视作同一次直接测量；另该预印本只含溶液光物理与 $\mathrm{F^-}$ 荧光滴定检测限 [$1.49 \times 10^{-7}$ 对 $4.39 \times 10^{-8}\ \mathrm{M}$]，无 OLED 器件数据。）
     - **核心物理机制**：用强电负性氧桥替换芳胺氮桥构建 BO 核时，氧原子向芳香共轭骨架的给电子共振能力远弱于氮原子，导致 MR 核心局域交替分布减弱；一旦外围连接正交/扭曲的强给体（如 SAC），激发态极易由短程电荷转移（SRCT）滑向**长程电荷转移（LRCT）**主导，使偶极重组与结构弛豫大幅加剧（造成 53 vs 20 nm 展宽），同时空穴-电子过度空间分离并削弱核内短程共振耦合，使 $\Delta E_{\mathrm{ST}}$ 暴增至 `0.58 eV`、$k_{\mathrm{RISC}}$ 跌落一个数量级（`yang-preprint-bo-bn-sac-core` [^2][^4]，`obn-obo-acylation-packing-blue` [^5]）。同理，在 `wang-2026-bo-2cz` [^2][^3] 中，DOBNA 与咔唑直连的 `TB-tCz` 计算 $S_1$ 态偶极矩高达 `20.208 D`（两性离子共振权重 $c^2 = 0.03$），直至插入间位苯环平衡中性式与两性离子式耦合（$c^2 = 0.45$），`BO-2Cz` 的 $S_1$ 偶极才压低至 `3.995 D`（1 wt% CzSi 直接器件 EL `404 nm / 31 nm`，峰值 EQE `7.3%`，CIE $y = 0.017$）。

2. **固态掺杂器件中硼氧 / 氧硼氮核的极化与堆积展宽**：
   在固态发光层与 OLED 器件中，BO 与不对称 O–B–N 核还极易受固态主体极化、浓度诱导分子间相互作用及特定晶体堆积（分子间 CT）影响，导致 EL 带宽比溶液进一步展宽至 43–57 nm：
   - **不对称 O–B–N–B–N 延伸双硼 `ODBN`**：在 $10^{-5}\ \mathrm{mol/L}$ 稀甲苯中 PL 为 `429 nm / 26 nm`（PLQY 93%，$\Delta E_{\mathrm{ST}} = 190\ \mathrm{meV}$，计算 $S_1\text{–}T_2$ SOC 为 `0.78 cm⁻¹`），但在 `10 wt% DBFDPO` 直接器件中，EL 剧烈红移展宽至 **`446 nm / 54 nm`**（带宽翻倍以上，CIE `(0.15, 0.10)`，峰值 EQE `24.15%`；同条件下单硼 `OBN` 稀甲苯 425/30 nm → 器件 437/44 nm、峰值 EQE `15.7%`，对称硼氮 `NBN` 稀甲苯 440/29 nm → 器件 452/40 nm、峰值 EQE `23.02%`）（`jin-2023-odbn` [^1][^3]，`obn-obo-acylation-packing-blue` [^2][^7]，`wiki:jin-odbn-*`）。
   - **高掺杂氧桥硼受体 `3TBO / 5TBO`**：室温甲苯 PL 为 `462 / 39 nm` 与 `457 / 44 nm`；在 `30 wt% mCBP` 薄膜中为 `476 / 47 nm` 与 `466 / 43 nm`（PLQY `78.4% / 96.7%`，$k_{\mathrm{RISC}} = 9.03 \times 10^4$ / $5.89 \times 10^4\ \mathrm{s^{-1}}$）；在 `30 wt% PPT` 直接器件（PPF 邻接层）中均在 `484 nm` 发光，EL FWHM 展宽至 **`47 nm`** 与 **`57 nm`**（峰值 / 1,000 cd/m² EQE 为 `17.3% / 10.3%` 与 `26.2% / 16.7%`）（`meng-2022-3tbo-5tbo` [^1][^2][^5]，`obn-obo-acylation-packing-blue` [^8]，`wiki:meng-*`）。
   - **堆积驱动的位点异构 `BO-o/m/pMeCz`**：对位异构体 `BO-pMeCz` 在甲苯中即展宽至 `410 nm / 36 nm`（邻/间位为 `403/23 nm` 与 `399/25 nm`）；在器件中受晶体堆积与分子间 CT 影响，`BO-pMeCz` 虽在 `435 nm`（CIE `(0.170, 0.088)`）取得高达 `31.75%` 的峰值 EQE（几乎为邻位 `16.36%` 和间位 `16.03%` 的两倍），但 EL FWHM 仍高达 **`45 nm`**（`liu-2025-bo-mecz-packing` [^3]，`obn-obo-acylation-packing-blue` [^3]）。
   - **中程 CT 体系 `TIC-BO`**：通氮稀甲苯 PL 为 `424 nm / 40 nm`，在 `CzSi / 4 wt%` 直接器件中 EL 为 **`428 nm / 43 nm`**（$k_{\mathrm{RISC}} = 1.1 \times 10^4\ \mathrm{s^{-1}}$，峰值 EQE `20.50%`）（`he-2024-tic-bo` [^1][^3]）。

---

### 2. 将含氧桥/羰基深蓝 EL 半峰宽锁在 <30 nm 且兼顾高效率的拓扑准则与代表分子

要在引入氧桥或羰基的同时将深蓝 EL FWHM 严格锁定在 **$<30\ \mathrm{nm}$** 并维持高效率，分子拓扑与器件架构必须遵循以下两项核心准则：
- **拓扑准则 A（抑制 LRCT 与激发态弛豫）**：**严禁孤立扭曲强给体与弱/不对称 BO 核形成长程 CT**；应通过**区域选择性后期酰化并环**或**共价桥连协同共振（BN–BOCz）**或**刚性梯形多硼锁平**，将氧/羰基单元内嵌为刚性共轭骨架的有机组成部分，保持短程多重共振（SRCT）特征与极小结构弛豫。
- **拓扑准则 B（补偿自旋耦合与抑制固态极化展宽）**：利用**羰基/重杂原子（如氧硫替换）提升 $S_1\text{–}T_n$ SOC 与 $k_{\mathrm{RISC}}$**（或提升辐射速率 $k_r$ 并辅以超荧光敏化层），同时在直接器件中选用**低极性刚性硼氧主体（如 `DOBNA-Tol`、`DOBNA-OAr`）**并控制掺杂浓度，阻止固态极化与分子间堆积展宽。

以下为本通道中已定量验证的三类代表性分子策略及实测器件数据：

#### 策略一：DABNA 骨架后期区域选择性酰化并环 + 超荧光敏化（`p-tBu-DABNA-CO-TBP`）
- **拓扑与耦合机制**：`matsumuro-2026-acylation` [^1][^3]（`obn-obo-acylation-packing-blue` [^1][^9]）对叔丁基化 DABNA 进行后期区域选择性酰化并环锁定，在维持核心短程窄带（`1 wt% PhCzBCz` 薄膜 PL 为 `454 nm / 22 nm`）的同时，将计算 $S_1\text{–}T_1$ SOC 从母体 `p-tBu-DABNA` 的 **`0.046 cm⁻¹`** 放大近十倍至 **`0.434 cm⁻¹`**（单酰化中间体 `p-tBu-DABNA-CO` 为 `0.367 cm⁻¹`）。
- **定量器件数据**：采用 `PPF` 主体搭配 `m4TCzPhBN` 敏化剂的超荧光器件，在 **`451 nm`** 深蓝区实现 **`29 nm`** 的 EL FWHM，峰值 EQE 达 **`27.9%`**，100 cd/m² 与 1,000 cd/m² 时 EQE 分别为 `19.6%` 与 `11.6%`（`wiki:matsumuro-acylated-*`）。

#### 策略二：硼氮（BN）核与硼氧咔唑（BOCz）共价桥连协同共振（`BNCz-BOCz`、`BNA-BOCz`）
- **拓扑与动力学机制**：`he-2026-bridged-bocz` [^1]（`obn-obo-acylation-packing-blue` [^4]）将硼氮单元与硼氧咔唑共价融合构建桥连协同共振骨架。在 `1 wt% SiTrzCz2` 薄膜中，`BNCz-BOCz` 与 `BNA-BOCz` 兼具高辐射速率（$k_r = 3.8 \times 10^7$ 与 $2.1 \times 10^7\ \mathrm{s^{-1}}$）和极低非辐射速率（$k_{nr} = 1.1 \times 10^5$ 与 $3.4 \times 10^5\ \mathrm{s^{-1}}$），$k_{\mathrm{RISC}}$ 分别为 $0.5 \times 10^5$ 与 $1.7 \times 10^5\ \mathrm{s^{-1}}$（瞬时/延迟 PLQY 分别为 `95.4% / 4.3%` 与 `58% / 40.4%`，延迟寿命 `38.2 μs` 与 `10.2 μs`）。
- **定量器件数据**：
  - **直接器件**：两者均在 **`~455 nm`**（`BNA-BOCz` EL 峰实测为 `455 nm`）处锁定仅 **`23 nm`** 的超窄 EL FWHM，峰值 EQE 高达 **`40.2%`**（`BNCz-BOCz`）与 **`36.9%`**（`BNA-BOCz`）。
  - **超荧光器件**：峰值 EQE 进一步提升至 **`42.6%`**（`BNCz-BOCz`）与 **`40.7%`**（`BNA-BOCz`，EL 峰 `454 nm`），EL FWHM 微增至 **`27 nm`**（仍严格低于 30 nm）。

#### 策略三：刚性多硼氧杂骨架结合氧硫替换或梯形氟化 + 刚性硼氧主体匹配（`DOB2-DABNA-C-NP` 含硫体、`4F-BOB4`）
- **策略 3A（不对称多硼氧硫替换配对 `DOBNA-Tol`）**：`ochi-2025-dob2-sulfur` [^1][^3][^4]（`dob2-bodpab-sulfur-twist-retention` [^2][^6]）将多硼氧核中的氧进行定向硫替换得到 `DOB2-DABNA-C-NP-S-1`，在 `1 wt% PS` 膜中保持 `458 nm / 20 nm` 窄带的同时将 $k_{\mathrm{RISC}}$ 由母体 `9.0 × 10⁵ s⁻¹` 提升至 **`2.9 × 10⁶ s⁻¹`**；掺入 `1 wt% DOBNA-Tol` 刚性硼氧主体制成直接器件，EL 达 **`461 nm / 22 nm`**，峰值、1,000 cd/m² 与 10,000 cd/m² EQE 依次为 **`24.3%`**、**`23.9%`**（保持率 $>98\%$）和 **`18.7%`**，初始 500 cd/m² 实测 LT50 达 **`39 h`**（全面优于未硫替换母体 `DOB2-DABNA-C-NP` 在同名 `DOBNA-Tol / 1 wt%` 器件中的 `458 nm / 23 nm`、CIE `(0.137, 0.069)`、峰值/1,000 cd/m² EQE `21.7% / 20.8%` 及 500 cd/m² LT50 `12 h`，跨批归因需核对完整传输层堆栈）。
- **策略 3B（刚性梯形四硼氟化配对 `DOBNA-OAr`）**：`wu-2026-4f-bob4` [^1][^3]（`dob2-bodpab-sulfur-twist-retention` [^4][^8]）构建刚性梯形氟化硼氧核 `4F-BOB4`，甲苯 FWHM 仅 `14 nm`，`5 wt% DOBNA-OAr` 膜 $k_{\mathrm{RISC}} = 1.59 \times 10^6\ \mathrm{s^{-1}}$（甲基对照 `4M-BOB4` 为 `2.22 × 10⁶ s⁻¹`）；在 `2 wt% DOBNA-OAr` 直接器件中实现 **`442 nm / 16 nm`** 的超窄紫蓝发射与 `CIE y = 0.025`（6 V 测光谱；提浓至 `5 wt%` 则获最高峰值 / 1,000 cd/m² EQE `20.9% / 12.8%`）。同理，杂[6]螺烯刚性扩展的 `DB-O / DB-S` 在 `2 wt% DOBNA-OAr` 直接器件中也守住了 `445 nm / 24 nm`（峰值/1,000 cd/m² EQE `27.5% / 11.4%`，100 cd/m² LT50 `24.9 h`）与 `447 nm / 24 nm`（`29.3% / 12.2%`，LT50 `16.1 h`）（`ye-2024-db-helicene` [^1]）。
- **拓扑反例边界（过扭拓扑不可兼顾 <30 nm）**：同用 `DOBNA-OAr` 主体的螺旋扭曲多硼 **`BO-DPAB3 / BO-DPAB4`**（`dob2-bodpab-sulfur-twist-retention` [^3][^7]）虽靠扭曲在 `5 wt%` 取得高峰值 EQE（`25.3% / 30.1%`），但因扭曲弛豫，EL FWHM 由稀甲苯的 `24 / 20 nm` 展宽至 **`30–36 nm`**（`460` 与 `452 nm`），跨过 30 nm 阈值，从反面印证刚性锁平与协同共振对守住 $<30\ \mathrm{nm}$ 深蓝窄带的决定性作用。