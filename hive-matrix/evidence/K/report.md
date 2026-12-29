# Matrix K · When can local inference replace a cloud call?

**29 December 2026 · Hive · Research and evaluation design only**  
Owner-selected `moa:hive`; acting lead `openai-codex:gpt-6.3-astra-900k`, seven advisory responses. These identify the study session, not the models tested. K01–K03 are follow-ups, not scores in the original bank. No new inference trials, private inputs, account checks, purchases or routing changes.

**Decision: keep the current routes.** The best first candidate for local-only work is a bounded repair with a complete regression check. For long documents, test local extraction with citations as assistance, not as an automatic replacement for the reader. A local-first policy is only as useful as its ability to notice bad work while there is still time to correct it. None of the reviewed evidence establishes an on-time substitution rate or net savings for the target routes.[15][16]

## Observations

### K01 · What can be compared?

The frozen Matrix 03 snapshot has **389 historical records**, not 389 independent jobs. None has an accepted route ID or assigned test ID.[15] K is outside the original 45 protocols. No reviewed record establishes the current local build, quantization, per-request context and eligible remote comparator together.[15][16] The record-level comparisons below also lack a common case, client, grader and permission trail across local and cloud.[15][16]

| Evidence | What the comparison supports | What it cannot establish |
|---|---|---|
| 16 Dec cloud packet vs 28 Dec local snapshot | `packet:29`, `gpt-6.3-astra`, Hermes one-shot, high as recorded: **6/6 checks on one packet**. `role:10`, Inkling low UD-Q4_K_XL on a 3090: **10/10 assignments** over repeated fixtures.[15][16] | Both say “evidence,” but the denominators, inputs and grader records do not match. Neither parity nor a speed ratio follows. |
| Local two-module repairs, 23 Dec | Six projects at two seeds recur across configurations. The same acceptance rules let us compare which checks catch failures.[15][16] | No paired cloud arm; changes in engine, concurrency and controller are not isolated hosting effects.[17] |
| Aider, 21 Nov 2024 | Original 133-exercise Python benchmark, diff edits, Qwen2.5-Coder-32B-Instruct: **71.4%** completed on local Ollama fp16 at 8k+ context, **72.2%** on DeepInfra BF16, **51.9%** on local fp16 at 2k.[1][10] | The small local/hosted gap does not prove equivalence. The large same-local gap makes input truncation worth checking. These are historical configurations, not current defaults or paired per-case verdicts. |

**Privacy is a gate.** The Minions authors explicitly put privacy outside their study.[3] A local summary, excerpt, error log or tool result is not automatically safe to send. If a destination is forbidden, exclude it before scoring. A sanitized input changes the task unless the same sanitized version is compared on both paths.

### K02 · Quality, usable context and time

**Functional success can hide a bad handoff.** In `hard:2` (q3-llama, draft 3, lazy off, two workers), 12/12 repairs met full acceptance. In `hard:3` (q3-basalt, draft 8, lazy on, two workers), 12/12 worked functionally but only 10/12 met full acceptance. The stricter check includes regression, required edits, test execution and budget.[15][16] A functional-only gate would have retained two unacceptable outputs in that cell. This is not an estimate of a future detector’s miss rate.

**Escalation can undo correct work.** In a separate 23 Dec machine-review study, nine ordered local pairings reused builds across 54 handoffs. Review recovered **11/12** rejected handoffs but lost **14/42** accepted ones: 42 − 14 + 11 = **39** final accepts. These were losses of acceptance, not functional regressions. The study did not selectively send failures to a remote model.[15][16]

**A controlled example of why the trigger matters.** MCCom (9 Mar 2026, v2, Tables 3–6) reports these results on the same 1,600 RepoEval Python line completions. Cells show exact match and mean simulated latency. The 121M model ran on a 3080 Ti, Qwen2.5-Coder-7B on an A800, with 2,048 input and 128 generation tokens maximum.[14]

| Context provided | Local only | Local then remote if needed | Remote only |
|---|---:|---:|---:|
| Before and after the cursor | 54.8% · 235 ms | 71.6% · 408 ms | 66.5% · 588 ms |
| Before the cursor only | 34.6% · 247 ms | 56.1% · 483 ms | 51.8% · 569 ms |

