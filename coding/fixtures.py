"""Trusted fixture builder. Never import candidate responses."""

import json, random, string, runpy
from pathlib import Path

P = Path(__file__).parent
randomizer = random.Random(29122026)
r = randomizer.randint
c = randomizer.choice
letters = string.ascii_uppercase
examples = {
    "stock": [
        ([], [[], []]),
        (
            [["A", 0, "X", 1, 1], ["A", 1, "Y", 0, -2], ["B", 0, "Y", 0, 3]],
            [[["Y", 3]], ["A"]],
        ),
        ([["A", 0, "X", 1, 1], ["A", 0, "X", 0, None]], [[], []]),
        ([["B", 0, "X", 0, -1], ["A", 0, "X", 0, 1]], [[["X", 0]], []]),
    ],
    "slots": [
        ([6, 4, 2, 2, [[[0, 2], [2, 6]], [[2, 7]], [[0, 1]]]], [[2, [0, 1]]]),
        ([4, 4, 1, 1, [[[0, 2]], [[2, 4]]]], []),
        ([4, 2, 2, 1, [[[-2, 6]], [[0, 2], [0, 2]]]], [[0, [0, 1]], [2, [0]]]),
        ([2, 4, 1, 1, [[]]], []),
    ],
    "trips": [
        (["A", "A", 4, 9, 1, []], [0, 4, []]),
        (["A", "B", 1, 9, 0, []], []),
        (
            [
                "A",
                "C",
                1,
                5,
                1,
                [
                    ["C", "A", "C", 1, 5, 9],
                    ["B", "B", "C", 3, 5, 6],
                    ["A", "A", "B", 1, 2, 1],
                ],
            ],
            [4, 5, ["A", "B"]],
        ),
        (
            ["A", "C", 0, 6, 0, [["B", "A", "C", 1, 6, 0], ["C", "A", "C", 1, 5, 0]]],
            [0, 5, ["C"]],
        ),
    ],
    "rota": [
        ([0, []], [0, [], []]),
        ([3, [["Y", 0, 2, "A", 1], ["X", 2, 5, "A", 1]]], [2, [], ["Y", "X"]]),
        ([3, [["Y", 0, 2, "A", 1], ["X", 2, 5, "B", 1]]], [2, ["X"], ["Y"]]),
        (
            [0, [["C", 0, 2, "X", 2], ["B", 0, 2, "X", 1], ["A", 0, 2, "X", 1]]],
            [3, ["A"], ["C"]],
        ),
    ],
}


def generate(k, i):
    if k == "stock":
        return [
            [
                c("ABCDEFGHIJKLM"),
                r(0, 3),
                c("PQRS"),
                r(0, 5),
                c([None, 0, -2, -1, -5, 1, 3, 4]),
            ]
            for _ in range(r(4, 80))
        ]
    if k == "slots":
        n = r(2, 10)
        end = r(8, 50)
        return [
            end,
            r(1, end // 2),
            r(1, 6),
            r(1, n),
            [
                [sorted([r(-8, end + 5), r(-8, end + 8)]) for _ in range(r(0, 7))]
                for _ in range(n)
            ],
        ]
    if k == "trips":
        legs = []
        for key in randomizer.sample(letters, r(8, 14)):
            t = r(0, 10)
            a, b = randomizer.sample("ABCD", 2)
            legs.append([key, a, b, t, t + r(1, 4), r(0, 9)])
        if i % 3 == 0:
            legs[:3] = [
                [legs[0][0], "A", "B", 1, 3, r(0, 4)],
                [legs[1][0], "B", "D", 5, 9, r(0, 4)],
                [legs[2][0], "A", "D", 1, 9, r(3, 11)],
            ]
        return ["A", "D", r(0, 1), r(9, 14), r(0, 2), legs]
    if k == "rota":
        jobs = []
        for key in randomizer.sample(letters, 12 if i < 3 else r(4, 9)):
            t = r(1, 9)
            jobs.append([key, t, t + r(1, 5), c("PQR"), r(1, 5)])
        return [r(0, 4), jobs]


if __name__ == "__main__":
    for task, anchors in examples.items():
        solve = runpy.run_path(str(P / "reference" / (task + ".py")))["solve"]
        for x, y in anchors:
            assert solve(x) == y, (x, solve(x), y)
        cases = list(anchors)
        for i in range(60):
            data = generate(task, i)
            cases.append((data, solve(data)))
        assert len({json.dumps(x) for x, _ in cases}) == len(cases)
        (P / (task + ".jsonl")).write_text(
            "".join(json.dumps(row, separators=(",", ":")) + "\n" for row in cases)
        )
        print(
            task,
            len(cases),
            "distinct inputs;",
            sum(bool(y) for x, y in cases),
            "nonempty results",
        )
