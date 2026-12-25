import { syncLocker, dressed, items } from "./locker.js";
import { valleyView } from "./valley-view.js";
import * as M from "./valley-model.js";
const $ = (id) => document.getElementById(id),
  key = "spoolwing.valley.1";
let saved = true,
  profile = {},
  campaign = {};
try {
  profile = JSON.parse(localStorage.getItem(key)) || {};
  campaign = JSON.parse(localStorage.getItem("spoolwing.campaign.1")) || {};
} catch {
  saved = false;
}
const s = M.restore(profile),
  palette = [1, 5, 2, 3, 0],
  kit = campaign.kit || [0, 1, 0];
const locker = syncLocker(),
  wear = locker.wear;
s.grip = wear.tyres === "grip";
let look = dressed(
  [palette[kit[0]], palette[kit[1]], 1, 0, palette[kit[2]]],
  wear,
);
const input = { turn: 0, thrust: 0, lift: 0, guide: false },
  keys = new Set(),
  pointers = new Map();
let paused = true,
  view = 0,
  lights = false,
  renderer,
  time = 0,
  last = 0,
  until = 0,
  notice = "",
  period = 0,
  travelSave = null;
function save() {
  if (travelSave) return;
  try {
    localStorage.setItem(
      key,
      JSON.stringify({
        index: s.index,
        p: s.p,
        checkpoint: s.checkpoint,
        car: s.car,
        boat: s.boat,
        best: s.best,
      }),
    );
  } catch {
    saved = false;
  }
}
function say(txt, duration = 3) {
  until = time + duration;
  notice = txt;
}
function release() {
  keys.clear();
  pointers.clear();
  document.querySelectorAll(".held").forEach((b) => b.classList.remove("held"));
}
function text(id, value) {
  if ($(id).textContent !== value) $(id).textContent = value;
}
const btn = (name, title, primary = false) =>
  '<button data-choice="' +
  name +
  '" class="' +
  (primary ? "primary" : "") +
  '">' +
  title +
  "</button>";
const row = (...items) => '<div class="row">' + items.join("") + "</div>";
const garage = '<a href="coral.html#garage">Garage</a>',
  port = '<a href="coral.html">05 · Coral Harbour</a>';
