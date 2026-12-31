# 一、同一前体的条件分流与非经典断键硼化

## 1.1 大环 ACCz 的腔内与外围选择性硼化

Keshri 等（2025）以含咔唑基团的氮杂杯[3]芳烃（azacalix[3]arene，ACCz）为共同前体，通过改变三卤化硼的种类和反应条件，实现了硼原子嵌入位置的翻转。

| 硼化试剂 | 温度 | 反应条件 | in-B-ACCz 分离产率 | ex-B-ACCz 分离产率 |
|---|---:|---|---:|---:|
| BBr₃ | 220 °C | 约30当量，1,2-二氯苯，密封耐压容器，随后以 i-Pr₂NEt 处理 | 17% | — |
| BBr₃ | 160 °C | 较温和的硼化条件 | 未获得 | — |
| BI₃ | 160 °C | 2当量 | 约1% | 29% |

其中“—”表示当前通道核实的主文未明确给出该项分离产率。

BI₃ 的使用使外围产物成为主要分离产物，并将腔内产物的产率压低至约1%。内外硼化结构均通过单晶 X 射线衍射得到确认。

**出处**：Wiki `regioselective-borylation` [^1]、`keshri-2025-accz`；原始 PDF [keshri-2025-accz.pdf#page=2](<<WIKI_ROOT>/raw/imports/papers/keshri-2025-accz.pdf#page=2>)，Fig. 1、Section 2。

### 非经典 C–C 断键硼化机理

两条反应路径具有不同的成键机制。

- **腔内硼化（in-B-ACCz）**：连续发生三次分子内 bora-Friedel–Crafts 反应，将腔内三个芳香 C–H 键转化为三个 C–B 键，形成近似平面的硼中心 4,8,12-三氮杂三角烯结构。
- **外围硼化（ex-B-ACCz）**：初始反应生成含有 –BI₂ 基团的中间体。该中间体具有足够强的亲电性，能够进一步攻击邻近均三甲苯基（Mes）的邻位甲基取代碳，诱导芳基 C(sp²)–CH₃ 键断裂，伴随脱甲基形成新的 C–B 键。

后一过程属于非经典的亲电 **C–Me bora-Friedel–Crafts 硼化**，实现了以碳–碳键断裂为代价的外围成环。

DFT 构象分析还发现，ACCz 的两种稳定构象具有不同的亲核反应区域。

| 计算参数 | 数值 |
|---|---:|
| 局部最低能构象 A 与全局最低能构象 B 的能量差 | 1.24 kJ·mol⁻¹ |
| A → B 构象翻转活化能 | 7.75 kJ·mol⁻¹ |

构象 B 的 HOMO 主要集中在腔内氨基邻位碳原子，倾向于腔内硼化。构象 A 的 HOMO 在外围咔唑邻位具有较高分布，倾向于外围硼化。因此，柔性大环的构象变化参与了反应区域选择性的调控。

上述路径属于作者根据产物结构及计算提出的合理机理。部分硼化中间体的相对 Gibbs 自由能尚不足以完整解释区域选择性。

**出处**：Wiki `keshri-2025-accz`；原始 PDF [keshri-2025-accz.pdf#page=2](<<WIKI_ROOT>/raw/imports/papers/keshri-2025-accz.pdf#page=2>)、[#page=3](<<WIKI_ROOT>/raw/imports/papers/keshri-2025-accz.pdf#page=3>)，Fig. 2a。

## 1.2 内外硼化异构体的谱宽与 RISC 反差

原文 Table 1 给出了两种波长和能量单位的半峰全宽，以及完整的激发态动力学参数。

测量条件为脱氧甲苯溶液，浓度 \(1\times10^{-5}\) M，瞬态发光测量温度为300 K。

| 光物理参数 | in-B-ACCz | ex-B-ACCz |
|---|---:|---:|
| PL 峰值 | 394 nm | 463 nm |
| FWHM（波长单位） | 20 nm | 30 nm |
| FWHM（能量单位） | 0.16 eV | 0.17 eV |
| PLQY | 37% | 97% |
| 瞬时荧光量子产率 | 35% | 32% |
| 延迟荧光量子产率 | 2% | 65% |
| 瞬时荧光寿命 | 3.5 ns | 3.5 ns |
| 延迟荧光寿命 | 37 μs | 22 μs |
| \(k_r\) | \(2.9\times10^7\) s⁻¹ | \(2.6\times10^7\) s⁻¹ |
| \(k_{\mathrm{ISC}}\) | \(5.5\times10^7\) s⁻¹ | \(5.8\times10^7\) s⁻¹ |
| \(k_{\mathrm{RISC}}\) | \(2.0\times10^3\) s⁻¹ | \(1.4\times10^5\) s⁻¹ |
| \(\Delta E_{\mathrm{ST}}\) | 0.17 eV | 0.13 eV |

### 两个显著反差

- **波长域与能量域的谱宽反差**：外围异构体的波长半峰宽增加50%，由20 nm增至30 nm。但能量半峰宽仅由0.16 eV增加至0.17 eV，增幅约6.25%。由于 \(E=hc/\lambda\) 的非线性关系，不同中心波长的 nm 谱宽需要结合能量单位比较。
- **RISC 动力学反差**：外围异构体的 \(k_{\mathrm{RISC}}\) 是腔内异构体的 **70倍**。外围骨架的扭曲带来更大的自旋–轨道耦合矩阵元，配合较小的 \(\Delta E_{\mathrm{ST}}\)，显著促进反向系间窜越。

这里的瞬时与延迟荧光量子产率均为绝对分量，二者之和等于总 PLQY。速率常数依据原文表注的荧光动力学关系估算，\(\Delta E_{\mathrm{ST}}\) 则由荧光和磷光峰位估算。

**出处**：Wiki `keshri-2025-accz`；原始 PDF [keshri-2025-accz.pdf#page=4](<<WIKI_ROOT>/raw/imports/papers/keshri-2025-accz.pdf#page=4>)，Fig. 3、Table 1 及表注。

## 1.3 IDCz-Br 的一锅单硼/双硼分流

Lee 等（2026）使用含溴稠环吲哚咔唑前体 IDCz-Br，通过连续锂化、BBr₃ 硼化及分子内关环的一锅反应，得到三种不同颜色的 MR-TADF 发射体。

| 产物 | 骨架类型 | 135 °C 分离产率 | 165 °C 分离产率 |
|---|---|---:|---:|
| BN-G | 单硼，绿光 | 27% | 15% |
| BN-Y | 双硼，黄光 | 8% | 10% |
| BN-R | 双硼，红光 | 1% | 6% |
| 三种产物合计 | — | 36% | 31% |

升温有利于双硼产物的形成，尤其使 BN-R 的分离产率由1%提高至6%。降温则使单硼 BN-G 的分离产率提高至27%。

这些数值为各自的**分离产率**，未归一化至100%。

计算得到的可能反应路径为：

1. IDCz-Br 经过卤素–锂交换形成双锂化物。
2. 与过量 BBr₃ 反应形成 Int-1。
3. 第一处分子内亲电 C–B 成键优先发生在外围三苯胺单元。
4. 后续硼化延续外围位点的选择性。
5. 在反应后期，中央 IDCz 母核的硼化产生能量相近的 Int-8 和 Int-9，进而分别形成双硼区域异构体 BN-Y 与 BN-R。

**出处**：Wiki `divergent-synthesis` [^1]、`lee-2026-bn-gyr-one-pot`；原始 PDF [lee-2026-bn-gyr-one-pot.pdf#page=2](<<WIKI_ROOT>/raw/imports/papers/lee-2026-bn-gyr-one-pot.pdf#page=2>)，Section 2。

# 二、空间位阻控制关环及后期双硼化的效率–寿命权衡

## 2.1 23cIC 桥连双硼骨架的 exo/endo 关环

Fan 等（2026）以 indolo[2,3-c]carbazole（23cIC）为桥接骨架，借助外围取代基的空间位阻控制多位点亲电硼化，获得两种双硼发射体。

| 参数 | Tbu-exo | Ad-tph-endo |
|---|---|---|
| 外围位阻设计 | 叔丁基 | 体积更大的1-金刚烷基 |
| 关环产物 | 不对称 exo 构型 | C₂ 对称 endo 构型 |
| 手性结构 | 不对称双硼骨架 | B/N [7]螺烯，可拆分 P/M 对映体 |
| PL 发射峰 | 524 nm | 566 nm |
| FWHM | 20 nm | 25 nm |
| PLQY | 95% | 95% |
| 延迟荧光寿命 | 116 μs | 228 μs |
| \(k_{\mathrm{RISC}}\) | \(1.50\times10^4\) s⁻¹ | \(6.15\times10^3\) s⁻¹ |

光谱测量采用稀甲苯溶液，浓度约 \(10^{-5}\) M。

较小的叔丁基取代条件下，朝侧边苯环关环有利于降低空间排斥，形成 Tbu-exo。更庞大的1-金刚烷基改变了竞争关环路径的位阻关系，使 Ad-tph-endo 成为动力学有利的主要产物。其两个硼化位点连接于23cIC中央苯环，形成高度扭曲的 [7]螺烯结构。

两种 Ad-tph-endo 对映体表现出相反的圆偏振发光特性。

- (P)-Ad-tph-endo：\(g_{\mathrm{lum}}=+3.60\times10^{-3}\)。
- (M)-Ad-tph-endo：\(g_{\mathrm{lum}}=-3.61\times10^{-3}\)。

这说明外围位阻设计能够同时控制硼化成键位置、骨架对称性和螺旋手性。两种化合物同时存在外围取代基差异，因此其全部光谱差异无法仅归因于 exo/endo 方向。

**出处**：Wiki `regioselective-borylation` [^2]、`fan-2026-23cic-borylation` [^1–3]；原始 PDF [fan-2026-23cic-borylation.pdf#page=2](<<WIKI_ROOT>/raw/imports/papers/fan-2026-23cic-borylation.pdf#page=2>)、[#page=3](<<WIKI_ROOT>/raw/imports/papers/fan-2026-23cic-borylation.pdf#page=3>)，Fig. 1及结构分析。表中动力学与 CPL 细节来自 Wiki 对原文电子页5–6、Table 1 的记录。

## 2.2 ν-DABNA-M 的后期直接双硼化扩环

Hao 等（2025）采用已有双硼母核 ν-DABNA-M，利用甲基（Me）及均三甲苯基（Mes）提供位阻保护，引导额外两个硼原子在目标位置成键，得到四硼扩展骨架 **ν-DABNA-M-B-Mes**。

这一扩环策略实现了较大的共轭骨架与深蓝移并存。

| 参数 | ν-DABNA-M | ν-DABNA-M-B-Mes |
|---|---:|---:|
| PL 发射峰 | 473 nm | 463 nm |
| PLQY | 92% | 93% |
| 衍生物 PMMA 膜 FWHM | — | 16 nm |
| 直接 OLED 的 EL 峰 | 477 nm | 467 nm |
| 直接 OLED 的 EL FWHM | 16 nm | 16 nm |

理论计算亦显示，扩展母核 ν-DABNA-B-Mes 的跃迁偶极矩为9.48 D，高于未经扩环的 ν-DABNA-core 的6.65 D，体现出后期双硼化对光学跃迁的增强。

**出处**：Wiki `hao-2025-late-borylation`、`late-stage-borylation`；原始 PDF [hao-2025-late-borylation.pdf#page=3](<<WIKI_ROOT>/raw/imports/papers/hao-2025-late-borylation.pdf#page=3>)、[#page=6](<<WIKI_ROOT>/raw/imports/papers/hao-2025-late-borylation.pdf#page=6>)、[#page=7](<<WIKI_ROOT>/raw/imports/papers/hao-2025-late-borylation.pdf#page=7>)，Table 2及结论。

## 2.3 直接 OLED 与铂配合物敏化 OLED 的寿命反差

| 器件参数 | ν-DABNA-M 直接器件 | ν-DABNA-M-B-Mes 直接器件 | ν-DABNA-M-B-Mes 磷光敏化器件 |
|---|---:|---:|---:|
| 终端发射体浓度 | 1 wt% | 1 wt% | 1 wt% |
| PtON-TBBI 敏化剂 | 无 | 无 | 13 wt% |
| EL 峰值 | 477 nm | 467 nm | 467 nm |
| EL FWHM | 16 nm | 16 nm | 17 nm（96 meV） |
| \(LT_{80}\)，100 cd·m⁻² | 67 h，实测 | 15 h，实测 | 1,010 h，外推 |
| \(LT_{80}\)，1,000 cd·m⁻² | — | — | 16 h，实测 |

### 直接发光器件

在相同初始亮度100 cd·m⁻²下，后期双硼化使 \(LT_{80}\) 从67 h下降至15 h，降低约77.6%。

作者将其部分归因于发射光子能量提高，从477 nm对应的约2.60 eV增加至467 nm对应的约2.65 eV，可能促进高能激发态相关的降解反应。

### 磷光敏化器件

引入13 wt% 铂配合物 PtON-TBBI 后，发射体仍维持467 nm深蓝发射，最大 EQE 为25.6%，在1,000 cd·m⁻²下仍达到23.7%。

敏化器件的寿命直接测量值为初始亮度1,000 cd·m⁻²下的16 h。原文使用亮度加速指数 \(n=1.8\) 外推：

\[
LT_{80}(100)=LT_{80}(1000)
\left(\frac{1000}{100}\right)^{1.8}
\]

\[
=16\times10^{1.8}\approx1010\ \mathrm{h}
\]

由此，相对于同一发射体直接 OLED 的15 h实测值，在100 cd·m⁻²口径下得到约67.3倍的预计寿命提升。这个倍数含有亮度加速外推。

\(LT_{80}\) 的终点统一为器件亮度下降至初始亮度的80%。

**出处**：Wiki `late-stage-borylation` [^1]、`hao-2025-late-borylation` [^1,^3]；原始 PDF [hao-2025-late-borylation.pdf#page=6](<<WIKI_ROOT>/raw/imports/papers/hao-2025-late-borylation.pdf#page=6>)，Table 2及表注；[#page=7](<<WIKI_ROOT>/raw/imports/papers/hao-2025-late-borylation.pdf#page=7>)，磷光敏化器件及寿命外推公式。

# 三、后期无催化剂区域选择性酰化

## 3.1 酰化试剂、光照及路易斯酸的反常条件

Matsumuro 等（2026）以含 N–H 位点的硼氮多重共振化合物 p-tBu-DABNA-NH 为模型底物，实现了芳香碳位点的直接区域选择性酰化。

| 反应条件 | 实验结果 |
|---|---|
| 苯甲酰氯，室内荧光灯照明，120 °C，18 h | 目标 C–C 成键产物87%，回收原料11% |
| 苯甲酰氯，避光，120 °C | 目标产物99% |
| 苯甲酸，避光，120 °C | 未观察到目标产物 |
| 苯甲酸甲酯，避光，120 °C | 未观察到目标产物 |
| 苯甲酸酐，避光，120 °C | 未观察到目标产物 |
| 苯甲酰氯，加入 AlCl₃ | 室温即可反应，但产率中等，产生多种副产物 |

该反应具有三个重要条件特征。

- **要求高亲电性的酰氯**。苯甲酰氯能够在无额外路易斯酸催化的情况下完成 C–C 成键。
- **避光有利于提高产率**。避光条件下的产率由87%提高至99%。作者推测光激发可能诱发电子转移及竞争副反应，其确切光化学机制尚未确定。
- **AlCl₃ 无助于提高反应效率**。加入传统路易斯酸虽然降低了反应温度，但伴随多种副产物，进一步增加 AlCl₃ 用量也未改善反应效率。

AlCl₃ 各当量对应的具体分离产率位于论文补充表 S5，当前通道核实的主文未记载该项数值。

**出处**：Wiki `matsumuro-2026-acylation`；原始 PDF [matsumuro-2026-acylation.pdf#page=2](<<WIKI_ROOT>/raw/imports/papers/matsumuro-2026-acylation.pdf#page=2>)、[#page=3](<<WIKI_ROOT>/raw/imports/papers/matsumuro-2026-acylation.pdf#page=3>)，Fig. 2、Table S2与S5的正文讨论。

## 3.2 氮桥逐步替换为氧桥产生的反应活性断崖

| 母核类型 | 反应温度 | 反应结果 |
|---|---:|---|
| p-tBu-DABNA-NH | 120 °C | 最优避光条件下产率99% |
| 去除叔丁基的 DABNA 衍生物 | 150 °C | 需要提高温度才能发生反应 |
| 一个桥连 N 被 O 替换的衍生物 | 200 °C | 产率仅12% |
| 两个桥连 N 被 O 替换的 DOBNA | 200 °C | 无反应 |

去除叔丁基后的具体分离产率，以及99%优化产率对应的独立分离产率，本次核实的主文文字未明确给出，故保留其原有产率口径。

氧原子的引入降低了母核 HOMO 能级，使芳香碳位点提供电子密度的能力下降，显著削弱亲电芳酰化所需的亲核性。当两个氮桥均被氧桥替换后，即使将温度提高至200 °C，仍未观察到目标反应。

**出处**：Wiki `matsumuro-2026-acylation`、`obn-obo-acylation-packing-blue`；原始 PDF [matsumuro-2026-acylation.pdf#page=3](<<WIKI_ROOT>/raw/imports/papers/matsumuro-2026-acylation.pdf#page=3>)，Fig. 3及正文。

## 3.3 DFT 活化自由能及 Fukui 函数解释

原文采用 B3LYP-D3BJ/6-31+G(d) 进行几何优化及热力学校正，以 SMD 邻二甲苯溶剂模型进行单点计算，并通过 IRC 计算确认过渡态与相邻极小值的连接。

各反应的计算 Gibbs 活化自由能如下。

| 反应路径 | \(\Delta G^\ddagger\)（kcal·mol⁻¹） |
|---|---:|
| 苯甲酰氯，芳香 C-酰化 | 21.6 |
| 苯甲酰氯，N-酰化 | 25.3 |
| 苯甲酸，芳香 C-酰化 | 65.0 |
| 苯甲酸甲酯，芳香 C-酰化 | 64.2 |

以上数值均相对于各自反应物复合物计算。

对于目标 C-酰化路径，初始 π 复合物中两个反应碳原子间距为3.18 Å，形成 arenium-ion 型过渡态时，成键中的 C–C 距离缩短至1.593 Å。随后脱除 HCl 并恢复芳香性。

苯甲酰氯的 C-酰化势垒比竞争性 N-酰化低3.7 kcal·mol⁻¹。苯甲酸及苯甲酸甲酯的活化势垒则超过64 kcal·mol⁻¹，与实验中未生成目标产物相符。

### Fukui 函数揭示的亲核位点选择性

采用 B3LYP/def2-SVP 水平计算凝聚 Fukui 函数，图示等值面为0.005。

- 二苯胺、咔唑和吩噁嗪等常规含 N–H 化合物，其氮原子具有更强的亲核性，实验中主要形成酰胺。
- DABNA-NH 的 MR 型电子结构使前线轨道呈现原子尺度的交替局域分布。
- DABNA 中央苯环上相对于氮原子的两个邻位碳具有高于 N–H 氮原子的亲核性。结合空间位阻，该分布解释了芳香 C-酰化的区域选择性。

因此，氮桥提供的电子富集效应和 MR 型前线轨道局域化，共同构成了无路易斯酸酰化能够发生的电子结构基础。

**出处**：Wiki `matsumuro-2026-acylation`；原始 PDF [matsumuro-2026-acylation.pdf#page=3](<<WIKI_ROOT>/raw/imports/papers/matsumuro-2026-acylation.pdf#page=3>)、[#page=4](<<WIKI_ROOT>/raw/imports/papers/matsumuro-2026-acylation.pdf#page=4>)，Fig. 4a–c。

## 3.4 酰化后关环形成羰基深蓝 MR 发射体

区域选择性酰化获得的邻卤代芳酰基中间体可进一步进行 Pd 催化分子内偶联，构建羰基稠环。

| 酰化中间体 | 分子内关环分离产率 |
|---|---:|
| 邻溴代苯甲酰基衍生物 | 81% |
| 溴代萘甲酰基衍生物 | 64% |
| 氯代噻吩甲酰基衍生物 | 42% |

羰基稠环的构建产生深蓝移、谱带收窄及自旋–轨道耦合增强。

| 化合物 | PL 峰 | FWHM | 计算 \(S_1-T_1\) SOC |
|---|---:|---:|---:|
| p-tBu-DABNA | 463 nm | 26 nm | 0.046 cm⁻¹ |
| p-tBu-DABNA-CO | 448 nm | 20 nm | 0.367 cm⁻¹ |
| p-tBu-DABNA-CO-TBP | 454 nm¹ | 22 nm¹ | 0.434 cm⁻¹ |

¹ p-tBu-DABNA-CO-TBP 的数值对应1 wt% PhCzBCz 薄膜。

最终的 p-tBu-DABNA-CO-TBP 采用 m4TCzPhBN 作为 TADF 敏化剂，制备超荧光 OLED，实现451 nm发射、29 nm半峰宽及27.9%的最大 EQE。

**出处**：Wiki `matsumuro-2026-acylation` [^1,^3]；原始 PDF [matsumuro-2026-acylation.pdf#page=4](<<WIKI_ROOT>/raw/imports/papers/matsumuro-2026-acylation.pdf#page=4>)，Fig. 6–7；[#page=7](<<WIKI_ROOT>/raw/imports/papers/matsumuro-2026-acylation.pdf#page=7>)，器件及 SOC 对照。

# 四、跨文献综合结论

| 调控维度 | 代表体系 | 最关键的实验结果 |
|---|---|---|
| 三卤化硼试剂与温度 | ACCz | BBr₃ → BI₃ 改变成环位置，外围脱甲基硼化产率29%，RISC 加快70倍 |
| 一锅反应温度 | IDCz-Br | 135 → 165 °C，单硼 BN-G 由27%降至15%，双硼 BN-R 由1%升至6% |
| 外围空间位阻 | 23cIC | 叔丁基与金刚烷基引导 exo/endo 双硼成环及 [7]螺烯手性 |
| 后期双硼化 | ν-DABNA-M | EL 蓝移10 nm，直接器件寿命67 → 15 h，铂敏化器件外推寿命1,010 h |
| 酰化条件与杂原子调控 | DABNA-NH | 避光酰氯反应产率99%，单氧桥替换后200 °C仅12%，双氧桥替换后无反应 |

这些研究共同表明，含硼 MR 骨架的区域选择性受到试剂亲电性、底物局域电子密度、构象和空间位阻的协同控制。通过这些因素可以调节发光骨架的共振拓扑、刚性及激发态动力学。最终器件的寿命收益还高度依赖激子产生和能量转移机制，必须在明确敏化配方、初始亮度及寿命测量口径的条件下评价。