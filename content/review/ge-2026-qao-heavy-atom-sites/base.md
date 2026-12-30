---
page_id: ge-2026-qao-heavy-atom-sites.md
title: QAO 重原子位点对自旋–轨道耦合和色纯度的计算影响
description: 用九个计算模型区分湾位嵌入、螺环离核和 C1 近程非共价接触，并定位正式图1更正。
aliases:
- Shi-Jie Ge
- QAO heavy atom
- OQ
- SQ
- SeQ
- SOQ
- SSQ
- SSeQ
- FOQ
- FSQ
- FSeQ
keywords:
- MR-TADF
- QAO
- 硒
- 自旋轨道耦合
- 重组能
- SOC
- 计算
- 更正
kind: entry
legacy_kind: paper
---

# QAO 重原子位点对自旋–轨道耦合和色纯度的计算影响


Ge、Wu 与 Jiang 用九个 QAO 衍生结构比较 O、S、Se 与发光核的相对位置。当 Se 直接嵌入湾位（SeQ），原表 SOC 指标为 78.45 cm⁻¹，模拟谱半峰全宽为 62 nm。放在离开发光核的螺环片段（SSeQ）时，指标降至 0.13 cm⁻¹，模拟谱宽为 19 nm。把 Se 移到螺环 C1 位以产生空间近邻作用（FSeQ），指标升到 3.24 cm⁻¹，同时保有较均匀的 SRCT 分布。这些值来自理论模型。[^table][^prox][^igmh]

## 图 1 的正式更正

本地原 PDF 保留刊载时的图 1。[[ge-2026-heavy-atom-correction|期刊正式更正图]]指出图中的历史 RISC 范围为 10⁴–10⁶ s⁻¹，并将 BNSeSe 的溶液发光半峰全宽改为 38 nm。更正与原文是同一项研究的两个文件。图 1 的旧值和更正后的历史引用均未重复列作本词条观测。BNSeSe 已入库器件的 48 nm 则为独立器件条件下的 EL 半峰全宽。[^fig1]

## 九个模型的计算结果

方法节在环己烷 PCM（ε=2.02）中优化并计算激发态，采用调优的屏蔽长程校正泛函与 LC-BLYP/def2-SVP。Se 使用全电子基组。用 NTO、转移密度矩阵、振动分辨光谱和 sobEDA 检查态的局域程度及轨道相互作用。Table 1 的 S₁ 能量对应 SI 的绝热表，SI 垂直激发另列。[^methods][^table][^geo]

Table 1 的SOC表头带有 ⟨S₁|ĤSO|T₁⟩² 的平方符号，却标注 cm⁻¹；同页正文按SOC矩阵元讨论相同数值。这里以“原表SOC指标”保存原值和所印单位，明确保留符号与量纲的不一致，不自行取平方或平方根。[^table]

| 位置 | 模型 | Table 1 的 S₁（eV） | f | 电子–空穴质心距（Å） | 重组能 λ_S′＋λ_S（eV） | 表列 S₁–T₁ SOC（cm⁻¹） |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| 湾位嵌入 | OQ | 2.44 | 0.17 | 2.27 | 0.210 | 0.00 |
| 湾位嵌入 | SQ | 2.28 | 0.12 | 2.86 | 0.270 | 0.06 |
| 湾位嵌入 | SeQ | 2.26 | 0.10 | 3.01 | 0.320 | 78.45 |
| 螺环离核 | SOQ | 2.81 | 0.15 | 1.87 | 0.150 | 0.00 |
| 螺环离核 | SSQ | 2.85 | 0.15 | 1.85 | 0.150 | 0.01 |
| 螺环离核 | SSeQ | 2.86 | 0.15 | 1.84 | 0.150 | 0.13 |
| C1 空间近邻 | FOQ | 2.75 | 0.13 | 2.00 | 0.169 | 0.17 |
| C1 空间近邻 | FSQ | 2.79 | 0.14 | 1.92 | 0.159 | 0.41 |
| C1 空间近邻 | FSeQ | 2.81 | 0.14 | 1.88 | 0.153 | 3.24 |

SeQ、SSeQ、FSeQ 的 S₀ 到 S₁ 优化构型 RMSD 分别是 0.24、0.01、0.027 Å。Fig. S30 的轨道相互作用能分别为 −603.7、−1.5、−23.4 kcal/mol。IGMH 图中 SeQ 为成键作用，SSeQ 与共轭核相互作用弱，FSeQ 为近程非共价相互作用。Fig. S29 按模拟发射给出 SSeQ／FSeQ 的 CIE y 约 0.047。色度源自模拟，没有报自制 OLED 的 EL、EQE 或寿命。[^prox][^igmh][^geo][^sim]

