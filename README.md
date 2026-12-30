![CheifBench — Scientist Calli presents two 142/144 results: Inkling low in 50.4 minutes and Qwen4 Q5 in 58.0 minutes.](assets/scientist-calli.jpg)

<p align="center"><a href="https://keiferkurre.github.io/CheifBench/"><strong>Interactive leaderboard ↗</strong></a>　 · 　<a href="rankings/README.md"><strong>Top 5</strong></a>　 · 　<a href="results/README.md"><strong>Browse results</strong></a>　 · 　<a href="hive-matrix/README.md"><strong>Hive Matrix</strong></a>　 · 　<a href="METHODOLOGY.md"><strong>Methods</strong></a>　 · 　<a href="environment/README.md"><strong>Hardware &amp; drivers</strong></a></p>

CheifBench tracks what AI models and agents finish, how long they take, and where they fail. The December 2026 snapshot covers local hardware, hosted tools and multi-agent workflows. Each comparison keeps its own scoring rules.

## [Local vs. cloud · Five Top 5s](rankings/README.md)

[![Calli presents the overall coding leaders. Local and cloud results are ranked separately.](rankings/01-overall.jpg)](rankings/README.md)

[Builds](rankings/README.md#code-builds) · [Review](rankings/README.md#code-review) · [Evidence](rankings/README.md#evidence-checks) · [Speed](rankings/README.md#median-response-time) · [Full standings](rankings/standings.csv)

## What a tie hides

**Inkling and Qwen4 both passed 142 of 144 assignments on one RTX 3090.** Inkling finished sooner and used less GPU energy. Qwen4 passed every build. The two setups missed different assignments.

![Matched assignment outcomes: Inkling missed two builds. Qwen4 missed one review and one handoff.](assets/league.svg)

| Setup · 4,096-token cap | Builds | Reviews | Audits | Handoffs | Active min | GPU Wh |
|---|---:|---:|---:|---:|---:|---:|
| Inkling low · mrfakename UD-Q4_K_XL | 48/50 | **24/24** | 10/10 | **60/60** | **50.4** | **309.4** |
| Qwen4 Q5 · Basalt d8 | **50/50** | 23/24 | 10/10 | 59/60 | 58.0 | 377.0 |

Inkling missed `plugins` twice on seed 8012, once in parallel and once alone. Qwen4 missed `blind22` and the `qcpp--cart` handoff. The chart lines up the same tasks by role, phase and seed. It does not measure how a team combining the two would perform.

[42 screening results](results/atlas/screen-38.csv) · [14 extended results](results/atlas/full-144.csv) · [3,080 assignment outcomes](results/league/assignments.csv) · [Timing and energy](results/league/phases.csv)

## Four findings from the lab

### 02 · Did the team beat the solo model?

![Calli times a solo Q8 model and a Q8/Q4 team. Both passed 35 of 38 assignments, in 75.4 and 160.5 active minutes respectively.](assets/calli-01-network-stopwatch.jpg)

The team passed one more review but missed one more build. Active time includes cooldowns, and hardware load differed across runs. The experiment doesn’t isolate the cost of coordination.

[Matched trial](results/team/Screen.md) · [Assignment outcomes](results/team/Screen.csv)

### 03 · What did the reviewer undo?

![Calli inspects a motherboard. Across 54 code handoffs, review rescued 11 submissions but lost 14 previously accepted ones.](assets/calli-02-linus-review.jpg)

Of 12 rejected submissions, reviewers rescued **11**. But **14 of 42** previously accepted submissions no longer passed the full grading rules. None lost functional correctness. The same patches went to multiple reviewers, so these weren’t 54 independent builds.

[Nine review pairings](results/atlas/review-pairs.csv) · [Acceptance rules](METHODOLOGY.md)

### 04 · What if a pause splits a word?

![Calli listens through headphones. With artificial pauses, exact transcripts fell from 62 to 61 for selective Whisper and from 42 to 7 for TinyASR, each out of 64.](assets/calli-03-network-audio.jpg)

We inserted artificial gaps into the same 64 synthetic clips. Selective Whisper had vocabulary hints and a confidence-based retry option. TinyASR used greedy English decoding. This compares two complete systems, not just their model weights.

[Per-clip scores](results/speech/recognition.numeric.csv) · [Speech study](hive-matrix/evidence/F/report.md)

### 05 · Can drafting less make generation faster?

![Calli presents a graphics card. On AMD Strix Halo, limiting speculative drafting to two slots increased total throughput from 32.55 to 51.55 tokens per second with four writers.](assets/calli-04-jensen-gpu.jpg)

All four writers stayed active. The cap stopped new speculative drafts while more than two slots were generating. **All four matched pairs** of short four-writer runs favored the cap. With one or two writers the change was under 1%. The test ran on **AMD Strix Halo**, not the illustrated card.

[Throughput measurements](results/team/draft-scaling.md) · [Hardware and drivers](environment/README.md)

## Explore the evidence

- **[Model Atlas](results/README.md)** — browse coding, diagnostics, hosted workers, retrieval, language and speech. Open a CSV on GitHub to search within the table.
- **[Hive Matrix](hive-matrix/README.md)** — 14 studies, 63 criteria and [992 findings](hive-matrix/findings.csv). Includes outside benchmarks and questions that still need controlled tests. **Findings are not trial counts.**
- **[Test methods](METHODOLOGY.md)** — grading, fixture reuse, limits, timing and exclusions. The 38-task screen is part of the 144-task run, not extra work.
- **[Lab notebook](environment/README.md)** — hardware, dated drivers, runtimes, quantization and model fingerprints. Later inventory checks are labeled separately from run records.

---

Snapshot · 29 December 2026　 / 　[File inventory](inventory.csv)　 / 　[SHA-256 checksums](SHA256SUMS)
