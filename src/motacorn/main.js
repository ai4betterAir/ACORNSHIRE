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
  won: Number.isInteger(raw.won) ? clamp(raw.won, 0, events.length) : 0,
  best: { ...raw.best },
  looks: { ...raw.looks },
};
const qualities = ["Low", "Balanced", "High"];
const defaults = {
  quality: innerWidth >= 1200 ? "High" : "Balanced",
  traction: true,
  telemetry: false,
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
    !Number.isFinite(profile.best[k])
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
        (!paused || k === "view" || (k === "weather" && level < 0)),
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
        telemetry: "Show suspension and grip",
        left: "Left-handed controls",
      })
        .filter(([k]) => !twin || ["guide", "stable", "traction"].includes(k))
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
        : "<p>High adds local wet reflections and a rear display in Visor on equipped bikes for solo rides. Calm motion locks camera roll and scenery.</p>") +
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
    ])
      if ($("set" + k)) opts[k] = $("set" + k).checked;
    opts.volume = Number($("volume").value);
    if (paused) {
      if (level < 0 && opts.weather !== game.config.weather) {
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
    '" style="--photo:url(art/motacorn-t' +
    (id + 1) +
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
  $("spec").textContent = specs(b);
  $("bikeTag").textContent =
    b.id + "   /   " + b.engine + "   /   " + b.kw + " kW";
  $("open").classList.toggle("active", !e && !twin);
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
    "<p>" +
      profile.won +
      " of 24 complete • Saved in this browser</p>" +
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
    "<p>Hold GO or ↑ to accelerate. Steer with ‹ › or the left and right arrows. Brake with ↓. Hold Space to tuck on a straight. Corner assist helps follow the road. Steer around rivals and ease off before a turn.</p><p>For a clean exit, stay on track from the orange chevrons to the turquoise gate. Avoid contact and straighten from the apex at 35 km/h or more. Each gate counts once per lap.</p><p>P pauses, C changes camera and M mutes sound. Open Ride lasts two laps. Practise repeats the first sector without changing records. Use a slipstream on the straight and brake before wet kerbs. Twin Grid uses arrows and Space for Rider 1, WASD and F for Rider 2. C and V switch cameras. Crown Series awards a new accessory for each win.</p>" +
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
  if (a === "recover") {
    recover(game);
    return action("resume");
  }
  if (a === "resume") {
    mode = "race";
    panel.close();
    last = performance.now();
    return;
  }
  if (a === "paddock") return paddock();
  if (a === "grid") return twinSetup();
  if (a === "again") return start(retry);
  if (a === "loan") return start({ loan: true });
  if (a === "practice")
    return start({ practice: true, loan: mode !== "home" && retry.loan });
  if (a === "retryRace") return start({ loan: retry.loan });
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
      (!twin && !game.config.practice && game.ticks
        ? btn("recover", "Recover bike • +3 s • Lap invalid")
        : "") +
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
    hz =
      (p.rpm / 120) *
      bikes[p.b].cyl *
      (p.b === 7 ? 0.84 : p.b === 8 ? 0.89 : 1);
  voices.forEach((o, i) =>
    o.frequency.setTargetAtTime(
      hz *
        [
          1,
          [2, 1.48, 2, 2.5, 1.52, 1.44, 2.05, 1.62, 1.32, 1.16, 2.22, 1.53][
            p.b
          ],
          3.02,
        ][i],
      n,
      0.034,
    ),
  );
  filter.frequency.value =
    220 + p.b * 49 + hz * 2 + (p.b === 10 ? p.posture * 470 : 0);
  wind.gain.value = 0.0016 * p.v + (game.config.weather === "Rain" ? 0.045 : 0);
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
  config.rearCamera = bikes[config.bike].rearCamera;
  game = race(t, config);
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
  const first = record(profile, level, k, p, !changed);
  save();
  modal(
    miss
      ? "Try again"
      : e
        ? level === events.length - 1
          ? "River champion"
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
          : "<p>Best " + fmt(profile.best[k]) + "</p>") +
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
  stage.prepass(renderer, cam);
  renderer.render(stage.scene, cam);
  $("rank").textContent = "P" + p.place + " / 4";
  $("lap").textContent = "LAP " + Math.min(c.laps, p.lap + 1) + "/" + c.laps;
  $("clock").textContent = fmt(
    p.done ? p.ms : Math.round((ticks * 1000) / 60) + p.penalty,
  ).slice(0, -1);
  $("goal").textContent = c.practice
    ? "Line School • Clean exit"
    : e
      ? e.goal +
        (e.exits
          ? " • " + p.exits + "/" + e.exits
          : e.each
            ? " • " + p.lapExits + "/" + e.each
            : "")
      : t.name;
  $("view").textContent = views[v];
  if (c.practice) {
    $("rank").textContent = "Solo";
    $("lap").textContent = "Sector 1";
  }
  const detail = e?.peak
    ? "Trap " + (Math.floor(p.peak * 10) / 10).toFixed(1)
    : e?.fast
      ? "Best " + (isFinite(p.fastest) ? fmt(p.fastest) : "—")
      : c.weather;
  $("context").textContent =
    (p.invalid ? "Recovered +3 s" : detail) +
    "  /  Lap exits " +
    p.lapExits +
    "  /  " +
    p.hits +
    " hits";
  const dist = p.d - p.lap * t.length;
  const note =
    p.kerb && c.weather === "Rain"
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
              : note && note !== "Slipstream"
                ? note
                : p.warn && opts.guide
                  ? "BRAKE"
                  : note;
  $("fade").style.opacity = p.fade
    ? String(Math.min(0.98, (34 - p.fade) / 14))
    : 0;
  if (p.fade) $("signal").textContent = "Recovering";
  else if (p.recoveryTime > ticks)
    $("signal").textContent = "Checkpoint  •  +3 s";
  else if (p.warning > ticks && !p.rail)
    $("signal").textContent = c.traction ? "Grip • TC" : "Rear slip";
  $("damage").textContent = "Wear " + Math.round(p.damage * 100) + "%";
  $("damage").style.setProperty("--wear", Math.round(p.damage * 100) + "%");
  $("data").hidden = !opts.telemetry;
  if (opts.telemetry)
    $("data").textContent =
      "Lean " +
      Math.round((p.lean * 180) / Math.PI) +
      "°  •  Slip " +
      Math.round(p.slip * 100) +
      "%\nFork " +
      Math.round(p.fork * 1000) +
      " mm  •  Rear " +
      Math.round(p.shock * 1000) +
      " mm";
  $("speed").textContent = Math.round(p.v * 3.6);
  $("gear").textContent = "G" + p.gear;
  $("rev").style.width = Math.min(100, (p.rpm / bikes[p.b].rpm) * 100) + "%";
  $("visor").hidden = v !== 3;
  if (v === 3) {
    const b = bikes[p.b];
    $("cluster").className = "cluster" + p.b;
    $("cluster").textContent =
      b.id +
      "   /   " +
      p.gear +
      "   •   " +
      Math.round(p.rpm / 100) * 100 +
      " RPM";
    $("cluster").style.setProperty("--trim", b.accent);
    $("beads").hidden = c.weather !== "Rain";
    if (!$("beads").hidden)
      for (const [i, o] of [...$("beads").children].entries()) {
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
    showroom.view(cam, angle, zoom, tilt);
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
  if (countdown > 0) countdown = Math.max(0, countdown - elapsed);
  else {
    acc += elapsed;
    while (acc >= dt && !complete(game)) {
      step(game, keys, keys2);
      acc -= dt;
    }
    rev(game.p);
  }
  paint(Math.min(1, acc / dt));
  if (complete(game)) finish();
}
function clear() {
  keys = {};
  keys2 = {};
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
  on("twin", () => {
    level = -1;
    twin = true;
    home(false);
    twinSetup();
  });
  on("open", () => {
    twin = false;
    level = -1;
    home(false);
  });
  on("series", () => {
    twin = false;
    level = Math.min(profile.won, events.length - 1);
    home(false);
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
