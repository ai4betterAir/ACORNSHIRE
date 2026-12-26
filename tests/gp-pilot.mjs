// Generate keyboard input from the real road and vehicle model for browser replays.
import { configure, bend, grade } from "../src/gp-view.js";
import { levels, passed } from "../src/gp-tour.js";
import {
  lap,
  cars,
  pads,
  driver,
  raceStep,
  difficulty,
  surfaces,
} from "../src/gp-model.js";
export function simulate(n, car) {
  const event = levels[n];
  configure(event.track, event.laps);
  const players = Array.from({ length: 4 }, (_, i) => {
    const p = driver((car + i) % cars.length, i, i % 2);
    if (i > 1) p.d = -6.4;
    return p;
  });
  const p = players[0],
    road = surfaces[event.weather || "Clear"];
  let script = "";
  for (let frame = 0; frame < 1500 && !p.done; frame++) {
    const next = pads.find(([m]) => m >= p.d % lap);
    const target = next && next[0] - (p.d % lap) < 72 ? next[1] : 0;
    const offset =
      target - p.x - p.dx * 0.2 + bend(p.d + 5) * p.v * p.v * 0.016;
    const input = {
      left: offset < -0.53,
      right: offset > 0.53,
      gas: n !== 4,
      brake: false,
    };
    script += input.left ? "L" : input.right ? "R" : "-";
    for (let j = 0; j < 9; j++)
      raceStep(
        players,
        [input],
        bend,
        grade,
        1 / 90,
        frame / 10 + (j + 1) / 90,
        road,
        difficulty(n),
      );
  }
  const place =
    1 + players.slice(1).filter((o) => o.done && o.done < p.done).length;
  return {
    passed: passed(event, p, place),
    script,
    time: p.done,
    place,
    fast: p.fastest,
    peak: p.peak,
    rivals: players.slice(1).map((o) => o.done || -Math.round(o.d)),
    hits: p.hits,
    lapBoosts: p.lapBoosts,
    boosts: p.boosts,
  };
}
if (process.argv[1] === new URL(import.meta.url).pathname)
  console.log(
    JSON.stringify(
      levels.map((event, i) => {
        const car = i < 16 ? i % cars.length : [6, 7, 8, 0, 1, 2, 3, 8,9,10,11,9,11,9,10,11][i - 16];
        return { car, weather: event.weather || "Clear", ...simulate(i, car) };
      }),
    ),
  );
