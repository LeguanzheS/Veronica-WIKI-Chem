---
page_id: polariton-strong-coupling.md
title: 光腔强耦合与极化激元发光
aliases:
  - 分子极化激元
  - 微腔强耦合发光
keywords:
  - 强耦合
  - 极化激元
  - 光腔
  - DABNA-2
  - 聚集陷阱
---

# 光腔强耦合与极化激元发光

## 简介

::: wiki-intro
将有机发光层置于高反射金属微腔中，当激子跃迁与腔光子模式的交换速率超过各自损耗，体系形成上、下极化激元杂化态。分析腔内延迟发光时，需要把腔模失谐、温度区间、薄膜聚集陷阱与耦合分子数分开记录。[^1][^2]
:::

::: wiki-infobox
- 研究对象：微腔强耦合下的激子与极化激元态
- 核心变量：失谐量、温区、薄膜聚集态与耦合分子数
:::

| 查阅内容 | 分子与工具 |
|---|---|
| 分子与性质 | [DABNA-2](/molecules/LIB-5512FEB79E823C50) |

## 温度平台与版本编号核对

[[yu-dabna2-polariton|Yu 等的 DABNA-2 银镜微腔实验]]将纯膜夹在两面银镜之间调节下极化激元与三重态的相对位置。正式发表版在腔 3 的 77–150 K 区间测得延迟发射速率对倒温度近似零斜率，继续升温后出现活化能约 213 meV 的热激活支路；作者手稿将该平台标为腔 2、77–125 K，两版实为同一研究，不能计作两次独立实验。低温区的无势垒通道指向下极化激元态，不能写成裸分子在室温下具有零单三重态能隙。[^1][^3][^4]

| 文献与腔体系 | 样品构成 | 关键观测或模型边界 | 来源 |
|---|---|---|---|
| Yu 等（正式版腔 3） | DABNA-2 纯膜／双银镜 | 77–150 K 速率近似无温度依赖；高温支路活化能 213 meV | [^3] |
| Mony 等 | 20 mg/mL 旋涂 DABNA-2 纯膜／40 nm 顶银镜 | 延迟通道先形成三重态聚集陷阱，再讨论向极化激元态转移 | [^5][^6] |
| Siltanen 等 | DABNA-2 强耦合动力学模型 | 耦合分子数 N 很小时预测 RISC 增强，大 N 下转向 TTA 竞争 | [^2] |

## 聚集陷阱与大分子数极限

纯膜强耦合所需的较高色团密度同时容易引入激基缔合物或聚集陷阱。[[mony-trap-polariton|Mony 等的时间分辨腔实验]]区分了瞬时与延迟两个时间窗：瞬时聚集发射减弱可能来自布居竞争，而延迟窗口先观测到三重态聚集陷阱，无法简单归结为单分子三重态直接跃迁。[[siltanen-polariton-oled|Siltanen 等的极化激元 OLED 理论分析]]进一步指出，单分子耦合强度随参与耦合的分子数 N 稀释，大 N 条件下三重态融合（TTA）与单重态湮灭（SSA）可能主导器件行为；理论预测的机制切换不能直接填作实测薄膜 RISC 速率。对照[[cho-2023-oqao-optical-cavity|OQAO(mes)₂ 光腔动力学]]与[[zhao-pson-cavity|磷光敏化微腔器件]]时，应分别保留掺杂浓度、失谐条件与驱动电流密度。[^5][^6][^2]

::: wiki-related
- [[yu-dabna2-polariton|Yu 等 · DABNA-2 强耦合下的温度窗口]]
- [[mony-trap-polariton|强耦合下的聚集陷阱与极化激元发光]]
- [[siltanen-polariton-oled|极化激元 OLED 中的 RISC 与三重态湮灭竞争]]
- [[top-emitting-oled|顶发射 OLED]]
:::

::: wiki-sources
[^1]: Yu 等 · DABNA-2 强耦合下的温度窗口，[电子页 2，材料选择与银镜腔结构](../raw/imports/papers/yu-dabna2-polariton.pdf#page=2)。
[^2]: 极化激元 OLED 中的 RISC 与三重态湮灭竞争，[电子页 7，DABNA-2 耦合分子数 N 与竞争过程](../raw/imports/papers/siltanen-polariton-oled.pdf#page=7)。
[^3]: Yu 等 · DABNA-2 强耦合下的温度窗口，[电子页 5，腔 3 温区与 213 meV 热激活支路](../raw/imports/papers/yu-dabna2-polariton.pdf#page=5)。
[^4]: Yu 等作者手稿对照，[电子页 6，手稿腔 2 温区标注](../raw/imports/papers/yu-dabna2-polariton-version-1418.pdf#page=6)。
[^5]: 强耦合下的聚集陷阱与极化激元发光，[电子页 2，DABNA-2 纯膜旋涂与银镜参数](../raw/imports/papers/mony-trap-polariton.pdf#page=2)。
[^6]: 强耦合下的聚集陷阱与极化激元发光，[电子页 6，瞬时与延迟通道的机制边界](../raw/imports/papers/mony-trap-polariton.pdf#page=6)。
:::