The paper used a confidence threshold of 0.8 **and simulated user acceptance with the known correct answer**. Timing included 200 ms per cloud query and was averaged over five repetitions.[14] The cascade could get another chance where a single-call baseline could not. Its advantage is not a promise about unattended work, where the correct answer is unavailable. The context contrast is about which text is visible, not a token cutoff.

**A different role for local inference.** On 500 sampled QASPER questions with ten distractor papers and mean context of 54,281 tokens, Minions (21 Feb 2025, Table 1 and Appendix B) reported accuracy of **53.8%** for Llama-3.1-8B-Instruct alone, **58.2%** for MinionS with GPT-4o and **59.8%** for GPT-4o alone. Modeled remote expense was **$0.019** per collaborative query versus **$0.137** remote-only, at January 2025 rates.[3] The protocol used different temperatures and treated local execution as free.[3] This is collaboration, not failure-only rescue, a current price or evidence of equivalence.

### K03 · What changes the economics?

| Factor | Evidence | What is still unknown |
|---|---|---|
| Model swaps | One archived `hard:2` launch recorded **10.10 s** before the timed batch.[17] Upstream llama.cpp documents least-recently-used unloading under a loaded-model limit.[13] | Current residency, eviction, cold reload, cache rebuilding and restoring the displaced workload. One startup is not a round trip. |
| Queue | Warm q3-llama draft 3, lazy off: median worker time **23.11 s** at one worker vs **30.06 s** at two, 12 attempts each, different controller revisions.[17] Upstream exposes a deferred-request count.[13] | Neither worker time nor queue depth measures wait from arrival. No comparable remote queue, throttling or end-to-end tail. |
| Energy | The archived 3090 runs each accepted 142/144. Inkling low UD-Q4_K_XL used 309.41 GPU Wh (**2.179/accept**); Qwen4 Q5 Basalt d8 used 377.00 (**2.655/accept**).[15][16] Google’s Aug 2025 estimate for a median May Gemini Apps text prompt rose from **0.10 Wh** for active accelerators to **0.24 Wh** with broader serving costs.[7] | GPU Wh per accepted assignment and provider Wh per text prompt cannot be divided to rank routes. Matched idle, wall energy, remote job energy and tariff are unknown. |
| Human review | METR’s 10 July 2025 randomized study of 16 experienced developers and 246 issues reported **19% longer completion time** with AI allowed, principally Cursor Pro with Claude 3.5/3.7 Sonnet.[5] | Total time is not review time. Neither the comparison nor the effect size is local versus remote. |
| Residual quota | OpenAI’s Codex page distinguishes estimates from actual limits and describes local messages and cloud chats sharing an allowance, with possible weekly limits.[11] | A local client is not self-hosted inference. No plan, balance, reset, retry debit or demand is inferred here. |

## Recommendations and smallest missing controls · not executed

### K01 · Admit a pair before scoring it

Start with one approved synthetic repair and its clean control. Preserve case IDs, repository state, supplied files, prompts, client build, tool schemas and permissions, retry and effort budgets, deadline, privacy class and independent grader. Record actual provider, served revision, runtime, quantization, template, sampling and effective effort per hop. Match delivered content, not raw token counts. Count missing identity or unexplained fallback separately. Different models can answer a **substitution** question. To isolate **hosting**, also hold the model and numerical setup fixed. This small check proves the comparison is feasible, not that the routes are interchangeable.

### K02 · Choose by the failure that can be caught

| Policy | When to consider it | Stop condition |
|---|---|---|
| Local only | A bounded transformation or repair fits, has a trustworthy independent check and clears the agreed quality and deadline floors. | If cloud use is prohibited and local is inadequate, defer or seek authorized human review. Privacy does not make weak output correct. |
| Local first, one remote rescue | Failure is observable before the final grade, the handoff is cleared, and enough time and quota remain for correction. Preserve the original and let review return “no change.” | Skip the local attempt when its budget would consume the rescue reserve. Never replay a side-effecting tool without a safe state check. |
| Cloud first | For eligible work, compare direct cloud when defects are hard to detect, context is lost locally, or the sequential path is too slow. | Require the cloud path itself to meet the same floor, permissions and deadline; otherwise defer. |

