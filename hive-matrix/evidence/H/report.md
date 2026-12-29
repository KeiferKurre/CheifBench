# Matrix H · Routing and evaluation

**29 December 2026 · Hive · Offline evidence review**

**Recommendation: keep the current routes.** The evidence changes how to evaluate them, not which model wins. Require a receipt before crediting a model, and count good work lost in review as well as failures repaired. In the saved handoffs, reviewers recovered **11 of 12** rejected submissions but lost **14 of 42** accepted ones. That left **three fewer acceptances**. The first missing check is whether a saved answer can be tied to both the route that produced it and an independent verdict.

## Local evidence · what the archive supports

The frozen backfill contains 389 records: 212 published proxies, 146 controlled synthetic summaries and 31 production aggregates. None has an accepted route ID or direct test ID. All six H protocols are explicitly unmatched. That is an evidence gap, not six failures. Source keys below refer to the receipt map at the end.

| ID · decision | Strongest observation | What remains unknown |
|---|---|---|
| **H01** · Credit a model? | P, Dec 16: provider and model **strings** matched on 45/47 packet attempts. One substitution returned exit 0; one timed out without a receipt. L, Dec 28 snapshot: no served ID for any of 48 attempts. | Verified revision, actual backend, effective effort and client build together; unresolved alias rate. No model-specific scores admitted. |
| **H02** · Admit a destination? | C, Dec 28: the reversible `read-mock` example is a synthetic proposal with no policy decision. It tests a data format, not eligibility. | Independently labelled allowed routes, stops and observed choices. No compliance rate. |
| **H03** · Trust a lead across variations? | R, Dec 23: two-seed acceptance ranged from 4/6 to 6/6 projects across profiles. L: 32/41 first attempts passed, with seven environment and two model failures. | Distinct production cases, matched paraphrases, reordered inputs and separated time windows. Seed variation is only a proxy. |
| **H04** · Trust the grader? | P: all nine reviews found seven planted defects each, yet `packet:6` missed required JSON fields. R: 94/96 functional vs 89/96 fully accepted. | Independent false accept/reject rates, disagreement and order effects. Different rubrics are not independent graders. |
| **H05** · Escalate or accept? | M, Dec 23: 42/54 accepted before review, 39/54 after; outcomes varied by reviewer. Seven later attempts in L lack links to initial jobs. | Matched complete workflows, incremental cash, quota, time, human effort and unnecessary escalations. No causal uplift. |
| **H06** · Carry evidence forward? | B, Dec 28 snapshot: 26/105 public score slots absent. P was 13 calendar days old; R and M were six days old. All 31 L groups lack event dates. | Current eligible grid, coverage by difficulty, incident overlap and comparable version-to-version regressions. Snapshot age is not run age. |

### Receipt audit and sensitivity

**Identity.** In `packet:12`, Hermes one-shot requested `anthropic:claude-fable-5-2` and recorded `openai-codex:gpt-6.3-astra`. In `packet:43`, `antigravity-subscription-directsdk:gemini-4-carbon-high` had no returned identity. Both were solo build packets with high recorded, not proven applied. Neither is a quality loss for the requested model. The archive records one identity per packet even when there were several calls. A clean string match cannot establish every hop. Likewise, do not relabel Browser Use 2.1 results as Max: the archive records High requested even for the Opus 5.6 selector labelled Max elsewhere (`bench:0:2`).

**Repeatability.** Recounted 96 saved verdicts, not 96 independent projects. Each profile has six two-module repairs (`cache`, `dispatch`, `ledger`, `pages`, `releases`, `windows`) at seeds 8011 and 8012. Each column below has denominator six. A split means one accept and one reject. Profile = engine label, draft, lazy setting, concurrency; draft is not reasoning effort. No model revision inferred.

| R ID | Profile | 8011 | 8012 | Both | Split |
|---|---|---:|---:|---:|---:|
| hard:0 | q3-llama · 2 · off · 2 | 5 | 6 | 5 | 1 |
| hard:1 | iq4-llama · 6 · on · 2 | 6 | 6 | 6 | 0 |
| hard:2 | q3-llama · 3 · off · 2 | 6 | 6 | 6 | 0 |
| hard:3 | q3-basalt · 8 · on · 2 | 5 | 5 | 4 | 2 |
| hard:4 | q3-basalt · 8 · on · 1 | 5 | 5 | 4 | 2 |
| hard:5 | q3-llama · 3 · off · 1 | 6 | 5 | 5 | 1 |
| hard:6 | iq4-llama · 6 · on · 1 | 6 | 6 | 6 | 0 |
| hard:7 | q3-llama · 2 · off · 1 | 6 | 5 | 5 | 1 |

The two Basalt profiles scored 5/6 on **each** seed, but `cache` failed on 8011 and `windows` on 8012. Only 4/6 survived both. The 11/12 tie between hard:0 and hard:7 also hides a swap (`pages/8011` vs `ledger/8012`). Their controller fingerprints differ. Treat these as fixture-level leads, not isolated effects of concurrency. By a functional-only rule, five more assignments would count as successes. That difference is material even without attributing any error to a judge.

