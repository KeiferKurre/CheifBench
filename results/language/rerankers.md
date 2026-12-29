# Multi-GPU • reranker results

23 December 2026 · Five challengers and one control on RTX 3060 12 GB. Dory reference on RTX 2080 Ti 11 GB. Voice Box remained on the RTX 3060 Ti. No production cutover.

## Recommendation

Use **Jina v3.5 on ten candidates** as the leading general-purpose option. Its 126 top-one hits were one short of ACARe, but it used much less memory and took about one sixth the warm GPU time on the same card. It also scored 47/48 on the small goal-switch check. For a speed-first setting use **GTE on ten**: 121 hits in 32 ms, matching the previous four-candidate selective pipeline’s hit count without a single Dory call.

For quality-first search, GTE with the lowest-margin quartile sent to Dory tied the best observed score at 129 hits, using 73 Dory escalations rather than the control’s 129. It gained 16 and lost eight against the earlier route (paired p = 0.152). This is exploratory, not proof of superiority. Longer Dory inputs more than offset the lower call count: estimated average warm compute rose from 256 to 365 ms. One escalation means scoring both orders. No threshold or routing changes were made.

## Document retrieval

A hit means a document marked relevant by SciFact was ranked first. The same 220 evaluation queries were used at both pool sizes. The encoder alone got 104 right. A correct answer was available for 138 with four candidates, 166 with ten. No reranker can rescue the other queries without changing the first stage.

| Model | 4 hits | 10 hits | 10 hit rate | nDCG@10 | Median ms 4 / 10 | p95 ms 10 | Gained / lost vs MiniLM at 10 |
|---|---:|---:|---:|---:|---:|---:|---:|
| NVIDIA ACARe 4B | 116 | 127 | 57.7% | 0.660 | 333.8 / 837.4 | 1089.9 | 33 / 6 |
| Jina v3.5 | 117 | 126 | 57.3% | 0.661 | 56.5 / 129.1 | 141.5 | 31 / 5 |
| GTE ModernBERT base | 114 | 121 | 55.0% | 0.647 | 18.0 / 32.2 | 37.2 | 29 / 8 |
| Qwen3 Reranker 0.6B | 111 | 121 | 55.0% | 0.649 | 68.0 / 160.9 | 181.8 | 26 / 5 |
| BGE v2 M3 | 104 | 111 | 50.5% | 0.620 | 23.9 / 52.3 | 65.5 | 18 / 7 |
| MiniLM L6 v2 (control) | 103 | 100 | 45.5% | 0.597 | 4.6 / 4.9 | 6.4 | 0 / 0 |
| Dory 2 loops, two orders | 122 | 127 | 57.7% | — | 428.8 / 989.7 | 1265.2 | — |

The Dory measurements are a reference on a different GPU. Four uses the prior short prompt; ten uses the detailed ten-document prompt and a fresh paired run. No Dory nDCG is reported because its intended output is a winner. Median times are synchronized warm forward passes including score extraction, not new-process or interactive latency. Excludes queue checks, loading, retrieval and network. F32 checkpoints were converted for inference: MiniLM used FP16 and the challengers used BF16 on Ampere.

## Order sensitivity and paired differences

- Jina, 4 candidates: 117 hits in the primary order, 118 in reverse, 19 changed winners. Neither order was chosen after seeing labels.
- Jina, 10 candidates: 126 hits in the primary order, 125 in reverse, 26 changed winners. Neither order was chosen after seeing labels.
- Dory, ten candidates: 113 hits on its first pass, 127 combined, 103 changed winners.
- jina_10 vs gte_10: 14 gained, 9 lost; two-sided exact McNemar p = 0.4049.
- jina_10 vs Dory10: 8 gained, 9 lost; two-sided exact McNemar p = 1.
- jina_10 vs mini_10: 31 gained, 5 lost; two-sided exact McNemar p = 1.291e-05.
- acare_10 vs jina_10: 10 gained, 9 lost; two-sided exact McNemar p = 1.

Paired comparisons are descriptive, not corrected for multiple selections. The same corpus and split were used in prior studies; exact ties in a ranker retain dense order. The candidate pool is unchanged within each comparison. A similar hit count need not mean the same results.

## Selective routing to Dory (offline simulation)

Thresholds are the lower quartile or median of the top-two score gap on the other 80 calibration queries per model and pool size. Only gaps at or below the threshold escalate. All cells show **hits / Dory calls**, out of 220. The existing four-result MiniLM median route is the control. Ten-result routing is an exploratory follow-up, not implemented in the current CLI.

| Model | 4 lower quartile | 4 median | 10 lower quartile | 10 median | Mean ms, 10 lower quartile |
|---|---:|---:|---:|---:|---:|
| NVIDIA ACARe 4B | 118 / 44 | 123 / 128 | 127 / 63 | 128 / 121 | 1142.5 |
| Jina v3.5 | 123 / 63 | 121 / 115 | 127 / 75 | 129 / 111 | 472.6 |
| GTE ModernBERT base | 120 / 61 | 121 / 129 | 129 / 73 | 129 / 119 | 364.8 |
| Qwen3 Reranker 0.6B | 117 / 54 | 122 / 111 | 126 / 55 | 128 / 116 | 416.4 |
| BGE v2 M3 | 117 / 64 | 123 / 127 | 119 / 53 | 127 / 129 | 294.0 |
| MiniLM L6 v2 (control) | 113 / 59 | 121 / 129 | 115 / 53 | 126 / 130 | 245.1 |

