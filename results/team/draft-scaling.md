# Strix-Halo | Limiting MTP drafting to two active writers

21 December 2026 · Qwen4-35B-A3B · UD-Q8_K_XL weights · Strix Halo Vulkan · `b2-9091df3`

Four short simultaneous generations averaged **9.43 → 15.39 tokens/s per writer**. Total throughput including prompt handling was 32.55 → 51.55 tokens/s (+58.4%). For the whole group of 96-token answers, time fell from 11.81 to 7.46 seconds.

The comparison changed only `--spec-draft-max-slots 2` and the private socket name. Neither profile limits the number of writers. Both retain MTP depth 2, vision, the original sampler, six independent 262,144-token slots, Q8_0 keys and values, the same scheduler and no extra prompt copies. The experimental Vulkan library was not used.

## Measured rates

| Workload | Per writer: original → cap | Total: original → cap | Total change | Faster with cap |
|---|---:|---:|---:|---:|
| One writer | 33.49 → 33.45 | 29.41 → 29.45 | +0.1% | 1/2 |
| Two writers | 24.14 → 24.15 | 41.19 → 41.27 | +0.2% | 1/2 |
| Three writers | 12.13 → 17.08 | 31.52 → 44.77 | +42.0% | 4/4 |
| Four writers | 9.43 → 15.39 | 32.55 → 51.55 | +58.4% | 4/4 |
| Four, high thinking | 9.42 → 15.36 | 33.45 → 52.61 | +57.3% | 2/2 |
| Four, cached histories | 9.26 → 14.09 | 34.61 → 49.75 | +43.8% | 2/2 |

All rates are in tokens/s. Per writer is the mean server decode rate. Total uses generated tokens divided by elapsed group time, including prefill and request overhead. Winning pairs compare total throughput. Results use 16 matched pairs (100 timed responses). No timed run with a safety pause was accepted.

## What changed

Across three- and four-writer measurements, proposed draft tokens totaled 4,045 → 6. With one or two writers they totaled 559 → 559. The cap stops *new* drafts while more than two slots are generating; a draft can already be in flight, and drafting can resume as writers finish.

The four private launches ran original, cap, cap, original with the second pair using a different order. Each response was limited to 96 tokens. Every group reached its target concurrency. The cached-history test retrieved a different reference code for each writer, then reused at least 4,297 cached tokens per follow-up. These are short tests, not evidence of sustained speed at 256K. High thinking uses the same generation limit and can include reasoning tokens.

Functional checks passed 32/32 across the four complete launches: arithmetic, thinking, vision, schema, archive, HTML response, incorrect download and tool checks. The tool score summarizes the download cases, not an additional independent task. Minimum available RAM during these launches: 29.77 GiB. Highest sampled temperature: 91.0 °C.

## Interruptions and restoration

One cached-history baseline timed batch was paused and excluded. The retry reused the previous prompt and therefore processed only four new prompt tokens per writer, versus 33–34 on the capped side. That favors the baseline on prompt overhead. The first cached pair, without this imbalance, also favored the cap. The short-prompt and high-thinking comparisons had no retries in the completed launches.

Two incomplete capped attempts were excluded from the paired means. One hit the memory pressure guard between batches. Another timed out waiting for the desktop GPU to cool below its idle plateau. The retry retained the hard guards, allowing up to 62 °C GPU / 65 °C package after 15 seconds between runs. Cooling pauses during setup are not included in throughput. No cause for the system-wide pressure spike was established.
