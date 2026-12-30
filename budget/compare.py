"""Validate the complete grid and compare task-matched outcomes. No inference."""

import json, sys, argparse
import sweep
from pathlib import Path


def contrast(a, b):
    index = lambda rows: {(r["task"], r["repeat"]): r["status"] == "pass" for r in rows}
    x, y = index(a), index(b)
    if len(x) != len(a) or len(y) != len(b) or not x or x.keys() != y.keys():
        raise ValueError("unpaired data")
    counts = {"both": 0, "gained": 0, "lost": 0, "neither": 0}
    for k in x:
        counts[("neither", "gained", "lost", "both")[2 * int(x[k]) + int(y[k])]] += 1
    return counts


def comparison(rows):
    result = sweep.report(rows)

    def group(cap, mode):
        return [r for r in rows if (r["cap"], r["thinking"]) == (cap, mode)]

    for setting in result["table"]:
        cap = setting["cap"]
        mode = setting["thinking"]
        part = group(cap, mode)
        setting["vs_4k_on"] = contrast(group(4096, True), part)
        setting["vs_same_cap_on"] = contrast(group(cap, True), part)
        setting["nonempty_passes"] = sum(
            bool(x["answer_bytes"]) and x["status"] == "pass" for x in part
        )
        setting["distinct_visible"] = len(
            {x["answer_sha256"] for x in part if x["answer_bytes"]}
        )
    return result


def replay(folder, rows):
    sys.path.insert(0, str(sweep.ROOT / "coding"))
    import grade

    for row in rows:
        file = folder / sweep.key(sweep.fields(row)) / "answer.txt"
        answer = file.read_bytes()
        if (
            sweep.digest(answer) != row["answer_sha256"]
            or len(answer) != row["answer_bytes"]
        ):
            raise ValueError("visible answer mismatch")
        actual = grade.score(row["task"], answer.decode("utf8"))
        if any(row[k] != v for k, v in actual.items()):
            raise ValueError("grade mismatch: " + file.parent.name)
    print("Replayed", len(rows), "attempts", file=sys.stderr)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("folder", type=Path, nargs="?", default=Path(__file__).parent)
    parser.add_argument(
        "--replay",
        action="store_true",
        help="Only for a trusted local experiment folder on the matching sandbox host.",
    )
    args = parser.parse_args()
    rows = json.loads((args.folder / "receipts.json").read_text())
    report = comparison(rows)
    if args.replay:
        replay(args.folder, rows)
    print(json.dumps(report, indent=2))