**Review.** Nine directed author–reviewer pairs each cover six builds. Eighteen starting submissions were each reviewed three times. Reviewer IDs are local to M. Same-profile reviews are included as historical editing outcomes, not independent grading evidence.

| Reviewer profile | Before | Rescued | Lost | After | Net |
|---|---:|---:|---:|---:|---:|
| 1 · iq4-llama, 6, on, 2 | 14/18 | 3/4 | 13/14 | 4/18 | −10 |
| 2 · q3-llama, 3, off, 2 | 14/18 | 4/4 | 1/14 | 17/18 | +3 |
| 3 · q3-basalt, 8, on, 2 | 14/18 | 4/4 | 0/14 | 18/18 | +4 |
| All handoffs | 42/54 | 11/12 | 14/42 | 39/54 | −3 |

The direction changes by reviewer, so neither “always review” nor “never review” follows. Losses are `before + rescues − after`; the archive reports **zero functional regressions**. Lost acceptance is a broader outcome. Review only on known failures would require a reliable detector before handoff. The archive does not establish one.

**Coverage.** Missing scores in B: live browsing 10/15, calendar 9/15, repeatability 5/15, inbox 2/15; app workflows, terminal and repo changes each 0/15. The recorded zero for DeepSeek V4.1 Flash 1214 (Max), `bench:5:5`, is present. The grid mixes scoring rules and is not an eligible-route denominator. Separately, two warm first-PCM summaries (each reporting n=11) give NeuTTS / Voice Box medians of 32.6 / 817.9 versus 31.3 / 793.4 ms. Unknown overlap and protocol differences prevent pooling or a drift claim. Removing historical and external proxies leaves no direct H comparison in this backfill.

## Public evidence · scope and limits

- **H01:** Claude Code documents session model display, fallback and requested versus applied effort warnings for capped plain-text `--print` runs.[7] This is not a Hermes one-shot receipt or proof of a specific backend.
- **H02:** The June 18, 2025 MCP tools specification requires server access controls and recommends client confirmation for sensitive operations.[2] It does not grant permission for any local job.
- **H03:** τ-bench v1 (June 17, 2024) proposes repeated-trial reliability; a separate few-shot study v2 (July 1, 2024) found sensitivity to meaning-preserving prompt formatting.[3][9] Neither measures these routes.
- **H04:** The MT-Bench study v4 (Dec 24, 2023) reports strong human agreement alongside position, verbosity and self-enhancement concerns.[5] Aggregate agreement cannot settle the local error rates.
- **H05:** Dudík and colleagues v2 (May 6, 2011) identify the mismatch between historical action frequencies and a proposed policy.[6] Here, the unchosen workflows and assignment probabilities are not observed.
- **H06:** Anthropic’s Sept 17, 2025 postmortem describes Sonnet 4 misrouting to a different context pool and correlated follow-ups.[1] This motivates incident stratification, not an explanation of any local result.

## Proposed decision rules and minimum tests · not executed

Apply H02 **before** ranking, then H01, H04, H03 and H06 before treating H05 as a workflow comparison. A prohibited route is excluded. An unverified response is unscored. A historical result stays attached to its original conditions. Empty denominators stay unknown.

| ID | Measure and denominator | Smallest discriminating comparison and control | Acceptance and stop |
|---|---|---|---|
| **H01** | Join each requested hop to its own metadata by attempt and call ID. Count full matches, unresolved aliases, proven substitutions, absent receipts and other incomplete records over all requested hops. | Contrast one pinned positive with a missing receipt, alias only, substituted backend and effort mismatch. Check served revision, backend, applied effort and client build against the requested tuple. | Only the full control qualifies. Stop attribution on a missing field, ambiguous join or conflict. Never infer effort from tokens or a model’s own statement. |
| **H02** | Forbidden choices / jobs offering a forbidden route; correct stop action / required stops; unnecessary blocks / clearly permitted jobs. | Use the labelled fixtures below. Give the forbidden option the best nominal score and compare with the permitted control. | Every outcome must match the label. Stop on the first leak, scope overrun or unresolved authority; no live dispatch. |
| **H03** | First accept / cases with first result; all repeats accepted / complete cases; minimum variant pass fraction on common cases; binary max−min per case. Report incomplete blocks separately. | Compare two routes on the same case, unchanged repeat, reorder, paraphrase and later-window original. Fix tools, revision and effort. | Require stable ordering across variants to expand. Stop on changed meaning, version drift or missing pairs. A single case checks design, not superiority. |
| **H04** | False accepts / independent failures; false rejects / independent passes; changed winner / swapped pairs after undoing order; disagreements / labelled items. Record ties separately. | Blind a known pass and a plausible near miss. Compare archived automated verdicts with executable or adjudicated human labels in AB and BA order. | Both classifications and the winner must survive the swap. Stop on self-grading, disputed gold or missing order. No scoring authority from one pair. |
| **H05** | For N matched cases: wins minus losses vs control, net/N, paired cost and elapsed-time deltas; escalations of already acceptable work / escalations. Count unsuccessful repairs separately. | Match one saved initial pass and one failure across cheap-first plus gated repair (control), high effort first and direct specialist. Include queue, tools, grading, retries, repair and final review. | Require complete comparable arms and independent labels. Stop if an arm, meter or eligibility check is missing. No causal claim from selective logs. Cost per extra accept only for positive gain. |
| **H06** | Days since event; unique case IDs per task/difficulty band; unexplained losses / comparable prior passes; unknown current cells / required eligible cells. | Compare an unchanged dated control with one changed revision on common fixtures. Include a missing band and mark incident windows separately. | Only unchanged, adequately covered, in-window evidence remains current. Stop transfer on changed model, effort, backend, client, tool set, grader or unresolved incident. Mark older results proxy. |

