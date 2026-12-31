以下回答只依据 Arm B 授权的 Wiki 词条和 desk8 检索台。**三个问题里最关键的几项，授权通道都没有记载**，我没有补写：

- 三卤化硼种类对产物的影响。
- 碳–碳断键机理。
- ACCz 内外异构体的 nm/eV 半峰宽和 k_RISC。
- 酰化试剂、光照、路易斯酸的条件。
- N→O 替换的温度与产率。
- Fukui 函数。

我检索了 BI₃、三溴、三碘、Fukui、酰氯、AlCl、室内光等关键词，在 `chunk` 和 `page.fulltext` 中均无命中。例外是 BBr₃，只在 `yang-2026-bntph-borylation` 出现。

## 1. 分流硼化与区域选择性

**1.1 温度调控分流（IDCz-Br，Lee 2026）**
- 含溴吲哚咔唑前体 IDCz-Br 经一锅锂化、硼化、关环，得到单硼 BN-G，以及双硼区域异构体 BN-Y 和 BN-R。[`lee-2026-bn-gyr-one-pot` 脚注 2，电子页 2；`divergent-synthesis`]
- 分离产率（BN-G/BN-Y/BN-R）：165 °C 为 15%/10%/6%，135 °C 为 27%/8%/1%。升温时单硼 BN-G 下降，双硼 BN-Y、BN-R 上升，方向不一致。
- BN-R 是一对方向相反的螺旋单元，代表二面角为 ±15.2°。BN-G 和 BN-Y 的代表二面角为 21.4° 和 18.8°。
- 计算被用来解释"外侧先反应、中心 IDCz 后期分流成两个双硼异构体"的可能路径。Wiki 的 `late-stage-borylation` 提醒：共用起点不等于已证实 BN-G 是 BN-Y/BN-R 的中间体，还需要路径证据。
- 本体系没有三卤化硼种类的比较，也没有腔内/外围翻转。

**1.2 BBr₃ 下的温度分流（BNTPh，Yang 2026）**
- 5,12-二氢吲哚[3,2-a]咔唑共同前体 2，用 BBr₃ 一锅硼化。160 °C 以 6 位硼化的 1BNTPh 为主，180 °C 时 2BNTPh 比例升高，200 °C 以 3BNTPh 为主。
- 正文没有各温度的产物分布百分比。[`yang-2026-bntph-borylation` 脚注 3、4，电子页 2–3]
- 溶液 PL/FWHM（甲苯，nm）：1BNTPh 460/18，2BNTPh 461/17，3BNTPh 470/18。
- 5 wt% mCBP 膜的 k_RISC 为 6.68×10⁴、1.32×10⁴、0.97×10⁴ s⁻¹，ΔE_ST 为 0.16、0.13、0.23 eV。[脚注 6，电子页 5，Table 1]

**1.3 大环内外硼化（ACCz，Keshri 2025）**
- 同一大环前体 ACCz 得到内硼化的 in-B-ACCz 和外硼化的 ex-B-ACCz，位置由单晶结构确认。[`keshri-2025-accz` 脚注 1，电子页 2 Fig. 1；`regioselective-borylation`]
- 只有 ex-B-ACCz 的器件数据：2 wt% mCBP，EL 466 nm、FWHM 33 nm，最大 EQE 23.1%，100/1,000 cd/m² 时为 20.9%/13.0%。[脚注 3，电子页 4–5；record `wiki:accz-2wt-*`]
- 相关的 `keshri-accz3-macrocycles` 是另一个体系，不是内外异构体对照。它的数据是 B2-ACCz3 器件 FWHM 26 nm、峰位 475 nm，B1-ACCz3 为 30 nm、460 nm。[电子页 7，表 3]

**当前通道未记载的项目**
- BBr₃ 与其他三卤化硼对单硼/双硼产率的影响，以及在 ACCz 上的区域翻转。
- 强亲电三卤化硼诱导外围成环的碳–碳断键成键机理。
- in-B/ex-B-ACCz 的 nm 与 eV 半峰宽对比，以及 k_RISC 倍数。

