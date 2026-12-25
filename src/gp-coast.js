import * as T from "three";
import { V, part, box, rod } from "./gp-cars.js";
import { lap } from "./gp-model.js";

export async function loadCoast(id) {
  const keys = [
    ["bay", "port", "track", "palm", "bush"],
    ["alps", "track", "fir", "bush"],
    ["mesa", "track"],
    ["night", "track"],
  ][id];
  const loader = new T.TextureLoader();
  return Object.fromEntries(
    await Promise.all(
      keys.map(async (key) => {
        const texture = await loader.loadAsync("art/gp-" + key + ".webp");
        texture.colorSpace = T.SRGBColorSpace;
        return [key, texture];
      }),
    ),
  );
}

// Match both horizons, feather the ends and wrap the bay around the circuit.
// Only the low-resolution lighting copy needs the environment prefilter.
export function atmosphere(scene, assets, id) {
  const canvas = document.createElement("canvas");
  canvas.width = 4096;
  canvas.height = 2048;
  const g = canvas.getContext("2d");
  const sky = g.createLinearGradient(0, 0, 0, 2048);
  for (const [p, c] of [
    [0, "#12356e"],
    [0.27, "#2272c4"],
    [0.5, "#e8fbff"],
    [0.52, "#1783a8"],
    [0.7, "#244561"],
    [1, "#282936"],
  ])
    sky.addColorStop(p, c);
  g.fillStyle = id === 3 ? "#100f39" : sky;
  g.fillRect(0, 0, 4096, 2048);
  function layer(image, offset, horizon, h, fade) {
    const strip = document.createElement("canvas");
    strip.width = 2144;
    strip.height = h;
    const ctx = strip.getContext("2d");
    ctx.drawImage(image, 0, 0, 2144, h);
    ctx.globalCompositeOperation = "destination-in";
    const v = ctx.createLinearGradient(0, 0, 0, h);
    for (const [p, c] of [
      [0, "transparent"],
      [0.105, "black"],
      [0.91, "black"],
      [1, "transparent"],
    ])
      v.addColorStop(p, c);
    ctx.fillStyle = v;
    ctx.fillRect(0, 0, 2144, h);
    if (fade) {
      const u = ctx.createLinearGradient(0, 0, 2144, 0);
      for (const [p, c] of [
        [0, "transparent"],
        [0.044, "black"],
        [0.956, "black"],
        [1, "transparent"],
      ])
        u.addColorStop(p, c);
      ctx.fillStyle = u;
      ctx.fillRect(0, 0, 2144, h);
    }
    for (const shift of [-4096, 0, 4096])
      g.drawImage(strip, offset + shift, 1024 - h * horizon);
  }
  if (id) {
    const file = [null, assets.alps, assets.mesa, assets.night][id].image;
    const horizon = [0, 0.7, 0.706, 0.64][id];
    const reversed = document.createElement("canvas");
    reversed.width = file.width;
    reversed.height = file.height;
    const r = reversed.getContext("2d");
    r.translate(file.width, 0);
    r.scale(-1, 1);
    r.drawImage(file, 0, 0);
    layer(file, -48, horizon, 790, false);
    layer(reversed, 2000, horizon, 790, true);
  } else {
    layer(assets.port.image, -48, 0.715, 848, false);
    layer(assets.bay.image, 2000, 0.627, 862, true);
  }
  const backdrop = new T.CanvasTexture(canvas);
  backdrop.colorSpace = T.SRGBColorSpace;
  const dome = part(
    scene,
    new T.SphereGeometry(610, 88, 44),
    new T.MeshBasicMaterial({
      side: T.BackSide,
      map: backdrop,
      depthWrite: false,
      fog: false,
    }),
  );
  dome.renderOrder = -100;
  const reflection = document.createElement("canvas");
  reflection.width = 1024;
  reflection.height = 512;
  const ctx = reflection.getContext("2d");
  ctx.drawImage(canvas, 0, 0, 1024, 512);
  // The lower hemisphere reflects tarmac with bright guard rail and sky highlights.
  const ground = ctx.createLinearGradient(0, 260, 0, 512);
  ground.addColorStop(0, "#393a41");
  ground.addColorStop(0.21, "#202329");
  ground.addColorStop(1, "#14161c");
  ctx.fillStyle = ground;
  ctx.fillRect(0, 260, 1024, 252);
  ctx.fillStyle = "#fff8da";
  ctx.fillRect(0, 259, 1024, 2);
  const env = new T.CanvasTexture(reflection);
  env.colorSpace = T.SRGBColorSpace;
  env.mapping = T.EquirectangularReflectionMapping;
  scene.environment = env;
  scene.environmentIntensity = id === 3 ? 0.98 : 1.52;
  return dome;
}

