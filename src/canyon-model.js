import { clamp, delta, dist } from "./valley-model.js";
const { sin, cos, atan2, hypot, abs, exp, min, max } = Math;
export const names = [
  "Out of the depot",
  "Field supplies",
  "Sandstone climb",
  "Rockfall rescue",
  "High crossing",
  "Generator pickup",
  "Restore power",
  "Signal ridge",
  "Sunset rally",
  "Homecoming",
];
export const vehicles = {
  scout: { top: 26, accel: 7.4, turn: 1.32, off: 0.76, tow: 0.7 },
  viper: { top: 35, accel: 9, turn: 1.62, off: 0.86, tow: 0.59 },
  hauler: { top: 23, accel: 6.5, turn: 1.18, off: 0.88, tow: 0.94 },
};
// A closed mountain road. Heights, wheel contacts, route guide and map use the same centreline.
const nodes = [
  [-245, 183, 10],
  [-256, 105, 11],
  [-226, 38, 12],
  [-228, -31, 13],
  [-301, -90, 22],
  [-320, -166, 34],
  [-276, -243, 47],
  [-200, -265, 48],
  [-122, -225, 39],
  [-72, -211, 35],
  [0, -211, 35],
  [73, -211, 35],
  [144, -212, 32],
  [205, -270, 28],
  [279, -231, 23],
  [314, -142, 15],
  [259, -62, 12],
  [187, -31, 11],
  [145, 36, 11],
  [190, 100, 22],
  [262, 129, 35],
  [301, 202, 46],
  [246, 272, 43],
  [155, 271, 35],
  [94, 222, 24],
  [54, 210, 21],
  [0, 210, 21],
  [-63, 210, 21],
  [-123, 250, 18],
  [-196, 256, 13],
];
export const per = 24;
const interpolate = (a, b, c, d, t) =>
  b +
  0.5 *
    t *
    (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a)));
const count = nodes.length * per;
export const track = Array.from({ length: count }, (_, i) => {
  const j = Math.floor(i / per),
    t = (i % per) / per;
  const value = (k) =>
    interpolate(
      ...[-1, 0, 1, 2].map(
        (n) => nodes[(j + n + nodes.length) % nodes.length][k],
      ),
      t,
    );
  return { x: value(0), z: value(1), y: value(2) };
});
export const point = (i) => track[((i % count) + count) % count];
for (let i = 0; i < count; i++) {
  const a = point(i - 1),
    b = point(i + 1),
    m = point(i);
  m.i = i;
  m.h = atan2(b.x - a.x, a.z - b.z);
  m.grade = (b.y - a.y) / dist(a, b);
  m.length = dist(m, b);
}
const mark = (node, id, title, action = "") => ({
  ...point(node * per),
  id,
  title,
  action,
});
export const route = [
  mark(1, 0, "Pass the depot flags"),
  mark(2, 1, "Follow the road to the station"),
  mark(3, 1, "Collect the repair kit", "Load kit"),
  mark(4, 2, "Climb the gravel bend"),
  mark(5, 2, "Clear the second hairpin"),
  mark(6, 2, "Reach the rim"),
  mark(7, 3, "Clear the fallen boulder", "Attach winch"),
  mark(8, 4, "Descend to Copper Bridge"),
  mark(10, 4, "Cross the gorge"),
  mark(12, 4, "Pass the east tower"),
  mark(13, 5, "Collect the mobile generator", "Hitch trailer"),
  mark(14, 6, "Tow it past the cliffs"),
  mark(15, 6, "Follow the sand track"),
  mark(16, 6, "Reach the pump station"),
  mark(17, 6, "Connect the generator", "Restore power"),
  mark(18, 7, "Follow the river"),
  mark(19, 7, "Climb towards the relay"),
  mark(20, 7, "Take the high road"),
  mark(21, 7, "Switch on the radio mast", "Light beacon"),
  mark(22, 8, "Line up for the 55-second rally", "Start rally"),
  mark(23, 8, "Pass the ridge flags"),
  mark(24, 8, "Turn towards the river"),
  mark(26, 8, "Cross Ribbon Bridge"),
  mark(28, 8, "Beat the clock at the finish"),
  mark(29, 9, "Return to the depot"),
  mark(30, 9, "Park in the service bay", "Park"),
];
export const race = 19,
  limit = 55;
export const done = (s) => s.index === route.length;
export const goal = (s) => (s.free ? null : route[s.index]);
export const racing = (s) => !s.free && s.index > race && goal(s)?.id === 8;
export const towing = (s) => !s.free && s.index >= 11 && s.index <= 14;
export const clear = (s) => s.free || s.index > 6;
export const winchTarget = (wear) =>
  wear.cable === "steel" ? 0.224 : wear.cable === "auto" ? 0.168 : 0.132;
