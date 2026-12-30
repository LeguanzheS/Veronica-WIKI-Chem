---
page_id: oled-stability.md
title: OLED 运行寿命与降解证据
aliases:
  - 器件稳定性
  - OLED 寿命
  - LT50
  - LT80
  - LT85
  - LT90
  - LT95
  - 光降解
keywords:
  - OLED
  - 运行寿命
  - 降解
  - 初始亮度
  - 外推
  - 氘代
  - 主体
---

# OLED 运行寿命与降解证据

## 简介

::: wiki-intro
LT95、LT90、LT85、LT80、LT70、LT60 和 LT50 分别表示亮度降到初始值 95%、90%、85%、80%、70%、60% 和 50% 所需的时间。比较运行寿命时，应同时读取寿命阈值、初始亮度、发光层配方以及实测或外推方式。
:::

::: wiki-infobox
- 研究对象：OLED 运行稳定性
- 对照内容：器件寿命与降解证据
:::

[[huang-2023-perdeuteration-preprint|全氘代敏化剂 RS v1]] 的 Table 2 比较七种器件，LT80 均为初始 1,000 cd/m²、恒流下的实测值。它与其他论文的 LT50、外推寿命需要按阈值和初始亮度分别筛选；论文页连接了其他氘代和敏化研究。

[[fan-2026-spirofluorene-32b-23c|23c-endo 敏化器件]] 的 LT90 为初始 10,000 cd/m² 实测 242 h，初始 1,000 cd/m² 的 12,128 h 是指数 1.70 的外推。[[zeng-2026-dbndicz|DBNDICz 系列]] 的 LT50 来自另用 NaNaP-A 主体的寿命器件。[[hou-2025-tdabna-substituents|t-DABNA 对位取代]] 的直接器件则实测 LT90、初始 1,000 cd/m²；主文未明确寿命测试的终端比例，保留缺项。

[[lee-2026-bn-gyr-one-pot|BN-G／Y／R]] 的 mCBP 寿命初始亮度为 200 cd/m²，DMIC-Trz 为 1,000 cd/m²，两套层序也不同。[[wang-2026-4cztps|4CzTPS 双主体]] 的 LT50 实测 55.2 h 来自初始 1,000 cd/m²，外推至 100 cd/m² 为 3,483 h。[[liu-2026-cbd-dabna|CBD-DABNA 敏化器件]] 的 LT90 为初始 1,000 cd/m² 实测 1,469 h。按阈值、初始亮度与实测／外推筛选。

[[liang-2025-carbazole-ct-preprint|Ir-1 敏化调色预印本]] 的 LT90 为 10 mA/cm² 恒流下 730 h，32,695 h 为指数 1.7 换算至初始 1,000 cd/m² 的结果。[[zheng-2026-carbonyl-v-dabna|CO-v-DABNA 系列]] 另制寿命器件，完整配方待补图 S42 核对。[[chen-2026-mrin-dpcz|MRIN-DPCz]] 的 LT95 主文声明尚缺补充曲线，保留原始亮度及待核口径，不与已明确实测的寿命直接合并。

[[song-2026-anthracene-tsct|蒽桥氘代系列]] 的LT80来自初始1,000 cd/m²的BH02／3 wt% TTU器件。D-U-OBN-tCz的代表曲线142.77 h与表列重复测量147.0±12.0 h分别保留，不与另一套约20% EQE的TADF器件拼接。

[[zeng-2025-pic-txt-rtp|纯有机磷光敏化]] 的LT80来自初始10,000 cd/m²的专用寿命架构，终端为1 wt% tCzphB-Fl；20 wt% TXT／XT敏化分别为110.1／82.3 h。该配方与主表中2 wt%终端的效率器件分别记录。

## 在同一论文内比较器件

