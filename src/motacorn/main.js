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
  dt,
  clamp,
} from "./model.js";
import { studio, landscape, dispose } from "./scene.js";
const $ = (id) => document.getElementById(id),
  on = (id, f) => ($(id).onclick = f);
const views = ["Follow", "Trackside", "Fairing", "Visor"],
  weather = ["Dry", "Rain", "Fog", "Dust"],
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
  won: Number.isInteger(raw.won) ? clamp(raw.won, 0, 8) : 0,
  best: { ...raw.best },
  looks: { ...raw.looks },
};
const defaults = {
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
    !/^(L[0-7]|Open[ A-Za-z0-9•]+)$/.test(k) ||
    !Number.isFinite(profile.best[k])
  )
    delete profile.best[k];
let bike = Number.isInteger(raw.bike) && bikes[raw.bike] ? raw.bike : 2,
  track = Number.isInteger(raw.track) && routes[raw.track] ? raw.track : 0,
  level = -1,
  who = raw.who === 2 ? 2 : 1,
  angle = -1.029;
function save() {
  try {
    localStorage.setItem(
      "motacorn.profile.v1",
      JSON.stringify({ ...profile, bike, track, who }),
    );
    localStorage.setItem("motacorn.settings.v1", JSON.stringify(opts));
  } catch {
    $("warn").textContent = "Storage unavailable • This session only";
    $("warn").hidden = false;
  }
}
const key = () => who + "-" + bike,
  kit = () => {
    let o = profile.looks[key()] || {};
    return {
      paint: /^#[0-9a-f]{6}$/i.test(o.paint) ? o.paint : undefined,
      suit: /^#[0-9a-f]{6}$/i.test(o.suit) ? o.suit : undefined,
      rim: /^#[0-9a-f]{6}$/i.test(o.rim) ? o.rim : undefined,
      part: Number.isInteger(o.part) && o.part <= profile.won ? o.part : 0,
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
let pixelBudget = 1250000,
  slow = 0;
function size() {
  let el =
    mode === "home"
      ? $("turn").getBoundingClientRect()
      : { width: innerWidth, height: innerHeight, left: 0, top: 0 };
  let w = Math.max(1, el.width),
    h = Math.max(1, el.height);
  $("world").style.left = el.left + scrollX + "px";
  $("world").style.top = el.top + scrollY + "px";
  renderer.setPixelRatio(
    Math.min(
      mode === "home" ? Math.max(devicePixelRatio, 1.6) : devicePixelRatio,
      1.65,
      Math.sqrt((mode === "home" ? 1800000 : pixelBudget) / (w * h)),
    ),
  );
  renderer.setSize(w, h);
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
function setup() {
  let paused = mode === "pause",
    fields = [
      ["view", "Camera", views],
      ["weather", "Weather", weather],
      ["time", "Light", ["Circuit", ...times]],
      ["skill", "Rivals", skills],
    ].filter(
      ([k]) => !paused || k === "view" || (k === "weather" && level < 0),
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
        stable: "Stable horizon",
        left: "Left-handed controls",
      })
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
    for (let k of ["assist", "guide", "cruise", "stable", "left"])
      opts[k] = $("set" + k).checked;
    opts.volume = Number($("volume").value);
    if (paused) {
      if (level < 0 && opts.weather !== game.config.weather) {
        changed = true;
        stage.weather(opts.weather);
        game.config.weather = opts.weather;
      }
      Object.assign(game.config, { assist: opts.assist, cruise: opts.cruise });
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
    '" style="--photo:url(art/gp-' +
    routes[id].sky +
    '.webp)"><span><small>' +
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
  $("bikeTag").textContent =
    "B0" + (bike + 1) + "   /   " + b.engine + "   /   " + b.kw + " kW";
  $("open").classList.toggle("active", !e);
  $("series").classList.toggle("active", !!e);
  $("course").innerHTML = e
    ? routeCard(
        id,
        "Level 0" + (level + 1) + " • " + t.name,
        e.name,
        e.goal,
        "levels",
      )
    : routeCard(
        id,
        "Route Atlas  /  0" + (id + 1),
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
      e.time +
      " • " +
      e.skill +
      "<br><small>" +
      e.hint +
      "</small></span>"
    : [
        ["Weather", opts.weather],
        ["Light", times.includes(opts.time) ? opts.time : t.time],
        ["Rivals", opts.skill],
      ]
        .map(([k, v]) => btn("setup", "<small>" + k + "</small>" + v))
        .join("");
  $("launch").textContent = e
    ? "Start Level 0" + (level + 1) + "   →"
    : "Start ride   →";
  if (rebuild) showroom.set(bike, kit());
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
          "0" +
          (i + 1) +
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
    "<p>" +
      profile.won +
      " of 8 complete • Saved in this browser</p>" +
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
      Object.keys(profile.best)
        .filter((k) => k.startsWith("Open"))
        .map((k) => "<p>" + k + " • " + fmt(profile.best[k]) + "</p>")
        .join(""),
  );
}
function instructions() {
  modal(
    "How to ride",
    "<p>Hold GO or ↑ to accelerate. Steer with ‹ › or the left and right arrows. Brake with ↓. Hold Space to tuck on a straight. Corner assist helps follow the road. Steer around rivals and ease off before a turn.</p><p>For a clean exit, stay on track from the orange chevrons to the turquoise gate. Avoid contact and straighten from the apex at 35 km/h or more. Each gate counts once per lap.</p><p>P pauses, C changes camera and M mutes sound. Open Ride lasts two laps. Crown Series awards a new accessory for each win.</p>" +
      btn("close", "Got it"),
  );
}
function action(a) {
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
          routeCard(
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
  if (a === "resume") {
    mode = "race";
    panel.close();
    last = performance.now();
    return;
  }
  if (a === "paddock") return paddock();
  if (a === "again") return start();
  if (a === "nextRound") {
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
      bikes[bike].name +
      '</p><button data-action="resume" class="primary">Resume</button>' +
      btn("setup", "Ride Setup") +
      btn("again", "Restart") +
      btn("paddock", "Paddock"),
    false,
  );
}
function sound() {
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
function rev(p) {
  if (!audio) return;
  let { ctx, mix, voices, wind, filter } = audio,
    n = ctx.currentTime,
    hz = (p.rpm / 120) * bikes[bike].cyl;
  voices.forEach((o, i) =>
    o.frequency.setTargetAtTime(
      hz * [1, [2, 1.48, 2, 2.5, 1.52, 1.44][bike], 3.02][i],
      n,
      0.034,
    ),
  );
  filter.frequency.value = 220 + bike * 49 + hz * 2;
  wind.gain.value = 0.0016 * p.v + (game.config.weather === "Rain" ? 0.045 : 0);
  mix.gain.value =
    opts.volume * (p.shift > game.ticks ? 0.00045 : keys.go ? 0.0028 : 0.00165);
}
async function start() {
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
    };
  game = race(t, config);
  try {
    stage = await landscape(game, kit());
  } catch (error) {
    console.error(error);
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
  $("play").hidden = false;
  mode = "race";
  $("pad").classList.toggle("flip", opts.left);
  size();
  countdown = 3;
  last = performance.now();
  acc = 0;
  initMap(t);
  paint(0);
}
function finish() {
  clear();
  silence();
  mode = "finish";
  const p = game.p,
    e = events[level],
    miss = e ? score(e, p) : "",
    k = e
      ? "L" + level
      : [
          "Open",
          game.track.name,
          game.config.weather,
          game.config.time,
          game.config.skill,
          bikes[bike].name,
        ].join(" • ");
  const first = record(profile, level, k, p, !changed);
  save();
  modal(
    miss
      ? "Try again"
      : e
        ? level === 7
          ? "Club champion"
          : "Level complete"
        : "Parc Fermé",
    "<small>" +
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
      p.times
        .map((n, i) => "<p>Lap " + (i + 1) + " — " + fmt(n) + "</p>")
        .join("") +
      (miss
        ? "<p>" + miss + "</p>"
        : changed
          ? "<p>Weather changed • Unranked practice</p>"
          : "<p>Best " + fmt(profile.best[k]) + "</p>") +
      (first ? "<p>Unlocked " + e.prize + "</p>" : "") +
      (!miss && e && level < 7 ? btn("nextRound", "Next round") : "") +
      btn("again", "Ride again") +
      btn("paddock", "Paddock"),
    false,
  );
}
let map, xy;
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
  map = new Path2D();
  for (let a of t.samples) map.lineTo(...xy(a.p));
  map.closePath();
}
function paint(alpha) {
  const { track: t, p, riders, config: c, ticks } = game,
    e = events[level],
    v = Math.max(0, views.indexOf(opts.view));
  stage.draw(cam, v, alpha, opts.stable);
  renderer.render(stage.scene, cam);
  $("rank").textContent = "P" + p.place + " / 4";
  $("lap").textContent = "LAP " + Math.min(c.laps, p.lap + 1) + "/" + c.laps;
  $("clock").textContent = fmt(Math.round((ticks * 1000) / 60)).slice(0, -1);
  $("goal").textContent = e
    ? e.goal +
      (e.exits ? " • " + p.exits + "/" + e.exits : e.hits ? " • " + p.hits : "")
    : t.name;
  $("view").textContent = views[v];
  $("context").textContent =
    c.weather + "  /  " + p.exits + " exits  /  " + p.hits + " hits";
  $("signal").textContent =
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
              : p.warn && opts.guide
                ? "BRAKE"
                : "";
  $("speed").textContent = Math.round(p.v * 3.6);
  $("gear").textContent = "G" + p.gear;
  $("rev").style.width = Math.min(100, (p.rpm / bikes[bike].rpm) * 100) + "%";
  $("visor").hidden = v !== 3;
  const m = $("map").getContext("2d");
  m.clearRect(0, 0, 240, 160);
  m.strokeStyle = "#cbdfe3";
  m.lineWidth = 6;
  m.stroke(map);
  for (let r of [...riders].reverse()) {
    m.fillStyle = r.i ? "#fa894d" : "#40ffce";
    m.beginPath();
    m.arc(...xy(t.sample(r.d).p), r.i ? 5 : 9, 0, Math.PI * 2);
    m.fill();
  }
}
function loop(time) {
  requestAnimationFrame(loop);
  if (mode === "home" && dirty) {
    showroom.view(cam, angle);
    renderer.render(showroom.s, cam);
    dirty = false;
  }
  if (mode !== "race") return;
  const elapsed = clamp((time - last) * 0.001, 0, 0.25);
  last = time;
  if (elapsed > 0.047) slow++;
  else slow = Math.max(0, slow - 1);
  if (slow > 30 && pixelBudget > 460000) {
    pixelBudget = Math.max(460000, pixelBudget * 0.65);
    slow = 0;
    size();
  }
  if (countdown > 0) countdown -= elapsed;
  else {
    acc += elapsed;
    while (acc >= dt) {
      step(game, keys);
      acc -= dt;
    }
    rev(game.p);
  }
  paint(acc / dt);
  if (game.p.done) finish();
}
function clear() {
  keys = {};
  document.querySelectorAll(".held").forEach((e) => e.classList.remove("held"));
  drag = null;
}
function init() {
  let gl = $("world").getContext("webgl2", { alpha: true, antialias: false });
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
    bike = (bike + 5) % 6;
    home();
  });
  on("next", () => {
    bike = (bike + 1) % 6;
    home();
  });
  on("open", () => {
    level = -1;
    home(false);
  });
  on("series", () => {
    level = Math.min(profile.won, 7);
    home(false);
  });
  on("launch", start);
  on("pause", pause);
  const view = () => {
    opts.view = views[(views.indexOf(opts.view) + 1) % 4];
    save();
  };
  on("view", view);
  $("turn").onpointerdown = (e) => {
    drag = e.clientX;
    e.target.setPointerCapture(e.pointerId);
  };
  $("turn").onpointermove = (e) => {
    if (drag !== null && drag !== undefined) {
      angle += (e.clientX - drag) * 0.013;
      drag = e.clientX;
      dirty = true;
    }
  };
  $("turn").onlostpointercapture = () => (drag = null);
  for (let el of document.querySelectorAll("[data-key]")) {
    let k = el.dataset.key;
    el.onpointerdown = (e) => {
      e.preventDefault();
      el.setPointerCapture(e.pointerId);
      keys[k] = true;
      el.classList.add("held");
    };
    el.onlostpointercapture =
      el.onpointercancel =
      el.onpointerup =
        () => {
          keys[k] = false;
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
  window.onkeydown = (e) => {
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
    if (e.code === "KeyC" && !e.repeat) view();
    if (e.code === "KeyM" && !e.repeat) {
      opts.volume = opts.volume ? 0 : 35;
      save();
    }
  };
  window.onkeyup = (e) => {
    if (codes[e.code]) keys[codes[e.code]] = false;
  };
  window.onblur = () => {
    clear();
    if (mode === "race") pause();
  };
  document.onvisibilitychange = () => {
    if (document.hidden && mode === "race") pause();
  };
  window.onresize = () => {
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
