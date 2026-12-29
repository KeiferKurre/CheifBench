# Small-model tests, 2026-12-26 (invented and public text only)

Pass marks were fixed before any model ran (PASS-MARKS.md). Settings were chosen on one half of set 1. "Set 2" is a fresh set written later by a separate run of the same helper model, scored with frozen settings. Reviewed by Carbon (review.md); its corrections are worked in below. Card: RTX 3060. Nothing was installed or swapped.

## 1. Personal details and secrets (Bouncer)
| | Set 1 held-out: missed | false alarms | Set 2: missed | false alarms |
|---|---|---|---|---|
| Today's rules | 61/82 (74%) | 3/37 (8%) | 116/140 (83%) | 11/100 (11%) |
| Rules + LFM2.5 PII | 19/82 (23%) | 5/37 (14%) | 46/140 (33%) | 45/100 (45%) |
| Rules + GLiNER2 PII | 25/82 (30%) | 7/37 (19%) | 34/140 (24%) | 41/100 (41%) |
| Rules + LFM, names ignored (chosen after seeing set 2) | | | 74/140 (53%) | 17/100 (17%) |
| Rules + GLiNER2, names ignored (chosen after seeing set 2) | | | 54/140 (39%) | 21/100 (21%) |

Verdict: **do not adopt as an automatic filter**. By the written marks both were a retest on set 1 and a drop on set 2, where most false alarms are first names. LFM found 1 of 50 health details over both sets. GLiNER2 has no health or number-plate label, so it was not asked for them. Worth a retest as a warning, with a rule that a name alone does not count.
Side finding: today's rules miss 69 to 79% in English and 79 to 87% in Spanish. They were written to pick safe text for one job, not to find personal details.
A fault in the first scoring of GLiNER2 (threshold picked outside the false-alarm limit) was fixed after its first result was seen; the fix follows the written rule.

## 2. Search encoders (Bloodhound)
| | Notes held-out (66): top 1 / 4 / 10 | All 120 | SciFact 220: top 1 / 4 / 10 | ms per query |
|---|---|---|---|---|
| Today (all-MiniLM-L6-v2) | 28 / 35 / 38 | 52 / 60 / 68 | 104 / 138 / 166 | 4 |
| LFM2.5-Embedding-350M | 50 / 57 / 63 | 88 / 104 / 112 | 108 / 151 / 176 | 13 |
| Qwen3-Embedding-0.6B | 57 / 61 / 64 | 100 / 111 / 116 | 108 / 148 / 170 | 31 |

Verdict: **both pass the written mark, but the gain is Spanish.** Today's encoder only knows English.
| All 120 queries, top 1 / top 4 | n | Today | LFM | Qwen |
|---|---|---|---|---|
| English question, English note | 43 | 33 / 38 | 32 / 40 | 39 / 42 |
| Spanish question, Spanish note | 45 | 18 / 20 | 31 / 37 | 34 / 39 |
| Across languages | 32 | 1 / 2 | 25 / 27 | 27 / 30 |
For English alone no difference is beyond chance (Qwen top 1: better on 8, worse on 2, p 0.11). Of the 3,578 real note passages the reader collects, 2 look Spanish (counted locally), so **keep today's encoder**; change only if Spanish notes or questions start to matter. If so: Qwen (it puts the right note first more often than LFM over all 120: 16 against 4 where they differ, p 0.012). SciFact indexing (5,183 passages): 62 s for LFM; Qwen needed cooling pauses, 443 s in all, after one stop at my 82 C limit. Either needs a new index. SciFact passages were cut to 480 characters as in the earlier tests. The new encoders ran in 32-bit, today's in 16-bit, so their times are upper limits.

## 3. Sorting, yes/no, contradictions, extraction (Switchboard)
Set 1 held-out, then set 2 (all fresh, harder).
| | Intent | Yes/no | Contradictions | Extraction (exact F1) | ms | Card memory |
|---|---|---|---|---|---|---|
| Today | 76% / 61% | 89% / 75% | 65% / 70% | 64 / 71 | 24-160 | 0.8 GB |
| d1-2B | 91% / 86% | 94% / 93% | 89% / 91% | 82 / 86 | 36-58 | 3.7 GB |
| SenseNova-Decision-4B | 96% / 95% | 97% / 99% | 100% / 95% | no text answers | 160-210 | 8.9 GB |
| LFM2.5-350M | | | | 50 / not run | 580 | 0.7 GB |

Verdict: **d1-2B passes for intent, contradictions and extraction**, yes/no was +5 on set 1 (retest by the mark) and +18 on set 2. No invented values. Its probabilities are not usable as such for intent and contradictions (calibration error 0.14 to 0.21). **SenseNova is the most accurate** and its probabilities are usable (0.01 to 0.05), at 2.4 times the memory and four times the time. Yes/no on set 1 was +7.6, just under the mark. **LFM2.5-350M: drop** (12 of the 106 values it gave were not in the text).
Fair rematch after the review: today's extractor with the same field descriptions as d1 scores 66 / 74 (64 / 71 with bare names), so d1 still leads by 16 and 12 points. Today's contradiction check uses the same model as `classify`, as in the live tool; here it was asked in both directions, which can only help it.
d1-2B ran on its own plain attention path, because this Windows PyTorch has no flash kernels.

## 4. Side test: could either judge "is this a firm choice" (Chronicle)
On 63 labelled cases the rule already accepts (20 wrong, 43 right): no setting stops most wrong ones without losing right ones. The most that costs nothing is 4 of 20 (d1 at 0.7, SenseNova at 0.5). SenseNova at 0.9 stops 12 of 20 and keeps 40 of 43, a setting picked after the fact. Not a fix for "Use draft satin".

## Limits
All sets were written by one family of models (Gemini Neon), so wording may be cleaner than real notes. English and Spanish only. Today's intent tool was used with its live prompt wording. One run each, not repeated. Carbon disputes 14 labels; none changes a verdict. 95% intervals against today: scores/sort-set1.txt and sort-set2.txt (d1 yes/no on set 1 includes zero; all others are above it). Real notes were not used.
