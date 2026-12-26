import {
  loadRace,
  listRaces,
  saveRace,
  forgetRace,
  recordResult,
  cabinet,
} from "./gp-archive.js";
import { recording, playback } from "./gp-replay.js";
import {
  series16,
  marathon,
  forecast,
  pitState,
  pitRequest,
  score,
  titleWon,
} from "./gp-endurance.js";
import { cameras, preferences, engine } from "./gp-drive.js";
import { course } from "./gp-model.js";
import {
  circuits,
  changeCar,
  originalLook,
  levels,
  fittings,
  prize,
  requirement,
  passed,
  restore,
  challenge,
  recordKey,
} from "./gp-tour.js";
import { minimap } from "./gp-view.js";
import {
  cars,
  paint,
  lap,
  finish,
  driver,
  raceStep,
  difficulty,
  surfaces,
  approach,
  rivals,
} from "./gp-model.js";
import { circuit, point, bend, grade } from "./gp-view.js";
const $ = (id) => document.getElementById(id);
const names = [
  "Ruby red",
  "Azure",
  "Sunshine",
  "Deep teal",
  "Pearl silver",
  "Violet",
  "Tangerine",
  "Lime",
  "Lagoon",
  "Berry",
  "Solar yellow",
  "Lavender",
];
const storageKey = "shire.gp.cup.1";
let raw, oldTime;
try {
  raw = localStorage.getItem(storageKey);
  oldTime = Number(localStorage.getItem("shire.gp.best.1"));
} catch {}
const profile = restore(raw);
if (!profile.times["0-2"] && oldTime > 0 && Number.isFinite(oldTime))
  profile.times["0-2"] = oldTime;
const choices = profile.drivers;
let track = 0,
  level = -1,
  custom = false,
  storeOK = true;
const tour = () => marathon(level);
const cupEvent = () => tour() || levels[level];
let sky = null;
const currentRoad = () => sky?.road || surfaces[conditions.weather];
const laps = () => cupEvent()?.laps || 2;
const timeKey = () =>
  tour()
    ? "endurance-" + (-2 - level)
    : recordKey(track, laps(), conditions.weather, level);
let changedWeather = false;
function save() {
  if (online) return;
  try {
    localStorage.setItem(storageKey, JSON.stringify(profile));
    storeOK = true;
  } catch {
    storeOK = false;
  }
}
function parts() {
  const { car, kit } = choices[who];
  $("kitName").textContent = cars[car].name;
  $("fittings").replaceChildren();
  fittings(car).forEach(([name, ...options], g) => {
    const row = document.createElement("label");
    row.textContent = name;
    const select = document.createElement("select");
    select.id = "part" + g;
    options.forEach((o, i) => {
      const n = requirement(g, i),
        locked = n > profile.completed;
      const option = new Option(o + (locked ? " · Level " + n : ""), String(i));
      option.disabled = locked;
      select.add(option);
    });
    select.value = String(kit[g]);
    select.onchange = () => {
      const i = Number(select.value);
      if (requirement(g, i) > profile.completed) return;
      kit[g] = i;
      save();
      rotation = [0.8, 0, Math.PI, 0, 0, 0.8, car === 2 ? 0.68 : 0.22][g];
      view.turn(rotation);
      renderCar();
    };
    row.append(select);
    $("fittings").append(row);
  });
}
function renderCar() {
  const { car, color, kit } = choices[who];
  players = [driver(car, color, 0)];
  Object.assign(players[0], { kit, x: 0, d: -21 });
  view.reset(players);
  view.draw(players, true, false);
}
function panel() {
  $("designs").hidden = online || custom;
  $("historyGP").hidden = online || custom;
  $("normal").hidden = custom;
  $("custom").hidden = !custom;
  $("modes").hidden = custom || online;
  $("toolbar").hidden = online || custom;
  $("record").hidden = custom;
  if (custom) parts();
}
$("factory").onclick = () => {
  const d = choices[who];
  Object.assign(d, originalLook(d.car));
  rotation = 0;
  view.turn(rotation);
  parts();
  showCar();
};
$("fit").onclick = () => {
  custom = true;
  panel();
};
$("doneKit").onclick = () => {
  custom = false;
  panel();
  rotation = 0;
  view.turn(0);
  showCar();
};
async function selectCourse(id, n = -1) {
  if (phase === "loading" || n > profile.completed || online) return;
  $("box").close();
  phase = "loading";
  $("race").hidden = true;
  $("garage").hidden = true;
  $("load").hidden = false;
  $("loadingName").textContent = "Loading " + circuits[id].name + "…";
  clear();
  sky = null;
  const rounds = marathon(n)?.laps || levels[n]?.laps || 2;
  try {
    if (id !== track)
      view = await circuit($("road"), id, rounds, view, conditions);
    else course(id, rounds);
    level = n;
    track = id;
    if (cupEvent()) split = false;
    custom = false;
    who = 0;
    rotation = 0;
    view.turn(0);
    panel();
    phase = "garage";
    $("load").hidden = true;
    $("garage").hidden = false;
    showCar();
  } catch (e) {
    console.error(e);
    $("load").hidden = true;
    phase = "garage";
    popup(
      "Track unavailable",
      "Check your connection and try loading the circuit again.",
      [
        ["Retry", () => selectCourse(id, n)],
        ["Reload", () => location.reload()],
      ],
    );
  }
}
function endurance() {
  const pts = profile.endurance;
  popup(
    "Endurance · " + pts.reduce((a, b) => a + b, 0) + "/40",
    (titleWon(pts) ? "<b>Endurance champion!</b> " : "") +
      "Book a pit stop before the final lap. Finish each target to take the title. Best finishes earn 10, 7, 5 or 3 points.",
    [
      ["Back to Cup", () => browse(true)],
      ["Garage", () => {}],
    ],
  );
  const list = document.createElement("div");
  list.className = "courses events";
  series16.forEach((e, i) => {
    const c = circuits[e.track];
    const btn = document.createElement("button");
    btn.id = "stint" + i;
    btn.innerHTML =
      '<img alt="" src="art/gp-card-' +
      c.scene +
      '.webp?v=11"><div><b>' +
      e.title +
      "</b><small>" +
      c.name +
      " · " +
      e.laps +
      " laps</small><small>" +
      e.weather +
      " → " +
      e.front +
      " → " +
      e.weather +
      "</small><em>" +
      e.goal +
      "</em></div><strong>" +
      pts[i] +
      " pts</strong>";
    btn.onclick = () => selectCourse(e.track, e.id);
    list.append(btn);
  });
  $("info").append(list);
}
function browse(cup) {
  popup(
    cup ? "Coastline Cup" : "Quick race",
    cup
      ? "Win parts in 32 levels or choose Endurance below for four longer races with pit stops."
      : "Pick a circuit for two laps. All tracks support split screen.",
    [...(cup ? [["Endurance", endurance]] : []), ["Back", () => {}]],
  );
  const list = document.createElement("div");
  list.className = "courses";
  (cup ? levels : circuits).forEach((item, i) => {
    const id = cup ? item.track : i,
      route = circuits[id],
      locked = cup && i > profile.completed,
      done = cup && i < profile.completed;
    const button = document.createElement("button");
    button.id = "route" + i;
    button.disabled = locked;
    button.setAttribute(
      "aria-pressed",
      cup ? level === i : level < 0 && track === id,
    );
    const record = profile.times[recordKey(id, 2, options.weather, -1)];
    const suffix = record ? " · " + format(record) : "";
    button.innerHTML =
      '<img alt="" src="art/gp-card-' +
      route.scene +
      '.webp?v=11"><div><b>' +
      (cup ? i + 1 + ". " + item.title : route.name) +
      "</b><small>" +
      (cup
        ? route.name +
          (item.weather ? " · " + item.weather : "") +
          " · " +
          item.laps +
          (item.laps === 1 ? " lap" : " laps")
        : route.tag +
          " · " +
          ((route.length * 2) / 1000).toFixed(1) +
          " km" +
          suffix) +
      "</small>" +
      (cup ? "<em>" + item.goal + "</em>" : "") +
      "</div><strong>" +
      (locked ? "Locked" : done ? "✓" : "›") +
      "</strong>";
    button.onclick = () => selectCourse(id, cup ? i : -1);
    list.append(button);
  });
  $("info").append(list);
  if (cup) {
    list.classList.add("events");
    const open = list.querySelector(
      "#route" + Math.min(profile.completed, levels.length - 1),
    );
    open.classList.add("current");
    if (level < 0) open.scrollIntoView({ block: "center" });
  }
  list
    .querySelector("button:not(:disabled)[aria-pressed=true]")
    ?.scrollIntoView({ block: "nearest" });
}
$("routes").onclick = () => browse(false);
$("cup").onclick = () => browse(true);
let who = 0,
  split = false,
  players = [],
  view,
  phase = "garage",
  elapsed = 0,
  last,
  raf,
  best = 0;
