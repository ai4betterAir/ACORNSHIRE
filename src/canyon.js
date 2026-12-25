import {
  Camera,
  Pause,
  Truck,
  Warehouse,
  BookOpen,
  Trophy,
  Check,
} from "lucide";
import * as F from "./canyon-model.js";
import {
  read,
  canyonKey,
  items,
  canyonAwards,
  syncLocker,
  ledger,
  storeLocker,
  totals,
} from "./locker.js";
import { canyonView } from "./canyon-view.js";
import { delta } from "./valley-model.js";
const $ = (id) => document.getElementById(id);
function icon([, attrs, nodes]) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  for (const k in attrs) svg.setAttribute(k, attrs[k]);
  svg.setAttribute("aria-hidden", "true");
  for (const [tag, props] of nodes) {
    const child = document.createElementNS(svg.namespaceURI, tag);
    for (const k in props) child.setAttribute(k, props[k]);
    svg.append(child);
  }
  return svg.outerHTML;
}
const btn = (cmd, label, cls = "") =>
  `<button data-do="${cmd}" class="${cls}">${label}</button>`;
const row = (...children) => `<div class="row">${children.join("")}</div>`;
const exit = '<a href="campaign.html">All levels</a>',
  depot = `<a class="storelink" href="coral.html#depot">${icon(Warehouse)} Garage</a>`;
const dyes = [1, 5, 2, 3, 0],
  kit = read("spoolwing.campaign.1").kit || [0, 1, 0],
  look = [dyes[kit[0]] ?? 1, dyes[kit[1]] ?? 5, 1, 0, dyes[kit[2]] ?? 1];
let locker = syncLocker(),
  s = F.fresh(read(canyonKey)),
  saved = storeLocker(locker),
  view,
  mode = "welcome",
  started = false,
  guide = true,
  camera = "chase",
  last = 0,
  t = 0,
  until = 0,
  attempt = 0;
const pointers = new Map(),
  keys = new Set();
