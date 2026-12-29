# Matrix G · Operating economics

**29 December 2026 · Hive · Research and test design only**

**Recommendation.** Use separate rankings for interactive work and queued batches. In all four archived comparisons, two workers completed more accepted repairs per hour (+7.4% to +22.6%), but the median individual repair took longer (+30.1% to +63.3%). For a batch pilot, start with `q3-llama`, draft 3, lazy off, two workers: 12/12 accepted at 169.25/hour. The fastest configuration failed full acceptance on two of twelve assignments. For interactive work, keep one worker as the control. These are candidates for testing, not production defaults. There is no defensible cheapest route or mixed-load winner yet.

## Local observations · what actually ran before this study

**H · 23 Dec, archived two-module repair study.** Each cell used the same six synthetic projects (`ledger`, `dispatch`, `windows`, `cache`, `releases`, `pages`) at seeds 8011 and 8012. The eight cells are 96 attempts on 12 project–seed combinations, not 96 distinct tasks. Recomputed from all 96 saved outcomes and 736 call records; no inference rerun. Each arrow means **one → two** active workers with matching slot count. Percent changes use unrounded rates. These are observed contrasts, not causal estimates.

| Engine · draft · lazy | hard IDs | Accepted / 12 | Accepted/hour | Median worker s | Max worker s |
|---|---|---:|---:|---:|---:|
| q3-llama · 2 · off | 7 → 0 | 11 → 11 | 144.06 → 154.68 | 22.30 → 36.42 | 34.27 → 59.23 |
| q3-llama · 3 · off | 5 → 2 | 11 → 12 | 139.75 → 169.25 | 23.11 → 30.06 | 33.81 → 54.29 |
| iq4-llama · 6 · on | 6 → 1 | 12 → 12 | 102.99 → 125.11 | 33.97 → 50.96 | 49.77 → 69.82 |
| q3-basalt · 8 · on | 4 → 3 | 10 → 10 | 171.86 → 210.77 | 16.47 → 24.44 | 29.16 → 40.26 |

- **Quality changed the ranking.** Both Basalt cells were 12/12 functional but failed regression on `cache/8011` and `windows/8012`; the latter also hit the turn cap. The draft-2 tie hides a swap: `ledger/8012` improved and `pages/8011` regressed. Full acceptance required functional correctness, both edits, tests, regression, a clean stop and final response within budget. Four turn-limit exits, no worker elapsed time above 360 s in these cells. Earlier interrupted transport runs were excluded by the source. These are not end-to-end timeout or cancellation rates.
- **Different clocks.** Throughput divides full accepts by summed active batch hours after warm-up. The worker clock includes tool work but ends before final grading. Neither measures arrival-to-verdict under unrelated traffic. Pairs were scheduled together, not fed by independent arrivals. The three non-Basalt pairs span different controller fingerprints; the scoring and worker files match their plans. Only the Basalt pair shares its controller revision. Exact served model revision and effective effort are unverified; draft depth is not effort. At 12 attempts per cell, report maxima, not p95/p99 guarantees.
- **G02:** In every archived call, `prompt = timings.prompt_n + cached`, `cached = timings.cache_n` and `out = timings.predicted_n`. For hard:2, 99 calls produced 157,057 prompt tokens including 138,015 reused, and 44,167 output tokens over 12 accepts. That is 13,088 prompt, 11,501 reused and 3,681 output per accept, rounded. These are local counters, not claims of billed savings. No matched cache manipulation, write tariff or reasoning split.
- **G05:** The server warmed up before dispatch. The hard:2 launch recorded `startup_s` 10.10; its repair timings do not supply a cold arm. In a separate 3090 archive (L, 28 Dec snapshot), `Inkling low, mrfakename UD-Q4_K_XL` and `Qwen4 Q5 Basalt d8` each accepted 142/144, using 309.41 and 377.00 sampled GPU Wh respectively (2.179 and 2.655 GPU Wh/accept). Different configurations, no full swap cycle, no wall or matched idle reading. Not evidence of residency savings.
- **G01 / G06:** P (28 Dec snapshot) has 41 first and 7 subsequent attempts in 31 groups without job links. A retry pass cannot be assigned to a final job. M (23 Dec) records 11 rescues in 12 eligible machine handoffs but 14 losses among 42 previously accepted handoffs, leaving 39 rather than 42 accepted. Those 54 reviews reused builds; lost acceptance did not mean a functional regression. This measures neither human time nor cash. **G04:** no attributable meter pair in the reviewed evidence.