export const tension = (s) => 0.5 + 0.48 * sin(s.pull * 2.35 - 1.57);
export function nearest(x, z, hint) {
  let best = Infinity,
    k = 0;
  const local = hint != null,
    from = local ? hint - 14 : 0,
    to = local ? hint + 14 : count - 1;
  for (let i = from; i <= to; i++) {
    const a = point(i),
      ds = (a.x - x) ** 2 + (a.z - z) ** 2;
    if (ds < best) {
      k = a.i;
      best = ds;
    }
  }
  if (local && best > 144) return nearest(x, z);
  let a = point(k),
    b = point(k + 1);
  if ((x - a.x) * sin(a.h) - (z - a.z) * cos(a.h) < 0) {
    b = a;
    a = point(k - 1);
  }
  const dx = b.x - a.x,
    dz = b.z - a.z,
    f = clamp(((x - a.x) * dx + (z - a.z) * dz) / (dx * dx + dz * dz), 0, 1);
  const cx = a.x + f * dx,
    cz = a.z + f * dz;
  return {
    i: k,
    d: hypot(x - cx, z - cz),
    h: a.h + delta(b.h - a.h) * f,
    y: a.y + f * (b.y - a.y),
    grade: a.grade,
  };
}
const ramp = (t) => clamp(t, 0, 1) ** 2 * (3 - 2 * clamp(t, 0, 1));
export function land(x, z, n = nearest(x, z)) {
  const a = abs(x);
  const local =
    12 +
    3.4 * sin(x * 0.035) * cos(z * 0.039) +
    1.1 * sin((x + z) * 0.112) +
    0.31 * cos(z * 0.36 - x * 0.22);
  const y = n.y + (local - n.y) * ramp((n.d - 11) / 89);
  return -4 + (y + 4) * ramp((a - 26) / 27);
}
export function height(x, z, n = nearest(x, z)) {
  return n.d < 7.6 ? n.y + 0.15 : land(x, z, n);
}
export function surface(x, n) {
  if (n.d > 7.35) return "Sand";
  if (abs(x) < 55) return "Bridge";
  if ((n.i >= 3 * per && n.i < 9 * per) || (n.i >= 18 * per && n.i < 22 * per))
    return "Gravel";
  if (n.i >= 14 * per && n.i < 17 * per) return "Sand";
  return "Asphalt";
}
export const mesas = [
  [-349, 113, 49, 98],
  [-129, 83, 43, 64],
  [-140, -110, 48, 103],
  [-400, -131, 42, 109],
  [-254, -365, 59, 128],
  [210, -140, 32, 79],
  [379, -244, 48, 146],
  [289, 37, 40, 103],
  [115, 142, 39, 94],
  [369, 252, 40, 131],
  [224, 377, 62, 103],
  [-205, 357, 44, 123],
  [-70, -16, 18, 79],
  [-361, 272, 46, 117],
];
export const camp = [2, 3, 13, 17, 21, 29].map((i, j) => {
  const p = point(i * per),
    side = j % 2 ? 1 : -1;
  return {
    x: p.x + cos(p.h) * 19 * side,
    z: p.z + sin(p.h) * 19 * side,
    h: p.h + (side < 0 ? Math.PI : 0),
    i,
  };
});
const rock = point(7 * per + 5);
export function passable(s, x, z, n) {
  if (abs(z) > 377 || abs(x) > 402 || (abs(x) < 54 && n.d > 5.65)) return false;
  if (!clear(s) && hypot(x - rock.x, z - rock.z) < 5.1) return false;
  if (n.d < 8) return true;
  return (
    mesas.every(([a, b, r]) => hypot(a - x, b - z) > r + 2) &&
    camp.every((c) => hypot(c.x - x, c.z - z) > 9)
  );
}
function pose(p) {
  return {
    x: p.x,
    z: p.z,
    y: p.y + 0.15,
    h: p.h,
    v: 0,
    turn: 0,
    roll: 0,
    pitch: Math.atan(p.grade),
    spin: 0,
    hitch: p.h,
    road: surface(p.x, { d: 0, i: p.i }),
    blocked: false,
    i: p.i,
    slide: 0,
  };
}
export function fresh(old = {}) {
  const index = Number.isInteger(old.index)
    ? clamp(old.index, 0, route.length)
    : 0;
  const s = {
    index,
    cleared: max(
      route[index]?.id ?? 10,
      Number.isInteger(old.cleared) ? clamp(old.cleared, 0, 10) : 0,
    ),
    best:
      Number.isFinite(old.best) && old.best > 0 && old.best <= limit
        ? old.best
        : 0,
    free: false,
  };
  recover(s);
  return s;
}
export function recover(s, notice = "") {
  if (racing(s)) s.index = race;
  s.p = pose(s.free || !s.index || done(s) ? point(0) : route[s.index - 1]);
  s.pull = null;
  s.hits = 0;
  s.time = 0;
  s.notice = notice;
  s.dirty = true;
}
export function explore(s, toggle) {
  s.free = toggle;
  recover(s);
}
export const ready = (s) =>
  !!goal(s)?.action && dist(goal(s), s.p) < 9 && abs(s.p.v) < 1.5;
