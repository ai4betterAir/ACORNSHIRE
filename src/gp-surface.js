import { roadNormalsGLSL } from "./gp-paving.js";
import * as T from "three";
import { lap } from "./gp-model.js";

// Bake leaf-sized gaps at road scale. The circuit-wide depth map alone
// cannot resolve individual sunlit leaves over 1.8 km of road.
export function canopyMap(id, trees, point, light) {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 4096;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "white";
  ctx.fillRect(0, 0, c.width, c.height);
  let seed = 2301 + id;
  const random = () =>
    (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
  ctx.fillStyle = "#161616";
  for (const [d, x, h, radius] of trees) {
    const origin = point(d);
    const right = point(d, 1).sub(origin);
    const forward = point(d + 1)
      .sub(origin)
      .normalize();
    const offset = light.clone().multiplyScalar(-h / light.y);
    const u = x + offset.dot(right),
      v = d + offset.dot(forward);
    if (Math.abs(u) > 7 + radius) continue;
    for (let j = 0; j < 32; j++) {
      const a = random() * 6.283,
        r = radius * Math.sqrt(random());
      const cx = u + Math.cos(a) * r,
        cy = v + Math.sin(a) * r;
      if (Math.abs(cx) > 8) continue;
      for (let i = 0; i < 65; i++) {
        const dx = cx + (random() + random() - 1) * 1.65;
        const dy = cy + (random() + random() - 1) * 1.75;
        const y = 1 - ((dy + lap) % lap) / lap;
        ctx.globalAlpha = 0.18 + random() * 0.42;
        ctx.beginPath();
        ctx.ellipse(
          (dx / 14 + 0.5) * c.width,
          y * c.height,
          1 + random() * 3,
          0.18 + random() * 0.5,
          0,
          0,
          2 * Math.PI,
        );
        ctx.fill();
      }
    }
  }
  const tex = new T.CanvasTexture(c);
  tex.wrapT = T.RepeatWrapping;
  return tex;
}

// Coordinates use metres along and across the racing line. A moving
// two-part footprint follows each car without re-baking the scenery.
export function driverShadows(players, fleet, shadow, light, point, menu) {
  shadow.forEach((v, i) => {
    const p = players[i];
    if (!p || !fleet[i].root.visible || menu) {
      v.set(100, 0, 0, 0);
      return;
    }
    const origin = point(p.d),
      side = point(p.d, 1).sub(origin);
    const t = point(p.d + 1)
      .sub(origin)
      .normalize();
    const h =
      [1.14, 1.28, 1.01, 1.05, 1.56, 0.94, 1.17, 1.42, 0.98, 1.16, 1.5, 1.01][
        p.car
      ] + (p.suspension?.heave ?? 0);
    v.set(
      p.x,
      p.d,
      (-light.dot(side) * h) / light.y,
      (-light.dot(t) * h) / light.y,
    );
  });
}

export function roadFinish(shader, material, id) {
  shader.uniforms.aggregateMap = { value: material.userData.aggregate };
  shader.uniforms.footprints = { value: material.userData.shadows };
  shader.uniforms.canopy = { value: material.userData.canopy };
  shader.uniforms.breeze = material.userData.clock;
  shader.fragmentShader =
    `
    uniform vec4 footprints[4];
    uniform sampler2D canopy, aggregateMap;
    uniform float breeze;
    float softBody(vec2 p,vec2 size,float feather){
      vec2 q=abs(p)-size+.29;
      return 1.-smoothstep(.25-feather,.32+feather,length(max(q,vec2(0.))));
    }
    ` +
    shader.fragmentShader
      .replace(
        "#include <roughnessmap_fragment>",
        `#include <roughnessmap_fragment>
      float polish=clamp(rubber+.09+striping+joint*.74+.29*paint,0.,1.);
      float roughStone=roughnessFactor+.08-.26*polish+(grain.r-.075)*.72+(mineral.b-.66)*.34;
      roughnessFactor=clamp(mix(roughStone,.1,filmDepth),.098,.96);
    `,
      )
      .replace(
        "#include <normal_fragment_maps>",
        `#include <normal_fragment_maps>
      ${roadNormalsGLSL}
    `,
      )
      .replace(
        "#include <opaque_fragment>",
        `
      float shade=1.-.29*smoothstep(5.15,7.,abs(x));
      float wash=.2+.8*clamp(solarRGB.r,0.,1.);
      // Keep the soft contact patch when the direct sun is obscured.
      float skyFacing=clamp(dot(normalize(vViewPosition),normal),.0,1.);
      float grazing=pow(1.-skyFacing,4.);
      vec3 roadRay=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
      float solarTrace=pow(max(.0,dot(roadRay,solarDir)),mix(22.,110.,filmDepth));
      outgoingLight+=solarRGB*solarTrace*(.012+.21*filmDepth)*grazing;
      outgoingLight+=skyGrade(vec3(.5,.59,.74))*.057*grazing*(1.-.66*wet);
      for(int i=0;i<4;i++){
        vec4 car=footprints[i];
        vec2 p=vec2(x-car.x,mod(d-car.y+12.,${lap.toFixed(1)})-12.);
        float base=softBody(p-car.zw*.31,vec2(1.02,2.23),.13);
        float cabin=softBody(p-car.zw*.84,vec2(.91,1.36),.24);
        float contact=softBody(p,vec2(1.09,2.28),.25);
        float contactPatch=softBody(abs(p)-vec2(.95,1.38),vec2(.23,.39),.14);
        float soft=softBody(p-car.zw*.65,vec2(1.04,1.97),.64);
        shade=min(shade,1.-max(max(.8*contact,.92*contactPatch),wash*max(.36*soft,${id === 3 ? ".34" : ".70"}*max(base,cabin))));
      }
      float leaf=texture2D(canopy,vec2((x+.056*sin(breeze*1.2+d))/14.+.5,(d+.09*cos(breeze+x)) / ${lap.toFixed(1)})).r;
      float noon=smoothstep(.22,.52,solarDir.y);
      vec3 foliage=mix(vec3(.27,.33,.42),vec3(1.),mix(1.,leaf,noon));
      outgoingLight*=mix(vec3(1.),foliage,wash*${id === 3 ? ".23" : ".92"})*shade;
      #include <opaque_fragment>`,
      );
}

// Weathering in world space keeps adjacent kerb sections continuous.
export function weathered(color, map, metal = false) {
  const m = new T.MeshStandardMaterial({
    color,
    side: T.DoubleSide,
    metalness: metal ? 0.73 : 0.04,
    roughness: metal ? 0.33 : 0.69,
  });
  m.onBeforeCompile = (s) => {
    s.uniforms.grit = { value: map };
    s.vertexShader =
      "varying vec3 worldPos;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nworldPos=(modelMatrix*vec4(position,1.)).xyz;",
      );
    s.fragmentShader =
      "uniform sampler2D grit;varying vec3 worldPos;\n" +
      s.fragmentShader.replace(
        "#include <color_fragment>",
        `#include <color_fragment>
      vec2 p=worldPos.xz+worldPos.y*vec2(.68,1.);
      float dust=texture2D(grit,p*.38).g;
      float wear=texture2D(grit,p*.089).g;
      diffuseColor.rgb*=clamp(.52+2.9*dust+1.6*wear,.55,1.19);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.096,.085,.068),smoothstep(.13,.26,dust)*.67);
    `,
      );
  };
  return m;
}
