"""Check published aggregate consistency; not a raw audio or CAD replay."""

import csv
import statistics
from pathlib import Path


def load(name):
    with (
        Path(__file__)
        .with_name(name + ".csv")
        .open(encoding="utf-8", newline="") as stream
    ):
        return list(csv.DictReader(stream))


def total(rows, field):
    return sum(int(row[field]) for row in rows)


def verify():
    speech, conditions, stages, cad, attempts = map(
        load, ["speech", "conditions", "speech-stages", "cad", "cad-attempts"]
    )
    assert list(map(len, (speech, conditions, stages, cad, attempts))) == [
        3,
        63,
        1146,
        10,
        440,
    ]
    assert total(stages, "outputs") == 73344
    assert len({(r["system"], r["stage"], r["condition"]) for r in stages}) == len(
        stages
    )
    assert all(
        int(r["outputs"]) == 64 and int(r["matched"]) == int(int(r["stage"]) < 127)
        for r in stages
    )
    assert len({r["system"] for r in speech}) == 3
    for row in speech:
        model = row["system"]
        part = [r for r in stages if r["system"] == model and r["matched"] == "1"]
        assert len(part) == 381 and {int(r["stage"]) for r in part} == set(range(127))
        first = {r["condition"]: r for r in part if r["stage"] == "0"}
        for key in ("clean", "noise", "pause"):
            assert first[key]["exact"] == row[key]
        for key, raw in [
            ("names", "names_kept"),
            ("name_cases", "name_cases"),
            ("clean_errors", "word_errors"),
            ("clean_words", "ref_words"),
        ]:
            assert row[key] == first["clean"][raw]
        groups = [r for r in conditions if r["system"] == model]
        assert len(groups) == len({r["condition"] for r in groups}) == 21
        for c in groups:
            subset = [r for r in part if r["condition"] == c["condition"]]
            for key in (
                "outputs",
                "exact",
                "word_errors",
                "ref_words",
                "nonempty",
                "names_kept",
                "name_cases",
            ):
                assert total(subset, key) == int(c[key])
        for group, mapping in [
            (
                "stress",
                {
                    "stress_exact": "exact",
                    "speech_trials": "outputs",
                    "stress_errors": "word_errors",
                    "stress_words": "ref_words",
                },
            ),
            ("control", {"false_speech": "nonempty", "controls": "outputs"}),
        ]:
            subset = [r for r in groups if r["group"] == group]
            for key, raw in mapping.items():
                assert total(subset, raw) == int(row[key])
        assert (int(row["speech_trials"]), int(row["controls"])) == (19840, 3968)
    assert (
        len({(r["track"], r["system"], r["stage"], r["width"]) for r in attempts})
        == 440
    )
    for track, count, rounds in [("CPU edit", 174, 17), ("GPU source", 266, 26)]:
        logs = [r for r in attempts if r["track"] == track]
        assert len(logs) == count
        assert all(int(r["matched"]) == int(int(r["stage"]) < rounds) for r in logs)
        assert all(
            r["geometry_pass"] == ("0" if track == "CPU edit" else "") for r in logs
        )
        runs = [r for r in cad if r["track"] == track]
        assert len(runs) == len({r["system"] for r in runs}) == 5
        for row in runs:
            subset = [
                r for r in logs if r["system"] == row["system"] and r["matched"] == "1"
            ]
            assert {(int(r["stage"]), int(r["width"])) for r in subset} == {
                (n, w) for n in range(rounds) for w in (50, 60)
            }
            assert len(subset) == int(row["matched_outputs"]) and total(
                subset, "eos"
            ) == int(row["finished"])
            assert statistics.median(int(r["tokens"]) for r in subset) == float(
                row["median_tokens"]
            )
            assert round(statistics.median(float(r["ms"]) for r in subset)) == int(
                row["median_ms"]
            )
            assert row["geometry_pass"] == ("0" if track == "CPU edit" else "")
    print(
        "Verified: 73,344 speech outputs, 21 conditions, 266 GPU and 174 CPU CAD responses."
    )


if __name__ == "__main__":
    if not __debug__:
        raise SystemExit("Run without -O to enable checks")
    verify()
