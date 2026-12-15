(() => {
  const $ = (id) => document.getElementById(id);
  let world;
  try {
    world = TravelWorld.createTravelWorld(document.querySelector("canvas"));
  } catch (e) {
    $("error").showModal();
    throw e;
  }
  const quiz = $("quiz"),
    finish = $("finish"),
    pause = $("pause"),
    skip = $("skip");
  const tasks = [
    ["7 + 5 =", 12, "Ajoute 3 pour faire 10, puis encore 2."],
    ["16 − 7 =", 9, "Enlève 6 pour faire 10, puis encore 1."],
    ["8 + 7 =", 15, "Ajoute 2 pour faire 10, puis encore 5."],
  ];
  let stage,
    run = 0,
    input = "",
    locked = true,
    hudFrame;
  function hud() {
    const { state, progress, turn, remainingKm, fuel } = world.snapshot();
    $("km").textContent = remainingKm + " km";
    $("track").style.transform = "scaleX(" + progress + ")";
    document.querySelector("meter").value = fuel;
    $("route").setAttribute(
      "d",
      "M28 34 Q28 14 " + (28 - Math.max(-19, Math.min(19, turn * 80))) + " 8",
    );
    pause.textContent = state === "paused" ? "▶" : "❚❚";
    pause.setAttribute(
      "aria-label",
      state === "paused" ? "Reprendre" : "Pause",
    );
    pause.disabled = skip.disabled = !["driving", "paused"].includes(state);
    cancelAnimationFrame(hudFrame);
    if (state === "driving") hudFrame = requestAnimationFrame(hud);
  }
  function start() {
    run++;
    stage = 0;
    locked = true;
    finish.close();
    quiz.close();
    world.startJourney(220);
    drive(run);
  }
  async function drive(id) {
    skip.textContent =
      stage === tasks.length ? "Aller à Zurich ⏭" : "Passer la conduite ⏭";
    const leg = world.driveToCheckpoint(
      (stage + 1) / (tasks.length + 1),
      stage === tasks.length ? 6 : 10,
    );
    hud();
    if ((await leg) !== "completed" || id !== run) return;
    hud();
    if (stage === tasks.length) {
      if (
        (await world.arrive(
          matchMedia("(prefers-reduced-motion: reduce)").matches ? 0.01 : 1.35,
        )) !== "completed" ||
        id !== run
      )
        return;
      finish.showModal();
      return;
    }
    $("step").textContent = "ÉTAPE " + (stage + 1) + " SUR " + tasks.length;
    $("question").textContent = tasks[stage][0];
    input = "";
    $("answer").textContent = "?";
    locked = false;
    $("message").textContent = "Trouve le résultat.";
    quiz.showModal();
  }
  async function press(key) {
    if (locked || !quiz.open) return;
    if (key === "OK") {
      if (!input) {
        $("message").textContent = "Tape un nombre.";
        return;
      }
      const [q, result, hint] = tasks[stage];
      if (Number(input) !== result) {
        $("message").textContent = hint;
        input = "";
      } else {
        locked = true;
        $("message").textContent = "Bravo ! On repart.";
        const id = run;
        await new Promise((resolve) => setTimeout(resolve, 1100));
        if (id !== run) return;
        if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
          await quiz.animate([{ opacity: 1 }, { opacity: 0 }], 220).finished;
        if (id !== run) return;
        quiz.close();
        stage++;
        drive(id);
        return;
      }
    } else if (key === "⌫") input = input.slice(0, -1);
    else if (input.length < 2) input += key;
    $("answer").textContent = input || "?";
  }
  for (let key of "123456789⌫0".split("").concat("OK")) {
    const b = document.createElement("button");
    b.textContent = key;
    if (key === "⌫") b.setAttribute("aria-label", "Effacer un chiffre");
    b.onclick = () => press(key);
    $("keys").append(b);
  }
  for (const modal of [quiz, finish])
    modal.oncancel = (e) => e.preventDefault();
  pause.onclick = () => {
    world.snapshot().state === "paused" ? world.resume() : world.pause();
    hud();
  };
  skip.onclick = () => world.skip();
  $("restart").onclick = $("again").onclick = start;
  addEventListener("keydown", (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (quiz.open) {
      const key = { Enter: "OK", Backspace: "⌫" }[e.key] || e.key;
      if (["OK", "⌫"].includes(key) || /^\d$/.test(key)) {
        e.preventDefault();
        if (!e.repeat) press(key);
      }
    } else if (!finish.open && e.code === "Space") {
      e.preventDefault();
      if (!e.repeat) pause.click();
    }
  });
  addEventListener("pagehide", (e) => {
    if (!e.persisted) {
      run++;
      cancelAnimationFrame(hudFrame);
      world.dispose();
    }
  });
  start();
})();