export function asphalt(map, renderer, id) {
  map.wrapS = map.wrapT = T.RepeatWrapping;
  map.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const m = new T.MeshStandardMaterial({
    map,
    color: [0xe3e5e9, 0xdfdfed, 0xe9b69e, 0xa5bce2][id],
    roughness: id === 3 ? 0.39 : 0.83,
    metalness: 0.03,
    side: T.DoubleSide,
  });
  // World-distance UVs keep pools of light on the banked road through the lap seam.
  const beams = Array.from({ length: 4 }, () => new T.Vector4());
  m.userData.beams = beams;
  m.userData.tints = beams.map(() => new T.Color());
  m.customProgramCacheKey = () => (id === 3 ? "night-asphalt" : "day-asphalt");
  m.onBeforeCompile = (s) => {
    if (id === 3) {
      s.uniforms.beams = { value: beams };
      s.uniforms.tints = { value: m.userData.tints };
      s.fragmentShader =
        "uniform vec4 beams[4];uniform vec3 tints[4];\n" +
        s.fragmentShader.replace(
          "#include <emissivemap_fragment>",
          `#include <emissivemap_fragment>
       for(int i=0;i<4;i++){
        vec4 car=beams[i];
        float ahead=mod(vMapUv.y-car.y+${lap.toFixed(1)}+30.,${lap.toFixed(1)})-30.;
        float sideway=abs(vMapUv.x-car.x);
        float cone=1.-smoothstep(.25,.92+max(0.,ahead)*.22,abs(sideway-.65));
        float light=cone*smoothstep(2.,4.,ahead)*(1.-smoothstep(5.,28.,ahead));
        float tail=(1.-smoothstep(0.,.84,abs(sideway-.68)))*smoothstep(-6.,-2.1,ahead)*(1.-smoothstep(-2.1,-1.,ahead));
        totalEmissiveRadiance+=car.z*diffuseColor.rgb*(tints[i]*1.91*light+vec3(2.3,.06,.01)*tail*car.w);
       }
     `,
        );
    }
    s.fragmentShader = s.fragmentShader.replace(
      "#include <map_fragment>",
      `
  vec3 grain=texture2D(map,vMapUv*vec2(.34,.32)).rgb;
  float x=vMapUv.x, d=vMapUv.y;
  float cloudy=texture2D(map,vMapUv*.057).g;
  float line=abs(abs(x+.43*sin(d*.037)+.14*sin(d*.135))-3.1);
  float rubber=1.-smoothstep(.0,.42,abs(line-.86));
  float edges=smoothstep(5.4,6.21,abs(x));
  float tint=.88+1.3*cloudy+.19*edges-rubber*(.18+.12*sin(d*.12));
  diffuseColor.rgb*=mix(grain,vec3(.085),.21)*tint;
  `,
    );
  };
  return m;
}
export function ocean(root, id) {
  const water = new T.MeshBasicMaterial({ color: 0x117f9c, fog: false });
  const clock = { value: 0 };
  water.onBeforeCompile = (s) => {
    s.uniforms.waveTime = clock;
    s.vertexShader =
      "varying vec3 coast;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\ncoast=(modelMatrix*vec4(position,1.)).xyz;",
      );
    s.fragmentShader =
      "varying vec3 coast;uniform float waveTime;\n" +
      s.fragmentShader.replace(
        "#include <color_fragment>",
        `#include <color_fragment>
   vec2 p=coast.xz;
   float dist=distance(coast,cameraPosition);
   float t=waveTime*.65;
   float swell=sin(.24*p.x+sin(p.y*.31+t)*1.3+t);
   float wave=sin(1.34*p.x+sin(p.y*.64+t)*2.+swell)*sin(p.y*2.84+p.x*.68-t);
   float sun=pow(max(0.,dot(normalize(coast.xz-cameraPosition.xz),vec2(-.981,.194))),22.);
   vec3 nearSea=mix(vec3(.004,.42,.42),vec3(.004,.135,.251),smoothstep(12.,98.,dist));
   diffuseColor.rgb=mix(nearSea,vec3(.045,.25,.49),smoothstep(120.,405.,dist))+
   vec3(.017*swell+.019*wave+(sun+.14)*smoothstep(.79,1.,wave)*1.25)*(1.-smoothstep(45.,160.,dist));
   ${id === 3 ? "diffuseColor.rgb*=vec3(.15,.095,.26);diffuseColor.rgb+=vec3(.045,.014,.090)*pow(max(0.,wave),2.);" : id === 2 ? "diffuseColor.rgb=diffuseColor.rgb*vec3(1.1,.41,.32)+vec3(.14,.022,.005);" : id === 1 ? "diffuseColor.rgb*=vec3(.84,.86,.82);" : ""}`,
      );
  };
  const mesh = part(
    root,
    new T.PlaneGeometry(1250, 1250),
    water,
    155,
    -4.65,
    0,
  );
  mesh.rotation.x = -Math.PI / 2;
  return clock;
}

