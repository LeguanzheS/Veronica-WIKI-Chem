---
page_id: electroluminescent-ttf-upconversion-oled.md
title: 电致三重态融合（TTF）与低压上转换深蓝器件
aliases:
  - TTF 蓝光荧光掺杂与电致上转换 OLED
  - 三重态湮灭电致发光中的深陷阱与双层分工
keywords:
  - TTF
  - UC-OLED
  - 三重态融合
  - 深陷阱
  - 开启电压
  - Hyper-TTF
---

# 电致三重态融合（TTF）与低压上转换深蓝器件

## 简介

::: wiki-intro
在电致发光三重态融合（TTF，亦称 TTA／UC-OLED）蓝光器件中，多重共振窄带分子常作为低浓度荧光终端掺杂剂捕获融合产生的单重态激子。与 TADF 超荧光不同，TTF 体系理论内量子效率上限受双分子融合自旋统计约束，且终端能级一旦形成深载流子陷阱，会直接推高亚带隙开启电压。[^1][^2][^3]
:::

::: wiki-infobox
- 器件机制：双发光层复合／融合空间分离（Hyper-TTF）、亚带隙低压上转换 OLED、商用型 TTF 窄带终端
- 关键诊断量：掺杂前后 J–V–L 开启电压漂移、双层与单层供体排序反转、脉冲重复率与磁电致发光判据
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [PPCbz 供体](/molecules/WIKI-ED500E5CACD4DA4727FB) |
| 分子与性质 | [PPtCbz 供体](/molecules/WIKI-C922982A8E2D216CC38B) |
| 分子与性质 | [tB-CZ2CO](/molecules/WIKI-7036EB62A50E7F2C71D8) |
| 分子与性质 | [tB-DABNA](/molecules/WIKI-93ACD527C76945C0BA6D) |
| 分子与性质 | [BD-2（SID P-215）](/molecules/WIKI-A1473CCD1E456AA60AE9) |

## 终端掺杂深陷阱对开启电压的抬升与双层 Hyper-TTF 排序反转

[[shui-2025-uc-deep-blue|Shui 等的上转换深蓝 OLED 研究]]揭示了多重共振掺杂剂在低压 TTA 上转换架构中的电荷俘获门槛：未掺杂主体约在 1.5 V 亚带隙电压下开启，而掺入 0.5% tB-DABNA 或 ν-DABNA 后因引入深载流子陷阱，开启电压跃升至 3.3 V 和 4.1 V；改用能级匹配的 tB-CZ2CO 则保持 1.5 V 低开启电压，同时输出 447 nm／20 nm、CIE (0.148, 0.07) 的窄带深蓝光。[[chu-2025-hyper-ttf|Chu 等的双发光层 Hyper-TTF 研究]]则把电荷复合区与三重态融合区拆入相邻两层，使芘咔唑供体 PPCbz 与 PPtCbz 的效率排名发生反转：纯膜 N 组峰值 EQE 为 6.1% 对 8.7%，单层掺 DPaNIF 的 D 组为 9.3% 对 10.1%，切换为双层 H 组后反转为 16.1% 对 10.5%（5,000 cd/m² 下仍保持 14.8% 对 9.1%）。在工业标准单层 TTF 荧光架构中，[[lee-bd-ttf-sid|SID 2025 P-215 报告的 t-DABNA、BD-1 与 BD-2]] 峰值 EQE 稳定在 8.1%、8.0%、7.9%（1,000 cd/m² 下为 8.0%、7.9%、7.7%，BD-2 在 100 cd/m² 下为 458 nm／22.8 nm；注意该文表 3 的 2% 与正文 3 wt% 浓度表述不一致，保留差异不强行合并）。[^2][^4][^1][^5][^3]

