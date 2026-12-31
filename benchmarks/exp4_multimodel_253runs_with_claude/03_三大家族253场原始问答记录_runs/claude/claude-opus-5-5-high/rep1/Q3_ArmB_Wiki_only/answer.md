# 含硼 MR-TADF 区域选择性硼化与后期酰化：Arm B（仅用 Wiki）取证回答

**总体结论：** 当前通道只能部分回答这三个问题。可以查到的是：IDCz-Br 一锅硼化随温度改变产物分流、23cIC 双硼体系的 exo/endo 关环与螺旋手性、ν-DABNA-M 后期双硼化后直接与 Pt 敏化器件的寿命对比，以及 DABNA 后期酰化产物的性能。问题里的几项关键机理细节在当前通道中没有记载，下文会逐项说明，不作推测。

本次只用 `run_command` 运行了 10 次只读 Python 查询，超出协议建议的 4–6 次。查询只访问了授权的 Wiki `page/*.md` 和 `desk8.sqlite3`，没有触碰 PDF 或 `literature.sqlite3`。

---

## 一、同一前体的条件分流与非经典断键硼化

### 1.1 大环芳胺前体 ACCz：腔内与外围硼化

- **能查到的内容：**
  - 同一个氮杂杯芳烃大环前体 ACCz 生成两个位置异构体：腔内硼化的 in-B-ACCz 和外围硼化的 ex-B-ACCz。归属以单晶结构为准，作者提醒发光颜色只能作辅助判断。（`keshri-2025-accz` [^1]；`regioselective-borylation` [^1]）
  - 器件数据只有 ex-B-ACCz 一组：2 wt% 掺入 mCBP 的直接器件，EL 466 nm，FWHM 33 nm；最大 EQE 23.1%，100 cd/m² 时 20.9%，1,000 cd/m² 时 13.0%。（`record_id` `wiki:accz-2wt-peak` / `-width` / `-max` / `-eqe100` / `-eqe1000`；`keshri-2025-accz` [^3]）
- **当前通道未记载的内容：**
  - 换用哪种三卤化硼（如 BBr₃ 与 BI₃），以及单硼/双硼的分流产率。
  - 区域选择性如何从“腔内 C–H 硼化”翻转为“外围硼化”。
  - 强亲电三卤化硼诱导外围成环时的“非经典碳–碳断键成键”机理。全库搜索“BI₃ / 碘化硼 / 断键 / C–C bond cleavage”都没有与此相关的命中。
  - in-B 与 ex-B 的掺杂膜 PL 峰和 FWHM。词条只写了“两者 PL 峰和带宽不同”，没有给出数值，Table 1 的具体值未录入。
  - 两者在 eV 口径下的 FWHM，以及 k_RISC 的倍数差。
- **同系列的旁证（不是同一对异构体）：** B1-ACCz3 与 B2-ACCz3 的 EL FWHM 为 30 和 26 nm，但峰位从 460 nm 移到 475 nm，CIE y 从 0.08 升到 0.21；最大 EQE 22.4% 对 23.8%，100 cd/m² 时 19.2% 对 16.6%。（`keshri-accz3-macrocycles` [^1]；`record_id` `wiki:keshri-accz3-macrocycles-1` 至 `-8`）

### 1.2 含溴吲哚咔唑前体 IDCz-Br：温度控制单硼/双硼分流

- **反应与产物：** IDCz-Br 经一锅锂化、硼化、关环，得到单硼 BN-G 和两个双硼区域异构体 BN-Y、BN-R。（`lee-2026-bn-gyr-one-pot` [^2]）
- **温度分流（分离产率，按 BN-G / BN-Y / BN-R 排列）：**
  - 165 °C：15% / 10% / 6%
  - 135 °C：27% / 8% / 1%

  降温明显有利于单硼 BN-G，双硼异构体 BN-R 几乎被压到 1%。计算化学给出的解释是外侧位点先反应，再在中心 IDCz 上分流成两个双硼异构体。（同页 [^2][^3][^4]）
- **口径边界：**
  - 词条没有写明使用了哪种三卤化硼，也没有不同 BX₃ 之间的对比。
  - 词条强调，共用起点只能说明合成来源；某个单硼产物是否真是后续中间体，还需要反应路径证据。（`late-stage-borylation` [^2]）
