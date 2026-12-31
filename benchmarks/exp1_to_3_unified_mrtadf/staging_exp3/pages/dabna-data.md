---
page_id: dabna-data
title: DABNA 家族跨文献多条件光物理、器件与计算台账
kind: dataset
---
## Round 1 · 原始薄膜与亮度条件器件（Hatakeyama 2016）
- [[hatakeyama-2016]] · DABNA-1（77 K EtOH）：ΔE_ST = 0.15 eV；1 wt% mCBP 薄膜：PL 460 nm / FWHM 30 nm，Φ_PL = 88%，ΔE_ST = 0.18 eV，k_RISC = 1.0 × 10⁴ s⁻¹（[Table 1](../../sources/hatakeyama-2016.pdf#page=3)）。
- [[hatakeyama-2016]] · DABNA-1（1 wt% mCBP OLED）：EQE_max = 13.5% @ 0.6 cd/m²；DABNA-2（1 wt% mCBP OLED）：EQE = 20.2% @ 3.2 cd/m²，13.4% @ 100 cd/m²（[Fig. 3](../../sources/hatakeyama-2016.pdf#page=4)）；DABNA-2（5 wt% mCBP OLED）：EQE = 14.8% @ 100 cd/m²，EL 471 nm（[Note 27](../../sources/hatakeyama-2016.pdf#page=5)）。

## Round 2 · 氧桥稠合蓝光与寿命条件（Tanaka 2021）
- [[tanaka-2021-dabna-ome]] · ν-DABNA-O-Me（1 wt% DOBNA-Tol OLED）：EL 465 nm / FWHM 23 nm，EQE_max = 29.5%，EQE_1000 = 26.9%（[Fig. 4](../../sources/tanaka-2021-dabna-ome.pdf#page=3)），LT50 = 314 h @ L0 = 100 cd/m²（[寿命正文](../../sources/tanaka-2021-dabna-ome.pdf#page=4)）。

## Round 3 · 重原子 B/N/Se 薄膜动力学与双角色器件（Hu 2022）
- [[hu-2022-bnsese-preprint]] · BNSSe / BNSeSe（1 wt% DMIC-TRZ 薄膜）：k_RISC = 6.0 × 10⁵ / 2.0 × 10⁶ s⁻¹（[电子页 4](../../sources/hu-2022-bnsese-preprint.pdf#page=4)）。
- [[hu-2022-bnsese-preprint]] · 器件 D（1 wt% BNSeSe 终端，DMIC-TRZ）：EL 512 nm / 48 nm，EQE_max = 36.8%，EQE_1000 = 34.0%；器件 E（25 wt% BNSeSe 敏化 1 wt% BN3）：EQE_max = 40.5%，EQE_1000 = 32.4%（[Table 2](../../sources/hu-2022-bnsese-preprint.pdf#page=5)）。

## Round 4 · 激发态动力学计算与实验数据复用防重（Shizu & Kaji 2022）
- [[shizu-2022]] · DABNA-1（EOM-CCSD/TPSSh 原始能隙 ΔE(T₂−T₁)=252 meV）：k_RISC(calc, raw) = 1.7 × 10³ s⁻¹；能隙修正（ΔE(T₂−T₁)=192 meV）：k_RISC(calc, corr) = 1.9 × 10⁴ s⁻¹（[Table 1](../../sources/shizu-2022.pdf#page=3)）。
- `[data-reuse -> hatakeyama-2016]`：Table 1 同列引用的实验值 `1.0 × 10⁴ s⁻¹` 指向 [[hatakeyama-2016]] `R1-04`，不新增独立实验计数。

## Round 5 · 实验光谱能隙 vs. TD-DFT vs. 双激发波函数方法（Hall 2022）
- [[hall-2022-correlation]] · DABNA-1：TD-B3LYP/6-31G(d) 垂直 ΔE_ST = 0.49 eV vs. SCS-CC2/cc-pVDZ ΔE_ST = 0.16 eV（对照 [[hatakeyama-2016]] 实测 0.18 eV，[Table 1–2](../../sources/hall-2022-correlation.pdf#page=22)）。
- [[hall-2022-correlation]] · DABNA-2：TD-B3LYP/6-31G(d) ΔE_ST = 0.42 eV vs. SCS-CC2/cc-pVDZ ΔE_ST = 0.14 eV；35 分子集 MAD：SCS-CC2 = 0.04 eV vs. TD-B3LYP = 0.29 eV / TD-PBE0 = 0.35 eV（[Table 1](../../sources/hall-2022-correlation.pdf#page=15)）。
