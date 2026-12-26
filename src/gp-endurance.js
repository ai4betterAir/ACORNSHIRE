// Negative event IDs keep endurance records separate from the original Cup.
export const series16 = [
  {
    track: 0,
    title: "Beacon relay",
    laps: 4,
    place: 3,
    weather: "Clear",
    front: "Rain",
    time: "Day",
    finish: "Sunset",
  },
  {
    track: 9,
    title: "Autumn ascent",
    laps: 4,
    place: 3,
    weather: "Mist",
    front: "Clear",
    time: "Day",
    finish: "Sunset",
  },
  {
    track: 10,
    title: "Redgum marathon",
    laps: 5,
    place: 2,
    weather: "Clear",
    front: "Dust",
    time: "Sunset",
    finish: "Night",
  },
  {
    track: 11,
    title: "Harbour six",
    laps: 6,
    place: 1,
    weather: "Clear",
    front: "Rain",
    time: "Sunset",
    finish: "Night",
  },
].map((e, i) => ({
  ...e,
  id: -2 - i,
  goal:
    (e.place === 1 ? "Win" : e.place === 2 ? "Top two" : "Podium") +
    " · 1 pit stop",
}));
export const marathon = (n) => series16[-2 - n];
export const points = (place) => [0, 10, 7, 5, 3][place] || 0;
export function score(board, n, place, driver) {
  if (!marathon(n) || !driver.done || !driver.pit?.stops) return false;
  const i = -n - 2;
  board[i] = Math.max(board[i], points(place));
  return place <= marathon(n).place;
}
export function titleWon(board) {
  return series16.every((e, i) => board[i] >= points(e.place));
}
const ease = (t) => {
  t = Math.max(0, Math.min(1, t));
  return t * t * (3 - 2 * t);
};
export function forecast(event, seconds, surfaces) {
  const wet = event.front === "Rain";
  const mix =
    ease((seconds - 14) / 14) * (1 - ease((seconds - event.laps * 21) / 22));
  const road = {},
    from = surfaces[event.weather],
    to = surfaces[event.front];
  for (const k in from) road[k] = from[k] + (to[k] - from[k]) * mix;
  road.rain = wet ? mix : 0;
  road.dust = event.front === "Dust" ? mix : 0;
  const sun = ease(seconds / (event.laps * 29));
  return {
    mix,
    road,
    sun,
    rain: road.rain,
    weather: mix > 0.5 ? event.front : event.weather,
    time: sun > 0.63 ? event.finish : event.time,
    event,
  };
}
export function pitState() {
  return {
    stops: 0,
    phase: "road",
    remaining: 0,
    target: 0,
    wear: 0,
    tyre: "Road",
    choice: "Auto",
    exit: 0,
  };
}
export function pitRequest(p, lap, finish, slot = 0) {
  const s = p.pit;
  if (!s || s.phase !== "road" || p.done) return false;
  // Four separate service marks on the right, before the timing line.
  const line = lap * (Math.floor((p.d + 165 + slot * 8) / lap) + 1);
  if (line >= finish) return false;
  s.target = line - 29 - slot * 8;
  s.line = line;
  s.slot = slot;
  s.phase = "booked";
  return true;
}
export function pitStep(p, road, dt) {
  const s = p.pit;
  if (!s || p.done) return false;
  s.exit = Math.max(0, s.exit - dt);
  if (s.phase === "road" || s.phase === "booked") {
    s.wear = Math.min(
      1,
      s.wear + (p.v * dt * (1 + 0.9 * p.slip + (p.brake ? 0.45 : 0))) / 12500,
    );
    if (s.phase === "road" || s.target - p.d > 126) return false;
    s.phase = "in";
    s.v = p.v;
    s.x = p.x;
    s.distance = s.target - p.d;
    s.line = s.target + 29 + s.slot * 8;
    s.entry = p.d;
    s.approach = Math.min(66, s.distance - 28);
    s.duration = (2 * s.approach) / (Math.max(14, p.v) + 14);
    s.clock = 0;
    p.accel = 0;
    p.boost = p.hit = p.turn = p.dx = p.slip = p.contact = 0;
    p.gear.yaw = p.gear.rate = p.gear.pressure = p.gear.chain = 0;
    p.gear.sliding = false;
  }
  if (s.phase === "in") {
    s.clock += dt;
    p.throttle = 0;
    p.brake = true;
    if (s.clock < s.duration) {
      const f = s.clock / s.duration;
      p.v = Math.max(s.v, 14) * (1 - f) + 14 * f;
      p.d = s.entry + s.clock * (Math.max(s.v, 14) + p.v) * 0.5;
      p.x = s.x + (4.64 - s.x) * ease((p.d - s.entry) / s.approach);
      return true;
    }
    p.x = 4.64;
    const coast = (s.distance - s.approach - 14) / 14;
    const t = s.clock - s.duration;
    const braking = Math.min(2, Math.max(0, t - coast));
    p.v = 14 - 7 * braking;
    p.d =
      s.entry +
      s.approach +
      14 * Math.min(coast, t) +
      braking * (14 - 3.5 * braking);
    if (braking >= 2) {
      p.d = s.target;
      s.phase = "service";
      s.remaining = 5;
      s.fit =
        s.choice === "Auto"
          ? road.rain > 0.35 || road.grip <= 0.75
            ? "Wet"
            : "Road"
          : s.choice;
    }
    return true;
  }
  if (s.phase === "out") {
    p.v = Math.min(14, p.v + 8 * dt);
    p.d += p.v * dt;
    p.x = 4.64 - 2.82 * ease((p.d - s.line + 17) / 13);
    p.throttle = 0.5;
    if (p.d >= s.line - 4) {
      s.phase = "road";
      s.exit = 2;
    }
    return true;
  }
  s.remaining = Math.max(0, s.remaining - dt);
  if (!s.remaining) {
    s.phase = "out";
    s.exit = 2;
    s.stops++;
    s.wear = 0;
    s.tyre = s.fit;
    p.gear.damage = 0;
    p.gear.panels.fill(0);
    p.gear.strikes.fill(0);
    p.gear.shock = 0;
    p.tyres.temperature = 55;
    p.tyres.rotor = 75;
    p.tyres.fade = 0;
    p.tyres.ratio = 1;
    p.brake = false;
    p.accel = 0;
  }
  return true;
}
export function rubberGrip(p, road) {
  const s = p.pit;
  if (!s) return 1;
  const water = road.rain ?? (road.grip <= 0.75 ? 1 : 0);
  return (
    (1 - 0.165 * s.wear ** 1.6) *
    (s.tyre === "Wet" ? 0.93 + 0.185 * water : 1 - 0.038 * water)
  );
}

// Open the full racing width at the timing line. Guide through traffic
// to the left before the pit wall, including drivers using auto cruise.
export function guidePastLane(p, lap) {
  const left = lap - (p.d % lap);
  if (left > 112 || left < 7 || p.d < 0) return;
  const limit = 5.8 - 4.57 * ease((112 - left) / 26) * ease((left - 7) / 10);
  if (p.x > limit) {
    p.x = limit;
    p.dx = Math.min(0, p.dx);
  }
}
