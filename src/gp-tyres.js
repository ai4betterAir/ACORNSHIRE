import { hydroplane } from "./gp-water.js";
import { rubberGrip } from "./gp-endurance.js";
// Road-car, competition and all-terrain compounds. Simulate energy going
// into the tyres under load and cooling in the airflow (faster in rain).
const racing = new Set([2, 5, 8, 11]);
const allTerrain = new Set([1, 4, 7, 10]);
export function tyres() {
  return {
    temperature: 46,
    plane: 0,
    rotor: 40,
    grip: 1,
    fade: 0,
    water: 0,
    downforce: 0,
    ratio: 1,
    shift: 0,
  };
}
const limit = (x, a, b) => Math.max(a, Math.min(b, x));
export function contactPatch(p, road, curve, dt, top, lap) {
  const s = p.tyres;
  const race = racing.has(p.car),
    rugged = allTerrain.has(p.car);
  const rain = road.rain != null ? road.rain > 0.4 : road.grip < 0.75,
    loose =
      road.dust != null
        ? road.dust > 0.55
        : road.grip > 0.8 && road.grip < 0.85;
  const speed = p.v,
    v2 = speed * speed;
  const lateral = Math.min(1.4, Math.abs(curve * v2 + 1.5 * p.dx) / 25);
  const braking = p.brake ? Math.min(1, speed / 15) : 0;
  const load =
    (braking * 0.84 +
      lateral * 0.78 +
      Math.min(1, p.slip) * 2.2 +
      0.29 * p.throttle) *
    Math.min(1, speed / 19);
  const ambient = rain ? 15 : loose ? 31 : 21;
  const coldAir = (0.013 + 0.00026 * speed) * (rain ? 1.8 : 1);
  s.temperature = limit(
    s.temperature + dt * (load * 2.37 - (s.temperature - ambient) * coldAir),
    ambient,
    127,
  );
  s.rotor = limit(
    s.rotor +
      dt *
        (braking * speed * 3.2 -
          (s.rotor - ambient) * (0.059 + speed * 0.002) * (rain ? 1.37 : 1)),
    ambient,
    821,
  );
  s.fade = limit((s.rotor - (race ? 520 : 382)) / 790, 0, 0.24);
  const optimal = race ? 74 : rugged ? 54 : 64;
  const heatLoss =
    limit(Math.abs(s.temperature - optimal) - 13, 0, 69) * 0.0019;
  s.downforce = v2 * (race ? 0.00003 : rugged ? 0.000006 : 0.000016);
  // Standing water costs most grip over a painted kerb at high speed.
  s.water = rain
    ? limit((speed - 23) / 42, 0, 1) *
      (Math.abs(p.x) > 5.12 ? 0.138 : 0.043) *
      (rugged ? 0.65 : 1)
    : 0;
  s.grip = 1 - heatLoss - s.water + s.downforce + (loose && rugged ? 0.042 : 0);
  const standing = hydroplane(p, road, lap);
  s.plane +=
    (standing - s.plane) *
    (1 - Math.exp(-dt * (standing > s.plane ? 12 : 4.2)));
  s.grip *= rubberGrip(p, road) * (1 - s.plane * 0.34);
  const next = [0.205, 0.352, 0.51, 0.68, 0.843, 1.12].findIndex(
    (t) => speed <= top * t,
  );
  const ratio = next < 0 ? 6 : next + 1;
  s.shift = Math.max(0, s.shift - dt);
  if (ratio > s.ratio && p.throttle > 0.4) s.shift = race ? 0.046 : 0.092;
  s.ratio = ratio;
}
