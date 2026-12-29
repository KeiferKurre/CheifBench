# Matrix M · When a specialist earns its place

**29 December 2026 · English · M01–M03 only · Public evidence and evaluation design**

**Decision:** Keep a simple baseline for each job. A specialist is worth adding if it improves the result the user actually gets, or delivers the same quality at lower cost or higher verified throughput. The most important comparison is on the incoming data, before anything has been filtered out. The reviewed evidence does not justify a blanket routing change.

Three results explain why: a classifier’s lead reversed between topic and irony detection; a QA model’s lead reversed after speech recognition; and a gate tuned for high overall accuracy still accepted many incorrect answers outside its training domain.[2][4][8]

## Observations · M01 — What won on the same task?

These are historical results, not scores for current endpoints. Compare within a row, not across tasks. Higher is better in this table.

| Task and scoring population | Published comparison | What limits the conclusion |
|---|---|---|
| Entity extraction · zero-shot exact span **and** type F1, 0–100 | GLiNER-L (0.3B) vs `gpt-3.5-turbo-0301`: **57.2 vs 5.3** on MIT Movie; **62.6 vs 67.0** on CrossNER Science.[1][10] | GLiNER Table 1 imports the GPT results, checked against UniversalNER Table 3. Not independent replications. F1 uses 2TP/(2TP+FP+FN); the papers do not give the underlying counts for these cells.[1][10] |
| Classification · macro-F1, 0–1 | On BBC news (445 test articles, five classes), RoBERTa-large **0.989** vs GPT-3.5-Turbo **0.913**. On SemEval irony (784 test posts, two classes), **0.508 vs 0.727**.[2] | Tables 1 and 4: the 354M encoder had four epochs of supervision (1,602 and 2,862 training items respectively); GPT had a zero-shot class prompt. This compares two workflows, not parameter count alone.[2] |
| First-stage search · mean Recall@100 | BEIR v4: Anserini BM25 vs TAS-B, a DistilBERT dual encoder. FiQA-2018 (648 queries): **0.539 vs 0.593**. SciFact (300): **0.908 vs 0.891**.[6] | Tables 1, 6 and 9: fraction of judged relevant documents found per query, averaged over queries. This is candidate availability, not answer accuracy or evidence for a generalist query rewrite.[6] |
| Reranking · mean nDCG@10, 0–100 | TREC DL19 (43 queries): unchanged BM25 **50.58**, supervised monoT5 (220M) **71.48**, GPT-3.5-Turbo **65.80**, GPT-4 **75.59**.[3] | Table 1: same BM25 top 100; prompted permutations use 20-passage windows with stride 10. The paper’s separate BEIR GPT-4 result instead uses GPT-3.5’s top 30. It is not the same comparison.[3] |

The 220M reranker is a useful middle option: it beat one prompted generalist but not the other on the same shortlist.[3] No timing or price advantage follows from those ranking scores.

## Observations · M02 — The clean winner can lose after intake

**Speech.** NoiseQA used 1,190 English XQuAD questions with supplied context. With the original text, BERT narrowly led RoBERTa on answer exact match, **72.77% vs 72.35%**. With human speech transcribed by Google ASR, the order reversed: **52.94% vs 60.08%**. Both readers had SQuAD fine-tuning. This is a numerical reversal, not a claim that the small clean difference was statistically significant.[4]

**Search.** For 6,980 MS MARCO development queries, standard dense retrieval’s Recall@1000 fell from **0.940 to 0.712** under injected typos. Standard reranking MRR@10 fell from **0.379 to 0.250**. The typo-aware reranking condition scored **0.374 and 0.289**, respectively. The noisy results average five perturbation types over the same base queries; these are not five independent populations.[9]

A reranker cannot put a missing document first. These results do not isolate how much loss occurred at each stage, and neither speech nor injected typos establish real scan-to-record accuracy.[4][9]

## Observations · M03 — What routing evidence actually measures

