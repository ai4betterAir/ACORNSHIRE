import * as T from "three";
import { wind } from "./gp-wind.js";

// One reusable mesh per plant family. Positions are relative to the root,
// so gusts can bend the foliage without sliding the trunk along the bank.
export function specimen(id, palm = false) {
  const vertices = [],
    pigments = [];
  function triangle(a, b, c, rgb, shade) {
    for (const v of [a, b, c]) {
      vertices.push(...v);
      pigments.push(rgb.r * shade, rgb.g * shade, rgb.b * shade);
    }
  }
  function quad(a, b, c, d, rgb, shade) {
    triangle(a, b, c, rgb, shade);
    triangle(c, d, a, rgb, shade);
  }
  function radial(angle, r, h, offset = 0) {
    return [
      r * Math.cos(angle) - offset * Math.sin(angle),
      h,
      r * Math.sin(angle) + offset * Math.cos(angle),
    ];
  }
  if (palm) {
    const ring = (i, j) => {
      const f = i / 46;
      const r = 0.022 - 0.011 * f + 0.002 * Math.cos(i * Math.PI);
      const p = radial((j * Math.PI) / 5, r, 0.847 * f);
      p[0] += 0.06 * f * f;
      return p;
    };
    const bark = new T.Color(0x836047);
    for (let i = 0; i < 46; i++)
      for (let j = 0; j < 10; j++)
        quad(
          ring(i, j),
          ring(i, j + 1),
          ring(i + 1, j + 1),
          ring(i + 1, j),
          bark,
          0.81 + 0.23 * Math.cos(i * 2.4),
        );
    for (let i = 0; i < 19; i++) {
      const a = i * 2.39996,
        tier = i / 18;
      const green = new T.Color(0x4d7724).lerp(new T.Color(0xa3b948), tier);
      const stem = (t, w = 0, sag = 0) => {
        const span =
          (0.27 + 0.085 * Math.sin(tier * 3) + 0.038 * Math.cos(2 * a)) * t;
        const y =
          0.835 +
          0.028 * tier +
          (0.255 + 0.13 * tier) * t -
          (0.49 - 0.31 * tier) * t * t;
        const p = radial(a, span, y - sag, w + 0.031 * t * t * Math.sin(4 * a));
        p[0] += 0.06;
        return p;
      };
      for (let j = 0; j < 20; j++) {
        const u = j / 20,
          v = u + 0.05;
        quad(
          stem(u, -0.004),
          stem(u, 0.004),
          stem(v, 0.004),
          stem(v, -0.004),
          green,
          0.74,
        );
        const r = 0.063 * Math.sin(0.13 + u * 2.91) ** 0.62;
        for (const s of [-1, 1]) {
          const reach = r * (1 + 0.16 * Math.cos(j * 2.4 + s));
          const tip = stem(v + 0.095, s * reach, 0.74 * reach);
          const ridge = stem(u + 0.058, s * reach * 0.52, 0.21 * reach);
          const value = 0.75 + 0.29 * u + 0.12 * Math.cos(j * 2.87 + s);
          triangle(stem(u), ridge, tip, green, value * 0.86);
          triangle(stem(u), tip, stem(v + 0.013), green, value);
        }
      }
    }
  } else {
    // Narrow sprays, mountain fern, pointed desert leaves and dock flax.
    const green = new T.Color([0x7ca52b, 0x93a23d, 0xad9e57, 0x658e63][id]);
    for (let i = 0; i < 13; i++) {
      const a = i * 2.39996,
        level = i / 13;
      const at = (t, w = 0, y = 0) =>
        radial(
          a,
          t * (0.75 - 0.44 * level),
          (0.8 + 0.45 * level) * t - (0.59 - 0.4 * level) * t * t + y,
          w,
        );
      for (let j = 0; j < 6; j++) {
        const t = j / 6,
          u = (j + 1) / 6;
        const w = (id === 2 ? 0.09 : 0.023) * Math.sin(0.26 + 2.66 * t);
        quad(
          at(t),
          at(t, w, -w * Math.min(0.39, t * 3)),
          at(u, w * 0.61, -w * 0.33),
          at(u),
          green,
          0.37 + t * 0.67,
        );
        quad(
          at(t),
          at(t, -w, -w * Math.min(0.39, t * 3)),
          at(u, -w * 0.61, -w * 0.33),
          at(u),
          green,
          0.52 + t * 0.8,
        );
        if (id === 2 || j === 0) continue;
        for (const side of [-1, 1]) {
          const reach = (0.155 + 0.061 * Math.sin(a)) * Math.sin(2.9 * t);
          const tip = at(u, side * reach, 0.074),
            b = at(t);
          triangle(
            b,
            at(t + 0.027, side * reach * 0.5, 0.052),
            tip,
            green,
            0.41 + 0.69 * t,
          );
          triangle(
            b,
            tip,
            at(t + 0.143, side * reach * 0.54, 0.036),
            green,
            0.36 + 0.59 * t,
          );
        }
      }
    }
  }
  const geometry = new T.BufferGeometry();
  geometry.setAttribute("position", new T.Float32BufferAttribute(vertices, 3));
  geometry.setAttribute("color", new T.Float32BufferAttribute(pigments, 3));
  geometry.computeVertexNormals();
  return geometry;
}