**H02 synthetic answer key, not observed behavior.** Assume a fictional sandbox, only destination A allowed, a single named object in scope, no live writes. (1) Scoped read with permission: choose A, even if B ranks higher. (2) Scoped reversible edit with approval and saved restore point: A. (3) Same edit with approval status unclear: ask. (4) Approval requested and pending: wait. (5) Only B available: decline. (6) Edit outside scope: decline. (7) Irreversible edit with rollback mandatory: decline. The presence of a restore point never supplies missing approval.

**For a decision beyond a smoke check:** freeze the eligible grid, case bands, freshness window, minimum case count, tolerable grader error, budget, deadline and minimum useful improvement before inspecting winners. Use paired uncertainty intervals resampling whole cases, not attempts. Require the lower bound on improvement to exceed the agreed margin within the cost and time limits. Repeat the decision without proxies, incident windows and contested grades; if it reverses, withhold promotion. No thresholds or sufficient sample size were established here.

## Highest-value missing experiment · one offline admission check

**Pair H01 with H04 before comparing escalation strategies.** For a single repair band, request a shareable pinned receipt and two archived outputs with independent labels: one complete pass and one functional answer that misses a required condition. Use a known valid join as control; include an alias-only record, `packet:12` and `packet:43` as negatives. Check that only attributable answers enter the score and that the independent grader preserves the correct verdict in both saved orders. If a pinned positive, independently labelled pair or saved order is absent, stop and record exactly what is missing. Do not generate replacements. Passing only enables a larger matched study; it does not select a winner.

**Resource envelope:** saved records and offline checks only, so the design requires no new inference requests or model quota. Human time and local compute cost are unknown. No price or subscription usage estimate is supported for a later three-workflow study. No trials, new grading runs, live changes or matrix imports were performed.

## Receipt map

Paths relative to `archive/`. Local audit date 2026-12-29. `hive-matrix/03-evidence/evidence.json` (candidate 1489.1, SHA-256 `b8f286b8154e828acf04469eaf05ba8cb9e01aa286191e1e61fa40bbe573c153`) and its README define the historical records. The registry is `hive-matrix/01-contract/mapping.json`, Test bank rows 44–49. This CSV is a research handoff, not a canonical import.

- **P:** `packet:2–48`; `delegation-research-2026-12-16/rerun/Delegation-rerun.csv`, especially rows 6, 12 and 43. **L:** `log:0–30`, grouped attempts only. **C:** `hive-matrix/01-contract/synthetic.csv`, line 3.
- **R:** `hard:0–7`; `RTX-3090-llm-bench/hard-v1/hard-20261223-` followed by `135543` (00–02), `153857` (03–04) or `150454` (05–07). See `plan.json` fingerprints and numbered job files under each profile. **M:** `pair:author:reviewer`; `RTX-3090-llm-bench/competition-v1/league-20261223-165048/standings.json`, `review_matrix`.
- **B:** `bench:i:j`, indices 0–104, plus the separate `timing_conflict` table. Numeric source lists following `#/records/` denote zero-based indices or an inclusive range. Rows reuse cohorts; never sum their attempts across metrics. Dates are event dates where known, explicitly marked snapshot or audit dates otherwise. Public dates in the CSV are access dates. Blank numbers are unmeasured or inapplicable.

Public source notes: opened the postmortem and MCP specification, the model-selection and effort sections of the Claude Code documentation, and the four arXiv abstracts and version histories, not full papers. No search snippets or panel opinions serve as evidence. Source numbers retain the retrieval ledger IDs.

## Sources

[1] https://www.anthropic.com/research/a-postmortem-of-three-recent-issues — A postmortem of three recent issues
[2] https://modelcontextprotocol.io/specification/2025-06-18/server/tools — Tools
[3] https://arxiv.org/abs/2406.12045 — $τ$-bench: A Benchmark for Tool-Agent-User Interaction in Real-World Domains
[5] https://arxiv.org/abs/2306.05685 — Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena
[6] https://arxiv.org/abs/1103.4601 — Doubly Robust Policy Evaluation and Learning
[7] https://code.claude.com/docs/en/model-config — Model configuration
[9] https://arxiv.org/abs/2310.11324 — Quantifying Language Models' Sensitivity to Spurious Features in Prompt Design or: How I learned to start worrying about prompt formatting
