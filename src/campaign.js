import { syncLocker, dressed, totals } from "./locker.js";
import { goalsFor, advanceVehicle, hitGate } from "./motion.js";
import { loadLeg, renderLeg, resize, kitPicture } from "./world.js";
const ui = document.querySelector("#ui"),
  game = document.querySelector("#game"),
  canvas = document.querySelector("canvas");
const stages = [
  {
    name: "Lighthouse Post",
    land: "coast",
    dest: "Deliver the new lens to the coastal lighthouse.",
    modes: ["drive", "fly"],
    reward: "Reef Run, coral paint and the coastal kit",
  },
  {
    name: "Reef Run",
    land: "reef",
    dest: "Carry the tide chart from the lagoon to the cliff lookout.",
    modes: ["boat", "fly"],
    reward: "Summit Signal, plum paint and the alpine kit",
  },
  {
    name: "Summit Signal",
    land: "peak",
    dest: "Link the three stations and relight the mountain beacon.",
    modes: ["drive", "boat", "fly"],
    reward: "The gold finish and a complete beacon chain",
  },
];
const meta = {
  drive: [
    "Drive",
    "Boardwalk",
    "Stone pass",
    "Hop",
    "Hold Hop for raised rings. Release for low rings.",
  ],
  boat: [
    "Boat",
    "Calm bay",
    "Reef cut",
    "Brake",
    "Steer between the buoys. Hold Brake to slow your boat.",
  ],
  fly: [
    "Glide",
    "Open sky",
    "Wind gap",
    "Lift",
    "Hold Lift for raised rings. Release to descend.",
  ],
};
const colors = ["Teal", "Ivory", "Coral", "Plum", "Gold"],
  rgb = ["#067478", "#fff3ce", "#ed4c26", "#8b439f", "#ffbe17"],
  dyes = [1, 5, 2, 3, 0];
const key = "spoolwing.campaign.1",
  state = {
    cleared: 0,
    marks: [0, 0, 0],
    kit: [0, 1, 0],
    rig: 0,
    tool: 0,
    checkpoints: {},
  };
let persistent = true;
try {
  const old = JSON.parse(localStorage.getItem(key));
  if (
    old &&
    old.kit?.length === 3 &&
    old.marks?.length === 3 &&
    old.cleared >= 0 &&
    old.cleared <= 3
  )
    Object.assign(state, old);
} catch {
  persistent = false;
}
function save() {
  try {
    localStorage.setItem(key, JSON.stringify(state));
  } catch {
    persistent = false;
  }
}
let stage,
  leg,
  fast = false,
  run = [],
  f,
  phase = "home",
  held = false,
  last = 0,
  stamp = 0,
  previous,
  token = 0,
  clock = 0,
  lead,
  tip,
  pace;
const button = (act, label, cls = "", disabled = false) =>
  '<button data-a="' +
  act +
  '" class="' +
  cls +
  '" ' +
  (disabled ? "disabled" : "") +
  ">" +
  label +
  "</button>";
