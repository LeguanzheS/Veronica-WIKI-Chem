---
page_id: spectral-evidence.md
title: PL 发射峰与半峰全宽
aliases:
  - 溶液 PL
  - 薄膜 PL
  - 光谱带宽
  - 半峰全宽
  - FWHM
  - PL 与 EL
  - 光子上转换
keywords:
  - 光致发光
  - 电致发光
  - α-BNTh
  - 2CzBN-BNB
  - DBFCN
---

# PL 发射峰与半峰全宽

## 简介

::: wiki-intro
查半峰全宽时，先核对光谱测的是稀溶液 PL、掺杂膜 PL，还是器件 EL。器件架构、测试亮度和相应的 EQE 见 [[oled-evidence|OLED 器件数据]]。
:::

::: wiki-infobox
- 研究对象：光致发光光谱
- 对照内容：发射峰、半峰全宽与介质
:::

## 色纯度、谱尾与宽度口径

[[gierschner-2026-color-purity|色纯度综述]] 讨论半峰全宽 FWHM 与包含谱尾的有效带宽 γE，并联系 [[song-2024-phod|PHOD 发射体]] 的实验对照。波长谱转为能量谱时需要强度的 Jacobian 修正；该文的高斯谱和振动边带示例在 [[theoretical-evidence|计算数据]] 中按模拟条件记录。

## 溶液和掺杂薄膜

[[sharma-2026-indolo-qao-imaging|QAO／SQAO成像材料]] 的甲苯、PMMA和水相颗粒PL分别登记，细胞共定位在 [[bioimaging-evidence|独立成像表]] 查询。[[hou-2026-me-tdabna-sf-preprint|Me-t-DABNA-SF]] 的PLQY与原表表题异文、[[xiao-2026-dbtpbn-preprint|DBTPBN]] 的瞬时／延迟寿命单位差异均在论文页保留。

[[fatahi-2026-spac-dbn-fret|SpAc-DBN]] 的稀甲苯、mCP二元膜和mCBP／5tBuCzTRZ三元膜按各自表注记录，未明确的薄膜第二气氛保留缺项。[[wang-2026-snbo-dnbo|SNBO／DNBO]] 的甲苯、5 wt% mCBP膜和敏化EL也分开。

[[zheng-2026-carbonyl-v-dabna|羰基锁定多硼]] 的甲苯与两种膜主体分列。[[chen-2026-mrin-dpcz|MRIN-DPCz]] 的 33 nm 甲苯、41 nm 薄膜、44 nm 直接 EL 和 22 nm 微腔顶发射各有条件。[[liang-2025-carbazole-ct-preprint|咔唑调色预印本]] 的稀溶液、PhCzBCz 单主体膜与激基复合双主体器件也分别登记。

[[liu-2026-cbd-dabna|CBD-DABNA]] 的甲苯 PL 为 523／16 nm、二元膜 530／21 nm、三元膜 531／22 nm；各自与直接／敏化器件另列。[[hua-2026-dcz-dan-mr|DAn-MR]] 的正己烷 8.2 nm、甲苯 12 nm、DMIC-TRZ 膜 18 nm 与敏化 EL 27 nm 对应不同测量条件。

[[fan-2026-spirofluorene-32b-23c|32b／23c 异构体]] 的甲苯和 DMIC-TRZ 膜分开；[[zeng-2026-dbndicz|DBNDICz 轴对称设计]] 的 15 nm 甲苯带宽与 17 nm mCBP 膜带宽分开。[[lee-2026-dbn-chalcogen-bridges|氧桥与硫桥]] 同时提供 nm 与能量带宽及振动模型，可从实测谱回到重组能解释。

[[endo-2026-czbs-colors|CzBS 三色系列]] 的膜浓度为 1 wt%。[[lee-2025-bicz-dendritic|BICz 系列]] 的母体膜为 1 wt%，树枝状膜为 3 wt%。[[wang-2026-ipxz-tsct|TSCT 系列]] 的速率表使用 2 wt% 26DCzPPy 膜。

[[liang-2026-bis-spiro-dao|双螺 SS-DAO-O／S]] 在甲苯中带宽为 13 nm，膜和器件分别记录。[[wang-2026-bno-dicz|BNO-DICZ]] 的普通 PL 与圆偏振 PL 对应不同峰位和带宽，按测量类型筛选。

[[du-2026-bn5h-bn7h|扭曲螺烯 BN-5H／BN-7H]] 的同浓度对照按 1 wt% 读取，另保留各自 2 wt% 的器件档位。[[xing-2026-czso-dtczb-bno|CzSO 外围修饰]] 的两种主体分别对应不同薄膜条件，避免把溶液和膜光谱合并。

