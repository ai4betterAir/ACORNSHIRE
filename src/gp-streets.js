import * as T from "three";
import { box, rod } from "./gp-parts.js";

// Bolt details to each facade before the buildings are merged by finish.
// All positions below are local to the facade, facing the racing surface.
export function frontageDetails(
  group,
  style,
  w,
  h,
  depth,
  level,
  mat,
  lamp,
  led,
  route,
) {
  const dark = mat(0x1b2631),
    cream = mat(0xf0dfbf),
    wood = mat(0x75412b);
  const face = depth * 0.5;
  const balcony = (x, y, z, b, l, t, m) =>
    box(group, m, x, y, face + z, b, l, t);
  for (const s of [-1, 1]) {
    const x = s * (w / 2 - 0.16);
    balcony(x, h * 0.49, 0.17, 0.12, h, 0.17, dark);
    for (const y of [level * 0.44, level + 0.48, h - 0.63])
      balcony(x, y, 0.16, 0.24, 0.07, 0.26, cream);
    balcony(
      s * w * 0.47,
      level * 0.45,
      0.55,
      0.34,
      0.64,
      0.49,
      style < 2 ? cream : dark,
    );
    balcony(s * w * 0.47, level * 0.45, 0.813, 0.25, 0.49, 0.066, lamp);
  }
  if (style < 2) {
    // Glazed French doors, coloured shutters and planter boxes.
    const shutter = style
      ? wood
      : mat(route?.scene === "span" ? 0x1f8899 : 0x3f7164);
    for (const i of [-1, 0, 1]) {
      const x = i * w * 0.311;
      const y = level + 0.5 * (h * 0.86 - level),
        height = h * 0.86 - level;
      balcony(
        x,
        y,
        0.067,
        w * 0.157,
        height,
        0.11,
        mat(style ? 0x354250 : 0x355567),
      );
      for (const j of [-1, 0, 1])
        balcony(x + j * w * 0.079, y, 0.14, 0.086, height, 0.12, cream);
      balcony(x, y + 0.24, 0.14, w * 0.158, 0.084, 0.12, cream);
      for (const s of [-1, 1])
        balcony(
          x + s * w * 0.108,
          y,
          0.14,
          w * 0.046,
          height * 0.94,
          0.14,
          shutter,
        );
      balcony(x, level + 0.78, 1.36, w * 0.136, 0.26, 0.36, mat(0xa44632));
      balcony(x, level + 0.97, 1.36, w * 0.139, 0.19, 0.38, mat(0x44622d));
      for (const j of [-1, 0, 1])
        balcony(
          x + j * w * 0.039,
          level + 1.061,
          1.46,
          0.34,
          0.17,
          0.22,
          mat(style ? 0xffcb57 : 0xe33362),
        );
    }
    for (const sign of [-1, 1]) {
      const h0 = h + (style ? 0.246 : 0.111) * w;
      box(
        group,
        dark,
        0,
        h0,
        sign * depth * 0.24,
        0.31,
        0.23,
        depth * 0.6 + 0.99,
      );
    }
  } else {
    // Set-back plant rooms, rooftop vents and strip windows above pit bays.
    box(
      group,
      mat(0x65717a),
      -0.18 * w,
      h + 0.78,
      -0.4,
      w * 0.37,
      1.39,
      depth * 0.51,
    );
    for (let j = 0; j < 4; j++)
      box(
        group,
        dark,
        -w * 0.18,
        h + 0.39 + j * 0.237,
        depth * 0.255 - 0.35,
        w * 0.32,
        0.12,
        0.16,
      );
    for (const s of [-1, 1]) {
      const x = w * 0.274 * s;
      balcony(x, level + 0.78, 0.05, w * 0.362, 1.39, 0.18, dark);
      for (let j = -2; j <= 2; j++)
        balcony(
          x + j * w * 0.069,
          level + 0.78,
          0.184,
          w * 0.058,
          1.08,
          0.1,
          style === 3 && j !== s ? lamp : mat(0x525e69),
        );
    }
    if (style === 3) {
      const trim = route?.scene === "prism" ? led : lamp;
      for (const s of [-1, 1])
        balcony(s * w * 0.491, h * 0.67, 0.234, 0.13, h * 0.61, 0.14, trim);
      balcony(0, h - 0.46, 0.22, w, 0.09, 0.16, trim);
    } else {
      for (let j = -2; j <= 2; j++)
        balcony(
          j * w * 0.185,
          level - 0.43,
          0.74,
          w * 0.165,
          0.51,
          1.43,
          mat(j % 2 ? 0xb83d19 : 0xedca7b),
        );
    }
  }
}

// Number boards are spaced by arc length on the approach to distinct apexes.
export function brakingBoards(root, scene, lap, point, bend, mat) {
  const peaks = [];
  for (let d = 0; d < lap; d += 4) {
    const k = Math.abs(bend(d));
    if (k > 0.013 && k >= Math.abs(bend(d - 4)) && k > Math.abs(bend(d + 4)))
      peaks.push(d);
  }
  const marks = [];
  for (const d of peaks.sort((a, b) => Math.abs(bend(b)) - Math.abs(bend(a)))) {
    if (
      marks.every((q) => Math.min(Math.abs(d - q), lap - Math.abs(d - q)) > 172)
    )
      marks.push(d);
  }
  const ink = mat(0x1b2330),
    silver = mat(0x777f87);
  for (const advance of [50, 100]) {
    if (!marks.length) continue;
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 144;
    const c = canvas.getContext("2d");
    c.fillStyle = "#f5f3ec";
    c.fillRect(0, 0, 256, 144);
    c.fillStyle = advance === 50 ? "#ef5125" : "#207bd0";
    c.fillRect(0, 0, 256, 17);
    c.fillStyle = "#11203b";
    c.textAlign = "center";
    c.font = "900 119px Arial";
    c.fillText(String(advance), 128, 123);
    const texture = new T.CanvasTexture(canvas);
    texture.colorSpace = T.SRGBColorSpace;
    texture.anisotropy = 4;
    const board = new T.InstancedMesh(
      new T.PlaneGeometry(1.74, 0.98),
      new T.MeshBasicMaterial({ map: texture }),
      marks.length,
    );
    const node = new T.Object3D();
    for (const [j, apex] of marks.entries()) {
      const d = apex - advance,
        s = -Math.sign(bend(apex));
      const pos = point(d, s * 8.38, 2.57),
        back = point(d - 9)
          .sub(point(d))
          .normalize();
      node.position.copy(pos);
      node.rotation.y = Math.atan2(back.x, back.z) - s * 0.19;
      node.updateMatrix();
      board.setMatrixAt(j, node.matrix);
      const support = box(root, ink, ...pos.toArray(), 1.86, 1.11, 0.12);
      support.quaternion.copy(node.quaternion);
      support.translateZ(-0.084);
      rod(root, silver, point(d, s * 8.38, -0.12), pos, 0.069);
    }
    scene.add(board);
  }
}
