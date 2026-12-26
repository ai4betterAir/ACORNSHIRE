import * as T from "three";
// Bounded, world-space ribbons. Sample both contact patches once per frame,
// even in split screen. Use road coordinates so skid marks follow hills.
export function rubber(scene, point) {
  const capacity = 960;
  const xyz = new T.BufferAttribute(
    new Float32Array(capacity * 18),
    3,
  ).setUsage(T.DynamicDrawUsage);
  const g = new T.BufferGeometry();
  g.setAttribute("position", xyz);
  const material = new T.MeshBasicMaterial({
    color: 0x13111a,
    transparent: true,
    opacity: 0.49,
    depthWrite: false,
    side: T.DoubleSide,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -2,
  });
  const marks = new T.Mesh(g, material);
  marks.frustumCulled = false;
  marks.renderOrder = 2;
  scene.add(marks);
  let cursor, used, prev;
  function reset() {
    cursor = used = 0;
    prev = [];
    g.setDrawRange(0, 0);
  }
  reset();
  function update(players, cars, weather) {
    const start = cursor;
    players.forEach((p, i) => {
      if (
        p.done ||
        p.v < 7 ||
        (!p.gear.sliding && !(p.brake && p.slip > 0.1) && p.slip < 0.42)
      ) {
        prev[i] = null;
        return;
      }
      const rear = cars[i].wheels.find((w) => w.position.z > 0).position;
      const turn = -p.gear.yaw - p.dx * 0.019;
      const x = p.x + Math.sin(turn) * rear.z,
        d = p.d - rear.z * Math.cos(turn);
      const strip = [-1, 1].map((side) => {
        const lateral = side * Math.abs(rear.x);
        const r = x + lateral * Math.cos(turn),
          at = d + lateral * Math.sin(turn);
        return [point(at, r - 0.119, 0.029), point(at, r + 0.119, 0.029)];
      });
      const last = prev[i];
      if (last && p.d - last.d < 21) {
        for (let k = 0; k < 2; k++) {
          const [a, b] = last.strip[k],
            [c, e] = strip[k];
          let j = cursor * 6;
          for (const v of [a, b, c, b, e, c]) xyz.setXYZ(j++, v.x, v.y, v.z);
          cursor = (cursor + 1) % capacity;
          used = Math.min(capacity, used + 1);
        }
      }
      prev[i] = { d: p.d, strip };
    });
    if (start !== cursor) {
      xyz.needsUpdate = true;
      g.setDrawRange(0, used * 6);
    }
    material.opacity = weather === "Rain" ? 0.21 : 0.48;
  }
  return { update, reset };
}
