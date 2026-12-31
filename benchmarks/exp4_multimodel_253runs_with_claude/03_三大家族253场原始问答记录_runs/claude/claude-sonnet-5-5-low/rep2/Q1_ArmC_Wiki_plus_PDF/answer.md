# 重原子取代的 k_RISC、器件寿命与上转换：三个层面的回答

**取证范围。** 我只读了 Wiki 页和对应 PDF 页，没有用 sqlite。

**取不到的数据。** 在已读的页面里，我没有找到三类数据：
- 键解离能（BDE）的数值；
- PSeZBN2 的 LT50；
- DBSe-BN 的 LT50 对应的器件结构细节。

这些内容我写成"当前通道未记载"，没有编造。

## 1. k_RISC 跃升与 τ_DF、荧光产率的背离

### 1.1 核心配对：DBTBN → DBSeBN

测量条件：3 wt% 掺杂于 p-PhBCzPh 膜，ΔE_ST 均为 0.13 eV。

| 参数 | DBTBN | DBSeBN |
|---|---|---|
| τ_PF | 3.5 ns | 0.7 ns |
| τ_DF | 20.8 μs | 8.4 μs |
| Φ_PF | 33% | 1% |
| Φ_DF | 61% | 89% |
| Φ_PL | 94% | 90% |
| k_r^S | 9.4×10⁷ s⁻¹ | 1.3×10⁷ s⁻¹ |
| k_ISC | 1.9×10⁸ s⁻¹ | 1.34×10⁹ s⁻¹ |
| k_RISC | 1.3×10⁵ s⁻¹ | 1.11×10⁷ s⁻¹ |

- k_RISC 提高约 85 倍，τ_DF 只缩短 2.48 倍。
- 出处：[risc-residence-bottleneck 脚注 2]；PDF 核对 chen-2025-dbsebn.pdf#page=4 的 Table 1。Wiki 摘要中的 k_ISC 与 PDF 一致。
- 同组配对还有 mPXSe-BN→pPXSe-BN（k_RISC 约 15.2 倍，τ_d 缩短 3.05 倍）和 DSBN→DSeBN（k_RISC 1.92 倍，τ_d 缩短 2.62 倍）。
- 这两组我只读了 Wiki 页，没有回查 PDF。出处：[risc-residence-bottleneck]。

### 1.2 定量解释：S1↔T1 循环逃逸概率

Wiki 的简化模型假设单重态达到准稳态：

- 逃逸概率 p ≈ (k_r^S + k_nr^S) / (k_r^S + k_nr^S + k_ISC)。
- 三重态有效衰减率 ≈ k_loss,T + k_RISC × p。

按 Table 1 的数据，我自己代入计算（非原文数值）：
- k_nr^S 取 k_r^S(1−Φ_PL)/Φ_PL。
- DBTBN：k_nr^S ≈ 6×10⁶ s⁻¹，p ≈ 0.35，k_RISC·p ≈ 4.6×10⁴ s⁻¹，与表列 k_d = 4.8×10⁴ s⁻¹ 吻合。
- DBSeBN：k_nr^S ≈ 1.4×10⁶ s⁻¹，p ≈ 0.011，k_RISC·p ≈ 1.2×10⁵ s⁻¹，与表列 k_d = 1.19×10⁵ s⁻¹ 吻合。

解读：
- 硒取代使 k_ISC 增加约 7 倍，k_r^S 降为约 1/7。
- 激子在 S1 与 T1 之间循环的次数大增，每次返回 S1 后真正发光或损耗的概率只有约 1%。
- 因此表观 k_RISC 的大幅提升，大部分被"更难逃出循环"抵消，宏观 τ_DF 只缩短 2–3 倍。
- 总 PLQY 基本不变（94%→90%），只是 prompt 与 delayed 的比例重分配。
- 出处：[risc-residence-bottleneck]；chen-2025-dbsebn.pdf#page=4。

### 1.3 溴代：MR / Cl-MR / Br-MR

测量条件：DPEPO 10 wt% 膜。

| 项目 | MR | Cl-MR | Br-MR |
|---|---|---|---|
| k_RISC (s⁻¹) | 2.8×10⁴ | 9.8×10⁴ | 5.9×10⁵ |
| τ_d (μs) | 39 | 17 | 9.9 |
| Φ_PF | 70% | 51% | 13% |
| Φ_DF | 5% | 34% | 63% |
| ΔE_ST (eV，溶液/膜) | 0.14/0.13 | 0.14/0.13 | 0.14/0.13 |
| 器件掺量 | 10 wt% | 10 wt% | 20 wt% |
| 最大 EQE | 16% | 17% | 4.2% |
| 最大亮度 | 732 cd/m² | 209 cd/m² | 10.3 cd/m² |

