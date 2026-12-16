"use strict";
const { typeAnswer } = require("./helpers");
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROMIUM,
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const p = await b.newPage({
      viewport: { width: 720, height: 460 },
      hasTouch: true,
      ignoreHTTPSErrors: !!process.env.PROXY_TEST,
    });
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text().slice(-300));
    });
    await p.goto(process.env.TEST_URL || "http://localhost:3000/");
    assert.equal(await p.evaluate(() => ERM.Data.BONUS.length), 18);
    for (const mode of ["walk", "bike", "car"]) {
      await p.evaluate((mode) => {
        const app = ERM.App;
        if (mode === "walk") app.enterStory();
        else app.enterFree(mode === "bike" ? "alsace" : "europe");
        const [from, to] =
          mode === "car"
            ? ["strasbourg", "zurich"]
            : ["sxb-centre", "sxb-gare"];
        Object.assign(app.world(), {
          current: from,
          leg: { from, to, q: 0, game: "station" },
        });
        app.skills().focus = "add";
        app.startLeg();
        ERM.Travel.pause();
      }, mode);
      assert(await p.isVisible("#travel-skip"));
      assert.equal(await p.isVisible("#travel-tank"), mode === "car");
      if (process.env.SHOTS)
        await p.screenshot({ path: process.env.SHOTS + "/" + mode + ".jpg" });
      await p.tap("#travel-skip");
      await p.waitForSelector(mode === "car" ? ".st2-keys" : ".keypad");
      assert(await p.isVisible("#travel-canvas"));
      assert(await p.isVisible(mode === "car" ? ".stage-station" : ".game-banner"));
      assert.equal(await p.evaluate(() => ERM.App.world().leg.q), 0);
      if (mode === "car") {
        assert(await p.isVisible(".st2-pump"));
        const question = await p.evaluate(() => ERM.App.current());
        await p.tap(".st2-key[data-d='1']");
        assert.match(await p.textContent(".st2-now"), new RegExp((question.a + 1) + " L"));
        assert.match(await p.evaluate(() => ERM.App.questionSpeech()), /réservoir/);
        await typeAnswer(p, question);
        assert.equal(await p.evaluate(() => ERM.App.world().leg.q), 1);
      }
      const expected = mode === "car" ? Math.min(100, 77.245 + 5 * await p.evaluate(() => ERM.App.current().b)) : 100;
      assert.equal(await p.evaluate(() => +ERM.App.state().fuel.toFixed(3)), expected);
      await p.tap("#btn-welcome");
      console.log(mode, "OK");
    }
    assert.deepEqual(errors, []);
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
