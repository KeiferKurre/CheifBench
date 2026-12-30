# Code Duel 03 · How much room does Qwen4 need after reasoning?

This trial holds reasoning on and varies only the **total generation cap**. It is not a rerun of the public Code Duel 01 jobs. The [four assignments](prompts.json) were written and checked before inference; no fixtures, example solutions or feedback are sent to the model. Neither prompts nor expected answers will be published until the run ends. No cloud inference. The initial two-mode setup probe and unrelated warmup are unscored.

| Total tokens | Remaining if reasoning uses 16,384 |
|---:|---:|
| 18,432 | 2,048 |
| 20,480 | 4,096 |
| 24,576 | 8,192 |
| 32,768 (control) | 16,384 |

The second column is arithmetic headroom, not a reserved answer budget. Template markers and stop tokens can consume some of it. This is not the context-window setting.

## Frozen procedure

- Use the resident local Qwen4 35B A3B abliterated UD-Q8_K_XL, temperature zero, template thinking on and the existing server reasoning limit of 16,384. Same controller, request schema and [environment baseline](../budget/PROTOCOL.md) as Duel 02. Check the worker build, settings fingerprint and weight metadata before the run; recheck at each call. Do not change defaults or load another model.
- One independent single-turn request per scheduled cell. Four cap settings × four new jobs × three repeats = 48 submissions. The [dispatch plan](trial.py) rotates jobs and caps in blocks of four, each covering every job and cap once. Up to three requests at once on the normal six-slot service, no model tools, no grading feedback, no resampling. The first block counts. Client timeout 3,600 seconds. Stop on infrastructure or worker/receipt mismatches. Never silently retry an unfinished cell. Withhold the cap recommendation if the grid is incomplete.
- Each assignment has 64 cases: four hand-checked anchors and 60 generated inputs. Check every expected answer with a second implementation before inference. Require valid references to pass, negative controls to fail. Same [sandbox and grader](../coding/grade.py) as the original: single Python function, 8,192 bytes of visible answer before optional fence removal, 3 CPU seconds and 6 wall seconds, 256 MiB, all 64 cases required. A blank, malformed, oversized or unexecutable response fails. Record server length stops separately, even if the partial answer grades successfully. Keep raw answers and operator files local; do not save model reasoning. Share only sanitized receipts and aggregate results.
- Primary measure: accepted attempts out of 12 per cap, with task counts out of three and paired gains and losses against 32K by job and repeat. Also report blanks, length stops, how often the reasoning ceiling was reached, maximum and median generated tokens, median reported reasoning tokens and median end-to-end client seconds including queueing, excluding grading. No model-only speed comparison.
- **Selection rule fixed in advance:** the smallest observed candidate must have zero length stops, zero blanks, at least one pass on every job and as many passes on each individual job as the 32K control. If none qualifies report that. A passing screen is descriptive, not a statistical guarantee, a true minimum or permission to change production settings. Repeats may be correlated; only four distinct workloads. Do not pool these results with earlier tasks.
