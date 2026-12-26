import test from "node:test";
import assert from "node:assert/strict";
import * as T from "three";
import { motorcycle } from "../src/motacorn/bike.js";
import {
  packRacer,
  corridor,
  smoothFrame,
} from "../src/motacorn/render-budget.js";

for (let id = 0; id < 12; id++) {
  test(
    "B" +
      (id + 1) +
      " has a single opaque animated race mesh on Low and Balanced",
    () => {
      let previous = Infinity;
      for (const level of [2, 3]) {
        const bike = packRacer(motorcycle(id, {}, true, false, level), false);
        const geometry = bike.skin.geometry;
        const count = geometry.index.count / 3;
        assert.ok(
          count > 1500 && count < 16500 && count < previous,
          count + " triangles",
        );
        previous = count;
        const { position, normal, coat, jointId } = geometry.attributes;
        assert.equal(position.count, normal.count);
        assert.equal(coat.count, position.count);
        assert.ok(position.array.every(Number.isFinite));
        assert.ok(normal.array.every(Number.isFinite));
        assert.ok(jointId.array.every((i) => i < 48));
        assert.ok(geometry.index.array.every((i) => i < position.count));
        let draws = 0;
        bike.root.traverseVisible((o) => {
          if (o.isMesh) draws++;
        });
        assert.equal(draws, 1);
        const pose = bike.skin.material.uniforms.pose.value;
        let prior;
        for (const sign of [-1, 1]) {
          bike.update(
            {
              lean: sign * 0.63,
              posture: 0.83,
              steering: sign * 0.11,
              approach: 0.012 * sign,
              v: 32,
              fork: 0.04,
              compression: 0.7,
              brake: sign > 0,
            },
            4,
          );
          bike.root.updateMatrixWorld(true);
          bike.skin.onBeforeRender();
          assert.equal(
            bike.skin.material.uniforms.braking.value,
            Number(sign > 0),
          );
          assert.ok(pose.every((m) => m.elements.every(Number.isFinite)));
          for (const arm of bike.arms) {
            const sleeveEnd = new T.Vector3(0, 0.5, 0).applyMatrix4(
              arm.sleeve.matrixWorld,
            );
            assert.ok(
              sleeveEnd.distanceTo(arm.hand.getWorldPosition(new T.Vector3())) <
                1e-6,
            );
            const thighEnd = new T.Vector3(0, 0.5, 0).applyMatrix4(
              arm.thigh.matrixWorld,
            );
            assert.ok(
              thighEnd.distanceTo(arm.knee.getWorldPosition(new T.Vector3())) <
                1e-6,
            );
          }
          const now = pose.flatMap((m) => m.elements);
          if (prior) assert.notDeepEqual(now, prior);
          prior = now;
        }
      }
    },
  );
}
test("Wrapped road window crosses the start line in both directions and never duplicates faces", () => {
  const length = 1200;
  const samples = Array.from({ length }, (_, i) => ({
    p: new T.Vector3(
      Math.cos((i * Math.PI) / 600) * 190,
      0,
      Math.sin((i * Math.PI) / 600) * 190,
    ),
  }));
  const mesh = new T.Mesh(new T.BufferGeometry());
  const coords = [];
  for (let i = 0; i < length; i += 12) {
    const { x, z } = samples[i].p;
    coords.push(x, 0, z, x + 0.1, 0, z, x, 0, z + 0.1);
  }
  const g = mesh.geometry;
  g.setAttribute("position", new T.Float32BufferAttribute(coords, 3));
  const window = corridor({ samples, length });
  window.include(mesh);
  for (const at of [-length, 0, length, length * 6]) {
    window.follow(at, 36, 60);
    const { start, count } = g.drawRange;
    const selected = Array.from(g.index.array.slice(start, start + count));
    assert.equal(new Set(selected).size, count);
    assert.ok(
      selected.includes(297) && selected.includes(0) && selected.includes(12),
    );
    assert.ok(!selected.includes(150));
  }
});