- **光谱与 k_RISC：** 下表三列依次为脱氧甲苯（10⁻⁵ M）、1 wt% mCBP 膜、1 wt% DMIC-Trz 膜。（`lee-2026-bn-gyr-one-pot` [^5]）

  | 发射体 | PL 峰（nm） | FWHM（nm） | k_RISC（10³ s⁻¹） |
  |---|---|---|---|
  | BN-G | 516 / 517 / 519 | 20 / 22 / 24 | 3.3 / 4.1 / 3.4 |
  | BN-Y | 538 / 542 / 540 | 19 / 24 / 24 | 17 / 13 / 20 |
  | BN-R | 594 / 601 / 600 | 22 / 25 / 25 | 5.2 / 7.5 / 8.3 |

  - 换算后（我根据表中数值计算），BN-Y 的 k_RISC 约为 BN-G 的 3–6 倍。
  - 正文把 k_RISC 量级概括为 10⁴–10⁵ s⁻¹，但 Table 1 的实际范围是 3.3×10³–2.0×10⁴ s⁻¹。
  - 计算的总 Huang–Rhys 因子依次为 2.24、1.57、1.49，用来解释为什么长波发射仍能保持窄带。
  - 当前通道没有 eV 口径的 FWHM。

---

## 二、位阻引导的多位点关环与后期双硼化的效率–寿命权衡

### 2.1 位阻控制关环方向与螺旋手性

- **23cIC 体系：** 以 indolo[2,3-c]carbazole 为桥接单元，用电子效应和位阻控制多位点硼化。（`fan-2026-23cic-borylation` [^1][^2][^3]）
  - Tbu-exo 为 exo 构型；Ad-tph-endo 为 endo 构型，并拆分出 (P)/(M) 螺旋对映体。
  - 稀甲苯 PL：Tbu-exo 524 nm / 20 nm，Ad-tph-endo 566 nm / 25 nm；两者 PLQY 均为 95%。
  - 延迟寿命 116 μs 对 228 μs；k_RISC 1.50×10⁴ 对 6.15×10³ s⁻¹，我换算约为 2.4 倍。
  - 圆偏振：甲苯中 g_lum 为 +3.60×10⁻³ 和 −3.61×10⁻³，器件 |g_EL| 为 1.0×10⁻³ 和 0.9×10⁻³。CPEL 峰在 587 nm，Table 2 的总 EL 峰在 568 nm，两者需分开读取。
  - 口径提醒：这两个分子的外围取代基也不同，光谱差异不能全部归因于关环方向。（`regioselective-borylation` [^2]）
- **螺芴刚化体系：** 32b-exo、23c-endo、32b-endo 三个异构体。（`fan-2026-spirofluorene-32b-23c` [^1][^3]）
  - 甲苯 PL 为 524 / 541 / 565 nm，FWHM 为 17 / 19 / 19 nm。
  - k_RISC 为 5.3、2.6、4.2 ×10⁴ s⁻¹。
- **IDCz 双硼体系：** BN-R 含一对方向相反的螺旋单元，代表性二面角为 ±15.2°；BN-G 和 BN-Y 的代表二面角分别为 21.4° 和 18.8°。（`lee-2026-bn-gyr-one-pot` [^2]）

### 2.2 后期双硼化扩环：ν-DABNA-M → ν-DABNA-M-B-Mes

**光谱变化：** 1 wt% 直接器件（mCBP 与 DOBNA-Tol）中，EL 峰从 477 nm 蓝移到 467 nm，FWHM 两者都是 16 nm（1,000 cd/m² 下测得）。最大 EQE 33.0% 对 32.0%，1,000 cd/m² 时 16.5% 对 18.2%。（`hao-2025-late-borylation` [^1]；`record_id` `wiki:hao-d1-*`、`wiki:hao-d2-*`）

**寿命对比：**