Mean time is a replay of per-query GPU times, summed when both models run. It is not a measured end-to-end service and assumes warm models. Dory and the reranker were not deployed as a combined service.

## Does the original goal change the answer?

24 synthetic pairs, with the subquery and four excerpts held fixed while the desired goal changes. A no-goal baseline has the same prediction for both sides, so at most one side can be right. Each goal was supplied as explicit text, not conversation history. This is a small goal-conditioning check, not a cancellation detector or a benchmark on real conversations.

| Model | Without goal / 48 | With goal / 48 | Both correct / 24 | Changed winner / 24 |
|---|---:|---:|---:|---:|
| NVIDIA ACARe 4B | 22 | 46 | 22 | 22 |
| Jina v3.5 | 24 | 47 | 23 | 23 |
| GTE ModernBERT base | 22 | 36 | 12 | 13 |
| Qwen3 Reranker 0.6B | 22 | 45 | 21 | 21 |
| BGE v2 M3 | 23 | 40 | 16 | 16 |
| MiniLM L6 v2 (control) | 22 | 37 | 14 | 15 |

## Hardware and reproducibility

| Model | Peak board MiB | Min free MiB | PyTorch peak reserved MiB | Peak °C | Load s | PID samples |
|---|---:|---:|---:|---:|---:|---:|
| NVIDIA ACARe 4B | 10,276 | 1,840 | 8,686 | 78.8 | 14.8 | 165 |
| Jina v3.5 | 2,910 | 9,206 | 1,320 | 76.2 | 4.6 | 43 |
| GTE ModernBERT base | 1,954 | 10,162 | 364 | 56.0 | 3.3 | 11 |
| Qwen3 Reranker 0.6B | 2,926 | 9,190 | 1,336 | 76.6 | 4.5 | 30 |
| BGE v2 M3 | 2,852 | 9,264 | 1,262 | 65.2 | 6.3 | 13 |
| MiniLM L6 v2 (control) | 1,690 | 10,426 | 100 | 49.3 | 2.7 | 6 |

Board memory includes the desktop and other resident allocations. Each 3060 run started at 1,464 MiB used. Monitor samples can miss transient peaks. Load time starts at tokenizer loading, after integrity checks and runtime imports. The 3060 Ti had at least 3,455 MiB free at samples. Voice quality and concurrent latency were not benchmarked. The separate ten-candidate Dory run peaked at 9,429 MiB and 75.9°C.

All five models were pinned and verified; the Jina reference implementation was inspected, digest-pinned and used in a separate process with automatic remote-code loading off. Its score extraction matched the reference API on the warm-up case. Qwen and ACARe use the logit gap between yes and no. ACARe used the plain M0 instruction for standard retrieval; both causal rerankers used the M2-style instruction with an explicit goal for the synthetic cases. The public test set uses title and abstract excerpts of up to 480 characters, not entire papers. No live archive or personal notes were used.

## Hardware swap note

NVIDIA lists the standard RTX 4060 at 8 GB and the RTX 4060 Ti at 8 or 16 GB.[1] The current RTX 2080 Ti has 11 GB. The ten-candidate Dory run reserved 8,960 MiB in PyTorch alone. A standard 4060 would therefore require a different memory plan for that workload; no throughput comparison was performed on a 4060.

## Checkpoints and dataset

- [Alibaba-NLP/gte-reranker-modernbert-base](https://huggingface.co/Alibaba-NLP/gte-reranker-modernbert-base/tree/f7481e6055501a30fb19d090657df9ec1f79ab2c) · `f7481e605550`
- [BAAI/bge-reranker-v2-m3](https://huggingface.co/BAAI/bge-reranker-v2-m3/tree/953dc6f6f85a1b2dbfca4c34a2796e7dde08d41e) · `953dc6f6f85a`
- [Qwen/Qwen3-Reranker-0.6B](https://huggingface.co/Qwen/Qwen3-Reranker-0.6B/tree/e61197ed45024b0ed8a2d74b80b4d909f1255473) · `e61197ed4502`
- [jinaai/jina-reranker-v3.5](https://huggingface.co/jinaai/jina-reranker-v3.5/tree/e8a93f33f0b22108f8c2364f8484ce3422552fbc) · `e8a93f33f0b2`
- [nvidia/Nemotron-Labs-Agent-Context-Aware-Rerank-4B](https://huggingface.co/nvidia/Nemotron-Labs-Agent-Context-Aware-Rerank-4B/tree/53450dd7659b9b14e55096816fe09b5f49539510) · `53450dd7659b`
- [MiniLM control](https://huggingface.co/cross-encoder/ms-marco-MiniLM-L6-v2) · [SciFact](https://huggingface.co/datasets/BeIR/scifact) · [Relevance labels](https://huggingface.co/datasets/BeIR/scifact-qrels)

## Sources

[1] https://www.nvidia.com/en-us/geforce/graphics-cards/40-series/rtx-4060-4060ti — NVIDIA RTX 4060 family specifications
