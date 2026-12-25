// One unit is one metre. Heading zero is north and positive angles turn east.
export const PI = Math.PI,
  clamp = (v, a, b) => Math.max(a, Math.min(b, v)),
  delta = (a) => Math.atan2(Math.sin(a), Math.cos(a));
export const dist = (p, q) => Math.hypot(p.x - q.x, p.z - q.z);
export const missions = [
  ["First journey", 50],
  ["Village delivery", 100],
  ["Road explorer", 150],
  ["Bridge repair", 200],
  ["Mountain climb", 200],
  ["Lake adventure", 250],
  ["Hidden discovery", 250],
  ["First flight", 300],
  ["Valley challenge", 350],
  ["Golden beacon", 500],
];
const point = (
  id,
  x,
  z,
  label,
  mode = "drive",
  action = "",
  r = 10,
  y = 0,
) => ({ id, x, z, label, mode, action, r, y });
export const route = [
  point(0, -228, 194, "Walk to the garage jeep", "walk", "Enter jeep", 5),
  point(1, -228, 108, "Deliver to Orchard Farm", "drive", "Deliver", 9),
  point(1, -228, 16, "Deliver to the post office", "drive", "Deliver", 9),
  point(1, -136, 16, "Deliver to the mill", "drive", "Deliver", 9),
  point(2, -88, 16, "Follow the gravel road"),
  point(2, -88, 108, "Cross the timber road"),
  point(2, -88, 202, "Reach the paved junction"),
  point(3, -50, 202, "Collect timber at the yard", "drive", "Load wood"),
  point(3, -50, 150, "Pick up the repair tools", "drive", "Take tools"),
  point(3, -24, 150, "Restore the river crossing", "drive", "Repair"),
  point(4, 40, 150, "Cross the new bridge"),
  point(4, 166, 150, "Climb to the lookout", "drive", "Survey"),
  point(5, 216, 150, "Take the east ridge road"),
  point(5, 216, -100, "Turn at Lakeside village"),
  point(5, 126, -100, "Board the boat at the marina", "drive", "Set sail", 10),
  point(5, 34, -128, "Moor at the island pier", "boat", "Dock", 8),
  point(6, 0, -128, "Find the cave blueprint", "walk", "Collect", 4),
  point(7, -15, -128, "Launch from the island", "walk", "Launch", 4),
  point(7, -64, -128, "Climb through the first hoop", "fly", "", 9, 22),
  point(7, -121, -128, "Glide through the second hoop", "fly", "", 9, 16),
  point(7, -228, -128, "Descend onto the runway", "fly", "Land", 24),
  point(8, -228, -128, "Take the airport jeep", "walk", "Start race", 12),
  point(8, -228, 16, "Race to the post office"),
  point(8, -88, 16, "Turn south at the mill"),
  point(8, -88, 150, "Take the bridge road"),
  point(8, 52, 150, "Beat the clock across the river"),
  point(9, 166, 150, "Deliver the lens to the beacon", "drive", "Light it", 10),
];
export const raceStart = route.findIndex((g) => g.id === 8),
  flightStart = route.findIndex((g) => g.id === 7),
  limit = 95;