const wear = locker.wear;
function save() {
  const { index, cleared, best } = s;
  try {
    localStorage.setItem(canyonKey, JSON.stringify({ index, cleared, best }));
  } catch {
    saved = false;
  }
  s.dirty = false;
}
function release() {
  keys.clear();
  pointers.clear();
  for (const b of document.querySelectorAll("[data-hold]"))
    b.classList.remove("held");
}
function say(msg, seconds = 2.35) {
  until = t + seconds;
  $("notice").textContent = msg;
}
function card(name, body) {
  mode = name;
  release();
  $("hud").hidden = true;
  $("screen").className = name;
  $("screen").hidden = false;
  $("screen").innerHTML = '<section class="panel">' + body + "</section>";
  $("screen").scrollTop = 0;
}
function welcome() {
  started = false;
  card(
    "welcome",
    `<img src="art/logo.webp" alt="SPOOLWING"><small>Level 07 &nbsp; / &nbsp; The Beacon Run</small>
 <h1>Amber Canyon</h1>
 <p>Clear a rockfall, tow a generator across the dunes and race the sunset back to base.</p>
 <div class="strip">${icon(Truck)} ${items[wear.rig].name} <span>${s.cleared}/10 missions</span></div>
 ${btn("drive", icon(Truck) + (F.done(s) ? "Free drive" : s.index ? "Continue drive" : "Start drive"), "gold")}
 ${row(depot, btn("log", icon(BookOpen) + "Mission log"))}
 <footer>${exit}${btn("help", "Controls", "text")}${F.done(s) ? btn("replay", "Replay", "text") : btn("free", "Free drive", "text")}</footer>
 ${saved ? "" : "<p>Storage unavailable · Session only</p>"}`,
  );
  view(s, t, 0, "welcome");
}
function resume() {
  started = true;
  mode = "play";
  release();
  $("screen").hidden = true;
  $("hud").hidden = false;
  last = performance.now();
  if (!s.p.v)
    say(
      guide
        ? "Hold Go or W to follow the route"
        : "Steer with the arrows · Hold Go",
      3.3,
    );
  view(s, t, 0, camera);
  hud();
}
function pause() {
  save();
  card(
    "pause",
    `<small>Amber Canyon · ${items[wear.rig].name}</small><h2>Drive paused</h2>
 <p>${saved ? "This browser saves each gate. Reloading a timed race returns you to its start." : "Saving unavailable. Progress lasts this session."}</p>
 ${btn("resume", "Resume", "gold")}${s.free ? btn("day", (s.sunset ?? Number(s.index >= 19)) ? "Daylight" : "Sunset") : ""}${row(btn("log", "Mission log"), depot)}
 ${row(btn("reset", "Recover"), btn("help", "Controls"))}
 ${F.done(s) ? btn("replay", "Replay missions") : btn("free", s.free ? "Return to missions" : "Free drive")}${exit}`,
  );
}
function log() {
  card(
    "log",
    `<small>Amber Canyon · ${totals(locker).balance.toLocaleString("en-AU")} spools</small><h2>Mission log</h2>
 <div class="list">${F.names.map((name, i) => `<article class="${F.goal(s)?.id === i ? "now" : ""}">${i < (F.route[s.index]?.id ?? 10) ? icon(Check) : String(i + 1).padStart(2, "0")} ${name}<b>${i < s.cleared ? "Earned" : "+" + canyonAwards[i]}</b></article>`).join("")}</div>
 ${s.best ? "<p>Best sunset rally · " + s.best.toFixed(1) + " s</p>" : ""}
 ${row(btn("back", "Back", "gold"), depot)}`,
  );
}
function help() {
  card(
    "help",
    `<small>Driving school</small><h2>Controls</h2>
<p>Hold Go or W to accelerate. Brake or S slows and then reverses. Use ← → or A and D to steer. Guide follows the road and slows down at each stop.</p>
<p>Tap the gold action or press E when stopped. To clear the rockfall, attach the winch and time your pulls in the green zone.</p>
<p>G toggles Guide. C switches the camera. R recovers at your last checkpoint. Esc pauses.</p>${btn("back", "Back", "gold")}`,
  );
}
function finish() {
  card(
    "complete",
    `<small>Amber Canyon · 10/10 missions</small><h2>Canyon ranger!</h2>
 <div class="strip">${icon(Trophy)} Best rally · ${s.best.toFixed(1)} s</div>
 <p>The relay is back online. Explore the canyon in daylight or at sunset.</p><p>Wallet · ${totals(locker).balance.toLocaleString("en-AU")} spools</p>
 ${btn("free", "Free drive", "gold")}${row(btn("log", "Mission log"), depot)}${btn("replay", "Replay missions")}<a href="pearl.html">08 · Pearl Trench →</a>${exit}`,
  );
}
function changes() {
  if (s.notice) {
    attempt++;
    say(s.notice, 3.2);
    s.notice = "";
  }
  if (s.dirty) save();
  if (s.prize) {
    const { id, first } = s.prize;
    s.prize = null;
    locker = ledger(syncLocker(), {}, {}, {}, {}, s);
    saved = storeLocker(locker) && saved;
    say(
      F.names[id] +
        (first ? " · +" + canyonAwards[id] + " spools" : " · Complete"),
    );
    if (F.done(s)) finish();
  }
}
function act(a) {
  switch (a) {
    case "drive":
      if (F.done(s)) {
        F.explore(s, true);
        guide = false;
      }
      resume();
      break;
    case "free":
      s.sunset = null;
      F.explore(s, !s.free || F.done(s));
      guide = !s.free;
      resume();
      break;
    case "resume":
      resume();
      break;
    case "back":
      if (!started) welcome();
      else if (F.done(s) && !s.free) finish();
      else resume();
      break;
    case "reset":
      F.recover(s);
      guide = !s.free;
      resume();
      break;
    case "pause":
      pause();
      break;
    case "guide":
      if (!s.free) guide = !guide;
      break;
    case "camera":
      camera = camera === "chase" ? "bonnet" : "chase";
      break;
    case "log":
      log();
      break;
    case "help":
      help();
      break;
    case "day":
      s.sunset = (s.sunset ?? Number(s.index >= 19)) ? 0 : 1;
      resume();
      break;
    case "action":
      if (mode === "play") {
        F.act(s, wear);
        changes();
        hud();
      }
      break;
    case "replay":
      card(
        "confirm",
        "<h2>Drive again?</h2><p>You keep your equipment, best time and rewards. Missions pay once.</p>" +
          row(btn("back", "Cancel"), btn("restart", "Restart", "gold")),
      );
      break;
    case "restart":
      s = F.fresh({ ...s, index: 0 });
      guide = true;
      save();
      resume();
      break;
  }
}
function chart(g) {
  const c = $("map").getContext("2d");
  c.setTransform(0.308, 0, 0, 0.308, 124, 124);
  c.fillStyle = "#78432d";
  c.fillRect(-410, -410, 820, 820);
  c.fillStyle = "#24a7ac";
  c.fillRect(-33, -410, 66, 820);
  c.fillStyle = "#bb6a3f";
  for (const [x, z, r] of F.mesas) {
    c.beginPath();
    c.arc(x, z, r, 0, Math.PI * 2);
    c.fill();
  }
  c.beginPath();
  for (const p of F.track) c.lineTo(p.x, p.z);
  c.closePath();
  c.strokeStyle = "#ffead2";
  c.lineWidth = 13;
  c.stroke();
  if (g) {
    c.fillStyle = "#ffaf12";
    c.beginPath();
    c.arc(g.x, g.z, 29, 0, Math.PI * 2);
    c.fill();
    c.lineWidth = 7;
    c.stroke();
  }
  const p = s.p;
  c.translate(p.x, p.z);
  c.rotate(p.h);
  c.beginPath();
  c.moveTo(0, -44);
  c.lineTo(-29, 33);
  c.lineTo(0, 18);
  c.lineTo(29, 33);
  c.closePath();
  c.fillStyle = "white";
  c.fill();
  c.strokeStyle = "#143443";
  c.lineWidth = 6;
  c.stroke();
}
function hud() {
  const p = s.p,
    g = F.goal(s),
    d = g ? Math.hypot(p.x - g.x, p.z - g.z) : 0,
    pulling = s.pull !== null;
  $("hud").dataset.step = s.index;
  $("hud").dataset.attempt = attempt;
  $("count").textContent = g
    ? "Mission " + (g.id + 1) + "/10 · " + F.names[g.id]
    : "Amber Canyon · Free drive";
  $("name").textContent = g?.title || items[wear.rig].name;
  const dir = g ? delta(Math.atan2(g.x - p.x, p.z - g.z) - p.h) : 0;
  const hint = p.blocked
    ? "Reverse or recover"
    : F.ready(s)
      ? "Ready"
      : g?.action && d < 10
        ? "Brake"
        : Math.abs(dir) < 0.38
          ? "Ahead"
          : dir < 0
            ? "Left"
            : "Right";
  $("details").textContent = g
    ? (F.racing(s) ? (F.limit - s.time).toFixed(1) + " s · " : "") +
      Math.round(d) +
      " m · " +
      hint
    : p.blocked
      ? hint
      : "Manual · Explore the trails";
  $("wind").textContent = F.towing(s)
    ? "Towing"
    : s.free
      ? "Free drive"
      : s.index >= 19
        ? "Sunset"
        : "Daylight";
  $("speedValue").textContent =
    (p.v < -0.05 ? "R " : "") + Math.round(3.6 * Math.abs(p.v));
  $("surface").textContent = p.road;
  $("grade").textContent = Math.round(100 * Math.tan(p.pitch)) + "%";
  $("guide").hidden = s.free;
  $("guide").textContent = guide ? "Guide on" : "Guide off";
  $("guide").setAttribute("aria-pressed", guide);
  $("use").hidden = !F.ready(s) || pulling;
  $("use").textContent = g?.action || "";
  $("notice").hidden = t >= until || !$("use").hidden;
  $("winch").hidden = !pulling;
  $("stick").hidden = $("throttle").hidden = pulling;
  if (pulling) {
    const band = F.winchTarget(wear),
      tension = F.tension(s);
    $("pulls").textContent =
      "Winch · Pull " + (s.hits + 1) + " of " + (wear.cable === "auto" ? 1 : 2);
    $("tension").dataset.value = tension;
    $("tension").querySelector("span").style.width = band * 200 + "%";
    $("tension").querySelector("i").style.left = tension * 100 + "%";
  }
  chart(g);
}
document.addEventListener("click", (e) => {
  const button = e.target.closest("[data-do]");
  if (button) act(button.dataset.do);
});
$("hud").addEventListener("pointerdown", (e) => {
  const b = e.target.closest("[data-hold]");
  if (!b) return;
  e.preventDefault();
  b.setPointerCapture(e.pointerId);
  pointers.set(e.pointerId, b.dataset.hold);
  b.classList.add("held");
});
for (const ev of ["pointerup", "pointercancel", "lostpointercapture"])
  document.addEventListener(ev, (e) => {
    if (pointers.has(e.pointerId)) {
      document
        .querySelector('[data-hold="' + pointers.get(e.pointerId) + '"]')
        .classList.remove("held");
      pointers.delete(e.pointerId);
    }
  });
