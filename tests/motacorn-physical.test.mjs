import { test } from "node:test";
import assert from "node:assert/strict";
import * as T from "three";
import { motorcycle } from "../src/motacorn/bike.js";
import { batchPhysical } from "../src/motacorn/physical-batch.js";

function visibleTotals(root) {
  const totals = { draws: 0, indices: 0, vertices: 0 };
  root.traverseVisible((o) => {
    if (o.isMesh) {
      totals.draws++;
      totals.vertices += o.geometry.attributes.position.count;
      totals.indices +=
        o.geometry.index?.count ?? o.geometry.attributes.position.count;
    }
  });
  return totals;
}
for (let id = 0; id < 12; id++) {
  test(
    "High bike " +
      (id + 1) +
      " retains triangles, finishes and articulated vertex positions",
    () => {
      const rig = motorcycle(id, {}, true, true, 1),
        ref = motorcycle(id, {}, true, true, 1);
      const original = visibleTotals(ref.root),
        parts = [],
        before = [];
      rig.lean.traverse((o) => {
        if (o.isMesh) parts.push(o);
      });
      ref.lean.traverse((o) => {
        if (o.isMesh) before.push(o);
      });
      const groups = batchPhysical(rig.lean, rig);
      const now = visibleTotals(rig.root);
      assert.equal(original.indices, now.indices);
      assert.equal(original.vertices, now.vertices);
      assert.ok(now.draws < original.draws / 4);
      const shaders = groups.map((group) => {
        const shader = { ...T.ShaderLib.standard, uniforms: {} },
          depth = { ...T.ShaderLib.depth, uniforms: {} };
        group.material.onBeforeCompile(shader);
        group.customDepthMaterial.onBeforeCompile(depth);
        assert.equal(
          shader.uniforms.rigMatrices.value,
          depth.uniforms.rigMatrices.value,
        );
        assert.match(shader.fragmentShader, /roughnessFactor=vSurfaceRM.x/);
        assert.match(shader.fragmentShader, /metalnessFactor=vSurfaceRM.y/);
        return shader;
      });
      for (const lean of [-0.63, 0, 0.71]) {
        const pose = {
          lean,
          posture: 0.64,
          steering: lean * 0.07,
          shock: 0.04,
          fork: 0.052,
          lift: 0.05,
          brake: lean > 0,
          impact: { left: 0.4, right: 0.15, nose: 0, tail: 0 },
          v: 54,
        };
        for (const m of [rig, ref]) {
          m.root.position.set(-317, 23, 583);
          m.root.rotation.y = 1.37;
          m.update(pose, lean * 6.3);
          m.root.updateMatrixWorld(true);
        }
        for (const [ix, b] of groups.entries()) {
          b.onBeforeShadow();
          b.onBeforeRender();
          const attr = b.geometry.attributes,
            matrices = shaders[ix].uniforms.rigMatrices.value;
          let offset = 0;
          for (const [j, p] of parts.entries()) {
            if (p.parent && p.visible) continue;
            const m = before[j].material;
            const finish = Object.hasOwn(m, "onBeforeCompile")
              ? m.customProgramCacheKey()
              : "plain";
            if (!b.name.includes("-" + finish + "-")) continue;
            const pos = before[j].geometry.attributes.position;
            for (const n of [0, Math.floor(pos.count / 2), pos.count - 1]) {
              const k = n + offset;
              const expected = new T.Vector3()
                .fromBufferAttribute(pos, n)
                .applyMatrix4(before[j].matrixWorld);
              const actual = new T.Vector3()
                .fromBufferAttribute(attr.position, k)
                .applyMatrix4(matrices[attr.rigIndex.getX(k)])
                .applyMatrix4(b.matrixWorld);
              assert.ok(actual.distanceTo(expected) < 1e-6);
              assert.ok(
                new T.Color()
                  .fromBufferAttribute(attr.color, k)
                  .equals(new T.Color(...m.color.toArray().map(Math.fround))),
              );
              assert.equal(attr.surfaceRM.getX(k), Math.fround(m.roughness));
              assert.equal(attr.surfaceRM.getY(k), Math.fround(m.metalness));
            }
            offset += pos.count;
          }
          assert.equal(offset, attr.position.count);
        }
      }
    },
  );
}
test("wet surface uniforms stay live and mapped or transparent materials stay separate", () => {
  const parent = new T.Group();
  const surfaces = Array.from(
    { length: 5 },
    () => new T.MeshStandardMaterial({ side: T.DoubleSide }),
  );
  surfaces[1].map = new T.Texture();
  surfaces[2].transparent = true;
  const parts = surfaces.map((m) => new T.Mesh(new T.BoxGeometry(), m));
  parent.add(...parts);
  const batches = batchPhysical(parent, null, [surfaces[0]]);
  assert.equal(batches.length, 1);
  assert.equal(parent.children.length, 4);
  surfaces[0].roughness = 0.22;
  assert.equal(parent.children[0].material.roughness, 0.22);
  assert.ok(parts.slice(0, 3).every((part) => part.parent === parent));
});
