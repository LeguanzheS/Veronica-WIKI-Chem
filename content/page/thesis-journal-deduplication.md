---
page_id: thesis-journal-deduplication.md
title: 学位论文与期刊同源实验的去重核对
aliases:
  - 预印本、学位论文与正式期刊版本溯源
  - 同组实验去重与末位异文核查
keywords:
  - 版本关系
  - 学位论文
  - 预印本
  - 数据去重
  - 参照数据
---

# 学位论文与期刊同源实验的去重核对

## 简介

::: wiki-intro
同一课题组的阶段性成果常先后或并行出现在预印本（ChemRxiv、Research Square、SSRN、arXiv）、博硕士学位论文相应章节以及正式同行评审期刊中。建库与统计构效趋势时若按文件逐篇累加，会把同一批物理器件计为多次独立重复验证，甚至将转抄时的末位笔误当成实验方差。[^1][^2][^3]
:::

::: wiki-infobox
- 同源关系：预印本 ↔ 期刊正式版、学位论文分章 ↔ 已发表／待发表单篇论文、综述／学位论文文献对照表 ↔ 原始论文表
- 核定准则：共用物理实验仅计一次样本；正文叙述、结论段与主数据表出现末位差异时并存定位并以原始数据表为准
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [BN-2TPh](/molecules/LIB-252B8A5D7342AE3B) |
| 分子与性质 | [TCZ-F-DABNA](/molecules/LIB-C9D2A5CAB18C6BB2) |

## 学位论文分章与对应期刊论文的同源识别及末位异文

在[[wan-2025-peripheral-thesis|万梁博士论文]]与三篇期刊论文的对应关系中，第二、三、四章分别对应[[wan-2025-bn-tph|BN-1TPh／BN-2TPh]]、[[wan-2025-bndbt|BNDBF／BNDBT]]与[[xu-2025-bnap|BNTRZ／BNAP／BNNDI]]的同组实验。逐格核对可发现三类典型异文：第一，20 wt% BN-2TPh 在期刊 Table 2 与学位论文表 2.3 中峰值 EQE 均为 25.7%，但学位论文结论段写作 25.8%；第二，第四章同组三受体系列（10 wt% BNTRZ 为 496 nm／20.6%，3 wt% BNAP 为 512 nm／36 nm／36.1%，2 wt% BNNDI 为 548 nm／72 nm）在学位论文部分标题与表题（图 4.2、4.4 节、表 4.3）误把第一项 BNTRZ 沿用第二章代号写作 BN-TPS（“BN-TPS、BNAP 和 BNNDI”），需对照图 4.13、表内数据行及期刊版确认为 BNTRZ；第三，学位论文第五章表 5.4 转引文献对照[[oda-2022-dabna-cn|ν-DABNA-CN-Me]]时将峰值 EQE 写作 31.1%，回查 Oda 等期刊原始 Table 1 则为 31.9%（1,000 cd/m² 为 28.5%）。同理，[[cheng-2023-thesis|程迎春博士论文第三章表 3-4]]（电子页 98／印刷页 89）中 8 wt% TCZ-F-DABNA 的 588 nm 与 39.2% 峰值 EQE 与[[cheng-2022-tcz|2022 年期刊论文]]完全共享同一器件实验。[^1][^2][^4][^5][^6][^7][^3]

| 同源或转引文献对 | 涉及材料与配方 | 两处记录的具体差异或重合 | 入库采用原则 | 来源 |
|---|---|---|---|---|
| 万梁博士论文第 2 章 ↔ Wan 等 2025 期刊 | PhCzBCz: 20 wt% BN-2TPh | 两处数据表均为 25.7%，学位论文结论段写作 25.8% | 计为同一实验，采用两表一致的 25.7% | [^1][^2] |
| 万梁博士论文第 4 章 ↔ Xu 等 2025 期刊 | PhCzBCz: 10 wt% BNTRZ（同批含 3 wt% BNAP） | 学位论文表 4.3 标题误将 BNTRZ 写作 BN-TPS（表内行与期刊均为 BNTRZ，20.6%） | 按图 4.13、表行与期刊版统一归入 BNTRZ | [^4][^5] |
| 万梁博士论文表 5.4 → Oda 等 2022 原文 | DOBNA-Ph: 0.5 wt% ν-DABNA-CN-Me | 学位论文文献对照表引作峰值 31.1%，原始期刊表 1 为 31.9% | 文献对照必须回查原始期刊 Table 1 | [^6][^7] |
| 程迎春博士论文表 3-4 ↔ Cheng 等 2022 期刊 | PhCzBCz: 8 wt% TCZ-F-DABNA | 588 nm EL 与 39.2% 峰值 EQE 同源复现（原件电子页 98 实为表 3-4） | 双页互链，统计中只计一次独立样品 | [^3] |
| Sun 等 ChemRxiv 稿 ↔ Small 2026 正式版 | CzAcSF: BN-APOPV（数据存储库 vs 论文 DOI） | 含补充材料的 64 页预印本页脚页码与 PDF 电子页相差 3 页 | 同研究不重建文献页，定位统一标电子页 | [^8] |