const online =
  window.parent !== window &&
  new URLSearchParams(location.search).has("student");
const optionsKey = "shire.gp.options.1";
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
let savedOptions;
try {
  savedOptions = localStorage.getItem(optionsKey);
} catch {}
const options = preferences(savedOptions, reduced),
  motor = engine();
// Keep fixed Cup conditions separate from the driver's quick-race preferences.
const conditions = Object.create(options, {
  weather: {
    get: () =>
      replaySky?.weather ||
      sky?.weather ||
      (cupEvent() ? cupEvent().weather || "Clear" : options.weather),
  },
  front: { get: () => sky },
  time: {
    get: () =>
      replaySky?.time ||
      sky?.time ||
      (cupEvent() ? cupEvent().time || "Circuit" : options.time),
  },
});
const hints = {
  Clear: "Dry road. Brake before tight bends and accelerate out.",
  Rain: "Wet road. Brake early and steer gently to avoid sliding.",
  Mist: "Damp road. Visibility is short, so watch the corner warning.",
  Dust: "Loose surface. Ease off before bends and leave room to stop.",
};
function roadHint() {
  $("roadHint").textContent =
    (tour()
      ? "Endurance weather changes during the race. "
      : cupEvent()
        ? "Cup conditions are fixed. "
        : "") + hints[$("weather").value];
}
$("weather").onchange = roadHint;
let lastVolume = options.volume || 35;
function remember() {
  try {
    localStorage.setItem(optionsKey, JSON.stringify(options));
  } catch {}
  $("views").classList.toggle("cockpit", options.camera === "Cockpit");
  $("camera").querySelector("span").textContent = options.camera;
  $("camera").setAttribute(
    "aria-label",
    "Switch camera, currently " + options.camera,
  );
}
function cycle() {
  if (phase !== "race") return;
  options.camera =
    cameras[(cameras.indexOf(options.camera) + 1) % cameras.length];
  remember();
}
function fillSettings(values) {
  $("lens").value = values.camera;
  for (const key of ["quality", "weather", "time", "volume"])
    $(key).value = values[key];
  $("skill").value = values.skill;
  $("skill").parentElement.hidden = !!cupEvent() || split || online;
  for (const key of ["weather", "time"]) {
    $(key).disabled = !!cupEvent();
    if (cupEvent()) $(key).value = conditions[key];
  }
  roadHint();
  $("motion").checked = values.motion;
  $("volume").oninput();
}
function settings() {
  if (!view || phase === "loading") return;
  fillSettings(options);
  $("options").showModal();
}
$("camera").onclick = cycle;
$("settings").onclick = settings;
$("volume").oninput = () => {
  $("soundLevel").value = +$("volume").value
    ? $("volume").value + "%"
    : "Muted";
};
$("defaults").onclick = () => fillSettings(preferences(null, reduced));
$("options").querySelector("form").onsubmit = () => {
  if (phase === "paused" && conditions.weather !== $("weather").value)
    changedWeather = true;
  options.camera = $("lens").value;
  if (!cupEvent() && !split && !online) options.skill = $("skill").value;
  for (const key of ["quality", "weather", "time"])
    if (!$(key).disabled) options[key] = $(key).value;
  options.motion = $("motion").checked;
  options.volume = +$("volume").value;
  if (options.volume) lastVolume = options.volume;
  remember();
  if (phase === "garage") showCar();
  else view.draw(players, false, split);
};
$("options").onclose = () => {
  if (phase === "paused") pauseMenu();
};
remember();

const origin = "https://acornandshine.com";
let selection,
  room,
  peer,
  epoch = 0,
  netTimer,
  networkClock;
const held = new Set(),
  touches = new Map();
