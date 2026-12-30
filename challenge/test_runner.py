from pathlib import Path
import unittest


class Challenge(unittest.TestCase):
    def test_receipts(self):
        program = Path(__file__).with_name("run.py")
        self.assertTrue(program.exists(), "Challenge runner missing")
        import run as runner

        good = runner.make("local", "Example", "Example GPU", runner.KEY)
        self.assertEqual(runner.check(good), len(runner.KEY))
        self.assertEqual(len(good["answers"]), 12)
        bad = {**good, "answers": {**good["answers"], "A": "invalid"}}
        self.assertRaises(ValueError, runner.check, bad)
        for k, v in [
            ("score", -1),
            ("suite", "stale"),
            ("track", "invalid"),
            ("model", "bad\nname"),
            ("duration_s", -3),
            ("answers", {}),
            ("prompt_sha256", "bad"),
            ("other", "extra"),
        ]:
            with self.assertRaises(ValueError, msg=k):
                runner.check({**good, k: v})
        other = runner.make(
            "cloud", "Example B", "Hosted", {**runner.KEY, "A": "invalid"}
        )
        self.assertEqual(runner.check(other), 11)
        self.assertEqual(runner.compare(good, other)["left_only"], ["A"])
        for raw in ['{"A":1,"A":2}', "NaN", '{"A": Infinity}']:
            self.assertRaises(ValueError, runner.parse, raw)
        self.assertRaises(
            ValueError, runner.make, "local", "test", "gpu", {**runner.KEY, "A": True}
        )

    def test_history(self):
        import run as runner

        p = Path(__file__).parent
        local = runner.load(p / "local.json")
        cloud = runner.load(p / "cloud.json")
        self.assertEqual(runner.compare(local, cloud)["right_only"], ["F"])
        before = dict(
            date="2026-01-01", driver="D1", engine="E1", revision="V1", receipt=local
        )
        after = dict(
            before,
            date="2026-01-02",
            driver="D2",
            receipt=dict(local, score=12, answers=runner.KEY),
        )
        changes = runner.history([after, before])
        self.assertEqual(changes[1]["gained"], ["F"])
        self.assertEqual(changes[1]["changed"], ["driver"])
        self.assertRaises(
            ValueError, runner.history, [before, dict(after, receipt=cloud)]
        )
        self.assertRaises(
            ValueError, runner.history, [before, dict(after, date="missing")]
        )


if __name__ == "__main__":
    unittest.main()
