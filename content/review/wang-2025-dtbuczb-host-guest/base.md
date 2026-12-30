---
page_id: wang-2025-dtbuczb-host-guest.md
title: DtBuCzB 的主客体激基复合物与 RISC 加速
description: 区分含 PS 的主体单元膜、实际主体膜、蒸镀 OLED 和给体／受体构成。
aliases:
- Zetian Wang
- DtBuCzB
- IPXZ
- IPTZ
- IPSeZ
- CAZ-Ph-IPSeZ
- host–guest exciplex
keywords:
- 主客体激基复合物
- DtBuCzB
- RISC
- 硒
- 蓝绿狭带
- OLED
kind: entry
legacy_kind: paper
---

# DtBuCzB 的主客体激基复合物与 RISC 加速


Wang 等对同一 DtBuCzB 发射体更换供电子主体，使主体与客体之间的三重态激基复合物参与 RISC。PS／IPSeZ／DtBuCzB 为 30／69／1 wt% 的旋涂膜中，拟合的 k_RISC 达 2.2 × 10⁶ s⁻¹，参照的 mCBP 膜为 8.3 × 10³ s⁻¹。器件使用 CAZ-Ph 衍生物为主体，2 wt% DtBuCzB 为客体。CAZ-Ph-IPTZ 器件达到 28.7% 峰值 EQE，而 1,000 cd/m² 最优值 23.3% 出现在 CAZ-Ph-IPSeZ 器件。[^film][^oled]

## 主客体激基复合态的位置

CV 和光学隙确定的 IPXZ／IPTZ／IPSeZ HOMO 为 −5.24／−5.25／−5.32 eV，DtBuCzB 为 −5.19 eV，利于主体到客体的电荷转移。NTO 计算的 S₁/T₁ 为客体局域的短程电荷转移（SRCT），S₂ 为单重态主客体激基复合物，T₂ 兼有三重态激基复合物及局域激发成分。三种组合作为计算模型时，S₁–T₂ SOCME 为 0.16、0.44、3.78 cm⁻¹，S₁–T₁ 为 0.06、0.09、0.63 cm⁻¹。作者认为硒直接参与混合 T₂ 可提高 SOC，同时比较了单纯外部重原子效应更弱的对照。§Photophysical characterization 有一处将单重 SRCT 写成 T₁，图和前文均标为 S₁。[^model][^film][^params]

主文把计算总称为 M06-2X/6-31G*，SI 方法细列 Se 用 SDD，其他原子的基组写为 6–31G(p)。计算能级与光谱估计能级各有证据来源，不能直接把 Fig. 2 的计算 ΔE_ST 当成 Table 1 薄膜小能隙。[^model][^simethod][^film]

## 旋涂模型膜和真实主体膜

| 69 wt% 主体单元 | 1 wt% DtBuCzB PL 峰／半峰全宽 | PLQY／瞬时／延迟分量 | 瞬时／延迟发光寿命 | 实验 ΔE_ST | k_RISC（s⁻¹） |
| --- | --- | --- | --- | ---: | ---: |
| IPXZ | 489／28 nm | 88%／83%／5% | 5.9 ns／110 μs | 0.11 eV | 9.6 × 10³ |
| IPTZ | 493／32 nm | 90%／59%／31% | 5.0 ns／4.9 μs | 0.11 eV | 3.1 × 10⁵ |
| IPSeZ | 491／29 nm | 92%／6%／86% | 2.4 ns／7.1 μs | 0.11 eV | 2.2 × 10⁶ |
| mCBP | 489／28 nm | 93%／86%／7% | 8.0 ns／130 μs | 0.13 eV | 8.3 × 10³ |

模型膜含 30 wt% PS。表中的瞬时和延迟分量是量子产率，延迟寿命单位是 μs。IPSeZ 的延迟寿命比 IPTZ 略长，但延迟量子产率明显较高，作者指出拟合的 k_RISC 由量子产率与瞬态共同决定。^1Exciplex 高于客体 S₁ 时，发射仍以 SRCT 窄带为主。IPTZ 的 DtBuCzB 膜有一定时间依赖展宽。换成 CzB 后，IPTZ／IPSeZ 的膜峰仍在 490 nm，带宽变成 71／49 nm，说明低位激基复合态参与发射。BN2 膜为 534–538 nm、36–39 nm，k_RISC 只有 1.9–4.9 × 10³ s⁻¹。[^film][^controls][^cbs][^bns]

CAZ-Ph-IPXZ／IPTZ／IPSeZ 三个实际器件主体在 Fig. S18、Table S7 单列为主体加 2 wt% DtBuCzB 的薄膜，PL 峰／带宽为 490／28、493／33、492／29 nm，延迟寿命为 117、6.5、6.6 μs，k_RISC 为 9.5 × 10³、2.2 × 10⁵、2.2 × 10⁶ s⁻¹。主文叙述该组时仍出现 PS 标记，样品条件按 SI 标题登记，保留此处异文。[^oledbody][^cazfilm]

## 2 wt% DtBuCzB 的蒸镀 OLED

