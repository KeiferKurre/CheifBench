# Code Duel 02 · When does Qwen4 need more room?

[Compare any two settings](https://keiferkurre.github.io/CheifBench/#arena/budget) · [Protocol](PROTOCOL.md) · [Receipts](receipts.json) · [Summary](summary.json) · [Original coding trial](../coding/README.md)

**With reasoning enabled, Qwen4 passed 4/12 at 4K and 10/12 at 32K.** The larger allowance kept all four previous passes and recovered six more: two each in meeting scheduling, ticket planning and crew dispatch. The remaining two returned code but failed correctness checks. No 32K response was blank.

With reasoning disabled, every attempt returned text, but **none of the 24 ticket-planning or dispatch attempts passed**. Removing empty responses and producing correct code are different goals.

## Same jobs, eight settings

K means 1,024 generated tokens, including reasoning, not the context length. Each setting repeats the same four Python tasks three times. One attempt passes only if all 64 fixtures match. Times and token counts below are medians over all 12 responses in that row, including failures.

| Cap | Reasoning | Passed | Blank | Length stops | Client s | Total tokens | Reasoning tokens | Gained / lost vs 4K on | Gained / lost vs same cap on |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 4K | Off | 5/12 | 0 | 1 | 52.8 | 551 | 0 | +2 / −1 | +2 / −1 |
| 4K | On | 4/12 | 8 | 8 | 447.1 | 4096 | 4096 | +0 / −0 | +0 / −0 |
| 8K | Off | 5/12 | 0 | 0 | 57.9 | 578.5 | 0 | +2 / −1 | +2 / −1 |
| 8K | On | 4/12 | 8 | 8 | 900.3 | 8192 | 8192 | +0 / −0 | +0 / −0 |
| 16K | Off | 6/12 | 0 | 0 | 36.2 | 343 | 0 | +2 / −0 | +2 / −0 |
| 16K | On | 4/12 | 7 | 7 | 1392.4 | 16384 | 16384 | +1 / −1 | +0 / −0 |
| 32K | Off | 5/12 | 0 | 0 | 52.3 | 518.5 | 0 | +2 / −1 | +0 / −5 |
| 32K | On | 10/12 | 0 | 0 | 492.3 | 6622 | 6250 | +6 / −0 | +0 / −0 |

A gain means an attempt failed under the reference setting and passed under the selected one, matched on task and repeat number. A loss is the reverse. These pairs are for accounting, not identical random draws. An output can stop at the length limit with or without visible text. The 4K-off length stop returned an oversized answer.

| Cap | Reasoning | Inventory | Meetings | Trips | Dispatch |
|---|---|---:|---:|---:|---:|
| 4K | Off | 2/3 | 3/3 | 0/3 | 0/3 |
| 4K | On | 3/3 | 1/3 | 0/3 | 0/3 |
| 8K | Off | 2/3 | 3/3 | 0/3 | 0/3 |
| 8K | On | 3/3 | 1/3 | 0/3 | 0/3 |
| 16K | Off | 3/3 | 3/3 | 0/3 | 0/3 |
| 16K | On | 3/3 | 1/3 | 0/3 | 0/3 |
| 32K | Off | 2/3 | 3/3 | 0/3 | 0/3 |
| 32K | On | 3/3 | 3/3 | 2/3 | 2/3 |

## Why 32K helped

The server had its own **16,384-token reasoning ceiling**. At a total cap of 16,384, a response could use the entire allowance before returning any code. At 32K, five attempts reached that separate reasoning ceiling and still returned code. Three passed. The largest response in this run used 16,995 tokens in total. This is evidence that extra room mattered here, not that 32K is the minimum or that every hard problem needs a long reasoning phase.

The difference was not just headroom. Some runs at a higher cap actually used fewer tokens. Temperature zero did not guarantee identical output on the shared server. No setting was tested on fresh held-out tasks, and these repeated outcomes do not justify claims about general model quality. The first [Code Duel](../coding/README.md) measured 3/12 locally under a different execution schedule. The new 4/12 baseline is a fresh run, not a correction. There were no cloud requests in this sweep.

## Audit the results

- [Frozen experiment](https://github.com/KeiferKurre/CheifBench/commit/86da67057d7687e8dfbb11bfde63c7fab8397c2d) · [exact prompts](../coding/prompts.json) · [common grader](../coding/grade.py). The [protocol](PROTOCOL.md) records hardware, software and model fingerprints. All four reference programs passed, and a separate implementation checked all 256 fixture outputs.
- The 96 requests were collected December 30, 2026 UTC. Up to three local requests ran concurrently on an already loaded six-slot server. Times include queueing and cannot be compared as model latency against the earlier local vs cloud trial. No defaults were changed. The server reported reasoning on all 48 enabled requests and zero reasoning tokens on all 48 disabled requests.
- `finish` records the server stop reason; `status` is the grader result. A blank answer is zero visible bytes. The common grader labels these `execution` because no function was delivered. `wrong` means a returned result disagreed with a fixture. `size` exceeds the 8,192-byte answer limit. The grader's timeout is distinct from generation length. The summary is computed from the numeric receipts, not by grading language or style.
- All 96 local answers were replayed in the sandbox and matched their recorded grades. This release publishes receipts and hashes, **not** the private answer directory or reasoning text. Public readers can reproduce the aggregates, not independently re-execute these exact answers. The `request_sha256` covers compact, sorted-key JSON as implemented in [sweep.py](sweep.py); `answer_sha256` covers the visible response bytes. Hashes do not authenticate model identity.

From the repo root, Python 3.10+; the following commands require no network or model:

```sh
python3 budget/test_sweep.py
python3 budget/test_compare.py
python3 budget/compare.py
```

`compare.py` validates task coverage and request fingerprints, then recomputes [summary.json](summary.json). The live runner is opt-in and specific to the matching local service, paths and Linux sandbox. `python3 budget/experiment.py --help` describes the entry point. Only use `compare.py FOLDER --replay` with your own local run directory and an isolated grading host. Never run arbitrary third-party answers on the host.
