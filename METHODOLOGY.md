# How we tested

[Overview](README.md) · [Hardware and software](environment/README.md) · [Result files](results/README.md) · [Hive protocols](hive-matrix/criteria.csv)

## What counts as a result

A **setup** includes the model, quantization, engine, tools and limits. An **assignment** is one task in a phase under a seed. A repeat is another observation of that task, not another independent problem. A check is only one part of a grader. Keep elapsed time, number accepted, sample size, cost and energy separate. A blank is unavailable or inapplicable; a measured zero is zero.

1. Separate local controlled work, hosted trials, operational observations and published comparisons. Do not compute a cross-suite average.
2. Match task, seed, grade, tool surface and budget before comparing. A shell-only agent and an agent with structured tools are different setups. An output cap is a property of the tested setup.
3. Keep incomplete sessions out of complete standings. Retain [exceptions](results/atlas/screen-exceptions.csv), substitutions, infrastructure problems and unknowns as such. A grading failure in an otherwise completed phase stays a failure.
4. Treat differences as descriptive. Selection into the longer test, small samples, reused fixtures, nonrandom order and changing thermal conditions prevent population-wide claims.

## 01 · Single-GPU coding league

**23–26 December 2026.** Each setup worked on synthetic repositories with separate grading. The 38-assignment screen was the entry test. Selected setups progressed to the extended run. The first two rows below are included **once** in the 144. The phase names match the [raw outcome table](results/league/assignments.csv); the table describes membership, not universal run order.

| Phase | Tasks | Seed | Active width | What changed |
|---|---:|---:|---:|---|
| `first` | 16 | 8011 | 2 | 10 builds, 4 reviews, 2 evidence reads |
| `judge` | 22 | 8012 | 2 | 16 blinded proposals and 6 long records |
| `save` | 30 | 8012 | 2 | Fixed patches from three authors, shuffled with seed 741 |
| `second` | 16 | 8012 | 2 | First block, rotated order and second seed |
| `repeat` | 10 | 8011 | 2 | Paired build repeat |
| `serial` | 10 | 8011 | 1 | Same build set, one active request |
| `stress` | 30 | 8011 | 2 | Reversed patch order |
| `serial2` | 10 | 8012 | 1 | Reversed builds and second seed |

**Build.** The grader checked functional output against public and hidden inputs. Acceptance could additionally require edits in the allowed files, structure, tests executed after editing, regression tests that catch planted faults, and a compliant final answer. The protocol specified 72 hidden inputs and at least two detected faults for regression checks where applicable. See `hidden_n` for the recorded count. Passing functionality alone was insufficient.

**Review.** Blind proposals included eight sound and eight faulty controls in the judge block. A rejection needed a counterexample. **Evidence.** Long records required the exact facts in the requested structure. **Handoff.** The extended set replayed already functional patches from three authors across ten projects in two orders. It measures preservation and acceptance, not general recovery of broken projects. Do not mix it with the earlier rescue experiment below.

**Timing and power.** Sum phase `wall_s`, not overlapping task durations. Accepted per active hour = 3,600 × accepted ÷ active seconds. `startup_s` is separate. `gpu_wh` is sampled board energy, not a wall meter; `sample_s` and `gap_s` describe monitoring coverage. `peak_w`, `peak_c` and `min_free` are watts, °C and free GPU MiB. `prompt` and `out` are reported token totals. `finish` describes how a response ended, not the grader verdict. Rounded dashboard values can differ from recomputed figures. Hardware stops and model load failures are not converted to failed tasks in a completed ranking.

**Audit.** For each listed setup, match its label to `setup` in [phases](results/league/phases.csv). Group assignments by `(setup, phase)`, check unique tickets and the recorded seed, sum `accepted`, then compare totals by `kind` with the [screen](results/atlas/screen-38.csv) or [extended result](results/atlas/full-144.csv). The two earlier budget and extra control blocks are named `first` and `judge` here for consistency. Identifiers, outcomes and timings are retained, not patches, answers or machine logs.

## 02 · Earlier repairs and handoffs

- [Repair](results/repair/summary.json): four short Python/SQL fixtures (`retry.py`, `queue.sql`, `window.py`, `report.sql`), three histories requiring exact six-field JSON, and separate recall probes. Compare serial and paired modes on identical profiles. The 528 repairs and 102 extractions are repeated attempts. Two carried baselines count once. A failed plan is not a scored model. [Round two](results/atlas/diagnostics.csv) varies draft depth, lazy memory, fixtures, effort, position and output constraints. Six correct values inside a fenced answer can still fail strict JSON.
- [Hard repairs](results/atlas/hard-repairs.csv): six two-module tasks × two seeds per configuration. Functional, regression and full acceptance are separate columns. Recovery here is by the worker, not a supervisor.
- [Repository competition](results/atlas/review-pairs.csv): per setup, six builds, four review controls and two audits. Each author’s six patches then went to three reviewers. Rescue means previously unaccepted → accepted. Lost means accepted → unaccepted. Rescue denominator is only previously unaccepted cases. Report functionality separately. The same patch is seen multiple times.
- [Q8 versus Q8/Q4](results/team/Screen.md): matched assignments and graders. The planner budget was 300 tokens; worker suggestions normally 768, 256 on audits. The reviewer integrates the result and uses tools. Active time counts overlapping tasks once and includes in-task cooling. The report documents the interrupted and resumed case, memory floor and thermal changes. A capped suggestion is not automatically a failed assignment.

