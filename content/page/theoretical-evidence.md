---
page_id: theoretical-evidence.md
title: 计算能隙、发射和跃迁速率
aliases:
  - 理论数据
  - 理论光物理
  - 计算 RISC
  - 计算能隙
keywords:
  - hh-TDA
  - ΔEST
  - ISC
  - RISC
  - SOC
  - 光谱计算
---

# 计算能隙、发射和跃迁速率

## 简介

::: wiki-intro
[[woon-2022-hhtda|hh-TDA]] 的能隙对照保留泛函与聚集模型。[[cai-2024-mr-ml|DABNA-1 附近的筛选]] 和 [[yin-2026-bnsse-heteroatom|BNSSe 杂原子位置计算]] 的候选编号各按作者原文登记。
:::

::: wiki-infobox
- 研究对象：理论计算
- 对照内容：能隙、发射与跃迁速率
:::

[[xiong-2024-obnpo|o-BNPO]] 的计算速率按 T₁→S₁、T₂→S₁ 分列。实验薄膜的瞬态与有效速率可在 [[spectral-evidence|光物理数据]] 和 [[risc-evidence|薄膜 RISC 专题]] 查找。

[[cui-2025-dabna-czbn-p-as|DABNA／CzBN 的氮位 P、As 替换]] 记录计算能隙、SOC 与加权 RISC。[[sanyam-2025-txp-vibrations|TXP-PhCz 振动计算]] 另列 AD／FC 态能、交叉点势垒及振动重组能比。两篇的比较模型与方法在各自论文页定位。

[[gierschner-2026-color-purity|色纯度与谱尾]] 的 Figure 2／3 是模型谱：相同能量宽度在不同发射波长下对应不同 nm 宽度；振动边带又使 FWHM 与 γE 分离。记录中的高斯和卷积参数用于说明指标，不作为实测分子性能。

[[lee-2026-dbn-chalcogen-bridges|DBN 桥连研究]] 提供振动模拟、Huang–Rhys 因子、重组能和分通道 SOC。[[hou-2025-tdabna-substituents|t-DABNA 对位取代]] 的计算能隙在正文与 Figure 3 的分子归属不一致，两套原标注分别保留，勿据此给实验速率做单一排序。

[[liu-2026-cbd-dabna|CBD-DABNA 四元环]] 分列 DFT／TD-DFT 与 Franck–Condon 模拟，计算谱不与甲苯实测谱合并。[[hua-2026-dcz-dan-mr|中心对称四硼]] 和 [[lee-2026-bn-gyr-one-pot|一锅三色]] 提供不同骨架的重组能与 Huang–Rhys 因子。[[shizu-2022-dabna-risc-preprint|DABNA-1 预印本]] 的重复结果仍由发表版数据入口提供。

[[wang-2025-rbnn-helicity-preprint|RBNN 红光螺烯计算]] 的八模型发射、|g_PL|、重组能与 SOC 均标为计算；被引母体实验不重复录入。[[chen-2026-mrin-dpcz|DPCz 锁定模型]] 的 Figure 3 能级数值与 ΔEST 标签不一致，保留出处。[[zheng-2026-carbonyl-v-dabna|羰基锁定]] 的 SCS-CC2 激发态与实验能隙分列。

[[tian-2026-bn-os-ss-so|硫原子位点]] 分别记录计算SOC和实验膜能级；[[song-2026-anthracene-tsct|蒽桥U形系列]] 的振动、重组能和高位三重态间隔也保留模型。[[wang-2026-snbo-dnbo|SNBO／DNBO]] 的SCS-ADC(2)能隙与低温实验值分列。

{{records:computed}}

## 本批文献关联

[[li-2024-cp-mr-tadf-thesis|圆偏振MR学位论文]] 表5.2的104条几何记录与对应期刊Table 1相同，在此保留一套共同计算结果。图5.14的9条报告异值转入 [[publication-variants|报告对照表]]；期刊未列的通道保留缺项。

## QAO位点计算与实验异构对照

[[ge-2026-qao-heavy-atom-sites|QAO九模型]] 的绝热与垂直激发、重组能、轨道作用及模拟谱宽按原文与16页SI分别保存，图1旧引用经 [[ge-2026-heavy-atom-correction|正式更正]] 阅读。[[liu-2026-teczbn-sulfur-isomers|TECzBN]] 的SCS-CC2能级和SOC按态对分列，不能与光谱估计能隙合并为同一测量。