export const modes = ["walk", "drive", "boat", "fly"];
export const roads = [
  [-228, 254, -228, -128, "Asphalt"],
  [-228, 16, -88, 16, "Gravel"],
  [-88, 16, -88, 202, "Timber"],
  [-228, 202, -50, 202, "Asphalt"],
  [-50, 202, -50, 150, "Gravel"],
  [-88, 150, 216, 150, "Asphalt"],
  [216, 254, 216, -100, "Gravel"],
  [216, -100, 116, -100, "Asphalt"],
  [-228, 254, 216, 254, "Asphalt"],
  [-280, -128, -145, -128, "Runway"],
  [-228, 108, -88, 108, "Gravel"],
  [166, 150, 166, 254, "Gravel"],
];
export const buildings = [
  [-243, 216, "Home"],
  [-244, 194, "Garage"],
  [-212, 180, "Charge"],
  [-245, 133, "Barn"],
  [-210, 108, "Orchard Farm"],
  [-245, 85, "Bakery"],
  [-210, 63, "Cottage"],
  [-245, 42, "Market"],
  [-210, 1, "Post"],
  [-245, -7, "Chapel House"],
  [-156, 33, "House"],
  [-136, 0, "Mill"],
  [-112, 33, "House"],
  [-34, 203, "Timber"],
  [-37, 135, "Tools"],
  [232, -100, "Lakeside"],
  [197, -83, "Café"],
  [232, -65, "House"],
  [174, -116, "Market"],
  [146, -83, "Marina"],
  [-248, -151, "Airfield"],
  [-192, -147, "Hangar"],
  [233, -34, "House"],
  [199, 2, "Farm"],
];
export function roadAt(x, z) {
  let best = Infinity,
    type = "Grass";
  for (const [a, b, c, d, t] of roads) {
    const dx = x - clamp(x, Math.min(a, c), Math.max(a, c)),
      dz = z - clamp(z, Math.min(b, d), Math.max(b, d));
    const r = dx * dx + dz * dz;
    if (r < best && r < (t === "Runway" ? 144 : 36)) {
      best = r;
      type = t;
    }
  }
  return type;
}
export const lake = (x, z) => Math.hypot(x, z + 128);
export function water(x, z) {
  const r = lake(x, z);
  return (r < 112 && r > 25) || (z > -35 && Math.abs(x) < 16);
}
export function bridge(x, z, built) {
  return (
    Math.abs(x) < 19 &&
    (Math.abs(z - 254) < 5.7 || (built && Math.abs(z - 150) < 5.7))
  );
}
export function ground(x, z) {
  const r = lake(x, z),
    rise = Math.max(0, 1 - Math.hypot(x - 166, z - 150) / 100);
  const hill = 37 * rise * rise * (3 - 2 * rise);
  const wave =
    0.56 * Math.sin(x * 0.062) * Math.cos(z * 0.057) + 0.33 * Math.sin(z * 0.1);
  const bank = Math.min(
    Math.max(r - 112, 25 - r),
    z > -35 ? Math.abs(x) - 16 : 100,
  );
  if (bank < 0) return Math.max(-4, bank * 0.62);
  return (1.65 + wave) * Math.min(1, bank / 5) + hill;
}
export function deck(x, z, built) {
  if (Math.abs(x) < 26 && bridge(clamp(x, -18, 18), z, built)) {
    const f = clamp((Math.abs(x) - 18) / 8, 0, 1);
    return (1 - f) * 2.25 + f * ground(x, z);
  }
  return ground(x, z);
}
export const treeList = [];
let seed = 773;
export function random() {
  seed = (1664525 * seed + 1013904223) >>> 0;
  return seed / 4294967296;
}
for (let i = 0; i < 850; i++) {
  const x = random() * 670 - 335,
    z = random() * 630 - 315;
  if (
    roadAt(x, z) !== "Grass" ||
    water(x, z) ||
    lake(x, z) < 120 ||
    Math.abs(x) < 22 ||
    Math.abs(z + 128) < 25 ||
    buildings.some(([a, b]) => Math.hypot(a - x, b - z) < 12) ||
    route.some((p) => Math.hypot(x - p.x, z - p.z) < 12)
  )
    continue;
  if (
    roads.some(
      ([a, b, c, d]) =>
        x >= Math.min(a, c) - 9 &&
        x <= Math.max(a, c) + 9 &&
        z >= Math.min(b, d) - 9 &&
        z <= Math.max(b, d) + 9,
    )
  )
    continue;
  treeList.push([x, z, random() * 5 + 5]);
}
export function canGo(x, z, mode, built) {
  if (Math.abs(x) > 326 || Math.abs(z) > 306) return false;
  if (mode === "fly") return true;
  if (mode === "boat") return water(x, z) && !bridge(x, z, built) && z < -12;
  if (water(x, z) && !bridge(x, z, built)) return false;
  if (Math.hypot(x - 166, z - 137) < 4.5) return false;
  if (
    buildings.some(([a, b]) => Math.abs(x - a) < 6.7 && Math.abs(z - b) < 5.8)
  )
    return false;
  return !treeList.some(
    ([a, b]) => Math.abs(x - a) < 1.35 && Math.abs(z - b) < 1.35,
  );
}
export function spawn(mode, x, z, h = 0) {
  return {
    mode,
    x,
    z,
    h,
    y: mode === "boat" ? 0 : ground(x, z),
    v: 0,
    vy: 0,
    steer: 0,
    roll: 0,
    spin: 0,
  };
}
const initial = () => spawn("walk", -228, 210);
export function fresh() {
  return {
    index: 0,
    p: initial(),
    checkpoint: initial(),
    car: spawn("drive", -228, 194),
    boat: spawn("boat", 91, -100, -1.12),
    time: 0,
    best: 0,
    free: false,
  };
}
export const complete = (s) => s.index === route.length;
export const mission = (s) => route[s.index]?.id ?? 10;
export const goal = (s) => (s.free ? null : route[s.index]);
export const repaired = (s) => s.free || mission(s) >= 4;
export const coins = (s) =>
  missions.slice(0, mission(s)).reduce((v, m) => v + m[1], 0);