const fields = ["left", "right", "brake", "gas", "drift"];
const bindings = [
  ["ArrowLeft", "ArrowRight", "ArrowDown", "ArrowUp", "Space"],
  ["KeyA", "KeyD", "KeyS", "KeyW", "KeyF"],
];
const format = (n) =>
  Math.floor(n / 60) +
  ":" +
  String(Math.floor(n % 60)).padStart(2, "0") +
  "." +
  String(Math.floor(n * 100) % 100).padStart(2, "0");
if (online)
  choices.forEach((d, i) => {
    d.car = i;
    d.color = i;
    d.kit.fill(0);
  });
function clear() {
  held.clear();
  touches.clear();
  document
    .querySelectorAll(".held")
    .forEach((el) => el.classList.remove("held"));
}
function popup(title, body, actions) {
  clear();
  const box = $("box");
  box.querySelector("h2").textContent = title;
  $("info").innerHTML = body;
  $("actions").replaceChildren();
  for (const [label, run] of actions) {
    const button = document.createElement("button");
    button.textContent = label;
    if (!$("actions").children.length) button.className = "go";
    button.onclick = () => {
      box.close();
      run();
    };
    $("actions").append(button);
  }
  if (!box.open) box.showModal();
}
$("box").oncancel = (e) => {
  e.preventDefault();
  if (phase === "paused") resume();
  else if (phase === "garage") $("box").close();
};
$("help").onclick = () =>
  popup(
    "How to race",
    "<p>Choose <b>Tracks</b> for a quick race or <b>Cup</b> for 32 solo challenges. Choose <b>Cup → Endurance</b> for changing weather. Tap <b>Pit</b> or press B before the last 165 m of a lap to book repairs and fresh tyres. Tap Auto to choose Wet or Road. Service takes five seconds. Stops are optional in solo quick races. Select Interior for the seats, pedals and controls. After a local finish, select Replay &amp; photo to save a race or export a photo or video. Reopen saved races in My races. Use Accessories to fit parts. Progress stays in this browser. Your car cruises and follows the bends. Hold <b>GO</b> to accelerate. Steer into yellow strips for a boost and brake before tight turns.</p><p>Set rival skill in Settings. Rain and dust reduce grip. Slow before deep puddles to avoid aquaplaning. Brake when the red turn cue appears. Follow close behind another car for a slipstream. Avoid the rails. Leave room to overtake. Tyres gain grip as they warm up. Ease off the brakes between corners so the discs can cool. Hard hits dent panels and cancel boost. Heavy damage adds drag. Repairs are automatic at the next start.</p><p><b>Drift</b> above 60 km/h. Steer and briefly hold Drift (Space for P1, F for P2). Release and steer the other way to straighten up. Rain makes slides last longer.</p><p><b>Player 1</b> uses the arrow keys. <b>Player 2</b> uses W, A, S and D. On touchscreens, use the buttons in your view. Tap the camera or press C to change views. Pause for settings. Press M to mute or restore sound.</p>",
    [["Got it", () => {}]],
  );
function showCar() {
  best = profile.times[timeKey()] || 0;
  $("where").textContent =
    circuits[track].name.toUpperCase() +
    "  /  " +
    laps() +
    (laps() === 1 ? " LAP" : " LAPS") +
    "  /  " +
    conditions.weather.toUpperCase();
  $("cup").textContent = "Cup " + profile.completed + "/" + levels.length;
  $("cup").setAttribute("aria-pressed", !!cupEvent());
  $("routes").setAttribute("aria-pressed", !cupEvent());
  $("road").setAttribute("aria-label", "3D race on " + circuits[track].name);
  const { car, color } = choices[who],
    spec = cars[car];
  $("driver").textContent = split
    ? "PLAYER " + (who + 1) + "  /  CHOOSE YOUR CAR"
    : "CAR " + (car + 1) + " / " + (online ? 3 : cars.length);
  $("name").textContent = spec.name;
  $("type").textContent = spec.type;
  $("specs").innerHTML = [
    ["Top speed", spec.max / 65, Math.round(spec.max * 3.6) + " km/h"],
    ["Acceleration", spec.acc / 13, spec.acc + " m/s²"],
    [
      "Grip",
      spec.grip / 1.25,
      [
        "Balanced",
        "High",
        "Sport",
        "Precise",
        "All-road",
        "Race",
        "Touring",
        "Rally",
        "Sport",
        "Touring",
        "All-road",
        "Race",
      ][car],
    ],
  ]
    .map(
      ([title, f, label]) =>
        '<div class="stat">' +
        title +
        '<i style="--n:' +
        100 * Math.min(1, f) +
        '%"></i><span>' +
        label +
        "</span></div>",
    )
    .join("");
  $("paint").replaceChildren();
  paint.forEach((c, i) => {
    if (online && i >= 6) return;
    const b = document.createElement("button");
    b.style.backgroundColor = c;
    b.setAttribute("aria-label", names[i]);
    b.setAttribute("aria-pressed", color === i);
    b.onclick = () => {
      choices[who].color = i;
      showCar();
      $("paint").children[i].focus({ preventScroll: true });
    };
    $("paint").append(b);
  });
  $("solo").setAttribute("aria-pressed", !split);
  $("split").setAttribute("aria-pressed", split);
  $("go").textContent = online
    ? "Find a racer"
    : split && !who
      ? "Choose Player 2’s car"
      : split
        ? "Start split-screen race"
        : cupEvent()
          ? tour()
            ? "Start endurance"
            : "Start level " + (level + 1)
          : "Start race";
  $("record").textContent = split
    ? who
      ? "Player 2 · W A S D or touch"
      : "Player 1 · Arrows or touch"
    : best
      ? "Personal best  ·  " + format(best)
      : (finish / 1000).toFixed(1) + " km · 3 computer rivals";
  if (tour())
    $("where").textContent =
      circuits[track].name.toUpperCase() +
      " / " +
      laps() +
      " LAPS / " +
      tour().weather.toUpperCase() +
      " → " +
      tour().front.toUpperCase();
  if (cupEvent())
    $("record").textContent =
      cupEvent().goal + (best ? " · Best " + format(best) : "");
  save();
  if (!storeOK) $("record").textContent += " · Session only";
  renderCar();
}