{{records:narrowpl}}

[[song-2024-phod|DOBFT、DOBFIT 和 DABNA-1 的甲苯光谱]]在同一张表内给出 FWHM 和计入谱尾的有效带宽 γE。用材料名与指标筛选，可查看两种宽度给出的排序。

[[xiao-2025-sfibn|SFIBN]] 的 PL 峰从甲苯溶液测得，带符号的 g_lum 则来自 PMMA 掺杂膜。按 `SFIBN g_lum` 可以筛出两种构型的薄膜读数。

[[wu-2026-ddczb-2pe|DDCzBPh／DDCzBPy]] 的甲苯数据分别标注单光子和 780 nm 双光子激发，可按材料与 `g_PL` 查看。

[[venugopal-2024-b2ng|B2NG]] 的甲苯主峰、延迟发光及 P/M 的 g_lum，以及 [[dos-santos-2022-hel-didikta|Hel-DiDiKTa]] 的甲苯、mCP 和 PMMA 光谱，都有对应原文页位。

## 同一分子的器件光谱

- [[ming-2026-bnth|α-BNTh-CN]] 在甲苯中为 476 nm／8.7 nm，SiTrzCz2 直接器件在 1,000 cd/m² 为 479 nm／8.9 nm。
- [[zhou-2026-2czbn-bnb|2CzBN-BNB]] 在甲苯中为 501 nm／9 nm，DMIC-TRZ 薄膜为 508 nm／13 nm，二元和三元 OLED 均为 505 nm／12 nm。
- [[xue-2026-dbfcn|DBFCN]] 在甲苯中为 519 nm／12 nm，直接底发射为 521 nm／13 nm，微腔顶发射为 522 nm／13 nm。
- [[cai-2026-v-dabna-o|ν-DABNA-O]] 在甲苯中为 460.4 nm／12.0 nm，1 wt% 直接器件为 464 nm／16.5 nm，磷光敏化后为 464 nm／17.9 nm。
- [[huang-2023-pi-czbn|Π-CzBN]] 在甲苯中为 486 nm／16 nm，1 wt% 的 mCP 与 mCP／PO-T2T 器件分别为 494 nm／21 nm 和 495 nm／21 nm。
- [[stavrou-2022-3bnmes|α-3BNMes]] 在稀 THF 中为 442 nm／30 nm，DPEPO／DtBuAc-DBT 超荧光器件的带宽为 49 nm。
- [[weerasinghe-2024-f-doabna|f-DOABNA]] 可按材料与主体查询甲苯、DOBNA-Tol、mCP 和 DPEPO 的 PL。DOBNA-Tol 与 mCP 器件的 EL 峰都在 445 nm，带宽分别为 28 和 24 nm。
- [[situ-2025-bic-colour|BIC 的外围取代和骨架融合]] 在甲苯中并列五个发射体的峰与带宽。pDBIC 的溶液 PL 和器件 EL 均为 30 nm 带宽，各自的来源见条目。
- [[hua-2026-dpab10|DPA‑B6／B8／B10]] 的窄带结构对照可分别查询稀甲苯和溶液加工器件。DPA‑B10 在室温甲苯中的 PL 宽度为 9.1 nm，器件 EL 为 10.9 nm。
- [[hu-2024-cfdb|CFDBO／CFDBA／CFDBCz]] 给出同一 mCBP 浓度的薄膜 PL 与直接器件 EL，并保留相应的测量条件。

## 光激发上转换

[[wei-2022-green-uv-upconversion|BN‑2Cz 系列的绿光激发]]按敏化剂、受体与激发波长给出归一量子产率。可按同一材料筛选 0.01 mM 和 0.1 mM 的阈值激发功率密度。

[[li-2023-bns-upconversion|BNS 的近红外至蓝光上转换]] 采用 721 nm 激发，比较 perylene 与 TIPS-BEA。两篇的产率上限分别记在数据条件或指标名中。

{{records:opticalupconversion}}

## 电化学调节荧光

[[yang-2024-dynamic-bo|DtBuCzB／p-BQ 的动态 B–O 配位]] 汇集通电前后的缔合常数与器件荧光开关。响应时间按荧光恢复或猝灭比例记录。

{{records:electrofluor}}

## 溶剂、构象和表内介质标注

[[jiang-2026-2tcpd-conformation|2tCPD]] 在甲苯和DCM中的发光与构象、溶剂配合共同讨论，SI给出的PLQY为79%／70%，22∶78的光谱构象估计属于甲苯条件。[[chen-2025-tczbt-regioisomers|tDPABT／tCzBT]] 的Table 1介质脚注及nm／eV带宽与分段正文不尽一致，按两处原文保存。[[li-2026-4czicz|ICz系列]] 的溶液、膜和器件谱分别定位，不由稀溶液窄谱直接推定EL宽度。