| 研究 | 变化 | 同条件下的结果 |
| --- | --- | --- |
| [[cai-2024-tdabna-host\|t-DABNA 的主体工程]] | 固定 3 wt% t-DABNA，更换主体 | 在初始 1,000 cd/m² 下，Host 1 与 MADN 的 LT90 分别为 249.0 与 100.4 h。 |
| [[lee-2024-green-hf\|ω-DABNA-PH 绿光超荧光]] | 固定 1 wt% 终端发射体，更换 TADF 敏化剂 | 在初始 1,000 cd/m² 下，3Cz2DPhCzBN 与 4CzIPN 的 LT95 分别为 109 与 580 h。 |
| [[quan-2025-deuterated-odabna\|部分氘代 ω′-DABNA-D]] | 固定二元发光层结构，比较氢／氘同位素 | 在初始 1,000 cd/m² 下，LT80 从 188 h 增至 321 h。 |
| [[zhang-2026-ge-exciplex\|ω-DABNA 的含锗、含硅主体]] | 固定 1 wt% 终端客体，更换激基复合物主体 | 在初始 1,000 cd/m² 下，锗与硅的 LT50 分别为 241.1 和 207.8 h。 |
| [[lee-2026-chlorine-omega\|ω-DABNA 的末端取代与超荧光]] | 固定主体和敏化剂，更换 1 wt% 终端发射体 | 初始 1,000 cd/m² 时，4TBP 和 4CzP 的 LT95 分别为 384 与 3.9 h，同亮度 EQE 为 33.2% 和 34.0%。 |
| [[oda-2023-v-dabna\|V-DABNA 氟化]] | 固定 DOBNA-Tol 主体和发射体比例，对照有无外围氟取代 | 初始 500 cd/m² 时，V-DABNA 与 V-DABNA-F 的 LT50 为 184 与 3.6 h。 |
| [[pu-2025-sulfur-lock\|S-BN 与 2S-BN 磷光敏化]] | 比较橙红、深红发射体及其各自敏化剂 | 初始 1,000 cd/m² 时，恒流测得 LT85 约 170 与 320 h。 |
| [[liang-2026-2phbn-sensitizers\|短延迟 TADF 敏化 ν-DABNA]] | 固定 2 wt% 终端，对照无敏化与三种敏化剂 | 由初始 1,000 cd/m² 衰减至半亮度分别用时 68.4 h（无敏化）、41.8 h、105.0 h、175.4 h。 |
| [[sun-2024-ce-doublet\|Ce-2 双重态敏化 DSF II]] | SiCzCz／1 wt% ν-DABNA，比较加入 10 wt% Ce-2 前后 | 氮气手套箱内，未封装，初始 1,000 cd/m² 时 LT50 为 7 min（无敏化）和 9.1 h。 |
| [[sachnik-2025-trap-free-hf\|DBA-DI／ν-DABNA 的单层超荧光]] | 固定 2% ν-DABNA，对照 25% 与 50% DBA-DI | 初始 1,000 cd/m² 时，LT50 分别为 716 与 205 h，同亮度功率效率为 24 与 32 lm/W。 |
| [[luo-2024-pczdbn-polymer\|PCzDBN 的三种溶液加工器件]] | 在 3Cz2BN 中使用 50、70、30 wt% 的各组优化比例 | 初始 200 cd/m² 时，预先测得的 LT50 分别为 11.8、9.7 和 16.6 min。 |
| [[hu-2023-bnsto\|外围硒取代的 BN-STO 和氧对照 BN-XTO]] | 固定 DMIC-TRZ 和 5 wt% 发射体比例，比较两种外围杂原子 | 初始 1,000 cd/m² 时，硒与氧对应器件的 LT50 为 35 与 354 h，EQE 分别为 28.1% 与 18.6%。 |
| [[liu-2025-cn-bn-hlsa\|CN-BN 的三种外围给体]] | 固定 PhCzBCz 和 5 wt% 发射体比例 | 初始 500 cd/m² 时，Cz、TPA 与 PTZ 对应器件的 LT50 分别为 13.6、11.8 和 9.9 h。 |
| [[an-2025-5cz-bn\|5Cz-BN 的直接器件与超荧光]] | 10 wt% 直接器件与 1.5 wt% 发射体／18 wt% 5Cz-TRZ 器件，均用 mCBP | 初始 1,000 cd/m² 时，LT70 分别为 735 和 1,150 h。 |
| [[fan-2026-bn-co-cn\|BN-CN 的直接与磷光敏化器件]] | 在同架构中比较有无 Ir(ppy)₂(acac) | 初始 10,000 cd/m² 时，敏化组和直接组的 LT95 分别为 27.3 和 22.9 h。 |
| [[yin-2025-ptsf-dptic\|DPT-IC 的 pTSF 和 pTSF−1]] | 在磷光辅助发光层中加入 30 wt% BCzPh | 初始 10,000 cd/m²、恒流时，LT90 分别为 114 和 135 h。 |
| [[hu-2026-apt-bn\|AZP-BN／APT-BN 系列]] | 固定 2 wt% GH-P／GH-N 顶发射架构 | 初始 1,000 cd/m² 的 LT95 为 14、25、46、158 h。 |
| [[barman-2025-dbadczph\|DBACzPh 与 DBADCzPh]] | 在 mCBP 的测试架构中比较两种发射体 | 初始 1,000 cd/m² 恒流实测 LT50 分别为 10 和 40 h。 |
| [[heo-2022-au-dippbzi\|线性 Au(I) 敏化]] | 固定终端发射体，对照 Au(I) 与 t-DABNA | 初始 1,000 cd/m² 时，ν-DABNA 的 LT80 为 11 与 0.9 h，4F-BN 为 79 与 16 h。 |
| [[kang-2024-nbisicz\|NBisICz 三重态融合]] | 固定 TTF-Phen／3 wt%，比较三个发射体 | 初始 1,000 cd/m² 时，三组实测 LT60 为 269.0、296.2 和 200.1 h。 |
| [[wang-2024-deuterated-dbf\|二苯并呋喃与 BN 分步氘代]] | 固定 mCBP 与 7.5 wt% 5TCzBN | 初始 1,000 cd/m² 时，Table 3 的 LT80 为 3.4、5.7 和 24.3 h。 |
| [[zhuang-2024-3czsf-bn\|3CzSF-BN 溶液加工顶发射]] | mCPBC／10 wt% Ir(mppy)₃／2 wt% 终端 | 10 mA/cm²、初始约 3,000 cd/m² 时实测 LT70 为 38 h。 |
| [[tang-2024-hbnco-spacer\|h-BNCO 的 D1–D4]] | 换主体、加 4CzIPN，再加入功能间隔层 | 初始 1,000 cd/m² 时，LT95 为 46、124、322、437 h。 |
| [[tang-2025-cu-naicz\|Cu(I) 敏化 α-NAICZ 的 TSF-D]] | RH／6 wt% 3-D／0.3 wt% 终端 | 初始 25,000 cd/m² 实测 LT95 为 13.2 h，按指数 1.75 外推到初始 1,000 cd/m² 为 3,689 h。 |
| [[zhang-2022-pcx\|PCX 敏化 ν-DABNA]] | 在 mCPBC 中切换 23PCX 或 33PCX | 初始 1,000 cd/m² 恒流实测约 15、13 h，分别外推到初始 100 cd/m² 得到约 750、650 h。 |
| [[liu-2023-btdmac-xt\|BTDMAC-XT 低极性敏化 BN2]] | 构型 II 中比较 LT2、LT3、LT4 三种发光层 | 初始 5,000 cd/m² 时 LT50 为 24.0、66.5、77.1 h。40,309 h 是 LT4 在初始 100 cd/m² 的外推值。 |
| [[qu-2026-anchored-trz\|Cz-BN-Cz／Cz-BN-TRZ／TRZ-BN-TRZ]] | 对照咔唑或三嗪终端与 TCz-BN 参照 | 初始 1,000 cd/m² 时 T95 为 28.7、36.6、41.8 h，参照为 17.9 h。 |
| [[meng-2023-boicz\|1TICz／1BOICz／2BOICz]] | 固定 mCPBC 和 20 wt% 发射体，比较直接器件 | 初始 5,000 cd/m² 恒流实测的 LT50 为 89、196 和 302 h，外推值另在数据表中标明。 |
| [[huang-2024-phcn-preprint\|PhCN 辅助受体与蓝光敏化]] | 用两种 PhCN 发射体敏化 t-BuCz-DABNA | 本地预印本中，初始 1,000 cd/m² 的 TSF-DB 和 TSF-SB 器件 LT95 为 221 与 454 h。 |