// Large, alpha-tested foliage cards keep fill cost down in both split-screen views.
export function landscaping(scene, assets, point, id) {
  const palms = [],
    shrubs = [];
  for (const d of id === 0 ? [51, 602, 1090] : []) {
    const c = point(d, -31, -7);
    for (let j = 0; j < 32; j++) {
      const a = j * 2.4,
        r = 5 + (j % 7) * 1.31;
      const y =
        -7 + (c.y + 16.6) * Math.sqrt(Math.max(0.001, 1 - (r / 16) ** 2));
      shrubs.push([
        V(c.x + r * Math.cos(a), y - 0.88, c.z + r * 0.81 * Math.sin(a)),
        3.1,
        6.3,
        j % 2 === 1,
      ]);
    }
  }
  for (let d = 0; d < lap; d += 11) {
    for (const s of [-1, 1]) {
      if (id === 1 || (s > 0 && d % 33 === 0) || (s < 0 && d % 55 === 0)) {
        const height = 9.4 + 2 * Math.sin(d * 2.1) + 1.1 * s;
        palms.push([
          point(d, 10.8 * s, -0.59),
          height,
          height * 0.667,
          d % 2 === 0,
        ]);
      }
      if (Math.sin(d * 0.039 + s * 1.2) > -0.07 || d < 40 || d > 1130)
        for (let j = 0; j < 3; j++) {
          const h = 1.4 + 0.6 * Math.sin(d * 1.22 + s * j);
          shrubs.push([
            point(d + 3.66 * j, s * (9.7 + Math.sin(d * 0.64 + j)), -0.56),
            h,
            h * 2.08,
            j === 2,
          ]);
        }
    }
  }
  for (const [items, texture] of [
    [palms, assets.fir || assets.palm],
    [shrubs, assets.bush],
  ]) {
    const mat = new T.MeshBasicMaterial({
      map: texture,
      alphaTest: 0.42,
      side: T.DoubleSide,
      alphaToCoverage: true,
    });
    const group = new T.InstancedMesh(new T.PlaneGeometry(), mat, items.length);
    const obj = new T.Object3D();
    items.forEach(([p, h, w, flip], i) => {
      obj.position.copy(p);
      obj.position.y += h / 2;
      obj.scale.set(flip ? -w : w, h, 1);
      obj.rotation.y = i * 0.57;
      obj.updateMatrix();
      group.setMatrixAt(i, obj.matrix);
      const tint = 0.77 + 0.21 * (0.5 + 0.5 * Math.sin(i * 47.1));
      group.setColorAt(i, new T.Color(tint, tint, 0.94 * tint));
    });
    group.material.onBeforeCompile = (shader) => {
      shader.vertexShader = shader.vertexShader.replace(
        "#include <project_vertex>",
        `
    vec3 origin=instanceMatrix[3].xyz;
    vec3 across=normalize(vec3(cameraPosition.z-origin.z,0.,origin.x-cameraPosition.x));
    float flip=determinant(mat3(instanceMatrix))<0.?-1.:1.;
    vec3 world=origin+across*(position.x*length(instanceMatrix[0].xyz)*flip)+vec3(0.,position.y*instanceMatrix[1].y,0.);
    vec4 mvPosition=viewMatrix*vec4(world,1.);
    gl_Position=projectionMatrix*mvPosition;`,
      );
    };
    group.castShadow = true;
    group.frustumCulled = false;
    scene.add(group);
  }
}
export function raceDetails(root, point, mat) {
  const white = mat(0xfdf9e7),
    navy = mat(0x092343),
    orange = mat(0xff6733),
    grey = mat(0x65737d);
  // Boats anchored on either side of the causeway.
  for (const [d, offset, size] of [
    [18, -56, 1],
    [127, -72, 1.4],
    [175, -80, 0.65],
    [896, -62, 0.85],
    [1030, -56, 1.1],
    [772, -96, 1.5],
    [65, 56, 1.1],
    [950, 63, 0.82],
  ]) {
    const p = point(d, offset);
    p.y = -4.5;
    const sail = (x, y, z) => p.clone().add(V(x, y, z).multiplyScalar(size));
    const hull = new T.SphereGeometry(1, 16, 6);
    hull.scale(4.9 * size, 0.86 * size, 1.4 * size);
    part(root, hull, white, p.x, p.y, p.z);
    rod(root, grey, p, sail(0, 13, 0), 0.068);
    rod(root, navy, sail(-3.8, 0.67, 0), sail(3.8, 0.67, 0), 0.13);
    box(
      root,
      white,
      ...sail(-1, 1.03, 0).toArray(),
      size * 2.85,
      0.55 * size,
      1.5 * size,
    );
    for (const side of [-1, 1]) {
      const f = new T.BufferGeometry().setFromPoints([
        sail(side * 0.2, 1.6, 0),
        sail(side * 4.2, 1.35, 0.6),
        sail(side * 0.2, side > 0 ? 10 : 12.7, 0),
      ]);
      f.computeVertexNormals();
      part(root, f, side === 1 ? orange : white);
    }
  }
  // Trackside flags and marshals' distance boards.
  for (let d = 0; d < lap; d += 6) {
    if (![0, 1, 2, 3].includes((d / 6) % 25)) continue;
    const s = d % 300 < 150 ? 1 : -1;
    const p = point(d, s * 8.4);
    rod(root, grey, p, p.clone().add(V(0, 5, 0)), 0.046, 6);
    const c = point(d + 1, s * 8.48);
    const geometry = new T.BufferGeometry().setFromPoints([
      p.clone().add(V(0, 5, 0)),
      p.clone().add(V(0, 1.54, 0)),
      c.clone().add(V(0, 2.4, 0.08)),
      p.clone().add(V(0, 5, 0)),
      c.clone().add(V(0, 2.4, 0.08)),
      c.clone().add(V(0, 4.93, 0.08)),
    ]);
    geometry.computeVertexNormals();
    part(root, geometry, d % 12 ? orange : navy);
  }
}

