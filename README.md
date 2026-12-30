[![CheifBench — Which models finish the job? Calli invites you to explore the interactive leaderboard.](assets/welcome.jpg)](https://keiferkurre.github.io/CheifBench/)

<p align="center">
  <a href="rankings/README.md"><img src="assets/top-five.jpg" width="32%" alt="Top 5: local and cloud rankings"></a>
  <a href="results/README.md"><img src="assets/model-atlas.jpg" width="32%" alt="Model Atlas: browse the data"></a>
  <a href="hive-matrix/README.md"><img src="assets/hive-matrix.jpg" width="32%" alt="Hive Matrix: explore 14 studies"></a>
</p>

CheifBench tests what AI models and agents can finish, how long they take, and where they fail. **[Open the leaderboard](https://keiferkurre.github.io/CheifBench/)** to compare setups, or follow the results below back to the individual assignments. The historical local and cloud leagues use different tests. Code Duel compares both on the same assignments, separately from those rankings.

[Top 5](rankings/README.md) · [Model Atlas](results/README.md) · [Hive Matrix](hive-matrix/README.md) · [Test methods](METHODOLOGY.md) · [Hardware & drivers](environment/README.md)

## [Overnight results · Speech and CAD](https://keiferkurre.github.io/CheifBench/#arena/overnight)

Selective Whisper got **89.0% exact** on the synthetic speech stress tests. Parakeet had the fastest warm median at **135 ms**. In the separate [PrintForge trial](https://keiferkurre.github.io/CheifBench/#arena/overnight/cad), no structured tray met the geometry checks. GPU code generation is reported separately, without a geometry score. [Tables and methodology](results/overnight/README.md)

## [Code Duel 03 · Qwen4 headroom](https://keiferkurre.github.io/CheifBench/#arena/headroom)

**20K, 24K and 32K tied at 11/12.** Only 32K matched the control’s pass count on every job. Even 18K left room for the longest response, and all six misses were incorrect results rather than cutoffs. [See the task breakdown](headroom/README.md) · [48 receipts](headroom/receipts.json) · [Frozen rule](headroom/PROTOCOL.md)

## [Code Duel 02 · Qwen4 token budgets](https://keiferkurre.github.io/CheifBench/#arena/budget)

**4/12 at 4K, 10/12 at 32K** with reasoning enabled. Switching reasoning off eliminated blank answers, but none of the ticket-planning or crew-dispatch attempts passed that way. The server had a separate 16K reasoning ceiling. [See all eight settings](budget/README.md) · [96 receipts](budget/receipts.json) · [Protocol](budget/PROTOCOL.md)

## [Code Duel 01 · local vs cloud](https://keiferkurre.github.io/CheifBench/#arena/coding)

**Claude Sonnet passed 12/12; local Qwen4 passed 3/12.** Both solved inventory replay. Qwen reached its generation limit without returning code on all nine other attempts. The two routes received identical tasks but had different generation budgets. [Inspect the paired outcomes](coding/README.md) · [Frozen protocol](coding/PROTOCOL.md) · [Exact prompts](coding/prompts.json) · [Replay the grading](coding/README.md#verify-offline)

## [Hive Arena](https://keiferkurre.github.io/CheifBench/#arena/team) · v1.4

<a href="https://keiferkurre.github.io/CheifBench/#arena/team"><img src="web/media/queen.webp" width="32%" alt="Hive Arena"></a> <a href="https://keiferkurre.github.io/CheifBench/#arena/gpu"><img src="web/media/gamer.webp" width="32%" alt="GPU finder"></a> <a href="https://keiferkurre.github.io/CheifBench/#arena/cost"><img src="web/media/finance.webp" width="32%" alt="Cost calculator"></a>

**Same score, different misses.** Solo and team each passed 35/38, but six assignments changed hands. [See the differences](https://keiferkurre.github.io/CheifBench/#arena/team) or [pit two setups against each other](https://keiferkurre.github.io/CheifBench/#arena/battle) and save the result as a PNG.

[GPU finder](https://keiferkurre.github.io/CheifBench/#arena/gpu) · [Cost per pass](https://keiferkurre.github.io/CheifBench/#arena/cost) · [Report cards](https://keiferkurre.github.io/CheifBench/#arena/reports) · [Run history](https://keiferkurre.github.io/CheifBench/#arena/history) · [Hall of Shame](https://keiferkurre.github.io/CheifBench/#arena/misses)

**Local vs cloud:** [Relay 12](challenge/README.md) put one identical synthetic packet to both routes. It’s separate from the coding standings. [Run it yourself](challenge/README.md#run-on-your-own-setup) · [Submit a result](https://github.com/KeiferKurre/CheifBench/issues/new?template=run.yml) · [Request a test](https://github.com/KeiferKurre/CheifBench/issues/new?template=request.yml) · [Discuss](https://github.com/KeiferKurre/CheifBench/discussions) · [Roadmap](ROADMAP.md) · [Changelog](CHANGELOG.md)

## Five findings from the lab

### 01 · What a tie hides

**Inkling and Qwen4 both passed 142 of 144 assignments on one RTX 3090.** Inkling finished sooner and used less GPU energy. Qwen4 passed every build. The two setups missed different assignments.

![Matched assignment outcomes: Inkling missed two builds. Qwen4 missed one review and one handoff.](assets/league.svg)

| Setup · 4,096-token cap | Builds | Reviews | Audits | Handoffs | Active min | GPU Wh |
|---|---:|---:|---:|---:|---:|---:|
| Inkling low · mrfakename UD-Q4_K_XL | 48/50 | **24/24** | 10/10 | **60/60** | **50.4** | **309.4** |
| Qwen4 Q5 · Basalt d8 | **50/50** | 23/24 | 10/10 | 59/60 | 58.0 | 377.0 |

Inkling missed `plugins` twice on seed 8012, once in parallel and once alone. Qwen4 missed `blind22` and the `qcpp--cart` handoff. The chart lines up the same tasks by role, phase and seed. It does not measure how a team combining the two would perform.

[Timing graphic](assets/scientist-calli.jpg) · [42 screening results](results/atlas/screen-38.csv) · [14 extended results](results/atlas/full-144.csv) · [3,080 assignment outcomes](results/league/assignments.csv) · [Timing and energy](results/league/phases.csv)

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

Updated · 30 December 2026　 / 　[File inventory](inventory.csv)　 / 　[SHA-256 checksums](SHA256SUMS)