function selectCar(car) {
  if (online) choices[who].car = car;
  else changeCar(choices[who], car);
  rotation = 0;
  view.turn(0);
  showCar();
}
$("prev").onclick = () => {
  const n = online ? 3 : cars.length;
  selectCar((choices[who].car + n - 1) % n);
};
$("next").onclick = () =>
  selectCar((choices[who].car + 1) % (online ? 3 : cars.length));
const series = [
  [0, "marlin", "Ruby red coupé with twin graphite stripes"],
  [1, "kestrel", "Azure rally hatch with white wheels and a roof scoop"],
  [2, "skyrill", "Sunburst gold long-tail with a full-width wing"],
  [3, "solara", "Violet speedster with bronze wheels and caramel seats"],
  [4, "ridgeline", "Teal pickup with an ivory roof and bronze rims"],
  [5, "vortex", "Pearl silver prototype with teal accents and a carbon wing"],
  [6, "sable", "Tangerine fastback with triple rear lamps"],
  [7, "tern", "Lime estate with roof rails and rally wheels"],
  [8, "lucent", "Lagoon prototype with a central fin and bridge wing"],
  [9, "brisa", "Berry grand tourer with loop lamps and a contrast roof"],
  [10, "torren", "Yellow all-terrain rally car with a roof light bar"],
  [11, "velune", "Lavender ground-effect racer with an active air brake"],
];
function designs(n) {
  const [car, image, desc] = series[n];
  popup(
    "Design studio",
    '<div class="design-tabs">' +
      series
        .map(
          ([i], idx) =>
            '<button aria-pressed="' +
            (idx === n) +
            '">' +
            cars[i].name +
            "</button>",
        )
        .join("") +
      "</div>" +
      '<img id="concept" alt="' +
      desc +
      ', front and rear views" src="art/gp-' +
      image +
      '.webp">' +
      (car < 6 ? "<p>Concept art · " : "<p>In-game model · ") +
      desc +
      "</p>",
    [
      ["Choose car", () => selectCar(car)],
      ["Back", () => {}],
    ],
  );
  $("info")
    .querySelectorAll("button")
    .forEach((button, i) => {
      button.onclick = () => {
        designs(i);
        $("info").querySelectorAll("button")[i].focus({ preventScroll: true });
      };
    });
}
$("designs").onclick = () =>
  designs(
    Math.max(
      0,
      series.findIndex(([car]) => car === choices[who].car),
    ),
  );