export function lightStation(root, mat, x, h, z) {
  const iron = mat(0x232f3d),
    stone = mat(0xa49880),
    white = mat(0xf9f5e5);
  for (let j = 0; j < 32; j++) {
    const a = (j * Math.PI) / 16,
      c = Math.cos(a),
      s = Math.sin(a);
    const b = V(x + c * 2.78, h + 17.6, z + s * 2.78);
    rod(root, iron, b, b.clone().add(V(0, 1.02, 0)), 0.042, 4);
    if (j % 4 === 0) {
      const l = V(x + c * 1.98, h + 17.57, z + s * 1.98);
      rod(root, iron, l, l.clone().add(V(0, 2.78, 0)), 0.102, 6);
    }
    const g = new T.DodecahedronGeometry(1.8 + Math.sin(j * 49) * 0.6, 0);
    g.scale(1.53, 1.49, 1.2);
    g.rotateZ(j * 51.6);
    part(
      root,
      g,
      mat([0x7b776c, 0x474c4c, 0x766d61, 0x5b5e59][j % 4]),
      x + c * 14.15,
      -3 + 0.87 * Math.sin(j * 71),
      z + s * 11.79,
    );
  }
  for (const y of [18.15, 18.61])
    part(
      root,
      new T.TorusGeometry(2.78, 0.043, 4, 32),
      iron,
      x,
      h + y,
      z,
    ).rotation.x = Math.PI / 2;
  for (const y of [0, 3.4, 6.8, 10.2, 13.6, 16.98]) {
    const w = 3.66 - y * 0.103;
    rod(
      root,
      y === 0 ? stone : iron,
      V(x, h + y, z),
      V(x, h + y + 0.102, z),
      w,
      28,
    );
    if (y > 15) continue;
    for (const j of [0, 1, 2, 3]) {
      const a = (j * Math.PI) / 2 + 0.6;
      const pane = box(
        root,
        iron,
        x + Math.sin(a) * (w - 0.2),
        h + y + 1.55,
        z + Math.cos(a) * (w - 0.2),
        0.76,
        1.29,
        0.227,
      );
      pane.rotation.y = a;
    }
  }
  rod(root, white, V(x, h + 22, z), V(x, h + 24.2, z), 0.071, 6);
}
