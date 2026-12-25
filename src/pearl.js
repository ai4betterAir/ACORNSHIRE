import {
  Camera,
  Pause,
  Waves,
  Warehouse,
  BookOpen,
  Trophy,
  Check,
} from "lucide";
import * as F from "./pearl-model.js";
import {
  read,
  pearlKey,
  items,
  pearlAwards,
  syncLocker,
  ledger,
  storeLocker,
  totals,
} from "./locker.js";
import { pearlView } from "./pearl-view.js";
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
  dock = `<a class="storelink" href="coral.html#dock">${icon(Warehouse)} Garage</a>`;
const dyes = [1, 5, 2, 3, 0],
  kit = read("spoolwing.campaign.1").kit || [0, 1, 0],
  look = [dyes[kit[0]] ?? 1, dyes[kit[1]] ?? 5, 1, 0, dyes[kit[2]] ?? 1];
let locker = syncLocker(),
  s = F.fresh(read(pearlKey)),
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
    localStorage.setItem(pearlKey, JSON.stringify({ index, cleared, best }));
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
    `<img src="art/logo.webp" alt="SPOOLWING"><small>Level 08 &nbsp; / &nbsp; The Beacon Run</small>
 <h1>Pearl Trench</h1>
 <p>Explore the reef, recover a lost power cell and bring the underwater lab back online.</p>
 <div class="strip">${icon(Waves)} ${items[wear.sub].name} <span>${s.cleared}/10 missions</span></div>
 ${btn("dive", icon(Waves) + (F.done(s) ? "Free dive" : s.index ? "Continue dive" : "Start dive"), "gold")}
 ${row(dock, btn("log", icon(BookOpen) + "Mission log"))}
 <footer>${exit}${btn("help", "Controls", "text")}${F.done(s) ? btn("replay", "Replay", "text") : btn("free", "Free dive", "text")}</footer>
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
  if (!s.p.v && !s.scan)
    say(
      guide
        ? "Hold Go or W to follow the route"
        : "Use the arrows to steer and dive",
      3.3,
    );
  view(s, t, 0, camera);
  hud();
}
function pause() {
  save();
  card(
    "pause",
    `<small>Pearl Trench · ${items[wear.sub].name}</small><h2>Dive paused</h2>
 <p>${saved ? "This browser saves each gate. Reloading a timed race returns you to its start." : "Saving unavailable. Progress lasts this session."}</p>
 ${btn("resume", "Resume", "gold")}${s.free ? btn("day", s.night ? "Daylight" : "Night dive") : ""}${row(btn("log", "Mission log"), dock)}
 ${row(btn("reset", "Recover"), btn("help", "Controls"))}
 ${F.done(s) ? btn("replay", "Replay missions") : btn("free", s.free ? "Return to missions" : "Free dive")}${exit}`,
  );
}
const photoKey = "spoolwing.reefshot.1";
let photo = "";
try {
  const stored = localStorage.getItem(photoKey);
  if (stored?.startsWith("data:image/jpeg;base64,")) photo = stored;
} catch {}
function takePhoto() {
  view(s, t, 0, "photo");
  const canvas = document.createElement("canvas"),
    source = $("world");
  canvas.width = Math.min(source.width, 900);
  canvas.height = Math.round((canvas.width * source.height) / source.width);
  canvas.getContext("2d").drawImage(source, 0, 0, canvas.width, canvas.height);
  photo = canvas.toDataURL("image/jpeg", 0.83);
  try {
    localStorage.setItem(photoKey, photo);
  } catch {
    say("Photo available this session");
  }
}
function log() {
  card(
    "log",
    `<small>Pearl Trench · ${totals(locker).balance.toLocaleString("en-AU")} spools</small><h2>Mission log</h2>
 <div class="list">${F.names.map((name, i) => `<article class="${F.goal(s)?.id === i ? "now" : ""}">${i < (F.route[s.index]?.id ?? 10) ? icon(Check) : String(i + 1).padStart(2, "0")} ${name}<b>${i < s.cleared ? "Earned" : "+" + pearlAwards[i]}</b></article>`).join("")}</div>
 ${photo ? '<small>Coral garden</small><img id="photo" alt="Your reef photograph">' : ""}
 ${s.best ? "<p>Best current sprint · " + s.best.toFixed(1) + " s</p>" : ""}
 ${row(btn("back", "Back", "gold"), dock)}`,
  );
  if (photo) $("photo").src = photo;
}
function help() {
  card(
    "help",
    `<small>Dive school</small><h2>Controls</h2>
