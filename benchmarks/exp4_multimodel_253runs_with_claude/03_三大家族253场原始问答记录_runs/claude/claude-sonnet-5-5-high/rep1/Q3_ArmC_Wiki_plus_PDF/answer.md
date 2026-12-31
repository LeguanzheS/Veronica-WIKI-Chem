以下结论来自 Wiki 页面和 PDF 原页回查。除 §1.3 的 ACCz 器件数据外，其余数值都已在 PDF 原页核实。PDF 均在 `.../raw/imports/papers/` 下。

## 1. 同一前体的条件分流与非经典断键硼化

### 1.1 大环前体 ACCz（氮杂杯[3]芳烃）：换三卤化硼即翻转内外选择性

出处：Wiki `keshri-2025-accz`、`regioselective-borylation`；PDF `keshri-2025-accz.pdf#page=2`、`#page=3`、`#page=4`（Table 1）。

| 条件 | 主产物 | 分离产率 |
|---|---|---|
| BBr₃ 约 30 equiv.，1,2-二氯苯，220 °C，密封耐压，随后加 i-Pr₂NEt | in-B-ACCz（腔内 C–H 硼化） | 17% |
| 较温和的 BBr₃ 条件（约 160 °C） | 腔内硼化不发生，未得 in-B-ACCz | — |
| BI₃ 2 equiv.，160 °C | ex-B-ACCz（外围硼化） | 29%，同时得 in-B-ACCz 约 1%（可忽略） |

- in-B-ACCz 由腔内三个 C–H 经串联 bora-Friedel–Crafts 转成三个 C–B 键，形成以硼为中心的 4,8,12-三氮杂三角烯骨架（#page=2）。
- 文中把 160 °C 下 BBr₃ 无反应归因于拥挤的腔内位点对亲电试剂活性低（"presumably"，#page=2）。
- 两个异构体的归属都有单晶 X 射线证据（#page=2）。

### 1.2 强亲电 BI₃ 的非经典断键

出处：`keshri-2025-accz.pdf#page=2`、`#page=3`。

- **断键方式**：BI₃ 先在外围生成 –BI₂ 中间体。该中间体亲电性足够强，引发分子内硼化，同时使邻位均三甲苯（mesityl）基发生 ortho-脱甲基，即 C(aryl)–CH₃ 键断裂、C–B 键形成。文中称之为"non-classical electrophilic C–Me bora-Friedel–Crafts"。
- **构象解释**：ACCz 有两个构象异构体，构象 A 相对构象 B 能量高 1.24 kJ/mol，A→B 翻转势垒为 7.75 kJ/mol，二者在反应温度下共存。构象 B 的 HOMO 集中在腔内氨基邻位，利于内硼化。构象 A 的 HOMO 集中在外围咔唑基邻位，利于外硼化（#page=3）。
- **边界**：作者指出，按部分硼化中间体的相对吉布斯自由能（Fig. S6、S7，当前通道未读取）难以解释该选择性。因此机理仍是"合理推测"，不是定论。

### 1.3 内外异构体的光谱与 k_RISC

出处：`keshri-2025-accz.pdf#page=4`，Table 1。条件为脱氧甲苯，10⁻⁵ M，绝对 PLQY 用积分球测。

| 指标 | in-B-ACCz | ex-B-ACCz |
|---|---|---|
| PL 峰 | 394 nm | 463 nm |
| FWHM | 20 nm / 0.16 eV | 30 nm / 0.17 eV |
| Φ_PL | 37% | 97%（Φ_p 32%，Φ_d 65%） |
| τ_d | 37 μs | 22 μs |
| k_RISC | 0.02×10⁵ s⁻¹ | 1.4×10⁵ s⁻¹ |
| ΔE_ST | 0.17 eV | 0.13 eV |