## Public evidence · scope and limits

Public pages checked 29 Dec 2026. Provider specifications describe fields, not observed availability in a particular wrapper or plan. No account records accessed.

| ID | What the source supports | What it cannot establish |
|---|---|---|
| G01 | OpenAI organization costs are time-bucketed monetary aggregates.[11] | Which retries or rescues bought a final acceptance. |
| G02 | OpenAI organization input includes reads and writes; its example separates uncached input.[1][11] Responses exposes cached input and, where available, writes.[2] Reasoning is a billed output detail, not an extra output total.[3] Claude instead adds ordinary input, cache creation and cache reads for total input.[4] | A universal sum across providers, or actual savings in any desktop client. |
| G03 | Upstream llama.cpp documents optional processing and deferred-request gauges.[5] | Per-job queue delay, local fork parity or a mixed-load tail. |
| G04 | Claude Pro and Max share five-hour and weekly limits across Claude and Claude Code.[6] Claude Code documents plan bars in `/usage`; its session estimate is not the subscription bill.[10] | Actual pool consumption, precision, remaining capacity or whether another client surfaces those readings. |
| G05 | The upstream router documents model status.[5] MLPerf measures whole-system AC power at the wall over the benchmark interval.[7] | Whether a reload reads from disk or the page cache, or the watts attributable to a local job. |
| G06 | METR's 10 Jul 2025 randomized study reported 19% longer implementation time with AI allowed across 246 issues and 16 developers, based on self-reported time.[8] Its 24 Feb 2026 update reports selection and concurrent-time problems in later data despite indications of speedup.[9] | Neither study estimates blinded review minutes here. Do not apply a 19% multiplier. |

## Decision rules and smallest tests · proposed, not run

Freeze tasks and acceptance rubric first. For each arm let **N** be assigned logical jobs and **A** distinct final accepts. Keep the `case_id` paired across arms, a separate stable `job_id` per arm and case, and child attempt IDs for retries, reviewers and rescues. Charge every child once to the originating policy. Report A/N, unresolved outcomes and first-pass versus recovered accepts alongside cost. When A is zero, leave per-accept results undefined. Missing charges are unknown, not zero. Pin actual revision, client build, effective effort, tools, caps, context, hardware and background state or hold the comparison.

| ID · decision | Metric and denominator | Control → comparison; acceptance check; stop |
|---|---|---|
| G01 · route by task | All attributable incremental cohort cash / A, including failed work and tools. Separately report native allowance / A and active minutes / A. Keep fixed fees and modeled API dollars outside cash. | Current route vs contender on two matched repairs, same retry cap. Require hidden tests and one reconciled verdict per job. Stop at cohort or approved cap; no cost verdict for orphan charges. |
| G02 · prompt layout | Per A: native billable input, reads, writes by lifetime, reasoning and output. Also track source bytes and rendered tokens; apply a dated price tier only after counting. | Same bytes on two tokenizers: fresh prefix, repeat within eligible lifetime, equal-length changed-prefix control. Match tool schema and output rubric. Stop after one triplet per route or if counters cannot reconcile; leave hidden fields blank. |
| G03 · batch vs interactive | Queue = admission − arrival; service = finish − admission; record first token and verdict separately. Misses, timeouts and cancellations / submitted; on-time accepts / full window hours including drain. | Replay a fixed arrival schedule with one vs two workers, alone and beside the same background trace. Require timestamp coverage and full acceptance by a frozen deadline. Stop on backlog cap or window end. Count unfinished jobs as not on time at deadline; retain censored times and separate cancellation causes. |
| G04 · sustainable plan capacity | Settled used-meter change / A for each pool and reset horizon separately. Record direction, resolution, update lag and unrelated traffic. Never add overlapping limits. | Equal-duration idle control then one bounded matched batch. Require flat idle, high attribution confidence from isolated traffic and a resolved move of at least two ticks. Stop on reset, drift, other use or cap. Coarse/contaminated = inconclusive; even clean readings carry rounding uncertainty. |
| G05 · residency | Load-to-ready seconds, peak host and device memory separately, background slowdown and (wall Wh − matched baseline Wh) / A. Report loaded-minus-unloaded idle watts separately. | Same job resident vs reload, same quantization, context, slots and companion job. Distinguish disk-cold from page-warm; match baseline duration and background. Require same verifier and metering boundary. Stop on memory pressure, eviction or missing instrumentation. |
| G06 · supervision | Sum active review, correction and recheck minutes including rejects / A; revisions and interruptions / A. Measure arrival to first usable draft separately, retaining never-usable jobs. | Same operator, two matched draft pairs, randomized masked order reversed across pairs. Pause timer during unattended waits; record route guesses. Require fixed rubric and independent correctness check. Stop at two pairs, broken masking or attention cap. |

