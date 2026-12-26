import * as T from "three";
// Deform the merged body in local coordinates. The wheel hubs and calipers
// share some of these finishes, but remain on their original suspension.
export function bodyFinish(body, enamel, glass, lip, disc, wheels) {
  const wheelMaterials = new Set();
  for (const wheel of wheels)
    wheel.traverse((node) => {
      if (node.material) wheelMaterials.add(node.material);
    });
  const strikes = { value: new T.Vector4() };
  const panels = { value: new T.Vector4() };
  const sides = { value: 0 };
  for (const mesh of body.children) {
    if (!mesh.isMesh) continue;
    const src = mesh.material;
    const painted = src === enamel,
      windows = src === glass,
      carbon = src === lip;
    const material = wheelMaterials.has(src)
      ? (mesh.material = src.clone())
      : src;
    const previous = material.onBeforeCompile;
    const cache = material.customProgramCacheKey();
    material.customProgramCacheKey = () =>
      cache + "-panels-" + [painted, windows, carbon].join("-");
    material.onBeforeCompile = function (shader, renderer) {
      previous.call(this, shader, renderer);
      shader.uniforms.dents = panels;
      shader.uniforms.strikes = strikes;
      shader.uniforms.roadFilm = sides;
      shader.vertexShader =
        "varying vec3 panelXYZ; varying float bruise; uniform vec4 dents, strikes;\n" +
        shader.vertexShader.replace(
          "#include <begin_vertex>",
          `
       #include <begin_vertex>
       panelXYZ=position;
       float endDent=(position.z>0.?dents.y:dents.x)*smoothstep(1.51,2.22,abs(position.z));
       float sideDent=(position.x>0.?dents.w:dents.z)*smoothstep(.72,1.,abs(position.x))*(1.-smoothstep(.62,1.41,abs(position.z)));
       float offsetX=position.x-(position.z>0.?strikes.y:strikes.x);
       float offsetZ=position.z-(position.x>0.?strikes.w:strikes.z);
       float localEnd=exp(-offsetX*offsetX*4.);
       float localSide=exp(-offsetZ*offsetZ*2.4);
       sideDent*=.6+localSide*.74;
       endDent*=.63+localEnd*.71;
       float buckle=sin(position.y*39.+offsetX*12.+offsetZ*7.);
       transformed.z-=sign(position.z)*endDent*localEnd*(.048+.037*buckle);
       transformed.x-=sign(position.x)*sideDent*localSide*(.036+.022*buckle);
       float fold=1.-smoothstep(.61,1.24,position.y);
       float crumple=sin(36.*position.y+7.*position.x)*sin(position.z*16.+position.x*3.);
       transformed.y+=endDent*endDent*(.051+.044*crumple)*smoothstep(.43,.8,position.y);
       transformed.x-=sign(position.x)*sideDent*sideDent*.045*crumple;
       float crease=.72+.25*cos(position.y*23.+position.x*4.+position.z*6.);
       transformed.x-=sign(position.x)*sideDent*.142*fold*crease;
       transformed.z-=sign(position.z)*endDent*.245*fold*crease;
       transformed.y+=.041*fold*(sideDent+endDent)*sin(12.*position.x+position.z*5.);
       bruise=max(endDent,sideDent)*fold;
     `,
        );
      shader.fragmentShader =
        "varying vec3 panelXYZ; varying float bruise; uniform float roadFilm;\n" +
        shader.fragmentShader.replace(
          "#include <opaque_fragment>",
          `
       vec3 pc=panelXYZ;
       float along=abs(pc.z)>1.6?pc.x:pc.z;
       float grit=fract(sin(dot(floor(vec2(along,pc.y)*vec2(138.,280.)),vec2(47.7,32.43)))*15218.);
       ${
         carbon
           ? `
        vec2 weave = vec2(along+pc.y,along-pc.y)*156.;
        outgoingLight*=.76+.27*smoothstep(-.4,.5,sin(weave.x)*sin(weave.y));
       `
           : ""
       }
       ${
         painted || windows
           ? `
        float droplets=wet*smoothstep(.90,.99,grit)*smoothstep(.38,.84,pc.y);
        outgoingLight+=droplets*(.06+.22*angle);
        float film=roadFilm*(1.-smoothstep(.12,.74,pc.y+.11*grit));
        outgoingLight=mix(outgoingLight,vec3(.19,.116,.065)*(.65+grit),film*.48);
       `
           : ""
       }
       ${
         painted
           ? `
        // Narrow bonnet shut lines and a sill crease follow the actual body.
        float lineDist=abs(abs(pc.x)-.57+.09*(pc.z+1.1));
        float bonnet=(1.-smoothstep(.002,.009,lineDist))*smoothstep(.51,.74,pc.y)*smoothstep(.71,.97,-pc.z);
        outgoingLight*=1.-.73*bonnet;
        float door=abs(abs(pc.z-.024)-(.693+.09*pc.y));
        float shut=(1.-smoothstep(.002,.011,door))*smoothstep(.84,.96,abs(pc.x))*smoothstep(.20,.28,pc.y);
        outgoingLight*=1.-.77*shut;
        outgoingLight+=vec3(.035,.039,.044)*grit*pow(angle,2.);
        float creaseUV=abs(pc.y-.385-.035*pc.z);
        outgoingLight+=vec3(.044)*exp(-creaseUV*90.)*smoothstep(.87,.94,abs(pc.x));
       `
           : ""
       }
       ${
         windows
           ? `
        vec2 hit=vec2(along+.26,pc.y-.84);
        float splitLine=abs(sin(atan(hit.y,hit.x)*6.+sin(length(hit)*36.)*.22+grit*.13));
        float fracture=(1.-smoothstep(.015,.063,splitLine))*(1.-smoothstep(.09,.38,length(hit)));
        outgoingLight+=vec3(.74,.88,.95)*fracture*smoothstep(.07,.26,bruise);
       `
           : ""
       }
       if(bruise>.008){
          float gouge=smoothstep(.11,.58,bruise);
          float foldLight=.65+.35*cos(32.*pc.y+10.*along+6.*bruise);
          outgoingLight*=1.-.48*foldLight*gouge;
          float scars=abs(fract((pc.y+.18*along+.02*sin(along*15.))*18.)-.5);
          outgoingLight+=vec3(.23,.21,.19)*gouge*(1.-smoothstep(.0,.05,scars))*smoothstep(.16,.72,grit);
          float scrape=pc.y+.086*along+.009*sin(along*12.);
          float breakup=.65+.25*sin(along*8.4+pc.y*7.)+.16*cos(along*13.4-pc.y*16.);
          float spot=1.-smoothstep(.04,.95,abs(along+.42-.33*sin(pc.y*8.)));
          float band=breakup*(1.-smoothstep(.004,.142,abs(scrape-.52)+grit*.042))*(.25+.75*spot);
          float flake=smoothstep(.42,.68,bruise)*smoothstep(.5,.89,grit)*band;
          outgoingLight=mix(outgoingLight,vec3(.022,.024,.033),flake);
          float scratch=pow(abs(sin(scrape*128.+.73*grit)),9.);
          float wear=clamp(bruise*3.4,0.,1.);
          outgoingLight*=1.-wear*(.2+.52*band);
          outgoingLight=mix(outgoingLight,vec3(.46,.43,.41),wear*band*(scratch+.32*grit));
       }
       #include <opaque_fragment>
     `,
        );
    };
  }
  return (p, weather) => {
    strikes.value.fromArray(p.gear.strikes);
    panels.value.fromArray(p.gear.panels);
    sides.value = Math.min(
      1,
      Math.max(0, p.d) / (weather === "Dust" ? 300 : 3100),
    );
    disc.emissive
      .setRGB(0.87, 0.075, 0.005)
      .multiplyScalar(Math.max(0, p.tyres.rotor - 185) / 360);
  };
}
