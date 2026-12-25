import {
  Truck,
  Circle,
  Gauge,
  Cable,
  Plane,
  Settings,
  Feather,
  Wind,
  Sailboat,
  Fish,
  ShipWheel,
  Warehouse,
  Backpack,
  Trophy,
  ChevronLeft,
  Pause,
  Shell,
  Check,
  RotateCw,
  Anchor,
  Shirt,
  Car,
  Waves,
  MapPin,
  ArrowRight,
  LockKeyhole,
} from "lucide";
import * as C from "./coral-model.js";
import {
  diveSlots,
  offroadSlots,
  airSlots,
  catalog,
  items,
  syncLocker,
  ledger,
  read,
  portKey,
  storeLocker,
  equip,
  totals,
  awards,
} from "./locker.js";
import { dist } from "./valley-model.js";
import { harbourView } from "./coral-view.js";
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
const button = (a, label, cls = "", disabled = false) =>
  `<button data-do="${a}" class="${cls}" ${disabled ? "disabled" : ""}>${label}</button>`;
const dock = location.hash === "#dock";
const depot = location.hash === "#depot";
const hangar = location.hash === "#hangar";
const levels = '<a href="campaign.html">All levels</a>';
const row = (...buttons) => '<div class="row">' + buttons.join("") + "</div>";
const gold = (n) => n.toLocaleString("en-AU");
const keys = new Set(),
  pointer = new Map();
const kit = read("spoolwing.campaign.1").kit || [0, 1, 0],
  dyes = [1, 5, 2, 3, 0];
const look = [dyes[kit[0]] ?? 1, dyes[kit[1]] ?? 5, 1, 0, dyes[kit[2]] ?? 1];
let s = C.fresh(read(portKey)),
  l = syncLocker(),
  saved = storeLocker(l),
  mode = "welcome",
  last = 0,
  t = 0,
  until = 0,
  period = 0,
  guide = true,
  holding = false,
  view,
  started = false;
let tab = "garage",
  slot = dock ? "sub" : depot ? "rig" : hangar ? "aircraft" : "boat",
  chosen = l.wear[slot],
  angle = 0.78;
