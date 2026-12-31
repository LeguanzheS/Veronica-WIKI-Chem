"""Multi-tier × multi-repeat OpenAI GPT 3-arm blind chemistry QA runner via codex-cli.

Models (3 capability tiers):
  - gpt-6-luna   (Tier 1: Lightweight / Fast-Affordable)
  - gpt-6.2-sol  (Tier 2: Mid-Tier / Everyday Workhorse)
  - gpt-6.3-astra (Tier 3: Flagship / Frontier)

Repeats: rep1, rep2, rep3 (3 independent --ephemeral runs per Question × Arm × Model = 108 runs).
Imports already-completed and audited gpt-6.3-astra rep1 (12 runs) from gpt_ablation_20261221/results
and executes the remaining 96 isolated runs with per-model concurrency caps, automatic 1-retry on
transient CLI error, and immediate disk checkpointing + read-only trace auditing.
"""
from __future__ import annotations

from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path
import json
import shutil
import subprocess
import threading
import time

import unified_scorer as us

LAB_DIR = Path(__file__).resolve().parent.parent
OUT_ROOT = Path(__file__).resolve().parent
RUNS_DIR = OUT_ROOT / "runs" / "gpt"
SBX_ROOT = OUT_ROOT / "sandboxes_gpt"
OLD_ASTRA_REP1 = LAB_DIR / "gpt_ablation_20261221" / "results"

# Import exact questions & arm rules from run_gpt_three_arm_ablation.py for 100% prompt identity
import sys
sys.path.insert(0, str(LAB_DIR))
from run_gpt_three_arm_ablation import QUESTIONS, ARM_RULES, COMMON_TAIL

POWERSHELL_TIP = (
    "\n4. Windows PowerShell 只读执行提示：在命令行执行多行只读 Python 查询时，可使用 `@'\n...\n'@ | python -X utf8 -` "
    "直接通过标准输入管道运行，避免引号转义报错且严禁向磁盘写入任何临时文件。\n"
)

MODELS = ["gpt-6-luna", "gpt-6.2-sol", "gpt-6.3-astra"]
REPEATS = ["rep1", "rep2", "rep3"]
QIDS = ["Q1", "Q2", "Q3", "Q4"]
ARMS = ["ArmA_PDF_only", "ArmB_Wiki_only", "ArmC_Wiki_plus_PDF"]

MODEL_SEMS = {
    "gpt-6-luna": threading.Semaphore(3),
    "gpt-6.2-sol": threading.Semaphore(3),
    "gpt-6.3-astra": threading.Semaphore(2),
}
PRINT_LOCK = threading.Lock()


def import_astra_rep1():
    for q in QIDS:
        for a in ARMS:
            src = OLD_ASTRA_REP1 / f"{q}_{a}"
            dst = RUNS_DIR / "gpt-6.3-astra" / "rep1" / f"{q}_{a}"
            if (dst / "answer.md").is_file() and (dst / "meta.json").is_file():
                continue
            if (src / "answer.md").is_file() and (src / "trace.jsonl").is_file():
                dst.mkdir(parents=True, exist_ok=True)
                shutil.copy2(src / "answer.md", dst / "answer.md")
                shutil.copy2(src / "trace.jsonl", dst / "trace.jsonl")
                old_meta = json.loads((src / "meta.json").read_text(encoding="utf-8"))
                au = us.audit_codex_trace(a, dst / "trace.jsonl")
                sc = us.score_answer_text(q, (dst / "answer.md").read_text(encoding="utf-8"))
                meta = {
                    "family": "gpt",
                    "model": "gpt-6.3-astra",
                    "repeat": "rep1",
                    "qid": q,
                    "arm": a,
                    "returncode": old_meta.get("returncode", 0),
                    "elapsed_sec": old_meta.get("elapsed_sec", 0.0),
                    "tool_calls": au["tool_calls"],
                    "input_tokens": au["input_tokens"],
                    "cached_tokens": au["cached_tokens"],
                    "output_tokens": au["output_tokens"],
                    "violations": au["violations"],
                    "answer_chars": (dst / "answer.md").stat().st_size,
                    "score": sc,
                    "imported_from": str(src),
                }
                (dst / "meta.json").write_text(json.dumps(meta, ensure_ascii=False, indent=2), encoding="utf-8")


