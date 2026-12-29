"use strict";
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROMIUM,
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const p = await b.newPage({
      viewport: { width: 480, height: 320 },
      ignoreHTTPSErrors: !!process.env.PROXY_TEST,
    });
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text().slice(0, 120));
    });
    await p.goto(process.env.TEST_URL || "http://localhost:3000/");
    const fleet = await p.evaluate(() => {
      const c = document.createElement("canvas");
      c.style.cssText = "width:384px;height:216px";
      document.body.append(c);
      window.world = TravelWorld.createTravelWorld(c);
      window.surface = c;
      world.startJourney({ from: "strasbourg", to: "zurich", map: "europe" });
      return ERM.Data.VEHICLES.map(({ id, color }) => ({ id, color }));
    });
    for (const { id, color } of fleet) {
      const [snap, image] = await p.evaluate((id) => {
        world.setVehicle(id);
        return [world.snapshot(), surface.toDataURL("image/jpeg", 0.9)];
      }, id);
      assert.equal(snap.vehicle, id);
      assert.equal(snap.color, color);
      if (process.env.SHOTS)
        require("fs").writeFileSync(
          process.env.SHOTS + "/" + id + ".jpg",
          Buffer.from(image.split(",")[1], "base64"),
        );
    }
    await p.evaluate(() => {
      world.dispose();
      world.dispose();
    });
    assert.equal(fleet.length, 16);
    assert.deepEqual(errors, []);
    console.log("16 véhicules, teintes garage et double libération OK");
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
