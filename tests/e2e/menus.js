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
      viewport: { width: 1024, height: 768 },
      hasTouch: true,
      ignoreHTTPSErrors: !!process.env.PROXY_TEST,
    });
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("response", (r) => {
      if (r.status() >= 400 && r.url().includes("assets/"))
        errors.push(r.url());
    });
    await p.goto(process.env.TEST_URL || "http://localhost:3000/");
    const tap = (s) => p.tap(s);
    const shot = async (n) => {
      await p.waitForTimeout(500);
      if (process.env.SHOTS)
        await p.screenshot({ path: process.env.SHOTS + "/" + n + ".jpg" });
    };
    await p.evaluate(() => {
      window.homeGL = document
        .querySelector("#home-car canvas")
        .getContext("webgl2");
    });
    await tap("#btn-story");
    await p.waitForFunction(() => homeGL.isContextLost());
    assert(await p.isDisabled('[data-ch="4"]'));
    await p.tap('[data-ch="4"]', { force: true });
    assert(await p.isVisible("#menu-back"));
    await tap("#menu-back");
    await tap("#menu-album");
    await tap("#album-close");
    await tap("#menu-settings");
    await tap("#menu-motion");
    await tap("#menu-back");
    await tap("#btn-creative");
    assert(await p.evaluate(() => ERM.App.isCreative()));
    await tap("#menu-back");
    assert(!(await p.evaluate(() => ERM.App.isCreative())));
    await tap("#btn-creative");
    await tap('[data-map="europe"]');
    await tap("#btn-garage");
    assert.equal(await p.locator(".veh-card:not(.locked)").count(), 16);
    await p.evaluate(() => {
      window.garageGL = document
        .querySelector(".garage-stage canvas")
        .getContext("webgl2");
    });
    for (let i = 0; i < 16; i++) {
      await p.locator(".veh-card").nth(i).tap();
      assert.equal(await p.locator(".veh-card[aria-pressed=true]").count(), 1);
    }
    await tap("#equip");
    await tap("#garage-close");
    await p.waitForFunction(() => garageGL.isContextLost());
    await p.reload();
    assert.deepEqual(
      await p.evaluate(() => [
        ERM.App.isCreative(),
        ERM.App.state().vehicle,
        ERM.App.state().stars,
      ]),
      [true, "porsche", 0],
    );
    await tap("#btn-welcome");
    assert.deepEqual(
      await p.evaluate(() => [ERM.App.isCreative(), ERM.App.state().vehicle]),
      [false, "citadine"],
    );
    console.log("16 aperçus, isolation Créatif, fermeture des contextes 3D OK");
    await p.evaluate(() => {
      const a = ERM.App;
      a.enterFree("europe");
      a.skills().focus = "add";
      a.state().fuel = 65;
      Object.assign(a.world(), {
        current: "strasbourg",
        leg: { from: "strasbourg", to: "zurich", game: "station", q: 0 },
      });
      window.events = [];
      a.onRefuel((e) => events.push(e));
      a.startLeg();
      ERM.Travel.pause();
    });
    await tap("#travel-full");
    await p.waitForFunction(() => !!document.fullscreenElement);
    const games = ["station", "peage", "parking"];
    for (const [i, game] of games.entries()) {
      await p.waitForSelector("#travel-skip");
      await p.evaluate(() => document.querySelector("#travel-skip").click());
      await p.waitForSelector(".stage-" + game);
      await shot(game);
      const q = await p.evaluate(() => ERM.App.current());
      const rect = await p.evaluate(() => {
        const panel = document.querySelector("#screen-game");
        return [
          !!document.fullscreenElement,
          panel.scrollWidth - panel.clientWidth,
          panel.scrollHeight - panel.clientHeight,
        ];
      });
      console.log(game, rect);
      assert(rect[0] && rect[1] < 2 && rect[2] < 2);
      if (i === 0) await tap(".st2-key[data-d='1']");
      const before = await p.evaluate(() => ERM.App.state().fuel);
      await typeAnswer(p, q);
      if (i === 0) {
        const [fuel, events] = await p.evaluate(() => [
          ERM.App.state().fuel,
          window.events,
        ]);
        assert.equal(events.length, 1);
        assert.equal(
          fuel,
          Math.min(100, before + (100 * q.b) / events[0].capacity),
        );
        await p.evaluate(() => (ERM.App.state().fuel = 100));
      }
      if (i < 2)
        await p.evaluate((g) => (ERM.App.world().leg.game = g), games[i + 1]);
    }
    await tap("#btn-welcome");
    await shot("resume");
    await tap("#resume-trip");
    await p.waitForSelector("#travel-skip");
    assert.deepEqual(errors, []);
    console.log("3 scènes plein écran, litres validés, reprise OK");
  } finally {
    await b.close();
  }
})();