window.addEventListener("keydown", (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
  if (e.code === "Escape") {
    if (mode === "play") pause();
    else if (mode !== "welcome" && mode !== "error") act("back");
    return;
  }
  if (mode !== "play") return;
  keys.add(e.code);
  if (e.code === "Space") e.preventDefault();
  const action = {
    KeyE: "action",
    Space: "action",
    KeyR: "reset",
    KeyG: "guide",
    KeyC: "camera",
  }[e.code];
  if (action) act(action);
});
window.addEventListener("keyup", (e) => keys.delete(e.code));
window.addEventListener("pagehide", () => {
  if (started) save();
});
window.addEventListener("pageshow", (e) => {
  if (e.persisted) location.reload();
});
window.addEventListener("blur", release);
document.addEventListener("visibilitychange", () => {
  if (document.hidden && mode === "play") pause();
});
window.addEventListener("resize", () => {
  if (mode === "welcome") view(s, t, 0, "welcome");
});
function frame(now) {
  if (mode === "play") {
    const dt = Math.max(0, Math.min(0.18, (now - last) / 1000)),
      held = new Set(pointers.values());
    const down = (a, ...codes) =>
      Number(held.has(a) || codes.some((c) => keys.has(c)));
    const input = {
      turn:
        down("right", "ArrowRight", "KeyD") - down("left", "ArrowLeft", "KeyA"),
      thrust:
        down("power", "ArrowUp", "KeyW") - down("brake", "ArrowDown", "KeyS"),
      guide,
    };
    for (let left = dt; left > 1e-6; left -= 1 / 60) {
      const step = Math.min(left, 1 / 60);
      t += step;
      F.step(s, input, wear, step);
    }
    view(s, t, dt, camera);
    hud();
    changes();
  }
  last = now;
  requestAnimationFrame(frame);
}
$("camera").innerHTML = icon(Camera);
$("pause").innerHTML = icon(Pause);
try {
  view = canyonView($("world"), wear, look);
  welcome();
  requestAnimationFrame(frame);
} catch (err) {
  console.error(err);
  card(
    "error",
    "<h2>3D unavailable</h2><p>Open the game in a browser with WebGL 2 enabled.</p>" +
      exit,
  );
}
