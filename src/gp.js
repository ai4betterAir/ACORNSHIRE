import { cars, paint, lap, finish, driver, advance, bot } from "./gp-model.js";
import { circuit, point, bend } from "./gp-view.js";
const $ = (id) => document.getElementById(id);
const names = ["Flame", "Azure", "Sunshine", "Mint", "Pearl", "Violet"];
const choices = [
  { car: 0, color: 0 },
  { car: 1, color: 1 },
];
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
const origin = "https://acornandshine.com";
let selection,
  room,
  peer,
  epoch = 0,
  netTimer,
  networkClock;
const held = new Set(),
  touches = new Map();
const fields = ["left", "right", "brake", "gas"];
const bindings = [
  ["ArrowLeft", "ArrowRight", "ArrowDown", "ArrowUp"],
  ["KeyA", "KeyD", "KeyS", "KeyW"],
];
const format = (n) =>
  Math.floor(n / 60) +
  ":" +
  String(Math.floor(n % 60)).padStart(2, "0") +
  "." +
  String(Math.floor(n * 100) % 100).padStart(2, "0");
try {
  best = Number(localStorage.getItem("shire.gp.best.1")) || 0;
} catch {}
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
    "<p>Finish <b>two laps</b> of Lighthouse Loop. Your car cruises and follows the bends. Hold <b>GO</b> to accelerate. Steer into yellow strips for a boost and brake before tight turns.</p><p>Stay off the rails. Cars pass through each other so everyone gets a clear run.</p><p><b>Player 1</b> uses the arrow keys. <b>Player 2</b> uses W, A, S and D. On touchscreens, use the buttons in your view.</p>",
    [["Got it", () => {}]],
  );
