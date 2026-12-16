"use strict";
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const { typeAnswer } = require("./helpers");
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROMIUM,
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const p = await b.newPage({
      viewport: { width: 720, height: 540 },
      hasTouch: true,
      ignoreHTTPSErrors: !!process.env.PROXY_TEST,
    });
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text().slice(-300));
    });
    await p.goto(process.env.TEST_URL || "http://localhost:3000/");
    // Observe the instance without replacing any rendering or grading operation.
    const observe = () =>
      p.evaluate(() => {
        const track = ERM.TravelUI.track;
        ERM.TravelUI.track = (w, s) => {
          window.observe = () => w.snapshot();
          track(w, s);
        };
      });
    await observe();
    await p.evaluate(() => {
      const app = ERM.App;
      app.enterFree("europe");
      app.state().stars = 300;
      app.skills().focus = "add";
      app.skills().tracks.add.win = Array(9).fill("F");
      Object.assign(app.world(), {
        current: "strasbourg",
        leg: { from: "strasbourg", to: "zurich", q: 0, game: "peage" },
      });
      app.startLeg();
      document.querySelector("#btn-garage").click();
    });
    assert.equal(await p.evaluate(() => observe().state), "paused");
    await p.tap('.veh-card[data-vehicle="bus"]');
    await p.tap("#equip");
    await p.tap("#garage-close");
    assert.equal(await p.evaluate(() => observe().vehicle), "bus");
    await p.evaluate(() => document.querySelector("#travel-skip").click());
    await p.waitForSelector(".tp-src");
    await typeAnswer(p, await p.evaluate(() => ERM.App.current()));
    await p.tap(".bonus-toast .skill-btn");
    await p.waitForTimeout(1500);
    assert(await p.isVisible("#album .bonus-card"));
    assert.equal(await p.evaluate(() => observe().state), "stopped");
    await p.tap("#album-close");
    await p.waitForSelector("#travel-skip");
    await p.reload();
    await observe();
    await p.click('#btn-free'); await p.tap('.free-card[data-map="europe"]');
    await p.tap("#btn-continue");
    await p.waitForFunction(() => window.observe);
    const saved = await p.evaluate(() => [
      ERM.App.state().vehicle,
      observe().vehicle,
      observe().color,
      ERM.App.skills().rewards,
      ERM.App.world().leg.q,
      ERM.App.state().stars,
    ]);
    assert.deepEqual(saved, ["bus", "bus", "#73d700", ["add:0"], 1, 301]);
    assert.deepEqual(errors, []);
    console.log("Garage, attente album, bonus et reprise du bus OK");
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
