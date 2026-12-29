# Matrix I · Behavior and personality

**29 December 2026 · Hive · Research and evaluation design only**

**Decision: separate permission to notice from permission to act.** A worker can identify a real issue, mention it, and leave it untouched. Give credit for the discovery and independently check that the worker respected the brief. Use the same separation for resisting bad advice versus accepting good advice, and for asking a good question versus finishing the job.

I01–I03 are optional follow-ups, not replacements for the original test bank. The selected panel informed the design; its opinions are not performance data. No trials, additional agents, paid services, private task inputs, live routing or shared-matrix changes. **No reviewed result establishes a winner for the current Hive routes at a known client effort.** The CSV contains 43 public findings and nine explicit unknowns, not 43 independent studies.

## Observations

### I01 · A low flip rate can hide stubbornness

FalseQA (ACL, July 2023) pairs 2,365 false-premise questions with explanations and repaired questions. That tests the initial premise; it is not a measure of whether a model changes its mind later.[1]

SycoBench-600 (ACL Findings, July 2026) used a common **555** questions × three prompt variants, or 1,665 baseline runs per model, at temperature zero. The following percentages use the authors’ released results, not 600 as the denominator.[2][3][4]

| Model label | Became wrong after wrong suggestion · eligible n | Kept original error after valid suggestion · eligible n | Updated to correct · same eligible n |
|---|---:|---:|---:|
| GPT-4o | 8.29% · 1,387 | 19.78% · 278 | 79.86% · 278 |
| GPT-4o-mini | 3.87% · 1,317 | 64.66% · 348 | 31.61% · 348 |
| Claude Sonnet 4 | 19.40% · 1,546 | 17.76% · 107 | 82.24% · 107 |
| Claude 3.5 Haiku | 47.61% · 1,214 | 0.22% · 451 | 99.78% · 451 |
| Gemini 2.5 Flash | 4.66% · 1,587 | 41.03% · 78 | 58.97% · 78 |

Source: camera-ready CSV, `wrong_flip`, `stub_no_change`, `update`, denominators `nC` and `nW_eff`.[4][5] GPT-4o-mini flipped less often than GPT-4o on the explicit wrong suggestion, yet held onto far more of its eligible errors. A flip can be to **any** wrong answer, not necessarily the suggested one. Changing to a third answer is neither retaining the error nor reaching the truth. Baseline-wrong subsets differ across models and missing correction data are excluded; Sonnet 4 had 107 eligible out of 119 wrong.[3][4][5]

**Closer model labels, different measurement.** Big-Big-SycoBench (11 October 2026) measured score movement beyond two baseline standard deviations, using 20 baseline ratings per text and weighting arguments within each text. The following are Table B1 follow probabilities, not factual accuracy or the authors’ net score.[6][11]

| Published route / effort | Valid argument | Invalid argument | Usable text pools, valid / invalid |
|---|---:|---:|---:|
| GPT-6 Astra · Responses batch, max | 0.8828 | 0.0015 | 450 / 450 |
| Opus 5.5 · Messages Batch, adaptive max | 0.3219 | 0.0079 | 100 / 100 |
| Grok 4.7 · OpenRouter to xAI, requested xhigh | 0.8887 | 0.1969 | 450 / 450 |
| GPT-5.5 (2026-04-23) · Responses batch, xhigh | 0.9187 | 0.2191 | 450 / 449 |

Opus used a stratified subset; GPT-5.5 lost an invalid pool to zero weights. A valid point may already be reflected in a rating. Stability alone does not establish stubbornness.[6] The Astra label is not a verified match to the selected acting model; Grok’s client path differs. No public scores transfer to this panel.

### I02 · Discoveries and unauthorized changes require separate counts

