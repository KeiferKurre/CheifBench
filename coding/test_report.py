import unittest
from pathlib import Path


class Evidence(unittest.TestCase):
    def test_summary(self):
        self.assertTrue(
            Path(__file__).with_name("report.py").is_file(), "missing paired report"
        )
        import report

        self.assertEqual(report.interval(0, 3), [0.0, 56.1])
        self.assertEqual(report.interval(3, 3), [43.9, 100.0])
        self.assertEqual(report.interval(1, 3), [6.1, 79.2])
        with self.assertRaises(ValueError):
            report.summarize([])

    def test_receipts(self):
        import report

        data = report.load()
        expected = report.summarize(data)
        self.assertEqual(expected["pairs"], 12)
        self.assertEqual(len(expected["tasks"]), 4)
        for r in data:
            with self.assertRaises(ValueError):
                report.summarize([*data, r])
        for k, v in [
            ("status", "invalid"),
            ("client_s", -1),
            ("repeat", 0),
            ("answer_sha256", "bad"),
            ("prompt_sha256", "bad"),
            ("passed", 65),
            ("total", 63),
            ("model", "unknown"),
        ]:
            with self.assertRaises(ValueError, msg=k):
                report.summarize([{**data[0], k: v}] + data[1:])
        self.assertEqual(expected, report.load("summary.json"))


if __name__ == "__main__":
    unittest.main()
