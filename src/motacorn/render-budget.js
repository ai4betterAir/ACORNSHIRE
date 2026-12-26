import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

// Use the same animated joints as the garage. Each vertex belongs to one
// rigid part, so the whole bike and rider need just one draw submission.
export function packRacer(model, night, speed = false) {
  const pieces = [],
    bones = [],
    sources = [];
  const pivot = (o) => {
    const n = bones.indexOf(o);
    if (n !== -1) return n;
    bones.push(o);
    return bones.length - 1;
  };
  model.lean.traverse((o) => {
    if (!o.isMesh) return;
    const m = o.material,
      g = o.geometry;
    const dynamic = model.arms.some((arm) => Object.values(arm).includes(o));
    const slot = pivot(dynamic ? o : o.parent);
    if (!dynamic) {
      o.updateMatrix();
      g.applyMatrix4(o.matrix);
    }
    // Keep the visible fairing, tyres and rider. Skip inner mechanical
    // assemblies hidden below the petrol tank in the fast preset.
    if (speed && !dynamic && m !== model.lamp) {
      const colour = m.color.getHex();
      if (
        (colour === 0xa5acb0 || colour === 0x454951 || colour === 0x14181c) &&
        o.parent === model.body
      ) {
        const v = g.attributes.position,
          index = g.index?.array;
        if (index) {
          const out = [];
          for (let j = 0; j < index.length; j += 3) {
            const q = index[j];
            if (
              v.getZ(q) > 0.15 ||
              v.getY(q) > 0.75 ||
              Math.abs(v.getX(q)) > 0.19
            )
              out.push(index[j], index[j + 1], index[j + 2]);
          }
          if (out.length) g.setIndex(out);
        }
      }
    }
    const count = g.attributes.position.count;
    if (!g.index) g.setIndex(Array.from({ length: count }, (_, i) => i));
    for (const name of Object.keys(g.attributes))
      if (name !== "normal" && name !== "position") g.deleteAttribute(name);
    const colour = m.color.clone().convertLinearToSRGB();
    const colourData = new Uint8Array(count * 4),
      tag = new Uint8Array(count);
    const gloss =
      m === model.lamp
        ? 255
        : m.isMeshBasicMaterial
          ? 254
          : Math.round(210 * (1 - (m.roughness ?? 0.5)));
    for (let i = 0; i < count; i++) {
      colourData.set(
        [colour.r * 255, colour.g * 255, colour.b * 255, gloss],
        i * 4,
      );
      tag[i] = slot;
    }
    g.setAttribute("coat", new T.BufferAttribute(colourData, 4, true));
    g.setAttribute("jointId", new T.BufferAttribute(tag, 1));
    pieces.push(g);
    sources.push(o);
  });
  if (bones.length > 48) throw Error("Rider joint limit exceeded");
  const geo = mergeGeometries(pieces);
  for (const o of sources) {
    o.visible = false;
    if (!bones.includes(o)) o.removeFromParent();
    o.geometry.dispose();
    o.material.dispose();
  }
  const pose = Array.from(
    { length: 48 },
    (_, i) => bones[i]?.matrixWorld || new T.Matrix4(),
  );
  const clipFromWorld = new T.Matrix4();
  const mat = new T.ShaderMaterial({
    uniforms: {
      pose: { value: pose },
      clipFromWorld: { value: clipFromWorld },
      sun: { value: night ? 0.76 : 1 },
      braking: { value: 0 },
      wear: model.wear,
    },
    side: T.DoubleSide,
    vertexShader: `
 attribute vec4 coat;attribute float jointId;uniform mat4 pose[48]; uniform mat4 clipFromWorld;
 uniform float braking;uniform float sun;uniform vec4 wear;
 varying vec3 rgb;
 void main(){
  mat4 part=pose[int(jointId)];
  vec4 wp=part*vec4(position,1.0);
  mat3 axes=mat3(part);
  vec3 N=normalize(axes*(normal/vec3(dot(axes[0],axes[0]),dot(axes[1],axes[1]),dot(axes[2],axes[2]))));
  vec3 V=normalize(cameraPosition-wp.xyz);
  vec3 R=reflect(-V,N);
  float sky=smoothstep(-.3,.6,R.y);
  float edge=1.-abs(dot(N,V));
  float soft=.54+.27*N.y+.32*max(dot(N,vec3(-.5,.75,.43)),0.);
  float strip=1.-smoothstep(.025,.16,abs(R.y-.29));
  float spec=max(dot(R,vec3(-.58,.67,.463)),0.);
  float lustre=coat.a;
  rgb=coat.rgb*(soft*sun+.12+sky*.23*lustre)
      +vec3(.75,.86,1.)*(.105*sky+.32*strip+.5*pow(spec,18.)+.235*edge*edge)*lustre;
  float rim=max(0.,dot(N,vec3(.82,.26,-.5)));
  rgb+=vec3(1.,.69,.35)*rim*rim*edge*.23*lustre;
  if(lustre>.995)rgb=coat.rgb;
  if(lustre>.999)rgb=mix(coat.rgb,vec3(1.,.45,.2),braking);
  float scrape=position.x<0.?wear.x:wear.y;
  if(abs(position.x)>.14 && position.y>.4 && position.y<.89 && abs(position.z)<.58)
    rgb=mix(rgb,vec3(.64,.62,.6),scrape*.37);
  gl_Position=clipFromWorld*wp;
 }`,
    fragmentShader: `varying vec3 rgb;void main(){gl_FragColor=vec4(rgb,1.);}`,
  });
  if (speed) {
    mat.vertexShader = mat.vertexShader
      .replace(
        "float spec=max(dot(R,vec3(-.58,.67,.463)),0.);",
        "float spec=0.;",
      )
      .replace(".5*pow(spec,18.)", "0.");
  }
  const skin = new T.Mesh(geo, mat);
  // The shader returns world positions. The root's transform is applied
  // only for visibility testing. Include the full lean and both wheels.
  geo.boundingSphere = new T.Sphere(new T.Vector3(0, 0.58, 0), 1.95);
  skin.frustumCulled = true;
  skin.onBeforeRender = (renderer, scene, camera) => {
    if (camera)
      clipFromWorld.multiplyMatrices(
        camera.projectionMatrix,
        camera.matrixWorldInverse,
      );
    mat.uniforms.braking.value = model.lamp.color.g > 0.06 ? 1 : 0;
  };
  model.root.add(skin);
  model.skin = skin;
  return model;
}

