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


INTERRUPTED = {"infrastructure", "quota", "identity", "cancelled"}


def coverage(records):
    tasks = load("prompts.json")["tasks"]
    expected = {(t, k, i) for t in MODELS for k in tasks for i in range(1, 4)}
    seen = set()
    interrupted = []
    for r in records:
        key = (r["track"], r["task"], r["repeat"])
        if key in seen or key not in expected or type(key[2]) != int:
            raise ValueError("unexpected or repeated attempt")
        seen.add(key)
        if r["status"] in INTERRUPTED:
            interrupted.append([*key, r["status"]])
    return dict(
        complete=not interrupted and seen == expected,
        missing=sorted(expected - seen),
        interrupted=interrupted,
    )


def paired(records):
    pairs = []
    index = {
        (r["task"], r["repeat"], r["track"]): int(r["status"] == "pass")
        for r in records
        if r["status"] not in INTERRUPTED
    }
    for i in range(1, 4):
        for task in load("prompts.json")["tasks"]:
            a = index.get((task, i, "local"))
            b = index.get((task, i, "cloud"))
            if a is not None and b is not None:
                pairs.append(
                    dict(task=task, repeat=i, local=a, cloud=b, cloud_minus_local=b - a)
                )
    return pairs


def replayable(row):
    # A sandbox timeout is on a received answer. A client timeout has no answer.
    return row["status"] not in INTERRUPTED and row["status"] != "client_timeout"


def completed_median(rows):
    times = [r["client_s"] for r in rows if replayable(r)]
    return round(statistics.median(times), 4) if times else None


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
            or not math.isfinite(r["client_s"])
            or r["client_s"] <= 0
        ):
            raise ValueError("invalid timing")
        if r["status"] == "client_timeout":
            if (
                r["finish"] != "client_timeout"
                or r["client_s"] < 180
                or r["answer_bytes"] != 0
                or r["answer_sha256"] != digest(b"")
                or r["passed"] != 0
                or r["total"] != 64
                or r["first_miss"] is not None
            ):
                raise ValueError("invalid client timeout")
            continue
        if r["finish"] == "client_timeout":
            raise ValueError("timeout mislabeled")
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
    results["paired"] = paired(records)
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
            median_s=completed_median(part),
            completed=sum(map(replayable, part)),
        )
    return results


if __name__ == "__main__":
    data = load()
    if sys.argv[1:] == ["--coverage"] or not coverage(data)["complete"]:
        print(json.dumps(coverage(data), indent=2))
        sys.exit(0 if coverage(data)["complete"] else 2)
    result = summarize(data)
    if sys.argv[1:] == ["--replay"]:
        import grade

        for r in filter(replayable, data):
            scored = grade.score(r["task"], filename(r).read_bytes().decode())
            if any(r[k] != v for k, v in scored.items()):
                sys.exit("Replay mismatch: " + filename(r).name)
        print("Replayed", sum(map(replayable, data)), "responses", file=sys.stderr)
    print(json.dumps(result, indent=2))