Fig. 4b 标注的 SeQ 模拟峰／宽为 549／62 nm，SSeQ 为 441／19 nm。它们与绝热能量对应波长属于不同计算输出，后者在 SI 分别为 548.47 和 434.21 nm。FSeQ 在 SI Table S9 的 439.11 nm 同为能量换算值，Fig. S28 模拟谱没有精确标明发光峰和半峰全宽。[^table][^states][^sim]

## 原文与补充资料的细节差异

FSeQ 的主文 Table 1 将主跃迁写为 HOMO→LUMO（0.975），SI 的 Table S9 将同一权重记作 H1→L。两份出处照录记法差别。SI Table S8 的 FOQ 三行数值与 Table S2 的 OQ 逐字相同，未把这组 FOQ 数值当作已独立核实的垂直结果。Fig. S17–18 的图注写 SOQ／SSQ／SSeQ，图例却写 FOQ／FSQ／FSeQ，两个图的曲线不用于定量归属。Table S10 所印 ω 值缺少小数点，未从数字串推定小数位置。[^table][^states][^omega]

## 与原始合成研究的关系

[[yuan-2019-qao|QAO 母核的原始研究]]和[[yu-2023-spiro-qao|SOQ、SSQ、SSeQ 螺锁研究]]是文中明示的先例。本文的计算用于检验不同位置为何改变 SOC 和谱宽，薄膜和器件的实验数据见各自原始来源。[^table][^refs]

## 来源信息

Shi-Jie Ge、Jian-Rong Wu、Zuo-Quan Jiang，*Chemical Science* 17（2026），8493–8503。[期刊正式版](https://doi.org/10.1039/d6sc00582a)。本地 11 页为期刊排版版，未印期卷页码。附录为 PMC 开放存档随刊的原始 PDF，电子页 S1–S16。[^geo]

[^fig1]: [原 PDF 电子页 2，受更正的原图](/moegirl-demo/raw-assets/papers/ge-2026-qao-heavy-atom-sites.pdf#page=2)。
[^methods]: [电子页 3，方法与湾位模型](/moegirl-demo/raw-assets/papers/ge-2026-qao-heavy-atom-sites.pdf#page=3)。
[^table]: [电子页 6，Table 1 与 Fig. 4 的模拟谱宽](/moegirl-demo/raw-assets/papers/ge-2026-qao-heavy-atom-sites.pdf#page=6)。
[^prox]: [电子页 7，FSeQ 光谱与 SOC 讨论](/moegirl-demo/raw-assets/papers/ge-2026-qao-heavy-atom-sites.pdf#page=7)。
[^igmh]: [电子页 8，Fig. 6 IGMH](/moegirl-demo/raw-assets/papers/ge-2026-qao-heavy-atom-sites.pdf#page=8)。
[^geo]: [SI e3，Table S1](/moegirl-demo/raw-assets/papers/ge-2026-qao-heavy-atom-sites-si.pdf#page=3)、[e9，Table S4](/moegirl-demo/raw-assets/papers/ge-2026-qao-heavy-atom-sites-si.pdf#page=9)、[e13，Table S7](/moegirl-demo/raw-assets/papers/ge-2026-qao-heavy-atom-sites-si.pdf#page=13)。
[^states]: [SI e4，Table S2–3](/moegirl-demo/raw-assets/papers/ge-2026-qao-heavy-atom-sites-si.pdf#page=4)、[e10，Table S6 续和 Fig. S17–18](/moegirl-demo/raw-assets/papers/ge-2026-qao-heavy-atom-sites-si.pdf#page=10)、[e13，Table S8](/moegirl-demo/raw-assets/papers/ge-2026-qao-heavy-atom-sites-si.pdf#page=13)、[e14，Table S9](/moegirl-demo/raw-assets/papers/ge-2026-qao-heavy-atom-sites-si.pdf#page=14)。
[^sim]: [SI e15，Figures S28–S30](/moegirl-demo/raw-assets/papers/ge-2026-qao-heavy-atom-sites-si.pdf#page=15)。
[^omega]: [SI e16，Table S10](/moegirl-demo/raw-assets/papers/ge-2026-qao-heavy-atom-sites-si.pdf#page=16)。
[^refs]: [电子页 10，文献 38](/moegirl-demo/raw-assets/papers/ge-2026-qao-heavy-atom-sites.pdf#page=10)、[电子页 11，文献 55](/moegirl-demo/raw-assets/papers/ge-2026-qao-heavy-atom-sites.pdf#page=11)。
