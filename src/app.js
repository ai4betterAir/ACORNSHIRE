import {
  Play,
  KeyRound,
  Plus,
  Volume2,
  VolumeX,
  Settings,
  ArrowLeft,
  ArrowUp,
  ArrowRight,
  RotateCcw,
  RotateCw,
  Heart,
  Lock,
  Compass,
  House,
  Hammer,
  Check,
  Shirt,
  Box,
  Paintbrush,
  Send,
  Save,
  Undo2,
  Redo2,
  Trash2,
  X,
  Pause,
  Move,
  HelpCircle,
  Flag,
} from "lucide";
import { setup, draw, cell, updatePlot, resize, viewPeer } from "./world";
import {
  fresh,
  starter,
  games,
  parts,
  items,
  dyes,
  shades,
  aliases,
  newFlight,
  advance,
  exitDistance,
} from "./model";
const $ = (s) => document.querySelector(s);
const game = $("#game"),
  ui = $("#ui"),
  sheet = $("#sheet");
const icons = {
  Play,
  KeyRound,
  Plus,
  Volume2,
  VolumeX,
  Settings,
  ArrowLeft,
  ArrowUp,
  ArrowRight,
  RotateCcw,
  RotateCw,
  Heart,
  Lock,
  Compass,
  House,
  Hammer,
  Check,
  Shirt,
  Box,
  Paintbrush,
  Send,
  Save,
  Undo2,
  Redo2,
  Trash2,
  X,
  Pause,
  Move,
  HelpCircle,
  Flag,
};
function icon(name) {
  const [, attrs, nodes] = icons[name];
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  for (const k in attrs) svg.setAttribute(k, attrs[k]);
  svg.setAttribute("aria-hidden", "true");
  for (const [tag, props] of nodes) {
    const node = document.createElementNS(svg.namespaceURI, tag);
    for (const k in props) node.setAttribute(k, props[k]);
    svg.append(node);
  }
  return svg.outerHTML;
}
const btn = (a, label, pic = "", cls = "", alt = "") =>
  '<button type="button" data-do="' +
  a +
  '" class="' +
  cls +
  '" ' +
  (alt ? 'aria-label="' + alt + '" title="' + alt + '"' : "") +
  ">" +
  (pic ? icon(pic) : "") +
  label +
  "</button>";
const round = (a, pic, alt, cls = "") => btn(a, "", pic, "round " + cls, alt);
const logo = '<img alt="Spoolwing" class="logo" src="art/logo.webp">';
let timer,
  ctx,
  storeOk = true;
function notify(text) {
  const n = $("#notice");
  n.textContent = text;
  clearTimeout(timer);
  timer = setTimeout(() => (n.textContent = ""), 2850);
}
function read() {
  try {
    return JSON.parse(localStorage.getItem("spoolwing.1")) || {};
  } catch {
    storeOk = false;
    return {};
  }
}
const db = read();
db.players ??= {};
db.sound ??= true;
db.motion ??= !matchMedia("(prefers-reduced-motion:reduce)").matches;
function write() {
  try {
    localStorage.setItem("spoolwing.1", JSON.stringify(db));
  } catch {
    storeOk = false;
    notify("Storage unavailable. Progress lasts until you close this tab.");
  }
}
let me = "Guest",
  profile = fresh(),
  screen = "start",
  history = [],
  undos = [],
  redos = [],
  returnTo = "harbour",
  dirty = false,
  turn = 0,
  tab = 0,
  pressed = {},
  touch = {},
  joystick = null,
  room = null,
  roomBusy = false,
  activeLeg = -1,
  runId = "",
  reqVersion = 0;