// Opaque track geometry is sorted once by circuit station. A wrapped index
// list avoids allocating buffers on every frame or cutting holes at the seam.
export function corridor(t) {
  const bins = Math.ceil(t.length / 12),
    span = t.length / bins,
    lists = [],
    cache = new Map();
  function nearest(x, z) {
    const key = (Math.round(x / 5) + 4096) * 8192 + Math.round(z / 5);
    if (cache.has(key)) return cache.get(key);
    let best = Infinity,
      id = 0;
    for (let j = 0; j < bins; j++) {
      const p = t.samples[Math.floor(j * span)].p,
        r = (p.x - x) ** 2 + (p.z - z) ** 2;
      if (r < best) {
        best = r;
        id = j;
      }
    }
    cache.set(key, id);
    return id;
  }
  function include(o) {
    const g = o.geometry,
      pos = g.attributes.position.array,
      idx = g.index?.array;
    if (!pos || o.isInstancedMesh) return;
    const count = idx?.length ?? pos.length / 3;
    if (count < 72) return;
    const buckets = Array.from({ length: bins }, () => []);
    for (let j = 0; j < count; j += 3) {
      const a = idx ? idx[j] : j,
        b = idx ? idx[j + 1] : j + 1,
        c = idx ? idx[j + 2] : j + 2;
      const x = (pos[3 * a] + pos[3 * b] + pos[3 * c]) / 3,
        z = (pos[3 * a + 2] + pos[3 * b + 2] + pos[3 * c + 2]) / 3;
      buckets[nearest(x, z)].push(a, b, c);
    }
    let offset = [0],
      indices = [];
    for (let j = 0; j < bins * 2; j++) {
      for (const v of buckets[j % bins]) indices.push(v);
      offset.push(indices.length);
    }
    g.setIndex(indices);
    // Bounds use all three original vertices, including those that cross
    // neighbouring bins. Never clip on the centre of an object alone.
    const bounds = buckets.map((bucket) => {
      if (!bucket.length) return null;
      const box = new T.Box3(),
        corner = new T.Vector3();
      for (const i of bucket) box.expandByPoint(corner.fromArray(pos, i * 3));
      return box.expandByScalar(0.02);
    });
    lists.push({ o, g, offset, bounds });
    previousStart = -1;
  }
  let previousStart = -1,
    previousEnd = -1;
  function follow(d, back, forward) {
    const start = ((Math.floor((d - back) / span) % bins) + bins) % bins;
    const end = start + Math.min(bins, Math.ceil((forward + back) / span) + 1);
    if (start === previousStart && end === previousEnd) return;
    previousStart = start;
    previousEnd = end;
    for (const { o, g, offset } of lists) {
      g.setDrawRange(offset[start], offset[end] - offset[start]);
      o.visible = offset[end] !== offset[start];
    }
  }
  function clip(frustum) {
    if (previousStart < 0) return;
    for (const { o, g, offset, bounds } of lists) {
      let a = previousStart,
        b = previousEnd;
      // Leave gaps inside a visible run to the GPU. One contiguous range
      // avoids new index uploads and extra draw calls on tight bends.
      while (a < b) {
        const boundsA = bounds[a % bins];
        if (boundsA && frustum.intersectsBox(boundsA)) break;
        a++;
      }
      while (b > a) {
        const boundsB = bounds[(b - 1) % bins];
        if (boundsB && frustum.intersectsBox(boundsB)) break;
        b--;
      }
      const first = offset[a],
        count = offset[b] - first;
      if (g.drawRange.start !== first || g.drawRange.count !== count)
        g.setDrawRange(first, count);
      o.visible = count !== 0;
    }
  }
  return { include, follow, clip };
}

