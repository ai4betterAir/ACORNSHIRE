// Earnings are milestones. A replay cannot remove credit or pay twice.
import { missions as valleyAwards, route } from "./valley-model.js";
export const lockerKey = "spoolwing.locker.1",
  portKey = "spoolwing.coral.1";
export const catalog = [
  ["skiff", "boat", "Cove skiff", 0, "Balanced steering · 54 km/h"],
  ["swift", "boat", "Sunburst launch", 740, "Planing hull · 79 km/h"],
  ["twin", "boat", "Reef catamaran", 560, "Twin floats · steadier in waves"],
  ["cane", "rod", "Bamboo rod", 0, "Standard reach and tension"],
  ["surf", "rod", "Surf caster", 250, "Wider target when casting"],
  ["flex", "rod", "Flex rod", 410, "Absorbs the pull of a running fish"],
  ["line", "reel", "Harbour reel", 0, "Standard retrieval speed"],
  ["quick", "reel", "Quick reel", 320, "Reel in 32% faster"],
  ["sounder", "reel", "Bite alarm", 190, "Extra time to set the hook"],
  ["stock", "fit", "Standard motor", 0, "Factory steering"],
  ["keel", "fit", "Deep keel", 360, "Reduces drift by 65%"],
  ["rudder", "fit", "Sport rudder", 290, "Quicker turns at low speed"],
  ["plain", "coat", "Teal jacket", 0, "Original courier jacket", 1],
  ["plum", "coat", "Plum jacket", 160, "Plum with gold trim", 3],
  ["orange", "coat", "Coral jacket", 160, "Bright rescue colours", 2],
  ["sun", "coat", "Sun jacket", 180, "Golden yellow with a dark belt", 0],
  ["original", "pack", "Trail pack", 0, "Classic golden pack", 0],
  ["indigo", "pack", "Marine pack", 130, "Deep ocean blue", 4],
  ["snow", "pack", "Pearl pack", 130, "Warm ivory finish", 5],
  [
    "classic",
    "paint",
    "Lagoon paint",
    0,
    "Teal jeep and coral boat",
    "#07938e",
  ],
  ["citrus", "paint", "Mango paint", 220, "Warm orange paint", "#ff9811"],
  ["orchid", "paint", "Orchid paint", 240, "Deep violet paint", "#8643bf"],
  ["navy", "paint", "Pacific paint", 220, "Bright marine blue", "#1774b4"],
  ["road", "tyres", "Road tyres", 0, "Standard valley handling"],
  ["grip", "tyres", "Trail tyres", 450, "Faster across grass in the valley"],
].map(([id, slot, name, cost, description, color]) => ({
  id,
  slot,
  name,
  cost,
  description,
  color,
}));
export const items = Object.fromEntries(catalog.map((i) => [i.id, i]));
export const defaultWear = Object.fromEntries(
  catalog.filter((i) => !i.cost).map((i) => [i.slot, i.id]),
);
export const awards = [100, 150, 200, 180, 240, 190, 220, 300, 350, 420];
const num = (v, max) => (Number.isInteger(v) && v >= 0 ? Math.min(v, max) : 0);
export function read(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) || {};
  } catch {
    return {};
  }
}
export function ledger(data = {}, campaign = {}, valley = {}, coral = {}) {
  const val = num(valley.index, route.length);
  const stars = Array.isArray(campaign.marks)
    ? campaign.marks.slice(0, 3).reduce((n, v) => n + num(v, 3), 0)
    : 0;
  const owned = catalog
    .filter(
      (i) =>
        !i.cost || (Array.isArray(data.owned) && data.owned.includes(i.id)),
    )
    .map((i) => i.id);
  const wear = { ...defaultWear };
  for (const id of owned) {
    const item = items[id];
    if (data.wear?.[item.slot] === id) wear[item.slot] = id;
  }
  return {
    owned,
    wear,
    stars: Math.max(num(data.stars, 9), stars),
    valley: Math.max(num(data.valley, 10), route[val]?.id ?? 10),
    port: Math.max(num(data.port, 10), num(coral.cleared, 10)),
    species: Math.max(
      num(data.species, 6),
      Array.isArray(coral.fish)
        ? coral.fish.slice(0, 6).filter((v) => v?.count > 0).length
        : 0,
    ),
  };
}
export function totals(l) {
  const campaign = l.stars * 100,
    valley = valleyAwards.slice(0, l.valley).reduce((s, m) => s + m[1], 0),
    harbour = awards.slice(0, l.port).reduce((a, b) => a + b, 0),
    research = l.species * 80;
  const earned = campaign + valley + harbour + research;
  const spent = l.owned.reduce((n, id) => n + items[id].cost, 0);
  const xp = l.stars * 60 + (l.port + l.valley) * 125 + l.species * 50;
  const rank = ["Beginner", "Courier", "Explorer", "Navigator", "Master Pilot"][
    [500, 1200, 2000, 3000].filter((t) => xp >= t).length
  ];
  return {
    campaign,
    valley,
    harbour,
    research,
    spent,
    earned,
    balance: earned - spent,
    xp,
    rank,
  };
}
export function equip(l, id) {
  const item = catalog.find((i) => i.id === id);
  if (!item) return false;
  if (!l.owned.includes(id)) {
    if (totals(l).balance < item.cost) return false;
    l.owned.push(id);
  }
  l.wear[item.slot] = id;
  return true;
}
let memory;
export function syncLocker() {
  const l = ledger(
    memory || read(lockerKey),
    read("spoolwing.campaign.1"),
    read("spoolwing.valley.1"),
    read(portKey),
  );
  storeLocker(l);
  return l;
}
export function storeLocker(l) {
  try {
    localStorage.setItem(lockerKey, JSON.stringify(l));
    memory = null;
    return true;
  } catch {
    memory = l;
    return false;
  }
}
export function dressed(look, wear) {
  const next = look.slice();
  next[2] = items[wear.coat].color;
  next[3] = items[wear.pack].color;
  return next;
}
