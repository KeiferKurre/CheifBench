"use strict";
const $ = (q) => document.querySelector(q),
  all = (q) => [...document.querySelectorAll(q)];
let D;
async function start() {
  const bytes = Uint8Array.from(atob($("#payload").textContent), (x) =>
    x.charCodeAt(0),
  );
  D = await new Response(
    new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip")),
  ).json();
  render();
}
start().catch((error) => {
  console.error(error);
  $("#work").textContent =
    "Could not load this snapshot. Please open the file in an up-to-date browser.";
});
const esc = (x) =>
  String(x ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const paths = {
  trophy:
    "M7 3h10v6a5 5 0 0 1-10 0z M7 5H3v2q0 5 5 5m9-7h4v2q0 5-5 5m-4 2v6m-5 1h10",
  grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  chip: "M5 5h14v14H5zM9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3",
  cloud: "M6 18h12a4.5 4.5 0 1 0-.6-9A6.2 6.2 0 0 0 5.3 10a4.1 4.1 0 0 0 .7 8z",
  split: "M3 4h7v16H3zM14 4h7v16h-7z",
  book: "M12 6q-5-4-10-2v15q6-2 10 2 4-4 10-2V4q-5-2-10 2v15",
  check: "M4 13l5 5L20 6",
  clock: "M21.5 12A9.5 9.5 0 1 1 2.5 12a9.5 9.5 0 1 1 19 0M12 7v5l3 2",
  search: "M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6",
  filter: "M3 6h5m4 0h9M3 17h10m4 0h4M8 4h4v4H8zM13 15h4v4h-4z",
  export: "M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5",
  code: "M7 7l-5 5 5 5m10-10 5 5-5 5M14 3l-4 18",
  review: "M12 2l8 3v6q0 7-8 11-8-4-8-11V5zM8 11l3 3 5-6",
  evidence: "M5 3h11l3 3v15H5zM9 9h6m-6 4h6m-6 4h4",
  speed: "M3 18a10 10 0 1 1 18 0H3M12 15l5-6M7 12l-1-1M12 8V6",
  right: "M9 5l7 7-7 7",
  arrow: "M5 19 19 5M6 5h13v13",
  up: "M6 15l6-6 6 6",
  down: "M6 9l6 6 6-6",
  sort: "M8 4v16m-4-12 4-4 4 4m4 12V4m-4 12 4 4 4-4",
  x: "M5 5l14 14M5 19 19 5",
  back: "M20 12H4m7-7-7 7 7 7",
  hive: "M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10",
  info: "M21.5 12A9.5 9.5 0 1 1 2.5 12a9.5 9.5 0 1 1 19 0M12 11v5m0-9v.6",
  data: "M4 6a8 3 0 1 0 16 0 8 3 0 1 0-16 0v12a8 3 0 0 0 16 0V6M4 12a8 3 0 0 0 16 0",
  lab: "M8 3h8m-6 0v7L4 20q0 1 1 1h14q1 0 1-1l-6-10V3M8 14h8",
  menu: "M3 5h18M3 12h18M3 19h18",
};
const ico = (k) =>
  `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]}"/></svg>`;
const logo = `<svg width="35" height="38" viewBox="0 0 36 40" aria-hidden="true"><path fill="#ffcf78" d="M18 0 35 10v20L18 40 1 30V10Z"/><path stroke="#1a1228" stroke-width="4" stroke-linecap="round" d="M10 26v-8m8 8V9m8 17V14"/></svg>`;
const repo = "https://github.com/KeiferKurre/CheifBench";
const views = {
  board: ["Leaderboard", "trophy"],
  arena: ["Arena", "grid"],
  hive: ["Hive Matrix", "hive"],
  lab: ["Lab notes", "lab"],
  hardware: ["Hardware", "chip"],
  methods: ["Methods", "book"],
};
const cats = {
  overall: ["Overall", "trophy"],
  build: ["Builds", "code"],
  review: ["Review", "review"],
  evidence: ["Evidence", "evidence"],
  speed: ["Speed", "speed"],
  screen: ["38-task screen", "grid"],
};
let page = "board",
  S = {
    track: "local",
    cat: "overall",
    query: "",
    quant: "",
    driver: "",
    hardware: "",
    family: "",
    sort: "rank",
    dir: 1,
    filters: false,
  };
let rows = [],
  prevScroll = 0;
const state = (on) => `aria-pressed="${on}"`;
const field = (id, label, values, v = "") =>
  `<label>${label}<select id="${id}" aria-label="${label}">${values.map(([k, t]) => `<option value="${esc(k)}" ${v === k ? "selected" : ""}>${esc(t)}</option>`).join("")}</select></label>`;
const search = (id, v, placeholder) =>
  `<label class="query">${ico("search")}<input type="search" id="${id}" placeholder="${placeholder}" value="${esc(v)}" aria-label="${placeholder}" autocomplete="off"><kbd>/</kbd></label>`;
const normal = (x) =>
  String(x)
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
function bg() {
  return `<svg class="honey" aria-hidden="true"><defs><pattern id="comb" width="104" height="60" patternUnits="userSpaceOnUse"><path fill="none" stroke="#b79cfa" stroke-opacity=".28" stroke-width=".9" d="M0 30h17.33L34.66 0h34.66l17.33 30H104M17.33 30l17.33 30h34.66l17.33-30"/><circle cx="17.33" cy="30" r="1.5" fill="#f9d996" opacity=".8"/></pattern></defs><rect width="100%" height="100%" fill="url(#comb)"/></svg>`;
}
function art(key) {
  if (ART[key]) return `<img alt="" class="portrait ${key}" src="${ART[key]}">`;
  return abstractArt(key);
}
function mast() {
  const meta =
    {
      arena: arenaMeta(),
      board: [
        "Benchmark report  /  Dec 2026",
        "Model <em>leaderboard</em>",
        '<a href="#arena/overnight">Overnight: speech &amp; CAD →</a> · <a href="#arena/headroom">Code Duel 03</a>',
        S.cat,
        [
          ["chip", collection("local").length, "local setups"],
          [
            "cloud",
            D.rank.filter(
              (r) => r.category === "overall" && r.track === "Cloud",
            ).length,
            "cloud routes",
          ],
          ["hive", D.studies && Object.keys(D.studies).length, "Hive studies"],
        ],
      ],
      hive: [
        "Evidence explorer",
        "Hive <em>Matrix</em>",
        "Explore the evidence behind each question and see which tests are still missing.",
        "hive",
        [
          ["book", 14, "studies"],
          ["hive", D.criteria.length, "criteria"],
          ["data", D.findings.length, "findings"],
        ],
      ],
      lab: [
        "Research archive",
        "Lab <em>notes</em>",
        "Matched experiments, speech tests, retrieval results and the Model Atlas.",
        "lab",
        [],
      ],
      hardware: [
        "Test environment",
        "Hardware <em>& drivers</em>",
        "Dated hardware checks and software versions, separate from run-time evidence.",
        "methods",
        [],
      ],
      methods: [
        "Field guide",
        "Test <em>methods</em>",
        "Scoring rules, experiment design and the limits of each comparison.",
        "overall",
        [],
      ],
    }[page] || null;
  if (!meta) return;
  $("#mast").innerHTML =
    bg() +
    `<div class="wrap">${art(meta[3])}<div class="intro"><div class="kicker">${meta[0]}</div><h1>${meta[1]}</h1><p>${meta[2]}</p>${meta[4].length ? `<div class="meta">${meta[4].map(([i, v, t]) => `<span class="stat">${ico(i)}<b>${v}</b>${t}</span>`).join("")}</div>` : ""}</div></div>`;
}
function render() {
  let [view, model] = location.hash.slice(1).split("/");
  page = Object.hasOwn(views, view) ? view : "board";
  $("#nav").innerHTML =
    `<a href="#board" class="brand">${logo}Cheif<span>Bench</span></a><nav>${Object.entries(
      views,
    )
      .map(
        ([k, [t, i]]) =>
          `<a href="#${k}" ${k === page ? 'aria-current="page"' : ""}>${ico(i)}${t}</a>`,
      )
      .join(
        "",
      )}</nav><a href="${repo}" target="_blank" rel="noopener noreferrer" class="right btn git"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M12 .6a11.7 11.7 0 0 0-3.7 22.8c.6.1.8-.25.8-.57v-2.2c-3.24.7-3.92-1.36-3.92-1.36-.54-1.35-1.3-1.7-1.3-1.7-1.06-.73.08-.71.08-.71 1.18.08 1.8 1.21 1.8 1.21 1.04 1.8 2.73 1.27 3.4.97.1-.75.41-1.27.75-1.56-2.59-.29-5.32-1.29-5.32-5.76 0-1.27.45-2.31 1.21-3.12-.12-.3-.53-1.49.12-3.08 0 0 .98-.32 3.21 1.19a11.14 11.14 0 0 1 5.85 0c2.23-1.51 3.21-1.19 3.21-1.19.65 1.59.24 2.78.12 3.08.76.81 1.21 1.85 1.21 3.12 0 4.48-2.73 5.47-5.33 5.76.42.36.79 1.07.79 2.16v3.21c0 .32.21.68.81.56A11.7 11.7 0 0 0 12 .6Z"/></svg>GitHub ${ico("arrow")}</a>`;
  $("#footer").innerHTML =
    '<strong>CheifBench</strong> v1.4 · December 2026 <a class="right" href="#methods">Methodology</a><button data-credits>Font licenses</button>';
  if (model && page === "board" && !collection().some((r) => r.id === model)) {
    const known = collection("both", "overall").find((r) => r.id === model),
      screen = collection("local", "screen").some((r) => r.id === model);
    if (!known && !screen) {
      model = null;
      history.replaceState(null, "", "#board");
    } else {
      reset();
      S.track = known?.track.toLowerCase() || "local";
      S.cat = known ? "overall" : "screen";
    }
  }
  document.title = "CheifBench · " + views[page][0];
  mast();
  if (D.publicEdition)
    $(".git").outerHTML =
      '<button class="btn right git" data-standings>' +
      ico("export") +
      " Standings CSV</button>";
  if (page === "board") board();
  else if (page === "arena") arena();
  else if (page === "hive") hive();
  else if (page === "lab") lab();
  else guide();
  if (page === "board" && model) profile(model);
  else if ($("#detail").open) $("#detail").close();
}
function collection(track = S.track, cat = S.cat) {
  if (track === "cloud" && cat === "screen") return [];
  let list =
    cat === "screen"
      ? D.screen.map((s, i) => ({
          setup_or_route: s.Setup,
          card_label: s.Setup.split(",")[0],
          track: "Local",
          rank: i + 1,
          passed: s.Accepted.split("/")[0],
          possible: 38,
          seconds: +s.Min * 60,
          timing: "total",
          category: "screen",
        }))
      : D.rank.filter(
          (t) =>
            t.category === cat &&
            (track === "both" || track === t.track.toLowerCase()),
        );
  return list.map((r) => {
    const name = r.setup_or_route,
      local = r.track === "Local",
      phase = D.phases.find((p) => p.label === name),
      raw = local
        ? (cat === "screen" ? D.screen : D.full).find((s) => s.Setup === name)
        : D.cloud.find((p) => p["Model / route"] === name);
    const family = local
      ? name.split(/[, ]/)[0]
      : /^(gpt|o[134])/i.test(name)
        ? "OpenAI"
        : /^claude/i.test(name)
          ? "Anthropic"
          : /^gemini/i.test(name)
            ? "Google"
            : /^orchestrator/i.test(name)
              ? "Orchestrator"
              : "Undisclosed";
    const id = local ? phase.setup : "c" + D.cloud.indexOf(raw),
      quant = local ? phase.quant : "Not disclosed",
      hw = local ? "RTX 3090" : "Hosted",
      driver = local ? "621.47 (inventory)" : "Not disclosed";
    const title = r.card_label,
      subtitle = local
        ? cat === "screen"
          ? name.slice(title.length).replace(/^, /, "") || `Cap ${raw.Cap || "unreported"}`
          : name === title
            ? `Cap ${raw.Cap || "unreported"}`
            : name
                .replace(/^Inkling low, /, "")
                .replace("mrfakename ", "")
                .replace(" (control)", "")
        : family + " · " + raw.Date;
    return {
      ...r,
      name,
      local,
      family,
      id,
      quant,
      hw,
      driver,
      raw,
      title,
      subtitle,
      rank: +r.rank,
      rate: (100 * r.passed) / r.possible,
      seconds: +r.seconds,
      accepted: +r.passed,
      energy: +raw["GPU Wh"],
      throughput: +raw.Rate,
      cap: +raw.Cap,
    };
  });
}
function mark(r) {
  const key = r.family,
    [color, path] = {
      Inkling: [
        "#c2a3ff",
        "M4 20 9 9 20 4l-4 12-12 4Zm0 0L12 12m2-2-2 2 2 2 2-2Z",
      ],
      Qwen4: [
        "#7abcdc",
        "M12 2l3.5 6H22l-3.5 5 3 5H15l-3 4-3-4H2l3.5-5L2 8h6.5L12 2ZM9 10l3 5 3-5Z",
      ],
      Glimmer: [
        "#f399c7",
        "M12 2q0 10 10 10-10 0-10 10 0-10-10-10Q12 12 12 2Z",
      ],
      Anthropic: ["#efa37c", "M3 19l6-14 6 14M5 15h9m1-10 6 14"],
      Google: ["#90acff", "M12 2q0 10 10 10-10 0-10 10 0-10-10-10Q12 12 12 2Z"],
      OpenAI: ["#7de6c9", paths.hive],
    }[key] || ["#d5c597", paths.chip];
  return `<span class="mark" style="--m:${color}"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg></span>`;
}
function board() {
  const screen = S.cat === "screen";
  const pool = collection();
  const opts = (key, label) =>
    field(
      key,
      label,
      [
        ["", "All"],
        ...[...new Set(pool.map((r) => (key === "hardware" ? r.hw : r[key])))]
          .sort()
          .map((v) => [v, v]),
      ],
      S[key],
    );
  const count = ["quant", "family", "driver", "hardware"].filter(
    (k) => S[k],
  ).length;
  $("#work").innerHTML =
    `<div class="row"><div class="seg" aria-label="Benchmark track">${[
      ["local", "Local", "chip"],
      ["cloud", "Cloud", "cloud"],
      ["both", "Side by side", "split"],
    ]
      .map(
        ([k, t, i]) =>
          `<button data-track="${k}" ${state(S.track === k)}>${ico(i)}${t}</button>`,
      )
      .join(
        "",
      )}</div><div class="tools">${search("search", S.query, "Search models")}<button class="btn" data-filter aria-expanded="${S.filters}">${ico("filter")}Filters${count ? " (" + count + ")" : ""}</button><button class="btn icon" data-csv title="Export visible results" aria-label="Export CSV">${ico("export")}</button></div></div>
 ${
   S.filters
     ? `<div class="filterbox">${opts("family", "Family / provider")}${opts("quant", "Quantization")}${opts("hardware", "Hardware")}${opts("driver", "Driver record")}<button class="btn" data-clear>Reset</button><div class="hint" style="width:100%">Filters apply to the selected track. NVIDIA 621.47 was verified Dec 29, not during the runs.</div></div>`
     : ""
 }
 <div class="tabs">${Object.entries(cats)
   .filter(([k]) => k !== "screen" || S.track === "local")
   .map(
     ([k, [t, i]]) =>
       `<button data-cat="${k}" ${state(S.cat === k)}>${ico(i)}${t}</button>`,
   )
   .join("")}</div>
 <div id="boardbody"></div>`;
  $("#search").oninput = (e) => {
    S.query = e.target.value;
    tables();
  };
  all(".filterbox select").forEach(
    (el) =>
      (el.onchange = () => {
        S[el.id] = el.value;
        retainCompatible(el.id);
        board();
      }),
  );
  tables();
}
const timing = (r) =>
  r.local && ["overall", "screen"].includes(r.category)
    ? (r.seconds / 60).toFixed(1) + " min"
    : r.seconds.toFixed(2) + " s";
const ordering = {
  local: { sort: "rank", dir: 1 },
  cloud: { sort: "rank", dir: 1 },
};
function retainCompatible(priority) {
  let pool = collection();
  for (const key of new Set([
    priority,
    "quant",
    "family",
    "driver",
    "hardware",
  ])) {
    if (!key || !S[key]) continue;
    const keep = pool.filter(
      (r) => (key === "hardware" ? r.hw : r[key]) === S[key],
    );
    if (!keep.length) S[key] = "";
    else pool = keep;
  }
}
function table(track, results) {
  const order = ordering[track];
  const local = track === "local",
    compact = S.track === "both";
  let list = results.filter((r) => r.local === local),
    h = local ? "RTX 3090" : "Hosted",
    color = local ? "var(--mint)" : "var(--plum)";
  const cols = [
    ["rank", "#"],
    ["title", local ? "Model setup" : "Cloud route"],
    ...(!compact && local ? [["quant", "Quantization", "hide2"]] : []),
    ["rate", "Pass rate", "hide1"],
    ["accepted", local ? "Accepted" : "Checks", "hide3"],
    [
      "seconds",
      S.cat === "speed" || (local && !["overall", "screen"].includes(S.cat))
        ? "Median"
        : "Time",
    ],
    ...(!compact && local && ["overall", "screen"].includes(S.cat)
      ? [
          ["throughput", "Passes/h", "hide2"],
          ["energy", "GPU Wh", "hide4"],
        ]
      : []),
    ...(!compact && !local ? [["family", "Provider", "hide2"]] : []),
  ];
  const num = (k) =>
    !["title", "rank", "rate", "quant", "family"].includes(k) ? "end" : "";
  const cell = (r, k) =>
    ({
      rank: `<span class="rank ${r.rank <= 3 ? "top r" + r.rank : ""}">${r.rank}</span>`,
      title: `<button class="model" data-model="${r.id}">${mark(r)}<span class="mn">${esc(r.title)}<span class="sub">${esc(r.subtitle)}</span></span></button>`,
      rate: `<span class="label"><span class="rail"><i style="width:${r.rate}%"></i></span><b class="score">${r.rate.toFixed(1)}%</b></span>`,
      accepted: `${r.passed}<span class="muted"> / ${r.possible}</span>`,
      seconds: timing(r),
      energy: r.energy.toFixed(1),
      throughput: r.throughput.toFixed(1),
      quant: `<span class="pill">${esc(r.quant)}</span>`,
      family: r.family,
    })[k];
  return `<div class="pane" data-pane="${track}" style="--color:${color}"><div class="head"><span class="hint">${ico(local ? "chip" : "cloud")} ${h} &nbsp;·&nbsp; ${list.length} ${local ? "setups" : "routes"} &nbsp;·&nbsp; ${local ? (S.cat === "screen" ? 38 : 144) + " tasks per setup" : "5 packets per route"}</span><a href="#methods" class="hint">${ico("info")} Scoring</a></div>
 <div class="sheet ${compact ? "compact" : ""}">${list.length ? `<div class="tablebox"><table aria-label="${h} results"><thead><tr>${cols.map(([k, t, cl]) => `<th class="${cl || ""} ${num(k)}" ${k === order.sort ? `aria-sort="${order.dir === 1 ? "ascending" : "descending"}"` : ""}><button class="sort" data-sort="${k}" title="Sort by ${t === "#" ? "rank" : t}">${t}${ico(order.sort === k ? (order.dir > 0 ? "up" : "down") : "sort")}</button></th>`).join("")}<th></th></tr></thead><tbody>${list.map((r) => `<tr data-id="${r.id}">${cols.map(([k, t, cl]) => `<td class="${cl || ""} ${num(k)} ${k === "title" ? "modelcell" : "num"}">${cell(r, k)}</td>`).join("")}<td class="chev">${ico("right")}</td></tr>`).join("")}</tbody></table></div>` : `<div class="empty"><h3>No matching ${local ? "setups" : "routes"}</h3><p>Try a broader search.</p><button class="btn" style="margin:auto" data-clear>Clear filters</button></div>`}</div></div>`;
}
function tables() {
  const list = collection().filter(
    (r) =>
      (!S.hardware || r.hw === S.hardware) &&
      ["driver", "quant", "family"].every((k) => !S[k] || r[k] === S[k]) &&
      S.query
        .trim()
        .split(/\s+/)
        .every((token) =>
          normal(
            [r.name, r.title, r.family, r.quant, r.id, r.hw, r.subtitle].join(
              " ",
            ),
          ).includes(normal(token)),
        ),
  );
  rows = ["local", "cloud"].flatMap((k) => {
    const { sort, dir } = ordering[k];
    return list
      .filter((r) => r.track.toLowerCase() === k)
      .sort(
        (a, b) =>
          dir *
            (typeof a[sort] === "string"
              ? a[sort].localeCompare(b[sort])
              : a[sort] - b[sort]) || a.rank - b.rank,
      );
  });
  const both = S.track === "both";
  $("#boardbody").innerHTML =
    `${both ? '<div class="screenhint">Different tasks and timing boundaries. Compare ranks within each column only.</div>' : ""}<div class="sheets ${both ? "split" : ""}">${(both ? ["local", "cloud"] : [S.track]).map((k) => table(k, rows)).join("")}</div><p class="note">${S.cat === "screen" ? "The screen is included in extended runs. Ties follow the recorded screen order." : S.cat === "speed" ? "Median elapsed time. Local: ≥90% accepted. Cloud: five packets, all checks passed." : "Ranked by passes, then elapsed time. Cloud rankings include only clean, complete routes."} ${S.track !== "cloud" && ["overall", "screen"].includes(S.cat) ? "Energy and throughput cover the selected run." : ""} <a href="#lab">Browse all studies →</a></p>`;
  $("[data-csv]").disabled = !rows.length;
}
function exportRows(name, list) {
  if (!list.length) return;
  const keys = Object.keys(list[0]),
    quote = (v) =>
      '"' +
      String(v ?? "")
        .replace(
          /^(?!-?\d+(?:\.\d+)?(?:e[+-]?\d+)?$)(?=[\t\r\n]|\s*[=+@-])/i,
          "'",
        )
        .replaceAll('"', '""') +
      '"';
  const blob = new Blob(
    [
      [keys, ...list.map((r) => keys.map((k) => r[k]))]
        .map((r) => r.map(quote).join(","))
        .join("\r\n"),
    ],
    { type: "text/csv;charset=utf-8" },
  );
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "CheifBench-" + name + ".csv";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
function resetOrder() {
  for (const order of Object.values(ordering))
    Object.assign(order, { sort: "rank", dir: 1 });
}
function reset() {
  resetOrder();
  Object.assign(S, {
    sort: "rank",
    dir: 1,
    quant: "",
    hardware: "",
    family: "",
    driver: "",
    query: "",
  });
}
document.addEventListener("click", (e) => {
  if (e.target.closest(".skip")) {
    e.preventDefault();
    $("#main").focus();
    return;
  }
  const el = e.target.closest("button,[data-id]");
  if (!el) return;
  const d = el.dataset;
  if (d.track) {
    resetOrder();
    S.track = d.track;
    if (S.cat === "screen" && S.track !== "local") S.cat = "overall";
    retainCompatible();
    mast();
    board();
  } else if (d.cat) {
    resetOrder();
    S.cat = d.cat;
    retainCompatible();
    mast();
    board();
    const active = $('[data-cat="' + S.cat + '"]');
    active.parentElement.scrollLeft = Math.max(
      0,
      active.offsetLeft - active.parentElement.offsetLeft - 24,
    );
  } else if ("filter" in d) {
    S.filters = !S.filters;
    board();
  } else if ("clear" in d) {
    reset();
    board();
  } else if ("csv" in d)
    exportRows(
      S.cat,
      rows.map((r) => ({
        track: r.track,
        category: r.category,
        rank: r.rank,
        name: r.name,
        passed: r.passed,
        possible: r.possible,
        score_unit: r.score_unit || "assignments",
        pass_pct: +r.rate.toFixed(3),
        seconds: r.seconds,
        timing: r.timing,
        quant: r.quant,
        hardware: r.hw,
        driver: r.driver,
        passes_per_hour: r.local && r.timing === "total" ? r.throughput : "",
        gpu_wh: r.local && r.timing === "total" ? r.energy : "",
      })),
    );
  else if (d.sort) {
    const track = el.closest("[data-pane]").dataset.pane,
      order = ordering[track];
    order.dir =
      order.sort === d.sort
        ? -order.dir
        : ["rate", "accepted", "throughput"].includes(d.sort)
          ? -1
          : 1;
    order.sort = d.sort;
    tables();
    $(`[data-pane="${track}"] [data-sort="${d.sort}"]`)?.focus({
      preventScroll: true,
    });
  } else if (d.model || d.id) {
    prevScroll = scrollY;
    location.hash = "board/" + (d.model || d.id);
  } else action(el);
});
window.addEventListener("hashchange", () => {
  render();
  if (page === "arena" || !location.hash.includes("/"))
    window.scrollTo(0, location.hash === "#board" ? prevScroll : 0);
});
window.addEventListener("keydown", (e) => {
  if (
    e.key === "/" &&
    !e.metaKey &&
    !e.ctrlKey &&
    !["INPUT", "SELECT", "TEXTAREA"].includes(document.activeElement.tagName)
  ) {
    e.preventDefault();
    (dialog.open ? dialog : document)
      .querySelector("input[type=search]")
      ?.focus();
  }
});
function abstractArt(key) {
  const heights = {
    overall: [38, 98, 60],
    build: [30, 65, 105],
    review: [90, 54, 35],
    evidence: [50, 78, 56],
    speed: [65, 100, 45],
    lab: [67, 39, 89],
    hive: [35, 77, 103],
    methods: [88, 59, 40],
    screen: [44, 106, 67],
  }[key] || [45, 90, 65];
  const color = ["#78e4d6", "#ffce72", "#ba9aff"];
  const slab = (x, y, h, i) =>
    `<g transform="translate(${x} ${y})"><path d="M-54 -15 L0 16 54 -15V${h - 15}L0 ${h + 16} -54 ${h - 15}Z" fill="url(#shade${i})" stroke="${color[i]}" stroke-width="1"/><path d="M-54 -14 0 16v${h}l-54 -30Z" fill="#17102366"/><path d="M0 16v${h}" stroke="${color[i]}" opacity=".75"/><path d="M-54 -14 0 -44 54 -14 0 16Z" stroke="${color[i]}" stroke-width="1.8" fill="${color[i]}" fill-opacity=".78"/><path d="M-42 -14 0 -37 42 -14 0 9Z" stroke="#fff8" fill="none"/>${Array.from({ length: Math.floor(h / 13) }, (_, j) => `<path d="M-54 ${-6 + 13 * j}l54 30 54 -30" stroke="${color[i]}" opacity=".26" fill="none"/>`).join("")}<g transform="translate(-14 -21) skewY(0) scale(1.2 .65)"><path d="${[paths.chip, paths.trophy, paths.cloud][i]}" fill="none" stroke="#24182d" stroke-width="2" stroke-linejoin="round"/></g></g>`;
  return `<svg viewBox="0 0 500 265" class="diagram" aria-hidden="true"><defs>${color.map((c, i) => `<linearGradient id="shade${i}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${c}" stop-opacity=".62"/><stop offset="1" stop-color="#211a36"/></linearGradient>`).join("")}</defs><g fill="none" stroke="#ac93ec">${[0.51, 0.62, 0.76, 0.9, 1].map((s, i) => `<path transform="translate(250 164) scale(${s} ${s * 0.44})" opacity="${0.65 - i * 0.12}" d="M-230 0 -115 -199H115L230 0 115 199H-115Z"/>`).join("")}</g>${[0, 2, 1].map((i) => slab(250 + (i - 1) * 101, (i === 1 ? 203 : 158) - heights[i], heights[i], i)).join("")}${[
    [133, 37],
    [384, 49],
    [432, 132],
    [54, 131],
    [341, 212],
    [176, 195],
    [316, 19],
    [125, 104],
    [262, 237],
    [192, 47],
    [226, 27],
  ]
    .map(
      ([x, y], i) =>
        `<path d="M${x} ${y}h7m-3.5-3.5v7" stroke="${color[i % 3]}" stroke-width="1.4"/>`,
    )
    .join("")}</svg>`;
}

const dialog = $("#detail");
let feed = [];
function show(title, tag, body) {
  dialog.innerHTML = `<div class="dlghead"><div><div class="cap">${esc(tag)}</div><h2>${esc(title)}</h2></div><button class="btn icon" aria-label="Close" data-close>${ico("x")}</button></div><div class="scroll">${body}</div>`;
  if (!dialog.open) dialog.showModal();
  dialog.querySelector(".scroll").scrollTop = 0;
}
dialog.addEventListener("close", () => {
  if (location.hash.startsWith("#board/")) location.hash = "board";
});
dialog.addEventListener("click", (e) => {
  if (e.target === dialog) {
    const r = dialog.getBoundingClientRect();
    if (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    )
      dialog.close();
  }
});
const facts = (pairs) =>
  `<dl>${pairs
    .filter(([, v]) => v !== "" && v != null)
    .map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`)
    .join("")}</dl>`;
const grid = (headers, body) =>
  `<div class="tablebox grid"><table><thead><tr>${headers.map((k) => `<th>${esc(k)}</th>`).join("")}</tr></thead><tbody>${body.map((r) => `<tr>${r.map((v) => `<td>${esc(v)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
function historyPlot(ps) {
  let pass = 0,
    n = 0;
  if (!ps.length) return "<p>No dated history.</p>";
  const points = ps.map((p, i) => {
    pass += +p.accepted;
    n += +p.n;
    return {
      x: ps.length === 1 ? 332 : 52 + (i * 560) / (ps.length - 1),
      y: 148 - (120 * pass) / n,
      score: ((100 * pass) / n).toFixed(1) + "%",
      detail: esc(`${pass}/${n} · ${p.date || "undated"} CST`),
      label: p.phase,
    };
  });
  return `<h3>Cumulative acceptance by phase</h3><p class="note">Cumulative passes across recorded phases, ordered by first assignment start (CST). Task mix changes between phases.</p><div class="chart"><svg class="history" role="img" aria-label="${points.map((p) => p.label + ": " + p.score).join("; ")}" viewBox="0 0 660 195">${[0, 50, 100].map((y) => `<path d="M52 ${148 - 1.2 * y}H617" stroke="#383248"/><text x="4" y="${153 - 1.2 * y}">${y}%</text>`).join("")}<polyline fill="none" stroke="var(--mint)" stroke-width="3" points="${points.map((p) => p.x + "," + p.y).join(" ")}"/>${points.map((p) => `<circle cx="${p.x}" cy="${p.y}" r="5" fill="var(--mint)"><title>${esc(p.label)} · ${p.score} · ${p.detail}</title></circle><text x="${p.x}" y="${p.y - 11}" text-anchor="middle">${p.score}</text><text x="${p.x}" y="175" text-anchor="middle">${p.label}</text>`).join("")}</svg></div>`;
}
function profile(id) {
  const r =
    collection("both").find((x) => x.id === id) ||
    collection("both", "overall").find((x) => x.id === id) ||
    collection("local", "screen").find((x) => x.id === id);
  if (!r) return;
  const local = r.local,
    allRanks = D.rank.filter((p) => p.setup_or_route === r.name);
  let body = `<p class="summary">${esc(r.name)}</p>`;
  if (local) {
    const ps = D.phases
      .filter((p) => p.setup === id)
      .sort((a, b) => (a.date || "z").localeCompare(b.date || "z"));
    const fullSet = D.full.find((x) => x.Setup === r.name),
      full = !!fullSet,
      set = fullSet || r.raw;
    body += `<h3>${full ? "Extended run · 144 assignments" : "Screen · 38 assignments"}</h3>`;
    body += facts([
      ["Screen", D.screen.find((x) => x.Setup === r.name).Accepted],
      ["Extended", full ? set.Accepted : "Not completed"],
      ["Hardware", "1 × RTX 3090"],
      ["Quantization", r.quant],
      ["Output cap", set.Cap ? set.Cap + " tokens" : "Unreported"],
      ["Active time", set.Min + " min"],
      ["GPU energy", set["GPU Wh"] + " Wh"],
      ["Throughput", set.Rate + " passes/h"],
    ]);
    body +=
      historyPlot(ps) +
      grid(
        ["Phase", "First start · CST", "Passed", "Time", "Peak", "GPU Wh"],
        ps.map((p) => [
          p.phase,
          p.date.replace("T", " "),
          p.accepted + "/" + p.n,
          (p.wall_s / 60).toFixed(1) + " min",
          p.peak_c + "°C",
          (+p.gpu_wh).toFixed(1),
        ]),
      );
    const misses = D.jobs.filter((j) => j.setup === id && j.accepted === "0");
    body += `<details><summary>Missed assignments (${misses.length})</summary>${
      misses.length
        ? grid(
            ["Task", "Phase", "Seed", "Finish", "Seconds"],
            misses.map((j) => [
              j.task,
              j.phase,
              j.seed,
              j.finish,
              (+j.elapsed_s).toFixed(2),
            ]),
          )
        : "No misses recorded."
    }</details><p class="note">${full ? "The extended history includes the initial screen." : "Only the 38-task screen is available."} Inventory: NVIDIA 621.47 checked Dec 29, after the runs.</p>`;
  } else {
    const ps = D.packets.filter((p) => p.Model === r.name);
    body +=
      facts([
        ["Date", r.raw.Date + ", 2026"],
        ["Time", r.raw["Total s"] + " s"],
        ["Core", r.raw.Core],
        ["Defects", r.raw.Defects],
      ]) +
      `<h3>Packet history</h3><p class="note">One recorded trial per packet, not a time series. Hosted hardware and drivers were not disclosed.</p>${ps.map((p) => `<div class="packet"><span>${esc(p.Packet)}</span><span class="rail"><i style="width:${(100 * p.Seconds) / Math.max(...ps.map((k) => +k.Seconds))}%"></i></span><b>${p.Seconds}s</b><span>${p.Passed}/${p.Possible}</span></div>`).join("")}`;
  }
  body += `<p><a class="btn" href="#arena/reports/${esc(id)}">Read report card ${ico("arrow")}</a></p>`;
  if (allRanks.length)
    body +=
      "<h3>Category results</h3>" +
      grid(
        ["Category", "Rank", "Passed", "Time", "Basis"],
        allRanks.map((x) => [
          cats[x.category][0],
          "#" + x.rank,
          x.passed + "/" + x.possible,
          timing({ ...x, local, seconds: +x.seconds }),
          x.timing,
        ]),
      );
  show(
    r.title,
    r.track + " / " + (local ? "Run history" : "Packet results"),
    body,
  );
}
const friendly = (k) =>
  k
    .replaceAll("_", " ")
    .replaceAll("-", " ")
    .replace(/^./, (x) => x.toUpperCase());
function hive() {
  const lane = [...new Set(D.findings.map((r) => r.lane))].sort();
  $("#work").innerHTML =
    `<div class="row"><h2>Evidence by study</h2><div class="tools">${search("find", "", "Search criteria or findings")}<button class="btn" data-findcsv>${ico("export")} CSV</button></div></div><div class="filterbox hivefilters">${field("study", "Study", [["", "All studies"], ...Object.entries(D.studies).map(([k, t]) => [k, k + " · " + t])])}${field("lane", "Evidence type", [["", "All types"], ...lane.map((k) => [k, friendly(k)])])}<button class="btn" data-hreset>Reset</button></div><div id="hiveresults"></div>`;
  ["#find", "#study", "#lane"].forEach((q) => ($(q).oninput = hiveResults));
  hiveResults();
}
function hiveResults() {
  const query = $("#find").value.trim().toLowerCase(),
    study = $("#study").value,
    lane = $("#lane").value;
  const groups = D.criteria
    .map((c) => {
      const id = c.test_id;
      const ok = [
        id,
        c.capability_or_study_heading,
        D.studies[id[0]],
        c.core_protocol,
      ]
        .join(" ")
        .toLowerCase()
        .includes(query);
      return {
        ...c,
        items: D.findings.filter(
          (r) =>
            r.test_id === id &&
            (!study || id.startsWith(study)) &&
            (!lane || r.lane === lane) &&
            (ok || Object.values(r).join(" ").toLowerCase().includes(query)),
        ),
      };
    })
    .filter((c) => c.items.length);
  feed = groups.flatMap((c) => c.items);
  $("[data-findcsv]").disabled = !feed.length;
  $("#hiveresults").innerHTML =
    `<p class="note" role="status">${feed.length} findings · ${groups.length} criteria. Each cell shows matching rows, not model scores. Purple shows gaps: proposed tests and unknowns.</p>${
      Object.keys(D.studies)
        .map((k) => {
          const cs = groups.filter((c) => c.test_id.startsWith(k));
          if (!cs.length) return "";
          return `<div class="study"><div class="stitle"><span class="letter">${k}</span><b>${esc(D.studies[k])}</b></div><div class="cells">${cs
            .map((c) => {
              const gap = c.items.filter((r) =>
                ["proposal_gap", "unknown"].includes(r.lane),
              ).length;
              return `<button data-criterion="${c.test_id}"><span class="cap">${c.test_id}</span><span class="ct">${esc(c.capability_or_study_heading)}</span><span class="small">${c.items.length} rows · ${gap} gap${gap === 1 ? "" : "s"}</span><span class="rail"><i style="width:${(100 * gap) / c.items.length}%"></i></span></button>`;
            })
            .join("")}</div></div>`;
        })
        .join("") ||
      '<div class="empty">No matching evidence. Try another search.</div>'
    }`;
}
function criterion(id) {
  const c = D.criteria.find((x) => x.test_id === id);
  const hits = feed.filter((r) => r.test_id === id);
  const issues = D.conflicts.filter((r) => r.criteria.includes(id));
  show(
    c.capability_or_study_heading,
    `${id} / ${hits.length} matching rows`,
    `${facts([
      ["Protocol", c.core_protocol || c.capability],
      ["Measure", c.core_measure],
      ["Caution", c.core_caution],
      ["Next checks", c.next_checks],
    ])}${issues.map((i) => `<p class="screenhint">${esc(i.disposition)}</p>`).join("")}<h3>Source records</h3><p class="note">Repeated fact IDs reuse evidence. Counts are not independent tests.</p>${hits
      .map(
        (r) =>
          `<details><summary><small>${esc(r.source_key)} · ${esc(friendly(r.lane))}</small>${esc(r.route_or_pair || r.scope)}${r.value !== "" ? " · " + esc(r.value + " " + r.unit) : ""}</summary>${facts(
            Object.entries(r)
              .filter(
                ([key]) =>
                  ![
                    "lane",
                    "merged_csv_row",
                    "group",
                    "test_id",
                    "source_key",
                  ].includes(key),
              )
              .map(([k, v]) => [friendly(k), v]),
          )}</details>`,
      )
      .join("")}`,
  );
}
function rich(md) {
  const lines = md.split("\n"),
    output = [];
  const format = (t) =>
    esc(t.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1"))
      .replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>")
      .replace(/`([^`]+)`/g, "<code>$1</code>");
  for (let i = 0; i < lines.length; i++) {
    let l = lines[i].trim();
    if (
      !l ||
      l.startsWith("# ") ||
      l.startsWith("[Overview]") ||
      l.startsWith("[CheifBench]")
    )
      continue;
    if (l.startsWith("```")) {
      const block = [];
      while (++i < lines.length && !lines[i].trim().startsWith("```"))
        block.push(lines[i]);
      output.push("<pre>" + esc(block.join("\n")) + "</pre>");
      continue;
    }
    if (l.startsWith("|")) {
      let cells = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        const a = lines[i++]
          .split("|")
          .slice(1, -1)
          .map((t) =>
            t
              .trim()
              .replaceAll("**", "")
              .replaceAll("`", "")
              .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1"),
          );
        if (!/^:?-+/.test(a[0])) cells.push(a);
      }
      i--;
      if (cells.length) output.push(grid(cells[0], cells.slice(1)));
    } else if (l.startsWith("##"))
      output.push("<h3>" + format(l.replace(/^#+ /, "")) + "</h3>");
    else output.push(`<p>${format(l.replace(/^- /, "• "))}</p>`);
  }
  return '<div class="prose">' + output.join("") + "</div>";
}
function lab() {
  const notes = [
    ["team", "Solo vs. team", "35/38 apiece. Different misses."],
    ["scaling", "Four concurrent writers", "32.55 → 51.55 tokens per second"],
    ["retrieval", "Document reranking", "Jina placed one hit behind ACARe."],
    ["pocket", "CPU speech synthesis", "First byte vs. first audible sample"],
    ["nlp", "Small language models", "Frozen settings and follow-up tests"],
  ];
  $("#work").innerHTML =
    `<div class="row"><h2>Experiment reports</h2><span class="small">December 2026</span></div><div class="reports">${notes.map(([key, title, subtitle], i) => `<button class="report" data-report="${key}">${ART.audio ? `<img alt="" src="${ART[["hive", "lab", "evidence", "audio", "review"][i]]}">` : `<span class="letter">0${i + 1}</span>`}<span><b>${title}</b><span class="sub">${subtitle}</span></span>${ico("right")}</button>`).join("")}</div><div class="row"><h2>Model Atlas</h2>${search("datasetSearch", "", "Find a dataset")}</div><div id="archive"></div>`;
  const draw = () => {
    $("#archive").innerHTML =
      Object.entries(D.library)
        .filter(([k]) => normal(k).includes(normal($("#datasetSearch").value)))
        .map(
          ([k, data]) =>
            `<button data-dataset="${k}"><span>${ico("data")}${esc(friendly(k))}</span><span class="small">${data.length - 1} rows ${ico("right")}</span></button>`,
        )
        .join("") || '<p class="note">No matching tables.</p>';
  };
  $("#datasetSearch").oninput = draw;
  draw();
}
function guide() {
  if (page === "methods") {
    $("#work").innerHTML =
      `<div class="panel reader"><h2>Leaderboard rules</h2><div class="prose"><p>Local configurations run on one RTX 3090. Rank by passes, then active time overall or median elapsed time in each role. The 38-task screen uses its own recorded order. It’s part of the 144-assignment run.</p><p>Hosted rankings include clean, complete trials only, ordered by time. They measure 26 checks in five packets. Inspect partial runs and output-format caveats in <a href="#lab">Lab notes</a> under Cloud packets.</p><p>Speed uses median elapsed time across all assignments for local setups accepting at least 90%, and across five packets for clean cloud routes. These workloads differ. There is no combined ranking.</p></div>${rich(D.methods)}</div>`;
    return;
  }
  $("#work").innerHTML =
    `<div id="systems" class="row"><h2>Test systems</h2>${search("hw", "", "Search hardware or drivers")}</div><p class="note">Inventory dates are not run dates. Driver versions are shown only where recorded.</p><div id="rigs"></div><section class="reader panel">${rich(D.hardware.includes("## Run-specific") ? D.hardware.slice(D.hardware.indexOf("## Run-specific")) : D.hardware)}</section>`;
  const draw = () => {
    $("#rigs").innerHTML =
      D.systems
        .filter((s) => normal(s.join(" ")).includes(normal($("#hw").value)))
        .map(
          (s) =>
            `<section class="panel"><h3>${esc(s[0])}</h3>${facts([
              ["Host", s[1]],
              ["Accelerators", s[2]],
              ["System and driver", s[3]],
            ])}</section>`,
        )
        .join("") || "<p>No matching inventory.</p>";
  };
  $("#hw").oninput = draw;
  draw();
}
function action(el) {
  const d = el.dataset;
  if ("standings" in d) exportRows("standings", D.rank);
  else if ("close" in d) dialog.close();
  else if ("credits" in d)
    show(
      "Font licenses",
      "CheifBench",
      "<pre>" +
        esc(D.manropeLicense + "\n" + D["space-groteskLicense"]) +
        "</pre>",
    );
  else if ("hreset" in d) hive();
  else if ("findcsv" in d) exportRows("findings", feed);
  else if (d.criterion) criterion(d.criterion);
  else if (d.report)
    show(el.querySelector("b").textContent, "Lab notes", rich(D[d.report]));
  else if (d.dataset) {
    const key = d.dataset,
      [head, ...values] = D.library[key];
    const note =
      D.notes
        .split("\n")
        .find((l) => l.includes("atlas/" + key + ".csv"))
        ?.split("|")[3] || "";
    show(
      friendly(key),
      "Model Atlas · " + values.length + " rows",
      `<p class="note">${esc(note)}</p><div class="row">${search("tableq", "", "Search this table")}<button class="btn" data-save>${ico("export")} CSV</button></div><div id="sourcetable"></div>`,
    );
    const draw = () => {
      const rows = values.filter((r) =>
        normal(r.join(" ")).includes(normal($("#tableq").value)),
      );
      $("#sourcetable").innerHTML = rows.length
        ? grid(head, rows)
        : '<p class="note">No matching records.</p>';
      const btn = $("[data-save]");
      btn.disabled = !rows.length;
      btn.onclick = () =>
        exportRows(
          key,
          rows.map((r) => Object.fromEntries(head.map((k, i) => [k, r[i]]))),
        );
    };
    $("#tableq").oninput = draw;
    draw();
  }
}