- k_RISC 倍数：1.4 ÷ 0.02 = 70 倍（按表值计算）。
- 半峰宽反差取决于单位：以 nm 计，ex 比 in 宽 10 nm，约 1.5 倍；以 eV 计，两者几乎相同（0.16 与 0.17 eV）。这是因为 in-B 发光在约 394 nm 的短波区，同样的能量宽度换算成 nm 更窄。
- 计算显示 ex-B-ACCz 的自旋轨道耦合（SOC）更大，作者归因于扭曲的 azacalix[3]arene 单元（#page=4）。
- 器件：Wiki 记载 2 wt% ex-B-ACCz 掺杂 mCBP 的器件 EL 为 466 nm / 33 nm，最大 EQE 为 23.1%（`keshri-2025-accz`，脚注 3，指向 #page=4、#page=5）。这一项我没有在 PDF 上单独回查。

### 1.4 含溴稠环吲哚咔唑前体 IDCz-Br：温度分流

出处：Wiki `lee-2026-bn-gyr-one-pot`、`divergent-synthesis`；PDF `lee-2026-bn-gyr-one-pot.pdf#page=2`、`#page=6`（Table 1）。

该工作采用锂化–硼化–关环一锅法，硼源是过量 BBr₃，没有更换三卤化硼试剂，变量只有温度。

| 产物 | 165 °C 分离产率 | 135 °C 分离产率 |
|---|---|---|
| BN-G（单硼） | 15% | 27% |
| BN-Y（双硼异构体） | 10% | 8% |
| BN-R（双硼异构体） | 6% | 1% |

- 降温使单硼产物升高，两个双硼产物下降。
- DFT 给出的路径：先在外侧三苯胺单元硼化，最后才在中心 IDCz 核处分叉为 BN-Y 与 BN-R。
- 光物理（Table 1，脱氧甲苯；FWHM 按 nm/meV 给出）：

| 产物 | PL 峰 | FWHM | k_RISC |
|---|---|---|---|
| BN-G | 516 nm | 20 nm / 92 meV | 3.3×10³ s⁻¹ |
| BN-Y | 538 nm | 19 nm / 81 meV | 17×10³ s⁻¹ |
| BN-R | 594 nm | 22 nm / 76 meV | 5.2×10³ s⁻¹ |

- BN-Y 的 k_RISC 约为 BN-G 的 5 倍（17 ÷ 3.3）。
- 这里的 BN-G/Y/R 不是"内/外异构体"，不能与 §1.3 的 70 倍混用。该文没有出现腔内/外围翻转，也没有 BI₃ 条件。

## 2. 位阻导向关环与后期双硼化的效率–寿命权衡

### 2.1 23cIC 桥连双硼：位阻决定 exo 还是 endo

出处：Wiki `fan-2026-23cic-borylation`；PDF `fan-2026-23cic-borylation.pdf#page=3`、`#page=6`（Table 1、势垒与器件段）。

- 路线：一锅串联 Friedel–Crafts 硼化，溶剂为无水二甲苯。
- 第一次取代：优先发生在中心苯环，依据是静电势（ESP）与双描述符计算（Fig. S28）。
- 第二次取代：
  - Tbu-exo：叔丁基位阻小，向侧苯环旋转可降低位阻，热力学和动力学都有利。
  - Ad-tph-endo：R1 = 1-金刚烷基，R2 = 3,5-二叔丁基苯基，位阻强烈增大，使 endo 成为动力学主产物（Fig. S29）。
  - endo 异构体为 C₂ 对称的 B,N 杂 [7] 螺烯，已拆分出 (P)/(M) 对映体（HPLC 纯度 99.8%/99.7%，ee 99.6%/99.3%）。
  - 构型翻转的吉布斯自由能垒计算值达 90.0 kcal/mol；模拟蒸镀（250 °C）后 ee 仍为 99.3%/99.2%。
- 外围基团同时改变，光谱差异不能全归于关环方向（`regioselective-borylation` 的提醒）。
- 光物理（Table 1，甲苯，10⁻⁵ M）：

| 产物 | PL 峰 | FWHM | k_RISC | τ_d |
|---|---|---|---|---|
| Tbu-exo | 524 nm | 20 nm | 1.50×10⁴ s⁻¹ | 116 μs |
| Ad-tph-endo | 566 nm | 25 nm | 6.15×10³ s⁻¹ | 228 μs |

