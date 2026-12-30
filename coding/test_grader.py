import unittest
from pathlib import Path


class Evidence(unittest.TestCase):
    def test_reference_and_negative_controls(self):
        self.assertTrue(
            Path(__file__).with_name("grade.py").exists(), "missing isolated grader"
        )
        import grade as g

        for k in ("stock", "slots", "trips", "rota"):
            cases = g.data(k)
            self.assertGreaterEqual(len(cases), 50)
            good = g.score(k, g.reference(k))
            self.assertEqual(good["passed"], len(cases), (k, good))
            self.assertEqual(g.score(k, "def solve(data): return None")["passed"], 0)
            self.assertEqual(g.score(k, "not valid python!")["status"], "execution")
            self.assertEqual(
                g.score(k, "def solve(data): return []" + " " * 8192)["status"], "size"
            )
            self.assertEqual(g.score(k, g.reference(k) + "\n# note")["status"], "pass")


if __name__ == "__main__":
    unittest.main()