const exit = '<a href="campaign.html">All levels</a>';
function card(title, content) {
  paused = true;
  release();
  save();
  $("screen").hidden = false;
  $("screen").innerHTML =
    '<section class="card"><small>04 · Emerald Valley · ' +
    M.coins(s) +
    " / 2,350 spools</small><h1>" +
    title +
    "</h1>" +
    content +
    "</section>";
  $("screen").scrollTop = 0;
}
function resume() {
  $("screen").hidden = true;
  $("hud").hidden = false;
  paused = false;
  last = performance.now();
  renderer.draw(s, time, 0, view, lights);
  hud();
}
function guide() {
  input.guide = !input.guide;
  say(
    input.guide
      ? "Hold Walk or Go to follow the route."
      : "You have the wheel.",
  );
}
function briefing() {
  card(
    "Emerald Valley",
    "<p>Carry the golden lens from your garage to the mountain beacon. Ten missions link the villages, lake and airfield.</p><article>Use ← → to steer. Hold Walk, Go or ↑ to move. Brake or ↓ slows and reverses. Press E or tap the gold action near a stop.</article><p>Guide helps you steer, climb and land while you control the pace.</p>" +
      btn("resume", s.index ? "Continue journey" : "Start journey", true) +
      row(btn("assist", "Start with Guide"), btn("explore", "Free explore")) +
      exit,
  );
}
function pause() {
  card(
    "Paused",
    "<p>" +
      (saved
        ? "Progress saves in this browser. A timed race restarts on reload."
        : "Storage unavailable. Progress lasts this session.") +
      "</p>" +
      btn("resume", "Resume", true) +
      row(btn("map", "Valley map"), btn("log", "Missions")) +
      row(btn("reset", "Recover vehicle"), btn("help", "Controls")) +
      (!M.complete(s)
        ? btn("explore", s.free ? "Return to missions" : "Free explore")
        : btn("replay", "Replay missions")) +
      row(garage, port) +
      exit,
  );
}
function log() {
  card(
    "Mission log",
    "<ol>" +
      M.missions
        .map(
          ([name, reward], i) =>
            '<li class="' +
            (i === M.mission(s) ? "active" : "") +
            '"><span>' +
            (i < M.mission(s) ? "✓" : i + 1) +
            " · " +
            name +
            "</span><b>+" +
            reward +
            "</b></li>",
        )
        .join("") +
      "</ol>" +
      row(btn("map", "Map"), btn("resume", "Continue", true)),
  );
}
function map() {
  card(
    "Valley map",
    '<canvas id="atlas" width="760" height="760"></canvas><p>North is up. The white arrow is you. Gold marks the next stop.</p>' +
      (s.free
        ? "<small>Travel to a station</small>" +
          row(...M.stations.slice(0, 3).map(([n], i) => btn("goto" + i, n))) +
          row(btn("goto3", "Runway"), btn("goto4", "Lookout"))
        : "") +
      row(btn("pause", "Menu"), btn("resume", "Continue", true)),
  );
  chart($("atlas"), true);
}
function handle(a) {
  switch (a) {
    case "resume":
      resume();
      break;
    case "assist":
      resume();
      input.guide = false;
      guide();
      break;
    case "map":
      map();
      break;
    case "pause":
      pause();
      break;
    case "help":
      card(
        "Controls",
        "<article>Hold W or ↑ to move. Use A / D or ← / → to turn. S or ↓ brakes and reverses on land or water. Press E to interact and C to change camera.</article><article>In flight, hold Space to climb and Shift to descend. Fly through both gold hoops, then descend below 4 m over the runway and tap Land.</article><p>G toggles Guide. Use R to recover at the last marker and M to view the map.</p>" +
          btn("resume", "Continue", true),
      );
      break;
    case "reset":
      M.reset(s);
      save();
      resume();
      say("Back at your last marker");
      break;
    case "log":
      log();
      break;
    case "explore":
      if (s.free) {
        Object.assign(s, travelSave);
        travelSave = null;
      } else {
        travelSave = { ...s, p: { ...s.p } };
        s.free = true;
        input.guide = false;
        M.travel(s, 0);
      }
      resume();
      say(
        s.free
          ? "Free explore · Open Map to change stations"
          : "Missions resumed",
      );
      break;
    case "replay":
      card(
        "Replay the journey?",
        "<p>Restart all ten missions. Your wallet, equipment and best time stay saved. Completed missions earn spools once.</p>" +
          row(btn("resume", "Cancel"), btn("restart", "Restart", true)),
      );
      break;
    case "restart":
      Object.assign(s, M.fresh(), { best: s.best });
      save();
      resume();
      break;
    default:
      if (a.startsWith("goto")) {
        M.travel(s, Number(a.at(-1)));
        resume();
      }
  }
}
$("screen").onclick = (e) => {
  const b = e.target.closest("[data-choice]");
  if (b) handle(b.dataset.choice);
};
function chart(canvas, full) {
  const ctx = canvas.getContext("2d"),
    w = canvas.width,
    scale = w / (full ? 705 : 205),
    p = s.p,
    g = M.goal(s);
  const cx = full ? 0 : p.x,
    cz = full ? 0 : p.z;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = "#79ad5b";
  ctx.fillRect(0, 0, w, w);
  ctx.translate(w / 2, w / 2);
  ctx.scale(scale, scale);
  ctx.translate(-cx, -cz);
  const circle = (x, z, r, c) => {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(x, z, r, 0, Math.PI * 2);
    ctx.fill();
  };
  circle(166, 150, 91, "#4f8b53");
  circle(166, 150, 55, "#38754c");
  circle(0, -128, 112, "#138bad");
  ctx.fillStyle = "#138bad";
  ctx.fillRect(-16, -32, 32, 400);
  circle(0, -128, 25, "#98bd58");
  for (const [a, b, c, d, k] of M.roads) {
    ctx.strokeStyle = k === "Runway" ? "#425566" : "#ffeaba";
    ctx.lineWidth = k === "Runway" ? 21 : 7;
    ctx.beginPath();
    ctx.moveTo(a, b);
    ctx.lineTo(c, d);
    ctx.stroke();
  }
  if (!M.repaired(s)) {
    ctx.fillStyle = "#138bad";
    ctx.fillRect(-16, 143, 32, 14);
  }
  ctx.fillStyle = "#ac532d";
  for (const [x, z] of M.buildings) ctx.fillRect(x - 6, z - 5, 12, 10);
  if (full) {
    ctx.textAlign = "center";
    ctx.font = "900 20px N, sans-serif";
    for (const [x, z, name] of [
      [-228, 245, "Home"],
      [-220, -14, "Village"],
      [-220, -167, "Airfield"],
      [0, -165, "Island"],
      [161, -141, "Marina"],
      [155, 121, "Beacon"],
      [17, 191, "Bridge"],
      [0, -302, "N ↑"],
    ]) {
      ctx.lineWidth = 5;
      ctx.strokeStyle = "#113e43";
      ctx.strokeText(name, x, z);
      ctx.fillStyle = "white";
      ctx.fillText(name, x, z);
    }
  }
  if (g) {
    ctx.strokeStyle = "#ffbd13";
    ctx.lineWidth = 4;
    ctx.setLineDash([7, 5]);
    ctx.beginPath();
    ctx.moveTo(p.x, p.z);
    ctx.lineTo(g.x, g.z);
    ctx.stroke();
    ctx.setLineDash([]);
    circle(g.x, g.z, 12, "#8b4316");
    circle(g.x, g.z, 9, "#ffce26");
  }
  ctx.translate(p.x, p.z);
  ctx.rotate(p.h);
  ctx.beginPath();
  ctx.moveTo(0, -14);
  ctx.lineTo(9, 10);
  ctx.lineTo(0, 6);
  ctx.lineTo(-9, 10);
  ctx.closePath();
  ctx.fillStyle = "white";
  ctx.fill();
  ctx.strokeStyle = "#073647";
  ctx.lineWidth = 2;
  ctx.stroke();
}
function hud() {
  const p = s.p,
    g = M.goal(s),
    air = p.mode === "fly",
    act = M.interaction(s);
  $("hud").dataset.step = s.index;
  text(
    "stage",
    (s.free ? "Free explore" : "Mission " + (g.id + 1) + " / 10") +
      " · " +
      M.coins(s) +
      " spools",
  );
  text("title", s.free ? "Emerald Valley" : M.missions[g.id][0]);
  text("objective", s.free ? "Open Map to visit a station" : g.label);
  $("bar").style.width = (100 * s.index) / M.route.length + "%";
  $("guide").hidden = s.free;
  $("guide").setAttribute("aria-pressed", String(input.guide));
  text("guide", input.guide ? "Guide on" : "Guide off");
  $("lights").hidden = p.mode !== "drive";
  $("lights").setAttribute("aria-pressed", String(lights));
  $("bearing").hidden = !g;
  if (g) {
    const bearing = Math.atan2(g.x - p.x, p.z - g.z) - p.h;
    $("arrow").style.transform = "rotate(" + (bearing - M.PI / 2) + "rad)";
    text(
      "remaining",
      Math.round(M.dist(p, g)) + " m" + (g.y ? " · Aim " + g.y + " m" : ""),
    );
  }
  $("height").hidden = !air;
  text("speed", Math.round(Math.abs(p.v) * 3.6) + " km/h");
  text(
    "mode",
    air
      ? "Altitude " + Math.round(p.y) + " m"
      : p.mode === "boat"
        ? "Skiff"
        : p.mode === "walk"
          ? "On foot"
          : M.roadAt(p.x, p.z),
  );
  const gas = document.querySelector("[data-hold=gas]");
  const label = p.mode === "walk" ? "Walk" : "Go";
  if (gas.textContent !== label) gas.textContent = label;
  $("use").hidden = !act;
  text("use", act);
  $("timer").hidden = !M.racing(s);
  if (M.racing(s)) text("timer", Math.ceil(M.limit - s.time) + " s");
  const nearby =
    g && M.dist(p, g) < g.r && p.mode === g.mode && g.action && !M.check(s);
  text(
    "note",
    time < until
      ? notice
      : s.blocked
        ? "Turn or reverse · Recover in pause"
        : nearby
          ? air
            ? "Descend over the runway"
            : "Slow down to stop"
          : g && g.mode !== p.mode
            ? "Return to the jeep or recover in Pause"
            : g &&
                g.mode === "drive" &&
                Math.abs(p.v) > 4 &&
                g.action &&
                M.dist(p, g) < 30
              ? "Brake for the stop"
              : "",
  );
  chart($("radar"), false);
}
function changes() {
  if (s.expired) {
    s.expired = false;
    release();
    say("Time up · Start the race again");
  }
  if (s.changed) {
    s.changed = false;
    save();
  }
  if (s.award) {
    const a = s.award;
    const paid = a.id >= locker.valley;
    locker.valley = syncLocker().valley;
    if (M.complete(s)) renderer.draw(s, time, 0, view, lights);
    s.award = null;
    say(
      "✓ " +
        M.missions[a.id][0] +
        (paid ? "  +" + a.value + " spools" : " · Replay"),
      2.5,
    );
    if (M.complete(s)) {
      input.guide = false;
      card(
        "The beacon is lit!",
        "<p>All 10 missions completed · 2,350 golden spools</p><article>Best race · " +
          s.best.toFixed(1) +
          " seconds<br>Explorer jeep, mountain tyres, backpack, garage and boat dock unlocked for free exploration.</article>" +
          btn("resume", "Explore the valley", true) +
          row(garage, port) +
          row(btn("log", "Mission log"), exit),
      );
    }
  }
}
function command(a) {
  if (paused) return;
  if (a === "use") {
    M.interact(s);
    changes();
    hud();
  }
  if (a === "pause") pause();
  if (a === "task") log();
  if (a === "map") map();
  if (a === "view") {
    view = (view + 1) % 3;
    say(["Chase", "High camera", "Wide camera"][view], 1.3);
  }
  if (a === "lights") lights = !lights;
  if (a === "guide" && !s.free) guide();
  if (a === "reset") handle("reset");
}
for (const name of ["use", "pause", "task", "map", "view", "lights", "guide"])
  $(name).onclick = () => command(name);
