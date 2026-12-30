import unittest, itertools, json, copy
from pathlib import Path


class Checks(unittest.TestCase):
    def test_schedule(self):
        self.assertTrue(
            Path(__file__).with_name("trial.py").exists(), "missing headroom experiment"
        )
        import trial as t

        caps = [18432, 20480, 24576, 32768]
        cells = t.s.plan()
        self.assertEqual(len(cells), 48)
        self.assertEqual(
            set(cells),
            set(
                itertools.product(
                    ("cache", "patches", "crates", "grants"), range(1, 4), caps, [True]
                )
            ),
        )
        for i in range(0, len(cells), 4):
            self.assertEqual(set(x[2] for x in cells[i : i + 4]), set(caps))
            self.assertEqual(len(set(x[0] for x in cells[i : i + 4])), 4)
        for task in t.s.PROMPTS["tasks"]:
            bodies = [t.s.request_body(task, cap, True) for cap in caps]
            self.assertEqual([b.pop("max_tokens") for b in bodies], caps)
            self.assertTrue(
                all(
                    b == bodies[0]
                    and b["chat_template_kwargs"]["enable_thinking"] is True
                    for b in bodies
                )
            )
            self.assertEqual(
                bodies[0]["messages"][1]["content"], t.s.PROMPTS["tasks"][task]
            )
            self.assertEqual(t.experiment.grade.ROOT, Path(__file__).parent.resolve())
            self.assertIn(task + ".jsonl", t.experiment.fixtures())
        self.assertRaises(ValueError, t.s.validate, [])

    def test_selection(self):
        import trial as t

        baseline = dict(tasks=[3, 3, 2, 2], length=0, blank=0)
        self.assertTrue(t.qualifies(baseline, baseline))
        for bad in [
            dict(baseline, length=1),
            dict(baseline, blank=1),
            dict(baseline, tasks=[3, 3, 1, 3]),
            dict(baseline, tasks=[3, 3, 0, 3]),
        ]:
            self.assertFalse(t.qualifies(bad, baseline))
        self.assertFalse(
            t.qualifies(
                dict(baseline, tasks=[3, 3, 0, 3]), dict(baseline, tasks=[3, 3, 0, 3])
            )
        )

    def test_fixtures(self):
        import trial as t, fixtures

        for k in t.s.PROMPTS["tasks"]:
            rows = t.grade.data(k)
            self.assertEqual(len(rows), 64)
            self.assertEqual(len(set(json.dumps(x) for x, y in rows)), 64)
            for x, y in rows:
                self.assertEqual(
                    fixtures.independent(k, copy.deepcopy(x)), y, (k, x, y)
                )
            self.assertEqual(t.grade.score(k, t.grade.reference(k))["status"], "pass")
            self.assertEqual(
                t.grade.score(k, "def solve(data): return None")["passed"], 0
            )
            self.assertEqual(
                t.grade.score(k, "def solve(data): return []" + " " * 8192)["status"],
                "size",
            )


if __name__ == "__main__":
    unittest.main()