const row = (...a) => '<div class="row">' + a.join("") + "</div>";
const eyebrow = (t) => '<div class="overline">' + t + "</div>";
const clearLand = () => {
  document.querySelector("#backdrop").style.transform = "none";
  canvas.hidden = true;
};
function card(body, cls = "") {
  held = false;
  ui.className = canvas.hidden ? "" : "dimmer";
  ui.innerHTML = '<section class="panel ' + cls + '">' + body + "</section>";
  ui.scrollTop = 0;
}
function home() {
  token++;
  phase = "home";
  clearLand();
  game.dataset.land = "home";
  ui.className = "";
  ui.innerHTML =
    '<div class="map"><img class="logo" alt="SPOOLWING" src="art/logo.webp"><h1>The Beacon Run</h1><p>Eight adventures · One golden ribbon</p>' +
    stages
      .map((s, i) =>
        button(
          "level" + i,
          '<span class="number">0' +
            (i + 1) +
            "</span><span>" +
            s.name +
            "<small>" +
            s.modes.map((k) => meta[k][0]).join(" → ") +
            "</small></span><b>" +
            (i > state.cleared
              ? "Locked"
              : state.checkpoints[i]
                ? "Resume"
                : state.marks[i]
                  ? "★ " + state.marks[i] + "/3"
                  : "Start ›") +
            "</b>",
          "level " + (state.cleared === i ? "primary" : ""),
          i > state.cleared,
        ),
      )
      .join("") +
    button(
      "valley",
      '<span class="number">04</span><span>Emerald Valley<small>Open world · 10 missions</small></span><b>Play ›</b>',
      "level teal",
    ) +
    button(
      "coral",
      '<span class="number">05</span><span>Coral Harbour<small>Boating · Fishing · 10 missions</small></span><b>Play ›</b>',
      "level teal",
    ) +
    button(
      "sky",
      '<span class="number">06</span><span>Skyreach Peaks<small>Flying · 10 missions</small></span><b>Play ›</b>',
      "level teal",
    ) +
    button(
      "canyon",
      '<span class="number">07</span><span>Amber Canyon<small>Off-road · 10 missions</small></span><b>Play ›</b>',
      "level canyon",
    ) +
    button(
      "pearl",
      '<span class="number">08</span><span>Pearl Trench<small>Diving · 10 missions</small></span><b>Play ›</b>',
      "level pearl",
    ) +
    row(
      button("title", "Main menu"),
      button("kit", "Accessories", "teal"),
      button(
        "garage",
        "Garage<small>" + totals(syncLocker()).balance + " spools</small>",
        "primary",
      ),
    ) +
    '<p style="font-size:13px">' +
    (persistent
      ? "Saved on this browser"
      : "Session only · saving unavailable") +
    "</p></div>";
  ui.scrollTop = 0;
}
const lookFor = () =>
  dressed(
    [dyes[state.kit[0]], dyes[state.kit[1]], 1, 0, dyes[state.kit[2]]],
    syncLocker().wear,
  );
