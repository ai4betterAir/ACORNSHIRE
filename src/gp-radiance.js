import * as T from "three";

// Mirror two roadside elevations in car paint and glass. Each side uses
// half an atlas. Repeat over the timing line, never over the upper edge.
export function treeAtlas(id, assets, trees, length) {
  const c = document.createElement("canvas");
  c.width = 4096;
  c.height = 128;
  const g = c.getContext("2d");
  const image = assets[["plane", "fir", "juniper", "plane"][id]].image;
  for (const [d, x, h, r, type] of trees) {
    const bitmap = type === "palm" ? assets.palm.image : image;
    const base = x < 0 ? 64 : 128;
    const w = (2.25 * r * c.width) / length;
    const height = Math.min(62, 4.35 * h);
    for (const offset of [-1, 0, 1]) {
      const left = (d / length + offset) * c.width - 0.5 * w;
      if (left >= c.width || left + w <= 0) continue;
      g.drawImage(bitmap, left, base - height, w, height);
    }
  }
  const map = new T.CanvasTexture(c);
  map.wrapS = T.RepeatWrapping;
  map.colorSpace = T.SRGBColorSpace;
  return map;
}

// Interpolate light direction in the same part of the sky as the weather
// transition. Keep a positive elevation even under moonlight for shadows.
export function solarPhase({ time, front }, progress, id) {
  const phase = (t) =>
    t === "Sunset"
      ? 0.5
      : t === "Night" || (t === "Circuit" && id === 3)
        ? 1
        : 0;
  if (front)
    return T.MathUtils.lerp(
      phase(front.event.time),
      phase(front.event.finish),
      progress,
    );
  return time === "Day to night" ? progress : phase(time);
}
export function sunlight(light, solar, phase) {
  const dusk = Math.min(1, phase * 2);
  light.copy(solar).applyAxisAngle(new T.Vector3(0, 1, 0), 0.79 * phase);
  light.y *= 1 - 0.79 * dusk * dusk + 0.41 * Math.max(0, 2 * phase - 1);
  return light;
}

// Vehicle-space horizontal parallax, using the road tangent instead of
// steering angle. The reflection slides on the body even when drifting.
export const reflectionGLSL = `
 vec3 ray=vec3(dot(r,trackSide),r.y,dot(r,trackForward));
 float travel=(9.7-sign(ray.x)*trackPose.x)/max(abs(ray.x),.1);
 float rayHeight=chassis.y+travel*ray.y;
 float alongTrack=trackPose.y+travel*ray.z-chassis.z;
 vec2 beltUV=vec2(alongTrack*trackPose.z,(ray.x<0.?.5:0.)+clamp(rayHeight*.024,.004,.491));
 vec4 bank=texture2D(treesByTrack,beltUV);
 float rimFade=smoothstep(.13,.48,abs(ray.x))*(1.-smoothstep(17.,20.,rayHeight));
 float treeMix=bank.a*rimFade*smoothstep(-.15,.6,rayHeight);
 reflected=mix(reflected,skyGrade(bank.rgb)*.71,treeMix);
 float beamHeight=chassis.y+.765*travel*ray.y;
 float barrier=(1.-smoothstep(.13,.29,abs(beamHeight-.53)))*rimFade;
 reflected=mix(reflected,skyGrade(vec3(.35,.39,.42))*(.74+.23*cos(beamHeight*38.)),barrier);
 float shineDot=max(dot(r,solarDir),0.);
 reflected+=solarRGB*(pow(shineDot,310.)*3.8+.31*pow(shineDot,24.))*(1.-treeMix);
 reflected*=1.-.8*trackPose.w;
`;
