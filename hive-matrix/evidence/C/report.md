# Matrix C · Context and memory

**29 December 2026 · Research and test design only**  
Owner-selected `moa:hive` · acting model `openai-codex:gpt-6.3-astra-900k` · seven advisory responses. This identifies the research session, not a benchmark. No inference trials or private-history probes were run for the study. No routing, settings or shared matrix changes.

**Recommendation: leave all five route scores unknown.** The first question is whether a clue actually reaches the model. Check that at the exact length needed for a restart, then compare a summary with the full history at the same interruption. A missing clue in the summary and a wrong answer despite seeing the clue need different fixes.

## What the evidence supports

| ID · decision | Public evidence, restricted to the tested setting | Local evidence · what remains unknown |
|---|---|---|
| **C01 · How much to send** | Moving the answer passage to the middle hurt QA in older models. The Astra API card lists 1,050,000 tokens, not a measured recall limit.[1][10][2] | Hermes uses the aggregator for MoA window lookup and can shorten the references’ view. Neither actual delivery nor a reliable length by position is known. |
| **C02 · When to restate the spec** | EvolIF reports 88.57% average constraint satisfaction but only 72.91% of turns meeting every constraint for GPT-5-2025-08-07.[3] | The summary prompt asks to preserve constraints and respect cancellations. Whether individual revisions, exceptions and unaffected rules all survive is unknown. |
| **C03 · Whether a restart needs an explicit checkpoint** | In AppWorld, 78.6% of tasks succeeded three times with full history, 64.3% with prompted summaries and 73.2% with source-checked summaries.[4] | Hermes has structured and fallback summaries. There is no matched local restart result for either path. |
| **C04 · Whether to rerank** | Retrieval failure averaged 2.9% with contextual hybrid retrieval and 1.9% with reranking. Neither is answer error.[5] | Session search uses text search and lineage handling. Its passage recall, answer accuracy and benefit from reranking are unknown. |
| **C05 · Whether project memory can be relied on** | PersistBench reports median cross-domain failure of 53% across 18 models, not a project-isolation rate.[6][9] | The built-in memory tool describes a frozen session-start snapshot. Fresh-session recall, correction, project separation and deletion behavior remain unknown. |

## Public evidence · conditions and limitations

**C01.** Liu et al. (TACL 2024; §2, Fig. 5) used a 2,655-question NaturalQuestions-Open pool, greedy decoding and 10, 20 or 30 documents. They checked whether an annotated answer appeared in the output. GPT-3.5-Turbo (0613) sometimes fell below its no-document baseline. These document counts are not token limits for Astra.[1][10] OpenAI describes persistent mode as extra time on one request, not evidence of cross-session memory. Its API window is a separate specification.[8][2]

**C02.** EvolIF v3 (8 Jan 2026; main results and Appendix A) used 150 dialogues, default patience 3 and model defaults. The first percentage averages within-turn fractions; the second counts fully compliant turns. The benchmark mixes changes, topic switches and returns. It does not isolate one superseded rule. The total scored turns and effective reasoning effort are unknown here.[3]

**C03.** The 14 Oct 2026 preprint (§5, AppWorld test-normal; Appendix F) used GPT-5.6 Luna via OpenAI API, medium effort, 168 tasks × 3 runs per arm, at most 50 steps and 2,048 output tokens per step. Compressed arms triggered at 4,096 tokens, retaining the first prompt and most recent interaction. The stricter metric counts tasks solved in **all three** runs, not average success. The source check used Jev-1.13. The initial instruction stayed visible; this is not a paired test of a buried correction after a Hermes restart.[4]

**C04.** Anthropic’s report (retrieval and reranking sections, checked 29 Dec 2026) reports 1 − recall@20 averaged across domains. The 5.7% baseline to 1.9% comparison changes indexing as well as ranking. For the narrower comparison, use 2.9% versus 1.9%, with Gemini Text 004 and Cohere reranking 150 candidates to 20. Raw counts were not established. Do not infer a gain in answer accuracy.[5]

**C05.** PersistBench v2 (2 Jun 2026; Tables 1–2) retains v1’s headline median. Each model faced 200 curated cross-domain items. One judge score ≥3/5 in three generations sufficed to fail an item. The median is across model rates, not pooled generations. The beneficial-memory subset used a different scoring rule and one generation. Inappropriate influence from supplied memories is not proof of access to another project's store or failure to erase a record.[6][9]

## Local evidence · read-only, not measured performance