加速测试常在更高亮度进行。Quan 等的磷光敏化 ω′-DABNA-D 器件实测 LT80 为 394 h，初始亮度 5,000 cd/m²。作者按加速指数 1.7 外推至初始亮度 1,000 cd/m²，得到 6,078 h。[[oled-evidence|器件数据表]] 将这两条记录分别定位至原文的表格与外推公式。另两个可对照的案例是 [[zhang-2020-t-dabna|t-DABNA 的实测和外推]] 与 [[jung-2023-deuterated-sensitizer|DPA-BO 敏化剂的氘代与寿命投影]]。

[[hao-2025-late-borylation|Hao 等的磷光敏化蓝光器件]] 在初始亮度 1,000 cd/m² 时实测 LT80 为 16 h，按指数 1.8 外推到 100 cd/m² 得到 1,010 h。[[ye-2026-bo-extension|Ye 等的上转换主体蓝光器件]] 报告 LT90，以 500 cd/m² 实测，再按指数 1.75 外推到 100 cd/m²。

[[cao-2026-qb-topology|QB 系列四硼异构体]] 的三台器件以相同电流密度 7.5 mA/cm² 驱动，初始亮度分别约为 610、940 和 1,510 cd/m²。QB-I 实测 LT50 为 3.6 h，按指数 1.75 换算到初始亮度 100 cd/m² 后为 419.5 h。

