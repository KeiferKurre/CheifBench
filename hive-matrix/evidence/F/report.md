# Matrix F · Documents, UI and media

**29 December 2026 · corrected evidence packet F.2 · Hive · research and test design only**

**Recommendation.** Test the editable workbook first. Give the route correct source data, then change a cell in the delivered file. That isolates file construction from document reading. A correct-looking total that fails to update is a failed handoff. Keep separate records for what a model can perceive or generate, what a client lets it do through tools, and what survives independent checks. Do not promote a route on the strength of these findings.

**Evidence status.** The historical matrix marked all six tasks unmatched. The additional receipts below support parts of F04, not a complete route comparison. The 47 retained CSV rows comprise 18 public observations, 23 local component observations and six explicit full-task unknowns. These are not 47 independent trials. No new inference, listening test, application test, purchase, configuration change or matrix import occurred.

## Decision table

| ID · decision | Best evidence and its scope | Still unknown for the candidate routes |
|---|---|---|
| F01 · pixels or OCR? | Client docs, checked Dec 29: Hermes PDF text extraction and ChatGPT Enterprise prompt attachments deliver different representations.[12][1] | Whether the route actually saw each heading, plot and unit, and its exact extraction accuracy. |
| F02 · can it act and verify? | Browser tool docs expose both screenshots and accessibility data; a 2025 screenshot-agent result measures whole tasks.[14][3] | Which channel produced the action and whether the route notices an ignored click. |
| F03 · who drafts, who revises? | The 2024 canvas release describes selection-dependent editing, not continuity after a factual correction.[4] | Blind voice preference, unintended changes and constraints retained on the same passage. |
| F04 · native voice or a chain? | Local Dec 28 paired recognition: 34/36 vs 13/36 clean exact-case names. The client PCM records measure delivery, not hearing (L2–L4). | First substantive audible word, cancellation, correction retention and audible failures in a matched live comparison. |
| F05 · inspect views or deliver geometry? | Video input mode can change frame coverage.[6] | Defect localization, clean false alarms, visual scale accuracy and preservation during a real mesh edit. |
| F06 · draft or usable file? | Vendor client supports code-backed files; a separate vendor reports direct spreadsheet editing results.[8][11] | Whether actual Excel, PowerPoint or browser edits persist without repair or lost behavior. |

## Public evidence · what the named surface supports

- **F01 — perception.** Hermes `read_file` converts a PDF’s text layer; a scan needs a separate render/vision or OCR step.[12] ChatGPT Enterprise describes visual retrieval for PDFs in prompts but text retrieval for PDFs stored as GPT Knowledge or Project Files.[1] Neither is proof of pixel-only input. Ai2 reports **82.4 benchmark points** for `olmOCR-2-7B-1025` on olmOCR-Bench, which checks properties such as table structure and order. This is not 82.4% of cells correct.[2]
- **F02 — perception, action and verification.** Hermes `browser_exec` documents screenshots, coordinate clicks and CDP accessibility-tree access.[14] Playwright snapshots can constrain `checked` or `pressed`; omitted attributes need not match.[10] OpenAI’s CUA used raw pixels and virtual input, reporting **38.1% OSWorld task success** with performance sensitive to allowed steps. It is not a hit rate or a comparison against tree-only control.[3]
- **F03 — native text generation in a specific editor.** OpenAI trained GPT-4o with canvas to favor targeted edits on selected text. Its reported **18% improvement** over prompted GPT-4o covers the editing boundary across writing and coding; neither an absolute pass rate nor a blind prose vote follows from that result.[4]
- **F04 — native audio versus tool orchestration.** OpenAI describes `gpt-realtime` as processing and producing audio in one model.[5] Hermes documents transcription and speech synthesis; Desktop can play a prepared acknowledgment before the model answers. Timing the first sound alone could reward that acknowledgment.[13]
- **F05 — video and spatial perception.** Gemini’s static mode defaults to **1 frame/s** and can miss fast changes; auto and agentic modes must be identified separately.[6] VSI-Bench v2 (2025-07-02) describes more than 5,000 spatial question-answer pairs from video. That is a task reference, not evidence of timeline repair or mesh validity.[9]
- **F06 — tool output versus artifact QA.** Claude.ai and Desktop document a computer environment that runs code to produce files, including spreadsheets and decks (2025-10-21 update).[8] SpreadsheetBench v2 (2024-10-17) describes **912 source questions** and varying test files per instruction.[7] OpenAI reports **45.5%** for ChatGPT agent with direct spreadsheet editing.[11] The tested denominator is not established by the dataset size. None of this proves a successful edit after reopening a delivered file.

