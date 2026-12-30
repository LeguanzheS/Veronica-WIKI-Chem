---
page_id: energy-transfer.md
title: 能量转移、分子内级联与超荧光
aliases:
  - 能量转移
  - 分子内 FRET
  - 分子间 FRET
  - 超荧光级联
keywords:
  - FRET
  - TSCT
  - TTU
  - TADF
  - 超荧光
  - 敏化
---

# 能量转移、分子内级联与超荧光

## 简介

::: wiki-intro
从“电荷转移”进入一篇论文时，先确认作者讨论的是电子分布、能量传递，还是器件中延迟发光的来源。下列案例各有自己的光谱、瞬态或器件对照。
:::

::: wiki-infobox
- 研究对象：发光层中的激发能转移
- 对照内容：分子内级联、敏化与超荧光
:::

## 现象和支持它的对照

| 要区分的过程 | 本库案例 | 能直接回查的证据与边界 |
| --- | --- | --- |
| 激发态电荷分布 | [[song-2026-anthracene-tsct|蒽桥 U 形 NBN／OBN]] 的 TSCT，[[tian-2026-bn-os-ss-so|O/S 位点]] 的电子–空穴距离 | 模拟空穴–电子分布及构型用于讨论同分子内 CT；不能仅凭一条 CT 吸收带判定能量转移效率。 |
| 共价连接分子内的级联 | [[fatahi-2026-spac-dbn-fret|TRZ-SpAc-DBN]] 中心 D–A 与外围 DtBuCzB | 作者用激发波长序列比较连接分子与1:2物理混合物，作为分子内 FRET 的证据。 |
| 外加敏化剂的分子间转移 | 同篇的 mCBP／5tBuCzTRZ／终端三元膜 | Table 2 的 k_FRET 和效率来自三元膜与敏化剂对照衰减，不是共价分子内部那一步的速率。 |
| TADF 敏化 OLED | [[wang-2026-snbo-dnbo|SNBO／DNBO]] 的两组器件 | 分别采用 m4TCzPhBN 与4TCzBN；同时检查光谱重叠、三元膜、终端浓度与主体，不能忽略敏化剂差别。 |
| TTU 荧光与另一套 TADF 器件 | [[song-2026-anthracene-tsct|蒽桥和氘代系列]] | BH02中的TTU器件有指定阈值寿命；约20% EQE来自另制的TADF器件，不能拼成同一器件性能。 |

Fatahi 等把 TRZ-SpAc-DBN 的器件解释为从外加5tBuCzTRZ到中心单元、再到外围发光单元的级联；DOBNA-SpAc-DBN 的中心能级不同，作者提出敏化剂直接向外围转移。物理混合物对照、三元膜速率和最终器件结果分别对应不同层级。[^1][^2][^3]

[[zeng-2025-pic-txt-rtp|3,2-PIC-TXT／XT]] 以纯有机室温磷光体承担敏化角色，与BN2或tCzphB终端分开。[[hou-2026-me-tdabna-sf-preprint|Me-t-DABNA-SF]] 则将分子内LRCT／SRCT模型与外加4TCzBN敏化分别登记；两种用语对应不同层级的证据。

## 比较器件时一并读取

先确定发光层的主体、敏化剂与终端分别是谁，再读其比例、厚度和指定亮度。[[fatahi-2026-spac-dbn-fret|SpAc-DBN]] 的常规与超荧光体系不仅敏化剂不同，终端浓度和叠层也改变；[[tian-2026-bn-os-ss-so|BN-OS／SS／SO]] 则显示相对滚降改善与指定亮度绝对EQE变化需要分开评价。可到 [[oled-rolloff|效率滚降]]、[[oled-evidence|器件数据]] 和 [[oled-stability|寿命]] 按条件查记录。[^4][^5]

## 本批文献关联

[[xu-2026-qoptz-qoad-exciplex|QOPTZ／QOAD激基复合物敏化]] 与 [[wang-2025-carbonyl-blue-thesis|学位稿]] 的层厚描述分别保留。[[gupta-2026-b2n3-b3n3|B₂N₃／B₃N₃]] 的直接和敏化器件分开登记；[[li-2023-bn-electroluminescence-thesis|李晓宁博士论文]] 的章节器件按原始主体、浓度和发光层条件定位。

