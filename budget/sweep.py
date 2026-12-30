"""Score and verify Qwen budget receipts. Does not call a model or run answers."""

from pathlib import Path
import json, hashlib, itertools, statistics, math

ROOT = Path(__file__).resolve().parents[1]
PROMPTS = json.loads((ROOT / "coding/prompts.json").read_text(encoding="utf8"))
CAPS = (4096, 8192, 16384, 32768)
MODEL = "qwen4-35b-a3b"


def digest(b):
    return hashlib.sha256(b).hexdigest()


def plan():
    tasks = list(PROMPTS["tasks"])
    out = []
    for repeat in range(1, 4):
        for j in range(4):
            for i in range(4):
                k = tasks[(i + repeat - 1 + j) % 4]
                # Rotate cap independently from task within each repeat.
                cap = CAPS[(tasks.index(k) + j + repeat - 1) % 4]
                modes = (False, True) if (i + j + repeat) % 2 else (True, False)
                out.extend((k, repeat, cap, f) for f in modes)
    return out


def request_body(k, cap, flag):
    return dict(
        model=MODEL,
        temperature=0,
        stream=False,
        max_tokens=cap,
        chat_template_kwargs={"enable_thinking": flag},
        messages=[
            dict(role="system", content=PROMPTS["system"]),
            dict(role="user", content=PROMPTS["tasks"][k]),
        ],
    )


def fields(row):
    return row["task"], row["repeat"], row["cap"], row["thinking"]


def key(cell):
    k, i, cap, on = cell
    return f"{i}-{k}-{cap}-{'on' if on else 'off'}"


def fingerprint(cell):
    k, _, cap, on = cell
    return digest(
        json.dumps(
            request_body(k, cap, on), sort_keys=True, separators=(",", ":")
        ).encode()
    )


def validate(rows, partial=False):
    required = set(plan())
    seen = set()
    for r in rows:
        if (
            not isinstance(r, dict)
            or not {"task", "repeat", "cap", "thinking"} <= r.keys()
        ):
            raise ValueError("bad row")
        cell = fields(r)
        if (
            cell not in required
            or cell in seen
            or type(cell[3]) != bool
            or type(cell[1]) != int
            or type(cell[2]) != int
        ):
            raise ValueError("wrong cell or duplicate")
        seen.add(cell)
        if r["model"] != MODEL or r["request_sha256"] != fingerprint(cell):
            raise ValueError("model or request mismatch")
        if r["finish"] not in ("stop", "length") or r["status"] not in (
            "pass",
            "wrong",
            "execution",
            "format",
            "timeout",
            "size",
        ):
            raise ValueError("unclassified result")
        if (
            type(r["passed"]) != int
            or r["total"] != 64
            or not 0 <= r["passed"] <= 64
            or (r["passed"] == 64) != (r["status"] == "pass")
        ):
            raise ValueError("invalid grade")
        if any(
            type(r[s]) != int or r[s] < 0
            for s in ("tokens", "reasoning_tokens", "answer_bytes")
        ):
            raise ValueError("invalid tokens")
        if not r["thinking"] and (r["reasoning_tokens"] or r["reasoning_seen"]):
            raise ValueError("off mode had reasoning")
        if not r["answer_bytes"] and (r["passed"] or r["answer_sha256"] != digest(b"")):
            raise ValueError("invalid blank")
        if not math.isfinite(r["seconds"]) or r["seconds"] <= 0:
            raise ValueError("invalid clock")
    if not partial and required != seen:
        raise ValueError("incomplete grid")
    return len(required - seen)


def report(rows, partial=False):
    remaining = validate(rows, partial)
    table = []
    for cap, thinking in itertools.product(CAPS, (False, True)):
        group = [r for r in rows if r["cap"] == cap and r["thinking"] == thinking]
        if not group:
            continue
        item = dict(
            cap=cap,
            thinking=thinking,
            attempts=len(group),
            passes=sum(r["status"] == "pass" for r in group),
            length=sum(r["finish"] == "length" for r in group),
            blank=sum(not r["answer_bytes"] for r in group),
            reasoning_observed=sum(r["reasoning_seen"] for r in group),
        )
        for field in ("seconds", "tokens", "reasoning_tokens"):
            item["median_" + field] = round(
                statistics.median(r[field] for r in group), 3
            )
        item["tasks"] = {
            k: sum(r["status"] == "pass" for r in group if r["task"] == k)
            for k in PROMPTS["tasks"]
        }
        table.append(item)
    return dict(completed=len(rows), missing=remaining, table=table)


if __name__ == "__main__":
    print(
        json.dumps(
            report(json.loads(Path(__file__).with_name("receipts.json").read_text())),
            indent=2,
        )
    )