| Evidence | What was measured | What remains unknown |
|---|---|---|
| Abstain before releasing an answer | At a global 90% exact-match target, BERT-base with max probability answered **21.07%**; a random-forest gate trained on source and known shifted examples answered **29.42%**. These are means over 20 pairings of 4,000 source and 4,000 shifted questions per mixture.[8] | On *answered out-of-domain questions*, accuracy was only **71.20% and 72.30%**, respectively (Table 5). The 90% target did not hold per slice. The study did not resolve abstentions through a fallback.[8] |
| Escalate after an answer | AutoMix §5.2 charged the small answer and its self-check on every item, adding the large model only on escalation. The paper assumed fixed relative costs, including a check as expensive as the small answer.[7] | Self-checking is not independent proof of correctness. The assumed costs are not a bill.[7] |
| Ensemble with escalation vs single model | On SQuAD 1.1, a semantic ensemble of Qwen2.5-7B, mT0-Large and FLAN-T5-Large with conditional Llama 3.1 70B scored **0.843** at 40% of target compute vs **0.827** for the full target alone. At a **different** operating point, 98% of target quality, latency was **163 vs 410 ms**.[5] | Table 1 and Appendix A: zero-shot greedy decoding, warm batch-one timings on L40S, four GPUs for 70B, modeled parallelism. Neither 40% of FLOPs nor a latency ratio is a price or verified jobs/hour. Exact evaluated counts for these cells were not verified.[5] |
| Fixed specialist chain | BEIR estimated **20 ms** for BM25 alone vs **6,100 ms** with a MiniLM-L6 cross-encoder on the top 100, on an eight-core Xeon and a one-million-document DBPedia sample.[6] | Table 3 times the search step, not acceptance or verification. The million counts indexed documents, not timed queries. Do not combine these times with another corpus’s scores.[6] |

**Open decision:** No reviewed comparison reports all three routes on the same submissions at matched coverage, with independent error adjudication, elapsed time through verification and full cost. An architecture winner on those terms is unknown.

## Recommended comparisons · proposed only

### M01 · Change one part at a time

| Job | Non-LLM baseline | Smallest informative comparison and primary measure |
|---|---|---|
| Extraction | Parser or anchored patterns for stable formats; dictionary for closed names | One schema, including missing and ambiguous fields. Compare rules, span encoder and prompted extraction on identical text. Report exact span/type F1 and **all required fields correct / submitted records**. Report parse validity separately. |
| Classification | Majority class, then word/character TF-IDF with logistic regression | One frozen label set and split. Compare the linear model, tuned encoder and constrained generalist. Match access to labels or show separate budget curves. Report mean class F1, worst-class recall and invalid outputs / inputs. |
| Retrieval | BM25, with fixed analyzer, fields and index | One corpus and judgment set. Compare lexical, bi-encoder and generalist rewrite followed by the same BM25. Count the rewrite. Report mean Recall@100, queries with no useful hit, index size and p95 latency. |
| Reranking | Leave the first-stage order untouched | Cache one ordered top 100 per query. Give identical IDs and text limits to a specialist and a listwise generalist. Report mean DCG@10 divided by ideal DCG@10 per query. For first-hit tasks use reciprocal rank, zero if absent by rank ten, averaged over all queries. |

### M02 · Keep three denominators visible

Use one public English form type with gold transcriptions and matched real scans. Hold the schema and labels fixed. Compare rules, a specialist and a pinned generalist on gold text and the same OCR output. Add **normalization → same specialist** to isolate cleaning. For search, compare locked clean candidates with candidates retrieved again from noisy queries.

1. **Gold-input quality:** correct results from gold text / all paired IDs. This bypasses intake.
2. **Conditional quality:** correct results among inputs passing a frozen intake check / inputs passing that check. Report the check’s pass rate too. Passing is not proof that text is clean.
3. **End-to-end yield:** verified correct final records / all raw submissions. Unreadable inputs, dropped items, timeouts, invalid records and unresolved abstentions stay in the denominator. Count a recovered case once.

Report the paired change (raw yield minus gold quality), losses and recoveries by noise type and severity. Distinguish a confidently wrong release from a safe refusal even when neither earns a success. Do not multiply marginal stage accuracies.

### M03 · One labeled queue, three routes

Use the same public records from M02, including a held-out template family. Keep the output contract, deadline, concurrency, retry cap and external gold scorer identical. Record immutable model and tool versions, prompt hash, decoding, reasoning effort, context limits and stage timings. Set thresholds using a separate calibration split; lock them before testing.

- **Single:** send every case to one generalist; retain invalid outputs and failures.
- **Fixed chain:** normalize → specialist extraction → deterministic validation for every case. Log rejects, not just completed cases.
- **Abstain and escalate:** use the same chain and accept only when the gate passes. Send uncertain cases to the same generalist as the single route. Record failed handoffs and final rejects. This is not routing before generation.

Audit every initial proposal, including those escalated, and every final release against independent labels. A well-formed record can still contain the wrong value. Do not count a corrected fallback as a correct first pass.

