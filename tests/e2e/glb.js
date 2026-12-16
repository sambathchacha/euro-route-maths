const { chromium } = require("playwright"),
  assert = require("node:assert/strict");
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM,
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const page = await browser.newPage({
      viewport: { width: 800, height: 500 },
      ignoreHTTPSErrors: !!process.env.PROXY_TEST,
      reducedMotion: "reduce",
    });
    const errors = [],
      requested = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("request", (r) => {
      if (r.url().endsWith(".glb")) requested.push(r.url().split("/").pop());
    });
    await page.goto(process.env.TEST_URL || "http://localhost:3000/");
    await page.waitForSelector("#home-car canvas");
    await page.waitForTimeout(1400);
    assert.deepEqual(requested, ["citadine.glb"]);
    const shot = async (n) => {
      if (process.env.SHOTS)
        await page.screenshot({ path: process.env.SHOTS + "/" + n + ".jpg" });
    };
    await shot("home");
    await page.click("#btn-story");
    await page.evaluate(() => {
      let c = document.createElement("canvas");
      c.style.cssText =
        "position:fixed;inset:0;z-index:9999;width:100vw;height:100vh";
      document.body.append(c);
      window.c = c;
      window.w = TravelWorld.createTravelWorld(c, "garage");
    });
    for (const id of ["citadine", "course", "poidslourd"]) {
      for (const glb of [false, true]) {
        if (!glb) await page.route("**/*.glb", (r) => r.abort());
        else await page.unroute("**/*.glb");
        await page.evaluate((id) => {
          w.setVehicle("taxi");
          w.setVehicle(id);
        }, id);
        if (glb)
          await page.waitForFunction(() => w.snapshot().model.format === "glb");
        else await page.waitForTimeout(250);
        const result = await page.evaluate(async () => {
          const render = async (i) => {
            await new Promise((r) => requestAnimationFrame(r));
            w.studioAngle(2.1 + 0.012 * i);
          };
          for (let i = 0; i < 4; i++) await render(i);
          const t = performance.now();
          for (let i = 0; i < 16; i++) await render(i);
          return {
            ...w.snapshot().model,
            ms: Math.round((performance.now() - t) / 16),
            size: [c.width, c.height],
          };
        });
        assert.equal(result.format, glb ? "glb" : "procedural");
        console.log(id, JSON.stringify(result));
        if (glb) await shot("garage-" + id);
      }
    }
    await page.evaluate(() => {
      w.setVehicle("course");
      w.setVehicle("police");
    });
    await page.waitForTimeout(300);
    assert.equal(
      await page.evaluate(() => w.snapshot().model.format),
      "procedural",
    );
    await page.evaluate(() => {
      w.dispose();
      c.replaceWith((c = c.cloneNode()));
      w = TravelWorld.createTravelWorld(c);
      w.startJourney({ from: "strasbourg", to: "zurich", map: "europe" });
    });
    for (const id of ["citadine", "course", "poidslourd"]) {
      await page.evaluate((id) => w.setVehicle(id), id);
      await page.waitForFunction(() => w.snapshot().model.format === "glb");
      const r = await page.evaluate(() => {
        w.driveToCheckpoint(w.snapshot().progress + 0.025);
        w.skip();
        return w.snapshot().model;
      });
      assert.equal(r.wheels, id === "poidslourd" ? 6 : 4);
      assert(r.rotation < 0);
      await shot("road-" + id);
    }
    await page.evaluate(() => {
      w.setVehicle("course");
      w.dispose();
      w.dispose();
    });
    assert.deepEqual(errors, []);
    console.log("OK");
  } finally {
    await browser.close();
  }
})();