- 两者 Φ_PL 均为 95%（N₂ 饱和）。表注把瞬态寿命标为 O₂ 饱和，而正文写作通氮，这个口径差异需要保留。
- Wiki 记载的圆偏振数据 g_lum 约 ±3.6×10⁻³（光致）、CPEL 约 1.0×10⁻³，我没有在 PDF 上回查。

### 2.2 ν-DABNA-M 的后期直接双硼化

出处：Wiki `hao-2025-late-borylation`、`late-stage-borylation`；PDF `hao-2025-late-borylation.pdf#page=3`、`#page=4`、`#page=5`、`#page=6`（Table 2）、`#page=7`。

- **位阻保护**：母体 ν-DABNA-M 带 Me 和 Mes 基团，用于保护不想反应的位点。
- **合成路线（#page=4）**：
  - 前体 3 经 Cl 导向的一步双硼化（化学计量 BI₃），得 ν-DABNA-M-Cl，产率 40%。
  - 再用 NiCl₂(dppe)/NaBH₄ 脱氯，得 ν-DABNA-M，产率 90%。
  - 最后用 BI₃ 做后期双硼化，再以 Mes-MgBr 淬灭，得 ν-DABNA-M-B-Mes，产率 48%。
- **光物理（PMMA，1 wt%，#page=5）**：

| 指标 | ν-DABNA-M | ν-DABNA-M-B-Mes |
|---|---|---|
| λ_max | 473 nm | 463 nm |
| FWHM | 17 nm | 16 nm |
| Φ_PL | 0.92 | 0.93 |
| k_RISC（#page=6） | 1.22×10⁵ s⁻¹ | 2.05×10⁵ s⁻¹ |
| ΔE_ST | 117 meV | 109 meV |

- 计算模型（ν-DABNA-core 与 ν-DABNA-B-Mes）：S₀–S₁ 为 3.07 与 3.09 eV，跃迁偶极矩 6.65 与 9.48 D，f 为 0.4470 与 0.8425。
- 水平取向 Θh 为 80.4% 与 86.7%（#page=6）。

### 2.3 器件寿命：直接实测与外推要分开

出处：`hao-2025-late-borylation.pdf#page=6`（Table 2 及表注）、`#page=7`。

| 器件 | 条件 | LT80 | 性质 |
|---|---|---|---|
| ν-DABNA-M，无敏化，1 wt% | 起始亮度 100 cd/m² | 67 h | 直接实测 |
| ν-DABNA-M-B-Mes，无敏化，1 wt% | 起始亮度 100 cd/m² | 15 h | 直接实测 |
| ν-DABNA-M-B-Mes，13 wt% PtON-TBBI 敏化（PSF） | 起始亮度 1,000 cd/m² | 16 h | 直接实测 |
| 同上 PSF 器件 | 折算至 100 cd/m² | 1,010 h | 外推 |

- 无敏化器件中，深蓝移（477→467 nm，2.60→2.65 eV）使 LT80 由 67 h 降到 15 h。作者推测原因是蓝移后光子能量更高，加速降解。
- 外推公式：LT80@100 = LT80@1000 × (1000/100)ⁿ，n 取 1.8，该值依据文献中以 ν-DABNA 为终端发射体的 PSF 器件假设，不是本器件实测（16 × 10¹·⁸ ≈ 1,010 h）。
- PSF 器件：EL 467 nm，FWHM 17 nm（96 meV），EQE 最大/1,000 cd/m² 为 25.6%/23.7%。
- 由于初始亮度不同，PSF 的 16 h 与无敏化的 15 h 不能直接比较。1,010 h 是加速外推值，不是实测。
- 作者将 PSF 的改善归因于低 HOMO 能级抑制空穴陷阱，这是文中解释，没有被独立验证。

## 3. 后期无催化剂区域选择性酰化

### 3.1 最优条件与反常之处

出处：Wiki `matsumuro-2026-acylation`、`obn-obo-acylation-packing-blue`；PDF `matsumuro-2026-acylation.pdf#page=2`、`#page=3`。

