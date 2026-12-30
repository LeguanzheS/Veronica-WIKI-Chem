---
page_id: nudabna-sensitizer-brightness.md
kind: entry
title: 固定 ν-DABNA，敏化收益会随亮度改变吗？
description: 先用同篇的无敏化剂对照计算增益，再检查两种铱配合物在高亮度下的排序与跨论文比较边界。
aliases:
- ν-DABNA 敏化增益
- 终端发射体与亮度
keywords:
- ν-DABNA
- 铱敏化
- 效率滚降
- 色坐标
- 浓度
legacy_kind: topic
---

# 固定 ν-DABNA，敏化收益会随亮度改变吗？


[[research-discovery|研究专题]] · [[energy-transfer|能量转移]] · [[eqe-ranking-lifetime|效率排名和寿命]]

**同一种终端分子并不能保证两套配方发出相同的蓝光。** 下面这组同篇对照中，加入敏化剂后 1,000 cd/m² 下的 EQE 提升幅度比峰值增益更大，但 CIE y 也随之改变。

## 第一组，固定终端浓度后算增益

[[ir-mfcp-dabna|f-Ir(mfcp)₃ 研究]] 给出含与不含铱敏化剂的器件。最后一列按指定亮度效率除以各自峰值计算。[^mf]

|敏化剂|ν-DABNA|峰位|CIE y|峰值 EQE|1,000 cd/m² EQE|保持率|
|---|---:|---:|---:|---:|---:|---:|
|无|1 wt%|473 nm|0.13|13.2%|3.72%|28.2%|
|f-Ir(mfcp)₃|1 wt%|473 nm|0.18|16.7%|11.4%|68.3%|
|f-Ir(mfcp)₃|2 wt%|474 nm|0.17|15.5%|10.3%|66.5%|

前两行的峰值相差 3.5 个百分点，1,000 cd/m² 下相差 7.68 个百分点。保持 473 nm 的峰位并未保持色坐标。要判断效率收益是否伴有残余敏化剂发光，需要对照归一化谱的长波侧和不同驱动下的谱形，不能只看峰位。[^mf]

## 第二组，两个敏化剂的排序随亮度改变

在 [[wu-cf3-ir-high-brightness|tBuCz-CF₃ 异构体研究]] 中，ν-DABNA 固定为 1%，两种敏化剂均为 5%。两组都报告 472 nm 发射和 CIE y 为 0.233，光谱和色坐标按 10 mA/cm² 记录。[^cf]

|敏化剂|峰值 EQE|10,000 cd/m²|50,000 cd/m²|
|---|---:|---:|---:|
|间位|29.50%|22.08%|16.03%|
|对位|29.78%|20.34%|13.72%|
|间位减对位（百分点）|−0.28|+1.74|+2.31|

峰值差较小，未见足以判断差异显著性的误差数据。两个指定亮度点均有利于间位配方。对位器件的最高亮度只有 83,474 cd/m²，故没有继续比较 100,000 cd/m²。两组没有无敏化剂基线，能回答的是配方排序，不能算出加入敏化剂的净增益。[^cf]

## 选绝对效率还是选保持率

[[dmac-dps-single-layer|DMAC-DPS 单层器件]] 使用 0.5% ν-DABNA，从峰值 21.1% 到 1,000 cd/m² 的 18.9%，保留约 89.6%。[[ir-ct9ax-dabna|f-ct9ax 敏化器件]] 使用 1 wt% ν-DABNA，对应 31.9% 和 20.9%，保留约 65.5%。前者的保持率更高，后者在指定亮度下的绝对效率更高。两篇的主体、层结构和掺杂比例不同，这一比较不能分离敏化剂本身的作用。[[pton-bi-cn-psf|PtON-BI-CN 研究]] 采用的是 o-Tol-ν-DABNA-Me，另作衍生物对照。[^single][^ct][^pt]

## 下一步怎样区分色谱变化和湮灭损失

将无敏化剂、间位和对位三组放在相同主体和层结构下，先固定终端浓度，再分别按同亮度和同电流密度采集光谱与瞬态衰减。若固定电流后排序变化消失，先检查电流与亮度的转换及光谱变化。若差异仍在，再检验激子密度和湮灭通道。以上是实验建议，现有表格不足以给出机制归因。

## 来源与计算边界

[^mf]: [无敏化剂及两档终端浓度，电子页 10](/moegirl-demo/raw-assets/papers/ir-mfcp-dabna.pdf#page=10)。
[^cf]: [高亮度器件表，含脚注 c、d 和 h](/moegirl-demo/raw-assets/papers/wu-cf3-ir-high-brightness.pdf#page=9)。
[^single]: [单层器件，电子页 4](/moegirl-demo/raw-assets/papers/dmac-dps-single-layer.pdf#page=4)。
[^ct]: [铱敏化剂比例](/moegirl-demo/raw-assets/papers/ir-ct9ax-dabna.pdf#page=17)及[峰值和工作亮度效率](/moegirl-demo/raw-assets/papers/ir-ct9ax-dabna.pdf#page=18)。
[^pt]: [铂敏化体系的终端发射体](/moegirl-demo/raw-assets/papers/pton-bi-cn-psf.pdf#page=3)。