## 预印本、数据存储库 DOI 与电子页偏移的规范登记

处理未正式排版稿件时还有两项常见陷阱：一是[[sun-2026-bn-apopv-pillararene|BN-APOPV 的 64 页合并预印本]]页脚印刷页码从 4／67 起算，与 PDF 电子页码固定相差 3 页，入库脚注须显式标明电子页码；二是[[fatahi-manuscript-bmes-dendrimers|Fatahi 等的树枝分子手稿]]文末所列 DOI `10.17630/3e912ab9-...` 实际指向研究原始数据存储库而非同行评审期刊论文 DOI，不能据此误标为“已正式发表期刊论文”。结合[[grouped-validation|分组留出验证]]构建机器学习训练集时，更应按分子结构与同源课题组去重，防止学位论文和对应期刊版分别落入训练集与测试集造成数据泄漏。[^8][^9]

::: wiki-related
- [[wan-2025-peripheral-thesis|万梁的 DtCzB 外围修饰与绿光器件研究]]
- [[wan-2025-bn-tph|BN-1TPh 与 BN-2TPh 的高掺杂浓度对照]]
- [[xu-2025-bnap|BNTRZ、BNAP 与 BNNDI 的受体强度和绿光器件]]
- [[oda-2022-dabna-cn|氰基取代 ν-DABNA-CN-Me 的绿光与器件]]
- [[cheng-2023-thesis|程迎春的窄谱带与橙红光 MR-TADF 研究]]
- [[grouped-validation|分子模型的分组留出验证]]
:::

::: wiki-sources
[^1]: 万梁的 DtCzB 外围修饰与绿光器件研究，[电子页 75，表 2.3 BN-1TPh／BN-2TPh 器件表](../raw/imports/papers/wan-2025-peripheral-thesis.pdf#page=75)。
[^2]: BN-1TPh 与 BN-2TPh 的高掺杂浓度对照，[电子页 6，期刊 Table 2 20 wt% 器件数据](../raw/imports/papers/wan-2025-bn-tph.pdf#page=6)。
[^3]: 程迎春的窄谱带与橙红光 MR-TADF 研究，[电子页 98／印刷页 89，表 3-4 TCZ-F-DABNA 浓度系列](../raw/imports/papers/cheng-2023-thesis.pdf#page=98)。
[^4]: 万梁的 DtCzB 外围修饰与绿光器件研究，[电子页 106–108，图 4.13、表 4.3 标题 BN-TPS 误写与表内 BNTRZ／BNAP 数据](../raw/imports/papers/wan-2025-peripheral-thesis.pdf#page=108)。
[^5]: BNTRZ、BNAP 与 BNNDI 的受体强度和绿光器件，[电子页 5，期刊正文与 Table 2 对照](../raw/imports/papers/xu-2025-bnap.pdf#page=5)。
[^6]: 万梁的 DtCzB 外围修饰与绿光器件研究，[电子页 123，表 5.4 文献对照表](../raw/imports/papers/wan-2025-peripheral-thesis.pdf#page=123)。
[^7]: 氰基取代 ν-DABNA-CN-Me 的绿光与器件，[电子页 4，Table 1 0.5 wt% DOBNA-Ph 器件原始数据](../raw/imports/papers/oda-2022-dabna-cn.pdf#page=4)。
[^8]: 柱五芳烃修饰 BN-APOPV 的浓度猝灭对照，[电子页 24，ChemRxiv DOI 与版本关系说明](../raw/imports/papers/sun-2026-bn-apopv-pillararene.pdf#page=24)。
[^9]: 受体修饰树枝基对 TCzBN 天蓝发射与溶液器件的影响，[电子页 19，Data Availability Statement 存储库标识](../raw/imports/papers/fatahi-manuscript-bmes-dendrimers.pdf#page=19)。
:::
