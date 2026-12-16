/* Navigation et studio du véhicule. Les décisions de progression restent dans App. */
(() => {
  const paths = {
    aventure: "M2 19 10 5l5 8 3-5 5 11H2ZM7 11l3 2 3-2",
    libre: "M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2V5ZM9 3v16m6-14v16",
    creatif:
      "m10 3 2.3 6.7L19 12l-6.7 2.3L10 21l-2.3-6.7L1 12l6.7-2.3ZM19 2v5m-2.5-2.5h5M20 17v4m-2-2h4",
    album: "M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14",
    settings:
      "M3 6h4m4 0h10M3 12h10m4 0h4M3 18h4m4 0h10M7 4h4v4H7zM13 10h4v4h-4zM7 16h4v4H7z",
    arrow: "M4 12h16m-7-7 7 7-7 7",
    lock: "M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3",
  };
  const icon = (key) =>
    '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="' +
    paths[key] +
    '"/></svg>';
  const $ = (id) => document.getElementById(id);
  let stop = () => {},
    motion = true;
  try {
    motion = localStorage.getItem("euroRouteMaths.motion") !== "off";
  } catch {}
  function studio(slot, v, garage = false) {
    if (slot && slot === stop.slot && stop.change) return stop.change(v);
    stop();
    if (!slot) return;
    const fallback = document.createElement("img");
    fallback.alt = v.brand + " " + v.name;
    fallback.src = v.img;
    slot.replaceChildren(fallback);
    if (!window.TravelWorld || !window.WebGL2RenderingContext) return;
    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-label", fallback.alt);
    slot.append(canvas);
    let world,
      timer,
      start = performance.now();
    const release = () => {
      clearTimeout(timer);
      canvas.removeEventListener("webglcontextlost", release);
      world?.dispose();
      world = null;
      canvas.remove();
      fallback.hidden = false;
      stop = () => {};
    };
    stop = release;
    canvas.addEventListener("webglcontextlost", release);
    function animate() {
      if (
        !document.hidden &&
        !document.querySelector(".modal:not([hidden]):not(#garage)")
      ) {
        const t = (performance.now() - start) / 1000;
        world.studioAngle(
          garage ? 2.26 + t * 0.22 : 2.22 + 0.14 * Math.sin(t * 0.28),
        );
      }
      timer = setTimeout(animate, garage ? 50 : 67);
    }
    try {
      world = TravelWorld.createTravelWorld(canvas, garage ? "garage" : true);
      world.setVehicle(v.id, v.color);
      fallback.hidden = true;
      stop.slot = slot;
      stop.change = (next) => {
        fallback.src = next.img;
        fallback.alt = next.brand + " " + next.name;
        canvas.setAttribute("aria-label", fallback.alt);
        world.setVehicle(next.id, next.color);
      };
      if (motion && !matchMedia("(prefers-reduced-motion: reduce)").matches)
        animate();
    } catch (e) {
      console.warn("Aperçu statique", e);
      release();
    }
  }
  function home({
    h,
    S,
    vehicle,
    chapters,
    unlocked,
    story,
    free,
    creative,
    album,
    resume,
  }) {
    const box = $("welcome");
    const btn = (id, text, fn, cls = "") =>
      h(
        "button",
        {
          id,
          type: "button",
          class: cls,
          onclick: () => {
            ERM.Sound.pick();
            fn();
          },
        },
        text,
      );
    const art = (key, title, sub, fn, props = {}, extra = null) =>
      h(
        "button",
        {
          type: "button",
          class:
            "trip-tile " +
            (props["data-map"] ? "free-card " : "") +
            "art-" +
            key,
          onclick: () => {
            ERM.Sound.pick();
            fn();
          },
          ...props,
        },
        h(
          "span",
          { class: "tile-copy" },
          h("b", { text: title }),
          h("small", { text: sub }),
          extra,
        ),
        h("span", {
          class: "tile-arrow",
          html: icon(props["aria-disabled"] ? "lock" : "arrow"),
        }),
      );
    const maps = ERM.Data.MAPS;
    const ids = ["alsace", "france", "europe"];
    const section = (title, sub, children) => {
      stop();
      box.className = "welcome submenu";
      box.replaceChildren(
        btn("menu-back", "‹  Retour", landing, "nav-action"),
        h(
          "section",
          { class: "choices" },
          h("h1", { text: title }),
          h("p", { text: sub }),
          children,
        ),
      );
      $("menu-back").focus({ preventScroll: true });
    };
    function chaptersView() {
      const tiles = chapters.slice(1).map((c, i) => {
        const open = c.n <= unlocked;
        const stars = open
          ? "Débloqué"
          : c.unlock + " ★  ·  Encore " + (c.unlock - S.stars) + " ★";
        const backdrop = ["aventure", "aventure", "libre", "background"][i];
        const title = ["Strasbourg", "Alsace", "France", "Europe"][i];
        const map = maps[c.map],
          cities = map.cities.filter((city) => !c.zone || city.zone === c.zone);
        const count = cities.filter((city) =>
          S.worlds.story[c.map].visited.includes(city.id),
        ).length;
        return art(
          backdrop,
          title,
          ["À pied", "À vélo", "En voiture", "En voiture"][i],
          () => {
            if (open) story(c.n);
          },
          {
            "data-ch": c.n,
            "aria-disabled": open ? null : "true",
            class:
              "trip-tile chapter-chip art-" +
              backdrop +
              (open ? "" : " locked"),
          },
          [
            h("span", { class: "chapter-num", text: "Chapitre " + c.n }),
            h("strong", {
              text: open
                ? count + " / " + cities.length + " lieux visités"
                : stars,
            }),
            h("progress", {
              value: open ? count : S.stars,
              max: open ? cities.length : c.unlock,
              "aria-label": open ? "Lieux visités" : "Étoiles",
            }),
          ],
        );
      });
      section(
        "Mon aventure",
        S.stars + " ★  ·  Choisis ton chapitre",
        h("div", { class: "tiles chapters" }, tiles),
      );
    }
    function mapView(sandbox) {
      ERM.App.setCreative(sandbox);
      section(
        sandbox ? "Mode Créatif" : "Mode Libre",
        sandbox
          ? "Toutes les villes et les 16 véhicules sont accessibles. Ta partie reste séparée."
          : "Choisis ton terrain de jeu et ta ville de départ.",
        h(
          "div",
          { class: "tiles" },
          ids.map((id, i) =>
            art(
              ["aventure", "libre", "background"][i],
              ["Strasbourg et Alsace", "France", "Europe"][i],
              maps[id].cities.length +
                (i ? " villes · En voiture" : " étapes · À vélo"),
              () => (sandbox ? creative(id) : free(id)),
              { "data-map": id },
            ),
          ),
        ),
      );
    }
    function landing() {
      if (ERM.App?.isCreative()) ERM.App.setCreative(false);
      box.className = "welcome landing";
      const v = vehicle();
      const stage = h("div", { class: "car-stage", id: "home-car" });
      const modes = h(
        "div",
        { class: "tiles" },
        ...[
          [
            "aventure",
            "Aventure",
            "Débloque les 4 chapitres",
            chaptersView,
            "btn-story",
          ],
          [
            "libre",
            "Libre",
            "Choisis ta route",
            () => mapView(false),
            "btn-free",
          ],
          [
            "creatif",
            "Créatif",
            "Essaie tous les véhicules",
            () => mapView(true),
            "btn-creative",
          ],
        ].map(([key, title, sub, fn, id]) => {
          const tile = art(key, title, sub, fn, { id });
          tile.append(h("span", { class: "tile-icon", html: icon(key) }));
          return tile;
        }),
      );
      const cta = resume
        ? btn("resume-trip", "Continuer mon voyage", resume, "gold-button")
        : null;
      if (cta) cta.insertAdjacentHTML("beforeend", icon("arrow"));
      box.replaceChildren(
        h("div", { class: "panorama" }),
        h(
          "section",
          { class: "hero" },
          h(
            "div",
            { class: "wordmark" },
            h("h1", null, "EURO-ROUTE", h("span", { text: "MATHS" })),
            h("p", { text: "Explore l'Europe, une aventure à chaque calcul." }),
            cta,
          ),
          stage,
        ),
        modes,
      );
      studio(stage, v);
      (cta || $("btn-story")).focus({ preventScroll: true });
    }
    $("menu-album").onclick = album;
    $("menu-settings").onclick = () => {
      if (ERM.App.isCreative()) ERM.App.setCreative(false);
      const sound = btn(
        "menu-sound",
        "",
        () => {
          $("btn-mute").click();
          refresh();
        },
        "nav-action",
      );
      const movement = btn(
        "menu-motion",
        "",
        () => {
          motion = !motion;
          try {
            localStorage.setItem(
              "euroRouteMaths.motion",
              motion ? "on" : "off",
            );
          } catch {}
          refresh();
        },
        "nav-action",
      );
      function refresh() {
        sound.textContent =
          "Son · " + (ERM.Sound.isMuted() ? "Désactivé" : "Activé");
        movement.textContent =
          "Caméra des menus · " + (motion ? "Animée" : "Fixe");
      }
      refresh();
      section(
        "Paramètres",
        "",
        h("div", { class: "settings-list" }, sound, movement),
      );
    };
    $("menu-album").innerHTML = icon("album") + " Album";
    $("menu-settings").innerHTML = icon("settings") + " Paramètres";
    landing();
  }
  window.ERM.Menus = { home, studio, stop: () => stop() };
})();
