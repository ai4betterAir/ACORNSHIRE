import {
  Camera,
  Pause,
  Plane,
  Warehouse,
  BookOpen,
  Trophy,
  Check,
} from "lucide";
import * as F from "./sky-model.js";
import {
  read,
  skyKey,
  items,
  flightAwards,
  syncLocker,
  ledger,
  storeLocker,
  totals,
} from "./locker.js";
import { skyView } from "./sky-view.js";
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
  hangar = `<a class="storelink" href="coral.html#hangar">${icon(Warehouse)} Hangar</a>`;
const dyes = [1, 5, 2, 3, 0],
  kit = read("spoolwing.campaign.1").kit || [0, 1, 0],
  look = [dyes[kit[0]] ?? 1, dyes[kit[1]] ?? 5, 1, 0, dyes[kit[2]] ?? 1];
const shotKey = "spoolwing.survey.1";
let locker = syncLocker(),
  s = F.fresh(read(skyKey)),
  saved = storeLocker(locker),
  view,
  mode = "welcome",
  started = false,
  guide = true,
  camera = "chase",
  last = 0,
  t = 0,
  until = 0,
  photo = "",
  attempt = 0;
const pointers = new Map(),
  keys = new Set();
try {
  const image = localStorage.getItem(shotKey);
  if (image?.startsWith("data:image/jpeg;base64,")) photo = image;
} catch {}
const wear = locker.wear;
function save() {
  const { index, cleared, best, landingRate } = s;
  try {
    localStorage.setItem(
      skyKey,
      JSON.stringify({ index, cleared, best, landingRate }),
    );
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
    `<img src="art/logo.webp" alt="SPOOLWING"><small>Level 06 &nbsp; / &nbsp; The Beacon Run</small>
 <h1>Skyreach Peaks</h1>
 <p>Fly the alpine mail route, photograph the observatory and bring your aircraft home.</p>
 <div class="strip">${icon(Plane)} ${items[wear.aircraft].name} <span>${s.cleared}/10 missions</span></div>
 ${btn("fly", icon(Plane) + (F.done(s) ? "Free flight" : s.index ? "Continue flight" : "Start flight"), "gold")}
 ${row(hangar, btn("log", icon(BookOpen) + "Flight log"))}
 <footer>${exit}${btn("help", "Controls", "text")}${F.done(s) ? btn("replay", "Replay", "text") : btn("free", "Free flight", "text")}</footer>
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
  if (s.p.ground)
    say(
      guide ? "Hold Power or W to take off" : "Hold Power, then pitch up",
      3.3,
    );
  hud(view(s, t, 0, camera));
}
function pause() {
  save();
  card(
    "pause",
    `<small>Skyreach Peaks · ${items[wear.aircraft].name}</small><h2>Flight paused</h2>
 <p>${saved ? "This browser saves each gate. Reloading a timed race returns you to its start." : "Saving unavailable. Progress lasts this session."}</p>
 ${btn("resume", "Resume", "gold")}${row(btn("log", "Flight log"), hangar)}
 ${row(btn("reset", "Recover"), btn("help", "Controls"))}
 ${F.done(s) ? btn("replay", "Replay missions") : btn("free", s.free ? "Return to missions" : "Free flight")}${exit}`,
  );
}
function log() {
  card(
    "log",
    `<small>Skyreach Peaks · ${totals(locker).balance.toLocaleString("en-AU")} spools</small><h2>Flight log</h2>
 <div class="list">${F.missions.map((name, i) => `<article class="${F.goal(s)?.id === i ? "now" : ""}">${i < (F.route[s.index]?.id ?? 10) ? icon(Check) : String(i + 1).padStart(2, "0")} ${name}<b>${i < s.cleared ? "Earned" : "+" + flightAwards[i]}</b></article>`).join("")}</div>
 ${s.best ? "<p>Best glacier dash · " + s.best.toFixed(1) + " s</p>" : ""}
 ${photo ? '<small>Observatory survey</small><img id="photo" alt="Your aerial photograph">' : ""}
 ${row(btn("back", "Back", "gold"), hangar)}`,
  );
  if (photo) $("photo").src = photo;
}
function help() {
  card(
    "help",
    `<small>Flying school</small><h2>Controls</h2>
 <p>Hold Power or W to take off. Guide will steer, climb and land. You can release Power to cruise. Follow the gold hoops and tap the gold button or press E when it appears.</p>
 <p>Switch Guide off with G for manual flight. Use ← → to bank, ↑ to climb and ↓ to descend. Hold Brake or S to slow down. Ease the nose down and apply power if the wing stalls.</p>
 <p>On approach, lower flaps when prompted. Keep the wings level, slow below 112 km/h and descend gently. Brake after touchdown.</p>
 <p>Use C for the nose view, R to recover and Esc to pause.</p>${btn("back", "Back", "gold")}`,
  );
}
function finish() {
  card(
    "complete",
    `<small>Skyreach Peaks · 10/10 missions</small><h2>Alpine ace!</h2>
 <div class="strip">${icon(Trophy)} Best race · ${s.best.toFixed(1)} s</div>
 <p>Touchdown · ${s.landingRate.toFixed(1)} m/s<br>Wallet · ${totals(locker).balance.toLocaleString("en-AU")} spools</p>
 ${btn("free", "Free flight", "gold")}${row(btn("log", "Flight log"), hangar)}${btn("replay", "Replay missions")}<a href="canyon.html">07 · Amber Canyon →</a>${exit}`,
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
    locker = ledger(locker, {}, {}, {}, s);
    saved = storeLocker(locker) && saved;
    say(
      F.missions[id] +
        (first ? " · +" + flightAwards[id] + " spools" : " · Complete"),
    );
    if (F.done(s)) finish();
  }
}
function capture() {
  view(s, t, 0, "photo");
  const pic = document.createElement("canvas"),
    world = $("world");
  pic.width = Math.min(640, world.width);
  pic.height = Math.round((world.height * pic.width) / world.width);
  pic.getContext("2d").drawImage(world, 0, 0, pic.width, pic.height);
  photo = pic.toDataURL("image/jpeg", 0.8);
  try {
    localStorage.setItem(shotKey, photo);
  } catch {
    saved = false;
  }
}
function act(a) {
  switch (a) {
    case "fly":
      if (F.done(s)) {
        F.freeFlight(s, true);
        guide = false;
      }
      resume();
      break;
    case "free":
      F.freeFlight(s, !s.free || F.done(s));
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
      camera = camera === "chase" ? "nose" : "chase";
      break;
    case "log":
      log();
      break;
    case "help":
      help();
      break;
    case "action":
      if (mode === "play" && F.canAct(s)) {
        if (F.goal(s).id === 2) capture();
        F.interact(s);
        changes();
      }
      break;
    case "replay":
      card(
        "confirm",
        "<h2>Fly again?</h2><p>You keep your equipment, best time and rewards. Missions pay once.</p>" +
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
  c.setTransform(0.15, 0, 0, 0.15, 124, 124);
  c.fillStyle = "#0e485d";
  c.fillRect(-850, -850, 1700, 1700);
  for (const [x, z, h, r] of F.peaks) {
    for (let j = 1; j < 4; j++) {
      c.fillStyle = ["", "#216762", "#388b74", "#b1dbcf"][j];
      c.beginPath();
      c.arc(x, z, r * (1 - j * 0.23), 0, Math.PI * 2);
      c.fill();
    }
  }
  c.fillStyle = "white";
  c.fillRect(-23, 144, 46, 258);
  if (g) {
    c.lineWidth = 14;
    c.strokeStyle = "#ffe999";
    c.beginPath();
    c.moveTo(s.p.x, s.p.z);
    for (let i = s.index; i < F.route.length; i++)
      c.lineTo(F.route[i].x, F.route[i].z);
    c.stroke();
    c.beginPath();
    c.arc(g.x, g.z, 53, 0, Math.PI * 2);
    c.fillStyle = "#ffa509";
    c.fill();
    c.stroke();
  }
  c.translate(s.p.x, s.p.z);
  c.rotate(s.p.h);
  c.beginPath();
  c.moveTo(0, -85);
  c.lineTo(-57, 65);
  c.lineTo(0, 36);
  c.lineTo(57, 65);
  c.closePath();
  c.fillStyle = "white";
  c.fill();
  c.lineWidth = 12;
  c.strokeStyle = "#0b2632";
  c.stroke();
}
function hud(pos) {
  const p = s.p,
    g = F.goal(s),
    d = g ? F.range(p, g) : 0;
  $("hud").dataset.step = s.index;
  $("hud").dataset.attempt = attempt;
  $("count").textContent = g
    ? "Mission " + (g.id + 1) + "/10 · " + F.missions[g.id]
    : "Skyreach Peaks · Free flight";
  $("name").textContent = g?.title || items[wear.aircraft].name;
  const height = g ? Math.round(g.y - p.y) : 0;
  $("details").textContent = g
    ? (F.racing(s) ? (F.limit - s.time).toFixed(1) + " s · " : "") +
      Math.round(d) +
      " m · " +
      (Math.abs(height) < 6
        ? "On altitude"
        : (height > 0 ? "Climb " : "Descend ") + Math.abs(height) + " m")
    : "Manual · Fly anywhere";
  $("wind").textContent =
    "Wind " + Math.abs(p.wind).toFixed(1) + " m/s " + (p.wind > 0 ? "→" : "←");
  $("speedValue").textContent = Math.round(3.6 * p.v);
  $("alt").textContent = Math.round(p.y);
  $("climb").textContent = (p.vs > 0 ? "+" : "") + p.vs.toFixed(1);
  $("guide").textContent = s.free ? "Manual" : guide ? "Guide on" : "Guide off";
  $("guide").hidden = s.free;
  $("guide").setAttribute("aria-pressed", guide);
  $("use").hidden = !F.canAct(s);
  $("use").textContent = g?.action || "";
  $("notice").hidden = t >= until || !$("use").hidden;
  $("flash").style.opacity = s.flash * 1.92;
  const warning = p.stall
    ? "STALL · Lower nose and add power"
    : p.thermal > 1
      ? "Thermal · +" + p.thermal.toFixed(1) + " m/s"
      : p.ground && s.index === F.final && !s.free
        ? "Brake to stop"
        : !p.ground &&
            p.y - F.terrain(p.x, p.z) < 17 &&
            !F.landing(s) &&
            s.index !== 0
          ? "Pull up"
          : "";
  $("alert").hidden = !warning;
  $("alert").textContent = warning;
  const arrow = $("bearing");
  arrow.hidden =
    !pos ||
    s.index === F.final ||
    (pos.z < 1 && Math.abs(pos.x) < 0.87 && Math.abs(pos.y) < 0.8);
  if (!arrow.hidden) {
    const angle = delta(Math.atan2(g.x - p.x, p.z - g.z) - p.h);
    const x = pos.z >= 1 ? Math.sign(angle) : pos.x,
      y = pos.z >= 1 ? 0 : -pos.y;
    const k = Math.max(Math.abs(x), Math.abs(y), 0.01);
    arrow.style.left = 50 + (39 * x) / k + "%";
    arrow.style.top = 49 + (21 * y) / k + "%";
    arrow.style.transform =
      "translate(-50%,-50%) rotate(" + Math.atan2(y, x) + "rad)";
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
      pitch: down("up", "ArrowUp") - down("down", "ArrowDown"),
      power: down("power", "KeyW"),
      brake: down("brake", "KeyS"),
      guide,
    };
    for (let left = dt; left > 1e-6; left -= 1 / 60) {
      // Give touch players time to reach the action without interrupting a turn.
      const step = Math.min(left, 1 / 60) * (guide && F.canAct(s) ? 0.56 : 1);
      t += step;
      F.step(s, input, wear, step);
    }
    const pos = view(s, t, dt, camera);
    hud(pos);
    changes();
  }
  last = now;
  requestAnimationFrame(frame);
}
$("camera").innerHTML = icon(Camera);
$("pause").innerHTML = icon(Pause);
try {
  view = skyView($("world"), wear, look);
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