**Minimum comparison.** On the same cleared cases, compare all three policies in clean states. Include a known-good draft, a plausible wrong draft that passes a shallow check and a detectable failure. Freeze the trigger before grading; compare a same-budget local retry before attributing improvement to cloud. Repeat at short and near-limit input lengths with a necessary fact at the edge and middle. Check the delivered prompt after templates, tool returns, compaction, reasoning and reply reserve. Record prefill time, per-slot capacity and peak memory including the KV cache. A lost fact and a wrong answer despite seeing it are separate failures.

**Score one final verdict per eligible assignment.** For N common cases, let L be on-time accepts without escalation, R the cases escalated and S the on-time accepts among R. Report L/N, R/N, S/R and (L+S)/N, with S/R undefined if R is empty. Separate true repairs of previously wrong drafts from successful but unnecessary calls. Count wrong outputs retained / outputs retained, good drafts spoiled / good drafts escalated, late completions, unresolved cases and all attempts. Compare against direct cloud and local-only on those same cases; report both directions of disagreement. Set tolerable quality loss, critical-error vetoes and deadline targets before expanding the sample. Use paired uncertainty by project, not independent votes from repeated seeds.

**Deadline rule.** At the trigger, remaining slack must cover transfer, remote queue and retries, inference, tools, validation and required review **on cases that actually escalate**. Set the latest trigger to the deadline minus that conditional reserve. Include local queue, swaps and detection in elapsed time. Use observed whole-path percentiles for a service target or a defensible upper bound for a hard deadline, never a sum of component percentiles. No numerical cutoff is established here.

### K03 · Meter the whole job, including failures

1. Compare resident A with an A → B → A cycle under the same background load. Record both loads, first usable response and displaced-work recovery. Repeat identical solo and overlapping arrivals; timestamp enqueue, service start, first token and final verdict. If provider waiting is opaque, retain combined wait rather than estimating it.
2. Measure gross wall Wh and incremental Wh above a matched idle interval. Allocate shared intervals once. Divide total job-related energy, active human minutes and incremental cash **separately** by on-time accepts, including waste from failures and rescues. Leave per-accept quantities undefined when none qualify. Blind review order and time corrections as well as reading.
3. Compare isolated meter deltas for direct cloud and rescue in the same reset window, only with authorization. Track remaining units less committed use and a reserve for work that cannot move. If prepaid use would expire without displacing work or causing overage, avoiding it does not reduce the bill. If binding, report displaced jobs or actual overage separately from electricity and labor. No cash break-even is established.

## Reading the evidence file

`findings.csv` has 49 rows: K01 8, K02 25, K03 16. Nine are explicit unknowns. `observed_at` is the access date; study dates or snapshots appear in `conditions`. Blank numeric fields are unmeasured or inapplicable. A model label is not an immutable serving revision. `cases` counts the stated suite, questions or projects, not retries. Repeated rows describe different metrics on overlapping work. CSV decisions are questions, not operational permissions.

All eight cited public pages were fetched directly. The relevant tables, methods and caveats were checked, not just search snippets. Matrix 03 records and definitions and Matrix G’s saved rows were read locally. Matrix 03 passed its file manifest; record positions are zero-based, G CSV rows count the header as row 1. Citation numbers retain gaps for unused retrievals. No panel suggestion was treated as a measurement.

## Sources

[1] https://aider.chat/2024/11/21/quantization.html — Aider · Details matter with open source models
[3] https://arxiv.org/html/2502.15964v1 — Minions · Table 1, §3–6 and Appendix B (v1)
[5] https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study — METR · Early-2025 AI and experienced open-source developers
[7] https://cloud.google.com/blog/products/infrastructure/measuring-the-environmental-impact-of-ai-inference — Google Cloud · Measuring the environmental impact of AI inference
[10] https://aider.chat/docs/leaderboards/edit.html — Aider · original Python code editing benchmark
[11] https://learn.chatgpt.com/docs/pricing — OpenAI · Codex pricing and limits (living page)
[13] https://raw.githubusercontent.com/ggml-org/llama.cpp/fb64e154a6a6a0615c3520a5c24559a80794fd2d/tools/server/README.md — llama.cpp · server README at fb64e154
[14] https://arxiv.org/html/2603.05974v2 — MCCom · Tables 3–5 and §4–5 (v2)
[15] hive-matrix/03-evidence/evidence.json — Matrix 03 · frozen records
[16] hive-matrix/03-evidence/README.md — Matrix 03 · definitions and exclusions
[17] hive-matrix/evidence/G/findings.csv — Matrix G · archived repair timing, CSV rows 51, 69, 93
