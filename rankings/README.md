# Local vs. cloud · Top 5

[CheifBench](../README.md) · [All standings and full setup names](standings.csv) · [Scoring rules](#scoring-rules) · [Hardware](../environment/README.md)

**December 2026 · Two leaderboards, not a head-to-head test.** The local league ran repeated assignments on one RTX 3090. Hosted routes ran five shorter packets. Compare down each column: the tests, hardware, timing boundaries and scoring units differ. These are the setups we measured, not a survey of every model.

## Overall coding

![Calli raises the trophy. Local leader: Inkling Q4 XL. Cloud leader: GPT-6.1 Terra.](01-overall.jpg)

Inkling Q4 XL and Qwen4 Q5 d8 both passed **142/144**. Inkling took **50.4** active minutes against **58.0**. GPT-6.1 Terra finished the five hosted packets in **63.57 seconds**, the fastest complete pass.

<details>
<summary>Top five in text · scores and timings</summary>

| Rank | Local setup | Passed | Active min | Cloud route | Checks | Total s |
|---:|---|---:|---:|---|---:|---:|
| 1 | Inkling low, mrfakename UD-Q4_K_XL | 142/144 | 50.4 | gpt-6.1-terra | 26/26 | 63.57 |
| 2 | Qwen4 Q5 Basalt d8 | 142/144 | 58.0 | gpt-6.2-sol | 26/26 | 64.85 |
| 3 | Inkling low, mrfakename UD-Q4_K_XL, 16K cap (control) | 141/144 | 53.5 | claude-opus-5-6 | 26/26 | 67.67 |
| 4 | Inkling minimal | 140/144 | 48.8 | gpt-6.3-astra | 26/26 | 70.25 |
| 5 | Inkling low | 140/144 | 52.1 | gpt-6.3-astra-900k | 26/26 | 73.45 |

</details>

## Code builds

![LTT Calli reaches for a falling dual-fan GPU. Local leader: Qwen4 Q5 d8. Cloud leader: Sonnet 5.6.](02-ltt-build.jpg)

Qwen4 Q5 d8 was the **only** local setup to pass all 50 builds. Sonnet 5.6 cleared all six checks on the cloud build packet in **14.75 seconds**. Calli’s catch attempt is unscored.

<details>
<summary>Top five in text · scores and timings</summary>

| Rank | Local setup | Passed | Median s | Cloud route | Checks | Packet s |
|---:|---|---:|---:|---|---:|---:|
| 1 | Qwen4 Q5 Basalt d8 | 50/50 | 39.74 | claude-sonnet-5-6 | 6/6 | 14.75 |
| 2 | Qwen4 Q3 llama.cpp MTP3 | 49/50 | 39.50 | gpt-6.3-astra | 6/6 | 16.12 |
| 3 | Qwen4 Q3 llama.cpp MTP3, 8,192 cap | 49/50 | 41.94 | gpt-6.3-astra-900k | 6/6 | 16.35 |
| 4 | Inkling low, mrfakename UD-Q4_K_XL | 48/50 | 36.65 | claude-opus-5-6 | 6/6 | 16.37 |
| 5 | Inkling minimal | 47/50 | 35.20 | gpt-6.1-terra | 6/6 | 16.49 |

</details>

## Code review

![Detective Calli examines a chip. Local leader: Inkling minimal. Cloud leader: GPT-6.1 Terra.](03-review.jpg)

Six local setups passed all 24 reviews. All five places shown went to Inkling variants. The order among perfect scores is about time, not better judgment. On the hosted side, GPT-6.1 Terra found all seven defects in **14.62 seconds**.

<details>
<summary>Top five in text · scores and timings</summary>

| Rank | Local setup | Passed | Median s | Cloud route | Checks | Packet s |
|---:|---|---:|---:|---|---:|---:|
| 1 | Inkling minimal | 24/24 | 20.96 | gpt-6.1-terra | 7/7 | 14.62 |
| 2 | Inkling low, mrfakename UD-Q4_K_XL | 24/24 | 24.57 | claude-opus-5-6 | 7/7 | 16.30 |
| 3 | Inkling low, SC117 IQ3_S | 24/24 | 27.56 | gpt-6.2-sol | 7/7 | 17.48 |
| 4 | Inkling low, mrfakename IQ4_NL | 24/24 | 28.67 | gpt-6.3-astra | 7/7 | 19.89 |
| 5 | Inkling low, mrfakename UD-Q4_K_XL, 16K cap (control) | 24/24 | 29.32 | claude-opus-5-5 | 7/7 | 20.96 |

</details>

## Evidence checks

![Librarian Calli reads the evidence. Local leader: Qwen4 Q5 d8. Cloud leader: Carbon Med.](04-evidence.jpg)

**13 of 14** local setups passed all ten evidence audits. Qwen4 Q5 d8 had the lowest median among them. Gemini 4 Carbon at medium effort took **7.63 seconds** to complete the cloud evidence packet.

<details>
<summary>Top five in text · scores and timings</summary>

| Rank | Local setup | Passed | Median s | Cloud route | Checks | Packet s |
|---:|---|---:|---:|---|---:|---:|
| 1 | Qwen4 Q5 Basalt d8 | 10/10 | 13.35 | gemini-4-carbon-medium | 6/6 | 7.63 |
| 2 | Inkling Unbound v3.1 (Basalt) | 10/10 | 16.22 | gpt-6.1-terra | 6/6 | 9.92 |
| 3 | Qwen4 Q3 llama.cpp MTP3 | 10/10 | 23.36 | gpt-6.3-astra-900k | 6/6 | 10.25 |
| 4 | Qwen4 Q3 llama.cpp MTP3, 8,192 cap | 10/10 | 23.61 | gpt-6.2-sol | 6/6 | 10.73 |
| 5 | Inkling low, SC117 IQ3_S | 10/10 | 34.17 | gpt-6.3-astra | 6/6 | 10.81 |

</details>

## Median response time

![Calli waves the checkered flag. Local leader: Inkling Unbound. Cloud leader: GPT-6.2 Sol.](05-speed.jpg)

Inkling Unbound had a **12.78-second** median and accepted **136/144**. On the cloud side, GPT-6.2 Sol had the lowest median packet time, but Terra had the lowest total. The median looks at the middle observation, not the total time spent waiting.

<details>
<summary>Top five in text · scores and timings</summary>

| Rank | Local setup | Passed | Median s | Cloud route | Checks | Median s |
|---:|---|---:|---:|---|---:|---:|
| 1 | Inkling Unbound v3.1 (Basalt) | 136/144 | 12.78 | gpt-6.2-sol | 26/26 | 10.73 |
| 2 | Inkling low, SC117 IQ3_XXS | 133/144 | 24.50 | gpt-6.3-astra | 26/26 | 11.97 |
| 3 | Inkling minimal | 140/144 | 29.46 | gpt-6.3-astra-900k | 26/26 | 13.28 |
| 4 | Inkling low, SC117 IQ3_S | 139/144 | 30.07 | gpt-6.1-terra | 26/26 | 13.75 |
| 5 | Inkling low, mrfakename IQ4_NL | 138/144 | 30.31 | claude-opus-5-6 | 26/26 | 13.84 |

</details>

## Scoring rules

**Local · December 23–26.** Use the 14 [completed 144-assignment configurations](../results/atlas/full-144.csv). Overall: most accepted, then lowest sum of [phase wall times](../results/league/phases.csv). For builds, reviews and evidence, sort by accepted count in that role, then median `elapsed_s` over **all** [assignments](../results/league/assignments.csv) in that role, including misses. The overall score also includes 60 handoffs. Repeated cases are not independent. Different quantizations, token caps and runtimes are separate configurations. MTP 4K and 8K refer to output caps.

**Cloud · December 16–22.** Use the 11 [routes](../results/atlas/cloud-packets.csv) marked `All checks` with complete, clean [packet receipts](../results/atlas/packet-detail.csv). All passed 19 core checks and seven review checks. Order by total seconds overall, or the single observed packet time for each role. This excludes the Fable retest, Orchestrator Argon, Orchestrator Carbon and Sonnet 5.5 because of a missed check, timeout or output-format caveat. Orchestrator Neon is a workflow. Tool, queue and wrapper time are included. One observation per route and role is too little to treat a small time gap as decisive.

**Speed.** Sort by median elapsed seconds, low to high. Local: all 144 assignments per setup, limited to setups accepting at least 90%. Cloud: the five packets per clean route (build, evidence, reasoning, file selection and review). These are different units of work. Neither is a tokens-per-second ranking.

The [CSV](standings.csv) includes every eligible rank, the display alias, exact route or configuration, counts, timing sample size and seconds. Ranking uses unrounded times. These tables reanalyze the recorded runs; no new inference trials were added. [Full methodology](../METHODOLOGY.md).
