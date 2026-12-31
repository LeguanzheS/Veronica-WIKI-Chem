"""Deterministic aggregator & statistical analyzer for the 253-run cross-family
(Gemini + GPT + Claude) × multi-tier × multi-repeat 3-arm blind chemistry QA benchmark.

Produces `multi_model_253runs_summary.json` with:
  - 216-run balanced 6-model × 3-repeat × 4-question × 3-arm core factorial matrix
    (`Mean ± SD` across 3 independent 65-checkpoint sweeps per model-arm pair,
    totaling 3,900 checkpoint evaluations in core factorial + 601 in Claude validation = 4,501 CPs)
  - 37-run Anthropic Claude 3-tier external cross-family validation summary
    (`claude-sonnet-5-5-low` complete 12/12 rep1 65-CP sweep + 7 rep2 cells;
    `claude-sonnet-5-5-high` balanced 9/9 Q1-Q3 49-CP sweep;
    `claude-opus-5-5-high` balanced 9/9 Q1-Q3 49-CP sweep)
  - Zero-violation audit ledger across all 253 runs and total tool calls.
"""
from __future__ import annotations

import json
import pathlib
import statistics
import sys

ROOT = pathlib.Path(__file__).resolve().parent
RUNS = ROOT / "runs"
OUT_JSON = ROOT / "multi_model_253runs_summary.json"

sys.path.insert(0, str(ROOT))
import unified_scorer as us

ARMS = ["ArmA_PDF_only", "ArmB_Wiki_only", "ArmC_Wiki_plus_PDF"]
QIDS = ["Q1", "Q2", "Q3", "Q4"]


