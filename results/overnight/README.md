# Overnight tests · Speech recognition and PrintForge CAD

30 December 2026, Central time · [Speech explorer](https://keiferkurre.github.io/CheifBench/#arena/overnight) · [CAD explorer](https://keiferkurre.github.io/CheifBench/#arena/overnight/cad) · [Hardware](../../environment/README.md)

**Selective Whisper kept 34 of 36 names on clean audio.** Parakeet had the lowest warm median latency at 135 ms, but kept 18 names. These are results for three complete recognition systems, not a hardware-matched model ranking.

**No structured tray response met the full geometry specification.** The separate GPU experiment measured code generation. It has no geometry scores. Neither study changes the coding leaderboard.

## Speech · first screen

| System | Exact clean | Noisy | Pause | Clean names | Clean WER | Warm median / p95 | Peak process RSS |
|---|---:|---:|---:|---:|---:|---:|---:|
| Selective Whisper | 62/64 | 61/64 | 61/64 | 34/36 | 0.63% | 212 / 536 ms | 2.13 GiB |
| Qwen3-ASR 0.6B | 49/64 | 40/64 | 43/64 | 15/36 | 4.23% | 610 / 683 ms | 1.52 GiB |
| Parakeet TDT v2 | 46/64 | 42/64 | 37/64 | 18/36 | 5.71% | 135 / 167 ms | 0.86 GiB |

**Setup.** One 64-utterance synthetic English set, 16 kHz. All systems received identical samples within each matched stage, checked by audio digest and clip ID. Stages 0–2 reuse the clean, noisy and pause fixtures. The first screen above uses stage 0 only. Warm timings measure decode, including routing where used, on the last 63 clean inputs. They exclude model loading and fixture creation. The p95 uses nearest rank. Peak RSS is process memory across that first stage, not GPU memory.

- Selective Whisper: English Base/Medium path, RTX 3060 FP16, faster-whisper, beam 3, speech detection, vocabulary hints and conditional retry.
- [Parakeet TDT 0.6B v2](https://huggingface.co/csukuangfj/sherpa-onnx-nemo-parakeet-tdt-0.6b-v2-int8/tree/c71fb9dd741f3f98f5149db796c59affd29341f3) and [Qwen3-ASR 0.6B](https://huggingface.co/csukuangfj2/sherpa-onnx-qwen3-asr-0.6B-int8-2026-03-25/tree/68818b2313fe77bd06f6a7c5068ff3ef59d02b8a): sherpa-onnx 2.0.4, CPU INT8, four threads, no shared vocabulary assist. Qwen3 used seed 42 and up to 64 new tokens.

## Stress conditions · 124 matched rounds

| System | Exact speech | Exact rate | Word errors / words | WER | Nonempty on controls |
|---|---:|---:|---:|---:|---:|
| Selective Whisper | 17,664 / 19,840 | 89.0% | 5,865 / 146,630 | 4.00% | 2 / 3,968 |
| Qwen3-ASR 0.6B | 12,836 / 19,840 | 64.7% | 11,044 / 146,630 | 7.53% | 22 / 3,968 |
| Parakeet TDT v2 | 12,398 / 19,840 | 62.5% | 12,506 / 146,630 | 8.53% | 0 / 3,968 |

The distant-voice condition was difficult even for Whisper: 819/1,344 exact, compared with 513 for Qwen3-ASR and 442 for Parakeet. Repeats vary the signal, not the speaker pool. Do not treat the output count as unique voices or extrapolate to real conversations.

Stages 3–126 cycle through six groups of three conditions: room/background/distant; quiet/hum/clicks; Gaussian noise at 0/5/10 and 15/20/25 dB SNR; 80/160/320 ms gaps; slow/fast/noise-only. Exact match compares case-folded alphanumeric tokens after normalizing apostrophes and expanding “I'm”. WER is total word edit distance divided by total reference words. Names require an exact case-sensitive term at word boundaries. Hum, clicks and noise-only have no speech. Any non-whitespace response on them counts as nonempty, even punctuation. Do not use the normalized exact column to count these events.

Of 73,344 verified outputs, 73,152 are in 127 complete three-way stages. The final Whisper-only stage contributes 192 outputs to the audit trail, not to comparisons. One interrupted and one incomplete block were excluded. Scores were rechecked against private fixtures. No recordings, transcripts, vocabulary lists or per-clip identifiers are published.

[First screen and stress totals](speech.csv) · [All 21 conditions](conditions.csv) · [Stage-level counts](speech-stages.csv)

## PrintForge CAD · one task, two tests

The part was an open 80 × 50 × 20 mm tray with 2 mm walls and floor, with two 4 mm diameter bores on the centerline 50 mm apart. The second width was 60 mm. The baseline was Qwen2.5-Coder-7B-Instruct. Each other setup merged a single PrintForge 7B LoRA in FP32. [Model revisions](cad.csv) · [Response metrics](cad-attempts.csv)

| Setup | GPU normal end | GPU median tokens | GPU median seconds | CPU valid geometry |
|---|---:|---:|---:|---:|
| Qwen2.5-Coder-7B-Instruct | 51/52 | 367 | 8.94 | 0/34 |
| SFT | 49/52 | 338 | 8.16 | 0/34 |
| SFT-X2D | 45/52 | 317 | 7.62 | 0/34 |
| RLVR | 50/52 | 287.5 | 6.80 | 0/34 |
| RLVR-X2D | 45/52 | 296.5 | 7.21 | 0/34 |

**GPU · independent source requests.** In 26 full five-way rounds, 240/260 responses ended with an end token and 20 reached 1,536 tokens without one. Twelve prompt variants requested editable code, OpenSCAD, CadQuery or build123d, with variants for parameter names and origin. Each width was requested independently. We did not run the generated programs. A blank geometry field means unverified, not failed. There were 266 verified responses in all, including six outside complete rounds. Two interrupted blocks were excluded. GPU work stopped after an excluded card showed startup activity; strict device isolation was not established.

**CPU · original and follow-up edit.** Six prompt variants specified JSON boxes and cylindrical cuts. The second turn changed width only. The analytic checker tested schema and finite numbers, outer box, cavity position and dimensions, open top, bore radii, positions and through-depth. At a 256-token cap all 170 matched responses ended normally. None passed: 104 first failed the cavity, wall or floor check and 66 failed parsing or schema checks. No correct original means edit preservation cannot be estimated. Replaying the checker on all 174 verified responses, including four unmatched, also found no pass. One interrupted and one incomplete block were excluded.

Stages start at zero. Each track used greedy decoding for the first cycle of prompt variants, then sampling at temperature 0.65 and top-p 0.9. The seed was 1061 plus the zero-based cycle. Compare setups only within each track. Both use the same part but different tasks, hardware, precision and output limits. The CPU track is not a fallback grade for GPU code.

## Audit the export

Only blocks with a successful exit and matching stored digest and response count are included. `matched=1` requires every system on that track to complete the stage. The raw private archive stays separate. `python3 results/overnight/verify.py` checks the published counts, coverage and aggregate scores without contacting a model. It cannot recreate private audio, verify a live driver or evaluate the GPU code.