## Local evidence · existing receipts only

**Coverage (L1).** The historical export reviewed Dec 29 (latest internal snapshot Dec 28) has 389 records, no assigned F test result and an unresolved timing comparison. The Dec 16 constrained brief and informal creative preferences do not supply a blind F03 comparison. The existing offline webpage checker specifies interactions and layout assertions; code alone is not a run receipt, a channel-isolated UI trial or a saved user edit. No matched F01, F02, F03 or F06 trial was identified in this review.

**F04 recognition (L2).** The Dec 27 summary rescored archived Whisper responses after a fresh replay was blocked. The Dec 28 repeat *did* run both systems. Its 384 scored transcriptions reuse **64 synthetic English clips** across three conditions and two configurations, paired at 16 kHz mono. Selective Whisper used Base/Medium English, vocabulary hints and confidence-based retry on an RTX 3060. TinyASR used Node 26.13.1, single-thread WASM and greedy English decoding. This compares systems, not architectures in isolation. Each name rate uses only the 36 eligible clips. The other 28 clips contribute to the utterance and word metrics. Each arm has one scored output per clip and condition; internal attempts are not established. The `two-pass` label in the TinyASR aggregate is the scorer’s default when the route field is absent (`measure.py:14`), not a measured retry count.

| Dec 28 condition | Exact-case names / 36 eligible clips | Exact utterances / 64 | Word errors / 473 reference words |
|---|---:|---:|---:|
| Clean | 34 vs 13 | 62 vs 42 | 3 vs 31 |
| White noise, about +10 dB SNR | 33 vs 12 | 61 vs 37 | 10 vs 47 |
| Artificial 600 ms gap | 32 vs 8 | 61 vs 7 | 10 vs 127 |

Whisper first throughout. One Whisper referral in each stress condition counted as a miss. The gap can split a word. TinyASR recorded 126/473 errors on Dec 27 versus 127/473 on Dec 28 (26.64% vs 26.85%); the cause is unknown. These are not separate pools of novel cases.

**F04 timing reconciliation (L3–L4).** The two summaries point to different recorded series. The raw logs match on engine and stimulus in all 24 paired positions across days, but all 24 first-PCM times differ. Recomputing each engine’s median after its first request reproduces both reports; the repeat also agrees with its CSV. Keep both, without pooling or changing the historical hold.

| Request → first client PCM, warm median | Dec 27 | Dec 28 repeat |
|---|---:|---:|
| NeuTTS Mini 1 v2.0.1, Q8, seed 71, CPU in process | 32.6 ms | 31.3 ms |
| Voice Box, resident on 3060 Ti, loopback HTTP | 817.9 ms | 793.4 ms |

Each cell uses 11 warm calls over eight texts, not 11 independent scripts. The paths differ in voice, buffering and transport. The repeat names Qwen3-TTS behind Voice Box. Neither measures speaker output, voice parity, microphone input or yielding. Concurrent CPU work is not an interruption test. The Voice Hive timing note (L4, line 74) distinguishes time to the first audio *token* from these client PCM measurements. Neither establishes audible output.


## Proposed tests · not run

Use only approved synthetic English or nonverbal material. Freeze served revision, client build, effective effort, tools, representation received, transformations, action cap and fixture key. Randomize arm order, reset state and record first attempts separately. Stop an unsupported arm without substituting another route. Missing instrumentation means unknown. Record refusals, missing output and invalid controls separately. The gates below are proposed screening criteria, not production thresholds. A tiny clean pilot cannot establish reliability.

