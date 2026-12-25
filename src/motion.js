// Metres, seconds, and radians. All gates use the same coordinates as the renderer.
export function grade(d, f) {
  if (f.kind !== "drive" || f.level !== 2) return 0;
  return 1.34 * Math.sin(0.069 * d) + 0.55 * Math.sin(0.133 * d);
}
export function surface(x, z, t) {
  return (
    0.115 * Math.sin(z * 0.89 + x * 0.49 + 2.06 * t) +
    0.075 * Math.sin(x * 1.33 - z * 0.55 + t * 1.73)
  );
}
export function goalsFor(kind, stage, leg, fast) {
  const patterns = [
    [0, -1, 0, 1, 0, -1, 0, 1],
    [0, 1, -1, 0, -1, 1, 0, -1],
    [0, -1, 1, -1, 0, 1, -1, 1],
  ];
  const lanes = patterns[fast ? 2 : stage];
  return lanes.map((x, i) => ({
    lane: x * ((leg + Number(fast)) % 2 ? -1 : 1),
    d: 21 + i * (fast ? 16 : 21),
    high: kind !== "boat" && (i === 3 || i === 6 || (stage === 2 && i === 1)),
    slow: kind === "boat" && (i === 2 || i === 5 || (stage === 2 && i === 7)),
  }));
}
export function advanceVehicle(f, dt, held, pace, ready) {
  const boat = f.kind === "boat",
    air = f.kind === "fly";
  const wave = boat ? Math.sin(f.d * 0.127) : air ? Math.sin(f.d * 0.103) : 0;
  const eased = f.rig === 1 ? 0.36 : 1;
  f.drift =
    f.level > 0
      ? wave * eased * (f.fast ? 0.86 : 0.59) * Math.min(1, f.d / 10)
      : 0;
  const rate = (boat ? 5.4 : air ? 8 : 9) + (f.rig === 2 ? 2.3 : 0);
  // Closed-form damped spring so two steering taps do not snap across the course.
  const err = f.x - f.lane * 2.92 - f.drift;
  const v = f.slide + rate * err,
    damp = Math.exp(-rate * dt);
  f.x = f.lane * 2.92 + f.drift + (err + v * dt) * damp;
  f.slide = (f.slide - rate * v * dt) * damp;
  if (!boat) {
    const vy = held ? (f.rig === 2 ? 6.7 : 5.7) : -6.2;
    f.vy += (vy - f.vy) * (1 - Math.exp(-dt * (air ? 8 : 11)));
    f.y = Math.min(2.18, Math.max(0, f.y + dt * f.vy));
    if (f.y === 0 || f.y === 2.18) f.vy = 0;
  }
  if (!ready) return;
  const slope = (grade(f.d + 1, f) - grade(f.d - 1, f)) * 0.5;
  const throttle = boat
    ? held
      ? 0.43
      : 1
    : air && f.level > 0
      ? 1 - 0.025 * f.vy
      : 1 - slope * 0.88;
  const target = pace * throttle;
  f.speed +=
    (target - f.speed) *
    (1 - Math.exp(-dt * (boat ? (held ? 2.95 : 1.5) : 2.25)));
  f.d += dt * f.speed;
}
export function hitGate(f, goal, pace) {
  return (
    Math.abs(f.x - goal.lane * 2.92) < 1.48 &&
    goal.high === f.y > 1 &&
    (!goal.slow || f.speed <= 0.75 * pace)
  );
}
