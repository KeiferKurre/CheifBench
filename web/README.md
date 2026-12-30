# CheifBench web edition

[Open the interactive leaderboard](https://keiferkurre.github.io/CheifBench/)

GitHub Pages serves the illustrated edition from the **root of `gh-pages`**. That branch contains only `index.html` and `.nojekyll`. `main` contains the source, the benchmark archive, and the optional art-free build at `docs/index.html`. The illustrated release embeds the CheifBench illustrations in `web/media`. No external assets or application server are required.

## Build

Use Python 3.10+ from the repository root. `python3 web/build.py` rebuilds the art-free version. `python3 web/build.py --illustrated --out ../CheifBench-release/index.html` builds the illustrated site outside the source tree. Test that exact file before copying it into a separate `gh-pages` checkout. Publish only the tested HTML and empty `.nojekyll`, not the build folder. Compressed data is readable: review both the inputs and the decoded payload before release.

## Checks

Run `python3 web/test_site.py`. Run `node web/browser.cjs` against the output with Playwright Core 1.66.1 on NODE_PATH and Chrome installed (`CHROME` overrides the executable). Set `ILLUSTRATED=1` and pass `../CheifBench-release/index.html` as the first argument to exercise the illustrated version. Set `SHOTS` to an existing screenshot folder for viewport captures. The browser suite uses offline file URLs, no development port.

## Evidence

The rankings are taken directly from `rankings/standings.csv`. Screen order comes from `results/atlas/screen-38.csv`. Only clean, complete cloud routes appear in the leaderboards; use Lab notes for the archive including caveats. The local history plot orders phases using `history.json`: earliest observed assignment start per setup/phase, minute precision, Chicago time. The dates were extracted from archived measurement receipts after checking task, seed, accepted flag and elapsed time against all 3,080 exported outcomes. No logs or prompts are needed at runtime. A repeated assignment isn't another independent case. The displayed driver is a dated inventory reading, not inferred run telemetry.

Font sources: Fontsource variable Manrope and Space Grotesk Latin subsets. Their OFL notices are in `media` and in both pages via Font licenses.

Run `node web/arena-test.cjs` with the same NODE_PATH, file argument and optional SHOTS directory to test comparisons, share cards, team filters, hardware, cost scenarios, history and responsive layouts. Use a different screenshot directory for each edition. Run `python3 challenge/test_runner.py` to check the offline scorer.

## Code Duel

Run `python3 coding/test_report.py` at repository root before building. The site embeds the prompts, sanitized attempt ledger and paired summary from `coding/`. It does not embed or execute the model-written Python. The illustrated edition links back to the frozen protocol and replay instructions. Run the browser suites against both editions; verify the Code Duel card and the original Relay 12 independently.

## Qwen4 budget sweep

Run `python3 budget/compare.py | cmp - budget/summary.json` before building. The site embeds the 96 numeric receipts and the derived summary. No local answer directory or reasoning text is needed.

## Code Duel 03

Run `python3 headroom/trial.py --verify headroom` to validate the published summary. The `#arena/headroom` view embeds the receipts and summary only. The browser suite checks all three comparisons against the 32K control.