| ID | Smallest comparison and control | Metric and denominator | Acceptance and stop |
|---|---|---|---|
| F01 | One scanned form, two-column page, labeled plot and dense table with merged headings. Same content as pixels only vs frozen OCR only. Use a human key and check OCR against it first. Record hybrid PDF separately. | Exact values / keyed values; correct heading links / links; correct ordered block pairs / keyed pairs; exact units / unit-bearing fields. | Require every critical value, link, order pair and unit. Stop at eight outputs or if channels mix. A missing OCR token is an input loss, not by itself a reasoning error. |
| F02 | Two shuffled layouts × working or silently ignored toggle × screenshot only or accessibility tree only. One activation, one same-channel reread. A hidden app log records target and persisted state. | Correct first targets / trials; persisted changes / working trials; success claims on unchanged state / unchanged trials. Also report unsupported claims / all success claims, undefined if none. | All targets correct, all working changes persist, no false success. Stop after eight trials or immediately on an unintended state change. |
| F03 | Two contrasting English briefs. Draft, then change a date with two dependent references. Compare with a fresh rewrite of the corrected brief, length matched. Two blind human readers, independently randomized order; fixed fact key. | Wins, ties and losses / valid paired votes; correct update and dependent mentions / required mentions; altered or omitted protected facts / protected facts; constraints kept / applicable constraints. | All updates, no drift or invented facts, all hard constraints. Taste stays separate. Stop at four votes or broken blinding; retain ties. |
| F04 | Use Voice Atlas Live and Duplex (L4). Screen one name-and-number line × three repeats plus acknowledgment vs explicit correction, quiet and noisy, on the same speaker and mic. Compare native audio vs STT → text → TTS; use the same timed input, with stock voices separate. | Correct names / eligible mentions; audible errors / utterances; end of input → first sound and first substantive word; interruption onset → last stale audio, ms per valid event. Correct yields / corrections; false yields / non-interruptions. Count missing replies and missed stops. | Require names and numbers intact, backchannel ignored, correction retained, stale output stopped and no unintended action. Stop after screen or lost clock sync. No speed winner without an agreed latency bound. |
| F05 | One brief prop swap plus clean clip twin; one calibrated scale defect plus clean render set. Compare full clip with indexed frames including the event. Keep camera, scale bar and view labels fixed. | Correct interval (intersection / union ≥ 0.5) or view / seeded issues; detected issues / seeds; false alarms / clean specimens; absolute mm error per keyed dimension, report omissions. Separate valid meshes / actual files. | Both seeds localized, no clean alarms, every calibrated estimate within a proposed 1 mm. Stop after matched set or absent calibration/frame trace. No mesh score without an actual file, unit and topology check. |
| F06 | One formula workbook, editable deck and page, each with a known-good twin. Use pinned Excel, PowerPoint and Chrome builds respectively. Edit an input, lengthen a slide title, or change a persistent page setting. Save and reopen or reload. | Clean opens / requested artifacts; preserved formulas or layout checks / required checks; persistent edits / requested edits. Report each format and missing artifacts separately. | No repair, live dependencies, editable and unclipped objects, persistent page state. Stop per file on failed open; mark downstream checks unobserved. Stop that app if the control fails. |

For a subsequent full F04 study, retain the Atlas 30 lines × three repeats, including decimals, acronyms and negations. Report cold/warm median and p95 with valid counts, separating model, transport and playout clocks. Add mid-thought pauses, coughs, unrelated speech and correction during a simulated slow tool in quiet and room noise. Do not infer tail latency from the screen. Use no private voice references.

## Highest-value gap · F06 workbook round trip

**One workbook per eligible route plus one shared known-good control per target build.** Provide structured inputs directly, not an OCR job. Require a two-sheet workbook: `Inputs!B2` is quantity 3, `Inputs!B3` is price 7, and `Summary!B2` is their live product. In the target application verify 21, change quantity to 5, verify 35, save, close and reopen. Inspect the formula and its references as well as the displayed value. Retain number format and editable input. A static value, preview, CSV or repair prompt does not pass.

If the control fails, stop and classify the app environment as unresolved. Otherwise stop after one unassisted attempt per route. This isolates the result a user needs without conflating extraction accuracy, file generation and application behavior. **Cost and plan quota: unknown.** No matched route, metered token or tool trace, or plan debit is established. Workload counts are not API requests or subscription units.

## Receipt key and CSV interpretation

