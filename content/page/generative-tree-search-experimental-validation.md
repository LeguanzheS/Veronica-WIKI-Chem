---
page_id: generative-tree-search-experimental-validation.md
title: 生成模型、组合树搜索与合成器件闭环验证
aliases:
  - MR-TADF 机器学习生成筛选与湿实验闭环
  - 从分子指纹与图神经网络到实制 OLED 验证
keywords:
  - 机器学习
  - 组合树搜索
  - 生成模型
  - BNML
  - MR585
  - symNBO_1586
  - ν-DABNA-O-xy
---

# 生成模型、组合树搜索与合成器件闭环验证

## 简介

::: wiki-intro
数据驱动的多重共振材料发现已从数百分子回归预测延伸至千万级组合树搜索与深度生成模型。评判一项计算筛选工作的证据等级，核心在于区分“仅提出框架而无新增计算”、“随机划分回归与计算复核”以及“完成新分子湿法合成、光谱表征与蒸镀 OLED 逐台验证”。[^1][^2][^3][^4]
:::

::: wiki-infobox
- 证据层级：纯方案框架 → 图网络／指纹回归（MR220、BNML、MR585、ICz） → 合成与器件闭环（BNML 7 例、ν-DABNA-O-xy、symNBO_1586）
- 核查红线：随机 8∶2 划分对母核留出的泛化差距、混合实验／计算标签、半球出光透镜对 EQE 的外部放大
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [ν-DABNA-O-xy](/molecules/WIKI-EE48CFB3E07D985CC01D) |
| 分子与性质 | [symNBO_1586](/molecules/WIKI-E3D73332E309CE6976E9) |
| 分子与性质 | [BNML-S1-002](/molecules/LIB-BED4AA2376B9DD3E) |

## 合成与 OLED 实测闭环的三项代表研究

在真正走到湿化学合成与器件测试的工作中，[[chen-2026-bnml-structure-aware|Chen 等的 BNML 模型]]整合 415 个已报道化合物（8∶2 随机划分，发射峰、FWHM、PLQY 测试集 R² 分别为 0.98、0.96、0.50），并从 15 个新设计中实际合成 7 个样品验证容许误差命中率。[[kim-2025-ml-dabna-oxy|Kim 等利用结构–性质模型辅助设计深蓝发射体 ν-DABNA-O-xy]]（终端固定 3 wt%），并在论文中清晰拆解了三台递进器件：二元 DBFPO 直接器件 A 为 27.5%／16.2%（峰值／1,000 cd/m²，460 nm／19 nm），加入 30 wt% DBA-SAF 的超荧光平面器件 B 升至 41.3%／28.2%（460 nm／21 nm），外加半球透镜出光结构的器件 C 达 58.2%／42.4%——入库时必须单列透镜条件，严禁把 58.2% 与平面无透镜器件直接并表。[[lee-2026-combinatorial-tree-search|Lee 等的组合树搜索研究]]从约 2,180 万个枚举结构中经 TD-DFT 筛出 140 个深蓝候选，最终合成出 symNBO_1586，实测光致发光半峰宽低至 14 nm，1% 终端优化 OLED 峰值 EQE 达 35.0%。[^1][^5][^2][^3][^6]

| 研究与数据集／搜索空间 | 划分与预测指标 | 验证终点层级 | 关键实测或审计边界 | 来源 |
|---|---|---|---|---|
| Lee 等：组合树搜索（~2,180 万 → 140 候选） | TD-DFT 多级过滤 | 合成 + OLED 实测 | symNBO_1586 实测 PL FWHM 14 nm，1% 器件峰值 EQE 35.0% | [^3][^6] |
| Kim 等：ML 辅助设计 ν-DABNA-O-xy | 结构–性质模型指导深蓝修饰 | 合成 + 三架构 OLED | 平面二元 27.5% → 平面超荧光 41.3% → 加半球透镜 58.2% | [^2] |
| Chen 等：BNML（415 分子，指纹+描述符） | 随机 8∶2；峰／宽／PLQY R² = 0.98／0.96／0.50 | 15 候选合成测试 7 例 | PLQY 回归 R² 仅 0.50；须区分连续误差与容差区间命中 | [^1][^5] |
| Yin 等：MR585 生成与性质筛选 | Extra Trees ΔE_ST R² = 0.692；XGBoost FWHM R² = 0.788 | 15 生成候选量化计算复核 | 预测 ΔE_ST 0.13–0.33 eV，尚无湿法合成样品 | [^7] |
| Tan 等：ICz-MR 生成与可解释规则 | 归纳对位氮红移与 C4–C5 稠合收窄规则 | 模型预测与规则提取 | 合成可行性与未见骨架同介质复现仍待实验检验 | [^8] |
| 李盈赋论文：SOGCN（MR220 + 37 样本） | 37 样本 MAE：ΔE_ST 0.037 eV，FWHM 12 nm | 混合实验／计算标签留出 | 与[[li-2024-sogcn-mr220-manuscript|同体系手稿]]只计一次；宽谱（>70 nm）样本稀缺 | [^9][^10] |
| Ahmreen 等（Zenodo 双版本号） | 多目标筛选方案设计 | 纯流程建议（无新计算／实验） | 作者明示未提交新 DFT、模型训练或实测；表 1 勿当新数据 | [^4] |