<p>Hold Go or W to move. Brake or S slows and reverses. Use ← → or A and D to turn. Use ↑ and ↓ to rise and dive. Guide steers, controls depth and slows at each stop.</p>
<p>Tap the gold action or press E when stopped. During a scan, tap numbers in the order shown or press 1, 2 and 3.</p>
<p>G toggles Guide. C switches the camera. R recovers at your last checkpoint. Esc pauses.</p>${btn("back", "Back", "gold")}`,
  );
}
function finish() {
  card(
    "complete",
    `<small>Pearl Trench · 10/10 missions</small><h2>Reef guardian!</h2>
 <div class="strip">${icon(Trophy)} Best sprint · ${s.best.toFixed(1)} s</div>
 <p>The lab is back online. Explore the trench by day or night.</p><p>Wallet · ${totals(locker).balance.toLocaleString("en-AU")} spools</p>
 ${btn("free", "Free dive", "gold")}${row(btn("log", "Mission log"), dock)}${btn("replay", "Replay missions")}${exit}`,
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
    locker = ledger(syncLocker(), {}, {}, {}, {}, {}, s);
    saved = storeLocker(locker) && saved;
    say(
      F.names[id] +
        (first ? " · +" + pearlAwards[id] + " spools" : " · Complete"),
    );
    if (F.done(s)) finish();
  }
}
function act(a) {
  switch (a) {
    case "dive":
      if (F.done(s)) {
        F.explore(s, true);
        guide = false;
      }
      resume();
      break;
    case "free":
      s.night = null;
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
      camera = camera === "chase" ? "cockpit" : "chase";
      break;
    case "log":
      log();
      break;
    case "help":
      help();
      break;
    case "day":
      s.night = s.night ? 0 : 1;
      resume();
      break;
    case "action":
      if (mode === "play") {
        if (F.ready(s) && s.index === 3) takePhoto();
        F.act(s, wear);
        changes();
        hud();
      }
      break;
    case "replay":
      card(
        "confirm",
        "<h2>Dive again?</h2><p>You keep your equipment, best time and rewards. Missions pay once.</p>" +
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
  c.setTransform(0.513, 0, 0, 0.513, 124, 124);
  c.fillStyle = "#063355";
  c.fillRect(-410, -410, 820, 820);

  c.fillStyle = "#138a90";
  for (const [x, z, r] of F.cliffs) {
    c.beginPath();
    c.arc(x, z, r, 0, Math.PI * 2);
    c.fill();
  }
  c.beginPath();
  for (const p of F.route) c.lineTo(p.x, p.z);
  c.closePath();
  c.strokeStyle = "#ffead2";
  c.lineWidth = 4;
  c.stroke();
  if (g) {
    c.fillStyle = "#ffaf12";
    c.beginPath();
    c.arc(g.x, g.z, 16, 0, Math.PI * 2);
    c.fill();
    c.lineWidth = 4;
    c.stroke();
  }
  const p = s.p;
  c.translate(p.x, p.z);
  c.rotate(p.h);
  c.beginPath();
  c.moveTo(0, -23);
  c.lineTo(-15, 17);
  c.lineTo(0, 9);
  c.lineTo(15, 17);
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
    d = g ? F.distance(p, g) : 0,
    scanning = !!s.scan;
  $("hud").dataset.step = s.index;
  $("hud").dataset.attempt = attempt;
  $("count").textContent = g
    ? "Mission " + (g.id + 1) + "/10 · " + F.names[g.id]
    : "Pearl Trench · Free dive";
  $("name").textContent = g?.title || items[wear.sub].name;
  const dir = g ? delta(Math.atan2(g.x - p.x, p.z - g.z) - p.h) : 0;
  const hint = p.blocked
    ? "Reverse or recover"
    : F.ready(s)
      ? "Ready"
      : g?.action && d < 7
        ? "Brake"
        : g && Math.abs(g.y - p.y) > 4
          ? g.y > p.y
            ? "Rise"
            : "Dive"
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
      : "Manual · Explore the reef";
  $("wind").textContent = F.sample(s)
    ? "Cell + vial"
    : F.cargo(s)
      ? "Cell aboard"
      : s.free
        ? "Free dive"
        : p.y < -46
          ? "Deep reef"
          : "Shallows";
  $("depth").textContent = Math.round(-p.y) + " m";
  $("clearance").textContent = Math.round(p.y - F.floor(p.x, p.z)) + " m";
  $("speedValue").textContent =
    (p.v < -0.05 ? "R " : "") + Math.round(3.6 * Math.abs(p.v));
  $("guide").hidden = s.free;
  $("guide").textContent = guide ? "Guide on" : "Guide off";
  $("guide").setAttribute("aria-pressed", guide);
  $("use").hidden = !F.ready(s) || scanning;
  $("use").textContent = g?.action || "";
  $("notice").hidden = scanning || t >= until || !$("use").hidden;
  $("sonar").hidden = !scanning;
  $("dial").hidden = scanning;
  $("stick").hidden = $("throttle").hidden = scanning;
  if (scanning) {
    const { at, tones, error } = s.scan;
    $("status").textContent = error
      ? "Try again from the first number"
      : "Tap the numbers in order";
    const key = at + ":" + tones.join("");
    if ($("code").dataset.key !== key) {
      $("code").dataset.key = key;
      $("code").innerHTML = tones
        .map(
          (tone, i) =>
            '<b class="' +
            (i < at ? "past" : i === at ? "next" : "") +
            '">' +
            tone +
            "</b>",
        )
        .join("");
    }
  }
  chart(g);
}
function tone(n) {
  if (mode !== "play" || !s.scan) return;
  F.echo(s, n);
  changes();
  hud();
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-tone]");
  if (b) tone(+b.dataset.tone);
});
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
  if (s.scan && ["1", "2", "3"].includes(e.key)) {
    tone(+e.key);
    return;
  }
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
      thrust: down("power", "KeyW") - down("brake", "KeyS"),
      lift: down("up", "ArrowUp") - down("down", "ArrowDown"),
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
  view = pearlView($("world"), wear, look);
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
