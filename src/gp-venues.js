// Geometry follows the sampled route, including its gradient. Keep the roadside
// clear of the driving envelope and group fixed scenery by finish for mobile.
import * as T from "three";
import { box, rod, part, V, surface } from "./gp-parts.js";

export function venue(root, scene, point, mat) {
  const chalk = mat(0xf5eee0),
    steel = mat(0x485061),
    ink = mat(0x15202d),
    copper = mat(0xba4d29),
    sea = mat(0x057c88);
  const emit = (color) =>
    new T.MeshBasicMaterial({ color, side: T.DoubleSide });
  const lamp = emit(0xfff6d4),
    ice = emit(0x5dedff),
    rose = emit(0xff5499);
  const beam = (m, a, b, r, t = r) => rod(root, m, a, b, r, 8, t);
  function block(d, x, y, w, h, l, m) {
    const t = point(d + 1)
      .sub(point(d - 1))
      .normalize();
    const obj = box(root, m, ...point(d, x, y).toArray(), w, h, l);
    obj.rotation.order = "YXZ";
    obj.rotation.y = Math.atan2(-t.x, -t.z);
    obj.rotation.x = Math.asin(t.y);
    return obj;
  }
  function ribbon(m, start, end, x, y, u, v) {
    const rows = [];
    for (let d = start; d <= end; d += 2)
      rows.push([point(d, x, y).toArray(), point(d, u, v).toArray()]);
    surface(root, m, rows);
  }
  if (scene === "span") {
    // Paired cable-stayed portals with two fans of stays and a viewing deck.
    for (const d of [84, 174, 970, 1060]) {
      for (const s of [-1, 1]) {
        const at = (x, h) => point(d, s * x, h);
        const top = at(8.75, 38);
        beam(chalk, at(9, -9), top, 1.33, 0.54);
        beam(sea, at(9.73, 1), at(9.12, 39), 0.54, 0.18);
        beam(copper, at(8.75, 37.6), at(8.75, 39.1), 0.6);
        for (const sign of [-1, 1])
          for (let k = 0; k < 9; k++) {
            const shoe = point(d + sign * (12 + 3.88 * k), s * 8.24, 0.64);
            beam(chalk, at(8.75, 23 + 1.72 * k), shoe, 0.076);
            beam(sea, shoe, shoe.clone().add(V(0, 1, 0)), 0.17);
          }
      }
      for (const h of [16, 31]) {
        block(d, 0, h, 18, 1.3, 1.56, chalk);
        block(d, 0, h, 17, 0.69, 1.63, sea);
      }
    }
    for (const start of [42, 926]) {
      for (const s of [-1, 1]) {
        ribbon(sea, start, start + 180, 8.1 * s, 0.1, 8.1 * s, 1);
        ribbon(chalk, start, start + 180, 8 * s, 0.94, 8.2 * s, 0.94);
      }
    }
    for (const [i, d] of [
      268, 326, 406, 491, 540, 634, 801, 895, 1142, 1240, 1390, 1520,
    ].entries()) {
      const p = point(d, 32 + (i % 3) * 9);
      p.y = -4.9;
      const at = (x, y, z) => p.clone().add(V(x, y, z));
      const h = 12 + (i % 4) * 2;
      beam(ink, p, at(0, h, 0), 0.09);
      surface(root, chalk, [
        [-5, -4, -1, 4, 7].map((x) => at(x, 0.03, 0).toArray()),
        [-5, -4, -1, 4, 7].map((x) =>
          at(x, 1.25, Math.sin(x) * 0.17).toArray(),
        ),
      ]);
      for (const sign of [-1, 1]) {
        const rows = [];
        for (let k = 0; k <= 9; k++) {
          const t = k / 9;
          rows.push([
            at(0.16 * sign, 1.9 + t * (h - 2.4), 0).toArray(),
            at(
              (0.16 + (1 - t) * 5.6) * sign,
              2.6 + t * (h - 3.1),
              1.4 * (1 - t),
            ).toArray(),
          ]);
        }
        surface(
          root,
          sign === 1 ? chalk : [sea, copper, mat(0xffba44)][i % 3],
          rows,
        );
      }
    }
  }
  if (scene === "cedar") {
    // Open avalanche galleries. A strip of daylight separates the roof beams.
    for (const [start, end] of [
      [112, 190],
      [608, 716],
      [1268, 1364],
    ]) {
      for (const s of [-1, 1]) {
        ribbon(steel, start, end, 8.9 * s, 7.65, 2 * s, 7.65);
        ribbon(chalk, start, end, 8.9 * s, 8.23, 8.9 * s, 7.65);
        ribbon(ink, start, end, 8.54 * s, 0.65, 8.54 * s, 1.14);
        ribbon(lamp, start, end, 6.44 * s, 7.56, 6.69 * s, 7.56);
      }
      for (let d = start; d <= end; d += 6) {
        block(d, 0, 7.24, 18, 0.8, 1.02, steel);
        block(d, 0, 6.84, 16, 0.14, 1.2, copper);
        for (const s of [-1, 1]) {
          block(d, 8.52 * s, 3.56, 0.87, 7.64, 1.04, chalk);
          block(d, 8.52 * s, 1.26, 1, 2.56, 1.13, steel);
          beam(steel, point(d, 8.52 * s, 4.33), point(d, 5.22 * s, 7.29), 0.31);
          block(d, s * 8.03, 1.52, 0.13, 0.43, 0.94, lamp);
        }
      }
    }
    // A suspended cable car line over the pass.
    for (const d of [62, 394, 865, 1452]) {
      const a = point(d, -48, 13),
        b = point(d, 43, 33);
      for (const p of [a, b]) {
        const lower = p.clone();
        lower.y = -7;
        beam(steel, lower, p, 1.4, 0.43);
        box(root, steel, ...p.toArray(), 4.5, 0.69, 4.5);
      }
      for (const side of [-1, 1]) {
        const at = (t) =>
          a
            .clone()
            .lerp(b, t)
            .add(V(0, -4 * Math.sin(Math.PI * t), side * 1.95));
        for (let k = 0; k < 12; k++)
          beam(ink, at(k / 12), at((k + 1) / 12), 0.058);
        for (const t of [0.23, 0.61]) {
          const p = at(t + 0.12 * side);
          beam(ink, p, p.clone().add(V(0, -2, 0)), 0.075);
          for (const [h, c, w, l] of [
            [-3, copper, 3, 2.67],
            [-2.68, ink, 3.05, 1.44],
            [-1.9, chalk, 3.17, 0.18],
          ])
            box(root, c, p.x, p.y + h, p.z, w, l, w * 0.76);
          for (const sign of [-1, 1])
            box(
              root,
              steel,
              p.x + sign * 0.69,
              p.y - 2.7,
              p.z,
              0.08,
              1.48,
              2.38,
            );
        }
      }
    }
  }
  if (scene === "sunstone") {
    const seat = mat(0x184e73),
      yellow = mat(0xffb323);
    for (const start of [32, 844, 1462]) {
      for (let i = 0; i < 6; i++) {
        const d = start + 16 * i;
        for (const s of [-1, 1]) {
          const p = point(d, s * 18);
          const foot = p.clone();
          foot.y = -7;
          beam(steel, foot, point(d, s * 18, 11), 0.52);
          beam(steel, point(d, s * 18, 7.6), point(d, s * 10, 10.6), 0.25);
          block(d, s * 14.4, 10.74, 11, 0.4, 16.1, chalk).rotateZ(-s * 0.063);
          block(d, s * 8.93, 11.03, 0.19, 0.69, 16.12, i % 2 ? copper : ink);
          // Terraced seating above glazed pit garages, with a striped fascia.
          block(d, s * 14, 0.52, 10, 2.02, 16, steel);
          block(d, s * 8.95, 1.24, 0.28, 0.86, 16, ink);
          block(d, s * 8.81, 1.68, 0.27, 0.094, 16, lamp);
          for (let k = -6; k <= 6; k += 3)
            block(d + k, s * 8.71, 0.99, 0.13, 1.27, 0.099, chalk);
          for (let k = -6; k <= 6; k += 4)
            block(
              d + k,
              s * 8.77,
              1.93,
              0.066,
              0.296,
              2.59,
              i % 2 ? chalk : yellow,
            ).rotateX(0.15);
          for (const side of [-1, 1])
            beam(
              chalk,
              point(d + side * 7.21, s * 8.61, 2.43),
              point(d + side * 7.21, s * 8.61, 4.01),
              0.061,
            );
          for (const h of [3.4, 3.96])
            beam(
              steel,
              point(d - 7.95, s * 8.61, h),
              point(d + 7.95, s * 8.61, h),
              0.041,
            );
          for (let k = 0; k < 5; k++)
            block(d + k * 3 - 6, s * 9.2, 10.66, 0.44, 0.12, 1.94, lamp);
          block(d, s * 8.9, 2.36, 0.25, 1.22, 15.95, i % 2 ? seat : yellow);
          for (let j = 0; j < 7; j++) {
            block(
              d,
              s * (10 + j * 1.31),
              3.16 + j * 0.66,
              1.37,
              0.64,
              15.94,
              (i + j) % 4 ? seat : yellow,
            );
            block(
              d,
              s * (9.38 + j * 1.31),
              3.37 + j * 0.66,
              0.14,
              0.15,
              16,
              chalk,
            );
          }
        }
      }
    }
    for (const d of [
      169, 281, 415, 537, 695, 1020, 1145, 1316, 1440, 1694, 1827,
    ]) {
      const p = point(d, 42, 46 + 8 * Math.sin(d));
      const base = p.clone();
      base.y = -7;
      beam(chalk, base, p, 1.71, 0.92);
      const a = d * 2.418;
      const hub = p.clone().add(V(0, 0, 2.61));
      beam(steel, p, hub, 1.62, 1.14);
      for (let j = 0; j < 3; j++) {
        const u = a + (2 * Math.PI * j) / 3;
        const blade = (r, w) =>
          hub
            .clone()
            .add(
              V(
                r * Math.cos(u) - w * Math.sin(u),
                r * Math.sin(u) + w * Math.cos(u),
                w * 0.45,
              ),
            )
            .toArray();
        const rows = [
          [0, 0.62],
          [5, 1.31],
          [17, 0.73],
          [24, 0.38],
          [27, 0.08],
        ].map(([r, w]) => [blade(r, -w), blade(r, w)]);
        surface(root, chalk, rows.slice(0, -1));
        surface(root, copper, rows.slice(-2));
      }
    }
  }
  if (scene === "prism") {
    for (const [start, end] of [
      [50, 164],
      [508, 618],
      [986, 1100],
      [1678, 1768],
    ]) {
      for (const s of [-1, 1]) {
        ribbon(ink, start, end, s * 9, 1, s * 9, 7.6);
        ribbon(steel, start, end, s * 9, 7.6, s * 5.3, 10.8);
        ribbon(
          s === 1 ? rose : ice,
          start,
          end,
          s * 8.57,
          1.14,
          s * 8.57,
          1.32,
        );
      }
      for (let d = start; d <= end; d += 6) {
        const colour = (d - start) % 24 === 0 ? rose : ice;
        for (const s of [-1, 1]) {
          const pts = [
            [8.6, 0.02],
            [8.6, 7.55],
            [5.1, 10.62],
            [0, 10.62],
          ].map(([x, h]) => point(d, s * x, h));
          for (let j = 1; j < pts.length; j++) {
            const a = pts[j - 1],
              b = pts[j];
            beam(ink, a, b, 0.36);
            beam(
              colour,
              a.clone().add(V(0, -0.15, 0.32)),
              b.clone().add(V(0, -0.15, 0.32)),
              0.157,
            );
            beam(
              colour,
              a.clone().add(V(0, -0.15, -0.32)),
              b.clone().add(V(0, -0.15, -0.32)),
              0.157,
            );
          }
        }
      }
    }
    // Observation wheel with twin rims, braced legs, spokes and glazed pods.
    for (const d of [250, 1218]) {
      const centre = point(d, -51, 28);
      const polar = (i, r, z = 0) =>
        centre
          .clone()
          .add(
            V(
              r * Math.cos((i * Math.PI) / 16),
              r * Math.sin((i * Math.PI) / 16),
              z,
            ),
          );
      for (const s of [-1, 1]) {
        for (const side of [-1, 1])
          beam(
            steel,
            centre.clone().add(V(12 * side, -39, s * 7)),
            centre,
            1.62,
            0.86,
          );
        for (let i = 0; i < 32; i++) {
          beam(
            s === 1 ? rose : ice,
            polar(i, 28, 2 * s),
            polar(i + 1, 28, 2 * s),
            0.28,
          );
          beam(chalk, centre, polar(i, 28, s * 2), 0.069);
          if (s === 1) {
            box(root, ink, ...polar(i, 28).toArray(), 2.82, 2.86, 3.54);
            box(
              root,
              i % 3 ? ice : rose,
              ...polar(i, 28).toArray(),
              2.92,
              1.24,
              3.6,
            );
          }
        }
      }
      part(root, new T.SphereGeometry(3, 16, 8), lamp, ...centre.toArray());
    }
    for (let d = 18; d < 2040; d += 24) {
      block(d, -8.6, 3.3, 0.19, 6.68, 0.19, steel);
      block(d, -8.6, 4.79, 0.29, 3.81, 0.28, d % 48 === 18 ? rose : ice);
    }
  }
}
const sites = {
  span: [
    [33, 229],
    [918, 1116],
  ],
  cedar: [
    [104, 196],
    [600, 722],
    [1260, 1370],
  ],
  sunstone: [
    [19, 128],
    [828, 944],
    [1448, 1556],
  ],
  prism: [
    [45, 171],
    [501, 625],
    [976, 1110],
    [1668, 1778],
  ],
};
export function reserved(route, d, margin = 0) {
  return sites[route?.scene]?.some(
    ([a, b]) => d >= a - margin && d <= b + margin,
  );
}