const state = {
  p: { x: 0.45, z: 0 },
  heading: 0,
  walk: false,
  jump: 0,
  look: profile.look,
  angle: -0.22,
  item: 1,
  peers: [],
  sel: 3,
  tool: 2,
  course: starter(),
};
const sample = [
  {
    id: 1,
    guide: true,
    name: "Sunny",
    x: 0.572,
    z: 0.7,
    look: [1, 0, 2, 0, 2],
  },
  {
    id: 2,
    guide: true,
    name: "Moss",
    x: 0.667,
    z: 0.76,
    look: [1, 0, 4, 0, 2],
  },
];
function ding(hz = 630) {
  if (!db.sound) return;
  try {
    ctx ??= new AudioContext();
    if (ctx.state === "suspended") ctx.resume();
    const o = ctx.createOscillator(),
      g = ctx.createGain();
    o.type = "sine";
    o.frequency.value = hz;
    g.gain.setValueAtTime(0.045, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.18);
    o.connect(g).connect(ctx.destination);
    o.start();
    o.stop(ctx.currentTime + 0.2);
  } catch {}
}
function modal(title, body) {
  sheet.innerHTML =
    round("close", "X", "Close") + '<h2 id="heading">' + title + "</h2>" + body;
  if (!sheet.open) sheet.showModal();
  resetInput();
}
function resetInput() {
  pressed = {};
  touch = {};
  joystick = null;
  state.walk = false;
  const k = $(".stick i");
  if (k) k.style.transform = "none";
}
const clone = (c) => c.map((row) => row.slice());
function enter(alias) {
  me = alias;
  profile = db.players[alias] ??= fresh();
  state.p = { x: 0.45, z: 0 };
  turn = 0;
  history = ["start"];
  write();
  go("harbour", false);
  if (!storeOk) notify("This browser cannot keep local saves.");
}
function saveProfile() {
  db.players[me] = profile;
  write();
}
function go(next, add = true) {
  sheet.close();
  resetInput();
  $("#notice").textContent = "";
  if (add && next !== screen) history.push(screen);
  if (next === "start") {
    leave();
    history = [];
    state.peers = [];
  }
  screen = next;
  game.className = next;
  state.jump = 0;
  state.look = profile.look.slice();
  state.angle = -0.19;
  if (next === "studio") {
    state.moving = false;
    state.course = clone(profile.course);
    state.sel = -1;
    state.tool = 2;
    undos = [];
    redos = [];
    dirty = false;
  }
  if (next === "courier") state.item = 1;
  if (next === "explore") tab = 0;
  if (next === "harbour") {
    state.peers = room ? state.peers : sample;
    state.heading = 0;
  }
  render();
  setup(screen, state);
}
function back() {
  if (sheet.open) {
    sheet.close();
    return;
  }
  if (screen === "studio" && dirty)
    return modal(
      "Leave Studio?",
      "<p>Your latest edits haven’t been saved.</p>" +
        btn("saveleave", "Save and leave", "Save", "gold") +
        btn("discard", "Discard edits"),
    );
  if (screen === "flight") return pause();
  if (screen !== "start") go(history.pop() || "start", false);
}
function header(title, extra = "") {
  return (
    "<header>" +
    round("back", "ArrowLeft", "Back") +
    "<h1>" +
    title +
    "</h1>" +
    btn("settings", logo, "", "brand", "Spoolwing menu") +
    '<div class="right">' +
    extra +
    round("settings", "Settings", "Settings") +
    "</div></header>"
  );
}
function render() {
  let h = "";
  if (screen === "start") {
    h =
      '<div class="entry">' +
      logo +
      (document.querySelector('script[src*="game.js"]')
        ? btn("campaign", "Play Campaign", "Flag", "gold primary")
        : "") +
      btn("guest", "Play as Guest", "Play", "teal") +
      '<div class="accounts">' +
      btn("signin", "Sign In") +
      btn("create", "Create Account") +
      "</div>" +
      '</div><div class="sound">' +
      round(
        "audio",
        db.sound ? "Volume2" : "VolumeX",
        db.sound ? "Mute" : "Enable sound",
      ) +
      round("settings", "Settings", "Settings") +
      "</div>";
  } else if (screen === "harbour") {
    h =
      header(
        "Spool Harbour",
        online
          ? btn(
              "room",
              'Private <span id="crew">' +
                (room ? room.count : 1) +
                "/4</span>",
              "Lock",
              "teal",
            ) + btn("room", "Invite", "Plus", "gold")
          : btn("room", "Relay", "Play", "gold"),
      ) +
      '<div id="names"></div><div class="stick" role="group" aria-label="Move courier"><i></i></div>' +
      round("jump", "ArrowUp", "Jump", "gold jump") +
      '<div class="dock">' +
      btn("explore", "Explore", "Compass") +
      btn("island", "My Island", "House") +
      btn("studio", "Studio", "Hammer") +
      "</div>" +
      btn("courier", "My Courier", "Shirt", "avatar teal") +
      btn("fly", "Fly", "Play", "launch gold");
  } else if (screen === "courier") {
    h =
      header("My Courier") +
      round("left", "RotateCcw", "Turn left", "turn left") +
      round("right", "RotateCw", "Turn right", "turn rightturn") +
      '<div class="ward panel"><div class="categories">' +
      items
        .map((it, i) => btn("item" + i, it, "", state.item === i ? "teal" : ""))
        .join("") +
      '</div><div class="swatches">' +
      shades
        .map((name, i) =>
          btn(
            "colour" + i,
            '<i style="--dye:' +
              dyes[i] +
              ";--h:" +
              [0, 145, 326, 245, 186, 0][i] +
              'deg" class="gear part' +
              state.item +
              " shade" +
              i +
              '"></i>' +
              (state.look[state.item] === i ? icon("Check") : ""),
            "",
            state.look[state.item] === i ? "chosen" : "",
            name + " " + items[state.item],
          ),
        )
        .join("") +
      "</div>" +
      btn("wear", "Save Look", "Check", "gold") +
      "</div>";
  } else if (screen === "explore") {
    h =
      header("Explore") +
      '<div class="tabs">' +
      ["Featured", "Friends", "Favourites"]
        .map((t, i) => btn("tab" + i, t, "", i === tab ? "teal" : ""))
        .join("") +
      '</div><div class="cards">';
    let count = 0;
    games.forEach((name, i) => {
      if ((tab === 1 && i !== 1) || (tab === 2 && !profile.favs.includes(i)))
        return;
      count++;
      h +=
        '<article class="panel"><div class="cover cover' +
        i +
        '">' +
        round(
          "fav" + i,
          "Heart",
          profile.favs.includes(i)
            ? "Unfavourite " + name
            : "Favourite " + name,
          profile.favs.includes(i) ? "liked" : "",
        ) +
        "</div><h2>" +
        name +
        "</h2><p>" +
        (online
          ? ["Solo", "2–4 players", "1–4 players"]
          : ["Solo", "Pass and play", "Solo"])[i] +
        "</p>" +
        btn("game" + i, "Play", "Play", "gold", "Play " + name) +
        "</article>";
    });
    if (!count)
      h +=
        '<section class="panel empty"><h2>No favourites yet</h2><p>Tap a heart on Featured to keep a flight here.</p>' +
        btn("tab0", "Featured", "Compass", "gold") +
        "</section>";
    h += "</div>";
  } else if (screen === "island") {
    h =
      header(
        "My Island",
        online
          ? btn("room", "Private", "Lock", "teal")
          : btn("room", "Relay", "Play", "gold"),
      ) +
      btn("house", "Enter House", "House", "house") +
      '<div class="dock">' +
      btn("storage", "Storage", "Box") +
      btn("decorate", "Decorate", "Paintbrush", "gold") +
      btn("fly", "Fly", "Send", "teal") +
      "</div>";
    if (profile.decor)
      h +=
        '<div class="bunting style' +
        profile.decor +
        '">' +
        Array.from(
          { length: 7 },
          (_, i) => '<i style="--i:' + i + '"></i>',
        ).join("") +
        "</div>";
  } else if (screen === "studio") {
    h =
      header(
        "Studio",
        btn("save", "Save", "Save", "teal") +
          btn("test", "Test Flight", "Play", "gold"),
      ) +
      '<div class="tools">' +
      round("undo", "Undo2", "Undo") +
      round("redo", "Redo2", "Redo") +
      round("move", "Move", "Move piece") +
      round("rotate", "RotateCw", "Rotate piece") +
      round("delete", "Trash2", "Delete piece") +
      "</div>" +
      btn(
        "instructions",
        state.course.length + " / 24 pieces",
        "HelpCircle",
        "count",
      ) +
      '<div class="tray">' +
      parts
        .map((n, i) =>
          btn(
            "part" + i,
            '<i class="tool tool' + i + '"></i>' + n,
            "",
            state.tool === i ? "chosen" : "",
          ),
        )
        .join("") +
      "</div>";
  } else if (screen === "flight") {
    h =
      '<div class="flightbar">' +
      round("pause", "Pause", "Pause flight") +
      '<span id="score"></span><progress max="1" value="0" aria-label="Flight distance"></progress></div>' +
      '<div class="steer">' +
      round("west", "ArrowLeft", "Steer left") +
      round("east", "ArrowRight", "Steer right") +
      "</div>" +
      btn("lift", "Lift", "ArrowUp", "gold lift");
  }
  ui.innerHTML = h;
  if (screen === "harbour") names();
  if (screen === "studio") {
    $("[data-do=undo]").disabled = !undos.length;
    $("[data-do=redo]").disabled = !redos.length;
    ["rotate", "delete", "move"].forEach(
      (a) => ($("[data-do=" + a + "]").disabled = state.sel < 0),
    );
    if (state.moving) $("[data-do=move]").classList.add("teal");
  }
}
function names() {
  const field = $("#names");
  if (!field) return;
  const crew = $("#crew");
  if (crew) crew.textContent = (room ? room.count : 1) + "/4";
  field.innerHTML = state.peers
    .map(viewPeer)
    .map(
      (p) =>
        '<span style="left:' +
        p.x * 100 +
        "%;top:" +
        (p.foot * 100 - p.size * 25.9) +
        '%">' +
        p.name +
        "</span>",
    )
    .join("");
}
function settings() {
  modal(
    "Settings",
    "<p>" +
      (screen === "start" ? "Spoolwing" : me) +
      " · Saved on this device</p>" +
      btn(
        "audio",
        db.sound ? "Sound on" : "Sound off",
        db.sound ? "Volume2" : "VolumeX",
      ) +
      btn("motion", db.motion ? "Motion on" : "Reduced motion") +
      btn("instructions", "How to play", "HelpCircle", "teal") +
      (screen !== "start" ? btn("exit", "Return to title", "House") : ""),
  );
}
function help() {
  modal(
    "How to play",
    "<p>Walk with the joystick or WASD. Tap the ramp to fly. Change your outfit in My Courier.</p><p>Steer with the arrows or A and D. Hold Lift or Space to carry wind through a high ring. Find three chests in Treasure Hunt.</p><p>In Studio, choose a piece and tap an empty square. Select a placed piece to move, turn or delete it. Save to keep it. The near edge is the start.</p>" +
      btn("close", "Got it", "Check", "gold"),
  );
}
function profileDialog(create) {
  const list = aliases.filter((n) => (create ? !db.players[n] : db.players[n]));
  modal(
    create ? "Create Account" : "Sign In",
    '<p>Choose a local player name. Anyone using this browser can open it. No email or password is collected.</p><div class="aliaslist">' +
      list.map((n) => btn("name" + n, n)).join("") +
      "</div>" +
      (!list.length
        ? "<p>" +
          (create
            ? "All names are in use."
            : "No profiles on this device yet.") +
          "</p>" +
          btn(
            create ? "signin" : "create",
            create ? "Sign In" : "Create Account",
            "Plus",
            "gold",
          )
        : ""),
  );
}
function snapshot() {
  return { course: clone(state.course), sel: state.sel, tool: state.tool };
}
function remember() {
  undos.push(snapshot());
  if (undos.length > 80) undos.shift();
  redos = [];
}
function plot() {
  dirty = JSON.stringify(state.course) !== JSON.stringify(profile.course);
  state.moving = false;
  updatePlot(state.course, state.sel);
  render();
}
function edit(e) {
  if (screen !== "studio" || sheet.open) return;
  const a = cell(e);
  if (!a) return;
  const [x, z] = a;
  const i = state.course.findIndex((r) => r[0] === x && r[1] === z);
  if (i >= 0) {
    state.sel = i;
    state.tool = state.course[i][2];
  } else if (state.moving && state.sel >= 0) {
    remember();
    const r = state.course[state.sel];
    r[0] = x;
    r[1] = z;
  } else if (state.course.length < 24) {
    remember();
    state.sel = state.course.push([x, z, state.tool, 0]) - 1;
  } else return notify("All 24 pieces are in use. Move or remove one first.");
  ding();
  plot();
}
function persist() {
  profile.course = clone(state.course);
  saveProfile();
  dirty = false;
  notify(
    storeOk ? "Course saved on this device" : "Course saved for this session",
  );
}
const routes = ["beacon", "relay", "treasure", "beacon"];
function fly(mode, options = {}) {
  sheet.close();
  resetInput();
  if (screen !== "flight") returnTo = screen;
  state.f = newFlight(mode, options.course || profile.course, options.wind);
  state.f.carried = options.carried || 0;
  state.f.leg = options.leg || 0;
  state.f.online = !!options.online;
  state.f.intro = 1.3;
  screen = "flight";
  game.className = "flight";
  game.dataset.route = routes[mode];
  render();
  setup("flight", state);
  notify(
    options.wind
      ? "Wind received! Enjoy the extra lift."
      : mode === 2
        ? "Collect three chests. Steer left and right."
        : mode === 3
          ? "Testing your course. Follow the pieces."
          : mode === 0
            ? "Reach 4 of 8 rings. Steer left and right."
            : "Steer through rings. Hold Lift to pass wind.",
  );
}
function resumeScreen() {
  sheet.close();
  resetInput();
  screen = returnTo;
  game.className = screen;
  render();
  setup(screen, state);
}
function pause() {
  modal(
    "Flight paused",
    btn("close", "Resume", "Play", "gold") +
      (!state.f.online ? btn("retry", "Retry", "RotateCcw") : "") +
      btn("return", "Leave flight", "House"),
  );
}
function finish() {
  const f = state.f,
    n = f.count + (f.carried || 0),
    success = f.mode === 3 || n >= (f.mode === 2 ? 3 : f.mode === 0 ? 4 : 1);
  ding(980);
  if (f.online) {
    sendFinish(f);
    return;
  }
  if (f.mode === 1 && f.leg === 0) {
    modal(
      "Handover",
      "<p>" +
        n +
        " gates reached. " +
        (f.earned
          ? "Your next pilot gets a wind boost."
          : "The easy route is open.") +
        "</p>" +
        btn("nextleg", "Fly second leg", "Play", "gold") +
        btn("return", "Leave"),
    );
    return;
  }
  if (f.mode !== 3) {
    if (success) profile.wins[f.mode]++;
    profile.best[f.mode] = Math.max(profile.best[f.mode], n);
    saveProfile();
  }
  modal(
    f.mode === 3
      ? "Test complete"
      : success
        ? "Beacon reached!"
        : "Try another run",
    "<p>" +
      n +
      " " +
      (f.mode === 2 ? "chests collected" : "gates reached") +
      " · " +
      f.age.toFixed(1) +
      " seconds</p>" +
      (success && f.mode !== 3 ? "<p>A new pennant is in Storage.</p>" : "") +
      btn("retry", "Fly again", "RotateCcw", "gold") +
      btn(
        "return",
        returnTo === "studio" ? "Back to Studio" : "Back",
        "ArrowLeft",
      ),
  );
}
function relay() {
  if (room) {
    roomDialog();
    return;
  }
  modal(
    "Island Relay",
    "<p>Fly your course, then pass the next leg to a friend on this device. You can also play both legs yourself.</p>" +
      btn("local", "Pass and play", "Play", "gold") +
      (online ? btn("room", "Private room", "Lock", "teal") : ""),
  );
}
const decorations = [
  "No flags",
  "Sunset flags",
  "Sea flags",
  "Victory pennants",
];
function action(a) {
  const i = Number(a.at(-1));
  if (a !== "audio") ding();
  if (a === "close") {
    if (screen === "flight" && state.f.finished) {
      if (state.f.online) leave();
      resumeScreen();
    } else sheet.close();
  } else if (a === "back") back();
  else if (a === "settings") settings();
  else if (a === "audio" || a === "motion") {
    const k = a === "audio" ? "sound" : "motion";
    db[k] = !db[k];
    write();
    if (db.sound) ding();
    if (screen === "start") render();
    if (sheet.open) settings();
  } else if (a === "instructions") help();
  else if (a === "exit") {
    if (screen === "studio" && dirty)
      return modal(
        "Save before leaving?",
        btn("saveexit", "Save and leave", "Save", "gold") +
          btn("losestudio", "Discard edits"),
      );
    go("start");
  } else if (a === "saveexit" || a === "losestudio") {
    if (a === "saveexit") persist();
    go("start");
  } else if (a === "campaign") location.assign("campaign.html");
  else if (a === "guest") enter("Guest");
  else if (a === "signin" || a === "create") profileDialog(a === "create");
  else if (a.startsWith("name") && aliases.includes(a.slice(4)))
    enter(a.slice(4));
  else if (["courier", "island", "studio", "explore"].includes(a)) go(a);
  else if (a === "jump") {
    if (state.jump === 0) turn = 0.01;
  } else if (a === "left" || a === "right")
    state.angle += a === "left" ? -0.72 : 0.72;
  else if (a.startsWith("item") || a.startsWith("colour")) {
    if (a.startsWith("item")) state.item = i;
    else state.look[state.item] = i;
    setup(screen, state);
    render();
  } else if (a === "wear") {
    profile.look = state.look.slice();
    saveProfile();
    back();
    notify("Look saved");
  } else if (a.startsWith("tab")) {
    tab = i;
    render();
  } else if (a.startsWith("fav")) {
    profile.favs = profile.favs.includes(i)
      ? profile.favs.filter((x) => x !== i)
      : profile.favs.concat(i);
    saveProfile();
    render();
  } else if (a.startsWith("game")) {
    if (i === 1) relay();
    else if (i === 2)
      modal(
        "Treasure Hunt",
        (online
          ? "<p>Find three chests on a solo run, or take turns in a private room.</p>"
          : "<p>Collect three treasure chests before you reach the lighthouse.</p>") +
          btn("treasure", "Solo flight", "Play", "gold") +
          (online ? btn("room", "Private room", "Lock") : ""),
      );
    else fly(i);
  } else if (a === "treasure") fly(2);
  else if (a === "local") fly(1);
  else if (a === "nextleg")
    fly(1, {
      course: starter(),
      leg: 1,
      wind: state.f.earned,
      carried: state.f.count,
    });
  else if (a === "fly") fly(0);
  else if (a === "pause") pause();
  else if (a === "return") {
    if (state.f.online) leave();
    resumeScreen();
  } else if (a === "retry")
    fly(state.f.mode, {
      course: state.f.mode === 3 ? state.course : profile.course,
    });
  else if (a === "storage")
    modal(
      "Storage",
      "<p>" +
        games
          .map(
            (n, j) =>
              n +
              " · " +
              profile.wins[j] +
              " pennants · best " +
              profile.best[j],
          )
          .join("<br>") +
        "</p>" +
        btn("decorate", "Decorate", "Paintbrush", "gold"),
    );
  else if (a === "house")
    modal(
      "My Cottage",
      "<p>" +
        me +
        " · " +
        decorations[profile.decor] +
        "</p>" +
        btn("courier", "My Courier", "Shirt", "teal") +
        btn("storage", "Storage", "Box") +
        btn("decorate", "Decorate", "Paintbrush", "gold"),
    );
  else if (a === "decorate")
    modal(
      "Decorate",
      "<p>Choose a garland for the garden.</p>" +
        decorations
          .map((n, j) =>
            btn(
              "decor" + j,
              n,
              j === profile.decor ? "Check" : "",
              j === profile.decor ? "gold" : "",
            ),
          )
          .join(""),
    );
  else if (a.startsWith("decor")) {
    if (i === 3 && !profile.wins.some(Boolean))
      return modal(
        "Victory pennants",
        "<p>Complete a flight to earn your first pennant.</p>" +
          btn("fly", "Fly", "Send", "gold"),
      );
    profile.decor = i;
    saveProfile();
    sheet.close();
    render();
  } else if (a.startsWith("part")) {
    state.tool = i;
    state.sel = -1;
    plot();
  } else if (a === "undo" || a === "redo") {
    const from = a === "undo" ? undos : redos,
      to = from === undos ? redos : undos;
    if (from.length) {
      to.push(snapshot());
      Object.assign(state, from.pop());
      plot();
    }
  } else if (a === "move") {
    state.moving = !state.moving;
    render();
    if (state.moving) notify("Choose an empty square");
  } else if (a === "delete" || a === "rotate") {
    if (state.sel < 0) return;
    remember();
    if (a === "rotate") {
      const r = state.course[state.sel];
      r[3] = (r[3] + 1) % 4;
    } else {
      state.course.splice(state.sel, 1);
      state.sel = -1;
    }
    plot();
  } else if (a === "save") persist();
  else if (a === "saveleave" || a === "discard") {
    if (a === "saveleave") persist();
    dirty = false;
    sheet.close();
    back();
  } else if (a === "test") fly(3, { course: state.course });
  else if (a === "room") online ? roomDialog() : relay();
  else if (a === "join" || a === "host") connect(a);
  else if (a === "leave") {
    leave();
    sheet.close();
    render();
  } else if (a === "run" || a === "hunt") sync(a);
  else if (a === "endroom") {
    resumeScreen();
    roomDialog();
  }
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("button[data-do]");
  if (b && !b.disabled) action(b.dataset.do);
});
$("#world").addEventListener("click", edit);
sheet.addEventListener("cancel", (e) => {
  if (screen === "flight" && state.f.finished) {
    e.preventDefault();
    action("close");
  }
});
document.addEventListener("keydown", (e) => {
  if (sheet.open) return;
  if (e.key === "Escape") {
    e.preventDefault();
    back();
    return;
  }
  if (e.code === "Space" && screen === "harbour") {
    e.preventDefault();
    if (!e.repeat) action("jump");
  }
  if (e.code === "Space" && screen === "flight") e.preventDefault();
  pressed[e.code] = true;
});
document.addEventListener("keyup", (e) => delete pressed[e.code]);
window.addEventListener("blur", resetInput);
document.addEventListener("visibilitychange", () => {
  if (document.hidden && screen === "flight" && !sheet.open) pause();
});
ui.addEventListener("pointerdown", (e) => {
  const b = e.target.closest(
    ".stick,[data-do=west],[data-do=east],[data-do=lift]",
  );
  if (!b) return;
  b.setPointerCapture(e.pointerId);
  if (b.classList.contains("stick")) {
    joystick = e.pointerId;
    stick(e);
  } else touch[e.pointerId] = b.dataset.do;
});
function stick(e) {
  if (joystick !== e.pointerId) return;
  const el = $(".stick");
  if (!el) return;
  const r = el.getBoundingClientRect(),
    x = (e.clientX - r.left - r.width / 2) / (r.width * 0.38),
    y = (e.clientY - r.top - r.height / 2) / (r.height * 0.38),
    f = Math.max(1, Math.hypot(x, y));
  touch.x = x / f;
  touch.y = y / f;
  el.firstChild.style.transform =
    "translate(" + touch.x * 77 + "%," + touch.y * 77 + "%)";
}
ui.addEventListener("pointermove", stick);
for (const type of ["pointerup", "lostpointercapture", "pointercancel"])
  ui.addEventListener(type, (e) => {
    delete touch[e.pointerId];
    if (joystick === e.pointerId) {
      joystick = null;
      touch.x = touch.y = 0;
      if ($(".stick i")) $(".stick i").style.transform = "none";
    }
  });