function save() {
  s.dirty = false;
  try {
    const { index, cleared, p, fish, site, best } = s;
    localStorage.setItem(
      portKey,
      JSON.stringify({ index, cleared, p, fish, site, best }),
    );
  } catch {
    saved = false;
  }
}
function sync() {
  save();
  l = ledger(syncLocker(), {}, {}, s);
  saved = storeLocker(l) && saved;
}
function message(str) {
  $("notice").textContent = str;
  until = t + 2.7;
}
function release() {
  if (holding) C.releaseLine(s, l.wear);
  holding = false;
  keys.clear();
  pointer.clear();
}
function setMode(m) {
  release();
  mode = m;
  $("screen").className = m;
  $("hud").hidden = m !== "play";
  $("screen").hidden = m === "play";
  $("sea").append($("world"));
  $("screen").scrollTop = 0;
}
function card(m, html) {
  setMode(m);
  $("screen").innerHTML = '<section class="panel">' + html + "</section>";
}
function welcome() {
  const stage = C.done(s)
    ? "Free fishing"
    : s.index
      ? "Continue voyage"
      : "Set sail";
  card(
    "welcome",
    `<img alt="SPOOLWING" src="art/logo.webp"><small>Level 05 &nbsp; / &nbsp; The Beacon Run</small>
 <h1>Coral Harbour</h1><p>Chart the reef, fish the deep channel and race home with the tide.</p>
 <div class="strip">${icon(Anchor)} ${s.cleared}/10 missions <span>${icon(Fish)} ${l.species}/6 species</span></div>
 ${button("resume", icon(Sailboat) + stage, "gold")}${row(button("garage", icon(Warehouse) + "Garage"), button("journal", "Missions"))}
 ${levels}${saved ? "" : "<p>Saving unavailable in this browser</p>"}`,
  );
  view.draw(s, l.wear, t, 0, true);
}
function resume() {
  started = true;
  setMode("play");
  last = performance.now();
  view.draw(s, l.wear, t, 0);
  hud();
}
function pause() {
  save();
  card(
    "pause",
    `<small>05 &nbsp; / &nbsp; Coral Harbour</small><h2>Paused</h2>
 <p>Hold Go or ↑ to accelerate. Steer with ← → or A and D. Brake or ↓ reverses. Guide steers towards your next marker. Press E to interact and hold Space to cast or reel.</p>
 <p class="sub">${saved ? "Saved in this browser. Reloading resets an active cast or race." : "Storage unavailable. Keep this page open."}</p>
 ${button("resume", "Resume", "gold")}${row(button("journal", "Missions"), button("garage", "Garage"))}
 ${row(button("recover", "Recover boat"), C.done(s) ? button("replay", "Replay voyage") : levels)}${C.done(s) ? levels : ""}`,
  );
}
function completed() {
  card(
    "complete",
    `<small>Level 05 &nbsp; / &nbsp; 10 missions complete</small><h2>Safe harbour!</h2>
 <p>All six fishing spots are open. Choose a species in your inventory to set a course.</p>
 <div class="strip">${icon(Trophy)} Best sprint · ${s.best.toFixed(1)} s</div>
 ${button("inventory", "Choose a fishing spot", "gold")}${row(button("resume", "Free sail"), button("rewards", "Rewards"))}<a href="sky.html">06 · Skyreach Peaks →</a>${levels}`,
  );
}
function journal() {
  card(
    "journal",
    `<small>Coral Harbour</small><h2>Captain’s log</h2>
 <div class="list">${C.names.map((name, i) => `<article class="${i === C.objective(s).mission ? "now" : ""}">${i < C.objective(s).mission ? icon(Check) : String(i + 1).padStart(2, "0")} ${name}<b>${i < l.port ? "Earned" : "+" + awards[i]}</b></article>`).join("")}</div>
 <p>${C.objective(s).label} · ${Math.round(dist(s.p, C.objective(s)))} m</p>${row(button("resume", "Set sail", "gold"), button("inventory", "Inventory"))}`,
  );
}
const labels = {
  sub: "Subs",
  jet: "Drives",
  tank: "Ballast",
  sonar: "Sonar",
  rig: "Trucks",
  tread: "Treads",
  shocks: "Springs",
  cable: "Winches",
  aircraft: "Aircraft",
  engine: "Props",
  foil: "Wings",
  trail: "Trails",
  boat: "Boats",
  fit: "Handling",
  rod: "Rods",
  reel: "Reels",
  coat: "Jackets",
  pack: "Packs",
  paint: "Paint",
  tyres: "Tyres",
};
const icons = {
  sub: Waves,
  jet: Settings,
  tank: Gauge,
  sonar: Circle,
  rig: Truck,
  tread: Circle,
  shocks: Gauge,
  cable: Cable,
  aircraft: Plane,
  engine: Settings,
  foil: Feather,
  trail: Wind,
  boat: Sailboat,
  fit: ShipWheel,
  rod: Fish,
  reel: Waves,
  coat: Shirt,
  pack: Backpack,
  paint: Car,
  tyres: Car,
};
function preview() {
  if (mode !== "store" || tab !== "garage") return;
  $("stage").prepend($("world"));
  view.preview({ ...l.wear, [slot]: chosen }, slot, angle);
}
function garage() {
  const i = items[chosen],
    equipped = l.wear[slot] === chosen,
    owned = l.owned.includes(chosen),
    short = i.cost - totals(l).balance;
  return `<div class="shop">
 <div class="show">
 <div id="stage">${button("rotate", icon(RotateCw) + " Turn", "rotate")}</div>
 <div class="caption"><small>${diveSlots.includes(i.slot) ? "Pearl Trench" : offroadSlots.includes(i.slot) ? "Amber Canyon" : airSlots.includes(i.slot) ? "Skyreach Peaks" : i.slot === "tyres" ? "Emerald Valley" : i.slot === "paint" ? "Valley & harbour" : i.slot === "coat" || i.slot === "pack" ? "All adventures" : "Coral Harbour"}</small>
 <h2>${i.name}</h2><p>${i.description}</p>
 ${button("equip", equipped ? icon(Check) + "Equipped" : owned ? "Equip" : short > 0 ? "Need " + gold(short) + " more spools" : "Buy & equip · " + i.cost + " spools", "gold", equipped || (!owned && short > 0))}</div>
 </div>
 <div class="choose"><div class="slots">${Object.entries(labels)
   .map(([k, label]) => button("slot-" + k, label, k === slot ? "active" : ""))
   .join("")}</div>
 <div class="list">${catalog
   .filter((j) => j.slot === slot)
   .map((j) =>
     button(
       "pick-" + j.id,
       icon(icons[slot]) +
         j.name +
         "<b>" +
         (j.id === l.wear[slot]
           ? "Equipped"
           : l.owned.includes(j.id)
             ? "Owned"
             : gold(j.cost)) +
         "</b>",
       chosen === j.id ? "now" : "",
     ),
   )
   .join("")}</div></div></div>`;
}
function inventory() {
  return `<div class="inventory"><div><h2>Equipment</h2><p>${l.owned.length} of ${catalog.length} items owned · Tap to inspect</p><div class="list">
 ${catalog
   .filter((i) => l.owned.includes(i.id))
   .sort(
     (a, b) =>
       Number(l.wear[b.slot] === b.id) - Number(l.wear[a.slot] === a.id),
   )
   .map((i) =>
     button(
       "inspect-" + i.id,
       icon(icons[i.slot]) +
         i.name +
         "<b>" +
         (l.wear[i.slot] === i.id ? "Equipped" : "Owned") +
         "</b>",
     ),
   )
   .join("")}</div></div>
 <div><h2>Catch log</h2><p>${C.done(s) ? "Choose a species to navigate to its fishing spot." : "Finish the voyage to choose any fishing spot."}</p>
 <div class="list">${C.species.map(([name], i) => button("site-" + i, icon(Fish) + name + "<b>" + (s.fish[i].count ? s.fish[i].count + " × · " + s.fish[i].best + " cm" : "Uncaught") + "</b>", "", !C.done(s))).join("")}</div>
 <h3>Cargo</h3><p>${s.index === 8 ? "Lighthouse parcel on deck" : s.index > 8 ? "Lighthouse parcel delivered" : "No parcels aboard"}${s.index >= 6 ? " · Reef net secured" : ""}</p></div></div>`;
}
function rewards(v) {
  const sources = [
    ["Campaign stars", l.stars, 9, v.campaign],
    ["Emerald Valley", l.valley, 10, v.valley],
    ["Coral Harbour", l.port, 10, v.harbour],
    ["Fish species", l.species, 6, v.research],
    ["Skyreach Peaks", l.sky, 10, v.flight],
    ["Amber Canyon", l.canyon, 10, v.canyon],
    ["Pearl Trench", l.pearl, 10, v.pearl],
  ];
  const badges = [
    ["Star collector", l.stars === 9],
    ["Beacon keeper", l.valley === 10],
    ["Harbour master", l.port === 10],
    ["Reef naturalist", l.species === 6],
    ["Alpine ace", l.sky === 10],
    ["Canyon ranger", l.canyon === 10],
    ["Reef guardian", l.pearl === 10],
  ];
  return `<div class="inventory"><div><small>Current rank · ${gold(v.xp)} XP</small><h2>${v.rank}</h2>
 <p>Each new star earns 100 spools. Complete missions and discover species for more. Rewards count once.</p><div class="list">
 ${sources.map(([n, a, b, val]) => `<article>${n} · ${a}/${b}<b>+${gold(val)}</b></article>`).join("")}
 <article>Garage purchases<b>−${gold(v.spent)}</b></article><article class="now">Available spools<b>${gold(v.balance)}</b></article></div></div>
 <div><h2>Badges</h2><p>Finish each collection to earn its badge.</p><div class="list">
 ${badges.map(([name, got], i) => `<article class="${got ? "now" : ""}">${icon(got ? Trophy : LockKeyhole)}${name}<b>${sources[i][1]}/${sources[i][2]}</b></article>`).join("")}</div>
 <p>Best tide sprint · ${s.best ? s.best.toFixed(1) + " s" : "No time yet"}</p>${dock ? button("back", "Return to dive", "gold") : depot ? button("back", "Return to canyon", "gold") : hangar ? button("back", "Return to flight", "gold") : button("journal", "See missions", "gold")}</div></div>`;
}
function store(which) {
  setMode("store");
  tab = which;
  const v = totals(l);
  $("screen").innerHTML = `<section class="panel warehouse">
 <header>${button("back", icon(ChevronLeft) + (dock ? "Dive" : depot ? "Canyon" : hangar ? "Flight" : started ? "Resume" : "Harbour"))}<strong>${icon(Shell)} ${gold(v.balance)} spools</strong>${levels}</header>
 <nav>${[
   ["garage", Warehouse, "Garage"],
   ["inventory", Backpack, "Inventory"],
   ["rewards", Trophy, "Rewards"],
 ]
   .map(([id, sym, name]) =>
     button(id, icon(sym) + name, id === tab ? "active" : ""),
   )
   .join("")}</nav>
 ${saved ? "" : "<p>Storage unavailable · Purchases last this session</p>"}
 ${tab === "garage" ? garage() : tab === "inventory" ? inventory() : rewards(v)}</section>`;
  preview();
}
function action(a) {
  switch (a) {
    case "back":
      if (dock) location.assign("pearl.html");
      else if (depot) location.assign("canyon.html");
      else if (hangar) location.assign("sky.html");
      else started ? resume() : welcome();
      break;
    case "pause":
      pause();
      break;
    case "resume":
      resume();
      break;
    case "journal":
      journal();
      break;
    case "garage":
    case "inventory":
    case "rewards":
      store(a);
      break;
    case "rotate":
      angle += Math.PI / 3;
      preview();
      break;
    case "equip":
      if (saved) l = syncLocker();
      if (equip(l, chosen)) {
        saved = storeLocker(l) && saved;
        store("garage");
      }
      break;
    case "replay":
      card(
        "replay",
        "<h2>Replay voyage?</h2><p>Your equipment, catches, rewards and best time stay saved. Missions only pay once.</p>" +
          row(button("resume", "Cancel"), button("restart", "Restart", "gold")),
      );
      break;
    case "restart":
      s = C.fresh({ ...s, index: 0, p: C.start });
      save();
      resume();
      break;
    case "recover":
      C.recover(s);
      save();
      resume();
      message("Back in clear water");
      break;
    case "guide":
      guide = !guide;
      hud();
      break;
    case "use":
      if (C.use(s)) {
        changes();
        hud();
      }
      break;
    case "cancel":
      s.cast = null;
      release();
      hud();
      break;
    default: {
      const [type, id] = a.split("-");
      if (type === "site" && C.done(s)) {
        s.cast = null;
        s.site = Number(id);
        s.course = null;
        save();
        guide = true;
        resume();
      } else if (type === "pick" || type === "inspect" || type === "slot") {
        slot = type === "slot" ? id : items[id].slot;
        chosen = type === "slot" ? l.wear[slot] : id;
        angle = 0.78;
        store("garage");
      }
    }
  }
}
function changes() {
  if (s.timeout) {
    s.timeout = false;
    message("Time up · Start the sprint again");
  }
  if (s.dirty) {
    if (s.course?.[s.course.length - 1] !== C.objective(s)) s.course = null;
    const before = totals(l).balance;
    sync();
    if (s.prize) {
      const m = s.prize.id;
      s.prize = null;
      const reward = totals(l).balance - before;
      message(
        C.names[m] + (reward > 0 ? " · +" + reward + " spools" : " · Complete"),
      );
      if (C.done(s)) completed();
    }
  }
}
function chart(g) {
  const ctx = $("map").getContext("2d");
  ctx.setTransform(0.72, 0, 0, 0.72, 120, 120);
  ctx.fillStyle = "#07647c";
  ctx.fillRect(-168, -168, 336, 336);
  const dot = (x, z, r, c) => {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(x, z, r, 0, Math.PI * 2);
    ctx.fill();
  };
  for (const [x, z, r] of C.islands) {
    dot(x, z, r + 2, "#f5dea0");
    dot(x, z, r, "#72b854");
  }
  ctx.fillStyle = "#dfb87d";
  ctx.fillRect(-55, 105, 108, 6);
  ctx.fillRect(107, 0, 22, 6);
  ctx.beginPath();
  ctx.setLineDash([5, 5]);
  ctx.strokeStyle = "white";
  ctx.lineWidth = 3;
  ctx.moveTo(s.p.x, s.p.z);
  for (const point of s.course || [g]) ctx.lineTo(point.x, point.z);
  ctx.stroke();
  dot(g.x, g.z, 11, "#fff");
  dot(g.x, g.z, 8, "#ff9c06");
  ctx.translate(s.p.x, s.p.z);
  ctx.rotate(s.p.h);
  ctx.beginPath();
  ctx.moveTo(0, -16);
  ctx.lineTo(-11, 12);
  ctx.lineTo(0, 7);
  ctx.lineTo(11, 12);
  ctx.closePath();
  ctx.fillStyle = "white";
  ctx.fill();
  ctx.setLineDash([]);
  ctx.strokeStyle = "#083347";
  ctx.stroke();
}
function fishing(c) {
  const phase = c.phase,
    wide = l.wear.rod === "surf",
    power = Math.round(c.power * 100),
    tension = Math.round(c.tension * 100);
  const copy = {
    aim: ["Hold to cast", "Hold the button, then release in the green zone."],
    charge: [
      "Release · " + power + "%",
      "Aim for green to attract a fish faster.",
    ],
    flight: ["Casting…", "Watch the float."],
    wait: [
      "Wait…",
      c.good
        ? "Great cast! Wait for the bite."
        : "Wait for a tug before hooking.",
    ],
    bite: ["Hook now!", "The float dipped! Tap now."],
    fight: [
      tension > 70 ? "Let go!" : holding ? "Reeling…" : "Hold to reel",
      Math.round(c.progress * 100) +
        "% in · " +
        (tension > 70
          ? "Ease the line"
          : tension < 23
            ? "Reel now"
            : "Keep tension in green"),
    ],
    lost: ["Try again", c.reason],
    landed: [
      "Release fish",
      c.size +
        " cm · " +
        (c.first
          ? "New species! +80 spools"
          : "Best " + s.fish[c.kind].best + " cm"),
    ],
  };
  $("rod").dataset.phase = phase;
  $("rod").textContent = copy[phase][0];
  $("fishHead").textContent =
    C.species[c.kind][0] +
    (phase === "fight" ? " · Tension " + tension + "%" : "");
  $("explain").textContent = copy[phase][1];
  $("cut").hidden = phase === "landed";
  $("meter").hidden = !["aim", "charge", "fight"].includes(phase);
  const fight = phase === "fight";
  $("meter").dataset.value = fight ? c.tension : c.power;
  $("zone").style.left = (fight ? 20 : wide ? 26 : 40) + "%";
  $("zone").style.width = (fight ? 50 : wide ? 70 : 44) + "%";
  $("needle").style.left = (fight ? tension : power) + "%";
  $("fill").style.width = (fight ? c.progress * 100 : 0) + "%";
}
function hud() {
  const g = C.objective(s),
    d = dist(s.p, g),
    at = C.ready(s),
    aim = s.course?.[0] || g,
    angle = Math.atan2(aim.x - s.p.x, s.p.z - aim.z) - s.p.h;
  $("hud").dataset.step = s.index;
  $("count").textContent = C.done(s)
    ? "Free fishing · " + l.species + "/6 species"
    : "Mission " + (g.mission + 1) + "/10 · " + C.names[g.mission];
  $("name").textContent = g.label;
  $("details").textContent =
    (C.racing(s) ? (60 - s.time).toFixed(1) + " s · " : "") +
    Math.round(d) +
    " m · " +
    (s.p.blocked
      ? "Reverse or recover"
      : g.action && d <= 10 && !at
        ? "Slow down"
        : at && g.action
          ? "In range"
          : Math.cos(angle) > 0.95
            ? "Ahead"
            : Math.sin(angle) > 0
              ? "Turn right"
              : "Turn left");
  $("speed").textContent =
    (s.p.v < 0 ? "R · " : "") + Math.round(Math.abs(s.p.v) * 3.6) + " km/h";
  $("guide").setAttribute("aria-pressed", guide);
  $("guide").textContent = guide ? "Guide on" : "Guide off";
  $("sailing").hidden = !!s.cast;
  $("angling").hidden = !s.cast;
  $("nav").hidden = !!s.cast;
  $("use").hidden = !at || !g.action || !!s.cast;
  $("use").textContent = g.action;
  $("notice").hidden = t >= until || !!s.cast;
  if (s.cast) fishing(s.cast);
  else chart(g);
}
function press() {
  if (!s.cast || holding) return;
  if (s.cast.phase === "landed") {
    C.finishCatch(s);
    changes();
    hud();
    return;
  }
  holding = true;
  C.pull(s, l.wear);
  hud();
}
function lift() {
  holding = false;
  C.releaseLine(s, l.wear);
}
document.addEventListener("click", (e) => {
  const a = e.target.closest("button[data-do]");
  if (a) action(a.dataset.do);
});
$("hud").addEventListener("pointerdown", (e) => {
  const b = e.target.closest("[data-hold],#rod");
  if (!b) return;
  e.preventDefault();
  b.setPointerCapture(e.pointerId);
  pointer.set(e.pointerId, b.dataset.hold || "rod");
  if (b.id === "rod") press();
});
for (const ev of ["pointerup", "pointercancel", "lostpointercapture"])
  document.addEventListener(ev, (e) => {
    if (pointer.get(e.pointerId) === "rod") lift();
    pointer.delete(e.pointerId);
  });
