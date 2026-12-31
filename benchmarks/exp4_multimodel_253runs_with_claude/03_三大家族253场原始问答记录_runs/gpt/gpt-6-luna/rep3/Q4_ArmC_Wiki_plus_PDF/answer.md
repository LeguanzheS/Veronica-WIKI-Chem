## 1. 羰基并环：蓝移与红移反转

### 单硼母核：蓝移，谱带收窄，但直接器件滚降明显

在稀甲苯（\(1\times10^{-5}\) M，298 K）中，BCz-BN → CO-BCzBN 的发射峰由 482 移至 462 nm（蓝移 20 nm），FWHM 由 22 收至 16 nm；t-DABNA → CO-DABNA 由 460 移至 445 nm（蓝移 15 nm），FWHM 由 23 收至 18 nm。对应 \(\Delta E_{ST}\) 均由 0.16/0.18 增至 0.22 eV。作者将蓝移归因于羰基引入后形成 N–π–C=O 结构、减弱分子内电荷转移；刚性化则抑制激发态结构弛豫、收窄谱带。[Wiki `carbonyl-shift-reversal` 脚注1；核对 PDF `zheng-2025-co-bczbn-dabna.pdf` #page=6，Table 1、Fig. 3]

薄膜（PhCzBCz，1 wt%，298 K，氮气）动力学显示羰基化伴随更快的辐射衰减：BCz-BN → CO-BCzBN 的 \(k_r\) 从 \(10.2\times10^7\) 增至 \(23.5\times10^7\ \mathrm{s^{-1}}\)，\(k_{RISC}\) 从 \(1.4\times10^4\) 增至 \(1.6\times10^4\ \mathrm{s^{-1}}\)；t-DABNA → CO-DABNA 的 \(k_r\) 从 \(6.0\times10^7\) 增至 \(24.6\times10^7\ \mathrm{s^{-1}}\)，\(k_{RISC}\) 从 \(2.1\times10^4\) 增至 \(3.9\times10^4\ \mathrm{s^{-1}}\)。单硼对照的 \(\Delta E_{ST}\) 增大并未阻止 \(k_{RISC}\) 上升；但绝对 RISC 速率仍低，直接器件尤其 CO-DABNA 的效率保持不佳。[同上，#page=6，Table 1]

器件数据支持区分“峰值效率”与“高亮度保持率”：CO-BCzBN 敏化剂件的 EQE 为峰值/100/1000 cd·m⁻² = 37.9/35.0/26.7%，而直接器件为 35.1/18.0/7.0%；CO-DABNA 敏化剂件为 22.8/14.5/9.3%，直接器件为 8.3/2.0/未列。因而“必须依赖敏化层”对 CO-DABNA 的支持最直接；CO-BCzBN 的直接峰值不低，但高亮度滚降很大，敏化显著改善保持率。[Wiki `carbonyl-shift-reversal` 脚注4；核对 PDF `zheng-2025-co-bczbn-dabna.pdf` #page=7，Table 2]

### 多硼母核：红移，且谱带展宽

多硼 v-DABNAMe 羰基化后，稀甲苯发射峰由 468 移至 503 nm（+35 nm），FWHM 由 15 增至 21 nm；另一产物 CO-v-DABNAPh 为 508 nm（+40 nm），FWHM 21 nm。B2 → COB2 则由 455 移至 507 nm（+52 nm），FWHM 由 11 增至 15 nm。[Wiki `carbonyl-shift-reversal` 脚注2、3；核对 PDF `zheng-2026-carbonyl-v-dabna.pdf` #page=6，Table 1；`chen-2026-cob2.pdf` #page=6，Table 1]

v-DABNA 系列的电化学/光谱能级表明，羰基化对 LUMO 的稳定幅度大于 HOMO：LUMO 约从 −4.44 eV 降至 −4.97/−5.03 eV（约 −0.53/−0.59 eV），HOMO 从 −5.07 eV 降至约 −5.40/−5.44 eV（约 −0.33/−0.37 eV）。净能隙收窄与红移相符。计算的 \(S_1-T_1\) SOC 从 0.134 增至 0.456–0.552 cm⁻¹，反映高阶三重态通道增强；Wiki 汇总指出相关 \(T_2/T_3\) 通道参与提升 RISC。这里不能把 SOC 矩阵元直接等同于 \(k_{RISC}\)；COB2 的 \(k_{RISC}=1.7\times10^6\ \mathrm{s^{-1}}\) 是另一体系的报告值，不能直接移植到 v-DABNA。 [Wiki `carbonyl-shift-reversal` 脚注7–9；核对 PDF `zheng-2026-carbonyl-v-dabna.pdf` #page=3–5；COB2：`chen-2026-cob2.pdf` #page=6]

COB2 在 SF3-TRZ、3 wt% 的直接二元器件中 EQE 峰值 37.3%，1000 cd·m⁻² 为 27.6%，说明高效率、低滚降可在该多硼羰基体系的直接器件中实现。与单硼器件相比，这支持“较强 SOC/快速 RISC 有利于三重态利用”的解释，但两文献的主体、掺杂浓度和器件结构不同，不能将效率差异单独归因于硼数目。[Wiki `carbonyl-shift-reversal` 脚注6；核对 PDF `chen-2026-cob2.pdf` #page=8，Table 2]

多硼羰基化谱带变宽不必然意味着能量尺度同比例增加：v-DABNAMe FWHM 15→21 nm 的同时，峰位又从 468→503 nm 红移；换算 eV 带宽须用 \(E=1240/\lambda\) 对两侧半高波长逐一换算，不能把 nm 增量线性当成 eV 增量。Wiki 对相同体系报告了溶剂致变色趋势，但本次回查页未取得完整溶剂序列数值，因此不补报定量值。

### 饱和亚甲基桥的几何对照

CZCO → CZ2CO 是含羰基母体的分子内环合对照，并非严格的“仅加饱和亚甲基、其余电子结构不变”对照。实测甲苯中峰位反而 430→440 nm，FWHM 32→16 nm；薄膜寿命约 392.8→431.8 ns（论文表列口径），77 K 的 \(S_1/T_1\) 为 2.88/2.55→2.82/2.45 eV，\(\Delta E_{ST}\) 均约 0.33–0.37 eV（由表值相减）。器件中直接型 EQE 峰值 15.6→13.0%，而超荧光型 CZ2CO 达 25.6%，1000 cd·m⁻² 为 22.4%。因此几何刚性化能收窄谱带，却不保证蓝移或改善直接器件动力学。[核对 PDF `cao-2023-cz2co.pdf` #page=5–7，Tables 1–2；Wiki `cao-2023-cz2co` 脚注1–2]

## 2. 硼氧与硼氮核心：谱宽分叉及窄带拓扑

控制变量 BO-SAC/BN-SAC 使用相同外围螺环吖啶给体，稀甲苯中两者峰位均为 478 nm；BO-SAC FWHM 53 nm，BN-SAC 20 nm，超过 2.6 倍。报告的 \(\Delta E_{ST}\) 分别为 0.58 与 0.08 eV；BN-SAC 推算 \(k_{RISC}\) 为 \(0.18\times10^6\) 与 \(1.96\times10^6\ \mathrm{s^{-1}}\)（原记录并列了不同测量/推算口径，不能当作同一实验条件下的直接值）。作者将 BO 的宽谱与长程电荷转移成分联系起来，将 BN 的窄谱与局域 MR 共振联系起来。该预印本没有 OLED 器件数据。[Wiki `obn-obo-acylation-packing-blue` 脚注5–6；核对 PDF `yang-preprint-bo-bn-sac-core.pdf` #page=33，补充 Table 1；#page=21，Fig. 6]

固态同样会进一步展宽：不对称 ODBN 在甲苯中 429 nm/16 nm，掺入 DBFDPO 10 wt% 的直接器件为 446 nm/24 nm，峰值 EQE 24.15%。这说明溶液峰位和线宽不能直接代表器件值。[Wiki `obn-obo-acylation-packing-blue` 脚注2、7；核对 PDF `jin-2023-odbn.pdf` #page=3–5]

要让含氧或羰基深蓝 EL 保持 <30 nm，证据支持的结构要点是：限制给体扭曲及分子间长程 CT，保持短程 MR 共振；或用桥连共振把含氧单元锁入刚性骨架；也可在 DABNA 上做位点选择性酰化并环，利用增强 SOC 而不牺牲窄带。

- **DABNA 后期酰化并环**：1 wt% PhCzBCz 薄膜 454 nm/12 nm；敏化超荧光器件 451 nm/9 nm，峰值 EQE 27.9%，1000 cd·m⁻² EQE 11.6%。计算 SOC 从母体 0.046 增至 0.434 cm⁻¹。[Wiki `obn-obo-acylation-packing-blue` 脚注1、9；核对 PDF `matsumuro-2026-acylation.pdf` #page=6–7]

- **BN 与 BOCz 桥连协同共振**：BNCz-BOCz 直接器件约 455 nm/23 nm，EQE 40.2%；改为超荧光后 27 nm，EQE 42.6%，1000 cd·m⁻² 为 30.7%。[Wiki `obn-obo-acylation-packing-blue` 脚注4；核对 PDF `he-2026-bridged-bocz.pdf` #page=8，Table 2]

另一个羰基并环案例 CZ2CO 的直接型器件为 445 nm/23 nm、EQE 13.0%，超荧光型为 445 nm/26 nm、EQE 25.6%（1000 cd·m⁻² 22.4%）；它满足 <30 nm，但不是最高效率示例。[Wiki `cao-2023-cz2co` 脚注1–2；核对 PDF `cao-2023-cz2co.pdf` #page=5–6，Table 2]

**证据边界：**本次 PDF 批量回查完整核实了单硼羰基表格、CZCO/CZ2CO 表格及部分 BO/器件锚点；多硼 v-DABNA 和 COB2 的详细动力学表、全部溶剂致变色数值及 BO-SAC 的完整 \(k_{RISC}\) 条件未能从已回查页逐项确认。上述缺项不作推测。