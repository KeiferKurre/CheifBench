![CheifBench — Scientist Calli presents two 142/144 results: Inkling low in 50.4 minutes and Qwen4 Q5 in 58.0 minutes.](assets/scientist-calli.jpg)

<p align="center"><a href="results/README.md"><strong>Browse results</strong></a>　 · 　<a href="hive-matrix/README.md"><strong>Hive Matrix</strong></a>　 · 　<a href="METHODOLOGY.md"><strong>Methods</strong></a>　 · 　<a href="environment/README.md"><strong>Hardware &amp; drivers</strong></a></p>

CheifBench tracks what AI models and agents finish, how long they take, and where they fail. The December 2026 snapshot covers local hardware, hosted tools and multi-agent workflows. Each comparison keeps its own scoring rules.

## What a tie hides

**Inkling and Qwen4 both passed 142 of 144 assignments on one RTX 3090.** Inkling finished sooner and used less GPU energy. Qwen4 passed every build. The two setups missed different assignments.

![Matched assignment outcomes: Inkling missed two builds. Qwen4 missed one review and one handoff.](assets/league.svg)

| Setup · 4,096-token cap | Builds | Reviews | Audits | Handoffs | Active min | GPU Wh |
|---|---:|---:|---:|---:|---:|---:|
| Inkling low · mrfakename UD-Q4_K_XL | 48/50 | **24/24** | 10/10 | **60/60** | **50.4** | **309.4** |
| Qwen4 Q5 · Basalt d8 | **50/50** | 23/24 | 10/10 | 59/60 | 58.0 | 377.0 |

Inkling missed `plugins` twice on seed 8012, once in parallel and once alone. Qwen4 missed `blind22` and the `qcpp--cart` handoff. The chart lines up the same tasks by role, phase and seed. It does not measure how a team combining the two would perform.

[42 screening results](results/atlas/screen-38.csv) · [14 extended results](results/atlas/full-144.csv) · [3,080 assignment outcomes](results/league/assignments.csv) · [Timing and energy](results/league/phases.csv)

## Three more comparisons

| Question | What happened | Inspect |
|---|---|---|
| Did a team beat one model? | On Strix Halo, Q8 alone and a Q8/Q4 team each passed **35/38**. Active time was **75.4 vs 160.5 minutes**. Cooling and background load differed. | [Matched screen](results/team/Screen.md) |
| Did review rescue more than it lost? | In a separate patch experiment, reviewers rescued **11** failed assignments but lost **14** prior acceptances. No functional regressions were recorded. | [All nine pairings](results/atlas/review-pairs.csv) |
| What happened when speech paused mid-word? | With artificial gaps, selective Whisper matched **61/64** utterances, TinyASR **7/64**. On clean clips they matched **62/64** and **42/64**. | [Per-clip results](results/speech/recognition.numeric.csv) |

## Explore the evidence

- **[Model Atlas](results/README.md)** — browse coding, diagnostics, hosted workers, retrieval, language and speech. Open a CSV on GitHub to search within the table.
- **[Hive Matrix](hive-matrix/README.md)** — 14 studies, 63 criteria and [992 findings](hive-matrix/findings.csv). Includes outside benchmarks and questions that still need controlled tests. **Findings are not trial counts.**
- **[Test methods](METHODOLOGY.md)** — grading, fixture reuse, limits, timing and exclusions. The 38-task screen is part of the 144-task run, not extra work.
- **[Lab notebook](environment/README.md)** — hardware, dated drivers, runtimes, quantization and model fingerprints. Later inventory checks are labeled separately from run records.

---

Snapshot · 29 December 2026　 / 　[File inventory](inventory.csv)　 / 　[SHA-256 checksums](SHA256SUMS)
