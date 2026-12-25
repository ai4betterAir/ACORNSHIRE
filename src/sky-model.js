// SI units. Heading 0 points north (-Z). y is wheel height above runway datum.
import { clamp, delta, dist } from "./valley-model.js";
const { sin, cos, abs, atan2, exp, tan, hypot } = Math;
export const missions = [
  "First departure",
  "Ridge climb",
  "Observatory survey",
  "Thermal lift",
  "Balloon slalom",
  "Mountain post",
  "Through the pass",
  "Glacier dash",
  "Line up",
  "Touch down",
];
const gate = (id, x, z, y, title, action = "", r = 25) => ({
  id,
  x,
  z,
  y,
  title,
  action,
  r,
});
export const route = [
  gate(0, 0, 178, 31, "Lift off through the gold hoop"),
  gate(1, 0, 0, 78, "Climb over the lake"),
  gate(1, -46, -171, 114, "Cross the pine ridge"),
  gate(2, -148, -331, 140, "Photograph the observatory", "Take photo", 67),
  gate(3, -352, -402, 177, "Enter the rising air"),
  gate(3, -518, -301, 205, "Ride the thermal up"),
  gate(4, -605, -113, 170, "Bank past the red balloon"),
  gate(4, -545, 80, 155, "Turn at the striped balloon"),
  gate(4, -402, 211, 137, "Leave the balloon field"),
  gate(5, -177, 199, 144, "Deliver the weather kit", "Drop parcel", 64),
  gate(6, 50, 86, 113, "Follow the river down"),
  gate(6, 228, -103, 88, "Fly through the stone arch"),
  gate(7, 390, -221, 117, "Cross the start line"),
  gate(7, 560, -139, 155, "Race past the glacier"),
  gate(7, 616, 78, 184, "Clear the high gate"),
  gate(7, 562, 287, 150, "Bank towards the valley"),
  gate(7, 444, 480, 116, "Beat the 48-second clock"),
  gate(8, 237, 653, 86, "Descend to the approach"),
  gate(8, 59, 680, 62, "Turn north for the runway", "", 31),
  gate(8, 0, 550, 38, "Prepare to land", "Lower flaps", 56),
  gate(9, 0, 433, 15, "Follow the landing lights", "", 19),
  gate(9, 0, 315, 0, "Land and brake to a stop"),
];
export const raceStart = 12,
  final = route.length - 1,
  limit = 48;
export const done = (s) => s.index === route.length;
export const racing = (s) =>
  !s.free && s.index > raceStart && route[s.index]?.id === 7;