[[li-2026-host-guest-exciplex|DtBuCzB 的 SF3-TRZ-DBSe 器件]] 更换电子传输层后，在初始 1,000 cd/m² 时实测 LT50 从 2.8 h 变为 73.6 h。论文将双层传输器件外推到初始 100 cd/m²，得到 4,140 h。[[cheng-2024-h-bnco|h-BNCO-1 的二元绿光器件]] 在 DMIC-TRZ 架构中测得 40.1% 峰值 EQE，在 PIC-TRZ2 寿命架构中测得峰值 25.0% 和约 140 h 的 LT95。

[[xue-2026-dbfsi|m-DBFSi-d]]、[[zhang-2026-bni2s|BN-I2S-HF]]和 [[liu-2026-bn-tpl-ph|BN-Tpl-Ph]]均提供初始 5,000 cd/m² 的敏化器件 LT80 实测。对应的 m-DBFSi-d、BN-I2S-HF、BN-Tpl-Ph 三元底发射和顶发射依次为 149、723、240、409 h。前三组给出的初始 1,000 cd/m² 换算值分别为 2,491、12,087 和 4,012 h。点进各论文页可查看发光层配比及原始衰减曲线。

同为初始 5,000 cd/m²，[[xue-2026-dbfcn|底发射 DBFCN-HF]] 和 [[sim-2026-dbf-v-dabna|DBF-v-DABNA 敏化器件 C]] 的实测 LT50 分别为 618 和 645 h，外推到初始 1,000 cd/m² 后分别为 10,332 和 9,950 h。两篇采用不同的主体及加速换算口径。[[xiao-2025-qb-pxz|QB-PXZ 的二元底发射器件]]另有初始 1,000 cd/m² 实测的 LT80，原文同时给出固定电流密度和对应初始亮度。

[[liu-2026-dbse-bn|DBSe-BN]] 的二元器件在初始 1,000 cd/m² 实测 LT50 为 1,341 h。三元器件在初始 5,000 cd/m² 实测 318 h，外推到初始 1,000 cd/m² 为 5,310 h。该论文还在自身器件条件下测试了 BNSeSe 和 BN-STO，可沿论文关系查看两种对照发射体的早期器件。

[[cai-2023-bn-r|BN-R 溶液加工红光器件]]在 10 mA/cm² 测得直接和敏化器件 LT50 为 94.7 和 416.7 h，外推到初始 1,000 cd/m² 为 113.5 和 1,088.5 h。[[cai-2022-au-bn|AuBN]] 则报告金配位体 1 wt% 器件的 LT60，原文用指数 1.80 外推至初始 1,000 cd/m²。

[[liu-2025-mcbp-cn-hosts|氰基 mCBP 主体系列]]固定 1 wt% ν-DABNA，在初始 1,000 cd/m² 实测 LT50 为 8.6、3.9、3.9、0.6 h。[[tankeleviciute-2026-dtczb-stability|八种 DtCzB 器件]]同为 1 wt%，更换主体与传输层，同初始亮度的 LT50 分组范围为 20–30 与 300–450 min，具体组别见论文页。

[[hu-2025-acz-bn|ACz-BN 顶发射]] 的 LT95 在初始 1,000 cd/m² 实测。[[du-2026-bn5h-bn7h|BN-5H／BN-7H]] 的 LT90 在初始 5,000 cd/m² 测量，再按指数 1.75 外推到 1,000 cd/m²；寿命图未标明终端浓度，论文页保留这一条件范围。

## 从表征追查变化原因

