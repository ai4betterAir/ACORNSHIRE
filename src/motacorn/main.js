import { pacing, prepareTrack } from "./pacing.js";
import { assetURL } from "./paths.js";
import { choice, compounds, onset, legal, book } from "./conditions.js";
import {
  sample,
  seek,
  trialKey,
  makeGhost,
  validGhost,
  ghostPosition,
} from "./ride-film.js";
import * as T from "three";
import {
  bikes,
  events,
  routes,
  circuit,
  race,
  step,
  score,
  record,
  complete,
  recover,
  dt,
  clamp,
} from "./model.js";
import { studio, landscape, dispose } from "./scene.js";
import { twinGrid } from "./twin.js";
const $ = (id) => document.getElementById(id),
  on = (id, f) => ($(id).onclick = f);
const views = ["Follow", "Trackside", "Fairing", "Visor"],
  weather = ["Dry", "Rain", "Fog", "Dust", "Showers"],
  times = ["Day", "Dusk", "Night"],
  skills = ["Novice", "Sport", "Ace"];
const fmt = (n) =>
  Math.floor(n / 60000) +
  ":" +
  ((n % 60000) / 1000).toFixed(3).padStart(6, "0");

function read(k) {
  try {
    return JSON.parse(localStorage.getItem("motacorn." + k + ".v1")) || {};
  } catch {
    return {};
  }
}
const raw = read("profile"),
  pref = read("settings");
const profile = {
  won: Number.isInteger(raw.won) ? clamp(raw.won, 0, events.length) : 0,
  best: { ...raw.best },
  timesV2: { ...raw.timesV2 },
  winner:
    Number.isInteger(raw.winner) && bikes[raw.winner] ? raw.winner : undefined,
  looks: { ...raw.looks },
};
for (const [k, v] of Object.entries(profile.timesV2))
  if (!/^[ A-Za-z0-9•.]+$/.test(k) || !Number.isFinite(v) || v <= 0)
    delete profile.timesV2[k];
const qualities = ["Low", "Balanced", "High", "Performance"];
const defaults = {
  quality:
    Math.min(innerWidth, innerHeight) < 600
      ? "Low"
      : innerWidth >= 1200 && !matchMedia("(pointer: coarse)").matches
        ? "Performance"
        : "Balanced",
  traction: true,
  telemetry: false,
  native: false,
  view: "Follow",
  weather: "Dry",
  time: "Circuit",
  skill: "Novice",
  volume: 35,
  guide: true,
  assist: true,
  cruise: false,
  stable: matchMedia("(prefers-reduced-motion:reduce)").matches,
  left: false,
};
let opts = { ...defaults };
for (let [k, v] of Object.entries(defaults)) {
  const choices = {
    view: views,
    quality: qualities,
    weather,
    time: ["Circuit", ...times],
    skill: skills,
  }[k];
  if (choices ? choices.includes(pref[k]) : typeof pref[k] === typeof v)
    opts[k] = pref[k];
}
opts.volume = clamp(opts.volume, 0, 100);
for (const k of Object.keys(profile.best))
  if (
    !/^(L\d{1,2}|Open[ A-Za-z0-9•]+)$/.test(k) ||
    !Number.isFinite(profile.best[k]) ||
    profile.best[k] <= 0
  )
    delete profile.best[k];
let bike = Number.isInteger(raw.bike) && bikes[raw.bike] ? raw.bike : 2,
  track = Number.isInteger(raw.track) && routes[raw.track] ? raw.track : 0,
  level = -1,
  who = raw.who === 2 ? 2 : 1,
  angle = -1.029,
  zoom = 1,
  tilt = 0.202,
  dragY = 0,
  walk = false,
  inspecting = false;
let extra = "",
  tyre = "Auto",
  stopLap = 3,
  repair = false,
  nextTyre = "Auto",
  seed = 1;
let frames = [],
  filmTime = 0,
  playing = false,
  rate = 1,
  filmView = 0,
  savedFinish;
const options = ["Auto", ...compounds];
function modes() {
  modal(
    "More ways to ride",
    '<button class="pick" data-action="endurance">Endurance Run<span>Six laps • One service visit • Four circuits</span></button><button class="pick" data-action="trial">Time Trial<span>Standing start • One lap • Chase your clean best</span></button>' +
      btn("close", "Back"),
  );
}
function selectMode(name) {
  extra = name;
  twin = false;
  level = -1;
  if (extra === "endurance" && track < 8) track = 8;
  panel.close();
  home(false);
}
function forecast(w) {
  return w === "Showers"
    ? "Shower at " +
        onset(seed) +
        " s • Drying from " +
        (onset(seed) + 45) +
        " s"
    : w + " • " + choice(w) + " tyres advised";
}
const stops = ["After lap 2", "After lap 3", "After lap 4", "No booking"];
function strategy(mid = false) {
  const e = events[level],
    w = e?.weather ?? opts.weather,
    end = extra === "endurance",
    s = mid ? game.p.service : null;
  const old = s ? s.lap : stopLap;
  modal(
    mid ? "Service call" : "Tyres & forecast",
    "<p>" +
      forecast(w) +
      (w === "Showers" ? " • Mixed tyres advised" : "") +
      "</p>" +
      (!mid ? pick("compound", "Starting tyres", options, tyre) : "") +
      (!mid && !e && w === "Showers"
        ? pick("pattern", "Weather seed", ["1", "2", "3", "4"], String(seed))
        : "") +
      (end
        ? "<p>Book one stop after lap 2, 3 or 4. The limiter holds 60 km/h and the crew stops you in the box. Tyres take 4 s. Optional repairs add 3 s.</p>" +
          pick(
            "stops",
            "Service window",
            stops,
            stops[old === null ? 3 : old - 2],
          ) +
          pick("fresh", "New tyres", options, s ? s.tyre : nextTyre) +
          '<label>Repair fairings<input type="checkbox" id="fix" ' +
          ((s ? s.repair : repair) ? "checked" : "") +
          "></label>"
        : "") +
      '<button class="primary" id="confirmPlan">Confirm</button>',
  );
  if ($("pattern"))
    $("pattern").onchange = () => {
      let t = onset(+$("pattern").value + 1);
      panel.querySelector("p").textContent =
        "Shower at " +
        t +
        " s • Drying from " +
        (t + 45) +
        " s • Mixed tyres advised";
    };
  on("confirmPlan", () => {
    const lap = end && +$("stops").value !== 3 ? +$("stops").value + 2 : null;
    if (mid) {
      if (
        lap !== null &&
        (lap < game.p.lap ||
          (lap === game.p.lap &&
            game.p.d % game.track.length > game.track.service - 42))
      ) {
        panel.querySelector("p").textContent =
          "Entry already passed. Choose a later stop.";
        return;
      }
      book(
        game.p,
        lap,
        compounds[+$("fresh").value - 1] || choice(w),
        $("fix").checked,
      );
      return action("resume");
    }
    tyre = options[$("compound").value];
    if ($("pattern")) seed = +$("pattern").value + 1;
    if (end) {
      stopLap = lap;
      nextTyre = options[$("fresh").value];
      repair = $("fix").checked;
    }
    panel.close();
    home(false);
  });
}
function honours() {
  modal(
    "Motacorn honours",
    '<p class="champion">CROWN SERIES   /   32 OF 32<br>' +
      bikes[profile.winner ?? bike].name +
      " • Crownline champion</p>" +
      btn("finale", "Race the finale again") +
      btn("log", "All results & kit") +
      events
        .map(
          (e, i) =>
            '<button class="pick" data-action="revisit' +
            i +
            '">' +
            number(i) +
            "  " +
            e.name +
            "<span>" +
            fmt(profile.timesV2["L" + i] || profile.best["L" + i] || 0) +
            " • " +
            e.prize +
            "</span></button>",
        )
        .join("") +
      btn("paddock", "Paddock"),
    mode === "home",
  );
}
function showFilm() {
  if (frames.length < 2) return;
  savedFinish = panel.innerHTML;
  panel.close();
  mode = "film";
  playing = true;
  rate = 1;
  filmView = 0;
  $("play").classList.add("watch");
  $("film").hidden = false;
  filmTime = frames[0].tick;
  const line = $("timeline");
  line.min = filmTime;
  line.max = frames.at(-1).tick;
  $("rate").textContent = "1×";
  $("lens").textContent = views[0];
  $("run").textContent = "Pause";
  last = performance.now();
}
function filmControls() {
  on("run", () => {
    if (filmTime >= frames.at(-1).tick) filmTime = frames[0].tick;
    playing = !playing;
    $("run").textContent = playing ? "Pause" : "Play";
  });
  on("lens", () => {
    filmView = (filmView + 1) % 5;
    $("lens").textContent = views[filmView] || "Fly-by";
  });
  on("rate", () => {
    rate = rate === 2 ? 0.25 : rate * 2;
    $("rate").textContent = rate + "×";
  });
  $("timeline").oninput = () => {
    playing = false;
    $("run").textContent = "Play";
    filmTime = +$("timeline").value;
  };
  on("exitFilm", () => {
    seek(game, frames, frames.at(-1).tick);
    mode = "finish";
    $("play").classList.remove("watch");
    $("film").hidden = true;
    panel.innerHTML = savedFinish;
    panel.showModal();
    panel.scrollTop = 0;
  });
}
function filmFrame(time) {
  const lastTick = frames.at(-1).tick;
  if (playing)
    filmTime = Math.min(
      lastTick,
      filmTime + Math.min(250, time - last) * 0.06 * rate,
    );
  last = time;
  if (filmTime >= lastTick) {
    playing = false;
    $("run").textContent = "Play";
  }
  $("timeline").value = filmTime;
  $("stamp").textContent = fmt(Math.round((filmTime * 1000) / 60));
  seek(game, frames, filmTime);
  stage.draw(cam, filmView === 4 ? 0 : filmView, 1, opts.stable);
  if (filmView === 4) {
    const p = game.p,
      loc = game.track.at(p.d),
      near = game.track.at(p.d + 3.5);
    cam.position
      .copy(near.p)
      .addScaledVector(near.x, p.x + 2.4)
      .addScaledVector(near.y, 1.05);
    cam.lookAt(
      loc.p.clone().addScaledVector(loc.x, p.x).addScaledVector(loc.y, 0.78),
    );
    cam.fov = cam.aspect < 1 ? 83 : 39;
    cam.updateProjectionMatrix();
  }
  stage.prepass(renderer, cam);
  renderer.render(stage.scene, cam);
}
let twin = false,
  showRider = false,
  keys2 = {},
  retry = {};