export const goal = (s) => (s.free ? null : route[s.index]);
export const landing = (s) => s.index >= final - 1 && !s.free && !done(s);
const start = { x: 0, z: 352, y: 0 };
export const runway = (x, z) => abs(x) <= 17 && z >= 144 && z <= 402;
export const frames = {
  lark: { max: 42, stall: 16, roll: 1, climb: 1, accel: 7.4 },
  biplane: { max: 36, stall: 13, roll: 1.18, climb: 1.1, accel: 6.9 },
  kestrel: { max: 54, stall: 19, roll: 0.93, climb: 1.09, accel: 9 },
};
export function specs(w) {
  const a = frames[w.aircraft] || frames.lark;
  return {
    ...a,
    max: a.max + (w.engine === "speed" ? 5 : 0),
    accel: a.accel * (w.engine === "torque" ? 1.32 : 1),
    stall: a.stall * (w.foil === "lift" ? 0.87 : 1),
    roll: a.roll * (w.foil === "sport" ? 1.27 : 1),
  };
}
// Distance to the flight corridor limits terrain under the route.
export function corridor(x, z) {
  let height = 500;
  let last = start;
  for (const g of route) {
    const a = g.x - last.x,
      b = g.z - last.z,
      k = clamp(((x - last.x) * a + (z - last.z) * b) / (a * a + b * b), 0, 1);
    const dx = x - last.x - a * k,
      dz = z - last.z - b * k;
    const h = last.y + (g.y - last.y) * k;
    height = Math.min(
      height,
      h - 67 + Math.max(0, Math.sqrt(dx * dx + dz * dz) - 54) * 1.1,
    );
    last = g;
  }
  return height;
}
export const peaks = [
  [-237, -360, 135, 142],
  [-392, -114, 166, 161],
  [-151, -666, 296, 237],
  [233, -520, 314, 258],
  [490, -435, 281, 185],
  [814, 121, 347, 201],
  [338, 253, 149, 174],
  [233, 372, 139, 106],
  [-355, 519, 192, 229],
  [-828, -143, 334, 248],
  [-676, 374, 247, 195],
  [-579, -662, 292, 195],
  [781, 506, 325, 192],
  [316, 916, 267, 228],
  [-204, 934, 302, 226],
];
export function terrain(x, z) {
  const valley =
    9 +
    11 * sin(x * 0.019 + z * 0.01) +
    8 * cos(z * 0.028) +
    4 * sin(x * 0.032 + z * 0.016);
  let h = valley;
  for (const [a, b, y, r] of peaks) {
    const u = (x - a) / r,
      v = (z - b) / r,
      k = u * u + v * v;
    if (k > 1.9) continue;
    const noise =
      sin(x * 0.053 + z * 0.043) +
      0.6 * Math.sin(z * 0.122 - x * 0.076) +
      0.42 * Math.cos(x * 0.16 + z * 0.16);
    h = Math.max(h, y * (1 - Math.sqrt(k) * (0.86 + 0.095 * noise)));
  }
  h -= Math.max(0, 1 - ((x + 24) / 184) ** 2 - ((z + 2) / 137) ** 2) * 48;
  h = Math.max(-18, Math.min(h, corridor(x, z)));
  const edge = Math.max(abs(x) - 42, abs(z - 278) - 167);
  return h * clamp(edge / 54, 0, 1);
}
function pose(p = start, h = 0) {
  return {
    x: p.x,
    y: p.y,
    z: p.z,
    h,
    v: p.y ? 28 : 0,
    bank: 0,
    pitch: 0,
    vs: 0,
    ground: !p.y,
    stall: false,
    power: 0,
    wind: 0,
    thermal: 0,
  };
}
export function fresh(old = {}) {
  const index = Number.isInteger(old.index)
    ? clamp(old.index, 0, route.length)
    : 0;
  const s = {
    index,
    cleared: Math.max(
      route[index]?.id ?? 10,
      Number.isInteger(old.cleared) ? clamp(old.cleared, 0, 10) : 0,
    ),
    best: old.best > 0 && old.best <= limit ? Number(old.best) : 0,
    landingRate: Number.isFinite(old.landingRate)
      ? clamp(old.landingRate, 0, 5)
      : null,
    free: false,
    time: 0,
    clock: 0,
    p: pose(),
    drop: null,
  };
  recover(s);
  return s;
}
export function recover(s, reason = "") {
  if (racing(s)) s.index = raceStart;
  const g = goal(s),
    prev = g && s.index ? route[s.index - 1] : start;
  s.p = pose(prev, g ? atan2(g.x - prev.x, prev.z - g.z) : 0);
  if (landing(s)) {
    s.p.v = 23;
    s.p.pitch = -0.15;
    s.p.vs = -3.4;
  }
  s.time = 0;
  s.drop = null;
  s.flash = 0;
  s.dirty = true;
  s.notice = reason;
}
export function freeFlight(s, free) {
  s.free = free;
  recover(s);
}
function advance(s) {
  const g = goal(s);
  s.index++;
  s.dirty = true;
  const next = goal(s)?.id ?? 10;
  if (next !== g.id) {
    if (g.id === 7) s.best = s.best ? Math.min(s.best, s.time) : s.time;
    s.prize = { id: g.id, first: s.cleared < next };
    s.cleared = Math.max(s.cleared, next);
  }
}
export function canAct(s) {
  const g = goal(s);
  return (
    !!g?.action &&
    dist(s.p, g) < g.r &&
    abs(s.p.y - g.y) < (g.id === 8 ? 18 : 33)
  );
}
export function interact(s) {
  if (!canAct(s)) return false;
  const g = goal(s);
  if (g.id === 2) s.flash = 0.48;
  if (g.id === 5) s.drop = { from: { ...s.p }, age: 0 };
  advance(s);
  return true;
}
export const range = (p, g) => hypot(p.x - g.x, p.y - g.y, p.z - g.z);
const approach = (a, b, k, dt) => a + (b - a) * (1 - exp(-k * dt));
export function step(s, input, w, dt) {
  const p = s.p,
    g = goal(s),
    a = specs(w),
    land = landing(s);
  if (done(s) && !s.free) return;
  s.clock += dt;
  s.flash = Math.max(0, s.flash - dt);
  if (s.drop && (s.drop.age += dt) > 6) s.drop = null;
  if (racing(s) && (s.time += dt) > limit) {
    recover(s, "Time up · Restarting at the race gate");
    return;
  }
  const assist = input.guide && g,
    auto = assist && !input.turn,
    d = g ? dist(p, g) : 0;
  const finalLeg = land && s.index === final;
  const wind =
    2 * sin(0.16 * s.clock + p.z * 0.007) +
    1.1 * cos(p.x * 0.009 + 0.33 * s.clock);
  p.wind = wind;
  p.thermal = 5.4 * clamp(1 - hypot(p.x + 390, p.z + 378) / 100, 0, 1);
  const bearing = g ? atan2(g.x - p.x, p.z - g.z) : p.h;
  let error = delta(
    bearing -
      p.h +
      Math.asin(clamp((-wind * cos(bearing)) / Math.max(15, p.v), -0.24, 0.24)),
  );
  if (finalLeg)
    error = delta(
      clamp(-p.x * 0.045, -0.28, 0.28) - p.h - wind / Math.max(16, p.v),
    );
  const brake = input.brake || (finalLeg && p.ground && assist);
  const vmin = a.stall * (land ? 0.73 : 1);
  if (p.ground) {
    p.bank = 0;
    p.vs = 0;
    const throttle = brake ? 0 : input.power ? 1 : 0;
    p.power = approach(p.power, throttle, 4, dt);
    p.v = clamp(
      p.v + (p.power * a.accel - (brake ? 6.2 : 1) - 0.0015 * p.v * p.v) * dt,
      0,
      a.max,
    );
    p.h = delta(
      p.h +
        (auto ? clamp(-p.h - p.x * 0.04, -0.4, 0.4) : input.turn) *
          Math.min(0.65, p.v * 0.067) *
          dt,
    );
    p.z -= cos(p.h) * p.v * dt;
    p.x += sin(p.h) * p.v * dt;
    if (!runway(p.x, p.z)) {
      recover(s, "Runway edge · Try again");
      return;
    }
    if (finalLeg && p.v < 0.5) {
      p.v = 0;
      advance(s);
      return;
    }
    const rotate =
      ((assist && !land) || input.pitch > 0) && p.v > vmin * 1.16 && !brake;
    p.pitch = approach(p.pitch, rotate ? 0.28 : 0, 4, dt);
    if (rotate && p.pitch > 0.12) {
      p.ground = false;
      p.y = 0.12;
      p.vs = 3.9;
    }
    return;
  }
  const bankLimit = land ? 0.54 : 1.06;
  const desiredBank = auto
    ? clamp(error * 2.45, -bankLimit, bankLimit)
    : input.turn * bankLimit;
  p.bank = approach(p.bank, desiredBank, 3.2 * a.roll, dt);
  const sink = 0.72 + 1.42 * (1 - cos(p.bank));
  let need = input.pitch * 0.46;
  if (assist && !input.pitch) {
    const slope = finalLeg
      ? clamp(-0.165 * p.v, -p.y * 0.7 - 0.58, -0.65)
      : ((g.y - p.y) * p.v) / Math.max(20, d - 9);
    need = clamp((slope + sink - p.thermal) / Math.max(16, p.v), -0.44, 0.48);
  }
  p.pitch = approach(p.pitch, need, 2.25, dt);
  let target = brake ? 0 : input.power ? a.max : a.max * 0.72;
  if (assist && !brake) {
    const safeSpeed = land
      ? finalLeg
        ? 19
        : 23
      : g.action && d < 120
        ? 24
        : Math.abs(error) > 0.5
          ? 26
          : 33;
    target = Math.min(
      safeSpeed,
      input.power ? a.max : Math.max(26, a.max * 0.72),
    );
  }
  p.power = approach(p.power, target / a.max, 2.3, dt);
  // Airspeed trades against altitude. Coordinated turns increase the stall speed.
  const accel =
    (p.power * a.max - p.v) * 0.84 - 6 * sin(p.pitch) - 2.5 * (1 - cos(p.bank));
  p.v = clamp(
    p.v + clamp(accel, -(brake ? 9 : 6), a.accel) * dt,
    7,
    a.max + 10,
  );
  const stallAt = vmin / Math.sqrt(Math.max(0.47, cos(p.bank)));
  const lift = clamp((p.v / stallAt - 0.69) / 0.31, 0, 1);
  p.stall = lift < 0.95;
  p.h = delta(p.h + ((9.81 * tan(p.bank)) / Math.max(12, p.v)) * lift * dt);
  const climb = p.v * sin(p.pitch) * (p.pitch > 0 ? a.climb : 1);
  const desiredVS = lift * climb - sink + p.thermal - (1 - lift) * 11;
  p.vs = approach(p.vs, desiredVS, 3.6, dt);
  p.y = Math.min(380, p.y + p.vs * dt);
  if (p.y >= 380) p.vs = Math.min(0, p.vs);
  p.x += (sin(p.h) * p.v * cos(p.pitch) + wind) * dt;
  p.z -= cos(p.h) * p.v * cos(p.pitch) * dt;
  if (Math.max(abs(p.x), abs(p.z)) > 1030) {
    recover(s, "Beyond the peaks · Back on course");
    return;
  }
  // Test the arch in its local frame. Its stone lintel is a half circle.
  const dx = p.x - 228,
    dz = p.z + 103;
  const across = abs(dx * cos(0.73) + dz * sin(0.73)),
    depth = abs(-dx * sin(0.73) + dz * cos(0.73));
  if (
    depth < 9 &&
    ((p.y < 96 && abs(across - 53) < 17) ||
      (p.y > 86 && abs(hypot(across, p.y - 88) - 53) < 12))
  ) {
    recover(s, "Stone arch · Aim through the centre");
    return;
  }
  if (p.y <= 0 && runway(p.x, p.z)) {
    if (
      abs(p.bank) > 0.29 ||
      abs(p.h) > 0.38 ||
      p.vs < -5 ||
      p.v > 31 ||
      p.stall
    ) {
      recover(s, "Go around · Touch down gently with wings level");
      return;
    }
    if (finalLeg) s.landingRate = abs(p.vs);
    p.ground = true;
    p.y = 0;
    p.pitch = 0;
    p.bank = 0;
    p.vs = 0;
    return;
  }
  if (
    p.y < Math.max(-6, terrain(p.x, p.z)) ||
    (p.y < 0 && Math.abs(p.x) <= 42)
  ) {
    recover(s, "Low clearance · Back on course");
    return;
  }
  if (!g) return;
  if (!finalLeg && !g.action && range(p, g) <= g.r) {
    // Cross the gate near its plane, not just the outer edge of the target sphere.
    const prev = route[s.index - 1] || start;
    const along =
      ((g.x - p.x) * (g.x - prev.x) + (g.z - p.z) * (g.z - prev.z)) /
      dist(prev, g);
    if (along <= 10) {
      advance(s);
      return;
    }
  }
  if (finalLeg && p.z < 185) {
    recover(s, "Missed the runway · Another approach");
    return;
  }
  if (
    !finalLeg &&
    d < 105 &&
    d > 12 &&
    abs(delta(bearing - p.h)) > 2.15 &&
    assist
  ) {
    recover(
      s,
      g.action ? "Missed the action · Try again" : "Missed a gate · Try again",
    );
  }
}