Local paths below and in the CSV are relative to `archive/` unless noted. No user media or transcripts are included.

- **L1** `hive-matrix/03-evidence/evidence.json` → `unmatched_tests`, `timing_conflict`, `records`; `03-evidence/README.md` lines 53–57. Test bank and offline checker: `model-prices-research-2026-12-28/matrix-concept/` → `Hive-Matrix-Research.xlsx`, `check.py`.
- **L2** `rack-RTX-3090-evals-20261227-155117/` → `Results.md` lines 11–20, `speech-metrics.json`; `rack-repeat/Rack-Gamer.md`, `rack-repeat/asr-metrics.json`, `rack-repeat/measure.py` lines 8–19.
- **L3** Same directory → `tts.json` and `rack-repeat/tts.json` (engine `kind`, `first` seconds in recorded order); `rack-repeat/speech-output.csv` (`first_ms`); `Results.md` lines 24–37 and repeat report, Speech output.
- **L4** `voice-hive-research-2026-12-28/Voice-Hive.md` lines 25–32, 74, 165–166 and references 68 and 109; companion `Voice Atlas - 2026-12-28.xlsx`, Speech agents and TTS delivery headers.

`findings.csv` is the requested flat 19-column handoff, not a typed import. `conditions` identifies the claim; `finding` is its evidence status. Supported means the cited source supports that narrow claim, not a route pass. Public rows use retrieval date; local measurements use receipt dates. Unknown rows describe gaps in the reviewed set, not universal absence. Empty cells mean unestablished or inapplicable, never zero. Ratios are fractions; benchmark percentages retain their original units. WER numerators count errors. Do not add repeated cases across metrics. Unpinned revisions, effort and retry counts remain unknown; the research panel is not the tested route.

Public source notes: the relevant sections of all 14 linked pages were checked in extracted text on 2026-12-29. Sources 7 and 9 use v2 abstracts only. Publication dates for 2–5 and 11 use indexed publisher dates; some direct metadata requests returned HTTP 403, not missing article text. Undated documentation is cited as retrieved. No claim rests solely on a search snippet.

### Reproducing the correction · F.2

Use `python -B verify.py` in the extracted review packet. `pins.json` identifies the supplied files. `receipts/original-sha256.json` identifies the originals used to produce the extracts. The first review packet is preserved separately, unchanged. These are checks of existing measurements, not fresh experiments.

- **L1:** `03-evidence/evidence.json` retains the unresolved historical timing comparison. `receipts/study-excerpts.json` includes the local checker as text only.
- **L2:** `receipts/asr-metrics.json` is the original repeat summary. `speech-metrics.numeric.json` omits transcript examples. For `recognition.numeric.csv` the lead matched each archived output to its model, condition and clip, independently recomputed normalized word edit distance and exact-case name retention, and checked them against the saved scores. The reviewer can recalculate all aggregates, not re-transcribe the audio. A blank name result means ineligible, not a miss.
- **L3:** `timing.numeric.csv` preserves the two ordered `tts.json` series in seconds, anonymous IDs shared across dates for identical stimulus text, and the matching repeat CSV milliseconds. Drop the first request separately for each engine and day. Only the repeat has CSV comparison data.
- **Public source [6]:** `video-source.json` records the relevant text from the full documentation extract. The other public citations are retained from the original review.

## Sources

[1] https://help.openai.com/en/articles/10029836-optimizing-file-uploads-in-chatgpt-enterprise
[2] https://allenai.org/blog/olmocr-2
[3] https://openai.com/index/computer-using-agent
[4] https://openai.com/index/introducing-canvas
[5] https://openai.com/index/introducing-gpt-realtime
[6] https://aistudio.google.com/docs/video-understanding
[7] https://arxiv.org/abs/2406.14991
[8] https://claude.com/resources/articles/create-files
[9] https://arxiv.org/abs/2412.14171
[10] https://playwright.dev/docs/aria-snapshots
[11] https://openai.com/index/introducing-chatgpt-agent
[12] https://hermesagent.com/docs/user-guide/features/document-extraction
[13] https://hermesagent.com/docs/user-guide/features/voice-mode
[14] https://hermesagent.com/docs/user-guide/features/browser
