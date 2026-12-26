import { CatmullRomCurve3, Vector3, Quaternion, Matrix4 } from "three";
export const bikes = [
  [
    "Pipit 350",
    "Single",
    145,
    1360,
    31,
    9500,
    110,
    150,
    "#e8e0cd",
    "#ec4021",
    "Light & agile",
  ],
  [
    "Wattle 500",
    "Parallel twin",
    166,
    1390,
    46,
    9200,
    120,
    160,
    "#f5bb24",
    "#272930",
    "Smooth & balanced",
  ],
  [
    "Coronet 750",
    "Triple",
    181,
    1420,
    96,
    12800,
    120,
    180,
    "#007b80",
    "#ff701c",
    "All-round sport",
  ],
  [
    "Needle 400",
    "Inline four",
    160,
    1370,
    57,
    14800,
    110,
    160,
    "#65bdf4",
    "#ffffff",
    "High revs",
  ],
  [
    "Bracken 650",
    "V-twin",
    177,
    1410,
    61,
    9800,
    120,
    160,
    "#506b39",
    "#dc8336",
    "Strong engine braking",
  ],
  [
    "Cinder 880",
    "Parallel twin",
    191,
    1445,
    86,
    10200,
    120,
    180,
    "#343842",
    "#ff4822",
    "Wide bars & torque",
  ],
].map(
  (
    [name, engine, mass, base, kw, rpm, front, rear, paint, accent, trait],
    i,
  ) => ({
    name,
    engine,
    mass,
    base: base / 1000,
    kw,
    rpm,
    front,
    rear,
    paint,
    accent,
    trait,
    max: [47, 54, 72, 59, 61, 66][i],
    cyl: [1, 2, 3, 4, 2, 2][i],
  }),
);
export const routes = [
  [
    "Saltfern Head",
    1260,
    11.6,
    "Day",
    "Coastal bends",
    "bay",
    [
      [0, 0, 0],
      [0, 0, -90],
      [-50, 3, -156],
      [-122, 7, -198],
      [-150, 8, -264],
      [-103, 6, -318],
      [-10, 5, -309],
      [54, 4, -244],
      [140, 9, -210],
      [200, 10, -114],
      [177, 6, -33],
      [87, 2, 34],
      [18, 0, 55],
      [0, 0, 30],
    ],
  ],
  [
    "Glasswing Climb",
    1480,
    10.4,
    "Day",
    "Mountain hairpins",
    "alps",
    [
      [0, 0, 0],
      [0, 0, -95],
      [62, 10, -158],
      [166, 18, -210],
      [178, 20, -263],
      [117, 24, -296],
      [10, 28, -224],
      [-77, 27, -205],
      [-123, 24, -253],
      [-185, 19, -230],
      [-211, 15, -130],
      [-161, 10, -57],
      [-99, 6, -91],
      [-56, 5, -63],
      [-87, 2, 32],
      [-32, 0, 77],
      [0, 0, 44],
    ],
  ],
  [
    "Ironbark Flats",
    1640,
    13,
    "Dusk",
    "Salt pan sprint",
    "mesa",
    [
      [0, 0, 0],
      [0, 0, -210],
      [0, 0, -412],
      [30, 1, -482],
      [124, 3, -512],
      [211, 6, -457],
      [250, 8, -301],
      [179, 5, -213],
      [209, 3, -118],
      [318, 6, -49],
      [309, 7, 45],
      [239, 4, 84],
      [142, 1, 44],
      [54, 0, 87],
      [0, 0, 50],
    ],
  ],
  [
    "Lumen Yard",
    1790,
    11,
    "Night",
    "Railway arches",
    "night",
    [
      [0, 0, 0],
      [0, 0, -112],
      [59, 1, -173],
      [161, 3, -185],
      [206, 5, -247],
      [290, 5, -266],
      [361, 2, -193],
      [329, 0, -113],
      [231, 1, -63],
      [238, 2, 7],
      [374, 2, 94],
      [337, 2, 185],
      [195, 1, 155],
      [132, 1, 72],
      [48, 0, 117],
      [0, 0, 66],
    ],
  ],
].map(([name, length, width, time, tag, sky, points]) => ({
  name,
  length,
  width,
  time,
  tag,
  sky,
  points,
}));
export const events = [
  "Out of the Paddock",
  "Find the Exit",
  "Kiln Clock",
  "First Rostrum",
  "Keep It Tidy",
  "Four Good Corners",
  "Dustless Duel",
  "Last Train",
].map((name, i) => ({
  name,
  track: i % 4,
  laps: 1 + (i >> 2),
  skill: i < 4 ? "Novice" : "Sport",
  weather: "Dry",
  time: routes[i % 4].time,
  goal: [
    "Finish one lap",
    "1 clean exit",
    "Finish in 65 s or less",
    "Finish in the top 3",
    "2 strikes or fewer",
    "4 clean exits",
    "Finish in the top 2",
    "Win the race",
  ][i],
  hint: [
    "Brake by the ochre tower",
    "Stand the bike up after the cistern",
    "Tuck along the kiln straight",
    "Pass beyond the second arch",
    "Watch the outside of the right bend",
    "Accelerate as you straighten",
    "Pass on the salt pan",
    "Attack the platform straight",
  ][i],
  prize: [
    "Sunseed rim tape",
    "Fernline tank pad",
    "Clay stripe",
    "Signal red gloves",
    "Shell white boots",
    "Blackened alloy rims",
    "Ember heel guards",
    "Railway blue suit",
  ][i],
  ...[
    {},
    { exits: 1 },
    { limit: 65000 },
    { place: 3 },
    { hits: 2 },
    { exits: 4 },
    { place: 2 },
    { place: 1 },
  ][i],
}));
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v)),
  dt = 1 / 60;
