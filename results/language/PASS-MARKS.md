# Pass marks, written before any model ran (2026-12-26, 01:43)

Every set is split in two by a hash of the example id: tuning half and held-out half. Thresholds, label lists and prompts may only be chosen on the tuning half. The verdict uses the held-out half. All text is invented or public.

## 1. Bouncer: personal details and secrets
Unit: one example. "Miss" = an example with at least one labelled detail and no flag at all. "False alarm" = a harmless example with a flag.
- Today: `candidate_privacy.eligible` is false, or the reader's `excluded`, or its `SKIP` rule matches.
- A detector can only add flags, so the candidate is today's rules OR the detector.
- **Adopt** if, held out: misses fall by at least 10 points, false alarms rise by at most 5 points, neither language gets worse, and p95 is under 100 ms on the 3060.
- **Retest** if misses fall by at least 10 points and false alarms rise by 5 to 15 points. Otherwise **drop**.
- Also reported: how many labelled details are touched by a found span, by type.

## 2. Bloodhound: search encoders
- Sets: the invented notes (120 queries, 300 passages) and SciFact (public, 220 queries already used here: 166 found in the top ten today).
- Today: the live `embed` encoder, same pooling as the live worker.
- Measures: found in the top 1, 4 and 10.
- **Adopt** if, on the held-out notes, top-4 rises by at least 8 points with a paired bootstrap 95% interval above zero, SciFact top-10 is not lower than today, and neither language falls. **Retest** if only one set improves. Otherwise **drop**.

## 3. Switchboard: sorting, yes/no, contradictions, extraction
- Today: `classify` for intent and yes/no (entailment), `nli` for contradictions, `extract` (GLiNER) for fields.
- **Adopt for a job** if, held out, accuracy rises by at least 8 points, neither language falls by more than 2, and for yes/no the share of false "yes" is not higher than today. Extraction: field F1 up by at least 8 points and invented values (text not in the source) under 2%.
- **Retest** if it rises by 3 to 8 points. Otherwise **drop**.
- Probabilities count as usable if calibration error (10 bins) on the held-out half is under 0.10.

With 60 held-out examples per job, a difference under about 10 points can be chance. That is said beside every number.
