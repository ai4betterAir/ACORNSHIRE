import { test } from "node:test";
import assert from "node:assert/strict";
import * as T from "three";
import { specimen } from "../src/gp-botany.js";
import { solarPhase, sunlight } from "../src/gp-radiance.js";
import { aggregate } from "../src/gp-paving.js";
import { blocksView } from "../src/gp-view.js";
import { series16 } from "../src/gp-endurance.js";
import { shapeShell } from "../src/gp-form.js";
import { mirror } from "../src/gp-parts.js";

test("Contact surfaces keep the lamp stations, centre and arch returns on every shell", () => {
  for (let id = 0; id < 12; id++) {
    const rows = [-2, -1.4, 0, 1.4, 2].map((z) =>
      mirror(
        Array.from({ length: 17 }, (_, i) => [i / 16, 0.61 + i * 0.013, z]),
      ),
    );
    const surfaces = shapeShell(rows, id, [-1.4, 1.4], 0.35);
    assert.equal(surfaces.length, rows.length);
    surfaces.forEach((row, i) => {
      assert.ok(row.length > rows[i].length);
      assert.deepEqual(row[0], rows[i][0]);
      assert.deepEqual(row.at(-1), rows[i].at(-1));
      assert.deepEqual(row[(row.length - 1) / 2], rows[i][16]);
      for (let k = 0; k < row.length; k++) {
        const [x, y, z] = row[k],
          [a, b, c] = row.at(-1 - k);
        assert.ok(x === -a && y === b && z === c && Number.isFinite(x + y + z));
      }
    });
  }
});
test("Nearby fronds have actual three-dimensional spans and finite wind geometry", () => {
  for (const [id, palm] of [
    [0, true],
    [0, false],
    [1, false],
    [2, false],
    [3, false],
  ]) {
    const g = specimen(id, palm);
    for (const name of ["normal", "position", "color"])
      assert.ok(g.attributes[name].array.every(Number.isFinite));
    g.computeBoundingBox();
    const v = g.boundingBox.getSize(new T.Vector3());
    assert.ok(v.x > 0.4 && v.z > 0.4 && v.y > 0.6);
    assert.ok(g.boundingBox.min.y >= 0);
  }
});
test("The road material repeats deterministically with neutral mean slope and four distinct mixes", () => {
  const data = new Set();
  for (let i = 0; i < 4; i++) {
    const m = aggregate(i);
    const bytes = m.image.data;
    assert.equal(m.wrapT, T.RepeatWrapping);
    assert.equal(m.wrapS, T.RepeatWrapping);
    assert.deepEqual(bytes, aggregate(i).image.data);
    let x = 0,
      y = 0,
      r = 0;
    for (let j = 0; j < bytes.length; j += 4) {
      x += bytes[j] - 127.5;
      y += bytes[j + 1] - 127.5;
      r += bytes[j + 2];
    }
    assert.ok(Math.max(Math.abs(x), Math.abs(y)) < bytes.length * 0.01);
    data.add(r);
  }
  assert.equal(data.size, 4);
});
test("Fixed lighting and endurance endpoints match dynamic playback", () => {
  for (const event of series16) {
    for (const progress of [0, 1]) {
      assert.equal(
        solarPhase({ front: { event } }, progress, 0),
        solarPhase({ time: progress ? event.finish : event.time }, 0, 0),
      );
    }
  }
  const key = new T.Vector3(-348, 301, -172);
  const phase = (x) => solarPhase({ time: "Day to night" }, x, 0);
  const light = (x) => sunlight(new T.Vector3(), key, phase(x));
  for (let j = 0; j <= 48; j++) assert.ok(light(j / 48).y > 0);
  assert.ok(light(0.5).y < light(0).y && light(0.5).y < light(1).y);
  assert.equal(solarPhase({ time: "Circuit" }, 0, 3), 1);
  assert.equal(solarPhase({ time: "Circuit" }, 0, 1), 0);
});
test("Replay only clips rivals obstructing the selected driver's sight line", () => {
  const camera = new T.Vector3(0, 1.1, -5),
    car = new T.Vector3(),
    rival = new T.Group();
  const blocked = () => blocksView(camera, car, rival, 0);
  rival.position.set(0, 0, -4.8);
  assert.ok(blocked());
  rival.position.set(0, 0, -3);
  assert.ok(blocked());
  rival.position.set(0, 0, -8);
  assert.ok(!blocked());
  rival.position.set(0, 0, 4);
  assert.ok(!blocked());
  rival.position.set(2.4, 0, -2);
  assert.ok(!blocked());
  rival.rotation.y = Math.PI / 2;
  assert.ok(blocked());
  camera.y = 7;
  assert.ok(!blocked());
});
