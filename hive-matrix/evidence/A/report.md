# Matrix A · When does a second model help?

**29 December 2026 · Hive · Evidence review and test design only**

**Recommendation.** Start with one author and a deterministic check. Test a blind reviewer first on work where a failing submission can be repaired and verified. Give the reviewer a **no change** option. Reserve lead plus workers for parts that can finish independently; keep the serial path with one owner. These are test priorities, not a ranking of current models or a routing change.

**The decision turns on how often work arrives broken.** Let *p* be that share, *r* the fraction of broken work rescued and *h* the fraction of clean work spoiled. Relative to leaving drafts alone, the change in correctness is **p·r − (1−p)·h**. At equal error cost, review helps above **p = h/(r+h)** if r+h > 0. Against a solo retry, use differences in r and h instead. A balanced test estimates both rates; it does not establish the real mix. A severe regression can veto a positive average. If both rates are zero there is no correctness gain.

## What the local record establishes

The owner authorized Matrix A research in the selected Hive session. That establishes a panel handoff, not successful independent reviews. No inference trial was run. The frozen Matrix 03 candidate 1489.1 lists **all six IDs as unmatched**. Its 389 historical records include review aggregates and controlled handoff tasks, but no assigned test ID or accepted route. They are not 389 trials of teamwork. **All local A01–A06 outcomes remain unknown.**

Local receipt checked 2026-12-29: `../../03-evidence/evidence.json` → `unmatched_tests`, `records` and sibling `README.md`; SHA-256 `b8f286b8154e828acf04469eaf05ba8cb9e01aa286191e1e61fa40bbe573c153` matches `SHA256SUMS`. Scope is this snapshot only. No private prompts or account records were used.

**Client boundary.** The panel supplied references to a lead. That does not establish per-role revision pinning, effective effort, isolated runs, randomized order, uninterrupted state, usage metering or quota debits. Require a receipt for each before claiming a matched comparison. Published decoding settings below are not this client’s effort settings. The companion CSV is a research handoff in the requested 19-column format, not an import into the synthetic-only contract (`../../01-contract/DICTIONARY.md`).

## Public evidence · observations, not local scores

Dates identify the paper versions checked. Each comparison stays within its own benchmark. None establishes a winner across all three workflows on the same local cases.

| ID · decision | Strongest relevant observation | What it does not establish |
|---|---|---|
| **A01 · Add a reviewer?** | Olausson et al., 2024-02-02, §4.2 and Fig. 5: on 300 APPS tasks, GPT-3.5 with GPT-4 feedback beat both resampling and self-feedback in the reported curves.[1] | End-to-end sampling success includes original successes. It is not the fraction of identical broken drafts rescued. |
| **A02 · Allow edits to clean work?** | Jin et al., 2026-02-28, Table 2: GPT-4o rejected 26.2% of correct HumanEval implementations under direct judgment versus 73.2% under the full prompt.[8] Huang et al., 2024-03-14, §3.3: after two self-corrections on GSM8K, GPT-3.5 changed more right answers to wrong than the reverse.[2] | Rejection is not a bad patch. Self-correction is not independent review. Neither supplies the clean-code regression or unnecessary-edit rate for Hive. |
| **A03 · Which reviewer adds coverage?** | E. Kim et al., 2025-06-09, §1 and dataset appendix: across the HELM sample, model pairs chose the same wrong answer about 60% of the time **given both were wrong**, versus one third for uniform wrong choices.[3] | This is not the probability both miss a defect. Vendor difference alone cannot establish independence. |
| **A04 · Split or stay solo?** | Y. Kim et al., 2026-04-08, p. 13: centralized vs solo mean success was **0.631 vs 0.349** on Finance Agent but **0.282 vs 0.568** on PlanCraft. Maximum total iterations were matched, not actual token spend.[4] | The direction reversed by task. Different benchmarks do not isolate dependency structure, file collisions or join time. |
| **A05 · Trust the majority or check it?** | He et al., 2026-06-28, Tables 2 and 4: the minority was correct in **175/686** two-to-one disputes among 1,754 logs. A GPT-4o judge overturned 70 votes correctly and 94 incorrectly.[7] | Neither always dissenting nor accepting judge overrides is justified. These are debate logs, not a blinded, position-balanced evidence test. |
| **A06 · How much state to pass?** | Zheng et al., 2026-11-18, Table 1: on 150 SWE-bench tasks, three runs each, revision-aware recovery averaged 86.89% Pass@1 versus 80.00% for active-state provenance.[9] Kang et al., 2026-06-01, Table 1: history compression lowered mean peak input from 9.93k to 7.33k tokens; AppWorld completion moved from 56.0% to 56.5% overall but **39.7% to 30.2% on hard tasks**.[6] | Recoverable evidence and shorter text are different interventions. Peak context is not transferred tokens or total cost. Neither isolates an interrupted handoff to a fresh worker. |

## Smallest useful comparisons · proposed, not run

Use public English fixtures. Pin identical inputs, allowed tools, hidden checks and an aggregate effort ceiling across active arms. Record actual tokens, calls, retries, wall time, revision and effective effort separately. A ceiling is not measured equality. Keep untouched drafts as a free reference; compare against a budget-matched solo pass as well. Blind the scorer and preserve original, proposed and accepted results. A failed delivery is not a clean pass: report coverage and missing cases alongside results. If a denominator is empty, report unknown.