// All untextured static architecture can use one vertex-lit material. Bake
// normal-based daylight and metal shading once, keeping artwork and lamps.
export function bakeCourse(root, night, dusk) {
  const basic = new T.MeshBasicMaterial({
    vertexColors: true,
    side: T.DoubleSide,
  });
  const groups = [];
  for (const o of [...root.children]) {
    if (!o.isMesh || o.material.map || o.material.transparent) continue;
    const m = o.material,
      g = o.geometry,
      normal = g.attributes.normal;
    const light = night ? 0.54 : dusk ? 0.82 : 1;
    const c = m.color,
      cols = new Float32Array(normal.count * 3);
    for (let j = 0; j < normal.count; j++) {
      const f = m.isMeshBasicMaterial
        ? 1
        : Math.max(
            0.18,
            0.68 +
              0.28 * normal.getY(j) +
              0.19 * normal.getZ(j) -
              0.19 * normal.getX(j),
          ) * light;
      cols[j * 3] = c.r * f;
      cols[j * 3 + 1] = c.g * f;
      cols[j * 3 + 2] = c.b * f;
    }
    g.setAttribute("color", new T.BufferAttribute(cols, 3));
    g.deleteAttribute("normal");
    g.deleteAttribute("uv");
    if (!g.index) g.setIndex(Array.from({ length: normal.count }, (_, i) => i));
    groups.push(g);
    root.remove(o);
  }
  if (groups.length) root.add(new T.Mesh(mergeGeometries(groups), basic));
}

// The simulation stores metre samples. For the view, derive all three axes
// from the interpolated orientation, including across the start line.
export function smoothFrame(track, d) {
  const loc = track.at(d);
  loc.f = new T.Vector3(0, 0, -1).applyQuaternion(loc.q);
  loc.x = new T.Vector3(1, 0, 0).applyQuaternion(loc.q);
  loc.y = new T.Vector3(0, 1, 0).applyQuaternion(loc.q);
  return loc;
}

// Only the player's bike and rider cast a dynamic directional shadow.
// Keep 1024 / 26 texels per metre, but centre the light on the moving rig.
export const shadowFootprint = Object.freeze({ radius: 3.25, size: 256 });