## 浓度位阻与给体双发射

[[li-2026-methyl-bn|甲基锁定系列]] 的溶液、掺杂膜及20组浓度器件按不同测试条件保存。[[xue-2025-dmbno|mesityl双硼系列]] 的直接和敏化EL不与稀溶液谱混用。[[jin-2024-nbo-saf|NBO–SAF]] 的SRCT／LRCT双发射与主体、浓度相关，峰位和带宽从各自介质及原表回查。

## 振动模型与实际发光样品的边界

[[zhang-2023-mr-vibronic-modes|振动分辨研究]] 是计算工作，模拟带宽、原文引用的实验值和振型标签分开。[[cai-2026-mr-isomer-connectivity|连接异构体]] 的主文与SI具名行保留各自光谱和寿命归属。[[pu-2026-tfsebn-red|硒嵌入研究]] 使用FSeBN作单晶参照，发光和器件是tFSeBN，不把两者当同一测试样品。

## 膜主体、气氛与综述引用的条件

[[xu-2024-pcp-dikta|Czp-DiKTa]] 的原文2 wt%膜给99%（N₂）／73%（空气），5 wt%膜另述97%，[[bahirat-2026-pcp-review|综述Table 4]] 给96%；读数按原出处保留。[[zhang-2026-spirobn-dexter|螺芴SI]] 中相同PLQY数组的PPF／mCPBC主体标注不同，双硼溶液峰位也有图表归属差异。[[gao-2026-tmcy-qao|QAO位阻系列]] 和 [[qi-2026-boh-dual-boron|BOH系列]] 的溶液色坐标与器件色坐标分别查看。

## 组成、主体和取向定义

[[tian-2025-pbn-dpot-copolymers|DBNCz／DPOT共聚物]] 的PBN10DPOT90纯膜PLQY与PBN3DPOT97掺入CzAcSF的器件来自不同样品。[[weerasinghe-2024-czcrs-boron|CzCrs单／双硼]] 的光谱膜为mCBP、OLED为mCP；Θ的文字与图轴定义矛盾留在原页，未换成统一水平偶极比例。[[sagae-2025-mes-czbn|MesCzBN]] 则按角分辨PL拟合的实际比例读取。

## 增益光谱、激光与普通PL

[[organic-laser-evidence|光学增益专题]] 将ASE和DFB谱与普通溶液／膜PL分开。[[tang-2024-czbnph-lasing|CzBNPh]] 与 [[tsagaantsooj-2025-czbn-lasing|CzBN-Ph]] 的外围结构和膜厚不同；[[yu-2024-dpqao-lock-shield|DPQAO系列]] 的纯发光层、直接掺杂膜与TADF敏化膜也按实际组成查原表。

## 物态、构象与时间单位

[[tan-2026-pag-conformer-violet-oled|TDBA-PAG／TPDBA-PAG]] 的气相构象计算、固态¹¹B NMR近似比例和浓度依赖光谱分别定位，NMR比例连同热史阅读。[[kang-2023-tbisicz-color-stability|tBisICz衍生物]] Table 1的延迟寿命单位为ms。[[wu-2022-donor-dikta-excited-states|DiKTa衍生物]] 的滴涂／蒸镀膜与 [[lee-2026-bfdob-bn-hybrid-ct|bfDOB-BN]] 角分辨PL的图头／图注浓度保留原来源。

## 正己烷聚集支路与不同主体膜

[[si-2026-hap-czbn-heptazine|HAP-3CzBN]] 在正己烷2.4 μM下的560 nm聚集支路报告k_RISC 1.6×10⁶ s⁻¹，旋涂mCBP膜的速率另有条件。PMMA空气／N₂各行按原表保留，不能用气氛的一般预期改值。[[si-2026-tczbn-trz|tCzBN-TRZ]] 的PMMA与纯膜也分别看浓度和气氛。[[dos-santos-2023-didikta-carbonyl-fusion|DiDiKTa]] 正式正文以ms列延迟寿命，预印本的μs文字差异可沿版本回查。

## 跨文献研究问题

以下专题包含待验证的研究假设，不能视为本文已经证明的结论：

- [[linewidth-energy-ranking|换成能量单位后，谁的谱带更窄？]]

## 对应文献与数据位置

表内链接指向各论文的溶液和薄膜 PL 图表。同分子的器件 EL、掺杂配方和测量亮度见对应论文页。
