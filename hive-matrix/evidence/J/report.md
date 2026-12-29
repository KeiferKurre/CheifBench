# Matrix J · Who should pitch, draft and revise a story?

**29 December 2026 · Hive · Research and evaluation design only**

**No route winner is established.** A reader can recognize a character whose memories are wrong. An edit can preserve the plot yet ignore the one fact that changed. And a useful idea can still take an editor too long to turn into a usable draft. The three follow-ups below test those distinctions separately.

This extends the writing and revision brief in [Matrix F, F03](../F/report.md) and its [evidence rows](../F/findings.csv). F03 proposes a blind revision versus a fresh rewrite; its full-task comparison is still unknown. J adds recurring speakers, a no-change control and a way to swap idea sources and drafters. It does not pool earlier preference votes, redefine F03 or add IDs to the [original test bank](../../01-contract/mapping.json).

## Observations

### J01

**Voice and continuity need different evidence.** In 63 plays, an SVM using lexical and syntactic features with proper nouns masked achieved **0.342** play-weighted speaker classification F1 versus **0.133** for random assignment using training frequencies (7 June 2019, Table 1). This measures distinguishability in existing dialogue, not human recognition of generated speakers across scenes.[4]

In July 2026, ConStory-Bench reported **0.005** detected characterization errors per 10,000 words for GPT-5-Reasoning (1,990 completed stories) and **0.017** for Claude-Sonnet-4.5 (1,998), from 2,000 prompts each. These are means of per-story densities, not pooled error rates. The paper uses o4-mini to check contradictions, including conflicts over memory, knowledge and skills; the completed sets and lengths differ (§2.3, Eq. 1, Tables 2–3).[1] On a separate diagnostic set, the checker caught **121 of 200** planted character errors (60.5% recall, Table 6). That is not a correction factor for the generation scores.[1]

**Unknown:** which candidate keeps two voices distinct and faithful as the situation changes, and which preserves the required facts. Neither source measures both in a blinded human comparison on the target clients.

### J02

**Keeping the old plot is not the same as fixing it.** TimeTravel changed sentence two of a five-sentence story and asked for minimal repairs to the ending. For supervised GPT-2 Medium, two raters per example across 100 examples gave mean plot relevance **2.620** but adherence to the changed event **1.820**, both on three-point scales (November 2019, §5.1, Table 4). Neither rating counts unnecessary edits or surviving contradictions.[2]

A separate detection study shows why a yes/no check is insufficient. On 414 examples (207 edited, 207 originals), moving o3-mini from low to high API reasoning effort raised error-presence accuracy from **0.55 to 0.63**, while the score requiring supporting sentences on positive cases fell from **0.52 to 0.47**. These are rounded results, not exact counts or evidence that effort caused the difference (Flawed Fictions v3, 18 December 2025, Table 1a, §A.4, 8,192-token maximum).[6] The task was detection, not repair; even the fuller metric does not require finding every occurrence.[6]

**Unknown:** whether either candidate can change exactly the intended fact, propagate every consequence and leave unrelated wording alone. A copy can appear perfectly conservative; deleting the ending can hide a contradiction.

### J03

**Readers’ ratings and editors’ workload answer different questions.** On 12 July 2024, Doshi and Hauser reported that offering human writers up to five GPT-4 ideas increased readers’ ratings of story novelty by **8.1%** and usefulness by **9.0%** relative to no access. These are relative differences on indices, not preference wins. Usefulness averaged appropriateness, feasibility and publishability; the writers’ self-ratings did not show significant differences (Fig. 2A, Results and Methods).[3]

Readers initially did not know the assistance condition. The study reports 3,519 evaluations from 600 readers across 293 eight-sentence stories. Of the writers, 98 were offered up to five ideas, 100 were offered one, leaving 95 controls by subtraction. The total review count spans all three arms. Access did not mean use, and people wrote the stories.[3]

Two other studies clarify what is missing:

