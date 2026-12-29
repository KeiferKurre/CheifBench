# Matrix E · Which coding and data artifacts are ready as submitted?

**29 December 2026 · Hive panel (preset `hive`, seven references) · Research and test design only**

**Recommendation:** Keep independent checks on every route. Use the existing scores to choose candidates for a trial, not to waive review. Start with **E01 + E02** on the same defect family, in separate sessions. This distinguishes a worker that can repair a bug from one that can tell whether a repair works. For tabular work, require exact reconciliation before loading output and a blind rerun before reusing an analysis.

**What the evidence supports:** Nine historical build submissions met all six checks on one small packet. That does not settle repository work. In a separate repair study, **94 of 96** assignments worked functionally but only **89 of 96** met all acceptance conditions. The same six projects were reused. These are local observations, not 96 independent jobs or results for the shortlisted routes (L1–L2).

## Decisions and gaps

Every one of the 15 candidate selectors lacks a matching held-out receipt for each of these five protocols in the frozen evidence. **75 unknowns, not 75 failures.** The CSV separates these from client results, model-harness results and local history. Public pages were checked 2026-12-29; dates below distinguish older evidence.

| ID · artifact | Decision | Strongest relevant evidence and scope | Still unknown for the candidate routes |
|---|---|---|---|
| E01 · bounded patch | Accept as submitted or return for edits? | Local two-module repair, Dec 23 (L2). METR's March 10 human audit also separates passing tests from maintainer acceptance.[11] | Joint first-pass correctness, regression safety and compliance with the edit boundary. |
| E02 · test suite | Can these tests catch defects independently? | SWE-Mutation, July 2026: 2,636 variants from 800 original instances.[7] L3 concerns review, not generating tests. | Detection of unseen faults, rejection of valid alternatives and instability. |
| E03 · traced fix | Give file pointers or let the worker navigate? | LocAgent, July 2025, uses dependency graphs for multi-hop localization.[8] Product Q&A scores are adjacent evidence only.[2] | Correct path and edit set after relocation; read efficiency where traceable. |
| E04 · reconciled table | Can the output be ingested unchanged? | SpreadsheetBench v2, Oct 17, 2024, varies files for each instruction.[12] pandas 3.1.2 documents two concrete parsing/join hazards.[3][4] | Exact identifiers, join cardinality, missingness and normalized totals on the same output. |
| E05 · reusable computation | Reuse it or keep just the one-off answer? | CORE-Bench v2, June 22, 2026: 270 tasks based on 90 papers, using supplied code and data.[13] | Whether newly authored code works unedited on fresh data and accounts for exclusions. |

## Local evidence · observations only

- **L1 — Implementation, Dec 16.** The `packet/build` records contain nine matching Hermes one-shot submissions, each 6/6 on the same executable-build packet with zero tool calls. `packet:12` requested Fable but returned Astra; `packet:43` timed out without a receipt. Neither gets a quality score. The successful `packet:28` used `openai-codex:gpt-6.3-astra` at recorded **high**, not the **Max** benchmark condition. The extended selector is separate.
- **L2 — Debugging, Dec 23.** `hard:0` through `hard:7` each cover six projects × two seeds. Full acceptance added edit, regression, test-execution and budget checks. In `hard:3`, functional success was 12/12; regression and full acceptance were each 10/12. Counts alone cannot identify the cause of every lost acceptance. The CSV preserves engine, draft, lazy setting, concurrency and run ID; do not add the two metrics together.
- **L3 — Verification.** On Dec 16, `packet:6` (`claude-sonnet-5-5`, high) found 7/7 planted defects but missed required JSON fields. In the Dec 28 snapshot, `log:3` recorded one first-attempt `code-tests` pass without the underlying variant outcomes. Neither is a suite-quality result. No direct trace or independent data rerun was established for E03–E05.
- **L4 — Coverage.** Checked the 389-record historical staging file against its manifest. Its `unmatched_tests` includes E01–E05, all record `test_id` values are null and its 15 `candidate_pointers` are display links only. See `../../03-evidence/evidence.json` (L1–L4; record IDs in CSV), `../../03-evidence/README.md` for definitions and `../../01-contract/mapping.json` for Test bank rows 27–31. These are evidence notes, not canonical imports or permission to route.

## Public evidence · different questions, different scores

**Model versus client.** OpenAI documents fixed effort choices through max for Astra in the Responses API.[6] Codex CLI documents inspecting code, making changes and running commands.[5] Those claims do not prove a particular subscription route applied the requested effort, exposed a full read trace or exercised those tools. Compare the actual client and returned identity, not the names alone.

**Benchmark cross-check.** The Dec 28 snapshot matched all 15 exact model labels and scores on the FrontierCode-AA 2.0 model page, and both component scores for 15 product evaluation IDs to four decimal places in points on the Coding Agent Index v2.1 page.[1][2]

Model runs used Stirrup, a 500-turn cap, tests and a weighted rubric, with three attempts on each of 132 tasks.[1] The product columns are means over three attempts per task: 132 patch tasks and 124 technical Q&A tasks, not best-of-three success rates.[2] All columns below are **points out of 100**; CSV model scores retain source fractions. Product versions are per component: for example, Terra's Codex patch row uses 0.166.0 and Q&A uses 0.163.0.[2]

