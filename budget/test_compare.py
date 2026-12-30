import unittest


class Contrast(unittest.TestCase):
    def test_match_not_row_order(self):
        from compare import contrast

        A = [
            dict(task="stock", repeat=1, status="pass"),
            dict(task="rota", repeat=1, status="wrong"),
            dict(task="slots", repeat=2, status="pass"),
        ]
        B = [
            dict(task="slots", repeat=2, status="pass"),
            dict(task="rota", repeat=1, status="pass"),
            dict(task="stock", repeat=1, status="execution"),
        ]
        self.assertEqual(
            contrast(A, B), {"both": 1, "gained": 1, "lost": 1, "neither": 0}
        )
        self.assertRaises(ValueError, contrast, A, B[:-1])
        self.assertRaises(ValueError, contrast, A + [A[0]], B)


if __name__ == "__main__":
    unittest.main()