**口径提示**：不能把 Lee 的 BN-G/BN-Y/BN-R 当作 ACCz 的内外异构体。Lee 的对比只能说明同一体系内光谱和 k_RISC 的差异，数据如下。

| 体系 | 甲苯 FWHM（nm / meV） | k_RISC（10³ s⁻¹，甲苯/膜A/膜B） |
|---|---|---|
| BN-G（516 nm） | 20 / 92 | 3.3 / 4.1 / 3.4 |
| BN-Y（538 nm） | 19 / 81 | 17 / 13 / 20 |
| BN-R（594 nm） | 22 / 76 | 5.2 / 7.5 / 8.3 |

- 这些数据按 Lee Table 1 的 k_RISC 估计值整理，meV 来自 record `wiki:lee-bngyr-*`。[`lee-2026-bn-gyr-one-pot` 脚注 3、5，电子页 3、5–6]
- BN-Y 的 k_RISC 约为 BN-G 的 5.2×（甲苯）、3.2×（膜 A）、5.9×（膜 B）。
- 谱宽的 nm 与 meV 排序可以相反：BN-R 的 nm 宽度最大（22 nm），但 meV 宽度最小（76 meV）。比较时必须同时看单位。

## 2. 位阻引导关环与后期双硼化

**2.1 桥连 23cIC 的 exo/endo 关环（Fan 2026）**
- 以 indolo[2,3-c]carbazole（23cIC）为桥，用电子效应与位阻控制多位点硼化。Tbu-exo 为 exo 构型，Ad-tph-endo 为 endo 构型，后者拆分为 (P)/(M) 对映体。[`fan-2026-23cic-borylation` 脚注 1，电子页 2]
- 甲苯 PL/FWHM：Tbu-exo 524/20 nm，Ad-tph-endo 566/25 nm。通氮 PLQY 均为 95%。
- 延迟寿命分别为 116 μs 和 228 μs，k_RISC 分别为 1.50×10⁴ 和 6.15×10³ s⁻¹。[脚注 3，电子页 6，Table 1]
- g_lum：(P)/(M) 分别为 +3.60×10⁻³ 和 −3.61×10⁻³。圆偏振 EL 的不对称因子绝对值为 1.0×10⁻³ 和 0.9×10⁻³。[脚注 2、5]
- 磷光敏化真空蒸镀器件：
  - 黄色 (P)/(M)-Ad-tph-endo：DMIC-TRZ + 12 wt% PO-01 + 1 wt% 终端，EL 568/33 nm。峰值 EQE 为 30.8%/29.8%，10,000 cd/m² 时为 24.8%/24.2%。
  - 绿色 Tbu-exo：改用 Ir(ppy)₂(acac)，EL 530/27 nm，峰值 EQE 30.4%，10,000 cd/m² 时为 21.0%。
- Wiki 的边界说明：endo 与 exo 比较时外围基团也不同，光谱差异不能全部归因于关环方向。[`regioselective-borylation` 脚注 2]
- 位阻基团具体如何决定关环方向和螺旋手性：Wiki 只记录了"位阻/电子效应调控"和 (P)/(M) 螺旋结果，机理细节"当前通道未记载"。

**2.2 后期直接双硼化（Hao 2025，ν-DABNA-M → ν-DABNA-M-B-Mes）**
- 论文题为 "Late-stage direct double borylation of B/N-based MR framework"。[`hao-2025-late-borylation`；`late-stage-borylation`]
- 外围位阻（Mes）如何引导扩环，Wiki 未记载。

直接发光器件（mCBP 与 DOBNA-Tol，1 wt%，1,000 cd/m² 谱）：

