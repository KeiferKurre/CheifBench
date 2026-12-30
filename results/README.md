![CheifBench — model and agent evaluations](../assets/cheifbench.svg)

# Results index

[CheifBench](../README.md) / [Local vs. cloud Top 5](../rankings/README.md) / [Methods](../METHODOLOGY.md) / [Test systems](../environment/README.md) / [Hive Matrix](../hive-matrix/README.md)

## Detailed records

| Experiment | Evidence | What to look for |
|---|---|---|
| Overnight · 30 Dec | [Speech and CAD](overnight/README.md) · [Conditions](overnight/conditions.csv) · [CAD attempts](overnight/cad-attempts.csv) | Matched repeats only. Normal code completion is not a geometry pass. |
| RTX 3090 league | [Assignments](league/assignments.csv) · [Phases](league/phases.csv) · [Presets](../environment/league-presets.json) | Join on `setup` and `phase`. Count each acceptance once. |
| Single-card repair | [Profiles](repair/profiles.csv) · [Matched pairs](repair/matched-pairs.csv) · [Modes](repair/modes.csv) | Compare throughput only after checking accepted tasks. |
| Repair audit | [Configurations](repair/configurations.csv) · [Attempts](repair/attempts.csv) · [Probes](repair/probes.csv) · [Totals](repair/summary.json) | Join on `cell`. Plans, interruptions and unrun rows are not completed tests. |
| Strix Halo | [Matched team study](team/Screen.md) · [Per task](team/Screen.csv) · [Draft scaling](team/draft-scaling.md) | Final matched screen replaces the provisional subset. |
| Retrieval and language | [Rerankers](language/rerankers.md) · [Pass marks](language/PASS-MARKS.md) · [Results](language/RESULTS.md) | Check calibration splits, post hoc variants and hardware. |
| Speech | [Recognition](speech/recognition.numeric.csv) · [Timing](speech/timing.numeric.csv) · [F04 interpretation](../hive-matrix/evidence/F/report.md) | The Dec 28 repeat is distinct from the historical rescore. |
| CPU synthesis | [Study](speech/Pocket.md) · [Pocket](speech/pocket.csv) · [Service](speech/service.csv) · [Paired differences](speech/paired.csv) | Time to first byte differs from modeled audible onset. |

## Model Atlas

Each table is a separate view, often of the same work. The field guide includes qualitative observations; it is not another score table. The [source key](atlas/sources.csv) gives capture periods. Dates refer to 2026 unless indicated. Private source paths are omitted.

### Overview and coding

| Table | Rows | Reading notes | Source |
|---|---:|---|---|
| [Field guide](atlas/field-guide.csv) | 90 | Compare within a task. Rows describe routes or setups, not unique weights. Guided observations and smoke tests are not benchmarks. | Per row |
| [Full 144](atlas/full-144.csv) | 14 | RTX-3090 · Dec 23 onward · Repeated assignments on one RTX 3090. Includes the 38-task screen. Handoffs measure keeping good work intact, not repairing broken code. GPU Wh excludes the host. Rate = accepted assignments per active hour. New rows: rounded telemetry; blank cap means unknown. | D X R |
| [Screen 38](atlas/screen-38.csv) | 42 | RTX-3090 · Dec 23 onward · Same ten builds, twenty reviews and eight long audits. No handoff test. Check output cap and shell versus normal tools before comparing. GPU Wh excludes the host. Rate = accepted assignments per active hour. New rows: rounded telemetry. Heretic’s 4,096 cap comes from both [phase records](league/phases.csv) and its [preset](../environment/league-presets.json). | D X R |
| [Screen exceptions](atlas/screen-exceptions.csv) | 6 | Historical partial or interrupted screens, not ranks. Completed screens appear only in Screen 38. | X D |

### Hosted and field trials

