import * as T from "three";
import { V, box, part, batch, rod } from "./gp-parts.js";
const tunnels = { alps: [158, 292], mesa: [165, 313], redgum: [172, 342] };
export function tunnelLight(route, d) {
  const span = tunnels[route.scene];
  if (!span) return 0;
  const at = d % route.length;
  return Math.max(0, Math.min(1, (at - span[0]) / 16, (span[1] - at) / 16));
}
export function paddock(scene, point, frame, route) {
  const lane = new T.Group(),
    buildings = new T.Group();
  scene.add(lane, buildings);
  const mat = (color, unlit = false) =>
    unlit
      ? new T.MeshBasicMaterial({ color })
      : new T.MeshLambertMaterial({ color, side: T.DoubleSide });
  const blue = mat(0x13293d),
    water = mat(0x057e88),
    glass = mat(0x214960),
    metal = mat(0x647585),
    stone = mat(0x78838a),
    cream = mat(0xc4c4be),
    white = mat(0xf7f8df, true),
    safety = mat(0xffb829, true),
    mint = mat(0x46ffe4, true),
    red = mat(0xe93832, true);
  function block(root, m, d, x, y, w, h, l) {
    const o = box(root, m, ...point(d, x, y).toArray(), w, h, l);
    o.quaternion.copy(frame(d).q);
    return o;
  }
  function label(group, d, x, y, angle, text, w, h) {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 128;
    const g = c.getContext("2d");
    g.fillStyle = "#0a2031";
    g.fillRect(0, 0, 512, 128);
    g.fillStyle = "#ffca32";
    g.fillRect(0, 116, 512, 12);
    g.font = "900 italic 75px Arial";
    g.textAlign = "center";
    g.fillText(text, 256, 88, 488);
    const tex = new T.CanvasTexture(c);
    tex.colorSpace = T.SRGBColorSpace;
    const o = part(
      group,
      new T.PlaneGeometry(w, h),
      new T.MeshBasicMaterial({ map: tex, side: T.DoubleSide }),
      ...point(d, x, y).toArray(),
    );
    o.quaternion.copy(frame(d).q);
    o.rotateY(angle);
  }
  // Service traffic runs along a protected strip of the existing road deck.
  for (let d = -82; d < -17; d++) {
    block(lane, water, d + 0.5, 4.62, 0.015, 3.73, 0.021, 1.12);
    block(lane, white, d + 0.5, 2.42, 0.032, 0.104, 0.029, 1.15);
    block(
      lane,
      d % 6 < -2 ? blue : cream,
      d + 0.5,
      2.71,
      0.24,
      0.29,
      0.47,
      1.14,
    );
    block(lane, d % 4 ? metal : mint, d + 0.5, 2.71, 0.494, 0.31, 0.043, 1.15);
    if (d % 4 === 0) block(lane, white, d, 6.24, 0.049, 0.133, 0.021, 2.2);
  }
  for (let d = -106; d < -82; d += 4)
    block(lane, safety, d, 2.54, 0.043, 0.18, 0.05, 2);
  for (const d of [-93, -71, -58, -22]) {
    for (const side of [-1, 1]) {
      const arrow = block(
        lane,
        white,
        d,
        4.67 + side * 0.4,
        0.063,
        0.19,
        0.04,
        1.36,
      );
      arrow.rotateY(side * 0.72);
    }
  }
  for (let j = 0; j < 7; j++) {
    const d = -74 + j * 8;
    block(buildings, blue, d, 9.28, 0.33, 3.77, 2.78, 7.88);
    block(buildings, metal, d, 9.28, 3.3, 3.72, 3.4, 7.9);
    block(buildings, glass, d, 7.38, 4.47, 0.18, 1.26, 7.7);
    block(buildings, blue, d, 8.2, 5.26, 3.23, 0.22, 8.04);
    block(buildings, cream, d, 7.15, 3.72, 0.58, 0.34, 7.91);
    block(buildings, j % 2 ? water : blue, d, 7.28, 3.04, 0.26, 0.98, 7.78);
    for (let k = -3; k <= 3; k++) {
      block(buildings, cream, d + k, 7.24, 4.51, 0.09, 1.23, 0.074);
      block(buildings, metal, d + k, 7.34, 1.41, 0.14, 2.1, 0.915);
    }
    block(buildings, mint, d, 7.17, 2.42, 0.14, 0.06, 6.97);
    block(buildings, blue, d - 3.64, 7.16, 1.2, 0.32, 2.6, 0.48);
    block(buildings, safety, d - 3.64, 6.97, 0.66, 0.071, 0.94, 0.45);
  }
  batch(buildings);
  batch(lane);
  for (let j = 0; j < 7; j++)
    label(
      buildings,
      -74 + j * 8,
      7.125,
      3.02,
      -Math.PI / 2,
      "BOX  0" + (7 - j),
      3.46,
      0.79,
    );
  for (const [d, sign] of [
    [-82, "PIT   50"],
    [-17, "EXIT ↖"],
  ]) {
    block(lane, blue, d, 6.62, 2.26, 0.18, 4.58, 0.19);
    block(lane, blue, d, 4.72, 4.5, 4.1, 0.23, 0.35);
    label(lane, d, 4.65, 3.93, 0, sign, 3.48, 0.95);
  }
  // Riveted through-truss segments follow the centre line on curved crossings.
  const spans =
    route.scene === "redgum"
      ? route.gaps
      : route.scene === "dock"
        ? route.gaps.slice(1, 2)
        : [];
  for (const [a, b] of spans) {
    const bridge = new T.Group(),
      iron = route.scene === "redgum" ? mat(0xa74622) : water;
    scene.add(bridge);
    const count = Math.ceil((b - a) / 9),
      step = (b - a) / count;
    for (let i = 0; i <= count; i++) {
      const d = a + i * step;
      block(bridge, iron, d, 0, 7.23, 16.5, 0.52, 0.46);
      for (const sign of [-1, 1]) {
        const x = sign * 7.94;
        block(bridge, iron, d, x, 3.15, 0.47, 8.25, 0.51);
        block(bridge, metal, d, x, 0.28, 0.62, 1.63, 0.71);
        block(bridge, mint, d, x * 0.86, 6.92, 0.73, 0.11, 0.36);
        if (i === count) continue;
        const beam = (m, y, h, r) =>
          rod(bridge, m, point(d, x, y), point(d + step, x, h), r);
        beam(metal, 0.69, 0.69, 0.18);
        beam(iron, 7.19, 7.19, 0.31);
        beam(iron, i % 2 ? 0.5 : 7.2, i % 2 ? 7.2 : 0.5, 0.24);
        rod(bridge, metal, point(d, x, 7.21), point(d + step, -x, 7.21), 0.091);
      }
    }
    batch(bridge);
  }
  const span = tunnels[route.scene];
  if (span) {
    const vault = new T.Group();
    scene.add(vault);
    const [a, b] = span;
    for (let d = a; d < b; d += 2) {
      for (const s of [-1, 1]) {
        block(vault, stone, d, s * 7.99, 2.46, 0.89, 5.64, 2.68);
        block(vault, blue, d, s * 7.5, 1.47, 0.16, 0.69, 2.72);
        block(
          vault,
          d % 8 === 0 ? safety : cream,
          d,
          s * 7.39,
          1.59,
          0.09,
          0.13,
          2.76,
        );
        const arch = block(vault, stone, d, s * 6.75, 5.47, 2.94, 0.66, 2.72);
        arch.rotateZ(-s * 0.68);
        if (d % 8 === 0) {
          block(vault, white, d, s * 4.95, 6.04, 0.39, 0.18, 3.42);
          block(vault, metal, d, s * 7.44, 3.21, 0.14, 2.68, 0.28);
        }
      }
      block(vault, blue, d, 0, 6.42, 11.96, 0.64, 2.85);
    }
    for (const d of [a - 1, b - 1]) {
      block(vault, stone, d, 0, 7.35, 18.5, 1.98, 1);
      for (const s of [-1, 1])
        block(vault, cream, d, s * 8.36, 3.5, 1.4, 7, 1.05);
    }
    for (const s of [-1, 1])
      block(vault, mint, a - 1.63, s * 4.86, 6.92, 1.19, 0.24, 0.08);
    batch(vault);
    label(vault, a - 1.64, 0, 7.25, 0, route.name.toUpperCase(), 7.24, 1.33);
  }
  return (active) => {
    lane.visible = active;
  };
}