| 项目 | ν-DABNA-M | ν-DABNA-M-B-Mes |
|---|---|---|
| EL 峰 | 477 nm | 467 nm |
| FWHM | 16 nm | 16 nm |
| 最大 EQE | 33.0% | 32.0% |
| 1,000 cd/m² EQE | 16.5% | 18.2% |
| LT80（初始 100 cd/m²） | 67 h | 15 h |

[脚注 1，电子页 6，Table 2；records `wiki:hao-d1/d2-*`]

铂配合物磷光敏化器件（13 wt% PtON-TBBI + 1 wt% 终端，EL 467/17 nm）：
- 最大 EQE 25.6%，1,000 cd/m² 时 23.7%，10,000 cd/m² 时 20.2%。
- **实测** LT80 = 16 h，初始亮度 1,000 cd/m²。
- **外推** LT80 = 1,010 h，折算到初始 100 cd/m²，加速指数 1.8。[脚注 3，电子页 7]

**寿命的两种口径**
- 直接器件：双硼化把 LT80 从 67 h 降到 15 h，约为母体的 22%。Wiki 标注该值的初始亮度为 100 cd/m²，没有标注是否外推。
- 敏化器件：数值 1,010 h 是由 16 h（1,000 cd/m²）按指数 1.8 外推的，不能与直接器件的 15 h 直接并列。两者的亮度、测试架构和敏化剂都不同。

## 3. 后期无催化剂酰化与 N→O 门槛

**Wiki 已有的内容（Matsumuro 2026，`matsumuro-2026-acylation`）**
- 论文原题 "Regioselective Acylation for the Versatile Synthesis of Carbonyl-Functionalized Boron-Based MR Emitters"。[`directory.json`]
- 计算 S₁–T₁ SOC：p-tBu-DABNA 0.046 cm⁻¹，p-tBu-DABNA-CO 0.367 cm⁻¹，p-tBu-DABNA-CO-TBP 0.434 cm⁻¹。TBP 比母体放大近 10 倍。[脚注 1，电子页 7]
- p-tBu-DABNA-CO-TBP 在 1 wt% PhCzBCz 膜中 PL 为 454/22 nm。
- PPF 主体加 m4TCzPhBN 敏化剂的器件：EL 451/29 nm，最大 EQE 27.9%，100/1,000 cd/m² 时 19.6%/11.6%。[脚注 3，电子页 6–7；records `wiki:matsumuro-acylated-*`]
- 这是 DABNA 型 N 桥母核。氧桥体系在 Wiki 中的对照数据见下。

**当前通道未记载的项目**
- 酰化试剂种类。
- 光照环境要求。
- 加入传统路易斯酸或暴露于室内光的后果。
- N→O 逐个替换时的反应温度与分离产率。
- HOMO/LUMO 与 Fukui 函数的解释。

我没有推测这些内容。要回答这几项，需要查看原论文正文或 SI，而本通道禁止。

**氧桥对光谱的影响（相关但不是酰化门槛）**
- 同一螺环吖啶给体下，BO-SAC 与 BN-SAC 在甲苯中都是 478 nm，但 FWHM 为 53 nm 对 20 nm。
- ΔE_ST 为 0.58 eV 对 0.08 eV。该体系无 OLED 数据。[`obn-obo-acylation-packing-blue` 脚注 5，`yang-preprint-bo-bn-sac-core` 电子页 33]
- 此处观察的是硼氧核心的光谱宽度。它不是酰化反应活性，不能回答 Fukui 问题。

## 结论
- 能确证的有：Lee 的温度分流产率、Yang 在 BBr₃ 下 160/180/200 °C 的主产物顺序、Hao 的直接与敏化 LT80、Fan 的 exo/endo 数据、Matsumuro 的 SOC 与器件。
- 题目要求的"三卤化硼换试剂翻转区域选择性""C–C 断键机理""内外异构体 eV 谱宽与 k_RISC 倍数""酰化条件反常性""N→O 断崖变化与 Fukui"，Wiki 和检索台中均无记载。