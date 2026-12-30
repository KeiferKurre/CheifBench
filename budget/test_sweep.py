import itertools, unittest, hashlib
from pathlib import Path


class Sweep(unittest.TestCase):
    def test_exact_grid(self):
        self.assertTrue(
            Path(__file__).with_name("sweep.py").is_file(), "no budget harness"
        )
        import sweep as s

        plan = s.plan()
        self.assertEqual(len(plan), 96)
        self.assertEqual(
            set(plan),
            set(
                itertools.product(
                    ["stock", "slots", "trips", "rota"],
                    [1, 2, 3],
                    [4096, 8192, 16384, 32768],
                    [False, True],
                )
            ),
        )
        for task, repeat, cap, flag in plan:
            body = s.request_body(task, cap, flag)
            self.assertEqual(body["max_tokens"], cap)
            self.assertIs(body["chat_template_kwargs"]["enable_thinking"], flag)
            self.assertEqual(body["messages"][0]["content"], s.PROMPTS["system"])
            self.assertEqual(body["messages"][1]["content"], s.PROMPTS["tasks"][task])
            self.assertEqual(len(body["messages"]), 2)
            self.assertEqual(body["temperature"], 0)
            self.assertFalse(body["stream"])
        self.assertEqual(
            hashlib.sha256((s.ROOT / "coding/prompts.json").read_bytes()).hexdigest(),
            "96ca62f2e5930bdfcefb0e4bf637cc950cc8a7f8e3df0597c8557504cf080704",
        )

    def test_coverage(self):
        import sweep as s

        self.assertRaises(ValueError, s.validate, [])
        self.assertRaises(ValueError, s.validate, [{}])

    def test_receipt_guards(self):
        import sweep as s

        cell = s.plan()[0]
        k, i, n, on = cell
        row = dict(
            task=k,
            repeat=i,
            cap=n,
            thinking=on,
            model=s.MODEL,
            finish="length",
            status="execution",
            passed=0,
            total=64,
            seconds=8,
            request_sha256=s.fingerprint(cell),
            answer_sha256=s.digest(b""),
            answer_bytes=0,
            tokens=n,
            reasoning_seen=False,
            reasoning_tokens=0,
        )
        self.assertEqual(s.report([row], True)["missing"], 95)
        self.assertRaises(ValueError, s.validate, [row, row], True)
        for bad in [
            {"reasoning_tokens": 12},
            {"answer_sha256": "x"},
            {"request_sha256": "x"},
            {"model": "other"},
            {"seconds": -1},
            {"passed": 64},
        ]:
            self.assertRaises(ValueError, s.validate, [{**row, **bad}], True)
        import experiment

        self.assertEqual(
            experiment.public_fields(
                {
                    "usage": dict(
                        prompt_tokens=2,
                        completion_tokens=7,
                        completion_tokens_details={"reasoning_tokens": 4},
                    ),
                    "choices": [
                        {
                            "message": {
                                "reasoning_content": "private",
                                "content": "abc",
                            },
                            "finish_reason": "stop",
                        }
                    ],
                    "model": s.MODEL,
                },
                cell,
                1.0,
                "test",
            )["reasoning_tokens"],
            4,
        )
        self.assertNotIn(
            "private",
            str(
                experiment.public_fields(
                    {
                        "usage": dict(
                            prompt_tokens=2,
                            completion_tokens=7,
                            completion_tokens_details={"reasoning_tokens": 4},
                        ),
                        "choices": [
                            {
                                "message": {
                                    "reasoning_content": "private",
                                    "content": "abc",
                                },
                                "finish_reason": "stop",
                            }
                        ],
                        "model": s.MODEL,
                    },
                    cell,
                    1.0,
                    "test",
                )
            ),
        )


if __name__ == "__main__":
    unittest.main()