for (const b of document.querySelectorAll("[data-hold]")) {
  b.onpointerdown = (e) => {
    e.preventDefault();
    b.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, b.dataset.hold);
    b.classList.add("held");
  };
  b.onlostpointercapture =
    b.onpointercancel =
    b.onpointerup =
      (e) => {
        pointers.delete(e.pointerId);
        b.classList.remove("held");
      };
}
const hold = {
  ArrowUp: "gas",
  KeyW: "gas",
  ArrowDown: "back",
  KeyS: "back",
  ArrowLeft: "left",
  KeyA: "left",
  ArrowRight: "right",
  KeyD: "right",
  Space: "up",
  ShiftLeft: "down",
  ShiftRight: "down",
};
document.addEventListener("keydown", (e) => {
  if (e.code === "Escape") {
    if (!e.repeat) {
      if (paused && renderer) resume();
      else if (!paused) pause();
    }
    return;
  }
  if (paused) return;
  if (hold[e.code]) {
    e.preventDefault();
    keys.add(e.code);
  }
  if (!e.repeat)
    command(
      {
        KeyE: "use",
        KeyR: "reset",
        KeyM: "map",
        KeyG: "guide",
        KeyC: "view",
        KeyL: "lights",
      }[e.code],
    );
});
window.onkeyup = (e) => keys.delete(e.code);
window.onblur = () => {
  if (!paused) pause();
};
document.addEventListener("visibilitychange", () => {
  if (document.hidden && !paused) pause();
});
window.addEventListener("pagehide", save);
window.onresize = () => {
  if (renderer) {
    renderer.resize();
    renderer.draw(s, time, 0, view, lights);
  }
};
function frame(now) {
  if (!paused) {
    const dt = Math.min(0.18, Math.max(0, (now - last) / 1000));
    last = now;
    time += dt;
    const held = new Set([
      ...pointers.values(),
      ...[...keys].map((k) => hold[k]),
    ]);
    input.turn = Number(held.has("right")) - Number(held.has("left"));
    input.thrust = Number(held.has("gas")) - Number(held.has("back"));
    input.lift = Number(held.has("up")) - Number(held.has("down"));
    for (let d = dt; d > 0.000001; d -= 1 / 60)
      M.step(s, input, Math.min(d, 1 / 60));
    changes();
    if (time > period) {
      save();
      period = time + 4;
    }
    renderer.draw(s, time, dt, view, lights);
    hud();
  }
  requestAnimationFrame(frame);
}
try {
  renderer = valleyView(
    $("world"),
    look,
    wear.paint === "classic" ? null : items[wear.paint].color,
    s.grip,
  );
  renderer.draw(s, 0, 0, 0, false);
  if (M.complete(s)) resume();
  else briefing();
  requestAnimationFrame(frame);
} catch (error) {
  console.error(error);
  card(
    "3D graphics unavailable",
    "<p>Open in a browser with WebGL 2 and hardware acceleration enabled.</p>" +
      exit,
  );
}
