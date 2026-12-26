// Object-space puddles. The tyre contact patch and asphalt shader share
// these wavelengths, so a dark pool under a wheel is a real loss of grip.
const smooth = (t) => {
  const f = Math.max(0, Math.min(1, t));
  return f * f * (3 - 2 * f);
};
export function puddle(x, d) {
  const mask =
    0.51 * Math.sin(0.168 * d + Math.sin(x * 0.83)) +
    0.32 * Math.cos(x * 2.18 - d * 0.24) +
    0.17 * Math.sin(x * 4.7 + d * 0.42) +
    0.21 * smooth((Math.abs(x) - 3.5) / 1.9);
  return smooth((mask - 0.23) / 0.66);
}
export function hydroplane(p, road, lap = Infinity) {
  const rain = road.rain ?? (road.grip < 0.75 ? 1 : 0);
  if (!rain || p.v < 26) return 0;
  const d = lap === Infinity ? p.d : ((p.d % lap) + lap) % lap;
  const depth = 0.5 * (puddle(p.x - 0.81, d) + puddle(p.x + 0.81, d));
  return (
    depth * rain * smooth((p.v - 26) / 29) * (p.pit?.tyre === "Wet" ? 0.36 : 1)
  );
}
