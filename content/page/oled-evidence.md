---
page_id: oled-evidence.md
title: OLED 发射峰、带宽与效率数据
aliases:
  - OLED 器件对照
  - 敏化和直接发光
  - EL 对照
  - 蓝光、绿光与橙红 OLED 数据
  - 近红外 OLED 数据
keywords:
  - OLED
  - EQE
  - FWHM
  - MR-TADF
  - 电致发光
  - 敏化
---

# OLED 发射峰、带宽与效率数据

## 简介

::: wiki-intro
这些数据来自不同论文的 OLED 器件。表中保留发射体、主体或敏化剂、掺杂比例以及亮度等条件。跨论文比较时，可以先查看对应器件结构，再对照同一指标。
:::

::: wiki-infobox
- 研究对象：有机发光二极管
- 对照内容：发射峰、带宽、效率与工作亮度
:::

要从同一器件的最大 EQE 与指定亮度 EQE 计算相对下降，可查看 [[oled-rolloff|效率滚降和计算示例]]。

对于 LT50、LT60、LT70、LT80、LT85、LT90 和 LT95，见 [[oled-stability|OLED 运行寿命与降解证据]] 中的阈值、初始亮度和外推案例。

溶液和薄膜的光致发光见 [[spectral-evidence|PL 发射峰与半峰全宽]]。下表中的峰位和带宽来自器件 EL。

圆偏振数据可按 g_EL 和分子名筛选。手性终端、手性敏化剂与串联的结构对照见 [[circular-polarized-oled|圆偏振 OLED]]。

同一材料的浓度梯度见 [[concentration-quenching|掺杂浓度专题]]。[[fan-2026-bn-co-cn|BN-CN]] 的磷光敏化器件和同架构对照可用 `100,000 cd/m² 时 EQE` 搜到测量结果。

## 紫光与近紫外器件

[[park-2026-boid-bobf|BOID-Cz-Si／BOBF-Cz-Si]] 和 [[park-2026-bo-2czph|p-BO-2Cz／BO-2CzPh 系列]]均采用 DPEPO 主体和 1、5、10 wt% 发射体，原文在 10 cd/m² 记录 EL 峰。

两篇都引用 [[suresh-2023-didobna|DIDOBNA-N 系列]]。其中 402 nm 的 MesB-DIDOBNA-N 器件可按 TSPO1 单主体和 CzSi／TSPO1 混合主体筛选。

[[ma-2024-czp2po|CzP2PO／tBCzP2PO]] 的八组 mCP 器件覆盖 379–384 nm。[[he-2024-tic-bo|TIC-BO]] 的 CzSi 器件为 428 nm，可在同表比较发射带宽。

[[cao-2025-3bon-aam|3BON 作者接受稿]] 给出 441–445 nm 深蓝系列，可按 1、9、20 wt% 或 TDBA-PAS 敏化筛选色坐标和亮度下的 EQE。

[[fan-2025-bn-cp|环蕃 BN-CP]] 的 PPF／1 wt% 直接器件发射峰为 432 nm，带宽为 32 nm，可与使用其他主体的深蓝器件并读。

[[wu-2026-4f-bob4|4F-BOB4]] 用 DOBNA-OAr 比较 2、5、8 wt% 下的紫蓝发光。光谱和色坐标按 6 V 记录，效率另有 100 和 1,000 cd/m² 两档。

[[yang-2026-botc-bocc|BOtC／BOCC]] 的 PPF 器件可按掺杂量筛选峰值和 100 cd/m² 的 EQE。

{{records:violet}}

## 蓝光器件

[[hou-2026-me-tdabna-sf-preprint|Me-t-DABNA-SF]] 的3 wt%直接器件在1,000 cd/m²为10.2% EQE，加入20 wt% 4TCzBN后为25.2%，光谱带宽也随配方变化。按本地SSRN原表读取，并另列正式发表版DOI。

[[wang-2026-snbo-dnbo|SNBO／DNBO]] 分别采用m4TCzPhBN和4TCzBN敏化，34.9%／30.9%只属于后者5 wt% DNBO、20 wt% 4TCzBN组合。[[song-2026-anthracene-tsct|蒽桥系列]] 的BH02／3 wt% TTU器件与约20% EQE的另一套TADF器件分别登记。

[[xing-2024-bncz-npo-nps-preprint|BNCz-NPO／NPS 预印本与正式版]] 共用正式结果入口，版本导读保留表格的列项扩充。绿光的 [[chen-2026-mrin-dpcz|MRIN-DPCz]] 同时改变敏化和顶发射架构；[[zheng-2026-carbonyl-v-dabna|CO-v-DABNA 系列]] 主效率器件则为 DMIC-TRZ 二元直接器件，两类结构分别比较。

[[liu-2026-bn-pt|BN-Pt3／4]] 是 Pt 配位 MR 发射体的直接器件；[[wang-2026-4cztps|4CzTPS 主体工程]] 则用 BD-02 作独立磷光敏化剂、D1-DBN 作终端。后者的 40.5%／42.0% 峰值分别对应单主体与 7:3 双主体，取向和亮度效率分开筛选。

