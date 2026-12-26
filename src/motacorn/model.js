import { savePose } from "./motion.js";
import {
  conditions,
  thermal,
  initService,
  serviceStep,
  legal,
} from "./conditions.js";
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
  [
    "Mica 600",
    "Inline four",
    172,
    1385,
    93,
    14500,
    120,
    180,
    "#c3ccd7",
    "#343996",
    "Precise high-rev sport",
  ],
  [
    "Tallow 820",
    "Triple",
    188,
    1435,
    104,
    11800,
    120,
    180,
    "#e4a025",
    "#34475e",
    "Broad climbing torque",
  ],
  [
    "Gale 950",
    "V-twin",
    195,
    1455,
    112,
    10800,
    120,
    190,
    "#8d193c",
    "#d8a658",
    "Strong corner exits",
  ],
  [
    "Flint 690",
    "Single",
    154,
    1430,
    55,
    8500,
    120,
    160,
    "#ebece5",
    "#fc5819",
    "Long travel • quick steering",
  ],
  [
    "Ravel 1000",
    "Inline four",
    198,
    1465,
    149,
    13500,
    120,
    200,
    "#12245c",
    "#47bada",
    "Stable at speed",
  ],
  [
    "Diadem V4",
    "V4",
    190,
    1440,
    157,
    14200,
    120,
    200,
    "#94182b",
    "#ffc369",
    "Close ratios • rapid drive",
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
    id: "B" + String(i + 1).padStart(2, "0"),
    rearCamera: [2, 6, 7, 8, 10, 11].includes(i),
    max: [47, 54, 72, 59, 61, 66, 71, 74, 76, 56, 86, 89][i],
    cyl: [1, 2, 3, 4, 2, 2, 4, 3, 2, 1, 4, 4][i],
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
  [
    "Windlass Sound",
    1730,
    12,
    "Day",
    "Tidal barrage",
    "horizons",
    [
      [0, 0, 0],
      [0, 0, -165],
      [0, 0, -328],
      [37, 2, -412],
      [126, 5, -453],
      [231, 12, -412],
      [222, 17, -308],
      [166, 15, -245],
      [212, 10, -172],
      [331, 6, -183],
      [390, 4, -102],
      [353, 3, 23],
      [233, 0, 62],
      [105, 0, 14],
      [39, 0, 65],
      [0, 0, 42],
    ],
  ],
  [
    "Bellbird Hollow",
    1910,
    10.8,
    "Day",
    "Wooded descent",
    "horizons",
    [
      [0, 0, 0],
      [0, 0, -116],
      [-71, 8, -209],
      [-152, 15, -237],
      [-191, 26, -326],
      [-140, 34, -385],
      [-34, 35, -340],
      [76, 30, -405],
      [166, 26, -368],
      [119, 22, -279],
      [178, 16, -199],
      [270, 10, -111],
      [206, 6, -20],
      [98, 3, -83],
      [65, 1, -29],
      [116, 0, 64],
      [36, 0, 97],
      [0, 0, 42],
    ],
  ],
  [
    "Ochre Works",
    2030,
    12.6,
    "Dusk",
    "Quarry esses",
    "horizons",
    [
      [0, 0, 0],
      [0, 0, -167],
      [0, 1, -317],
      [-47, 3, -386],
      [-198, 5, -369],
      [-287, 4, -431],
      [-394, 9, -397],
      [-337, 11, -275],
      [-378, 15, -194],
      [-294, 12, -133],
      [-265, 8, -18],
      [-159, 4, 20],
      [-203, 2, 123],
      [-124, 1, 207],
      [-23, 0, 148],
      [0, 0, 53],
    ],
  ],
  [
    "Lantern Reach",
    2100,
    12,
    "Night",
    "Festival riverfront",
    "horizons",
    [
      [0, 0, 0],
      [0, 0, -117],
      [42, 0, -215],
      [145, 1, -271],
      [169, 2, -357],
      [115, 3, -400],
      [42, 2, -350],
      [-65, 0, -371],
      [-167, 0, -277],
      [-135, 1, -155],
      [-215, 0, -61],
      [-163, 0, 50],
      [-64, 1, 83],
      [-13, 1, 178],
      [98, 0, 188],
      [144, 0, 89],
      [75, 0, 36],
      [18, 0, 75],
      [0, 0, 46],
    ],
  ],
  [
    "Pearlcut Cove",
    1950,
    11.8,
    "Day",
    "Limestone tunnel",
    "expanse",
    [
      [0, 0, 0],
      [0, 1, -110],
      [25, 6, -176],
      [130, 9, -239],
      [142, 7, -317],
      [85, 4, -372],
      [119, 3, -462],
      [261, 2, -474],
      [352, 10, -396],
      [314, 16, -299],
      [227, 17, -209],
      [266, 11, -117],
      [393, 8, -96],
      [410, 5, -4],
      [318, 4, 22],
      [227, 3, -55],
      [115, 3, -23],
      [109, 1, 93],
      [27, 0, 98],
      [0, 0, 42],
    ],
  ],
  [
    "Maple Kilns",
    2160,
    11.6,
    "Day",
    "Pottery village",
    "expanse",
    [
      [0, 0, 0],
      [0, 3, -95],
      [-67, 10, -179],
      [0, 18, -275],
      [82, 25, -240],
      [170, 30, -336],
      [291, 35, -348],
      [323, 37, -257],
      [192, 34, -169],
      [166, 29, -93],
      [245, 19, -38],
      [360, 14, -104],
      [443, 11, -35],
      [397, 6, 112],
      [273, 5, 155],
      [228, 2, 68],
      [139, 2, 23],
      [94, 0, 139],
      [15, 0, 111],
      [0, 0, 40],
    ],
  ],
  [
    "Solar Basin",
    2290,
    13.6,
    "Dusk",
    "Solar straight",
    "expanse",
    [
      [0, 0, 0],
      [0, 0, -210],
      [0, 0, -445],
      [0, 0, -560],
      [0, 0, -605],
      [14, 0, -642],
      [38, 0, -661],
      [144, 2, -683],
      [213, 4, -604],
      [200, 9, -446],
      [311, 12, -343],
      [312, 9, -211],
      [234, 6, -149],
      [146, 5, -202],
      [92, 4, -127],
      [188, 3, -32],
      [255, 0, 78],
      [178, 0, 146],
      [34, 0, 103],
      [0, 0, 38],
    ],
  ],
  [
    "Stormglass Port",
    2460,
    12.4,
    "Night",
    "Ferry terminal",
    "expanse",
    [
      [0, 0, 0],
      [0, 0, -116],
      [74, 1, -238],
      [226, 1, -291],
      [270, 3, -411],
      [186, 2, -473],
      [69, 0, -417],
      [-33, 0, -510],
      [-142, 0, -435],
      [-106, 2, -309],
      [-207, 4, -200],
      [-331, 1, -229],
      [-383, 0, -104],
      [-279, 0, -35],
      [-133, 1, -92],
      [-83, 2, 9],
      [-167, 3, 133],
      [-92, 0, 229],
      [19, 0, 162],
      [0, 0, 66],
    ],
  ],
].map(([name, length, width, time, tag, sky, points], i) => ({
  code: "T" + String(i + 1).padStart(2, "0"),
  service: [486, 218, 1680, 336][i - 8],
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
const series = [
  [
    "First Shower",
    "Rain",
    "Day",
    1,
    "No barrier strikes",
    "Brake early above the surf",
    "Rainleaf fairing",
    { hits: 0 },
  ],
  [
    "Glass in the Cloud",
    "Fog",
    "Day",
    2,
    "Lap under 58 s",
    "Use the cistern as a braking marker",
    "Cloud silver levers",
    { fast: 58000 },
  ],
  [
    "Red Air",
    "Dust",
    "Dusk",
    2,
    "155 km/h in trap",
    "Tuck on the kiln straight",
    "Ember copper heel guards",
    { peak: 155, loan: 2 },
  ],
  [
    "Signals in the Rain",
    "Rain",
    "Night",
    2,
    "Top 3 • 4 exits",
    "Stand up beyond the lit arches",
    "Rainstroke wheel stripe",
    { place: 3, exits: 4 },
  ],
  [
    "Low Sun Run",
    "Dry",
    "Dusk",
    3,
    "Finish within 145 s",
    "Check the tower split",
    "Saffron tail stripe",
    { limit: 145000 },
  ],
  [
    "Downhill Rhythm",
    "Rain",
    "Day",
    3,
    "6 exits • ≤4 hits",
    "Ease on power after the glasshouse",
    "Fern green jacket",
    { exits: 6, hits: 4 },
  ],
  [
    "Kiln Pursuit",
    "Dust",
    "Day",
    3,
    "Top 2 • lap under 54 s",
    "Use the sweeper split",
    "Fired copper exhaust shield",
    { place: 2, fast: 54000 },
  ],
  [
    "Roundhouse Gold",
    "Rain",
    "Night",
    3,
    "Win • 6 exits • ≤3 hits",
    "Pass on the platform straight",
    "Roundhouse helmet",
    { place: 1, exits: 6, hits: 3 },
  ],
  [
    "Across the Lock",
    "Dry",
    "Day",
    2,
    "Top 3 • trap 170 km/h",
    "Tuck across the barrage",
    "Lockgate fork decals",
    { place: 3, peak: 170, loan: 6 },
  ],
  [
    "Valley Discipline",
    "Dry",
    "Day",
    2,
    "At most 1 strike",
    "Tightening bend at the tower",
    "Blue gum knee sliders",
    { hits: 1 },
  ],
  [
    "Quarry Pair",
    "Dry",
    "Dusk",
    2,
    "Top 2 • 6 exits",
    "Pass beyond the conveyor",
    "Quarry ochre rims",
    { place: 2, exits: 6 },
  ],
  [
    "After the Lanterns",
    "Dry",
    "Night",
    2,
    "Top 3 • lap under 68 s",
    "Brake before leaving the tunnel",
    "Paper lantern livery",
    { place: 3, fast: 68000 },
  ],
  [
    "Barrage Rain",
    "Rain",
    "Dusk",
    3,
    "2 exits every lap",
    "Follow the yellow boards",
    "Tidal teal gloves",
    { each: 2 },
  ],
  [
    "Bells in the Mist",
    "Fog",
    "Day",
    3,
    "Top 2 • ≤3 strikes",
    "Watch the downhill left",
    "Silver bell tank trim",
    { place: 2, hits: 3 },
  ],
  [
    "Three Turns Ahead",
    "Dust",
    "Day",
    3,
    "≤204 s • 8 exits",
    "Watch your cumulative splits",
    "Sandglass race boots",
    { limit: 204000, exits: 8 },
  ],
  [
    "River Lights",
    "Rain",
    "Night",
    3,
    "Win • 8 exits • ≤3 hits",
    "Straighten for both river exits",
    "Festival gold helmet",
    { place: 1, exits: 8, hits: 3 },
  ],

  [
    "Through the Cut",
    "Dry",
    "Day",
    2,
    "Top 3 • 4 exits",
    "Look beyond the blind right",
    "Pearl edge fairing",
    { place: 3, exits: 4 },
  ],
  [
    "Clay and Leaves",
    "Dry",
    "Day",
    2,
    "Lap under 72 s • ≤2 strikes",
    "Crest at the pottery sheds",
    "Russet seat stitching",
    { fast: 72000, hits: 2, loan: 10 },
  ],
  [
    "Chasing the Sun",
    "Dry",
    "Dusk",
    2,
    "205 km/h in trap • Top 2",
    "Brake after the speed trap",
    "Sunfoil wheel finish",
    { place: 2, peak: 205, loan: 10 },
  ],
  [
    "Ferry Sprint",
    "Dry",
    "Night",
    2,
    "Top 2 • 3 exits every lap",
    "Stand up after the final S",
    "Ferry white race suit",
    { place: 2, each: 3 },
  ],
  [
    "Rain on Limestone",
    "Rain",
    "Day",
    3,
    "Top 3 • No strikes",
    "Grip changes outside the tunnel",
    "Seaspray tank graphic",
    { place: 3, hits: 0 },
  ],
  [
    "Village Pursuit",
    "Fog",
    "Day",
    3,
    "Top 2 • Lap under 70 s",
    "Watch the ridge before the late apex",
    "Kiln smoke visor trim",
    { place: 2, fast: 70000, loan: 10 },
  ],
  [
    "Three Lines in Red",
    "Dust",
    "Day",
    3,
    "≤220 s • 3 exits every lap",
    "Keep three clean exits on each lap",
    "Basalt carbon cowl",
    { limit: 220000, each: 3, loan: 2 },
  ],
  [
    "The Motacorn Crown",
    "Rain",
    "Night",
    3,
    "Win • 10 exits • ≤2 strikes",
    "Straighten between the last two gates",
    "Crownline champion livery",
    { place: 1, exits: 10, hits: 2, loan: 11 },
  ],
];
for (let [
  n,
  [name, weather, time, laps, goal, hint, prize, objectives],
] of series.entries()) {
  events.push({
    name,
    weather,
    time,
    laps,
    goal,
    hint,
    prize,
    ...objectives,
    skill: n % 8 < 4 ? "Sport" : "Ace",
    track: (n % 4) + 4 * Math.floor(n / 8),
  });
}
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
    return { p, f, x, y, q, k, bank };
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
    const from = id === 10 && i === 0 ? 566 : Math.round((L * (i + 0.1)) / 4),
      end = id === 10 && i === 0 ? 800 : Math.round((L * (i + 0.96)) / 4);
    let apex = from;
    for (let n = from; n < end - 26; n++)
      if (Math.abs(sample(n).k) > Math.abs(sample(apex).k)) apex = n;
    let out = apex + 12;
    while (
      out < end &&
      Math.abs(sample(out).k) > Math.abs(sample(apex).k) * 0.65
    )
      out++;
    // On the long Solar Basin horseshoe, wait for the rider to unwind the lean.
    if (id === 10 && i === 0) out = 704;
    return { entry: apex - 22, apex, out };
  });
  const trap =
    id === 10
      ? [405, 525]
      : id === 2
        ? [215, 317]
        : id === 4
          ? [195, 277]
          : null;
  return { ...r, id, at, sample, zones, samples, trap };
}
export function score(e, p) {
  if (!p.done || p.lap !== e.laps || p.sectors !== e.laps * 4)
    return "Complete all sectors";
  const misses = [];
  if (e.exits && p.exits < e.exits)
    misses.push("Clean exits " + p.exits + " / " + e.exits);
  if (e.each && (p.byLap?.length !== e.laps || p.byLap.some((n) => n < e.each)))
    misses.push("Need " + e.each + " clean exits on every lap");
  if (e.hits != null && p.hits > e.hits)
    misses.push(p.hits + " strikes (limit " + e.hits + ")");
  if (e.limit && p.ms > e.limit)
    misses.push("Over by " + ((p.ms - e.limit) / 1000).toFixed(3) + " s");
  if (e.fast && !(p.fastest < e.fast))
    misses.push("Need a valid lap under " + e.fast / 1000 + " s");
  if (e.peak && !(p.peak >= e.peak))
    misses.push("Trap speed below " + e.peak + " km/h");
  if (e.place && p.place > e.place)
    misses.push("Finished P" + p.place + " • need P" + e.place + " or better");
  return misses.join(" / ");
}
export function record(profile, index, key, p, eligible = true) {
  if (
    !eligible ||
    !p.done ||
    p.unranked ||
    (p.endurance && !legal(p)) ||
    index >= events.length
  )
    return false;
  if (index >= 0 && (index > profile.won || score(events[index], p)))
    return false;
  const first = index === profile.won;
  if (first) profile.won++;
  profile.best[key] = Math.min(profile.best[key] || Infinity, p.ms);
  return first;
}
export function race(track, config) {
  const lanes = config.twin ? [-1.6, 1.6] : [-0.9, 1.9, -2.3, 0.3];
  const starts = config.twin ? [0, 0] : [0, 4, 8, 12];
  let riders = lanes.map((_, i) => ({
    i,
    b: i ? (config.twin ? config.second : [1, 0, 2][i - 1]) : config.bike,
    human: !i || !!config.twin,
    unranked: !!(config.twin || config.practice),
    invalidLaps: [],
    byLap: [],
    peak: 0,
    fastest: Infinity,
    draft: 0,
    grip: 1,
    penalty: 0,
    invalid: false,
    compression: 0,
    posture: 0,

    d: starts[i],
    x: lanes[i],
    v: 0,
    lean: 0,
    roll: 0,
    prevD: starts[i],
    prevX: lanes[i],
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
    place: config.twin ? 1 : 4 - i,
    done: false,
    ms: 0,
    clean: true,
    contact: false,
    rail: false,
    turn: 0,
    fork: 0,
    shock: 0,
    forkRate: 0,
    shockRate: 0,
    lift: 0,
    slip: 0,
    steering: 0,
    impact: { left: 0, right: 0, nose: 0, tail: 0 },
    damage: 0,
    checkpoint: 0,
    fade: 0,
    warning: 0,
    frontHeight: 0,
    rearHeight: 0,
    frontUse: 0,
    rearUse: 0,
  }));
  for (const p of riders) {
    initService(p, config);
    p.endurance = !!config.endurance;
    p.unranked ||= !!config.drill || !!config.trial;
  }
  if (config.trial || config.drill) riders.length = 1;
  if (config.drill) riders[0].d = riders[0].prevD = track.service - 99;
  const practice = config.practice,
    zone = track.zones[config.zone || 0];
  if (practice) {
    riders.length = 1;
    riders[0].d = riders[0].prevD = Math.max(0, zone.entry - 110);
  }
  return {
    track,
    config: { ...config },
    riders,
    p: riders[0],
    ticks: 0,
    sky: conditions(config.weather, 0, config.seed),
    practiceEnd: practice ? zone.out + 12 : null,
  };
}
export function progress(g, p, old) {
  const { track: t, config: c } = g,
    L = t.length;
  if (p.d <= old || p.done) return;
  const offset = p.lap * L,
    prior = old - offset,
    now = p.d - offset;
  if (t.trap && now >= t.trap[0] && now <= t.trap[1])
    p.peak = Math.max(p.peak, p.v * 3.6);
  if (
    prior < (t.id === 0 ? 63 : t.zones[0].out) &&
    now >= (t.id === 0 ? 63 : t.zones[0].out)
  ) {
    p.split = Math.round((g.ticks * 1000) / 60) + p.penalty;
    p.splitUntil = g.ticks + 105;
  }
  for (let z of t.zones) {
    if (prior < z.entry && now >= z.entry) p.clean = true;
    if (p.contact || p.rail || p.off) p.clean = false;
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
  if (c.practice) {
    if (p.d >= g.practiceEnd) {
      p.done = true;
      p.ms = Math.round((g.ticks * 1000) / 60);
    }
    return;
  }
  const mark = ((p.sectors + 1) * L) / 4;
  if (old < mark && p.d >= mark) {
    p.sectors++;
    p.checkpoint = mark;
    if (p.sectors % 4 === 0) {
      p.lap++;
      p.gates?.clear();
      p.byLap.push(p.lapExits);
      p.lapExits = 0;
      const time =
        p.penalty +
        Math.round(((g.ticks - (p.d - mark) / (p.d - old)) * 1000) / 60);
      p.times.push(time - p.last);
      p.invalidLaps.push(p.invalid);
      if (!p.invalid) p.fastest = Math.min(p.fastest, time - p.last);
      p.invalid = false;
      p.last = time;
      if (p.lap === c.laps) {
        if (c.endurance && !legal(p)) p.unranked = true;
        p.done = true;
        p.ms = time;
        p.d = mark;
      }
    }
  }
}
const approach = (a, b, h) => a + clamp(b - a, -h, h);
export function inWake(p, others) {
  return others.some(
    (o) =>
      o !== p &&
      !o.done &&
      o.v > 14 &&
      o.d - p.d > 2.4 &&
      o.d - p.d < 19 &&
      Math.abs(p.x - o.x) < 0.83,
  );
}
export function passingLine(p, front, riders, edge, bend) {
  if (Math.abs(bend) > 0.028) return null;
  for (const dir of front.x > 0 ? [-1, 1] : [1, -1]) {
    const x = front.x + dir * 2;
    if (Math.abs(x) > edge - 0.65) continue;
    if (
      !riders.some(
        (o) =>
          o !== p &&
          o !== front &&
          !o.done &&
          o.d > p.d - 4 &&
          o.d < front.d + 7 &&
          o.x >= Math.min(x, p.x) - 1.23 &&
          o.x <= Math.max(x, p.x) + 1.23,
      )
    )
      return x;
  }
  return null;
}
// Only an ordered timing checkpoint may become a restart location.
export function recover(g, p = g.p) {
  if (p.done || g.config.practice || g.config.drill) return false;
  if (p.service.phase !== "track") {
    p.service.phase = "track";
    p.service.remaining = 0;
    p.service.waiting = false;
  }
  const at = Math.min(p.checkpoint, p.d);

  const line = [0, -1.4, 1.4, -2.8, 2.8].find(
    (x) =>
      !g.riders.some(
        (o) =>
          o !== p &&
          !o.done &&
          Math.abs(o.d - at) < 6 &&
          Math.abs(o.x - x) < 1.04,
      ),
  );
  if (line === undefined) return false;
  p.penalty += 3000;
  p.recoveryTime = g.ticks + 140;
  Object.assign(p, {
    previousPose: undefined,
    d: at,
    prevD: at,
    slip: 0,
    fork: 0,
    shock: 0,
    forkRate: 0,
    shockRate: 0,
    lift: 0,
    steering: 0,
    warning: 0,
    fade: 0,
    frontHeight: 0,
    rearHeight: 0,
    off: false,
    brake: false,
    posture: 0,
    x: line,
    prevX: line,
    line,
    lat: 0,
    turn: 0,
    lean: 0,
    prevLean: 0,
    v: 0,
    gear: 1,
    rpm: 1400,
    rail: false,
    contact: false,
    clean: false,
    invalid: true,
  });
  return true;
}
export function impact(p, side, severity) {
  p.impact[side] = clamp(p.impact[side] + severity, 0, 1);
  p.damage = Math.min(
    1,
    Object.values(p.impact).reduce((sum, d) => sum + d, 0) * 0.65,
  );
}
function spring(p, name, target, rate, capacity) {
  const key = name + "Rate";
  p[key] += dt * ((target - p[name]) * rate * rate - 1.64 * rate * p[key]);
  p[name] = clamp(p[name] + dt * p[key], -0.026, capacity);
}
// Height at each tyre relative to the road plane at the bike centre.
function height(t, s, u, offset) {
  const h = t.sample(u),
    dx = h.p.x - s.p.x,
    dy = h.p.y - s.p.y,
    dz = h.p.z - s.p.z;
  return (
    dx * s.y.x +
    dy * s.y.y +
    dz * s.y.z +
    clamp((Math.abs(offset) - t.width / 2) * 0.105, 0, 0.052)
  );
}
export function complete(g) {
  return g.config.twin ? g.riders.every((p) => p.done) : g.p.done;
}
export function step(g, first = {}, second = {}) {
  if (complete(g)) return;
  g.ticks++;
  const { riders, track: t, config: c } = g,
    sky = (g.sky = conditions(c.weather, g.ticks, c.seed));
  for (let p of riders) {
    if (p.done) continue;
    savePose(p);
    const baseGrip = thermal(p, t, sky, c.weather);
    if (serviceStep(g, p)) continue;
    if (p.fade > 0) {
      if (--p.fade === 0) recover(g, p);
      continue;
    }
    const { i, d, x, v } = p,
      b = bikes[p.b],
      s = t.sample(d),
      edge = t.width / 2 + 0.35,
      keys = i ? second : first;
    const half = t.width / 2;
    const contact = [
      x + (b.base * 0.5 * p.lat) / Math.max(v, 3),
      x - (b.base * 0.5 * p.lat) / Math.max(v, 3),
    ];
    p.kerb = contact.some((x) => Math.abs(x) > half - 0.31);
    p.off = Math.abs(x) > half + 0.22;
    const grip = baseGrip * (p.kerb ? 0.88 - 0.22 * p.water : 1);
    p.grip = grip;
    p.draft = approach(p.draft, inWake(p, riders) ? 1 : 0, dt * 3);

    p.prevD = d;
    p.prevX = x;
    p.prevLean = p.lean;
    p.contact = false;
    let steer = (keys.right ? 1 : 0) - (keys.left ? 1 : 0),
      gas = keys.go ? 1 : c.cruise ? 0.44 : 0,
      brake = keys.brake ? 1 : 0;
    let limit = b.max;
    for (let h = 0; h <= (c.weather === "Fog" ? 98 : 148); h += 6)
      limit = Math.min(
        limit,
        Math.sqrt(
          (13.8 * grip) / (Math.abs(t.sample(d + h).k) + 0.0003) +
            h * 15 * grip,
        ),
      );
    p.warn = v > limit * 0.93;
    if (!p.human) {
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
      p.yielding = false;
      if (ahead) {
        let target = passingLine(p, ahead, riders, edge, t.sample(d + 14).k);
        if (target == null) {
          p.yielding = true;
          line = x;
          limit = Math.min(
            limit,
            Math.max(2, ahead.v + (ahead.d - d - 6) * 0.56),
          );
        } else line = target;
      }
      steer = clamp((line - x) * 0.64, -1, 1);
      gas = v < limit * pace ? pace : 0;
      brake = v > limit * pace + 1 ? 0.75 : 0;
    } else if ((c.assists?.[i] ?? c.assist) && v > limit) {
      brake = Math.max(brake, clamp((v - limit) * 0.34, 0, 1));
    }
    // Anticipate the limiter so the bike settles before it leaves the circuit.
    if (
      c.endurance &&
      !p.service.visits &&
      (c.drill || (p.service.lap === p.lap && p.lap >= 2 && p.lap <= 4))
    ) {
      const approach = t.service - 42 - (d % t.length);
      if (approach > 0 && approach < 170) {
        const safe = Math.sqrt((60 / 3.6) ** 2 + approach * 13 * grip);
        if (v > safe) {
          gas = 0;
          brake = Math.max(brake, clamp((v - safe) * 0.75, 0, 1));
        }
      }
    }
    p.brake = brake > 0;
    p.tuck =
      (p.human ? !!keys.tuck : v > 27) &&
      !brake &&
      v > 12 &&
      Math.abs(p.lean) < 0.5;
    p.posture = approach(p.posture, p.tuck ? 1 : 0, dt * 4);
    const load = clamp(brake * 0.23 - gas * 0.12, -0.13, 0.25);
    // Friction ellipse, calculated separately at the fork and swingarm.
    const lateral = s.k * v * v,
      corner = Math.abs(lateral - 9.81 * Math.sin(s.bank));
    const utilisation = (n, drive) =>
      Math.hypot(corner / (16.7 * grip), drive / (16.7 * grip * n));
    const output = (6.9 + b.kw / 30) * gas * Math.max(0, 1 - (v / b.max) ** 2);
    p.frontUse = utilisation(0.51 + load, brake * 9.8);
    p.rearUse = utilisation(0.49 - load, brake ? brake * 3.2 : output * 0.74);
    const demand = brake
      ? 0
      : Math.max(0, p.rearUse - 0.94) *
        Math.min(1, Math.abs(p.lean) * 1.7) *
        gas;
    const tc = c.traction !== false;
    p.slip = approach(
      p.slip,
      clamp(demand * (tc ? 0.33 : 1), 0, 0.76),
      dt * (demand > p.slip ? 1.86 : 1.29),
    );
    if (p.slip > 0.081) p.warning = g.ticks + 33;
    const brakeFactor = Math.min(1, 1 / Math.max(p.frontUse, p.rearUse, 1));
    const torque = 1 - Math.min(0.44, (tc ? 0.72 : 0.42) * p.slip);
    const engineBrake =
      [2.8, 2, 1.8, 1.6, 3.3, 2.6, 1.75, 2.2, 3.25, 3.4, 2.2, 2.7][p.b] *
      (0.68 + (0.44 * p.rpm) / b.rpm);

    const acc = brake
      ? -13 *
        (1 - clamp((p.brakeTemp - 515) / 940, 0, 0.2)) *
        grip *
        brake *
        brakeFactor *
        (1 - 0.28 * Math.abs(Math.sin(p.lean)))
      : gas *
          torque *
          (p.b === 11 && p.shift > g.ticks ? 0.26 : 1) *
          ((6.9 + b.kw / 30) *
            (256 / (b.mass + 75)) ** 0.3 *
            (p.b === 6 ? 0.86 + (0.2 * p.rpm) / b.rpm : 1)) *
          (1 - (v / (b.max * (1 + p.posture * 0.055 + p.draft * 0.035))) ** 2) -
        (gas ? 0.26 : engineBrake) -
        s.f.y * 8 -
        p.damage * 0.52 * Math.min(1, v / 40);
    p.v = clamp(v + acc * dt, 0, b.max * 1.07);
    const long = p.b === 9,
      halfBase = b.base * 0.5;
    p.frontHeight = height(t, s, d + halfBase, contact[0]);
    p.rearHeight = height(t, s, d - halfBase, contact[1]);
    spring(
      p,
      "fork",
      p.frontHeight - acc * (long ? 0.006 : 0.0038),
      long ? 15 : 21,
      long ? 0.098 : 0.075,
    );
    spring(p, "shock", p.rearHeight + acc * 0.0026, 17, 0.068);
    p.steering = approach(
      p.steering,
      clamp(
        Math.atan(b.base * s.k) + (steer * 0.16) / (1 + v * 0.16),
        -0.21,
        0.21,
      ),
      dt * 1.8,
    );
    p.lift = approach(
      p.lift,
      Math.max(0, acc - 9.2) *
        Math.min(1, v / 6) *
        Math.max(0, 1 - v / 33) *
        (tc ? 0.009 : 0.023),
      dt * 0.18,
    );
    p.turn = approach(p.turn, steer, 0.062 * grip);
    p.compression = approach(p.compression, clamp(acc / 10, 0, 1), dt * 5);
    const excess =
      Math.sign(lateral) * Math.max(0, Math.abs(lateral) - 15.4 * grip);
    // With assist the rider can pick a line for an overtake and hold it.
    if (steer) p.line = clamp(x + p.lat * 0.16, -half + 0.65, half - 0.65);
    const target =
      p.turn * Math.min(6.8, v * 0.49) * Math.sqrt(grip) -
      clamp(excess * 0.52, -9, 9) -
      Math.sign(p.lean) * p.slip * 1.72 -
      (!p.human || !(c.assists?.[i] ?? c.assist) || steer
        ? 0
        : (x - (p.line ?? (c.twin ? (i ? 1.6 : -1.6) : 0))) * 0.38);
    p.lat = approach(p.lat, target, dt * 17 * grip);
    p.x += p.lat * dt;
    p.lean = approach(
      p.lean,
      clamp(
        (Math.atan2(lateral + 6.5 * p.turn * Math.min(v / 10, 1), 9.81) -
          s.bank) *
          Math.min(1, v / 4),
        -1.03,
        1.03,
      ),
      dt *
        (p.b === 9
          ? 3.4
          : p.b === 10
            ? 2.36
            : p.b === 7
              ? 2.49
              : p.b === 6
                ? 3.08
                : 2.85) *
        Math.sqrt(grip),
    );
    if (Math.abs(p.x) >= edge) {
      if (!p.rail) {
        p.hits++;
        impact(
          p,
          p.x < 0 ? "left" : "right",
          0.21 + Math.abs(p.lat) * 0.067 + v * 0.005,
        );
        if (
          !c.practice &&
          p.human &&
          ((v > 25 && Math.abs(p.lat) > 4.25) || v > 49)
        ) {
          p.fade = 33;
          p.v = 0;
          p.clean = false;
          p.prevD = p.d;
          continue;
        }
        p.v *= 0.68;
      }
      p.rail = true;
      p.lat = 0;
      p.x = clamp(p.x, -edge, edge);
      p.v = Math.max(0, p.v - 0.18);
    } else if (Math.abs(p.x) < edge - 0.22) p.rail = false;
    p.d += (p.v * dt) / (1 - clamp(p.x * s.k, -0.17, 0.17));
    p.roll += (Math.hypot(p.v, p.lat) * dt) / 0.306;
    const ratio =
      p.b === 11
        ? [2.69, 1.94, 1.52, 1.29, 1.12, 1]
        : [2.82, 2.08, 1.66, 1.36, 1.15, 1];
    // Combined primary and final reduction, calibrated in sixth at peak power.
    const wheelRpm = (p.v * 60) / (2 * Math.PI * 0.306),
      finalDrive = (b.rpm * 2 * Math.PI * 0.306) / (60 * b.max);
    const rev = () =>
      Math.max(
        1400 + gas * 1350 * Math.max(0, 1 - p.v / 6),
        wheelRpm * finalDrive * ratio[p.gear - 1],
      );
    if (rev() > b.rpm * 0.98 && p.gear < 6) {
      p.gear++;
      p.shift = g.ticks + 5;
    }
    if (rev() < b.rpm * 0.6 && p.gear > 1) p.gear--;
    p.rpm = approach(p.rpm, rev(), dt * 24500);
  }
  for (let a of riders)
    for (let b of riders)
      if (
        a.i < b.i &&
        a.service.phase === "track" &&
        b.service.phase === "track" &&
        !(a.protectedUntil > g.ticks || b.protectedUntil > g.ticks) &&
        !a.fade &&
        !b.fade &&
        !a.done &&
        !b.done &&
        Math.abs(a.d - b.d) < 1.9 &&
        Math.abs(a.x - b.x) < 0.92
      ) {
        if (!a.touching?.has(b.i)) {
          const closing = Math.abs(a.v - b.v);
          if (Math.abs(a.d - b.d) > 1.12 && closing > 3) {
            const front = a.d > b.d ? a : b,
              rear = front === a ? b : a;
            impact(rear, "nose", 0.18 + closing * 0.016);
            impact(front, "tail", 0.11 + closing * 0.012);
          } else if (Math.abs(a.lat - b.lat) > 1.8) {
            impact(a, a.x < b.x ? "right" : "left", 0.12);
            impact(b, b.x < a.x ? "right" : "left", 0.12);
          }
        }
        (a.nextTouch ??= new Set()).add(b.i);
        a.contact = b.contact = true;
        const sign = a.x > b.x ? 1 : -1,
          delta = (0.93 - Math.abs(a.x - b.x)) * 0.5 * sign;
        a.x += delta;
        b.x -= delta;
        const rear = a.d < b.d ? a : b,
          front = rear === a ? b : a;
        rear.v = Math.min(rear.v, front.v * 0.98);
      }
  for (let p of riders) {
    p.touching = p.nextTouch;
    p.nextTouch = null;
    if (!p.fade) progress(g, p, p.prevD);
  }
  for (let p of riders)
    p.place =
      1 +
      riders.filter(
        (o) => o !== p && (o.done ? !p.done || o.ms < p.ms : o.d > p.d),
      ).length;
}
