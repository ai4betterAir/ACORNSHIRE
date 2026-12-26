import { instanceWindow, hazeBank, flutter } from "./scenery-motion.js";
import * as T from "three";
import { box, rod, group, mesh, metal, solid, V, PI, batch } from "./bike.js";
// A conservative swept corridor also excludes trees on the other side of a hairpin.
export function clearOfRoad(t, pos, radius) {
  for (let n = 0; n < t.length; n += 3) {
    const p = t.samples[n].p;
    if (
      (p.x - pos.x) ** 2 + (p.z - pos.z) ** 2 <
      (t.width / 2 + 1.3 + radius) ** 2
    )
      return false;
  }
  return true;
}
export function landscapeDetails({
  scene,
  scenery,
  t,
  night,
  dusk,
  block,
  span,
  place,
  sign,
  textMat,
  trees,
  rand,
  iron,
  pearl,
  wall,
  amber,
  navy,
  warm,
  cyan,
  led,
  canvas,
  quality,
  endurance,
}) {
  const w = t.width / 2,
    id = t.id,
    region = id % 4,
    L = t.length;
  const bark = metal(0x61442e, 0, 0.93),
    low = quality === "Low" || quality === "Performance",
    shade = night ? 0.45 : dusk ? 0.78 : 1;
  const anim = [],
    plants = [],
    shadowPts = [],
    branches = group(scene);
  const leaf = trees[1].clone();
  leaf.color
    .set(id === 9 ? 0xff7225 : region === 2 ? 0xd9c279 : 0xa7d681)
    .multiplyScalar(shade);
  const sun = leaf.clone();
  sun.color.multiplyScalar(1.6);
  const far = trees[0].clone();
  if (id === 9) far.color.set(0xe45e18).multiplyScalar(shade);
  // Moved in the vertex shader so individual crowns sway without extra draw calls.
  const wind = { value: 0 };
  if (!low)
    for (const material of [leaf, sun, far]) {
      material.onBeforeCompile = (shader) => {
        shader.uniforms.windSec = wind;
        shader.vertexShader =
          "uniform float windSec;\n" +
          shader.vertexShader.replace(
            "#include <begin_vertex>",
            `
 #include <begin_vertex>
 #ifdef USE_INSTANCING
 float gust=sin(instanceMatrix[3].x*.48+windSec*1.83+instanceMatrix[3].z*.2);
 transformed.x+=gust*(position.y+.5)*.027;
 #endif
 `,
          );
      };
    }
  const forests = [];
  let lastCell = NaN;
  function instance(geo, material, items) {
    if (!items.length) {
      geo.dispose();
      return;
    }
    // Each instance is a flat card. A second pass over the opposite side
    // cannot add a second visible face.
    if (material.transparent) material.forceSinglePass = true;
    const m = new T.InstancedMesh(geo, material, items.length);
    forests.push(instanceWindow(m, items));
    m.instanceMatrix.setUsage(T.DynamicDrawUsage);
    m.frustumCulled = false;
    scene.add(m);
  }
  const obj = new T.Object3D();
  function pack(arr, p, x, y, rz = 0, ry = 0, rx = 0) {
    obj.rotation.set(rx, ry, rz, "YXZ");
    obj.position.copy(p);
    obj.scale.set(x, y, 1);
    obj.updateMatrix();
    arr.push(obj.matrix.clone());
  }
  const tops = [],
    highlights = [],
    farPlants = [];
  for (let d = 5; d < L; d += low ? 19 : 13)
    for (const side of [-1, 1]) {
      const n = d + side * 91,
        f = rand(n),
        arid = region === 2;
      if (
        (region === 0 && side < 0 && d < L * 0.56) ||
        (id === 4 && d < 349) ||
        (id === 8 && d < 378) ||
        (id === 10 && d < 565) ||
        (id === 11 && side < 0) ||
        Math.abs(d - t.service) < 47
      )
        continue;
      const x = side * (w + 4.8 + f * 2.3),
        p = place(d, x, -0.46);
      if (!clearOfRoad(t, p, 3.3)) continue;
      const h = (arid ? 1.42 : region === 3 ? 3.05 : 4.54) + f * 2.6,
        axis = t.sample(d).x;
      plants.push(p);
      const crown = p.clone().add(V(f - 0.5, h, 0));
      rod(branches, bark, p.toArray(), crown.toArray(), 0.162, 0.058, 6);
      for (let a = 0; a < (low ? 2 : 4); a++) {
        const angle = a * 2.4 + d;
        const q = crown
          .clone()
          .add(V(Math.sin(angle) * 1.03, -a * 0.34, Math.cos(angle) * 1.03));
        rod(
          branches,
          bark,
          p
            .clone()
            .lerp(crown, 0.43 + 0.08 * a)
            .toArray(),
          q.toArray(),
          0.068,
          0.019,
          5,
        );
        for (let i = 0; i < 2; i++)
          pack(
            a === 0 ? highlights : tops,
            q,
            2.65 + f * 0.47,
            arid ? 1.5 : 2.69,
            0.19 * Math.sin(angle),
            angle + i * 1.57,
          );
      }
      pack(shadowPts, place(d, x, -0.29), 5.7, 4.4, 0, d, -PI / 2);
      for (let j = 0; j < 3; j++)
        pack(
          highlights,
          place(d + j * 1.7, side * (w + 2.44), 0.23),
          1.48,
          0.82 + f * 0.6,
          0.12,
          d + j,
        );
      const back = place(d, side * (w + 13 + f * 3), h * 0.83 - 1);
      if (clearOfRoad(t, back, 5.7))
        for (let j = 0; j < 2; j++)
          pack(farPlants, back, 9.7, 1.94 * h, 0, j * 1.57 + d);
    }
  batch(branches);
  const vignette = canvas(64, 64, (c) => {
    const m = c.createRadialGradient(32, 32, 0, 32, 32, 32);
    m.addColorStop(0, "#101609df");
    m.addColorStop(1, "#10160900");
    c.fillStyle = m;
    c.fillRect(0, 0, 64, 64);
  });
  instance(
    new T.PlaneGeometry(),
    new T.MeshBasicMaterial({
      map: vignette,
      transparent: true,
      depthWrite: false,
      side: T.DoubleSide,
    }),
    shadowPts,
  );
  for (const [array, mat] of [
    [highlights, sun],
    [tops, leaf],
    [farPlants, far],
  ])
    instance(new T.PlaneGeometry(), mat, array);
  // Cast short shadows from the trackside trees using the local bank.
  const sm = new T.MeshBasicMaterial({
    map: vignette,
    transparent: true,
    opacity: night ? 0.12 : 0.34,
    depthWrite: false,
  });
  const sunSpots = [];
  for (let d = 8; d < L; d += 31) {
    if ((region === 0 && d < 396) || region === 2 || region === 3) continue;
    for (let j = 0; j < 5; j++) {
      const s = t.sample(d + j);
      obj.position.copy(place(d + j, w - 1 - j * 0.62, 0.018));
      obj.quaternion.copy(s.q);
      obj.rotateX(-PI / 2);
      obj.rotateZ(0.57);
      obj.scale.set(4.2, 2.75, 1);
      obj.updateMatrix();
      sunSpots.push(obj.matrix.clone());
    }
  }
  instance(new T.PlaneGeometry(), sm, sunSpots);
  // Project lamp pools onto the local bank and face the flare towards
  // approaching riders. All lamps use two shared batches on the circuit.
  if ((night || region === 3) && !low) {
    const lightTex = canvas(128, 128, (c) => {
      const glow = c.createRadialGradient(64, 64, 0, 64, 64, 64);
      for (const [f, k] of [
        [0, 1],
        [0.07, 0.69],
        [0.22, 0.28],
        [0.58, 0.07],
        [1, 0],
      ])
        glow.addColorStop(f, "rgba(255,215,162," + k + ")");
      c.fillStyle = glow;
      c.fillRect(0, 0, 128, 128);
    });
    const glow = new T.MeshBasicMaterial({
      map: lightTex,
      transparent: true,
      blending: T.AdditiveBlending,
      side: T.DoubleSide,
      depthWrite: false,
      opacity: 0.68,
    });
    const lightSpill = glow.clone();
    lightSpill.opacity = 0.21;
    const flares = [],
      pools = [];
    for (let d = 0; d < L; d += 32)
      for (const side of [-1, 1]) {
        if (endurance && side > 0 && Math.abs(t.service - d) < 44) continue;
        obj.position.copy(place(d - 0.18, w * side, 6.09));
        obj.quaternion.copy(t.sample(d).q);
        obj.scale.set(3.6, 3.1, 1);
        obj.updateMatrix();
        flares.push(obj.matrix.clone());
        obj.position.copy(place(d, (w - 1.6) * side, 0.034));
        obj.rotateX(-PI / 2);
        obj.scale.set(8.1, 12.7, 1);
        obj.updateMatrix();
        pools.push(obj.matrix.clone());
      }
    instance(new T.PlaneGeometry(), glow, flares);
    instance(new T.PlaneGeometry(), lightSpill, pools);
  }
  // Drain grates, raised kerb joints and braking markers.
  const drain = metal(0x252d30, 0.61, 0.48);
  for (let d = 7; d < L; d += 43)
    for (let side of [-1, 1]) {
      block(d, side * (w - 0.56), 0.008, 0.33, 0.012, 1.22, drain);
      for (let j = -4; j <= 4; j++)
        block(
          d + j * 0.124,
          side * (w - 0.56),
          0.018,
          0.336,
          0.012,
          0.028,
          iron,
        );
    }
  const boards = [
    textMat("100", "#f2ead9", "#0b1a28"),
    textMat("50", "#f2ead9", "#0b1a28"),
  ];
  for (let z of t.zones)
    for (let n = 0; n < 2; n++) {
      let d = z.apex - 100 + n * 50,
        x = (t.sample(z.apex).k < 0 ? 1 : -1) * (w + 0.51);
      block(d, x, 1.3, 0.083, 2.6, 0.083, iron);
      sign(d, x, 2.15, 1.64, 0.78, boards[n]);
    }
  // A breeze displaces only the free end of the fabric.
  const fabric = textMat("MOTACORN", "#0a777b");
  flutter(fabric, wind);
  for (let d of [33, 61, 91, Math.round(L * 0.53), Math.round(L * 0.53) + 39]) {
    let x = w + 1.72;
    block(d, x, 2.4, 0.078, 5.2, 0.078, iron);
    const cloth = mesh(
      scene,
      new T.PlaneGeometry(3.3, 1, 10, 1),
      fabric,
      ...place(d, x + 1.65, 4.44).toArray(),
    );
    cloth.quaternion.copy(t.sample(d).q);
    cloth.geometry.computeBoundingSphere();
    cloth.geometry.boundingSphere.radius += 0.32;
  }
  const fogTexture = canvas(256, 64, (c) => {
    c.scale(4, 1);
    const g = c.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, "#f3fcffab");
    g.addColorStop(1, "#f3fcff00");
    c.fillStyle = g;
    c.fillRect(0, 0, 64, 64);
  });
  if (region === 1 || region === 3) {
    const centres = Array.from({ length: 12 }, (_, k) =>
      place(k * 147, (-1) ** k * (w + 32), region === 1 ? 12 : 1),
    );
    scene.add(hazeBank(fogTexture, centres, region === 1 ? 0.51 : 0.23, wind));
  } else fogTexture.dispose();
  if (id === 4)
    for (let d of [104, 183, 262]) {
      const gate = group(scene, ...place(d, -w - 4.7, 0).toArray());
      box(gate, navy, 0, -0.2, -2, 1, 3, 4);
      for (let n = 0; n < 6; n++)
        box(gate, amber, 0.53, 0.95, -n * 0.71, 0.09, 0.29, 0.15);
      batch(gate);
      anim.push((time) => {
        gate.quaternion.copy(t.sample(d).q);
        gate.rotateY(0.5 + 0.44 * Math.sin(time * 0.32 + d));
      });
    }
  if (id === 7 || id === 11) {
    const lamps = solid(0xf69943);
    for (let d = 4; d < L; d += 13)
      block(d, -w - 0.94, 1, 0.26, 0.36, 0.24, lamps);
    anim.push((time) =>
      lamps.color.setHSL(0.078, 0.96, 0.59 + 0.11 * Math.sin(time * 2.14)),
    );
  }
  if (id === 8) {
    const chalk = metal(0xddd6c2, 0.04, 0.91);
    chalk.map = wall.map;
    chalk.emissive.setHex(0x382e22);
    for (let d = 6; d < 371; d += 8)
      for (let j = 0; j < 3; j++) {
        const rock = mesh(
          scenery,
          new T.DodecahedronGeometry(1, quality === "High" ? 1 : 0),
          chalk,
          ...place(d, w + 7 + j, 1 + j * 3).toArray(),
        );
        const surface = rock.geometry;
        const pt = surface.attributes.position,
          uv = surface.attributes.uv;
        // Each outcrop has its own weathered edge and continuous strata.
        for (let k = 0; k < pt.count; k++) {
          const x = pt.getX(k),
            y = pt.getY(k),
            z = pt.getZ(k);
          const erosion =
            0.063 * Math.sin(11 * y + z * 4 + d) +
            0.047 * Math.cos(x * 12 + z * 8 + j);
          pt.setXYZ(
            k,
            x * (1 + erosion),
            y + erosion * 0.52,
            z * (1 + erosion),
          );
          uv.setXY(k, (x + 0.77 * z) * 1.12, y * 0.89 + j * 0.16 + x * 0.034);
        }
        surface.computeVertexNormals();
        rock.scale.set(4.82 + rand(d + j) * 0.58, 3.13 + rand(d + j), 7.4);
        rock.rotation.y = d * 0.17;
      }
    const tunnel = textMat("PEARLCUT   /   150 m", "#f7f1d5", "#152f37");
    sign(125, w - 0.8, 3, 4.8, 1.02, tunnel);
    for (let d = 275; d <= 362; d += 4) {
      block(d, 0, 6.5, 2 * w + 5, 2.7, 4.4, chalk);
      for (let side of [-1, 1]) {
        block(d, side * (w + 1.65), 2.75, 1.24, 5.5, 4.36, wall);
        block(d, side * (w - 0.12), 4.97, 0.244, 0.18, 4.3, warm);
        if (d % 12 === 11)
          block(d, side * (w + 0.91), 1.98, 0.11, 3.21, 0.34, amber);
      }
    }
  }
  if (id === 9 && !low) {
    const russet = trees[1].clone(),
      gold = trees[0].clone();
    russet.color.setHex(0xfe7a31);
    gold.color.setHex(0xfbc35c);
    for (let j = 0; j < 60; j++) {
      const d = 9 + j * 5.6,
        s = j % 2 ? 1 : -1;
      const h = 4 + rand(j + 95) * 5;
      const tree = sign(
        d,
        s * (w + 8 + rand(j) * 4),
        h * 0.47,
        h * 0.97,
        h,
        j % 3 ? russet : gold,
      );
      tree.rotateY((rand(j + 82) - 0.5) * 0.8);
    }
  }
  if (id === 9) {
    const clay = metal(0xa34b29, 0.05, 0.78),
      brick = metal(0xd68c64, 0, 0.75);
    brick.map = wall.map;
    for (let d of [63, 119, 171, 213, 245, 695, 747]) {
      const x = -(w + 10.7);
      block(d, x, 3.1, 10, 7.2, 12, brick);
      for (let side of [-1, 1]) {
        const roof = block(d, x + side * 2.88, 7.63, 6.7, 0.32, 13, iron);
        roof.rotateZ(-side * 0.35);
      }
      for (let n = -1; n <= 1; n++) {
        block(d + n * 3.2, x + 5.08, 3.16, 0.17, 2.31, 1.87, navy);
        block(d + n * 3.2, x + 5.22, 3.16, 0.1, 2.43, 0.12, pearl);
        block(d - 6.08, x + n * 2.74, 3.6, 1.81, 2.45, 0.19, navy);
        block(d - 6.2, x + n * 2.74, 3.6, 0.11, 2.45, 0.13, pearl);
        block(d - 6.2, x + n * 2.74, 3.6, 1.81, 0.11, 0.13, pearl);
      }
      const p = place(d, x - 2, 0);
      rod(
        scenery,
        clay,
        p.toArray(),
        p
          .clone()
          .add(V(0, 15, 0))
          .toArray(),
        1.56,
        0.74,
      );
      for (let k of [8, 11, 14]) block(d, x - 2, k, 2.2, 0.32, 2.2, pearl);
    }
    sign(
      677,
      -w + 0.13,
      2.71,
      3.88,
      1.03,
      textMat("CREST", "#edab43", "#0b1b27"),
    );
    for (let j = 0; j < 480; j++) {
      const o = block(
        rand(j) * L,
        (j % 2 ? 1 : -1) * (w - 0.84 * rand(j + 1)),
        0.021,
        0.082,
        0.007,
        0.18,
        j % 3 ? clay : amber,
      );
      o.rotateY(j);
    }
  }
  if (id === 10) {
    const glass = metal(0x123865, 0.69, 0.23),
      aluminium = metal(0xaeb4b9, 0.8, 0.27);
    for (let d = 8; d <= 536; d += 11)
      for (let s of [-1, 1])
        for (let row = 0; row < 2; row++) {
          const x = s * (w + 5 + row * 8);
          block(d, x, 1.3, 0.24, 3, 0.24, iron);
          const panel = block(d, x, 2.51, 6.8, 0.18, 9.97, glass);
          panel.rotateZ(0.34);
          for (let i = -3; i <= 3; i++)
            block(
              d,
              x + i * 0.91,
              2.63 + i * 0.321,
              0.03,
              0.023,
              10,
              aluminium,
            );
          for (let j = -4; j <= 4; j += 2)
            block(d + j, x, 2.63, 6.87, 0.02, 0.043, aluminium).rotateZ(0.34);
        }
    sign(547, w - 0.4, 3.05, 4, 1, textMat("BRAKE", "#ffbb38", "#102138"));
    block(t.service, w + 16, 5, 12, 10, 26, navy);
    block(t.service, w + 16, 8, 13, 0.74, 27, warm);
  }
  if (id === 11) {
    for (let d = 26; d < 226; d += 6) {
      block(d, w + 11, 4.6, 9, 10, 6.42, navy);
      block(d, w + 6.41, 5, 0.22, 8.33, 0.26, pearl);
      block(d, w + 6.26, 7.42, 0.21, 0.16, 6.31, warm);
      block(d, w + 10, 9.5, 15.5, 0.74, 6.7, pearl);
      block(d, w + 2.23, 9.11, 0.29, 0.11, 6.78, cyan);
    }
    // A continuous set of glass bays behind the terminal pillars.
    const glass = canvas(512, 512, (c) => {
      const grad = c.createLinearGradient(0, 0, 0, 512);
      grad.addColorStop(0, "#15324a");
      grad.addColorStop(0.42, "#305977");
      grad.addColorStop(0.48, "#102132");
      grad.addColorStop(1, "#0b1726");
      c.fillStyle = grad;
      c.fillRect(0, 0, 512, 512);
      for (let j = 0; j < 3; j++)
        for (let i = 0; i < 6; i++) {
          const u = i * 85,
            v = j * 170;
          if (rand(i + j * 4) > 0.43) {
            c.fillStyle = rand(i * j + 52) > 0.55 ? "#e895465c" : "#b8ddf449";
            c.fillRect(u, v + 10, 85, 152);
            c.fillStyle = "#ffdc9c";
            c.fillRect(u + 4, v + 21, 77, 4);
            c.fillStyle = "#071925c9";
            for (let n = 0; n < 3; n++)
              c.fillRect(u + n * 29, v + 145 - rand(n + i) * 32, 22, 48);
          }
          c.fillStyle = "#101621";
          c.fillRect(u, v, 5, 172);
          c.fillRect(u, v, 86, 9);
          c.fillStyle = "#7890a5";
          c.fillRect(u + 5, v + 10, 1, 150);
        }
    });
    const panes = new T.MeshBasicMaterial({ map: glass, side: T.DoubleSide });
    for (let d = 26; d < 226; d += 6) {
      const window = sign(d, w + 6.45, 4.77, 6.36, 7.79, panes);
      window.rotateY(-PI / 2);
      if (!low) {
        block(d, w + 6.16, 3.65, 0.66, 0.22, 6.31, iron);
        block(d, w + 6.03, 3.54, 0.12, 0.07, 5.76, warm);
        block(d, w + 5.98, 8.26, 0.14, 0.17, 6.25, cyan);
      }
    }
    // Keep the entire sign in front of the glass bays and anchor it to the terminal.
    block(82, w + 0.6, 6, 12.4, 0.32, 0.38, iron);
    sign(
      82,
      w - 0.75,
      6,
      9.7,
      1.89,
      textMat("STORMGLASS   /   FERRY"),
    ).translateZ(0.21);
    for (let d = 0; d < L; d += 24) {
      block(d, -w - 3.44, 1, 0.37, 2.21, 0.51, iron);
      span([d, -w - 3.41, 1.9], [d + 12, -w - 3.41, 0.79], 0.054, amber);
      span([d + 12, -w - 3.41, 0.79], [d + 24, -w - 3.41, 1.9], 0.054, amber);
    }
    for (let d = 1860; d < 2020; d += 3)
      block(d, -w - 1, 1.16, 0.25, 1.04, 3.03, d % 2 ? pearl : navy);
  }
  if (id === 9)
    sign(
      1120,
      -w - 0.35,
      2.2,
      3.1,
      0.85,
      textMat("RIDGE", "#d78637", "#101c20"),
    );

  if (t.service && endurance) {
    const m = t.service,
      x = w + 3.7,
      base = metal(0x4c565e, 0.09, 0.82);
    for (let j = -43; j <= 43; j++) {
      const d = m + j;
      block(d, w + 3.2, -0.083, 6.3, 0.173, 1.55, base);
      block(
        d,
        w + 6.26,
        0.42,
        0.22,
        0.86,
        1.52,
        Math.abs(j) % 6 < 3 ? pearl : navy,
      );
      if (Math.abs(j) < 12) block(d, w + 1.12, 0.37, 0.26, 0.74, 1.31, navy);
      if (j % 3 === 0) block(d, w + 1.17, 0.023, 0.14, 0.022, 1.58, pearl);
      if (Math.abs(j) <= 3)
        for (const s of [-1, 1])
          block(d, x + s * 1.28, 0.033, 0.123, 0.04, 1.31, led);
    }
    for (const j of [-3, 3]) block(m + j, x, 0.036, 2.7, 0.043, 0.14, led);

    const tire = metal(0x202228, 0.02, 0.84),
      cabinet = metal(0x0d5861, 0.22, 0.41);
    for (const j of [-8, 0, 7]) {
      const n = m + j,
        tx = x + 1.99;
      block(n, tx, 0.63, 0.73, 1.12, 1.54, cabinet);
      block(n, tx, 1.21, 0.79, 0.06, 1.59, iron);
      for (let k = 0; k < 6; k++)
        block(n, tx - 0.37, 0.34 + k * 0.15, 0.03, 0.019, 1.27, pearl);
      for (const off of [-0.55, 0.55])
        block(n + off, tx, 0.12, 0.72, 0.2, 0.16, tire);
      for (let k = 0; k < 3; k++) {
        const wheel = mesh(
          scenery,
          new T.TorusGeometry(0.235, 0.08, 9, 24),
          tire,
          ...place(n + 1.58, tx, 0.12 + k * 0.183).toArray(),
        );
        wheel.quaternion.copy(t.sample(n + 1.58).q);
        wheel.rotateX(PI / 2);
      }
    }
    for (let n = -11; n <= 11; n++) {
      block(m + n, w + 1.12, 0.735, 0.31, 0.09, 1.22, n % 2 ? pearl : amber);
      if (n % 2 === 0) block(m + n, w + 1.32, 0.48, 0.04, 0.14, 0.64, cyan);
    }
    for (let j = -9; j <= 9; j += 6) {
      block(m + j, w + 6.05, 1.97, 0.19, 3.94, 0.19, iron);
      block(m + j, x, 4.03, 5.1, 0.23, 6.15, navy);
      block(m + j, x, 3.87, 4.2, 0.08, 0.18, cyan);
      block(m + j, x + 1.89, 3.48, 0.3, 0.8, 0.41, iron);
    }
    sign(
      m - 12,
      x,
      3.91,
      5.3,
      0.88,
      textMat("MOTACORN   /   PIT", "#084552", "#72ffdf"),
    );
    sign(
      m - 47,
      w + 0.18,
      2.09,
      3.25,
      0.89,
      textMat("PIT  →  60", "#ffcc52", "#092027"),
    );
    sign(m + 6, x, 2.91, 3.72, 0.8, textMat("STOP   BOX", "#c4391e"));
    sign(m + 19, w + 5.64, 2, 2.14, 0.72, textMat("MERGE"));
  } else if (t.service) {
    for (let n = -32; n <= 32; n += 2) {
      block(t.service + n, w + 3.71, 0.04, 5.1, 0.16, 2.22, iron);
      block(t.service + n, w + 6.23, 0.44, 0.17, 0.9, 2.21, pearl);
      if (n % 6 === 0)
        block(t.service + n, w + 1.5, 0.83, 0.25, 0.42, 0.37, amber);
    }
    sign(
      t.service - 24,
      w + 3.9,
      2.45,
      4.24,
      0.9,
      textMat("SERVICE   /   CLOSED"),
    );
  }
  return {
    plants,
    update(seconds, calm, distance = 0) {
      const cell = Math.floor(distance / 18);
      if (cell !== lastCell) {
        lastCell = cell;
        const p = t.sample(distance).p,
          range =
            quality === "High"
              ? 360
              : quality === "Performance"
                ? 96
                : quality === "Low"
                  ? 128
                  : 172;
        for (const refresh of forests) refresh(p, range);
      }
      const time = calm ? 0 : seconds;
      wind.value = time;
      for (const f of anim) f(time);
    },
  };
}
