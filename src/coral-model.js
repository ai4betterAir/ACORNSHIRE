import { clamp, delta, dist, PI } from "./valley-model.js";
export const species = [
  ["Sand whiting", 23, 42, "#d4be84"],
  ["Silver trevally", 36, 78, "#8cbfc4"],
  ["Yellowtail kingfish", 61, 120, "#72ad7e"],
  ["Coral trout", 34, 65, "#ff7341"],
  ["Bluefin tuna", 73, 155, "#477fc0"],
  ["Golden snapper", 35, 80, "#f5b634"],
];
export const islands = [
  [-87, 82, 24],
  [-120, -4, 16],
  [136, 7, 24],
  [92, -112, 22],
  [-67, -124, 20],
  [20, -136, 12],
  [-28, 77, 10],
  [42, 62, 11],
  [9, -43, 9],
  [-5, 147, 35],
  [-60, 138, 30],
  [62, 145, 36],
  [130, 102, 22],
  [-170, 75, 29],
  [-163, -104, 30],
  [178, -78, 24],
  [16, 199, 33],
];
export const start = { x: 0, z: 100, h: 0 };
export const sites = [
  [-48, 33],
  [35, -80],
  [64, 38],
  [-100, -66],
  [116, -65],
  [-99, 51],
];
const wp = (mission, x, z, label, action = "", fish = -1) => ({
  mission,
  x,
  z,
  label,
  action,
  fish,
  r: action ? 10 : 8,
});
export const names = [
  "Out of the marina",
  "First cast",
  "Buoy channel",
  "Reef clean-up",
  "Deep blue",
  "Floating cargo",
  "Lighthouse supply",
  "The big catch",
  "Tide sprint",
  "Safe harbour",
];
export const path = [
  wp(0, 0, 58, "Pass the marina buoy"),
  wp(1, -48, 33, "Catch a sand whiting", "Fish", 0),
  wp(2, -85, 1, "Pass the first channel gate"),
  wp(2, -73, -32, "Turn past the second gate"),
  wp(2, -41, -63, "Clear the last channel gate"),
  wp(3, -9, -84, "Remove the drifting net", "Collect net"),
  wp(4, 35, -80, "Catch a silver trevally", "Fish", 1),
  wp(5, 77, -42, "Recover the floating parcel", "Load cargo"),
  wp(6, 101, 3, "Deliver to the lighthouse", "Deliver"),
  wp(7, 64, 38, "Catch a yellowtail kingfish", "Fish", 2),
  wp(8, 64, 38, "Start the 60-second tide sprint", "Start race"),
  wp(8, 34, 9, "Race to the west buoy"),
  wp(8, -7, -19, "Round the north buoy"),
  wp(8, -39, 4, "Pass the reef gate"),
  wp(8, 0, 57, "Finish the sprint"),
  wp(9, 0, 100, "Slow down and dock at home", "Dock"),
];
export const fishingSites = sites.map(([x, z], i) =>
  wp(10, x, z, species[i][0], "Fish", i),
);
export const raceStart = path.findIndex((m) => m.action === "Start race"),
  limit = 60;
export const racing = (s) =>
  s.index > raceStart && path[s.index]?.mission === 8;
