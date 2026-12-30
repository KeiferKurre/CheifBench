"""Generate independently verified JSON fixtures. Never import a candidate."""

from fractions import Fraction
from pathlib import Path
from random import Random
import runpy, json, string, copy

ROOT = Path(__file__).parent


def cache(d):
    capacity, events = d
    size = {}
    time = {}
    until = {}
    reads = []
    out = []
    for i, (t, op, k, *args) in enumerate(events):
        for key in list(size):
            if until[key] <= t:
                del size[key]
        if op == "get":
            reads.append(size.get(k, -1))
            time[k] = i
        else:
            size.pop(k, None)
            if op == "put" and args[0] <= capacity and args[1]:
                size[k] = args[0]
                time[k] = i
                until[k] = t + args[1]
                while sum(size.values()) > capacity:
                    old = min(size, key=time.get)
                    out.append(old)
                    size.pop(old)
    return [reads, out, sorted(size, key=time.get)]


def patches(d):
    word, edits = d
    ok = []
    bad = []

    def clash(a, b):
        x, y = a[1:3]
        l, r = b[1:3]
        if x == y:
            return l < x < r
        if l == r:
            return x < l < y
        return y > l and r > x

    for e in sorted(edits, key=lambda v: (-v[-1], v[0])):
        if any(clash(e, x) for x in ok):
            bad.append(e[0])
        else:
            ok.append(e)
    # Right to left: splice replacements before undoing insertion-order ties.
    for _, lo, hi, repl, _ in sorted(reversed(ok), key=lambda e: (-e[1], -e[2])):
        word = word[:lo] + repl + word[hi:]
    return [word, bad]


def crates(d):
    cap, items, ban = d
    bins = []
    weights = []
    best = None

    def visit(i):
        nonlocal best
        if best and len(bins) > best[0]:
            return
        if i == len(items):
            score = [
                len(bins),
                sum((cap - w) ** 2 for w in weights),
                sorted(sorted(b) for b in bins),
            ]
            if best is None or score < best:
                best = score
            return
        k, w = items[i]
        for j, b in enumerate(bins):
            if (
                len(b) == 3
                or weights[j] + w > cap
                or any([k, z] in ban or [z, k] in ban for z in b)
            ):
                continue
            b.append(k)
            weights[j] += w
            visit(i + 1)
            weights[j] -= w
            b.pop()
        bins.append([k])
        weights.append(w)
        visit(i + 1)
        weights.pop()
        bins.pop()

    visit(0)
    return best


def grants(d):
    money, requests = d
    awards = {k: 0 for k, w, m in requests}
    pending = [r for r in requests if r[2]]
    while pending and money:
        total = sum(w for k, w, m in pending)
        q = {k: Fraction(w * money, total) for k, w, m in pending}
        # Removing one saturated item at a time can only increase remaining quotas.
        take = next((x for x in pending if q[x[0]] >= x[2]), None)
        if take:
            k, w, m = take
            awards[k] = m
            money -= m
            pending.remove(take)
            continue
        for k, v in q.items():
            awards[k] = int(v)
            money -= int(v)
        for k in sorted(q, key=lambda k: (int(q[k]) - q[k], k)):
            if not money:
                break
            awards[k] += 1
            money -= 1
    return [money, [list(x) for x in sorted(awards.items())]]


def independent(k, d):
    return {"cache": cache, "patches": patches, "crates": crates, "grants": grants}[k](
        d
    )


