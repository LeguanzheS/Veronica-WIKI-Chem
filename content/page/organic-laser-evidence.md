---
page_id: organic-laser-evidence.md
title: 光泵 ASE 与 DFB 激光证据
aliases:
  - 有机激光
  - 光学增益
  - ASE 阈值
  - DFB 激光
  - 放大自发辐射
keywords:
  - MR-TADF
  - ASE
  - DFB
  - 光泵
  - 泵浦脉宽
  - 光栅
  - 偏振
  - 激光阈值
---

# 光泵 ASE 与 DFB 激光证据

## 简介

::: wiki-intro
[[tang-2024-czbnph-lasing|Tang 等的 CzBNPh]] 与 [[tsagaantsooj-2025-czbn-lasing|Tsagaantsooj 等的 CzBN 系列]] 提供光泵下的放大自发辐射（ASE）和分布反馈（DFB）激光结果。两篇命名接近的苯基材料分别含两个和四个外围苯基，应先查各自 Fig. 1，再比较光谱与阈值。[[sagae-2025-mes-czbn|MesCzBN 论文]] 引用后者的能级、薄膜寿命等前作结果，原始页与转引记录双向相连。[^1]
:::

::: wiki-infobox
- 研究对象：光泵发射
- 对照内容：放大自发辐射与分布反馈激光
:::

## 测量方式与可比较的条件

ASE 用条形光泵激发薄膜并收集边缘出光；DFB 使用光栅提供反馈，阈值随谐振结构、膜厚、泵浦和测量方案变化。表内阈值按原文以单位面积每脉冲能量记录。比较时同时读取主体、掺量、波长、脉宽、频率、温度和光栅周期；保留未报告条件，不自行换算成电流密度阈值。

Tsagaantsooj 的 ASE 为石英上 100 nm mCBP 膜，337 nm／3.5 ns／20 Hz 条形光泵、N₂气氛、边缘收集；DFB 为 200 nm 膜，337 nm／3.5 ns／20 Hz 正入射、0.25 mm² 光斑、表面收集。其角分辨 PL 方法另用 0.8 ns 脉冲，不能替代 DFB 阈值实验的脉宽。[^2]

Tang 主文给出 ASE 的 337 nm 激发，但已取得的主文没有明确各阈值实验的泵浦脉宽。文中 500 μs 长脉冲 PL 是另一实验。DFB 瞬态表征的脉冲源与常规阈值测量也分别阅读。[^3]

## 逐条光泵测量

{{records:organiclaser}}

## 原文异文和温度分支

Tsagaantsooj 的 CzBN-tBu DFB 主文阈值为 3.4 μJ/cm²，SI Fig. S14 标为 3.5 μJ/cm²。另一组独立温扫的降温支与返温支分别记录，295 K 的 8.0 与 14.1 μJ/cm² 不并成一个重复值。Table S2 将 mCP 阈值的面积单位写为 cm⁻¹，Fig. S8 与 Table S1 使用 cm⁻²，保留原表单位和异文说明。[^4]

DFB 图中标为 λ_ASE 的宽谱峰与窄带激光峰各自记录。ASE 谱宽、DFB 谱宽、出束线偏振与 [[circular-polarized-oled|圆偏振 PL／EL]] 属于不同测量，线偏振度不能作为圆偏振不对称因子。

## 与器件、寿命及模型的关联

Tang 同时测量 OLED，可沿 [[oled-evidence|OLED 数据]] 和 [[oled-stability|运行寿命]] 查实际主体、掺量、亮度和寿命终点。光泵激光的观察不等于已经实现电泵激光。电泵阈值估算、增益模型和实测激光分别注明证据类型，计算值进入相应模型记录。

## 平面微腔与电泵模型

[[wang-2026-mczbn-microcavity|mCz-BN平面DBR微腔]] 使用355 nm、约1 ns、50 Hz光泵，裸波导和三种微腔分别给ASE阈值。其名义约3 vol%掺量与 [[liu-2022-tph-bn|材料前作]] 的3 wt%不同；不能只按浓度数字相同合并样品。微腔与波导，电子页4[^5] · 光泵及制备方法，电子页8[^6]

[[bickerdike-2026-dabna2-triplet-scavenging|DABNA-2微OLED与阈值模型]] 实际发光层为75 nm，未观察到电泵激光。8.56、4.32、0.762 kA/cm²是把发光层改为150 nm、加入Q=3750反馈腔后的三个模拟阈值，保留在computed模型记录。实际脉冲EL与模拟的激光阈值分别查原图。实际器件，电子页3[^7] · 模拟阈值和Q，电子页7[^8]

## 综述作为原实验的导航

[[yan-2022-tadf-gain-review|Yan等TADF增益综述]] 汇总不同材料的样品状态、泵浦脉宽与反馈方式。它的Table 1用于定位原研究，不计为本库新增实测。S₁–T₂与S₁–T₁的表项也分别读取；与后续 [[wang-2026-mczbn-microcavity|微腔]]、[[tang-2024-czbnph-lasing|DFB]] 的对照属于方法导航，不表示综述引用了后来的论文。

::: wiki-sources
[^1]: [Tang Fig. 1，电子页3](../raw/imports/papers/tang-2024-czbnph-lasing.pdf#page=3) · [Tsagaantsooj Fig. 1，电子页3](../raw/imports/papers/tsagaantsooj-2025-czbn-lasing.pdf#page=3) · [Sagae Table 1，电子页4](../raw/imports/papers/sagae-2025-mes-czbn.pdf#page=4) · [Ref.3c，电子页7](../raw/imports/papers/sagae-2025-mes-czbn.pdf#page=7)。
[^2]: [Tsagaantsooj SI §6，电子页3](../raw/imports/papers/tsagaantsooj-2025-czbn-lasing-si.pdf#page=3) · [SI §8–9，电子页4](../raw/imports/papers/tsagaantsooj-2025-czbn-lasing-si.pdf#page=4)。SI 为官方 Word 原件的本地 PDF 呈现，Word 原件另存。
[^3]: [Tang ASE 与 DFB 正文，电子页5](../raw/imports/papers/tang-2024-czbnph-lasing.pdf#page=5) · [长脉冲 PL 与器件，电子页7](../raw/imports/papers/tang-2024-czbnph-lasing.pdf#page=7)。
[^4]: [Tsagaantsooj SI S14，电子页11](../raw/imports/papers/tsagaantsooj-2025-czbn-lasing-si.pdf#page=11) · [SI S18，电子页12](../raw/imports/papers/tsagaantsooj-2025-czbn-lasing-si.pdf#page=12) · [SI Table S2，电子页14](../raw/imports/papers/tsagaantsooj-2025-czbn-lasing-si.pdf#page=14)。
[^5]: mCz-BN 平面微腔的低阈值光泵 ASE，[微腔与波导，电子页4](../raw/imports/papers/wang-2026-mczbn-microcavity.pdf#page=4)。
[^6]: mCz-BN 平面微腔的低阈值光泵 ASE，[光泵及制备方法，电子页8](../raw/imports/papers/wang-2026-mczbn-microcavity.pdf#page=8)。
[^7]: DABNA-2 微 OLED 的三重态清除与电泵阈值模型，[实际器件，电子页3](../raw/imports/papers/bickerdike-2026-dabna2-triplet-scavenging.pdf#page=3)。
[^8]: DABNA-2 微 OLED 的三重态清除与电泵阈值模型，[模拟阈值和Q，电子页7](../raw/imports/papers/bickerdike-2026-dabna2-triplet-scavenging.pdf#page=7)。
:::