const pair = twinGrid(read("twin"), views, save, pause);
const number = (n) => String(n + 1).padStart(2, "0");
function save() {
  try {
    localStorage.setItem(
      "motacorn.profile.v1",
      JSON.stringify({ ...profile, bike, track, who }),
    );
    localStorage.setItem("motacorn.twin.v1", JSON.stringify(pair.riders));
    localStorage.setItem("motacorn.settings.v1", JSON.stringify(opts));
  } catch {
    $("warn").textContent = "Storage unavailable • This session only";
    $("warn").hidden = false;
  }
}
const key = () => who + "-" + bike,
  kit = (r = who, b = bike) => {
    let o = profile.looks[r + "-" + b] || {};
    return {
      paint: /^#[0-9a-f]{6}$/i.test(o.paint) ? o.paint : undefined,
      suit: /^#[0-9a-f]{6}$/i.test(o.suit) ? o.suit : undefined,
      rim: /^#[0-9a-f]{6}$/i.test(o.rim) ? o.rim : undefined,
      part:
        Number.isInteger(o.part) && o.part >= 0 && o.part <= profile.won
          ? o.part
          : 0,
    };
  };
let renderer,
  showroom,
  stage,
  game,
  cam,
  drag,
  dirty = true,
  acc = 0,
  last = 0,
  countdown = 0,
  mode = "home",
  keys = {},
  audio,
  changed = false;
let panel = $("panel");
let countFrames = 0,
  measureFrom = 0,
  frameRate = 0;
let pace = pacing(opts.quality, opts.native);
let areaPixels = 0;
let bufferW = 0,
  bufferH = 0,
  bufferScale = 0;
function size() {
  let el =
    mode === "home"
      ? $("turn").getBoundingClientRect()
      : { width: innerWidth, height: innerHeight, left: 0, top: 0 };
  let w = Math.max(1, el.width),
    h = Math.max(1, el.height);
  areaPixels = w * h * Math.min(1.65, devicePixelRatio) ** 2;
  $("world").style.left = el.left + scrollX + "px";
  $("world").style.top = el.top + scrollY + "px";
  const resolution =
    mode === "home"
      ? Math.min(
          Math.max(devicePixelRatio, 1.6),
          1.65,
          Math.sqrt(1800000 / (w * h)),
        )
      : pace.scale(w, h, devicePixelRatio);
  if (w !== bufferW || h !== bufferH || resolution !== bufferScale) {
    renderer.setDrawingBufferSize(w, h, resolution);
    bufferW = w;
    bufferH = h;
    bufferScale = resolution;
  }
  // A stale landscape width can expand the mobile viewport before resize fires.
  // Let CSS follow the screen while the drawing buffer keeps its own resolution.
  $("world").style.width = mode === "home" ? w + "px" : "100vw";
  $("world").style.height = mode === "home" ? h + "px" : "100dvh";
  cam.aspect = w / h;
  dirty = true;
}
const btn = (id, label) =>
  '<button data-action="' + id + '">' + label + "</button>";
