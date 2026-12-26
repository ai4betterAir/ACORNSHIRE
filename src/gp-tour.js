// Centreline control points are in local metres, rescaled to the advertised lap.
export const circuits = [
  {
    name: "Lighthouse Loop",
    scene: "bay",
    length: 1200,
    tag: "Coastal bends",
    points: [
      [0, 0, 0],
      [0, 0, -95],
      [45, 3, -166],
      [153, 8, -169],
      [208, 10, -84],
      [302, 5, -59],
      [360, 2, 18],
      [307, 0, 95],
      [207, 1, 99],
      [114, 4, 163],
      [14, 2, 114],
    ],
  },
  {
    name: "Alpine Crest",
    scene: "alps",
    length: 1400,
    tag: "Mountain switchbacks",
    points: [
      [0, 1, 0],
      [12, 6, -97],
      [80, 14, -159],
      [152, 19, -126],
      [157, 14, -44],
      [234, 9, -39],
      [293, 13, -116],
      [361, 15, -95],
      [370, 9, 12],
      [301, 4, 85],
      [218, 1, 92],
      [138, 2, 48],
      [62, 0, 103],
      [4, 0, 75],
    ],
  },
  {
    name: "Copper Canyon",
    scene: "mesa",
    length: 1600,
    tag: "Sweeping desert turns",
    points: [
      [0, 0, 0],
      [-54, 3, -123],
      [-9, 6, -196],
      [104, 3, -173],
      [199, 2, -206],
      [261, 6, -158],
      [217, 11, -47],
      [275, 12, 15],
      [373, 8, 25],
      [388, 3, 104],
      [298, 0, 173],
      [162, 5, 189],
      [47, 7, 147],
      [41, 4, 67],
    ],
  },
  {
    name: "Midnight Quay",
    scene: "night",
    length: 1800,
    tag: "City lights and chicanes",
    points: [
      [0, 0, 0],
      [0, 0, -132],
      [50, 2, -182],
      [212, 2, -182],
      [265, 1, -126],
      [240, 0, -48],
      [289, 1, 0],
      [405, 5, 0],
      [457, 4, 54],
      [450, 0, 161],
      [380, 0, 206],
      [300, 1, 145],
      [221, 0, 148],
      [151, 1, 205],
      [55, 0, 205],
      [0, 0, 149],
      [51, 2, 78],
    ],
  },
];
export const equipment = [
  [
    "Wheels",
    "Factory",
    "Graphite",
    "Bronze",
    "Champion gold",
    "Silver",
    "Glacier blue",
    "Crimson",
    "Emerald",
  ],
  [
    "Stripes",
    "Factory",
    "Clean",
    "Ice white",
    "Sunset",
    "Ocean",
    "Ember",
    "Crown gold",
  ],
  ["Rear aero", "Factory", "Carbon lip", "Race wing", "Twin wing"],
  ["Lights", "Clear", "Ice blue", "Amber", "Violet", "Mint", "Rose"],
  ["Trim", "Standard", "Tow loops", "Rally lamps", "Carbon fins"],
  ["Spokes", "Original", "Six spoke", "Cross mesh", "Turbine"],
];
const signatureParts = {
  1: ["Roof", "Rally scoop", "Smooth", "Painted scoop"],
  2: ["Accents", "Sunburst", "Ice white", "Copper"],
  3: ["Seats", "Caramel", "Espresso", "Ivory"],
};
export function fittings(car) {
  return signatureParts[car] ? [...equipment, signatureParts[car]] : equipment;
}
// First two options in each row are available immediately.
export const prizes = [
  [0, 2],
  [3, 2],
  [2, 2],
  [1, 2],
  [4, 2],
  [3, 3],
  [4, 3],
  [0, 3],
  [0, 5],
  [1, 4],
  [3, 4],
  [0, 6],
  [1, 5],
  [3, 5],
  [0, 7],
  [1, 6],
];
export const levels = [
  { track: 0, laps: 1, title: "First flag", goal: "Finish one lap" },
  {
    track: 1,
    laps: 1,
    title: "Peak boost",
    goal: "Hit one boost strip",
    boosts: 1,
  },
  {
    track: 2,
    laps: 1,
    title: "Desert sprint",
    goal: "Finish within 49 seconds",
    limit: 49,
  },
  {
    track: 3,
    laps: 1,
    title: "City podium",
    goal: "Finish in the top three",
    place: 3,
  },
  {
    track: 0,
    laps: 2,
    title: "Clean coast",
    goal: "Hit the rails at most twice",
    hits: 2,
  },
  {
    track: 1,
    laps: 2,
    title: "Summit run",
    goal: "Collect four boosts",
    boosts: 4,
  },
  {
    track: 2,
    laps: 2,
    title: "Copper chase",
    goal: "Finish in the top two",
    place: 2,
  },
  {
    track: 3,
    laps: 2,
    title: "Harbour final",
    goal: "Win the night race",
    place: 1,
  },
  {
    track: 0,
    laps: 1,
    title: "Coastal shower",
    weather: "Rain",
    time: "Day",
    goal: "Finish with no rail hits",
    hits: 0,
  },
  {
    track: 1,
    laps: 2,
    title: "Cloud line",
    weather: "Mist",
    time: "Day",
    goal: "Set a lap under 36 s",
    fast: 36,
  },
  {
    track: 2,
    laps: 2,
    title: "Dust runner",
    weather: "Dust",
    time: "Sunset",
    goal: "Reach 185 km/h and finish",
    peak: 185,
  },
  {
    track: 3,
    laps: 2,
    title: "Neon spray",
    weather: "Rain",
    time: "Night",
    goal: "Top three with four boosts",
    place: 3,
    boosts: 4,
  },
  {
    track: 0,
    laps: 3,
    title: "Golden hour",
    weather: "Clear",
    time: "Sunset",
    goal: "Three laps within 88 s",
    limit: 88,
  },
  {
    track: 1,
    laps: 3,
    title: "Mountain storm",
    weather: "Rain",
    time: "Day",
    goal: "Six boosts, at most four hits",
    boosts: 6,
    hits: 4,
  },
  {
    track: 2,
    laps: 3,
    title: "Canyon rally",
    weather: "Dust",
    time: "Day",
    goal: "Top two and a lap under 43 s",
    place: 2,
    fast: 43,
  },
  {
    track: 3,
    laps: 3,
    title: "Midnight crown",
    weather: "Rain",
    time: "Night",
    goal: "Win · 6 boosts · max 3 hits",
    place: 1,
    boosts: 6,
    hits: 3,
  },
];
export function passed(event, p, place) {
  return (
    p.done > 0 &&
    place <= (event.place ?? 4) &&
    p.done <= (event.limit ?? Infinity) &&
    p.boosts >= (event.boosts ?? 0) &&
    p.hits <= (event.hits ?? Infinity) &&
    (!event.fast || p.fastest < event.fast) &&
    (!event.peak || p.peak >= event.peak)
  );
}
export function requirement(group, option) {
  if (group === 6 || option < 2 || (group === 0 && option === 4)) return 0;
  if (group === 5) return option === 2 ? 2 : 5;
  const i = prizes.findIndex(([a, b]) => group === a && option === b);
  return i < 0 ? (group === 1 ? 3 : 6) : i + 1;
}
export function prize(level) {
  const names = [];
  equipment.forEach(([part, ...opts], g) =>
    opts.forEach((name, i) => {
      if (level > 0 && requirement(g, i) === level)
        names.push(part.toLowerCase() + " · " + name);
    }),
  );
  return names.join(" and ");
}
export function challenge(event, p, time) {
  const goals = [];
  if (event.place) goals.push(event.place === 1 ? "Win" : "Top " + event.place);
  if (event.boosts) goals.push("Boosts " + p.boosts + "/" + event.boosts);
  if (event.hits === 0)
    goals.push(p.hits ? "Rail touched" : "Keep clear of rails");
  else if (event.hits != null) goals.push("Hits " + p.hits + "/" + event.hits);
  if (event.peak) goals.push("Peak " + p.peak + "/" + event.peak + " km/h");
  if (event.fast)
    goals.push(
      "Lap " +
        (Number.isFinite(p.fastest) ? p.fastest.toFixed(2) : "–") +
        " / " +
        event.fast +
        " s",
    );
  if (event.limit)
    goals.push(
      Math.max(0, event.limit - Math.max(0, time)).toFixed(1) + " s left",
    );
  return goals.join(" · ") || event.goal;
}
export function recordKey(track, rounds, weather, level) {
  if (level >= 0) return "cup-" + level;
  return track + "-" + rounds + (weather === "Clear" ? "" : "-" + weather);
}
export function restore(raw) {
  const result = { completed: 0, times: {}, drivers: [] };
  let user = {};
  try {
    user = JSON.parse(raw) || {};
  } catch {}
  if (
    Number.isInteger(user.completed) &&
    user.completed >= 0 &&
    user.completed <= levels.length
  )
    result.completed = user.completed;
  for (const [key, value] of Object.entries(user.times || {}))
    if (
      /^(?:[0-3]-[12](?:-Rain|-Dust|-Mist)?|cup-(?:[0-9]|1[0-5]))$/.test(key) &&
      Number.isFinite(value) &&
      value > 0
    )
      result.times[key] = value;
  const valid = (n) => Number.isInteger(n) && n >= 0 && n < 6;
  function loadSetup(d, car) {
    return {
      color: valid(d?.color) ? d.color : factoryPaint[car],
      kit: fittings(car).map((row, g) => {
        const v = d?.kit?.[g];
        return Number.isInteger(v) &&
          v >= 0 &&
          v < row.length - 1 &&
          requirement(g, v) <= result.completed
          ? v
          : 0;
      }),
    };
  }
  for (let i = 0; i < 2; i++) {
    const d = user.drivers?.[i],
      car = valid(d?.car) ? d.car : i;
    const setups = {};
    for (let j = 0; j < 6; j++)
      if (j !== car && d?.setups?.[j]) setups[j] = loadSetup(d.setups[j], j);
    result.drivers.push({ car, ...loadSetup(d, car), setups });
  }
  return result;
}
export const factoryPaint = [0, 1, 2, 5, 3, 4];
export function originalLook(car) {
  return { color: factoryPaint[car], kit: fittings(car).map(() => 0) };
}
export function changeCar(driver, car) {
  if (driver.car === car) return;
  driver.setups[driver.car] = { color: driver.color, kit: driver.kit };
  Object.assign(driver, { car }, driver.setups[car] ?? originalLook(car));
  delete driver.setups[car];
}
