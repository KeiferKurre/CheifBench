# Pocket TTS English • CPU • 29 December 2026

Identical `../lines.json` (SHA-256 `e0d09c53b49e28ca8c49d2e9f8872dbe97387ed212976e7c6dfbb48d0cb8de36`): 20 short prompts, two longer single sentences. No playback. Times below in ms, independent medians except single observations. Byte = first PCM body byte, not header or first token. Available = arrival of the packet containing the onset sample. Audible = modeled time at that sample when consuming the untrimmed stream at 24 kHz from its first complete sample. Includes leading quiet and any packet starvation, excludes device latency. Full = completed PCM generation/conversion or end of HTTP body, before WAV save. The listener can reach the first word after generation has already finished. No assumption that the live client actually streams.

| Route / condition | Text | n | Byte | Available | Audible | Full | Audio duration | CPU ms¹ |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| Pocket, process cold | short | 40 | 2453 | 2611 | 3169 | 2895 | 1800 | 3184 |
| Pocket, process cold | long | 4 | 2871 | 3166 | 3841 | 4777 | 6040 | 5866 |
| Pocket, warm | short | 120 | 75 | 238 | 739 | 495 | 1760 | 742 |
| Box, repeated | short | 60 | 578 | 580 | 797 | 585 | 960 | 0.54 client |
| Pocket, warm | long | 12 | 103 | 316 | 932 | 1659 | 5800 | 2569 |
| Box, repeated | long | 6 | 1586 | 1586 | 1788 | 1609 | 4840 | 0.97 client |
| Box, first observed | short00 | 1 | 942 | 943 | 1162 | 950 | 1600 | 0.88 client |
| Box, first long (after shorts) | long00 | 1 | 1657 | 1657 | 1899 | 1680 | 5120 | 1.15 client |

¹ CPU is process CPU time; it can exceed wall time. Peak Pocket worker RSS **997.94 MiB**, warm median end RSS **857.85 MiB**. Peak Strix-Halo HTTP client **19.15 MiB**. **Box server CPU/RAM and a verified engine-cold start are unavailable** under synthesis-only access; Windows was not queried or disturbed. Its first observation was a fresh connection to an already healthy service, not a cold model. No internal Box generation times or checkpoint revision inferred. LAN plus service compared with a local Python API, not equal hardware or voices.

- Process cold includes interpreter, imports, model and voice load, not downloads, cache eviction or system boot. Median time to state ready 2.39 s, including 2.05 s imports. Warm reused the loaded model and voice, resetting the seed outside the timer. One PyTorch intra-op and one inter-op thread; the package overlaps generation and decoding. Warm CPU/wall median 1.48 cores, aggregate wall/audio 0.307, no warm synthesis slower than its audio. 112/120 warm short streams were complete before modeled speech onset. No modeled underruns. Box delivered its first body byte only 6.8 ms before completion in the median.
- Onset rule fixed before scoring: first sample at or above −40 dBFS in the first of two consecutive 10 ms frames at or above −40 dBFS RMS. `confirmed` separately records when both frames arrived. Warm median leading quiet short/long: Pocket 660/826 ms, Box 209/223 ms. Warm audible p95 984/1090 ms vs 1088/1855 ms; tiny long sample. Same text and warm pass paired, each Box trial reused for both stock voices, not independent. 68/120 short pairs and 12/20 distinct short lines favored Pocket. Median paired full-time deltas −97 ms short, +27 ms long. A median of differences is not a difference of medians.
- Level matters. Warm median unadjusted file RMS: Marius −38.5, Javert −32.2, Box −18.2 dBFS. At −35 dBFS seven warm Marius shorts had no qualifying window; available short pairs gave a 6 ms disadvantage. At −45 dBFS Pocket led by 20 ms. Post hoc thresholds 20/25 dB below each file peak gave 45/43 ms short and 876/881 ms long leads; no audio changed. See `paired.csv`, `paired.log` and `sensitivity.log`.

## Words, clipping and stability

Local cached faster-whisper base.en `3d3d5dee26484f91867d81cb899cfcf72b96be6c`, CPU int8_float32, beam 5, English, temperature 0, no VAD/prior context or prompt. Verified mono PCM16 resampled to 16 kHz in memory using SciPy. Lowercase, remove apostrophes, tokenize alphanumerics, unit-cost word edits. ASR is a proxy, not listening.

| Output | Exact takes | Edits / reference words | Exact, clean cases across four takes |
|---|---:|---:|---:|
| Marius | 81/88 | 8/384 | 17/22 |
| Javert | 87/88 | 1/384 | 21/22 |
| Pocket pooled | 168/176 | 9/768 (1.17%) | 38/44 |
| Existing Box | 82/88 | 12/384 (3.13%) | 20/22 descriptive only |

- Warm only: Pocket 125/132 exact, 8/576 edits; Box 62/66 exact, 8/288 edits. Four Box transcriptions contracted “You are” to “You're”, accounting for eight edits over all passes. Ignoring only this equivalence leaves four Box edits overall, two warm. Do not declare an intelligibility winner from raw WER. Marius had “through”→“to”, “Wait”→“We're”, “All set”→“I'll sit”, and low-confidence extra “Yep” and “Yeah”; Javert had “chime”→“chine”.
- No Pocket word deletions. First Box line lost final “box” in ASR and one repeat ended in “but”; possible clipped word, not proof. All other Box deletions were the contractions above. Zero PCM rails on either route; no Pocket float overflow. Approximate 4× interpolated peaks −6.44 / −0.02 dBFS (Pocket / Box). Quiet tail after last −40 dBFS frame at least 180 ms Pocket vs 10 ms Box; 30/88 Box takes under 50 ms. Short tails are flags, not a count of clipped words.
- Same-seed Pocket cold/warm PCM matched byte-for-byte in 44/44 cases, so 176 observations are not 176 independent speech samples. All 132 warm clips had distinct PCM hashes. Box 88 distinct outputs, no seed control. Across three warm takes per text, median duration range Marius/Javert/Box 80/160/400 ms; RMS range 3.03/0.86/2.48 dB. Median centered 24-band spectral distance within voice 3.08/1.66/4.17 dB, between stock voices 8.38 dB. Within-stock variation was below cross-stock distance on each text. Pitch-span estimates 61/7/49 Hz are vulnerable to octave mistakes. These are acoustic consistency checks, not proof of speaker identity, naturalness or absence of drift. No recording, playback or speaker model.