| 器件类型 | 发射体 | LT80 | 条件与口径 | 出处 |
|---|---|---|---|---|
| 直接 OLED | ν-DABNA-M | 67 h | 初始 100 cd/m²，未标注外推 | `wiki:hao-d1-lt80` |
| 直接 OLED | ν-DABNA-M-B-Mes | 15 h | 初始 100 cd/m²，未标注外推 | `wiki:hao-d2-lt80` |
| 13 wt% PtON-TBBI 敏化 | ν-DABNA-M-B-Mes | 16 h | 初始 1,000 cd/m²，实测 | `wiki:hao-d3-measured-lt80` |
| 13 wt% PtON-TBBI 敏化 | ν-DABNA-M-B-Mes | 1,010 h | 由 1,000 cd/m² 实测值按加速指数 1.8 外推到 100 cd/m² | `wiki:hao-d3-projected-lt80` |

- **直接器件：** 后期双硼化让寿命缩短到约 1/4.5。
- **Pt 敏化器件：** EL 467 nm / 17 nm，最大 EQE 25.6%，1,000 cd/m² 时 23.7%，10,000 cd/m² 时 20.2%。（`hao-2025-late-borylation` [^3]）
- **比较时的注意点：** 1,010 h 是外推值，不能与直接器件在 100 cd/m² 下的 67 / 15 h 当作同口径直接比较。
- **同库其他敏化器件的寿命（供参照）：** 23c-endo 用 Ir(mppy)₃ 敏化，从初始 10,000 cd/m² 实测 LT90 为 242 h，按指数 1.70 外推到 1,000 cd/m² 为 12,128 h。（`fan-2026-spirofluorene-32b-23c` [^5][^6]）

---

## 三、后期无催化剂区域选择性酰化

- **能查到的内容：**
  - Matsumuro 等对 DABNA 骨架做后期区域选择性酰化，再由酰化中间体构建羰基稠环。（`matsumuro-2026-acylation` [^1]）
  - 计算的 S₁–T₁ SOC：p-tBu-DABNA 0.046、p-tBu-DABNA-CO 0.367、p-tBu-DABNA-CO-TBP 0.434 cm⁻¹，约放大近十倍。（同页 [^1]）
  - p-tBu-DABNA-CO-TBP 在 1 wt% PhCzBCz 膜中 PL 为 454 nm / 22 nm。（同页 [^3]）
  - 敏化器件（PPF 主体 + m4TCzPhBN）：EL 451 nm / 29 nm；最大 EQE 27.9%，100 cd/m² 时 19.6%，1,000 cd/m² 时 11.6%。（`record_id` `wiki:matsumuro-acylated-*`；`obn-obo-acylation-packing-blue` [^1][^9]）
- **当前通道未记载的内容：**
  - 最优反应用哪种酰化试剂（酰氯或酸酐等）。
  - 光照条件，以及暴露在室内光下的后果。
  - 加入传统路易斯酸（如 AlCl₃）的后果。
  - 氮桥逐个换成氧桥后反应温度和分离产率的变化。
  - HOMO 分布与 Fukui 函数分析。

  对“室内光、避光、AlCl、路易斯酸、酰氯、酸酐、Fukui、福井、氧原子替换”等关键词的全库检索（page、chunk、record 三处）都没有与本文相关的命中。
- **相关但不同的对照（硼氧核与硼氮核，不是酰化反应条件）：**
  - 同接 SAC 给体时，BO-SAC 与 BN-SAC 在甲苯中同为 478 nm，FWHM 53 对 20 nm，ΔE_ST 0.58 对 0.08 eV，k_RISC 0.18×10⁷ 对 1.96×10⁷ s⁻¹。该文是预印本，没有器件数据。（`obn-obo-acylation-packing-blue` [^5]）
  - 这只能说明氧桥骨架容易引入长程电荷转移而使光谱展宽，不能代替酰化反应条件的证据。

---

如需补全上面标为“未记载”的项（BX₃ 种类与断键机理、in/ex-B-ACCz 的 eV 半峰宽和 k_RISC 倍数、酰化的试剂/光照/路易斯酸条件、氧桥替换的温度与产率、Fukui 分析），需要能回查原文的通道（Arm A 或 Arm C）。

[^1]: 各出处的脚注号对应所引 Wiki 词条（`slug`）末尾的 wiki-sources 编号；`record_id` 为 `desk8.sqlite3` 中 `record.rid` 字段的值。