---
page_id: mr-polymer-conjugation-break-host-unit.md
title: 把多重共振发光单元接进高分子，为什么有的保持 31 nm 窄谱、有的展宽到 70 nm 以上甚至出现双峰？
aliases:
  - 多重共振聚合物的共轭中断、侧链主体单元选择与主链共轭展宽对照
keywords:
  - 多重共振聚合物
  - 共轭中断
  - 侧链高分子
  - Ph-BSTBCz
  - PCzBO
  - PAc-BSS
---

# 把多重共振发光单元接进高分子，为什么有的保持 31 nm 窄谱、有的展宽到 70 nm 以上甚至出现双峰？

## 简介

::: wiki-intro
将多重共振发色团共价引入聚合物以适应大面积溶液涂布时，连接拓扑（主链直接共轭、非共轭链段中断、或挂接于聚乙烯基主体侧链）以及共聚主体单体的位阻强度，直接决定了聚合物薄膜能否保住小分子级的窄谱带。[^1][^2][^3][^4]
:::

::: wiki-infobox
- 高分子拓扑：共轭中断绿光聚合物（P5–P20）、主链共轭聚合物（PCzBO1/3/5）、聚乙烯基咔唑／吖啶侧链共聚物（Ph-BSTBCz、PAc-BOO/BOS/BSS）
- 核查红线：摘要谱宽范围未必覆盖全表劣化配方；双峰聚合物（如 PAc-BOS 440/478 nm）严禁挑单峰入库；期刊与学位论文同表数据只计一次
:::

## 主链共轭展宽与共轭中断／大位阻侧链主体的窄带保持

对比主链连接方式即可看清高分子展宽的根源：[[wang-preprint-pczbo-polymers|Wang 等的主链共轭聚合物 PCzBO1／3／5 预印本]]虽然薄膜表列 k_RISC 达 1.5–2.2 × 10⁶ s⁻¹，且 PCzBO5 在 500 cd/m² 亮度下保持 9.7% EQE（峰值 17.7%，高于 PCzBO1/3 的 5.5%／16.9%），但主链电子离域将 PCzBO3 与 PCzBO5 的 EL 半峰宽拉宽至 71 与 74 nm（峰位 502／503 nm）。相反，[[xu-2024-narrowband-mr-polymers|Xu 等采用共轭中断设计的绿光聚合物 P5–P20]] 将甲苯溶液半峰宽锁定在 35–38 nm（最高 PLQY 76%），溶液加工 OLED 中 P10 取得 19.4% 峰值 EQE（CIE (0.23, 0.62)），反超同架构 2 wt% PhCzBN 小分子掺杂对照的 13.0%。[^3][^5][^1]

在非共轭聚乙烯基侧挂路线中，侧链主体功能单元的位阻与杂原子共振强度同样决定成败：[[chang-bstbcz-polymer|常宇飞等把同一硼硫氮发光单元 Ph-BSTBCz 分别与普通咔唑（P1 系列）及 N-苯基-3,6-二叔丁基咔唑（P2 系列）共聚]]，表 2 六组器件显示 P1 系列随发光单元投料从 1% 增至 5%，EL 半峰宽由 35 nm 恶化至 56 与 67 nm（EQE 仅 0.7%–1.4%）；换用大位阻叔丁基苯基咔唑主体单元的 P2 系列则把半峰宽压在 31–39 nm（P2-03 为 481 nm／31 nm、峰值 EQE 8.0%；注意该文摘要所写“31–39 nm”仅涵盖 P2 组，且与[[chang-bss-blue-thesis|对应学位论文表 4.6]] 的 33 nm 属同一组六台器件，不可重复计数）。[^2][^6]

| 聚合物系列与拓扑 | 主体单元或共聚变量 | EL 峰／FWHM（nm） | 峰值 EQE（及工作点） | 核查与归档边界 | 来源 |
|---|---|---|---|---|---|
| P5／P10／P15／P20 | 共轭中断型绿光聚合物 | 甲苯 PL FWHM 35–38 | 15.0%／19.4%／13.7%／12.1% | P10 超同架构 2% PhCzBN 小分子对照（13.0%） | [^1] |
| PCzBO1／3／5（预印本） | 主链共轭含硼氧聚合物 | PCzBO3：502／71；PCzBO5：503／74 | 5.5%／16.9%／17.7%（500 cd/m²：1.4%／4.5%／9.7%） | 主链共轭保高亮效率但显著展宽至 >70 nm | [^3][^5] |
| Ph-BSTBCz P1-01..05 对 P2-01..05 | 咔唑侧链（P1）对 叔丁基苯基咔唑侧链（P2） | P1：35→56→67；P2：31→31→39 | P1 最高 1.4%；P2-03（481／31 nm）达 8.0% | 摘要 31–39 nm 不含 P1；与学位论文同表去重 | [^2][^6] |
| PAc-BOO → PAc-BOS → PAc-BSS | 苯基吖啶侧链主体 + 无氮硼氧／硼硫核 | 453／82 → 440,478／65 → 458／31 | 5.2% → 9.5% → 13.1%（5 V CIE 0.16, 0.12） | 扫描学位论文原表核实：PAc-BOS 为双峰，勿拆单峰 | [^4] |

