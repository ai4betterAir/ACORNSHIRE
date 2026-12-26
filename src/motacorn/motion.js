import * as T from "three";

// Sample the same physics interval for steering, suspension and camera.
// Reuse these two small records instead of cloning each full rider state.
const fields = [
  "fork",
  "shock",
  "frontHeight",
  "rearHeight",
  "lift",
  "steering",
  "lat",
  "slip",
  "posture",
  "compression",
  "v",
  "roll",
];
export function savePose(rider) {
  const previous = (rider.previousPose ??= {});
  for (const key of fields) previous[key] = rider[key] ?? 0;
}
export function blendPose(out, rider, alpha) {
  const p = rider.previousPose;
  for (const key of fields) {
    const current = rider[key] ?? 0;
    out[key] =
      p && alpha < 1 ? T.MathUtils.lerp(p[key], current, alpha) : current;
  }
  out.lean = T.MathUtils.lerp(rider.prevLean, rider.lean, alpha);
  out.impact = rider.impact;
  out.brake = rider.brake;
  return out;
}

// A fixed-size scratch frame belongs to each racer, and is never returned
// to physics or stored in a replay.
export function roadFrame() {
  return {
    p: new T.Vector3(),
    q: new T.Quaternion(),
    x: new T.Vector3(),
    y: new T.Vector3(),
    f: new T.Vector3(),
  };
}
export function readFrame(out, track, d) {
  const a = track.sample(d),
    b = track.sample(d + 1),
    t = d - Math.floor(d);
  out.p.copy(a.p).lerp(b.p, t);
  out.q.copy(a.q).slerp(b.q, t);
  out.x.set(1, 0, 0).applyQuaternion(out.q);
  out.y.set(0, 1, 0).applyQuaternion(out.q);
  out.f.set(0, 0, -1).applyQuaternion(out.q);
  return out;
}

// Water spray uses immutable random seeds. Each draw only needs the
// travel phase and speed. Buffer uploads stop after the first render.
export function sprayMotion(material, geometry, seeds) {
  const attr = new T.Float32BufferAttribute(seeds.flat(), 3);
  geometry.setAttribute("trajectory", attr);
  const shift = { value: 0 },
    reach = { value: 0 };
  material.onBeforeCompile = (shader) => {
    shader.uniforms.sprayTime = shift;
    shader.uniforms.sprayReach = reach;
    shader.vertexShader =
      "attribute vec3 trajectory;uniform float sprayTime,sprayReach;\n" +
      shader.vertexShader.replace(
        "#include <begin_vertex>",
        `
     float f=fract(trajectory.x+sprayTime);
     vec3 transformed=vec3(trajectory.y*(.16+f*.76),.034+sin(f*3.14159265)*trajectory.z,.78+f*sprayReach);
    `,
      );
  };
  return (clock, speed) => {
    shift.value = (clock * 0.054) % 1;
    reach.value = Math.min(2.7, speed * 0.058);
  };
}

// Each drop wraps separately beyond the top or bottom of the frustum.
// Both endpoints of a streak share an anchor, avoiding long vertical lines.
export function rainMotion(rain) {
  const g = rain.geometry,
    pos = g.attributes.position,
    anchors = [];
  for (let j = 0; j < pos.count; j += 2) {
    const period = Math.max(12, -pos.getZ(j) * 1.76 + 0.55);
    anchors.push(pos.getY(j), period, pos.getY(j), period);
  }
  g.setAttribute("rainAnchor", new T.Float32BufferAttribute(anchors, 2));
  const amount = { value: 0 };
  rain.material.onBeforeCompile = (shader) => {
    shader.uniforms.rainShift = amount;

    shader.vertexShader =
      "attribute vec2 rainAnchor;uniform float rainShift;\n" +
      shader.vertexShader.replace(
        "#include <begin_vertex>",
        `
   #include <begin_vertex>
   float period=rainAnchor.y;
   float phase=rainAnchor.x/12.+.5;
   float y=mod(phase*period-rainShift,period)-.5*period;
   transformed.y=y+(position.y-rainAnchor.x);
  `,
      );
  };
  rain.frustumCulled = false;
  return (clock, calm) => {
    amount.value = calm ? 0 : clock * 0.21;
  };
}
