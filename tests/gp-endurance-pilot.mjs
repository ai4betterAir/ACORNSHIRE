import { configure, bend, grade } from "../src/gp-view.js";
import {
  lap,
  finish,
  pads,
  cars,
  driver,
  raceStep,
  difficulty,
  surfaces,
} from "../src/gp-model.js";
import {
  series16,
  pitState,
  pitRequest,
  forecast,
} from "../src/gp-endurance.js";
export function simulateEndurance(round, car, book = true) {
  const e = series16[round];
  configure(e.track, e.laps);
  const grid = Array.from({ length: 4 }, (_, i) => {
    const p = driver((car + i) % cars.length, i, i % 2);
    if (i > 1) p.d = -6.4;
    p.pit = pitState();
    if (i || book) pitRequest(p, lap, finish, i);
    if (i === 2) p.pit.target += lap;
    return p;
  });
  const p = grid[0];
  let script = "",
    pitFrame = 0,
    exitFrame = 0;
  for (let f = 0; f < 4500 && !p.done; f++) {
    const pad = pads.find(([m]) => m >= p.d % lap);
    const x = pad && pad[0] - (p.d % lap) < 72 ? pad[1] : 0;
    const offset = x - p.x - 0.2 * p.dx + bend(p.d + 5) * p.v * p.v * 0.016;
    const input = { gas: true, left: offset < -0.53, right: offset > 0.53 };
    script += input.left ? "L" : input.right ? "R" : "-";
    for (let j = 0; j < 9; j++) {
      const t = f / 10 + (j + 1) / 90;
      raceStep(
        grid,
        [input],
        bend,
        grade,
        1 / 90,
        t,
        forecast(e, t, surfaces).road,
        difficulty(16),
      );
    }
    if (p.pit.phase === "service" && !pitFrame) pitFrame = f + 1;
    if (p.pit.stops && p.pit.phase === "road" && !exitFrame) exitFrame = f + 1;
  }
  const place =
    1 + grid.slice(1).filter((a) => a.done && a.done < p.done).length;
  return {
    car,
    round,
    script,
    pitFrame,
    exitFrame,
    place,
    goal: e.place,
    time: p.done,
    stops: p.pit.stops,
    tyre: p.pit.tyre,
  };
}
if (process.argv[1] === new URL(import.meta.url).pathname)
  console.log(
    JSON.stringify(
      series16.map((e, i) => simulateEndurance(i, [0, 10, 7, 11][i])),
    ),
  );
