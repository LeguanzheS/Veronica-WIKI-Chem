# Multi-Model Cross-Document Blind Chemistry QA Benchmark Package (Google Gemini + OpenAI GPT + Anthropic Claude — All 253 Valid Runs)

This self-contained delivery package archives the **latest 3-family, 9-model, 3-arm strictly isolated blind cross-document QA benchmark (`253` valid runs total)** conducted on the **unified 1,071-paper MR-TADF chemical literature corpus** (`26,417` electronic PDF pages in the read-only raw archive layer; `1,369` Markdown entries in the upper VeronicaWIKI layer at `27.7×` text compression linked via `#page=N` page anchors), together with the **standalone high-resolution publication figures and ACS JCIM TOC graphic**.

> **Package Purity Note**: This archive contains strictly the latest unified **253-run 3-family (Gemini + GPT + Claude) benchmark** and **final standalone publication figures** (excluding all legacy pre-experiment folders, legacy 96-pt `Exp 4A` scripts, and upstream crop/audit directories), assembled in strict read-only mode without modifying or deleting any existing files on disk.

---

## 1. Executive Headline Metrics

- **Model Families & Tiers**: **3 Frontier Model Families × 3 Capability Tiers = 9 Evaluated Models**
  - **Google Gemini (`108` runs)**: `Gemini-Flash-Lite`, `Gemini-Flash`, `Gemini-Pro` (3 models × 4 questions × 3 arms × 3 independent repeats = `108` runs)
  - **OpenAI GPT (`108` runs)**: `GPT-6-Luna`, `GPT-6.2-Sol`, `GPT-6.3-Astra` (3 models × 4 questions × 3 arms × 3 independent repeats = `108` runs)
  - **Anthropic Claude (`37` external cross-family validation runs)**: `Claude-Sonnet-5.5-Low` (`19` runs: full `rep1` `Q1–Q4` `65`-checkpoint sweep + `7` `rep2` repeatability verification runs), `Claude-Sonnet-5.5-High` (`9` balanced runs across `Q1–Q3`, `49` checkpoints/arm), and `Claude-Opus-5.5-High` (`9` balanced runs across `Q1–Q3`, `49` checkpoints/arm)
- **Total Valid Blind Runs**: **`253`** (`108 + 108 + 37 = 253`)
- **Total Audited Read-Only Tool Calls**: **`3,290`**
- **Protocol / Channel-Isolation Violations**: **`0` (100% Zero-Violation Audit)**
- **Total Automated Checkpoint Evaluations**: **`4,116`**
- **Cumulative Token Usage**: **`35,482,086`** input tokens and **`5,392,867`** output tokens

---

## 2. Package Directory Map

```text
最新多模型盲测实验资料包_含Gemini_GPT_Claude_20261223/
├── README_实验资料包总览与三大家族253场结果.md          # Comprehensive Chinese overview & 9-model summary tables
├── README_MultiModel_253Runs_Overview_EN.md             # Comprehensive English overview & 9-model summary tables
├── 01_汇总表格与三大家族对比图/
│   ├── 三大家族9模型汇总表_Summary_9Models_3Families.csv # [UTF-8 BOM] 27 rows (9 models x 3 arms) summary table
│   ├── 全部253场逐场明细表_All_253_Runs_Detail.csv       # [UTF-8 BOM] 253 rows run-by-run detail ledger with relative paths
│   ├── multi_model_253runs_summary.json                 # Clean JSON summary of all 253 runs
│   └── fig_3families_9models_253runs_en.png             # [300 DPI All-English] 3-panel plot covering Gemini + GPT + Claude (253 runs)
├── 02_测试题目_三通道提示词与评分脚本/
│   ├── 四道跨文献盲测题与65个评分核验点说明.md           # Verbatim Q1-Q4 prompts, 3 arm system rules & all 65 checkpoints (25+20+20)
│   ├── unified_scorer.py                                # Canonical LaTeX/Unicode scorer & read-only trace/transcript auditor
│   ├── workflow_gemini_multi_tier.py                    # Google Gemini 3-tier multi-repeat blind evaluation workflow
│   ├── run_gpt_multi_tier_repeats.py                    # OpenAI GPT 3-tier multi-repeat ephemeral codex-cli runner
│   ├── run_claude_multi_tier_repeats.py                 # Anthropic Claude 3-tier isolated read-only corpus runner
│   └── aggregate_multi_model_results.py                 # Deterministic 253-run aggregator & statistical analyzer
├── 03_三大家族253场原始问答记录_runs/
│   ├── gemini/                                          # 108 valid run folders (answer.md + meta.json)
│   ├── gpt/                                             # 108 valid run folders (answer.md + meta.json + trace.jsonl)
│   └── claude/                                          #  37 valid run folders (answer.md + meta.json)
└── 04_论文单独上传配图与TOC摘要图/
    ├── toc_graphic.tiff                                 # ACS JCIM TOC graphic (3.25 x 1.75 in @ 600 DPI, LZW TIFF)
    ├── toc_graphic.png                                  # ACS JCIM TOC graphic (3.25 x 1.75 in @ 600 DPI, PNG)
    ├── fig01.png .. fig09.png                           # 9 standalone 300-DPI all-English manuscript figures
    └── manifest.json                                    # Dimensions, DPI, and SHA-256 checksum manifest
```

