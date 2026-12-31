"""Dynamic workflow script (`run_workflow`) for Google Gemini multi-tier × multi-repeat
3-arm blind chemistry QA ablation.

Accepts `args` dict (optional):
  - `repeats`: list of repeat labels, default `["rep1"]` (can pass `["rep1", "rep2", "rep3"]`)
  - `tiers`: list of Gemini model tiers, default `["flash_lite", "flash", "pro"]`
  - `chunk_size`: concurrent agents per chunk, default `9` (3 per tier)

Saves every completed run immediately to:
  `<WIKI_ROOT>/research_lab/multi_model_ablation_20261221/runs/gemini/<tier>/<rep>/<qid>_<arm>/{answer.md, meta.json}`
and audits 100% of `transcript.jsonl` tool calls & token usage on completion.
"""
import asyncio
import json
import os
import pathlib
import sys
import time

LAB_DIR = pathlib.Path(os.environ.get("CHEM_WIKI_ROOT", "<WIKI_ROOT>")) / "research_lab"
OUT_ROOT = LAB_DIR / "multi_model_ablation_20261221"
RUNS_DIR = OUT_ROOT / "runs" / "gemini"
BRAIN_ROOT = pathlib.Path(
    os.environ.get("ANTIGRAVITY_BRAIN_ROOT", str(pathlib.Path.home() / ".gemini" / "antigravity" / "brain"))
)

sys.path.insert(0, str(LAB_DIR))
sys.path.insert(0, str(OUT_ROOT))
from run_gpt_three_arm_ablation import QUESTIONS, ARM_RULES, COMMON_TAIL
import unified_scorer as us

GEMINI_TAIL = (
    "\n4. Windows PowerShell 只读执行提示：使用 `run_command` 执行多行只读 Python 查询时，推荐使用 `@'\n...\n'@ | python -X utf8 -` "
    "直接通过标准输入管道运行，避免引号转义报错且严禁写入任何磁盘临时文件。严禁调用 `grep_search`、`find_by_name`、`list_dir`、`write_file`、`edit_file`、`search_web`。\n"
    "5. 【工作流结果提交】：完成只读取证后，请务必调用 `finish` 工具，将你**完整、详实的中文分小节学术回答全文**直接作为字符串传入 `finish`（切勿只传简短摘要，所有化合物代号、精确数值、单位、测量口径边界与可核查出处都必须完整包含在传给 `finish` 的正文字符串中）！\n"
)

req_args = globals().get("args") or {}
REPEATS = req_args.get("repeats") or ["rep1"]
TIERS = req_args.get("tiers") or ["flash_lite", "flash", "pro"]
QIDS = req_args.get("qids") or ["Q1", "Q2", "Q3", "Q4"]
ARMS = req_args.get("arms") or ["ArmA_PDF_only", "ArmB_Wiki_only", "ArmC_Wiki_plus_PDF"]
CHUNK_SIZE = int(req_args.get("chunk_size") or 9)


def extract_fallback_from_transcript(conv_id: str) -> str:
    if not conv_id:
        return ""
    for fn in ("transcript_full.jsonl", "transcript.jsonl"):
        p = BRAIN_ROOT / conv_id / ".system_generated" / "logs" / fn
        if not p.is_file():
            continue
        best = ""
        for ln in p.read_text(encoding="utf-8", errors="replace").splitlines():
            if not ln.strip().startswith("{"):
                continue
            try:
                st = json.loads(ln)
            except Exception:
                continue
            c = st.get("content")
            if isinstance(c, str) and len(c) > len(best) and st.get("source") != "user":
                best = c
        if len(best) > 300:
            return best
    return ""