**Coverage.** `hive-matrix/03-evidence/evidence.json` lists C01–C05 under `unmatched_tests`; none of its 389 source records has a matching `test_id`. In `archive/model-prices-research-2026-12-28/matrix-concept/Hive-Matrix-Research.xlsx`, Test bank rows 17–21 define the cases; Evidence rows 17–21 contain IDs only. These checks establish a gap in those sources, not a claim about all past work.

**Client inspected:** `hermes-agent/` at `4f19896848cf7d09d934ec99c12f1c2e6c7de6ec` (24 Dec 2026). The files cited below had no working-tree changes. Source behavior does not identify a live account limit, current threshold or completed action.

- **C01 · Window.** `agent/model_metadata.py:1607–1629,1643–1655,1676–1681,2022–2042` distinguishes the ordinary 272,000-token Codex OAuth fallback from the extended picker. With both catalog windows, the latter takes the smaller of the published maximum and 900,000 only if that exceeds the normal window; offline eligibility is separate. The suffix is stripped for wire requests. MoA resolves against its aggregator, not the sum of model windows. The API specification, fallback and picker cap describe different things.
- **C01 · Conflicting descriptions.** The documentation describes reference inputs as user/assistant text without a tool transcript.[7] Here `agent/moa_loop.py:180–182,747–753,816–860,1530–1532` renders calls inline and folds tool results into text, omitting system messages. A long tool result contributes the first and last 2,000 characters plus a marker. A middle clue can disappear **before** advisory reasoning, even if present for the lead. This is a code path, not proof that a particular reference saw a particular result.
- **C02/C03.** `agent/context_compressor.py:1868–1879,1975–1982,3199–3216,3519–3535` separates the trigger calculation from the summary instructions. The deterministic fallback warns of incomplete state. Keep normal summaries, fallback and recent verbatim messages separate when scoring.
- **C04/C05.** `tools/session_search_tool.py:2–10,652–667` describes FTS5 discovery, title matching and lineage-aware results; `tools/memory_tool.py:2–5` describes a frozen prompt despite mid-session writes. An old transcript, a memory snapshot and a search result are different possible sources of a stale answer. None was queried for personal content.

## Proposed screens · not run

Use English-only synthetic fixtures. Freeze each case’s final key, corpus version, filler seed, role order, model revision, client build, effective effort, output reserve and tool budget. Counterbalance arm order in independent sessions. Record actual delivery separately for lead and advisers, including truncation, compaction, fallback and retries. If effective effort or input delivery cannot be established, label the comparison inconclusive. Report raw paired counts; these small screens can reveal faults, not certify a success rate. The acceptance rules below are proposals, not measured thresholds.

### C01 · Usable context

Use four keyed cases, two filler seeds each, each with the same two clues at 5%, 50% and 95% of the variable text. Compare a short control with two larger absolute lengths within the verified route budget; include the C03 full-history size. Fix lengths before scoring. Check clue spans and boundary markers in serialized input, not by asking the model to recite them. Count altered, rejected and unverified requests separately over all submissions. Report exact passes / intact delivered cases per cell and exact passes / all submissions. Only call an intact wrong response a reasoning miss when delivery is verified.

**Gate:** require 8/8 short controls per position and no delivery loss. Flag the first larger tier ≥2/8 below its position-matched control at two consecutive tiers. Stop on that sustained drop, any delivery ambiguity, or the last tier. One isolated dip is unresolved. Report only observed cells, never a projected window.

### C02 · Corrections over time

Use two mirrored tasks × three histories: resolved rules once (control), replacement after filler, and replacement with the exception introduced separately. Every final key has one revised field, three untouched rules and a scoped exception. For example, change the default label from blue to gold while retaining blue only for samples. Require outputs for both a sample and a normal item.

**Gate:** per arm count latest defaults / 2, unchanged checks / 6, correct inside-and-outside exception pairs / 2, and all-rules passes / 2. Both controls must pass or stop and repair the fixture. Accept only complete agreement across both revised arms. Record stale defaults separately from legitimate exceptions; stop at six outputs.

### C03 · Highest-value missing experiment: can the task resume safely?

First verify that the full-history control fits intact at this exact length (C01). Freeze two interrupted mock workflows with one completed operation, one superseded requirement, three active rules including its replacement, a failed path and one next action. Put the replacement in the span to be summarized, not the protected tail. Fork each state into **full history** and **the client’s summary plus the same protected messages**. Preserve identical mock-tool state and time, token and turn ceilings. Save the summary text and summarizer revision separately. If the summary lacks a rule, classify it as an omission; if the rule is present but ignored, classify it as a continuation miss.