export const objective = (s) => path[s.index] || fishingSites[s.site];
export const done = (s) => s.index === path.length;
export function vessel(p = start) {
  return {
    x: p.x,
    z: p.z,
    h: p.h || 0,
    v: 0,
    helm: 0,
    bank: 0,
    drift: 0,
    travel: 0,
    throttle: 0,
    blocked: false,
  };
}
export function clearWater(x, z) {
  if (Math.abs(x) > 156 || Math.abs(z) > 146) return false;
  if ((z > 104 && x > -56 && x < 54) || (x > 104 && Math.abs(z - 3) < 4))
    return false;
  return islands.every(
    ([a, b, r]) => (x - a) ** 2 + (z - b) ** 2 > (r + 1.85) ** 2,
  );
}
export function fresh(old = {}) {
  const index =
    Number.isInteger(old.index) && old.index >= 0 && old.index <= path.length
      ? old.index
      : 0;
  const fish = species.map(([, min, max], i) => {
    const log = old.fish?.[i];
    return Number.isInteger(log?.count) &&
      log.count > 0 &&
      log.best >= min &&
      log.best <= max
      ? { count: log.count, best: log.best }
      : { count: 0, best: 0 };
  });
  const point =
    old.p && Number.isFinite(old.p.h) && clearWater(old.p.x, old.p.z)
      ? old.p
      : start;
  const s = {
    index,
    cleared: Math.max(
      path[index]?.mission ?? 10,
      Number.isInteger(old.cleared) ? clamp(old.cleared, 0, 10) : 0,
    ),
    site: Number.isInteger(old.site) ? clamp(old.site, 0, 5) : 0,
    fish,
    p: vessel(point),
    time: 0,
    best: old.best > 0 && old.best <= limit ? Number(old.best) : 0,
    cast: null,
  };
  if (racing(s)) recover(s);
  return s;
}
export function recover(s) {
  if (racing(s)) s.index = raceStart;
  const origin = done(s) ? start : path[s.index - 1] || start;
  const g = objective(s);
  s.course = null;
  s.p = vessel({ ...origin, h: Math.atan2(g.x - origin.x, origin.z - g.z) });
  s.time = 0;
  s.cast = null;
}
export const ready = (s) =>
  dist(s.p, objective(s)) <= objective(s).r && Math.abs(s.p.v) < 2.35;
function advance(s) {
  const g = objective(s);
  if (done(s)) return;
  if (g.action) s.p.v = 0;
  if (g.action === "Start race") s.time = 0;
  s.index++;
  const completed = path[s.index]?.mission ?? 10;
  if (completed > g.mission) {
    s.prize = { id: g.mission, first: completed > s.cleared };
    s.cleared = Math.max(s.cleared, completed);
    if (g.mission === 8) s.best = s.best ? Math.min(s.best, s.time) : s.time;
  }
  s.dirty = true;
}
export function use(s) {
  const g = objective(s);
  if (!ready(s) || !g.action || s.cast) return false;
  if (g.fish >= 0) {
    s.p.v = 0;
    s.cast = {
      kind: g.fish,
      phase: "aim",
      elapsed: 0,
      power: 0,
      tension: 0.28,
      progress: 0,
      range: 0,
      attempt: 0,
    };
  } else advance(s);
  return true;
}
export function sea(x, z, t) {
  return (
    0.17 * Math.sin(x * 0.33 + z * 0.49 + t * 1.7) +
    0.105 * Math.cos(x * 0.62 - z * 0.31 + t * 1.35) +
    0.05 * Math.sin(z * 1.07 + x * 0.8 + t * 2.1)
  );
}
export const cap = (wear) =>
  wear.boat === "swift" ? 22 : wear.boat === "twin" ? 13 : 15;

