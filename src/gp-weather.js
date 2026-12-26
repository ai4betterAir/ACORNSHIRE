import * as T from "three";

// Match water, distant scenery and window reflections to the same light source.
export function skyShader(shader, sky) {
  Object.assign(shader.uniforms, sky.userData.atmosphere);
  shader.fragmentShader =
    `
 uniform vec3 skyTint, haze, solarDir, solarRGB;
 uniform float wet, veil, amber, daylight;
 vec3 skyGrade(vec3 c){
   float l=dot(c,vec3(.22,.7,.08));
   c=mix(c,vec3(l),wet*.73)*skyTint;
   c+=vec3(.85,.21,.025)*amber*sqrt(l);
   c+=daylight*vec3(.15,.33,.51)*smoothstep(.012,.37,l+.05);
   return mix(c,haze,veil);
 }
 ` + shader.fragmentShader;
}
export function climate(scene, sun, dome, id, road) {
  const sky = dome.material.map,
    hemi = scene.children.find((n) => n.isHemisphereLight);
  const base = {
    color: sun.color.clone(),
    fog: scene.fog.color.clone(),
    density: scene.fog.density,
  };
  const uniforms = (sky.userData.atmosphere = {
    skyTint: { value: new T.Color() },
    solarDir: { value: new T.Vector3() },
    solarRGB: { value: new T.Color() },
    haze: { value: new T.Color() },
    wet: { value: 0 },
    veil: { value: 0 },
    amber: { value: 0 },
    daylight: { value: 0 },
    skyTime: { value: 0 },
  });
  scene.userData.skyLight = uniforms;
  dome.material.onBeforeCompile = (s) => {
    skyShader(s, sky);
    s.vertexShader =
      "varying vec3 skyRay;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nskyRay=position;",
      );
    s.fragmentShader = "varying vec3 skyRay;\n" + s.fragmentShader;
    s.fragmentShader =
      `
      uniform float skyTime;
      float skyHash(vec2 k){return fract(sin(dot(k,vec2(48.91,9.131)))*7431.71);}
      float skyMist(vec2 st){
        vec2 h=floor(st),t=fract(st);t=t*t*(3.-2.*t);
        return mix(mix(skyHash(h),skyHash(h+vec2(1,0)),t.x),
          mix(skyHash(h+vec2(0,1)),skyHash(h+vec2(1)),t.x),t.y);
      }
    ` + s.fragmentShader;
    s.fragmentShader = s.fragmentShader.replace(
      "#include <opaque_fragment>",
      `
        vec2 cloudUV=vec2(cos(vMapUv.x*6.283),sin(vMapUv.x*6.283))*2.1/max(.085,vMapUv.y-.49);
        cloudUV+=vec2(.073,.017)*skyTime;
        float vapor=skyMist(cloudUV)*.57+skyMist(cloudUV*2.4)*.29+skyMist(cloudUV*5.1)*.14;
        float band=smoothstep(.572,.68,vMapUv.y)*smoothstep(.14,.54,outgoingLight.b+.28*amber);
        outgoingLight=skyGrade(mix(outgoingLight,vec3(.94,.94,.95),band*.43*smoothstep(.46,.82,vapor)));
        vec3 toward=normalize(skyRay);
        float disk=distance(toward,solarDir);
        float bloom=1.-.8*smoothstep(.46,.79,vapor)*band;
        float horizon=exp(-abs(toward.y)*7.);
        outgoingLight=mix(outgoingLight,haze,.13*horizon*(1.-veil));
        outgoingLight+=solarRGB*bloom*(.39*exp(-disk*3.7)+1.83*exp(-disk*21.)+3.1*(1.-smoothstep(.016,.021,disk)));
        outgoingLight+=vec3(1.,.39,.092)*horizon*amber*.27*exp(-disk*1.8);
        #include <opaque_fragment>`,
    );
  };
  let last;
  // Resolve both endpoints using the circuit lighting, then interpolate in linear colour.
  function capture() {
    return [
      sun.color,
      hemi.color,
      hemi.groundColor,
      scene.fog.color,
      uniforms.skyTint.value,
      uniforms.haze.value,
    ]
      .map((c) => c.clone())
      .concat([
        sun.intensity,
        hemi.intensity,
        scene.environmentIntensity,
        scene.fog.density,
        road.roughness,
        uniforms.wet.value,
        uniforms.amber.value,
        uniforms.daylight.value,
        uniforms.veil.value,
      ]);
  }
  const blend = (a, b, x) =>
    a.map((v, i) => (i < 6 ? v.clone().lerp(b[i], x) : v + (b[i] - v) * x));
  function set(a) {
    [
      sun.color,
      hemi.color,
      hemi.groundColor,
      scene.fog.color,
      uniforms.skyTint.value,
      uniforms.haze.value,
    ].forEach((c, i) => c.copy(a[i]));
    [
      sun.intensity,
      hemi.intensity,
      scene.environmentIntensity,
      scene.fog.density,
      road.roughness,
      uniforms.wet.value,
      uniforms.amber.value,
      uniforms.daylight.value,
      uniforms.veil.value,
    ] = a.slice(6);
  }
  let current, states, cycleWeather, cycleStates;
  scene.userData.lamps ??= { value: 0 };

  return function apply({ time, weather, front }, seconds = 0, distance = 0) {
    if (!front && time === "Day to night") {
      if (cycleWeather !== weather) {
        cycleWeather = weather;
        cycleStates = ["Day", "Sunset", "Night"].map((t) => {
          const power = apply({ time: t, weather }, seconds);
          return [capture(), power];
        });
      }
      last = null;
      uniforms.skyTime.value = seconds;
      const j = distance < 0.5 ? 0 : 1,
        u = 2 * distance - j,
        f = u * u * (3 - 2 * u);
      const [a, k] = cycleStates[j],
        [b, l] = cycleStates[j + 1];
      set(blend(a, b, f));
      return k + (l - k) * f;
    }
    if (front) {
      const { event, mix, sun: progress } = front;
      if (current !== event) {
        current = event;
        states = [event.time, event.finish].flatMap((t) =>
          [event.weather, event.front].map((w) => {
            const power = apply({ time: t, weather: w }, seconds);
            return [capture(), power];
          }),
        );
      }
      last = null;
      uniforms.skyTime.value = seconds;
      const at = (k) => blend(states[k][0], states[k + 1][0], mix);
      set(blend(at(0), at(2), progress));
      const power = (k) => states[k][1] * (1 - mix) + states[k + 1][1] * mix;
      return power(0) * (1 - progress) + power(2) * progress;
    }
    uniforms.skyTime.value = seconds;
    const quay = id === 3,
      night = time === "Night" || (time === "Circuit" && quay);
    const rain = weather === "Rain",
      dust = weather === "Dust",
      mist = weather === "Mist",
      sunset = time === "Sunset";
    const strength = night ? 1 : rain ? 0.68 : sunset || mist ? 0.39 : 0;
    const key = time + weather;
    if (key === last) return strength;
    last = key;
    uniforms.wet.value = +rain;
    uniforms.amber.value = sunset ? (quay ? 0.94 : 0.54) : 0;
    uniforms.daylight.value = quay && !night ? 1 : 0;
    uniforms.veil.value = mist ? 0.91 : dust ? 0.48 : rain ? 0.39 : 0;
    const tint = uniforms.skyTint.value;
    tint.set(
      night ? (quay ? 0xffffff : 0x42578c) : sunset ? 0xf69278 : 0xffffff,
    );
    if (rain) tint.multiplyScalar(0.64);
    if (quay && !night) tint.multiplyScalar(2.15);
    sun.color.copy(base.color);
    if (time !== "Circuit")
      sun.color.set(night ? 0x9dbcff : sunset ? 0xffab69 : 0xfff4df);
    if (rain || mist) sun.color.lerp(new T.Color(0xd2e9ff), 0.72);
    sun.intensity =
      (night ? 1.22 : sunset ? 3.09 : 3.44) * (rain ? 0.49 : mist ? 0.61 : 1);
    hemi.color.set(night ? 0x899afc : sunset ? 0xffc49a : 0xe5f4ff);
    hemi.groundColor.set(night ? 0x553863 : 0xcbb6a0);
    hemi.intensity = night ? (quay ? 1.22 : 0.82) : rain ? 1.84 : 1.22;
    scene.environmentIntensity = night
      ? quay
        ? 1.04
        : 0.51
      : rain
        ? 1.05
        : 1.59;
    const fog = scene.fog;
    fog.color.copy(base.fog);
    if (time !== "Circuit")
      fog.color.set(night ? 0x19294f : sunset ? 0xf99c76 : 0xb7d6e2);
    if (dust || mist || rain)
      fog.color
        .set(dust ? 0xd59964 : mist ? 0xd5dfeb : 0x869cad)
        .multiplyScalar(night ? 0.115 : 1);
    uniforms.haze.value.copy(fog.color);
    fog.density = mist ? 0.019 : dust ? 0.0105 : rain ? 0.008 : base.density;
    road.roughness = rain ? 0.28 : quay && night ? 0.42 : 0.81;
    return strength;
  };
}