- Wiki 给出的 k_RISC 倍数约为 21 倍（MR→Br-MR）。用户题面所说的"十余倍至近百倍"对应的是 k_RISC 倍数的跨度：Se 配对约 85 倍，其余各组更低。
- 结论是 k_RISC 提升对 ΔE_ST 无贡献，ΔE_ST 不变。
- PDF 核对：lee-2022-halogen-mr.pdf#page=4 的 Table 2 与上表一致，该页文字称 Br-MR 的磷光/荧光比最高。
- 器件数据（Table 4）在 lee-2022-halogen-mr.pdf#page=6。我只读了 Wiki 转述，没有回查 PDF。
- 该表有排印异常：统一标注"100 cd/m² 测 EL 峰"，超过 Br-MR 的最大亮度 10.3 cd/m²。
- 器件崩塌的原因，我读到的页面没有给出独立证据：
  - Wiki 只指出 Br-MR 的器件掺量改为 20 wt%，与前两者不同。
  - 对环芳烷溴代预印本提示这与 C–Br 键稳定性有关，但这是"疑涉"，不是证实。
  - 我没有在 Lee 论文页核对原作者的归因。
- 出处：[lee-2022-halogen-mr]、[halogen-mr-upconversion-vs-oled]。

### 1.4 可辨识性陷阱

按 zou-2024-psezbn.pdf#page=15 的公式（Eq. 1–6）：

- k_r^S = Φ_p·k_p + Φ_d·k_d·（近似）。
- k_nr^S = (1−Φ_PL)/Φ_PL · k_r^S。
- k_ISC = k_p − k_r^S − k_nr^S。
- k_RISC = k_p·k_d·Φ_d / (k_ISC·Φ_p)。

这五个量全部由同一组实测量（τ_p、τ_d、Φ_p、Φ_d、Φ_PL）推出。后果：
- 用这些反推速率去验证"循环抵消模型"，只会得到自洽的结果，因为模型和速率定义共享同一组输入，等于验证了定义本身。
- k_ISC 出现在 k_RISC 的分母里，二者强相关。
- 要真正验证，需要独立约束：变温 TRPL 加种群标定的瞬态吸收（TA），做 S/T 交换的全局拟合，并报告参数相关性与置信区间。
- 出处：[risc-residence-bottleneck]；zou-2024-psezbn.pdf#page=15。

## 2. 含硒直接发光 OLED 的成环拓扑与寿命

### 2.1 三种拓扑的数据

| 拓扑 | 体系 | 效率与滚降 | 寿命 |
|---|---|---|---|
| 外围六元含硒酮环 | BN-STO（对照 BN-XTO） | 峰值 EQE 40.1%；100 cd/m² 39.0%；1,000 cd/m² 28.1%（BN-XTO 为 37.3%/34.1%/18.6%） | LT50：BN-STO 35 h；BN-XTO 354 h（初始 1,000 cd/m²） |
| 母核内嵌六元吩硒嗪环 | PSeZBN2 | k_RISC 2.2×10⁶ s⁻¹；5 wt% 峰值 EQE 29.5%，10,000 cd/m² 25.1% | 当前通道未记载 |
| 稠合五元二苯并硒吩环 | DBSe-BN | k_RISC 2.5×10⁶ s⁻¹；峰值 EQE 38.8%；1,000 cd/m² 33.7% | LT50 为 1,341 h；LT90 为 84 h（初始 1,000 cd/m²） |

- BN-STO 的数据我已回查 PDF：hu-2023-bnsto.pdf#page=5 的 Table 2，在该页脚注 [i] 中，LT50 的初始亮度为 1,000 cd/m²。
- BN-STO 的 k_RISC 为 1.2×10⁵ s⁻¹（Wiki 转述，3.0×10⁴ 对 1.2×10⁵，hu-2023-bnsto.pdf#page=4）。
- PSeZBN2 的 PDF 页 12–13 中我没有检索到 LT50 字样，其寿命也没有进入 Wiki 摘要。
- DBSe-BN 的寿命来自 Wiki 页，我没有在 PDF 逐字核对（liu-2026-dbse-bn.pdf#page=5 的文本层）。
- DBSe-BN 的寿命数据：直接器件 LT50 为 1,341 h。
- DBSe-BN 的 Ir(ppy)₃ 敏化器件，初始 5,000 cd/m² 实测 LT90 为 17 h、LT50 为 318 h；Fig. 4b 外推到 1,000 cd/m² 后 LT90 为 291 h、LT50 为 5,310 h。
- 出处：[selenium-peripheral-bridge-selenophene]、[liu-2026-dbse-bn]。

### 2.2 键能与张力的解释

- Wiki 的判断：BN-STO 的外围 C–Se 键较长（长于 C–S、C–O），在长期电驱动下化学上更脆弱。
- 这一判断在 [selenium-peripheral-bridge-selenophene] 页里是定性的。该页没有给出 BDE 或键长的数值。
- 在五元二苯并硒吩环中，Se 被稠合进平面刚性骨架：
  - 环张力与刚性使 C–Se 键不易在激发态下裂解；
  - 寿命表现与此方向一致，但这是从寿命数据推断的，不是我读到的键能计算。
- 孤立的外围 Se 则容易成为键断裂位点。
- 因此，"激发态或基态碳–杂原子键解离能的定量值"在当前通道未记载。

### 2.3 跨论文比较的条件边界

