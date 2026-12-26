import { leafLight, plantGroups } from "./gp-botany.js";
import { pavingGLSL } from "./gp-paving.js";
import { mirrorShader } from "./gp-mirror.js";
import { skyShader } from "./gp-weather.js";
import { reserved } from "./gp-venues.js";
import { grove } from "./gp-grove.js";
import { roadFinish } from "./gp-surface.js";
import * as T from "three";
import { V, part, box, rod } from "./gp-cars.js";
import { uphill, bankHeight, frontage, stations } from "./gp-landmarks.js";
import { lap } from "./gp-model.js";

export async function loadCoast(id, route) {
  const keys = [
    ["bay", "port", "palm", "bush", "plane", "flowers", "villa", "granite"],
    ["alps", "fir", "lodge", "granite"],
    ["mesa", "workshop", "juniper", "yucca", "sandstone"],
    ["night", "warehouse", "plane"],
  ][id];
  if (route?.biome != null)
    keys.splice(0, id === 0 ? 2 : 1, route.expanse ? "expanse" : "horizons");
  keys.push("track", "stone", "ground");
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
    if (id === 3) ctx.filter = "saturate(.52) hue-rotate(-9deg)";
    if (id === 2) ctx.filter = "saturate(.81)";
    ctx.drawImage(image, 0, 0, 2144, h);
    ctx.filter = "none";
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
  if (assets.horizons || assets.expanse) {
    // Sample the authored panorama strips above and below their joins.
    const atlas = (assets.expanse ?? assets.horizons).image;
    const photo = document.createElement("canvas");
    const crop = [
      [2, 308],
      [316, 307],
      [630, 306],
      [943, 308],
    ][id];
    photo.width = atlas.width;
    photo.height = crop[1];
    const ctx = photo.getContext("2d");
    ctx.drawImage(
      atlas,
      0,
      crop[0],
      atlas.width,
      crop[1],
      0,
      0,
      atlas.width,
      crop[1],
    );
    const horizon = assets.expanse
        ? [0.832, 0.85, 0.847, 0.66][id]
        : [0.847, 0.89, 0.88, 0.812][id],
      height = [389, 408, 423, 428][id];
    layer(photo, -48, horizon, height, false);
    ctx.translate(photo.width, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(
      atlas,
      0,
      crop[0],
      atlas.width,
      crop[1],
      0,
      0,
      atlas.width,
      crop[1],
    );
    layer(photo, 2000, horizon, height, true);
  } else if (id) {
    const file = [null, assets.alps, assets.mesa, assets.night][id].image;
    const horizon = [0, 0.7, 0.706, 0.64][id];
    const reversed = document.createElement("canvas");
    reversed.width = file.width;
    reversed.height = file.height;
    const r = reversed.getContext("2d");
    r.translate(file.width, 0);
    r.scale(-1, 1);
    r.drawImage(file, 0, 0);
    // Compress the vertical field to put the mountain crests below the HUD.
    const h = [0, 424, 452, 472][id];
    for (const x of [-390, 1658, 3706]) {
      g.save();
      g.translate(x, 0);
      g.scale(0.5, 1);
      layer(file, -48, horizon, h, false);
      layer(reversed, 2000, horizon, h, true);
      g.restore();
    }
    if (id === 3) {
      g.fillStyle = "rgba(3,12,29,.29)";
      g.fillRect(0, 0, 4096, 2048);
    }
  } else {
    layer(assets.port.image, -48, 0.715, 619, false);
    layer(assets.bay.image, 2000, 0.627, 647, true);
  }
  const backdrop = new T.CanvasTexture(canvas);
  backdrop.wrapS = T.RepeatWrapping;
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

export function asphalt(map, renderer, id, sky) {
  map.wrapS = map.wrapT = T.RepeatWrapping;
  map.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const m = new T.MeshStandardMaterial({
    map,
    color: [0xe2d7d0, 0xc5c2bf, 0xbeb4a9, 0x484b54][id],
    roughness: id === 3 ? 0.27 : 0.83,
    metalness: 0.03,
    side: T.DoubleSide,
  });
  // World-distance UVs keep pools of light on the banked road through the lap seam.
  const beams = Array.from({ length: 4 }, () => new T.Vector4());
  m.userData.shadows = beams.map(() => new T.Vector4());
  m.userData.beams = beams;
  m.userData.tints = beams.map(() => new T.Color());
  m.customProgramCacheKey = () => (id === 3 ? "night-asphalt" : "day-asphalt");
  m.onBeforeCompile = (s) => {
    s.vertexShader =
      "attribute float apex; varying float lineX;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nlineX=apex;",
      );
    s.fragmentShader = "varying float lineX;\n" + s.fragmentShader;
    {
      skyShader(s, sky);
      s.uniforms.harbour = { value: sky };
      s.uniforms.beams = { value: beams };
      s.uniforms.tints = { value: m.userData.tints };
      s.fragmentShader =
        "uniform float skyTime;uniform sampler2D harbour; uniform vec4 beams[4];uniform vec3 tints[4];\n" +
        s.fragmentShader.replace(
          "#include <emissivemap_fragment>",
          `#include <emissivemap_fragment>
       // Broken highlights from the quay lamps and the lit warehouse frontage.
       float shimmer=clamp(.38+4.5*(grain.r-.065)+1.6*(cloudy-.08),.05,1.);
       if(wet>0. || ${id === 3 ? "true" : "false"}){
       float pool=puddle;
       diffuseColor.rgb*=1.-.32*pool;
       float fringe=pool*(1.-pool);
       totalEmissiveRadiance+=vec3(.06,.08,.095)*fringe;
       vec2 rainCell=vec2(x,d)*2.25;
       float splash=fract(skyTime*1.43+fract(sin(dot(floor(rainCell),vec2(23.,19.)))*372.36));
       float ring=exp(-53.*abs(length(fract(rainCell)-.5)-splash*.47))*(1.-splash);
       float ripple=(grain.g-.08)*3.5+wet*.15*sin(x*20.+d*5.);
       ripple=mix(ripple,ring*.19,pool);
       totalEmissiveRadiance+=vec3(.21,.26,.33)*pool*ring;
       vec3 reflected=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
       vec2 skyUv=vec2(fract(atan(reflected.z,-reflected.x)*.159155+1.+ripple*.008),.5+.21*abs(reflected.y)+ripple*.058);
       vec3 city=texture2D(harbour,skyUv,-1.6).rgb;
       totalEmissiveRadiance+=skyGrade(city)*(${id === 3 ? "1." : ".34"}+.22*wet)*(.19+.82*shimmer+.61*pool)*(1.-smoothstep(.09,.6,abs(reflected.y)));
       diffuseColor.rgb*=1.-wet*.42;
       }
       ${
         id === 3
           ? `float ripple=(grain.g-.08)*3.5;
       float span=mod(d+20.,40.)-20.;
       float ice=exp(-.013*span*span);
       float amber=exp(-.014*(abs(span)-20.)*(abs(span)-20.));
       float coldBand=abs(x+3.6+ripple+.65*sin(d*.09));
       float warmBand=abs(x-3.5+ripple*.75+.42*sin(d*.17));
       totalEmissiveRadiance+=shimmer*(
        vec3(.72,.84,1.)*ice*(.042+1.9*exp(-3.6*coldBand))+
        vec3(1.,.66,.28)*amber*(.025+1.4*exp(-3.5*warmBand)));
       `
           : ""
       }
       for(int i=0;i<4;i++){
        vec4 car=beams[i];
        float ahead=mod(vMapUv.y-car.y+${lap.toFixed(1)}+30.,${lap.toFixed(1)})-30.;
        float sideway=abs(vMapUv.x-car.x);
        float cone=1.-smoothstep(.25,.92+max(0.,ahead)*.22,abs(sideway-.65));
        float light=cone*smoothstep(2.,4.,ahead)*(1.-smoothstep(5.,28.,ahead));
        float tail=(1.-smoothstep(0.,.84,abs(sideway-.68)))*smoothstep(-8.,-2.1,ahead)*(1.-smoothstep(-2.1,-1.,ahead));
        float reach=1.-smoothstep(6.,42.,ahead);
        float hot=exp(-2.2*abs(sideway-.69)/(1.+.09*max(ahead,0.)));
        float beamCore=hot*reach*smoothstep(2.1,5.7,ahead);
        float reflex=tail*(.6+.84*filmDepth)*car.w*shimmer;
        totalEmissiveRadiance+=car.z*(tints[i]*(.103*light+.19*beamCore)*(.81+.31*shimmer)+vec3(.66,.009,.002)*reflex);
       }
     `,
        );
    }
    s.fragmentShader = s.fragmentShader.replace(
      "#include <map_fragment>",
      `
  float x=vMapUv.x, d=vMapUv.y;
  vec3 grain=texture2D(map,vMapUv*vec2(.39,.37)).rgb;
  float cloudy=texture2D(map,vMapUv*.047).g;
  float striping=texture2D(map,vMapUv*vec2(.57,.019)).g;
  float pathX=x-lineX-.26*sin(d*.078);
  float groove=abs(abs(pathX)-.89);
  float tyre=1.-smoothstep(.0,.54,groove);
  float braking=1.-smoothstep(.06,.16,abs(abs(pathX+.47*sin(d*.17))-.85));
  float rubber=.26*tyre+.31*braking*smoothstep(.52,1.,sin(d*.1))+.19*(1.-smoothstep(.7,2.4,abs(pathX)));
  float edges=smoothstep(5.45,6.4,abs(x));
  float repair=texture2D(map,vec2(x*.066,d*.021)).g;
  float scuff=texture2D(map,vec2(x*.86,d*.013)).r;
  float lineWear=abs(abs(x+cloudy*.32+.16*sin(d*.28))-4.8);
  float oldJoint=(1.-smoothstep(.018,.043+fwidth(x),lineWear))*smoothstep(.048,.14,repair);
  float longSkid=(1.-smoothstep(.01,.13,abs(groove-.08)))*(.26+.17*sin(d*.16));
  float tint=.64+1.56*cloudy+1.28*striping+1.29*scuff+.19*edges-rubber*.92-oldJoint*.43-longSkid;
  tint=clamp(tint,.32,1.63);
  diffuseColor.rgb*=mix(vec3(1.),vec3(1.29,1.13,.93),smoothstep(5.95,6.85,abs(x)));
  diffuseColor.rgb*=mix(grain,vec3(.078),.17)*tint;
  float paint=1.-smoothstep(.066,.079+fwidth(x),abs(abs(x)-6.1));
  ${pavingGLSL}
  paint*=1.-.78*closeUp*smoothstep(.55,.74,chips.a)*smoothstep(.07,.14,repair);
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.84,.85,.82)*(.52+3.*grain.r),paint*clamp(.49+2.8*cloudy+striping,0.,1.));
  `,
    );
    mirrorShader(s, m);
    roadFinish(s, m, id);
  };
  return m;
}
export function ocean(root, id, sky) {
  const water = new T.MeshBasicMaterial({ color: 0x117f9c, fog: false });
  const clock = { value: 0 };
  water.onBeforeCompile = (s) => {
    skyShader(s, sky);
    s.uniforms.waveTime = clock;
    s.uniforms.horizonMap = { value: sky };
    s.vertexShader =
      "uniform float waveTime; varying vec3 coast;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\ncoast=(modelMatrix*vec4(position,1.)).xyz;float dy=.13*sin(.17*coast.x+.20*coast.z+waveTime*1.3)+.074*cos(.35*coast.z-waveTime*1.7);transformed.z+=dy;coast.y+=dy;",
      );
    s.fragmentShader =
      "varying vec3 coast;uniform float waveTime;uniform sampler2D horizonMap;\n" +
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
   ${id === 3 ? "diffuseColor.rgb*=vec3(.15,.095,.26);diffuseColor.rgb+=vec3(.045,.014,.090)*pow(max(0.,wave),2.);" : id === 2 ? "diffuseColor.rgb=diffuseColor.rgb*vec3(.64,.55,.47)+vec3(.056,.02,.02);" : id === 1 ? "diffuseColor.rgb*=vec3(.84,.86,.82);" : ""}
   // The outer water samples exactly the same ray as the sky sphere.
   vec3 ray=normalize(coast-cameraPosition);
   vec2 uvSky=vec2(fract(atan(ray.z,-ray.x)*.15915494+1.),.5+asin(ray.y)*.31830989);
   vec2 ripples=vec2(.0035*wave,.012*swell+.009*wave);
   vec3 reflection=texture2D(horizonMap,vec2(uvSky.x,1.-uvSky.y)+ripples,1.).rgb;
   float grazing=pow(1.-abs(ray.y),4.);
   vec3 lit=mix(diffuseColor.rgb,reflection,.09+.54*grazing);
   float chop=sin(3.1*p.x+2.25*p.y+2.9*t+wave)*cos(6.1*p.y-2.4*t);
   lit+=vec3(.69,.88,1.)*smoothstep(.84,1.,chop)*(.12+.64*sun)*(1.-smoothstep(26.,105.,dist));
   float foam=smoothstep(.78,1.,wave)*(.11+.78*sun);
   lit+=foam*vec3(.92,.97,1.)*(1.-smoothstep(40.,115.,dist));
   float merge=smoothstep(38.,178.,dist);
   diffuseColor.rgb=skyGrade(mix(lit,texture2D(horizonMap,uvSky+ripples*.31*(1.-merge)).rgb,merge));
   `,
      );
  };
  const mesh = part(
    root,
    new T.PlaneGeometry(1760, 1760, 236, 236),
    water,
    155,
    -4.65,
    0,
  );
  mesh.rotation.x = -Math.PI / 2;
  return clock;
}

// Large, alpha-tested foliage cards keep fill cost down in both split-screen views.
export function landscaping(scene, assets, point, id, route) {
  const palms = [];
  const clock = (scene.userData.gust ??= { value: 0 });
  const layers = new Map(),
    trees = [];
  function plant(type, p, h, ratio, tint = 0xffffff) {
    if (!layers.has(type)) layers.set(type, []);
    layers.get(type).push([p, h, h * ratio, tint]);
  }
  const side = uphill(id);
  for (let d = 0; d < lap; d += 4) {
    const n = Math.sin(d * 71.31),
      f = Math.cos(d * 4.34);
    const base = bankHeight(d, id, route);
    if (reserved(route, d) || base < 0.42) continue;
    const plot = frontage(d, id);
    const at = (x, y = 0) => point(d, side * x, y);
    if (id === 0) {
      if (d % 24 === 0) {
        const size = 10.6 + n * 2;
        trees.push([d, side * 9.85, size * 0.81, 3.8, "palm"]);
        palms.push([
          at(9.85, -0.25),
          size,
          d * 0.87,
          new T.Color(0xe9f7dc).multiplyScalar(0.95 + 0.14 * f),
        ]);
      }

      if (f > -0.63)
        plant(
          n > 0 ? "flowers" : "bush",
          at(9.2 + 0.67 * f, -0.25),
          1.67 + 0.74 * n,
          1.91,
        );
      if (d % 8 === 0) plant("bush", at(14, base - 0.58), 2.57 + n, 1.93);
    } else if (id === 1) {
      if (f > 0.15 && plot > 0.72)
        plant("fir", at(10.3 + 0.92 * n, -0.29), 10 + 5 * n, 0.58);
      if (d % 8 === 0 && plot > 0.64)
        plant(
          "fir",
          at(14.4, base - 0.84),
          12 + f * 6,
          0.64,
          f > 0.44 ? 0xffb13b : 0xddedeb,
        );
      if (n > -0.21 && plot > 0.34)
        plant("fir", at(20, base - 0.3), 14 + 6 * n, 0.61);
    } else if (id === 2) {
      if (d % 36 === 0 && plot > 0.3)
        plant("juniper", at(10.86, -0.13), 7 + n * 2, 1.24);
      if (f > -0.83)
        plant("yucca", at(9.31 + 0.71 * f, -0.15), 1.7 + 0.52 * n, 1.61);
      if (d % 12 === 4) plant("yucca", at(14, base - 0.18), 2 + n, 1.5);
    } else if (d % 40 === 28)
      plant(
        "plane",
        at(10, 0.01),
        10.4 + n * 2,
        1.05,
        d % 40 === 8 ? 0x838e96 : 0xcb995d,
      );
  }
  if (id === 0 && route?.biome == null)
    for (const d of stations) {
      const centre = point(d, 34, -7);
      for (let k = 0; k < 38; k++) {
        const r = 0.52 + 0.31 * Math.cos(k * 7.91);
        const y = -7 + (centre.y + 16.6) * Math.sqrt(1 - r * r);
        plant(
          "bush",
          V(
            centre.x + 17 * r * Math.cos(k * 2.4),
            y - 0.85,
            centre.z + 15 * r * Math.sin(k * 2.4),
          ),
          2.5 + 0.7 * Math.sin(k),
          2,
        );
      }
    }
  if (id === 1) {
    // The return road looks across the lake at the reverse slope. Populate
    // the scree down to the water, keeping other hairpins clear.
    const route = Array.from({ length: (lap / 3) | 0 }, (_, i) => point(i * 3));
    for (let d = 0; d < lap; d += 4) {
      for (const k of [0, 1]) {
        const n = Math.sin(d * 33.256 + k * 1.82);
        const p = point(d + k * 2, 26.5 + 4 * k + 1.6 * n);
        if (route.some((q) => (p.x - q.x) ** 2 + (p.z - q.z) ** 2 < 121))
          continue;
        p.y = k ? -5.1 : Math.max(-4.9, p.y - 4.8);
        const h = (k ? 11 : 17) + 4.8 * n + 3.2 * Math.cos(d * 0.191);
        plant("fir", p, h, 0.59, n > 0.77 ? 0xb6a259 : k ? 0x789585 : 0x99b0a9);
      }
    }
  }
  for (const [key, items] of layers) {
    const texture = assets[key];
    const mat = new T.MeshBasicMaterial({
      map: texture,
      alphaTest: 0.42,
      side: T.DoubleSide,
      alphaToCoverage: true,
    });
    const group = new T.InstancedMesh(
      new T.PlaneGeometry(1, 1, 3, 3),
      mat,
      items.length,
    );
    const obj = new T.Object3D();
    items.forEach(([p, h, w, colour], i) => {
      obj.position.copy(p);
      obj.position.y += h / 2;
      obj.scale.set(i % 2 ? -w : w, h, 1);
      obj.rotation.y = i * 0.57;
      obj.updateMatrix();
      group.setMatrixAt(i, obj.matrix);
      const tint = 0.77 + 0.21 * (0.5 + 0.5 * Math.sin(i * 47.1));
      group.setColorAt(i, new T.Color(colour).multiplyScalar(tint));
    });
    group.material.onBeforeCompile = (shader) => {
      leafLight(shader, scene);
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
  plantGroups(scene, palms, id, clock, true);
  grove(scene, assets, point, id, trees, route);
  return trees;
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
    const g = new T.DodecahedronGeometry(1.1 + Math.sin(j * 49) * 0.5, 1);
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
      y === 0 ? stone : white,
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
