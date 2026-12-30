---
page_id: supramolecular-columnar-lc-triplet-modulation.md
title: 水相大环包合、半氟化柱状液晶与四极聚集态三重态调控
aliases:
  - 超分子主客体与液晶自组装对延迟发光的调制
  - CB7 包合、柱状液晶共组装与四极 AIE 敏化
keywords:
  - 超分子包合
  - 柱状液晶
  - 聚集诱导发光
  - BON-LC3-F
  - CyDOBNA
  - 单线态氧
---

# 水相大环包合、半氟化柱状液晶与四极聚集态三重态调控

## 简介

::: wiki-intro
超分子空腔、液晶自组装柱与固态分子聚集能够通过非共价微环境重塑延迟发光体三重态的命运：既可在水相大环包合中同步加速系间窜越以生成用于光动力治疗的单线态氧，也可在半氟化柱状液晶混合柱中激活纯组分所缺乏的室温延迟荧光。[^1][^2][^3]
:::

::: wiki-infobox
- 组装形态：水相葫芦脲包合（CB7）、半氟化侧链柱状液晶主客体（LC3-F／LC7-F∶BON-LC3-F）、四极 AIE 敏化剂
- 归档边界：单线态氧产率勿混作发光 PLQY、液晶主客体 PL 勿外推为 OLED EQE、区分敏化剂掺量与终端掺量
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [ν-DABNA（CyDOBNA 敏化体系终端记录）](/molecules/WIKI-624820098917C7ADB175) |

## 水相超分子包合与半氟化柱状液晶混合柱中的延迟发光激活

在超分子水相体系中，[[qiu-cb7-host|Qiu 等用七元葫芦脲（CB7）包合 TADF 客体]]，水相测量显示包合后正向 ISC 与反向 RISC 均增强，同时单线态氧（¹O₂）量子产率显著提高以服务于光动力治疗——单线态氧产率代表三重态向溶解氧传能的化学分流，入库时必须与无氧发光 PLQY 严格隔离。在有序软物质方向，[[knoller-preprint-columnar-host-guest|Knöller 等使液晶主体 LC3-F／LC7-F 与 1 wt% 客体 BON-LC3-F 均携带半氟化侧链]]（已发表正式期刊版与 ChemRxiv 预印本为同一研究，只计一次）：纯主体无 TADF、纯客体 TADF 极弱，但形成 99∶1 柱状液晶主客体混合物后经主体→客体 FRET 分别测得 52.0 与 56.1 μs 的清晰延迟发光寿命；正式版同时声明其在电致发光器件中的实际效益尚待验证，不可将液晶态 PL 参数直接当作 OLED 性能。[^1][^2][^4]

| 组装／聚集体系 | 组成与相态条件 | 关键动力学或产率读数 | 数据归档红线 | 来源 |
|---|---|---|---|---|
| 水相七元葫芦脲包合物 | 水相主客体包合（光动力治疗场景） | ISC 与 RISC 均增强，单线态氧量子产率提高 | 单线态氧产率属敏化氧分流，不可填作 PLQY | [^1] |
| LC3-F／LC7-F∶1 wt% BON-LC3-F | 半氟化柱状液晶 99∶1 主客体相 | 延迟寿命分别为 52.0 与 56.1 μs（纯主体无 TADF） | 预印本与期刊版同源去重；尚未制作 OLED 器件 | [^2][^4] |
| 2PXZ-CyDOBNA 对 2PTZ-CyDOBNA | 四极 D–A–D 修饰 AIE 敏化剂 + ν-DABNA | ΔE_ST：0.20 对 0.28 eV；k_RISC：4.9×10⁵ 对 5.2×10⁵ s⁻¹ | 图 13 中 5%／10% 为敏化剂浓度（峰值 EQE 7.24%），非终端浓度 | [^3][^5] |

## 四极聚集诱导发光敏化剂的能隙–速率非单调性与浓度归属

在固态聚集诱导发光（AIE，系统背景可参看[[jairam-2026-aie-solution-review|AIE-TADF 与溶液加工 OLED 综述]]）方向，[[kwon-cydobna-aie|Kwon 等构建四极给体–受体–给体修饰的 2PXZ-CyDOBNA 与 2PTZ-CyDOBNA]]：尽管后者 ΔE_ST 更大（0.28 对 0.20 eV），但因吩噻嗪重原子与折叠构象参与自旋轨道耦合，其 k_RISC 反而略高于吩噁嗪对应物（5.2 × 10⁵ 对 4.9 × 10⁵ s⁻¹）。尤需注意该文图 13 的敏化 OLED 读数口径：所标的“5%”与“10%”（5% 组峰值 EQE 7.24%，CIE y = 0.183）指的是 CyDOBNA 敏化剂在混合主体中的掺杂比例，而窄带终端发射体是低掺量 ν-DABNA，抄表时切勿将 5% 误登记为 ν-DABNA 的终端浓度。[^3][^5]

::: wiki-related
- [[qiu-cb7-host|水相 CB7 包合如何改变三重态通道]]
- [[knoller-preprint-columnar-host-guest|半氟化柱状液晶主客体的延迟发光]]
- [[kwon-cydobna-aie|四极型 CyDOBNA 衍生物的聚集发光与敏化角色]]
- [[knoller-2024-lc-host-bczbn|DOBNA 液晶主体与 BCzBN 客体能量转移]]
- [[jairam-2026-aie-solution-review|聚集诱导发光 TADF 与溶液加工 OLED 综述]]
:::

::: wiki-sources
[^1]: 水相葫芦脲包合改变三重态通道研究，[电子页 5，结论：水相包合增强 ISC／RISC 与单线态氧产率](../raw/imports/papers/qiu-cb7-host.pdf#page=5)。
[^2]: 半氟化柱状液晶主客体的延迟发光，[电子页 21，Table 1：99∶1 主客体 52.0 与 56.1 μs 延迟寿命](../raw/imports/papers/knoller-preprint-columnar-host-guest.pdf#page=21)。
[^3]: 四极型 CyDOBNA 衍生物的聚集发光与敏化角色，[电子页 13，图 13 与动力学总结：0.20／0.28 eV 能隙及 5% 敏化剂器件](../raw/imports/papers/kwon-cydobna-aie.pdf#page=13)。
[^4]: 半氟化柱状液晶主客体的延迟发光（正式期刊版），[电子页 11，主客体延迟发光确认](../raw/imports/papers/knoller-preprint-columnar-host-guest-journal.pdf#page=11) · [电子页 12，混合柱模型与器件待验证边界](../raw/imports/papers/knoller-preprint-columnar-host-guest-journal.pdf#page=12)。
[^5]: 四极型 CyDOBNA 衍生物的聚集发光与敏化角色，[电子页 12，混合主体、ν-DABNA 终端与敏化剂浓度说明](../raw/imports/papers/kwon-cydobna-aie.pdf#page=12)。
:::