def run_single_gpt(model: str, rep: str, qid: str, arm: str) -> dict:
    out_dir = RUNS_DIR / model / rep / f"{qid}_{arm}"
    ans_file = out_dir / "answer.md"
    trace_file = out_dir / "trace.jsonl"
    meta_file = out_dir / "meta.json"

    if ans_file.is_file() and ans_file.stat().st_size > 400 and meta_file.is_file():
        m = json.loads(meta_file.read_text(encoding="utf-8"))
        if m.get("returncode") == 0 and len(m.get("violations", [])) == 0:
            return m

    out_dir.mkdir(parents=True, exist_ok=True)
    sdir = SBX_ROOT / f"{model}_{rep}_{qid}_{arm}"
    sdir.mkdir(parents=True, exist_ok=True)

    prompt = f"{ARM_RULES[arm]}\n{COMMON_TAIL}{POWERSHELL_TIP}\n==================== 待回答研究问题 ====================\n{QUESTIONS[qid]}\n"

    with MODEL_SEMS[model]:
        last_err = ""
        for attempt in range(1, 3):
            # Clean sandbox before attempt
            for f in sdir.rglob("*"):
                if f.is_file():
                    f.unlink(missing_ok=True)
            if ans_file.is_file():
                ans_file.unlink(missing_ok=True)

            t0 = time.time()
            try:
                proc = subprocess.run(
                    [
                        "codex.cmd",
                        "exec",
                        "--ephemeral",
                        "--ignore-user-config",
                        "--skip-git-repo-check",
                        "--dangerously-bypass-approvals-and-sandbox",
                        "-m",
                        model,
                        "-C",
                        str(sdir),
                        "--json",
                        "-o",
                        str(ans_file),
                        "-",
                    ],
                    input=prompt,
                    text=True,
                    encoding="utf-8",
                    errors="replace",
                    capture_output=True,
                    timeout=780,
                )
                elapsed = round(time.time() - t0, 2)
                trace_file.write_text(proc.stdout, encoding="utf-8")
                (out_dir / "stderr.log").write_text(proc.stderr, encoding="utf-8")
                rc = proc.returncode
            except subprocess.TimeoutExpired as exc:
                elapsed = round(time.time() - t0, 2)
                rc = -9
                last_err = f"timeout:{elapsed}s"
                (out_dir / "stderr.log").write_text(str(exc), encoding="utf-8")
                continue

            # Clean any accidental sandbox temp files & check
            leftover = [f.name for f in sdir.rglob("*") if f.is_file()]
            for f in sdir.rglob("*"):
                if f.is_file():
                    f.unlink(missing_ok=True)

            ans_text = ans_file.read_text(encoding="utf-8", errors="replace") if ans_file.is_file() else ""
            if rc == 0 and len(ans_text.strip()) >= 300:
                au = us.audit_codex_trace(arm, trace_file)
                if leftover:
                    au["violations"].append({"reason": f"sandbox_file_written:{leftover}"})
                sc = us.score_answer_text(qid, ans_text)
                meta = {
                    "family": "gpt",
                    "model": model,
                    "repeat": rep,
                    "qid": qid,
                    "arm": arm,
                    "attempt": attempt,
                    "returncode": rc,
                    "elapsed_sec": elapsed,
                    "tool_calls": au["tool_calls"],
                    "input_tokens": au["input_tokens"],
                    "cached_tokens": au["cached_tokens"],
                    "output_tokens": au["output_tokens"],
                    "violations": au["violations"],
                    "answer_chars": ans_file.stat().st_size,
                    "score": sc,
                }
                meta_file.write_text(json.dumps(meta, ensure_ascii=False, indent=2), encoding="utf-8")
                return meta
            else:
                last_err = f"rc={rc}, len={len(ans_text)}"
                time.sleep(3)

        # Record failure metadata if both attempts failed
        meta = {
            "family": "gpt",
            "model": model,
            "repeat": rep,
            "qid": qid,
            "arm": arm,
            "returncode": -1,
            "error": last_err,
        }
        meta_file.write_text(json.dumps(meta, ensure_ascii=False, indent=2), encoding="utf-8")
        return meta


def main():
    import_astra_rep1()
    # Order repeat-by-repeat so balanced sweeps complete progressively
    jobs = []
    for rep in REPEATS:
        for model in MODELS:
            for qid in QIDS:
                for arm in ARMS:
                    jobs.append((model, rep, qid, arm))

    done_count = 0
    total_jobs = len(jobs)
    results = []
    t_start = time.time()

    with ThreadPoolExecutor(max_workers=6) as pool:
        fut_map = {pool.submit(run_single_gpt, m, r, q, a): (m, r, q, a) for (m, r, q, a) in jobs}
        for fut in as_completed(fut_map):
            m, r, q, a = fut_map[fut]
            res = fut.result()
            results.append(res)
            done_count += 1
            sc = res.get("score", {})
            tot_str = f"{sc.get('tot_hit','?')}/{sc.get('tot_all',65)}" if sc else f"ERR:{res.get('error')}"
            with PRINT_LOCK:
                print(
                    f"[GPT {done_count:3d}/{total_jobs}] {m:13s} | {r} | {q} | {a:18s} | "
                    f"score={tot_str} | {res.get('elapsed_sec',0):5.1f}s | cmds={res.get('tool_calls',0):2d} | "
                    f"in_tok={res.get('input_tokens',0):7d} | viol={len(res.get('violations',[]))}",
                    flush=True,
                )
                (OUT_ROOT / "gpt_progress.json").write_text(
                    json.dumps(
                        {
                            "completed": done_count,
                            "total": total_jobs,
                            "wall_elapsed_sec": round(time.time() - t_start, 1),
                        },
                        indent=2,
                    ),
                    encoding="utf-8",
                )

    print(f"ALL {total_jobs} GPT MULTI-TIER RUNS FINISHED IN {round(time.time() - t_start, 1)}s!", flush=True)


if __name__ == "__main__":
    main()
