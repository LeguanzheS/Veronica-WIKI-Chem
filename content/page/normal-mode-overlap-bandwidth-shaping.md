---
page_id: normal-mode-overlap-bandwidth-shaping.md
title: 正常模轨道空间解耦、Herzberg–Teller 项与跨色区谱宽标度
aliases:
  - 多重共振振动分辨谱与振电耦合衰减理论
  - 正常模重组能、HT 耦合与跨波段 FWHM 标准
keywords:
  - 正常模
  - Huang–Rhys
  - Herzberg–Teller
  - MOMAP
  - TVCF
  - 谱宽标准
---

# 正常模轨道空间解耦、Herzberg–Teller 项与跨色区谱宽标度

## 简介

::: wiki-intro
多重共振分子之所以能压制振动伴带，不仅因为核心刚性，还取决于振动正常模的位移矢量是否与分布于中心核的前线轨道发生空间解耦。在定量模拟发射谱形与辐射／非辐射跃迁速率时，Franck–Condon（FC）近似与 Herzberg–Teller（HT）振电展开在不同跃迁通道中的权重截然不同。[^1][^2][^3][^4]
:::

::: wiki-infobox
- 理论工具：振动分辨光谱（MOMAP）、热振动关联函数（TVCF）、FC + HT 展开、交叉点（MECP）与重组能分解
- 方法学边界：荧光速率对 HT 项不敏感而 ISC／RISC 强依赖 HT 项；逐模式内转换不可简单线性相加；跨色区须核对能量宽度
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [DABNA-1（振动分辨模型）](/molecules/WIKI-B5F9F633E3C296FD1D87) |
| 分子与性质 | [ν-DABNA（振动分辨模型）](/molecules/WIKI-53D6E80222ACBD9AE04F) |
| 分子与性质 | [Anthracene-M3 模型](/molecules/WIKI-75509C9BFAD784B34680) |
| 分子与性质 | [pCNQ-TPA 模型](/molecules/WIKI-00CCCEB0C4F55C6F92ED) |
| 分子与性质 | [2,3-TXP-PhCz](/molecules/WIKI-61C9F620D7FE03045396) |
| 分子与性质 | [2,6-TXP-PhCz](/molecules/WIKI-E2BB9DDB2E38F60C7EAB) |
| 分子与性质 | [2,7-TXP-PhCz](/molecules/WIKI-C20492152839BDF0C764) |

## 正常模与前线轨道的空间解耦及图表异文核对

[[zhang-2023-mr-vibronic-modes|Heming Zhang 等利用 Gaussian 16 与 MOMAP 模拟蒽、DABNA-1、DABNA-Cz 与 ν-DABNA 的振动分辨电子谱]]，计算 FWHM 依次为 60.5、28.9、23.5 与 15.3 nm（后三者引用实验参照为 30、26、18 nm）：蒽的高频骨架伸缩（1,427–1,594 cm⁻¹）与前线轨道同步遍布全分子，而在多重共振与外围修饰蒽模型 Anthracene-M3（模拟 FWHM 降至 30.9 nm）中，部分振型被推向外围基团从而削弱了 1,400–1,700 cm⁻¹ 区的有效重组能；对红光给受体分子 pCNQ-TPA 的咔唑化改造虽将单分子模拟 FWHM 从 86.2 nm 压至 48.6 nm，但模拟峰位也同步由长波大幅蓝移至 597.4 nm（且回查原文时注意 Fig. 2e／3 的模式波数标注及 Fig. 6 红蓝图例与正文存在排印异文，应以 Fig. 5 结构归属为准）。[[xiao-2025-bandwidth-shaping|Xiao 等的谱宽成形综述]]进一步系统梳理了短程电荷转移主导地位与高频振动伴带抑制准则，并指出以波长（nm）计的 FWHM 在蓝、绿、红跨色比较时会产生天然尺度畸变，应配合能量半宽或相对半宽阅读。[^1][^5][^6][^2]

| 研究工作与模型对象 | 速率或谱形理论层级 | 关键定量结果或理论判据 | 阅读与复用注意 | 来源 |
|---|---|---|---|---|
| Zhang 等（DABNA 系、蒽-M3、pCNQ-TPA） | FC + HT 振动分辨发射谱（MOMAP） | 模拟 FWHM：蒽 60.5 → M3 30.9 nm；ν-DABNA 15.3 nm | 保留 Fig. 2/3/6 图注与正文的模式编号排印异文记录 | [^1][^5][^6] |
| Xiao 等（谱宽机理与比较标准综述） | 短程 CT 纯度 + 振动伴带抑制 | 论证 nm 半峰宽跨色失真及相对半宽／能量宽度方案 | 与指定通带光子产出指标回答不同层面的问题 | [^2] |
| do Casal 等（DOBOA、DiKTa、OQAO） | 四种绝热能隙 + FC/HT 衰减速率 | 荧光速率对谐振坐标不敏感；HT 项对 ISC／RISC 至关重要 | ChemRxiv 版与馆藏 0247 手稿属同一研究 | [^3] |
| Sanyam & Mondal（2,3／2,6／2,7-TXP-PhCz） | PBE0 绝热／垂直态能、MECP 与振动修正 SOC | 高低频重组能比 φ = 0.0158／0.0042／0.0057；RISC 势垒 0.26–0.41 eV | 逐模式内转换贡献不可直接相加为总内转换速率 | [^4][^7] |
| Yang 等（CzBO/S/Se 等 TVCF 预印本） | 热振动关联函数（TVCF）重原子与平面性 | 5 个已报参照 + 4 个新候选；权衡平面低重组能与能隙拉大 | 新候选带宽与速率为纯计算预测 | [^8] |