## 敏化、界面与主体退化关联

[[wang-2024-blue-interlayer-hf|蓝光层间超荧光]] 的三种敏化剂、三种终端和不同层结构分别登记，Förster半径保留主体与掺杂膜定义。官方SI为DOCX，原件与明确标注的Word导出PDF并列提供。[[lu-2024-bn-tp-exciplex-host|BN-TP绿光器件]] 比较自有主体组合；引用的Device R仍链接原始研究。[[kori-2025-phpxz-htl-interface|磷光敏化界面研究]] 另有直接磷光对照，不与MR终端器件混为一组。

## 主体激基复合的组成与样品

[[wang-2025-dtbuczb-host-guest|DtBuCzB主客体研究]] 的激基复合态由主体单元与MR客体组成，与 [[lu-2024-bn-tp-exciplex-host|BN-TP双组分激基复合物主体]] 的组成不同。PS稀释模型膜、CAZ-Ph主体膜和蒸镀器件分别登记；主文与SI配方异文保留。[[nemma-2025-rpxz-tczbn|PhPXZ／MesPXZ-tCzBN]] 的磷光敏化膜也不与无敏化薄膜合并。

## 共振结构与三重态通道的证据

[[wang-2026-bo-2cz|BO-2Cz／TB-tCz]] 分别保存纳秒衰减、微秒窗口内未检出长寿命信号，以及作者由计算和瞬态提出的热激子解释。它们与 [[liu-2026-teczbn-sulfur-isomers|TECzBN硫位点系列]] 的薄膜延迟荧光和RISC速率按各自证据阅读，机制推断不填写为实测跃迁速率。

## HLCT、直接器件与激基复合物敏化

[[li-2026-4czicz|4CzmICz／4CzpICz]] 的直接OLED、主体相关激基复合物及敏化体系分别保存。作者的HLCT态解释、瞬态结果和器件效率由各自证据支撑。[[jiang-2026-2tcpd-conformation|2tCPD]] 的超快构象转换与波包另按稀溶液研究阅读，不将其M态时间常数填写为器件RISC速率。

## 共价构件和游离敏化剂

[[wang-2026-4tczbncn|4TCzBNCN]] 共价接入的TADF片段与发光层另外加入的游离4TCzBN是不同层次的结构和配方；二元膜RISC、三元膜FRET以及器件浓度系列不合并。[[jin-2024-nbo-saf|NBO–SAF]] 的DMAC-DPS敏化器件也与其单分子态通道模型分列。

## 红光末端与不同磷光敏化体系

[[wang-2025-phbczbn-red|共轭扩展红光系列]] 的两档Ir配方与直接器件分别列出。[[pu-2026-tfsebn-red|Pu的tFSeBN]] 文中25.6%@10000 cd/m²属于直接器件，CIE (0.70,0.30)属于另以RBNO2作末端的敏化器件。[[gan-2026-pendulum-bn|O桥蓝光系列]] 的FIrpic敏化与其1–30 wt%直接器件分开；[[cai-2026-mr-isomer-connectivity|连接异构体]] 的直接、TADF敏化及磷光敏化也分别登记。

## 共混FRET与混掺或分层超荧光

[[chen-2024-dtczbn-cnbt|DtCzBN-CNBT1／2]] 中96%／98%的FRET效率来自独立片段与母核物理共混，完整分子的分子内传能有另一套计算及动力学证据。[[zhang-2026-spirobn-dexter|螺芴研究]] 的二元直接、三元混掺与独立分层器件各自成组，峰值和指定亮度效率按同一配方阅读。

## 外围屏蔽与敏化配方

[[sagae-2025-mes-czbn|MesCzBN]] 把高浓度二元膜的展宽与5CzBN三元器件分开；[[lei-2026-httm-bncz|HTTM-BNCz]] 的五组直接器件与同层共掺H3保留完整配方。[[xu-2023-dczbno-tczbno|DCzBNO／TCzBNO]] 的敏化剂3Cz2BN／3Cz2CN是原文与图中的拼写异文。继续与 [[zhang-2026-spirobn-dexter|螺芴的混掺及分层HF]] 比较时，按实际层结构读取转移与效率。

## QAO有机敏化与TBE磷光敏化

