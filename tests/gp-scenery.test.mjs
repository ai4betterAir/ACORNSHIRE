import { test } from "node:test";
import assert from "node:assert/strict";
import * as T from "three";
import { configure, point } from "../src/gp-view.js";
import { banks, bankHeight, landmarks } from "../src/gp-landmarks.js";
import { circuits } from "../src/gp-tour.js";
import { grove } from "../src/gp-grove.js";
import { driverShadows } from "../src/gp-surface.js";
import { stations, shore } from "../src/gp-landmarks.js";

for (const [route, track] of circuits.entries()) {
  test(track.name + " has continuous banks and clear driving lanes", () => {
    configure(route, 2);
    const id = track.biome ?? route;
    const scene = new T.Scene(),
      root = new T.Group();
    scene.add(root);
    const assets = Object.fromEntries(
      [
        "villa",
        "lodge",
        "warehouse",
        "workshop",
        "granite",
        "ground",
        "stone",
        "sandstone",
      ].map((k) => [k, new T.Texture()]),
    );
    const material = new T.MeshBasicMaterial({ side: T.DoubleSide });
    landmarks(scene, root, id, point, () => material, assets, track);
    banks(scene, assets, point, id, track);
    scene.updateMatrixWorld(true);
    assert.ok(
      Math.abs(bankHeight(track.length, id, track) - bankHeight(0, id, track)) <
        1e-5,
    );
    // Check triangles, not just origins. A bridge pier or cable can reach
    // the track even if the centre of the mesh is well outside it.
    const lanes = [];
    for (let d = 0; d < track.length; d += 2) {
      for (let x = -6; x <= 6; x += 2) {
        const centre = point(d, x, 1.97);
        lanes.push(
          new T.Box3().setFromCenterAndSize(centre, new T.Vector3(2, 3.8, 2)),
        );
      }
    }
    const bounds = new T.Box3(),
      tri = new T.Triangle();
    const inspect = (mesh, transform) => {
      const geom = mesh.geometry;
      const pos = geom.getAttribute("position"),
        indices = geom.index;
      const v = (out, j) =>
        out
          .fromBufferAttribute(pos, indices ? indices.getX(j) : j)
          .applyMatrix4(transform);
      if (!geom.boundingBox) geom.computeBoundingBox();
      const meshBounds = geom.boundingBox.clone().applyMatrix4(transform);
      const nearby = lanes.filter((b) => b.intersectsBox(meshBounds));
      for (let k = 0; k < (indices?.count ?? pos.count); k += 3) {
        v(tri.a, k);
        v(tri.b, k + 1);
        v(tri.c, k + 2);
        bounds.setFromPoints([tri.a, tri.b, tri.c]);
        assert.ok(Number.isFinite(bounds.min.x + bounds.min.y + bounds.min.z));
        for (const b of nearby)
          if (b.intersectsBox(bounds) && b.intersectsTriangle(tri)) {
            assert.fail(
              "Scenery in lane at " + b.getCenter(new T.Vector3()).toArray(),
            );
          }
      }
    };
    const inspectInstances = (mesh) => {
      const matrix = new T.Matrix4();
      for (let i = 0; i < mesh.count; i++) {
        mesh.getMatrixAt(i, matrix);
        inspect(mesh, matrix.premultiply(mesh.matrixWorld));
      }
    };
    scene.traverse((mesh) => {
      if (mesh.isInstancedMesh) inspectInstances(mesh);
      else if (mesh.isMesh) inspect(mesh, mesh.matrixWorld);
    });
    // Sample the sweep as well as the starting pose, including the cable midpoint.
    for (const time of [1.5, Math.PI / 0.222, 36.5]) {
      for (const update of root.userData.machines ?? []) update(time);
      root.traverse((mesh) => {
        if (mesh.isInstancedMesh) inspectInstances(mesh);
      });
    }
  });
}

test("Only one lighthouse stands on the loop", () =>
  assert.equal(stations.length, 1));
for (const [route, track] of circuits.entries()) {
  test(
    track.name +
      " has finite tree and rock transforms, clear trunks and an open viaduct",
    () => {
      configure(route, 2);
      const id = track.biome ?? route;
      const scene = new T.Scene(),
        trees = [];
      const assets = Object.fromEntries(
        ["plane", "fir", "juniper", "granite", "sandstone"].map((key) => [
          key,
          new T.Texture(),
        ]),
      );
      grove(scene, assets, point, id, trees, track);
      const lane = Array.from({ length: track.length }, (_, d) => point(d));
      assert.ok(lane.some((_, d) => shore(d, id, track) === 0));
      assert.ok(trees.length > 0);
      const m = new T.Matrix4();
      for (const mesh of scene.children) {
        for (let i = 0; i < mesh.count; i++) {
          mesh.getMatrixAt(i, m);
          assert.ok(m.elements.every(Number.isFinite));
          if (mesh.geometry.type === "PlaneGeometry") continue;
          const a = mesh.geometry.attributes.position;
          const centre = new T.Vector3().setFromMatrixPosition(m);
          const nearby = lane.filter(
            (p) => Math.hypot(p.x - centre.x, p.z - centre.z) < 14,
          );
          for (let k = 0; k < a.count; k++) {
            const v = new T.Vector3().fromBufferAttribute(a, k).applyMatrix4(m);
            for (const p of nearby)
              if (v.y > p.y - 0.1 && v.y < p.y + 3.5) {
                assert.ok(
                  (v.x - p.x) ** 2 + (v.z - p.z) ** 2 > 6.95 ** 2,
                  track.name + " " + mesh.geometry.type + " at " + v.toArray(),
                );
              }
          }
        }
      }
    },
  );
}
test("The road shadow follows the car and clears when it is hidden", () => {
  configure(0, 2);
  const p = { car: 0, x: 3, d: 1199 },
    car = { root: { visible: true } },
    shadows = [new T.Vector4()];
  const update = () =>
    driverShadows(
      [p],
      [car],
      shadows,
      new T.Vector3(-300, 250, -150),
      point,
      false,
    );
  update();
  const first = shadows[0].clone();
  p.d += 2;
  update();
  assert.equal(shadows[0].y, 1201);
  assert.ok(Math.abs(first.z - shadows[0].z) < 0.1);
  car.root.visible = false;
  update();
  assert.ok(shadows[0].x > 7);
});