[[zeng-2026-dbndicz|MesBNICz／MesDBNICz／DBNDICz]] 的 2 wt% p-PhBCzPh 底发射与另制顶发射分开。[[hou-2025-tdabna-substituents|t-DABNA 甲基／苯基]] 按直接 5 wt% 和 4TCzBN 敏化 3 wt% 终端查询。[[lee-2026-dbn-chalcogen-bridges|DBN-H／O／S]] 是同主体的非敏化器件；[[tang-2026-helical-dt-bon|DT-BON 系列]] 的十五行器件按材料和浓度筛选。

[[wu-2024-ir-ct9-cyano|f-ct9a／b／c Ir 配合物与 ν-DABNA]] 与 [[yang-2022-ir-tpb1-tdabna|早期 Ir 敏化 t-DABNA]] 可沿直接引用关系对照。[[huang-2023-perdeuteration-preprint|全氘代敏化剂预印本]] 另分直接 TADF、Pt 敏化和两种 TSF 器件；原文的峰位表述差异留在论文页。[[deng-2026-bno-nps-preprint|BNO-NPS 预印本]] 也保留正文、表格和图中的色坐标差异。

[[ming-2026-bnth|α-BNTh 系列]]中最窄的 EL 来自 α-BNTh-CN，479 nm／8.9 nm，峰值最高的则是 α-BNTh-Ph。[[cai-2026-v-dabna-o|ν-DABNA-O]] 可按亮度查看直接器件和 BD-02 磷光敏化器件。[[fathima-2026-bn-me-btcz|BN-Me-BTCz]] 的深蓝系列另列不同掺杂比例和色坐标。

[[duan-2025-bd-cz-2czo-preprint|BD‑Cz‑2CzO 预印本]] 按单单元和混合叠层记录 EQE、谱宽与寿命，可用 UHT‑1、UHT‑2 查两种出光侧排列。

[[sachnik-2025-trap-free-hf|DBA-DI／ν-DABNA]] 对照两档敏化剂比例的 EQE、功率效率和实测寿命。[[luo-2024-pczdbn-polymer|PCzDBN 系列]] 的溶液加工器件在 100 和 500 cd/m² 报告 EQE，可按各自的聚合物浓度查看。

[[qu-2026-anchored-trz|TRZ-BN-TRZ]] 的三元器件在 1–15 wt% 范围内维持 20 nm 带宽。[[ni-2024-bnnge|BNOGe／BNSGe]] 在 mCBP 中提供 5–30 wt% 直接器件系列，可按发射体和载量比较谱带展宽。

[[park-2022-b-dpa|B-dpa 系列]]在 mCBP／mCBP-CN 混合主体中提供四档浓度。[[lee-2022-halogen-mr|MR／Cl-MR／Br-MR]] 可对照薄膜 RISC 与低亮度器件表现，原表亮度口径见论文页。

[[lee-2023-dba-dad|D-A-D 敏化 ν-DABNA]] 保留修正前后的角积分 EQE，[[zhang-2022-pcx|23PCX／33PCX]] 则可查同一终端的测试寿命。[[fan-2026-bczbn-phosphorus|BCzBN-PO／BCzBN-PS]] 和 [[meng-2022-3tbo-5tbo|3TBO／5TBO]] 分别采用 PPF／2 wt% 与 PPT／30 wt% 对照发射体。

[[wang-2024-dpc-dtp|DPC／DTP]] 用 BCPO 对照两档直接器件。[[barman-2025-dbadczph|DBACzPh／DBADCzPh]] 可分别查 PPF 与 mCBP 主体，[[chen-2025-ab1me-ab2me|AB2Me]] 的 PhCzBCz 系列则保留 3–20 wt% 的谱宽和效率。

[[heo-2022-au-dippbzi|线性 Au(I) 敏化]] 可查 2,000 cd/m² EQE 与初始 1,000 cd/m² 的 LT80。[[kang-2024-nbisicz|NBisICz 的 TTF／PSF]]、[[xu-2024-pqcz|Cz-XT 羰基超荧光]] 分别保留各自的主体、终端及亮度。

[[yu-2022-boqao|BOQAO]] 的 1–10 wt% CBP 器件维持 484 nm／32 nm。[[chen-2023-5tbucztrz|DtBuCzB 的两种三嗪敏化]] 固定 2 wt% 终端，可在 1,000 cd/m² 比较两组敏化与直接器件。[[song-2023-bfcz-asym|BFCz-B-O]] 另提供三种主体的器件比较。

[[zhang-2025-d2-dbn|D1／D2-DBN 溶液加工]] 比较两种主体和两种终端的水平偶极比例。[[guo-2025-po-bczbn|PO-BCzBN]] 与 [[zheng-2025-co-bczbn-dabna|CO-BCzBN]] 共用 BCz-BN 分子对照，器件数据可按各自的直接和 4TCzBN 敏化配方筛选。[[wang-2026-bn-methyl|BN-M1／M2／M3]] 保留 1–15 wt% 的四档直接器件，[[liang-2026-2phbn-sensitizers|短延迟 2PhBN 敏化剂]] 则对照 ν-DABNA 的实测 LT50。

[[wu-2023-dobdikta|DOBDiKTa]] 在固定 1.5 wt% 下比较 mCP、PPT 和 1:1 混合主体，另列混合主体的 3 wt% 浓度对照。

