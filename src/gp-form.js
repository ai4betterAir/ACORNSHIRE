import { loft, mirror, surface, path, box } from "./gp-parts.js";

// Each shell keeps its original hard points. The extra transverse sections
// roll the shoulders into the wheel tops without moving any lamp anchors.
export function shapeShell(rows, index, axles, radius) {
  const attack = [
    1, 0.58, 1.34, 0.89, 0.42, 1.26, 0.93, 0.61, 1.32, 1.04, 0.72, 1.17,
  ][index];
  for (const row of rows) {
    for (const sign of [-1, 1]) {
      const pt = (i) => row[16 + sign * i];
      const z = pt(0)[2];
      const nose = Math.max(
        0,
        Math.min(1, (-z - 0.99) * 4, (z - rows[0][16][2]) * 2.6),
      );
      const flank = Math.max(0, 1 - (z / 0.97) ** 2);
      const haunch = Math.exp(-(((z - axles[1]) / (radius * 1.34)) ** 2));
      const shoulder = Math.exp(-(((z - axles[0]) / (radius * 1.18)) ** 2));
      // Swage line, scooped waist and a kicked-up lower return.
      pt(10)[0] += sign * 0.009 * flank;
      pt(11)[0] -= sign * 0.008 * flank;
      pt(12)[0] -= sign * 0.023 * flank * attack;
      pt(13)[0] -= sign * 0.037 * flank * attack;
      pt(13)[1] += flank * (0.026 + 0.035 * z) * attack;
      pt(14)[0] += sign * 0.011 * flank;
      const arch = (0.029 * haunch + 0.023 * shoulder) * attack;
      for (const [i, w] of [
        [5, 0.41],
        [6, 1],
        [7, 0.82],
        [8, 0.27],
      ])
        pt(i)[1] += w * arch;
      pt(2)[1] -= 0.022 * attack * nose;
      pt(3)[1] += 0.009 * nose;
      pt(4)[1] += 0.016 * attack * nose;
    }
  }
  // Interpolate one half at a time. The centre tangent must be horizontal.
  return rows.map((row) => {
    const half = row.slice(16);
    const smooth = loft([row[15], ...half.slice(0, 15)], 2).slice(2);
    return mirror([...smooth, ...half.slice(15)]);
  });
}

export function panels(
  { body, index, lip, trim, disc, brass, black, enamel },
  rows,
  sections,
  axles,
  radius,
  base,
  zAt,
) {
  const front = sections[0][0],
    rear = sections.at(-1)[0];
  const mid = [2, 5, 8, 11].includes(index);
  // Sample triangles on the bonnet instead of placing flat rectangles over it.
  const deck = (x, z, dy) => {
    const section = (row) => {
      let i = 17;
      while (i < 22 && row[i][0] < Math.abs(x)) i++;
      const a = row[i - 1],
        b = row[i];
      return a[1] + ((b[1] - a[1]) * (Math.abs(x) - a[0])) / (b[0] - a[0]);
    };
    const k = Math.max(
      1,
      sections.findIndex((r) => r[0] >= z),
    );
    const u = (z - sections[k - 1][0]) / (sections[k][0] - sections[k - 1][0]);
    return [
      x,
      section(rows[k - 1]) * (1 - u) + section(rows[k]) * u + dy,
      zAt(x, z),
    ];
  };
  for (const s of [-1, 1]) {
    const centre = axles[0] - 0.063;
    const length = mid ? 0.403 : 0.322;
    const width = mid ? 0.178 : 0.127;
    const pos = (u, v, h) => {
      const sweep = 0.257 + 0.086 * u + (index % 3) * 0.019;
      return deck(
        s * (sweep + v * width * (0.79 + 0.21 * u)),
        centre + length * (u - 0.5),
        h,
      );
    };
    const duct = Array.from({ length: 14 }, (_, i) => {
      const u = i / 13,
        w = 0.5 * Math.min(1, 0.76 + Math.min(u, 1 - u) * 4);
      return [-w, 0, w].map((v) => pos(u, v, 0.009));
    });
    surface(body, black, duct);
    for (const edge of [0, 2])
      path(
        body,
        lip,
        duct.map((r) => r[edge]),
        0.008,
      );
    const slats = mid ? 6 : 4;
    for (let i = 0; i < slats; i++) {
      const u = (i + 0.65) / slats;
      const rib = [-0.44, 0, 0.44].map((v) => [
        pos(u - 0.043, v, 0.01),
        pos(u + 0.015, v, 0.024),
        pos(u + 0.03, v, 0.022),
        pos(u + 0.035, v, 0.01),
      ]);
      surface(body, trim, rib, true);
      path(
        body,
        disc,
        rib.map((a) => a[1]),
        0.0027,
        4,
      );
    }
    // A moulded rocker with a raised rear end leading into the wheel arch.
    const skirt = sections
      .filter(
        ([z]) => z > axles[0] + radius + 0.1 && z < axles[1] - radius - 0.1,
      )
      .map(([z, w]) => {
        const t = Math.max(0, (z - 0.37) * 1.87);
        const y = base - 0.042 + 0.012 * Math.cos(z * 3);
        const x = w + (mid ? 0.084 : 0.055) + 0.028 * t;
        return [
          [s * (w - 0.082), base + 0.035, z],
          [s * x, y + 0.05 + 0.13 * t * t, z],
          [s * (x + 0.008), y + 0.016, z],
          [s * (x - 0.018), y, z],
          [s * (w - 0.1), y, z],
        ];
      });
    surface(body, lip, skirt, true);
    path(
      body,
      mid ? disc : enamel,
      skirt.map((r) => r[1]),
      0.008,
      22,
    );
    // Splitter follows the actual bumper curvature including the truck nose.
    const blade = Array.from({ length: 22 }, (_, i) => {
      const u = i / 21,
        x = u * sections[0][1] * 1.035;
      const z = zAt(x, front) - 0.088 + 0.079 * u ** 6,
        y = base - 0.029 + 0.041 * u ** 6;
      return [
        [s * x, y + 0.03, z + 0.19],
        [s * x, y + 0.033, z + 0.025],
        [s * x, y + 0.022, z],
        [s * x, y, z + 0.005],
        [s * x, y - 0.006, z + 0.15],
      ];
    });
    surface(body, lip, blade, true);
    path(
      body,
      disc,
      blade.map((r) => r[2]),
      0.0036,
      22,
    );
    // Flush amber side markers set into the rear bumper returns.
    for (let i = 0; i < 4; i++) {
      const x = s * (0.79 + 0.024 * i);
      if (Math.abs(x) > sections.at(-1)[1] - 0.02) continue;
      const mark = box(
        body,
        brass,
        x,
        base + 0.11 + 0.005 * i,
        zAt(x, rear) + 0.021,
        0.02,
        0.018,
        0.008,
      );
      mark.rotation.y = 0.24 * x;
    }
  }
  // A small three-fin marque inlaid into the nose.
  for (let i = -1; i <= 1; i++) {
    const p = deck(i * 0.033, front + 0.131, 0.008);
    const q = deck(i * 0.033 + 0.016, front + 0.193, 0.008);
    path(body, i ? disc : brass, [p, q], 0.011, 3);
  }
}