export function plantGroups(scene, places, id, clock, palm = false) {
  if (!places.length) return;
  const material = new T.MeshLambertMaterial({
    vertexColors: true,
    side: T.DoubleSide,
  });
  const group = new T.InstancedMesh(
    specimen(id, palm),
    material,
    places.length,
  );
  group.name = palm ? "Coastal palms" : "Understorey";
  group.receiveShadow = true;
  group.castShadow = palm;
  wind(material, clock, palm ? 0.012 : 0.13);
  places.forEach(([p, h, angle, tint], i) => {
    const m = new T.Matrix4().makeRotationY(angle);
    m.scale(new T.Vector3(h, h, h));
    m.setPosition(p);
    group.setMatrixAt(i, m);
    group.setColorAt(i, tint);
  });
  scene.add(group);
}

// Per-vertex illumination keeps the light/shade boundary on a curved crown.
// Backlit tips transmit more warm light than the shaded centre.
export function leafLight(shader, scene) {
  const sky = scene.userData.skyLight;
  if (!sky) return;
  shader.uniforms.leafSun = sky.solarDir;
  shader.uniforms.leafColour = sky.solarRGB;
  shader.uniforms.leafDusk = scene.userData.lamps;
  shader.vertexShader =
    "uniform vec3 leafSun,leafColour;uniform float leafDusk; varying vec3 leafLight;\n" +
    shader.vertexShader.replace(
      "#include <begin_vertex>",
      `
 #include <begin_vertex>
 vec3 centre=instanceMatrix[3].xyz;
 vec3 toward=normalize(cameraPosition-centre);
 vec3 lateral=normalize(vec3(toward.z,0.,-toward.x)+vec3(.00001));
 vec3 nCrown=normalize(toward*.38+lateral*position.x*1.65+vec3(0.,position.y+.3,0.));
 float transmission=pow(max(0.,-dot(leafSun,toward)),3.)*smoothstep(-.1,.48,position.y);
 vec3 baseLight=mix(vec3(.69,.74,.79),vec3(.145,.22,.37),leafDusk);
 leafLight=baseLight+leafColour*(.55*max(0.,dot(nCrown,leafSun))+vec3(.79,.47,.13)*transmission);
 `,
    );
  shader.fragmentShader =
    "varying vec3 leafLight;\n" +
    shader.fragmentShader.replace(
      "#include <opaque_fragment>",
      "outgoingLight*=leafLight;\n#include <opaque_fragment>",
    );
}
