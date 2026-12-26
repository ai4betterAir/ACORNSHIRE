import * as T from "three";
import { V, box, part, rod, surface } from "./gp-parts.js";
import { animated } from "./gp-machinery.js";

export function frontier(root, scene, point, mat, block, beam, ribbon, emit) {
  const white = mat(0xf7f2dc),
    blue = mat(0x19629b),
    iron = mat(0x303749);
  if (scene === "chalk") {
    // Compression arches with alternating dressed stone and blue enamel trims.
    for (const start of [72, 824, 1508]) {
      const runs = start === 72 ? 8 : 5;
      for (let k = 0; k <= runs; k++) {
        const d = start + k * 21;
        for (const sign of [-1, 1]) {
          block(d, sign * 9.3, -1, 1.65, 18, 2.2, white);
          for (const h of [1.2, 4.85, 5.36])
            block(d, sign * 9.3, h, 1.93, 0.24, 2.6, blue);
        }
        for (let j = 0; j < 18; j++) {
          const v = (a, r) =>
            point(
              d,
              9.26 * Math.cos((a * Math.PI) / 18),
              5.37 + r * Math.sin((a * Math.PI) / 18),
            );
          beam(white, v(j, 7.46), v(j + 1, 7.46), 0.81);
          beam(blue, v(j, 6.68), v(j + 1, 6.68), 0.123);
        }
        if (k < runs)
          for (const sign of [-1, 1]) {
            beam(
              white,
              point(d, sign * 9.3, 7.31),
              point(d + 21, sign * 9.3, 7.31),
              0.52,
            );
            beam(
              blue,
              point(d, sign * 9.3, 7.89),
              point(d + 21, sign * 9.3, 7.89),
              0.084,
            );
          }
      }
    }
    const boat = new T.Group();
    box(boat, white, 0, 0.32, 0, 3.25, 1.6, 11, 0.71);
    box(boat, blue, 0, 0.76, 0, 3.34, 0.25, 10.4, 0.1);
    rod(boat, iron, V(), V(0, 16, 0), 0.081);
    for (const side of [-1, 1]) {
      const verts = [];
      for (let i = 0; i <= 10; i++) {
        const t = i / 10;
        verts.push([
          [0, 2 + 13 * t, side * 0.36],
          [
            0.86 * Math.sin(Math.PI * t),
            2 + 12.94 * t,
            side * (0.36 + 5.32 * (1 - t)),
          ],
        ]);
      }
      surface(boat, side === 1 ? white : blue, verts);
    }
    const anchorage = [113, 162, 219, 251, 842, 903, 1516, 1577].map((d, i) => {
      const v = point(d, 23 + 10 * (i % 3));
      v.y = -4.67;
      return v;
    });
    animated(root, "Regatta", boat, anchorage.length, (g, t, i) => {
      g.position.copy(anchorage[i]);
      g.position.y += Math.sin(i + 1.5 * t) * 0.18;
      g.rotation.set(
        0.02 * Math.sin(t + i),
        i * 1.59 + t * 0.013,
        0.068 * Math.sin(1.6 * t + i),
      );
    });
  }
  if (scene === "ember") {
    const oak = mat(0x8c4222),
      timber = mat(0xbb6938),
      light = emit(0xffcc78);
    for (const start of [91, 678, 1368]) {
      for (let j = 0; j <= 12; j++) {
        const d = start + j * 9;
        block(d, 0, 7.04, 19, 0.39, 0.54, oak);
        for (const s of [-1, 1]) {
          block(d, 9 * s, 2, 0.66, 11, 0.64, oak);
          beam(timber, point(d, 9 * s, 4.03), point(d, 4.46 * s, 7.1), 0.23);
          beam(timber, point(d, 9 * s, 7.25), point(d, 0, 10.72), 0.37);
          if (j < 12) {
            beam(oak, point(d, s * 9, 1.1), point(d + 9, s * 9, 6.89), 0.214);
            beam(oak, point(d, s * 9, 6.89), point(d + 9, s * 9, 1.1), 0.21);
            block(d + 4.5, s * 9, 1.08, 0.4, 0.68, 9.15, timber);
          }
          if (j % 2 === 0) block(d, 4.85 * s, 6.68, 1.21, 0.153, 0.49, light);
        }
      }
      for (const s of [-1, 1])
        ribbon(iron, start, start + 108, 0, 10.76, s * 10, 7.1);
    }
  }
  if (scene === "redgum") {
    const dish = new T.Group(),
      sensor = mat(0xc14d27),
      bases = [];
    // Segmented paraboloids with a three-strut receiver.
    for (let j = 0; j < 24; j++) {
      const v = [];
      for (let i = 0; i <= 10; i++) {
        const r = 1.11 * i;
        const sample = (k) => [
          r * Math.cos((k * Math.PI) / 12),
          r * r * 0.029,
          r * Math.sin((k * Math.PI) / 12),
        ];
        v.push([sample(j), sample(j + 1)]);
      }
      surface(dish, white, v);
      const t = (j * Math.PI) / 12;
      const rim = V(11 * Math.cos(t), 3.54, 11 * Math.sin(t));
      rod(dish, iron, V(0, -1.17, 0), rim, 0.088);
      if (j % 8 === 0) rod(dish, iron, rim, V(0, 8.53, 0), 0.093);
    }
    box(dish, sensor, 0, 8.62, 0, 1.32, 1.72, 1.32);
    for (const [i, d] of [
      146, 224, 352, 894, 972, 1378, 1832, 1921,
    ].entries()) {
      const x = i % 2 ? 32 : 25;
      const v = point(d, x, 12.8);
      bases.push(v);
      beam(white, point(d, x, -10), v, 2.26, 1.14);
      block(d, x, 9.82, 5.3, 1.73, 5.3, sensor);
    }
    animated(root, "Dish", dish, bases.length, (g, t, i) => {
      g.position.copy(bases[i]);
      g.rotation.set(
        0.66 + Math.sin(i + t * 0.14) * 0.21,
        i * 1.61 + 0.35 * Math.sin(0.2 * t),
        0,
        "YXZ",
      );
    });
  }
  if (scene === "dock") {
    const gantry = mat(0xd06c24),
      amber = emit(0xffae32),
      cyan = emit(0x1ce6fd);
    const paint = [
      mat(0x326984),
      mat(0xa94439),
      mat(0x226d67),
      mat(0xe39a36),
      mat(0x9eaeb0),
    ];
    for (const start of [68, 875, 1736]) {
      for (let k = 0; k < 4; k++) {
        const d = start + 46 * k;
        for (const s of [-1, 1]) {
          const v = (x, h) => point(d, x * s, h);
          beam(gantry, v(10, -10), v(11, 22), 0.96);
          beam(gantry, v(11, 27), v(32, 16), 0.26);
          beam(gantry, v(11, 27), v(1, 16), 0.21);
          block(d, s * 10.6, 26.98, 1.53, 2.04, 1.95, amber);
          block(d, s * 10.6, 20.39, 1.46, 12.85, 1.61, gantry);
          for (let j = 0; j < 6; j++)
            beam(
              gantry,
              v(j * 5, 13.6 + (j % 2) * 2.4),
              v((j + 1) * 5, 16 - (j % 2) * 2.4),
              0.26,
            );
          block(d, s * 10.12, 6.57, 0.19, 11.76, 0.22, cyan);
        }
        for (const h of [13.5, 16.02]) block(d, 0, h, 66, 0.73, 1.98, gantry);
        block(d, 0, 13.03, 20, 0.18, 1.28, amber);
        for (let j = 0; j < 3; j++) {
          const l = d + j * 14;
          for (let m = 0; m < 2 + ((j + k) % 3); m++) {
            block(
              l,
              13,
              1.41 + m * 2.73,
              3.25,
              2.62,
              13.73,
              paint[(k + j * 2 + m) % 5],
            );
            for (let q = 0; q < 8; q++)
              block(
                l - 5.87 + q * 1.66,
                11.37,
                1.41 + m * 2.73,
                0.074,
                2.54,
                0.09,
                iron,
              );
          }
          block(l, 13, -2.45, 4, 5.08, 14.1, iron);
        }
      }
    }
  }
}