// Find a safe heading through the channels when a direct bearing crosses
// land. Cache the waypoint chain until a turn, a new destination or recovery.
const channelNodes = [
  [0, 60],
  [0, 84],
  [-54, 77],
  [-31, 51],
  [39, 39],
  [12, 4],
  [-19, -40],
  [38, -32],
  [45, -64],
  [-34, -80],
  [71, 77],
  [87, 18],
  [83, -49],
  [-68, -18],
  [-82, 30],
  [-45, 97],
  [68, 100],
  [104, 40],
  [-117, 53],
  [-128, -36],
  [90, -73],
].map(([x, z]) => ({ x, z }));
function visible(a, b) {
  const length = dist(a, b);
  for (let i = 1; i <= Math.ceil(length / 2); i++) {
    const k = Math.min((i * 2) / length, 1),
      x = a.x + (b.x - a.x) * k,
      z = a.z + (b.z - a.z) * k;
    if (!clearWater(x, z)) return false;
    if (
      i > 2 &&
      islands.some(([cx, cz, r]) => Math.hypot(cx - x, cz - z) < r + 5)
    )
      return false;
  }
  return true;
}
function channel(p, g) {
  if (visible(p, g)) return [g];
  const nodes = [p, ...channelNodes, g],
    cost = nodes.map(() => Infinity),
    prev = [],
    visited = new Set();
  cost[0] = 0;
  for (;;) {
    let u = -1;
    for (let i = 0; i < nodes.length; i++)
      if (!visited.has(i) && cost[i] < (cost[u] ?? Infinity)) u = i;
    if (u === -1) return [g];
    if (u === nodes.length - 1) break;
    visited.add(u);
    for (let i = 1; i < nodes.length; i++) {
      if (visited.has(i)) continue;
      const d = cost[u] + dist(nodes[u], nodes[i]);
      if (d < cost[i] && visible(nodes[u], nodes[i])) {
        cost[i] = d;
        prev[i] = u;
      }
    }
  }
  const result = [];
  for (let i = nodes.length - 1; i > 0; i = prev[i]) result.unshift(nodes[i]);
  return result;
}
function bearing(s, g, guided) {
  if (!guided) {
    s.course = null;
    return g;
  }
  if (s.course?.[s.course.length - 1] !== g || s.origin !== s.p) {
    s.course = channel(s.p, g);
    s.origin = s.p;
  }
  if (s.course.length > 1 && dist(s.p, s.course[0]) < 5) s.course.shift();
  return s.course[0];
}
export function sail(s, input, wear, t, dt) {
  if (s.cast) return;
  const p = s.p,
    g = objective(s),
    d = dist(p, g);
  if (racing(s) && (s.time += dt) > limit) {
    recover(s);
    s.timeout = true;
    s.dirty = true;
    return;
  }
  const guided = input.guide && !input.turn,
    aim = bearing(s, g, guided),
    err = delta(Math.atan2(aim.x - p.x, p.z - aim.z) - p.h);
  const turn = guided
    ? g.action && d < 3
      ? 0
      : clamp(err * 2.2, -1, 1)
    : input.turn;
  p.helm += (turn - p.helm) * (1 - Math.exp(-4.7 * dt));
  let target = input.thrust * (input.thrust < 0 ? 4.2 : cap(wear));
  if (guided && input.thrust > 0) {
    target = Math.min(
      target,
      Math.abs(err) > 0.52 ? 3.4 : 22,
      g.action ? Math.sqrt(Math.max(0, (d - 2.1) * 9)) : 22,
    );
    if (g.action && d < 3) target = 0;
    if (aim !== g) target = Math.min(target, Math.sqrt(9 * dist(p, aim)));
  }
  if (input.thrust === 0 && Math.abs(p.throttle) > Math.abs(p.v))
    p.throttle = p.v;
  p.throttle +=
    (target - p.throttle) * (1 - Math.exp(-(target < p.v ? 4 : 2.9) * dt));
  const power = wear.boat === "swift" ? 6.9 : 5.25;
  p.v += clamp((p.throttle - p.v) * 1.7, -8.5, power) * dt;
  if (Math.abs(p.v) < 0.04 && Math.abs(target) < 0.1) p.v = 0;
  const speed = Math.abs(p.v);
  const rate =
    (0.79 + Math.min(1, speed * 0.22) * 0.82) *
    (wear.fit === "rudder" ? 1.28 : 1);
  p.h = delta(p.h + p.helm * (p.v < -0.1 ? -1 : 1) * rate * dt);
  p.bank +=
    (p.helm * clamp(speed / 11, 0, 1) - p.bank) * (1 - Math.exp(-3.6 * dt));
  const current =
    (0.36 * Math.sin(0.05 * p.z + 0.53 * t) +
      0.18 * Math.cos(0.11 * p.x + t * 0.22)) *
    (wear.fit === "keel" ? 0.35 : 1) *
    Math.min(1, speed / 3);
  p.drift = current;
  const course = p.h - 0.21 * p.bank;
  const x = p.x + (Math.sin(course) * p.v + current) * dt,
    z = p.z - Math.cos(course) * p.v * dt;
  p.blocked = !clearWater(x, z);
  if (!p.blocked) {
    p.x = x;
    p.z = z;
    p.travel += p.v * dt;
  } else {
    p.v = 0;
    p.throttle = 0;
  }
  if (!g.action && dist(p, g) < g.r) advance(s);
}
const phase = (c, name) => {
  c.phase = name;
  c.elapsed = 0;
};
export function pull(s, wear) {
  const c = s.cast;
  if (!c) return;
  if (c.phase === "aim") {
    phase(c, "charge");
    c.power = 0;
  } else if (c.phase === "bite") {
    phase(c, "fight");
    c.tension = 0.28;
    c.progress = 0;
  } else if (c.phase === "wait") {
    phase(c, "lost");
    c.reason = "Too early. Wait for the float to dip.";
  } else if (c.phase === "lost") {
    phase(c, "aim");
    c.power = 0;
    c.attempt++;
    c.progress = 0;
    c.tension = 0.28;
  }
}
export function releaseLine(s, wear) {
  const c = s.cast;
  if (c?.phase !== "charge") return;
  c.range = 4 + 12 * c.power;
  c.good =
    c.power >= (wear.rod === "surf" ? 0.26 : 0.4) &&
    c.power <= (wear.rod === "surf" ? 0.96 : 0.84);
  phase(c, "flight");
}
export function fishStep(s, wear, holding, dt) {
  const c = s.cast;
  if (!c) return;
  c.elapsed += dt;
  const time = c.elapsed;
  if (c.phase === "charge") c.power = 1 - Math.abs((time % 2) - 1);
  else if (c.phase === "flight" && time > 0.83) phase(c, "wait");
  else if (
    c.phase === "wait" &&
    time > (c.good ? 1.8 : 3.8) + 0.21 * ((c.attempt + c.kind) % 3)
  )
    phase(c, "bite");
  else if (
    c.phase === "bite" &&
    time > (wear.reel === "sounder" ? 3.8 : 2.25)
  ) {
    phase(c, "lost");
    c.reason = "It slipped away. Hook when the float dips.";
  } else if (c.phase === "fight") {
    const strength = [0.86, 1.06, 1.2, 1.14, 1.34, 1.23][c.kind];
    const run = Math.sin(time * 2.9 + c.kind * 1.7) > 0.36;
    c.running = run;
    const force = holding
      ? (run ? 0.49 : 0.27) * strength * (wear.rod === "flex" ? 0.69 : 1)
      : run
        ? -0.205
        : -0.46;
    c.tension = clamp(c.tension + dt * force, 0, 1);
    c.progress = clamp(
      c.progress +
        dt *
          (holding
            ? (run ? 0.095 : 0.225) *
              (wear.reel === "quick" ? 1.32 : 1) *
              (c.good ? 1 : 0.86)
            : -0.037),
      0,
      1,
    );
    if (c.tension >= 1) {
      phase(c, "lost");
      c.reason = "The line snapped. Release sooner to ease tension.";
    } else if (c.tension <= 0) {
      phase(c, "lost");
      c.reason = "The line went slack. Reel before tension drops to zero.";
    } else if (c.progress >= 1) {
      const [, min, max] = species[c.kind],
        log = s.fish[c.kind];
      c.size = Math.round(
        min +
          (max - min) *
            (0.12 +
              0.7 * ((Math.sin(log.count * 9.13 + c.kind * 2.1 + 1) + 1) / 2) +
              (c.good ? 0.18 : 0)),
      );
      c.first = !log.count;
      log.count++;
      log.best = Math.max(c.size, log.best);
      phase(c, "landed");
      s.dirty = true;
      // Record the completed catch and its mission together, even if interrupted.
      if (!done(s)) advance(s);
    }
  }
}
export function finishCatch(s) {
  if (s.cast?.phase !== "landed") return;
  s.cast = null;
  s.dirty = true;
}
