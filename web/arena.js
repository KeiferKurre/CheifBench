// Only the selected evidence set supplies both halves of a comparison.
const modes = {
  team: [
    "Hive Arena",
    "Hive <em>Arena</em>",
    "queen",
    "Queen Bee",
    "Do a planner and reviewer help, or just change which jobs fail?",
  ],
  battle: [
    "Head-to-head",
    "Head <em>to head</em>",
    "build",
    "LTT",
    "Two setups. Only the assignments they actually shared.",
  ],
  overnight: [
    "Overnight tests",
    "Speech <em>&amp; CAD</em>",
    "evidence",
    "Professor",
    "Which recognizer kept the names? Did the generated trays meet the dimensions?",
  ],
  headroom: [
    "Code Duel 03",
    "Token <em>headroom</em>",
    "speed",
    "Race engineer",
    "Can a smaller generation budget match 32K on four fresh Python jobs?",
  ],
  budget: [
    "Token budgets",
    "Token <em>budgets</em>",
    "gamer",
    "Gamer",
    "Does more room to reason help Qwen4 deliver working code?",
  ],
  coding: [
    "Code Duel",
    "Code <em>Duel</em>",
    "gamer",
    "Gamer",
    "Local vs cloud. Four Python jobs, three attempts each, no second chances within an attempt.",
  ],
  relay: [
    "Relay 12",
    "Local <em>vs cloud</em>",
    "overall",
    "Professor",
    "One identical packet, twelve checks. A pilot, not a new ranking.",
  ],
  gpu: [
    "GPU finder",
    "What <em>fits?</em>",
    "gamer",
    "Gamer",
    "Look up tested hardware, not an estimate of what might fit.",
  ],
  cost: [
    "Cost per pass",
    "Cost <em>per pass</em>",
    "finance",
    "Wall Street",
    "Count the electricity and fees for the misses, too.",
  ],
  reports: [
    "Report cards",
    "Model <em>reports</em>",
    "evidence",
    "Professor",
    "Find a role for a model and the cases to double-check.",
  ],
  history: [
    "History",
    "Run <em>history</em>",
    "speed",
    "Lab notebook",
    "Track changes on shared tasks. A later run is not always an upgrade.",
  ],
  misses: [
    "Hall of Shame",
    "Hall of <em>Shame</em>",
    "review",
    "Detective",
    "A closer look at the misses, with the evidence attached.",
  ],
  submit: [
    "Submit a run",
    "Join <em>the lab</em>",
    "lab",
    "Community",
    "Run Relay 12 yourself. Check the score before you share it.",
  ],
};
function route() {
  const [, key, ...args] = location.hash.split("/");
  return [Object.hasOwn(modes, key) ? key : "team", ...args];
}
function arenaMeta() {
  const [label, title, pic, role, desc] = modes[route()[0]];
  return [
    D?.publicEdition ? "CheifBench / " + label : role + " Calli  /  " + label,
    title,
    desc,
    pic,
    [],
  ];
}
const sum = (arr, fn) => arr.reduce((s, r) => s + Number(fn(r)), 0);
const localList = () => collection("local", "screen");
const cloudList = () => collection("cloud", "overall");
const choose = (k, label, list, value) =>
  field(
    k,
    label,
    list.map((r) => [r.id, r.name]),
    value,
  );
const source = (path, title = "View evidence") =>
  D.publicEdition
    ? `<small>${esc(path)}</small>`
    : `<a href="${repo}/blob/main/${path}">${esc(title)} ↗</a>`;
const proof = (p) =>
  `<p class="fine">${source(p)} · <a href="#methods">How we score</a></p>`;
const card = (tag, body) =>
  `<section class="slab"><div class="eyebrow">${esc(tag)}</div>${body}</section>`;