Fig. 5a 的层序为 ITO／HAT-CN（8 nm）／TAPC（30 nm）／TCTA（10 nm）／主体∶2 wt% DtBuCzB（20 nm）／TmPyPB（30 nm）／LiF／Al。EML 为二元共蒸镀。四行 V_on 都是 1 cd/m² 下的 3.5 V。表中 CE 和 EQE 按峰值、100、1,000 cd/m² 排列。[^oledbody][^oled][^protocol]

| 主体 | EL（Table 2）峰／半峰全宽 | CE（cd/A） | EQE（%） | CIE (x, y) |
| --- | --- | --- | --- | --- |
| CAZ-Ph-IPXZ | 489／28 nm | 48.1／45.3／24.8 | 26.5／25.0／13.6 | (0.088, 0.410) |
| CAZ-Ph-IPTZ | 493／33 nm | 63.9／63.0／49.2 | 28.7／28.3／22.2 | (0.105, 0.490) |
| CAZ-Ph-IPSeZ | 491／29 nm | 57.1／56.3／46.5 | 28.5／28.2／23.3 | (0.097, 0.450) |
| mCBP | 488／28 nm | 36.7／28.0／14.4 | 22.5／17.2／8.9 | (0.092, 0.353) |

CAZ-Ph-IPXZ 的 EL 峰在 Table 2 为 489 nm，正文为 490 nm。对应 2 wt% 薄膜在 SI 为 490 nm 的 PL 峰，按自己的测量类型记录。CAZ-Ph-IPSeZ 器件在 1,000 cd/m² 的相对滚降为约 18%，mCBP 对照约 60%。正文未报告运行寿命。[^oledbody][^oled][^cazfilm]

## 与既有发光机制的关系

[[wu-2021-host-guest|Wu 的 DABNA-1 主客体作用]]是本文引用的环境效应研究。[[luo-2023-nbnn2|NBNN2 的分子内空间电荷转移]]提供同类中间三重态的另一种构造。[[lu-2024-bn-tp-exciplex-host|BN-TP 的双组分激基复合物主体]]可并读，后者负责形成激基复合态的是两个主体分子。[^model][^refs]

## 来源信息

Zetian Wang 等，*Chemical Science* 16（2025），21068–21078。[期刊正式版](https://doi.org/10.1039/d5sc05928c)。本地 PDF 为 11 页期刊排版版，未印期卷页码，注释以本地电子页定位。期刊附录为 PMC 开放存档的 43 页 SI，表 S1 中的历史器件对比按引文回查。[^simethod]

[^model]: [电子页 3，计算与态归属](/moegirl-demo/raw-assets/papers/wang-2025-dtbuczb-host-guest.pdf#page=3)。
[^film]: [电子页 5，Fig. 4 主体单元光谱](/moegirl-demo/raw-assets/papers/wang-2025-dtbuczb-host-guest.pdf#page=5)。[电子页 6，Table 1 和拟合](/moegirl-demo/raw-assets/papers/wang-2025-dtbuczb-host-guest.pdf#page=6)。
[^params]: [电子页 4，Fig. 2 NTO 和 SOC](/moegirl-demo/raw-assets/papers/wang-2025-dtbuczb-host-guest.pdf#page=4)。[SI 电子页 19，Table S2](/moegirl-demo/raw-assets/papers/wang-2025-dtbuczb-host-guest-si.pdf#page=19)。[SI 电子页 23，Table S3](/moegirl-demo/raw-assets/papers/wang-2025-dtbuczb-host-guest-si.pdf#page=23)。
[^simethod]: [SI 电子页 1，原题与理论方法](/moegirl-demo/raw-assets/papers/wang-2025-dtbuczb-host-guest-si.pdf#page=1)。
[^controls]: [电子页 7，CzB 和 BN2 对照](/moegirl-demo/raw-assets/papers/wang-2025-dtbuczb-host-guest.pdf#page=7)。
[^cbs]: [SI 电子页 27，CzB，Table S5](/moegirl-demo/raw-assets/papers/wang-2025-dtbuczb-host-guest-si.pdf#page=27)。
[^bns]: [SI 电子页 28，BN2，Table S6](/moegirl-demo/raw-assets/papers/wang-2025-dtbuczb-host-guest-si.pdf#page=28)。
[^cazfilm]: [SI 电子页 29，Fig. S18 配方](/moegirl-demo/raw-assets/papers/wang-2025-dtbuczb-host-guest-si.pdf#page=29)。[SI 电子页 30，Table S7](/moegirl-demo/raw-assets/papers/wang-2025-dtbuczb-host-guest-si.pdf#page=30)。
[^oledbody]: [电子页 8，Fig. 5 与器件正文](/moegirl-demo/raw-assets/papers/wang-2025-dtbuczb-host-guest.pdf#page=8)。
[^oled]: [电子页 9，Table 2](/moegirl-demo/raw-assets/papers/wang-2025-dtbuczb-host-guest.pdf#page=9)。
[^protocol]: [SI 电子页 14，器件方法](/moegirl-demo/raw-assets/papers/wang-2025-dtbuczb-host-guest-si.pdf#page=14)。
[^refs]: [电子页 11，参考文献 47、57](/moegirl-demo/raw-assets/papers/wang-2025-dtbuczb-host-guest.pdf#page=11)。