[[yu-2024-dpqao-lock-shield|DPQAO-F]] 使用TDBA-SPX有机TADF敏化剂，[[kim-2022-tbe-phosphor-sensitized|TBE01／02]] 使用PtON-TBBI磷光敏化剂。外围隔离的解释分别有单晶、光谱、空穴器件等支持；Kim未直接给Dexter转移的实验绝对速率，不把机制图当作速率测量。混层配比与终端掺量保留各自原值。

## 磷光敏化与含硒共主体的引用链

[[nam-2021-pton7-dtb-hyperfluorescence|PtON7-dtb]]、[[kim-2022-tbe-phosphor-sensitized|PtON-TBBI／TBE]] 和 [[wang-2025-selenium-exciplex-spinflip|mSe-EX／pSe-EX]] 使用不同敏化剂、终端或共主体配比。后文的引用能回到前文器件原表；含硒纯共主体与掺ν-DABNA膜的RISC分别记录，动力学变化不直接替代实际器件寿命。

## 近紫外和蓝绿光敏化的终端身份

[[tan-2026-pag-conformer-violet-oled|PAG构象研究]] 把D–A型敏化材料、近紫外MR终端及直接器件分开。[[zhang-2026-mes-iczbn|Mes-ICzBN]] 使用磷光敏化，[[yang-2026-bntph-borylation|BNTPh]] 使用4TCzBN有机TADF敏化，真实混层比例和功能层按各自原文读取，不以相似肩峰替代发光归属。

## 敏化剂与器件分支

[[wu-2025-dsaf-double-spiro|DSAF]] 使用FIrpic磷光敏化，[[wang-2025-picz-tfb-tpt|pICz系列]] 使用m4TCzPhBN；[[fu-2025-diqao-triplet-intermediate|DIQAO]] 的anti与syn分支又使用不同敏化剂和主体。不同分支的峰值、指定亮度效率及寿命不互填。[[wang-2026-ddobdikta|DDOBDiKTa]] 的直接器件及其温变证据按原文实际架构读。

## 吸收谱接近时，能否用一个构象代替整个分布？

[[dba-bticz-nudabna-coupling|DBA-BTICz 与 ν-DABNA]] 的计算显示，辅助掺杂体两个构象的发射性质和跃迁偶极方向存在差异。计算振动谱还有偏宽倾向。可先固定分子间距分别计算两种构象，再改变谱宽，区分几何取向和重叠积分的贡献。构象与计算谱宽讨论[^6]。

## 跨文献研究问题

以下专题包含待验证的研究假设，不能视为本文已经证明的结论：

- [[nudabna-sensitizer-brightness|固定 ν-DABNA，敏化收益会随亮度改变吗？]]

## 交换转移究竟发生在哪两个分子之间

[[dexter-transfer-destination|Dexter 转移与三重态去向专题]]将主体供能和终端损失拆成两个变量，列出四组配对实验。

::: wiki-sources
[^1]: [Fatahi 等，电子页4–5，吸收归属、激发序列及物理混合物对照](../raw/imports/papers/fatahi-2026-spac-dbn-fret.pdf#page=5)。
[^2]: [同文电子页7，Table 2 与三元膜转移](../raw/imports/papers/fatahi-2026-spac-dbn-fret.pdf#page=7)。
[^3]: [同文电子页10，Figure 8 的作者级联模型](../raw/imports/papers/fatahi-2026-spac-dbn-fret.pdf#page=10)。
[^4]: [同文电子页8–9，Table 3 与两套器件叠层](../raw/imports/papers/fatahi-2026-spac-dbn-fret.pdf#page=8) · [Wang 等，电子页6–8，SNBO／DNBO直接与敏化器件](../raw/imports/papers/wang-2026-snbo-dnbo.pdf#page=7) · [Tian 等，电子页6–7，单／双主体](../raw/imports/papers/tian-2026-bn-os-ss-so.pdf#page=7)。
[^5]: [Song 等，电子页8–10，TTU拟合、TTU主表与另一套TADF器件](../raw/imports/papers/song-2026-anthracene-tsct.pdf#page=9)。
[^6]: DBA-BTICz 向 ν-DABNA 传能的构象依赖，[构象与计算谱宽讨论](../raw/imports/papers/dba-bticz-nudabna-coupling.pdf#page=12)，电子页 12。
:::
