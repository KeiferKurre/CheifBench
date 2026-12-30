const assert = require("node:assert/strict"),
  fs = require("fs"),
  path = require("path");
const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROME || "/usr/sbin/google-chrome-stable",
    headless: true,
  });
  try {
    const ctx = await b.newContext({
      viewport: { width: 1400, height: 940 },
      offline: true,
      acceptDownloads: true,
    });
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (x) => errors.push(String(x)));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    page.on("request", (r) => {
      if (r.url().startsWith("http")) errors.push("unexpected request");
    });
    page.setDefaultTimeout(3500);
    const go = async () => {
      await page.goto(
        require("url").pathToFileURL(
          path.resolve(process.argv[2] || "docs/index.html"),
        ).href,
      );
      await page.waitForFunction(() => typeof D !== "undefined" && !!D);
      await page.evaluate(() => document.fonts.ready);
    };
    await go();
    const $ = (s) => page.locator(s),
      click = async (s) => $(s).first().click(),
      txt = async (s) => $(s).first().innerText(),
      val = async (s) => $(s).count();
    const snap = async (n) => {
      if (process.env.SHOTS)
        await page.screenshot({
          path: path.join(process.env.SHOTS, n + ".png"),
        });
    };
    assert.equal(await val("[data-model]"), 14);
    assert.match(await txt("[data-model]"), /Inkling/);
    await snap("home");
    if (process.env.ILLUSTRATED !== "1") {
      assert.equal(await page.evaluate(() => Object.keys(ART).length), 0);
      assert.equal(await val(".portrait, .report img"), 0);
      assert.ok(
        !fs
          .readFileSync(process.argv[2] || "docs/index.html", "utf8")
          .includes("data:image/"),
      );
    } else assert.equal(await val(".portrait"), 1);
    await $("#search").fill("inkling nvfp4");
    assert.equal(await val("[data-model]"), 1);
    await click('[data-cat="build"]');
    assert.equal(await $("#search").inputValue(), "inkling nvfp4");
    await $("#search").fill("");
    await click('[data-cat="overall"]');
    await click('[data-track="cloud"]');
    assert.equal(await val("[data-model]"), 11);
    await click('[data-track="both"]');
    assert.equal(await val("[data-model]"), 25);
    await click('.pane:last-child [data-sort="seconds"]');
    assert.equal(
      await page.evaluate(
        () =>
          document.activeElement.closest(".pane") ===
          document.querySelector(".pane:last-child"),
      ),
      true,
    );
    const [pairCsv] = await Promise.all([
      page.waitForEvent("download"),
      click("[data-csv]"),
    ]);
    const groupCsv = fs
      .readFileSync(await pairCsv.path(), "utf8")
      .trim()
      .split("\n");
    assert.equal(groupCsv.length, 26);
    assert.ok(groupCsv[0].includes("score_unit"));
    assert.ok(groupCsv.slice(1, 15).every((l) => l.startsWith('"Local"')));
    assert.ok(groupCsv.slice(15).every((l) => l.startsWith('"Cloud"')));
    await click('[data-track="local"]');
    await $("#search").fill("qwen4");
    assert.equal(await val("[data-model]"), 4);
    await $("#search").fill("nonsense");
    assert.equal(await val("[data-model]"), 0);
    await $("#search").fill("");
    await click('[data-cat="build"]');
    assert.match(await txt("[data-model]"), /Qwen4/);
    await click('[data-cat="overall"]');
    await click("[data-model]");
    await page.waitForSelector("dialog[open] svg.history");
    assert.match(await txt("dialog"), /142/);
    await page.keyboard.press("Escape");
    await page.waitForFunction(
      () =>
        !document.querySelector("dialog").open && location.hash === "#board",
    );
    await click("[data-filter]");
    await $("#quant").selectOption("NVFP4");
    assert.ok((await val("[data-model]")) >= 1);
    await click("[data-clear]");
    await click("[data-filter]");
    await click('[data-sort="energy"]');
    assert.match(await txt("[data-model]"), /Unbound/);
    await click('[data-track="cloud"]');
    await click("[data-model]");
    await page.waitForSelector("dialog[open]");
    assert.match(await txt("dialog"), /Terra/);
    await click("[data-close]");
    await page.waitForFunction(() => !document.querySelector("dialog").open);
    await click('[href="#hive"]');
    await page.waitForSelector("[data-criterion]");
    assert.equal(await val("[data-criterion]"), 63);
    await $("#find").fill("A01");
    await click('[data-criterion="A01"]');
    await page.waitForSelector("dialog[open]");
    assert.match(await txt("dialog"), /Reviewer rescue/);
    await page.keyboard.press("Escape");
    await click('[href="#lab"]');
    await page.waitForSelector("#archive");
    await click('[data-dataset="rerankers"]');
    assert.match(await txt("dialog"), /Jina/);
    await page.keyboard.press("Escape");
    await click('[href="#hardware"]');
    await page.waitForSelector("#systems");
    assert.match(await txt("#rigs"), /621.47/);
    await click('[href="#methods"]');
    await page.waitForSelector(".prose");
    for (const width of [320, 360, 390, 640, 768, 1000, 1280]) {
      await page.setViewportSize({ width, height: 900 });
      for (const key of ["board", "hive", "hardware", "lab", "methods"]) {
        await page.evaluate((k) => {
          location.hash = k;
        }, key);
        await page.waitForFunction((k) => page === k, key);
        const extra = await page.evaluate(
          () => document.documentElement.scrollWidth - innerWidth,
        );
        assert.ok(extra === 0, [key, width, extra].join(" "));
        if (key === "board") {
          const overflow = await page.evaluate(
            () =>
              document.querySelector(".tablebox").scrollWidth -
              document.querySelector(".tablebox").clientWidth,
          );
          assert.equal(overflow, 0, "table " + width);
          if ([390, 768, 1280].includes(width)) await snap("home" + width);
        }
        if (width === 1280) await snap(key);
      }
    }
    await page.setViewportSize({ width: 390, height: 844 });
    await click('[href="#board"]');
    await page.waitForSelector("#search");
    await click('[data-track="local"]');
    await snap("phone");
    if (await val(".portrait.overall"))
      assert.ok(
        await page.evaluate(() => {
          let b = document
            .querySelector(".portrait.overall")
            .getBoundingClientRect();
          return b.left + b.width * 0.82 < innerWidth;
        }),
        "portrait cropped at face",
      );
    await page.setViewportSize({ width: 1440, height: 920 });
    await click('[data-track="both"]');
    await snap("pair");
    await click('[data-track="local"]');
    await click('[data-cat="build"]');
    await snap("build");
    await click('[data-cat="screen"]');
    assert.equal(await val("[data-model]"), 42);
    await click('[data-model="heretic"]');
    await page.waitForSelector("dialog[open]");
    assert.match(await txt("dialog"), /Not completed/);
    await page.keyboard.press("Escape");
    await page.waitForSelector("dialog[open]", { state: "hidden" });
    await click('[data-cat="overall"]');
    await click('[data-model="inkmrf"]');
    await page.waitForSelector("dialog[open] svg.history");
    await snap("profile");
    await page.keyboard.press("Escape");
    await page.waitForSelector("dialog[open]", { state: "hidden" });
    const [download] = await Promise.all([
      page.waitForEvent("download"),
      click("[data-csv]"),
    ]);
    assert.equal(
      fs
        .readFileSync(await download.path(), "utf8")
        .trim()
        .split("\n").length,
      15,
    );
    await click('[href="#hive"]');
    await page.waitForSelector("#study");
    await $("#study").selectOption("B");
    assert.equal(await val("[data-criterion]"), 6);
    await click('[data-criterion="B06"]');
    assert.equal(await val("dialog details"), 128);
    await page.keyboard.press("Escape");
    await click('[href="#board"]');
    await page.waitForSelector("#search");
    await page.keyboard.press("/");
    assert.equal(
      await page.evaluate(() => document.activeElement.id),
      "search",
    );
    await $("#search").fill("Terra");
    await click('[data-track="cloud"]');
    assert.equal(await val("[data-model]"), 1);
    await $("#search").fill("");
    assert.equal(await val("[data-model]"), 11);
    await click('[data-track="local"]');
    const expected = await page.evaluate(() => D.rank);
    for (const track of ["local", "cloud", "both"]) {
      await click(`[data-track="${track}"]`);
      for (const cat of ["overall", "build", "review", "evidence", "speed"]) {
        await click(`[data-cat="${cat}"]`);
        const ids = await page.evaluate(() =>
          [...document.querySelectorAll("[data-model]")].map(
            (el) => el.querySelector(".mn").firstChild.textContent,
          ),
        );
        assert.deepEqual(
          ids,
          expected
            .filter(
              (r) =>
                r.category === cat &&
                (track === "both" || r.track.toLowerCase() === track),
            )
            .map((r) => r.card_label),
        );
      }
    }
    await click('[data-track="local"]');
    await click('[data-cat="overall"]');
    await click("[data-filter]");
    assert.equal(await val('#driver option[value="Not disclosed"]'), 0);
    await click('[data-track="both"]');
    await $("#driver").selectOption("Not disclosed");
    assert.equal(await val("[data-model]"), 11);
    await $("#hardware").selectOption("RTX 3090");
    assert.equal(await val("[data-model]"), 14);
    await click('[data-track="local"]');
    await click("[data-clear]");
    await click("[data-filter]");
    await click('[data-cat="screen"]');
    assert.match(await txt(".meta"), /42/);
    await $("#search").fill("Heretic");
    assert.equal(await val("[data-model]"), 1);
    await $("#search").fill("");
    await click('[data-track="cloud"]');
    await click("[data-model]");
    await page.waitForSelector("dialog[open]");
    await page.reload();
    await page.waitForSelector("dialog[open]");
    assert.match(await txt("dialog"), /Terra/);
    await page.keyboard.press("Escape");
    await page.waitForFunction(() => !document.querySelector("dialog").open);
    assert.equal(await val("[data-model]"), 11, "cloud route restored");
    await click('[href="#lab"]');
    await page.waitForSelector("#archive");
    for (const table of await page.evaluate(() => Object.keys(D.library))) {
      await click(`[data-dataset="${table}"]`);
      await page.waitForSelector("dialog[open]");
      assert.ok(await val("dialog tbody tr"));
      await page.keyboard.press("Escape");
    }
    await page.evaluate(() => (location.hash = "board/c99"));
    await page.waitForSelector("[data-model]");
    assert.ok((await val("[data-model]")) > 0);
    assert.equal(await val("dialog[open]"), 0);
    assert.equal(
      await page.evaluate(() =>
        historyPlot([{ accepted: 3, n: 4, phase: "p", date: "2026" }]).includes(
          "NaN",
        ),
      ),
      false,
    );
    assert.deepEqual(errors, []);
    console.log("OK", b.version());
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