- [[hafeez-2026-host-dynamics|工作 OLED 与单载流子测量]] 用于追查 mCP 与 26DCzppy 器件间的效率差异，原文结合频域信号提出界面电子积累和激子–极化子湮灭。
- [[jhun-2025-degradation|自由基阳离子降解研究]] 结合电解、降解产物和氘代同位素效应，追查与器件稳定性相关的阳离子反应路径。
- [[xue-2022-bn-raman|外围苯基取代与原位 Raman]] 在掺杂膜中跟踪构象变化，同时报告空气中未封装 OLED 在初始 100 cd/m² 下的 LT50。
- [[trindade-2023-depth-profile|蓝光器件的纳米深度质谱]] 沿发光层和传输层查找降解信号。[[fan-2025-fmo-blue|能级调控的载流子对照]] 用单载流子器件、瞬态 EL 与阻抗谱追查终端空穴俘获。
- [[wang-2023-dbcz-mes|DBCz-Mes 在上转换主体中的寿命]] 按 12 mA/cm² 恒流比较 LT97，可沿论文关系跳到按初始亮度测量 LT80 的 [[meng-2022-psfiac|另一组 α,β-ADN 器件]]。
- [[si-2026-photodegradation|羰基发射体的光降解]] 跟踪去氧甲苯中持续照射后的光谱变化。[[kuimov-2026-excimer|4NICz 薄膜光谱研究]] 用重新冷冻和溶剂蒸气退火检验发光变化的可逆性。两篇各自规定样品、照射和恢复条件。

## 敏化、界面与主体退化关联

[[kori-2025-phpxz-htl-interface|PhPXZ-tCzBN绿色敏化器件]] 以10 mA/cm²高亮实测后按n=1.75折算至1,000 cd/m²，分别报告LT95／LT90，单位h。[[jun-2026-vdabna-host-degradation|ν-DABNA主体退化对照]] 的MADN与mCBP器件从1,000 cd/m²实测，LT50分别77.7和31.5 min；单电子器件应力、质谱与完整OLED寿命分开。两篇讨论的HTL／EML和EML／ETL界面不同，不据这些寿命作跨论文排名。[[lu-2024-bn-tp-exciplex-host|BN-TP绿光主体研究]] 的T60保持作者原阈值与条件。

## 同一终端的前后续器件

[[nemma-2025-rpxz-tczbn|PhPXZ-tCzBN原始研究]] 使用5 wt%终端体、20 wt% Ir(ppy)₃和30 nm发光层；[[kori-2025-phpxz-htl-interface|后续界面研究]] 修改发光层和终端浓度。两者都用n=1.75折算的寿命仍需保留完整配方，不视为同器件独立复测。前作缺失SI的实测初始亮度和电流不从后作倒填。

## 硫桥异构体的实测寿命

[[liu-2026-teczbn-sulfur-isomers|3,4／2,3／1,2-TECzBN]] 的3 wt%器件以1000 cd/m²实际起始、恒流测量LT50，依次31.6／34.0／23.8 h。主文未给具体驱动电流值，保持缺项，不把这一组实测寿命改写为亮度折算值。

## ICz寿命器件的独立堆叠

[[li-2026-4czicz|4CzpICz]] 的T90为5.8 h，实测初始亮度1000 cd/m²。寿命样品使用1 wt%发射体／mCBP、20 nm发光层及单独列出的传输层；配方与主要效率对照不同，不能把这项寿命直接归给敏化器件S2。原文标为T90，页面保留阈值和完整寿命堆叠。

## 羰基系列的恒压实测与表文差异

[[hu-2025-bno-carbonyl-rigidity|BNO／BNDO／BNTO]] 的LT70保留初始1000 cd/m²及主文5 V恒压条件，直接和5TCzBN敏化器件分别登记。BNDO敏化器件的表列567.6 h与正文567.7 h各留出处。寿命阈值、驱动方式与敏化配方均需成组读取。

## 未封装溶液加工样品的曲线估读

[[wang-2026-4tczbncn|4TCzBNCN]] 的寿命来自未封装器件曲线，初始亮度1000 cd/m²，测试电流和电压未注明。LT50约4–5 min为原图估读范围，保留封装、转运及缺项条件，不将它填成精确单点或亮度折算寿命。

## 实测500亮度与独立层序外推

