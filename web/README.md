# CheifBench web edition

`python3 web/build.py` rebuilds **only `docs/index.html`**, the art-free edition. The committed CSVs and study files are the data source. There is no application server, telemetry, remote font request or client API. Open in a recent browser supporting DecompressionStream. The public bundle includes readable source results even where compressed; review the data itself before every release. Never serve the repository root or a preview folder.

`python3 web/build.py --illustrated --out ../CheifBench-preview/index.html` creates the separate private review version. Do not deploy its output, images, artwork history or the web source tree. The public release branch must contain only a verified art-free `index.html` and `.nojekyll` and must never be based on the private branch.

## Checks

Run `python3 web/test_site.py`. Run `node web/browser.cjs` against the output with Playwright Core 1.66.1 on NODE_PATH and Chrome installed (`CHROME` overrides the executable). Set `ILLUSTRATED=1` and pass `../CheifBench-preview/index.html` as the first argument to exercise the private version. Set `SHOTS` to an existing screenshot folder for viewport captures. The browser suite uses offline file URLs, no development port.

## Evidence

The rankings are taken directly from `rankings/standings.csv`. Screen order comes from `results/atlas/screen-38.csv`. Only clean, complete cloud routes appear in the leaderboards; use Lab notes for the archive including caveats. The local history plot orders phases using `history.json`: earliest observed assignment start per setup/phase, minute precision, Chicago time. The dates were extracted from archived measurement receipts after checking task, seed, accepted flag and elapsed time against all 3,080 exported outcomes. No logs or prompts are needed at runtime. A repeated assignment isn't another independent case. The displayed driver is a dated inventory reading, not inferred run telemetry.

Font sources: Fontsource variable Manrope and Space Grotesk Latin subsets. Their OFL notices are in `media` and in both pages via Font licenses.