---

## 3. Complete Summary Tables Across All 9 Models & 3 Families (253 Valid Runs)

### 3.1 Google Gemini Family (`108` Runs: 3 Tiers × 4 Questions × 3 Arms × 3 Repeats, `65` Checkpoints/Sweep)

| Model | Tier | Channel (Arm) | D1 Paper Recall (25 pts) | D2 Macro & Conditions (20 pts) | D3 Deep Sub-Tables (20 pts) | Overall Accuracy Mean ± SD (Sweep Hits/65) | Mean Input Tokens ± SD (Δ vs. Arm A) | Mean Tool Calls |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Gemini-Flash-Lite** | Tier 1 (Light) | Arm A: PDF-Only | 24.0 ± 6.9% | 26.7 ± 7.6% | 18.3 ± 5.8% | **23.1 ± 6.2%** (`19/15/11`/65) | 213,500 ± 51,005 (+0.0%) | 66.7 |
| **Gemini-Flash-Lite** | Tier 1 (Light) | Arm B: Wiki-Only | 69.3 ± 4.6% | 58.3 ± 7.6% | 1.7 ± 2.9% | **45.1 ± 3.6%** (`28/32/28`/65) | 309,235 ± 206,446 (+44.8%) | 101.7 |
| **Gemini-Flash-Lite** | Tier 1 (Light) | Arm C: Wiki + #page=N | 53.3 ± 10.1% | 43.3 ± 2.9% | 11.7 ± 10.4% | **37.4 ± 6.2%** (`22/22/29`/65) | 166,079 ± 21,955 (-22.2%) | 43.3 |
| **Gemini-Flash** | Tier 2 (Mid-Tier) | Arm A: PDF-Only | 84.0 ± 0.0% | 80.0 ± 5.0% | 90.0 ± 5.0% | **84.6 ± 3.1%** (`53/57/55`/65) | 596,357 ± 23,944 (+0.0%) | 122.3 |
| **Gemini-Flash** | Tier 2 (Mid-Tier) | Arm B: Wiki-Only | 100.0 ± 0.0% | 95.0 ± 5.0% | 8.3 ± 2.9% | **70.3 ± 1.8%** (`45/45/47`/65) | 355,988 ± 1,110 (-40.3%) | 69.0 |
| **Gemini-Flash** | Tier 2 (Mid-Tier) | Arm C: Wiki + #page=N | 100.0 ± 0.0% | 95.0 ± 5.0% | 85.0 ± 5.0% | **93.8 ± 3.1%** (`63/59/61`/65) | 473,713 ± 54,638 (-20.6%) | 98.7 |
| **Gemini-Pro** | Tier 3 (Flagship) | Arm A: PDF-Only | 84.0 ± 4.0% | 78.3 ± 2.9% | 85.0 ± 5.0% | **82.6 ± 0.9%** (`54/54/53`/65) | 539,149 ± 79,940 (+0.0%) | 105.7 |
| **Gemini-Pro** | Tier 3 (Flagship) | Arm B: Wiki-Only | 100.0 ± 0.0% | 93.3 ± 5.8% | 23.3 ± 2.9% | **74.4 ± 2.4%** (`47/48/50`/65) | 482,133 ± 56,221 (-10.6%) | 76.3 |
| **Gemini-Pro** | Tier 3 (Flagship) | Arm C: Wiki + #page=N | 100.0 ± 0.0% | 93.3 ± 7.6% | 88.3 ± 10.4% | **94.4 ± 1.8%** (`62/62/60`/65) | 476,593 ± 61,103 (-11.6%) | 86.0 |