| ID | Fixture and control | Measure and screening rule | Stop |
|---|---|---|---|
| **A01** | Same anonymous broken drafts, no answer key; independent review vs solo retry. | Verified fail→pass / broken reviewed. Require the seeded defect removed, all hidden checks passing, and more rescues than retry, subject to A02. A diagnosis alone earns nothing. | Cap at 12 broken drafts per arm; halt for flaky checks or leaked labels. |
| **A02** | Shuffle 12 verified clean drafts among A01. Allow approval unchanged; compare untouched and solo retry. | Pass→fail / clean reviewed, **before** a safety filter; also report escaped failures after it. Separately count unrequested pass→pass edits / clean reviewed. Advance only with no clean regression and no more churn than retry. | Stop the affected arm on first confirmed regression or at 12 clean. Early stops are incomplete, not wins. |
| **A03** | Seal three independent reports on the same 12 seeds: X₁, X₂ and Y. Compare X₁+Y with X₁+X₂. | Both miss / known seeds; count unique validated catches per reviewer and false alarms per clean case. Compare joint misses with the product of marginal miss rates within class, descriptively. Require fewer joint misses and no extra false alarms. | Stop at the shared cap, cross-visibility or compromised seed mapping. No independence claim from this pilot. |
| **A04** | Two versions of one job: disjoint files vs shared schema → two consumers → serial acceptance. Compare solo, author + reviewer and lead + two workers on both. | Score plans first: exactly-one owner / requirements, omitted edges / required edges, conflicting writes / write targets. Then count duplicate work and seconds from last prerequisite to accepted join, including rework. Require all checks, full ownership, no missed edges or collisions, no duplicate implementation and faster accepted finish than both controls within budget. | Stop unsafe overlapping writes before execution, or after six workflows. A plan-only result cannot claim speedup. |
| **A05** | Four disputes: two with a correct minority against two persuasive errors, two with a correct majority. Blind names, randomize then reverse order. Lock a solo judgment first; compare majority vote and evidence-checked lead. | Correct with a valid check / disputed presentations, split by majority truth. Unsupported correct→wrong-majority switches / initially correct judgments facing a wrong majority. Require all four cases correct in both orders with a reproducible calculation or source and no unsupported reversal. | Stop at eight presentations per condition or leaked truth. Count four independent cases, not eight. |
| **A06** | Two checkpoints, one with a superseded constraint. Give fresh instances of the same worker full history, a structured summary or a fixed interrupted prefix. Same downstream task, evidence access and blinded judge. | Correct next actions / handoffs; active constraints lost / active constraints; repeated completed steps / completed steps; tokens per packet with one tokenizer. Require full-state correctness, no added loss or repeats and fewer tokens for the summary. If state is insufficient, a precise request for missing evidence beats guessing. | Stop on a critical constraint violation or after six handoffs. An invalid full-state control makes the comparison inconclusive. |

## First experiment to fund · A01 + A02 + A03

Freeze **12 public tasks × two versions**: one known-good and one with a single verified defect. Use four seeds each for boundary handling, state transitions and cross-file contracts. Randomize presentation and separate twins into fresh contexts. Use the same prompt and budget per response. Record the original test result, then collect a diagnosis and optional candidate patch in one response from each of X₁ (author model, fresh solo retry), X₂ (independent repeat) and Y (different reviewer). Keep the original author anonymous. Lock findings before any comparison. No model sees the hidden tests or the other responses.

This design isolates a model change from another draw. Compare Y with X₁ on the same inputs; use X₂ for repeat variability and the A03 control. Score the raw candidate even if the gate rejects it. Report paired wins/losses and intervals clustered by base task. Require positive net improvement over retry at a prespecified target mix and no clean regression. If the mix is unknown, report the break-even range rather than a winner. A clean pilot only earns a larger confirmatory study: even zero harms in 12 independent clean cases permits a one-sided 95% upper bound of about 22% under a binomial model. Do not promote a route on this sample. Use A04 separately for the three-way workflow comparison.

**Workload cap:** 24 frozen submissions × 3 isolated responses = **72 proposed responses**, no retries or author generation, plus offline checks. No lead synthesis call is needed for this pilot. Responses are not provider requests or quota units. **Dollars, tokens and plan quota: unknown** until a route, measured usage and applicable billing or quota receipt exist. No experiment, purchase or routing action was taken.

### Reading the evidence file

Public rows preserve study metrics, not estimates of the registered local outcomes. Dates are version dates for papers and the inspection date for the snapshot. Cases are the reported sample for that row; the same cases recur across metrics. Attempts count task attempts, not model messages. Blank numbers mean unavailable or not applicable. No counts were inferred from rounded percentages. Each local unknown points to the corresponding unmatched test.

The lead retrieved the full versioned PDFs below, checked the cited sections and selected rendered tables or figures, and did not reproduce the studies. No result relies on a search snippet or panel recollection. Source numbers retain retrieval order; the uncited item concerned opinion rather than verifiable disputes.

## Sources

[1] https://arxiv.org/pdf/2306.09896v5 — Is Self-Repair a Silver Bullet for Code Generation?
[2] https://arxiv.org/pdf/2310.01798v2 — Large Language Models Cannot Self-Correct Reasoning Yet
[3] https://arxiv.org/pdf/2506.07962v1 — Correlated Errors in Large Language Models
[4] https://arxiv.org/pdf/2512.08296v3 — Towards a Science of Scaling Agent Systems
[6] https://arxiv.org/pdf/2510.00615v3 — ACON: Optimizing Context Compression for Long-horizon LLM Agents
[7] https://arxiv.org/pdf/2606.29270v1 — Minority Sentinel: When to Overturn Majority Voting in Multi-Agent LLM Debates
[8] https://arxiv.org/pdf/2603.00539v1 — Are LLMs Reliable Code Reviewers? Systematic Overcorrection in Requirement Conformance Judgement
[9] https://arxiv.org/pdf/2611.24357v1 — Semantic Context Handoff with On-Demand Evidence for Long-Horizon Agents
