// Distances are metres along the centre line. Every rider advances on the
// same fixed 60 Hz clock, including in the separated service lane.
const clamp01 = (n) => Math.max(0, Math.min(1, n));
const ramp = (lo, hi, n) => clamp01((n - lo) / (hi - lo));
export const compounds = ["Dry", "Mixed", "Wet"];
export function choice(weather) {
  return weather === "Rain" ? "Wet" : weather === "Showers" ? "Mixed" : "Dry";
}
export function onset(seed = 1) {
  return 9 + ((Math.imul(seed, 16807) >>> 0) % 9);
}
export function conditions(weather, ticks, seed) {
  if (weather !== "Showers") {
    const rain = Number(weather === "Rain");
    return { rain, water: rain, drying: 0, phase: weather };
  }
  const u = ((ticks / 60) % 108) - onset(seed);
  const rain = ramp(0, 12, u) * (1 - ramp(36, 48, u));
  const water = ramp(0, 24, u) * (1 - ramp(45, 86, u));
  const drying = ramp(43, 61, u) * (1 - ramp(74, 86, u));
  return {
    rain,
    water,
    drying,
    phase:
      u < 0 || u >= 86 ? "Dry" : u < 15 ? "Onset" : u < 45 ? "Rain" : "Drying",
  };
}
export function shelter(track, d) {
  if (track.id !== 8) return 1;
  const m = d % track.length;
  return 1 - ramp(269, 289, m) * (1 - ramp(353, 378, m));
}
export function roadWater(t, sky, d, x) {
  const line = 1 - ramp(0.1, 0.4, Math.abs(x / (t.width / 2)));
  return sky.water * shelter(t, d) * (1 - 0.8 * line * sky.drying);
}
export function thermal(p, t, sky, weather) {
  const wet = roadWater(t, sky, p.d, p.x);
  p.water = wet;
  const dry = p.compound === "Dry",
    mixed = p.compound === "Mixed";
  const ideal = dry ? 82 : mixed ? 65 : 51;
  const ambient = 26 - 9 * wet;
  const air = Math.min(1, p.v / 52);
  const friction =
    Math.min(1, p.v / 20) * (0.18 + Math.abs(p.lean) * 0.68 + p.slip);
  const target =
    ambient +
    air * 44 +
    friction * 53 +
    (p.brake ? air * 15 : 0) -
    wet * 17 * air +
    (dry ? 0 : mixed ? 6 : 13) * air;
  p.tyreTemp += ((target - p.tyreTemp) * (1 + wet * 1.3 + air * 0.27)) / 1250;
  p.brakeTemp +=
    ((p.brake ? Math.min(1, p.v / 26) * 172 : 0) -
      (p.brakeTemp - ambient) * (0.065 + 0.105 * air + 0.14 * wet)) /
    60;
  const thermalLoss = Math.min(
    0.19,
    Math.max(0, Math.abs(p.tyreTemp - ideal) - 22) * 0.0035,
  );
  const mismatch = dry
    ? 0.245 * wet
    : mixed
      ? 0.036 + 0.023 * Math.abs(2 * wet - 1)
      : 0.166 * (1 - wet);
  const base =
    weather === "Dust" ? 0.82 : weather === "Fog" ? 0.93 : 1 - 0.26 * wet;
  return base * (1 - thermalLoss - mismatch);
}
export function fit(p, tyre) {
  p.compound = tyre;
  p.tyreTemp = { Wet: 45, Dry: 67, Mixed: 55 }[tyre];
}
export function initService(p, c) {
  fit(p, compounds.includes(c.tyre) ? c.tyre : choice(c.weather));
  p.brakeTemp = 31;
  p.service = {
    lap: p.i ? 1 + p.i : c.stopLap === undefined ? 3 : c.stopLap,
    tyre: p.i ? choice(c.weather) : c.nextTyre || p.compound,
    repair: !p.i && !!c.repair,
    phase: "track",
    remaining: 0,
    visits: 0,
  };
}
export function legal(p) {
  const s = p.service;
  return s.visits === 1 && s.completedLap >= 2 && s.completedLap <= 4;
}
export function book(p, lap, tyre, repair) {
  const s = p.service;
  if (
    s.visits ||
    s.phase !== "track" ||
    ![2, 3, 4, null].includes(lap) ||
    !compounds.includes(tyre)
  )
    return false;
  Object.assign(s, { lap, tyre, repair: !!repair });
  return true;
}
export function serviceStep(g, p) {
  const { track: t, config: c } = g,
    s = p.service;
  if (!c.endurance || !t.service) return false;
  const at = (p.d % t.length) - t.service,
    w = t.width / 2;
  if (s.phase === "track") {
    if (
      s.visits ||
      (!c.drill && (s.lap !== p.lap || p.lap < 2 || p.lap > 4)) ||
      at < -42 ||
      at >= -40
    )
      return false;
    s.phase = "entry";
    s.arrival = g.ticks;
    s.startX = p.x;
    s.origin = p.d - at;
    s.entered = p.lap;
  }
  const u = p.d - s.origin;
  p.prevD = p.d;
  p.prevX = p.x;
  p.prevLean = p.lean;
  p.turn = p.lean = p.steering = p.slip = p.lat = p.posture = 0;
  p.touching = null;
  p.contact = p.rail = p.kerb = p.off = p.warn = p.tuck = false;
  p.gear = 1;
  p.brake = true;
  p.clean = false;
  const max = 60 / 3.6,
    lane = w + 3.7;
  if (s.phase === "entry") {
    // Queue behind anyone already using this bay, even a rider on a different lap.
    // Compare the local lane station, rather than cumulative race distance.
    let stop = 0;
    for (const o of g.riders) {
      const other = o.service;
      if (o === p || other.phase === "track" || o.done) continue;
      if (
        other.arrival < s.arrival ||
        (other.arrival === s.arrival && o.i < p.i)
      )
        stop = Math.min(stop, o.d - other.origin - 4);
    }
    if (stop < 0 && u >= stop - 0.15) {
      s.waiting = true;
      p.v = 0;
      p.rpm = 1450;
      return true;
    }
    s.waiting = false;
    p.v = Math.min(
      max,
      Math.max(6, p.v + 0.075),
      Math.sqrt(Math.max(0.01, (stop - u) * 17)),
    );
    p.d = Math.min(s.origin + stop, p.d + p.v / 60);
    p.x = s.startX + (lane - s.startX) * ramp(-42, -12, p.d - s.origin);
    if (p.d >= s.origin) {
      p.x = lane;
      p.v = 0;
      s.phase = "box";
      s.remaining = s.repair ? 420 : 240;
    }
  } else if (s.phase === "box") {
    // No rolling visits. Tyres and repairs are applied together on the final tick.
    if (p.v !== 0 || Math.abs(u) > 0.2 || Math.abs(p.x - lane) > 0.32) {
      s.phase = "merge";
      s.remaining = 0;
    } else if (--s.remaining === 0) {
      fit(p, s.tyre);
      if (s.repair) {
        p.damage = 0;
        for (const k in p.impact) p.impact[k] = 0;
      }
      s.visits++;
      s.completedLap = s.entered;
      s.phase = "merge";
    }
  } else {
    const distance = (o) => (o.d % t.length) - (p.d % t.length);
    const busy = g.riders.some(
      (o) =>
        o !== p &&
        !o.done &&
        o.service.phase === "track" &&
        o.x > w - 3.3 &&
        distance(o) > -18 &&
        distance(o) < 6,
    );
    if (u >= 10 && u < 12 && busy) {
      p.v = 0;
      s.waiting = true;
      return true;
    }
    s.waiting = false;
    p.v = Math.min(max, p.v + 0.147);
    p.d += p.v / 60;
    p.brake = false;
    p.x = lane + (w - 1.55 - lane) * ramp(12, 42, p.d - s.origin);
    if (p.d >= s.origin + 42) {
      s.phase = "track";
      p.line = w - 1.55;
      p.protectedUntil = g.ticks + 60;
      if (c.drill) {
        p.ms = Math.round((g.ticks * 1000) / 60);
        p.done = true;
      }
    }
  }
  p.rpm = 1450 + p.v * 380;
  p.roll += (p.d - p.prevD) / 0.306;
  return true;
}
