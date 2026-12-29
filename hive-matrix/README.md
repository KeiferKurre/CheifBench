# Hive Matrix • 29 December 2026

[All findings](findings.csv) · [Criteria and measures](criteria.csv) · [Historical evidence](03-evidence/README.md) · [Measured results](../results/README.md)

Each study asks what evidence would justify a decision. The reports distinguish published work, client documentation, local observations and tests that have **not** run. The 992 rows below are findings across 63 criteria, not 992 comparable model scores. An untested combination is unknown, not zero.

| Study | Question | Group | Criteria | Findings |
|---|---|---|---:|---:|
| A | [When does a second model help?](evidence/A/report.md) | core | 6 | [26](evidence/A/findings.csv) |
| B | [Can a route finish a workflow safely?](evidence/B/report.md) | core | 6 | [266](evidence/B/findings.csv) |
| C | [Context and memory](evidence/C/report.md) | core | 5 | [25](evidence/C/findings.csv) |
| D | [Research and judgment](evidence/D/report.md) | core | 5 | [41](evidence/D/findings.csv) |
| E | [Which coding and data artifacts are ready as submitted?](evidence/E/report.md) | core | 5 | [159](evidence/E/findings.csv) |
| F | [Documents, UI and media](evidence/F/report.md) | core | 6 | [47](evidence/F/findings.csv) |
| G | [Operating economics](evidence/G/report.md) | core | 6 | [104](evidence/G/findings.csv) |
| H | [Routing and evaluation](evidence/H/report.md) | core | 6 | [86](evidence/H/findings.csv) |
| I | [Behavior and personality](evidence/I/report.md) | optional | 3 | [52](evidence/I/findings.csv) |
| J | [Who should pitch, draft and revise a story?](evidence/J/report.md) | optional | 3 | [28](evidence/J/findings.csv) |
| K | [When can local inference replace a cloud call?](evidence/K/report.md) | optional | 3 | [49](evidence/K/findings.csv) |
| L | [Can a desktop agent prove it finished?](evidence/L/report.md) | optional | 3 | [27](evidence/L/findings.csv) |
| M | [When a specialist earns its place](evidence/M/report.md) | optional | 3 | [46](evidence/M/findings.csv) |
| N | [Can a project survive a new session?](evidence/N/report.md) | optional | 3 | [36](evidence/N/findings.csv) |

## Matrix 04 · provisional merge

[Coverage and next checks](04-studies/coverage.csv) · [Row crosswalk](04-studies/claims.csv) · [12 conflicts and cautions](04-studies/conflicts.json)

The v1 research merge classifies 992 retained rows under 970 fact keys, including 365 rows explicitly marked unknown or proposed. The keys link reused claims; they do **not** count independent tests. The source studies were reviewed, but the classifications are a working snapshot, not a final ranking.

Use `merged_csv_row` to look up the record in `findings.csv` (header = 1). `source_key` retains the original study and row ID, so F has a gap where three rows were excluded. `fact_ref` points to the first claim for the same fact. `lane` distinguishes outside references, controlled proxies, derived estimates and gaps. A reported zero is different from a missing value.

## Reading the tables

- `test_id` links the long table to a study. The first letter names the report; use its source key for short references such as P01. Conditions, evidence type, dates and limitations belong with the value. Compare only like definitions, versions, clients and effort. Some studies use rows for explicit gaps.
- The [core design](01-contract/mapping.json) covers A–H. I–N define their protocols within each report; the core-only fields in `criteria.csv` are intentionally empty for those studies. The findings keep the studies’ shared 19-column layout, not the proposed typed import format.
- The [historical JSON](03-evidence/evidence.json) preserves array offsets, overlaps, aliases, missing scores and aggregate counts. It predates the panel synthesis. `accepted_count: 0` means no exact imports under the new contract, not zero successful assignments. The newer F.2 analysis separates two speech timing series previously marked unresolved.
- All 14 source studies passed their original review. This is a separate, edited export, not the final validated routing matrix. F uses the corrected F.2 study with an unrelated local geometry workflow removed. Source references may name private archive labels or files not distributed here. Paths and machine labels are abbreviated; original line references, hashes and counts in reports describe the source snapshots, not a guarantee that modified files are byte identical.