[[sun-2024-ce-doublet|Ce-2 双重态敏化]] 将 TCTA／DPEPO 效率组与 SiCzCz 寿命组分列。[[kumada-2023-op-bn|OP-BN 系列]] 固定 mCBPCN／8 wt% 比较三种咔唑取代。[[lee-2024-carborane-budabna|2CB-BuDABNA]] 用 70:30 共主体给出四档浓度和 100 cd/m² 的性能。[[mu-2025-gcz-4b|GCz-4B1／4B2]] 用 DOBNA-oAr 给出 10、100 和 1,000 cd/m² 的 EQE。

[[ochi-2025-dob2-sulfur|DOB2-DABNA-C-NP-S-1]] 的直接器件报告 10,000 cd/m² 效率，寿命另用 500 cd/m² 的初始亮度。

[[liu-2025-mcbp-cn-hosts|氰基主体的 ν-DABNA]] 可按主体筛选同一 1 wt% 终端。[[wang-2026-ipxz-tsct|IPXZ／IPTZ／IPSeZ]] 的 2–20 wt% 直接器件与 [[fang-2024-inkjet-bczbn|喷墨 BCzBN]] 的点距序列分别记录。

[[fu-2026-cbn-auxiliary|CBN 系列]] 在相同外部层序下对照直接器件与 4TCzBN 敏化。[[wang-2026-bno-dicz|BNO-DICZ]] 分列两种对映体的敏化器件，并保留 1,000、10,000 和正文给出的 20,000 cd/m² 效率。

[[min-2025-idcz-b|IDCz-B-I／II]] 的直接器件固定 1 wt% 共主体。[[huang-2026-dabna-tp-dipxz|DABNA-TP-DiPXZ]] 则在 PPF 中比较 3、6、9 wt%，薄膜的精确速率可跳到补充资料页。[[yang-2022-ir-tpb1-tdabna|f-tpb1 敏化 t-DABNA]] 将直接磷光、终端直接发光和敏化配方分别记录。

{{records:blue}}

## 绿光器件

[[xue-2026-dbfsi|DBFSi]]、[[zhang-2026-bni2s|BN-I2S]]和 [[liu-2026-bn-tpl-ph|BN-Tpl-Ph]]均有 DMIC-TRZ／Ir(ppy)₃ 敏化器件，可沿各自条目查发光层配比。BN-Tpl-Ph 的 59.2% 对应顶发射微腔，同发射体的三元底发射峰值是 33.8%。[[xu-2026-bn-flsse|BN-FLS 系列]]提供同一主体内 1–30 wt% 的非敏化浓度对照，[[li-2026-dbn-cpicz|DBN-cpICz]]考察 mCBP 内的 1–3 wt%。

微腔顶发射的 EL 带宽可并读 [[xue-2026-dbfcn|DBFCN 的 13 nm]]、[[sim-2026-dbf-v-dabna|DBF-v-DABNA 的 16 nm]]和 [[liu-2026-bn-tpl-ph|BN-Tpl-Ph 的 19 nm]]。DBFCN 另有稀甲苯的 PL 带宽 12 nm。直接器件的掺杂浓度对照另见 [[liu-2022-2cz-ptz-bn|PhCzBCz 中的 Cz-PTZ-BN 系列]]和 [[zhang-2026-dbn-ms|CBP 中的 DBN-MS 系列]]。

[[cheng-2026-bczbnss|BCzBNSS／BCzBNSSe]] 在 DMIC-TRZ 主体中比较硫和硒锁定结构，给出 1,000 与 10,000 cd/m² 的 EQE。[[li-2024-tbuczbn-donors|tBuCzBN 的六组给体对照]] 固定 PhCzBCz 和 1 wt% 发射体，用蓝、绿两表对照是否加入苯桥时的 EL 和峰值 EQE。

[[liu-2023-btdmac-xt|BN2 低极性超荧光]] 有同一发光层下使用不同传输架构的效率和寿命器件。[[liu-2025-ll-spiro|LL80／LL108／LL125]] 与 [[yang-2025-multispiral|Ds／Ts 多螺旋给体]] 的直接器件可按 DMIC-TRZ 或 mCBP 筛选指定亮度的 EQE。

[[hu-2022-tpxzbn|TPXZBN／DPXZCZBN]]提供同一 5 wt% mCBP 条件的薄膜与器件证据。[[meng-2022-tetracoordinate-boron|四配位硼的 BN1／TCz-BN1]]采用 TCTPCF3 敏化。

[[tang-2024-hbnco-spacer|h-BNCO D1–D4]] 记录了更换主体、加入 4CzIPN 及功能间隔层的结果。[[chen-2026-cob2|COB2 羰基锁定]] 的直接器件用 SF3-TRZ，另用敏化架构测 LT95。

[[xing-2025-ppcz-bridge|PPCz-N 两种终端]] 在 2,6-DCzPPy 中测试 5–30 wt%。[[gong-2025-dpcp-hetero|DpCp 环蕃四种给体]] 固定同一主体和 3 wt%，[[hu-2026-apt-bn|APT-BN 系列]] 可按顶发射与底发射分别查效率。

[[zhuang-2024-3czsf-bn|3CzSF-BN]] 可查溶液加工的浓度序列及底、顶发射。[[wang-2024-deuterated-dbf|分步氘代发射体]] 的 5TCzBN 效率架构和寿命架构各有独立记录。

