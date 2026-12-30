---
page_id: chromophore-dimerization.md
title: 多重共振发色核的二聚连接
aliases:
  - 单键二聚与稠合二聚多共振设计
  - 中心对称与位点异构 MR 二聚体
keywords:
  - 共价二聚
  - 取代位置
  - 取向
  - 分步硼化
  - RISC
---

# 多重共振发色核的二聚连接

## 简介

::: wiki-intro
将两个多重共振发色单元连接成二聚体，可按成键拓扑分为外围单键连接、桥环中心对称连接与核心芳环交叉稠合三类。不同连接方式对跃迁偶极水平取向、自旋翻转速率与发光波长的作用方向并不相同。[^1][^2][^3]
:::

::: wiki-infobox
- 三类连接：单键对／间位二聚（DABNA-dimer、p/m-CzB）、桥环中心对称二聚（2p/2mBZT-2BNO）、核心交叉稠合（L-DABNA-1）
- 对照原则：必须使用同一论文同层序下的单体母核基准，不可跨论文借用早期单体峰值
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [p-CzB](/molecules/LIB-62B71EC0E6D3F5E4) |
| 分子与性质 | [m-CzB](/molecules/LIB-59ACD0F85DF04554) |
| 分子与性质 | [Me-DABNA](/molecules/LIB-1616ABB9E6E727F2) |
| 分子与性质 | [L-DABNA-1](/molecules/LIB-1AAD95BA33EE5B7B) |

## 外围连接二聚：偶极取向增益与对／间位动力学差异

[[mamada-dabna-dimer|Mamada 等的 DABNA-dimer 研究]]在同一器件层结构中与单体 DABNA-1 直接配对：两者 J–V 特性相近、EL 带宽同为 26–27 nm，二聚体因分子长径比增大提升水平跃迁偶极取向，使 EQE 由同栈单体的 21.0% 升至 26.7%（此处不能拿 2016 年不同层序的 DABNA-1 数据替代同栈参照）。进一步改变两核之间的连接位点还会显著影响自旋翻转：[[yang-2023-p-m-czb|Yang 等固定 mCBP-CN／1 wt% 对照 p-CzB 与 m-CzB]]，尽管两者 EL 峰位与线宽几乎一致（511／41 vs 515／39 nm），间位 m-CzB 的薄膜 k_RISC（2.3 × 10⁵ s⁻¹）却是对位 p-CzB（4.6 × 10⁴ s⁻¹）的 5 倍，1,000 cd/m² EQE 从 9.3% 升至 15.0%，初始 100 cd/m² 的 LT50 从 6.4 h 增至 25.5 h。[^1][^2][^4]

| 二聚体系与连接方式 | 薄膜／溶液光谱或速率特征 | 器件配方与性能对比 | 来源 |
|---|---|---|---|
| DABNA-1 → DABNA-dimer（外围单键） | 分子长径比提升水平偶极取向 | 同栈 EQE 21.0% → 26.7%，EL FWHM 27 → 26 nm | [^1] |
| p-CzB vs m-CzB（对位 vs 间位单键） | 1 wt% mCBP-CN k_RISC: 4.6×10⁴ vs 2.3×10⁵ s⁻¹ | 1,000 cd/m² EQE 9.3% vs 15.0%；LT50 6.4 vs 25.5 h | [^2][^4] |
| 2pBZT-2BNO vs 2mBZT-2BNO（中心对称桥连） | 稀甲苯 PL 496／17 vs 511／18 nm | 3 wt% PhCzBCz 直接 EL 504／23 vs 524／25 nm | [^5][^6] |
| Me-DABNA → L-DABNA-1（核心交叉稠合） | 甲苯 PL 474／34 → 534／33 nm；ΔE_ST 180 → 88 meV | 1 wt% SF3-TRZ 直接 EL 544／41 nm，EQE 40.9%／36.3% | [^3][^7] |

## 中心对称桥连与核心交叉稠合的波长移动

当两个发色核共享共轭桥或核心苯环时，波长移动幅度明显大于外围单键二聚：[[zheng-2026-centrosymmetric-bno|Zheng 等的中心对称 2pBZT-2BNO 与 2mBZT-2BNO]] 仅改桥连相对位置就使直接器件 EL 由 504 nm（敏化组 CIE y = 0.55）移至 524 nm（敏化组 CIE y = 0.71），且两者稀甲苯半峰宽均维持 17–18 nm；[[xiong-2025-l-dabna|Xiong 等通过分步硼化交叉稠合两个 DABNA 子结构得到 L-DABNA-1]]，更将稀甲苯发射相对单核 Me-DABNA 红移 60 nm 至 534 nm，同时把低温 ΔE_ST 从 180 meV 压低到 88 meV，在无敏化 SF3-TRZ／1 wt% 器件中实现 36.3% 的 1,000 cd/m² EQE。此外，二聚策略同样可被用于[[liu-2025-dbncz-spin-flip-photopolymer|促进系间窜越以驱动可见光聚合（如 DBNCz）]]，并非所有二聚体都指向提高荧光产率。[^5][^6][^3][^7]

::: wiki-related
- [[mamada-dabna-dimer|DABNA 二聚化后的取向与器件效率]]
- [[yang-2023-p-m-czb|p-CzB／m-CzB 的连接位置与绿光二聚体]]
- [[zheng-2026-centrosymmetric-bno|中心对称 BNO 二聚体的绿光与敏化对照]]
- [[xiong-2025-l-dabna|L‑DABNA‑1 的交叉稠合与黄绿光器件]]
- [[horizontal-dipole|发光跃迁偶极取向]]
:::

::: wiki-sources
[^1]: DABNA 二聚化后的取向与器件效率，[电子页 4，同层序 DABNA-1 与二聚体的取向及 EQE 比较](../raw/imports/papers/mamada-dabna-dimer.pdf#page=4)。
[^2]: p-CzB／m-CzB 的连接位置与绿光二聚体，[电子页 4，Table 1 1 wt% mCBP-CN 薄膜光谱与 RISC 速率](../raw/imports/papers/yang-2023-p-m-czb.pdf#page=4)。
[^3]: L‑DABNA‑1 的交叉稠合与黄绿光器件，[电子页 4，Table 1 Me-DABNA 与 L-DABNA-1 光谱及能隙对照](../raw/imports/papers/xiong-2025-l-dabna.pdf#page=4)。
[^4]: p-CzB／m-CzB 的连接位置与绿光二聚体，[电子页 6，Table 2 直接器件效率与初始 100 cd/m² LT50](../raw/imports/papers/yang-2023-p-m-czb.pdf#page=6)。
[^5]: 中心对称 BNO 二聚体的绿光与敏化对照，[电子页 4，Table 1 稀甲苯与薄膜光物理](../raw/imports/papers/zheng-2026-centrosymmetric-bno.pdf#page=4)。
[^6]: 中心对称 BNO 二聚体的绿光与敏化对照，[电子页 9，Table 2 直接与敏化器件效率及色坐标](../raw/imports/papers/zheng-2026-centrosymmetric-bno.pdf#page=9)。
[^7]: L‑DABNA‑1 的交叉稠合与黄绿光器件，[电子页 5，Fig. 5 SF3-TRZ 直接器件与敏化寿命估算](../raw/imports/papers/xiong-2025-l-dabna.pdf#page=5)。
:::