const kits = ["Classic", "Coastal", "Alpine"];
const descriptions = [
  "Standard handling",
  "Outriggers and winglets reduce drift",
  "Sport wheels, fins and wing tips improve steering",
];
let preview = 0;
function gear() {
  const scroll = phase === "kit" ? ui.scrollTop : 0;
  phase = "kit";
  clearLand();
  const choice = (cmd, i, title, lock = false) =>
    button(
      cmd + i,
      title,
      (cmd === "preview" ? preview : state.rig) === i ? "selected" : "",
      lock,
    );
  card(
    '<div class="bench"><div>' +
      eyebrow("Courier workshop") +
      '<h1>Accessories</h1></div><div class="model"><img id="model" alt="Your courier and equipment"></div>' +
      row(...["Cart", "Boat", "Wing"].map((n, i) => choice("preview", i, n))) +
      "<strong>" +
      kits[state.rig] +
      " kit</strong>" +
      row(
        ...kits.map((n, i) =>
          choice(
            "rig",
            i,
            i > state.cleared ? "After L" + i : n,
            i > state.cleared,
          ),
        ),
      ) +
      "<small>" +
      descriptions[state.rig] +
      '</small></div><div class="options">' +
      ["Helmet", "Scarf", "Vehicle & wing"]
        .map(
          (n, i) =>
            "<fieldset><legend>" +
            n +
            "</legend>" +
            row(
              ...colors.map((c, j) =>
                button(
                  "dye" + i + j,
                  '<i class="swatch" style="background:' +
                    rgb[j] +
                    '"></i> ' +
                    (j > state.cleared + 1 ? "L" + (j - 1) : c),
                  state.kit[i] === j ? "selected" : "",
                  j > state.cleared + 1,
                ),
              ),
            ) +
            "</fieldset>",
        )
        .join("") +
      "<div>Choose a tool</div>" +
      row(
        button(
          "tool0",
          "Brass hook<small>Rescue one miss</small>",
          !state.tool ? "selected" : "",
        ),
        button(
          "tool1",
          "Tempo dial<small>Travel 25% slower</small>",
          state.tool ? "selected" : "",
        ),
      ) +
      button("done", "Save and return", "primary") +
      "</div>",
    "gear",
  );
  document.getElementById("model").src = kitPicture(
    lookFor(),
    preview,
    state.rig,
    state.tool,
  );
  ui.scrollTop = scroll;
}
const tracks = [
  [
    ["Boardwalk", "Stone pass"],
    ["Open sky", "Wind gap"],
  ],
  [
    ["Coral bay", "Reef cut"],
    ["Palm coast", "Arch gap"],
  ],
  [
    ["Pine ridge", "Stone pass"],
    ["Mirror lake", "Narrows"],
    ["Sunlit valley", "Summit gap"],
  ],
];
function roads(changing = false) {
  const s = stages[stage],
    kind = s.modes[leg],
    m = meta[kind],
    lastLeg = run.at(-1);
  const option = (short) => {
    const picked = short === fast;
    const tag = changing
      ? short === f.fast
        ? "Current road"
        : "Switch here"
      : short
        ? "145 m"
        : "180 m";
    const name = tracks[stage][leg][Number(short)];
    const desc =
      kind === "boat"
        ? ["Gentle current", "Fast current"]
        : kind === "fly"
          ? ["Wide turns", "Tight turns"]
          : ["Gentle bends", "Tight turns"];
    return button(
      short ? "hard" : "easy",
      '<img alt="" src="art/path' +
        stage +
        leg +
        Number(short) +
        '.webp"><b>' +
        tag +
        "</b><div>" +
        (picked ? "✓ " : "") +
        name +
        "</div><small>" +
        desc[Number(short)] +
        "</small>",
      "vista " + (picked ? "selected" : ""),
    );
  };
  const desc = changing
    ? f.count +
      (f.count === 1 ? " spool" : " spools") +
      " kept · " +
      (8 - f.at) +
      " rings left"
    : lastLeg
      ? meta[s.modes[leg - 1]][0] +
        " " +
        lastLeg.count +
        "/8 · " +
        (lastLeg.wind ? "Wind earned! One extra rescue." : "Station reached")
      : s.dest;
  const cue =
    kind === "boat"
      ? "Hold Brake or Space for orange rings. Release for gold."
      : "Hold " + m[3] + " or Space for blue rings. Release for gold.";
  card(
    eyebrow(
      "0" +
        (stage + 1) +
        "  /  " +
        s.name +
        " · " +
        (leg + 1) +
        " of " +
        s.modes.length,
    ) +
      "<h1>" +
      (changing
        ? "Change road"
        : {
            drive: "Choose your road",
            boat: "Choose a channel",
            fly: "Choose a flight path",
          }[kind]) +
      "</h1><p>" +
      desc +
      "</p>" +
      row(option(false), option(true)) +
      '<div class="note">' +
      (changing
        ? "Switch once per drive. Complete a full short route to earn the shortcut star."
        : "Catch " +
          (4 + stage) +
          " of 8 spools. Tap ← or → once per lane.<br>" +
          cue) +
      "</div>" +
      (changing
        ? row(
            button("stay", "Keep driving"),
            button("switch", "Switch road", "primary", fast === f.fast),
          )
        : "<small>" +
          kits[state.rig] +
          " kit · " +
          (state.tool ? "Tempo dial" : "Brass hook") +
          (kind === "drive"
            ? " · Switch roads before ring 5"
            : stage
              ? " · Watch for " + (kind === "boat" ? "currents" : "crosswinds")
              : "") +
          "</small>" +
          row(
            button("map", "Levels"),
            button("kit", "Accessories"),
            button(
              "go",
              kind === "fly"
                ? "Launch"
                : kind === "boat"
                  ? "Set sail"
                  : "Drive",
              "primary",
            ),
          )),
    "roadbook",
  );
  ui.querySelectorAll(".vista").forEach((b) =>
    b.setAttribute("aria-pressed", b.classList.contains("selected")),
  );
}
function canSwitch() {
  return f.kind === "drive" && !f.changed && f.at <= 4;
}
function openRoads() {
  if (!canSwitch()) return;
  token++;
  phase = "junction";
  fast = f.fast;
  roads(true);
}
function choose() {
  phase = "choose";
  clearLand();
  game.dataset.land = stages[stage].land;
  roads();
}
function build(switching = false) {
  const before = switching ? f : null,
    kind = stages[stage].modes[leg],
    spacing = fast ? 16 : 21;
  const goals = goalsFor(kind, stage, leg, fast);
  f = {
    kind,
    rig: state.rig,
    drift: 0,
    speed: 0,
    vy: 0,
    launch: kind === "fly" ? 0 : 1,
    tool: state.tool,
    level: stage,
    fast,
    d: 0,
    x: 0,
    y: 0,
    slide: 0,
    lane: 0,
    look: lookFor(),
    goals,
    finish: goals[7].d + 12,
    count: 0,
    at: 0,
    rescues: Number(!state.tool) + Number(!!run.at(-1)?.wind),
    wind: false,
    used: 0,
  };
  pace = (8.2 + 1.3 * stage + (fast ? 1.2 : 0)) * (state.tool ? 0.75 : 1);
  if (before) {
    // Keep the player's position between the same two numbered rings.
    f.d =
      before.d <= 21
        ? before.d
        : 21 + ((before.d - 21) * spacing) / (before.fast ? 16 : 21);
    for (const k of ["count", "at", "used", "rescues", "lane", "x", "wind"])
      f[k] = before[k];
    f.changed = true;
  }
  try {
    loadLeg(f);
  } catch (e) {
    console.error(e);
    phase = "error";
    card(
      "<h1>3D graphics unavailable</h1><p>Use a browser with WebGL 2 and hardware acceleration.</p>" +
        button("map", "Levels"),
    );
    return;
  }
  canvas.hidden = false;
  renderLeg(f, 0);
  clock = 0;
  stamp = 0;
  lead = f.launch === 0 ? 2.35 : 1.4;
  tip = "";
  start();
}
function start() {
  phase = "play";
  held = false;
  last = performance.now();
  ui.className = "play";
  ui.innerHTML =
    (canSwitch() ? button("roads", "Change road", "swap") : "") +
    '<div class="hud"><div class="badge">' +
    meta[f.kind][0] +
    ' · <span id="total"></span></div><div class="progressbox"><div id="length"></div><progress value="0" max="' +
    f.finish +
    '"></progress></div>' +
    button("pause", "<i></i>") +
    '</div><div class="sign" id="hint"></div><div class="pilot" id="news"></div><div class="controls">' +
    row(button("left", "←"), button("right", "→")) +
    button("hold", meta[f.kind][3], "primary") +
    "</div>";
  ui.querySelector("[data-a=pause]").setAttribute("aria-label", "Pause");
  for (const [a, label] of [
    ["left", "One lane left"],
    ["right", "One lane right"],
  ])
    ui.querySelector("[data-a=" + a + "]").setAttribute("aria-label", label);
  updateHUD();
  const t = ++token;
  function frame(now) {
    if (t !== token || phase !== "play") return;
    const dt = Math.min(0.125, Math.max(0, (now - last) / 1000));
    last = now;
    clock += dt;
    step(dt);
    if (phase !== "play") return;
    renderLeg(f, clock);
    updateHUD();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
function write(id, s) {
  const el = document.getElementById(id);
  if (el.textContent !== s) el.textContent = s;
}
function updateHUD() {
  const goal = f.goals[f.at];
  write("total", f.count + " / 8");
  const swap = ui.querySelector(".swap");
  if (swap) swap.hidden = !canSwitch();
  write(
    "length",
    tracks[stage][leg][Number(f.fast)] + " · Need " + (stage + 4),
  );
  ui.querySelector("progress").value = f.d;
  write(
    "hint",
    lead > 0
      ? f.launch < 1
        ? f.launch < 0.58
          ? "Opening your wing…"
          : "Taking off!"
        : f.changed
          ? "Road changed · " + f.count + " kept"
          : "Ready · Move one lane per tap"
      : goal
        ? ["Left", "Centre", "Right"][goal.lane + 1] +
          "  ·  " +
          (goal.slow
            ? "Hold Brake"
            : goal.high
              ? "Hold " + meta[f.kind][3]
              : f.kind === "boat"
                ? "Water gate"
                : "Low") +
          "  ·  " +
          Math.ceil(goal.d - f.d) +
          " m"
        : "Finish gate",
  );
  const flow =
    Math.abs(f.drift) > 0.27
      ? (f.kind === "boat" ? "Current " : "Wind ") + (f.drift > 0 ? "→" : "←")
      : "";
  write(
    "news",
    clock < stamp
      ? tip
      : Math.round(f.speed * 3.6) +
          " km/h  ·  " +
          (goal?.slow
            ? f.speed > pace * 0.75
              ? "Slow down"
              : "Safe speed"
            : flow ||
              (f.rescues
                ? "Rescues " + f.rescues
                : state.tool
                  ? "Tempo dial"
                  : "No rescues")),
  );
  const hint = document.getElementById("hint"),
    style = "sign " + (goal?.slow ? "slow" : goal?.high ? "high" : "");
  if (hint.className !== style) hint.className = style;
}
function step(dt) {
  lead -= dt;
  if (f.kind === "fly") f.launch = Math.min(1, 1 - lead / 2.35);
  if (f.launch < 1) return;
  advanceVehicle(f, dt, held, pace, lead <= 0);
  if (lead > 0) return;
  const goal = f.goals[f.at];
  if (goal && f.d >= goal.d) {
    const ok = hitGate(f, goal, pace);
    if (ok) {
      f.count++;
      tip = "Spool collected!";
      if (
        leg < stages[stage].modes.length - 1 &&
        f.at === 6 &&
        (f.kind !== "boat" || !held)
      ) {
        f.wind = true;
        tip = "Wind earned!";
      }
    } else if (f.rescues) {
      f.rescues--;
      f.used++;
      f.count++;
      tip = "Spool rescued!";
    } else
      tip =
        goal.slow && f.speed > pace * 0.75
          ? "Too fast · Hold Brake"
          : "Missed · Keep going";
    f.at++;
    stamp = clock + 1.12;
  }
  if (f.d >= f.finish) finish();
}
function finish() {
  phase = "result";
  const pass = f.count >= 4 + stage,
    s = stages[stage];
  const summary = "<p>" + f.count + " of 8 spools · " + f.used + " rescued</p>";
  if (!pass) {
    card(
      eyebrow("Checkpoint kept") +
        "<h1>Try this leg again</h1>" +
        summary +
        "<p>You need " +
        (4 + stage) +
        ". Try the longer route or the tempo dial for more time.</p>" +
        row(button("choose", "Change route"), button("go", "Retry", "primary")),
    );
    return;
  }
  run.push({ fast: fast && !f.changed, count: f.count, wind: f.wind });
  leg++;
  if (leg < s.modes.length) {
    state.checkpoints[stage] = [...run];
    save();
    fast = false;
    choose();
    return;
  }
  const stars =
    1 +
    Number(run.every((x) => x.count >= 6)) +
    Number(run.some((x) => x.fast));
  state.marks[stage] = Math.max(stars, state.marks[stage]);
  state.cleared = Math.max(state.cleared, stage + 1);
  delete state.checkpoints[stage];
  save();
  card(
    eyebrow("Level " + (stage + 1) + " delivered") +
      "<h1>" +
      (stage === 2 ? "All beacons lit!" : "Beacon lit!") +
      '</h1><h2 style="color:#ac6100">' +
      "★".repeat(stars) +
      "☆".repeat(3 - stars) +
      "</h2><p>" +
      run
        .map((x, i) => meta[s.modes[i]][0] + " " + x.count + "/8")
        .join(" · ") +
      '</p><div class="note">Unlocked · ' +
      s.reward +
      "</div><small>Earn one star for delivery, one for 6+ in every leg and one for finishing a short route.</small>" +
      row(
        button("map", "Levels"),
        button(
          stage === 2 ? "valley" : "level" + (stage + 1),
          stage === 2 ? "Level 4" : "Level " + (stage + 2),
          "primary",
        ),
      ),
  );
}
function pause() {
  if (phase !== "play") return;
  token++;
  phase = "pause";
  card(
    eyebrow(stages[stage].name) +
      "<h1>Paused</h1><p>" +
      (canSwitch()
        ? "Switch roads and keep your spools, or restart this leg."
        : "Restarting affects only this leg.") +
      "</p>" +
      button("resume", "Resume", "primary") +
      row(
        ...(canSwitch() ? [button("roads", "Change road", "teal")] : []),
        button("choose", "Restart leg"),
        button("map", "Levels"),
      ),
  );
}
function act(a) {
  if (a === "pearl") location.assign("pearl.html");
  else if (a === "canyon") location.assign("canyon.html");
  else if (a === "sky") location.assign("sky.html");
  else if (a === "valley") location.assign("valley.html");
  else if (a === "coral" || a === "garage")
    location.assign("coral.html" + (a === "garage" ? "#garage" : ""));
  else if (a.startsWith("level")) {
    stage = +a.at(-1);
    if (stage > state.cleared) return;
    run = [...(state.checkpoints[stage] || [])];
    leg = run.length;
    fast = false;
    choose();
  } else if (a === "map") home();
  else if (a === "title") {
    location.assign("spoolwing.html");
  } else if (a === "kit") {
    previous = phase;
    preview =
      phase === "home"
        ? 0
        : ["drive", "boat", "fly"].indexOf(stages[stage].modes[leg]);
    gear();
  } else if (a.startsWith("preview")) {
    preview = +a.at(-1);
    gear();
  } else if (a.startsWith("rig") && +a.at(-1) <= state.cleared) {
    state.rig = +a.at(-1);
    gear();
  } else if (a.startsWith("dye")) {
    state.kit[+a.at(-2)] = +a.at(-1);
    gear();
  } else if (a.startsWith("tool")) {
    state.tool = +a.at(-1);
    gear();
  } else if (a === "done") {
    save();
    previous === "home" ? home() : choose();
  } else if (a === "choose") choose();
  else if (a === "easy" || a === "hard") {
    fast = a === "hard";
    phase === "junction" ? roads(true) : choose();
  } else if (a === "roads") openRoads();
  else if (a === "stay") {
    fast = f.fast;
    start();
  } else if (
    a === "switch" &&
    phase === "junction" &&
    canSwitch() &&
    fast !== f.fast
  ) {
    build(true);
  } else if (a === "go") {
    phase = "loading";
    card("<h2>Preparing your route…</h2>");
    requestAnimationFrame(() => requestAnimationFrame(() => build()));
  } else if (a === "pause") pause();
  else if (a === "resume") start();
  else if (phase === "play" && (a === "left" || a === "right"))
    f.lane = Math.max(-1, Math.min(1, f.lane + (a === "left" ? -1 : 1)));
}
ui.onclick = (e) => {
  let b = e.target.closest("button");
  if (b && !b.disabled) act(b.dataset.a);
};
function press(on) {
  held = on;
  ui.querySelector("[data-a=hold]")?.classList.toggle("down", on);
}
ui.onpointerdown = (e) => {
  if (e.target.dataset.a === "hold") {
    e.target.setPointerCapture(e.pointerId);
    press(true);
  }
};
ui.onpointercancel = ui.onpointerup = (e) => {
  if (e.target.dataset.a === "hold") press(false);
};
window.onkeydown = (e) => {
  if (e.code === "Escape") {
    if (phase === "pause") start();
    else if (phase === "junction") act("stay");
    else pause();
    return;
  }
  if (phase !== "play") return;
  if (
    ["ArrowLeft", "ArrowRight", "KeyA", "KeyD", "Space", "ArrowUp"].includes(
      e.code,
    )
  )
    e.preventDefault();
  if (e.repeat) return;
  if (e.code === "KeyR" && canSwitch()) openRoads();
  if (["ArrowLeft", "KeyA"].includes(e.code)) act("left");
  if (["ArrowRight", "KeyD"].includes(e.code)) act("right");
  if (["Space", "ArrowUp"].includes(e.code)) press(true);
};
window.onkeyup = (e) => {
  if (["Space", "ArrowUp"].includes(e.code)) press(false);
};
window.onblur = pause;
document.addEventListener("visibilitychange", () => {
  if (document.hidden) pause();
});
window.onresize = () => {
  resize();
  if (f && ["pause", "junction", "play"].includes(phase)) renderLeg(f, clock);
};
home();
