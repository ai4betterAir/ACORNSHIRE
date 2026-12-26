import * as T from "three";

// One seamless linear texture. Red and green store tangent slopes. Blue
// is local roughness and alpha modulates the brightness of exposed stone.
// These values are visual estimates, calibrated separately for each region.
export function aggregate(id) {
  const n = 256,
    mask = n - 1,
    data = new Uint8Array(n * n * 4),
    height = new Float32Array(n * n);
  let seed = 73531 + id * 407;
  const random = () =>
    (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const at = (x, y) => (x & mask) + n * (y & mask);
  for (let i = 0; i < n * n; i++) height[i] = random() * 0.23;
  for (let i = 0; i < 6800; i++) {
    const x = Math.floor(random() * n),
      y = Math.floor(random() * n);
    const radius = 0.67 + random() ** 2 * [2.2, 2.7, 3, 1.75][id],
      k = 0.42 + random() * 0.58;
    const size = Math.ceil(radius);
    for (let j = -size; j <= size; j++)
      for (let a = -size; a <= size; a++) {
        const p = at(x + a, y + j),
          d = (j * j + a * a) / (radius * radius);
        height[p] = Math.max(height[p], k * Math.min(1, (1 - d) * 1.5));
      }
  }
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      const i = at(x, y),
        h = height[i];
      // Alternate the tie direction for perfectly flat grain faces.
      const centre = (x + y) % 2 ? 127.49999 : 127.50001;
      data[i * 4] = Math.round(
        centre + 120 * (height[at(x - 1, y)] - height[at(x + 1, y)]),
      );
      data[i * 4 + 1] = Math.round(
        centre + 120 * (height[at(x, y - 1)] - height[at(x, y + 1)]),
      );
      data[i * 4 + 2] = 196 - 112 * h + 45 * random();
      data[i * 4 + 3] = 54 + 158 * h + 35 * random();
    }
  const map = new T.DataTexture(data, n, n);
  map.wrapS = map.wrapT = T.RepeatWrapping;
  map.generateMipmaps = true;
  map.magFilter = T.LinearFilter;
  map.minFilter = T.LinearMipmapLinearFilter;
  map.anisotropy = 4;
  map.needsUpdate = true;
  return map;
}

export const pavingGLSL = `
  vec4 chips=texture2D(aggregateMap,vMapUv);
  vec4 chipsWide=texture2D(aggregateMap,vec2(x*.67,d*.5));
  vec4 mineral=mix(chips,chipsWide,.37);
  float closeUp=1.-smoothstep(.025,.19,fwidth(d));
  // Tar-sealed repairs have shallower pores and reflect at grazing angles.
  float wandering=.11*sin(d*1.09)+.039*cos(d*3.7)+.12*(scuff-.08);
  float jointDist=abs(x-2.73-wandering);
  float joint=(1.-smoothstep(.009,.022+fwidth(x),jointDist))*smoothstep(.32,.8,sin(.057*d))*closeUp;
  float puddle=wet*smoothstep(.23,.89,.51*sin(.168*d+sin(x*.83))+.32*cos(x*2.18-d*.24)+.17*sin(x*4.7+d*.42)+.21*smoothstep(3.5,5.4,abs(x)));
  float filmDepth=clamp(.18*wet+.73*puddle+.21*wet*tyre,0.,1.);
  float wearStrip=abs(abs(x)-5.42+.04*sin(d*.45));
  float seam=(1.-smoothstep(.009,.028+fwidth(x),wearStrip))*smoothstep(.019,.097,scuff)*closeUp;
  float debris=smoothstep(4.6,6.7,abs(x))*smoothstep(.57,.73,chipsWide.a)*closeUp;
  diffuseColor.rgb*=1.+(mineral.a-.5)*.63+.21*debris-.41*joint-.31*seam;
  diffuseColor.rgb*=mix(vec3(1.),vec3(.73,.76,.79),filmDepth);
  diffuseColor.rgb*=1.-.14*tyre*(1.-paint);
`;

// Use a view-space tangent basis evaluated on the *curved* ribbon. The
// result follows banking and cambers even in rear cameras and reflections.
export const roadNormalsGLSL = `
 vec3 dpX=-dFdx(vViewPosition),dpY=-dFdy(vViewPosition);
 vec2 du=dFdx(vMapUv),dv=dFdy(vMapUv);
 vec3 cx=cross(dpY,normal),cy=cross(normal,dpX);
 vec3 across=cx*du.x+cy*dv.x,forwardRoad=cx*du.y+cy*dv.y;
 float invScale=inversesqrt(max(1.e-12,max(dot(across,across),dot(forwardRoad,forwardRoad))));
 vec2 pitch=(mineral.xy-.5)*(.68-.32*polish)*(1.-.89*filmDepth);
 normal=normalize(normal+(across*pitch.x+forwardRoad*pitch.y)*invScale);
`;
