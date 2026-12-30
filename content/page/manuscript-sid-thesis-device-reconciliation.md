---
page_id: manuscript-sid-thesis-device-reconciliation.md
title: 当同一批分子同时出现在作者手稿、SID 会议摘要与学位论文中，怎么防止重复计数和跨条件错配？
aliases:
  - 作者手稿、SID 会议论文、期刊版与学位论文的数据核对及实测／模拟分离
keywords:
  - 数据去重
  - SID 会议论文
  - 学位论文核对
  - BN-OICz
  - DtCzB-TPTRZ
  - XBN-ISO
---

# 当同一批分子同时出现在作者手稿、SID 会议摘要与学位论文中，怎么防止重复计数和跨条件错配？

## 简介

::: wiki-intro
在多重共振文献库中，同一研究团队的阶段性成果经常先后以学位论文、未定稿手稿、SID 国际显示周会议短文及正式期刊论文四种载体流转。如果不做逐行表格指纹比对与测试条件拆分，不仅会把同一批实验或计算样本重复统计两次，还会把 3% 取向膜的宽谱、1% 器件的窄谱、底发射实测与顶发射光学模拟混为一谈。[^1][^2][^3][^4]
:::

::: wiki-infobox
- 五类核查场景：手稿与博士论文三档器件重合、计算手稿与硕士论文表 15 重合、SID 底发射实测对顶发射模拟、SID 3% 膜对 1% 器件及期刊版互证、层间敏化峰位不变但 CIE y 漂移
- 入库铁律：逐列数值完全一致的两载体共享唯一实验计数；器件商业代号（R-HF2）不建分子结构；模拟 cd/A 严禁混入实测表
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [BN-OICz](/molecules/LIB-485C279828AE3A3E) |
| 分子与性质 | [BO-OICz](/molecules/LIB-474E57CF5554EAAF) |

## 手稿与学位论文的逐列指纹去重及 SID 实测／模拟拆分

通过整表多列数值指纹比对，可以精确识别不同载体中的同一批数据：[[xu-dtczb-tptrz-manuscript|Yincai Xu 等关于 DtCzB-TPTRZ（5tBuCzBN 辅助掺杂）的 56 页手稿表 2]] 在 3、5、10 wt% 三档下的 EL 峰（516、520、520 nm）、半峰宽（40、41、44 nm）、峰值 EQE（28.0%、30.6%、29.0%）和 1,000 cd/m² EQE（15.0%、16.4%、12.6%）与[[xu-dtczb-thesis|许银才博士论文电子页 140 表 4-6]] 逐格吻合；同样，[[bai-czbn-manuscript|Jinpu Bai 等编稿的 CzBN 衍生物计算手稿表 15]] 中六个分子（CzBN 至 CzBN_2S）的计算 k_RISC（1.14 × 10⁴ 至 3.48 × 10⁶ s⁻¹）与[[bai-czbn-thesis|白晋朴硕士论文电子页 56 表 3.15]] 完全一致。这两对手稿–学位论文在汇总实验器件数或训练机器学习模型样本集时，均只能计作一次独立数据。[^1][^2]

在工业会议文献中，[[cheng-hf-gamut|Cheng 等的 SID 邀请报告]]展示了商用代号与光学模拟的边界：底发射实测器件 R-HF1（620 nm／29 nm，EQE 16.9%）、R-HF2（632 nm／31 nm，14.9%）与蓝光 B-HF（465 nm／20 nm，23.9%）均为器件配方代号而非单一已知分子结构；同文给出的“R-HF2 顶发射 51 cd/A”明确属于光学腔预测模拟值，绝不能当作实测顶发射器件入库。[^3]

| 文献组合与载体关系 | 核心配对数值与条件 | 易错混配风险 | 规范归档处理 | 来源 |
|---|---|---|---|---|
| Xu 手稿 对 许银才博士论文 | DtCzB-TPTRZ 3／5／10 wt%：峰值 28.0%／30.6%／29.0% | 当作两篇独立绿光实验重复统计 | 三档六指标完全重合，合并为同一组实验 | [^1] |
| Bai 手稿 对 白晋朴硕士论文 | CzBN_O/S/2S 等六分子计算 k_RISC（最高 3.48×10⁶ s⁻¹） | 机器学习收集数据时造成训练／测试集泄漏 | 表 15 与表 3.15 逐列一致，计算样本只计一次 | [^2] |
| Cheng 等 SID 邀请报告 | 底发射 R-HF1/2（16.9%/14.9%）、B-HF（23.9%）；顶发射 51 cd/A | 把顶发射模拟值当实测，或把器件代号当单分子 | 隔离模拟预测值；保留配方代号不强赋 SMILES | [^3] |
| Moon 等 SID P-214 对 2025 期刊版 | SID：3% 膜 FWHM 31.4/36.3 nm（取向 85%/87.5%），1% EL 24.5/25.4 nm（EQE 28.7%/31.0%）；期刊：BO-OICz 406/31 nm（4.8%），BN-OICz 454/25 nm（28.7%） | 把 3% 薄膜 PL 宽度与 1% 器件 EL 宽度作等浓度对比 | 分标膜 3% 与器件 1% 掺量；关联 BN-OICz 28.7% 同源记录 | [^4][^5] |
| 付燕博士论文（XBN-ISO 层间敏化） | 本征 464 nm，CIE (0.13, 0.09)，20.7% → 2 nm CCO-2 层间敏化 464 nm，(0.13, 0.11)，25.7% | 见峰位均 464 nm 便忽略 CIE y 越过 0.10 阈值 | 成对保存效率增量（+5.0%）与 CIE y 漂移（+0.02） | [^6][^7] |

