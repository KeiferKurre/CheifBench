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

    def test_pairing_and_interruptions(self):
        import report

        local = dict(
            task="trips",
            track="local",
            repeat=1,
            status="client_timeout",
            client_s=182.5,
        )
        cloud = dict(task="trips", track="cloud", repeat=1, status="pass", client_s=3)
        self.assertEqual(
            report.paired([cloud, local]),
            [dict(task="trips", repeat=1, local=0, cloud=1, cloud_minus_local=1)],
        )
        self.assertEqual(report.completed_median([local, cloud]), 3)
        self.assertIsNone(report.completed_median([local]))
        self.assertEqual(
            report.completed_median([dict(local, status="timeout", client_s=10)]), 10
        )
        self.assertFalse(report.replayable(local))
        partial = report.coverage([cloud, dict(local, status="infrastructure")])
        self.assertEqual(len(partial["missing"]), 22)
        self.assertEqual(len(partial["interrupted"]), 1)
        self.assertFalse(partial["complete"])
        self.assertEqual(report.paired([cloud]), [])

    def test_receipts(self):
        import report

        data = report.load()
        expected = report.summarize(data)
        self.assertEqual(expected["pairs"], 12)
        self.assertEqual(len(expected["paired"]), 12)
        self.assertEqual(
            sum(p["cloud_minus_local"] for p in expected["paired"]),
            expected["routes"]["cloud"]["passes"]
            - expected["routes"]["local"]["passes"],
        )
        self.assertTrue(report.coverage(data)["complete"])
        interrupted = report.summarize(
            [
                dict(
                    data[0],
                    status="client_timeout",
                    finish="client_timeout",
                    client_s=183.1,
                    passed=0,
                    first_miss=None,
                    answer_bytes=0,
                    answer_sha256=report.digest(b""),
                )
            ]
            + data[1:]
        )
        self.assertEqual(interrupted["routes"][data[0]["track"]]["completed"], 11)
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
