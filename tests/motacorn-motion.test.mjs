import { test } from "node:test";
import assert from "node:assert/strict";
import * as T from "three";
import { circuit } from "../src/motacorn/model.js";
import { smoothFrame } from "../src/motacorn/render-budget.js";
import {
  savePose,
  blendPose,
  roadFrame,
  readFrame,
  rainMotion,
  sprayMotion,
} from "../src/motacorn/motion.js";
import { instanceWindow } from "../src/motacorn/scenery-motion.js";
test("display interpolation uses the same interval for lean, wheels and suspension", () => {
  const rider = { prevLean: 0, lean: 0.5, fork: 1, roll: 6, steering: -1 };
  savePose(rider);
  const saved = rider.previousPose;
  Object.assign(rider, { fork: 2, roll: 6.5, steering: 1 });
  const out = {},
    before = JSON.stringify(rider);
  for (const a of [0, 0.25, 0.5, 1]) {
    assert.equal(blendPose(out, rider, a), out);
    assert.equal(out.fork, 1 + a);
    assert.equal(out.lean, a * 0.5);
    assert.equal(out.roll, 6 + 0.5 * a);
    assert.equal(out.steering, -1 + 2 * a);
  }
  assert.equal(JSON.stringify(rider), before);
  savePose(rider);
  assert.equal(rider.previousPose, saved);
});
test("road basis agrees with interpolated track coordinates across all 12 circuits", () => {
  const out = roadFrame(),
    vec = out.p;
  for (let i = 0; i < 12; i++) {
    const t = circuit(i);
    for (const d of [-100.7, -1, -0.5, 0, 0.002, 0.5, 82.135, 10000.999]) {
      const ref = smoothFrame(t, d);
      assert.equal(out, readFrame(out, t, d));
      for (const f of ["x", "y", "f", "p"])
        assert.ok(out[f].distanceTo(ref[f]) < 1e-8);
      assert.equal(out.p, vec);
    }
  }
});
test("windowed instances preserve every visible transform, order and boundary", () => {
  const items = Array.from({ length: 135 }, (_, i) =>
    new T.Matrix4().makeTranslation(i - 70, i, i % 3),
  );
  const mesh = new T.InstancedMesh(
    new T.PlaneGeometry(),
    new T.MeshBasicMaterial(),
    items.length,
  );
  const display = instanceWindow(mesh, items),
    m = new T.Matrix4();
  for (let x of [0, 0, 3, 10, 20, -80, -133, 5, 2, 100, 50]) {
    const p = { x, z: 1 },
      rad = 20;
    display(p, rad);
    const expected = items.filter(
      (t) => (t.elements[12] - x) ** 2 + (t.elements[14] - 1) ** 2 < rad ** 2,
    );
    assert.equal(mesh.count, expected.length);
    assert.equal(mesh.visible, mesh.count > 0);
    expected.forEach((t, i) => {
      mesh.getMatrixAt(i, m);
      assert.ok(m.equals(t));
    });
    const v = mesh.instanceMatrix.version;
    display(p, rad);
    assert.equal(mesh.instanceMatrix.version, v);
  }
});
test("rain and spray animate through uniforms and preserve streak pairs", () => {
  const rain = new T.LineSegments(
    new T.BufferGeometry().setFromPoints([
      new T.Vector3(1, 4, -5),
      new T.Vector3(1, 3.7, -5),
    ]),
    new T.LineBasicMaterial(),
  );
  const update = rainMotion(rain),
    anchor = rain.geometry.attributes.rainAnchor;
  assert.equal(anchor.getX(0), anchor.getX(1));
  assert.equal(anchor.getY(0), anchor.getY(1));
  const mat = new T.PointsMaterial(),
    geom = new T.BufferGeometry(),
    spray = sprayMotion(mat, geom, [[0.1, 2, 3]]);
  const shader = { uniforms: {}, vertexShader: "#include <begin_vertex>" },
    wet = { uniforms: {}, vertexShader: "#include <begin_vertex>" };
  mat.onBeforeCompile(shader);
  rain.material.onBeforeCompile(wet);
  for (let t = 0; t < 180; t++) {
    update(t, false);
    spray(t, 70);
  }
  assert.equal(shader.uniforms.sprayReach.value, 2.7);
  assert.ok(wet.uniforms.rainShift.value > 0);
  update(180, true);
  assert.equal(wet.uniforms.rainShift.value, 0);
  assert.equal(geom.attributes.trajectory.version, 0);
  assert.equal(anchor.version, 0);
});
import { optics } from "../src/motacorn/optics.js";
test("cockpit updates alternate and don't duplicate on 120 Hz displays", () => {
  const game = {
    ticks: 0,
    track: circuit(0),
    config: { quality: "High", rearCamera: true },
    p: { d: 1 },
  };
  const scene = new T.Scene(),
    road = new T.Group(),
    cam = new T.PerspectiveCamera(),
    cockpit = new T.Group(),
    dome = new T.Group();
  const pass = optics(scene, game, road, new T.MeshBasicMaterial(), null, {
    cockpit,
    dome,
    rain: new T.Group(),
    lamps: [],
    racers: [{ root: new T.Group() }],
  });
  let target = null;
  const sizes = [],
    renderer = {
      getRenderTarget: () => target,
      setRenderTarget: (t) => (target = t),
      shadowMap: { autoUpdate: true },
      render: () => sizes.push([game.ticks, target.width, target.height]),
    };
  pass.coatWet.value = 1;
  for (let i = 0; i < 12; i++) {
    game.ticks = Math.floor(i / 2);
    pass.prepass(renderer, cam);
  }
  assert.deepEqual(sizes, [
    [0, 384, 216],
    [0, 288, 96],
    [1, 288, 96],
    [2, 384, 216],
    [3, 288, 96],
    [4, 384, 216],
    [5, 288, 96],
  ]);
  assert.ok(
    !target && renderer.shadowMap.autoUpdate && road.visible && cockpit.visible,
  );
  pass.coatWet.value = 0;
  for (let i = 6; i < 10; i++) {
    game.ticks = i;
    pass.prepass(renderer, cam);
  }
  assert.deepEqual(sizes.slice(7), [
    [7, 288, 96],
    [9, 288, 96],
  ]);
  pass.dispose();
});
