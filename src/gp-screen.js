import * as T from "three";
import { part } from "./gp-parts.js";
// Camera-space drops slide at different rates and clear on each wiper pass.
export function windscreen(cabin) {
  const uniforms = {
    clock: { value: 0 },
    wetness: { value: 0 },
    a: { value: 1 },
    blade: { value: 0 },
    pivot: { value: 0 },
    radius: { value: 1 },
  };
  const material = new T.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    vertexShader: `varying vec2 st;
 void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying vec2 st;
 uniform float clock,wetness,a,blade,pivot,radius;
 float hash(vec2 uv){return fract(sin(dot(uv,vec2(13.57,68.33)))*17734.25);}
 float drops(vec2 uv,float freq){
  vec2 v=uv*freq;
  float n=hash(vec2(floor(v.x),.227));
  v.y+=clock*(.15+n*n*1.52);v.x+=.025*sin(v.y*2.5+n*7.);
  vec2 id=floor(v);
  float r=hash(id);
  vec2 q=fract(v)-.28-.44*vec2(r,hash(id+1.));
  q.y*=.75;
  float norm=length(q)/(.07+r*.101);
  return (.62*exp(-abs(norm-.82)*10.)+.9*exp(-dot(q-.047,q-.047)*630.)) * smoothstep(.48,.97,r);
 }
 void main(){
  vec2 p=vec2((st.x*2.-1.)*a,st.y*2.-1.);
  if(p.y<-.43)discard;
  vec2 v=p-vec2(pivot,-.614);
  float theta=atan(v.y,v.x);
  float cleared=1.;
  if(blade>.0&&theta>.061&&theta<1.821&&length(v)<radius){
    float sweep=acos(clamp(1.-(theta-.061)/.88,-1.,1.));
    float age=min(mod(clock*5.3-sweep,6.283),mod(clock*5.3+sweep,6.283));
    cleared=smoothstep(.25,4.4,age);
  }
  float alpha=(drops(p,18.)+.7*drops(p*1.07+.235,33.))*wetness*cleared;
  gl_FragColor=vec4(.78,.91,1.,min(.7,alpha*.63)*smoothstep(-.43,-.27,p.y));
 }`,
  });
  const layer = part(cabin, new T.PlaneGeometry(2, 2), material, 0, 0, -1.02);
  layer.renderOrder = 95;
  return (p, options, seconds, aspect, wiper) => {
    const wet = options.front?.rain ?? Number(options.weather === "Rain");
    layer.visible = p.car !== 3 && wet > 0.015;
    layer.scale.set(aspect * 1.02, 1.02, 1);
    uniforms.a.value = aspect;
    uniforms.wetness.value = wet;
    uniforms.clock.value = seconds;
    uniforms.blade.value = wiper.visible ? 1 : 0;
    uniforms.pivot.value = wiper.position.x;
    uniforms.radius.value = wiper.scale.x * 1.086;
  };
}
