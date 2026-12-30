"""Offline scoring and comparison. No model calls or uploads."""

import argparse, hashlib, json, re, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
PROMPT = (HERE / "packet.txt").read_bytes().replace(b"\r\n", b"\n")
DIGEST = hashlib.sha256(PROMPT).hexdigest()
SUITE = "relay-12-v1"
KEY = json.loads((HERE / "key.json").read_text(encoding="utf8"))


def parse(text):
    def unique(items):
        obj = dict(items)
        if len(obj) != len(items):
            raise ValueError("duplicate key")
        return obj

    def reject(_):
        raise ValueError("expected finite number")

    if len(text) > 16384:
        raise ValueError("oversized JSON")
    return json.loads(text, object_pairs_hook=unique, parse_constant=reject)


def make(track, model, hardware, answers, duration_s=None):
    if track not in ("local", "cloud"):
        raise ValueError("unknown track")
    for label in (model, hardware):
        if not isinstance(label, str) or not re.fullmatch(
            r"[A-Za-z0-9][A-Za-z0-9 /+_().:-]{0,95}", label
        ):
            raise ValueError("invalid setup label")
    if duration_s is not None and (
        type(duration_s) not in (float, int) or not 0 < duration_s <= 86400
    ):
        raise ValueError("invalid duration")
    if (
        type(answers) != dict
        or answers.keys() != KEY.keys()
        or not all(
            type(v) == str and re.fullmatch(r"[ -~]{0,96}", v) for v in answers.values()
        )
    ):
        raise ValueError("expected twelve short ASCII strings, A-L")
    return dict(
        suite=SUITE,
        prompt_sha256=DIGEST,
        track=track,
        model=model,
        hardware=hardware,
        duration_s=duration_s,
        answers=answers,
        score=sum(answers[k] == v for k, v in KEY.items()),
    )


def check(r):
    if not isinstance(r, dict) or type(r.get("score")) != int:
        raise ValueError("invalid receipt")
    expected = make(
        *(r.get(k) for k in ("track", "model", "hardware", "answers", "duration_s"))
    )
    if r != expected:
        raise ValueError("wrong suite, prompt, fields or score")
    return r["score"]


def compare(a, b):
    result = dict(
        left=check(a), right=check(b), both=[], left_only=[], right_only=[], neither=[]
    )
    for k, v in KEY.items():
        pair = (a["answers"][k] == v, b["answers"][k] == v)
        result[
            {
                (True, True): "both",
                (True, False): "left_only",
                (False, True): "right_only",
                (False, False): "neither",
            }[pair]
        ].append(k)
    return result


def history(records):
    """Compute paired changes without assigning a cause or combining hardware."""
    from datetime import date

    if not isinstance(records, list) or not records:
        raise ValueError("expected a nonempty array")
    changes = []
    previous = None
    keys = ("revision", "driver", "engine")
    for row in records:
        if not isinstance(row, dict) or set(row) != {"date", "receipt", *keys}:
            raise ValueError("invalid history entry")
        if (
            not isinstance(row["date"], str)
            or date.fromisoformat(row["date"]).isoformat() != row["date"]
        ):
            raise ValueError("use YYYY-MM-DD")
        if not all(
            isinstance(row[k], str) and 0 < len(row[k]) <= 96 and row[k].isprintable()
            for k in keys
        ):
            raise ValueError("missing version label")
        check(row["receipt"])
    for row in sorted(records, key=lambda r: r["date"]):
        current = row["receipt"]
        out = dict(
            date=row["date"],
            score=current["score"],
            duration_s=current["duration_s"],
            **{k: row[k] for k in keys},
        )
        if previous:
            old = previous["receipt"]
            if any(current[k] != old[k] for k in ("track", "model", "hardware")):
                raise ValueError("use the same track, model family label and hardware")
            delta = compare(old, current)
            out.update(
                gained=delta["right_only"],
                lost=delta["left_only"],
                changed=[k for k in keys if row[k] != previous[k]],
            )
        changes.append(out)
        previous = row
    return changes


def load(path):
    with open(path, encoding="utf8") as f:
        return parse(f.read(16385))


def main():
    p = argparse.ArgumentParser(description=__doc__)
    cmd = p.add_subparsers(dest="action", required=True)
    cmd.add_parser("prompt")
    score = cmd.add_parser("score")
    score.add_argument("answers")
    score.add_argument("--track", required=True)
    score.add_argument("--model", required=True)
    score.add_argument("--hardware", required=True)
    score.add_argument("--seconds", type=float)
    cmd.add_parser("verify").add_argument("file")
    c = cmd.add_parser("compare")
    c.add_argument("left")
    c.add_argument("right")
    cmd.add_parser("history").add_argument("file")
    a = p.parse_args()
    if a.action == "prompt":
        sys.stdout.buffer.write(PROMPT)
        return
    if a.action == "score":
        out = make(a.track, a.model, a.hardware, load(a.answers), a.seconds)
    if a.action == "history":
        out = history(load(a.file))
    if a.action == "verify":
        out = {"checked": check(load(a.file)), "total": len(KEY)}
    if a.action == "compare":
        out = compare(load(a.left), load(a.right))
    print(json.dumps(out, indent=2))


if __name__ == "__main__":
    try:
        main()
    except (ValueError, OSError, RecursionError) as error:
        sys.exit(str(error))
