// Fixed-step inspection recording. This is a visual log, not a frame-rate measurement.
import * as T from 'three'
import {circuit,race,step} from '../src/motacorn/model.js'
import {landscape,dispose} from '../src/motacorn/scene.js'
window.recordPort=async()=>{
 const r=new T.WebGLRenderer({preserveDrawingBuffer:true})
 const camera=new T.PerspectiveCamera(60,16/9,.035,850)
 r.setSize(512,288)
 const g=race(circuit(11),{bike:11,skill:"Ace",laps:3,time:"Night",weather:"Rain",quality:"Low",assist:true})
 const stage=await landscape(g,{})
 for(let i=0;i<244;i++){
   for(let j=0;j<15;j++){
     step(g,{go:true,tuck:true,left:g.p.x>-.65,right:g.p.x< -1.2})
   }
   stage.draw(camera,0,1,false);stage.prepass(r,camera)
   r.render(stage.scene,camera)
   await window.frameOut(i,r.domElement.toDataURL("image/jpeg",.9).split(',')[1])
 }
 dispose(stage.scene);return [g.ticks,g.riders.length,g.p.d]
}
