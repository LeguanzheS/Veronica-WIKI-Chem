---
page_id: sensitization-spectral-budget.md
kind: entry
title: 超荧光提效后，新增光子有多少还在窄带里？
description: 对照敏化前后效率与谱宽，检验宽带光子来源并提出固定波段外量子效率。
aliases:
- 敏化后的窄带光子产出
keywords:
- 超荧光
- 带宽
- 终端发射体
- 能量转移
- 光谱积分
legacy_kind: topic
---

# 超荧光提效后，新增光子有多少还在窄带里？


## 并非每个提效配方都付出同样的光谱代价

| 终端 | 直接 → 敏化，1,000 cd/m² EQE | EL 半峰全宽变化 | 论文内条件 |
|---|---:|---:|---|
| [TRZ-SpAc-DBN](/molecules/WIKI-A3A696DD680F8FE4AD5C) | 1.9% → 20.2% | 29 → 40 nm | Fatahi，Table 3 |
| Ph-SpAc-DBN | 2.4% → 16.6% | 33 → 57 nm | 同上 |
| DOBNA-SpAc-DBN | 1.4% → 11.7% | 29 → 53 nm | 同上 |
| [ν-DABNA-O](/molecules/WIKI-F961E6B8B54E7AE0D766) | 5.5% → 27.7% | 16.5 → 17.9 nm | Cai，终端固定 1 wt% |

[[fatahi-2026-spac-dbn-fret|SpAc-DBN 超荧光]] 三组敏化后峰位均为 492 nm，谱宽却相差 17 nm。[[cai-2026-v-dabna-o|ν-DABNA-O＋BD-02]] 峰位保持 464 nm，工作亮度 EQE 提高约 5 倍，FWHM 仅增加 1.4 nm。两篇使用不同发光层设计，数值用于提出差异待查的现象。FWHM 与峰位无法确定光子积分比例，也无法区分终端谱形改变与附加发光。[^spac][^dabna]

## 从总光子数追到窄带光子数

在每个颜色目标下预先固定通过波段，按校准后的光子数谱积分得到波段内分数 f，再算 EQE × f。以 Fatahi 的 TRZ 和 Ph 超荧光为例，Ph 的波段内 EQE 要超过 TRZ，需要 f(Ph)／f(TRZ) > 20.2／16.6 ≈ 1.22。若实测 f(TRZ) ≥ 16.6／20.2（约 0.822），Ph 即使所有光子都在波段内也无法取得严格领先。这里的阈值由总 EQE 推算，原文表中没有可直接代入的角积分 f。

在同一器件架构内做终端浓度与电流密度扫描，并测敏化剂单独膜、终端单独膜和无终端器件的光谱及时间分辨 EL。若宽翼匹配敏化剂指纹，且随终端捕获增强而衰减，支持残留敏化剂发光。若宽翼随终端浓度上升并出现延迟红移，优先检查终端接触态。若主要随出射角改变，先做角积分及微腔校正。[[liu-2026-bn-tpl-ph|BN-Tpl-Ph]] 相同三元配比的底发射与顶发射 FWHM 为 23 与 19 nm，给出了光学架构足以移动表观谱宽的实测参照。[^cavity]

相关：[[concentration-rate-paradox|浓度、光谱与损失]] · [[research-discovery|研究专题目录]]

## 来源信息

[^spac]: [Fatahi 2026，电子页 8，Table 3](/moegirl-demo/raw-assets/papers/fatahi-2026-spac-dbn-fret.pdf#page=8) · [电子页 9，超荧光器件](/moegirl-demo/raw-assets/papers/fatahi-2026-spac-dbn-fret.pdf#page=9)。
[^dabna]: [Cai 2026，电子页 7，Table 2](/moegirl-demo/raw-assets/papers/cai-2026-v-dabna-o.pdf#page=7) · [电子页 8，BD-02 敏化器件](/moegirl-demo/raw-assets/papers/cai-2026-v-dabna-o.pdf#page=8)。
[^cavity]: [Liu 2026，电子页 7，Table 2](/moegirl-demo/raw-assets/papers/liu-2026-bn-tpl-ph.pdf#page=7)。