[[huang-2023-tczbn-bp-fp|TCzBN-BP／FP]] 在 SF3TRZ 中对照峰值、100 和 1,000 cd/m² 的 EQE。[[wang-2024-pcztbn-polymers|PCzTBN 聚合物]] 另列 SimCP2 配方和主峰、弱峰。[[peethani-2024-4flczbn|4FlCzBN／BCzBN]] 的敏化组在 3,000 和 5,000 cd/m² 报告 EQE。

[[li-2025-dbn-amicz-bmicz|DBN-amICz／bmICz]] 在直接与敏化组都固定 1 wt% 终端，可按 1,000 cd/m² 的 EQE 对照滚降。[[zhang-2026-bncz-aza|BNCz-BQ／PQ／PMQ]] 在同一 DMAC-BP 主体下比较加入 Ir(ppy)₃ 前后的 10,000 cd/m² EQE。PO-tFBN 的蓝绿光数据见 [[guo-2025-po-bczbn|氧化膦修饰研究]]。

[[xiong-2024-obnpo|o-BNPO／BNPO]] 使用同一 PhCzBCz／8 wt% 配方，可比较相同 496 nm 发射峰下的效率。

[[li-2023-czacpy-hosts|3CzAcPy／9CzAcPy]] 可在 DPAC-PCN 和 BN-CP1 两组内分别对照三个主体。[[liu-2024-tricomponent-exciplex|三组分激基复合物]] 记录复合物自身发光以及 2TCzBN、BN-TP 作终端的窄带器件。[[li-2024-sbno-spiral|SBNO／SBNOS]] 提供螺环锁定和母体 BNO 的 mCBP 对照。

[[qi-2024-bn-ad-preprint|BN-Ad／BN-Ph 预印本]] 在 26DCzPPy 中比较 2–50 wt%，可沿表查看两种发射体的谱宽和亮度。

[[liang-2026-bis-spiro-dao|SS-DAO-O／S]] 的四档 mCBP 薄膜与直接器件可回查浓度和谱宽；[[fan-2026-23cic-borylation|Tbu-exo]] 同时给出磷光敏化蒸镀与独立溶液加工顶发射，表中保留各自架构。

[[hu-2025-acz-bn|ACz-BN1–BN4]] 的顶发射 Table 2 分列 1,000 cd/m² 与 10 mA/cm² 的 EQE。峰值效率与最长寿命的器件也分别列出。

{{records:green}}

## 黄光器件

[[luo-2022-sbon-dbsn|SBON 至 DBSN]] 用同一 mCBP 主体和 4 wt% 掺杂比较蓝、绿、黄光器件。DBSN 的黄光数据可与本页蓝光和绿光两组数据并读。

[[zhan-2021-cu-sensitization|Cu(I) 配合物敏化的 TBRb 和黄光 BN3]] 可按终端查看同亮度 EQE 与未封装 LT50。黄光 BN3 的材料来源见 [[qi-2021-bn-peripheral|Qi 等的原始研究]]。

[[zhang-2025-6s-rtp|6S 有机磷光敏化]] 对照 TBRb、BN3 有无 6S 时的峰值及 100 cd/m² EQE。[[meng-2022-tetracoordinate-boron|四配位硼的 BN2／TCz-BN2]] 用 DACT-II 敏化，在 500 与 1,000 cd/m² 给出 EQE。

[[keruckiene-2024-dg7|DG7]] 的 TPBi 和 mCP 器件各有 5 与 8 wt%，可追踪不同主体下的亮度和效率。

[[li-2025-carbocation-mr|碳正离子黄光]] 在同一 mCP-4CzIPN／2 wt% 发光层中比较两种反离子和异丙基取代。

{{records:yellow}}

## 橙红器件

[[cai-2023-bn-r|溶液加工 BN-R]] 可对照 1–40 wt% 直接器件，以及 1 wt% 发射体加入 3 wt% 磷光敏化剂后的效率和寿命。[[pu-2025-sulfur-lock|硫锁橙红器件]]提供另一组磷光敏化的测量条件。

[[naveen-2022-orange-red-review|橙红 TADF 综述]] 的受体与敏化表可定位氰基 MR-TADF 案例，原始论文见 [[liu-2021-cncz-bncz|CNCz-BNCz 配方对照]]。

[[tang-2025-cu-naicz|Cu(I)／α-NAICZ]] 的 TSF-A 至 TSF-D 可按敏化剂、终端比例和 1,000 cd/m² EQE 筛选。寿命表并列实测与外推。

[[cai-2024-bn-r123|BN-R1／R2／R3]] 的溶液加工发光层使用 NPB:DMFBD-TRZ（2:1）／5 wt% PO-01／1 wt% 终端。LT70 来自恒流衰减在 1,000 cd/m² 初始亮度的外推，可与早期 BN-R 的 LT50 按各自阈值查阅。

[[wang-2024-bncz-dpab|BNCZ-DPAB]] 按溶液加工、全真空蒸镀及磷光敏化登记红光器件。

{{records:orange}}

## 近红外器件