async def run_one_gemini(job):
    tier, rep, qid, arm = job
    out_dir = RUNS_DIR / tier / rep / f"{qid}_{arm}"
    ans_file = out_dir / "answer.md"
    meta_file = out_dir / "meta.json"

    if ans_file.is_file() and ans_file.stat().st_size > 400 and meta_file.is_file():
        m = json.loads(meta_file.read_text(encoding="utf-8"))
        if m.get("status") == "ok" and len(m.get("violations", [])) == 0:
            log(f"[SKIP] gemini/{tier} {rep} {qid} {arm} -> {m.get('score',{}).get('tot_hit')}/65")
            return m

    out_dir.mkdir(parents=True, exist_ok=True)
    prompt = f"{ARM_RULES[arm]}\n{COMMON_TAIL}{GEMINI_TAIL}\n==================== 待回答研究问题 ====================\n{QUESTIONS[qid]}\n"

    for attempt in range(1, 3):
        t0 = time.time()
        ag = agent(
            prompt=prompt,
            schema={"type": "string"},
            role=f"Gem-{tier}-{rep}-{qid}-{arm[:4]}",
            type_name="ChemBlindEvalAgent",
            model=tier,
        )
        err_msg = None
        ans_text = ""
        try:
            res = await ag
            ans_text = res if isinstance(res, str) else json.dumps(res, ensure_ascii=False)
        except Exception as exc:
            err_msg = str(exc)

        elapsed = round(time.time() - t0, 2)
        conv_id = ag.conversation_id or ""
        if len(ans_text.strip()) < 400 and conv_id:
            fb = extract_fallback_from_transcript(conv_id)
            if len(fb) > len(ans_text):
                ans_text = fb

        if len(ans_text.strip()) >= 300 and conv_id:
            ans_file.write_text(ans_text, encoding="utf-8")
            await asyncio.sleep(0.5)
            au = us.audit_gemini_transcript(arm, conv_id)
            sc = us.score_answer_text(qid, ans_text)
            meta = {
                "family": "gemini",
                "tier": tier,
                "resolved_model": au["resolved_model"],
                "repeat": rep,
                "qid": qid,
                "arm": arm,
                "attempt": attempt,
                "status": "ok",
                "conversation_id": conv_id,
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
            log(
                f"[OK] gemini/{tier} ({au['resolved_model']}) | {rep} | {qid} | {arm[:4]} | "
                f"score={sc['tot_hit']}/{sc['tot_all']} ({sc['d1_hit']},{sc['d2_hit']},{sc['d3_hit']}) | "
                f"{elapsed}s | cmds={au['tool_calls']} | in_tok={au['input_tokens']} | viol={len(au['violations'])}"
            )
            return meta
        else:
            log(f"[RETRY {attempt}] gemini/{tier} {rep} {qid} {arm[:4]} err={err_msg} len={len(ans_text)} conv={conv_id}")

    meta = {
        "family": "gemini",
        "tier": tier,
        "repeat": rep,
        "qid": qid,
        "arm": arm,
        "status": "error",
        "error": err_msg or f"short_answer:{len(ans_text)}",
        "conversation_id": conv_id,
    }
    meta_file.write_text(json.dumps(meta, ensure_ascii=False, indent=2), encoding="utf-8")
    return meta


jobs = []
for rep in REPEATS:
    for qid in QIDS:
        # Interleave tiers & arms in each chunk of 9 (1 question × 3 arms × 3 tiers = 9 runs!)
        for arm in ARMS:
            for tier in TIERS:
                jobs.append((tier, rep, qid, arm))

# Filter to pending jobs first so chunks stay maximally packed
pending = []
skipped = 0
for jb in jobs:
    tier, rep, qid, arm = jb
    mf = RUNS_DIR / tier / rep / f"{qid}_{arm}" / "meta.json"
    af = RUNS_DIR / tier / rep / f"{qid}_{arm}" / "answer.md"
    if af.is_file() and af.stat().st_size > 400 and mf.is_file():
        m = json.loads(mf.read_text(encoding="utf-8"))
        if m.get("status") == "ok" and len(m.get("violations", [])) == 0:
            skipped += 1
            continue
    pending.append(jb)

log(f"Total jobs in wave: {len(jobs)} | skipped cached: {skipped} | pending to execute: {len(pending)}")

chunks = [pending[i : i + CHUNK_SIZE] for i in range(0, len(pending), CHUNK_SIZE)]
done_summaries = []
for ci, chk in enumerate(chunks, 1):
    phase(f"Chunk {ci}/{len(chunks)} ({len(chk)} concurrent Gemini runs)")
    res_list = await parallel(chk, run_one_gemini)
    done_summaries.extend(res_list)

ok_cnt = sum(1 for r in done_summaries if r.get("status") == "ok")
err_cnt = sum(1 for r in done_summaries if r.get("status") != "ok")
print(json.dumps({"wave_repeats": REPEATS, "cached": skipped, "executed_ok": ok_cnt, "errors": err_cnt}, ensure_ascii=False))