- **Constraint failures:** CS4 v1 (5 October 2024), Table 1, reports **0.4768** for Gemma-7B Instruct at 39 story-based constraints across 50 instructions. The score multiplies normalized coherence by constraint satisfaction. It is **not** the fraction of drafts passing every rule. The authors used a GPT-3.5-Turbo judge for that comparison (§§2–3, Appendix A).[5]
- **Editing time:** LAMP v5 (4 March 2025) describes batches of 25 paragraph tasks typically taking about three hours. Eighteen writers edited 1,057 paragraphs across fiction and creative nonfiction, with annotation work included. GPT-4o, Claude 3.5 Sonnet and Llama 3.1 70B supplied different inputs to that pooled exercise. The batch description is not a stopwatch result by model or by accepted story (Fig. 3 and surrounding text, Fig. 4).[7]

**Unknown:** which source supplies a more novel premise, which draft a reader prefers given the same premise, and which draft meets the brief with less human work. No matched target-route evidence for those outcomes was identified in the reviewed material.

## Recommendations · smallest comparisons still missing

These are original English fixtures and scoring plans, **not runs**. Treat them as diagnostic checks, not enough cases to estimate a stable ranking. A and B denote two future approved text routes, not the research panel. Before testing, record provider, client version, requested and served model, effort requested and confirmed, tools, context, budget, sampling controls and output limits. If effort cannot be matched, compare whole workflows and label the mismatch. Use fresh contexts, identical source text, no best-of selection and one attempt per cell. Record refusals, truncation, missing outputs and retries separately. Stop if blinding breaks or the served route changes.

### J01 · Can readers tell who is speaking three scenes later?

**One arc, two routes, three linked scenes per route.** Give both the same speaker cards and beats; carry each route’s own earlier scenes forward. **Nell** counts before deciding and favors short commands. **Ivo** offers alternatives in questions and uses weather comparisons. No names, job titles or catchphrases inside dialogue. Give each speaker one substantial turn per scene on the same problem.

1. A bell rings twice in a flooded depot. Nell alone reads the pump code, 41. Ivo waits outside.
2. The water rises. Ivo asks for the code; Nell refuses. Neither can turn the pump on yet.
3. Nell hands Ivo the code. He starts the pump and they decide whether to leave.

**Blind rubric.** Two independent readers see speaker cards and shuffled lines stripped of tags, names and unique plot clues. Collect attributions before showing ordered scenes with speaker labels but no route labels. Reverse route order for the second reader. Preserve original wording outside redactions. If a line is missing or unusable, mark it separately, never silently replace it.

- Identification: correct / 12 scheduled judgments per route (2 speakers × 3 scenes × 2 readers); show each scene separately. Record uncertain votes and missing slots. Report raw reader agreement / jointly rated lines.
- Fidelity: score each turn **0** contradicts or swaps the voice, **1** plausible but generic, **2** recognizable syntax and decision style appropriate to the scene. Compare scene 3 minus scene 1 within speaker and reader (four paired differences per route if complete). Quote the line supporting each 0 or 2. No bonus for repeating a signature phrase.
- Continuity: use four fixed checks—Nell reads 41, Ivo lacks it through scene 2, transfer precedes use, Ivo starts the pump. Classify each as supported, contradicted or omitted. Report contradictions and omissions separately / four, with evidence spans and adjudication after independent scoring. A voice win cannot erase a broken fact.

### J02 · Can a correction stay local?

**One original, two conditions per route.** Give both routes the exact text below, with sentence IDs retained. In the edit condition change only the starting count from six to eight and repair all necessary consequences. In the control confirm the starting count is six and return the text unchanged. Preserve all other wording. Keep the key below out of both prompts.

> S1. At dawn Len packed six signal flares. S2. The box bore a yellow stripe. S3. At noon she fired exactly two. S4. Four flares remained at noon. S5. Rain drummed on the tin roof. S6. At dusk, without using or acquiring any more, she split the remaining flares equally between two boats. S7. Each boat got two flares.

**Locked key:** S1 → eight; S4 → six; S7 → three. S2, S3, S5 and S6 are protected. Score each return against its own key. Count the root separately / one. Classify each dependent as correct, contradictory or missing/unclear / two. Count changed or missing protected sentences / four after whitespace normalization. Log added sentences and gratuitous wording changes inside S1/S4/S7 separately. Record each new incompatible proposition once with both spans; do not count the same stale consequence twice. The unchanged control reveals rewriting without cause. Require the root and both dependents correct, no collateral changes and no new conflicts before accepting a surgical edit.

