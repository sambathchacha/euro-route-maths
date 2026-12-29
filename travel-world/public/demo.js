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

  const { maps, plan } = TravelWorld;
  let selected = plan();
  const picker = $("picker"),
    map = $("map"),
    from = $("from"),
    to = $("to");
  function options(el, ids, selectedId) {
    const cities = maps[map.value].cities;
    el.replaceChildren(
      ...ids
        .sort((a, b) => cities[a].name.localeCompare(cities[b].name, "fr"))
        .map((id) => new Option(cities[id].name, id)),
    );
    if (ids.includes(selectedId)) el.value = selectedId;
  }
  function choice() {
    return { map: map.value, from: from.value, to: to.value };
  }
  function describe() {
    const r = plan(choice());
    $("info").textContent =
      r.km +
      " km · " +
      r.road +
      " — " +
      [...new Set(r.parts.map((p) => p.name))].join(", ");
  }
  function destinations(id) {
    const ids = maps[map.value].routes.flatMap((r) =>
      r.a === from.value ? [r.b] : r.b === from.value ? [r.a] : [],
    );
    options(to, ids, id);
    describe();
  }
  function select(m, a, b) {
    map.value = m;
    options(from, Object.keys(maps[m].cities), a);
    destinations(b);
  }
  map.onchange = () => select(map.value);
  from.onchange = () => destinations();
  to.onchange = describe;
  $("flip").onclick = () => select(map.value, to.value, from.value);
  for (const [m, a, b] of [
    ["france", "marseille", "nice"],
    ["europe", "zurich", "milan"],
    ["france", "paris", "orleans"],
    ["europe", "oslo", "stockholm"],
    ["europe", "strasbourg", "zurich"],
  ]) {
    const btn = document.createElement("button"),
      r = plan({ map: m, from: a, to: b });
    btn.textContent = r.a.name + " → " + r.b.name;
    btn.onclick = () => select(m, a, b);
    $("examples").append(btn);
  }
  const confirmTrip = $("confirm-trip");
  let resumeOnClose = false;
  function choose() {
    if (picker.open) return;
    const state = world.snapshot().state;
    resumeOnClose = state === "driving" || state === "arriving";
    if (resumeOnClose) {
      world.pause();
      hud();
    }
    select(selected.map, selected.from, selected.to);
    picker.showModal();
  }
  $("choose").onclick = choose;
  document.querySelectorAll(".change").forEach((b) => (b.onclick = choose));
  $("cancel").onclick = () => picker.close();
  picker.onclose = () => {
    if (resumeOnClose && !picker.open) {
      world.resume();
      hud();
    }
    resumeOnClose = false;
  };
  function switchRoute() {
    resumeOnClose = false;
    selected = plan(choice());
    confirmTrip.close();
    picker.close();
    start();
  }
  $("go").onclick = () => {
    if (finish.open) return switchRoute();
    $("new-trip").textContent =
      "Repartir de " +
      maps[map.value].cities[from.value].name +
      " vers " +
      maps[map.value].cities[to.value].name +
      " depuis le début.";
    confirmTrip.showModal();
  };
  $("stay").onclick = () => confirmTrip.close();
  $("leave").onclick = switchRoute;
  // Keep the header route button interactive while the exercise is open.
  function panel(dialog, open) {
    $("shade").hidden = !open;
    for (const el of [pause, skip, $("restart")]) el.inert = open;
    if (open) dialog.show();
    else dialog.close();
  }
  async function waitForPicker() {
    while (picker.open)
      await new Promise((resolve) =>
        picker.addEventListener("close", resolve, { once: true }),
      );
  }
  function hud() {
    const { state, progress, turn, landscape, remainingKm, fuel } =
      world.snapshot();
    $("region").textContent = landscape;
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
    panel(finish, false);
    panel(quiz, false);
    world.startJourney(selected);
    $("cities").textContent = selected.a.name + " → " + selected.b.name;
    document.title = $("cities").textContent + " · Euro-Route Maths";
    finish.querySelector("h1").textContent =
      "Bienvenue à " + selected.b.name + " !";
    finish.querySelector(".flag").textContent = Array.from(
      selected.b.code,
      (c) => String.fromCodePoint(c.charCodeAt(0) + 127397),
    ).join("");
    drive(run);
  }
  async function drive(id) {
    skip.textContent =
      stage === tasks.length ? "Terminer le trajet ⏭" : "Passer la conduite ⏭";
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
      panel(finish, true);
      return;
    }
    $("step").textContent = "ÉTAPE " + (stage + 1) + " SUR " + tasks.length;
    $("question").textContent = tasks[stage][0];
    input = "";
    $("answer").textContent = "?";
    locked = false;
    $("message").textContent = "Trouve le résultat.";
    quiz.querySelector(".change").disabled = false;
    panel(quiz, true);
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
        await waitForPicker();
        if (id !== run) return;
        if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
          await quiz.animate([{ opacity: 1 }, { opacity: 0 }], 220).finished;
        await waitForPicker();
        if (id !== run) return;
        panel(quiz, false);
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
    if (picker.open || e.target.matches(".change,#choose")) return;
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