let last = 0;
function loop(now) {
  const dt = Math.min(0.21, (now - last) / 1000);
  last = now;
  if (!sheet.open) {
    const controls = Object.values(touch);
    const dir =
      Number(
        !!(pressed.KeyD || pressed.ArrowRight || controls.includes("east")),
      ) -
      Number(
        !!(pressed.KeyA || pressed.ArrowLeft || controls.includes("west")),
      );
    if (screen === "harbour") {
      const p = state.p,
        x = touch.x || dir,
        z =
          -touch.y ||
          Number(!!(pressed.KeyW || pressed.ArrowUp)) -
            Number(!!(pressed.KeyS || pressed.ArrowDown));
      p.x = Math.max(0.18, Math.min(0.82, p.x + x * dt * 0.33));
      p.z = Math.max(-0.06, Math.min(0.95, p.z + z * dt * 0.7));
      state.walk = !!(x || z);
      state.heading = x * -0.86;
      if (turn) {
        turn += dt * 4.6;
        if (turn > Math.PI) turn = 0;
        state.jump = Math.sin(turn) * 1.37;
      }
    } else if (screen === "flight") {
      const f = state.f;
      if (f.intro > 0) f.intro -= dt;
      else if (!f.finished) {
        const hits = advance(
          f,
          dt,
          dir,
          pressed.Space || pressed.ArrowUp || controls.includes("lift"),
        );
        if (hits.length) ding(780 + f.count * 66);
        if (f.finished) finish();
      }
      $("#score").textContent =
        (f.mode === 3 ? "Test flight" : games[f.mode]) +
        " · " +
        f.count +
        (f.mode === 2
          ? " / 9 chests"
          : f.mode === 0
            ? " / 8 rings"
            : " gates") +
        (f.earned ? " · Wind ready" : "");
      $("progress").value = f.d / exitDistance(f.mode);
    }
    if (!["start", "explore"].includes(screen))
      draw(state, db.motion ? now / 1000 : 0);
  }
  requestAnimationFrame(loop);
}
window.addEventListener("resize", () => {
  resize();
  names();
});

