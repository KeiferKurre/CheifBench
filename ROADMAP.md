# CheifBench roadmap

[Current release](CHANGELOG.md) · [Request a benchmark](https://github.com/KeiferKurre/CheifBench/issues/new?template=request.yml) · [Discuss methods](https://github.com/KeiferKurre/CheifBench/discussions)

## Now · v1.4

- [Overnight specialist results](results/overnight/README.md): three speech systems, five CAD setups and two separate CAD tests.

- [Code Duel 03](headroom/README.md): compare smaller generation caps against 32K on four fresh tasks.

- [Qwen4 budget sweep](budget/README.md): compare generation caps and reasoning modes on the original Code Duel tasks.

- Inspect [Code Duel 01](coding/README.md): matched, single-turn coding on fresh assignments with repeated attempts, per-task intervals and a common sandbox grader.

- Compare shared assignments, review handoffs and solo vs team outcomes in the [Arena](https://keiferkurre.github.io/CheifBench/#arena/team).
- Inspect tested configurations and failure cases, estimate costs and export comparison cards.
- Run the [Relay 12 pilot](challenge/README.md) and submit public receipts for review.

## Next experiments

- Validate generated CAD source in isolation before reporting geometry or printability.

1. **Test repository-level fixes.** Use matched tool budgets and fresh repositories, with more independent jobs before recommending a default generation limit.
2. **Reviewer value.** Rotate reviewers on the same blinded submissions. Publish rescues, lost passes, functional regressions, time and energy against a no-review control.
3. **Version tracking.** Change one driver, engine or model revision at a time on the same hardware. Preserve a dated before/after manifest and publish null results, too.
4. **Hardware coverage.** Reproduce community submissions across memory tiers. Record separate wall-meter and board energy, service fees and failures.

These are planned experiments, not measured results or a release schedule. Community requests inform the order.