## SID 会议短文与正式期刊的跨浓度互证及等峰位色坐标漂移

将[[moon-bn-oicz-sid|Moon 等在 SID 2025 P-214 报告的 BN-OICz／BN-o-OICz]] 与[[moon-2025-bo-bn-oicz|同团队发表的 BO-OICz／BN-OICz 期刊论文]]并读，还需拆分薄膜与器件的两档浓度：SID 短文中光物理与偶极取向（85.0% 与 87.5%，PLQY 均 99%，PL 半峰宽 31.4 与 36.3 nm）全部测于 3% 掺杂膜，而 OLED 则改用 1 wt% 掺量，因此 EL 半峰宽（24.5 与 25.4 nm，峰值 EQE 28.7% 与 31.0%）反而比 3% 薄膜 PL 窄 7–11 nm——这一变窄并非电激发压窄，而是掺量从 3% 降至 1% 减弱了聚集（其中 1 wt% BN-OICz 在 mCBP／TSPO1 混合主体中的 454 nm／25 nm、CIE y = 0.053、峰值 EQE 28.7% 与期刊版 Table 3 直接对应，期刊版另增 1 wt% BO-OICz 近紫外／紫蓝器件 406 nm／31 nm、EQE 4.8%）。最后，[[fu-xbn-iso-thesis|付燕博士论文中对蓝光客体 XBN-ISO 引入 2 nm 厚 PPF∶20 wt% CCO-2 层间敏化层]]时，尽管主发射峰纹丝不动停在 464 nm、未见明显敏化剂独立峰且峰值 EQE 由 20.7% 升至 25.7%（敏化 FWHM 28 nm），CIE 坐标仍由 (0.13, 0.09) 变为 (0.13, 0.11)；若下游检索设定“CIE y < 0.10 深蓝准入”，仅本征器件达标，再次说明核对多版本与敏化数据时必须把峰位、带宽和色坐标三列锁死同读。[^4][^5][^6][^7]

::: wiki-related
- [[xu-dtczb-tptrz-manuscript|DtCzB-TPTRZ 手稿与学位论文的三档器件对照]]
- [[bai-czbn-manuscript|CzBN 衍生物手稿与学位论文的计算数据核对]]
- [[cheng-hf-gamut|红蓝超荧光器件中的底发射实测与顶发射模拟]]
- [[moon-bn-oicz-sid|BN-OICz 与 BN-o-OICz 的取向膜和器件掺量]]
- [[moon-2025-bo-bn-oicz|BO-OICz／BN-OICz 的稠合骨架与紫蓝器件]]
- [[fu-xbn-iso-thesis|付燕博士论文｜XBN-ISO 层间敏化后峰位不变，色坐标为何变化]]
- [[xu-dtczb-thesis|许银才博士论文：辅助受体修饰 DtCzB 系列]]
- [[bai-czbn-thesis|白晋朴硕士论文：CzBN 衍生物理论计算]]
:::

::: wiki-sources
[^1]: DtCzB-TPTRZ 手稿，[电子页 21，表 2：3／5／10 wt% 器件数据](../raw/imports/papers/xu-dtczb-tptrz-manuscript.pdf#page=21) · [许银才博士论文电子页 140 对照](../raw/imports/papers/xu-dtczb-thesis.pdf#page=140)。
[^2]: CzBN 衍生物计算手稿，[电子页 13，表 15：六分子计算 k_RISC](../raw/imports/papers/bai-czbn-manuscript.pdf#page=13) · [白晋朴硕士论文电子页 56 对照](../raw/imports/papers/bai-czbn-thesis.pdf#page=56)。
[^3]: Cheng 等 SID 邀请报告，[电子页 3，R-HF1/2、B-HF 底发射实测与顶发射 51 cd/A 模拟区分](../raw/imports/papers/cheng-hf-gamut.pdf#page=3)。
[^4]: BN-OICz 与 BN-o-OICz SID P-214 报告，[电子页 3，表 3（3% 取向膜）与表 4（1 wt% 器件）](../raw/imports/papers/moon-bn-oicz-sid.pdf#page=3)。
[^5]: BO-OICz／BN-OICz 期刊论文，[电子页 5，Table 1 稀甲苯光谱](../raw/imports/papers/moon-2025-bo-bn-oicz.pdf#page=5) · [电子页 7，Table 3：406 nm 与 454 nm 1 wt% 器件](../raw/imports/papers/moon-2025-bo-bn-oicz.pdf#page=7)。
[^6]: 付燕博士论文，[电子页 145，XBN-ISO 本征器件 20.7%](../raw/imports/papers/fu-xbn-iso-thesis.pdf#page=145) · [电子页 146，2 nm CCO-2 层间敏化结构与 (0.13, 0.11) 色坐标](../raw/imports/papers/fu-xbn-iso-thesis.pdf#page=146)。
[^7]: 付燕博士论文，[电子页 147，本征与层间敏化峰值对比小结](../raw/imports/papers/fu-xbn-iso-thesis.pdf#page=147)。
:::