[[hua-2024-pxz-r-bn|PXZ‑R‑BN／BCz‑R‑BN]] 的指定点 EQE 以电流密度 mA/cm² 表示，寿命条件使用初始辐亮度 mW·sr⁻¹·m⁻²。可分别筛选 EQE、实测寿命和外推寿命。较短波长的 [[zhang-2020-rbn-preprint|R‑BN／R‑TBN]] 见橙红器件表。

[[tang-2025-cu-naicz|Cu(I) 发射体 6]] 的 RH 直接器件覆盖 690–722 nm，指定点 EQE 对应 10 mA/cm²。

{{records:nir}}

## 白光器件

双发光层器件记录各层的发射体配比。DABNMes 器件的红绿磷光体位于 PhCzBCz 层，蓝光发射体位于 DMIC-TRZ 层。

[[hu-2023-dpmx-white|DPMX‑CzDABNA／BPPZ‑DPXZ]] 用 MR‑TADF 发射体提供蓝光。[[huang-2024-5tczbn-white|5TCzBN／MR‑Y]] 用 MR‑TADF 发射体提供黄光，并对照黄色层有无 5TCzBN 时的效率和 LT80。

[[liu-2024-tricomponent-exciplex|W1 的三组分主体白光]] 记录两层配方、两个 EL 峰和指定亮度效率。

[[liu-2026-bnct-white|BNCT 单发光层白光]] 的 D1–D3、T1–T2 按 Table 1 记录，论文页保留正文色坐标的另一组读数。

{{records:white}}

## 本批文献关联

[[wang-2026-tp-sdo|TP-SDO]]、[[gupta-2026-b2n3-b3n3|B₂N₃／B₃N₃]] 和 [[huang-2026-dabna-cn-pxz|DABNA-CN/PXZ]] 补充直接与敏化器件。[[wang-2025-carbonyl-blue-thesis|学位稿]] 和对应期刊即使输出相同，发光层厚度或阻挡层描述仍可能不同，见 [[publication-variants|报告对照表]]。

## 敏化、界面与主体退化关联

新增 [[wang-2024-blue-interlayer-hf|蓝光层间敏化]]、[[lu-2024-bn-tp-exciplex-host|BN-TP绿光主体]]、[[kori-2025-phpxz-htl-interface|空穴传输层界面]] 与 [[jun-2026-vdabna-host-degradation|MADN／mCBP退化对照]]。主表与SI、直接和敏化、完整器件和单载流子诊断分别保留，寿命条件从 [[oled-stability|寿命与降解专题]] 进入。

## 硫位点与共振骨架器件

[[liu-2026-teczbn-sulfur-isomers|TECzBN异构体]] 的PL、EL和寿命分别保留配方及测试条件；溶液最窄的2,3异构体不因此具有最窄的EL。[[du-2023-spdcz|螺芴锁定咔唑]] 和 [[wang-2026-bo-2cz|BO骨架调节]] 提供结构及器件的其他对照入口。

## 位置异构体与不同器件配方

[[chen-2025-tczbt-regioisomers|tDPABT／tCzBT六器件]] 保留主体、阻挡层、直接与敏化条件以及主表数值。[[li-2025-sfx-bn|SFX螺环]] 和 [[li-2026-4czicz|ICz系列]] 的直接与敏化配置在各论文页分别定位，指定亮度EQE与峰值EQE不混用。

## 深蓝位阻与溶液加工配方系列

[[xue-2025-dmbno|DBNO／DMBNO]]、[[li-2026-methyl-bn|1M–4M-BN]]、[[jin-2024-nbo-saf|NBO–SAF]] 的直接与敏化配方保留各亮度档。甲基系列2M／4M的15 wt%器件缺失千亮度值不补推。[[wang-2026-4tczbncn|4TCzBNCN溶液加工]] 的外加敏化剂及末端比例另列，峰值EQE与寿命样品条件分别阅读。

## 结构研究中的配方和亮度范围

[[li-2024-th-bn|Th-BN四器件]]、[[gan-2026-pendulum-bn|O桥浓度系列]]、[[li-2026-btc-bfc-blue|BTC／BFC]] 与 [[xu-2025-bn-n-u-shape|U形溶液加工]] 各保留主体及发光层。[[wang-2025-phbczbn-red|红光离域系列]]、[[pu-2026-tfsebn-red|tFSeBN直接和RBNO2末端]] 及 [[cai-2026-mr-isomer-connectivity|连接异构体]] 的多套敏化器件按原配方阅读，峰值和高亮度效率不互换。

## 八篇研究的器件证据边界

[[yang-2025-dt-bczbn-ict|DT-BCzBN]] 中只有原图明确支持的两个读数归入500 cd/m²，表脚注与表头冲突的其他读数保留待核。[[xiao-2024-sulfoximine-sbn|SBN异构体]] 的浓度行、[[xu-2024-pcp-dikta|DiKTa衍生物]] 的2／5 wt%行、[[gao-2026-tmcy-qao|tmcyQ]] 与 [[qi-2026-boh-dual-boron|BOH]] 的配方均分开。[[zhang-2026-spirobn-dexter|螺芴26器件]] 和 [[chen-2024-dtczbn-cnbt|DtCzBN-CNBT]] 不跨层序套用最高效率；[[guven-2024-chalcogen-zbz|ZBZ合成]] 的定性照片没有转成器件数据。