## 03 · Hosted workers and published evaluations

[Original packets](results/atlas/one-turn.csv) used a restricted one-turn harness. The controlled rerun separated executable build, source evidence, planning, file choice and planted-defect review. It checked route identity as well as answer and format. Score only matching replies. Timings include the wrapper, queue and tools. [Later packet results](results/atlas/cloud-packets.csv) include retests identified by date; do not pool them with the first run. [Native edits](results/atlas/native-edits.csv) count checks within one edit. Card comparisons used different work and at most one rework; reviewer costs are excluded. Field attempts may be retries, with no unique-job denominator.

The [historical dictionary](hive-matrix/03-evidence/README.md) specifies external task counts, score units, revisions, repeat rules, exclusions and gaps by benchmark. Published proxy scores and estimated API costs are not measurements of our machines or bills. The [Hive studies](hive-matrix/README.md) each give their own test design, supporting sources, limitations and checks still needed.

## 04 · Retrieval, language and speech

- [Retrieval](results/language/rerankers.md): SciFact, 220 evaluation queries, relevant document ranked first, pools of four and ten. Thresholds for the offline escalation replay came from 80 other queries. The two cards and prompt lengths differ. Hits / escalations are two counts, not a ratio.
- [Language](results/language/RESULTS.md): synthetic and public examples. Split set 1 by hashed example ID, tune only on its tuning half, then use frozen choices on a fresh second set from the same model family. [Prewritten thresholds](results/language/PASS-MARKS.md) define success. Names-ignored variants are post hoc. Held-out and full-corpus counts overlap.
- [Recognition](results/speech/recognition.numeric.csv): Dec 28 repeat, 64 synthetic 16 kHz mono English clips per condition per system. Compare clean, white noise near +10 dB SNR and artificial pause, which can split a word. Exact utterances use 64 clips, exact-case names only 36 eligible clips, word-error rate = total edit errors ÷ 473 words. Whisper used vocabulary hints and confidence retry; TinyASR used greedy decoding. [F04](hive-matrix/evidence/F/report.md) explains the earlier archived baseline and the two distinct [speech timing series](results/speech/timing.numeric.csv).
- [Synthesis](results/speech/Pocket.md): 20 short texts and two longer sentences, two stock Pocket voices, cold and three warm passes. Compare by line and warm pass against a service over the network. [Paired milliseconds](results/speech/paired.csv) are Pocket minus service; negative favors Pocket for latency. Use the median of paired differences. In the per-take files, times are seconds; modeled playback includes leading quiet but not device latency. Warm service responses are reused for both voices. Excluded pilot and interrupted work were not additional scored runs. No listener preference was measured.

## Scope of this release

The historical campaigns are results archives, not runnable harnesses. The separate [Relay 12 pilot](challenge/README.md) includes its own public packet and offline scorer. It contains sanitized measurements, study protocols and supporting evidence. It omits image-generation workflows, account inventories, private prompts, transcripts, audio, source repositories, weights, provider receipts and planned experiments as scores. No leaderboard substitutes for a controlled retest on a changed setup.

## Arena comparisons

Local comparisons intersect phase, kind, task and seed. Cap, engine, parallelism, review pipeline and sampling can differ. Only the common rows enter both denominators. Hosted comparisons use complete routes and matching packet names and check denominators. Counts do not identify which individual checks passed. The Strix Halo screen uses the two outcomes on each shared row. Its separate reviewer table counts lost passes as before + rescues − after. Neither trial is combined with another leaderboard.

Report cards select the highest acceptance fraction, then largest sample. They describe observed roles, not confidence bounds. GPU lookup filters the tested machine classes by stated memory and shows sampled free memory, not minimum VRAM. History distinguishes models, phases, presets, dated repair builds and system inventory. Unmeasured driver changes have no inferred effect. Cost per pass = (sum of sampled GPU Wh × tariff / 1,000 + entered total fees) / accepted. Include all trials in the numerator. Zero passes yields no finite estimate.

## Code Duel 01

[Protocol](coding/PROTOCOL.md) · [Results and replay instructions](coding/README.md). This new experiment pairs two routes by assignment and scheduled repeat number, with no tools, feedback or resampling. It compares delivery of working Python under the declared route settings. Each submission has one binary verdict across all 64 cases. An empty response at a length limit is a delivery failure, not a wrong answer on each individual case. Generation limits differed and the providers used different wrappers. Unlike the historical leagues, these two routes received the same four coding tasks. No result changes the historical standings.

## Code Duel 02

[Results](budget/README.md) · [Frozen design](budget/PROTOCOL.md). This local-only sensitivity test changed the total generation cap and template thinking mode. It reused Code Duel 01 tasks with a new schedule, a larger client timeout and shared concurrency. Its baseline is measured anew. Do not substitute it for the earlier local result or compare the new timings directly with cloud responses.

## Code Duel 03

[Protocol](headroom/PROTOCOL.md) · [Results](headroom/README.md). A fresh local-only comparison of 18K, 20K and 24K against 32K, reasoning on. Each candidate must match the control on each job, pass every job at least once, and avoid blanks and length stops. This screening rule is not a statistical equivalence test. Neither prior trial is pooled with this one.

## Overnight trials · 30 December 2026

[Speech and CAD protocol and coverage](results/overnight/README.md). Use only rounds complete for all systems in a track. Separate the first screen from repeated stress conditions and non-speech controls. An end token is not evidence of valid geometry. These tracks do not enter the coding leaderboard.