| Measure | Definition |
|---|---|
| Coverage and escalation | First-pass accepts / submissions; escalations / submissions; final releases / submissions. Report each separately since failures can prevent escalation. |
| False acceptance | Wrong first-pass accepts / all first-pass accepts (**accepted risk**); wrong first-pass accepts / all incorrect first proposals (**gate leakage**). Also show wrong final releases / all releases and / all submissions, overall and by shifted slice. |
| Verified throughput | Distinct independently verified correct releases / elapsed wall-clock hours from first intake to last disposition, including queueing, retries, fallback and verification. Also report p95 end-to-end latency. |
| Cost | All stage, retry, escalation, tooling and verification costs / verified correct releases. Also show cost per 1,000 submissions. Keep active review minutes, energy and one-time labeling/integration separate unless an explicit rate and amortization volume are given. |

**Break-even rule (algebra, not a price quote).** Let `B` be mean base-chain and gate cost per submission, `e` the escalated fraction, `F` the additional mean cost per escalated case, and `G` the all-in single-route cost per submission. Count verification once. At equal yield, escalation is cheaper only if `B + e × F < G`. With unequal yields compare `(B + e × F) / yield_escalation` to `G / yield_single`. Use the cost of the hard subset for `F`, not an average easy request. Zero denominators are undefined.

**Selection rule:** first require the same minimum coverage, deadline and maximum accepted risk in each critical slice. Then prefer the lower cost per verified result at the required throughput. Report paired uncertainty by original document or query, not by retry. With too few accepted cases to bound risk, keep the decision open. No risk ceiling, traffic mix or current price is assumed here.

## Reading the evidence file

`findings.csv` is a follow-up table, not a change to the original test bank. Each numeric row is one published condition and metric. `conditions` gives the publication year and locator; `observed_at` is the review date. `client_effort` records documented setup, not an inferred modern reasoning tier. Unspecified revisions and effort stay unresolved. `cases` counts base items, not attempts. `denominator` is the stated averaging population (classes, queries, questions or domain pairings); underlying counts are not inferred from rounded metrics. Blank numeric cells mean unknown or inapplicable, never zero. Unknown rows describe missing comparisons, not failed runs.

All ten primary PDFs below were opened; the cited methods, results and table notes were checked. No search snippet is used as evidence. No private examples, model trials, paid services or routing changes were part of this study.

## Sources

[1] https://aclanthology.org/2024.naacl-long.300.pdf — Zaratiana et al. (NAACL 2024) — GLiNER: Generalist Model for Named Entity Recognition using Bidirectional Transformer
[2] https://aclanthology.org/2024.lrec-main.879.pdf — Edwards & Camacho-Collados (LREC-COLING 2024) — Language Models for Text Classification: Is In-Context Learning Enough?
[3] https://aclanthology.org/2023.emnlp-main.923.pdf — Sun et al. (EMNLP 2023) — Is ChatGPT Good at Search? Investigating Large Language Models as Re-Ranking Agents
[4] https://aclanthology.org/2021.eacl-main.259.pdf — Ravichander et al. (EACL 2021) — NoiseQA: Challenge Set Evaluation for User-Centric Question Answering
[5] https://aclanthology.org/2025.emnlp-industry.171.pdf — Soiffer et al. (EMNLP Industry 2025) — Semantic Agreement Enables Efficient Open-Ended LLM Cascades
[6] https://arxiv.org/pdf/2104.08663v4 — Thakur et al. — BEIR: A Heterogeneous Benchmark for Zero-shot Evaluation of Information Retrieval Models (arXiv v4)
[7] https://proceedings.neurips.cc/paper_files/paper/2024/file/ecda225cb187b40ea8edc1f46b03ffda-Paper-Conference.pdf — Aggarwal et al. (NeurIPS 2024) — AutoMix: Automatically Mixing Language Models
[8] https://aclanthology.org/2020.acl-main.503.pdf — Kamath et al. (ACL 2020) — Selective Question Answering under Domain Shift
[9] https://aclanthology.org/2021.emnlp-main.225.pdf — Zhuang & Zuccon (EMNLP 2021) — Dealing with Typos for BERT-based Passage Retrieval and Ranking
[10] https://arxiv.org/pdf/2308.03279v2 — Zhou et al. (ICLR 2024, v2) — UniversalNER: Targeted Distillation from Large Language Models for Open Named Entity Recognition