### 3.2 OpenAI GPT Family (`108` Runs: 3 Tiers × 4 Questions × 3 Arms × 3 Repeats, `65` Checkpoints/Sweep)

| Model | Tier | Channel (Arm) | D1 Paper Recall (25 pts) | D2 Macro & Conditions (20 pts) | D3 Deep Sub-Tables (20 pts) | Overall Accuracy Mean ± SD (Sweep Hits/65) | Mean Input Tokens ± SD (Δ vs. Arm A) | Mean Tool Calls |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **GPT-6-Luna** | Tier 1 (Light) | Arm A: PDF-Only | 16.0 ± 4.0% | 16.7 ± 5.8% | 6.7 ± 7.6% | **13.3 ± 2.4%** (`10/9/7`/65) | 200,190 ± 28,534 (+0.0%) | 6.7 |
| **GPT-6-Luna** | Tier 1 (Light) | Arm B: Wiki-Only | 29.3 ± 16.7% | 31.7 ± 7.6% | 0.0 ± 0.0% | **21.0 ± 8.7%** (`12/20/9`/65) | 278,573 ± 25,118 (+39.2%) | 10.3 |
| **GPT-6-Luna** | Tier 1 (Light) | Arm C: Wiki + #page=N | 46.7 ± 16.2% | 40.0 ± 13.2% | 10.0 ± 17.3% | **33.3 ± 10.5%** (`27/14/24`/65) | 373,857 ± 61,779 (+86.8%) | 12.3 |
| **GPT-6.2-Sol** | Tier 2 (Mid-Tier) | Arm A: PDF-Only | 73.3 ± 2.3% | 66.7 ± 12.6% | 75.0 ± 0.0% | **71.8 ± 4.7%** (`50/44/46`/65) | 935,807 ± 75,916 (+0.0%) | 19.7 |
| **GPT-6.2-Sol** | Tier 2 (Mid-Tier) | Arm B: Wiki-Only | 93.3 ± 2.3% | 95.0 ± 0.0% | 15.0 ± 0.0% | **69.7 ± 0.9%** (`46/45/45`/65) | 806,820 ± 27,029 (-13.8%) | 23.3 |
| **GPT-6.2-Sol** | Tier 2 (Mid-Tier) | Arm C: Wiki + #page=N | 86.7 ± 2.3% | 88.3 ± 7.6% | 83.3 ± 7.6% | **86.2 ± 4.1%** (`55/59/54`/65) | 837,957 ± 70,224 (-10.5%) | 20.0 |
| **GPT-6.3-Astra** | Tier 3 (Flagship) | Arm A: PDF-Only | 84.0 ± 4.0% | 86.7 ± 10.4% | 95.0 ± 5.0% | **88.2 ± 3.2%** (`58/55/59`/65) | 1,593,519 ± 164,136 (+0.0%) | 38.7 |
| **GPT-6.3-Astra** | Tier 3 (Flagship) | Arm B: Wiki-Only | 98.7 ± 2.3% | 100.0 ± 0.0% | 36.7 ± 5.8% | **80.0 ± 2.7%** (`50/53/53`/65) | 897,126 ± 56,524 (-43.7%) | 30.7 |
| **GPT-6.3-Astra** | Tier 3 (Flagship) | Arm C: Wiki + #page=N | 96.0 ± 0.0% | 98.3 ± 2.9% | 96.7 ± 5.8% | **96.9 ± 1.5%** (`64/63/62`/65) | 1,077,874 ± 128,369 (-32.4%) | 40.3 |