| Table | Rows | Reading notes | Source |
|---|---:|---|---|
| [Cloud packets](atlas/cloud-packets.csv) | 15 | Dec 2026 · Five synthetic packets, one pass per route. Seconds, not averages. Dates and tool versions differ. Fable uses its verified retest. Carbon Orchestrator time includes the timeout. | U U2 Y F G |
| [Packet detail](atlas/packet-detail.csv) | 70 | Only matched receipts plus the explicit Orchestrator timeout. Fable retest is summary only. Reason = plan, tools = file triage. | U2 Y G |
| [One turn](atlas/one-turn.csv) | 37 | Dec 16 · Historical restricted harness. A substitution or missing answer is not a model grade. Exceptions can coexist with correct answers. | I |
| [Native edits](atlas/native-edits.csv) | 6 | Dec 17 · One billing-export edit. Checks are cases within one task, not 157 independent jobs. | G |
| [Card trial](atlas/card-trial.csv) | 6 | Dec 17–18 · OpenRouter. Different cards; final verdict after up to one rework. Worker costs exclude Carbon grading. No valid duration for Ultra. | T M |
| [Card detail](atlas/card-detail.csv) | 24 | Carbon final grades. Infrastructure retries do not count as another card. No private briefs or responses. | T2 |
| [Free battery](atlas/free-battery.csv) | 24 | Rolling hosted tests · scores out of 100. Quota stops with no grade are blank. Check dates and repeats. | B |
| [Game trials](atlas/game-trials.csv) | 8 | Real work · Dec 24–25. Hidden checks ≠ project tests. Minutes approximate; unfinished work is not a zero. Detailed walkthroughs provided. | P |
| [Field attempts](atlas/field-attempts.csv) | 16 | Rolling operational sample. Attempts can be retries on the same work. Not a matched benchmark. Do not interpret environment failures as model mistakes. | Ops |

### Local diagnostics

| Table | Rows | Reading notes | Source |
|---|---:|---|---|
| [Repair modes](atlas/repair-modes.csv) | 53 | Dec 22–23 · RTX-3090 DDR4-3000. Four small repairs repeated. Draft requested, not guaranteed. Extraction = exact six-field JSON on three histories. Exclude interrupted rows. | V V2 R |
| [Diagnostics](atlas/diagnostics.csv) | 414 | Dec 23 · 390 original records + 24 matched addendum. Keep fixture, profile, depth, lazy and seed separate. A format fail can still have all six fields. | J |
| [Hard repairs](atlas/hard-repairs.csv) | 8 | Dec 23 · Six mini-projects, two seeds. Full acceptance adds file, regression, test-call and answer requirements. | H |
| [Repo league](atlas/repo-league.csv) | 6 | Dec 23 · 12 primary tasks and 18 patch reviews per setup. Counts are role-specific. Power is GPU only. | C |
| [Review pairs](atlas/review-pairs.csv) | 9 | Dec 23 · Same six patches per pairing. Different engines of Qwen are not independent model families. | C |
| [Legacy agents](atlas/legacy-agents.csv) | 12 | Dec 3 · Qwen3.8. Creative preference is separate from scripted acceptance. Development smoke checks excluded. | L2 L |

### Retrieval, language and speech

| Table | Rows | Reading notes | Source |
|---|---:|---|---|
| [Rerankers](atlas/rerankers.csv) | 7 | 220 SciFact queries · first hits with 4 or 10 candidates. Dory on 2080 Ti, others 3060. Warm GPU ms only. | E |
| [Selective replay](atlas/selective-replay.csv) | 6 | Offline only · hits / Dory escalations, not a fraction. Top-two gap cutoffs fixed on 80 calibration queries. | E |
| [Privacy](atlas/privacy.csv) | 5 | Dec 26 · synthetic/public · Misses and false alarms · smaller is better. Names-ignored rows were selected after seeing set 2. | N |
| [Encoders](atlas/encoders.csv) | 3 | Dec 26 · synthetic/public · Held-out and whole sets overlap. Hits at 1 / 4 / 10. Today = all-MiniLM-L6-v2. | N |
| [Languages](atlas/languages.csv) | 3 | Dec 26 · synthetic/public · Breakdown of the same 120 queries. Hits at 1 / 4. | N |
| [Intent](atlas/intent.csv) | 4 | Dec 26 · synthetic/public · Scores shown as set 1 / set 2. Today uses bare names; described-field control scored 66 / 74. | N |
| [Voice recognition](atlas/voice-recognition.csv) | 46 | Dec 16 · Synthetic. Fast = base.en, balanced = small.en, accurate = medium.en. Compare only matching scopes. Timing boundaries vary. | S2 |
| [Atlas measurements](atlas/atlas-measurements.csv) | 4 | Built-in historical measurements. User-entered Benchmarks remain in the local Chrome profile. Compare only like units. | At |