function arena() {
  const [mode, ...args] = route();
  $("#work").innerHTML =
    `<section id="arena"><div class="switcher">${Object.entries(modes)
      .map(
        ([k, [label]]) =>
          `<a href="#arena/${k}" ${mode === k ? 'aria-current="page"' : ""}>${label}</a>`,
      )
      .join("")}</div><div id="ar-${mode}"></div></section>`;
  const node = $("#ar-" + mode);
  ({
    battle,
    team,
    overnight,
    headroom,
    budget,
    coding,
    relay,
    gpu,
    cost,
    reports,
    history: timeline,
    misses,
    submit,
  })[mode](node, ...args);
}
const keyFor = (r) => JSON.stringify([r.phase, r.kind, r.task, r.seed]);
function matches(left, right) {
  const b = new Map(
    D.jobs.filter((r) => r.setup === right).map((r) => [keyFor(r), r]),
  );
  return D.jobs
    .filter((r) => r.setup === left && b.has(keyFor(r)))
    .map((r) => ({
      item: r.task,
      group: r.kind + " · " + r.phase + " · " + r.seed,
      a: +r.accepted,
      b: +b.get(keyFor(r)).accepted,
      n: 1,
    }));
}
function duel(a, b, cloud) {
  if (!cloud) return matches(a.id, b.id);
  const packets = (name) =>
    D.packets.filter((p) => p.Model === name && p.Passed !== "");
  return packets(a.name).flatMap((x) => {
    const y = packets(b.name).find(
      (r) => x.Packet === r.Packet && x.Possible === r.Possible,
    );
    return y
      ? [
          {
            item: x.Packet,
            group: "Packet · " + x.Possible + " checks",
            a: +x.Passed,
            b: +y.Passed,
            n: +x.Possible,
            ta: x.Seconds,
            tb: y.Seconds,
          },
        ]
      : [];
  });
}
function battle(node, division = "local", left, right) {
  const cloud = division === "cloud",
    list = cloud ? cloudList() : localList(),
    a = list.find((r) => r.id === left) || list[0],
    b =
      list.find((r) => r.id === right && r !== a) ||
      list.find((r) => r.id === (cloud ? "c1" : "q5b") && r !== a) ||
      list.find((r) => r !== a),
    data = duel(a, b, cloud);
  node.innerHTML = `<div class="pick">${field(
    "division",
    "Test set",
    [
      ["local", "Local · coding"],
      ["cloud", "Cloud · packets"],
    ],
    cloud ? "cloud" : "local",
  )}${choose("player", "Side A", list, a.id)}${choose(
    "rival",
    "Side B",
    list.filter((r) => r !== a),
    b.id,
  )}</div><div id="scoreline"></div>`;
  $("#division").onchange = (e) =>
    (location.hash = "arena/battle/" + e.target.value);
  for (const id of ["player", "rival"])
    $("#" + id).onchange = () =>
      (location.hash = `arena/battle/${cloud ? "cloud" : "local"}/${$("#player").value}/${$("#rival").value}`);
  const note = cloud
    ? "Clean routes only. Counts per packet, not individual check identities. Times are per packet."
    : `Matched by phase, task, kind and seed. Output caps: ${a.raw.Cap || "unreported"} vs ${b.raw.Cap || "unreported"}. Setup and runtime can differ.`;
  scoreline(
    data,
    [a.name, b.name],
    cloud ? "Cloud · packets" : "Local · shared assignments",
    note,
    cloud
      ? "results/atlas/packet-detail.csv"
      : "results/league/assignments.csv",
    "build",
  );
}
function scoreline(data, names, label, note, path, pic) {
  const total = sum(data, (r) => r.n);
  if (!total) {
    $("#scoreline").textContent = "No shared evidence.";
    return;
  }
  const scores = ["a", "b"].map((k) => sum(data, (r) => r[k])),
    different = data.filter((r) => r.a !== r.b),
    packets = data.some((r) => r.ta != null);
  const summary = packets
    ? `${data.length} shared packets · ${different.length} with different scores`
    : `${data.filter((r) => r.a && r.b).length} both passed · ${data.filter((r) => r.a && !r.b).length} A only · ${data.filter((r) => r.b && !r.a).length} B only · ${data.filter((r) => !r.a && !r.b).length} both missed`;
  $("#scoreline").innerHTML =
    `<div class="duel">${names.map((name, i) => card(i ? "B" : "A", `<h3>${esc(name)}</h3><strong>${scores[i]}/${total}</strong><div class="meter"><i style="width:${(100 * scores[i]) / total}%"></i></div>`)).join("")}</div><div class="strip"><div><b>${summary}</b><p>${esc(note)}</p></div><button class="btn" id="shareCard">${ico("export")} Save PNG</button></div><div class="strip"><h2>Score sheet</h2><label><input type="checkbox" id="delta"> Differences only</label></div><div id="ledger"></div>${proof(path)}`;
  const draw = () => {
    const shown = $("#delta").checked ? different : data;
    $("#ledger").innerHTML = shown.length
      ? grid(
          ["Task", "Context", "A", "B"],
          shown.map((r) => [
            r.item,
            r.group,
            ...["a", "b"].map((k) =>
              packets
                ? `${r[k]}/${r.n} · ${r["t" + k]}s`
                : r[k]
                  ? "Pass"
                  : "Miss",
            ),
          ]),
        )
      : "<p>No differences recorded.</p>";
  };
  draw();
  $("#delta").onchange = draw;
  $("#shareCard").onclick = () =>
    share(names, scores, total, label, summary, pic);
}
async function share(names, scores, total, label, summary, pic) {
  await document.fonts.ready;
  const c = document.createElement("canvas");
  c.width = 1440;
  c.height = 810;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#110d25";
  ctx.fillRect(0, 0, 1440, 810);
  if (ART[pic]) {
    const img = new Image();
    img.src = ART[pic];
    await img.decode();
    ctx.drawImage(img, 630, 0, 1016, 810);
    const g = ctx.createLinearGradient(630, 0, 1310, 0);
    g.addColorStop(0, "#110d25");
    g.addColorStop(0.42, "#110d25de");
    g.addColorStop(1, "#110d2520");
    ctx.fillStyle = g;
    ctx.fillRect(630, 0, 810, 810);
  }
  function ink(text, y, size, color = "#f8f5ff", width = 824, x = 72) {
    while (size > 17) {
      ctx.font = `700 ${size}px Space, sans-serif`;
      if (ctx.measureText(text).width <= width) break;
      size--;
    }
    ctx.fillStyle = color;
    ctx.fillText(text, x, y, width);
  }
  ink("CheifBench", 100, 66, "#ffcf78");
  ink(label.toUpperCase(), 160, 27, "#c5b3fe");
  names.forEach((name, i) => {
    ink((i ? "B   " : "A   ") + name, 250 + i * 172, 36);
    ink(
      `${scores[i]} / ${total}`,
      335 + i * 172,
      78,
      i ? "#66e2cf" : "#ffcf78",
    );
  });
  ink(summary, 598, 26);
  if (route()[0] === "coding") {
    const empty = D.duel.rows.filter(
      (r) => r.track === "local" && r.finish === "length" && !r.answer_bytes,
    ).length;
    ink(
      `${empty} local runs hit the 4,096-token limit with no code. Cloud cap unknown.`,
      642,
      23,
      "#ffcf78",
    );
  }
  if (route()[0] === "budget")
    ink(
      "Qwen4 35B A3B · 16K reasoning ceiling · shared local server",
      642,
      23,
      "#ffcf78",
    );
  if (route()[0] === "headroom")
    ink(
      "No length stops · 16K reasoning ceiling · four jobs × three runs",
      642,
      23,
      "#ffcf78",
    );
  ink("DEC 2026   /   v1.4.0", 689, 21, "#bfabff");
  ink("keiferkurre.github.io/CheifBench/", 744, 29);
  const a = document.createElement("a");
  a.download = "CheifBench-" + route()[0] + ".png";
  a.href = c.toDataURL("image/png");
  a.click();
}
function headroom(node, choice) {
  const { rows, summary } = D.headroom,
    table = summary.table;
  const details = {
    cache: "Cache expiry",
    patches: "Text edits",
    crates: "Crate packing",
    grants: "Grant allocation",
  };
  const control = table.find((x) => x.cap === 32768),
    options = table.filter((x) => x !== control);
  const a =
    options.find((x) => String(x.cap) === choice) ||
    options.find((x) => x.cap === 20480);
  const lab = (x) =>
    `${x.cap / 1024}K · ${x === control ? "control" : "candidate"}`;
  const matched = rows
    .filter((r) => r.cap === a.cap)
    .sort(
      (x, y) =>
        summary.task_order.indexOf(x.task) -
          summary.task_order.indexOf(y.task) || x.repeat - y.repeat,
    )
    .map((x) => [
      x,
      rows.find(
        (y) =>
          y.cap === control.cap && x.task === y.task && x.repeat === y.repeat,
      ),
    ]);
  const pairs = matched.map(([x, y]) => ({
    item: details[x.task],
    group: `Run ${x.repeat} · ${x.passed}/64 vs ${y.passed}/64`,
    a: +(x.status === "pass"),
    b: +(y.status === "pass"),
    n: 1,
  }));
  const deltas = summary.task_order
    .map((k, i) => [details[k], a.tasks[i] - control.tasks[i]])
    .filter(([name, d]) => d)
    .map(([name, d]) => name + ": " + (d > 0 ? "+" : "") + d)
    .join(" · ");
  node.innerHTML = `<div class="strip"><h2>Code Duel 03 · Qwen4 35B A3B</h2><a href="#arena/budget">Previous budget sweep →</a></div>
  <p><b>20K, 24K and 32K tied at 11/12.</b> The two smaller settings lost a crate-packing pass and gained a grant-allocation pass. Only 32K met the rule set before testing: match or exceed the control on every job, pass each job at least once and avoid blank or truncated responses.</p>
  <div class="pick">${field(
    "head-cap",
    "Compare against 32K",
    options.map((x) => [String(x.cap), lab(x)]),
    String(a.cap),
  )}</div><div id="scoreline"></div>
  <section id="headroom-matrix"><h2>Which jobs changed?</h2><p>Each cell counts passes out of three. A pass requires all 64 checks. The control is a reference, not a proven minimum.</p>
  ${grid(
    [
      "Cap",
      "Overall",
      "Cache",
      "Text edits",
      "Packing",
      "Grants",
      "Gained",
      "Lost",
    ],
    table.map((x) => [
      lab(x),
      x.passes + "/12",
      ...x.tasks.map((n) => n + "/3"),
      x.vs_control.gained,
      x.vs_control.lost,
    ]),
  )}</section>
  <h2>Did any answer run out of room?</h2><p>No. All 48 attempts returned code and stopped normally. The longest used 17,064 tokens, below the smallest cap. All six misses were wrong answers. The data cannot tell us that a larger cap caused the score differences.</p>
  ${grid(
    [
      "Cap",
      "Median tokens",
      "Median reasoning",
      "Peak tokens",
      "Reached 16K reasoning",
      "Median client s",
    ],
    table.map((x) => [
      x.cap / 1024 + "K",
      x.median_tokens,
      x.median_reasoning_tokens,
      x.max_tokens_used,
      x.ceiling + "/12",
      x.median_seconds.toFixed(1),
    ]),
  )}
  <details id="headroom-log" data-cap="${a.cap}"><summary>Paired attempts · ${a.cap / 1024}K vs 32K</summary>${grid(
    [
      "Task",
      "Repeat",
      "Checks A / B",
      "Tokens A / B",
      "Seconds A / B",
      "First missed case A / B",
    ],
    matched.map(([x, y]) => [
      details[x.task],
      x.repeat,
      `${x.passed} / ${y.passed}`,
      `${x.tokens} / ${y.tokens}`,
      `${x.seconds} / ${y.seconds}`,
      `${x.first_miss ?? "–"} / ${y.first_miss ?? "–"}`,
    ]),
  )}</details>
  <p class="fine">K = 1,024 generated tokens including reasoning. Reasoning was on with a 16,384-token ceiling. Up to three requests ran concurrently. Timings include queueing. These four new tasks are separate from Duels 01 and 02. ${source("headroom/PROTOCOL.md", "Frozen rule")} · ${source("headroom/prompts.json", "Prompts")} · ${source("headroom/receipts.json", "48 receipts")}</p>`;
  $("#head-cap").onchange = (e) =>
    (location.hash = "arena/headroom/" + e.target.value);
  scoreline(
    pairs,
    [lab(a), lab(control)],
    "Code Duel 03 · Qwen4 · reasoning on",
    `Compared with 32K: ${deltas}. No length stops or blanks.`,
    "headroom/README.md",
    "speed",
  );
}
function budget(node, left, right) {
  const { rows, summary } = D.budget;
  const groups = summary.table,
    id = (x) => x.cap + "-" + (x.thinking ? "on" : "off"),
    label = (x) => `${x.cap / 1024}K · reasoning ${x.thinking ? "on" : "off"}`;
  const def = (v, d) =>
    groups.find((x) => id(x) === v) || groups.find((x) => id(x) === d);
  const a = def(left, "4096-on");
  let b = def(right, "32768-on");
  if (a === b) b = def(null, id(a) === "32768-on" ? "4096-on" : "32768-on");
  const taskNames = {
    stock: "Inventory replay",
    slots: "Meeting finder",
    trips: "Ticket planner",
    rota: "Crew dispatch",
  };
  const get = (x) =>
    rows
      .filter((r) => id(r) === id(x))
      .sort(
        (p, q) =>
          Object.keys(taskNames).indexOf(p.task) -
            Object.keys(taskNames).indexOf(q.task) || p.repeat - q.repeat,
      );
  const l = get(a),
    r = get(b);
  const describe = (x) =>
    x.answer_bytes === 0
      ? "Blank"
      : x.status === "pass"
        ? "Pass"
        : x.status === "wrong"
          ? `${x.passed}/64`
          : x.status === "size"
            ? "Oversize"
            : x.status;
  const pairs = l.map((x) => {
    const y = r.find((z) => z.task === x.task && z.repeat === x.repeat);
    return {
      item: taskNames[x.task],
      group: `Run ${x.repeat} · ${describe(x)} / ${describe(y)}`,
      a: +(x.status === "pass"),
      b: +(y.status === "pass"),
      n: 1,
    };
  });
  const opts = (g) => g.map((x) => [id(x), label(x)]);
  node.innerHTML = `<div class="strip"><h2>Code Duel 02 · Qwen4 35B A3B</h2><a href="#arena/coding">Original local vs cloud test →</a></div>
  <p>At 32K with reasoning on, Qwen4 passed 10 of 12 attempts. At 4K, 8K and 16K with reasoning on, it passed four each. All runs used the same four Python jobs, repeated three times.</p>
  <div class="pick">${field("budgetA", "A · baseline", opts(groups), id(a))}${field("budgetB", "B · comparison", opts(groups.filter((x) => x !== a)), id(b))}</div>
  <div id="scoreline"></div>
  <section id="matrix"><h2>All eight settings</h2><p>Each job shows passes out of three. A blank is a request that returned no visible code. A length stop can still return code.</p>
  ${grid(
    [
      "Allowance",
      "Passed",
      "Inventory",
      "Meetings",
      "Trips",
      "Dispatch",
      "Blank",
      "Length stop",
      "Median seconds",
      "Median tokens",
      "Reasoning tokens¹",
    ],
    groups.map((x) => [
      label(x),
      x.passes + "/12",
      ...Object.keys(taskNames).map((k) => x.tasks[k] + "/3"),
      x.blank,
      x.length,
      x.median_seconds.toFixed(1),
      x.median_tokens,
      x.median_reasoning_tokens,
    ]),
  )}
  <p class="fine">¹ Median reported reasoning tokens. K means 1,024 total generation tokens, not context size. The server’s separate reasoning limit was 16,384. Five 32K responses used that entire reasoning budget and then delivered code. Three passed.</p></section>
  <details id="budget-log" data-chosen="${id(b)}"><summary>Attempt log · B · ${label(b)}</summary>${grid(
    [
      "Job",
      "Run",
      "Verdict",
      "Checks",
      "Finish",
      "Tokens",
      "Reasoning",
      "Bytes",
      "Seconds",
    ],
    r.map((x) => [
      taskNames[x.task],
      x.repeat,
      describe(x),
      x.passed + "/64",
      x.finish,
      x.tokens,
      x.reasoning_tokens,
      x.answer_bytes,
      x.seconds,
    ]),
  )}</details>
  <p class="fine">This is a repeat on public tasks, not a blind test. Up to three requests shared the server. Timings include queueing; do not compare them with the original serial trial. ${source("budget/README.md", "Full report")} · ${source("budget/PROTOCOL.md", "Protocol")} · ${source("budget/receipts.json", "96 receipts")}</p>`;
  function update() {
    let next = $("#budgetA").value,
      other = $("#budgetB").value;
    if (next === other) other = id(a);
    location.hash = "arena/budget/" + next + "/" + other;
  }
  $("#budgetA").onchange = $("#budgetB").onchange = update;
  scoreline(
    pairs,
    [label(a), label(b)],
    "Qwen4 · Code Duel 02 · 4 jobs × 3 runs",
    `Blank answers: ${a.blank} vs ${b.blank}. Median client time: ${a.median_seconds.toFixed(1)}s vs ${b.median_seconds.toFixed(1)}s. Reasoning had a separate 16,384-token limit.`,
    "budget/README.md",
    "gamer",
  );
}
function coding(node) {
  const { rows, summary, prompts } = D.duel;
  const { local, cloud } = summary.routes;
  const titles = {
    stock: "Inventory replay",
    slots: "Meeting finder",
    trips: "Ticket planner",
    rota: "Crew dispatch",
  };
  const records = rows
    .filter((r) => r.track === "local")
    .map((a) => {
      const b = rows.find(
        (r) =>
          r.track === "cloud" && r.task === a.task && r.repeat === a.repeat,
      );
      return {
        item: titles[a.task],
        group: `Run ${a.repeat} · ${a.client_s}s / ${b.client_s}s`,
        a: +(a.status === "pass"),
        b: +(b.status === "pass"),
        n: 1,
      };
    });
  const perTask = (x) => `${x.passes}/3 · ${x.interval_pct.join("–")}%`;
  const capNote = ["local", "cloud"]
    .map((t) => {
      const group = rows.filter(
        (r) => r.track === t && ["length", "max_tokens"].includes(r.finish),
      );
      return `${t}: ${group.length} hit the limit, ${group.filter((r) => r.answer_bytes === 0).length} with no code`;
    })
    .join(" · ");
  const explanation = `Only 64/64 checks earns a pass. Median client time: ${local.median_s == null ? "n/a" : local.median_s.toFixed(2) + "s"} local vs ${cloud.median_s == null ? "n/a" : cloud.median_s.toFixed(2) + "s"} hosted. Local generation was capped at 4,096 tokens including reasoning; the cloud cap was undisclosed. Finish reports — ${capNote}. Not a model speed ranking.`;
  node.innerHTML = `<div class="strip"><h2>01 · Matched Python assignments</h2><a href="#arena/budget">Explore Qwen4 token budgets →</a><a href="#arena/relay">Original Relay 12 pilot →</a></div>
 <div id="scoreline"></div>
 <section id="code-scores"><h2>How often did the code work?</h2>
 <p>Passes and 95% Wilson intervals by assignment. Three attempts give wide ranges. Distinct responses count unique text, including empty output. Repeats may be identical, so these are descriptive, not independent estimates.</p>
 ${grid(
   ["Assignment", "Local", "Cloud", "Distinct responses · A / B"],
   Object.entries(summary.tasks).map(([k, v]) => [
     titles[k],
     perTask(v.local),
     perTask(v.cloud),
     v.local.distinct_sources + " / " + v.cloud.distinct_sources,
   ]),
 )}</section>
 <section id="repeat-delta"><h2>Pass difference by repeat</h2><p>Cloud minus local on the same job. +1 means only hosted passed, −1 means only local passed, and 0 means both had the same verdict.</p>${grid(
   ["Job", "Run 1", "Run 2", "Run 3"],
   Object.entries(titles).map(([key, name]) => [
     name,
     ...[1, 2, 3].map((i) => {
       const p = summary.paired.find(
         (row) => row.task === key && row.repeat === i,
       );
       return p.cloud_minus_local > 0
         ? "+1"
         : p.cloud_minus_local < 0
           ? "−1"
           : "0";
     }),
   ]),
 )}</section>
 <details id="attempts-log"><summary>Attempt log · checks, timing and failures</summary>
 <p>All times are end-to-end client seconds, excluding grading. A first miss refers to the numbered fixture. An execution failure, timeout or invalid response earns zero checks.</p>
 ${grid(
   [
     "Assignment",
     "Attempt",
     "Route",
     "Checks",
     "Verdict",
     "First miss",
     "Seconds",
     "Finish",
   ],
   rows.map((r) => [
     titles[r.task],
     r.repeat,
     r.track,
     r.passed + "/" + r.total,
     ["length", "max_tokens"].includes(r.finish) && r.answer_bytes === 0
       ? "Limit · no code"
       : r.status,
     r.first_miss ?? "—",
     r.client_s,
     r.finish,
   ]),
 )}</details>
 <details id="task-spec"><summary>Read the exact prompts</summary><p>${esc(prompts.system)}</p>${Object.entries(
   prompts.tasks,
 )
   .map(([k, s]) => `<h3>${titles[k]}</h3><p>${esc(s)}</p>`)
   .join("")}</details>
 <p class="fine">One turn, no tools or feedback. Python 3.14 · isolated grading · 8,192-byte answer limit. These assignments are separate from the historical league and from Relay 12. ${source("coding/PROTOCOL.md", "Frozen protocol")} · ${source("coding/receipts.json", "Receipts")}</p>`;
  scoreline(
    records,
    ["Local · " + local.model, "Cloud · " + cloud.model],
    "Code Duel 01 · Python · 4 jobs × 3 runs",
    explanation,
    "coding/README.md",
    "gamer",
  );
}
function relay(node) {
  const { local: a, cloud: b, key, questions } = D.relay;
  node.innerHTML = `<div class="strip"><h2>Relay 12 · one attempt each</h2><a href="#arena/coding">Try Code Duel →</a><a href="#arena/submit">Run the packet →</a></div><div id="scoreline"></div><details><summary>Read the questions and all answers</summary>${questions
    .map((q, i) => {
      const k = q[0];
      return `<p>${esc(q)}<br><b>A:</b> ${esc(a.answers[k])}　<b>B:</b> ${esc(b.answers[k])}　<b>Key:</b> ${esc(key[k])}</p>`;
    })
    .join("")}</details>`;
  scoreline(
    Object.keys(key).map((k, i) => ({
      item: k,
      group: [
        "Last occurrence",
        "Boundary",
        "Queue",
        "Dependencies",
        "Failed runs",
        "Copy order",
        "Overlaps",
        "State",
        "Tie-break",
        "Packing",
        "Midnight",
        "Review",
      ][i],
      a: +(key[k] === a.answers[k]),
      b: +(key[k] === b.answers[k]),
      n: 1,
    })),
    ["Local · " + a.model, "Cloud · " + b.model],
    "Relay 12 · single synthetic pilot",
    `F required b immediately after c. Local returned ${a.answers.F}; hosted returned ${b.answers.F}. Client times ${a.duration_s}s / ${b.duration_s}s include different wrappers. Not a speed ranking.`,
    "challenge/README.md",
    "overall",
  );
}
function team(node) {
  const pairs = D.duos,
    teams = D.swarm;
  const options = (key) => [
    ["", "All"],
    ...Array.from(new Set(pairs.map((r) => r[key]))).map((x) => [x, x]),
  ];
  node.innerHTML = `<div class="strip"><h2>Solo vs team · Strix Halo</h2><a href="#arena/battle">Compare local setups →</a></div><div id="scoreline"></div><h2>Author × reviewer</h2><p>A separate handoff trial. Each pairing saw six submissions, including repeats across reviewers. A lost pass is not necessarily a functional regression.</p><div class="pick">${["author", "reviewer"].map((k) => field(k, k, options(k))).join("")}</div><div id="pairs"></div>${proof("results/atlas/review-pairs.csv")}`;
  scoreline(
    teams.map((x) => ({
      item: x.task,
      group: x.type + " · " + x.phase + " · " + x.seed,
      a: +(x["Q8 accepted"] === "True"),
      b: +(x["swarm accepted"] === "True"),
      n: 1,
    })),
    ["Solo · Q8", "Team · Q8/Q4"],
    "Hive Arena · Strix Halo screen",
    "75.4 vs 160.5 active minutes. The team traded a build pass for a review pass. Cooling and background load also changed.",
    "results/team/Screen.csv",
    "queen",
  );
  const draw = () => {
    const p = pairs.filter((r) =>
        ["author", "reviewer"].every(
          (k) => !$("#" + k).value || $("#" + k).value === r[k],
        ),
      ),
      lost = (r) => +r.before + +r.rescues - r.after;
    $("#pairs").innerHTML =
      `<p><b>${sum(p, (r) => r.jobs)} handoffs · ${sum(p, (r) => r.rescues)} rescued · ${sum(p, lost)} lost</b> · ${sum(p, (r) => r.regressions)} functional regressions</p>` +
      grid(
        ["Author", "Reviewer", "Before", "After", "Rescued", "Lost"],
        p.map((r) => [
          r.author,
          r.reviewer,
          r.before + "/" + r.jobs,
          r.after + "/" + r.jobs,
          r.rescues,
          lost(r),
        ]),
      );
  };
  draw();
  $("#author").onchange = $("#reviewer").onchange = draw;
}
const numeric = (id, title, v) =>
  `<label>${title}<input id="${id}" type="number" min="0" step="any" value="${v}"></label>`;