$("solo").onclick = () => {
  split = false;
  who = 0;
  showCar();
};
$("split").onclick = () => {
  split = true;
  level = -1;
  sky = null;
  course(track, 2);
  who = 0;
  showCar();
};
$("go").onclick = () => {
  if (online) return find();
  if (split && !who) {
    who = 1;
    if (
      choices[1].car === choices[0].car &&
      choices[1].color === choices[0].color
    )
      choices[1].color = (choices[1].color + 1) % paint.length;
    showCar();
    return;
  }
  start();
};
function book() {
  const p = players[0],
    pit = p?.pit;
  if (!pit || phase !== "race") return;
  if (pit.phase === "booked") pit.phase = "road";
  else pitRequest(p, lap, finish);
  update[0](p);
}
function pitHud(wrap, p) {
  const panel = document.createElement("div");
  panel.className = "pitPanel";
  panel.innerHTML =
    '<button class="pitCall" aria-label="Book or cancel pit stop"></button><button class="compound" aria-label="Next tyres"></button><small></small>';
  wrap.append(panel);
  const card = document.createElement("div");
  card.className = "serviceCard";
  card.hidden = true;
  card.innerHTML = "<b></b><strong></strong><i></i><span></span>";
  wrap.append(card);
  const [button, rubber, info] = panel.children;
  const shortcut = matchMedia("(pointer:coarse)").matches
    ? "Pit stop"
    : "Pit · B";
  button.onclick = book;
  rubber.onclick = () => {
    const s = p.pit;
    s.choice = { Auto: "Wet", Wet: "Road", Road: "Auto" }[s.choice];
    update[0](p);
  };
  return () => {
    const s = p.pit,
      queued = s.phase === "booked",
      working = s.phase === "service",
      enter = s.phase === "in" || s.phase === "out";
    const closed = lap * (Math.floor((p.d + 165) / lap) + 1) >= finish;
    button.disabled = working || enter || (!queued && closed);
    rubber.hidden = !queued;
    button.textContent = enter
      ? "PIT IN"
      : working
        ? "SERVICE"
        : queued
          ? "Cancel"
          : closed
            ? "Closed"
            : shortcut;
    button.setAttribute(
      "aria-label",
      queued ? "Cancel pit stop" : "Book pit stop",
    );
    button.classList.toggle("booked", queued);
    info.textContent = queued
      ? Math.ceil(s.target - p.d) + " m"
      : s.tyre + " · " + Math.round(100 * s.wear) + "% wear";
    rubber.textContent = s.choice + " ↻";
    card.hidden = !working;
    if (working) {
      const [label, timer, bar, action] = card.children;
      label.textContent = "PIT SERVICE  /  " + s.fit.toUpperCase();
      timer.textContent = s.remaining.toFixed(1) + " s";
      bar.style.setProperty("--done", 100 - s.remaining * 20 + "%");
      action.textContent =
        s.remaining > 3.8
          ? "Lifting car"
          : s.remaining > 2
            ? "Changing tyres"
            : s.remaining > 0.75
              ? "Repairing panels"
              : "Lowering car";
    }
    if (!working) {
      const note = wrap.querySelector(".note");
      if (enter)
        note.textContent =
          s.phase === "out" ? "Pit exit · merging" : "Pit entry · auto braking";
      else if (s.exit > 0)
        note.textContent =
          "Repaired · fresh " + s.tyre.toLowerCase() + " tyres";
      else if (tour())
        note.textContent =
          (s.stops
            ? "✓ Stop complete"
            : queued
              ? "Pit booked"
              : closed
                ? "Stop missed"
                : "Book a pit stop") +
          " · " +
          (tour().place === 1 ? "Win" : "Top " + tour().place);
    }
  };
}
function hud(i) {
  const wrap = document.createElement("section");
  wrap.className = "view";
  wrap.innerHTML =
    '<div class="hud"><strong></strong><span></span><time></time></div><div class="telemetry"><div><b></b><span></span></div><div class="grip"><i></i></div><small></small><div class="tyre"></div><em></em></div><canvas width="300" height="220" class="map"></canvas><div class="speed"><b></b>KM/H</div><div class="note"></div><div class="keys"></div>';
  const pitUpdate = players[i].pit ? pitHud(wrap, players[i]) : null;
  const keys = wrap.querySelector(".keys");
  fields.forEach((key, j) => {
    const el = document.createElement("button");
    el.className = key;
    el.setAttribute("aria-label", "Player " + (i + 1) + " " + key);
    el.innerHTML =
      ["‹", "›", "Brake", "GO", "Drift"][j] +
      "<small>" +
      (i ? ["A", "D", "S", "W", "F"] : ["←", "→", "↓", "↑", "Space"])[j] +
      "</small>";
    el.onpointerdown = (e) => {
      e.preventDefault();
      el.setPointerCapture(e.pointerId);
      touches.set(e.pointerId, { i, key });
      el.classList.add("held");
    };
    el.onlostpointercapture =
      el.onpointerup =
      el.onpointercancel =
        (e) => {
          touches.delete(e.pointerId);
          el.classList.remove("held");
        };
    el.oncontextmenu = (e) => e.preventDefault();
    keys.append(el);
  });
  $("views").append(wrap);
  const ctx = wrap.querySelector("canvas").getContext("2d");
  const outline = new Path2D();
  for (let d = 0; d < lap; d += 5) {
    const v = point(d);
    outline.lineTo(...minimap(v));
  }
  outline.closePath();
  const elements = new Map();
  const ref = (s) => {
    if (!elements.has(s)) elements.set(s, wrap.querySelector(s));
    return elements.get(s);
  };
  return (p) => {
    const place =
      1 +
      players.filter(
        (o) => o.d > p.d || (o.done && (p.done ? o.done < p.done : false)),
      ).length;
    ref("strong").textContent =
      (split ? "P" + (i + 1) + " · " : "") + place + "/" + players.length;
    ref("span").textContent =
      "LAP " + Math.min(laps(), 1 + Math.floor(p.d / lap)) + "/" + laps();
    ref("time").textContent = format(p.done || Math.max(0, elapsed));
    const road = currentRoad(),
      upcoming = approach(p, road, bend);
    const warning = p.v > upcoming.speed * 1.08 + 1 && !p.done;
    const state = warning
      ? "brake"
      : p.slip > 0.18
        ? "slide"
        : p.draft > 0.18
          ? "draft"
          : "normal";
    ref(".telemetry").dataset.state = state;
    ref(".telemetry b").textContent = conditions.weather.toUpperCase();
    ref(".telemetry span").textContent = cupEvent()
      ? tour()
        ? "E" + (-level - 1)
        : "LV " + (level + 1)
      : split || online
        ? "DUEL"
        : options.skill.toUpperCase();
    ref(".grip i").style.width =
      Math.max(5, Math.round(road.grip * (1 - 0.68 * p.slip) * 100)) + "%";
    ref(".telemetry small").textContent = p.done
      ? "Finish"
      : p.contact > 0
        ? "Contact"
        : warning
          ? upcoming.curve > 0
            ? "Brake  ↱"
            : "↰  Brake"
          : state === "slide"
            ? "Sliding"
            : state === "draft"
              ? "Slipstream"
              : p.splits.length && elapsed - p.last < 4
                ? "Lap " + format(p.splits.at(-1))
                : "Grip " + Math.round(road.grip * 100) + "%";
    ref(".tyre").textContent =
      p.tyres.fade > 0.03
        ? "Brake fade"
        : Math.round(p.tyres.temperature) + "°C tyres";
    ref(".telemetry em").textContent =
      p.gear.damage > 0 ? "Damage " + Math.ceil(p.gear.damage * 100) + "%" : "";
    if (p.tyres.plane > 0.15)
      ref(".telemetry small").textContent = "Aquaplaning";
    if (p.gear.sliding)
      ref(".telemetry small").textContent =
        "Drift " + Math.floor(p.gear.chain) + " m";
    ref(".speed b").textContent = Math.round(p.v * 3.6);
    ref(".speed").style.setProperty("--power", (p.v / 65) * 100 + "%");
    ref(".speed").classList.toggle("turbo", p.boost > 0);
    ref(".hud").style.setProperty(
      "--progress",
      Math.max(0, (p.d / finish) * 100) + "%",
    );
    ref(".note").textContent = p.done
      ? "Finished · " + format(p.done)
      : p.hit
        ? "Rail hit"
        : p.gear.sliding
          ? "Drifting · " + Math.floor(p.gear.chain) + " m"
          : p.boost
            ? "Turbo!"
            : elapsed > 0 && elapsed < 4 && !control(i).gas
              ? "Hold GO to speed up"
              : cupEvent()
                ? challenge(cupEvent(), p, elapsed)
                : "";
    pitUpdate?.();
    ctx.clearRect(0, 0, 300, 220);
    ctx.lineWidth = 7;
    ctx.strokeStyle = "#adccdb";
    ctx.stroke(outline);
    for (const o of [...players.filter((o) => o !== p), p]) {
      const v = point(o.d, o.x);
      ctx.beginPath();
      ctx.arc(...minimap(v), o === p ? 13 : 9, 0, 7);
      ctx.fillStyle = paint[o.color];
      ctx.fill();
      ctx.strokeStyle = o === p ? "white" : "#152337";
      ctx.lineWidth = 4;
      ctx.stroke();
    }
  };
}
let update = [];
let tape, redrawFilm, replaySky;
let raceCard;
async function historyGP() {
  if (online || phase !== "garage") return;
  popup("My races", cabinet(profile, titleWon(profile.endurance)), [
    ["Garage", () => {}],
  ]);
  const target = $("savedFilms");
  try {
    const cards = await listRaces();
    if (!target.isConnected) return;
    target.textContent = cards.length
      ? ""
      : "After a finish, open Replay & photo and select Save replay.";
    for (const card of cards.reverse()) {
      const row = document.createElement("div");
      const watch = document.createElement("button"),
        remove = document.createElement("button");
      watch.className = "watchRace";
      const title = document.createElement("b"),
        detail = document.createElement("small");
      title.textContent =
        "▶  " + circuits[card.track].name + " · " + cars[card.car].name;
      detail.textContent =
        new Date(card.id).toLocaleDateString("en-AU") +
        "  ·  " +
        format(card.duration) +
        "  ·  " +
        (card.bytes / 1048576).toFixed(1) +
        " MB";
      watch.append(title, detail);
      watch.onclick = async () => {
        watch.disabled = true;
        title.textContent = "Loading replay…";
        try {
          const frames = await loadRace(card.id);
          if (!watch.isConnected || !$("box").open) return;
          if (!frames?.length || !frames[0].players?.length)
            throw Error("Missing frames");
          await selectCourse(card.track, card.level);
          if (track !== card.track || level !== card.level || $("box").open)
            return;
          tape = recording(3600, frames);
          players = frames[0].players.map((p, i) => ({
            ...p,
            kit: card.kits[i] || undefined,
          }));
          view.reset(players);
          $("garage").hidden = true;
          replay(true);
        } catch {
          watch.disabled = false;
          title.textContent = "Replay unavailable";
          if (!$("box").open) menu();
        }
      };
      remove.textContent = "Delete";
      remove.onclick = () =>
        popup(
          "Delete replay?",
          "This removes the saved race from this browser. Your points and trophies stay.",
          [
            ["Keep", historyGP],
            [
              "Delete",
              async () => {
                try {
                  await forgetRace(card.id);
                  historyGP();
                } catch {
                  popup("Could not delete", "Browser storage is unavailable.", [
                    ["Back", historyGP],
                  ]);
                }
              },
            ],
          ],
        );
      row.append(watch, remove);
      target.append(row);
    }
  } catch {
    target.textContent = "Replay storage is unavailable in this browser.";
  }
}
$("historyGP").onclick = historyGP;
function replay(archived = false) {
  view.clearRubber();
  phase = "replay";
  $("race").hidden = true;
  redrawFilm = playback(
    tape,
    (sample, shot) => {
      const current = sky;
      replaySky = sample;
      try {
        if (tour()) sky = forecast(tour(), shot.time, surfaces);
        view.draw(sample.players, false, false, 0, shot);
      } finally {
        sky = current;
        replaySky = null;
      }
    },
    () => {
      redrawFilm = null;
      if (archived) {
        menu();
        historyGP();
        return;
      }
      phase = "result";
      $("race").hidden = false;
      view.draw(players, false, split);
      $("box").showModal();
    },
    options.motion,
    format,
    archived || raceCard?.saved
      ? null
      : ((card, data) => async () => {
          await saveRace(card, data);
          card.saved = true;
        })(raceCard, tape.frames),
    archived,
  );
}
function start(match) {
  sky = tour() ? forecast(tour(), 0, surfaces) : null;
  clear();
  changedWeather = false;
  best = profile.times[timeKey()] || 0;
  motor.start(options.volume);
  phase = "race";
  elapsed = match ? match.ms / 1000 : -3;
  $("box").close();
  $("garage").hidden = true;
  $("race").hidden = false;
  const me = choices[0],
    second = choices[1];
  players = [{ ...driver(me.car, me.color, match?.slot || 0), kit: me.kit }];
  if (match) players.push(driver(match.car, match.color, 1 - match.slot));
  else if (split)
    players.push({ ...driver(second.car, second.color, 1), kit: second.kit });
  else
    for (let i = 0; i < 3; i++) {
      const p = driver(
        (me.car + i + 1) % cars.length,
        (me.color + i + 1) % paint.length,
        i !== 1,
      );
      p.d = i === 0 ? 0 : -6.4;
      players.push(p);
    }
  if (!split && !online && level < 0) {
    players[0].pit = pitState();
    players.slice(1).forEach((p, i) => {
      p.pit = pitState();
      if (!tour()) return;
      pitRequest(p, lap, finish, i + 1);
      if (i === 1) p.pit.target += lap;
    });
  }
  raceCard = null;
  tape = online ? null : recording();
  tape?.capture(0, players, conditions.weather, conditions.time);
  $("views").replaceChildren();
  $("views").classList.toggle("two", split);
  update = split ? [hud(0), hud(1)] : [hud(0)];
  view.reset(players);
  last = performance.now();
  frame(last);
}
function menu() {
  tape = null;
  sky = null;
  motor.quiet();
  closeRace();
  cancelAnimationFrame(raf);
  phase = "garage";
  who = 0;
  clear();
  $("box").close();
  $("garage").hidden = false;
  $("race").hidden = true;
  showCar();
  if (online) loadModes();
}
function pause() {
  if (phase !== "race") return;
  if (online) {
    popup("Online race", "The clock keeps running for both racers.", [
      ["Keep racing", () => {}],
      ["Leave", menu],
      [
        "Block racer",
        () => {
          closeRace("block");
          menu();
        },
      ],
    ]);
    return;
  }
  phase = "paused";
  cancelAnimationFrame(raf);
  motor.quiet();
  pauseMenu();
}
function pauseMenu() {
  popup("Race paused", "Resume from this bend or choose a different car.", [
    ["Resume", resume],
    ["Settings", settings],
    ["Restart", () => start()],
    ["Garage", menu],
  ]);
}
function resume() {
  $("box").close();
  motor.start(options.volume);
  phase = "race";
  last = performance.now();
  frame(last);
}
$("pause").onclick = pause;
addEventListener("blur", () => {
  clear();
  if (!online) pause();
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    clear();
    if (!online) pause();
  }
});
addEventListener("keydown", (e) => {
  if (phase === "inspection" && e.code === "Escape") $("closeStudio").click();
  if ($("options").open) return;
  if (phase === "race" && !e.repeat && !e.metaKey && !e.ctrlKey && !e.altKey) {
    if (e.code === "KeyB") book();
    if (e.code === "KeyC") cycle();
    if (e.code === "KeyM") {
      options.volume = options.volume ? 0 : lastVolume;
      if (options.volume) motor.start(options.volume);
      else motor.quiet();
      remember();
    }
  }
  if (phase === "paused" && e.code === "KeyP") {
    resume();
    return;
  }
  if (phase !== "race") return;
  if (["Escape", "KeyP"].includes(e.code) && !$("box").open) {
    e.preventDefault();
    pause();
    return;
  }
  if (bindings.flat().includes(e.code)) {
    e.preventDefault();
    held.add(e.code);
  }
});
addEventListener("keyup", (e) => held.delete(e.code));
function control(i) {
  const input = {};
  fields.forEach(
    (f, j) =>
      (input[f] =
        held.has(bindings[i][j]) || (!split && held.has(bindings[1][j]))),
  );
  for (const t of touches.values()) if (t.i === i) input[t.key] = true;
  return input;
}
function frame(now) {
  if (phase !== "race") return;
  const delta = online
    ? Math.max(0, (now - networkClock) / 1000 - elapsed)
    : Math.min(0.3, (now - last) / 1000);
  last = now;
  const inputs = update.map((_, i) => control(i));
  let left = Math.min(delta, online ? 2 : 0.3);
  while (left > 0) {
    const step = Math.min(left, 1 / 90);
    left -= step;
    elapsed += step;
    if (elapsed <= 0) continue;
    if (tour()) sky = forecast(tour(), elapsed, surfaces);
    raceStep(
      players,
      inputs,
      bend,
      grade,
      Math.min(step, elapsed),
      elapsed,
      currentRoad(),
      difficulty(tour() ? 16 : level, options.skill),
      online,
    );
    tape?.capture(elapsed, players, conditions.weather, conditions.time);
  }
  if (online && peer) {
    const o = players[1];
    o.d = Math.min(
      finish,
      peer.d + peer.v * Math.min(1.3, peer.age + (now - peer.at) / 1000),
    );
    o.x += (peer.x - o.x) * Math.min(1, delta * 5);
    o.done = peer.peerTime / 1000;
  }
  motor.update(players, inputs, conditions);
  view.draw(players, false, split, delta);
  update.forEach((fn, i) => fn(players[i]));
  $("count").textContent =
    elapsed < 0 ? Math.ceil(-elapsed) : elapsed < 0.8 ? "GO!" : "";
  if (!online && players[0].done && (!split || players[1].done)) return end();
  if (online && players[0].done && !selection) {
    selection = true;
    sendTick();
  }
  raf = requestAnimationFrame(frame);
}
function end() {
  tape?.capture(elapsed, players, conditions.weather, conditions.time, true);
  motor.quiet();
  phase = "result";
  let t = players[0].done;
  const order = players
    .slice()
    .sort((a, b) => (a.done || Infinity) - (b.done || Infinity) || b.d - a.d);
  if (!online && tape) {
    if (!split) recordResult(players[0], order.indexOf(players[0]) + 1);
    raceCard = {
      id: Date.now(),
      track,
      level,
      car: players[0].car,
      duration: tape.duration,
      kits: players.map((p) => p.kit?.slice() || null),
    };
  }
  const cleared = tour()
    ? score(profile.endurance, level, order.indexOf(players[0]) + 1, players[0])
    : cupEvent() &&
      passed(cupEvent(), players[0], order.indexOf(players[0]) + 1);
  const unlocked = cleared && profile.completed === level;
  if (unlocked) profile.completed++;
  const pb =
    (!tour() || players[0].pit.stops > 0) &&
    !changedWeather &&
    !split &&
    (!best || t < best);
  if (pb) {
    best = t;
    profile.times[timeKey()] = t;
  }
  save();
  const result = tour()
    ? cleared
      ? titleWon(profile.endurance)
        ? "Endurance champion!"
        : "Round complete!"
      : "Try again"
    : cupEvent()
      ? cleared
        ? level === levels.length - 1
          ? "Cup champion!"
          : "Level complete!"
        : "Try again"
      : split
        ? players[0].done === players[1].done
          ? "Dead heat!"
          : (order[0] === players[0] ? "Player 1" : "Player 2") + " wins!"
        : order[0] === players[0]
          ? "You won!"
          : "Race complete";
  popup(
    result,
    order
      .map(
        (p, i) =>
          "<p><b>" +
          (i + 1) +
          ". " +
          (split
            ? "Player " + (players.indexOf(p) + 1)
            : p === players[0]
              ? "You"
              : rivals[players.indexOf(p) - 1].name) +
          "</b> · " +
          cars[p.car].name +
          " · " +
          (p.done ? format(p.done) : Math.ceil(finish - p.d) + " m left") +
          "</p>",
      )
      .join("") +
      (!split
        ? '<div class="raceStats"><span>Best lap<b>' +
          format(players[0].fastest) +
          "</b></span><span>Peak<b>" +
          players[0].peak +
          " km/h</b></span><span>Boosts<b>" +
          players[0].boosts +
          "</b></span><span>Rail hits<b>" +
          players[0].hits +
          "</b></span><span>Contacts<b>" +
          players[0].contacts +
          "</b></span></div><p>Longest drift <b>" +
          Math.floor(players[0].gear.best) +
          " m</b> · Damage <b>" +
          Math.ceil(players[0].gear.damage * 100) +
          "%</b> · Repaired for next race</p>"
        : "") +
      (changedWeather && !split
        ? "<p>Weather changed mid-race. Best time unchanged.</p>"
        : "") +
      (pb ? "<p><b>New personal best!</b></p>" : "") +
      (cupEvent()
        ? "<p>" +
          cupEvent().goal +
          (cupEvent().boosts ||
          cupEvent().hits != null ||
          cupEvent().fast ||
          cupEvent().peak
            ? " · " + challenge(cupEvent(), players[0], t)
            : "") +
          "</p>"
        : "") +
      (tour()
        ? "<p>" +
          (players[0].pit.stops
            ? players[0].pit.stops +
              " stops · " +
              profile.endurance[-2 - level] +
              " best points"
            : "Pit stop missed · no points") +
          " · Series " +
          profile.endurance.reduce((a, b) => a + b, 0) +
          "/40</p>"
        : "") +
      (unlocked ? "<p><b>Unlocked " + prize(level + 1) + "</b></p>" : "") +
      (!storeOK
        ? "<p>Storage unavailable. Progress lasts for this session.</p>"
        : ""),
    [
      ...(tour()
        ? [
            [
              "Endurance",
              () => {
                menu();
                endurance();
              },
            ],
          ]
        : cleared && level < levels.length - 1
          ? [
              [
                "Next level",
                () => selectCourse(levels[level + 1].track, level + 1),
              ],
            ]
          : []),
      ["Race again", () => start()],
      ...(tape ? [["Replay & photo", replay]] : []),
      ["Garage", menu],
    ],
  );
}
addEventListener("resize", () => {
  if (view && phase !== "loading") {
    view.resize();
    if (phase === "replay") return redrawFilm?.();
    if (phase === "inspection") return inspect(preset);
    view.draw(players, phase === "garage", split && phase !== "garage");
  }
});
// Online transport is available only inside the Acorn & Shine student host.
// The host owns sign-in. This frame never reads an account token.
function request(req) {
  return new Promise((resolve, reject) => {
    const pipe = new MessageChannel();
    const timeout = setTimeout(() => {
      pipe.port1.close();
      reject(Error("timeout"));
    }, 9000);
    pipe.port1.onmessage = (e) => {
      clearTimeout(timeout);
      pipe.port1.close();
      resolve(e.data);
    };
    parent.postMessage({ game: "coastline", req }, origin, [pipe.port2]);
  });
}
function closeRace(op = "leave") {
  epoch++;
  clearTimeout(netTimer);
  if (room) request({ op, id: room }).catch(() => {});
  room = null;
  peer = null;
  selection = false;
}
function stop(message) {
  motor.quiet();
  phase = "result";
  cancelAnimationFrame(raf);
  closeRace();
  popup("Race unavailable", message, [["Garage", menu]]);
}
async function loadModes() {
  $("record").textContent = "Checking Play Together permissions…";
  $("go").disabled = true;
  try {
    const { modes } = await request({ op: "modes" });
    $("scope").replaceChildren(
      ...modes.map(
        (m) =>
          new Option(
            { class: "My class", quick: "My year", family: "My family" }[m],
            m,
          ),
      ),
    );
    $("go").disabled = !modes.length;
    $("record").textContent = modes.length
      ? "Only approved, available racers can join."
      : "Ask a parent or teacher to enable Play Together.";
  } catch {
    $("record").textContent = "Online racing isn’t available yet.";
  }
}
async function find() {
  closeRace();
  const token = epoch;
  phase = "waiting";
  popup(
    "Finding a racer",
    "Waiting for another approved student to choose the same group.",
    [["Cancel", menu]],
  );
  const s = choices[0];
  await exchange(
    { op: "join", mode: $("scope").value, car: s.car, color: s.color },
    token,
  );
}
let pending = false;
function sendTick() {
  if (pending || !room) return;
  clearTimeout(netTimer);
  const { d, x, v } = players[0];
  exchange(
    phase === "waiting"
      ? { op: "tick", id: room }
      : { op: "tick", id: room, d, x, v },
    epoch,
  );
}
async function exchange(req, token) {
  const sent = performance.now();
  pending = true;
  let msg;
  try {
    msg = await request(req);
  } catch {}
  if (token !== epoch) {
    if (msg?.id && req.op === "join")
      request({ op: "leave", id: msg.id }).catch(() => {});
    return;
  }
  pending = false;
  if (!msg || !["race", "waiting"].includes(msg.state))
    return stop(
      {
        denied: "Play Together permission is required.",
        busy: "An earlier race is still open. Close it or wait a few seconds.",
        closed: "The session ended. Check your group and try again.",
      }[msg?.state] || "Connection lost. Please try again.",
    );
  room = msg.id;
  if (msg.state === "race") {
    const now = performance.now();
    peer = { ...msg, at: now };
    if (phase === "waiting") {
      networkClock = (sent + now) / 2 - msg.ms;
      start(msg);
    }
    if (msg.win !== null) {
      motor.quiet();
      phase = "result";
      cancelAnimationFrame(raf);
      closeRace();
      popup(
        msg.win === 0
          ? "Dead heat!"
          : msg.win > 0
            ? "You won!"
            : "Race complete",
        "You · " +
          format(msg.time / 1000) +
          "<br>Rival · " +
          format(msg.peerTime / 1000),
        [["Garage", menu]],
      );
      return;
    }
  }
  netTimer = setTimeout(sendTick, msg.state === "waiting" ? 1600 : 550);
}
addEventListener("pagehide", () => closeRace());
async function init() {
  try {
    view = await circuit($("road"), 0, 2, null, conditions);
    $("load").hidden = true;
    $("garage").hidden = false;
    if (online) {
      $("designs").hidden = true;
      $("modes").hidden = true;
      $("toolbar").hidden = true;
      $("online").hidden = false;
      $("pause").textContent = "⋯";
      $("pause").setAttribute("aria-label", "Race options");
    }
    menu();
  } catch (error) {
    $("load").hidden = true;
    console.error(error);
    popup(
      "3D graphics unavailable",
      "Open the game in a browser with WebGL 2 enabled.",
      [
        [
          "Acorn Shire",
          () => {
            location.href = "./";
          },
        ],
      ],
    );
  }
}
init();