| 器件类型与材料对比 | 架构或掺杂变量 | 开启电压或效率表现 | 归档与机理边界 | 来源 |
|---|---|---|---|---|
| UC-OLED + 0.5% tB-DABNA／ν-DABNA | 单层 TTA 上转换掺杂 | 开启电压由 1.5 V 升至 3.3 V／4.1 V | 深陷阱阻碍载流子输运，破坏亚带隙开启 | [^2] |
| UC-OLED + tB-CZ2CO | 能级匹配窄带深蓝终端 | 保持 1.5 V 开启；EL 447 nm／20 nm，CIE (0.148, 0.07) | 开启电压不代表高亮度工作电压，须分列 | [^4] |
| PPCbz 对 PPtCbz（N → D → H 组） | 纯膜 → 单层掺杂 → 双层 Hyper-TTF | 峰值 EQE：6.1%／8.7% → 9.3%／10.1% → 16.1%／10.5% | 5,000 cd/m² H 组 14.8%／9.1%；排名随层结构反转 | [^1][^5] |
| t-DABNA／BD-1／BD-2（SID P-215） | 传统蓝光 TTF 窄带终端 | 峰值 EQE 8.1%／8.0%／7.9%；1,000 cd/m² 8.0%／7.9%／7.7% | 勿与超荧光 30%+ EQE 混排；表 3 浓度异文待查 | [^3] |

## 延迟电致发光中 TADF 与 TTA 通道的辨识准则

当 TADF 分子进入湮灭体系（例如[[tadf-review-czdba-tta|综述整理的 CzDBA 与 1% 红荧烯敏化–湮灭接力案例]]）或窄带分子自身出现微秒延迟信号时，[[triplet-states-mechanisms-review|三重态利用路径综述]]与[[karthik-bt-dbip-rtp-preprint|BT-DBIP 多时间窗发射研究]]强调不能仅凭延迟衰减曲线指认机制：必须联合激发光强幂律斜率、变温光谱、脉冲电致发光重复频率依赖或磁电致发光特征，把单分子热活化 RISC 与双分子三重态湮灭分开归档。[^6][^7]

::: wiki-related
- [[chu-2025-hyper-ttf|芘咔唑三重态供体在双发光层中的效率排序反转]]
- [[shui-2025-uc-deep-blue|上转换 OLED 中深蓝掺杂剂与开启电压]]
- [[lee-bd-ttf-sid|BD-1 与 BD-2 的 TTF 器件色纯度和浓度标记]]
- [[tadf-review-czdba-tta|CzDBA 在三重态湮灭体系中承担什么角色]]
- [[triplet-states-mechanisms-review|三重态利用路径导读｜磷光、TADF 与三重态湮灭]]
- [[karthik-bt-dbip-rtp-preprint|BT-DBIP 的室温磷光与纳秒荧光]]
:::

::: wiki-sources
[^1]: 芘咔唑三重态供体在双发光层中的效率排序反转，[电子页 6，Table 2：N、D、H 三组器件在各亮度下的效率](../raw/imports/papers/chu-2025-hyper-ttf.pdf#page=6)。
[^2]: 上转换 OLED 中深蓝掺杂剂与开启电压，[电子页 3，图 2：未掺杂与 tB-DABNA、ν-DABNA 掺杂开启电压对比](../raw/imports/papers/shui-2025-uc-deep-blue.pdf#page=3)。
[^3]: BD-1 与 BD-2 的 TTF 器件色纯度和浓度标记，[电子页 3，表 2、表 3 与正文浓度表述对照](../raw/imports/papers/lee-bd-ttf-sid.pdf#page=3)。
[^4]: 上转换 OLED 中深蓝掺杂剂与开启电压，[电子页 6，结论：tB-CZ2CO 器件 1.5 V 开启与 447 nm／20 nm 深蓝指标](../raw/imports/papers/shui-2025-uc-deep-blue.pdf#page=6)。
[^5]: 芘咔唑三重态供体在双发光层中的效率排序反转，[电子页 1，摘要：复合区与融合区双层分工设计](../raw/imports/papers/chu-2025-hyper-ttf.pdf#page=1)。
[^6]: CzDBA 在三重态湮灭体系中承担什么角色，[电子页 70，CzDBA 与 1% 红荧烯敏化–湮灭器件与磁电致发光引文](../raw/imports/papers/tadf-review-czdba-tta.pdf#page=70)。
[^7]: 三重态利用路径导读，[电子页 12，三重态湮灭延迟荧光与激发强度依赖判据](../raw/imports/papers/triplet-states-mechanisms-review.pdf#page=12)。
:::
