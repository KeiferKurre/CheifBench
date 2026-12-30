# Code Duel 03 · How much room does Qwen4 need?

[Interactive comparison](https://keiferkurre.github.io/CheifBench/#arena/headroom) · [Frozen protocol](PROTOCOL.md) · [Prompts](prompts.json) · [48 receipts](receipts.json) · [Summary](summary.json)

**20K, 24K and 32K each passed 11/12.** The tie hides a trade. At both 20K and 24K, Qwen4 solved a grant allocation that the 32K control missed, but failed a crate-packing attempt that 32K passed. The two smaller caps missed different packing repeats. Only the 32K control met the [rule fixed before the run](https://github.com/KeiferKurre/CheifBench/commit/ff913dd562e70f86d64f9b964c000db82b71ced7): no blanks or length stops, at least one pass on every job, and no job below the control’s pass count.

**No answer was cut off.** All 48 responses returned visible code with a normal stop. The longest used 17,064 tokens, less than even the 18,432-token allowance. The six misses were incorrect results on the test cases, not evidence of a binding generation limit. This run does not establish a minimum token requirement. No production setting changed.

## Acceptance by task

Three attempts per task and cap. Each requires 64/64 checks. Gains and losses refer to the same job and repeat compared with 32K, not statistically independent trials.

| Cap | Passed | Cache | Edits | Crates | Grants | Gained | Lost | Meets rule |
|---|---:|---:|---:|---:|---:|---:|---:|---|
| 18K | 9/12 | 3/3 | 2/3 | 3/3 | 1/3 | 0 | 2 | No |
| 20K | 11/12 | 3/3 | 3/3 | 2/3 | 3/3 | 1 | 1 | No |
| 24K | 11/12 | 3/3 | 3/3 | 2/3 | 3/3 | 1 | 1 | No |
| 32K | 11/12 | 3/3 | 3/3 | 3/3 | 2/3 | 0 | 0 | Yes · control |

## Token use and time

K = 1,024 generated tokens, including reasoning. This is not the context window. The separate reasoning ceiling was 16,384 tokens throughout. Eight responses reached that ceiling. The last column includes queueing and shared load, not just inference. Reported medians cover all 12 attempts at each setting.

| Cap | Max used | Median used | Median reasoning | Reached reasoning ceiling | Blanks | Length stops | Median client seconds |
|---|---:|---:|---:|---:|---:|---:|---:|
| 18K | 16,959 | 5,497 | 5,147 | 1 | 0 | 0 | 443.7 |
| 20K | 16,936 | 5,581 | 5,241.5 | 2 | 0 | 0 | 456.8 |
| 24K | 16,896 | 5,249 | 4,830.5 | 3 | 0 | 0 | 416.8 |
| 32K | 17,064 | 7,295 | 6,846.5 | 2 | 0 | 0 | 580.1 |

## Every miss

| Cap | Task | Repeat | Checks passed | First missed fixture (line) | Tokens used |
|---|---|---:|---:|---:|---:|
| 18K | [grants](grants.jsonl) | 2 | 5/64 | 2 | 4,194 |
| 18K | [grants](grants.jsonl) | 3 | 8/64 | 2 | 14,932 |
| 18K | [patches](patches.jsonl) | 1 | 4/64 | 2 | 2,737 |
| 20K | [crates](crates.jsonl) | 2 | 1/64 | 2 | 16,936 |
| 24K | [crates](crates.jsonl) | 1 | 62/64 | 3 | 4,053 |
| 32K | [grants](grants.jsonl) | 3 | 2/64 | 2 | 3,051 |

## Reproducibility

- Four fresh specifications: [expiring cache](reference/cache.py), [simultaneous edits](reference/patches.py), [crate packing](reference/crates.py) and [capped grants](reference/grants.py). Each JSONL file has 64 `[input, expected]` lines. [A second implementation](fixtures.py) checked all 256 expectations. The prompts and checker were frozen before inference and published afterward. They are now public; treat future runs accordingly.
- The December 30, 2026 local run used the same resident Qwen4 35B A3B abliterated UD-Q8_K_XL configuration as [Duel 02](../budget/PROTOCOL.md). The worker build, configuration fingerprint, weight names, sizes and modification times matched. No hosted calls, tool feedback or edits to the answers. Up to three requests shared the machine. Temperature zero did not guarantee identical output. No inference about speed or general model ability follows from this small workload.
- [trial.py](trial.py) binds the new tasks to the existing [controller](../budget/experiment.py), [request format](../budget/sweep.py), [paired comparison](../budget/compare.py) and [isolated grader](../coding/grade.py). All 48 stored visible responses were replayed locally and their grades matched. The receipts include request and answer hashes, not answer text or private reasoning. They support public recomputation of the summary, not third-party replay of the exact private answers or independent attestation of model identity.

From the repository root, Python 3.10+:

```sh
python3 headroom/trial.py --verify headroom
```

This recomputes the summary from the published receipts without inference. To check the reference programs and negative controls on a matching Linux host with Bubblewrap and `/usr/bin/python3.14`, run `python3 headroom/test_trial.py`. The opt-in `--run` and `--replay` modes are for a separate private output directory on the matching test rig, not the public receipt folder. See the [execution and resource limits](../coding/README.md#verify-offline).