## 纯计算生成、尾部分布盲区与流程论文审计

对于尚未进入湿法合成的生成与图网络工作（亦可结合[[li-2025-computational-luminescence-review|量化与机器学习筛选综述]]及[[yin-2025-mr262-encoding|按母核簇留出的 MR262 基准]]对照），必须逐项核查训练集边界：[[yin-2026-mr585-generation|MR585 生成筛选]]与[[tan-2026-icz-data-driven|ICz 数据驱动设计]]的候选性质停留在量化计算层级；[[li-sogcn-thesis|李盈赋硕士论文中的 SOGCN]] 明确指出训练集中 ΔE_ST > 0.3 eV 与半峰宽 > 70 nm 的负样本极少，外推至宽谱或大能隙分子时风险陡增；而[[ahmreen-mr-computational-framework|Ahmreen 等的 Zenodo 稿件]]在限制段诚实声明未执行任何新增 DFT 计算、模型训练或实验测量（两个 Zenodo DOI 为同一稿件），仅可作为方法学检查清单引用。[^7][^8][^10][^4]

::: wiki-related
- [[chen-2026-bnml-structure-aware|BNML 的结构特征模型与七个合成验证样品]]
- [[kim-2025-ml-dabna-oxy|机器学习设计 ν-DABNA-O-xy 与深蓝器件对照]]
- [[lee-2026-combinatorial-tree-search|组合树搜索筛选 MR-TADF 骨架及 symNBO_1586 实验]]
- [[yin-2026-mr585-generation|MR585 生成筛选与候选结构的计算验证]]
- [[tan-2026-icz-data-driven|数据驱动的 ICz 发光体长波与窄带设计]]
- [[li-sogcn-thesis|李盈赋硕士论文｜SOGCN 在哪些分子上缺少验证]]
- [[ahmreen-mr-computational-framework|Ahmreen 等的 MR 发光体计算筛选方案]]
- [[li-2025-computational-luminescence-review|量化计算、机器学习和速率理论用于发光材料筛选]]
:::

::: wiki-sources
[^1]: BNML 的结构特征模型与七个合成验证样品，[电子页 3，415 分子数据集、特征工程与 8∶2 随机划分](../raw/imports/papers/chen-2026-bnml-structure-aware.pdf#page=3)。
[^2]: 机器学习设计 ν-DABNA-O-xy 与深蓝器件对照，[电子页 6，Table 1：二元、平面超荧光与加半球透镜器件逐台数据](../raw/imports/papers/kim-2025-ml-dabna-oxy.pdf#page=6)。
[^3]: 组合树搜索筛选 MR-TADF 骨架及 symNBO_1586 实验，[电子页 3，摘要：约 2,180 万候选组合树搜索与 140 深蓝候选](../raw/imports/papers/lee-2026-combinatorial-tree-search.pdf#page=3)。
[^4]: Ahmreen 等的 MR 发光体计算筛选方案，[电子页 12，限制声明：无新增 DFT 计算、模型训练或实验测量](../raw/imports/papers/ahmreen-mr-computational-framework.pdf#page=12)。
[^5]: BNML 的结构特征模型与七个合成验证样品，[电子页 7，结论：三目标 R² 与七个实际合成样品验证](../raw/imports/papers/chen-2026-bnml-structure-aware.pdf#page=7)。
[^6]: 组合树搜索筛选 MR-TADF 骨架及 symNBO_1586 实验，[电子页 22，symNBO_1586 合成光物性](../raw/imports/papers/lee-2026-combinatorial-tree-search.pdf#page=22) · [电子页 24，优化器件 35.0% EQE](../raw/imports/papers/lee-2026-combinatorial-tree-search.pdf#page=24)。
[^7]: MR585 生成筛选与候选结构的计算验证，[电子页 11，Table 1：模型 R² 与 15 个生成候选计算复核](../raw/imports/papers/yin-2026-mr585-generation.pdf#page=11)。
[^8]: 数据驱动的 ICz 发光体长波与窄带设计，[电子页 9，§3 Summary：区域选择性规则与实验验证边界](../raw/imports/papers/tan-2026-icz-data-driven.pdf#page=9)。
[^9]: 李盈赋硕士论文，[电子页 3，摘要：MR220 建模数据与 37 样本平均绝对误差](../raw/imports/papers/li-sogcn-thesis.pdf#page=3)。
[^10]: 李盈赋硕士论文，[电子页 60，总结：大能隙与宽谱样本覆盖不足讨论](../raw/imports/papers/li-sogcn-thesis.pdf#page=60)。
:::