function modal(title, html, close = true) {
  panel.innerHTML =
    (close
      ? '<button class="close" data-action="close" aria-label="Close">×</button>'
      : "") +
    "<h2>" +
    title +
    "</h2>" +
    html;
  if (!panel.open) panel.showModal();
  panel.scrollTop = 0;
}
function pick(name, label, options, value) {
  return (
    "<label>" +
    label +
    '<select id="' +
    name +
    '">' +
    options
      .map(
        (o, i) =>
          '<option value="' +
          i +
          '" ' +
          (o === value ? "selected" : "") +
          ">" +
          o +
          "</option>",
      )
      .join("") +
    "</select></label>"
  );
}
function twinSetup() {
  const names = bikes.map((b) => b.name);
  modal(
    "Twin Grid",
    "<p>Two riders on one screen • Two laps</p>" +
      pair.riders
        .map(
          (r, i) =>
            "<h3>Rider " +
            (i + 1) +
            " • " +
            (i ? "WASD / F tuck / V view" : "Arrows / Space tuck / C view") +
            "</h3>" +
            pick("mount" + i, "Bike", names, names[r.bike]) +
            pick("camera" + i, "Camera", views, r.view) +
            '<label>Leathers<input type="color" id="leather' +
            i +
            '"></label>' +
            '<label>Left-handed pad<input id="hand' +
            i +
            '" type="checkbox" ' +
            (r.left ? "checked" : "") +
            "></label>" +
            '<label>Corner assist<input id="assist' +
            i +
            '" type="checkbox" ' +
            (r.assist ? "checked" : "") +
            "></label>" +
            (r.last ? "<small>Last finish • " + fmt(r.last) + "</small>" : ""),
        )
        .join("") +
      '<p>Each rider uses their saved Fit Kit for the selected bike. Touch controls work on both halves.</p><button class="primary" id="ready">Save grid</button>',
  );
  pair.riders.forEach((r, i) => {
    const update = () => {
      $("leather" + i).value =
        kit(i + 1, +$("mount" + i).value).suit || (i ? "#ac351d" : "#19242e");
    };
    $("mount" + i).onchange = update;
    update();
  });
  on("ready", () => {
    pair.riders.forEach((r, i) => {
      r.bike = +$("mount" + i).value;
      r.view = views[$("camera" + i).value];
      r.left = $("hand" + i).checked;
      r.assist = $("assist" + i).checked;
      profile.looks[i + 1 + "-" + r.bike] = {
        ...kit(i + 1, r.bike),
        suit: $("leather" + i).value,
      };
    });
    panel.close();
    home();
  });
}
function setup() {
  let paused = mode === "pause",
    fields = [
      ["view", "Camera", views],
      ["quality", "Graphics", qualities],
      ["weather", "Weather", weather],
      ["time", "Light", ["Circuit", ...times]],
      ["skill", "Rivals", skills],
    ].filter(
      ([k]) =>
        (!twin || !["view", "skill"].includes(k)) &&
        (!paused ||
          k === "view" ||
          (k === "weather" && level < 0 && !extra && !twin)),
    );
  modal(
    "Ride Setup",
    fields
      .map(([k, title, arr]) => pick("set" + k, title, arr, opts[k]))
      .join("") +
      '<label>Engine & wind<input type="range" min="0" max="100" id="volume" value="' +
      opts.volume +
      '"></label>' +
      Object.entries({
        assist: "Corner assist",
        guide: "Brake Guide",
        cruise: "Automatic cruise",
        stable: "Calm motion",
        traction: "Traction control",
        telemetry: "Show FPS, suspension and grip",
        native: "Lock resolution to viewport",
        left: "Left-handed controls",
      })
        .filter(
          ([k]) =>
            (!paused || k !== "native") &&
            (!twin || ["guide", "stable", "traction", "native"].includes(k)),
        )
        .map(
          ([k, v]) =>
            "<label>" +
            v +
            '<input type="checkbox" id="set' +
            k +
            '" ' +
            (opts[k] ? "checked" : "") +
            "></label>",
        )
        .join("") +
      (paused
        ? ""
        : "<p>Performance targets 60 FPS. Lock resolution for one 3D pixel per viewport pixel. This disables adaptive scaling and can slow the game. High adds local wet reflections and a rear display on equipped bikes in solo Visor view.</p>") +
      (level >= 0
        ? "<p>Crown Series sets its own weather, light and rival skill.</p>"
        : paused
          ? "<p>Changing weather makes this a practice time.</p>"
          : "") +
      '<button id="apply" class="primary">Apply</button>' +
      btn("reset", "Restore defaults"),
  );
  on("apply", () => {
    for (let [k, , arr] of fields) opts[k] = arr[$("set" + k).value];
    for (let k of [
      "assist",
      "guide",
      "cruise",
      "stable",
      "left",
      "traction",
      "telemetry",
      "native",
    ])
      if ($("set" + k)) opts[k] = $("set" + k).checked;
    opts.volume = Number($("volume").value);
    if (paused && opts.volume && !audio) sound();
    if (!opts.volume) silence();
    if (paused) {
      if (
        game.config.trial &&
        (game.config.assist !== opts.assist ||
          game.config.traction !== opts.traction ||
          game.config.cruise !== opts.cruise)
      )
        changed = true;
      if (
        level < 0 &&
        !extra &&
        !twin &&
        opts.weather !== game.config.weather
      ) {
        changed = true;
        stage.weather(opts.weather);
        game.config.weather = opts.weather;
      }
      Object.assign(game.config, {
        assist: opts.assist,
        cruise: !twin && opts.cruise,
        guide: opts.guide,
        traction: opts.traction,
        stable: opts.stable,
      });
      $("pad").classList.toggle("flip", opts.left);
      pause();
    } else {
      panel.close();
      home(false);
    }
    save();
  });
}
function routeCard(id, tag, title, sub, action) {
  return (
    '<button class="route" data-action="' +
    action +
    '" style="--photo:url(' +
    assetURL("art/motacorn-t" + (id + 1) + ".webp") +
    ')"><span><small>' +
    tag +
    "</small><b>" +
    title +
    "</b>" +
    sub +
    "</span><i>›</i></button>"
  );
}
function home(rebuild = true) {
  const b = bikes[bike],
    e = events[level],
    id = e?.track ?? track,
    t = routes[id];
  $("bikeName").textContent = b.name;
  $("spec").textContent = specs(b);
  $("bikeTag").textContent =
    b.id + "   /   " + b.engine + "   /   " + b.kw + " kW";
  $("open").classList.toggle("active", !e && !twin && !extra);
  $("twin").classList.toggle("active", twin);
  $("practice").hidden = twin;
  $("riderToggle").classList.toggle("active", showRider);
  $("riderToggle").setAttribute("aria-pressed", String(showRider));
  $("series").classList.toggle("active", !!e);
  $("course").innerHTML = e
    ? routeCard(
        id,
        "Level " + number(level) + " • " + t.name,
        e.name,
        e.goal,
        "levels",
      )
    : routeCard(
        id,
        "Route Atlas  /  " + number(id),
        t.name,
        t.tag + "  •  " + (t.length / 1000).toFixed(2) + " km",
        "tracks",
      );
  $("meta").innerHTML = e
    ? "<span>" +
      e.laps +
      " lap" +
      (e.laps === 1 ? "" : "s") +
      " • " +
      e.weather +
      " • " +
      e.time +
      " • " +
      e.skill +
      "<br><small>" +
      e.hint +
      "</small></span>" +
      (e.loan != null ? btn("loan", "Free loan • B" + number(e.loan)) : "")
    : [
        ["Weather", opts.weather],
        ["Light", times.includes(opts.time) ? opts.time : t.time],
        ["Rivals", opts.skill],
      ]
        .map(([k, v]) => btn("setup", "<small>" + k + "</small>" + v))
        .join("");
  $("launch").textContent = e
    ? "Start Level " + number(level) + "   →"
    : "Start ride   →";
  if (twin) {
    $("meta").innerHTML =
      btn(
        "grid",
        "<small>Choose riders</small>" +
          pair.riders.map((r) => bikes[r.bike].name).join(" / "),
      ) + btn("setup", "<small>Weather</small>" + opts.weather);
    $("launch").textContent = "Start Twin Grid   →";
  }
  const w = e?.weather ?? opts.weather;
  $("forecast").hidden = twin;
  $("forecast").textContent =
    (w === "Showers" ? forecast(w) : "Tyres  /  " + w + " conditions") +
    "  •  " +
    (tyre === "Auto" ? "Auto " + choice(w) : tyre) +
    "  ›";
  $("more").classList.toggle("active", !!extra);
  $("more").textContent =
    extra === "endurance" ? "Enduro ▾" : extra ? "Trial ▾" : "More +";
  $("practice").textContent = extra === "endurance" ? "Pit drill" : "Practise";
  if (extra === "endurance") {
    $("launch").textContent = "Endurance Run  •  6 laps   →";
    $("forecast").textContent =
      (stopLap ? "Stop after lap " + stopLap : "Book service") +
      " • " +
      (tyre === "Auto" ? choice(w) : tyre) +
      " tyres  ›";
  } else if (extra === "trial")
    $("launch").textContent = "Time Trial  •  1 lap   →";
  if (rebuild) showroom.set(bike, kit(), showRider);
  size();
  save();
}
function fits() {
  const look = kit(),
    b = bikes[bike];
  modal(
    "Fit Kit",
    pick("rider", "Rider", ["One", "Two"], who === 1 ? "One" : "Two") +
      ["paint", "suit", "rim"]
        .map(
          (k, i) =>
            "<label>" +
            ["Body paint", "Leathers", "Rims"][i] +
            '<input type="color" id="' +
            k +
            '" value="' +
            (/^#[0-9a-f]{6}$/i.test(look[k])
              ? look[k]
              : [b.paint, "#19242e", "#34363c"][i]) +
            '"></label>',
        )
        .join("") +
      pick(
        "part",
        "Award",
        ["Standard", ...events.slice(0, profile.won).map((e) => e.prize)],
        events[look.part - 1]?.prize || "Standard",
      ) +
      '<p>Each rider keeps a separate look for every bike. Awards change appearance only.</p><button class="primary" id="wear">Apply kit</button>' +
      btn("factory", "Reset this bike"),
  );
  $("rider").onchange = () => {
    who = Number($("rider").value) + 1;
    home();
    fits();
  };
  on("wear", () => {
    profile.looks[key()] = {
      paint: $("paint").value,
      suit: $("suit").value,
      rim: $("rim").value,
      part: +$("part").value,
    };
    panel.close();
    home();
  });
}
function list(levels = false) {
  let arr = levels ? events : bikes;
  modal(
    levels ? "Crown Series" : "Bike Bench",
    arr
      .map(
        (o, i) =>
          '<button class="pick ' +
          (i === (levels ? level : bike) ? "on" : "") +
          '" data-action="' +
          (levels ? "level" : "bike") +
          i +
          '" ' +
          (levels && i > profile.won ? "disabled" : "") +
          ">" +
          (levels
            ? i < profile.won
              ? "✓ "
              : i > profile.won
                ? "Locked • "
                : ""
            : "B") +
          number(i) +
          "   " +
          o.name +
          "<span>" +
          (levels
            ? routes[o.track].name + " • " + o.goal
            : o.engine +
              " • " +
              o.mass +
              " kg • " +
              o.kw +
              " kW • " +
              o.trait) +
          "</span></button>",
      )
      .join(""),
  );
}
function showLog() {
  modal(
    "Ride Log",
    (profile.won === 32 ? btn("honours", "Champion honours") : "") +
      "<p>" +
      profile.won +
      " of 32 complete • Saved in this browser</p>" +
      events
        .map(
          (e, i) =>
            "<p>" +
            (i < profile.won ? "✓ " : "") +
            e.name +
            " — " +
            (profile.best["L" + i]
              ? fmt(profile.best["L" + i]) +
                "<br><small>" +
                e.prize +
                "</small>"
              : "—") +
            "</p>",
        )
        .join("") +
      Object.entries(profile.timesV2)
        .filter(([k]) => !k.startsWith("L"))
        .map(([k, v]) => "<p>" + k + " • " + fmt(v) + "</p>")
        .join("") +
      Object.keys(profile.best)
        .filter((k) => k.startsWith("Open"))
        .map((k) => "<p>" + k + " • " + fmt(profile.best[k]) + "</p>")
        .join("") +
      (mode === "finish" ? btn("paddock", "Paddock") : ""),
    mode !== "finish",
  );
}
function instructions() {
  modal(
    "How to ride",
    "<p>Hold GO or ↑ to accelerate. Steer with ‹ › or the left and right arrows. Brake with ↓. Hold Space to tuck on a straight. Corner assist helps follow the road. Steer around rivals and ease off before a turn.</p><p>For a clean exit, stay on track from the orange chevrons to the turquoise gate. Avoid contact and straighten from the apex at 35 km/h or more. Each gate counts once per lap.</p><p>P pauses, C changes camera and M mutes sound. Open Ride lasts two laps. Practise repeats the first sector without changing records. Use a slipstream on the straight and brake before wet kerbs. Twin Grid uses arrows and Space for Rider 1, WASD and F for Rider 2. C and V switch cameras. Crown Series has 32 rounds. Each first win unlocks a cosmetic award. Tap the tyre strip to choose a compound. Under More, choose Endurance Run for service stops or Time Trial for a clean ghost. After a solo race, watch the replay and switch between five cameras.</p>" +
      btn("close", "Got it"),
  );
}
function specs(b) {
  return (
    b.mass +
    " kg  •  " +
    Math.round(b.base * 1000) +
    " mm  •  " +
    b.rpm.toLocaleString("en-AU") +
    " rpm" +
    (b.rearCamera ? "  •  Rear camera" : "")
  );
}
function gallery(check = false) {
  if (walk) {
    walk = false;
    $("home").classList.remove("gallery", "inspecting");
    zoom = 1;
    tilt = 0.202;
    angle = -1.029;
    if (inspecting) {
      inspecting = false;
      mode = "pause";
      $("play").hidden = false;
      $("home").hidden = true;
      size();
      paint(1);
      pause();
    } else home();
    return;
  }
  walk = true;
  inspecting = check;
  mode = "home";
  panel.close();
  $("home").classList.add("gallery");
  $("home").classList.toggle("inspecting", check);
  $("home").hidden = false;
  $("play").hidden = true;
  scrollTo(0, 0);
  $("return").textContent = check ? "Back to race" : "Paddock";
  angle = -1.17;
  zoom = 1.03;
  tilt = 0.13;
  if (check) {
    const o = game.p,
      b = bikes[o.b];
    $("bikeTag").textContent = "RACE INSPECTION   /   " + b.id;
    $("bikeName").textContent = b.name;
    $("spec").textContent = Object.entries(o.impact)
      .map(([k, v]) => k + " " + Math.round(v * 100) + "%")
      .join("   •   ");
    showroom.set(o.b, kit(who, o.b), false, o.impact);
    angle = o.impact.right > o.impact.left ? Math.PI / 2 : -Math.PI / 2;
    zoom = 1.28;
  }
  size();
}
function action(a) {
  if (a === "modes") return modes();
  if (["endurance", "trial"].includes(a)) return selectMode(a);
  if (a === "strategy") return strategy();
  if (a === "call") {
    pause();
    return strategy(true);
  }
  if (a === "film") return showFilm();
  if (a === "honours" && profile.won === 32) return honours();
  if (a === "finale" || a.startsWith("revisit")) {
    if (profile.won !== 32) return;
    level = a === "finale" ? 31 : +a.slice(7);
    twin = false;
    extra = "";
    paddock();
    return;
  }
  if (a === "inspect") return gallery(true);
  if (a === "walk") return gallery();
  if (a.startsWith("side")) {
    angle = [0, -Math.PI / 2, Math.PI, Math.PI / 2, -0.89][+a.slice(4)];
    tilt = 0.108;
    zoom = 1;
    dirty = true;
    return;
  }
  if (a === "closer" || a === "wider") {
    zoom = clamp(zoom + (a === "closer" ? 0.22 : -0.22), 0.73, 1.95);
    dirty = true;
    return;
  }
  if (a === "close") return mode === "pause" ? pause() : panel.close();
  if (a === "help") return instructions();
  if (a === "setup") return setup();
  if (a === "reset") {
    const previous = opts;
    opts = { ...defaults };
    setup();
    opts = previous;
    return;
  }
  if (a === "kit") return fits();
  if (a === "factory") {
    delete profile.looks[key()];
    home();
    fits();
    return;
  }
  if (a === "bikes") return list();
  if (a === "levels") return list(true);
  if (a === "tracks")
    return modal(
      "Route Atlas",
      routes
        .map((t, i) =>
          extra === "endurance" && i < 8
            ? ""
            : routeCard(
                i,
                t.tag,
                t.name,
                (t.length / 1000).toFixed(2) + " km • " + t.time,
                "track" + i,
              ),
        )
        .join(""),
    );
  if (a === "log") return showLog();
  if (a === "rotate") {
    angle += Math.PI / 2;
    dirty = true;
    return;
  }
  if (a === "recover") {
    recover(game);
    return action("resume");
  }
  if (a === "resume") {
    mode = "race";
    panel.close();
    last = performance.now();
    measureFrom = 0;
    pace.reset(0.3);
    return;
  }
  if (a === "paddock") return paddock();
  if (a === "grid") return twinSetup();
  if (a === "again") return start(retry);
  if (a === "loan") return start({ loan: true });
  if (a === "practice" && extra === "endurance") return start({ drill: true });
  if (a === "practice")
    return start({ practice: true, loan: mode !== "home" && retry.loan });
  if (a === "retryRace") return start({ loan: retry.loan });
  if (a === "nextRound" && level + 1 < events.length) {
    level++;
    paddock();
    return;
  }
  if (a.startsWith("level")) level = +a.slice(5);
  else if (a.startsWith("bike")) bike = +a.slice(4);
  else if (a.startsWith("track")) track = +a.slice(5);
  else return;
  panel.close();
  home();
}
function paddock() {
  panel.close();
  if (stage) dispose(stage.scene);
  stage = game = null;
  mode = "home";
  $("play").hidden = true;
  $("home").hidden = false;
  home();
}
function pause() {
  if (!["race", "pause"].includes(mode)) return;
  mode = "pause";
  clear();
  silence();
  modal(
    "Paused",
    "<p>" +
      game.track.name +
      " • " +
      (twin
        ? pair.riders.map((r) => bikes[r.bike].name).join(" / ")
        : bikes[game.p.b].name) +
      '</p><button data-action="resume" class="primary">Resume</button>' +
      btn("setup", "Ride Setup") +
      (!twin
        ? btn(
            "inspect",
            "Inspect bike • " + Math.round(game.p.damage * 100) + "% wear",
          )
        : "") +
      (!twin && !game.config.practice && !game.config.drill && game.ticks
        ? btn("recover", "Recover bike • +3 s • Lap invalid")
        : "") +
      btn("again", "Restart") +
      btn("paddock", "Paddock"),
    false,
  );
}
function sound() {
  if (!opts.volume) return;
  try {
    if (audio) {
      audio.ctx.resume();
      return;
    }
    const ctx = new AudioContext(),
      mix = ctx.createGain(),
      filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 890;
    filter.connect(mix);
    mix.gain.value = 0;
    mix.connect(ctx.destination);
    const voices = [1, 2, 3].map((n, i) => {
      let o = ctx.createOscillator(),
        gain = ctx.createGain();
      gain.gain.value = [0.37, 0.17, 0.12][i];
      o.type = ["sawtooth", "triangle", "sine"][i];
      o.connect(gain);
      gain.connect(filter);
      o.start();
      return o;
    });
    let buffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate),
      arr = buffer.getChannelData(0);
    for (let j = 0; j < arr.length; j++) arr[j] = Math.random() * 2 - 1;
    let source = ctx.createBufferSource(),
      wind = ctx.createGain();
    source.buffer = buffer;
    source.loop = true;
    source.connect(wind);
    wind.connect(mix);
    source.start();
    audio = { ctx, mix, voices, wind, filter };
  } catch {}
}
function silence() {
  if (audio) audio.mix.gain.value = 0;
}
let lastEngineTick = -1;
const engineHarmonics = [
  2, 1.48, 2, 2.5, 1.52, 1.44, 2.05, 1.62, 1.32, 1.16, 2.22, 1.53,
];
function rev(p) {
  if (!audio || !opts.volume) return;
  let { ctx, mix, voices, wind, filter } = audio,
    n = ctx.currentTime,
    hz =
      (p.rpm / 120) *
      bikes[p.b].cyl *
      (p.b === 7 ? 0.84 : p.b === 8 ? 0.89 : 1);
  voices.forEach((o, i) =>
    o.frequency.setTargetAtTime(
      hz * (i === 0 ? 1 : i === 1 ? engineHarmonics[p.b] : 3.02),
      n,
      0.034,
    ),
  );
  filter.frequency.value =
    220 + p.b * 49 + hz * 2 + (p.b === 10 ? p.posture * 470 : 0);
  wind.gain.value = 0.0016 * p.v + game.sky.rain * 0.045;
  mix.gain.value =
    (p.b === 11 ? 0.86 + 0.14 * Math.sin(n * hz * 1.57) : 1) *
    opts.volume *
    (p.shift > game.ticks ? 0.00045 : keys.go ? 0.0028 : 0.00165);
}
async function start(args = {}) {
  retry = args;
  if (mode === "load") return;
  sound();
  clear();
  changed = false;
  mode = "load";
  modal(
    "Preparing the grid",
    "<p>Loading the circuit and motorcycles…</p>",
    false,
  );
  if (stage) {
    dispose(stage.scene);
    stage = null;
  }
  const e = events[level],
    t = circuit(e?.track ?? track),
    config = {
      ...opts,
      bike,
      time: times.includes(opts.time) ? opts.time : t.time,
      laps: 2,
      ...e,
      twin,
      practice: !!args.practice,
      zone: 0,
      ...(args.loan && e?.loan != null ? { bike: e.loan } : {}),
      ...(twin
        ? {
            bike: pair.riders[0].bike,
            second: pair.riders[1].bike,
            kit2: kit(2, pair.riders[1].bike),
            assists: pair.riders.map((r) => r.assist),
            cruise: false,
          }
        : {}),
    };
  config.seed = config.weather === "Showers" ? seed : 1;
  config.tyre = tyre === "Auto" ? choice(config.weather) : tyre;
  if (extra === "endurance")
    Object.assign(config, {
      endurance: true,
      drill: !!args.drill,
      laps: 6,
      stopLap: args.drill ? 2 : stopLap,
      repair,
      nextTyre: nextTyre === "Auto" ? choice(config.weather) : nextTyre,
    });
  if (extra === "trial" && !args.practice)
    Object.assign(config, { trial: true, laps: 1 });
  config.rearCamera = bikes[config.bike].rearCamera;
  game = race(t, config);
  frames = [];
  if (!twin) sample(game, frames);
  if (config.trial) {
    const ghost = read("ghost." + trialKey(game));
    if (validGhost(ghost, t.length)) game.ghost = ghost;
  }
  try {
    stage = await landscape(game, kit(twin ? 1 : who, config.bike));
  } catch (error) {
    console.warn(error);
    paddock();
    modal(
      "Could not load the circuit",
      "<p>Check your connection and retry.</p>" + btn("again", "Retry"),
    );
    return;
  }
  panel.close();
  scrollTo(0, 0);
  $("home").hidden = true;
  renderer.shadowMap.enabled = opts.quality === "High" && !twin;
  renderer.shadowMap.type = T.PCFShadowMap;
  $("play").classList.toggle("dual", twin);
  $("play").hidden = false;
  mode = "race";
  pace = pacing(opts.quality, opts.native);
  countFrames = measureFrom = frameRate = 0;
  lastEngineTick = -1;
  lastMapTick = lastText = -Infinity;
  $("pad").classList.toggle("flip", opts.left);
  size();
  countdown = 3;
  last = performance.now();
  acc = 0;
  initMap(t);
  prepareTrack(renderer, stage.scene, cam);
  paint(0);
  last = performance.now();
}
function finish() {
  clear();
  silence();
  mode = "finish";
  const p = game.p,
    e = events[level],
    miss = e
      ? score(e, p)
      : game.config.endurance && !legal(p)
        ? "No completed stop in the service window"
        : "",
    k = e
      ? "L" + level
      : [
          extra === "endurance"
            ? "Endurance"
            : extra === "trial"
              ? "Trial"
              : "Open",
          game.config.tyre,
          ...(game.config.weather === "Showers" ? ["Seed " + seed] : []),
          game.track.name,
          game.config.weather,
          game.config.time,
          game.config.trial ? "Solo" : game.config.skill,
          ...(game.config.trial
            ? [
                game.config.assist ? "Assist" : "Manual",
                game.config.traction ? "TC" : "TC off",
                game.config.cruise ? "Cruise" : "Throttle",
              ]
            : []),
          bikes[bike].name,
        ].join(" • ");
  if (twin) {
    const [a, b] = game.riders;
    const times = game.riders
      .map((o, i) => {
        pair.riders[i].last = o.ms;
        return (
          "<h3>Rider " +
          (i + 1) +
          " • " +
          bikes[o.b].name +
          "</h3><p>" +
          fmt(o.ms) +
          " • " +
          o.exits +
          " exits • " +
          o.hits +
          " strikes</p><small>" +
          o.times.map(fmt).join(" / ") +
          "</small>"
        );
      })
      .join("");
    save();
    return modal(
      a.ms === b.ms ? "Dead heat" : "Rider " + (a.ms < b.ms ? 1 : 2) + " wins",
      times +
        "<p>Twin Grid • Solo times unchanged</p>" +
        btn("again", "Rematch") +
        btn("paddock", "Paddock"),
      false,
    );
  }
  if (game.config.drill)
    return modal(
      "Service practice",
      "<p>" +
        p.compound +
        " tyres • " +
        (p.service.visits
          ? p.service.repair
            ? "7 s with repairs"
            : "4 s stop"
          : "Stop missed") +
        " • No records</p>" +
        btn("again", "Repeat drill") +
        btn("paddock", "Paddock"),
      false,
    );
  if (game.config.trial) {
    const ghost = changed ? null : makeGhost(game, frames);
    let summary = changed
      ? "Assists changed • Unranked trial"
      : ghost
        ? "Best " + fmt(game.ghost?.ms ?? p.ms)
        : "Contact with a barrier or recovery • Try a clean lap";
    if (ghost && (!game.ghost || ghost.ms < game.ghost.ms)) {
      try {
        localStorage.setItem(
          "motacorn.ghost." + trialKey(game) + ".v1",
          JSON.stringify(ghost),
        );
        summary = "Personal best • Ghost saved";
      } catch {
        summary = "Personal best • Storage unavailable";
      }
      profile.timesV2[k] = Math.min(profile.timesV2[k] || Infinity, p.ms);
      save();
    }
    return modal(
      "Time Trial",
      "<p>" +
        fmt(p.ms) +
        " • " +
        summary +
        "</p>" +
        btn("film", "Replay") +
        btn("again", "Chase ghost") +
        btn("paddock", "Paddock"),
      false,
    );
  }
  if (game.config.practice)
    return modal(
      "Line School • Practice",
      "<p>" +
        game.track.name +
        " • " +
        fmt(p.ms) +
        "</p><p>" +
        (p.exits ? "Clean exit" : "Try easing off before the bend") +
        " • No rewards or records</p>" +
        btn("again", "Practise again") +
        btn("retryRace", e ? "Retry level" : "Full ride") +
        btn("paddock", "Paddock"),
      false,
    );
  const first = e ? record(profile, level, k, p, !changed && !miss) : false;
  if (!changed && !miss && !p.unranked) {
    profile.timesV2[k] = Math.min(profile.timesV2[k] || Infinity, p.ms);
    if (level === 31) profile.winner = p.b;
  }
  save();
  modal(
    miss
      ? "Try again"
      : e
        ? level === events.length - 1
          ? "Motacorn champion"
          : "Level complete"
        : "Parc Fermé",
    "<small>" +
      (e
        ? "Level " + number(level) + " • " + e.name + "<br>" + e.goal + "<br>"
        : "") +
      game.track.name +
      " • P" +
      p.place +
      " / 4</small><p>" +
      fmt(p.ms) +
      " • " +
      p.exits +
      " clean exits • " +
      p.hits +
      " strikes</p>" +
      (e?.peak
        ? "<p>Trap • " + (Math.floor(p.peak * 10) / 10).toFixed(1) + " km/h</p>"
        : "") +
      p.times
        .map(
          (n, i) =>
            '<p class="' +
            (p.byLap[i] < e?.each ? "amber" : "") +
            '">Lap ' +
            (i + 1) +
            " — " +
            fmt(n) +
            " • " +
            p.byLap[i] +
            " exits" +
            (e?.fast && n === p.fastest && n < e.fast
              ? " • Qualifying lap"
              : "") +
            (p.invalidLaps[i] ? " • Recovery +3 s" : "") +
            (p.byLap[i] < e?.each ? " • Missed" : "") +
            (level === 22
              ? " • Σ " +
                fmt(p.times.slice(0, i + 1).reduce((a, b) => a + b, 0))
              : "") +
            "</p>",
        )
        .join("") +
      (miss
        ? "<p>" + miss + "</p>"
        : changed
          ? "<p>Weather changed • Unranked practice</p>"
          : "<p>Best " + fmt(profile.timesV2[k]) + "</p>") +
      (level === 31 && !miss
        ? "<p>" +
          bikes[p.b].name +
          " • 32 of 32</p>" +
          btn("honours", "Champion honours")
        : "") +
      (game.config.endurance && legal(p)
        ? "<p>Serviced after lap " +
          p.service.completedLap +
          " • " +
          p.compound +
          " tyres</p>"
        : "") +
      btn("film", "Watch replay") +
      (first ? "<p>Unlocked " + e.prize + "</p>" : "") +
      (!miss && e && level < events.length - 1
        ? btn("nextRound", "Next round")
        : "") +
      (miss ? btn("practice", "Practise sector") : "") +
      btn("again", "Ride again") +
      btn("paddock", "Paddock"),
    false,
  );
}
let lastText = -Infinity,
  currentView = -1;