export const racing = (s) => !s.free && s.index > raceStart && mission(s) === 8;
export function restore(value) {
  const s = fresh();
  if (
    !value ||
    !Number.isInteger(value.index) ||
    value.index < 0 ||
    value.index > route.length
  )
    return s;
  for (const key of ["p", "checkpoint", "car", "boat"]) {
    const a = value[key];
    if (
      !a ||
      !modes.includes(a.mode) ||
      !["x", "z", "h", "y"].every((k) => Number.isFinite(a[k]))
    )
      return fresh();
    s[key] = { ...spawn(a.mode, a.x, a.z, a.h), y: a.y };
  }
  s.index = value.index;
  s.best = +value.best || 0;
  s.free = complete(s);
  if (racing(s)) {
    s.index = raceStart;
    s.p = spawn("walk", -228, -128, PI);
    s.checkpoint = { ...s.p };
  }
  return s;
}
export function check(s) {
  const p = s.p,
    g = goal(s);
  if (!g || p.mode !== g.mode || dist(p, g) > g.r) return false;
  if (g.y) return Math.abs(p.y - g.y) < 7.5;
  if (p.mode === "fly")
    return Math.abs(p.z + 128) < 11 && p.y - ground(p.x, p.z) < 4.4;
  return p.mode === "walk" || !g.action || Math.abs(p.v) < 4;
}
export function reset(s) {
  if (racing(s)) {
    s.index = raceStart;
    s.time = 0;
    s.checkpoint = spawn("walk", -228, -128, PI);
  }
  s.p = { ...s.checkpoint, v: 0, vy: 0, steer: 0 };
  s.blocked = false;
  if (!s.free && s.p.mode === "walk" && s.index === 0)
    s.car = spawn("drive", -228, 194);
}
export function park(s) {
  if (s.p.mode === "drive") s.car = { ...s.p, v: 0 };
  if (s.p.mode === "boat") s.boat = { ...s.p, v: 0 };
}
export function advance(s) {
  if (!check(s)) return false;
  const i = s.index,
    was = mission(s),
    g = goal(s);
  if (g.action) s.p.v = 0;
  if (i === 0) s.p = spawn("drive", -228, 194);
  if (g.action === "Set sail") {
    park(s);
    s.p = spawn("boat", 91, -100, -1.12);
  }
  if (g.action === "Dock") {
    park(s);
    s.p = spawn("walk", 19, -128, -PI / 2);
  }
  if (g.action === "Launch") {
    s.p = spawn("fly", -15, -128, -PI / 2);
    s.p.y = ground(-15, -128) + 3;
    s.p.v = 12;
  }
  if (g.action === "Land") {
    s.p = spawn("walk", -228, -128, PI);
    s.car = spawn("drive", -224, -128, PI);
  }
  if (i === raceStart) {
    s.p = spawn("drive", -228, -128, PI);
    s.time = 0;
  }
  s.index++;
  if (was === 8 && mission(s) === 9)
    s.best = s.best ? Math.min(s.best, s.time) : s.time;
  if (mission(s) !== was) s.award = { id: was, value: missions[was][1] };
  if (complete(s)) {
    s.free = true;
    park(s);
  }
  s.checkpoint = { ...s.p, v: 0 };
  s.changed = true;
  return true;
}
export const stations = [
  ["Garage", "drive", -228, 194, 0],
  ["Marina", "boat", 91, -100, -1.12],
  ["Island", "walk", 18, -128, -PI / 2],
  ["Runway", "fly", -245, -128, PI / 2],
  ["Lookout", "walk", 166, 150, 0],
];
export function travel(s, n) {
  if (!s.free) return;
  park(s);
  const [, kind, x, z, h] = stations[n];
  s.p = spawn(kind, x, z, h);
  if (kind === "fly") {
    s.p.y += 4;
    s.p.v = 14;
  }
  s.checkpoint = { ...s.p };
  s.changed = true;
}
export function interaction(s) {
  if (check(s) && goal(s).action) return goal(s).action;
  const p = s.p;
  if (s.index === 0 && !s.free) return "";
  if (
    goal(s)?.action &&
    goal(s).mode === p.mode &&
    dist(p, goal(s)) < goal(s).r
  )
    return "";
  if (p.mode === "drive" && Math.abs(p.v) < 3) return "Get out";
  if (p.mode === "walk" && dist(p, s.car) < 7) return "Drive";
  if (s.free) {
    if (
      p.mode === "boat" &&
      (lake(p.x, p.z) < 36 || dist(p, { x: 100, z: -100 }) < 16)
    )
      return "Dock";
    if (p.mode === "walk" && dist(p, { x: 119, z: -100 }) < 12)
      return "Set sail";
    if (p.mode === "walk" && dist(p, { x: 20, z: -128 }) < 9)
      return "Sail back";
    if (
      p.mode === "walk" &&
      (lake(p.x, p.z) < 25 || roadAt(p.x, p.z) === "Runway")
    )
      return "Launch";
    if (p.mode === "fly" && !water(p.x, p.z) && p.y - ground(p.x, p.z) < 5)
      return "Land";
  }
  return "";
}
export function interact(s) {
  if (check(s) && goal(s).action) return advance(s);
  const what = interaction(s),
    p = s.p;
  if (!what) return;
  if (what === "Get out") {
    park(s);
    for (const r of [1, -1, 0]) {
      const x = p.x + r * 2.75 * Math.cos(p.h),
        z = p.z + r * 2.75 * Math.sin(p.h);
      if (canGo(x, z, "walk", repaired(s))) {
        s.p = spawn("walk", x, z, p.h);
        break;
      }
    }
  } else if (what === "Drive") s.p = { ...s.car, v: 0 };
  else if (what === "Dock") {
    park(s);
    s.p =
      lake(p.x, p.z) < 36
        ? spawn("walk", 19, -128, -PI / 2)
        : spawn("walk", 120, -100, PI / 2);
  } else if (what === "Set sail") travel(s, 1);
  else if (what === "Sail back") s.p = spawn("boat", 34, -128, 1.17);
  else if (what === "Launch") {
    s.p = spawn("fly", p.x, p.z, p.h);
    s.p.y += 4;
    s.p.v = 14;
  } else if (what === "Land") s.p = spawn("walk", p.x, p.z, p.h);
  s.changed = true;
}
// Integrate in short substeps, including on low frame rate devices.
export function step(s, input, dt) {
  const p = s.p,
    g = goal(s),
    boat = p.mode === "boat",
    air = p.mode === "fly",
    foot = p.mode === "walk";
  if (racing(s) && (s.time += dt) >= limit) {
    reset(s);
    s.expired = true;
    s.changed = true;
    return;
  }
  const guided = input.guide && g && g.mode === p.mode && input.turn === 0;
  const distance = g ? dist(p, g) : 0;
  let turn = input.turn;
  if (guided) {
    const bearing = Math.atan2(g.x - p.x, p.z - g.z);
    const error = delta(bearing - p.h);
    turn = clamp(error * 3, -1, 1);
    if (distance < (g.action ? 3.3 : 1.5)) turn = 0;
  }
  const road = roadAt(p.x, p.z),
    off = road === "Grass",
    traction = off ? 0.66 : road === "Gravel" ? 0.81 : 1;
  const max = air
    ? 32
    : foot
      ? 7
      : boat
        ? 19
        : 31 * ((complete(s) || s.grip) && off ? 0.83 : traction);
  const brake = input.thrust < 0;
  let target = brake ? -max * 0.3 : input.thrust * max;
  if (guided && input.thrust > 0) {
    const bend = Math.abs(delta(Math.atan2(g.x - p.x, p.z - g.z) - p.h));
    target = Math.min(
      max,
      g.action
        ? Math.sqrt(Math.max(0, (distance - 2) * (boat ? 10 : 22)))
        : max,
      bend > 0.55 ? 3 : max,
    );
    if (g.action && distance < 3.3) target = 0;
  }
  const speed = Math.abs(p.v);
  p.steer +=
    (turn - p.steer) * (1 - Math.exp(-dt * (foot ? 18 : boat ? 4 : 8)));
  const steerRate = foot
    ? 3.15
    : air
      ? 1.49
      : boat
        ? 1.48
        : Math.min(2.08, 0.5 + speed * 0.32) * traction;
  const rate = guided ? Math.max(steerRate, 1.83) : steerRate;
  p.h = delta(p.h + p.steer * dt * rate * (p.v < -0.2 && !air ? -1 : 1));
  const up =
    deck(p.x + Math.sin(p.h), p.z - Math.cos(p.h), repaired(s)) -
    deck(p.x, p.z, repaired(s));
  if (air) {
    target = brake ? 9 : input.thrust ? 26 : 16;
    if (guided && g.action) target = clamp((distance - 1) * 1.6, 0, 22);
    const dy = guided
      ? clamp(((g.y || 3) - p.y) * 1.8, -10, 10)
      : input.lift * 10;
    p.vy += (dy - p.vy) * (1 - Math.exp(-dt * 3.6));
    p.y = clamp(p.y + p.vy * dt, Math.max(1.5, ground(p.x, p.z) + 1.2), 95);
    target -= p.vy * 0.16;
  }
  const drag = foot
    ? 24
    : boat
      ? 7
      : air
        ? 11
        : brake || target < p.v - 1
          ? 17
          : 10;
  p.v +=
    clamp(
      (target - p.v) * (foot ? 6 : boat ? 1.8 : air ? 2 : 2.6),
      -drag,
      drag,
    ) * dt;
  if (!foot && !boat && !air && speed > 0.8)
    p.v -= clamp(up, -0.65, 0.65) * 8 * dt;
  if (Math.abs(p.v) < 0.035) p.v = 0;
  p.roll +=
    (p.steer * clamp(speed / 15, 0, 1) - p.roll) * (1 - Math.exp(-dt * 4));
  const slip = boat ? 0.19 : off ? 0.067 : 0.025;
  const heading = p.h - slip * p.roll;
  const x = p.x + Math.sin(heading) * p.v * dt,
    z = p.z - Math.cos(heading) * p.v * dt;
  s.blocked = !canGo(x, z, p.mode, repaired(s));
  if (!s.blocked) {
    p.x = x;
    p.z = z;
    p.spin += p.v * dt;
  } else {
    p.v *= 0.23;
    if (air) p.h = delta(p.h + PI);
  }
  if (!air) p.y = boat ? 0 : deck(p.x, p.z, repaired(s));
  if (g && !g.action && check(s)) advance(s);
}
