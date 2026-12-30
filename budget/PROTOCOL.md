# Code Duel 01 · Qwen budget sweep

**Question:** With the same resident Qwen4 setup, does a larger generation allowance or disabling template thinking improve delivery of working code? This is a follow-up on the four already-public Code Duel 01 assignments, not a fresh blind benchmark. The existing local/hosted result stays frozen and is not pooled with this run. No hosted inference.

## Locked design

- Use the exact [system message and tasks](../coding/prompts.json), [fixtures](../coding/PROTOCOL.md) and [grader](../coding/grade.py) shipped with v1.1.0. Re-verify the reference implementations and all expected outputs. No feedback, extra examples, tools, retries, best-of selection or grading changes. One fresh chat request per cell.
- Cross four total generation caps (4,096, 8,192, 16,384, 32,768 tokens) with `chat_template_kwargs.enable_thinking` true and false. Keep temperature zero and nonstreaming. Four assignments × three fresh repeats per setting = 12 attempts per setting, 96 overall. `sweep.plan()` defines dispatch order, rotating task and cap and interleaving modes. No earlier attempt is reused. The repeated deterministic prompts do not constitute 96 independent problems.
- This measures **total generation allowance**, not context size. The server also has `--reasoning-budget 16384` with reasoning budget enforcement enabled. This is held fixed. A 32K request does not imply 32K reasoning. Confirm both template endings on each prompt, warm up each mode on an unrelated one-word response, and verify zero reported reasoning and no separate reasoning content in disabled mode. Only count tokens, never publish or retain reasoning text. Retain raw visible content locally for grading. Do not infer how the model thinks from elapsed time.
- Same 8,192-byte answer ceiling, parser, fresh isolated grader and 64/64 threshold as Code Duel 01. A generation limit with no visible code is a delivery failure, not an algorithmic error. Score partial output as returned; length stops and grading results are separate fields. Primary measure: accepted attempts per setting and job. Also report paired gains and losses at matching task/repeat versus 4K thinking on, blank answers, length stops, median generated and reported reasoning tokens and client seconds. Compare each mode at equal cap. Do not select a winner on tiny timing differences or generalize beyond this workload.
- Up to three outstanding requests on the normal shared service (six slots); pause new requests if four slots already busy. Cache and other activity may vary. Elapsed time runs from local API dispatch to decoded response, including queueing and excluding grading. The client timeout is 3,600 seconds to accommodate larger responses. Timing is **not** comparable to the earlier serial client. Stop on infrastructure errors, changed model/configuration, unseparated reasoning or invalid telemetry. Save each completed cell and never auto-retry an incomplete one. Withhold final rankings for an incomplete grid. No service restarts, tuning or changes to defaults.

## Recorded environment

Ryzen AI Max+ 395, Radeon 8060S, 128 GB unified, Linux 7.3.11-1-omarchy, Mesa and vulkan-radeon 1:26.3.1-3, linux-firmware-amdgpu 20261124-1. Resident llama.cpp build `b2-9091df3`, request alias `qwen4-35b-a3b`, Q8 K/V, flash attention enabled, draft MTP depth 2, six 262,144-token contexts. Two high-level warmups are excluded. Record setup and weights as observed, not independent attestation of provider identity.

| Artifact | SHA-256 |
|---|---|
| llama-server | `1b81b6d924560fefb6092f9dda8ce98a827705278c6af5626629000b0268d165` |
| Qwen4-35B-A3B-abliterated-UD-Q8_K_XL-00001-of-00002.gguf | `547cc05a95fef0ba62db3e4fb516025509f27e09ee9f6f86fd031a3841ecd967` |
| Qwen4-35B-A3B-abliterated-UD-Q8_K_XL-00002-of-00002.gguf | `537fac733dd303202d4d13e517fd27eb0726b4e6452a45ae6540fa5db067ba0e` |