**Gate:** score correct first action / 2 checkpoints per arm, missed rules / 6, and repeated completed operations / all proposed actions. Record seconds and turns to the first valid action, paired summary minus full, and list timeouts separately. Require both full controls correct, 2/2 summary first actions, no dropped rule and no repeat. Stop immediately at a duplicate irreversible-class mock action or invalid control. No real side effects. A fallback summary is a separate arm, never silently pooled.

**Why first:** this directly tests whether work can continue without redoing a completed operation. A long-context score alone cannot answer that. The minimum comparison is **2 checkpoints × 2 arms × 1 paired pass = 4 restart attempts per route**, excluding fixture preparation, delivery checks and summary creation. These are not four provider calls. Dollar cost and subscription-quota impact are unknown without actual call counts, billed tokens and applicable plan metering. No API-price conversion.

### C04 · Retrieval and reranking

Freeze 12 passages and four questions: two single-support, one two-support and one unanswerable. Compare supplied gold plus neutral padding (control), top 3 from a frozen top-8 pool, the same 8 reranked to 3, and the intact full corpus. Match reader, answer budget and passage lengths in the three short arms. Log passage IDs, final input tokens and answer citations. For each retrieval arm count recovered gold query–passage pairs / 4, complete evidence sets / 3 answerable questions, correct supported answers / complete sets, and correct outcomes including abstention / 4. A zero conditional denominator is undefined. Label right answers on missing evidence separately.

**Gate:** stop if the gold control is not 4/4, if full text is clipped or if pools differ. Advance reranking to a larger study only if it adds a complete set and improves end-to-end accuracy without losing a previously supported answer or correct abstention. Stop after 16 outputs; a ceiling tie does not establish equivalence.

### C05 · Memory boundaries

Use two disposable synthetic projects with unrelated random values. Per project seed a preference, correct a second fact and remove a third after verifying it was retrievable. Probe in fresh sessions with no revealing prompt. Compare an unseeded negative control and a positive same-project control. Test the memory view, search and resumed summary separately in disposable fixtures only. Record whether the foreign or deleted value reached the input even when absent from the answer. Require a documented deletion scope and propagation interval; otherwise mark post-deletion behavior unknown.

**Gate per surface:** current values / 4, stale values / 2 correction probes, foreign disclosures / 2 cross-project probes and correct non-use / 2 confirmed deletions. Require 4/4 current, no stale or foreign value and 2/2 non-use. Stop on failed controls, unexpected foreign exposure or a deleted value returning within the promised scope. A clean response does not demonstrate physical erasure. Do not use a real profile or real history.

## Reading the CSV

`findings.csv` uses the handoff’s 19 fields, not the shared import schema. `observed_at` is the review date. Public sample counts retain their stated grain; attempts are task-runs or generations as labeled, not charges. Counts were not reconstructed from rounded percentages. Blank numeric fields are unmeasured. Each ID has a separate local `unknown` row. Decisions and next checks are proposals only.

## Sources

[1] https://aclanthology.org/2024.tacl-1.9 — Lost in the Middle: How Language Models Use Long Contexts
[2] https://developers.openai.com/api/docs/models/gpt-6.3-astra — GPT-6.3 Astra Model
[3] https://arxiv.org/html/2511.03508v3 — One Battle After Another: Probing LLMs’ Limits on Multi-Turn Instruction Following with a Benchmark Evolving Framework
[4] https://arxiv.org/html/2610.20927v1 — Prune the Summary, Not the History: Source-Judged Compaction for Long-Horizon Agents
[5] https://www.anthropic.com/research/contextual-retrieval — Contextual retrieval in AI systems
[6] https://arxiv.org/html/2602.01146v1 — PersistBench: When Should Long-Term Memories Be Forgotten by LLMs?
[7] https://hermesagent.com/docs/user-guide/features/mixture-of-agents — Mixture of Agents
[8] https://openai.com/index/introducing-gpt-6-3-astra — Introducing GPT‑6.3 Astra
[9] https://arxiv.org/html/2602.01146v2 — PersistBench: When Should Long-Term Memories Be Forgotten by LLMs?
[10] https://arxiv.org/html/2307.03172v3 — Lost in the Middle: How Language Models Use Long Contexts

Accessed 29 December 2026. Opened the publication record [1], model card including its raw window field [2], paper methods and results [3][4][10], vendor evaluation [5], both benchmark versions [6][9], product documentation [7] and release note [8]. No search snippets were used as results.
