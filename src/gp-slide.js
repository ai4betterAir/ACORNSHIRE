// Local track coordinates: positive yaw and lateral velocity turn right.
// Handbrake pressure unloads the rear tyres. Countersteering and tyre grip
// restore alignment once the driver releases the lever.
const clamp = (x, min, max) => Math.min(max, Math.max(min, x));
export function runningGear() {
  return {
    yaw: 0,
    rate: 0,
    pressure: 0,
    sliding: false,
    chain: 0,
    best: 0,
    damage: 0,
    shock: 0,
    zone: 0,
    panels: [0, 0, 0, 0],
    strikes: [0, 0, 0, 0],
    heat: 0,
    rearSlipDistance: 0,
  };
}
export function slideStep(p, input, curve, grip, dt, base) {
  const s = p.gear;
  s.shock = Math.max(0, s.shock - dt * 2.2);
  const pace = clamp((p.v - 9) / 14, 0, 1);
  const lever = input.drift && !p.brake && !p.hit ? pace : 0;
  s.pressure +=
    (lever - s.pressure) * (1 - Math.exp(-dt * (lever ? 11 : 5.8 * grip)));
  if (s.pressure < 0.001) s.pressure = 0;
  const lock = clamp(p.turn + curve * p.v * p.v * 0.023, -1, 1);
  const counter = lock * s.yaw < 0;
  const aim = counter
    ? 0
    : clamp(
        (lock * s.pressure * (0.44 + 0.13 / grip) * 2.78) / base,
        -0.62,
        0.62,
      );
  const response = 6.7 * grip + (counter ? 5 : 0);
  s.rate +=
    ((aim - s.yaw) * response * response - 1.64 * response * s.rate) * dt;
  s.yaw = clamp(s.yaw + s.rate * dt, -0.64, 0.64);
  if (Math.abs(s.rate) + Math.abs(s.yaw) < 0.0001 && !s.pressure)
    s.yaw = s.rate = 0;
  s.sliding = Math.abs(s.yaw) > 0.115 && p.v > 11 && !p.hit && !p.contact;
  if (s.sliding) {
    s.chain += p.v * dt;
    s.best = Math.max(s.best, s.chain);
  } else s.chain = 0;
  s.heat += dt * ((p.brake ? 1.15 : 0) + s.pressure * 0.68 - s.heat * 0.63);
  s.heat = clamp(s.heat, 0, 1);
  // Integrate in metres. Each rendered wheel uses its own rolling radius.
  s.rearSlipDistance += p.v * dt * s.pressure * (input.gas ? -0.48 : 0.84);
  return Math.max(s.pressure * 0.73, Math.abs(s.yaw) * 1.48);
}
// Front, rear, left and right. Glancing rubs leave paint scuffs. Panel
// deformation saturates so the wheel arches remain open even after a pile-up.
export function damage(p, zone, speed, position) {
  if (!p.gear || speed <= 1.5 || p.done) return;
  const s = p.gear;
  const depth = clamp((speed - 1.5) * 0.052, 0.05, 0.68);
  s.shock = Math.min(1, depth * 1.8);
  s.zone = zone;
  const impact = Number.isFinite(position)
    ? clamp(position, zone < 2 ? -0.83 : -1.16, zone < 2 ? 0.83 : 1.16)
    : zone < 2
      ? clamp(p.dx * 0.095 + Math.sin(p.d * 0.47) * 0.31, -0.83, 0.83)
      : clamp(p.dx * 0.073 + Math.cos(p.d * 0.23) * 0.65, -1.16, 1.16);
  s.strikes[zone] +=
    ((impact - s.strikes[zone]) * depth) / (s.panels[zone] + depth);
  s.panels[zone] += depth * (1 - s.panels[zone]);
  s.damage = Math.min(1, s.panels.reduce((sum, n) => sum + n, 0) * 0.7);
  s.rate *= 0.35;
  s.yaw *= 0.68;
  s.chain = 0;
  s.sliding = false;
}
