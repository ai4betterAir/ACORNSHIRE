import { test } from "node:test";
import assert from "node:assert/strict";
import { cars } from "../src/gp-model.js";
import {
  levels,
  fittings,
  originalLook,
  restore,
  changeCar,
} from "../src/gp-tour.js";
import { vehicle } from "../src/gp-cars.js";

// Only the two small sprite textures need a canvas. The actual 3D geometry,
// wheel nodes, signal materials and factory palettes run in Node unchanged.
globalThis.document = {
  createElement(tag) {
    assert.equal(tag, "canvas");
    return {
      getContext: () => ({
        beginPath() {},
        roundRect() {},
        fill() {},
        fillRect() {},
        createRadialGradient: () => ({ addColorStop() {} }),
      }),
    };
  },
};

for (const car of [1, 2, 3, 6, 7, 8,9,10,11]) {
  test(
    cars[car].name +
      " supports all seven accessory categories and legacy garages",
    () => {
      const options = fittings(car);
      assert.equal(options.length, 7);
      const { color, kit } = originalLook(car);
      assert.equal(color, [null, 1, 2, 5, 3, 4, 6, 7, 8,9,10,11][car]);
      assert.deepEqual(kit, [0, 0, 0, 0, 0, 0, 0]);
      for (
        let i = 0;
        i < Math.max(...options.map((row) => row.length - 1));
        i++
      ) {
        // Cycle through every option in every category, including silver.
        const fitted = options.map((row) => i % (row.length - 1));
        const saved = restore(
          JSON.stringify({
            completed: levels.length,
            drivers: [{ car, color, kit: fitted }],
          }),
        );
        const d = saved.drivers[0];
        changeCar(d, 4);
        const again = restore(JSON.stringify(saved)).drivers[0];
        changeCar(again, car);
        assert.deepEqual(again.kit, fitted);
        const v = vehicle(car, color, null, again.kit);
        assert.equal(v.wheels.length, 4);
        const wheelCenters = new Set(
          v.wheels.map((w) => w.position.toArray().join(",")),
        );
        assert.equal(wheelCenters.size, 4);
        for (const w of v.wheels) assert.equal(w.position.y, w.userData.radius);
        const seen = new Set();
        v.root.traverse((obj) => {
          if (!obj.isMesh || seen.has(obj.geometry)) return;
          seen.add(obj.geometry);
          obj.geometry.computeBoundingSphere();
          assert.ok(Number.isFinite(obj.geometry.boundingSphere.radius));
          assert.ok(obj.geometry.boundingSphere.radius < 4);
        });
        const lit = () =>
          v.body.children.filter((m) => m.material?.color.getHex() === 0xffa21c)
            .length;
        v.glow(false, 0, 1, 0.15);
        assert.equal(lit(), 1);
        v.glow(true, 1, 1, 0.61);
        assert.equal(lit(), 0);
      }
      const prev = restore(
        JSON.stringify({ drivers: [{ car, color, kit: [1, 1, 1, 1, 1, 1] }] }),
      );
      assert.deepEqual(prev.drivers[0].kit, [1, 1, 1, 1, 1, 1, 0]);
    },
  );
}