import { circuit } from "../src/motacorn/model.js";
test("Smooth orientation at sample boundaries and lap seams for every route", () => {
  for (let i = 0; i < 12; i++) {
    const track = circuit(i);
    for (let k = 0; k < track.length; k += 37) {
      const a = smoothFrame(track, k - 0.001),
        b = smoothFrame(track, k + 0.001);
      for (const axis of ["x", "y", "f"]) {
        assert.ok(a[axis].distanceTo(b[axis]) < 0.001);
        assert.ok(Math.abs(b[axis].length() - 1) < 1e-6);
      }
      assert.ok(Math.abs(a.y.dot(a.x)) < 1e-6);
      assert.ok(Math.abs(a.f.dot(a.x)) < 1e-6);
    }
  }
});
test("Performance keeps every articulated model within its budget and handles brake inputs", () => {
  for (let id = 0; id < 12; id++) {
    const model = packRacer(motorcycle(id, {}, true, false, 3), true, true);
    const geo = model.skin.geometry;
    assert.ok(geo.index.count / 3 < 6600);
    assert.ok(geo.index.array.every((q) => q < geo.attributes.position.count));
    for (const bank of [-0.75, 0, 0.75]) {
      model.update(
        {
          v: 36,
          lean: bank,
          posture: 0.7,
          fork: 0.05,
          brake: true,
          approach: 0.02,
          compression: 0.2,
        },
        1.2,
      );
      model.root.updateMatrixWorld(true);
      model.skin.onBeforeRender();
      assert.equal(model.skin.material.uniforms.braking.value, 1);
      assert.ok(
        model.skin.material.uniforms.pose.value.every((m) =>
          m.elements.every(Number.isFinite),
        ),
      );
      for (const arm of model.arms) {
        const hand = new T.Vector3(0, 0.5, 0).applyMatrix4(
          arm.sleeve.matrixWorld,
        );
        assert.ok(
          hand.distanceTo(arm.hand.getWorldPosition(new T.Vector3())) < 1e-6,
        );
      }
    }
  }
});
import { pacing, prepareTrack } from "../src/motacorn/pacing.js";
test("Locked viewport stays at one CSS pixel on every tier even at low FPS", () => {
  for (const tier of ["Low", "Balanced", "High", "Performance"]) {
    const fixed = pacing(tier, true);
    for (const dt of [1 / 60, 1 / 20, 1 / 5, 1 / 120]) {
      for (let i = 0; i < 600; i++)
        assert.equal(fixed.sample(dt, 1366 * 768), false);
      assert.equal(fixed.scale(1366, 768, 2), 1);
      assert.equal(fixed.scale(390, 844, 3), 1);
    }
  }
});
test("Single hitch does not reallocate the drawing buffer, sustained overload does and it recovers", () => {
  for (const [tier, min] of [
    ["Low", 125000],
    ["Balanced", 146000],
    ["High", 420000],
    ["Performance", 105000],
  ]) {
    const p = pacing(tier);
    for (let frame = 0; frame < 150; frame++)
      assert.equal(p.sample(frame === 35 ? 0.2 : 1 / 60, 2000000), false);
    let changes = 0;
    for (let i = 0; i < 1200; i++) changes += p.sample(0.04, 2000000);
    assert.equal(p.pixels, min);
    assert.ok(changes <= 6);
    for (let i = 0; i < 500; i++) p.sample(1 / 60, 2000000);
    assert.ok(p.pixels > min);
  }
});
test("No shader warmup duplicates shared textures or touches render target textures", () => {
  const scene = new T.Scene(),
    tex = new T.Texture(),
    target = new T.Texture();
  target.isRenderTargetTexture = true;
  for (const map of [tex, tex, target])
    scene.add(
      new T.Mesh(new T.PlaneGeometry(), new T.MeshBasicMaterial({ map })),
    );
  const calls = [];
  prepareTrack(
    { initTexture: (t) => calls.push(t), compile: () => calls.push("compile") },
    scene,
    null,
  );
  assert.deepEqual(calls, [tex, "compile"]);
});
test("Clipping a fixed track window preserves every triangle that can cross any view edge", () => {
  const length = 1200,
    samples = Array.from({ length }, (_, i) => ({ p: new T.Vector3(i, 0, 0) }));
  const window = corridor({ length, samples }),
    geo = new T.BufferGeometry();
  const points = [];
  for (let x = 0; x < length; x += 12)
    points.push(x, 0, 0, x + 12, 0, 0, x + 4, 2, 0);
  geo.setAttribute("position", new T.Float32BufferAttribute(points, 3));
  const mesh = new T.Mesh(geo);
  window.include(mesh);
  window.follow(120, 36, 96);
  const cam = new T.OrthographicCamera(-8, 8, 5, -5, 0.01, 20);
  const frustum = new T.Frustum();
  for (const x of [120, 95, 115, 900, 100, 167, 205, 212, 120]) {
    cam.position.set(x, 0, 10);
    cam.updateMatrixWorld();
    frustum.setFromProjectionMatrix(
      new T.Matrix4().multiplyMatrices(
        cam.projectionMatrix,
        cam.matrixWorldInverse,
      ),
    );
    window.clip(frustum);
    let range = geo.drawRange;
    const indices = geo.index.array.slice(
      range.start,
      range.start + range.count,
    );
    for (let i = 84; i <= 216; i += 12)
      if (i <= x + 8 && i + 12 >= x - 8) assert.ok(indices.includes(i / 4));
    if (x === 900) assert.equal(mesh.visible, false);
    else assert.equal(mesh.visible, true);
  }
});
import { shadowFootprint } from "../src/motacorn/render-budget.js";
test("The full moving rig fits inside the shadow map at the original texel density", () => {
  const { size, radius } = shadowFootprint;
  assert.equal(size / (radius * 2), 1024 / 26);
  const v = new T.Vector3();
  for (let id = 0; id < 12; id++) {
    const rig = motorcycle(id, {}, true, true, 1);
    for (const lean of [-0.96, 0, 0.96]) {
      rig.update(
        {
          v: 41,
          lean,
          steering: 0.1,
          posture: 0.9,
          approach: 0.02,
          compression: 0.45,
          fork: 0.08,
          shock: 0.03,
          brake: true,
        },
        3,
      );
      rig.root.updateMatrixWorld(true);
      let farthest = 0;
      rig.root.traverseVisible((o) => {
        if (!o.isMesh) return;
        const pos = o.geometry.attributes.position;
        for (let i = 0; i < pos.count; i++)
          farthest = Math.max(
            farthest,
            v.fromBufferAttribute(pos, i).applyMatrix4(o.matrixWorld).length(),
          );
      });
      assert.ok(
        farthest > 1 && farthest < radius - 0.15,
        "Bike " + id + " radius " + farthest,
      );
    }
  }
});