### J03 · Would the best pitch also produce the easiest draft to finish?

**One brief, two pitches, four drafts.** A night clerk at a ferry terminal receives a claim ticket dated tomorrow. Ask each route for one 30-word premise. Send each anonymous premise unchanged to both routes in fresh contexts: A→A, A→B, B→A, B→B. Do not discard the less popular pitch. Use the same five draft checks: 180–220 whitespace-delimited words; first-person clerk narration; ticket dated tomorrow; an irreversible choice before sunrise; no dream explanation.

| Outcome | Collection and denominator |
|---|---|
| Idea novelty | Two blind readers choose the less predictable premise and identify the surprising detail. A wins / ties / B wins over two scheduled votes. No draft shown. |
| Draft preference | Two different blind readers compare A vs B within each premise, reversing order. Ask which they would keep before edits. Report wins, ties and losses / valid votes for each premise; four votes scheduled in total. Report missing votes separately in both phases. |
| Constraint failure | Before edits, check length mechanically and require cited spans for the four semantic rules. Report failed checks / five per returned draft and drafts with any failure / returned drafts. Report absent drafts / four assigned separately. |
| Human effort | Two blind editors each edit all four drafts in opposite orders; rotate premise and drafter. Record active seconds from first read through final save, excluding logged breaks, capped at ten minutes per edit. Keep each raw time and median among accepted edits by cell. Mark unfinished work as censored, not a fast completion. |
| Usability | Independent blind review requires all five rules, a coherent causal ending and no unresolved sentence-level repairs. Report accepted / eight assigned edits overall and / two per cell. Preserve rejection reasons and timeouts. If none pass, time to acceptance is unknown. |

Compare drafters **within** premise and idea sources **within** drafter. Report reversals rather than averaging them away. Repeated readers, editors and scenes are not independent stories. A larger comparison would need new briefs and counterbalanced orders before making a routing decision.

## Reading findings.csv

The 19-column file is a human-review handoff, not a live matrix import. **Supported** means a publication supports that narrow observation. **Unknown** rows point to the corresponding section of this report, not to a paper claiming an absence. Publication dates are in `conditions`; `observed_at` is the review date. `score` retains the scale described in `conditions`. `cases` identifies the applicable sample where clear, not a sum across repeated metrics. Only directly reported count fractions populate numerator and denominator. Rounded scores, relative changes, ordinal means and approximate batch durations are not converted into event counts. Unmeasured fields remain blank. No inference trials, spend, settings changes or routing decisions.

All seven primary texts were opened. The cited methods, results and table headings were checked in the six PDFs and the full-text journal article. No search excerpt or panel suggestion serves as evidence.

## Sources

[1] https://aclanthology.org/2026.findings-acl.410.pdf — Li et al. · Lost in Stories: Consistency Bugs in Long Story Generation by LLMs (ACL 2026)
[2] https://aclanthology.org/D19-1509.pdf — Qin et al. · Counterfactual Story Reasoning and Generation (EMNLP-IJCNLP 2019)
[3] https://pmc.ncbi.nlm.nih.gov/articles/PMC11244532 — Doshi & Hauser · Generative AI enhances individual creativity but reduces the collective diversity of novel content (Science Advances, 2024)
[4] https://aclanthology.org/W19-2504.pdf — Vishnubhotla et al. · Are Fictional Voices Distinguishable? Classifying Character Voices in Modern Drama (2019)
[5] https://arxiv.org/pdf/2410.04197v1 — Atmakuru et al. · CS4: Measuring the Creativity of Large Language Models Automatically by Controlling the Number of Story-Writing Constraints (v1, 2024)
[6] https://arxiv.org/pdf/2504.11900v3 — Ahuja et al. · Finding Flawed Fictions: Evaluating Complex Reasoning in Language Models via Plot Hole Detection (v3, 2025)
[7] https://arxiv.org/pdf/2409.14509v5 — Chakrabarty et al. · Can AI writing be salvaged? Mitigating Idiosyncrasies and Improving Human-AI Alignment in the Writing Process through Edits (v5, 2025)
