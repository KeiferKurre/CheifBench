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
      await p.waitForSelector(
        s === "overnight/cad" ? "#night-cad" : "#ar-" + s,
      );
      await p.evaluate(() => document.fonts.ready);
    };
    const text = () => p.innerText("#arena");
    const snap = async (s) => {
      if (process.env.SHOTS)
        await p.screenshot({ path: path.join(process.env.SHOTS, s + ".jpg") });
    };
    await go("battle");
    await snap("battle");
    const counts = await p.evaluate(() => {
      const counts = [];
      for (const list of [localList(), cloudList()]) {
        let pairs = 0;
        for (let i = 0; i < list.length; i++)
          for (const b of list.slice(i + 1)) {
            const a = list[i],
              data = duel(a, b, !a.local);
            if (a.local) {
              const ca = D.jobs.filter((j) => j.setup === a.id).length,
                cb = D.jobs.filter((j) => j.setup === b.id).length;
              if (
                data.length !== Math.min(ca, cb) ||
                ![38, 144].includes(data.length)
              )
                throw Error(a.id + " / " + b.id);
              for (const [r, key] of [
                [a, "a"],
                [b, "b"],
              ]) {
                const expected = (data.length === 38 ? D.screen : D.full).find(
                  (x) => x.Setup === r.name,
                ).Accepted;
                if (sum(data, (x) => x[key]) + "/" + data.length !== expected)
                  throw Error("score mismatch: " + r.id);
              }
            } else if (
              data.length !== 5 ||
              sum(data, (x) => x.n) !== 26 ||
              sum(data, (x) => x.a) !== 26 ||
              sum(data, (x) => x.b) !== 26
            )
              throw Error("cloud coverage");
            pairs++;
          }
        counts.push(pairs);
      }
      return counts;
    });
    console.log("Distinct local and hosted pairs:", counts);
    await p.check("#delta");
    assert.equal(await p.locator("#ledger tbody tr").count(), 4);
    await p.uncheck("#delta");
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
    await go("overnight");
    assert.equal(await p.locator("#night-core tbody tr").count(), 3);
    assert.match(await text(), /17,664/);
    assert.equal(await p.locator("#night-detail tbody tr").count(), 3);
    assert.match(await p.innerText("#night-detail"), /819/);
    await snap("overnight");
    await p.selectOption("#condition", "clicks");
    await p.waitForSelector('#night-detail[data-condition="clicks"]');
    assert.match(await p.innerText("#night-detail"), /16 \/ 1,344/);
    await p.click('a[href="#arena/overnight/cad"]');
    await p.waitForSelector("#night-cad");
    assert.equal(await p.locator("#night-cad tbody tr").count(), 5);
    assert.match(await text(), /240 of 260/);
    await p.reload();
    await p.waitForSelector("#night-cad");
    await p.selectOption("#cad-track", "cpu");
    await p.waitForSelector('#night-cad[data-track="cpu"]');
    assert.match(await text(), /0 of 170/);
    await snap("cad");
    await go("headroom");
    assert.deepEqual(
      await p.locator("#scoreline .slab strong").allTextContents(),
      ["11/12", "11/12"],
    );
    assert.equal(await p.locator("#headroom-matrix tbody tr").count(), 4);
    assert.equal(await p.locator("#headroom-log tbody tr").count(), 12);
    await snap("headroom");
    await p.check("#delta");
    assert.equal(await p.locator("#ledger tbody tr").count(), 2);
    assert.match(await text(), /Crate packing/);
    assert.match(await text(), /Grant allocation/);
    const [headImage] = await Promise.all([
      p.waitForEvent("download"),
      p.click("#shareCard"),
    ]);
    if (process.env.SHOTS)
      await headImage.saveAs(path.join(process.env.SHOTS, "headroom.png"));
    for (const [cap, score, count] of [
      ["18432", "9/12", 2],
      ["24576", "11/12", 2],
      ["20480", "11/12", 2],
    ]) {
      await p.selectOption("#head-cap", cap);
      await p.waitForSelector(`#headroom-log[data-cap="${cap}"]`);
      assert.deepEqual(
        await p.locator("#scoreline .slab strong").allTextContents(),
        [score, "11/12"],
      );
      await p.check("#delta");
      assert.equal(await p.locator("#ledger tbody tr").count(), count);
    }
    await p.reload();
    await p.waitForSelector("#head-cap");
    assert.equal(await p.inputValue("#head-cap"), "20480");
    await go("budget");
    assert.equal(await p.locator("#matrix tbody tr").count(), 8);
    assert.equal(await p.locator("#budget-log tbody tr").count(), 12);
    assert.deepEqual(
      await p.locator("#scoreline .slab strong").allTextContents(),
      ["4/12", "10/12"],
    );
    await snap("budget");
    await p.check("#delta");
    assert.equal(await p.locator("#ledger tbody tr").count(), 6);
    const [sweepImage] = await Promise.all([
      p.waitForEvent("download"),
      p.click("#shareCard"),
    ]);
    if (process.env.SHOTS)
      await sweepImage.saveAs(path.join(process.env.SHOTS, "budget.png"));
    for (const opt of await p
      .locator("#budgetB option")
      .evaluateAll((els) => els.map((o) => o.value))) {
      await p.selectOption("#budgetB", opt);
      await p.waitForFunction(
        (id) => document.querySelector("#budget-log")?.dataset.chosen === id,
        opt,
      );
      assert.equal(await p.locator("#ledger tbody tr").count(), 12);
      assert.equal(await p.locator("#budget-log tbody tr").count(), 12);
    }
    await p.selectOption("#budgetA", "32768-on");
    await p.waitForFunction(
      () =>
        document.querySelector("#budgetA")?.value === "32768-on" &&
        document.querySelector("#budgetB")?.value !== "32768-on",
    );
    await p.reload();
    await p.waitForSelector("#budgetA");
    assert.equal(await p.inputValue("#budgetA"), "32768-on");
    await go("coding");
    assert.equal(await p.locator("#ledger tbody tr").count(), 12);
    assert.equal(await p.locator("#code-scores tbody tr").count(), 4);
    assert.equal(await p.locator("#repeat-delta tbody td").count(), 16);
    assert.ok(
      await p.evaluate(() =>
        D.duel.summary.paired.every((pair) => {
          const rows = D.duel.rows.filter(
            (x) => x.task === pair.task && x.repeat === pair.repeat,
          );
          return (
            pair.cloud_minus_local ===
            Number(rows.find((x) => x.track === "cloud").status === "pass") -
              Number(rows.find((x) => x.track === "local").status === "pass")
          );
        }),
      ),
    );
    assert.equal(await p.locator("#attempts-log tbody tr").count(), 24);
    assert.match(await text(), /Wilson/);
    assert.match(await text(), /4,096 tokens/);
    assert.equal(
      await p
        .locator("#attempts-log tbody tr")
        .filter({ hasText: "Limit · no code" })
        .count(),
      await p.evaluate(
        () =>
          D.duel.rows.filter((r) => r.finish === "length" && !r.answer_bytes)
            .length,
      ),
    );
    assert.deepEqual(
      await p.evaluate(() =>
        Array.from(
          document.querySelectorAll("#scoreline .slab strong"),
          (x) => x.textContent,
        ),
      ),
      await p.evaluate(() =>
        Object.values(D.duel.summary.routes).map((x) => x.passes + "/12"),
      ),
    );
    await snap("coding");
    await p.check("#delta");
    assert.equal(
      await p.locator("#ledger tbody tr").count(),
      await p.evaluate(
        () =>
          D.duel.rows.filter(
            (r) =>
              r.track === "local" &&
              D.duel.rows.some(
                (b) =>
                  b.track === "cloud" &&
                  b.task === r.task &&
                  b.repeat === r.repeat &&
                  (b.status === "pass") !== (r.status === "pass"),
              ),
          ).length,
      ),
    );
    const [image] = await Promise.all([
      p.waitForEvent("download"),
      p.click("#shareCard"),
    ]);
    if (process.env.SHOTS)
      await image.saveAs(path.join(process.env.SHOTS, "coding.png"));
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
    await p.selectOption("#unit", "custom");
    await p.fill("#api", "1.65");
    await p.fill("#attempts", "5");
    await p.fill("#passes", "3");
    assert.match(await text(), /0\.550000/);
    await p.fill("#passes", "0");
    assert.match(await text(), /Undefined/);
    await go("reports");
    assert.match(await text(), /plugins/);
    await p.selectOption("#report", "heretic");
    await p.waitForFunction(
      () =>
        location.hash === "#arena/reports/heretic" &&
        document
          .querySelector("#ar-reports h2")
          .textContent.includes("Heretic"),
    );
    assert.match(await text(), /4096 output tokens/);
    await p.selectOption("#report", "cascade3o");
    await p.waitForFunction(
      () =>
        location.hash === "#arena/reports/cascade3o" &&
        document
          .querySelector("#ar-reports h2")
          .textContent.includes("NVIDIA sampling"),
    );
    assert.match(await text(), /No passing role observed/);
    assert.doesNotMatch(await text(), /Use the matching preset/);
    await p.selectOption("#report", "c0");
    await p.waitForFunction(
      () =>
        location.hash === "#arena/reports/c0" &&
        document
          .querySelector("#arena")
          .innerText.includes("provider hardware"),
    );
    await go("history");
    assert.match(await text(), /Cloud packet runs/);
    assert.match(await text(), /Run date/i);
    assert.match(await text(), /version-history|Compare your own driver/);
    assert.match(await text(), /driver/i);
    await p.selectOption("#newer", "q5b");
    assert.match(await text(), /2 gained · 2 lost/);
    await go("misses");
    assert.match(await text(), /blind22/);
    await p.selectOption("#caseFilter", "q5b");
    assert.equal(await p.locator("#rejects tbody tr").count(), 2);
    await go("submit");
    assert.match(
      await text(),
      /Solve the supplied packet\. Do not use tools\./,
    );
    assert.match(await text(), /verify/);
    for (const width of [320, 390, 768, 1024, 1360]) {
      await p.setViewportSize({ width, height: 850 });
      for (const s of [
        "overnight",
        "overnight/cad",
        "headroom",
        "budget",
        "coding",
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
        if (process.env.ILLUSTRATED === "1")
          await p.evaluate(async () => {
            const im = document.querySelector("img.portrait");
            await im.decode();
            if (!im.naturalWidth) throw Error("missing art");
          });
        assert.ok(
          await p.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
          s + " " + width,
        );
        if (
          width === 390 &&
          [
            "team",
            "battle",
            "cost",
            "coding",
            "budget",
            "headroom",
            "overnight",
          ].includes(s)
        )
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
