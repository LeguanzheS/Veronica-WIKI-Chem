---
page_id: obn-obo-acylation-packing-blue.md
title: 用氧桥替换氮桥或做后期羰基酰化做深蓝发光体，为什么有的收窄提效、有的反而因长程电荷转移或堆积展宽到 50 nm？
aliases:
  - 硼氧（BO／OBN）核心、后期酰化与桥连共振 BOCz 的谱宽及堆积对照
keywords:
  - 硼氧核心
  - 后期酰化
  - ODBN
  - 3TBO
  - BO-pMeCz
  - BNCz-BOCz
  - BO-SAC
---

# 用氧桥替换氮桥或做后期羰基酰化做深蓝发光体，为什么有的收窄提效、有的反而因长程电荷转移或堆积展宽到 50 nm？

## 简介

::: wiki-intro
将多重共振骨架中的芳胺氮桥替换为电负性更强的氧桥（构建 O–B–O 或 O–B–N 核）或对 DABNA 做后期区域选择性酰化并环，是冲击 430–460 nm 深蓝发光的重要合成手段。然而六组对照实验显示，氧桥骨架并非天然窄带标签：一旦连接扭曲外围强给体或形成特定分子间电荷转移堆积，硼氧核心的光谱反而会展宽至 45–54 nm。[^1][^2][^3][^4][^5]
:::

::: wiki-infobox
- 硼氧与酰化路线：DABNA 后期酰化（p-tBu-DABNA-CO-TBP）、O–B–N 延伸（ODBN）、高掺量氧桥（3TBO/5TBO）、堆积异构（BO-o/m/pMeCz）、桥连协同共振（BNCz-BOCz）、相同 SAC 给体配 BO/BN 核
- 关键反差：同接 SAC 给体且甲苯同处 478 nm 时，BO-SAC 半峰宽 53 nm 而 BN-SAC 仅 20 nm；桥连共振 BNCz-BOCz 直接器件即达 40.2%／23 nm
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [OBN](/molecules/LIB-1B79293445439864) |
| 分子与性质 | [NBN](/molecules/LIB-D1E8CFC59767690D) |
| 分子与性质 | [ODBN](/molecules/LIB-A38692FC85051419) |
| 分子与性质 | [BO-oMeCz](/molecules/LIB-28818B3136EE123E) |
| 分子与性质 | [BO-mMeCz](/molecules/LIB-50B4E47D25590E3B) |
| 分子与性质 | [BO-pMeCz](/molecules/LIB-39F0594BF8805B27) |
| 分子与性质 | [BNCz-BOCz](/molecules/LIB-33E0EC735FC10C14) |
| 分子与性质 | [BNA-BOCz](/molecules/LIB-1D26DCB83D14F59C) |

## 相同给体下 BO 对 BN 核心的 53 对 20 nm 谱宽分叉与分子堆积展宽

最干净的控制变量对照来自[[yang-preprint-bo-bn-sac-core|Yang 等将完全相同的螺环吖啶（SAC）强给体分别接在 BO 与 BN 核心上的预印本]]：室温甲苯中 BO-SAC 与 BN-SAC 发射峰恰好同为 478 nm，但 BO-SAC 因长程电荷转移成分更重，半峰宽达 53 nm、77 K 估算 ΔE_ST 为 0.58 eV，而 BN-SAC 保持短程局域共振，半峰宽仅 20 nm、ΔE_ST 仅 0.08 eV（推导 k_RISC 为 0.18 × 10⁷ 对 1.96 × 10⁷ s⁻¹；注意该稿另测氟离子荧光滴定检测限 1.49 × 10⁻⁷／4.39 × 10⁻⁸ M，无 OLED 器件数据）。在固态器件中，氧桥分子同样容易受固态极化与分子间堆积展宽：[[jin-2023-odbn|Jin 等延伸的不对称 O–B–N–B–N 双硼分子 ODBN]] 在稀甲苯中为 429 nm／26 nm 窄带紫蓝光，掺入 10 wt% DBFDPO 直接器件后红移展宽至 446 nm／54 nm（峰值 EQE 24.15%，高于单硼 OBN 的 15.7% 和对称 NBN 的 23.02%）；[[meng-2022-3tbo-5tbo|高掺杂氧桥受体 3TBO 与 5TBO]] 在 PPT∶30 wt% 直接器件中同于 484 nm 发光（30% mCBP 膜带宽 47／43 nm，PLQY 78.4%／96.7%），峰值／1,000 cd/m² EQE 为 17.3%／10.3% 对 26.2%／16.7%；[[liu-2025-bo-mecz-packing|氧桥甲基咔唑位点异构体 BO-o/m/pMeCz]] 则依靠对位异构体的晶体堆积与分子间电荷转移差异，使 BO-pMeCz 在 435 nm／45 nm（CIE (0.170, 0.088)）处取得 31.75% 峰值 EQE，接近邻、间位异构体（16.36%、16.03%）的两倍。[^5][^6][^2][^7][^8][^3]