- BN-STO 对 BN-XTO：同论文、同初始亮度 1,000 cd/m²、同 5 wt% 直接器件，这一对可以直接比。
- DBSe-BN：1,341 h 是 1,000 cd/m² 实测。5,310 h 是由 5,000 cd/m² 外推而得，并且来自敏化器件。
- 不同论文的主体、器件层序和封装不同，所以 35 h 与 1,341 h 不能直接比较。
- 同一页还警告，跨表引用须排查十倍单位换算与亮度表注笔误。

## 3. 电致发光与光化学上转换的反向筛选

### 3.1 溴代在 TTA-UC 中的逆袭

- BNCz→BNCzBr，配 TIPS-Nph：
  - PLQY 从 0.86 降到 0.16；
  - Φ_UC′ 从 1.7% 升到 12.5%，约 7 倍。
- 出处：[gou-bnczbr-upconversion-thesis]，PDF 为 gou-bnczbr-upconversion-thesis.pdf#page=4（摘要）和 page=58（第三章小结）。我只读了 Wiki 转述，没有回查这两页。
- 原因：
  - 光敏剂自身荧光低，恰好说明系间窜越高效，三重态产率高；
  - TTA-UC 的限速步骤是三重态的生成，而不是敏化剂自身发光；
  - 所以按敏化剂自身 PLQY 筛选，会漏掉最优的溴代物。
- 对比：直接 OLED 中溴代使最大亮度崩到 10.3 cd/m²（第 1.3 节），筛选方向相反。

### 3.2 两种理论上限口径

- 一种保留双光子化学计量，Φ_UC 上限为 50%。
- 另一种乘以 2，Φ′_UC = 2Φ_UC，上限为 100%。
- 两种口径直接比较会差整整 2 倍。
- 例：BN-2O、BN-2S、BN-2Se 配 1,4-DTNA，464 nm 激发，Φ_UC 为 3.9%、5.9%、8.7%（50% 口径）；换算为 100% 口径，BN-2Se 为 17.4%。
- 比较时还要保留激发波长、消光系数、浓度与阈值功率密度 I_th。
- 出处：[tta-quantum-yield-convention]。
- 注意：勾昊东论文的 Φ_UC′ 是原文第三章的口径（带撇号，即 100% 归一）。与其他工作比较时，需要先核对它是哪种口径。

### 3.3 外重原子效应的不同影响

- 作者把外重原子条件下的性能下降，与溶剂极性变化及湮灭剂发射被猝灭联系起来。
- 应同时测量湮灭剂单独存在时的发光，才能分辨损失发生在哪一步。
- 内重原子（取代在分子上）与外重原子（溶剂中）不能互换。
- 另一组数据说明三重态转移效率不是决定因素：BN-2O/2S/2Se 向 1,4-DTNA 的三重态转移（TTET）效率分别为 98.7%、98.2%、96.0%，与最终 Φ_UC 反向。真正拉开差距的是 Φ_ISC（39.4%、74.7%、95.0%）和消光系数。
- 出处：[tta-quantum-yield-convention]（脚注 2–3、5）。

### 3.4 双通道的鉴别：BNOSe/DPA，640 nm 激发

- 两条发射带：
  - 412 nm：对氧敏感，归属 TTA-UC；
  - 617 nm：对氧不敏感，归属单光子吸收上转换（SPA-UC）。
- 该体系未观察到 TADF，617 nm 带不能标成延迟荧光。
- 出处：[yi-bnose-dual-thesis]，PDF 为 yi-bnose-dual-thesis.pdf#page=3（摘要）和 page=54（图 4.11 与第四章小结）。我只读了 Wiki 转述，没有回查 PDF。

多维判据（论文所用，加上一般做法）：
1. **氧响应**：氩气对空气（图 4.11）。TTA 依赖三重态，被氧猝灭；617 nm 带不变。
2. **激光功率依赖**：论文使用了。
3. **瞬态吸收**：论文使用了。
4. **变温发光**：论文使用了。
5. **对照**：用 DPA 缺位的样品和仅敏化剂样品，排除假阳性。

补充说明：
- 其中第 5 条是我根据实验设计原则补充的一般做法，论文页里没有这一条。
- 双峰强度比可作测氧候选读数，但激发功率会改变标定曲线，定量使用前需要验证，相关工作论文称仍在进行。
- 表中 640 nm 激发的功率依赖斜率（二次或一次）具体数值，当前通道未记载。

## 引用的 PDF 页
- chen-2025-dbsebn.pdf#page=4
- lee-2022-halogen-mr.pdf#page=4（页 5–6 为 Wiki 引用，未回查）
- hu-2023-bnsto.pdf#page=5
- zou-2024-psezbn.pdf#page=15（页 10、12–13 为 Wiki 引用，12–13 页未检出 LT50）
- liu-2026-dbse-bn.pdf#page=5–7（Wiki 引用，页文本未检出 BDE）

Wiki slug：risc-residence-bottleneck、halogen-mr-upconversion-vs-oled、selenium-peripheral-bridge-selenophene、liu-2026-dbse-bn、lee-2022-halogen-mr、gou-bnczbr-upconversion-thesis、yi-bnose-dual-thesis、tta-quantum-yield-convention。