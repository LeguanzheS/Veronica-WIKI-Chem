---
page_id: macromolecular-sensitized-solution-hf.md
title: 聚合物与树枝状大分子敏化的溶液超荧光
aliases:
  - 大分子敏化溶液加工超荧光
  - 聚合物及树枝状主体／敏化层超荧光
keywords:
  - 聚合物敏化
  - 树枝状敏化
  - 溶液加工
  - 超荧光
  - 手性聚合物
---

# 聚合物与树枝状大分子敏化的溶液超荧光

## 简介

::: wiki-intro
在旋涂等溶液加工发光层中，以 TADF 聚合物、树枝状大分子或手性共轭聚合物充当激子收集与成膜骨架，再向低掺量多重共振终端传能，可兼顾湿法成膜形貌与窄带发射。评估收益时需把敏化层与相邻注入界面、总量子效率与窄带光谱预算、以及圆偏振符号分开核对。[^1][^2][^3][^4]
:::

::: wiki-infobox
- 研究对象：聚合物敏化剂、树枝状 TADF 敏化剂及手性聚芴层间敏化体系
- 对照重点：非敏化／自发光基线、界面工程独立贡献、光谱压缩幅度与对映体 g_EL 符号
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [DtBuCzB（手性 PF 体系记录）](/molecules/WIKI-7FB7CBB47D4FE03A6FF4) |
| 分子与性质 | [TBN-TPA（手性 PF 体系记录）](/molecules/WIKI-D99684FBD3D8E699C36A) |

## 湿法敏化提效与总效率持平时的谱宽压缩

[[poly-tmtpa-dcb-2024-sensitizer|poly(TMTPA-DCB) 敏化 m-Cz-BNCz 的溶液器件]]将非敏化对照 7.0% 的峰值 EQE 提升至 15.7%（EL 半峰宽 48 nm），并结合掺杂膜形貌估算 Förster 与 Dexter 传能分量。[[jeon-2026-polymer-sensitized-blue|Jeon 等的聚合物敏化蓝光溶液超荧光研究]]把蓝光溶液器件峰值 EQE 推至 32.7%，但文中同时优化了空穴注入层界面，归因时须按层结构拆分聚合物敏化与界面调控的各自增量（亦可对照[[closing-gap-2026-solution-oleds|溶液加工多重共振与树枝状材料综述]]的成膜分类）。而在[[yu-2026-dmac-xt-tcz|树枝状 DMAC-XT-TCz 研究]]中，树枝状分子自发光器件与加入窄带终端的超荧光器件在 1,000 cd/m² 下 EQE 几乎持平（27.5% 对 27.4%，峰值 33.7% 对 30.2%），核心变化是 EL 半峰宽由 83 nm 压窄至 35 nm。[^1][^2][^5][^3]

| 敏化大分子与终端 | 器件架构特征 | 峰值／1,000 cd/m² EQE（%） | EL 半峰宽或偏振变化 | 来源 |
|---|---|---|---|---|
| poly(TMTPA-DCB) + m-Cz-BNCz | 溶液共混敏化对非敏化基线 | 15.7／—（非敏化 7.0） | EL FWHM 48 nm | [^1] |
| 聚合物 TADF 敏化剂 + 蓝光 MR 终端 | 溶液超荧光配合空穴注入层调控 | 32.7／— | 需分离界面优化与敏化层贡献 | [^2][^5] |
| DMAC-XT-TCz 自发光 → 超荧光 | 树枝状 TADF 自发光对窄带终端 | 33.7／27.5 → 30.2／27.4 | EL FWHM 83 → 35 nm | [^3] |
| 手性 PF + 层间敏化 + TBN-TPA | R 型手性聚合物主体层间敏化 | 0.81 → 2.43（峰值） | FWHM 保持 34 nm；g_EL +0.036 → +0.035 | [^4][^6] |
| 手性 PF + 层间敏化 + DtBuCzB | R／S 手性聚合物主体层间敏化 | 0.35 → 2.11（R 峰值） | R 组 FWHM 35 → 38 nm；S 组 g_EL −0.015 → −0.012 | [^4][^6] |

## 手性聚合物基质中的层间敏化与偏振核对

[[zhang-pf-chiral-interlayer|Zhang 等的手性聚芴（PF）与层间敏化蓝光研究]]表明，同一层间敏化策略在不同窄带客体上对谱宽与圆偏振不对称因子的影响并不一致：TBN-TPA 在 R 主体中提效后仍维持 34 nm 带宽和 +0.035 的 g_EL，而 DtBuCzB 的半峰宽由 35 nm 增至 38 nm、S 器件 g_EL 幅度略有减小。R 与 S 器件的 g_EL 符号相反，整理数据时绝不能对正负号直接求算术平均，可与[[wang-2024-blue-interlayer-hf|非手性蓝光层间敏化]]及[[sensitization-spectral-budget|指定波段光子预算]]联动核对。[^4][^6]

::: wiki-related
- [[poly-tmtpa-dcb-2024-sensitizer|poly(TMTPA-DCB) 敏化 m-Cz-BNCz 的溶液器件]]
- [[jeon-2026-polymer-sensitized-blue|聚合物敏化与界面调控的溶液蓝光超荧光器件]]
- [[yu-2026-dmac-xt-tcz|树枝状 DMAC-XT-TCz 自发光与超荧光器件]]
- [[zhang-pf-chiral-interlayer|手性聚合物与层间敏化对圆偏振蓝光的影响]]
- [[closing-gap-2026-solution-oleds|溶液加工 OLED 的多重共振发光体与树枝状材料综述]]
:::

::: wiki-sources
[^1]: poly(TMTPA-DCB) 敏化 m-Cz-BNCz 的溶液器件，[电子页 6，Conclusion：器件效率、谱宽与传能分析](../raw/imports/papers/poly-tmtpa-dcb-2024-sensitizer.pdf#page=6)。
[^2]: 聚合物敏化与界面调控的溶液蓝光超荧光器件，[电子页 1，摘要：聚合物敏化、空穴注入层与 32.7% 峰值 EQE](../raw/imports/papers/jeon-2026-polymer-sensitized-blue.pdf#page=1)。
[^3]: 树枝状 DMAC-XT-TCz 自发光与超荧光器件，[电子页 9，Table 2：自发光与超荧光光谱及效率并列](../raw/imports/papers/yu-2026-dmac-xt-tcz.pdf#page=9)。
[^4]: 手性聚合物与层间敏化对圆偏振蓝光的影响，[电子页 5，图 5 与表 1：未敏化手性器件基线](../raw/imports/papers/zhang-pf-chiral-interlayer.pdf#page=5)。
[^5]: 聚合物敏化与界面调控的溶液蓝光超荧光器件，[电子页 6，Table 1：溶液加工薄膜光物性](../raw/imports/papers/jeon-2026-polymer-sensitized-blue.pdf#page=6)。
[^6]: 手性聚合物与层间敏化对圆偏振蓝光的影响，[电子页 6，表 2：层间敏化器件效率、带宽与对映体 g_EL](../raw/imports/papers/zhang-pf-chiral-interlayer.pdf#page=6)。
:::
