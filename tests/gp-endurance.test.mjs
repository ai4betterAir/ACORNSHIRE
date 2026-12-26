import { test } from "node:test";
import assert from "node:assert/strict";
import {
  forecast,
  series16,
  score,
  titleWon,
  pitRequest,
  pitStep,
  pitState,
  rubberGrip,
} from "../src/gp-endurance.js";
import { driver, cars, surfaces } from "../src/gp-model.js";
import { restore } from "../src/gp-tour.js";
import { simulateEndurance } from "./gp-endurance-pilot.mjs";

for (const [n, e] of series16.entries()) {
  test(e.title + " can be completed with all 12 cars", () => {
    cars.forEach((car, i) => {
      const run = simulateEndurance(n, i);
      assert.ok(run.time > 0 && run.place <= e.place, car.name);
      assert.equal(run.stops, 1);
      assert.ok(
        run.exitFrame - run.pitFrame >= 75 && run.exitFrame - run.pitFrame < 80,
      );
      assert.equal(run.tyre, e.front === "Rain" ? "Wet" : "Road");
    });
  });
}
test("Wet tyre crossover, wear and smooth moving weather fronts", () => {
  const p = driver(3, 5, 0);
  p.pit = pitState();
  const at = (t) => forecast(series16[0], t, surfaces);
  assert.equal(at(0).road.grip, 1);
  assert.equal(at(21).road.grip, 0.86);
  assert.equal(at(40).road.grip, 0.72);
  assert.equal(at(120).road.grip, 1);
  const road = rubberGrip(p, at(0).road),
    damp = rubberGrip(p, at(40).road);
  p.pit.tyre = "Wet";
  assert.ok(rubberGrip(p, at(40).road) > damp);
  const dry = rubberGrip(p, at(0).road);
  assert.ok(dry < road);
  p.pit.wear = 0.79;
  assert.ok(rubberGrip(p, at(0).road) < dry);
});
test("Stops respect the timing line, cool brakes, repair all panels and retain the driver's history", () => {
  const p = driver(3, 5, 0);
  Object.assign(p, { d: 1050, v: 50, pit: pitState(), hits: 2, boosts: 3 });
  p.gear.damage = 0.78;
  p.gear.panels = [0.3, 0.5, 0.4, 0.8];
  p.tyres.rotor = 650;
  assert.equal(pitRequest(p, 1200, 2400), false);
  p.d = 1020;
  assert.ok(pitRequest(p, 1200, 2400));
  p.d = 1050;
  p.pit.choice = "Road";
  for (let t = 0; t < 1450; t++) {
    pitStep(p, surfaces.Rain, 1 / 90);
    assert.ok(p.d < 1200);
  }
  assert.equal(p.pit.stops, 1);
  assert.equal(p.pit.tyre, "Road");
  assert.equal(p.gear.damage, 0);
  assert.equal(p.tyres.rotor, 75);
  assert.deepEqual(p.gear.panels, [0, 0, 0, 0]);
  assert.equal(p.hits, 2);
  assert.equal(p.boosts, 3);
});
test("No-stop results fail. Replay points cannot stack or erase a title", () => {
  const prior = restore(
    JSON.stringify({
      completed: 32,
      times: { "cup-31": 106, "endurance-3": 250 },
    }),
  );
  assert.equal(prior.completed, 32);
  const p = { pit: pitState(), done: 105 };
  assert.equal(score(prior.endurance, -2, 1, p), false);
  assert.equal(titleWon(prior.endurance), false);
  p.pit.stops = 1;
  series16.forEach((e, i) =>
    assert.ok(score(prior.endurance, e.id, e.place, p)),
  );
  assert.equal(titleWon(prior.endurance), true);
  score(prior.endurance, -5, 4, p);
  assert.deepEqual(restore(JSON.stringify(prior)).endurance, [5, 5, 7, 10]);
  assert.equal(prior.times["endurance-3"], 250);
  assert.equal(restore(JSON.stringify(prior)).times["cup-31"], 106);
});
