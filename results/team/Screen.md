# Strix Halo · 38-task coding screen

Verified against saved receipts and the original harness and task fingerprints. No training, parameter changes or latent communication.

| Metric | Standard Q8 | Q8/Q4 team |
|---|---:|---:|
| All tasks | 35/38 | 35/38 |
| Implementations | 10/10 | 9/10 |
| Reviews | 17/20 | 18/20 |
| Evidence | 8/8 | 8/8 |
| Initial block | 15/16 | 15/16 |
| Additional screen | 20/22 | 20/22 |
| Active minutes | 75.4 | 160.5 |
| Accepted per hour | 27.8 | 13.1 |
| Output tokens | 122,444 | 200,503 |
| Task-level cap failures | 1 | 3 |

## Token cost by role

| Role | Calls | Output tokens | Capped replies |
|---|---:|---:|---:|
| standard | 211 | 122,444 | 1 |
| planner | 38 | 9,036 | 5 |
| worker | 152 | 73,889 | 67 |
| reviewer | 118 | 117,578 | 3 |

A capped internal suggestion is not necessarily a failed task. Generated tokens include all model calls. The reviewer also integrates the code and performs tool calls.

## Coverage and timing

This is the 38-task screen, not all 144 assignments in the extended matrix. The two arms used identical tasks, graders and seeds. Two workspaces ran in parallel except the interrupted standard blind01 case, which resumed alone. The completed blind10 result was preserved. Standard Q8 was cloned to a private socket for the first 16. The remaining 22 used the already-loaded normal model after verifying matching launch options and preset, without restarting the service. The team ran on private sockets. Timing is active wall time including in-task cooldowns and all agent calls, excluding model swaps, service startup and idle gaps. For the 22-task continuation only, benchmark CPU admission/resume was raised to 95°C and soft hold to 96°C, with the 97°C CPU hard stop retained. The last 21 used GPU hold/resume/abort at 92/85/95°C, a cooldown clock starting after active requests finish, a 16 GiB available-memory floor and a 30-second sustained full PSI threshold above 10%. Hardware load and cooling differed across runs; do not attribute the entire timing difference to coordination.

Other slots active at 0 monitoring samples in the continuation. No normal model process was replaced.

## Unaccepted assignments

standard: `review1` (grader rejected), `blind01` (token_cap), `blind22` (grader rejected).
swarm: `radio` (token_cap), `blind03` (token_cap), `blind31` (token_cap).