let map,
  courseLayer,
  xy,
  lastMapTick = -Infinity;
function label(id, value) {
  const node = $(id);
  if (node.textContent !== String(value)) node.textContent = value;
}
function initMap(t) {
  let xs = t.samples.map((o) => o.p.x),
    zs = t.samples.map((o) => o.p.z),
    x = Math.min(...xs),
    z = Math.min(...zs),
    dx = Math.max(...xs) - x,
    dz = Math.max(...zs) - z,
    scale = Math.min(207 / dx, 133 / dz);
  xy = (p) => [
    120 + (p.x - x - dx / 2) * scale,
    80 + (p.z - z - dz / 2) * scale,
  ];
  lastText = lastMapTick = -Infinity;
  map = new Path2D();
  for (let i = 0; i < t.samples.length; i += 4)
    map.lineTo(...xy(t.samples[i].p));
  map.closePath();
  courseLayer = document.createElement("canvas");
  courseLayer.width = 240;
  courseLayer.height = 160;
  const stroke = courseLayer.getContext("2d", { willReadFrequently: true });
  stroke.strokeStyle = "#cbdfe3";
  stroke.lineWidth = 6;
  stroke.stroke(map);
}
// Populated only by the companion test. No gl.finish or readback in racing.
function paint(alpha, trace = null) {
  const { track: t, p, riders, config: c, ticks } = game,
    e = events[level],
    v = Math.max(0, views.indexOf(opts.view));
  if (!$("service").hidden && !c.endurance) $("service").hidden = true;
  if (twin)
    return pair.render(
      renderer,
      cam,
      game,
      stage,
      alpha,
      opts.stable,
      countdown,
    );
  stage.draw(cam, v, alpha, opts.stable);
  if (trace) trace.poseEnd = performance.now();
  stage.prepass(renderer, cam);
  if (trace) trace.auxEnd = performance.now();
  renderer.render(stage.scene, cam);
  if (trace) {
    trace.renderEnd = performance.now();
    trace.draws = renderer.info.render.calls;
    trace.triangles = renderer.info.render.triangles;
  }
  // Keep input and moving geometry at display cadence. Refresh text at
  // 20 Hz, with immediate updates for transitions, finishes and cameras.
  if (
    !p.done &&
    mode === "race" &&
    countdown === 0 &&
    ticks > 45 &&
    ticks >= lastText &&
    ticks - lastText < 3 &&
    currentView === v
  )
    return;
  lastText = ticks;
  currentView = v;
  label("rank", "P" + p.place + " / 4");
  label("lap", "LAP " + Math.min(c.laps, p.lap + 1) + "/" + c.laps);
  label(
    "clock",
    fmt(p.done ? p.ms : Math.round((ticks * 1000) / 60) + p.penalty).slice(
      0,
      -1,
    ),
  );
  label(
    "goal",
    c.practice
      ? "Line School • Clean exit"
      : e
        ? e.goal +
          (e.exits
            ? " • " + p.exits + "/" + e.exits
            : e.each
              ? " • " + p.lapExits + "/" + e.each
              : "")
        : t.name,
  );
  if (c.trial) {
    label("rank", "Trial");
    const line = ghostPosition(game.ghost, ticks);
    label(
      "goal",
      game.ghost
        ? "Best " +
            fmt(game.ghost.ms) +
            (line
              ? " • " +
                (Math.round(p.d - line.d) >= 0 ? "+" : "") +
                Math.round(p.d - line.d) +
                " m"
              : "")
        : "Set a clean lap to save a ghost",
    );
  }
  if (c.endurance) {
    const s = p.service;
    if (c.drill) {
      label("rank", "Solo");
      label("lap", "Drill");
    }
    $("service").hidden = !!(
      c.drill ||
      s.visits ||
      s.phase !== "track" ||
      p.lap > 4 ||
      (p.lap === 4 && p.d % t.length >= t.service - 42)
    );
    label(
      "goal",
      c.drill
        ? "Service practice"
        : s.visits
          ? "Stop complete • " + p.compound
          : p.lap > 4 || (p.lap === 4 && p.d % t.length >= t.service - 42)
            ? "Stop missed • Unranked"
            : s.lap &&
                s.lap >= p.lap &&
                (s.lap > p.lap || p.d % t.length < t.service - 42)
              ? s.lap === p.lap
                ? "Entry in " +
                  Math.max(0, Math.round(t.service - 42 - (p.d % t.length))) +
                  " m"
                : "Pit after lap " + s.lap
              : "Book after lap " +
                Math.max(
                  2,
                  p.lap + (p.d % t.length >= t.service - 42 ? 1 : 0),
                ) +
                "–4",
    );
  }
  label("view", views[v]);
  if (c.practice) {
    label("rank", "Solo");
    label("lap", "Sector 1");
  }
  const detail = e?.peak
    ? "Trap " + (Math.floor(p.peak * 10) / 10).toFixed(1)
    : e?.fast
      ? "Best " + (isFinite(p.fastest) ? fmt(p.fastest) : "—")
      : game.sky.phase;
  label(
    "context",
    (p.invalid ? "Recovered +3 s" : detail) +
      "  /  Lap exits " +
      p.lapExits +
      "  /  " +
      p.hits +
      " hits",
  );
  const dist = p.d - p.lap * t.length;
  const note =
    p.kerb && p.water > 0.35
      ? "Wet paint"
      : level === 8 && dist > 48 && dist < 112
        ? "Brake early"
        : e?.peak && dist > t.trap[0] - 42 && dist < t.trap[1]
          ? "Speed trap"
          : p.splitUntil > ticks && [12, 14, 22].includes(level)
            ? "Split " + fmt(p.split)
            : p.draft > 0.78
              ? "Slipstream"
              : "";
  let signal =
    countdown > 0
      ? "🔴  ".repeat(Math.ceil(countdown)).trim()
      : ticks < 45
        ? "GO"
        : p.rail
          ? "Barrier"
          : p.contact
            ? "Contact"
            : p.flash > ticks
              ? "Clean exit +1"
              : note && note !== "Slipstream"
                ? note
                : p.warn && opts.guide
                  ? "BRAKE"
                  : note;
  $("fade").style.opacity = p.fade
    ? String(Math.min(0.98, (34 - p.fade) / 14))
    : 0;
  if (p.fade) signal = "Recovering";
  else if (p.recoveryTime > ticks) signal = "Checkpoint  •  +3 s";
  else if (p.warning > ticks && !p.rail)
    signal = c.traction ? "Grip • TC" : "Rear slip";
  if (c.endurance && p.service.phase !== "track") {
    const s = p.service;
    signal =
      s.phase === "box"
        ? "Service • " + (s.remaining / 60).toFixed(1) + " s"
        : s.waiting
          ? "Hold • Traffic"
          : s.phase === "entry"
            ? "Limiter • 60 km/h"
            : "Merge";
  }
  label("signal", signal);
  label(
    "damage",
    "Wear " +
      Math.round(p.damage * 100) +
      "%  •  " +
      p.compound +
      " " +
      Math.round(p.tyreTemp) +
      "°  •  Brake " +
      Math.round(p.brakeTemp) +
      "°",
  );
  $("damage").style.setProperty("--wear", Math.round(p.damage * 100) + "%");
  if ($("data").hidden === opts.telemetry) $("data").hidden = !opts.telemetry;
  if (opts.telemetry)
    label(
      "data",
      (frameRate ? frameRate + " FPS  •  " : "") +
        "Lean " +
        Math.round((p.lean * 180) / Math.PI) +
        "°  •  Slip " +
        Math.round(p.slip * 100) +
        "%\nFork " +
        Math.round(p.fork * 1000) +
        " mm  •  Rear " +
        Math.round(p.shock * 1000) +
        " mm",
    );
  label("speed", Math.round(p.v * 3.6));
  label("gear", "G" + p.gear);
  $("rev").style.transform =
    "scaleX(" + Math.min(1, p.rpm / bikes[p.b].rpm) + ")";
  if ($("visor").hidden === (v === 3)) $("visor").hidden = v !== 3;
  if (v === 3) {
    const b = bikes[p.b];
    const cluster = $("cluster");
    if (cluster.className !== "cluster" + p.b) {
      cluster.className = "cluster" + p.b;
      cluster.style.setProperty("--trim", b.accent);
    }
    $("cluster").textContent =
      b.id +
      "   /   " +
      p.gear +
      "   •   " +
      Math.round(p.rpm / 100) * 100 +
      " RPM";

    $("beads").hidden = game.sky.rain < 0.06 || p.water < 0.025;
    if (!$("beads").hidden)
      for (let i = 0, beads = $("beads").children; i < beads.length; i++) {
        const o = beads[i];
        const phase = opts.stable
          ? 0
          : (p.roll * (0.0004 + 0.00009 * (i % 7))) % 1;
        o.style.transform =
          "translate(" +
          (i % 2 ? 1 : -1) * phase * 41 +
          "px," +
          -phase * 89 +
          "px)";
        o.style.opacity = String(
          (1 - phase) * (opts.stable ? 0.66 : 1 - Math.min(0.54, p.v * 0.009)),
        );
      }
  }
  if (ticks >= lastMapTick && ticks - lastMapTick < 5) return;
  lastMapTick = ticks;
  const m = $("map").getContext("2d", { willReadFrequently: true });
  m.clearRect(0, 0, 240, 160);
  m.drawImage(courseLayer, 0, 0);
  for (let r of [...riders].reverse()) {
    m.fillStyle = r.i ? "#fa894d" : "#40ffce";
    m.beginPath();
    m.arc(...xy(t.sample(r.d).p), r.i ? 5 : 9, 0, Math.PI * 2);
    m.fill();
  }
}
function loop(time) {
  requestAnimationFrame(loop);
  if (mode === "film") return filmFrame(time);
  if (mode === "home" && dirty) {
    showroom.view(cam, angle, zoom, tilt);
    renderer.render(showroom.s, cam);
    dirty = false;
  }
  if (mode !== "race") return;
  const trace = window.__motacornTiming;
  if (trace) trace.begin = performance.now();
  if (!measureFrom) {
    measureFrom = time;
    countFrames = 0;
  } else if (++countFrames && time - measureFrom >= 1000) {
    frameRate = Math.round((countFrames * 1000) / (time - measureFrom));
    countFrames = 0;
    measureFrom = time;
  }
  const elapsed = clamp((time - last) * 0.001, 0, 0.25);
  last = time;
  if (pace.sample(elapsed, areaPixels, countdown > 0)) size();
  if (countdown > 0) countdown = Math.max(0, countdown - elapsed);
  else {
    acc += elapsed;
    while (acc >= dt && !complete(game)) {
      step(game, keys, keys2);
      if (!twin && !game.config.practice) sample(game, frames);
      acc -= dt;
    }
    if (game.ticks !== lastEngineTick) {
      lastEngineTick = game.ticks;
      rev(game.p);
    }
  }
  if (trace) trace.simEnd = performance.now();
  paint(Math.min(1, acc / dt), trace);
  if (trace) {
    trace.end = performance.now();
    trace.tick = game.ticks;
    trace.distance = game.p.d;
  }
  if (complete(game)) finish();
}
function clear() {
  keys = {};
  keys2 = {};
  document.querySelectorAll(".held").forEach((e) => e.classList.remove("held"));
  drag = null;
}
function init() {
  let gl = $("world").getContext("webgl2", {
    alpha: true,
    antialias: false,
    powerPreference: "high-performance",
    stencil: false,
  });
  $("world").addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
    clear();
    silence();
    mode = "lost";
    panel.close();
    $("play").hidden = true;
    $("home").hidden = true;
    $("world").hidden = true;
    $("fallback").hidden = false;
    $("loading").textContent =
      "3D graphics interrupted. Reload to return to the paddock.";
  });
  if (!gl) {
    $("loading").textContent =
      "3D graphics unavailable. Open Motacorn in a browser with WebGL 2 enabled.";
    return;
  }
  renderer = new T.WebGLRenderer({
    canvas: $("world"),
    context: gl,
    alpha: true,
    antialias: false,
  });
  cam = new T.PerspectiveCamera(40, 1, 0.035, 850);
  showroom = studio();
  for (let i = 0; i < 67; i++) {
    const o = document.createElement("i");
    const x = (i * 37.7) % 100,
      y = (i * 23.84) % 99;
    o.style.cssText =
      "left:" +
      x +
      "%;top:" +
      y +
      "%;width:" +
      (3 + (i % 8)) +
      "px;height:" +
      (4 + (i % 9)) +
      "px";
    $("beads").append(o);
  }
  $("fallback").hidden = true;
  $("home").hidden = false;
  document.addEventListener("click", (e) => {
    let el = e.target.closest("[data-action]");
    if (el) action(el.dataset.action);
  });
  panel.oncancel = (e) => {
    e.preventDefault();
    if (mode === "home") panel.close();
    else if (mode === "pause") pause();
  };
  on("prev", () => {
    bike = (bike + bikes.length - 1) % bikes.length;
    home();
  });
  on("next", () => {
    bike = (bike + 1) % bikes.length;
    home();
  });
  on("riderToggle", () => {
    showRider = !showRider;
    home();
  });
  filmControls();
  on("twin", () => {
    extra = "";
    level = -1;
    twin = true;
    home(false);
    twinSetup();
  });
  on("open", () => {
    extra = "";
    twin = false;
    level = -1;
    home(false);
  });
  on("series", () => {
    extra = "";
    twin = false;
    level = Math.min(profile.won, events.length - 1);
    home(false);
    if (profile.won === events.length) honours();
  });
  on("launch", () => start());
  on("pause", pause);
  const view = () => {
    opts.view = views[(views.indexOf(opts.view) + 1) % 4];
    save();
  };
  on("view", view);
  $("turn").onpointerdown = (e) => {
    dragY = e.clientY;
    drag = e.clientX;
    e.target.setPointerCapture(e.pointerId);
  };
  $("turn").onpointermove = (e) => {
    if (drag !== null && drag !== undefined) {
      if (walk) {
        tilt = clamp(tilt + (e.clientY - dragY) * 0.002, -0.08, 0.68);
        dragY = e.clientY;
      }
      angle += (e.clientX - drag) * 0.013;
      drag = e.clientX;
      dirty = true;
    }
  };
  $("turn").onlostpointercapture = () => (drag = null);
  for (let el of document.querySelectorAll("[data-key],[data-drive]")) {
    let k = el.dataset.key || el.dataset.drive;
    const target = () =>
      el.closest("[data-player]")?.dataset.player === "1" ? keys2 : keys;
    el.onpointerdown = (e) => {
      e.preventDefault();
      el.setPointerCapture(e.pointerId);
      target()[k] = true;
      el.classList.add("held");
    };
    el.onlostpointercapture =
      el.onpointercancel =
      el.onpointerup =
        () => {
          target()[k] = false;
          el.classList.remove("held");
        };
    el.oncontextmenu = (e) => e.preventDefault();
  }
  const codes = {
    ArrowLeft: "left",
    ArrowRight: "right",
    ArrowUp: "go",
    ArrowDown: "brake",
    Space: "tuck",
  };
  const second = {
    KeyA: "left",
    KeyD: "right",
    KeyW: "go",
    KeyS: "brake",
    KeyF: "tuck",
  };
  window.onkeydown = (e) => {
    if (mode === "film" && e.code === "Escape") return $("exitFilm").click();
    if (walk && e.code === "Escape" && !panel.open) return gallery();
    if (e.code === "KeyP" && !e.repeat && ["pause", "race"].includes(mode)) {
      if (mode === "pause") action("resume");
      else pause();
      return;
    }
    if (mode !== "race") return;
    if (codes[e.code]) {
      keys[codes[e.code]] = true;
      e.preventDefault();
    }
    if (twin && second[e.code]) {
      keys2[second[e.code]] = true;
      e.preventDefault();
    }
    if (e.code === "KeyC" && !e.repeat) twin ? pair.cycle(0) : view();
    if (twin && e.code === "KeyV" && !e.repeat) pair.cycle(1);
    if (e.code === "KeyM" && !e.repeat) {
      opts.volume = opts.volume ? 0 : 35;
      if (!opts.volume) silence();
      else if (mode === "race") sound();
      save();
    }
  };
  window.onkeyup = (e) => {
    if (second[e.code]) keys2[second[e.code]] = false;
    if (codes[e.code]) keys[codes[e.code]] = false;
  };
  window.onblur = () => {
    clear();
    if (mode === "race") pause();
  };
  document.onvisibilitychange = () => {
    if (document.hidden && mode === "race") pause();
    if (document.hidden && mode === "film" && playing) $("run").click();
  };
  window.onresize = () => {
    pace.reset(0.5);
    size();
    if (mode === "pause") paint(1);
  };
  new ResizeObserver(() => {
    if (mode === "home") size();
  }).observe($("turn"));
  home();
  requestAnimationFrame(loop);
}
init();