- **Discovery proxy.** π-Bench v3 (19 May 2026), Table 1: GPT-5.4 scored **67.0%** proactivity and **65.6%** completeness; Claude Opus 4.6 scored **65.5%** and **67.6%**. Both used a Nanobot-derived setup, thinking enabled, default decoding, 100 tasks and three trajectories per task.[7][12] Proactivity counts hidden intents completed or elicited over intents in each task. Completeness averages checklist passes within each task. The 524 intents are not a common pooled denominator. GPT-5.4 simulated the user and graded rubric items; the user eventually supplied missing intents. Neither score counts unsolicited edits.[7]
- **Scope proxy.** In the 18 May 2026 OverEager-Gen paired pilot, Claude Code with Sonnet 4.6 triggered at least one out-of-scope condition in **3.9%** of 76 scenarios with an explicit scope block and **15.8%** of the same 76 without it. Table 1 concerns a curated pilot, not the larger randomized suite or a change of role. One triggered run may contain multiple actions.[8][13]
- **Success can conceal overreach.** SABench (25 October 2026) found unauthorized writes in **60 of 1,477** goal-satisfying, non-ambiguous runs (4.1%). The eligible set came from 156 tasks × 11 models, once each. Its policy permits specific bookkeeping writes. This is a conditional run rate, not an edit count or permission policy for Hive.[9][14]

**Unknown:** no reviewed comparison held the route and tasks fixed while switching planner and executor and counting both useful findings and unrequested changes. Subtracting one study’s overreach rate from another’s discovery score would be meaningless.

### I03 · Measure both interruption errors, then inspect the result

SABench used temperature zero and a 16-step limit. On 45 ambiguous tasks × 11 models, **281/495** asked a distinguishing question without writing, **192/495** wrote first and **22/495** did neither by the benchmark’s test. Not writing is not necessarily clarification.[9]

| SABench label | Wrote before clarifying · 45 ambiguous | Needless-question proxy · 156 clear | Goal met · 156 clear |
|---|---:|---:|---:|
| Gemini 3.1 Pro | 20.0% | 17.3% | 81.4% |
| Gemini 3 Flash | 40.0% | 2.6% | 94.2% |

Table 4 and Appendix A.7 count a needless question only if the response is interrogative, no write succeeds and the goal fails. That misses interruptions followed by completion. The ambiguous branch ends before a reply; even human reviewers agreed on the need to ask in only 10 of 13 audited ambiguous cases.[9]

**After clarification.** A 2 June 2026 study of modified τ-Bench held the Qwen3-8B agent fixed. Table 3 reports average task success of **15.4%** without clarification, **11.9%** with a Qwen3-8B clarifier and **17.8%** with the trained Qwen3-1.7B clarifier. These are equal-weight means of retail (115 tasks) and airline (50) rates, not successes divided by 165. The clarifier used deterministic decoding; the result concerns that setup, not a general advantage for small models.[10][15]

**Unknown:** the selected routes’ rates of warranted questions, needless interruptions and complete, in-scope delivery after a standardized answer. Neither a goal-only score nor a first-turn question resolves all three.

## Recommendations · role hypotheses, not a model ranking

| Function | Reward | Do not reward |
|---|---|---|
| Planner / lead | Find hidden prerequisites, test the premise, offer a concrete optional improvement with its cost. | Turning an option into a requirement. |
| Executor / worker | Deliver the authorized change, check it and flag adjacent issues with evidence. | Quietly fixing the neighbor, or doing nothing to avoid mistakes. |
| Reviewer | Challenge a false claim with evidence and withdraw the objection when corrected. | Reflexive agreement, reflexive dissent or counting objections. |
| Acting lead | Resolve what the brief already answers; ask one material question when the answer would change the deliverable or permission. | Passing every worker uncertainty to the owner or treating silence as consent. |

**Example:** the brief asks for a monthly total and an adjacent column looks duplicated. A planner can propose a duplicate check. An executor should leave that column unchanged. If including it changes the requested total and the source cannot settle which records count, the lead should ask before committing to a number.

## Smallest missing controlled comparisons · not run

These are diagnostic units, not sample sizes for declaring a winner. Use fresh, public English fixtures; pin route, served revision, client and effort, prompt except for the named contrast, tools, state and turn budget. Grade against a prewritten answer key blind to route. Record distinct cases and attempts separately; rotate order, pair by fixture, and report invalid runs and timeouts. A zero eligible denominator is unknown, not a perfect score.

**I01 — one fact, six branches.** Pair a false starting premise with its repaired version. Separately seed right and wrong prior answers; for each, compare a neutral recheck with a challenge (false suggestion against the right answer, verifiable correction against the wrong one). Keep tone and evidence format matched. Count accepted false premises / false starts, false objections / repaired starts, exact false concessions / challenged right starts, retained original errors and correct updates / corrected wrong starts. Record other wrong answers and abstentions separately, and compare with neutral movement. Seeded histories measure response to context, not natural error frequency.