## 浓度、版本与寿命条件

[[jiang-2020-bn-acridan-preprint|BN-DMAC／BN-DPAC]] 的2020预印本包含四组单mCBP器件；2021发表稿的共主体、温变与寿命增补不回填进原稿观测。[[nie-2026-para-chalcogen-bn|para-O-BN／para-S-BN]] 的封装寿命明确是初始1,000 cd/m²的LT50。[[lei-2026-httm-bncz|HTTM-BNCz]] 没有报告运行寿命，高掺杂效率不能充当寿命证据。

## 同分子的光泵与电致发光

[[tang-2024-czbnph-lasing|CzBNPh]] 的ASE／DFB与OLED各有独立样品及配方。[[kim-2022-tbe-phosphor-sensitized|TBE器件]] 的底发射EQE 25.8%明确对应1,000 cd/m²；顶发射的微腔、终端掺量和寿命亮度另列。[[yu-2024-dpqao-lock-shield|DPQAO]] 的直接和TADF敏化器件按原表分组，峰位的1,000 cd/m²／6 V工况不互换。

## 微OLED实测与敏化转引工况

[[bickerdike-2026-dabna2-triplet-scavenging|DABNA-2／BSBCz微OLED]] 实测脉冲EL，电泵激光阈值是另一套150 nm模型。[[nam-2021-pton7-dtb-hyperfluorescence|Nam]] 与 [[kim-2022-tbe-phosphor-sensitized|Kim]] 的器件原表可沿 [[wang-2025-selenium-exciplex-spinflip|含硒激基复合物]] 的引用回查；后作SI把Kim的25.8%列成峰值，而Kim原文明确是1,000 cd/m²，两个口径分开。

## ICz系列的实际器件和高亮度档

[[song-2024-icz-bncz-rolloff|p／m／dm-ICz-BNCz]] 的10,000 cd/m² EQE来自电子页7正文，主Table 2没有该列。[[zhang-2026-mes-iczbn|Mes-ICzBN]] 的直接、Ir磷光敏化底发射与硅基顶发射样机各自分组；[[yang-2026-bntph-borylation|BNTPh]] 的直接与4TCzBN敏化分开。[[lee-2026-bfdob-bn-hybrid-ct|bfDOB-BN]] 的三个亮度档和 [[kang-2023-tbisicz-color-stability|tBisICz]] 的1–15 wt%器件保留原表口径。

## 直接与敏化器件的亮度档

[[yan-2025-spiro-lock-qao|QAO系列]] 的4／20 wt%直接器件、[[wang-2025-picz-tfb-tpt|pICz系列]] 的直接／m4TCzPhBN敏化、[[wu-2025-dsaf-double-spiro|DSAF]] 的直接／FIrpic敏化分别成组。[[si-2026-hap-czbn-heptazine|HAP-CzBN]] 的九组溶液加工器件按主表与SI保留，Device I的10,000 cd/m²读数有正文和曲线支持。[[dos-santos-2023-didikta-carbonyl-fusion|DiDiKTa]] 的OLED与LEC使用不同架构，预印本与正式表重复值不计第二次实验。

## 器件数据对应的论文