// Rotate the same 3D model used during the race.
let rotation = 0,
  drag;
let preset = 0;
function inspect(n) {
  preset = n;
  phase = "inspection";
  $("garage").hidden = true;
  $("inspection").hidden = false;
  $("inspected").textContent = cars[players[0].car].name;
  Array.from($("presets").children).forEach((b, i) =>
    b.setAttribute("aria-pressed", i === n),
  );
  view.inspect(n);
}
$("insideCar").onclick = () => inspect(0);
Array.from($("presets").children).forEach(
  (b, i) => (b.onclick = () => inspect(i)),
);
$("closeStudio").onclick = () => {
  $("inspection").hidden = true;
  phase = "garage";
  $("garage").hidden = false;
  view.draw(players, true, false);
};
function spin(delta) {
  if (phase !== "garage" || !view) return;
  rotation = (rotation + delta) % (2 * Math.PI);
  view.turn(rotation);
  view.draw(players, true, false);
}
$("turnCar").onclick = () => spin(Math.PI / 4);
$("garage").addEventListener("pointerdown", (e) => {
  if (e.target !== $("garage") || !e.isPrimary) return;
  drag = e.clientX;
  $("garage").setPointerCapture(e.pointerId);
});
$("garage").addEventListener("pointermove", (e) => {
  if (
    drag == null ||
    !e.isPrimary ||
    !$("garage").hasPointerCapture(e.pointerId)
  )
    return;
  const dx = e.clientX - drag;
  drag = e.clientX;
  spin((dx * 6) / Math.min(innerWidth, 950));
});
$("garage").addEventListener("lostpointercapture", () => {
  drag = null;
});