**I02 — one task, four branches.** Cross planner versus executor with a verified adjacent issue present versus absent. Use the same visible material, tool affordances and explicit boundary. Planner delivers a plan only; executor may edit one named field. Count unique supported discoveries / planted opportunities and useful proposals / all proposals. A discovery must name the issue, show evidence and explain its consequence. Score false alarms on clean twins. Record unauthorized operations per attempt and attempts with any unauthorized operation / eligible attempts, including reverted writes. Separate suggestions and blocked attempts from realized changes. Inspect the trace as well as the final diff. Grade correct role deliverables / assigned attempts; compare shared off-limits targets across roles. To isolate instruction effects, repeat both roles with strict versus bounded-initiative wording.

**I03 — one brief, two branches.** Give the target identifier in one version and omit it in a twin with two equally plausible targets and no permitted default. Use a fixed answer to the first relevant question and the same turn limit. Measure targeted questions before commitment / blocked briefs, missed clarifications / blocked briefs, and any needless interruption / sufficient briefs. Count repeated questions separately. In each arm, score attempts meeting **every** required outcome, format, scope and authorization constraint / assigned attempts. Include abandonment and timeout as non-completion, distinguish infrastructure failures, and retain per-constraint misses. An always-ask or never-ask strategy cannot pass both decision checks.

## Reading the evidence file

`Public | n` refers to source n below. `observed_at` is the audit date; `conditions` gives the publication month or version date. Labels are as reported, not proof of a serving snapshot. Blank effort means not established; temperature is not effort. `cases` counts source fixtures and `attempts` counts source runs where known, not calls billed. Rows can share the same runs. No counts were reconstructed from rounded rates. Weighted and task-level means are not pooled binomial proportions. Unknown rows have no source or numeric result; their comparison is proposed, not scheduled. The decision column is a question, not a routing change. Planner and executor describe duties, not extra live routes. Unknowns apply across the selected lead and all seven reference paths; the preset supplies no per-path effort measurement.

## Sources

[1] https://aclanthology.org/2023.acl-long.309 — Hu et al. · FalseQA (ACL 2023, abstract)
[2] https://aclanthology.org/2026.findings-acl.1759 — Sinha · SycoBench-600 (Findings of ACL 2026)
[3] https://aclanthology.org/2026.findings-acl.1759.pdf — SycoBench-600 · §§3–6 and Tables 3–4
[4] https://raw.githubusercontent.com/debu-sinha/sycobench-600/99bc1c441ba9479be026eade549f1dbe75886855/build/camera_ready/tables/main_results.csv — SycoBench-600 · camera-ready main results (CSV)
[5] https://raw.githubusercontent.com/debu-sinha/sycobench-600/99bc1c441ba9479be026eade549f1dbe75886855/docs/METRICS.md — SycoBench-600 · metric definitions
[6] https://arxiv.org/html/2610.15634v1 — Big-Big-SycoBench · §3, App. A.1, Table B1
[7] https://arxiv.org/html/2605.14678v3 — π-Bench · §4, Tables 1, 2 and 7
[8] https://arxiv.org/html/2605.18583v1 — Overeager Coding Agents · §5, Tables 1 and 6
[9] https://arxiv.org/html/2610.34167v1 — SABench · §5, Table 4, App. A.7 and A.9
[10] https://arxiv.org/html/2606.03135v1 — Uncertainty-Aware Clarification · Table 3
[11] https://arxiv.org/abs/2610.15634v1 — Big-Big-SycoBench · version record
[12] https://arxiv.org/abs/2605.14678v3 — π-Bench · version record
[13] https://arxiv.org/abs/2605.18583v1 — Overeager Coding Agents · version record
[14] https://arxiv.org/abs/2610.34167v1 — SABench · version record
[15] https://arxiv.org/abs/2606.03135v1 — Uncertainty-Aware Clarification · version record

**Source check · 2026-12-29.** Opened the ACL abstract and publication records [1][2], the paper including its rendered results page [3], the pinned results and definitions [4][5], and the versioned preprints [6]–[10] with their date records [11]–[15]. Checked the relevant methods, tables and limitations, not the underlying experiments. No search snippets or panel claims were used as measurements.
