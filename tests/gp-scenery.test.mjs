import { test } from "node:test";
import assert from "node:assert/strict";
import * as T from "three";
import { configure, point } from "../src/gp-view.js";
import { banks, bankHeight, landmarks } from "../src/gp-landmarks.js";
import { circuits } from "../src/gp-tour.js";

for (const [id, track] of circuits.entries()) {
  test(track.name + " has continuous banks and clear driving lanes", () => {
    configure(id, 2);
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
    landmarks(scene, root, id, point, () => material, assets);
    banks(scene, assets, point, id);
    scene.updateMatrixWorld(true);
    assert.ok(
      Math.abs(bankHeight(track.length, id) - bankHeight(0, id)) < 1e-5,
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
    scene.traverse((mesh) => {
      if (!mesh.isMesh) return;
      const geom = mesh.geometry;
      const pos = geom.getAttribute("position"),
        indices = geom.index;
      const v = (out, j) =>
        out
          .fromBufferAttribute(pos, indices ? indices.getX(j) : j)
          .applyMatrix4(mesh.matrixWorld);
      const meshBounds = new T.Box3().setFromObject(mesh);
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
    });
  });
}