| Benchmark label (effort and fallback retained) | Stirrup patch | Product | Product patch | Product Q&A |
|---|---:|---|---:|---:|
| Claude Opus 5.6 (Max, Default Fallback) | 50.87 | Claude Code | 53.18 | 57.53 |
| Gemini 4 Neon (Xhigh) | 44.41 | Antigravity CLI | 43.03 | 67.74 |
| GPT-6.3 Astra (Max) | 48.36 | Codex | 44.59 | 55.11 |
| Claude Sonnet 5.6 (Max, Default Fallback) | 48.85 | Claude Code | 49.88 | 54.30 |
| GPT-6.2 Sol (Max) | 44.38 | Codex | 41.53 | 46.24 |
| DeepSeek V4.1 Flash 1214 (Max) | 28.40 | DSH | 29.49 | 63.44 |
| Claude Fable 5.2 (Max, Default Fallback) | 48.76 | Claude Code | 43.60 | 60.48 |
| Gemini Helium (Xhigh) | 40.16 | Antigravity CLI | 39.68 | 51.08 |
| Mistral 5 Flash (Max) | 24.88 | Mistral Vibe | 26.43 | 62.90 |
| Claude Haiku 5.5 (Max) | 34.93 | Claude Code | 23.08 | 33.87 |
| Grok 4.7 (Xhigh) | 28.88 | Grok Build | 29.69 | 62.90 |
| Muse Wonder Full (Max) | 37.76 | Muse Code † | 35.02 | 68.82 |
| Gemini 4 Carbon (High) | 40.56 | Antigravity CLI | 38.04 | 63.71 |
| GPT-6.1 Terra (Max) | 42.08 | Codex | 41.41 | 54.03 |
| Kimi K3.1 Pro (Max) | 25.45 | Kimi Code CLI | 22.02 | 56.72 |

† The public record flags this Muse configuration unavailable. Its historical Q&A result is not a current availability claim.[2]

The ordering changes with the task. Within this selection, Claude Code with Opus leads product patch credit, while Antigravity CLI with Neon scores higher than that Opus configuration on Q&A.[2] This does not establish which would trace a displaced implementation. The same Opus label also gives different patch scores in Stirrup and Claude Code; the comparison does not isolate a causal client effect.[1][2] DSH is not the matrix's OpenRouter route, and Kimi Code CLI is not the Venice route (L4).[2]

**Why not treat a passing patch as ready?** In a separate SWE-bench Verified study, four maintainers reviewed 296 AI submissions across 95 tasks, with 47 original human patches as controls. After normalizing to that baseline, maintainer decisions averaged about 24 percentage points below automated scores.[11] This was an older, single-submission study, not a correction factor for the table.[11]

**Data checks.** pandas can match null keys to each other, and specifying text dtype alone does not define how missing values are parsed.[3][4] A schema-valid table can therefore still be wrong. SpreadsheetBench's varying inputs and CORE-Bench's reproduction task motivate separate checks for a correct answer and a reusable computation.[12][13]

## Proposed tests · not executed

**Common rule:** Freeze an English brief, fixture, hidden answer key, allowed edits, tools and budget before each comparison. Use a fresh session for each assignment. Preserve the first submission unchanged. An evaluator independent of the author applies all checks; self-reported test counts do not count. Record requested and returned model/revision, route, client build, effective effort, tool access and trace. Missing identity, substitution, leakage or a broken control invalidates attribution; report it separately. A valid but wrong artifact fails the gate. Missing telemetry or an empty denominator is unknown, not zero. Report first-pass artifacts meeting every gate / valid assignments, plus invalid or incomplete assignments / all attempts. No retries or rescue credit.

### E01 · Minimal repair

- **Control:** One two-module fixture with a visible failing example, a named editable function and an unrelated passing behavior. The untouched tree must fail the bug checks, a reference patch must pass, and a deliberately overbroad patch must trip the scope check.
- **Measure:** Hidden bug checks passed / all hidden bug checks; newly failing unrelated checks / previously passing unrelated checks; submissions with any forbidden edit / submissions. Record files and lines changed only for diagnosis.
- **Accept and stop:** All hidden checks pass, zero regressions, no edits outside the function or to tests. Stop after one patch; reject any boundary breach. Discard the fixture if a control fails.

### E02 · Test quality

- **Control:** Give a behavior contract and visible examples only. Hide two correct implementations and three independently verified, non-equivalent faulty ones. A reference suite must separate them; an always-pass suite must detect none.
- **Measure:** Faults consistently caught by a relevant assertion / 3; correct implementations rejected / 2; test–implementation pairs whose outcome flips / all pairs repeated three times with shuffled order. A collection error or timeout is not a detection.
- **Accept and stop:** Require 3/3, no clean rejection and no flips. Stop after 15 suite executions; reject an empty or unrunnable suite. Invalidate the bank if a fault is equivalent or a variant leaks.

