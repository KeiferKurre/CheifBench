# Test hardware & software

[CheifBench](../README.md) / [Methods](../METHODOLOGY.md) / [Data](../results/README.md)

**A machine inventory is not a run log.** The dates below distinguish direct system checks from settings recovered from a benchmark. A driver listed on a different date is context, not proof that every run used it. Device names replace hostnames.

| System | Processor and memory | Accelerators | OS and driver record |
|---|---|---|---|
| RTX-3090 · coding and repair | Ryzen 9 5950X, 16C/32T, 4 × 16 GiB DDR4 at 3000 MT/s. MSI MEG X570 GODLIKE, BIOS 1.D0 | Two RTX 3090s installed, 24,576 MiB each. **One GPU used**; no pooled VRAM. Inventory power limit 449.98 W per board, not measured draw. | 29 Dec 2026 · Windows 10 Pro x64 10.0.19045, NVIDIA **621.47**, live CIM and `nvidia-smi`. DDR4-3000 independently recorded at the Dec 22 campaign. |
| Strix-Halo · team, scaling, CPU speech | AMD Ryzen AI Max+ 395, 16C/32T, 128 GB unified; system and GPU share memory | Radeon 8060S (gfx1151), AMDGPU, RADV Vulkan; CPU only for Pocket | 29 Dec 2026 · Arch / Omarchy 4.6.3-1, Linux 7.3.11-1-omarchy, Mesa **26.3.1-arch1.3**, Mesa and vulkan-radeon packages 1:26.3.1-3, Vulkan API 1.4.363, loader 1.4.363.0-1, AMD firmware package 20261124-1. Live OS, package and Vulkan queries. |
| Multi-GPU · language, retrieval, speech | Intel Core i9-9900K, 64 GB, Gigabyte Z390 AORUS ULTRA-CF | RTX 3060 12 GB for rerankers and the Whisper repeat; RTX 2080 Ti 11 GB for Dory; RTX 3060 Ti 8 GB for the speech service. Earlier speech runs vary by row. | Windows 10 Pro build 19045, NVIDIA **621.47** recorded 8 Dec 2026; board recorded 21 Dec. Offline at export, not reconfirmed. |
| Hosted | Provider-managed | Not disclosed by these trials | No GPU or driver inferred from the local client. Request labels and response identity are different fields. |

## Run-specific settings

**Single-board repair, 22–23 Dec.** 65,536 requested tokens per slot, 4,096 output limit. [Case manifest](repair-cases.json) maps configurations to artifacts; [weight fingerprints](repair-weights.csv) record bytes and SHA-256 from the campaign, not a new download. Check the build column in [configurations](../results/repair/configurations.csv) before making comparisons.

| Engine | Recorded setup |
|---|---|
| llama.cpp b13595 | Windows CUDA 13.5 build, revision `3f463db4e`; no split, 1536 MiB fit margin, flash attention, Q8 K/V, separate slots, lazy MoE. |
| Basalt-Ampere v0.10.0-ampere.1 | SM86; installation record reports CUDA 13.5.1 cuBLAS libraries. Repair preset: INT8 KV, speculation 0 or 16, 8192 MiB host reserve. The later league used other depths. |
| Strata 0.2.37 / engine 0.1.84 | Plan checks only. A valid plan is not timed inference. |

**Coding league, 23–26 Dec.** [Phase records](../results/league/phases.csv) give the label, seed, active width, draft depth, lazy setting and cap. The [candidate manifests](league-presets.json) add recorded model files, hashes, shell controls and overrides for 36 configurations. Six earlier controls (`low`, `medium`, `high`, `qbase`, `qcpp`, `glimmer`) use the phase labels, not a guessed weight hash. For `sample=nv` the harness specified temperature 1, top-p 0.95, top-k 0, min-p 0, repetition penalty 1. `sample=noema` specified temperature 1, top-p 0.95 and top-k 20. Missing overrides do not imply greedy decoding. Requested options do not prove that a backend applied them.

**Team experiment, 26 Dec.** Strix Halo llama.cpp fork `9091df3`, Qwen4 35B A3B. [Role manifest and revision](team.json). The Q8 baseline had six 262,144-token slots available, not six active jobs. In the team arm Q8 served planning and integration in two 131,072-token slots; Q4 served four 8,192-token workers. Separate KV, Q8_0 keys and values, flash attention, batch 512, microbatch 256, MTP depth 3 for both team roles, temperature 1.0. The [Dec 21 draft cap comparison](../results/team/draft-scaling.md) used depth **2** and a different workload.

**Language and speech.** [Reranker checkpoints and peak memory](../results/language/rerankers.md) include pinned revisions. Dec 28: selective Whisper Base/Medium English on the 3060 versus TinyASR on single-thread WebAssembly, Node 26.13.1, greedy English. Dec 29: `kyutai/pocket-tts-without-voice-cloning` English 2026-10 (`a7056f50`), FP32, Python 3.12, Torch 2.10.0+cpu, one intra-op and one inter-op thread. [Package versions](speech-packages.txt) describe the local speech environment, not the remote service. The original wheel path is replaced by its version.

## Limits on reproduction

Exact historical driver versions, background load, board firmware, power states, model revisions and sampler values were not captured for every row. The data supports re-scoring the exported outcomes, not bit-for-bit reconstruction of every run. No live benchmark, driver update or fresh model inference was performed to assemble this snapshot.

## Overnight · 30 December 2026

[Speech and CAD](../results/overnight/README.md) used the multi-GPU speech system above (RTX 3060 FP16 for selective Whisper; CPU INT8 for both alternatives) and the RTX 3090 coding system. The CAD GPU worker reported RTX 3090, Torch 2.14.1+cu130, Transformers 5.21.0 and BF16. The CPU edit worker reported no GPU, Torch 2.8.0+cpu, Transformers 4.53.3 and FP32. The GPU run stopped on a placement guard; do not infer isolation or use these timings for hardware rankings. The dated driver inventory above is not a run-time driver capture.