### 3.3 Anthropic Claude Cross-Family Validation (`37` Valid Runs Across 3 Tiers, `0` Violations)

| Model (Total Runs) | Tier | Balanced Scope | Channel (Arm) | D1 Paper Recall | D2 Macro & Conditions | D3 Deep Sub-Tables | Overall Accuracy (Hits) | Sweep Input Tokens (Δ vs. Arm A) | Tool Calls |
| :--- | :--- | :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Claude-Sonnet-5.5-Low** (`n=19`) | Tier 1 (Low-Thinking) | Q1–Q4 (65 pts) | Arm A: PDF-Only | 8/25 (32.0%) | 7/20 (35.0%) | 9/20 (45.0%) | **36.9%** (`24/65`) | 175,529 (+0.0%) | 21 |
| **Claude-Sonnet-5.5-Low** (`n=19`) | Tier 1 (Low-Thinking) | Q1–Q4 (65 pts) | Arm B: Wiki-Only | 21/25 (84.0%) | 16/20 (80.0%) | 0/20 (0.0%) | **56.9%** (`37/65`) | 207,895 (+18.4%) | 28 |
| **Claude-Sonnet-5.5-Low** (`n=19`) | Tier 1 (Low-Thinking) | Q1–Q4 (65 pts) | Arm C: Wiki + #page=N | 24/25 (96.0%) | 19/20 (95.0%) | 13/20 (65.0%) | **86.2%** (`56/65`) | 343,415 (+95.6%) | 33 |
| **Claude-Sonnet-5.5-High** (`n=9`) | Tier 2 (High-Thinking Sonnet) | Q1–Q3 (49 pts) | Arm A: PDF-Only | 16/19 (84.2%) | 12/15 (80.0%) | 10/15 (66.7%) | **77.6%** (`38/49`) | 564,246 (+0.0%) | 55 |
| **Claude-Sonnet-5.5-High** (`n=9`) | Tier 2 (High-Thinking Sonnet) | Q1–Q3 (49 pts) | Arm B: Wiki-Only | 19/19 (100.0%) | 15/15 (100.0%) | 2/15 (13.3%) | **73.5%** (`36/49`) | 348,210 (-38.3%) | 35 |
| **Claude-Sonnet-5.5-High** (`n=9`) | Tier 2 (High-Thinking Sonnet) | Q1–Q3 (49 pts) | Arm C: Wiki + #page=N | 18/19 (94.7%) | 15/15 (100.0%) | 13/15 (86.7%) | **93.9%** (`46/49`) | 488,388 (-13.4%) | 60 |
| **Claude-Opus-5.5-High** (`n=9`) | Tier 3 (Flagship High-Thinking Opus) | Q1–Q3 (49 pts) | Arm A: PDF-Only | 16/19 (84.2%) | 12/15 (80.0%) | 9/15 (60.0%) | **75.5%** (`37/49`) | 465,018 (+0.0%) | 43 |
| **Claude-Opus-5.5-High** (`n=9`) | Tier 3 (Flagship High-Thinking Opus) | Q1–Q3 (49 pts) | Arm B: Wiki-Only | 19/19 (100.0%) | 15/15 (100.0%) | 1/15 (6.7%) | **71.4%** (`35/49`) | 396,328 (-14.8%) | 32 |
| **Claude-Opus-5.5-High** (`n=9`) | Tier 3 (Flagship High-Thinking Opus) | Q1–Q3 (49 pts) | Arm C: Wiki + #page=N | 18/19 (94.7%) | 13/15 (86.7%) | 11/15 (73.3%) | **85.7%** (`42/49`) | 350,098 (-24.7%) | 38 |

- **`Claude-Sonnet-5.5-Low` Repeatability Check (`rep1` vs. `rep2` on balanced `Q1–Q2`, `34` checkpoints/arm)**:
  - `Arm A (PDF-Only)`: `32.4%` vs. `32.4%`
  - `Arm B (Wiki-Only)`: `64.7%` vs. `61.8%`
  - `Arm C (Wiki + #page=N)`: `79.4%` vs. `73.5%` (plus `rep2 Q3 Arm A`, totaling `12 + 6 + 1 = 19` valid runs).
