---
page_id: deep-red-nir-planarization-microcavity.md
title: 从 615 nm 纯红推向 800 nm 以上近红外，窄谱宽和高效率靠的是分子平面化还是顶发射微腔与掺量？
aliases:
  - 纯红至 800 nm+ 近红外发光体的平面化、微腔压窄与介质波段配对
keywords:
  - 深红光
  - 近红外 OLED
  - 顶发射微腔
  - PF-BNO
  - 3DBFBNO
  - CzIDBNO
  - TCN-TPA
---

# 从 615 nm 纯红推向 800 nm 以上近红外，窄谱宽和高效率靠的是分子平面化还是顶发射微腔与掺量？

## 简介

::: wiki-intro
将有机延迟发光从 615–686 nm 纯红／深红延伸至 700–841 nm 近红外区，不仅面临能隙定律导致的非辐射衰减激增，还常在跨文献比较中混入三种非分子本征变量：顶发射光学微腔把 44 nm 谱宽直接削半至 23 nm、衰减模型将实测 T98 外推数倍成 T90，以及更换极性主体导致近红外峰蓝移出界。[^1][^2][^3][^4][^5]
:::

::: wiki-infobox
- 波段覆盖：纯红 615–621 nm（RBN-ICz、3DBFBNO、PF-BNO）、深红 643–686 nm（CzIDBNO、R-BN／R-TBN）、近红外 710–841 nm（TPA-DCPP、TCN-TPA）
- 核查红线：同分子常规底发射 44 nm 对顶发射 23 nm 严禁混入分子结构收益；实测 T98（297 h）与模型外推 T90（1,792 h）分列；800 nm+ 效率按单台峰位严格配对
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [PF-BNO](/molecules/LIB-17999B2F5277CFDF) |
| 分子与性质 | [SF-BNO](/molecules/LIB-330BFD651D941B2D) |
| 分子与性质 | [3DBFBNO](/molecules/LIB-9A985B57020031C2) |
| 分子与性质 | [2DBFBNO](/molecules/LIB-27599369C1E96A47) |
| 分子与性质 | [4BPBNO](/molecules/LIB-BFC1C241514018B1) |

## 615–686 nm 纯红／深红区的本征谱宽、顶发射微腔削半与 T98／T90 口径

在纯红多重共振分子设计中（系统结构路线可参看[[braveenth-2026-red-mr-review|硼基红光七类结构路线综述]]与[[hu-2025-longwave-narrowband-review|长波窄带设计综述]]），[[rbn-icz-2026-planarized-red|给体与 BNCz 核内平面化稠合的 RBN-ICz]] 将发射峰从对照 519 nm 红移近百纳米至 615 nm，器件峰值 EQE 达 34.1%、CIE (0.67, 0.33)。当对比谱宽记录时，[[rajput-2026-pf-bno|Rajput 等对芴 C9 闭环红光终端 PF-BNO 与 SF-BNO 的对照]]给出了最直观的光学架构拆解：在常规底发射敏化器件中，两者均位于 621 nm、半峰宽均为 44 nm；将同一分子 PF-BNO 装入顶发射微腔结构后，半峰宽瞬间由 44 nm 压窄 21 nm 至 23 nm（620 nm），峰值与 5,000 cd/m² EQE 高达 43.80% 和 43.65%（[[tirupati-2026-dbf-red|二苯并呋喃调控的 3DBFBNO]] 同样在常规激基复合辅助磷光敏化架构中获 31.63% 峰值 EQE、5,000 cd/m² 起始 LT90 = 571 h，而 23 nm 窄谱来自独立顶发射微腔器件）。[^6][^2][^3][^7]

推向 643–686 nm 深红区后，[[zhang-2020-rbn-preprint|R-BN 与 R-TBN 预印本]]（CBP∶30 wt% Ir(mphmq)₂tmd∶3 wt% 终端，ChemRxiv 版与馆藏 1313 Research Square 版为同一研究）在 664 nm／48 nm 和 686 nm／49 nm 处分别实现 28.4% 与 28.1% 最大 EQE；[[jing-czidbno-red|Jing 等的 643 nm／47 nm 与 671 nm／49 nm 红光器件]]（能量宽度均为 0.14 eV，峰值／1,000 cd/m² EQE 为 32.5%／23.8% 与 27.2%／21.1%）在初始 1,000 cd/m² 下实测敏化与直接器件的 T98 分别为 297 h 和 142 h，文中另列的 1,792 h 与 858 h 系衰减模型外推的 T90 估计值，入库时只登记实测 T98。[^8][^1]

