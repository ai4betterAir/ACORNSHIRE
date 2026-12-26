import { damage } from "./gp-slide.js";
// Wheelbase, half track, spring frequency (rad/s), mass (kg), bumper length.
// The nine specifications use the same order as the garage.
export const chassis = [
  [2.81, 0.96, 13, 1430, 4.54],
  [2.52, 0.94, 12, 1200, 4.06],
  [2.81, 0.99, 16, 1110, 4.86],
  [2.68, 0.95, 14, 1230, 4.4],
  [3.06, 0.99, 10, 2190, 4.98],
  [2.86, 1, 18, 980, 4.65],
  [2.77, 0.97, 12, 1620, 4.67],
  [2.68, 0.94, 11, 1505, 4.49],
  [2.93, 1, 17, 1040, 4.88],
  [2.79, 0.97, 13.6, 1485, 4.78],
  [2.64, 0.96, 11.4, 1700, 4.38],
  [2.94, 1.03, 18.6, 1025, 4.99],
];
const limit = (x, a, b) => Math.min(b, Math.max(a, x));
export function suspension() {
  return {
    pitch: 0,
    roll: 0,
    heave: 0,
    load: 1,
    stroke: [0, 0, 0, 0],
    velocity: [0, 0, 0, 0],
    road: [0, 0, 0, 0],
    yaw: 0,
    yawRate: 0,
  };
}
export function travel(p, k, dt, crest = 0) {
  const [base, track, omega] = chassis[p.car],
    state = p.suspension;
  const speed = p.v,
    longitudinal = limit(p.accel, -22, 21),
    lateral = limit(k * speed * speed + 1.3 * p.dx, -32, 32);
  const scale = 13 / omega;
  // Crest acceleration unloads the tyres. Compression in dips adds normal force.
  const vertical = limit(crest * speed * speed, -6, 6);
  let heave = 0,
    roll = 0,
    pitch = 0,
    lift = 0;
  for (let i = 0; i < 4; i++) {
    const side = i % 2 ? 1 : -1,
      end = i < 2 ? -1 : 1;
    const at = p.d - (end * base) / 2;
    const edge = limit((Math.abs(p.x + side * track) - 6.17) * 5, 0, 1);
    const road =
      0.003 * Math.sin(at * 1.14 + side) +
      edge * (0.058 + 0.025 * Math.cos(Math.PI * at));
    state.road[i] = road;
    const target =
      road +
      scale *
        (side * lateral * 0.00155 -
          end * longitudinal * 0.0022 -
          vertical * 0.004);
    const error = target - state.stroke[i];
    // Rising-rate bump stops and stronger damping on rebound.
    const velocity = state.velocity[i];
    const stop = Math.max(0, Math.abs(state.stroke[i]) - 0.077);
    const compression = velocity > 0;
    const spring =
      omega * omega * (error - Math.sign(state.stroke[i]) * stop * 1.85) -
      (compression ? 1.31 : 1.57) * omega * velocity;
    state.velocity[i] += spring * dt;
    const height = (state.stroke[i] = limit(
      state.stroke[i] + state.velocity[i] * dt,
      -0.107,
      0.122,
    ));
    roll += side * height;
    pitch -= end * height;
    heave += height;
    lift += Math.max(0, height - road - 0.024);
  }
  state.roll = roll / (4 * track);
  state.pitch = pitch / (2 * base);
  state.heave = heave / 4;
  state.load = limit(
    1 + vertical * 0.019 - lift * 0.46 - 0.35 * Math.abs(state.roll),
    0.79,
    1.09,
  );
  state.yawRate += (-97 * state.yaw - 13 * state.yawRate) * dt;
  state.yaw = limit(state.yaw + state.yawRate * dt, -0.115, 0.115);
}

// Resolve vehicle pairs in track coordinates, including alongside contact
// across a lap seam. Impulses never teleport a driver through a timing line.
export function contacts(field, lap, dt) {
  for (let i = 0; i < field.length; i++)
    for (let j = i + 1; j < field.length; j++) {
      const a = field[i],
        b = field[j];
      if (a.done || b.done) continue;
      const dz = b.d - a.d - Math.round((b.d - a.d) / lap) * lap;
      if (Math.abs(dz) > 5.8) continue;
      const ax = b.x - a.x;
      const A = chassis[a.car],
        B = chassis[b.car];
      const width = A[1] + B[1] + 0.13,
        length = (A[4] + B[4]) * 0.5;
      const overlapX = width - Math.abs(ax),
        overlapZ = length - Math.abs(dz);
      const sx = Math.sign(ax) || 1,
        sz = Math.sign(dz) || 1;
      const closing = (a.v - b.v) * sz;
      if (overlapX <= 0 || overlapZ + Math.max(0, closing * dt) <= 0) continue;
      const fa = B[3] / (A[3] + B[3]),
        fb = 1 - fa;
      const side = overlapZ > overlapX;
      let impact;
      if (side) {
        const speed = Math.max(0, (a.dx - b.dx) * sx);
        const kick = speed * 1.18;
        a.dx -= sx * kick * fa;
        b.dx += sx * kick * fb;
        const shift = Math.min(0.32, overlapX + 0.012);
        a.x = limit(a.x - sx * shift * fa, -5.8, 5.8);
        b.x = limit(b.x + sx * shift * fb, -5.8, 5.8);
        // A shallow scrape sheds a little speed without forcing a spin.
        const drag = Math.min(1.8, speed * 0.28);
        a.v = Math.max(0, a.v - drag * fa);
        b.v = Math.max(0, b.v - drag * fb);
        impact = speed;
      } else {
        if (closing <= 0) continue;
        const kick = closing * 1.14;
        a.v = limit(a.v - sz * kick * fa, 0, 65);
        b.v = limit(b.v + sz * kick * fb, 0, 65);
        const offset = limit(ax * closing * 0.17, -3.8, 3.8);
        a.dx -= offset * fa;
        b.dx += offset * fb;
        impact = closing;
      }
      if (impact > 1.1) {
        for (const p of [a, b]) {
          if (p.contact <= 0) {
            p.contacts++;
            const direction = p === a ? 1 : -1;
            damage(
              p,
              side ? (sx * direction > 0 ? 3 : 2) : sz * direction > 0 ? 0 : 1,
              impact,
              (side ? -dz : ax) * direction * 0.5,
            );
          }
          p.contact = 0.39;
          const impulse = limit(impact * 0.135, 0, 1.65);
          p.suspension.yawRate += (p === a ? -1 : 1) * sx * sz * impulse;
          if (impact > 5) p.boost = 0;
        }
      }
    }
}
