"""Standalone Code Duel 03 adapter. Run as a separate CLI, not in another benchmark process."""

import argparse, json, sys, statistics
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / "budget"))
import experiment
from experiment import grade, s
from compare import contrast, replay

sys.path.insert(0, str(HERE))  # Prefer the new fixtures over Duel 01 namesakes.

# Reuse the exact controller, parser, sandbox, request and receipt formats from Duel 02.
# These bindings affect only this CLI process. No server or configuration edits.
s.PROMPTS = json.loads((HERE / "prompts.json").read_text())
s.CAPS = (18432, 20480, 24576, 32768)
grade.ROOT = HERE
grade.TASKS = tuple(s.PROMPTS["tasks"])


def fixtures():
    files = [
        HERE / "trial.py",
        HERE / "prompts.json",
        HERE / "PROTOCOL.md",
        HERE / "fixtures.py",
        HERE.parent / "coding" / "grade.py",
        HERE.parent / "budget" / "compare.py",
    ]
    for k in grade.TASKS:
        files.extend([HERE / (k + ".jsonl"), HERE / "reference" / (k + ".py")])
    return {
        str(f.relative_to(HERE)): s.digest(f.read_bytes())
        for f in files
        if f.is_relative_to(HERE)
    } | {
        str(f.relative_to(HERE.parent)): s.digest(f.read_bytes())
        for f in files
        if not f.is_relative_to(HERE)
    }


def plan():
    cells = []
    for rep in range(1, 4):
        for phase in range(4):
            for j in range(4):
                idx = (j + phase + rep - 1) % 4
                cap = s.CAPS[(idx + phase + rep - 1) % 4]
                cells.append((grade.TASKS[idx], rep, cap, True))
    return cells


def qualifies(row, control):
    return (
        row["length"] == 0
        and row["blank"] == 0
        and all(
            x >= max(1, y) for x, y in zip(row["tasks"], control["tasks"], strict=True)
        )
    )


def report(rows, partial=False):
    missing = s.validate(rows, partial)
    table = []
    for r in rows:
        if (
            not r["thinking"]
            or not r["reasoning_seen"]
            or not 0 < r["reasoning_tokens"] <= min(16384, r["tokens"])
            or r["tokens"] > r["cap"]
        ):
            raise ValueError("unexpected thinking telemetry")
    for n in s.CAPS:
        part = [r for r in rows if r["cap"] == n]
        if not part:
            continue
        item = dict(
            cap=n,
            room=n - 16384,
            attempts=len(part),
            passes=sum(r["status"] == "pass" for r in part),
            length=sum(r["finish"] == "length" for r in part),
            blank=sum(r["answer_bytes"] == 0 for r in part),
            ceiling=sum(r["reasoning_tokens"] == 16384 for r in part),
            max_tokens_used=max(r["tokens"] for r in part),
            tasks=[
                sum(r["task"] == k and r["status"] == "pass" for r in part)
                for k in grade.TASKS
            ],
        )
        for key in ["tokens", "reasoning_tokens", "seconds"]:
            item["median_" + key] = round(statistics.median(r[key] for r in part), 3)
        table.append(item)
    result = dict(
        completed=len(rows), missing=missing, task_order=list(grade.TASKS), table=table
    )
    if not missing:
        base = [r for r in rows if r["cap"] == 32768]
        for row in table:
            row["vs_control"] = contrast(
                base, [r for r in rows if r["cap"] == row["cap"]]
            )
            row["qualifies"] = qualifies(row, table[-1])
        result["smallest_observed"] = next(
            (x["cap"] for x in table if x["qualifies"]), None
        )
    return result


s.plan = plan
s.report = report
experiment.fixtures = fixtures


def preflight():
    worker = experiment.inspect_worker()
    checks = experiment.check_template()
    print(
        worker["server_build"],
        experiment.capacity(),
        "busy;",
        len(checks),
        "templates validated;",
        len(plan()),
        "scheduled",
    )
    for k in grade.TASKS:
        if (
            len(grade.data(k)) != 64
            or grade.score(k, grade.reference(k))["status"] != "pass"
        ):
            raise ValueError("grader control failed")


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    g = ap.add_mutually_exclusive_group(required=True)
    g.add_argument("--run", type=Path)
    g.add_argument("--preflight", action="store_true")
    g.add_argument("--verify", type=Path)
    g.add_argument("--replay", type=Path)
    args = ap.parse_args()
    if args.preflight or args.run:
        preflight()
        if args.run:
            experiment.run(args.run)
        return
    folder = args.verify or args.replay
    rows = json.loads((folder / "receipts.json").read_text())
    result = report(rows)
    if result != json.loads((folder / "summary.json").read_text()):
        raise ValueError("summary mismatch")
    if args.replay:
        replay(folder, rows)
    print(json.dumps(result, indent=2))


if __name__ == "__main__":
    main()