// Room codes are temporary capabilities. All identity and course data stay
// in memory on the server. No arbitrary names or chat are accepted.
// GitHub Pages serves static files only. Keep the relay on this device.
const online =
  location.protocol.startsWith("http") &&
  !location.hostname.endsWith(".github.io");
let pending = null,
  queued = null,
  lastDone = "";
function roomDialog() {
  if (!online) return relay();
  if (room) {
    modal(
      "Private room",
      "<p>Share this code with trusted players on the same server.</p><strong>" +
        room.code +
        '</strong><p id="roster"></p>' +
        (room.host
          ? btn("run", "Start relay", "Play", "gold") +
            btn("hunt", "Team treasure hunt", "Box")
          : "<p>Waiting for the host to launch.</p>") +
        btn("leave", "Leave room"),
    );
    roster();
  } else
    modal(
      "Fly together",
      "<p>Take turns on this device. Your first flight can pass wind to the next pilot.</p>" +
        btn("local", "Pass and play", "Play", "gold") +
        "<p>Use a private server room for 2–4 pilots.</p>" +
        btn("host", "Create room", "Lock", "teal") +
        '<input id="code" aria-label="Room code" autocomplete="off" maxlength="8" placeholder="Room code">' +
        btn("join", "Join room", "Plus") +
        '<p id="roomerror" role="alert"></p>',
    );
}
function roster() {
  if ($("#roster") && room)
    $("#roster").textContent = room.players
      .map((p) => aliases[p.id] + (p.id === room.id ? " (you)" : ""))
      .join(" · ");
}
async function request(action, extras = {}) {
  const response = await fetch("./room", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      action,
      code: room?.code,
      token: room?.token,
      ...state.p,
      jump: state.jump,
      look: profile.look,
      course: profile.course,
      ...extras,
    }),
    signal: AbortSignal.timeout(6500),
  });
  if (!response.headers.get("Content-Type")?.includes("application/json"))
    throw Error("This host has no room server. Choose Pass and play.");
  const data = await response.json();
  if (data.error) throw Error(data.error);
  return data;
}
async function connect(action) {
  if (roomBusy) return;
  roomBusy = true;
  const version = ++reqVersion;
  try {
    const result = await request(action, {
      code: $("#code").value.trim().toUpperCase(),
    });
    if (version !== reqVersion) return;
    room = result;
    room.count = room.players.length;
    state.p.x = 0.32 + room.id * 0.12;
    state.peers = [];
    if (screen !== "harbour") {
      history = ["start"];
      go("harbour", false);
    }
    names();
    roomDialog();
  } catch (e) {
    if ($("#roomerror")) $("#roomerror").textContent = e.message;
  } finally {
    roomBusy = false;
  }
}
function leave() {
  reqVersion++;
  if (room) request("leave").catch(() => {});
  room = null;
  state.peers = sample;
  pending = null;
  queued = null;
  runId = "";
  activeLeg = -1;
}
async function sync(action = "poll") {
  if (!room) return;
  if (roomBusy) {
    if (action === "run" || action === "hunt") queued = action;
    return;
  }
  const version = reqVersion;
  roomBusy = true;
  try {
    const result = await request(pending ? "finish" : action, pending || {});
    if (version !== reqVersion) return;
    const promoted = !room.host && result.host;
    room = result;
    room.count = result.players.length;
    if (promoted && $("#roster")) roomDialog();
    state.peers = result.players
      .filter((p) => p.id !== room.id)
      .map((p) => ({ ...p, name: aliases[p.id] }));
    names();
    roster();
    const g = room.game;
    if (!g) {
      if (runId && screen === "flight" && state.f.online) {
        pending = null;
        resumeScreen();
        notify("Crew changed. Start a new relay.");
      }
      runId = "";
      return;
    }
    if (g.done) {
      if (g.id === runId && lastDone !== g.id) {
        lastDone = g.id;
        pending = null;
        const success = g.mode === 1 ? g.total > 0 : g.total >= 3;
        if (success) profile.wins[g.mode]++;
        profile.best[g.mode] = Math.max(profile.best[g.mode], g.total);
        saveProfile();
        modal(
          "Team flight complete",
          "<p>" +
            g.total +
            " " +
            (g.mode === 1 ? "gates" : "chests") +
            " together. " +
            (success ? "Pennant earned!" : "Try again to earn a pennant.") +
            "</p>" +
            btn("endroom", "Back to crew", "Check", "gold"),
        );
      }
      return;
    }
    if (g.id !== runId || g.leg !== activeLeg) {
      if (screen === "studio" && dirty) persist();
      pending = null;
      runId = g.id;
      activeLeg = g.leg;
      if (screen !== "flight") {
        returnTo = "harbour";
        history = ["start"];
        state.look = profile.look.slice();
      }
      if (g.players[g.leg] === room.id) {
        fly(g.mode, {
          online: true,
          leg: g.leg,
          wind: g.wind,
          course: g.legs[g.leg],
        });
        returnTo = "harbour";
      } else {
        if (screen !== "flight") {
          screen = "flight";
          game.className = "flight";
          game.dataset.route = routes[g.mode];
          ui.innerHTML = "";
          state.f = { online: true, finished: true };
        }
        modal(
          "Team flight",
          "<p>Leg " +
            (g.leg + 1) +
            " of " +
            g.players.length +
            " · " +
            aliases[g.players[g.leg]] +
            " is flying. Your turn starts automatically.</p>" +
            btn("return", "Leave flight"),
        );
      }
    }
  } catch (e) {
    if (version === reqVersion) {
      if (action === "poll") {
        leave();
        if (screen === "flight" && state.f.online) resumeScreen();
        sheet.close();
        names();
        notify("Room disconnected. You can keep playing solo.");
      } else
        modal(
          "Private room",
          "<p>Invite another pilot and wait for the current flight to finish.</p>" +
            btn("room", "Back to room"),
        );
    }
  } finally {
    roomBusy = false;
    if (queued) {
      const next = queued;
      queued = null;
      sync(next);
    }
  }
}
function sendFinish(f) {
  pending = { id: runId, leg: f.leg, score: f.count, wind: f.earned };
  modal("Passing the ribbon", "<p>Sending your result to the crew…</p>");
  sync();
}
setInterval(() => {
  if (room) sync();
}, 400);
go("start", false);
requestAnimationFrame(loop);
