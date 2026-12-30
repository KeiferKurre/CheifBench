"""Rebuild the paired summary without executing model output. Pass --replay only in a suitable sandbox host."""

import json, math, hashlib, statistics, sys
from pathlib import Path
from datetime import datetime

BASE = Path(__file__).resolve().parent
MODELS = {"local": "qwen4-35b-a3b", "cloud": "claude-sonnet-5-6"}


def load(filename="receipts.json"):
    return json.loads((BASE / filename).read_text(encoding="utf8"))


def interval(x, n):
    z = 1.959963984540054
    p = x / n
    center = (p + z * z / (2 * n)) / (1 + z * z / n)
    half = z * math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / (1 + z * z / n)
    return [
        round(100 * max(0, center - half), 1),
        round(100 * min(1, center + half), 1),
    ]


def digest(raw):
    return hashlib.sha256(raw).hexdigest()


def filename(r):
    return BASE / "answers" / f"{r['track']}-{r['task']}-{r['repeat']}.txt"


def summarize(records):
    prompts = load("prompts.json")["tasks"]
    keys = {(t, k, i) for t in MODELS for k in prompts for i in range(1, 4)}
    seen = set()
    for r in records:
        t, k, i = r["track"], r["task"], r["repeat"]
        key = (t, k, i)
        if type(i) != int or key not in keys or key in seen:
            raise ValueError("unexpected or repeated attempt")
        seen.add(key)
        if r["model"] != MODELS[t] or digest(prompts[k].encode()) != r["prompt_sha256"]:
            raise ValueError("model or prompt mismatch")
        if (
            datetime.fromisoformat(r["start_utc"]).tzinfo is None
            or type(r["client_s"]) not in (int, float)
            or not (0 < r["client_s"] < 181)
        ):
            raise ValueError("invalid timing")
        ans = filename(r).read_bytes()
        if len(ans) != r["answer_bytes"] or digest(ans) != r["answer_sha256"]:
            raise ValueError("answer mismatch")
        ok = r["status"] == "pass"
        miss = r["first_miss"]
        if (
            r["status"]
            not in {"pass", "wrong", "size", "execution", "timeout", "format"}
            or type(r["passed"]) != int
            or r["total"] != 64
            or not 0 <= r["passed"] <= 64
            or ok != (r["passed"] == 64)
        ):
            raise ValueError("invalid grade")
        if r["status"] == "wrong":
            if type(miss) != int or not 1 <= miss <= r["passed"] + 1:
                raise ValueError("bad miss")
        elif miss is not None or (not ok and r["passed"]):
            raise ValueError("unexpected partial score")
    if seen != keys:
        raise ValueError("incomplete run")
    results = {"pairs": len(keys) // 2, "tasks": {}, "routes": {}}
    for k in prompts:
        results["tasks"][k] = {}
        for t in MODELS:
            part = [r for r in records if r["task"] == k and r["track"] == t]
            passed = sum(r["status"] == "pass" for r in part)
            results["tasks"][k][t] = dict(
                passes=passed,
                interval_pct=interval(passed, len(part)),
                distinct_sources=len({r["answer_sha256"] for r in part}),
            )
    for t, model in MODELS.items():
        part = [r for r in records if r["track"] == t]
        results["routes"][t] = dict(
            model=model,
            passes=sum(r["status"] == "pass" for r in part),
            median_s=round(statistics.median(r["client_s"] for r in part), 4),
        )
    return results


if __name__ == "__main__":
    data = load()
    result = summarize(data)
    if sys.argv[1:] == ["--replay"]:
        import grade

        for r in data:
            scored = grade.score(r["task"], filename(r).read_bytes().decode())
            if any(r[k] != v for k, v in scored.items()):
                sys.exit("Replay mismatch: " + filename(r).name)
        print("Replayed", len(data), "responses", file=sys.stderr)
    print(json.dumps(result, indent=2))
