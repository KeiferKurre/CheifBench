# Relay 12 · local vs cloud pilot

[See the score sheet](https://keiferkurre.github.io/CheifBench/#arena/relay) · [Questions](packet.txt) · [Key](key.json) · [Local receipt](local.json) · [Cloud receipt](cloud.json)

**One ordering mistake separated the two responses.** The local `qwen4-35b-a3b` returned `dabc` on F. The instruction says **b immediately follows c**, so `dacb` is the only valid order: d must come before a, and a must come before the cb block. Hosted `claude-sonnet-5-6` got it right.

| Route | Exact answers | Client elapsed | Start (UTC, 30 Dec 2026) |
|---|---:|---:|---|
| Local · qwen4-35b-a3b | 11/12 | 28.246 s | 04:50:25 |
| Cloud · claude-sonnet-5-6 | 12/12 | 3.312 s | 04:50:53 |

One synthetic user packet per route, one attempt each, no tools. These are twelve checks **inside one response**, not twelve independent trials. This is a public, open-key smoke test of following instructions. It does not rank general coding ability, model speed or cost. Neither result enters the coding leaderboard.

- Shared system instruction: `Solve the supplied packet. Do not use tools.` User text: [packet.txt](packet.txt), UTF-8, LF, with final newline. The prompt hash covers the user packet only. Model-specific templates and provider instructions can differ.
- Local: Ryzen AI Max+ 395, 128 GB unified, Radeon 8060S, resident llama.cpp-compatible chat completions service. Temperature 0, output cap 4,096, non-streaming. Server reported `stop`. Model identity is the returned alias, not a weight fingerprint. See [dated inventory](../environment/README.md); no per-call driver or power trace.
- Hosted: Claude Code 2.1.358 print mode, Sonnet selector, one turn, tools disabled, no external MCP configuration, subscription access. Response usage reported `claude-sonnet-5-6`. Provider hardware, sampling and effective cap undisclosed. Both durations use a monotonic client clock and include different overheads (local HTTP vs CLI launch and remote service). No API bill inferred.

## Run on your own setup

From the repository root with Python 3.10 or newer. No packages, account access or network calls are needed for scoring. Use a fresh session, the system instruction above and the exact packet printed below. Give the model **only the packet**, not the key, repository or prior answers. Use one attempt without tools and retain the original output. Run any paid inference only under your own budget.

```sh
python3 challenge/run.py prompt
# Save the unedited JSON response as answers.json. Replace the labels below.
python3 challenge/run.py score answers.json --track local --model 'Example Model' --hardware 'Example GPU' > receipt.json
python3 challenge/run.py verify receipt.json
python3 challenge/run.py compare challenge/local.json receipt.json
```

Use `--track cloud` for hosted tests and optionally `--seconds 12.34` for observed client wall time. Use short public labels. A valid response is one JSON object with exactly A–L and short printable ASCII string values. The scorer compares each value exactly, case and spacing included. Missing/extra fields, duplicate keys, prose, Markdown fences, nulls and non-string values are invalid responses. Report invalid attempts separately; don’t repair them or retry until passing.

**Verify the published pair** with `python3 challenge/run.py compare challenge/local.json challenge/cloud.json`. Expected: left 11, right 12; only F on the right. `verify` checks structure, suite, prompt digest and score. It cannot establish which model produced a response or prove elapsed time. Pin a release before comparing; a public answer key makes training contamination and copying possible.

## Share a result

Check your receipt for private information first. Never send raw sessions, hidden reasoning, account IDs, credentials, personal paths or machine names. [Submit a run](https://github.com/KeiferKurre/CheifBench/issues/new?template=run.yml) with your receipt and reproducibility notes, or [request a test](https://github.com/KeiferKurre/CheifBench/issues/new?template=request.yml). Submissions are public, self-reported and separate from lab runs. Maintainers re-score with the pinned script, review conditions, and require independent reproduction before treating a claim as replicated. Reproductions keep their own receipts. Nothing is auto-ranked.

## Version history

Run `python3 challenge/run.py history runs.json` on a JSON array. Each object needs `date` (YYYY-MM-DD), `revision`, `driver`, `engine` (public version labels), and `receipt` (the entire verified receipt object, not a filename). Keep model family label, hardware and track fixed; put release-specific names in `revision`. Change one variable per experiment. Keep input under 16,384 characters. Rows are ordered by date, with ties in input order. The report lists changed version fields and exact checks gained and lost relative to the previous run. This is descriptive, not evidence that the driver caused a change.