function gpu(node) {
  node.innerHTML = `<div class="pick">${field(
    "gpu",
    "GPU",
    [
      ["3090", "GeForce RTX 3090"],
      ["halo", "Radeon 8060S · unified"],
      ["other", "Another GPU"],
    ],
    "3090",
  )}${numeric("vram", "VRAM · GiB", 24)}${numeric("ram", "System RAM · GB", 64)}</div><div id="rigs"></div><p class="fine">Matches the recorded rig class or larger memory on the same GPU. Free VRAM is the lowest sampled value during that setup’s league phases, not a minimum requirement. No pooling and no extrapolation to other GPUs. <a href="#hardware">Hardware & drivers →</a></p>`;
  function draw() {
    const ram = +$("#ram").value,
      vram = +$("#vram").value,
      model = $("#gpu").value;
    $("#vram").disabled = model === "halo";
    let body =
      '<h2>No verified match</h2><p>We tested one 24 GiB RTX 3090 with 64 GB system RAM, and a Radeon 8060S with 128 GB unified memory. Smaller or different systems may work, but aren’t verified here.</p><a href="#arena/submit">Submit a hardware result →</a>';
    if (model === "halo" && ram >= 128)
      body =
        '<h2>Radeon 8060S · shared memory</h2><p>Solo Q8 and the Q8/Q4 team each passed 35/38. These are different harnesses from the 3090 league.</p><a href="#arena/team">Compare the runs →</a>';
    if (model === "3090" && vram >= 24 && ram >= 64) {
      const list = localList();
      body = `<h2>${list.length} tested configurations</h2><p>One 24 GiB card · 38-task coding screen. Open a setup for its report.</p><div class="tablebox grid"><table><thead><tr><th>Setup</th><th>Screen</th><th>Cap</th><th>Min free</th></tr></thead><tbody>${list.map((r) => `<tr><td><a href="#arena/reports/${esc(r.id)}">${esc(r.name)}</a></td><td>${r.raw.Accepted}</td><td>${r.raw.Cap || "Unreported"}</td><td>${(Math.min(...D.phases.filter((p) => p.setup === r.id).map((p) => +p.min_free)) / 1024).toFixed(2)} GiB</td></tr>`).join("")}</tbody></table></div>`;
    }
    $("#rigs").innerHTML = body;
  }
  $("#gpu").onchange = (e) => {
    const halo = e.target.value === "halo";
    $("#ram").value = halo ? 128 : 64;
    $("#vram").value = halo ? "" : 24;
    draw();
  };
  $("#vram").oninput = $("#ram").oninput = draw;
  draw();
}
function cost(node) {
  const list = localList();
  node.innerHTML = `<h2>What does an accepted assignment cost?</h2><p>Editable USD scenario. Enter the total API charges for all attempts, including retries. No vendor list prices are assumed.</p><div class="pick">${choose("unit", "Workload", [...list, { id: "custom", name: "Custom · API or mixed workload" }], list[0].id)}${numeric("price", "Electricity · $/kWh", "0.15")}${numeric("api", "Total API spend · $", 0)}</div><div id="manual" hidden><div class="pick">${numeric("energy", "Energy · Wh", 0)}${numeric("attempts", "Assignments", "")}${numeric("passes", "Accepted", "")}</div></div><div aria-live="polite" id="estimate"></div><p class="fine">League runs use all recorded phases, including misses. Sampled GPU energy excludes the rest of the machine, idle time outside the run, subscriptions and equipment. The default tariff is an example, not a measured bill.</p>${proof("results/league/phases.csv")}`;
  function draw() {
    const id = $("#unit").value,
      custom = id === "custom";
    $("#manual").hidden = !custom;
    const phases = D.phases.filter((p) => p.setup === id);
    const n = custom ? +$("#attempts").value : sum(phases, (r) => r.n),
      ok = custom ? +$("#passes").value : sum(phases, (r) => r.accepted),
      wh = custom ? +$("#energy").value : sum(phases, (r) => r.gpu_wh),
      api = +$("#api").value,
      power = (wh * $("#price").value) / 1000,
      usd = api + power;
    const invalid =
      all("#arena input").some(
        (x) =>
          !x.closest("[hidden]") &&
          (!x.value || +x.value < 0 || !Number.isFinite(+x.value)),
      ) ||
      !Number.isSafeInteger(n) ||
      !Number.isSafeInteger(ok) ||
      ok > n ||
      n < 1 ||
      !Number.isFinite(usd);
    $("#estimate").innerHTML = invalid
      ? "<p>Enter nonnegative values and whole counts, with at least one assignment and no more passes than attempts.</p>"
      : `<div class="duel">${card("Per accepted assignment", `<strong>${ok ? "$" + (usd / ok).toFixed(6) : "Undefined"}</strong><p>${ok} accepted · ${n - ok} missed</p>`)}${card("Total scenario cost", `<strong>$${usd.toFixed(5)}</strong><p>${wh.toFixed(2)} Wh · $${power.toFixed(5)} energy + $${api.toFixed(4)} API</p>`)}</div>`;
  }
  $("#unit").onchange = draw;
  all("#arena input").forEach((i) => (i.oninput = draw));
  draw();
}
function reports(node, id) {
  const list = [...localList(), ...cloudList()],
    r = list.find((r) => r.id === id) || list[0],
    jobs = D.jobs.filter((j) => j.setup === r.id),
    ps = D.packets.filter((p) => p.Model === r.name);
  const metrics = r.local
    ? ["build", "review", "evidence", "handoff"]
        .map((k) => {
          const set = jobs.filter((j) => j.kind === k);
          return [k, sum(set, (j) => j.accepted), set.length];
        })
        .filter((x) => x[2])
    : ps.map((p) => [p.Packet, +p.Passed, +p.Possible]);
  metrics.sort((a, b) => b[1] / b[2] - a[1] / a[2] || b[2] - a[2]);
  const misses = jobs.filter((j) => !+j.accepted);
  const [role, good, count] = metrics[0];
  node.innerHTML = `<div class="pick">${choose("report", "Model or setup", list, r.id)}</div><h2>${esc(r.name)}</h2><div class="duel">${good === 0 ? card("Role assessment", "<h3>No passing role observed</h3><p>No assignments passed. Check this configuration before using it.</p>") : card("Best observed role", `<h3>${esc(role)} · ${good}/${count}</h3><p>Highest acceptance rate, breaking ties by coverage. ${r.local ? "Use the matching preset." : "Ties are common in these short packets."}</p>`)}${card("What to double-check", misses.length ? `<h3>${misses.length} unaccepted</h3><p>${esc([...new Set(misses.map((j) => j.task))].slice(0, 5).join(" · "))}</p>` : "<h3>No recorded miss here</h3><p>Limited coverage. Try a fresh workload before relying on this result.</p>")}</div><p>${r.local ? "One RTX 3090 · 24 GiB, 64 GB system RAM · " + esc(r.quant) + " · " + (r.raw.Cap ? r.raw.Cap + " output tokens" : "Output cap unreported") + ". Tested, not minimum." : "Hosted · provider hardware, quantization and drivers undisclosed."}</p>${grid(["Role", "Passed", "Possible"], metrics)}<p><a href="#board/${r.id}">Full run record →</a>　<a href="#arena/battle/${r.local ? "local" : "cloud"}/${r.id}">Compare →</a></p><details><summary>Analyst notes · browse the field guide</summary>${grid(D.library["field-guide"][0], D.library["field-guide"].slice(1))}</details>`;
  $("#report").onchange = (e) =>
    (location.hash = "arena/reports/" + e.target.value);
}
function overnight(node, section, selection) {
  const { speech, conditions, cad } = D.overnight;
  const fmt = (n) => Number(n).toLocaleString("en-US");
  const pct = (n, d, places = 1) => ((100 * n) / d).toFixed(places) + "%";
  const fraction = (a, b) => fmt(a) + " / " + fmt(b);
  const link = (file, label) => source("results/overnight/" + file, label);
  const tabs = `<div class="strip"><h2>30 Dec 2026 · ${section === "cad" ? "PrintForge CAD" : "Speech recognition"}</h2><a href="#arena/overnight${section === "cad" ? "" : "/cad"}">${section === "cad" ? "Speech results" : "PrintForge CAD"} →</a></div>`;
  if (section === "cad") {
    const cpu = selection === "cpu",
      track = cpu ? "cpu" : "gpu",
      rows = cad.filter((r) => r.track === (cpu ? "CPU edit" : "GPU source"));
    const total = sum(rows, (r) => r.matched_outputs),
      hits = sum(rows, (r) => (cpu ? r.geometry_pass : r.finished));
    node.innerHTML =
      tabs +
      `<div class="pick">${field(
        "cad-track",
        "Test track",
        [
          ["gpu", "GPU · source generation"],
          ["cpu", "CPU · structured edits"],
        ],
        track,
      )}</div>
 <section id="night-cad" data-track="${track}"><div class="slab"><strong>${hits} of ${total}</strong><p>${cpu ? "responses passed every geometry check. All produced output, but none met the full tray specification." : "responses reached an end token. The other 20 reached the token cap. No geometry verdict is available for this track."}</p></div>
 <p>${cpu ? "A 50 mm tray followed by an edit to 60 mm. The checker rejected 104 responses at the cavity, wall or floor check, and 66 at parsing or schema checks." : "Two independent tray widths, 50 and 60 mm. Ending a response normally does not show that the code builds, the part fits or the design is printable."}</p>
 ${grid(
   [
     "Setup",
     cpu ? "Valid geometry" : "Normal end",
     "Median tokens",
     "Median seconds",
   ],
   rows.map((r) => [
     r.system,
     fraction(cpu ? r.geometry_pass : r.finished, r.matched_outputs),
     r.median_tokens,
     (r.median_ms / 1000).toFixed(1),
   ]),
 )}</section>
 <p class="fine">Qwen2.5-Coder-7B-Instruct alone or with one PrintForge adapter. Only complete five-way rounds shown. The full log has 266 GPU responses and 174 CPU responses. Different prompts, precision and caps make the two tracks unsuitable for a speed comparison.</p>
 <p>${link("README.md", "Method & limitations")} · ${link("cad-attempts.csv", "440 responses · metrics only")}</p>`;
    $("#cad-track").onchange = (e) =>
      (location.hash = "arena/overnight/cad/" + e.target.value);
    return;
  }
  const options = conditions.filter((c) => c.system === speech[0].system);
  const chosen =
    options.find((x) => x.condition === selection) ||
    options.find((x) => x.condition === "distant");
  const label = (k) =>
    ({
      room: "Room echo",
      distant: "Distant voice",
      background: "Background noise",
      quiet: "Quiet speech",
      hum: "Hum only",
      clicks: "Clicks only",
      "no-speech": "Noise only",
      noise: "Noisy speech",
      clean: "Clean speech",
      pause: "Pause",
      slow: "Slowed speech",
      fast: "Sped-up speech",
    })[k] ||
    k.replace(/^snr(\d+)$/, "SNR $1 dB").replace(/^gap(\d+)$/, "Gap · $1 ms");
  const control = chosen.group === "control",
    detail = conditions.filter((c) => c.condition === chosen.condition);
  node.innerHTML =
    tabs +
    `<p><b>Selective Whisper was the most accurate. Parakeet was the fastest.</b> Whisper ran on an RTX 3060 with vocabulary hints and a retry path. The other systems ran on CPU without those aids.</p>
 <section id="night-core">${grid(
   ["System", "Clean", "Noise", "Pause", "Names kept", "Warm median", "p95"],
   speech.map((r) => [
     r.system,
     r.clean + "/64",
     r.noise + "/64",
     r.pause + "/64",
     r.names + "/" + r.name_cases,
     r.median_ms + " ms",
     r.p95_ms + " ms",
   ]),
 )}</section>
 <p class="fine">First run · exact transcripts and case-sensitive names on clean audio. Warm timing excludes the first clean decode. The same 64 synthetic English clips were reused throughout.</p>
 <h2>Stress tests</h2>${grid(
   [
     "System",
     "Exact transcripts",
     "Exact %",
     "Word error rate",
     "Nonempty on controls",
   ],
   speech.map((r) => [
     r.system,
     fraction(r.stress_exact, r.speech_trials),
     pct(r.stress_exact, r.speech_trials),
     pct(r.stress_errors, r.stress_words, 2),
     fraction(r.false_speech, r.controls),
   ]),
 )}
 <p class="fine">The 124 stress rounds include speech and separate non-speech controls. A nonempty answer on a control counts even if it contains only punctuation. Fewer is better.</p>
 <div class="pick">${field(
   "condition",
   "Inspect one condition",
   options.map((r) => [r.condition, label(r.condition)]),
   chosen.condition,
 )}</div>
 <section id="night-detail" data-condition="${chosen.condition}"><h2>${label(chosen.condition)}</h2>
 ${
   control
     ? grid(
         ["System", "Nonempty outputs", "Rate"],
         detail.map((x) => [
           x.system,
           fraction(x.nonempty, x.outputs),
           pct(x.nonempty, x.outputs, 2),
         ]),
       )
     : grid(
         ["System", "Exact", "Exact %", "Word error rate"],
         detail.map((x) => [
           x.system,
           fraction(x.exact, x.outputs),
           pct(x.exact, x.outputs),
           pct(x.word_errors, x.ref_words, 2),
         ]),
       )
 }</section>
 <p class="fine">All matched repeats for this condition. 73,152 of 73,344 decodes had three-way matches. Repeats are not independent speakers or unique recordings.</p><p>${link("README.md", "Method & limitations")} · ${link("conditions.csv", "Condition totals")} · ${link("speech-stages.csv", "Round log")}</p>`;
  $("#condition").onchange = (e) =>
    (location.hash = "arena/overnight/speech/" + e.target.value);
}
function timeline(node) {
  const list = localList();
  node.innerHTML = `<p><a href="#arena/overnight">30 Dec 2026 · Speech and CAD trials →</a></p><h2>Configuration history</h2><p>Track dated phases, then check what changed across the same tasks. Choose any baseline and comparison. Dates are Central time; a phase is not a model release.</p><div class="pick">${choose("older", "Baseline", list, "inkmrf")}${choose("newer", "Comparison", list, "inkmrfo")}</div><div id="changes"></div><h2>Cloud packet runs · December 2026</h2><p>Only clean routes. Time is summed across five packets, not model-only latency.</p>${grid(
    ["Run date", "Route", "Core", "Defects", "Seconds"],
    cloudList()
      .sort((a, b) => a.raw.Date.localeCompare(b.raw.Date))
      .map((r) => [
        r.raw.Date,
        r.name,
        r.raw.Core,
        r.raw.Defects,
        r.raw["Total s"],
      ]),
  )}<p>One dated driver inventory (621.47) is available for the 3090, not per-run driver versions. Build IDs below apply to the separate repair campaign. No driver effect can be inferred.</p><p>${source("challenge/README.md#version-history", "Compare your own driver, engine and model revisions")}</p><details><summary>Repair runs · engine and build</summary>${grid(
    ["Run", "Model", "Engine", "Build", "Draft", "Slots", "Status"],
    D.repairs.map((x) => [
      x.origin,
      x.model,
      x.engine,
      x.build,
      x.draft,
      x.slots,
      x.status,
    ]),
  )}</details>${proof("results/repair/configurations.csv")}`;
  function draw() {
    const a = $("#older").value,
      b = $("#newer").value,
      d = matches(a, b),
      phases = D.phases
        .filter((p) => [a, b].includes(p.setup))
        .sort((a, b) => a.date.localeCompare(b.date));
    $("#changes").innerHTML =
      a === b
        ? "<p>Choose two different configurations.</p>"
        : `<p><b>${d.length} shared assignments · ${d.filter((r) => r.b > r.a).length} gained · ${d.filter((r) => r.b < r.a).length} lost</b> · <a href="#arena/battle/local/${a}/${b}">Inspect differences →</a></p>${grid(
            [
              "Start",
              "Setup",
              "Preset",
              "Phase",
              "Draft",
              "Cap",
              "Pass",
              "Active s",
            ],
            phases.map((p) => [
              p.date.replace("T", " "),
              p.setup === a ? "Baseline" : "Comparison",
              D.engines[p.setup] || "Unrecorded",
              p.phase,
              p.depth,
              p.cap,
              p.accepted + "/" + p.n,
              p.wall_s,
            ]),
          )}`;
  }
  $("#older").onchange = $("#newer").onchange = draw;
  draw();
}
function misses(node) {
  const failed = D.jobs.filter((j) => j.accepted === "0"),
    list = localList().filter((r) => failed.some((j) => j.setup === r.id));
  node.innerHTML = `<div class="duel">${card("01 / The repeat offender", '<h2>Same plug-in. Same miss.</h2><p>Inkling missed plugins on seed 8012 in parallel and solo. Raising the output cap to 16K didn’t fix it.</p><a href="#arena/battle/local/inkmrf/inkmrfo">Inspect the control →</a>')}${card("02 / The perfect build", '<h2>50 builds. One bad format.</h2><p>Qwen4 Q5 Basalt d8 passed every build, but a review found the defect and still missed the required structure.</p><a href="#arena/reports/q5b">Read the report →</a>')}</div><h2>Miss log</h2><p>Rejected assignments, not necessarily bugs. A finish reason is not a diagnosis.</p>${choose("caseFilter", "Filter by setup", [{ id: "all", name: "All local setups" }, ...list], "all")}<div id="rejects"></div>${proof("results/league/assignments.csv")}${proof("results/atlas/field-guide.csv")}`;
  const draw = () => {
    const id = $("#caseFilter").value;
    $("#rejects").innerHTML = grid(
      ["Setup", "Task", "Seed", "Phase", "Finish"],
      failed
        .filter((j) => id === "all" || j.setup === id)
        .map((j) => [
          list.find((r) => r.id === j.setup).name,
          j.task,
          j.seed,
          j.phase,
          j.finish,
        ]),
    );
  };
  $("#caseFilter").onchange = draw;
  draw();
}
function submit(node) {
  node.innerHTML = `<h2>Submit a Relay 12 run</h2><p>Use a fresh chat, no tools and one attempt. System instruction: “Solve the supplied packet. Do not use tools.” Save the response as answers.json. Don’t include account names, paths, credentials or private prompts.</p><details><summary>Show the exact prompt</summary><pre>${esc(D.relay.prompt)}</pre></details><pre>python3 challenge/run.py score answers.json --track local --model MODEL --hardware GPU > receipt.json\npython3 challenge/run.py verify receipt.json</pre><p>${source("challenge/README.md", "Instructions and scoring rules")}</p><p>The verifier checks the score and packet, not the identity of the person or model. Community runs stay separate until independently reproduced.</p>${D.publicEdition ? "" : `<div class="switcher"><a href="${repo}/issues/new?template=run.yml">Submit a result ↗</a><a href="${repo}/issues/new?template=request.yml">Request a benchmark ↗</a><a href="${repo}/discussions">Discussions ↗</a><a href="${repo}/blob/main/ROADMAP.md">Roadmap ↗</a></div>`}`;
}