// A camera-relative volume of streaks and a plume behind each rear axle.
// The GPU advances each particle from its seed, without per-frame buffer uploads.
function particles(count, rain) {
  const g = new T.InstancedBufferGeometry();
  const quad = new T.PlaneGeometry(1, 1);
  g.index = quad.index;
  g.setAttribute("position", quad.attributes.position);
  const seeds = new Float32Array(count * 4);
  for (let i = 0; i < seeds.length; i++) seeds[i] = Math.random();
  g.setAttribute("seed", new T.InstancedBufferAttribute(seeds, 4));
  const m = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    forceSinglePass: true,
    uniforms: {
      seconds: { value: 0 },
      speed: { value: 0 },
      tint: { value: new T.Color() },
      opacity: { value: 0 },
    },
    vertexShader: `
   attribute vec4 seed;
   uniform float seconds,speed;
   varying vec2 uvp;varying float fade;
   void main(){
     uvp=position.xy*2.;
     ${
       rain
         ? `
     float z=1.+mod(31.*seed.z-seconds*4.,31.);
     float x=(seed.x-.5)*46.;
     float y=mod(seed.y*18.-seconds*(10.+6.*seed.w),18.)-9.;
     vec4 v=vec4(x+.075*y,y,-z,1.);
     v.xy+=vec2(position.x*(.009+z*.0009)+position.y*(.039+x*.015*speed),position.y*(.24+seed.w*.36));
     fade=(.32+.68*seed.w)*smoothstep(1.,4.,z);
     `
         : `
     float t=fract(seed.x+seconds*(1.09+.57*seed.z));
     vec3 local=vec3((seed.y<.5?-1.:1.)*(.9+t*(seed.z-.18)*1.4),.13+t*(.18+seed.w*.89),1.53+t*(2.+speed*7.4));
     local.x+=.65*t*sin(t*6.+seed.w*19.);local.y+=.63*t*t; vec4 v=modelViewMatrix*vec4(local,1.);
     v.xy+=position.xy*(.24+t*1.38)*(.55+seed.z);
     fade=smoothstep(0.,.15,t)*(1.-t);
     `
     }
     gl_Position=projectionMatrix*v;
   }`,
    fragmentShader: `
    uniform vec3 tint;uniform float opacity;
    varying vec2 uvp; varying float fade;
    void main(){
     float k=max(0.,1.-dot(uvp,uvp));
     gl_FragColor=vec4(tint,k*k*fade*opacity);
     #include <colorspace_fragment>
    }`,
  });
  const mesh = new T.Mesh(g, m);
  mesh.frustumCulled = false;
  mesh.renderOrder = rain ? 80 : 60;
  return mesh;
}
export function weatherFX(scene, id) {
  const drops = particles(4100, true),
    plumes = Array.from({ length: 4 }, () => particles(108, false));
  scene.add(drops, ...plumes);
  // Ejected sparks from the struck side accelerate downwards and fade quickly.
  const vertices = new Float32Array(24 * 6);
  const lines = new T.BufferGeometry();
  const streaks = new T.BufferAttribute(vertices, 3);
  lines.setAttribute("position", streaks);
  const sparks = new T.LineSegments(
    lines,
    new T.LineBasicMaterial({
      color: 0xffd379,
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
    }),
  );
  sparks.frustumCulled = false;
  scene.add(sparks);
  return (players, fleet, options, menu, seconds, night, viewer) => {
    const rain = options.weather === "Rain",
      dust = options.weather === "Dust";
    const strike = viewer.gear.shock;
    sparks.visible =
      !menu && options.motion && strike > 0.025 && options.camera !== "Cockpit";
    if (sparks.visible) {
      const zone = viewer.gear.zone;
      const obj = fleet[players.indexOf(viewer)].root;
      sparks.position.copy(obj.position);
      sparks.quaternion.copy(obj.quaternion);
      sparks.material.opacity = Math.min(1, strike * 2.8);
      for (let j = 0; j < 24; j++) {
        const a = j * 2.4;
        const life = (seconds * 4 + j * 0.618) % 1;
        for (let k = 0; k < 2; k++) {
          const t = life + 0.07 * k;
          const x = zone < 2 ? 0.76 * Math.sin(a) : zone === 3 ? 1.09 : -1.09;
          streaks.setXYZ(
            2 * j + k,
            x + t * 0.85 * Math.cos(a),
            Math.max(0.1, 0.34 + t * (1.2 + Math.sin(a)) - 1.6 * t * t),
            (zone === 0 ? -2.1 : zone === 1 ? 2.1 : 0) +
              t * (2.72 + 0.88 * Math.sin(a)),
          );
        }
      }
      streaks.needsUpdate = true;
    }
    const density = { Economy: 0.32, Balanced: 0.68, High: 1, Auto: 0.78 }[
      options.quality
    ];
    const set = (mesh, count, speed, colour, opacity) => {
      mesh.geometry.instanceCount = Math.round(count * density);
      const u = mesh.material.uniforms;
      u.seconds.value = seconds;
      u.speed.value = speed;
      u.tint.value.set(colour);
      u.opacity.value = opacity;
    };
    const rainRate = options.front?.rain ?? Number(rain);
    drops.visible = rainRate > 0.015;
    if (drops.visible)
      set(
        drops,
        4100 * rainRate,
        viewer.v / 65,
        0xe1f4ff,
        (night ? 0.49 : 0.68) * Math.sqrt(rainRate),
      );
    plumes.forEach((mesh, i) => {
      const p = players[i];
      const smoke =
        p &&
        !rain &&
        !dust &&
        (p.gear.sliding || p.slip > 0.41 || (p.tyres.rotor > 460 && p.brake));
      const chips = p?.gear.shock || 0;
      mesh.visible =
        !!p &&
        !menu &&
        fleet[i].root.visible &&
        p.v > 4 &&
        (chips > 0.18 ||
          smoke ||
          rain ||
          dust ||
          Math.abs(p.x) > 5.21 ||
          (id === 2 && p.brake));
      if (!mesh.visible) return;
      mesh.position.copy(fleet[i].root.position);
      mesh.quaternion.copy(fleet[i].root.quaternion);
      set(
        mesh,
        108,
        p.v / 65,
        chips > 0.18
          ? 0xffb45a
          : smoke
            ? 0xc8cbd1
            : rain
              ? 0xdceaff
              : id === 2 || dust
                ? 0xd79960
                : 0xc9b18c,
        (smoke
          ? Math.min(0.49, 0.09 + p.slip * 0.29 + Math.abs(p.gear.yaw))
          : Math.min(0.27, p.v * 0.005)) * (night ? 0.69 : 1),
      );
    });
  };
}