export function circuit(id) {
  const r = routes[id],
    L = r.length,
    curve = new CatmullRomCurve3(
      r.points.map((v) => new Vector3(...v)),
      true,
    );
  curve.arcLengthDivisions = 6000;
  const scale = L / curve.getLength(),
    wrap = (d) => ((d % L) + L) % L;
  function raw(d) {
    return curve.getPointAt(wrap(d) / L).multiplyScalar(scale);
  }
  function tangent(d, h = 1) {
    return raw(d + h)
      .sub(raw(d - h))
      .normalize();
  }
  const samples = Array.from({ length: L }, (_, d) => {
    let p = raw(d),
      f = tangent(d),
      x = new Vector3(-f.z, 0, f.x).normalize(),
      k =
        tangent(d + 6, 5)
          .sub(tangent(d - 6, 5))
          .dot(x) / 12,
      bank = clamp(k * 4, -0.11, 0.11) * clamp(Math.min(d, L - d) / 35, 0, 1);
    x.applyAxisAngle(f, bank);
    let y = x.clone().cross(f).normalize(),
      q = new Quaternion().setFromRotationMatrix(
        new Matrix4().makeBasis(x, y, f.clone().negate()),
      );
    return { p, f, x, y, q, k };
  });
  function at(d) {
    const a = wrap(d),
      n = Math.floor(a),
      s = samples[n],
      t = samples[(n + 1) % L],
      u = a - n;
    return { ...s, p: s.p.clone().lerp(t.p, u), q: s.q.clone().slerp(t.q, u) };
  }
  const sample = (d) => samples[Math.floor(wrap(d))];
  // Select one run-out per quarter after the local curvature peak.
  const zones = Array.from({ length: 4 }, (_, i) => {
    const from = Math.round((L * (i + 0.1)) / 4),
      end = Math.round((L * (i + 0.96)) / 4);
    let apex = from;
    for (let n = from; n < end - 26; n++)
      if (Math.abs(sample(n).k) > Math.abs(sample(apex).k)) apex = n;
    let out = apex + 12;
    while (
      out < end &&
      Math.abs(sample(out).k) > Math.abs(sample(apex).k) * 0.65
    )
      out++;
    return { entry: apex - 22, apex, out };
  });
  return { ...r, id, at, sample, zones, samples };
}
export function score(e, p) {
  if (!p.done || p.lap !== e.laps || p.sectors !== e.laps * 4)
    return "Complete all sectors";
  if (p.exits < (e.exits || 0))
    return "Clean exits " + p.exits + " / " + e.exits;
  if (p.hits > (e.hits ?? Infinity))
    return p.hits + " barrier strikes (limit " + e.hits + ")";
  if (p.ms > (e.limit ?? Infinity))
    return "Over by " + ((p.ms - e.limit) / 1000).toFixed(3) + " s";
  if (p.place > (e.place || 4)) return "Finished P" + p.place + " • " + e.goal;
  return "";
}
export function record(profile, index, key, p, eligible = true) {
  if (!eligible || !p.done) return false;
  if (index >= 0 && (index > profile.won || score(events[index], p)))
    return false;
  const first = index === profile.won;
  if (first) profile.won++;
  profile.best[key] = Math.min(profile.best[key] || Infinity, p.ms);
  return first;
}
export function race(track, config) {
  let riders = [0, 1, 2, 3].map((i) => ({
    i,
    b: i ? [1, 0, 2][i - 1] : config.bike,
    d: [0, 4, 8, 12][i],
    x: [-0.9, 1.9, -2.3, 0.3][i],
    v: 0,
    lean: 0,
    roll: 0,
    prevD: [0, 4, 8, 12][i],
    prevX: [-0.9, 1.9, -2.3, 0.3][i],
    prevLean: 0,
    lat: 0,
    sectors: 0,
    lap: 0,
    hits: 0,
    exits: 0,
    lapExits: 0,
    last: 0,
    times: [],
    gear: 1,
    rpm: 1400,
    place: 4 - i,
    done: false,
    ms: 0,
    clean: true,
    contact: false,
    rail: false,
    turn: 0,
    fork: 0,
  }));
  return { track, config: { ...config }, riders, p: riders[0], ticks: 0 };
}
export function progress(g, p, old) {
  const { track: t, config: c } = g,
    L = t.length;
  if (p.d <= old || p.done) return;
  const offset = p.lap * L,
    prior = old - offset,
    now = p.d - offset;
  for (let z of t.zones) {
    if (prior < z.entry && now >= z.entry) p.clean = true;
    if (p.contact || p.rail) p.clean = false;
    if (prior < z.apex && now >= z.apex) p.entryLean = p.lean;
    if (
      prior < z.out &&
      now >= z.out &&
      p.clean &&
      p.v >= 35 / 3.6 &&
      (Math.abs(p.lean) < 0.17454 ||
        Math.abs(p.entryLean) > Math.abs(p.lean) ||
        Math.abs(p.prevLean) > Math.abs(p.lean)) &&
      !p.gates?.has(z)
    ) {
      (p.gates ??= new Set()).add(z);
      p.exits++;
      p.lapExits++;
      p.flash = g.ticks + 70;
    }
  }
  const mark = ((p.sectors + 1) * L) / 4;
  if (old < mark && p.d >= mark) {
    p.sectors++;
    if (p.sectors % 4 === 0) {
      p.lap++;
      p.gates?.clear();
      p.lapExits = 0;
      const time = Math.round(
        ((g.ticks - (p.d - mark) / (p.d - old)) * 1000) / 60,
      );
      p.times.push(time - p.last);
      p.last = time;
      if (p.lap === c.laps) {
        p.done = true;
        p.ms = time;
        p.d = mark;
      }
    }
  }
}
const approach = (a, b, h) => a + clamp(b - a, -h, h);
export function step(g, keys = {}) {
  if (g.p.done) return;
  g.ticks++;
  const { riders, track: t, config: c } = g,
    grip = { Rain: 0.74, Dust: 0.82, Fog: 0.93, Dry: 1 }[c.weather] || 1;
  for (let p of riders) {
    if (p.done) continue;
    const { i, d, x, v } = p,
      b = bikes[p.b],
      s = t.sample(d),
      edge = t.width / 2 - 0.48;
    p.prevD = d;
    p.prevX = x;
    p.prevLean = p.lean;
    p.contact = false;
    let steer = (keys.right ? 1 : 0) - (keys.left ? 1 : 0),
      gas = keys.go ? 1 : c.cruise ? 0.44 : 0,
      brake = keys.brake ? 1 : 0;
    let limit = b.max;
    for (let h = 0; h <= 148; h += 6)
      limit = Math.min(
        limit,
        Math.sqrt(
          (13.8 * grip) / (Math.abs(t.sample(d + h).k) + 0.0003) + h * 16,
        ),
      );
    p.warn = v > limit * 0.93;
    if (i) {
      const pace =
        ({ Novice: 0.66, Sport: 0.815, Ace: 0.96 }[c.skill] || 0.8) +
        [0, -0.028, 0.012, 0.036][i];
      const ahead = riders.find(
        (o) =>
          o !== p &&
          !o.done &&
          o.d > d &&
          o.d < d + 17 &&
          Math.abs(o.x - x) < 1.55,
      );
      let line = [0, 2.2, -2.3, 0][i] + Math.sin(d / 50 + i) * 0.45;
      if (i === 3 && c.skill === "Novice") line += 1.34;
      if (ahead)
        line = clamp(ahead.x + (ahead.x > 0 ? -2 : 2), -edge + 0.7, edge - 0.7);
      steer = clamp((line - x) * 0.64, -1, 1);
      gas = v < limit * pace ? pace : 0;
      brake = v > limit * pace + 1 ? 0.75 : 0;
    } else if (c.assist && v > limit) {
      brake = Math.max(brake, clamp((v - limit) * 0.34, 0, 1));
    }
    p.brake = brake > 0;
    p.tuck = !i && !!keys.tuck && v > 12 && Math.abs(p.lean) < 0.5;
    const acc = brake
      ? -13 * grip * brake
      : gas *
          (6.9 + b.kw / 30) *
          (1 - (v / (b.max * (p.tuck ? 1.055 : 1))) ** 2) -
        (gas ? 0.26 : p.b === 4 ? 3.3 : 2) -
        s.f.y * 8;
    p.v = clamp(v + acc * dt, 0, b.max * 1.07);
    p.fork = approach(p.fork, brake * 0.043 - gas * 0.009, 0.002);
    p.turn = approach(p.turn, steer, 0.062);
    const lateral = s.k * v * v,
      excess =
        Math.sign(lateral) * Math.max(0, Math.abs(lateral) - 15.4 * grip);
    const target =
      p.turn * Math.min(6.8, v * 0.49) -
      clamp(excess * 0.52, -9, 9) -
      (i || !c.assist || steer ? 0 : x * 0.38);
    p.lat = approach(p.lat, target, dt * 17 * grip);
    p.x += p.lat * dt;
    p.lean = approach(
      p.lean,
      clamp(
        Math.atan2(lateral + 6.5 * p.turn * Math.min(v / 10, 1), 10),
        -1.03,
        1.03,
      ),
      dt * 2.85,
    );
    if (Math.abs(p.x) >= edge) {
      if (!p.rail) {
        p.hits++;
        p.v *= 0.68;
      }
      p.rail = true;
      p.lat = 0;
      p.x = clamp(p.x, -edge, edge);
      p.v = Math.max(0, p.v - 0.18);
    } else if (Math.abs(p.x) < edge - 0.22) p.rail = false;
    p.d += (p.v * dt) / (1 - clamp(p.x * s.k, -0.17, 0.17));
    p.roll += (p.v * dt) / 0.306;
    const ratio = [2.82, 2.08, 1.66, 1.36, 1.15, 1];
    const rev = () =>
      Math.max(1400, ((b.rpm * p.v) / b.max) * ratio[p.gear - 1]);
    if (rev() > b.rpm * 0.98 && p.gear < 6) {
      p.gear++;
      p.shift = g.ticks + 5;
    }
    if (rev() < b.rpm * 0.6 && p.gear > 1) p.gear--;
    p.rpm = rev();
  }
  for (let a of riders)
    for (let b of riders)
      if (
        a.i < b.i &&
        !a.done &&
        !b.done &&
        Math.abs(a.d - b.d) < 1.9 &&
        Math.abs(a.x - b.x) < 0.92
      ) {
        a.contact = b.contact = true;
        const sign = a.x > b.x ? 1 : -1,
          delta = (0.93 - Math.abs(a.x - b.x)) * 0.5 * sign;
        a.x += delta;
        b.x -= delta;
        const rear = a.d < b.d ? a : b,
          front = rear === a ? b : a;
        rear.v = Math.min(rear.v, front.v * 0.98);
      }
  for (let p of riders) progress(g, p, p.prevD);
  for (let p of riders)
    p.place =
      1 +
      riders.filter(
        (o) => o !== p && (o.done ? !p.done || o.ms < p.ms : o.d > p.d),
      ).length;
}
