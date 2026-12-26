import { bikes } from "./model.js";
const $ = (id) => document.getElementById(id);
export function twinGrid(saved, views, save, pause) {
  const riders = [0, 1].map((i) => {
    const r = saved[i] || {};
    return {
      bike: Number.isInteger(r.bike) && bikes[r.bike] ? r.bike : 6 + i,
      view: views.includes(r.view) ? r.view : views[0],
      left: r.left === true,
      assist: r.assist !== false,
      last: Number.isFinite(r.last) && r.last > 0 ? r.last : null,
    };
  });
  const root = document.createElement("div");
  root.id = "duo";
  $("play").append(root);
  function cycle(i) {
    let r = riders[i];
    r.view = views[(views.indexOf(r.view) + 1) % views.length];
    save();
  }
  riders.forEach((_, i) => {
    const el = document.createElement("section");
    el.className = "half";
    el.innerHTML =
      '<div class="team"><b id="race' +
      i +
      '"></b><button id="lens' +
      i +
      '"></button><button class="halt" aria-label="Pause both">Ⅱ</button></div><div class="duoDial"><i id="bar' +
      i +
      '"></i><span id="velocity' +
      i +
      '"></span></div><strong class="cue" id="cue' +
      i +
      '"></strong><div class="controls">' +
      $("pad").innerHTML.replaceAll("data-key", "data-drive") +
      "</div>";
    el.dataset.player = i;
    root.append(el);
    $("lens" + i).onclick = () => cycle(i);
    el.querySelector(".halt").onclick = pause;
  });
  const lastHUD = [-Infinity, -Infinity],
    lastView = [];
  function set(id, text) {
    const el = $(id);
    if (el.textContent !== text) el.textContent = text;
  }
  function render(renderer, cam, game, stage, alpha, stable, countdown) {
    const side = innerWidth >= innerHeight;
    const w = side ? Math.ceil(innerWidth / 2) : innerWidth,
      h = side ? innerHeight : Math.ceil(innerHeight / 2);
    renderer.setScissorTest(true);
    cam.aspect = w / h;
    riders.forEach((r, i) => {
      const x = side && i ? innerWidth - w : 0,
        y = !side && !i ? innerHeight - h : 0;
      renderer.setScissor(x, y, w, h);
      renderer.setViewport(x, y, w, h);
      stage.draw(cam, views.indexOf(r.view), alpha, stable, i);
      renderer.render(stage.scene, cam);
      const p = game.riders[i];
      if (
        !p.done &&
        !p.fade &&
        countdown === 0 &&
        game.ticks >= lastHUD[i] &&
        game.ticks - lastHUD[i] < 3 &&
        lastView[i] === r.view
      )
        return;
      lastHUD[i] = game.ticks;
      lastView[i] = r.view;
      root.children[i]
        .querySelector(".controls")
        .classList.toggle("flip", r.left);
      set(
        "race" + i,
        "R" +
          (i + 1) +
          "  •  P" +
          p.place +
          "  •  Lap " +
          Math.min(p.lap + 1, game.config.laps) +
          "/" +
          game.config.laps,
      );
      set("lens" + i, r.view);
      set(
        "velocity" + i,
        Math.round(p.v * 3.6) +
          " km/h   G" +
          p.gear +
          "  •  " +
          Math.round(p.damage * 100) +
          "% wear",
      );
      $("bar" + i).style.width =
        Math.min(100, (p.rpm / bikes[p.b].rpm) * 100) + "%";
      root.children[i].style.background =
        "rgba(0,0,0," + (p.fade ? Math.min(0.96, (34 - p.fade) / 14) : 0) + ")";
      set(
        "cue" + i,
        p.fade
          ? "Recovering"
          : p.recoveryTime > game.ticks
            ? "Checkpoint +3 s"
            : p.warning > game.ticks
              ? "Grip"
              : p.done
                ? "Finished  •  P" + p.place
                : countdown > 0
                  ? "🔴 ".repeat(Math.ceil(countdown))
                  : game.ticks < 45
                    ? "GO"
                    : p.contact
                      ? "Contact"
                      : p.warn && game.config.guide
                        ? "BRAKE"
                        : p.draft > 0.8
                          ? "Slipstream"
                          : "",
      );
    });
    renderer.setScissorTest(false);
    renderer.setViewport(0, 0, innerWidth, innerHeight);
    cam.aspect = innerWidth / innerHeight;
  }
  return { riders, cycle, render };
}