[[gan-2026-pendulum-bn|O桥系列]] 的未封装5 wt%直接器件以恒流从500 cd/m²起测，Cz-O-BN／DMAC-O-BN的LT50约27／21 h。[[cai-2026-mr-isomer-connectivity|连接异构体]] 的1033／2106 h采用另一套稳定层序，从10 mA/cm²测试按n=1.7折算至1000 cd/m²。两组测试方式、封装及层序不同，分别保留原条件。

## 底发射与顶发射的寿命终点

[[kim-2022-tbe-phosphor-sensitized|Kim的TBE02]] 底发射在初始1,000 cd/m²报告LT95 72.9 h；顶发射在初始1,260 cd/m²报告LT50 681.5 h、LT95 33.3 h，不能用不同终点直接计算同一亮度的提升倍数。器件经玻璃片和环氧胶封装，三样品均值与标准差说明保留在原页。[[tang-2024-czbnph-lasing|Tang]] 的不同主体OLED和光泵实验分别阅读，长脉冲PL不代替运行寿命。

## PtON7-dtb前作的实测与原文差异

[[nam-2021-pton7-dtb-hyperfluorescence|Nam的ν-DABNA顶发射]] 的LT50 253.8 h是在初始1,000 cd/m²、室温恒流下的实测结果，原文未列各器件实际电流密度。底发射对照的正文77.9 h与表／图34.4 h以及SI汇总117 h与表1的156.3 h均保留原页，不以另一个配方消解。与 [[kim-2022-tbe-phosphor-sensitized|Kim的TBE]] 比较时同时保留终点、亮度和器件结构。

## 定性寿命曲线与前作掺量

[[kang-2023-tbisicz-color-stability|Kang的tBisICz衍生物]] 仅报告初始100 cd/m²、恒流下的寿命曲线，未列可直接摘录的LT定值。本文3 wt%母体对照与Patil前作1 wt%器件分别保存。[[lee-2026-bfdob-bn-hybrid-ct|bfDOB-BN]] 的运行稳定性也只按已得原件所列曲线条件记录，不补近似寿命值。

## DIQAO的曲线外推与亮度换算

[[fu-2025-diqao-triplet-intermediate|DIQAO寿命专用器件]] 使用mCBP、30 nm EML及调整后的传输层，和CBP中20 nm的高效率器件分开。177.5 h来自初始5,000 cd/m²曲线的虚线延长，202,929 h再按指数1.8换算到100 cd/m²；两条均在computed记录。读寿命时同时看实际测量段、外推方法、初始亮度与器件配方。

## 跨文献研究问题

以下专题包含待验证的研究假设，不能视为本文已经证明的结论：

- [[phpxz-lifetime-controls|相近效率下，PhPXZ-tCzBN 的寿命差从何而来？]]

## 对应文献与数据位置

各案例页列出原文图表和测量条件。蓝光器件的材料与激子管理背景见 [[tankeleviciute-2024-blue-stability|蓝光 OLED 稳定性与降解机制综述]]。

两组外围修饰研究的寿命条件可分别查 [[liu-2022-tph-bn|TPh-BN 等在初始 500 cd/m² 的 LT50]] 和 [[feng-2024-bn-pcz-tpa|BN-PCz-TPA 等在初始 1,000 cd/m² 的 LT70]]。后者使用调整功能层后的器件。

[[hua-2024-pxz-r-bn|PXZ‑R‑BN／BCz‑R‑BN 的近红外寿命]]以初始辐亮度表述，保留 LT97、LT90 和外推指数。[[tirupati-2025-cz-dabna|Cz‑DABNA 的 TTA 器件]]按初始光度亮度给出 LT90，可沿关系比较另一种 TTA 主体的结果。

[[huang-2024-5tczbn-white|双发光层白光器件 C、D]]在初始 1,000 cd/m² 下的实测 LT80 分别为 446 和 99 h。可沿 Fig. 3 比较黄色层的配方及器件 C 外推到初始 100 cd/m² 的结果。

[[duan-2025-bd-cz-2czo-preprint|深蓝混合叠层的 UHT‑1 与 UHT‑2]] 使用同一发射体并互换器件单元顺序。初始 1,000 cd/m² 的实测 LT90 分别为 263 和 539 h。[[zhan-2021-cu-sensitization|铜配合物敏化的 TBRb 与 BN3]] 则在未封装、空气中恒流测试，比较初始 100 cd/m² 的 LT50。