## Highest-value missing experiment

**Test whether two workers still help when work arrives while the machine is busy.** Use the historical draft-3 profile only if its identity can be pinned. Cross one vs two active workers with quiet vs representative, repeatable background work. Hold two available slots fixed to isolate scheduling. Replay six public synthetic repairs once per cell at identical scheduled arrivals, including one burst: **24 assigned jobs**, not 24 independent projects. Alternate cell order by task block. No automatic retries or rescue in this first screen; log any interventions. Hide the arm during review. Record G01–G03 and G06 together. Keep cold starts separate.

Advance to a larger trial only if mixed-load two-worker service improves on-time accepts/hour with no lost paired accepts, extra misses or increased active review minutes/accept. Fix the deadline, background trace, queue ceiling and resource budget before authorization. Stop on a safety limit, profile drift, missing clock, unapproved route or after the fixed cohort. A tie or inconsistent result is inconclusive. **Cash and quota estimate: unknown.** No attributable energy tariff, metered pool delta or matched bill supports a price. No external inference is part of this proposed local test.

## Receipt map and CSV interpretation

Local paths below are relative to `archive/`. `hive-matrix/03-evidence/evidence.json` is the frozen candidate, not the live matrix. Its `unmatched_tests` entries 33–38 still cover all six G protocols. No historical row has been promoted to a direct pass.

- **H:** records 365–372, `hard:0`–`hard:7`. `RTX-3090-llm-bench/hard-v1/hard-20261223-153857/combined-scores.json` maps each index to its run. Under `hard-20261223-` the suffixes are `135543` (00–02), `153857` (03–04), `150454` (05–07). Check each run's `plan.json`, numbered job JSONs, `ready.json` and `closed.json`. `hardagent.py` lines 247–350 define verdict and clock; `hardwire.py` 68–79 warm-up; `hardbench.py` 18–28 throughput. Controller differences limit the comparison.
- **P, L, M:** records 105–135, 290 and 295, 376–384 respectively. See `hive-matrix/03-evidence/README.md` lines 49 and 54–56 and `local-coding-hive-20261228/Local-Coding-Hive.md` line 30. Snapshot dates are not inferred event dates.
- `findings.csv` contains separate measures on overlapping cohorts; do not add their sample counts. `cases` counts projects for H and issues for METR; launch rows count the launch only. Blank revision, effective effort or numeric fields mean not established or not applicable. Public `observed_at` is retrieval date; dated studies identify publication separately. Recommendations live in `next_check` and `decision`, not in the observed values.

All eleven public sources below were opened directly. Relevant sections checked: usage schemas and examples, cache accounting, reasoning, server metrics and router status, plan limits, power methodology, study methods and limitations. No search snippets or panel opinions were used as receipts.
## Sources

[1] https://developers.openai.com/api/reference/resources/organization/subresources/usage/methods/get_completions — Completions
[2] https://developers.openai.com/api/docs/guides/prompt-caching — Prompt caching
[3] https://developers.openai.com/api/docs/guides/reasoning — Reasoning models
[4] https://platform.claude.com/docs/en/build-with-claude/prompt-caching — Prompt caching
[5] https://raw.githubusercontent.com/ggml-org/llama.cpp/master/tools/server/README.md — README.md
[6] https://support.claude.com/en/articles/11145838-using-claude-code-with-your-pro-or-max-plan — Use Claude Code with your Pro, Max, or Ultra plan
[7] https://mlcommons.org/benchmarks/inference-datacenter — Benchmark MLPerf Inference: Datacenter
[8] https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study — Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity
[9] https://metr.org/blog/2026-02-24-uplift-update — We are Changing our Developer Productivity Experiment Design
[10] https://code.claude.com/docs/en/costs — Manage costs effectively
[11] https://developers.openai.com/api/reference/resources/organization/subresources/usage — Usage