## 荧光与系间窜越对 Herzberg–Teller 项的敏感度分化

在跃迁速率计算中，[[do-casal-2024-mrtadf-decay-preprint|do Casal 等对 DOBOA、DiKTa 与 OQAO 的系统评估]]证明：S₁→S₀ 辐射荧光速率对谐振近似及坐标选择相对稳健，但正向 ISC 与反向 RISC 因直接自旋轨道耦合微弱，强烈依赖 Herzberg–Teller 振电耦合项。[[sanyam-2025-txp-vibrations|Sanyam 与 Mondal 对三种柔性异构体 TXP-PhCz 的交叉点与振动修正 SOC 分析]]同样纳入温度依赖的 FC + HT 贡献，并明确警示各正常模对内转换的分贡献存在干涉与耦合，不能简单算术相加当作总内转换速率；[[yang-preprint-heavy-atom-tvcf|Yang 等对硫硒取代体系的 TVCF 预印本]]则定量展示了骨架平面化压低重组能与扩大 ΔE_ST 之间的内在折衷。[^3][^4][^7][^8]

::: wiki-related
- [[zhang-2023-mr-vibronic-modes|末态正常模与前线轨道空间重叠对窄带发光的影响]]
- [[xiao-2025-bandwidth-shaping|MR 发射体谱宽的振动、态性质与比较标准]]
- [[do-casal-2024-mrtadf-decay-preprint|DOBOA、DiKTa 与 OQAO 的衰减速率计算]]
- [[sanyam-2025-txp-vibrations|TXP-PhCz 柔性 D–A–D 分子的振动与激子动力学]]
- [[yang-preprint-heavy-atom-tvcf|硫硒取代、骨架平面性与 MR 发光的计算对照]]
- [[gierschner-2026-color-purity|窄带发光色纯度与有效带宽度量综述]]
:::

::: wiki-sources
[^1]: 末态正常模与前线轨道空间重叠对窄带发光的影响，[电子页 2，Fig. 1–2：蒽与三种 MR 模型模拟谱宽及代表模式](../raw/imports/papers/zhang-2023-mr-vibronic-modes.pdf#page=2)。
[^2]: MR 发射体谱宽的振动、态性质与比较标准，[电子页 13，§III Conclusion：短程 CT、伴带抑制与跨色谱宽标度](../raw/imports/papers/xiao-2025-bandwidth-shaping.pdf#page=13)。
[^3]: DOBOA、DiKTa 与 OQAO 的衰减速率计算，[电子页 17，Conclusions：荧光与 ISC／RISC 对 Herzberg–Teller 项的不同敏感性](../raw/imports/papers/do-casal-2024-mrtadf-decay-preprint.pdf#page=17)。
[^4]: TXP-PhCz 柔性 D–A–D 分子的振动与激子动力学，[电子页 8，Table 2 与 Eq. 7：高低频重组能比及逐模式内转换不可加和说明](../raw/imports/papers/sanyam-2025-txp-vibrations.pdf#page=8)。
[^5]: 末态正常模与前线轨道空间重叠对窄带发光的影响，[电子页 5，Anthracene-M3 模拟与 pCNQ-TPA 改造结构](../raw/imports/papers/zhang-2023-mr-vibronic-modes.pdf#page=5)。
[^6]: 末态正常模与前线轨道空间重叠对窄带发光的影响，[电子页 6，Fig. 6 图例配色异文与改造体 597.4 nm／48.6 nm 模拟结果](../raw/imports/papers/zhang-2023-mr-vibronic-modes.pdf#page=6)。
[^7]: TXP-PhCz 柔性 D–A–D 分子的振动与激子动力学，[电子页 5，CI／MECP 交叉点与 ISC／RISC 势垒](../raw/imports/papers/sanyam-2025-txp-vibrations.pdf#page=5) · [电子页 9，振动修正 SOC](../raw/imports/papers/sanyam-2025-txp-vibrations.pdf#page=9)。
[^8]: 硫硒取代、骨架平面性与 MR 发光的计算对照，[电子页 1，摘要：五种已报参照与四种候选的 TVCF 计算](../raw/imports/papers/yang-preprint-heavy-atom-tvcf.pdf#page=1)。
:::
