# Code Duel 01 · Python assignments

[Interactive score sheet](https://keiferkurre.github.io/CheifBench/#arena/coding) · [Frozen protocol](PROTOCOL.md) · [Exact prompts](prompts.json) · [Receipts](receipts.json) · [Summary](summary.json) · [Responses](answers/)

**Claude Sonnet passed 12/12. Local Qwen4 passed 3/12.** Both delivered working inventory code on all three repeats. On the other jobs, all nine local calls reached the 4,096-token generation limit without returning visible code. That is a delivery failure under these settings, not nine incorrect implementations. All 15 nonempty submissions passed every check. The local inventory responses were byte-identical. No one should read this as a fourfold difference in coding ability.

| Route | Accepted | Nonempty responses | Limit reached with no code | Median client time |
|---|---:|---:|---:|---:|
| Local · `qwen4-35b-a3b` | 3/12 | 3 | 9 | 122.301 s |
| Cloud · `claude-sonnet-5-6` | 12/12 | 12 | 0 | 3.938 s |

### Per-job acceptance and paired differences

| Assignment | Local · 95% interval | Hosted · 95% interval | Run 1 | Run 2 | Run 3 |
|---|---:|---:|---:|---:|---:|
| Inventory replay | 3/3 · 43.9–100% | 3/3 · 43.9–100% | 0 | 0 | 0 |
| Meeting finder | 0/3 · 0.0–56.1% | 3/3 · 43.9–100% | +1 | +1 | +1 |
| Ticket planner | 0/3 · 0.0–56.1% | 3/3 · 43.9–100% | +1 | +1 | +1 |
| Crew dispatch | 0/3 · 0.0–56.1% | 3/3 · 43.9–100% | +1 | +1 | +1 |

Each cell in the last three columns is the hosted pass bit minus the local pass bit on the same task and repeat. A zero means the verdicts agree. A submission passes only at 64/64. The Wilson intervals are descriptive: three repeats on the same task can be correlated or even identical. These are **four different problems**, not 12 independent problems or 768 independent trials per route.

### Attempt ledger

| Job | Run | Route | Checks | Outcome | Finish | Bytes | Client s |
|---|---:|---|---:|---|---|---:|---:|
| Inventory replay | 1 | local | 64/64 | pass | stop | [909](answers/local-stock-1.txt) | 22.203 |
| Inventory replay | 1 | cloud | 64/64 | pass | end_turn | [636](answers/cloud-stock-1.txt) | 2.08 |
| Meeting finder | 1 | local | 0/64 | limit · no visible code | length | [0](answers/local-slots-1.txt) | 120.759 |
| Meeting finder | 1 | cloud | 64/64 | pass | end_turn | [609](answers/cloud-slots-1.txt) | 2.014 |
| Ticket planner | 1 | local | 0/64 | limit · no visible code | length | [0](answers/local-trips-1.txt) | 140.886 |
| Ticket planner | 1 | cloud | 64/64 | pass | end_turn | [893](answers/cloud-trips-1.txt) | 5.508 |
| Crew dispatch | 1 | local | 0/64 | limit · no visible code | length | [0](answers/local-rota-1.txt) | 127.72 |
| Crew dispatch | 1 | cloud | 64/64 | pass | end_turn | [1755](answers/cloud-rota-1.txt) | 8.892 |
| Meeting finder | 2 | local | 0/64 | limit · no visible code | length | [0](answers/local-slots-2.txt) | 116.421 |
| Meeting finder | 2 | cloud | 64/64 | pass | end_turn | [579](answers/cloud-slots-2.txt) | 1.955 |
| Ticket planner | 2 | local | 0/64 | limit · no visible code | length | [0](answers/local-trips-2.txt) | 142.934 |
| Ticket planner | 2 | cloud | 64/64 | pass | end_turn | [933](answers/cloud-trips-2.txt) | 4.537 |
| Crew dispatch | 2 | local | 0/64 | limit · no visible code | length | [0](answers/local-rota-2.txt) | 123.843 |
| Crew dispatch | 2 | cloud | 64/64 | pass | end_turn | [1429](answers/cloud-rota-2.txt) | 8.223 |
| Inventory replay | 2 | local | 64/64 | pass | stop | [909](answers/local-stock-2.txt) | 22.32 |
| Inventory replay | 2 | cloud | 64/64 | pass | end_turn | [634](answers/cloud-stock-2.txt) | 2.04 |
| Ticket planner | 3 | local | 0/64 | limit · no visible code | length | [0](answers/local-trips-3.txt) | 143.115 |
| Ticket planner | 3 | cloud | 64/64 | pass | end_turn | [860](answers/cloud-trips-3.txt) | 4.981 |
| Crew dispatch | 3 | local | 0/64 | limit · no visible code | length | [0](answers/local-rota-3.txt) | 123.896 |
| Crew dispatch | 3 | cloud | 64/64 | pass | end_turn | [1438](answers/cloud-rota-3.txt) | 8.116 |
| Inventory replay | 3 | local | 64/64 | pass | stop | [909](answers/local-stock-3.txt) | 21.831 |
| Inventory replay | 3 | cloud | 64/64 | pass | end_turn | [618](answers/cloud-stock-3.txt) | 2.001 |
| Meeting finder | 3 | local | 0/64 | limit · no visible code | length | [0](answers/local-slots-3.txt) | 114.566 |
| Meeting finder | 3 | cloud | 64/64 | pass | end_turn | [573](answers/cloud-slots-3.txt) | 3.339 |

Follow a byte count to see the exact text returned, including any Markdown fencing. A zero-byte file is intentional. `execution` in the receipts includes the grader receiving no callable function. `timeout` means the grading sandbox exceeded its limit; `client_timeout` denotes a request without a completed response, excluded from the median and replay. Use `python3 coding/report.py --coverage` to identify missing or interrupted cells; incomplete trials do not produce ranked scores.


## What was measured

This is single-turn code generation with no tools or feedback. It tests whether a route can produce a working function from a specification, not whether an agent can navigate a repository, write its own tests or recover from a failed build. The four assignments and their fixtures were written for this experiment. They were not sampled from any broader population. The work is separate from the [Relay 12 smoke test](../challenge/README.md) and [historical standings](../rankings/README.md).

| Job | Required behavior | Cases and expected outputs | Reference |
|---|---|---|---|
| Inventory replay | Keep the winning revision, handle tombstones and reject overdrafts | [stock](stock.jsonl) | [solution](reference/stock.py) |
| Meeting finder | Combine touching availability without switching employees | [slots](slots.jsonl) | [solution](reference/slots.py) |
| Ticket planner | Apply one discount, respect transfer gaps and break itinerary ties | [trips](trips.jsonl) | [solution](reference/trips.py) |
| Crew dispatch | Optimize two schedules with travel, job-count and lexical tie-breaks | [rota](rota.jsonl) | [solution](reference/rota.py) |

The [freeze commit](https://github.com/KeiferKurre/CheifBench/commit/efc7473361fcfb620e265aeef73f211b08038928) predates the first model call. Only the common system text and one task specification went into each fresh request. Cases were held out at inference time and are now public. All four reference solutions passed; a null solution and malformed code failed. [A second implementation](crosscheck.py) checked the expected answers for all 256 inputs. Each line of the case files is `[input, expected]`; line numbers start at one.

## Route and timing notes

- **Local:** `qwen4-35b-a3b`, resident Qwen4 35B A3B abliterated UD-Q8_K_XL on Ryzen AI Max+ 395 / Radeon 8060S, 128 GB unified. Reported llama.cpp build `b2-9091df3`, six configured slots, Q8 K/V, flash attention enabled. HTTP chat completions, temperature 0, 4,096 tokens including reasoning. [Machine and driver inventory](../environment/README.md) is context, not telemetry for each attempt.
- **Hosted:** `claude-sonnet-5-6` as reported in Claude Code 2.1.358 subscription usage. Sonnet selector, print mode, one turn, tools disabled, strict MCP config, fresh empty working directory. Hardware, model revision, sampling and internal token limit not independently attested.
- Both had an 8,192-byte response allowance and 180-second client timeout. One attempt per scheduled cell, including the initial smoke pair. The two requests in a pair could overlap, then the next pair started. Client time uses a monotonic clock and includes the different HTTP and CLI paths. No isolation of background load, cache reuse or inference time. No API cost or energy estimate. An empty visible response at a length stop is a failure to deliver code, **not** evidence that an algorithm failed its cases.

## Verify offline

From the repository root, Python 3.10+ for the report. The first command validates coverage, IDs, task and response hashes, then regenerates the summary from recorded grades without executing answers. The second checks the result against the saved summary. Matching hashes establish consistency, not model identity. `prompt_sha256` covers only the individual user task in UTF-8; the common system instruction is in the frozen `prompts.json`. Blank response files preserve zero-byte returns. With Windows Git, disable text conversion when checking out these files.

```sh
python3 coding/report.py
python3 coding/test_report.py
python3 coding/crosscheck.py
```

**Optional execution replay.** Treat generated code as untrusted. Use an isolated disposable Linux host. The runner expects Bubblewrap and the Arch paths `/usr/bin/python3.14` and `/usr/lib`. It does not fall back to unconfined execution. First check the controls. Do not use it to run arbitrary outside submissions. The published test host used CPython 3.14.10 and Bubblewrap 0.13.1. Limits: 3 CPU seconds, 6 wall seconds, 256 MiB address space, 1 MiB output. A different environment may change resource failures.

```sh
python3 coding/test_grader.py
python3 coding/report.py --replay
python3 coding/grade.py stock coding/answers/local-stock-1.txt
```

The grader runs one program per attempt and checks all 64 JSON outputs in order. A program exception fails the submission as a whole. No reasoning traces, provider identifiers for sessions or personal files are included. The [fixture generator](fixtures.py) is provided for inspection; replay uses the frozen files, not a regenerated set.