window.addEventListener("keydown", (e) => {
  if (e.code === "Escape" && !e.repeat) {
    if (mode === "play") pause();
    else if (mode !== "welcome") action("back");
    return;
  }
  if (mode !== "play" || e.ctrlKey || e.altKey || e.metaKey) return;
  if (e.code === "Space") e.preventDefault();
  if (e.repeat) return;
  keys.add(e.code);
  if (e.code === "Space" && s.cast) press();
  else if (e.code === "KeyE" || e.code === "Space") action("use");
  else if (e.code === "KeyG") action("guide");
  else if (e.code === "KeyR") action("recover");
});
window.addEventListener("keyup", (e) => {
  keys.delete(e.code);
  if (e.code === "Space") lift();
});
window.addEventListener("pagehide", () => {
  if (started) save();
});
window.addEventListener("blur", release);
document.addEventListener("visibilitychange", () => {
  if (document.hidden && mode === "play") pause();
});
function frame(now) {
  if (mode === "play") {
    const dt = clampTime((now - last) / 1000);
    const buttons = new Set(pointer.values());
    const down = (a, b, c) =>
      Number(buttons.has(a) || keys.has(b) || keys.has(c));
    const input = {
      guide,
      turn:
        down("right", "ArrowRight", "KeyD") - down("left", "ArrowLeft", "KeyA"),
      thrust:
        down("go", "ArrowUp", "KeyW") - down("reverse", "ArrowDown", "KeyS"),
    };
    for (let left = dt; left > 0.000001; left -= 1 / 60) {
      const step = Math.min(1 / 60, left);
      t += step;
      if (s.cast) C.fishStep(s, l.wear, holding, step);
      else C.sail(s, input, l.wear, t, step);
    }
    changes();
    if (t > period) {
      save();
      period = t + 4;
    }
    view.draw(s, l.wear, t, dt);
    hud();
  }
  last = now;
  requestAnimationFrame(frame);
}
const clampTime = (d) => Math.max(0, Math.min(0.18, d));
$("garage").innerHTML = icon(Warehouse);
$("pause").innerHTML = icon(Pause);
window.addEventListener("resize", () => {
  if (mode === "welcome") view.draw(s, l.wear, t, 0, true);
  else preview();
});
try {
  view = harbourView($("world"), look);
  if (location.hash === "#garage" || hangar || depot || dock) store("garage");
  else welcome();
  requestAnimationFrame(frame);
} catch (err) {
  console.error(err);
  card(
    "error",
    "<h2>3D unavailable</h2><p>Use a browser with WebGL 2 enabled to play.</p>" +
      levels,
  );
}