| 分子与波段区间 | 器件或介质架构 | 发射峰／FWHM（nm） | 峰值／工作点 EQE | 寿命或配对边界 | 来源 |
|---|---|---|---|---|---|
| RBN-ICz（纯红平面化） | 给体–BNCz 稠合红光 OLED | 615／—（CIE 0.67, 0.33） | 34.1%／— | 近共面构型与长程 CT 协同红移 | [^6] |
| PF-BNO（底发射 → 顶发射） | 同分子切换底发射与顶发射微腔 | 621／44 → 620／23 | 顶发射 43.80%／43.65%（5,000 cd/m²） | 21 nm 压窄来自顶发射光学腔，非分子本征谱宽 | [^2] |
| 3DBFBNO（常规敏化 + 独立微腔） | 激基复合辅助磷光敏化 | 独立顶发射微腔 FWHM 23 | 常规敏化 31.63%（5,000 cd/m² 滚降 <1%） | 起始 5,000 cd/m² 实测 LT90 = 571 h | [^3][^7] |
| CzIDBNO 系列（深红两档） | 敏化与直接红光对照 | 643／47；671／49（均 0.14 eV） | 32.5%／23.8%；27.2%／21.1%（1,000 cd/m²） | 1,000 cd/m² 实测 T98 = 297／142 h（1,792／858 h 为模型外推 T90） | [^1] |
| R-BN／R-TBN（深红预印本） | CBP + 30% Ir(mphmq)₂tmd + 3% 终端 | 664／48；686／49 | 28.4%／—；28.1%／— | 两预印本平台同源数据只计一次 | [^8] |
| TPA-DCPP（700 nm+ 近红外综述） | 纯膜非掺杂 → 改换 TPBi 主体 | 纯膜 EL 710（膜 PL 708，PLQY 0.14） | 纯膜 2.1%（TPBi 主体 9.8% 但蓝移出界） | 9.8% 已蓝移脱离近红外区，不可配给 710 nm | [^5] |
| TCN-TPA（800 nm+ 近红外综述） | 掺量调节 EL 756–841 nm | 802／—；841／— | 802 nm 对应 2.4%；841 nm 对应 1.1% | 730 nm／30.5% 属掺杂膜 PL，严禁与 800 nm+ EL 混配 | [^4] |

## 700–840 nm 近红外区的波段准入与单台配对纪律

越过 700 nm 进入近红外（NIR）给受体 TADF 区后，[[nir-tpa-dcpp-medium|TPA-DCPP 的介质演变综述]]与[[nir-tcn-tpa-800|TCN-TPA 超过 800 nm 综述]]指出了高频数据错配陷阱：TPA-DCPP 在稀溶液中仅见瞬时荧光，非掺杂纯膜器件在 710 nm 实现 2.1% EQE；掺入低极性 TPBi 主体后效率虽升至 9.8%，但发射显著蓝移越出近红外定义边界，故不可将 9.8% 登记为 710 nm 性能。同理，TCN-TPA 随掺量变化在 802 nm 获 2.4% EQE、841 nm 获 1.1% EQE，而同段提及的 30.5% 产率测自 730 nm 掺杂膜光致发光，整理 >800 nm 榜单时必须按同台器件逐点锁定波长与 EQE。[^5][^4]

::: wiki-related
- [[zhang-2020-rbn-preprint|R-BN 和 R-TBN 的深红光器件预印本]]
- [[jing-czidbno-red|CzIDBNO 红光器件的实测 T98 与外推 T90]]
- [[tirupati-2026-dbf-red|二苯并呋喃调控红光 3DBFBNO 与器件稳定性]]
- [[rbn-icz-2026-planarized-red|给体平面化 RBN-ICz 的长波发射]]
- [[rajput-2026-pf-bno|芴框架红光终端与顶发射结构的谱宽贡献]]
- [[nir-tcn-tpa-800|TCN-TPA 在 800 nm 以上的发射峰与效率配对]]
- [[nir-tpa-dcpp-medium|TPA-DCPP 的近红外效率如何随介质改变]]
- [[braveenth-2026-red-mr-review|硼基红光 MR-TADF 的七类结构路线综述]]
- [[hu-2025-longwave-narrowband-review|长波多重共振发射体的窄带设计综述]]
:::

::: wiki-sources
[^1]: CzIDBNO 红光器件的实测 T98 与外推 T90，[电子页 6，表 2：643／671 nm 器件效率、实测 T98 与模型外推 T90](../raw/imports/papers/jing-czidbno-red.pdf#page=6)。
[^2]: 芴框架红光终端与顶发射结构的谱宽贡献，[电子页 9，表 2 与图 5：PF-BNO 常规 44 nm 与顶发射 23 nm／43.80% 对照](../raw/imports/papers/rajput-2026-pf-bno.pdf#page=9)。
[^3]: 二苯并呋喃调控红光 3DBFBNO 与器件稳定性，[电子页 8，激基复合辅助磷光敏化效率与 5,000 cd/m² 起始 571 h LT90](../raw/imports/papers/tirupati-2026-dbf-red.pdf#page=8)。
[^4]: TCN-TPA 在 800 nm 以上的发射峰与效率配对，[电子页 6，802 nm（2.4%）、841 nm（1.1%）器件与 730 nm 薄膜 PL 区分](../raw/imports/papers/nir-tcn-tpa-800.pdf#page=6)。
[^5]: TPA-DCPP 的近红外效率如何随介质改变，[电子页 15，稀溶液、纯膜 710 nm 器件与 TPBi 蓝移出界对照](../raw/imports/papers/nir-tpa-dcpp-medium.pdf#page=15)。
[^6]: 给体平面化 RBN-ICz 的长波发射，[电子页 7，Table 2：34.1% 红光器件](../raw/imports/papers/rbn-icz-2026-planarized-red.pdf#page=7) · [电子页 8，Conclusions：519→615 nm 平面化红移](../raw/imports/papers/rbn-icz-2026-planarized-red.pdf#page=8)。
[^7]: 二苯并呋喃调控红光 3DBFBNO 与器件稳定性，[电子页 10，Conclusion：独立顶发射微腔 23 nm 半峰宽](../raw/imports/papers/tirupati-2026-dbf-red.pdf#page=10)。
[^8]: R-BN 和 R-TBN 的深红光器件预印本，[电子页 10，铱敏化配方](../raw/imports/papers/zhang-2020-rbn-preprint.pdf#page=10) · [电子页 11，664／686 nm 器件结果](../raw/imports/papers/zhang-2020-rbn-preprint.pdf#page=11)。
:::