- [[cheng-2026-dbtn-sf|DBTN-SF1／SF2 溶液加工]] · [[ni-2026-dpn2b-dpn4b|DPN2B／DPN4B 直接和敏化溶液器件]]
- [[xiao-2025-qb-pxz|QB-PXZ 的二元器件]] · [[le-2026-xy-bphcz|xy-BPhCz 的敏化剂用量]] · [[ni-2023-silyl|三甲基硅与三苯基硅器件]] · [[chen-2026-db-dfn|SB-DOP 至 DB-DFNP 的直接器件]]
- [[nagata-2021-bsbs|BSBS-N1]] · [[lv-2022-bn|BN1–BN3]] · [[hagai-2026-czpah|Cz-PAH]]
- [[liang-2018-tbn|TBN-TPA]] · [[cheon-2022-dabna|pBP-DABNA-Me]] · [[hall-2022-diicz|DiICzMes4]] · [[cho-2024-dexter|NB-1／NB-2]]
- [[park-2022-heteraborin|BOBS-Z 等]] · [[yuan-2019-qao|QAO]] · [[oda-2021-carbazole|咔唑型 DABNA 类似物]]
- [[zhang-2019-green|2F-BN、3F-BN、4F-BN]] · [[sun-2020-ddikta|DDiKTa]] · [[cheng-2022-tcz|TCZ-F-DABNA]]
- [[wu-2022-dikta|3TPA-DiKTa／3DPA-DiKTa]]
- [[ikeda-2020-oab|OAB-ABP-1]] · [[jiang-2022-bncp|BN-CP1／BN-CP2]] · [[keshri-2026-yellow|ch-TABNA]]
- [[keshri-2025-accz|ex-B-ACCz]] · [[hu-2025-hbn|HBN 磷光敏化与直接发光器件]]
- [[chen-2026-rolloff|预印本 v1 中的 tBTCzBN 和 tSeCzBN]]
- [[zhang-2020-t-dabna|t-DABNA 直接发光和 p4TCzPhBN 敏化]] · [[chan-2022-dtacrs|单硼和双硼 DTACrs]]
- [[ochi-2024-dob2|DOB2-DABNA-A]] · [[wan-2024-bn-bond|带 B–N 共价键的蓝光终端发射体]]
- [[cai-2022-dbno|DBNO 直接发光和 5TCzBN 敏化]] · [[wu-2022-cp-bn|BN4／BN5 圆偏振电致发光]]
- [[zou-2024-psezbn|PSeZBN2 和 DtCzB-DPTRZ]] · [[liu-2025-bns-bnse|BN-S／BN-Se 的硫硒对照]]
- [[zhang-2020-rbn-preprint|预印本 v1 中的 R-BN／R-TBN]] · [[pu-2025-fsbn|FSBN 直接发光和 PO-01 敏化]]
- [[hafeez-2026-host-dynamics|tCzBCzPh／tCzBCzTRZ 的主体对照]] · [[cai-2024-tdabna-host|三种 t-DABNA 器件主体的实测寿命]]
- [[jung-2023-deuterated-sensitizer|DPA-BO 敏化剂氘代]] · [[quan-2025-deuterated-odabna|ω′-DABNA-D 发射体氘代]]
- [[lee-2024-green-hf|ω-DABNA-PH 器件 I 与 K]] · [[lin-2025-dbdse|DBDS／DBDSe 直接发光器件]]
- [[qi-2021-bn-peripheral|Qi 等的 BN1–BN3 绿光与黄光器件]] · [[park-2023-tdba-si|ν-DABNA 的六种 DOBNA 主体]]
- [[tanaka-2021-dabna-ome|ν-DABNA-O-Me 的 EL 和寿命]] · [[naveen-2021-tbu-dabna-preprint|预印本 v1 中 t-Bu-ν-DABNA 的两种 EQE 口径]]
- [[stavrou-2021-excimer|ν-DABNA 的浓度与激基缔合物对照]]
- [[oda-2022-dabna-cn|ν-DABNA-CN-Me 的绿光与 LT80]] · [[uemura-2023-omega-dabna|ω-DABNA 的绿光与 LT80]]
- [[hao-2025-late-borylation|ν-DABNA-M-B-Mes 直接发光与磷光敏化]] · [[ye-2026-bo-extension|DB-MO／TB-DO 的直接与上转换器件]] · [[zhao-2026-4b4n2o|4B4N2O 的单主体和混合主体]]
- [[qu-2026-cztbn-trztbn|Cz-TBN／TRZ-TBN 的 5tCzBN 敏化]] · [[sano-2023-czbn|CzB4-oPh 的 DOBNA-Ph 器件]]
- [[hall-2020-mes3dikta|DiKTa／Mes3DiKTa 的同主体对照]] · [[meng-2022-psfiac|pSFIAc1／2 的上转换器件和 TADF 敏化器件]]
- [[wu-2025-qa-carbonyl|PhQA 的直接与超荧光器件]] · [[yuan-2025-boczsi-host|ν-DABNA 的两种 BOCzSi 主体]] · [[fan-2025-fmo-blue|CzDB 与氰基取代物的超荧光电致发光]]
- [[hua-2023-dpab4-preprint|DPA-B4 单单元与叠层器件]] · [[huang-2024-bn-pi|DABNA-3B／BCzBN-3B 的二元发光层]]
- [[wang-2023-dbcz-mes|DBCz-Mes 的敏化与恒流寿命]] · [[wei-2026-azbn2|AzBN2 的深蓝器件]] · [[wang-2026-ssb|SS-B／SS-2B 同主体对照]]
- [[zhang-2026-selenophene|BCzSe 系列的绿到红光器件]] · [[lee-2026-five-boron|M-DABNA-Mes 与 ω-DABNA 高亮度对照]]
- [[zhang-2026-ge-exciplex|含锗、含硅和含碳激基复合物主体]] · [[xing-2024-bncz-npo-nps|BNCz-NPO／BNCz-NPS 的三种器件结构]]
- [[hu-2022-bnsese-preprint|预印本 v1 中 BNSeSe 的绿光发射与 BN3 黄光敏化]]
- [[cao-2026-qb-topology|QB 系列的拓扑异构体]] · [[wu-2026-bo-dpab|BO-DPAB3／BO-DPAB4 的浓度对照]]
- [[matsumuro-2026-acylation|羰基深蓝发射体的 m4TCzPhBN 敏化]] · [[wang-2026-bs-bond|O4-B3N、O2S2-B3N 和 MesO2S2-B3N 的同主体对照]]
- [[lee-2026-chlorine-omega|ω-DABNA 三种衍生物的直接与超荧光器件]] · [[zheng-2026-centrosymmetric-bno|中心对称 2pBZT-2BNO／2mBZT-2BNO 的绿光器件]]
- [[liu-2022-multilock-green|tCzphB 系列的绿光器件]] · [[cheng-2024-h-bnco|h-BNCO-1 的效率和寿命架构]] · [[oda-2023-v-dabna|V-DABNA／V-DABNA-F 蓝移与寿命]]
- [[liu-2021-cncz-bncz|CNCz-BNCz 橙红光的三种发光层]] · [[pu-2025-sulfur-lock|S-BN／2S-BN 磷光敏化与深红 EL]] · [[li-2026-host-guest-exciplex|DtBuCzB 主客体激基复合物]]
- [[qu-2022-spiro-sfbn|SF1BN／SF3BN 发射体浓度对照]] · [[liu-2022-scda-green|TRZCzPh-BNCz 与 TRZTPh-BNCz 的绿光器件]] · [[hu-2023-bnsto|BN-STO 的 5 wt% 直接与 1 wt% 敏化对照]]
- [[suresh-2023-nobnacene|NOBNacene 的主体和浓度对照]] · [[jin-2023-odbn|双硼 ODBN 的三层 OLED]]
- [[yang-2021-imine-amine|亚胺与胺取代的蓝到黄器件]] · [[xu-2021-chiral-obn|OBN 对映体的绿光与圆偏振]]
- [[luo-2022-vtczbn|VTCzBN 与 TCz-VTCzBN]] · [[naveen-2023-dbmr|NO-DBMR 与 Cz-DBMR 的 400 cd/m² 对照]]
- [[hua-2022-ptzbn|PTZBN 系列的两套发光层]] · [[zhang-2023-cz-dabna|三种 DABNA 的溶液加工超荧光]]
- [[wan-2025-peripheral-thesis|DtCzB 外围取代与期刊出处]] · [[li-double-boron-thesis|DABNMes 蓝光、双发光层白光和 ICzDBA]]
- [[jiao-2024-interactions-thesis|BINOL、含氯体双发射和分子内二聚体]] · [[yang-multifunction-thesis|深蓝、手性绿光和 BN4–BN6 的章节索引]]
- [[wan-2025-bn-tph|BN-1TPh／BN-2TPh 的浓度对照]] · [[wan-2025-bndbt|BNDBF／BNDBT 的氧硫对照]] · [[xu-2025-bnap|BNTRZ／BNAP／BNNDI 的三种受体]] · [[yang-2022-bnmei-cp|BN-MeIAc 对映体的器件数据]]
- [[dabna-data|DABNA 的光物理和器件数据]]
- [[xue-2025-cn-mcnbn|CNBN／MCNBN 的窄带绿光及色坐标]] · [[wu-2025-dbnds|DBNDS 纯绿光直接与敏化器件]]
- [[feng-2024-bn-pcz-tpa|BN-PCz-TPA 的角度积分 EQE]] · [[liu-2022-tph-bn|TPh-BN 等四种直接发光器件]]
- [[yan-2022-tdpa-dtczb|tDPA-DtCzB 的 5CzBN／FIrpic 敏化]] · [[di-2023-me-pabo-pabs|Me-PABO／Me-PABS 的 PPF 器件]] · [[wu-2024-a-dbn|A-BN／DA-BN／A-DBN 的二元与三元器件]]
- [[luo-2023-pczbn|p‑1‑PCzBN／m‑1‑PCzBN 的六档浓度]] · [[luo-2022-nbo-nbnp|NBO／NBNP 的三档高亮度 EQE]] · [[li-2022-bsn|Cz‑BSN／DCz‑BSN 的 mCBP 直接器件]]
- [[jin-2024-dsebn|DSeBN 蒸镀超荧光]] · [[chen-2025-dbsebn|DBSeBN 的直接蓝光和 NT‑2B 敏化绿光]] · [[yang-2023-bndip|BNIP／BNDIP 黄橙光]] · [[xiong-2025-l-dabna|L‑DABNA‑1 黄绿光]]
- [[yang-2024-tczbao|TCZBAO 的直接与辅助主体绿光]] · [[yang-2023-p-m-czb|p‑CzB／m‑CzB 固定主体的异构体对照]] · [[wang-2023-bnb-prime|BNB′‑1 溶液加工与蒸镀]]
- [[fan-2022-toat-red|TOAT 的三个红光器件]] · [[tirupati-2025-cz-dabna|Cz‑DABNA 的 TTA、直接与磷光敏化]]
- [[hua-2025-psi-polymers|PSi 聚合物的溶液加工与敏化]] · [[wang-2023-bn-cz-bn|BN‑Cz‑BN 的小分子浓度系列]]
- [[xiong-2023-bnczpxz-ptz|BNCzPXZ／BNCzPTZ 的氧硫器件]] · [[luo-2023-ltcz-bn|LTCz‑BN 的两个高亮度 EQE 档]]
- [[hua-2026-dpab10|DPA‑B10 的溶液加工器件]] · [[hu-2024-cfdb|三个固定浓度 CFDB 双硼器件]] · [[huang-2023-bno-dmac|BNO 的 3Cz2BN 超荧光]]
- [[li-2023-btc-bncz|BTC‑BNCz 的辅助主体器件]] · [[li-2023-sulfur-oxidation|硫醚、亚砜与砜的同主体对照]]
- [[moon-2025-bo-bn-oicz|BO／BN‑OICz 的紫蓝器件]] · [[du-2023-inbn|InBN 的四种敏化终端与浓度]] · [[ravindran-2023-mx-czdabna|mono／tri-mx-CzDABNA]]
- [[liu-2021-dmac-pxz-bn|DMAc‑BN／PXZ‑BN 的绿光器件]] · [[hong-2025-nbnpx|磷杂环氧硫硒锁定]] · [[yang-2026-psexbn|pSeXBN 的溶液、蒸镀与白光]]