def summarize_multi_model(write_json: bool = True) -> dict:
    records = []
    for mf in sorted(RUNS.rglob("meta.json")):
        d = json.loads(mf.read_text(encoding="utf-8"))
        af = mf.parent / "answer.md"
        if not af.is_file() or af.stat().st_size < 300:
            continue
        if d.get("returncode", 0) != 0 or d.get("status", "ok") != "ok":
            continue
        records.append(d)

    total_viols = sum(len(x.get("violations", [])) for x in records)
    total_cmds = sum(int(x.get("tool_calls", 0)) for x in records)
    total_in_tok = sum(int(x.get("input_tokens", 0)) for x in records)
    total_out_tok = sum(int(x.get("output_tokens", 0)) for x in records)
    total_cp_evals = sum(int(x["score"]["tot_all"]) for x in records)
    assert total_viols == 0, f"Expected 0 protocol violations across all runs, got {total_viols}"

    # 1. Core 216-run factorial (Gemini 3 tiers + GPT 3 tiers, 3 complete repeats each)
    core_specs = [
        ("gemini", "flash_lite", "Gemini-Flash-Lite", "Tier 1 (轻量级)"),
        ("gemini", "flash", "Gemini-Flash", "Tier 2 (中量级)"),
        ("gemini", "pro", "Gemini-Pro", "Tier 3 (旗舰级)"),
        ("gpt", "gpt-6-luna", "GPT-6-Luna", "Tier 1 (轻量级)"),
        ("gpt", "gpt-6.2-sol", "GPT-6.2-Sol", "Tier 2 (中量级)"),
        ("gpt", "gpt-6.3-astra", "GPT-6.3-Astra", "Tier 3 (旗舰级)"),
    ]
    core_summary = {}
    for fam, mod_key, disp, tier_lbl in core_specs:
        sub_m = [x for x in records if x["family"] == fam and (x.get("model") or x.get("tier")) == mod_key]
        assert len(sub_m) == 36, f"Expected 36 runs for {fam}/{mod_key}, got {len(sub_m)}"
        resolved_set = sorted({x.get("resolved_model") or x.get("model") for x in sub_m})
        arm_stats = {}
        for arm in ARMS:
            rep_tot_pct, rep_tot_hit = [], []
            rep_d1_pct, rep_d2_pct, rep_d3_pct = [], [], []
            rep_in_tok, rep_out_tok, rep_cmds, rep_sec = [], [], [], []
            for rep in ("rep1", "rep2", "rep3"):
                cells = [x for x in sub_m if x["repeat"] == rep and x["arm"] == arm]
                assert len(cells) == 4, f"Missing cell in {fam}/{mod_key}/{rep}/{arm}"
                th = sum(c["score"]["tot_hit"] for c in cells)
                d1h = sum(c["score"]["d1_hit"] for c in cells)
                d2h = sum(c["score"]["d2_hit"] for c in cells)
                d3h = sum(c["score"]["d3_hit"] for c in cells)
                rep_tot_hit.append(th)
                rep_tot_pct.append(th / 65 * 100)
                rep_d1_pct.append(d1h / 25 * 100)
                rep_d2_pct.append(d2h / 20 * 100)
                rep_d3_pct.append(d3h / 20 * 100)
                rep_in_tok.append(sum(c["input_tokens"] for c in cells))
                rep_out_tok.append(sum(c["output_tokens"] for c in cells))
                rep_cmds.append(sum(c["tool_calls"] for c in cells))
                rep_sec.append(sum(c["elapsed_sec"] for c in cells))

            arm_stats[arm] = {
                "rep_hits_of_65": rep_tot_hit,
                "total_pct_mean": round(statistics.mean(rep_tot_pct), 1),
                "total_pct_sd": round(statistics.stdev(rep_tot_pct), 1),
                "d1_pct_mean": round(statistics.mean(rep_d1_pct), 1),
                "d1_pct_sd": round(statistics.stdev(rep_d1_pct), 1),
                "d2_pct_mean": round(statistics.mean(rep_d2_pct), 1),
                "d2_pct_sd": round(statistics.stdev(rep_d2_pct), 1),
                "d3_pct_mean": round(statistics.mean(rep_d3_pct), 1),
                "d3_pct_sd": round(statistics.stdev(rep_d3_pct), 1),
                "input_tokens_mean": int(round(statistics.mean(rep_in_tok))),
                "input_tokens_sd": int(round(statistics.stdev(rep_in_tok))),
                "output_tokens_mean": int(round(statistics.mean(rep_out_tok))),
                "tool_calls_mean": round(statistics.mean(rep_cmds), 1),
                "elapsed_sec_per_sweep_mean": round(statistics.mean(rep_sec), 1),
            }
        # Token delta vs Arm A
        tok_a = arm_stats["ArmA_PDF_only"]["input_tokens_mean"]
        for arm in ARMS:
            arm_stats[arm]["token_delta_vs_armA_pct"] = round(
                (arm_stats[arm]["input_tokens_mean"] - tok_a) / tok_a * 100, 1
            )
        core_summary[f"{fam}/{mod_key}"] = {
            "family": fam,
            "model_key": mod_key,
            "display_name": disp,
            "tier_label": tier_lbl,
            "resolved_models": resolved_set,
            "n_runs": 36,
            "n_repeats": 3,
            "arms": arm_stats,
        }

    # 2. Anthropic Claude 3-tier validation runs (37 runs, 0 violations)
    claude_summary = {}
    for mod_key, disp, tier_lbl, eval_rep, eval_qids in [
        ("claude-sonnet-5-5-low", "Claude-Sonnet-5.5-Low", "Tier 1 (轻量低思考)", "rep1", ["Q1", "Q2", "Q3", "Q4"]),
        ("claude-sonnet-5-5-high", "Claude-Sonnet-5.5-High", "Tier 2 (高思考 Sonnet)", "rep1", ["Q1", "Q2", "Q3"]),
        ("claude-opus-5-5-high", "Claude-Opus-5.5-High", "Tier 3 (旗舰高思考 Opus)", "rep1", ["Q1", "Q2", "Q3"]),
    ]:
        all_mod_runs = [x for x in records if x["family"] == "claude" and x.get("model") == mod_key]
        bal = [x for x in all_mod_runs if x["repeat"] == eval_rep and x["qid"] in eval_qids]
        assert len(bal) == len(eval_qids) * 3, f"Unbalanced Claude slice for {mod_key}: {len(bal)}"
        arm_stats = {}
        for arm in ARMS:
            cells = [x for x in bal if x["arm"] == arm]
            th = sum(c["score"]["tot_hit"] for c in cells)
            ta = sum(c["score"]["tot_all"] for c in cells)
            d1h = sum(c["score"]["d1_hit"] for c in cells)
            d1a = sum(c["score"]["d1_tot"] for c in cells)
            d2h = sum(c["score"]["d2_hit"] for c in cells)
            d2a = sum(c["score"]["d2_tot"] for c in cells)
            d3h = sum(c["score"]["d3_hit"] for c in cells)
            d3a = sum(c["score"]["d3_tot"] for c in cells)
            arm_stats[arm] = {
                "hits": f"{th}/{ta}",
                "total_pct": round(th / ta * 100, 1),
                "d1": f"{d1h}/{d1a} ({d1h/d1a*100:.1f}%)",
                "d2": f"{d2h}/{d2a} ({d2h/d2a*100:.1f}%)",
                "d3": f"{d3h}/{d3a} ({d3h/d3a*100:.1f}%)",
                "input_tokens": sum(c["input_tokens"] for c in cells),
                "tool_calls": sum(c["tool_calls"] for c in cells),
            }
        tok_a = arm_stats["ArmA_PDF_only"]["input_tokens"]
        for arm in ARMS:
            arm_stats[arm]["token_delta_vs_armA_pct"] = round(
                (arm_stats[arm]["input_tokens"] - tok_a) / tok_a * 100, 1
            )

        # For claude-sonnet-5-5-low, also compute rep1 vs rep2 repeatability on the 6 balanced Q1-Q2 cells!
        rep12_q12 = {}
        if mod_key == "claude-sonnet-5-5-low":
            for arm in ARMS:
                c1 = [x for x in all_mod_runs if x["repeat"] == "rep1" and x["qid"] in ("Q1", "Q2") and x["arm"] == arm]
                c2 = [x for x in all_mod_runs if x["repeat"] == "rep2" and x["qid"] in ("Q1", "Q2") and x["arm"] == arm]
                if len(c1) == 2 and len(c2) == 2:
                    p1 = sum(x["score"]["tot_hit"] for x in c1) / 34 * 100
                    p2 = sum(x["score"]["tot_hit"] for x in c2) / 34 * 100
                    rep12_q12[arm] = [round(p1, 1), round(p2, 1)]

        claude_summary[mod_key] = {
            "display_name": disp,
            "tier_label": tier_lbl,
            "total_audited_runs": len(all_mod_runs),
            "balanced_questions": eval_qids,
            "balanced_checkpoints_per_arm": sum(
                c["score"]["tot_all"] for c in bal if c["arm"] == "ArmA_PDF_only"
            ),
            "arms": arm_stats,
            "rep1_vs_rep2_Q1Q2_pct": rep12_q12,
        }

    out = {
        "totals": {
            "total_valid_runs": len(records),
            "core_factorial_runs": 216,
            "claude_validation_runs": len(records) - 216,
            "total_models_tested": 9,
            "total_families_tested": 3,
            "total_audited_tool_calls": total_cmds,
            "total_protocol_violations": total_viols,
            "total_checkpoint_evaluations": total_cp_evals,
            "total_input_tokens": total_in_tok,
            "total_output_tokens": total_out_tok,
        },
        "core_factorial_6models_x_3repeats": core_summary,
        "claude_cross_family_validation": claude_summary,
    }
    if write_json:
        OUT_JSON.write_text(json.dumps(out, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    return out


if __name__ == "__main__":
    res = summarize_multi_model(write_json=True)
    print(json.dumps(res["totals"], ensure_ascii=False, indent=2))
    print("\n=== CLAUDE BALANCED SLICES ===")
    print(json.dumps(res["claude_cross_family_validation"], ensure_ascii=False, indent=2))