## 扫描本学位论文原表核实：无氮硼硫聚合物与双峰记录规范

经对[[chen-fan-organoboron-thesis|陈凡博士学位论文（扫描件）电子页 78 表 3.5 与电子页 89 表 3.7]] 的原图逐行视觉核验：以聚乙烯基苯基吖啶为主体侧链时，将无氮发光单元从双氧 PAc-BOO 逐步换为氧硫 PAc-BOS、双硫 PAc-BSS，最大 EQE 依次为 5.2%、9.5% 和 13.1%，其中非对称 PAc-BOS 在 440 与 478 nm 出现双发射峰（FWHM 65 nm），全硫对称 PAc-BSS 则收敛为 458 nm／31 nm 超纯蓝单峰（5 V CIE (0.16, 0.12)）；同一论文中小分子红光硼硫核 DBTS-TB 在 2 与 5 wt% 低掺量下同样呈现 542/594 nm（EQE 19.5%，FWHM 77 nm）和 542/601 nm（16.0%，63 nm）的不完全传能双峰，至 10–30 wt% 才变为 607–618 nm 单峰（EQE 13.2%→7.0%）。结合[[ravikumar-tadf-polymer|导电／TADF 聚合物结构分类综述]]，整理高分子与共聚物条目时必须完整保留共聚单体组成和双峰波长，不能将投料比混作小分子物理掺杂浓度，更不能将含主体残余峰的高 EQE 误归为纯红单峰效率。[^4][^7][^8]

::: wiki-related
- [[xu-2024-narrowband-mr-polymers|共轭中断型 MR 聚合物的窄带绿色 OLED]]
- [[chang-bstbcz-polymer|Ph-BSTBCz 蓝光聚合物的主体功能单元与谱带展宽]]
- [[wang-preprint-pczbo-polymers|PCzBO 共轭聚合物的薄膜动力学与溶液器件]]
- [[chen-fan-organoboron-thesis|陈凡博士论文 · 有机硼聚合物与双峰发光]]
- [[ravikumar-tadf-polymer|聚合物发光单元位于主链还是侧链]]
- [[bian-2026-tpobn-polyimides|半芳香聚酰亚胺 TPOBN 的发光单元含量与器件]]
:::

::: wiki-sources
[^1]: 共轭中断型 MR 聚合物的窄带绿色 OLED，[电子页 1，甲苯 35–38 nm 半峰宽](../raw/imports/papers/xu-2024-narrowband-mr-polymers.pdf#page=1) · [电子页 4，P5–P20 与 PhCzBN 对照器件](../raw/imports/papers/xu-2024-narrowband-mr-polymers.pdf#page=4)。
[^2]: Ph-BSTBCz 蓝光聚合物的主体功能单元与谱带展宽，[电子页 1，两类主体单元与摘要表述](../raw/imports/papers/chang-bstbcz-polymer.pdf#page=1)。
[^3]: PCzBO 共轭聚合物的薄膜动力学与溶液器件，[电子页 14，Table 1：薄膜 1.5–2.2 × 10⁶ s⁻¹ 速率](../raw/imports/papers/wang-preprint-pczbo-polymers.pdf#page=14)。
[^4]: 陈凡博士论文（扫描原表视觉核验），[电子页 78，表 3.5：PAc-BOO／PAc-BOS／PAc-BSS 器件峰位、带宽与 EQE](../raw/imports/papers/chen-fan-organoboron-thesis.pdf#page=78)。
[^5]: PCzBO 共轭聚合物的薄膜动力学与溶液器件，[电子页 16，Table 2：PCzBO1/3/5 峰值及 500 cd/m² EQE 与 >70 nm 带宽](../raw/imports/papers/wang-preprint-pczbo-polymers.pdf#page=16)。
[^6]: Ph-BSTBCz 蓝光聚合物的主体功能单元与谱带展宽，[电子页 7，表 2：P1 与 P2 六组聚合物器件完整数据](../raw/imports/papers/chang-bstbcz-polymer.pdf#page=7)。
[^7]: 陈凡博士论文（扫描原表视觉核验），[电子页 89，表 3.7：DBTS-TB 2–30 wt% 双峰至单峰浓度序列](../raw/imports/papers/chen-fan-organoboron-thesis.pdf#page=89)。
[^8]: 聚合物发光单元主链与侧链综述，[电子页 1，摘要：主链、侧挂与空间电荷转移共聚维度区分](../raw/imports/papers/ravikumar-tadf-polymer.pdf#page=1)。
:::