- **模型底物**：p-tBu-DABNA-NH；酰化位点在中心苯环上氮的邻位碳。
- **最优条件**：苯甲酰氯，120 °C，18 h，暗处，无 Lewis 酸，产率 99%。
- **室内荧光灯下**：同样条件产率降到 87%，并回收 11% 原料。机理未明，作者推测光激发的 MR 底物可能发生电子转移而引发副反应。
- **其他酰化试剂**：苯甲酸、苯甲酸甲酯、苯甲酸酐均未得到 C–C 产物。
- **加 AlCl₃**：室温即可反应，但只有中等产率并伴随多种副产物，增加 AlCl₃ 用量也不改善。
- **其他二芳胺**：苯胺、二苯胺、咔唑、吩噁嗪在相同条件下仅在较低温度得到酰胺，无 C–C 成键。
- **后续用途**：酰化中间体经 Pd 催化分子内偶联得到稠环，如 6 元环产物 81%、萘衍生物 64%、噻吩衍生物 42%（#page=4）。

### 3.2 氮桥换成氧桥：断崖式下降

出处：`matsumuro-2026-acylation.pdf#page=3`（Fig. 3）。

| 底物 | 反应条件 | 结果 |
|---|---|---|
| 无叔丁基的底物 | 需 150 °C | 反应可进行 |
| 一个 N 换成 O | 200 °C | 仅 12% 产率 |
| 两个 N 换成 O（DOBNA） | 200 °C | 不反应 |

### 3.3 根源

出处：`matsumuro-2026-acylation.pdf#page=3`、`#page=4`（Fig. 4c）。

- 作者将氧取代后的失活归因于 HOMO 能级降低，使芳环亲核性下降，这是"likely"级别的解释。
- 按凝聚 Fukui 函数（B3LYP/def2-SVP），二苯胺、咔唑、吩噁嗪中最亲核的位点是氮原子，所以只得酰胺。
- DABNA-NH 中，中心苯环上氮邻位的两个碳亲核性大于 N–H 氮。结合位阻，计算结论与实验一致，作者认为 MR 式前线轨道的原子局域化可能有贡献。
- DFT（B3LYP-D3BJ/6-31+G(d)，SMD 邻二甲苯）：
  - 苯甲酰氯的 C-酰化是 arenium 型过渡态，ΔG‡ = 21.6 kcal/mol；竞争的 N-酰化为 25.3 kcal/mol。
  - 苯甲酸为 65.0 kcal/mol，苯甲酸酯为 64.2 kcal/mol，说明只有酰氯才有可行的势垒。
- 当前通道的文本中未记载逐个替代物的 HOMO 数值和具体 Fukui 数值，这些可能只在图中，所以此处只给定性结论。

### 3.4 产物性质（附带信息）

出处：Wiki `matsumuro-2026-acylation`；PDF `matsumuro-2026-acylation.pdf#page=4`、`#page=6`、`#page=7`。

- p-tBu-DABNA 与 p-tBu-DABNA-CO 的荧光峰分别为 463 与 448 nm，FWHM 为 26 与 20 nm，Φ_PL 为 0.801 与 0.714（#page=4）。
- 计算 S₁–T₁ SOC 依次为 0.046、0.367、0.434 cm⁻¹（p-tBu-DABNA、-CO、-CO-TBP）。
- 敏化 OLED 数据，我只核对了 Wiki 脚注（#page=6、#page=7）：EL 451 nm / 29 nm，最大 EQE 27.9%，1,000 cd/m² 时 11.6%。

## 4. 口径提醒

- 内外异构体的 k_RISC 70 倍来自 §1.3 的甲苯溶液。IDCz-Br 三个产物属另一个体系，不能与它混用。
- 光谱宽度在 nm 与 eV 下的结论不同，Hao 的 EL 带宽 17 nm 对应 96 meV。
- LT80 要区分起始亮度、是否敏化以及是否外推。
- 以下几项 PDF 页内没有写明，如实记为"当前通道未记载"：
  - 酰化中氧取代各底物的 HOMO 数值。
  - 酰化中的 Fukui 数值。
  - ACCz 外围硼化的完整中间体能量（见 SI，未读取）。
  - Lee 一文的 SI 合成细节（Wiki 也注明待核验）。