function advance(s) {
  const g = goal(s);
  if (g.action) s.p.v = 0;
  s.index++;
  s.dirty = true;
  const next = goal(s)?.id ?? 10;
  if (next !== g.id) {
    if (g.id === 8) s.best = s.best ? min(s.best, s.time) : s.time;
    s.prize = { id: g.id, first: s.cleared < next };
    s.cleared = max(s.cleared, next);
  }
}
export function act(s, w) {
  if (!ready(s)) return false;
  if (goal(s).id === 3) {
    if (s.pull === null) {
      s.pull = 0;
      return true;
    }
    if (abs(tension(s) - 0.5) > winchTarget(w)) {
      s.notice = "Wait for the green zone";
      return false;
    }
    s.hits++;
    s.pull = 0;
    if (s.hits < (w.cable === "auto" ? 1 : 2)) return true;
    s.pull = null;
  }
  advance(s);
  return true;
}
function target(goal, n, v) {
  let i = n.i,
    left = 7 + abs(v) * 0.61;
  for (let j = 0; j < 13 && left > 0; j++) {
    if (i === goal.i && goal.action) return goal;
    left -= point(i).length;
    i = (i + 1) % count;
  }
  return point(i);
}
const relax = (v, to, rate, dt) => v + (to - v) * (1 - exp(-rate * dt));
export function step(s, input, w, dt) {
  if (done(s) && !s.free) return;
  if (s.pull !== null) {
    s.pull += dt;
    return;
  }
  if (racing(s) && (s.time += dt) > limit) {
    recover(s, "Time up · Try the rally again");
    return;
  }
  const g = goal(s),
    p = s.p,
    car = vehicles[w.rig] || vehicles.scout,
    n = nearest(p.x, p.z, p.i);
  const guided = input.guide && g && !input.turn && input.thrust >= 0;
  const d = g ? dist(p, g) : Infinity;
  const aim = guided ? target(g, n, p.v) : null;
  const error = guided ? delta(atan2(aim.x - p.x, p.z - aim.z) - p.h) : 0;
  const steer = guided ? clamp(error * 3.7, -1, 1) : input.turn;
  p.turn = relax(p.turn, steer, w.shocks === "raceKit" ? 8 : 5.8, dt);
  const sand = p.road === "Sand",
    loose = p.road === "Gravel",
    tow = towing(s);
  const grip = sand
    ? w.tread === "paddle"
      ? 0.99
      : car.off
    : loose
      ? w.tread === "stone"
        ? 1
        : 0.85
      : 1;
  let wanted =
    input.thrust *
    (input.thrust < 0 ? 6 : car.top * grip * (tow ? car.tow : 1));
  if (guided && input.thrust > 0) {
    const curve = abs(delta(point(n.i + 6).h - n.h));
    wanted = min(
      wanted,
      abs(error) > 0.52 ? 5 : 28,
      27 - 17 * min(1, curve),
      g.action ? Math.sqrt(max(0, (d - 3) * 10)) : 35,
    );
    if (g.action && d < 3.4) wanted = 0;
  }
  const incline =
    height(
      p.x + sin(p.h),
      p.z - cos(p.h),
      nearest(p.x + sin(p.h), p.z - cos(p.h), n.i),
    ) - p.y;
  const drag = clamp(incline, -0.4, 0.4) * 9.81 * min(1, abs(p.v) / 3);
  const accel = clamp(
    (wanted - p.v) * 2,
    -(w.shocks === "raceKit" ? 12 : 9.6),
    car.accel * grip * (tow ? 0.76 : 1),
  );
  p.v = clamp(p.v + (accel - drag) * dt, -6.5, car.top + 3);
  if (abs(wanted) < 0.1 && abs(p.v) < 0.1) p.v = 0;
  const rate =
    car.turn *
    min(1, abs(p.v) * 0.19) *
    (p.v < 0 ? -1 : 1) *
    (0.7 + 0.3 * grip);
  p.h = delta(p.h + p.turn * rate * dt);
  p.slide = relax(
    p.slide,
    p.turn * abs(p.v) * (0.003 + (1 - grip) * 0.022),
    4.7,
    dt,
  );
  const x = p.x + sin(p.h - p.slide) * p.v * dt,
    z = p.z - cos(p.h - p.slide) * p.v * dt;
  const next = nearest(x, z, n.i),
    y = height(x, z, next);
  p.blocked = !passable(s, x, z, next) || abs(y - p.y) > 0.58;
  if (p.blocked) {
    p.v = 0;
    p.slide = 0;
    return;
  }
  p.x = x;
  p.z = z;
  p.y = y;
  p.i = next.i;
  p.spin -= (p.v * dt) / 0.57;
  p.road = surface(x, next);
  p.roll = relax(
    p.roll,
    clamp(p.turn * p.v * 0.012, -0.19, 0.19) *
      (w.shocks === "comfort" ? 0.48 : 1),
    4.4,
    dt,
  );
  p.pitch = relax(p.pitch, Math.atan(incline) + accel * 0.004, 7, dt);
  p.hitch = delta(
    p.hitch + (clamp(delta(p.h - p.hitch), -0.72, 0.72) * abs(p.v) * dt) / 4.4,
  );
  if (g && !g.action && dist(p, g) < 10) advance(s);
}