function showCar() {
  const { car, color } = choices[who],
    spec = cars[car];
  $("driver").textContent = split
    ? "PLAYER " + (who + 1) + "  /  CHOOSE YOUR CAR"
    : "CHOOSE YOUR CAR";
  $("name").textContent = spec.name;
  $("type").textContent = spec.type;
  $("specs").innerHTML = [
    ["Top speed", spec.max / 65, Math.round(spec.max * 3.6) + " km/h"],
    ["Acceleration", spec.acc / 13, spec.acc + " m/s²"],
    ["Grip", spec.grip / 1.25, ["Balanced", "High", "Sport"][car]],
  ]
    .map(
      ([title, f, label]) =>
        '<div class="stat">' +
        title +
        '<i style="--n:' +
        100 * f +
        '%"></i><span>' +
        label +
        "</span></div>",
    )
    .join("");
  $("paint").replaceChildren();
  paint.forEach((c, i) => {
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
        : "Start race";
  $("record").textContent = split
    ? who
      ? "Player 2 · W A S D or touch"
      : "Player 1 · Arrows or touch"
    : best
      ? "Personal best  ·  " + format(best)
      : "2.4 km  ·  3 computer rivals";
  players = [driver(car, color, 0)];
  players[0].x = 0;
  players[0].d = -21;
  view.reset(players);
  view.draw(players, true, false);
}
$("prev").onclick = () => {
  choices[who].car = (choices[who].car + 2) % 3;
  showCar();
};
$("next").onclick = () => {
  choices[who].car = (choices[who].car + 1) % 3;
  showCar();
};
$("solo").onclick = () => {
  split = false;
  who = 0;
  showCar();
};
$("split").onclick = () => {
  split = true;
  who = 0;
  showCar();
};
$("go").onclick = () => {
  if (online) return find();
  if (split && !who) {
    who = 1;
    if (choices[1].color === choices[0].color)
      choices[1].color = (choices[1].color + 1) % paint.length;
    showCar();
    return;
  }
  start();
};
function hud(i) {
  const wrap = document.createElement("section");
  wrap.className = "view";
  wrap.innerHTML =
    '<div class="hud"><strong></strong><span></span><time></time></div><canvas width="300" height="220" class="map"></canvas><div class="speed"><b></b>KM/H</div><div class="note"></div><div class="keys"></div>';
  const keys = wrap.querySelector(".keys");
  fields.forEach((key, j) => {
    const el = document.createElement("button");
    el.className = key;
    el.setAttribute("aria-label", "Player " + (i + 1) + " " + key);
    el.innerHTML =
      ["‹", "›", "Brake", "GO"][j] +
      "<small>" +
      (i ? ["A", "D", "S", "W"] : ["←", "→", "↓", "↑"])[j] +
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
    outline.lineTo(40 + v.x * 0.59, 113 + v.z * 0.52);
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
      "LAP " + Math.min(2, 1 + Math.floor(p.d / lap)) + "/2";
    ref("time").textContent = format(p.done || Math.max(0, elapsed));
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
        : p.boost
          ? "Turbo!"
          : elapsed > 0 && elapsed < 4
            ? "Hold GO to speed up"
            : "";
    ctx.clearRect(0, 0, 300, 220);
    ctx.lineWidth = 7;
    ctx.strokeStyle = "#adccdb";
    ctx.stroke(outline);
    for (const o of [...players.filter((o) => o !== p), p]) {
      const v = point(o.d, o.x);
      ctx.beginPath();
      ctx.arc(40 + v.x * 0.59, 113 + v.z * 0.52, o === p ? 13 : 9, 0, 7);
      ctx.fillStyle = paint[o.color];
      ctx.fill();
      ctx.strokeStyle = o === p ? "white" : "#152337";
      ctx.lineWidth = 4;
      ctx.stroke();
    }
  };
}
let update = [];
function start(match) {
  clear();
  phase = "race";
  elapsed = match ? match.ms / 1000 : -3;
  $("box").close();
  $("garage").hidden = true;
  $("race").hidden = false;
  const me = choices[0],
    second = choices[1];
  players = [driver(me.car, me.color, match?.slot || 0)];
  if (match) players.push(driver(match.car, match.color, 1 - match.slot));
  else if (split) players.push(driver(second.car, second.color, 1));
  else
    for (let i = 0; i < 3; i++) {
      const p = driver(
        (me.car + i + 1) % 3,
        (me.color + i + 1) % paint.length,
        i !== 1,
      );
      p.d = i === 0 ? 0 : -6.4;
      players.push(p);
    }
  $("views").replaceChildren();
  $("views").classList.toggle("two", split);
  update = split ? [hud(0), hud(1)] : [hud(0)];
  view.reset(players);
  last = performance.now();
  frame(last);
}
function menu() {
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
  popup("Race paused", "Resume from this bend or choose a different car.", [
    ["Resume", resume],
    ["Restart", () => start()],
    ["Garage", menu],
  ]);
}
function resume() {
  $("box").close();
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
    for (const [i, p] of players.entries()) {
      if (online && i === 1) continue;
      const k = bend(p.d);
      advance(
        p,
        inputs[i] || bot(p, i - 1, k),
        k,
        Math.min(step, elapsed),
        elapsed,
      );
    }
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
  phase = "result";
  let t = players[0].done;
  const order = players
    .slice()
    .sort((a, b) => (a.done || Infinity) - (b.done || Infinity) || b.d - a.d);
  const pb = !split && (!best || t < best);
  if (pb) {
    best = t;
    try {
      localStorage.setItem("shire.gp.best.1", String(best));
    } catch {}
  }
  const result = split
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
              : "CPU " + players.indexOf(p)) +
          "</b> · " +
          cars[p.car].name +
          " · " +
          (p.done ? format(p.done) : Math.ceil(finish - p.d) + " m left") +
          "</p>",
      )
      .join("") + (pb ? "<p><b>New personal best!</b></p>" : ""),
    [
      ["Race again", () => start()],
      ["Garage", menu],
    ],
  );
}
addEventListener("resize", () => {
  if (view) {
    view.resize();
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
    view = await circuit($("road"));
    $("load").hidden = true;
    $("garage").hidden = false;
    if (online) {
      $("modes").hidden = true;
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