anchors = {
    "cache": [
        ([1, []], [[], [], []]),
        ([2, [[0, "put", "A", 2, 2], [2, "get", "A"]]], [[-1], [], []]),
        (
            [
                2,
                [
                    [1, "put", "A", 1, 6],
                    [1, "put", "B", 1, 7],
                    [1, "get", "A"],
                    [1, "put", "C", 1, 2],
                ],
            ],
            [[1], ["B"], ["A", "C"]],
        ),
        (
            [1, [[0, "put", "A", 1, 3], [0, "put", "A", 3, 2], [1, "get", "A"]]],
            [[-1], [], []],
        ),
    ],
    "patches": [
        (["", []], ["", []]),
        (["abc", [["B", 0, 3, "x", 0], ["A", 1, 1, "y", 0]]], ["aybc", ["B"]]),
        (
            [
                "abcd",
                [
                    ["X", 1, 3, "", 9],
                    ["B", 1, 1, "b", 4],
                    ["A", 1, 1, "a", 4],
                    ["E", 3, 3, "e", 9],
                    ["F", 2, 2, "q", 8],
                ],
            ],
            ["aabed", ["F"]],
        ),
        (
            ["cat", [["A", 0, 1, "h", 1], ["B", 1, 3, "i", 1], ["C", 3, 3, "s", 1]]],
            ["his", []],
        ),
    ],
    "crates": [
        ([4, [], []], [0, 0, []]),
        ([4, [["C", 1], ["A", 2], ["B", 1]], []], [1, 0, [["A", "B", "C"]]]),
        (
            [4, [["D", 1], ["A", 1], ["C", 1], ["B", 1]], []],
            [2, 8, [["A", "B"], ["C", "D"]]],
        ),
        ([3, [["B", 1], ["A", 1]], [["B", "A"]]], [2, 8, [["A"], ["B"]]]),
    ],
    "grants": [
        ([7, []], [7, []]),
        ([5, [["B", 1, 9], ["A", 1, 9]]], [0, [["A", 3], ["B", 2]]]),
        (
            [9, [["Y", 10, 1], ["Z", 1, 9], ["A", 1, 9]]],
            [0, [["A", 4], ["Y", 1], ["Z", 4]]],
        ),
        ([7, [["A", 20, 0], ["B", 1, 2]]], [5, [["A", 0], ["B", 2]]]),
    ],
}


def generate(k, i, rng):
    r = rng.randint
    c = rng.choice
    names = list(string.ascii_uppercase) + ["AA", "AB", "XA", "ZA"]
    if k == "cache":
        t = 0
        events = []
        cap = r(2, 12)
        for j in range(r(18, 80)):
            t += c([0, 0, 1, 2])
            op = c(["get", "get", "drop", "put", "put", "put"])
            events.append(
                [t, op, c("ABCDE")] + ([r(1, cap + 1), r(0, 12)] if op == "put" else [])
            )
        return [cap, events]
    if k == "patches":
        word = "".join(rng.choices("abcz", k=r(0, 35)))
        edits = []
        for key in rng.sample(names, r(6, 27)):
            lo = r(0, len(word))
            hi = c([lo, r(lo, len(word))])
            edits.append(
                [key, lo, hi, "".join(rng.choices("wxy", k=r(0, 3))), r(-2, 3)]
            )
        return [word, edits]
    if k == "crates":
        cap = r(5, 16)
        ids = rng.sample(names, 10 if i < 4 else r(4, 9))
        ban = [rng.sample(ids, 2) for _ in range(r(0, 8))]
        return [cap, [[x, r(1, cap)] for x in ids], ban + ban[:1]]
    if k == "grants":
        maximum = 10**16 if i % 3 == 0 else 100
        return [
            r(1, maximum),
            [
                [x, c([1, 2, r(1, maximum)]), c([0, r(1, maximum), r(1, maximum)])]
                for x in rng.sample(names, r(4, 30))
            ],
        ]


if __name__ == "__main__":
    for k, seed in anchors.items():
        rng = Random("cheifbench-duel03-" + k)
        solve = runpy.run_path(str(ROOT / "reference" / (k + ".py")))["solve"]
        cases = list(seed)
        for i in range(60):
            d = generate(k, i, rng)
            cases.append((d, solve(copy.deepcopy(d))))
        for x, y in cases:
            if solve(copy.deepcopy(x)) != y or independent(k, copy.deepcopy(x)) != y:
                raise ValueError((k, x, y, independent(k, x)))
        if len(set(json.dumps(d) for d, _ in cases)) != 64:
            raise ValueError(k)
        path = ROOT / (k + ".jsonl")
        text = "".join(json.dumps(row, separators=(",", ":")) + "\n" for row in cases)
        if path.exists() and path.read_text() != text:
            raise ValueError("existing fixture differs")
        if not path.exists():
            path.write_text(text)
        print(k, len(cases), "cross-checked")
