import * as T from "three";
import { V, part, box, rod } from "./gp-cars.js";
import { lap } from "./gp-model.js";
// All props follow the road, with clearance outside the guard rails.
export function landmarks(root, id, point, mat) {
  const dark = mat(0x253040),
    cream = mat(0xf1ede0),
    umber = mat(0x733e24);
  const light = (c) =>
    new T.MeshBasicMaterial({ color: c, side: T.DoubleSide });
  const cyan = light(0x61eaff),
    pink = light(0xff4faa),
    gold = light(0xffce6b);
  const pole = (p, c, h, r) => rod(root, c, p, p.clone().add(V(0, h, 0)), r, 8);
  if (id === 1) {
    for (let d = 60; d < lap; d += 140) {
      const s = d % 280 === 60 ? -1 : 1,
        p = point(d, s * 13, -0.6);
      for (let j = 0; j < 2; j++) {
        const x = p.x + 3 * j,
          z = p.z + 5 * j;
        box(root, umber, x, p.y + 1.6, z, 4.5, 3.6, 4.8);
        for (const side of [-1, 1]) {
          box(
            root,
            dark,
            x + side * 1.28,
            p.y + 4,
            z,
            3.36,
            0.32,
            5.43,
          ).rotation.z = -side * 0.5;
          box(
            root,
            cream,
            x + side * 1.28,
            p.y + 4.21,
            z,
            3.36,
            0.14,
            5.43,
          ).rotation.z = -side * 0.5;
          for (const k of [-1, 1]) {
            box(
              root,
              gold,
              x + k,
              p.y + 1.7,
              z + side * 2.42,
              0.95,
              1.27,
              0.06,
            );
            box(
              root,
              gold,
              x + side * 2.27,
              p.y + 1.7,
              z + k,
              0.05,
              1.27,
              0.95,
            );
          }
        }
      }
    }
    // A cable lift crosses high above the course.
    for (const d of [197, 578, 997]) {
      const a = point(d, -12, 15),
        b = point(d, 12, 11);
      rod(root, dark, a, b, 0.074);
      for (const p of [a, b]) pole(p.clone().add(V(0, -16, 0)), dark, 16, 0.23);
      for (const u of [0.24, 0.71]) {
        const p = a.clone().lerp(b, u);
        pole(p.clone().add(V(0, -2, 0)), dark, 2, 0.073);
        box(root, mat(0xc62a15), p.x, p.y - 2, p.z, 2.55, 2.24, 2.31);
        box(root, dark, p.x, p.y - 1.69, p.z, 2.58, 1.05, 2.36);
      }
    }
  }
  if (id === 2) {
    const sandstone = new T.MeshLambertMaterial({
      vertexColors: true,
      side: T.DoubleSide,
    });
    const layers = [0x77351e, 0x9a4226, 0xc25e31, 0xe38446, 0x984227, 0xd76b38];
    for (let d = 28; d < lap; d += 19) {
      const side = Math.sin(d * 0.107) < 0 ? 1 : -1;
      const p = point(d, side * (22 + 4 * Math.sin(d)), 0);
      // Eroded ledges with continuous ridgelines and weathered sandstone strata.
      const height = 11 + 10 * (1 + Math.cos(d * 0.046)),
        steps = 22,
        around = 16;
      const section = (k, j) => {
        const a = (2 * Math.PI * (k % around)) / around;
        const t = j / steps;
        const ridge =
          0.7 * Math.sin(d + 4 * a) +
          0.45 * Math.cos(9 * a + d) +
          0.33 * Math.sin(j * 12 + d);
        const width = 8.1 - 1.76 * t - 1.49 * Math.floor(t * 2.44) + ridge;
        const y =
          -5 +
          t * height +
          0.23 * Math.sin(a * 3 + d) +
          0.29 * Math.sin(a * 4 + j * 0.21);
        return V(
          p.x + width * Math.cos(a) + t * Math.sin(d) * 1.86,
          y,
          p.z + width * Math.sin(a),
        );
      };

      const pos = [],
        col = [];
      for (let j = 0; j < steps; j++)
        for (let k = 0; k < around; k++) {
          const a = section(k, j),
            b = section(k + 1, j),
            c = section(k, j + 1),
            f = section(k + 1, j + 1);
          const color = new T.Color(
            layers[(j + Math.floor(d / 60)) % layers.length],
          );
          color
            .lerp(new T.Color(0xb96642), 0.47)
            .multiplyScalar(0.84 + 0.14 * Math.sin(k * 7 + d));
          for (const v of [a, c, b, b, c, f]) {
            pos.push(v.x, v.y, v.z);
            col.push(color.r, color.g, color.b);
          }
        }
      const g = new T.BufferGeometry();
      g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
      g.setAttribute("color", new T.Float32BufferAttribute(col, 3));
      g.computeVertexNormals();
      part(root, g, sandstone);
      for (let i = 0; i < 5; i++) {
        const v = point(d + i * 3.7, side * 11, -0.46);
        const g = new T.DodecahedronGeometry(0.74 + 0.44 * Math.sin(d + i), 0);
        g.scale(1.55, 1, 1.55);
        g.rotateX(d);
        part(root, g, mat(layers[i]), ...v.toArray());
      }
      const c = point(d + 6, -side * 10.7, -0.52),
        sage = mat(0x486440);
      pole(c, sage, 3.8, 0.235);
      for (const k of [-1, 1]) {
        const end = c.clone().add(V(0.65 * k, k < 0 ? 1 : 1.58, 0));
        rod(root, sage, end, c.clone().setY(end.y), 0.16);
        pole(end, sage, 1.14, 0.17);
      }
    }
  }
  if (id === 3) {
    for (let d = 0; d < lap; d += 20) {
      const s = d % 40 === 0 ? 1 : -1,
        led = d % 60 === 0 ? pink : cyan;
      const a = point(d, s * 8.1),
        b = point(d, s * 8.1, 6.4),
        c = point(d, s * 5, 7.4);
      rod(root, dark, a, b, 0.111);
      rod(root, dark, b, c, 0.108);
      rod(root, cream, c, point(d, s * 4, 7.4), 0.132);
      rod(
        root,
        led,
        point(d, s * 7.24, 0.88),
        point(d + 10, s * 7.24, 0.88),
        0.072,
      );
      if (d % 200 === 40) {
        for (const t of [-1, 1]) {
          const l = point(d, t * 8),
            u = point(d, t * 8, 5),
            v = point(d, t * 5, 8.6);
          rod(root, dark, l, u, 0.31);
          rod(root, dark, u, v, 0.312);
          rod(root, led, point(d, t * 7.7), point(d, t * 7.7, 5), 0.113);
          rod(root, led, point(d, t * 7.7, 5), point(d, t * 4.84, 8.3), 0.113);
        }
        rod(root, dark, point(d, -5, 8.6), point(d, 5, 8.6), 0.31);
        rod(root, led, point(d, -4.88, 8.28), point(d, 4.88, 8.28), 0.11);
      }
      if (d % 100 === 0) {
        const v = point(d, -s * 32),
          h = 20 + 14 * Math.sin(d * 0.48);
        box(root, dark, v.x, (h - 5) / 2, v.z, 9, h + 5, 9);
        for (let j = 2; j < h; j += 2.8)
          box(root, j % 3 > 1 ? gold : cyan, v.x, j, v.z, 9.1, 0.27, 9.1);
        box(root, led, v.x, h, v.z, 9.3, 0.52, 9.3);
        for (const sign of [-1, 1])
          for (let f = 1; f < h - 1; f += 2.8)
            for (let k = -3; k <= 3; k += 1.5) {
              if (Math.cos(d + f + k) > -0.39)
                box(
                  root,
                  gold,
                  v.x + k,
                  f,
                  v.z + sign * 4.53,
                  0.78,
                  0.93,
                  0.05,
                );
              if (Math.sin(d + f + k) > 0.28)
                box(
                  root,
                  cyan,
                  v.x + sign * 4.53,
                  f,
                  v.z + k,
                  0.05,
                  0.87,
                  0.89,
                );
            }
      }
    }
  }
}
