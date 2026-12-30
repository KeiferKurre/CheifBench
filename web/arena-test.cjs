const assert = require("node:assert/strict"),
  { chromium } = require("playwright-core"),
  path = require("node:path");
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROME || "/usr/sbin/google-chrome-stable",
  });
  try {
    const p = await b.newPage({
      offline: true,
      acceptDownloads: true,
      viewport: { width: 1360, height: 970 },
    });
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (e) => {
      if (e.type() === "error") errors.push(e.text());
    });
    p.setDefaultTimeout(2500);
    const base = require("url").pathToFileURL(
      path.resolve(process.argv[2] || "docs/index.html"),
    ).href;
    const go = async (s) => {
      await p.goto(base + "#arena/" + s);
      await p.waitForSelector("#ar-" + s);
      await p.evaluate(() => document.fonts.ready);
    };
    const text = () => p.innerText("#arena");
    const snap = async (s) => {
      if (process.env.SHOTS)
        await p.screenshot({ path: path.join(process.env.SHOTS, s + ".jpg") });
    };
    await go("battle");
    await snap("battle");
    assert.equal(await p.locator("#ledger tr").count(), 145);
    assert.match(await text(), /142\/144/);
    assert.equal(
      await p.evaluate(
        () => matches("inkmrf", "q5b").filter((r) => r.a !== r.b).length,
      ),
      4,
    );
    await p.selectOption("#rival", "iq3");
    assert.equal(await p.locator("#ledger tr").count(), 39);
    await p.reload();
    await p.waitForSelector("#rival");
    assert.equal(await p.inputValue("#rival"), "iq3");
    await p.selectOption("#division", "cloud");
    assert.equal(await p.locator("#ledger tr").count(), 6);
    await go("relay");
    assert.match(await text(), /11\/12/);
    assert.match(await text(), /12\/12/);
    await snap("relay");
    const [download] = await Promise.all([
      p.waitForEvent("download"),
      p.click("#shareCard"),
    ]);
    assert.match(download.suggestedFilename(), /png$/);
    if (process.env.SHOTS)
      await download.saveAs(path.join(process.env.SHOTS, "card.png"));
    await go("team");
    assert.match(await text(), /35\/38/);
    await snap("team");
    assert.equal(await p.locator("#pairs tbody tr").count(), 9);
    await p.selectOption("#author", { index: 1 });
    assert.equal(await p.locator("#pairs tbody tr").count(), 3);
    await go("gpu");
    assert.equal(await p.locator("#rigs tbody tr").count(), 42);
    await p.fill("#vram", "8");
    assert.equal(await p.locator("#rigs tbody tr").count(), 0);
    await p.selectOption("#gpu", "halo");
    assert.match(await text(), /35\/38/);
    await go("cost");
    await p.fill("#price", "1");
    await p.fill("#api", "0");
    assert.match(await text(), /0\.309/);
    await p.fill("#api", "-8");
    assert.match(await text(), /nonnegative/);
    await go("reports");
    assert.match(await text(), /plugins/);
    await go("history");
    assert.match(await text(), /driver/i);
    await go("misses");
    assert.match(await text(), /blind22/);
    await go("submit");
    assert.match(await text(), /verify/);
    for (const width of [320, 390, 768, 1024, 1360]) {
      await p.setViewportSize({ width, height: 850 });
      for (const s of [
        "battle",
        "team",
        "relay",
        "gpu",
        "cost",
        "reports",
        "history",
        "misses",
        "submit",
      ]) {
        await go(s);
        assert.ok(
          await p.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
          s + " " + width,
        );
        if (width === 390 && ["team", "battle", "cost"].includes(s))
          await snap(s + "-phone");
      }
    }
    assert.deepEqual(errors, []);
    console.log("Arena OK", b.version());
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
