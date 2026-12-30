---
page_id: lec-solution-ecl-concentration-window.md
title: 发光电化学电池（LEC）与溶液电化学发光（ECL）的效率及浓度窗口
aliases:
  - 电化学掺杂发光电池与溶液电化学发光中的 MR 材料
  - LEC 离子液体浓度折衷与湮灭／共反应剂 ECL
keywords:
  - LEC
  - 发光电化学电池
  - 电化学发光
  - ECL
  - Mes3DiKTa
  - BN-MOPV
---

# 发光电化学电池（LEC）与溶液电化学发光（ECL）的效率及浓度窗口

## 简介

::: wiki-intro
除多层真空蒸镀 OLED 外，多重共振发光体还可通过原位电化学掺杂驱动单层溶液加工发光电化学电池（LEC），或在电解质溶液中经自由基离子电子转移产生电化学发光（ECL）。这两类电化学激发器件在工作介质、离子环境、起始响应时间以及效率定义分母上均与固态二极管截然不同。[^1][^2][^3][^4]
:::

::: wiki-infobox
- 激发与器件形态：聚合物／咔唑混合主体固态 LEC（含离子液体）、溶液相正负离子湮灭 ECL 与共反应剂（TPrA）ECL
- 核查边界：LEC 最窄谱宽浓度未必满足工作稳定性、ECL 效率（相对参照或每电子光子产率）严禁混入固态 OLED EQE
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [DABNA-4TBC](/molecules/LIB-92138C68E39F5AFE) |
| 分子与性质 | [BNCz（LEC 研究关联分子）](/molecules/LIB-B6F23311CB8131D9) |

## 固态发光电化学电池（LEC）中的主客体匹配与浓度窗口

在单层溶液加工 LEC 中，移动离子在偏压下于电极界面原位形成 p/n 电化学掺杂区：[[lec-2023-f6-arylester-deepblue|采用 F6-arylester 聚合物作主体的蓝光 LEC 研究]]分别掺入 ν-DABNA 与立体位阻修饰的 DABNA-4TBC，获得 467 nm／21 nm 与 452 nm／30 nm 的窄带蓝光及深蓝电致发光。[[tang-2023-mrtadf-lec|Tang 等将 MR-TADF 客体与离子液体、咔唑类混合主体结合]]，详细扫描了客体质量分数对色纯度、效率与运行稳定性的折衷：0.5 wt% 低掺量虽给出最窄的 28 nm EL 半峰宽（EQE 为 2.6%），但综合发光效率与电化学掺杂区工作稳定性后，作者最终选定 2.5 wt% 作为平衡配方。与[[dikta-2024-oled-lec-comparison|DiKTa 衍生物的 OLED／LEC 同源对照]]并读时，必须保留离子液体配比与恒流／恒压驱动制度。[^1][^2][^5]

| 电化学发光体系 | 器件／电解池配置 | 光谱或时间响应特征 | 效率读数与分母边界 | 来源 |
|---|---|---|---|---|
| ν-DABNA／DABNA-4TBC（固态 LEC） | F6-arylester 聚合物主体溶液成膜 | EL：467／21 nm 与 452／30 nm | 含移动离子环境，与无离子多层 OLED 分列 | [^1] |
| 咔唑混合主体 + 离子液体（固态 LEC） | 0.5 wt% 对 2.5 wt% 客体浓度窗口 | 0.5 wt% 最窄 EL FWHM 28 nm | 0.5 wt% EQE = 2.6%；兼顾稳定性优选 2.5 wt% | [^2][^5] |
| Mes3DiKTa（溶液相 ECL） | 自由基离子湮灭路径 对 共反应剂路径 | 电位阶跃后均出现约 5 ms 发光起始延迟 | 绝对 ECL 效率：湮灭 0.0013%，共反应剂 1.1% | [^3][^6] |
| BN-MOPV 二硼二聚体（溶液相 ECL） | 湮灭驱动 对 三丙胺（TPrA）共反应剂 | 光致发光 493 nm／22 nm（PLQY 67%） | ECL 效率：湮灭条件 11%，TPrA 共反应剂 51% | [^4] |

## 溶液相湮灭与共反应剂电化学发光（ECL）的效率口径与毫秒起始延迟

在液相分析传感常用的电化学发光（ECL）中，效率与延迟时间的物理含义与固态器件完全不同：[[yang-2023-mes3dikta-ecl|Yang 等测定羰基型 Mes3DiKTa 的液相 ECL]]，测得正负自由基离子直接湮灭路径与加入共反应剂路径的绝对 ECL 效率分别为 0.0013% 和 1.1%，且两种电位阶跃实验均观察到约 5 ms 的信号起始延迟——这里的“5 ms 延迟”指施加电位脉冲至电极表面扩散反应产生可检出光信号的时间，绝不能误录为激发态单分子延迟荧光寿命 τ_d。[[zhou-2025-bn-mopv-ecl|Zhou 等合成苯撑乙烯撑桥连的二硼二聚体 BN-MOPV]]（光致发光 493 nm／22 nm，PLQY 67%），在湮灭条件与三丙胺（TPrA）共反应物条件下报告的 ECL 效率分别达 11% 和 51%（通常相对标准电化学发光参照标定）。因此，液相绝对／相对 ECL 效率与固态发光二极管的百分比 EQE 属于不同实验量纲，数据库检索时必须分域呈现。[^3][^6][^4]

::: wiki-related
- [[lec-2023-f6-arylester-deepblue|F6-arylester 主体的两种蓝光发光电化学电池]]
- [[tang-2023-mrtadf-lec|MR-TADF 电化学发光电池的蓝光与浓度窗口]]
- [[yang-2023-mes3dikta-ecl|Mes3DiKTa 的电化学发光与延迟起始]]
- [[zhou-2025-bn-mopv-ecl|BN-MOPV 二硼发光二聚体的电化学发光]]
- [[dikta-2024-oled-lec-comparison|两种 DiKTa 衍生物在 OLED 与 LEC 中的角色]]
:::

::: wiki-sources
[^1]: F6-arylester 主体的两种蓝光发光电化学电池，[电子页 6，Conclusion：ν-DABNA 与 DABNA-4TBC 的 LEC 光谱](../raw/imports/papers/lec-2023-f6-arylester-deepblue.pdf#page=6)。
[^2]: MR-TADF 电化学发光电池的蓝光与浓度窗口，[电子页 2，摘要：咔唑混合主体与离子液体配方](../raw/imports/papers/tang-2023-mrtadf-lec.pdf#page=2)。
[^3]: Mes3DiKTa 的电化学发光与延迟起始，[电子页 1，摘要：湮灭 0.0013% 与共反应剂 1.1% 绝对 ECL 效率](../raw/imports/papers/yang-2023-mes3dikta-ecl.pdf#page=1)。
[^4]: BN-MOPV 二硼发光二聚体的电化学发光，[电子页 10，§4 Conclusions：493 nm／22 nm 光物性与 TPrA／湮灭 ECL 效率](../raw/imports/papers/zhou-2025-bn-mopv-ecl.pdf#page=10)。
[^5]: MR-TADF 电化学发光电池的蓝光与浓度窗口，[电子页 8，Fig. 3：0.5 wt% 至 2.5 wt% 掺量窗口对照](../raw/imports/papers/tang-2023-mrtadf-lec.pdf#page=8)。
[^6]: Mes3DiKTa 的电化学发光与延迟起始，[电子页 6，Annihilation ECL：约 5 ms 电位阶跃起始延迟讨论](../raw/imports/papers/yang-2023-mes3dikta-ecl.pdf#page=6)。
:::
