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

  {
    name: "Skyspan Bay",
    scene: "span",
    biome: 0,
    length: 1680,
    tag: "Cable bridges and marinas",
    points: [
      [0, 2, 0],
      [0, 5, -175],
      [37, 5, -260],
      [155, 1, -284],
      [225, 0, -208],
      [306, 2, -163],
      [415, 4, -202],
      [502, 7, -127],
      [488, 5, -7],
      [396, 4, 53],
      [222, 4, 53],
      [147, 0, 126],
      [44, 1, 116],
      [0, 2, 62],
    ],
  },
  {
    name: "Cedar Pass",
    scene: "cedar",
    biome: 1,
    length: 1840,
    tag: "Forest climbs and galleries",
    points: [
      [0, 1, 0],
      [0, 10, -146],
      [55, 17, -214],
      [145, 24, -189],
      [172, 27, -93],
      [220, 23, -32],
      [308, 17, -82],
      [360, 15, -195],
      [444, 9, -205],
      [508, 4, -127],
      [486, 1, -15],
      [394, 6, 81],
      [284, 12, 92],
      [196, 9, 167],
      [111, 4, 149],
      [48, 2, 84],
    ],
  },
  {
    name: "Sunstone Circuit",
    scene: "sunstone",
    biome: 2,
    length: 1960,
    tag: "Pit straight and desert esses",
    points: [
      [0, 0, 0],
      [0, 0, -212],
      [64, 3, -283],
      [205, 5, -272],
      [266, 10, -192],
      [358, 15, -178],
      [439, 11, -247],
      [536, 8, -207],
      [594, 5, -98],
      [564, 1, 66],
      [480, 4, 124],
      [400, 5, 74],
      [332, 2, 13],
      [194, 0, 61],
      [75, 0, 123],
      [0, 0, 76],
    ],
  },
  {
    name: "Prism Marina",
    scene: "prism",
    biome: 3,
    length: 2040,
    tag: "Illuminated waterfront",
    points: [
      [0, 3, 0],
      [0, 3, -183],
      [69, 3, -257],
      [162, 4, -231],
      [237, 6, -123],
      [356, 2, -116],
      [440, 3, -215],
      [562, 3, -184],
      [615, 1, -90],
      [592, 2, 38],
      [518, 5, 87],
      [387, 5, 92],
      [286, 2, 173],
      [200, 2, 162],
      [154, 2, 80],
      [60, 3, 80],
    ],
  },
  {
    name: "Chalkwater Run",
    scene: "chalk",
    biome: 0,
    expanse: true,
    length: 1880,
    tag: "Sea arches and sailboats",
    gaps: [
      [40, 287],
      [807, 955],
      [1492, 1646],
    ],
    points: [
      [0, 0, 0],
      [0, 0, -163],
      [68, 1, -242],
      [187, 2, -220],
      [256, 6, -145],
      [354, 8, -155],
      [475, 3, -239],
      [579, 1, -212],
      [602, 0, -110],
      [487, 2, -20],
      [427, 6, 89],
      [331, 8, 100],
      [230, 3, 32],
      [117, 1, 90],
      [21, 0, 72],
    ],
  },
  {
    name: "Emberleaf Ridge",
    scene: "ember",
    biome: 1,
    expanse: true,
    length: 2090,
    tag: "Autumn climbs and timber spans",
    gaps: [
      [321, 448],
      [1120, 1230],
      [1694, 1804],
    ],
    points: [
      [0, 4, 0],
      [0, 9, -187],
      [61, 20, -270],
      [148, 25, -222],
      [189, 22, -102],
      [254, 17, -62],
      [330, 16, -115],
      [396, 24, -270],
      [491, 29, -283],
      [562, 23, -180],
      [533, 17, -48],
      [577, 13, 68],
      [484, 8, 173],
      [350, 4, 152],
      [229, 2, 80],
      [95, 1, 149],
      [11, 3, 96],
    ],
  },
  {
    name: "Redgum Range",
    scene: "redgum",
    biome: 2,
    expanse: true,
    length: 2210,
    tag: "Radio dishes and fast sweepers",
    gaps: [
      [485, 607],
      [1296, 1406],
    ],
    points: [
      [0, 1, 0],
      [0, 2, -230],
      [89, 3, -336],
      [237, 10, -322],
      [327, 13, -224],
      [425, 5, -239],
      [564, 3, -339],
      [692, 6, -250],
      [661, 10, -102],
      [522, 5, -28],
      [524, 3, 105],
      [414, 7, 185],
      [293, 9, 109],
      [195, 5, 50],
      [83, 3, 114],
      [11, 2, 71],
    ],
  },
  {
    name: "Docklight GP",
    scene: "dock",
    biome: 3,
    expanse: true,
    length: 2380,
    tag: "Freight cranes and floodlights",
    gaps: [
      [57, 268],
      [891, 1026],
      [1728, 1962],
    ],
    points: [
      [0, 0, 0],
      [0, 0, -219],
      [79, 1, -309],
      [259, 1, -324],
      [351, 3, -207],
      [473, 2, -186],
      [579, 1, -284],
      [732, 0, -272],
      [797, 0, -149],
      [744, 2, -35],
      [601, 2, -9],
      [539, 3, 71],
      [419, 2, 169],
      [263, 0, 150],
      [144, 0, 226],
      [34, 0, 176],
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
    "Copper rose",
    "Polar white",
    "Burnished brass",
    "Obsidian",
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
    "Circuit checks",
    "Aurora",
    "Sunflare",
    "Diamond twin",
  ],
  ["Rear aero", "Factory", "Carbon lip", "Race wing", "Twin wing"],
  [
    "Lights",
    "Clear",
    "Ice blue",
    "Amber",
    "Violet",
    "Mint",
    "Rose",
    "Lemon",
    "Apricot",
    "Arctic",
  ],
  [
    "Trim",
    "Standard",
    "Tow loops",
    "Rally lamps",
    "Carbon fins",
    "Aero fences",
    "Pod lamps",
  ],
  [
    "Spokes",
    "Original",
    "Six spoke",
    "Cross mesh",
    "Turbine",
    "Star ten",
    "Split eight",
    "Fan sixteen",
  ],
];
const signatureParts = {
  9: ["Roof panel", "Obsidian", "Body colour", "Champagne"],
  10: ["Expedition", "Roof lights", "Twin rails", "Smooth"],
  11: ["Engine cover", "Louvres", "Painted vents", "Glass"],
  6: ["Roof", "Body colour", "Black lacquer", "Ivory"],
  7: ["Roof rack", "Rails", "Touring basket", "Clean"],
  8: ["Dorsal fin", "Carbon", "Body colour", "Smooth"],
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
  [5, 4],
  [0, 8],
  [4, 4],
  [1, 7],
  [3, 6],
  [4, 5],
  [0, 9],
  [1, 8],
  [0, 10],
  [3, 7],
  [5, 5],
  [1, 9],
  [0, 11],
  [3, 8],
  [5, 6],
  [1, 10],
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

  {
    track: 4,
    title: "Bridge sprint",
    weather: "Clear",
    time: "Day",
    laps: 2,
    goal: "Top three · 195 km/h",
    place: 3,
    peak: 195,
  },
  {
    track: 5,
    title: "Forest ascent",
    weather: "Clear",
    time: "Day",
    laps: 2,
    goal: "Two laps · max one rail hit",
    hits: 1,
  },
  {
    track: 6,
    title: "Slipstream cup",
    weather: "Clear",
    time: "Sunset",
    laps: 2,
    goal: "Top two · 6 boosts",
    place: 2,
    boosts: 6,
  },
  {
    track: 7,
    title: "Prism pursuit",
    weather: "Clear",
    time: "Night",
    laps: 2,
    goal: "Podium · lap under 48 s",
    place: 3,
    fast: 48,
  },
  {
    track: 4,
    title: "Crosswind",
    weather: "Rain",
    time: "Sunset",
    laps: 3,
    goal: "At least 2 boosts each lap",
    each: 2,
  },
  {
    track: 5,
    title: "Cloud forest",
    weather: "Mist",
    time: "Day",
    laps: 3,
    goal: "Top two · max 3 rail hits",
    place: 2,
    hits: 3,
  },
  {
    track: 6,
    title: "Dust endurance",
    weather: "Dust",
    time: "Day",
    laps: 3,
    goal: "Beat 143 s · 8 boosts",
    limit: 143,
    boosts: 8,
  },
  {
    track: 7,
    title: "Marina masters",
    weather: "Rain",
    time: "Night",
    laps: 3,
    goal: "Win · 8 boosts · max 3 hits",
    place: 1,
    boosts: 8,
    hits: 3,
  },
  {
    track: 8,
    title: "Cliff sprint",
    weather: "Clear",
    time: "Day",
    laps: 2,
    goal: "Podium · 4 boosts",
    place: 3,
    boosts: 4,
  },
  {
    track: 9,
    title: "Copper leaves",
    weather: "Clear",
    time: "Day",
    laps: 2,
    goal: "Lap under 55 s · max 2 hits",
    fast: 55,
    hits: 2,
  },
  {
    track: 10,
    title: "Signal chase",
    weather: "Clear",
    time: "Sunset",
    laps: 2,
    goal: "Reach 210 km/h · top two",
    peak: 210,
    place: 2,
  },
  {
    track: 11,
    title: "Freight lights",
    weather: "Clear",
    time: "Night",
    laps: 2,
    goal: "Top two · 3 boosts per lap",
    place: 2,
    each: 3,
  },
  {
    track: 8,
    title: "Rising tide",
    weather: "Rain",
    time: "Day",
    laps: 3,
    goal: "Podium · no rail hits",
    place: 3,
    hits: 0,
  },
  {
    track: 9,
    title: "Ridge pursuit",
    weather: "Mist",
    time: "Day",
    laps: 3,
    goal: "Top two · lap under 53 s",
    place: 2,
    fast: 53,
  },
  {
    track: 10,
    title: "Red horizon",
    weather: "Dust",
    time: "Day",
    laps: 3,
    goal: "Beat 160 s · 3 boosts per lap",
    limit: 160,
    each: 3,
  },
  {
    track: 11,
    title: "Docklight crown",
    weather: "Rain",
    time: "Night",
    laps: 3,
    goal: "Win · 10 boosts · max 2 hits",
    place: 1,
    boosts: 10,
    hits: 2,
  },
];
export function passed(event, p, place) {
  return (
    p.done > 0 &&
    (!event.each ||
      (p.lapBoosts?.length === event.laps &&
        p.lapBoosts.every((count) => count >= event.each))) &&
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
  if (group === 5 && option < 4) return option === 2 ? 2 : 5;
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
  if (event.each)
    goals.push(
      p.lapBoosts.some((count) => count < event.each)
        ? "Lap target missed"
        : "Lap boosts " + (p.boosts - p.lastBoosts) + "/" + event.each,
    );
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
  result.endurance = Array.from({ length: 4 }, (_, i) =>
    [3, 5, 7, 10].includes(user.endurance?.[i]) ? user.endurance[i] : 0,
  );
  for (const [key, value] of Object.entries(user.times || {}))
    if (
      /^(?:(?:[0-9]|1[01])-[12](?:-Rain|-Dust|-Mist)?|endurance-[0-3]|cup-(?:[0-9]|[12][0-9]|3[01]))$/.test(
        key,
      ) &&
      Number.isFinite(value) &&
      value > 0
    )
      result.times[key] = value;
  const valid = (n) => Number.isInteger(n) && n >= 0 && n < factoryPaint.length;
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
    for (let j = 0; j < factoryPaint.length; j++)
      if (j !== car && d?.setups?.[j]) setups[j] = loadSetup(d.setups[j], j);
    result.drivers.push({ car, ...loadSetup(d, car), setups });
  }
  return result;
}
export const factoryPaint = [0, 1, 2, 5, 3, 4, 6, 7, 8, 9, 10, 11];
export function originalLook(car) {
  return { color: factoryPaint[car], kit: fittings(car).map(() => 0) };
}
export function changeCar(driver, car) {
  if (driver.car === car) return;
  driver.setups[driver.car] = { color: driver.color, kit: driver.kit };
  Object.assign(driver, { car }, driver.setups[car] ?? originalLook(car));
  delete driver.setups[car];
}