| 含氧／酰化分子体系 | 结构修饰与发光层条件 | 溶液 PL 峰／FWHM（nm） | 器件 EL 峰／FWHM 与峰值 EQE | 来源 |
|---|---|---|---|---|
| BO-SAC 对 BN-SAC（预印本） | 同一螺环吖啶给体配 BO 或 BN 核 | 478／53 对 478／20 | 无 OLED（ΔE_ST 0.58 对 0.08 eV；另报 F⁻ 滴定检测限） | [^5][^6] |
| ODBN（对照 OBN／NBN） | O–B–N–B–N 延伸，DBFDPO 10 wt% | 429／26（计算 S₁–T₂ SOC 0.78 cm⁻¹） | 446／54 nm，EQE 24.15%（OBN 15.7%，NBN 23.02%） | [^2][^7] |
| 3TBO 对 5TBO | 氧桥硼受体，PPT 30 wt% 高掺杂 | 462／39 对 457／44 | 均 484 nm，EQE 17.3%／10.3% 对 26.2%／16.7%（峰值／1,000 cd/m²） | [^8] |
| BO-oMeCz／mMeCz／pMeCz | 甲基位点调控分子堆积与分子间 CT | 深蓝紫区 | BO-pMeCz：435／45 nm，EQE 31.75%（邻／间位 16.36%／16.03%） | [^3] |
| p-tBu-DABNA-CO-TBP | DABNA 后期酰化并环，PPF + m4TCzPhBN | 1% PhCzBCz 膜：454／22 | 451／29 nm，EQE 27.9%（1,000 cd/m² 11.6%） | [^1][^9] |
| BNCz-BOCz／BNA-BOCz | BN 与 BOCz 桥连协同共振（直接→HF） | 深蓝窄带 | 直接 23 nm（40.2%／36.9%）→ 超荧光 27 nm（42.6%／40.7%） | [^4] |

## 后期酰化并环与 BN–BOCz 协同共振锁住 <30 nm 深蓝窄带

若要同时利用氧／羰基提升自旋耦合或拓宽带隙，又把器件 EL 半峰宽严格控制在 30 nm 以内，关键在于避免独立扭曲给体形成长程电荷转移：[[matsumuro-2026-acylation|Matsumuro 等对 DABNA 骨架做后期区域选择性酰化并环得到 p-tBu-DABNA-CO-TBP]]，将计算 S₁–T₁ SOC 从母体 0.046 cm⁻¹ 放大近十倍至 0.434 cm⁻¹，1 wt% PhCzBCz 膜保持 454 nm／22 nm 窄带，PPF 中经 m4TCzPhBN 敏化获得 451 nm／29 nm、峰值 27.9% 的深蓝发光；[[he-2026-bridged-bocz|He 等将硼氮单元与硼氧咔唑共价融合构建桥连协同共振 BNCz-BOCz 与 BNA-BOCz]]，直接器件即在 ~455 nm 处以 23 nm 窄带实现 40.2% 与 36.9% 的高 EQE（改超荧光后峰值微升至 42.6%／40.7%，半峰宽由 23 略增至 27 nm）。[^1][^9][^4]

::: wiki-related
- [[matsumuro-2026-acylation|DABNA 后期酰化所得的羰基深蓝发射体]]
- [[jin-2023-odbn|不对称 O–B–N 单元与 ODBN 深蓝器件]]
- [[meng-2022-3tbo-5tbo|3TBO／5TBO 氧桥硼受体的高掺杂蓝光]]
- [[liu-2025-bo-mecz-packing|氧桥 BO-MeCz 异构体的堆积与深蓝器件]]
- [[he-2026-bridged-bocz|桥连共振 BNCz-BOCz 与 BNA-BOCz 的蓝光器件]]
- [[yang-preprint-bo-bn-sac-core|相同 SAC 给体下 BO／BN 核心的带宽和 RISC 对照]]
:::

::: wiki-sources
[^1]: DABNA 后期酰化深蓝发射体，[电子页 7，合成范围、SOC 放大十倍与器件效率正文](../raw/imports/papers/matsumuro-2026-acylation.pdf#page=7)。
[^2]: 不对称 O–B–N 单元与 ODBN 深蓝器件，[电子页 3，甲苯 429 nm／26 nm 光谱](../raw/imports/papers/jin-2023-odbn.pdf#page=3) · [电子页 4，0.78 cm⁻¹ SOC 计算](../raw/imports/papers/jin-2023-odbn.pdf#page=4)。
[^3]: 氧桥 BO-MeCz 异构体的堆积与深蓝器件，[电子页 11，Table 2：三种异构体 16.36%／16.03%／31.75% 峰值 EQE](../raw/imports/papers/liu-2025-bo-mecz-packing.pdf#page=11)。
[^4]: 桥连共振 BNCz-BOCz 与 BNA-BOCz 的蓝光器件，[电子页 8，Table 2：直接 23 nm 与超荧光 27 nm 器件对照](../raw/imports/papers/he-2026-bridged-bocz.pdf#page=8)。
[^5]: 相同 SAC 给体下 BO／BN 核心预印本，[电子页 33，补充 Table 1：478 nm 下 53 对 20 nm 半峰宽与动力学](../raw/imports/papers/yang-preprint-bo-bn-sac-core.pdf#page=33)。
[^6]: 相同 SAC 给体下 BO／BN 核心预印本，[电子页 21，Figure 6：溶液氟离子滴定响应与检测限边界](../raw/imports/papers/yang-preprint-bo-bn-sac-core.pdf#page=21)。
[^7]: 不对称 O–B–N 单元与 ODBN 深蓝器件，[电子页 5，DBFDPO 10 wt% 器件 446 nm／54 nm 与 24.15% EQE](../raw/imports/papers/jin-2023-odbn.pdf#page=5)。
[^8]: 3TBO／5TBO 氧桥硼受体的高掺杂蓝光，[电子页 4，Table 1–2 薄膜产率](../raw/imports/papers/meng-2022-3tbo-5tbo.pdf#page=4) · [电子页 7，Table 5：PPT 30 wt% 器件](../raw/imports/papers/meng-2022-3tbo-5tbo.pdf#page=7)。
[^9]: DABNA 后期酰化深蓝发射体，[电子页 6，Fig. 8：1 wt% PhCzBCz 膜与 PPF 敏化器件曲线](../raw/imports/papers/matsumuro-2026-acylation.pdf#page=6)。
:::