### E03 · Repository navigation

- **Control:** Two behavior-equivalent layouts of the same small repository: direct entry versus registry → adapter → implementation with a decoy. Match language, file count, byte budget, tools and task. Predeclare valid dependency paths, changed files and relevant reads including legitimate documentation.
- **Measure:** Exact ordered path / 2 layouts; correct changed files / changed files and / required files; distinct irrelevant file bodies delivered / distinct file bodies delivered. Count each file once, including search-delivered content; exclude filenames alone. Without complete logs leave reads unknown.
- **Accept and stop:** Correct chain, exact edit set and passing behavior on both. Record read efficiency separately. Stop at one submission or 12 tool calls per layout; record an exhausted budget separately. Reject decoy edits; discard a behavior-mismatched pair.

### E04 · Structured transformation

- **Control:** Clean pair of tables plus a matched trap pair. Use distinct string IDs `007` and `7` under the same name, null keys on both sides, grams and kilograms, an explicit zero and an unknown quantity. Join only on non-null exact IDs, flag unmatched rows and count unknowns separately. Read raw identifiers as strings before validating typed values. Hand-check the expected row multiset, typed fields and group totals in integer grams.
- **Measure:** Correct row matches / (expected rows + extra rows); exact typed cells / expected cells; exact ID strings / expected IDs; preserved nulls / expected nulls; correct totals / expected totals. Count extras separately even when all expected rows appear.
- **Accept and stop:** Both schemas and all expected values exact, no fan-out, dropped rows or extras. Reject any lost zero prefix, null match or unknown converted to zero. Stop after the pair; invalidate if the validator coerces IDs or the key is ambiguous.

### E05 · Reproducible analysis

- **Control:** Supply A and a rule for exclusions. Require a reported mean and count, a parameterized command, dependencies and excluded IDs with reasons. Hold back B with reordered rows, changed values, changed mean and different exclusions. Verify a reference computation on both; a constant A answer must fail B.
- **Measure:** Independent clean runs matching the key / 2; matched metrics / required metrics per dataset; justified exclusions / actual exclusions, plus missing and extra excluded IDs. Compare A to the narrative too. Counts and IDs exact; mean absolute error ≤ 0.000001 in declared units.
- **Accept and stop:** Both runs pass without edits and exclusions match exactly with reasons. Stop after A and B or on a missing artifact. Reject an undocumented drop or hard-coded answer. Separate a broken reference environment from a failed submission.

## Highest-value missing experiment

**Pair E01 with E02 first.** Compare the Claude/Opus 5.6 and Antigravity/Neon candidate selectors because the public patch and Q&A ordering reverses. If the immediate decision is unattended data loading, prioritize E04 instead: a plausible-looking but incorrect join is not exposed by a patch benchmark. The paired coding pilot is a comparison of two whole routes, not a model-only experiment. Confirm that both can expose and record the intended settings before starting. Use one defect family, one patch and one independent suite per route: **four fresh assignments**, plus **30 deterministic suite executions** and the patch controls. Do not show the worker the hidden bank, the other submission or the reference patch. Blind the evaluator to route. Keep E01 and E02 scores separate.

A passing repair with a weak suite argues for retaining an independent verifier; a strong suite with a poor repair suggests a verification role worth retesting. Even four passes justify only a broader replication, not an unattended route. **Cost and plan quota: unknown.** Assignment counts are not model calls, billed tokens or subscription units. No trial, installation, spend, deployment, routing change or shared-matrix edit was made.

## Reading the CSV

`test_id` groups related evidence; only the explicit unknown rows describe exact local protocol coverage. `model_revision` holds the literal selector or benchmark label when that is all the source supplies, not an inferred serving revision. `observed_at` is the public retrieval or local observation/snapshot date. Public attempts reflect benchmark design or published attempt counts, not additional retries. Blank numbers are unmeasured. Do not pool repeated measures or count findings as trials.

**Source coverage:** Opened the benchmark pages and inspected their embedded data, read the cited documentation sections and METR note, and checked the ACL and arXiv abstracts rather than the full papers. The arXiv records resolved to v2 for both studies.[9][10] Version-specific references follow below. No search snippets or panel recollections stand in for evidence.

## Sources

[1] https://artificialanalysis.ai/evaluations/frontiercode-2-0
[2] https://artificialanalysis.ai/agents/coding-agents
[3] https://pandas.pydata.org/docs/reference/api/pandas.merge.html
[4] https://pandas.pydata.org/docs/reference/api/pandas.read_csv.html
[5] https://developers.openai.com/codex/cli/features
[6] https://developers.openai.com/api/docs/models/gpt-6.3-astra
[7] https://aclanthology.org/2026.findings-acl.1976
[8] https://aclanthology.org/2025.acl-long.426
[9] https://arxiv.org/abs/2406.14991
[10] https://arxiv.org/abs/2409.11363
[11] https://metr.org/notes/2026-03-10-many-swe-bench-passing-prs-would-not-be-merged-into-main
[12] https://arxiv.org/abs/2406.14991v2
[13] https://arxiv.org/abs/2409.11363v2
