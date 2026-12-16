"use strict";
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
(async () => {
  for (const gl of [false, true]) {
    const browser = await chromium.launch({
      executablePath: process.env.CHROMIUM,
      args: [gl ? "--enable-unsafe-swiftshader" : "--disable-webgl"],
    });
    try {
      const p = await browser.newPage({
        viewport: { width: 390, height: 844 },
        hasTouch: true,
        reducedMotion: "reduce",
        ignoreHTTPSErrors: !!process.env.PROXY_TEST,
      });
      const errors = [];
      p.on("pageerror", (e) => errors.push(e.message));
      p.on("console", (m) => {
        if (m.type() === "error" && /WebGL|shader/i.test(m.text()))
          errors.push(m.text());
      });
      await p.goto(process.env.TEST_URL || "http://localhost:3000/");
      await p.evaluate(() => document.fonts.ready);
      assert(await p.isVisible(gl ? "#home-car canvas" : "#home-car img"));
      const last = await p.locator("#btn-creative").boundingBox();
      assert(last.y + last.height <= 844);
      for (const [width, height] of [
        [320, 680],
        [390, 844],
        [768, 1024],
        [1024, 768],
      ]) {
        await p.setViewportSize({ width, height });
        for (const s of [
          "#btn-garage",
          "#menu-album",
          "#menu-settings",
          "#btn-mentor",
        ]) {
          const box = await p.locator(s).boundingBox();
          assert(
            box.x >= 0 && box.x + box.width <= width + 1 && box.height >= 44,
            s + " " + width,
          );
        }
        await p.tap("#btn-garage");
        await p.waitForSelector(
          gl ? ".garage-stage canvas" : ".garage-stage img",
        );
        await p.tap(".garage-arrow:last-child");
        await p.waitForTimeout(300);
        if (process.env.SHOTS)
          await p.screenshot({
            path: process.env.SHOTS + "/garage" + width + gl + ".jpg",
          });
        await p.tap("#garage-close");
      }
      if (gl)
        await p.evaluate(() => {
          const c = document.createElement("canvas");
          c.style.cssText = "width:480px;height:320px";
          document.body.append(c);
          const w = TravelWorld.createTravelWorld(c);
          w.startJourney({ from: "strasbourg", to: "zurich", map: "europe" });
          const sky = document.createElement("canvas");
          if (w.setBackdrop(sky)) throw Error("ratio");
          sky.width = 600;
          if (!w.setBackdrop(sky)) throw Error("panorama");
          w.dispose();
        });
      assert.deepEqual(errors, []);
      console.log(gl ? "WebGL 2" : "Statique", "OK");
    } finally {
      await browser.close();
    }
  }
})();