## 振动模型与超快实验的互证

[[jiang-2026-2tcpd-conformation|2tCPD构象研究]] 将实验相干波包与计算振型对应；[[ge-2026-qao-heavy-atom-sites|QAO位点模型]] 用振动分辨计算分析谱形，两者结构和溶剂条件独立。2tCPD的顺序全局拟合、阻尼振动拟合与独立条纹相机时间常数按方法分列，不将不同拟合的相近时间合并。

## CIF原件与计算态能的各自用途

[[wang-2026-4tczbncn|4TCzBNCN]] 的主文／SI态能、能隙及符号异文保留原值；单晶空间群核对则另指向原始CIF的数据块与字段，CIF不采用PDF页码。[[jin-2024-nbo-saf|NBO–SAF]] 的计算SOC原表未给单位，保留未注明信息，不自行套用其他论文的单位。

## 振动频率、模式编号和连接异构

[[zhang-2023-mr-vibronic-modes|Zhang等振动研究]] 将模拟谱形与正常模和轨道分布比较；ν-DABNA、DABNA-Cz的模式编号及图文频率异文保留原定位，既有实验值不重复入库。[[cai-2026-mr-isomer-connectivity|Cai等连接位点研究]] 的计算态和实验能隙分组，LUMO原印正号与公式／图示负号分别存证。

## 计算方法的排名是否能跨任务复用

[[range-separation-benchmark|26 种给受体发射体的基准测试]] 发现调参对部分吸收与发射能有帮助，其他指标的改善并不一致。对 [[zhou-dqao-screen|DQAO 取代筛选]] 这类用重组能近似线宽的任务，应另用同骨架的实测半峰宽核验排序，不能直接沿用给受体能量预测的排名。原基准测试结论[^1] · DQAO 的近似定义[^2]。

## 对应文献与数据位置

- Woon 等，hh-TDA 误差与能隙[^3] · OQAO 的单体及聚集模型[^4]
- Cai 等，DABNA-1 与五个候选[^5] · Yin 等，室温计算通道及实验表注[^6]
- Xiong 等，o-BNPO 与 BNPO 的分通道估算[^7] · Keruckiene 等，DG7 的自旋轨道耦合[^8]

::: wiki-sources
[^1]: 预测 TADF 性质时，何时值得调节长程校正参数，[原基准测试结论](../raw/imports/papers/range-separation-benchmark.pdf#page=11)，电子页 11。
[^2]: DQAO 的 74 个结构候选怎样筛选，[DQAO 的近似定义](../raw/imports/papers/zhou-dqao-screen.pdf#page=1)，电子页 1。
[^3]: hh-TDA 的能隙基准与 OQAO 聚集体计算，[Woon 等，hh-TDA 误差与能隙](../raw/imports/papers/woon-2022-hhtda.pdf#page=7)，电子页 7。
[^4]: hh-TDA 的能隙基准与 OQAO 聚集体计算，[OQAO 的单体及聚集模型](../raw/imports/papers/woon-2022-hhtda.pdf#page=11)，电子页 11。
[^5]: 以 DABNA-1 为起点的机器学习筛选与速率预测，[Cai 等，DABNA-1 与五个候选](../raw/imports/papers/cai-2024-mr-ml.pdf#page=7)，电子页 7。
[^6]: BNSSe 骨架的杂原子位置与蓝红发光计算，[Yin 等，室温计算通道及实验表注](../raw/imports/papers/yin-2026-bnsse-heteroatom.pdf#page=13)，电子页 13。
[^7]: o-BNPO 与 BNPO 的空间扰动和 RISC 路径，[Xiong 等，o-BNPO 与 BNPO 的分通道估算](../raw/imports/papers/xiong-2024-obnpo.pdf#page=6)，电子页 6。
[^8]: DG7 的三重态间隔、薄膜 TADF 和器件效率，[Keruckiene 等，DG7 的自旋轨道耦合](../raw/imports/papers/keruckiene-2024-dg7.pdf#page=6)，电子页 6。
:::
