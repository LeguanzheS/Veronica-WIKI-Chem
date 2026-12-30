---
page_id: coinage-lanthanide-sensitization.md
title: 铜簇、线性金与稀土双重态敏化
aliases:
  - 非铂族金属配合物敏化 MR-OLED
  - 货币金属与铈双重态超荧光敏化
keywords:
  - 铜簇
  - 金(I)
  - 铈配合物
  - 双重态
  - ν-DABNA
  - 敏化
---

# 铜簇、线性金与稀土双重态敏化

## 简介

::: wiki-intro
除经典铱、铂磷光配合物与纯有机 TADF 敏化剂外，卤化亚铜团簇、线性金(I) 卡宾配合物、金(III) 激基复合物以及具有 5d–4f 允许跃迁的铈(III) 双重态配合物均可作为多重共振终端的激子收集剂。不同金属中心的自旋多重度与辐射寿命跨度极大，比较时须同时核对残余长波拖尾与寿命测试架构。[^1][^2][^3]
:::

::: wiki-infobox
- 激子机制：Cu(I)／Au(I) 快速重原子 TADF、Au(III) 激基复合物、Ce(III) 自旋允许双重态（DSF）
- 共同基准终端：蓝光 ν-DABNA 及多色 MR 终端（4F-BN、BN3、RTBN）
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [ν-DABNA](/molecules/LIB-825A000A545C13BC) |

## 三类非铂族金属敏化剂在 ν-DABNA 终端上的机制对照

在固定非手性蓝光终端 ν-DABNA 的三项研究中：[[cu-br-cluster-dabna|卤化铜簇研究]]表明 [dtpb-Ac]2Cu2Br2 直接绿光器件随浓度增高而掉效（3 wt% 至纯膜峰值 EQE 由 25.1% 降至 12.3%），但掺入 mCP 敏化 ν-DABNA 后，1,000 cd/m² 的蓝光 EQE 由无敏化对照的 11.7% 升至 20%（EL 473 nm，FWHM 18.7 nm，伴随残余低能拖尾）。[[heo-2022-au-dippbzi|Heo 等的线性 Au(I) 配合物]] 在 6:4 双主体中以 20 wt% Au(I) 敏化 1.5 wt% ν-DABNA，获得 475 nm／20 nm 发射、30.2% 峰值 EQE 与 2,000 cd/m² 下 22.2% 的保持率（t-DABNA 有机敏化对照同亮度仅 3.1%），并将初始 1,000 cd/m² 的 LT80 从 0.9 h 延长至 11 h。[[sun-2024-ce-doublet|Sun 等的 Ce-2 稀土双重态敏化（DSF）]] 则绕开三重态自旋禁阻，在 TCTA／DPEPO 中测得 Ce-2→ν-DABNA 的 FRET 速率达 4.15 × 10⁸ s⁻¹（效率 93.5%），使 1,000 cd/m² 的 EQE 从 7.8% 跃升至 25.6%。[^1][^4][^2][^3]

| 敏化剂类型与文献 | 发光层与终端配比 | EL 峰／FWHM（nm） | 峰值与高亮度 EQE（%） | 寿命数据及架构说明 | 来源 |
|---|---|---|---|---|---|
| 铜溴簇（Cu₂Br₂ 簇） | mCP + 铜簇 + ν-DABNA | 473／18.7 | 28.7（峰值）／20（1,000 cd/m²） | 正文提示存在低能拖尾 | [^4] |
| 线性 Au(I) 卡宾 | 6:4 双主体: 20 wt% Au(I): 1.5 wt% ν-DABNA | 475／20 | 30.2（峰值）／22.2（2,000 cd/m²） | 1,000 cd/m² LT80 = 11 h（有机对照 0.9 h） | [^2] |
| Ce-2 稀土双重态 | TCTA/DPEPO: 10 wt% Ce-2: 1 wt% ν-DABNA | 471／20 | 30.0（峰值）／25.6（1,000 cd/m²） | 9.1 h 未封装 LT50 测自另一 SiCzCz 架构 | [^3][^5] |
| AuDPPy 金(III) 激基复合物 | 配对 BN3／CNCzBNCz／RTBN 三种终端 | 8 V 读取各终端峰 | 峰值增至 23.5%／24.4%／27.4% | 半峰宽同步增加 2–6 nm；RTBN 最高亮度 705 cd/m² | [^6] |

## 提效伴随的谱带展宽与跨栈寿命边界

[[audppy-exciplex-colors|AuDPPy 金(III) 激基复合物研究]]把有无金配合物的三色终端成对相减，揭示了一个普遍代价：BN3、CNCzBNCz、RTBN 峰值 EQE 全部上升的同时，EL 半峰宽分别加宽 6、2、5 nm。此外，Sun 等论文中的效率表来自 TCTA／DPEPO 主体，而 9.1 h 的未封装手套箱 LT50 来自另换的 SiCzCz 架构（DSF II，峰值 EQE 28.9%），不能与 Heo 等封装器件的 LT80 直接横向排榜。[^6][^5][^2]

::: wiki-related
- [[cu-br-cluster-dabna|铜溴簇从直接绿光发射到敏化 ν-DABNA 蓝光]]
- [[heo-2022-au-dippbzi|线性 Au(I) 络合物敏化 ν-DABNA 与 4F-BN]]
- [[sun-2024-ce-doublet|Ce-2 双重态敏化 ν-DABNA 与两套器件结构]]
- [[audppy-exciplex-colors|AuDPPy 金激基复合物 · 三种终端的提效与展宽]]
- [[vdabna-research-map|ν-DABNA 在主体与敏化体系中的研究脉络]]
:::

::: wiki-sources
[^1]: 铜溴簇从直接绿光发射到敏化 ν-DABNA 蓝光，[电子页 7，表 2 铜簇直接发光浓度序列](../raw/imports/papers/cu-br-cluster-dabna.pdf#page=7)。
[^2]: 线性 Au(I) 络合物敏化 ν-DABNA 与 4F-BN，[电子页 5，Table 2 2,000 cd/m² EQE 与 LT80 对照](../raw/imports/papers/heo-2022-au-dippbzi.pdf#page=5)。
[^3]: Ce-2 双重态敏化 ν-DABNA 与两套器件结构，[电子页 5，Table 1 TCTA/DPEPO 器件与 FRET 速率](../raw/imports/papers/sun-2024-ce-doublet.pdf#page=5)。
[^4]: 铜溴簇从直接绿光发射到敏化 ν-DABNA 蓝光，[电子页 8，表 3 与图 6 ν-DABNA 敏化器件及低能拖尾](../raw/imports/papers/cu-br-cluster-dabna.pdf#page=8)。
[^5]: Ce-2 双重态敏化 ν-DABNA 与两套器件结构，[电子页 8，DSF II 的 SiCzCz 寿命架构与未封装 LT50](../raw/imports/papers/sun-2024-ce-doublet.pdf#page=8)。
[^6]: AuDPPy 金激基复合物 · 三种终端的提效与展宽，[电子页 8，表 3 三种终端成对电致发光与带宽变化](../raw/imports/papers/audppy-exciplex-colors.pdf#page=8)。
:::
