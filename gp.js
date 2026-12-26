(()=>{var ml=["cards","runs"];function ko(i,t){return new Promise((e,n)=>{let s=indexedDB.open("shire.gp.replays",1);s.onupgradeneeded=()=>ml.forEach(r=>s.result.createObjectStore(r)),s.onerror=()=>n(s.error),s.onsuccess=()=>{let r=s.result,o=r.transaction(ml,i),a=t(...ml.map(l=>o.objectStore(l)));o.oncomplete=()=>{r.close(),e(a.result)},o.onabort=()=>{r.close(),n(o.error)}}})}async function gu(i,t){let e=new Blob([JSON.stringify(t)],{type:"application/json"}),n=typeof CompressionStream=="function"&&typeof DecompressionStream=="function",s=n?await new Response(e.stream().pipeThrough(new CompressionStream("gzip"))).blob():e;return ko("readwrite",(r,o)=>(r.put({...i,bytes:s.size},i.id),o.put({data:s,zipped:n},i.id)))}async function xu(i){let{data:t,zipped:e}=await ko("readonly",(s,r)=>r.get(i)),n=e?t.stream().pipeThrough(new DecompressionStream("gzip")):t.stream();return new Response(n).json()}function vu(i){return ko("readwrite",(t,e)=>(t.delete(i),e.delete(i)))}var yu=()=>ko("readonly",i=>i.getAll()),_u="shire.gp.career.1";function Mu(){let i={starts:0,wins:0,podiums:0,metres:0,stops:0,drift:0,speed:0};try{let t=JSON.parse(localStorage.getItem(_u));for(let e in i)Number.isFinite(t?.[e])&&t[e]>=0&&(i[e]=t[e])}catch{}return i}function Ap(i,t,e){return{starts:i.starts+1,wins:i.wins+ +(e===1),podiums:i.podiums+ +(e<=3),metres:i.metres+t.d,stops:i.stops+(t.pit?.stops||0),drift:Math.max(i.drift,t.gear.best),speed:Math.max(i.speed,t.peak)}}function bu(i,t){try{localStorage.setItem(_u,JSON.stringify(Ap(Mu(),i,t)))}catch{}}function Su(i,t){let e=Mu(),n=i.endurance.reduce((a,l)=>a+l,0),s=[["Finishes",e.starts],["Wins",e.wins],["Podiums",e.podiums],["Distance",(e.metres/1e3).toFixed(1)+" km"],["Best drift",Math.floor(e.drift)+" m"],["Pit stops",e.stops]],r=[["First win",e.wins>0],["100 km",e.metres>=1e5],["Cup winner",i.completed>=32],["Endurance",t]],o='<svg viewBox="0 0 40 40" width="32" height="32" aria-hidden="true"><path fill="currentColor" d="M10 4h20v7q0 11-8 14v6l7 2v3H11v-3l7-2v-6q-8-3-8-14Z"/><path fill="none" stroke="currentColor" stroke-width="3" d="M11 8H4q0 11 11 11M29 8h7q0 11-11 11"/><path fill="#192f48" d="m20 8 1.65 3.3 3.6.55-2.62 2.54.62 3.61L20 16.3 16.75 18l.62-3.61-2.62-2.54 3.6-.55Z"/></svg>';return'<div class="scoreLine">Cup '+i.completed+"/32 &nbsp; \xB7 &nbsp; Endurance "+n+'/40</div><div class="cups">'+r.map(([a,l])=>'<div class="'+(l?"earned":"locked")+'" aria-label="'+a+(l?" earned":" locked")+'">'+o+a+"</div>").join("")+'</div><div class="career">'+s.map(([a,l])=>"<div><b>"+l+"</b>"+a+"</div>").join("")+'</div><small>Solo totals since this update \xB7 saved on this browser</small><h3>Saved replays</h3><div id="savedFilms">Loading\u2026</div>'}function wu(i){if(!i.startsWith("data:image/webp;"))throw Error("WebP encoding unavailable");let t=Uint8Array.from(atob(i.split(",")[1]),n=>n.charCodeAt(0)),e=new DataView(t.buffer);for(let n=12;n+8<=t.length;){let s=e.getUint32(n+4,!0);if(e.getUint32(n)===1448097824&&s>=10&&n+8+s<=t.length)return t.subarray(n+8,n+8+s);n+=8+s+s%2}throw Error("Expected a lossy WebP frame")}function gl(i){let t=[i&255];for(;i=Math.floor(i/256);)t.unshift(i&255);return Uint8Array.from(t)}function yn(i,...t){let e=new Blob(t),n=e.size,s=1;for(;n>=2**(7*s)-1;)s++;return new Blob([gl(i),gl(n+2**(7*s)),e])}var vn=(i,t)=>yn(i,gl(t));function Tu(i,t,e,n){if(!i.length||n*i.length>32e3)throw Error("Invalid clip length");let s=new ArrayBuffer(8);new DataView(s).setFloat64(0,n*i.length);let r=yn(440786851,vn(17030,1),vn(17143,1),vn(17138,4),vn(17139,8),yn(17026,"webm"),vn(17031,2),vn(17029,2)),o=yn(357149030,vn(2807729,1e6),yn(19840,"Coastline GP"),yn(22337,"Coastline GP"),yn(17545,s)),a=yn(374648427,yn(174,vn(215,1),vn(29637,1),vn(131,1),yn(134,"V_VP8"),vn(2352003,n*1e6),yn(224,vn(176,t),vn(186,e)))),l=i.map((h,f)=>{let p=f*n;return yn(163,new Uint8Array([129,p>>8,p&255,128]),h)}),c=yn(524531317,vn(231,0),...l);return new Blob([r,yn(408125543,o,a,c)],{type:"video/webm"})}function Eu(i,t,e,n,s,r){let o=document.createElement("canvas"),a=o.getContext("2d",{alpha:!1,willReadFrequently:!0}),l=!1,c,h=[],f=0,p=50,d=!!a&&o.toDataURL("image/webp",.84).startsWith("data:image/webp;");t.disabled=!d,t.textContent=d?"Video":"No video",t.title=d?"Export up to 30 seconds. Stop to download.":"Video needs a browser with WebP canvas export";function g(){if(l){clearTimeout(c),l=!1,t.textContent="Video";try{if(h.length<2){e("Play a longer clip to save video");return}let m=Tu(h,o.width,o.height,p),u=document.createElement("a");u.href=URL.createObjectURL(m),u.download="Coastline-GP-"+Date.now()+".webm",u.click(),setTimeout(()=>URL.revokeObjectURL(u.href),6e4),e("Video ready \xB7 "+(h.length*p/1e3).toFixed(1)+" s")}finally{h=[],r()}}}function v(){if(!l)return;let m=performance.now();try{let u=n(h.length?p/1e3:0),{width:_,height:M}=o,y=Math.min(_/i.width,M/i.height),x=i.width*y,b=i.height*y;a.fillStyle="#081320",a.fillRect(0,0,_,M),a.drawImage(i,(_-x)/2,(M-b)/2,x,b);let w=wu(o.toDataURL("image/webp",.84));if(h.push(w),f+=w.length,t.textContent="\u25A0 Stop \xB7 "+(h.length*p/1e3).toFixed(1)+" s",u||h.length*p>=3e4||f>56e6)return g();c=setTimeout(v,Math.max(0,p-(performance.now()-m)))}catch{l=!1,h=[],r(),t.textContent="Video",e("Video unavailable in this browser")}}return t.onclick=()=>{if(l)return g();s();let m=Math.min(1,1024/Math.max(i.width,i.height));o.width=Math.max(2,2*Math.round(i.width*m/2)),o.height=Math.max(2,2*Math.round(i.height*m/2)),f=0,l=!0,e("Exporting \xB7 Stop to download"),v()},{stop:g,get active(){return l}}}function xl(i=3600,t=[]){let e=t,n=.08;function s(o,a,l,c,h=!1){let f=e[e.length-1];f&&o-f.t<n&&!h||(f?.t===o&&e.pop(),e.length>=i&&(e=e.filter((p,d)=>!(d%2)),n*=2),e.push({t:o,weather:l,time:c,players:a.map(({splits:p,lapBoosts:d,kit:g,...v})=>({...v,gear:{...v.gear,strikes:[...v.gear.strikes],panels:[...v.gear.panels]},tyres:{...v.tyres},suspension:{...v.suspension,stroke:[...v.suspension.stroke],velocity:void 0,road:[...v.suspension.road]},pit:v.pit&&{...v.pit}}))}))}function r(o){let a=0,l=e.length-1;for(;l-a>1;){let g=l+a>>1;e[g].t<=o?a=g:l=g}let c=e[a],h=e[l];if(o<=c.t)return c;if(o>=h.t)return h;let f=(o-c.t)/(h.t-c.t),p=(g,v)=>g+f*(v-g),d=c.players.map((g,v)=>{let m=h.players[v],u={...g,suspension:{...g.suspension},gear:{...g.gear}};for(let _ of["x","d","v","dx","turn","throttle","slip"])u[_]=p(g[_],m[_]);for(let _ of["roll","pitch","heave","yaw"])u.suspension[_]=p(g.suspension[_],m.suspension[_]);u.suspension.road=g.suspension.road.map((_,M)=>p(_,m.suspension.road[M]));for(let _ of["yaw","rearSlipDistance"])u.gear[_]=p(g.gear[_],m.gear[_]);return u});return{...c,t:o,players:d}}return{capture:s,read:r,get frames(){return e},get duration(){return e[e.length-1]?.t||0},get size(){return e.length}}}function Au(i,t,e,n,s,r,o){let a=Y=>document.getElementById(Y),l=i.duration,c=Math.max(0,l-8),h=["Cinema","Chase","Front","High"],f=0,p=c,d=0,g=.5,v=!1,m=!1,u,_,M=a("scrub"),y=a("playFilm"),x=a("filmCam"),b=a("filmSpeed");a("replay").hidden=!1,M.max=l;let w=a("orbit"),E=a("elevation"),S=a("distance"),T,R=Y=>{clearTimeout(T),a("filmMessage").textContent=Y,T=setTimeout(()=>a("filmMessage").textContent="",3200)},C=a("keepFilm");C.disabled=!r,C.textContent=r?"Save replay":"Saved",C.onclick=async()=>{C.disabled=!0,C.textContent="Saving\u2026";let Y=C.onclick;try{await r(),C.onclick===Y&&(C.textContent="Saved",R("Saved in My races"))}catch{C.onclick===Y&&(C.disabled=!1,C.textContent="Retry save",R("Check free space and browser storage"))}},a("results").textContent=o?"My races":"Results";let N=Eu(a("road"),a("video"),R,Y=>(p=Math.min(l,p+g*Y),D(),p>=l),()=>{L(!1),p>=l-.25&&(p=0),a("filmTools").inert=!0,a("filmDriver").disabled=!0},()=>{a("filmTools").inert=!1,a("filmDriver").disabled=!1});function D(){let Y=n?Math.max(0,Math.min(1,(p-c)/8)):0,it=m?[+w.value,+E.value,+S.value]:[[.46+2.15*Y*Y*(3-2*Y),1.67+.87*Math.cos(Y*Math.PI),6.32],[.04,2.49,7.34],[2.83,1.31,6.72],[.31,5.27,5.35]][d],[dt,It,Dt]=it,Ft=i.read(p);return t(Ft,{yaw:dt,y:It,range:Dt,time:p,focus:f}),a("filmDriver").textContent="Car "+(f+1)+" / "+Ft.players.length,M.value=p,a("filmTime").textContent=s(p)+" / "+s(l),a("filmSpeedo").textContent=Math.round(Ft.players[f].v*3.6)+" km/h",b.textContent=g+"\xD7",x.textContent=h[d],it}function L(Y){Y||N.stop(),cancelAnimationFrame(u),v=Y,_=performance.now(),y.textContent=Y?"Pause":"Play",Y&&(u=requestAnimationFrame(U))}function U(Y){p=Math.min(l,p+g*Math.max(0,Y-_)/1e3),_=Y,D(),p>=l?L(!1):u=requestAnimationFrame(U)}function z(Y){if(Y){L(!1);let it=D();w.value=it[0],E.value=it[1],S.value=it[2]}m=Y,a("clipTools").hidden=Y,a("photoTools").hidden=!Y,a("filmTools").hidden=Y,a("filmLabel").textContent=Y?"PHOTO MODE":"RACE REPLAY",D()}function F(){if(N.active){L(!1);return}clearTimeout(T),a("filmMessage").textContent="",L(!1),a("replay").hidden=!0,removeEventListener("keydown",$);for(let Y of a("replay").querySelectorAll("input,button"))Y.onclick=Y.oninput=null;e()}function $(Y){Y.code==="Escape"&&(Y.preventDefault(),m?z(!1):F())}addEventListener("keydown",$),a("results").onclick=F,a("filmDriver").onclick=()=>{f=(f+1)%i.read(0).players.length,D()},y.onclick=()=>{p>=l&&(p=0),L(!v)},M.oninput=()=>{L(!1),p=+M.value,D()},b.onclick=()=>{g=g===2?.25:g*2,D()},x.onclick=()=>{d=(d+1)%h.length,D()},a("whole").onclick=()=>{p=0,g=1,d=1,D(),L(!0)},a("finale").onclick=()=>{p=c,g=.5,d=0,D(),L(!0)},a("photo").onclick=()=>z(!0),a("backFilm").onclick=()=>z(!1);for(let Y of[w,E,S])Y.oninput=D;return a("saveShot").onclick=()=>{D(),a("road").toBlob(Y=>{if(!Y)return;let it=document.createElement("a");it.download="Coastline-GP-"+Math.round(p*1e3)+".png",it.href=URL.createObjectURL(Y),it.click(),setTimeout(()=>URL.revokeObjectURL(it.href),3e4)},"image/png")},z(!1),L(n),D}var zo=[{track:0,title:"Beacon relay",laps:4,place:3,weather:"Clear",front:"Rain",time:"Day",finish:"Sunset"},{track:9,title:"Autumn ascent",laps:4,place:3,weather:"Mist",front:"Clear",time:"Day",finish:"Sunset"},{track:10,title:"Redgum marathon",laps:5,place:2,weather:"Clear",front:"Dust",time:"Sunset",finish:"Night"},{track:11,title:"Harbour six",laps:6,place:1,weather:"Clear",front:"Rain",time:"Sunset",finish:"Night"}].map((i,t)=>({...i,id:-2-t,goal:(i.place===1?"Win":i.place===2?"Top two":"Podium")+" \xB7 1 pit stop"})),br=i=>zo[-2-i],Cu=i=>[0,10,7,5,3][i]||0;function Ru(i,t,e,n){if(!br(t)||!n.done||!n.pit?.stops)return!1;let s=-t-2;return i[s]=Math.max(i[s],Cu(e)),e<=br(t).place}function Vo(i){return zo.every((t,e)=>i[e]>=Cu(t.place))}var is=i=>(i=Math.max(0,Math.min(1,i)),i*i*(3-2*i));function Go(i,t,e){let n=i.front==="Rain",s=is((t-14)/14)*(1-is((t-i.laps*21)/22)),r={},o=e[i.weather],a=e[i.front];for(let c in o)r[c]=o[c]+(a[c]-o[c])*s;r.rain=n?s:0,r.dust=i.front==="Dust"?s:0;let l=is(t/(i.laps*29));return{mix:s,road:r,sun:l,rain:r.rain,weather:s>.5?i.front:i.weather,time:l>.63?i.finish:i.time,event:i}}function vl(){return{stops:0,phase:"road",remaining:0,target:0,wear:0,tyre:"Road",choice:"Auto",exit:0}}function yl(i,t,e,n=0){let s=i.pit;if(!s||s.phase!=="road"||i.done)return!1;let r=t*(Math.floor((i.d+165+n*8)/t)+1);return r>=e?!1:(s.target=r-29-n*8,s.line=r,s.slot=n,s.phase="booked",!0)}function Iu(i,t,e){let n=i.pit;if(!n||i.done)return!1;if(n.exit=Math.max(0,n.exit-e),n.phase==="road"||n.phase==="booked"){if(n.wear=Math.min(1,n.wear+i.v*e*(1+.9*i.slip+(i.brake?.45:0))/12500),n.phase==="road"||n.target-i.d>126)return!1;n.phase="in",n.v=i.v,n.x=i.x,n.distance=n.target-i.d,n.line=n.target+29+n.slot*8,n.entry=i.d,n.approach=Math.min(66,n.distance-28),n.duration=2*n.approach/(Math.max(14,i.v)+14),n.clock=0,i.accel=0,i.boost=i.hit=i.turn=i.dx=i.slip=i.contact=0,i.gear.yaw=i.gear.rate=i.gear.pressure=i.gear.chain=0,i.gear.sliding=!1}if(n.phase==="in"){if(n.clock+=e,i.throttle=0,i.brake=!0,n.clock<n.duration){let a=n.clock/n.duration;return i.v=Math.max(n.v,14)*(1-a)+14*a,i.d=n.entry+n.clock*(Math.max(n.v,14)+i.v)*.5,i.x=n.x+(4.64-n.x)*is((i.d-n.entry)/n.approach),!0}i.x=4.64;let s=(n.distance-n.approach-14)/14,r=n.clock-n.duration,o=Math.min(2,Math.max(0,r-s));return i.v=14-7*o,i.d=n.entry+n.approach+14*Math.min(s,r)+o*(14-3.5*o),o>=2&&(i.d=n.target,n.phase="service",n.remaining=5,n.fit=n.choice==="Auto"?t.rain>.35||t.grip<=.75?"Wet":"Road":n.choice),!0}return n.phase==="out"?(i.v=Math.min(14,i.v+8*e),i.d+=i.v*e,i.x=4.64-2.82*is((i.d-n.line+17)/13),i.throttle=.5,i.d>=n.line-4&&(n.phase="road",n.exit=2),!0):(n.remaining=Math.max(0,n.remaining-e),n.remaining||(n.phase="out",n.exit=2,n.stops++,n.wear=0,n.tyre=n.fit,i.gear.damage=0,i.gear.panels.fill(0),i.gear.strikes.fill(0),i.gear.shock=0,i.tyres.temperature=55,i.tyres.rotor=75,i.tyres.fade=0,i.tyres.ratio=1,i.brake=!1,i.accel=0),!0)}function Pu(i,t){let e=i.pit;if(!e)return 1;let n=t.rain??(t.grip<=.75?1:0);return(1-.165*e.wear**1.6)*(e.tyre==="Wet"?.93+.185*n:1-.038*n)}function Du(i,t){let e=t-i.d%t;if(e>112||e<7||i.d<0)return;let n=5.8-4.57*is((112-e)/26)*is((e-7)/10);i.x>n&&(i.x=n,i.dx=Math.min(0,i.dx))}var _l=i=>{let t=Math.max(0,Math.min(1,i));return t*t*(3-2*t)};function Lu(i,t){let e=.51*Math.sin(.168*t+Math.sin(i*.83))+.32*Math.cos(i*2.18-t*.24)+.17*Math.sin(i*4.7+t*.42)+.21*_l((Math.abs(i)-3.5)/1.9);return _l((e-.23)/.66)}function Uu(i,t,e=1/0){let n=t.rain??(t.grip<.75?1:0);if(!n||i.v<26)return 0;let s=e===1/0?i.d:(i.d%e+e)%e;return .5*(Lu(i.x-.81,s)+Lu(i.x+.81,s))*n*_l((i.v-26)/29)*(i.pit?.tyre==="Wet"?.36:1)}var Cp=new Set([2,5,8,11]),Rp=new Set([1,4,7,10]);function Nu(){return{temperature:46,plane:0,rotor:40,grip:1,fade:0,water:0,downforce:0,ratio:1,shift:0}}var Sr=(i,t,e)=>Math.max(t,Math.min(e,i));function Fu(i,t,e,n,s,r){let o=i.tyres,a=Cp.has(i.car),l=Rp.has(i.car),c=t.rain!=null?t.rain>.4:t.grip<.75,h=t.dust!=null?t.dust>.55:t.grip>.8&&t.grip<.85,f=i.v,p=f*f,d=Math.min(1.4,Math.abs(e*p+1.5*i.dx)/25),g=i.brake?Math.min(1,f/15):0,v=(g*.84+d*.78+Math.min(1,i.slip)*2.2+.29*i.throttle)*Math.min(1,f/19),m=c?15:h?31:21,u=(.013+26e-5*f)*(c?1.8:1);o.temperature=Sr(o.temperature+n*(v*2.37-(o.temperature-m)*u),m,127),o.rotor=Sr(o.rotor+n*(g*f*3.2-(o.rotor-m)*(.059+f*.002)*(c?1.37:1)),m,821),o.fade=Sr((o.rotor-(a?520:382))/790,0,.24);let _=a?74:l?54:64,M=Sr(Math.abs(o.temperature-_)-13,0,69)*.0019;o.downforce=p*(a?3e-5:l?6e-6:16e-6),o.water=c?Sr((f-23)/42,0,1)*(Math.abs(i.x)>5.12?.138:.043)*(l?.65:1):0,o.grip=1-M-o.water+o.downforce+(h&&l?.042:0);let y=Uu(i,t,r);o.plane+=(y-o.plane)*(1-Math.exp(-n*(y>o.plane?12:4.2))),o.grip*=Pu(i,t)*(1-o.plane*.34);let x=[.205,.352,.51,.68,.843,1.12].findIndex(w=>f<=s*w),b=x<0?6:x+1;o.shift=Math.max(0,o.shift-n),b>o.ratio&&i.throttle>.4&&(o.shift=a?.046:.092),o.ratio=b}var xi=(i,t,e)=>Math.min(e,Math.max(t,i));function Bu(){return{yaw:0,rate:0,pressure:0,sliding:!1,chain:0,best:0,damage:0,shock:0,zone:0,panels:[0,0,0,0],strikes:[0,0,0,0],heat:0,rearSlipDistance:0}}function Ou(i,t,e,n,s,r){let o=i.gear;o.shock=Math.max(0,o.shock-s*2.2);let a=xi((i.v-9)/14,0,1),l=t.drift&&!i.brake&&!i.hit?a:0;o.pressure+=(l-o.pressure)*(1-Math.exp(-s*(l?11:5.8*n))),o.pressure<.001&&(o.pressure=0);let c=xi(i.turn+e*i.v*i.v*.023,-1,1),h=c*o.yaw<0,f=h?0:xi(c*o.pressure*(.44+.13/n)*2.78/r,-.62,.62),p=6.7*n+(h?5:0);return o.rate+=((f-o.yaw)*p*p-1.64*p*o.rate)*s,o.yaw=xi(o.yaw+o.rate*s,-.64,.64),Math.abs(o.rate)+Math.abs(o.yaw)<1e-4&&!o.pressure&&(o.yaw=o.rate=0),o.sliding=Math.abs(o.yaw)>.115&&i.v>11&&!i.hit&&!i.contact,o.sliding?(o.chain+=i.v*s,o.best=Math.max(o.best,o.chain)):o.chain=0,o.heat+=s*((i.brake?1.15:0)+o.pressure*.68-o.heat*.63),o.heat=xi(o.heat,0,1),o.rearSlipDistance+=i.v*s*o.pressure*(t.gas?-.48:.84),Math.max(o.pressure*.73,Math.abs(o.yaw)*1.48)}function Ho(i,t,e,n){if(!i.gear||e<=1.5||i.done)return;let s=i.gear,r=xi((e-1.5)*.052,.05,.68);s.shock=Math.min(1,r*1.8),s.zone=t;let o=Number.isFinite(n)?xi(n,t<2?-.83:-1.16,t<2?.83:1.16):t<2?xi(i.dx*.095+Math.sin(i.d*.47)*.31,-.83,.83):xi(i.dx*.073+Math.cos(i.d*.23)*.65,-1.16,1.16);s.strikes[t]+=(o-s.strikes[t])*r/(s.panels[t]+r),s.panels[t]+=r*(1-s.panels[t]),s.damage=Math.min(1,s.panels.reduce((a,l)=>a+l,0)*.7),s.rate*=.35,s.yaw*=.68,s.chain=0,s.sliding=!1}var wr=[[2.81,.96,13,1430,4.54],[2.52,.94,12,1200,4.06],[2.81,.99,16,1110,4.86],[2.68,.95,14,1230,4.4],[3.06,.99,10,2190,4.98],[2.86,1,18,980,4.65],[2.77,.97,12,1620,4.67],[2.68,.94,11,1505,4.49],[2.93,1,17,1040,4.88],[2.79,.97,13.6,1485,4.78],[2.64,.96,11.4,1700,4.38],[2.94,1.03,18.6,1025,4.99]],En=(i,t,e)=>Math.min(e,Math.max(t,i));function ku(){return{pitch:0,roll:0,heave:0,load:1,stroke:[0,0,0,0],velocity:[0,0,0,0],road:[0,0,0,0],yaw:0,yawRate:0}}function zu(i,t,e,n=0){let[s,r,o]=wr[i.car],a=i.suspension,l=i.v,c=En(i.accel,-22,21),h=En(t*l*l+1.3*i.dx,-32,32),f=13/o,p=En(n*l*l,-6,6),d=0,g=0,v=0,m=0;for(let u=0;u<4;u++){let _=u%2?1:-1,M=u<2?-1:1,y=i.d-M*s/2,x=En((Math.abs(i.x+_*r)-6.17)*5,0,1),b=.003*Math.sin(y*1.14+_)+x*(.058+.025*Math.cos(Math.PI*y));a.road[u]=b;let E=b+f*(_*h*.00155-M*c*.0022-p*.004)-a.stroke[u],S=a.velocity[u],T=Math.max(0,Math.abs(a.stroke[u])-.077),R=S>0,C=o*o*(E-Math.sign(a.stroke[u])*T*1.85)-(R?1.31:1.57)*o*S;a.velocity[u]+=C*e;let N=a.stroke[u]=En(a.stroke[u]+a.velocity[u]*e,-.107,.122);g+=_*N,v-=M*N,d+=N,m+=Math.max(0,N-b-.024)}a.roll=g/(4*r),a.pitch=v/(2*s),a.heave=d/4,a.load=En(1+p*.019-m*.46-.35*Math.abs(a.roll),.79,1.09),a.yawRate+=(-97*a.yaw-13*a.yawRate)*e,a.yaw=En(a.yaw+a.yawRate*e,-.115,.115)}function Vu(i,t,e){for(let n=0;n<i.length;n++)for(let s=n+1;s<i.length;s++){let r=i[n],o=i[s];if(r.done||o.done)continue;let a=o.d-r.d-Math.round((o.d-r.d)/t)*t;if(Math.abs(a)>5.8)continue;let l=o.x-r.x,c=wr[r.car],h=wr[o.car],f=c[1]+h[1]+.13,p=(c[4]+h[4])*.5,d=f-Math.abs(l),g=p-Math.abs(a),v=Math.sign(l)||1,m=Math.sign(a)||1,u=(r.v-o.v)*m;if(d<=0||g+Math.max(0,u*e)<=0)continue;let _=h[3]/(c[3]+h[3]),M=1-_,y=g>d,x;if(y){let b=Math.max(0,(r.dx-o.dx)*v),w=b*1.18;r.dx-=v*w*_,o.dx+=v*w*M;let E=Math.min(.32,d+.012);r.x=En(r.x-v*E*_,-5.8,5.8),o.x=En(o.x+v*E*M,-5.8,5.8);let S=Math.min(1.8,b*.28);r.v=Math.max(0,r.v-S*_),o.v=Math.max(0,o.v-S*M),x=b}else{if(u<=0)continue;let b=u*1.14;r.v=En(r.v-m*b*_,0,65),o.v=En(o.v+m*b*M,0,65);let w=En(l*u*.17,-3.8,3.8);r.dx-=w*_,o.dx+=w*M,x=u}if(x>1.1)for(let b of[r,o]){if(b.contact<=0){b.contacts++;let E=b===r?1:-1;Ho(b,y?v*E>0?3:2:m*E>0?0:1,x,(y?-a:l)*E*.5)}b.contact=.39;let w=En(x*.135,0,1.65);b.suspension.yawRate+=(b===r?-1:1)*v*m*w,x>5&&(b.boost=0)}}}var _n=[{name:"Lighthouse Loop",scene:"bay",length:1200,tag:"Coastal bends",points:[[0,0,0],[0,0,-95],[45,3,-166],[153,8,-169],[208,10,-84],[302,5,-59],[360,2,18],[307,0,95],[207,1,99],[114,4,163],[14,2,114]]},{name:"Alpine Crest",scene:"alps",length:1400,tag:"Mountain switchbacks",points:[[0,1,0],[12,6,-97],[80,14,-159],[152,19,-126],[157,14,-44],[234,9,-39],[293,13,-116],[361,15,-95],[370,9,12],[301,4,85],[218,1,92],[138,2,48],[62,0,103],[4,0,75]]},{name:"Copper Canyon",scene:"mesa",length:1600,tag:"Sweeping desert turns",points:[[0,0,0],[-54,3,-123],[-9,6,-196],[104,3,-173],[199,2,-206],[261,6,-158],[217,11,-47],[275,12,15],[373,8,25],[388,3,104],[298,0,173],[162,5,189],[47,7,147],[41,4,67]]},{name:"Midnight Quay",scene:"night",length:1800,tag:"City lights and chicanes",points:[[0,0,0],[0,0,-132],[50,2,-182],[212,2,-182],[265,1,-126],[240,0,-48],[289,1,0],[405,5,0],[457,4,54],[450,0,161],[380,0,206],[300,1,145],[221,0,148],[151,1,205],[55,0,205],[0,0,149],[51,2,78]]},{name:"Skyspan Bay",scene:"span",biome:0,length:1680,tag:"Cable bridges and marinas",points:[[0,2,0],[0,5,-175],[37,5,-260],[155,1,-284],[225,0,-208],[306,2,-163],[415,4,-202],[502,7,-127],[488,5,-7],[396,4,53],[222,4,53],[147,0,126],[44,1,116],[0,2,62]]},{name:"Cedar Pass",scene:"cedar",biome:1,length:1840,tag:"Forest climbs and galleries",points:[[0,1,0],[0,10,-146],[55,17,-214],[145,24,-189],[172,27,-93],[220,23,-32],[308,17,-82],[360,15,-195],[444,9,-205],[508,4,-127],[486,1,-15],[394,6,81],[284,12,92],[196,9,167],[111,4,149],[48,2,84]]},{name:"Sunstone Circuit",scene:"sunstone",biome:2,length:1960,tag:"Pit straight and desert esses",points:[[0,0,0],[0,0,-212],[64,3,-283],[205,5,-272],[266,10,-192],[358,15,-178],[439,11,-247],[536,8,-207],[594,5,-98],[564,1,66],[480,4,124],[400,5,74],[332,2,13],[194,0,61],[75,0,123],[0,0,76]]},{name:"Prism Marina",scene:"prism",biome:3,length:2040,tag:"Illuminated waterfront",points:[[0,3,0],[0,3,-183],[69,3,-257],[162,4,-231],[237,6,-123],[356,2,-116],[440,3,-215],[562,3,-184],[615,1,-90],[592,2,38],[518,5,87],[387,5,92],[286,2,173],[200,2,162],[154,2,80],[60,3,80]]},{name:"Chalkwater Run",scene:"chalk",biome:0,expanse:!0,length:1880,tag:"Sea arches and sailboats",gaps:[[40,287],[807,955],[1492,1646]],points:[[0,0,0],[0,0,-163],[68,1,-242],[187,2,-220],[256,6,-145],[354,8,-155],[475,3,-239],[579,1,-212],[602,0,-110],[487,2,-20],[427,6,89],[331,8,100],[230,3,32],[117,1,90],[21,0,72]]},{name:"Emberleaf Ridge",scene:"ember",biome:1,expanse:!0,length:2090,tag:"Autumn climbs and timber spans",gaps:[[321,448],[1120,1230],[1694,1804]],points:[[0,4,0],[0,9,-187],[61,20,-270],[148,25,-222],[189,22,-102],[254,17,-62],[330,16,-115],[396,24,-270],[491,29,-283],[562,23,-180],[533,17,-48],[577,13,68],[484,8,173],[350,4,152],[229,2,80],[95,1,149],[11,3,96]]},{name:"Redgum Range",scene:"redgum",biome:2,expanse:!0,length:2210,tag:"Radio dishes and fast sweepers",gaps:[[485,607],[1296,1406]],points:[[0,1,0],[0,2,-230],[89,3,-336],[237,10,-322],[327,13,-224],[425,5,-239],[564,3,-339],[692,6,-250],[661,10,-102],[522,5,-28],[524,3,105],[414,7,185],[293,9,109],[195,5,50],[83,3,114],[11,2,71]]},{name:"Docklight GP",scene:"dock",biome:3,expanse:!0,length:2380,tag:"Freight cranes and floodlights",gaps:[[57,268],[891,1026],[1728,1962]],points:[[0,0,0],[0,0,-219],[79,1,-309],[259,1,-324],[351,3,-207],[473,2,-186],[579,1,-284],[732,0,-272],[797,0,-149],[744,2,-35],[601,2,-9],[539,3,71],[419,2,169],[263,0,150],[144,0,226],[34,0,176]]}],Ml=[["Wheels","Factory","Graphite","Bronze","Champion gold","Silver","Glacier blue","Crimson","Emerald","Copper rose","Polar white","Burnished brass","Obsidian"],["Stripes","Factory","Clean","Ice white","Sunset","Ocean","Ember","Crown gold","Circuit checks","Aurora","Sunflare","Diamond twin"],["Rear aero","Factory","Carbon lip","Race wing","Twin wing"],["Lights","Clear","Ice blue","Amber","Violet","Mint","Rose","Lemon","Apricot","Arctic"],["Trim","Standard","Tow loops","Rally lamps","Carbon fins","Aero fences","Pod lamps"],["Spokes","Original","Six spoke","Cross mesh","Turbine","Star ten","Split eight","Fan sixteen"]],Gu={9:["Roof panel","Obsidian","Body colour","Champagne"],10:["Expedition","Roof lights","Twin rails","Smooth"],11:["Engine cover","Louvres","Painted vents","Glass"],6:["Roof","Body colour","Black lacquer","Ivory"],7:["Roof rack","Rails","Touring basket","Clean"],8:["Dorsal fin","Carbon","Body colour","Smooth"],1:["Roof","Rally scoop","Smooth","Painted scoop"],2:["Accents","Sunburst","Ice white","Copper"],3:["Seats","Caramel","Espresso","Ivory"]};function Xo(i){return Gu[i]?[...Ml,Gu[i]]:Ml}var Ip=[[0,2],[3,2],[2,2],[1,2],[4,2],[3,3],[4,3],[0,3],[0,5],[1,4],[3,4],[0,6],[1,5],[3,5],[0,7],[1,6],[5,4],[0,8],[4,4],[1,7],[3,6],[4,5],[0,9],[1,8],[0,10],[3,7],[5,5],[1,9],[0,11],[3,8],[5,6],[1,10]],si=[{track:0,laps:1,title:"First flag",goal:"Finish one lap"},{track:1,laps:1,title:"Peak boost",goal:"Hit one boost strip",boosts:1},{track:2,laps:1,title:"Desert sprint",goal:"Finish within 49 seconds",limit:49},{track:3,laps:1,title:"City podium",goal:"Finish in the top three",place:3},{track:0,laps:2,title:"Clean coast",goal:"Hit the rails at most twice",hits:2},{track:1,laps:2,title:"Summit run",goal:"Collect four boosts",boosts:4},{track:2,laps:2,title:"Copper chase",goal:"Finish in the top two",place:2},{track:3,laps:2,title:"Harbour final",goal:"Win the night race",place:1},{track:0,laps:1,title:"Coastal shower",weather:"Rain",time:"Day",goal:"Finish with no rail hits",hits:0},{track:1,laps:2,title:"Cloud line",weather:"Mist",time:"Day",goal:"Set a lap under 36 s",fast:36},{track:2,laps:2,title:"Dust runner",weather:"Dust",time:"Sunset",goal:"Reach 185 km/h and finish",peak:185},{track:3,laps:2,title:"Neon spray",weather:"Rain",time:"Night",goal:"Top three with four boosts",place:3,boosts:4},{track:0,laps:3,title:"Golden hour",weather:"Clear",time:"Sunset",goal:"Three laps within 88 s",limit:88},{track:1,laps:3,title:"Mountain storm",weather:"Rain",time:"Day",goal:"Six boosts, at most four hits",boosts:6,hits:4},{track:2,laps:3,title:"Canyon rally",weather:"Dust",time:"Day",goal:"Top two and a lap under 43 s",place:2,fast:43},{track:3,laps:3,title:"Midnight crown",weather:"Rain",time:"Night",goal:"Win \xB7 6 boosts \xB7 max 3 hits",place:1,boosts:6,hits:3},{track:4,title:"Bridge sprint",weather:"Clear",time:"Day",laps:2,goal:"Top three \xB7 195 km/h",place:3,peak:195},{track:5,title:"Forest ascent",weather:"Clear",time:"Day",laps:2,goal:"Two laps \xB7 max one rail hit",hits:1},{track:6,title:"Slipstream cup",weather:"Clear",time:"Sunset",laps:2,goal:"Top two \xB7 6 boosts",place:2,boosts:6},{track:7,title:"Prism pursuit",weather:"Clear",time:"Night",laps:2,goal:"Podium \xB7 lap under 48 s",place:3,fast:48},{track:4,title:"Crosswind",weather:"Rain",time:"Sunset",laps:3,goal:"At least 2 boosts each lap",each:2},{track:5,title:"Cloud forest",weather:"Mist",time:"Day",laps:3,goal:"Top two \xB7 max 3 rail hits",place:2,hits:3},{track:6,title:"Dust endurance",weather:"Dust",time:"Day",laps:3,goal:"Beat 143 s \xB7 8 boosts",limit:143,boosts:8},{track:7,title:"Marina masters",weather:"Rain",time:"Night",laps:3,goal:"Win \xB7 8 boosts \xB7 max 3 hits",place:1,boosts:8,hits:3},{track:8,title:"Cliff sprint",weather:"Clear",time:"Day",laps:2,goal:"Podium \xB7 4 boosts",place:3,boosts:4},{track:9,title:"Copper leaves",weather:"Clear",time:"Day",laps:2,goal:"Lap under 55 s \xB7 max 2 hits",fast:55,hits:2},{track:10,title:"Signal chase",weather:"Clear",time:"Sunset",laps:2,goal:"Reach 210 km/h \xB7 top two",peak:210,place:2},{track:11,title:"Freight lights",weather:"Clear",time:"Night",laps:2,goal:"Top two \xB7 3 boosts per lap",place:2,each:3},{track:8,title:"Rising tide",weather:"Rain",time:"Day",laps:3,goal:"Podium \xB7 no rail hits",place:3,hits:0},{track:9,title:"Ridge pursuit",weather:"Mist",time:"Day",laps:3,goal:"Top two \xB7 lap under 53 s",place:2,fast:53},{track:10,title:"Red horizon",weather:"Dust",time:"Day",laps:3,goal:"Beat 160 s \xB7 3 boosts per lap",limit:160,each:3},{track:11,title:"Docklight crown",weather:"Rain",time:"Night",laps:3,goal:"Win \xB7 10 boosts \xB7 max 2 hits",place:1,boosts:10,hits:2}];function Hu(i,t,e){return t.done>0&&(!i.each||t.lapBoosts?.length===i.laps&&t.lapBoosts.every(n=>n>=i.each))&&e<=(i.place??4)&&t.done<=(i.limit??1/0)&&t.boosts>=(i.boosts??0)&&t.hits<=(i.hits??1/0)&&(!i.fast||t.fastest<i.fast)&&(!i.peak||t.peak>=i.peak)}function Tr(i,t){if(i===6||t<2||i===0&&t===4)return 0;if(i===5&&t<4)return t===2?2:5;let e=Ip.findIndex(([n,s])=>i===n&&t===s);return e<0?i===1?3:6:e+1}function Wu(i){let t=[];return Ml.forEach(([e,...n],s)=>n.forEach((r,o)=>{i>0&&Tr(s,o)===i&&t.push(e.toLowerCase()+" \xB7 "+r)})),t.join(" and ")}function bl(i,t,e){let n=[];return i.each&&n.push(t.lapBoosts.some(s=>s<i.each)?"Lap target missed":"Lap boosts "+(t.boosts-t.lastBoosts)+"/"+i.each),i.place&&n.push(i.place===1?"Win":"Top "+i.place),i.boosts&&n.push("Boosts "+t.boosts+"/"+i.boosts),i.hits===0?n.push(t.hits?"Rail touched":"Keep clear of rails"):i.hits!=null&&n.push("Hits "+t.hits+"/"+i.hits),i.peak&&n.push("Peak "+t.peak+"/"+i.peak+" km/h"),i.fast&&n.push("Lap "+(Number.isFinite(t.fastest)?t.fastest.toFixed(2):"\u2013")+" / "+i.fast+" s"),i.limit&&n.push(Math.max(0,i.limit-Math.max(0,e)).toFixed(1)+" s left"),n.join(" \xB7 ")||i.goal}function Sl(i,t,e,n){return n>=0?"cup-"+n:i+"-"+t+(e==="Clear"?"":"-"+e)}function Xu(i){let t={completed:0,times:{},drivers:[]},e={};try{e=JSON.parse(i)||{}}catch{}Number.isInteger(e.completed)&&e.completed>=0&&e.completed<=si.length&&(t.completed=e.completed),t.endurance=Array.from({length:4},(r,o)=>[3,5,7,10].includes(e.endurance?.[o])?e.endurance[o]:0);for(let[r,o]of Object.entries(e.times||{}))/^(?:(?:[0-9]|1[01])-[12](?:-Rain|-Dust|-Mist)?|endurance-[0-3]|cup-(?:[0-9]|[12][0-9]|3[01]))$/.test(r)&&Number.isFinite(o)&&o>0&&(t.times[r]=o);let n=r=>Number.isInteger(r)&&r>=0&&r<Wo.length;function s(r,o){return{color:n(r?.color)?r.color:Wo[o],kit:Xo(o).map((a,l)=>{let c=r?.kit?.[l];return Number.isInteger(c)&&c>=0&&c<a.length-1&&Tr(l,c)<=t.completed?c:0})}}for(let r=0;r<2;r++){let o=e.drivers?.[r],a=n(o?.car)?o.car:r,l={};for(let c=0;c<Wo.length;c++)c!==a&&o?.setups?.[c]&&(l[c]=s(o.setups[c],c));t.drivers.push({car:a,...s(o,a),setups:l})}return t}var Wo=[0,1,2,5,3,4,6,7,8,9,10,11];function wl(i){return{color:Wo[i],kit:Xo(i).map(()=>0)}}function qu(i,t){i.car!==t&&(i.setups[i.car]={color:i.color,kit:i.kit},Object.assign(i,{car:t},i.setups[t]??wl(t)),delete i.setups[t])}var qe=[{name:"Marlin GT",type:"All-round coup\xE9",max:53,acc:11,grip:1.02},{name:"Kestrel R",type:"Agile rally hatch",max:49,acc:13,grip:1.22},{name:"Skyrill S",type:"Long-tail racer",max:57,acc:9,grip:.88},{name:"Solara RS",type:"Open speedster",max:54,acc:12,grip:1.08},{name:"Ridgeline X",type:"4\xD74 rally truck",max:48,acc:14,grip:1.31},{name:"Vortex P1",type:"Track prototype",max:60,acc:8,grip:.93},{name:"Sable V8",type:"Heritage fastback",max:56,acc:11.5,grip:.97},{name:"Tern XR",type:"Rally estate",max:51,acc:13.4,grip:1.24},{name:"Lucent LM",type:"Endurance prototype",max:61,acc:8.8,grip:.95},{name:"Brisa GT",type:"Grand tourer",max:58,acc:10.8,grip:1.06},{name:"Torren RX",type:"All-terrain rally",max:52,acc:13.6,grip:1.19},{name:"Velune X",type:"Ground-effect racer",max:63,acc:9.6,grip:.96}],ri=["#be1026","#1262c8","#ffb91c","#007774","#e2e5eb","#812894","#ff591b","#90cc22","#14dce5","#c42367","#ffda31","#a694ff"],Vt=1200,Gn=Vt*2,ki=[[88,-3],[271,3],[492,-2.8],[698,3],[901,-3],[1082,2.5]],Yu=ki;function Er(i,t=2){Vt=_n[i].length,Gn=Vt*t,ki=i===0?Yu:Yu.map(([e,n],s)=>[Math.round((e+s*4)*Vt/1200),n*(i%2?-1:1)])}var Qe=(i,t,e)=>Math.max(t,Math.min(e,i));function Rs(i,t,e){return{car:i,color:t,x:e?2.6:-2.6,d:0,v:0,dx:0,boost:0,hit:0,turn:0,done:0,brake:!1,boosts:0,hits:0,throttle:0,slip:0,accel:0,draft:0,contacts:0,contact:0,suspension:ku(),gear:Bu(),tyres:Nu(),peak:0,splits:[],lapBoosts:[],lastBoosts:0,last:0,fastest:1/0,passLane:0,passUntil:-1/0}}var ss={Clear:{grip:1,drive:1,stop:1,sight:115,pace:1},Rain:{grip:.72,drive:.81,stop:.71,sight:83,pace:.916},Mist:{grip:.91,drive:.95,stop:.91,sight:58,pace:.962},Dust:{grip:.81,drive:.86,stop:.82,sight:75,pace:.944}},Tl=[{name:"Apex",pace:48.8,line:1.1,vision:1,attack:.95,pads:[0,2,3,5]},{name:"Comet",pace:47.5,line:-1.9,vision:.84,attack:1.12,pads:[1,2,4]},{name:"Reef",pace:44.6,line:2.3,vision:1.1,attack:.86,pads:[0,3,4]}];function Zu(i,t="Club"){return i<0?{Rookie:-10,Club:0,Expert:7}[t]??0:i<8?-8+i*1.3:i<16?-4+(i-8)*1.35:i<24?1.6+(i-16)*.65:2.4+(i-24)*.56}function $u(i,t){return t.grip*i.suspension.load*i.tyres.grip*(1+(qe[i.car].grip-1)*.55)*(Math.abs(i.x)>5.19?.8:1)}function Ju(i,t,e){return Math.sqrt(31*$u(i,e)/Math.max(.001,Math.abs(t)))}function El(i,t,e,n=1){let s=72,r=0,o=0,a=Math.min(t.sight,14+i.v*1.72*n);for(let l=0;l<=a;l+=9){let c=e(i.d+l),h=Ju(i,c,t),f=Math.sqrt(h*h+28*t.stop*Math.max(0,l-i.v*.19));f<s&&(s=f,r=c,o=l)}return{speed:s,curve:r,distance:o}}function Pp(i,t){if(i.v<16)return 0;let e=0;for(let n of t){let s=n.d-i.d;n.done||s<4.6||s>22||(e=Math.max(e,(1-Math.abs(n.x-i.x)/1.65)*(1-(s-4.6)/17.4)))}return e}function Dp(i,t,e,n,s,r=ss.Clear,o=0,a=0){if(i.done)return;Fu(i,r,e,n,qe[i.car].max,Vt);let l=qe[i.car],c=i.v,h=$u(i,r);i.draft=a,i.contact=Math.max(0,i.contact-n),i.boost=Math.max(0,i.boost-n),i.hit=Math.max(0,i.hit-n),i.brake=!!t.brake,i.brake&&(i.boost=0);let f=t.steer??+!!t.right-+!!t.left;i.turn+=(f-i.turn)*(1-Math.exp(-n*(12-c*.085)*r.grip));let p=Ou(i,t,e,h,n,wr[i.car][0]);i.gear.pressure>.1&&(i.boost=0);let d=Ju(i,e,r),g=c/d,v=Qe(.59*g*g+.18*Math.abs(i.turn),0,.93),m=Math.sqrt(1-v*v),u=i.boost?65:l.max*r.pace*(t.gas?1:.6),_=t.gas||i.boost?1:.59;i.throttle=i.brake?0:i.throttle+(_-i.throttle)*(1-Math.exp(-n*10));let M=.34+c*c*.00131*(1-.55*a),y=l.acc*i.throttle*(i.tyres.shift>0?.48:1)*(1-.16*c/l.max)+(i.boost?11:0)+a*1.55,x=Math.min(y,(i.boost?24:14)*r.drive*m),b=(1-.32*i.tyres.plane)*20.5*r.stop*(1-i.tyres.fade)*(.42+.58*m),w=Qe((g-1)*1.4,0,1),E=Math.abs(i.x)>5.19,S=(i.brake?-b:c>u+.01?-4.8:x)-M-o*9.81-w*9-p*(t.gas?9:15)-Math.max(0,i.gear.damage-.48)*c*.058-(E?2.65:0);i.v=Qe(c+(i.hit>0?Math.min(-3,S):S)*n,0,Math.max(c,u)),i.accel=(i.v-c)/n,i.slip=Math.max(w,p),i.peak=Math.max(i.peak,Math.round(i.v*3.6));let T=Qe(-e*c*c*(.063+.039*w)/h,-8,8),R=(1-.39*w)*(i.brake?.81:1),C=Math.abs(f)<.01?Qe(i.x*(c<35?.89:.43),-4,4):0,N=(i.turn*9.9*h*R-C)*Math.min(1,i.v/7)+T;if(i.dx+=(N*(1-p*.63)+3.1*i.gear.yaw-i.dx)*(1-Math.exp(-n*7.8*h*(1-p*.74))),i.x+=i.dx*n,Math.abs(i.x)>5.8){if(!i.hit){let U=Math.abs(i.dx);i.v*=Qe(.965-.049*U-.25*U/Math.max(12,c),.49,.935),i.suspension.yawRate+=Math.sign(i.x)*Math.min(1.8,U*.28),Ho(i,i.x>0?3:2,U+c*.115,Math.max(-1.13,Math.min(1.13,i.gear.yaw*Math.sign(i.x)*4-.45))),i.hits++,i.hit=.29+.06*Math.min(9,U)}i.x=Math.sign(i.x)*5.64,i.dx=-Math.sign(i.x)*Math.min(4,1.9+Math.abs(i.dx)*.22),i.boost=0}let D=i.d;i.d+=n*(i.v+c)*.5;for(let[U,z]of ki){let F=U+Math.floor(D/Vt)*Vt;D<F&&i.d>=F&&Math.abs(z-i.x)<1.85&&(!i.brake&&!t.drift&&(i.boost=2.15),i.boosts++)}let L=(i.splits.length+1)*Vt;if(i.d>=L){let U=s-(i.d-L)/Math.max(.1,(c+i.v)*.5),z=U-i.last;i.splits.push(z),i.lapBoosts.push(i.boosts-i.lastBoosts),i.lastBoosts=i.boosts,i.fastest=Math.min(i.fastest,z),i.last=U,i.d>=Gn&&(i.done=U,i.d=Gn,i.v=0)}}function Lp(i,t,e,n=0,s=ss.Clear,r=()=>e,o=[]){let a=Tl[t],l=El(i,s,r,a.vision),c=(i.d%Vt+Vt)%Vt,h=ki.findIndex(([w])=>w>c),f=h<0?0:h,p=ki[f][0]-c+(h<0?Vt:0),d=Qe(r(i.d+9)*115,-2.65,2.65),g=a.line*.58+d;l.distance>30&&(g=a.line*.42-Math.sign(l.curve)*2.3),p<62&&(a.pads.includes(f)||n>2&&t===0)&&l.speed>24&&(g=ki[f][1]);let v=Vt>=1880&&o.length?qe[o[0].car].max:65,m=Math.min(a.pace+n,qe[i.car].max,v-1)*s.pace,u=null,_=1/0;for(let w of o){if(w===i||w.done)continue;let E=w.d-i.d;E>0&&E<_&&E<22&&Math.abs(w.x-i.x)<2.45&&(u=w,_=E)}if(u&&i.d>=i.passUntil&&(i.v>u.v-.8||_<10)){let w=[u.x-2.93,u.x+2.93].filter(E=>Math.abs(E)<4.83&&!o.some(S=>S!==i&&!S.done&&Math.abs(S.d-i.d)<13&&Math.abs(E-S.x)<2.32));w.length?(i.passLane=w.sort((E,S)=>Math.abs(g-E)-Math.abs(g-S))[0],i.passUntil=i.d+Math.max(25,i.v*1.24)):m=Math.min(m,Math.max(0,u.v+(_-8)*.73))}i.d<i.passUntil&&(g=i.passLane);for(let w of o)w===i||w.done||Math.abs(w.d-i.d)>5.3||Math.abs(w.x-g)>2.42||(g=Qe(w.x+(i.x>=w.x?2.55:-2.55),-4.85,4.85));let M=g-i.x-i.dx*.23+e*i.v*i.v*.016/s.grip,y=l.speed*(a.attack+.17+n*.026),x=Math.min(m,y),b=i.v>y+2.1||u&&_<7&&i.v>m+2;return{steer:Qe(M*.56,-1,1),gas:!b&&i.v<x,brake:b}}function Ku(i,t,e,n,s,r,o,a,l=!1){let c=l?i.slice(0,1):i,h=c.map((d,g)=>t[g]||Lp(d,g-1,e(d.d),a,o,e,i)),f=c.map(d=>Iu(d,o,s));l||Vu(f.some(Boolean)?c.filter((d,g)=>!f[g]):c,Vt,s);let p=c.map(d=>l?0:Pp(d,i));c.forEach((d,g)=>{f[g]||(Dp(d,h[g],e(d.d),s,r,o,n(d.d),p[g]),d.pit&&Du(d,Vt),zu(d,e(d.d),s,(n(d.d+2)-n(d.d-2))/4))})}var Ar=["Chase","Cinematic","Bonnet","Cockpit"];function Cr(i,t=!1){let e={camera:"Chase",skill:"Club",quality:"Auto",weather:"Clear",time:"Circuit",volume:35,motion:!t},n;try{n=JSON.parse(i)}catch{return e}if(!n)return e;for(let[s,r]of Object.entries({camera:Ar,skill:["Rookie","Club","Expert"],quality:["Auto","Economy","Balanced","High"],weather:["Clear","Rain","Mist","Dust"],time:["Circuit","Day","Sunset","Night","Day to night"],motion:[!0,!1]}))r.includes(n[s])&&(e[s]=n[s]);return Number.isInteger(n.volume)&&(e.volume=Qe(n.volume,0,100)),e}var Up=[[860,7300,6,.43],[1050,7950,4,.71],[1130,8950,10,.35],[920,8100,8,.53],[680,5400,8,.84],[1240,9700,6,.26],[760,6950,8,.66],[975,7850,5,.53],[1160,9390,10,.31],[725,7650,8,1.07],[920,7180,5,.94],[1080,9480,10,1.24]];function Al(i){let[t,e,n,s]=Up[i.car],r=i.v/qe[i.car].max,o=[.205,.352,.51,.68,.843,1.12],a=o.findIndex(f=>r<f),l=a<0?5:a,c=Qe(r/o[l],0,1),h=Math.round(t+(e-t)*c);return{rpm:h,gear:l+1,rev:c,frequency:h*n/120,edge:s}}function ju(){let i,t,e=[],n,s;function r(){i=new AudioContext,t=i.createGain(),t.gain.value=0,t.connect(i.destination);let a=i.createBuffer(1,i.sampleRate*2,i.sampleRate),l=a.getChannelData(0);for(let f=0;f<l.length;f++)l[f]=Math.random()*2-1;function c(f,p,d){let g=i.createBiquadFilter(),v=i.createGain();return g.type=p,g.frequency.value=d,v.gain.value=0,f.connect(g).connect(v).connect(t),f.start(),{source:f,level:v.gain,hz:g.frequency}}let h=f=>{let p=i.createBufferSource();return p.buffer=a,p.loop=!0,c(p,"bandpass",f)};n=h(3100),e=[0,1].map(()=>{let f=i.createOscillator(),p=i.createOscillator();return f.setPeriodicWave(i.createPeriodicWave(new Float32Array(9),new Float32Array([0,1,.56,.31,.2,.3,.1,.11,.04]))),p.type="triangle",{high:c(f,"lowpass",800),low:c(p,"lowpass",360),tyre:h(1600)}})}function o(a,l,c=.045){a.setTargetAtTime(l,i.currentTime,c)}return{start(a){if(clearTimeout(s),!!a)try{i||r(),i.state==="suspended"&&i.resume().catch(()=>{})}catch{t=null}},quiet(){t&&(o(t.gain,0,.012),clearTimeout(s),s=setTimeout(()=>i.suspend().catch(()=>{}),320))},update(a,l,c){if(!t)return;let h=document.hidden||!document.hasFocus()?0:c.volume;o(t.gain,h/(l.length===2?160:100),.025),o(n.level,(c.front?.rain??+(c.weather==="Rain"))*.068),e.forEach(({high:f,low:p,tyre:d},g)=>{let v=l[g],m=a[g];if(!v||m.done){for(let x of[f,p,d])o(x.level,0);return}let{frequency:u,edge:_,rev:M}=Al(m),y=m.brake?.13:m.boost?1.1:v.gas?1:.55;o(f.source.frequency,u),o(p.source.frequency,u*.5),o(f.hz,200+M*1150+y*_*1650),o(f.level,.042+y*(.07+.09*M)),o(p.level,.12*_+.085*y),o(d.hz,m.gear?.sliding?1350+M*870:m.brake?1170+M*470:m.boost?2700:630),o(d.level,Math.min(1,m.v/11)*(m.gear?.sliding?.22+.23*Math.abs(m.gear.yaw):m.brake?.31:m.hit?.27:m.boost?.18:.03+Math.abs(m.turn)*.08+m.slip*.13))})}}}var C0=0,ch=1,R0=2;var yo=1,I0=2,ci=3,Ei=0,sn=1,re=2,Pi=0,hs=1,Di=2,lh=3,hh=4,P0=5,Yi=100,D0=101,L0=102,U0=103,N0=104,F0=200,B0=201,O0=202,k0=203,ya=204,_a=205,z0=206,V0=207,G0=208,H0=209,W0=210,X0=211,q0=212,Y0=213,Z0=214,Ka=0,ja=1,Qa=2,us=3,tc=4,ec=5,nc=6,ic=7,sc=0,$0=1,J0=2,Li=0,K0=1,j0=2,Q0=3,tf=4,ef=5,nf=6,sf=7;var uh=300,gs=301,xs=302,ar=303,rc=304,_o=306,Zi=1e3,qi=1001,$s=1002,cn=1003,rf=1004;var Mo=1005;var dn=1006,oc=1007;var Qi=1008;var Jn=1009,fh=1010,dh=1011,cr=1012,ac=1013,ts=1014,Kn=1015,lr=1016,cc=1017,lc=1018,hr=1020,ph=35902,mh=35899,gh=1021,xh=1022,Bn=1023,Js=1026,ur=1027,hc=1028,uc=1029,vh=1030,fc=1031;var dc=1033,bo=33776,So=33777,wo=33778,To=33779,pc=35840,mc=35841,gc=35842,xc=35843,vc=36196,yc=37492,_c=37496,Mc=37808,bc=37809,Sc=37810,wc=37811,Tc=37812,Ec=37813,Ac=37814,Cc=37815,Rc=37816,Ic=37817,Pc=37818,Dc=37819,Lc=37820,Uc=37821,Nc=36492,Fc=36494,Bc=36495,Oc=36283,kc=36284,zc=36285,Vc=36286;var Hr=2300,Ma=2301,xa=2302,eh=2400,nh=2401,ih=2402;var of=3200,af=3201;var Gc=0,cf=1,Ui="",Ee="srgb",fs="srgb-linear",Wr="linear",ve="srgb";var ls=7680;var sh=519,lf=512,hf=513,uf=514,yh=515,ff=516,df=517,pf=518,mf=519,ba=35044,Eo=35048;var _h="300 es",Yn=2e3,Xr=2001;var Ai=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qu=1234567,kr=Math.PI/180,Ks=180/Math.PI;function wi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[t&255]+on[t>>8&255]+"-"+on[t>>16&15|64]+on[t>>24&255]+"-"+on[e&63|128]+on[e>>8&255]+"-"+on[e>>16&255]+on[e>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function ie(i,t,e){return Math.max(t,Math.min(e,i))}function Mh(i,t){return(i%t+t)%t}function Np(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Fp(i,t,e){return i!==t?(e-i)/(t-i):0}function zr(i,t,e){return(1-e)*i+e*t}function Bp(i,t,e,n){return zr(i,t,1-Math.exp(-e*n))}function Op(i,t=1){return t-Math.abs(Mh(i,t*2)-t)}function kp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function zp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Vp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Gp(i,t){return i+Math.random()*(t-i)}function Hp(i){return i*(.5-Math.random())}function Wp(i){i!==void 0&&(Qu=i);let t=Qu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Xp(i){return i*kr}function qp(i){return i*Ks}function Yp(i){return(i&i-1)===0&&i!==0}function Zp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function $p(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Jp(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),p=o((t-n)/2),d=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*f,l*p,a*c);break;case"YZY":i.set(l*p,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*p,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function qn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function xe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var li={DEG2RAD:kr,RAD2DEG:Ks,generateUUID:wi,clamp:ie,euclideanModulo:Mh,mapLinear:Np,inverseLerp:Fp,lerp:zr,damp:Bp,pingpong:Op,smoothstep:kp,smootherstep:zp,randInt:Vp,randFloat:Gp,randFloatSpread:Hp,seededRandom:Wp,degToRad:Xp,radToDeg:qp,isPowerOfTwo:Yp,ceilPowerOfTwo:Zp,floorPowerOfTwo:$p,setQuaternionFromProperEuler:Jp,normalize:xe,denormalize:qn},Pt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],p=r[o+0],d=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=p,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(f!==v||l!==p||c!==d||h!==g){let m=1-a,u=l*p+c*d+h*g+f*v,_=u>=0?1:-1,M=1-u*u;if(M>Number.EPSILON){let x=Math.sqrt(M),b=Math.atan2(x,u*_);m=Math.sin(m*b)/x,a=Math.sin(a*b)/x}let y=a*_;if(l=l*m+p*y,c=c*m+d*y,h=h*m+g*y,f=f*m+v*y,m===1-a){let x=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=x,c*=x,h*=x,f*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],p=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*f+l*d-c*p,t[e+1]=l*g+h*p+c*f-a*d,t[e+2]=c*g+h*d+a*p-l*f,t[e+3]=h*g-a*f-l*p-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),p=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=p*h*f+c*d*g,this._y=c*d*f-p*h*g,this._z=c*h*g+p*d*f,this._w=c*h*f-p*d*g;break;case"YXZ":this._x=p*h*f+c*d*g,this._y=c*d*f-p*h*g,this._z=c*h*g-p*d*f,this._w=c*h*f+p*d*g;break;case"ZXY":this._x=p*h*f-c*d*g,this._y=c*d*f+p*h*g,this._z=c*h*g+p*d*f,this._w=c*h*f-p*d*g;break;case"ZYX":this._x=p*h*f-c*d*g,this._y=c*d*f+p*h*g,this._z=c*h*g-p*d*f,this._w=c*h*f+p*d*g;break;case"YZX":this._x=p*h*f+c*d*g,this._y=c*d*f+p*h*g,this._z=c*h*g-p*d*f,this._w=c*h*f-p*d*g;break;case"XZY":this._x=p*h*f-c*d*g,this._y=c*d*f-p*h*g,this._z=c*h*g+p*d*f,this._w=c*h*f+p*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],p=n+a+f;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-e)*h)/c,p=Math.sin(e*h)/c;return this._w=o*f+this._w*p,this._x=n*f+this._x*p,this._y=s*f+this._y*p,this._z=r*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(t0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(t0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Cl.copy(this).projectOnVector(t),this.sub(Cl)}reflect(t){return this.sub(Cl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Cl=new O,t0=new pn,ne=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],p=n[2],d=n[5],g=n[8],v=s[0],m=s[3],u=s[6],_=s[1],M=s[4],y=s[7],x=s[2],b=s[5],w=s[8];return r[0]=o*v+a*_+l*x,r[3]=o*m+a*M+l*b,r[6]=o*u+a*y+l*w,r[1]=c*v+h*_+f*x,r[4]=c*m+h*M+f*b,r[7]=c*u+h*y+f*w,r[2]=p*v+d*_+g*x,r[5]=p*m+d*M+g*b,r[8]=p*u+d*y+g*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,p=a*l-h*r,d=c*r-o*l,g=e*f+n*p+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=f*v,t[1]=(s*c-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=p*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Rl.makeScale(t,e)),this}rotate(t){return this.premultiply(Rl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Rl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Rl=new ne;function bh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function js(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function gf(){let i=js("canvas");return i.style.display="block",i}var e0={};function Qs(i){i in e0||(e0[i]=!0,console.warn(i))}function xf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var n0=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),i0=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Kp(){let i={enabled:!0,workingColorSpace:fs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ve&&(s.r=Ti(s.r),s.g=Ti(s.g),s.b=Ti(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ve&&(s.r=Zs(s.r),s.g=Zs(s.g),s.b=Zs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ui?Wr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Qs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Qs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[fs]:{primaries:t,whitePoint:n,transfer:Wr,toXYZ:n0,fromXYZ:i0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ee},outputColorSpaceConfig:{drawingBufferColorSpace:Ee}},[Ee]:{primaries:t,whitePoint:n,transfer:ve,toXYZ:n0,fromXYZ:i0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ee}}}),i}var he=Kp();function Ti(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Is,Sa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Is===void 0&&(Is=js("canvas")),Is.width=t.width,Is.height=t.height;let s=Is.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Is}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=js("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ti(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ti(e[n]/255)*255):e[n]=Ti(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},jp=0,tr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=wi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Il(s[o].image)):r.push(Il(s[o]))}else r=Il(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Il(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Sa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Qp=0,Pl=new O,en=class i extends Ai{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=qi,s=qi,r=dn,o=Qi,a=Bn,l=Jn,c=i.DEFAULT_ANISOTROPY,h=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=wi(),this.name="",this.source=new tr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Pt(0,0),this.repeat=new Pt(1,1),this.center=new Pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Pl).x}get height(){return this.source.getSize(Pl).y}get depth(){return this.source.getSize(Pl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==uh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Zi:t.x=t.x-Math.floor(t.x);break;case qi:t.x=t.x<0?0:1;break;case $s:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Zi:t.y=t.y-Math.floor(t.y);break;case qi:t.y=t.y<0?0:1;break;case $s:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=uh;en.DEFAULT_ANISOTROPY=1;var ye=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],p=l[1],d=l[5],g=l[9],v=l[2],m=l[6],u=l[10];if(Math.abs(h-p)<.01&&Math.abs(f-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(f+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,y=(d+1)/2,x=(u+1)/2,b=(h+p)/4,w=(f+v)/4,E=(g+m)/4;return M>y&&M>x?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=b/n,r=w/n):y>x?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=b/s,r=E/s):x<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(x),n=w/r,s=E/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-g)*(m-g)+(f-v)*(f-v)+(p-h)*(p-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(f-v)/_,this.z=(p-h)/_,this.w=Math.acos((c+d+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wa=class extends Ai{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new en(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:dn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new tr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mn=class extends wa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},qr=class extends en{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ta=class extends en{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ai=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Hn):Hn.fromBufferAttribute(r,o),Hn.applyMatrix4(t.matrixWorld),this.expandByPoint(Hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qo.copy(n.boundingBox)),qo.applyMatrix4(t.matrixWorld),this.union(qo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Hn),Hn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Rr),Yo.subVectors(this.max,Rr),Ps.subVectors(t.a,Rr),Ds.subVectors(t.b,Rr),Ls.subVectors(t.c,Rr),zi.subVectors(Ds,Ps),Vi.subVectors(Ls,Ds),rs.subVectors(Ps,Ls);let e=[0,-zi.z,zi.y,0,-Vi.z,Vi.y,0,-rs.z,rs.y,zi.z,0,-zi.x,Vi.z,0,-Vi.x,rs.z,0,-rs.x,-zi.y,zi.x,0,-Vi.y,Vi.x,0,-rs.y,rs.x,0];return!Dl(e,Ps,Ds,Ls,Yo)||(e=[1,0,0,0,1,0,0,0,1],!Dl(e,Ps,Ds,Ls,Yo))?!1:(Zo.crossVectors(zi,Vi),e=[Zo.x,Zo.y,Zo.z],Dl(e,Ps,Ds,Ls,Yo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(vi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},vi=[new O,new O,new O,new O,new O,new O,new O,new O],Hn=new O,qo=new ai,Ps=new O,Ds=new O,Ls=new O,zi=new O,Vi=new O,rs=new O,Rr=new O,Yo=new O,Zo=new O,os=new O;function Dl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){os.fromArray(i,r);let a=s.x*Math.abs(os.x)+s.y*Math.abs(os.y)+s.z*Math.abs(os.z),l=t.dot(os),c=e.dot(os),h=n.dot(os);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var tm=new ai,Ir=new O,Ll=new O,Ci=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):tm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ir.subVectors(t,this.center);let e=Ir.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ir,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ll.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ir.copy(t.center).add(Ll)),this.expandByPoint(Ir.copy(t.center).sub(Ll))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},yi=new O,Ul=new O,$o=new O,Gi=new O,Nl=new O,Jo=new O,Fl=new O,Yr=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,yi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=yi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(yi.copy(this.origin).addScaledVector(this.direction,e),yi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ul.copy(t).add(e).multiplyScalar(.5),$o.copy(e).sub(t).normalize(),Gi.copy(this.origin).sub(Ul);let r=t.distanceTo(e)*.5,o=-this.direction.dot($o),a=Gi.dot(this.direction),l=-Gi.dot($o),c=Gi.lengthSq(),h=Math.abs(1-o*o),f,p,d,g;if(h>0)if(f=o*l-a,p=o*a-l,g=r*h,f>=0)if(p>=-g)if(p<=g){let v=1/h;f*=v,p*=v,d=f*(f+o*p+2*a)+p*(o*f+p+2*l)+c}else p=r,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*l)+c;else p=-r,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*l)+c;else p<=-g?(f=Math.max(0,-(-o*r+a)),p=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+p*(p+2*l)+c):p<=g?(f=0,p=Math.min(Math.max(-r,-l),r),d=p*(p+2*l)+c):(f=Math.max(0,-(o*r+a)),p=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+p*(p+2*l)+c);else p=o>0?-r:r,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ul).addScaledVector($o,p),d}intersectSphere(t,e){yi.subVectors(t.center,this.origin);let n=yi.dot(this.direction),s=yi.dot(yi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-p.z)*f,l=(t.max.z-p.z)*f):(a=(t.max.z-p.z)*f,l=(t.min.z-p.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,yi)!==null}intersectTriangle(t,e,n,s,r){Nl.subVectors(e,t),Jo.subVectors(n,t),Fl.crossVectors(Nl,Jo);let o=this.direction.dot(Fl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Gi.subVectors(this.origin,t);let l=a*this.direction.dot(Jo.crossVectors(Gi,Jo));if(l<0)return null;let c=a*this.direction.dot(Nl.cross(Gi));if(c<0||l+c>o)return null;let h=-a*Gi.dot(Fl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ae=class i{constructor(t,e,n,s,r,o,a,l,c,h,f,p,d,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,p,d,g,v,m)}set(t,e,n,s,r,o,a,l,c,h,f,p,d,g,v,m){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=h,u[10]=f,u[14]=p,u[3]=d,u[7]=g,u[11]=v,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Us.setFromMatrixColumn(t,0).length(),r=1/Us.setFromMatrixColumn(t,1).length(),o=1/Us.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let p=o*h,d=o*f,g=a*h,v=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+g*c,e[5]=p-v*c,e[9]=-a*l,e[2]=v-p*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let p=l*h,d=l*f,g=c*h,v=c*f;e[0]=p+v*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=v+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*h,d=l*f,g=c*h,v=c*f;e[0]=p-v*a,e[4]=-o*f,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=v-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*h,d=o*f,g=a*h,v=a*f;e[0]=l*h,e[4]=g*c-d,e[8]=p*c+v,e[1]=l*f,e[5]=v*c+p,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,d=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=v-p*f,e[8]=g*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+g,e[10]=p-v*f}else if(t.order==="XZY"){let p=o*l,d=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=p*f+v,e[5]=o*h,e[9]=d*f-g,e[2]=g*f-d,e[6]=a*h,e[10]=v*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(em,t,nm)}lookAt(t,e,n){let s=this.elements;return An.subVectors(t,e),An.lengthSq()===0&&(An.z=1),An.normalize(),Hi.crossVectors(n,An),Hi.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),Hi.crossVectors(n,An)),Hi.normalize(),Ko.crossVectors(An,Hi),s[0]=Hi.x,s[4]=Ko.x,s[8]=An.x,s[1]=Hi.y,s[5]=Ko.y,s[9]=An.y,s[2]=Hi.z,s[6]=Ko.z,s[10]=An.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],p=n[9],d=n[13],g=n[2],v=n[6],m=n[10],u=n[14],_=n[3],M=n[7],y=n[11],x=n[15],b=s[0],w=s[4],E=s[8],S=s[12],T=s[1],R=s[5],C=s[9],N=s[13],D=s[2],L=s[6],U=s[10],z=s[14],F=s[3],$=s[7],Y=s[11],it=s[15];return r[0]=o*b+a*T+l*D+c*F,r[4]=o*w+a*R+l*L+c*$,r[8]=o*E+a*C+l*U+c*Y,r[12]=o*S+a*N+l*z+c*it,r[1]=h*b+f*T+p*D+d*F,r[5]=h*w+f*R+p*L+d*$,r[9]=h*E+f*C+p*U+d*Y,r[13]=h*S+f*N+p*z+d*it,r[2]=g*b+v*T+m*D+u*F,r[6]=g*w+v*R+m*L+u*$,r[10]=g*E+v*C+m*U+u*Y,r[14]=g*S+v*N+m*z+u*it,r[3]=_*b+M*T+y*D+x*F,r[7]=_*w+M*R+y*L+x*$,r[11]=_*E+M*C+y*U+x*Y,r[15]=_*S+M*N+y*z+x*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],p=t[10],d=t[14],g=t[3],v=t[7],m=t[11],u=t[15];return g*(+r*l*f-s*c*f-r*a*p+n*c*p+s*a*d-n*l*d)+v*(+e*l*d-e*c*p+r*o*p-s*o*d+s*c*h-r*l*h)+m*(+e*c*f-e*a*d-r*o*f+n*o*d+r*a*h-n*c*h)+u*(-s*a*h-e*l*f+e*a*p+s*o*f-n*o*p+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],p=t[10],d=t[11],g=t[12],v=t[13],m=t[14],u=t[15],_=f*m*c-v*p*c+v*l*d-a*m*d-f*l*u+a*p*u,M=g*p*c-h*m*c-g*l*d+o*m*d+h*l*u-o*p*u,y=h*v*c-g*f*c+g*a*d-o*v*d-h*a*u+o*f*u,x=g*f*l-h*v*l-g*a*p+o*v*p+h*a*m-o*f*m,b=e*_+n*M+s*y+r*x;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/b;return t[0]=_*w,t[1]=(v*p*r-f*m*r-v*s*d+n*m*d+f*s*u-n*p*u)*w,t[2]=(a*m*r-v*l*r+v*s*c-n*m*c-a*s*u+n*l*u)*w,t[3]=(f*l*r-a*p*r-f*s*c+n*p*c+a*s*d-n*l*d)*w,t[4]=M*w,t[5]=(h*m*r-g*p*r+g*s*d-e*m*d-h*s*u+e*p*u)*w,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*u-e*l*u)*w,t[7]=(o*p*r-h*l*r+h*s*c-e*p*c-o*s*d+e*l*d)*w,t[8]=y*w,t[9]=(g*f*r-h*v*r-g*n*d+e*v*d+h*n*u-e*f*u)*w,t[10]=(o*v*r-g*a*r+g*n*c-e*v*c-o*n*u+e*a*u)*w,t[11]=(h*a*r-o*f*r-h*n*c+e*f*c+o*n*d-e*a*d)*w,t[12]=x*w,t[13]=(h*v*s-g*f*s+g*n*p-e*v*p-h*n*m+e*f*m)*w,t[14]=(g*a*s-o*v*s-g*n*l+e*v*l+o*n*m-e*a*m)*w,t[15]=(o*f*s-h*a*s+h*n*l-e*f*l-o*n*p+e*a*p)*w,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,p=r*c,d=r*h,g=r*f,v=o*h,m=o*f,u=a*f,_=l*c,M=l*h,y=l*f,x=n.x,b=n.y,w=n.z;return s[0]=(1-(v+u))*x,s[1]=(d+y)*x,s[2]=(g-M)*x,s[3]=0,s[4]=(d-y)*b,s[5]=(1-(p+u))*b,s[6]=(m+_)*b,s[7]=0,s[8]=(g+M)*w,s[9]=(m-_)*w,s[10]=(1-(p+v))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Us.set(s[0],s[1],s[2]).length(),o=Us.set(s[4],s[5],s[6]).length(),a=Us.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Wn.copy(this);let c=1/r,h=1/o,f=1/a;return Wn.elements[0]*=c,Wn.elements[1]*=c,Wn.elements[2]*=c,Wn.elements[4]*=h,Wn.elements[5]*=h,Wn.elements[6]*=h,Wn.elements[8]*=f,Wn.elements[9]*=f,Wn.elements[10]*=f,e.setFromRotationMatrix(Wn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Yn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),p=(e+t)/(e-t),d=(n+s)/(n-s),g,v;if(l)g=r/(o-r),v=o*r/(o-r);else if(a===Yn)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Xr)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Yn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),p=-(e+t)/(e-t),d=-(n+s)/(n-s),g,v;if(l)g=1/(o-r),v=o/(o-r);else if(a===Yn)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===Xr)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Us=new O,Wn=new ae,em=new O(0,0,0),nm=new O(1,1,1),Hi=new O,Ko=new O,An=new O,s0=new ae,r0=new pn,Un=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],p=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ie(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return s0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(s0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return r0.setFromEuler(this),this.setFromQuaternion(r0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Un.DEFAULT_ORDER="XYZ";var Zr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},im=0,o0=new O,Ns=new pn,_i=new ae,jo=new O,Pr=new O,sm=new O,rm=new pn,a0=new O(1,0,0),c0=new O(0,1,0),l0=new O(0,0,1),h0={type:"added"},om={type:"removed"},Fs={type:"childadded",child:null},Bl={type:"childremoved",child:null},Le=class i extends Ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=wi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new Un,n=new pn,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ae},normalMatrix:{value:new ne}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ns.setFromAxisAngle(t,e),this.quaternion.multiply(Ns),this}rotateOnWorldAxis(t,e){return Ns.setFromAxisAngle(t,e),this.quaternion.premultiply(Ns),this}rotateX(t){return this.rotateOnAxis(a0,t)}rotateY(t){return this.rotateOnAxis(c0,t)}rotateZ(t){return this.rotateOnAxis(l0,t)}translateOnAxis(t,e){return o0.copy(t).applyQuaternion(this.quaternion),this.position.add(o0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(a0,t)}translateY(t){return this.translateOnAxis(c0,t)}translateZ(t){return this.translateOnAxis(l0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?jo.copy(t):jo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(Pr,jo,this.up):_i.lookAt(jo,Pr,this.up),this.quaternion.setFromRotationMatrix(_i),s&&(_i.extractRotation(s.matrixWorld),Ns.setFromRotationMatrix(_i),this.quaternion.premultiply(Ns.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(h0),Fs.child=t,this.dispatchEvent(Fs),Fs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(om),Bl.child=t,this.dispatchEvent(Bl),Bl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_i.multiply(t.parent.matrixWorld)),t.applyMatrix4(_i),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(h0),Fs.child=t,this.dispatchEvent(Fs),Fs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,t,sm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,rm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),p=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Le.DEFAULT_UP=new O(0,1,0);Le.DEFAULT_MATRIX_AUTO_UPDATE=!0;Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xn=new O,Mi=new O,Ol=new O,bi=new O,Bs=new O,Os=new O,u0=new O,kl=new O,zl=new O,Vl=new O,Gl=new ye,Hl=new ye,Wl=new ye,Si=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Xn.subVectors(t,e),s.cross(Xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Xn.subVectors(s,e),Mi.subVectors(n,e),Ol.subVectors(t,e);let o=Xn.dot(Xn),a=Xn.dot(Mi),l=Xn.dot(Ol),c=Mi.dot(Mi),h=Mi.dot(Ol),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let p=1/f,d=(c*l-a*h)*p,g=(o*h-a*l)*p;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,bi.x),l.addScaledVector(o,bi.y),l.addScaledVector(a,bi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Gl.setScalar(0),Hl.setScalar(0),Wl.setScalar(0),Gl.fromBufferAttribute(t,e),Hl.fromBufferAttribute(t,n),Wl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Gl,r.x),o.addScaledVector(Hl,r.y),o.addScaledVector(Wl,r.z),o}static isFrontFacing(t,e,n,s){return Xn.subVectors(n,e),Mi.subVectors(t,e),Xn.cross(Mi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xn.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),Xn.cross(Mi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Bs.subVectors(s,n),Os.subVectors(r,n),kl.subVectors(t,n);let l=Bs.dot(kl),c=Os.dot(kl);if(l<=0&&c<=0)return e.copy(n);zl.subVectors(t,s);let h=Bs.dot(zl),f=Os.dot(zl);if(h>=0&&f<=h)return e.copy(s);let p=l*f-h*c;if(p<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Bs,o);Vl.subVectors(t,r);let d=Bs.dot(Vl),g=Os.dot(Vl);if(g>=0&&d<=g)return e.copy(r);let v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Os,a);let m=h*g-d*f;if(m<=0&&f-h>=0&&d-g>=0)return u0.subVectors(r,s),a=(f-h)/(f-h+(d-g)),e.copy(s).addScaledVector(u0,a);let u=1/(m+v+p);return o=v*u,a=p*u,e.copy(n).addScaledVector(Bs,o).addScaledVector(Os,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},vf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wi={h:0,s:0,l:0},Qo={h:0,s:0,l:0};function Xl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ut=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ee){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=he.workingColorSpace){return this.r=t,this.g=e,this.b=n,he.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=he.workingColorSpace){if(t=Mh(t,1),e=ie(e,0,1),n=ie(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Xl(o,r,t+1/3),this.g=Xl(o,r,t),this.b=Xl(o,r,t-1/3)}return he.colorSpaceToWorking(this,s),this}setStyle(t,e=Ee){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ee){let n=vf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ti(t.r),this.g=Ti(t.g),this.b=Ti(t.b),this}copyLinearToSRGB(t){return this.r=Zs(t.r),this.g=Zs(t.g),this.b=Zs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ee){return he.workingToColorSpace(an.copy(this),t),Math.round(ie(an.r*255,0,255))*65536+Math.round(ie(an.g*255,0,255))*256+Math.round(ie(an.b*255,0,255))}getHexString(t=Ee){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(an.copy(this),e);let n=an.r,s=an.g,r=an.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(an.copy(this),e),t.r=an.r,t.g=an.g,t.b=an.b,t}getStyle(t=Ee){he.workingToColorSpace(an.copy(this),t);let e=an.r,n=an.g,s=an.b;return t!==Ee?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Wi),this.setHSL(Wi.h+t,Wi.s+e,Wi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Wi),t.getHSL(Qo);let n=zr(Wi.h,Qo.h,e),s=zr(Wi.s,Qo.s,e),r=zr(Wi.l,Qo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new Ut;Ut.NAMES=vf;var am=0,Zn=class extends Ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=wi(),this.name="",this.type="Material",this.blending=hs,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ya,this.blendDst=_a,this.blendEquation=Yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ls,this.stencilZFail=ls,this.stencilZPass=ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==hs&&(n.blending=this.blending),this.side!==Ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ya&&(n.blendSrc=this.blendSrc),this.blendDst!==_a&&(n.blendDst=this.blendDst),this.blendEquation!==Yi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==us&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==sh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ls&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ls&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ls&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},jt=class extends Zn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ye=new O,ta=new Pt,cm=0,We=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ba,this.updateRanges=[],this.gpuType=Kn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ta.fromBufferAttribute(this,e),ta.applyMatrix3(t),this.setXY(e,ta.x,ta.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=qn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=xe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=qn(e,this.array)),e}setX(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=qn(e,this.array)),e}setY(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=qn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=qn(e,this.array)),e}setW(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array),s=xe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array),s=xe(s,this.array),r=xe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ba&&(t.usage=this.usage),t}};var $r=class extends We{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Jr=class extends We{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Qt=class extends We{constructor(t,e,n){super(new Float32Array(t),e,n)}},lm=0,Ln=new ae,ql=new Le,ks=new O,Cn=new ai,Dr=new ai,tn=new O,le=class i extends Ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=wi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bh(t)?Jr:$r)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ne().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ln.makeRotationFromQuaternion(t),this.applyMatrix4(Ln),this}rotateX(t){return Ln.makeRotationX(t),this.applyMatrix4(Ln),this}rotateY(t){return Ln.makeRotationY(t),this.applyMatrix4(Ln),this}rotateZ(t){return Ln.makeRotationZ(t),this.applyMatrix4(Ln),this}translate(t,e,n){return Ln.makeTranslation(t,e,n),this.applyMatrix4(Ln),this}scale(t,e,n){return Ln.makeScale(t,e,n),this.applyMatrix4(Ln),this}lookAt(t){return ql.lookAt(t),ql.updateMatrix(),this.applyMatrix4(ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Qt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Dr.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(Cn.min,Dr.min),Cn.expandByPoint(tn),tn.addVectors(Cn.max,Dr.max),Cn.expandByPoint(tn)):(Cn.expandByPoint(Dr.min),Cn.expandByPoint(Dr.max))}Cn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)tn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(tn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)tn.fromBufferAttribute(a,c),l&&(ks.fromBufferAttribute(t,c),tn.add(ks)),s=Math.max(s,n.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new We(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let E=0;E<n.count;E++)a[E]=new O,l[E]=new O;let c=new O,h=new O,f=new O,p=new Pt,d=new Pt,g=new Pt,v=new O,m=new O;function u(E,S,T){c.fromBufferAttribute(n,E),h.fromBufferAttribute(n,S),f.fromBufferAttribute(n,T),p.fromBufferAttribute(r,E),d.fromBufferAttribute(r,S),g.fromBufferAttribute(r,T),h.sub(c),f.sub(c),d.sub(p),g.sub(p);let R=1/(d.x*g.y-g.x*d.y);isFinite(R)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(R),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(R),a[E].add(v),a[S].add(v),a[T].add(v),l[E].add(m),l[S].add(m),l[T].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let E=0,S=_.length;E<S;++E){let T=_[E],R=T.start,C=T.count;for(let N=R,D=R+C;N<D;N+=3)u(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let M=new O,y=new O,x=new O,b=new O;function w(E){x.fromBufferAttribute(s,E),b.copy(x);let S=a[E];M.copy(S),M.sub(x.multiplyScalar(x.dot(S))).normalize(),y.crossVectors(b,S);let R=y.dot(l[E])<0?-1:1;o.setXYZW(E,M.x,M.y,M.z,R)}for(let E=0,S=_.length;E<S;++E){let T=_[E],R=T.start,C=T.count;for(let N=R,D=R+C;N<D;N+=3)w(t.getX(N+0)),w(t.getX(N+1)),w(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new We(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);let s=new O,r=new O,o=new O,a=new O,l=new O,c=new O,h=new O,f=new O;if(t)for(let p=0,d=t.count;p<d;p+=3){let g=t.getX(p+0),v=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,d=e.count;p<d;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)tn.fromBufferAttribute(t,e),tn.normalize(),t.setXYZ(e,tn.x,tn.y,tn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,p=new c.constructor(l.length*h),d=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let u=0;u<h;u++)p[g++]=c[d++]}return new We(p,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let p=c[h],d=t(p,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,p=c.length;f<p;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let p=0,d=f.length;p<d;p++)h.push(f[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},f0=new ae,as=new Yr,ea=new Ci,d0=new O,na=new O,ia=new O,sa=new O,Yl=new O,ra=new O,p0=new O,oa=new O,ze=class extends Le{constructor(t=new le,e=new jt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ra.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(Yl.fromBufferAttribute(f,t),o?ra.addScaledVector(Yl,h):ra.addScaledVector(Yl.sub(e),h))}e.add(ra)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ea.copy(n.boundingSphere),ea.applyMatrix4(r),as.copy(t.ray).recast(t.near),!(ea.containsPoint(as.origin)===!1&&(as.intersectSphere(ea,d0)===null||as.origin.distanceToSquared(d0)>(t.far-t.near)**2))&&(f0.copy(r).invert(),as.copy(t.ray).applyMatrix4(f0),!(n.boundingBox!==null&&as.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,as)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,p=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=p.length;g<v;g++){let m=p[g],u=o[m.materialIndex],_=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,x=M;y<x;y+=3){let b=a.getX(y),w=a.getX(y+1),E=a.getX(y+2);s=aa(this,u,t,n,c,h,f,b,w,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=g,u=v;m<u;m+=3){let _=a.getX(m),M=a.getX(m+1),y=a.getX(m+2);s=aa(this,o,t,n,c,h,f,_,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=p.length;g<v;g++){let m=p[g],u=o[m.materialIndex],_=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,x=M;y<x;y+=3){let b=y,w=y+1,E=y+2;s=aa(this,u,t,n,c,h,f,b,w,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=g,u=v;m<u;m+=3){let _=m,M=m+1,y=m+2;s=aa(this,o,t,n,c,h,f,_,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function hm(i,t,e,n,s,r,o,a){let l;if(t.side===sn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ei,a),l===null)return null;oa.copy(a),oa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(oa);return c<e.near||c>e.far?null:{distance:c,point:oa.clone(),object:i}}function aa(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,na),i.getVertexPosition(l,ia),i.getVertexPosition(c,sa);let h=hm(i,t,e,n,na,ia,sa,p0);if(h){let f=new O;Si.getBarycoord(p0,na,ia,sa,f),s&&(h.uv=Si.getInterpolatedAttribute(s,a,l,c,f,new Pt)),r&&(h.uv1=Si.getInterpolatedAttribute(r,a,l,c,f,new Pt)),o&&(h.normal=Si.getInterpolatedAttribute(o,a,l,c,f,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new O,materialIndex:0};Si.getNormal(na,ia,sa,p.normal),h.face=p,h.barycoord=f}return h}var Nn=class i extends le{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],p=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(f,2));function g(v,m,u,_,M,y,x,b,w,E,S){let T=y/w,R=x/E,C=y/2,N=x/2,D=b/2,L=w+1,U=E+1,z=0,F=0,$=new O;for(let Y=0;Y<U;Y++){let it=Y*R-N;for(let dt=0;dt<L;dt++){let It=dt*T-C;$[v]=It*_,$[m]=it*M,$[u]=D,c.push($.x,$.y,$.z),$[v]=0,$[m]=0,$[u]=b>0?1:-1,h.push($.x,$.y,$.z),f.push(dt/w),f.push(1-Y/E),z+=1}}for(let Y=0;Y<E;Y++)for(let it=0;it<w;it++){let dt=p+it+L*Y,It=p+it+L*(Y+1),Dt=p+(it+1)+L*(Y+1),Ft=p+(it+1)+L*Y;l.push(dt,It,Ft),l.push(It,Dt,Ft),F+=6}a.addGroup(d,F,S),d+=F,p+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function vs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function hn(i){let t={};for(let e=0;e<i.length;e++){let n=vs(i[e]);for(let s in n)t[s]=n[s]}return t}function um(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Sh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var yf={clone:vs,merge:hn},fm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$e=class extends Zn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fm,this.fragmentShader=dm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vs(t.uniforms),this.uniformsGroups=um(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Kr=class extends Le{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Xi=new O,m0=new Pt,g0=new Pt,He=class extends Kr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ks*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(kr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ks*2*Math.atan(Math.tan(kr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Xi.x,Xi.y).multiplyScalar(-t/Xi.z),Xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xi.x,Xi.y).multiplyScalar(-t/Xi.z)}getViewSize(t,e){return this.getViewBounds(t,m0,g0),e.subVectors(g0,m0)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(kr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},zs=-90,Vs=1,Ea=class extends Le{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new He(zs,Vs,t,e);s.layers=this.layers,this.add(s);let r=new He(zs,Vs,t,e);r.layers=this.layers,this.add(r);let o=new He(zs,Vs,t,e);o.layers=this.layers,this.add(o);let a=new He(zs,Vs,t,e);a.layers=this.layers,this.add(a);let l=new He(zs,Vs,t,e);l.layers=this.layers,this.add(l);let c=new He(zs,Vs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Xr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,p,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},jr=class extends en{constructor(t=[],e=gs,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Aa=class extends Mn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new jr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Nn(5,5,5),r=new $e({name:"CubemapFromEquirect",uniforms:vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:Pi});r.uniforms.tEquirect.value=e;let o=new ze(s,r),a=e.minFilter;return e.minFilter===Qi&&(e.minFilter=dn),new Ea(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Yt=class extends Le{constructor(){super(),this.isGroup=!0,this.type="Group"}},pm={type:"move"},er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),u=this._getHandJoint(c,v);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=h.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&p>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(pm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Yt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Qr=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ut(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ri=class extends Le{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},to=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ba,this.updateRanges=[],this.version=0,this.uuid=wi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},fn=new O,nr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix4(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyNormalMatrix(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.transformDirection(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=qn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=xe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=qn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=qn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=qn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=qn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array),s=xe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array),s=xe(s,this.array),r=xe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new We(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ir=class extends Zn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Gs,Lr=new O,Hs=new O,Ws=new O,Xs=new Pt,Ur=new Pt,_f=new ae,ca=new O,Nr=new O,la=new O,x0=new Pt,Zl=new Pt,v0=new Pt,eo=class extends Le{constructor(t=new ir){if(super(),this.isSprite=!0,this.type="Sprite",Gs===void 0){Gs=new le;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new to(e,5);Gs.setIndex([0,1,2,0,2,3]),Gs.setAttribute("position",new nr(n,3,0,!1)),Gs.setAttribute("uv",new nr(n,2,3,!1))}this.geometry=Gs,this.material=t,this.center=new Pt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hs.setFromMatrixScale(this.matrixWorld),_f.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ws.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hs.multiplyScalar(-Ws.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;ha(ca.set(-.5,-.5,0),Ws,o,Hs,s,r),ha(Nr.set(.5,-.5,0),Ws,o,Hs,s,r),ha(la.set(.5,.5,0),Ws,o,Hs,s,r),x0.set(0,0),Zl.set(1,0),v0.set(1,1);let a=t.ray.intersectTriangle(ca,Nr,la,!1,Lr);if(a===null&&(ha(Nr.set(-.5,.5,0),Ws,o,Hs,s,r),Zl.set(0,1),a=t.ray.intersectTriangle(ca,la,Nr,!1,Lr),a===null))return;let l=t.ray.origin.distanceTo(Lr);l<t.near||l>t.far||e.push({distance:l,point:Lr.clone(),uv:Si.getInterpolation(Lr,ca,Nr,la,x0,Zl,v0,new Pt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function ha(i,t,e,n,s,r){Xs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ur.x=r*Xs.x-s*Xs.y,Ur.y=s*Xs.x+r*Xs.y):Ur.copy(Xs),i.copy(t),i.x+=Ur.x,i.y+=Ur.y,i.applyMatrix4(_f)}var Ca=class extends en{constructor(t=null,e=1,n=1,s,r,o,a,l,c=cn,h=cn,f,p){super(null,o,a,l,c,h,s,r,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $i=class extends We{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},qs=new ae,y0=new ae,ua=[],_0=new ai,mm=new ae,Fr=new ze,Br=new Ci,ln=class extends ze{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new $i(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,mm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ai),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qs),_0.copy(t.boundingBox).applyMatrix4(qs),this.boundingBox.union(_0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ci),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qs),Br.copy(t.boundingSphere).applyMatrix4(qs),this.boundingSphere.union(Br)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Fr.geometry=this.geometry,Fr.material=this.material,Fr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Br.copy(this.boundingSphere),Br.applyMatrix4(n),t.ray.intersectsSphere(Br)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qs),y0.multiplyMatrices(n,qs),Fr.matrixWorld=y0,Fr.raycast(t,ua);for(let o=0,a=ua.length;o<a;o++){let l=ua[o];l.instanceId=r,l.object=this,e.push(l)}ua.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new $i(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ca(new Float32Array(s*this.count),s,this.count,hc,Kn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},$l=new O,gm=new O,xm=new ne,oi=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=$l.subVectors(n,e).cross(gm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta($l),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||xm.getNormalMatrix(t),s=this.coplanarPoint($l).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},cs=new Ci,vm=new Pt(.5,.5),fa=new O,sr=class{constructor(t=new oi,e=new oi,n=new oi,s=new oi,r=new oi,o=new oi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Yn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],p=r[6],d=r[7],g=r[8],v=r[9],m=r[10],u=r[11],_=r[12],M=r[13],y=r[14],x=r[15];if(s[0].setComponents(c-o,d-h,u-g,x-_).normalize(),s[1].setComponents(c+o,d+h,u+g,x+_).normalize(),s[2].setComponents(c+a,d+f,u+v,x+M).normalize(),s[3].setComponents(c-a,d-f,u-v,x-M).normalize(),n)s[4].setComponents(l,p,m,y).normalize(),s[5].setComponents(c-l,d-p,u-m,x-y).normalize();else if(s[4].setComponents(c-l,d-p,u-m,x-y).normalize(),e===Yn)s[5].setComponents(c+l,d+p,u+m,x+y).normalize();else if(e===Xr)s[5].setComponents(l,p,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),cs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),cs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(cs)}intersectsSprite(t){cs.center.set(0,0,0);let e=vm.distanceTo(t.center);return cs.radius=.7071067811865476+e,cs.applyMatrix4(t.matrixWorld),this.intersectsSphere(cs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(fa.x=s.normal.x>0?t.max.x:t.min.x,fa.y=s.normal.y>0?t.max.y:t.min.y,fa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(fa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var rr=class extends Zn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ra=new O,Ia=new O,M0=new ae,Or=new Yr,da=new Ci,Jl=new O,b0=new O,Pa=class extends Le{constructor(t=new le,e=new rr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ra.fromBufferAttribute(e,s-1),Ia.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ra.distanceTo(Ia);t.setAttribute("lineDistance",new Qt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),da.copy(n.boundingSphere),da.applyMatrix4(s),da.radius+=r,t.ray.intersectsSphere(da)===!1)return;M0.copy(s).invert(),Or.copy(t.ray).applyMatrix4(M0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,p=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=d,m=g-1;v<m;v+=c){let u=h.getX(v),_=h.getX(v+1),M=pa(this,t,Or,l,u,_,v);M&&e.push(M)}if(this.isLineLoop){let v=h.getX(g-1),m=h.getX(d),u=pa(this,t,Or,l,v,m,g-1);u&&e.push(u)}}else{let d=Math.max(0,o.start),g=Math.min(p.count,o.start+o.count);for(let v=d,m=g-1;v<m;v+=c){let u=pa(this,t,Or,l,v,v+1,v);u&&e.push(u)}if(this.isLineLoop){let v=pa(this,t,Or,l,g-1,d,g-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function pa(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Ra.fromBufferAttribute(a,s),Ia.fromBufferAttribute(a,r),e.distanceSqToSegment(Ra,Ia,Jl,b0)>n)return;Jl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Jl);if(!(c<t.near||c>t.far))return{distance:c,point:b0.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var S0=new O,w0=new O,no=class extends Pa{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)S0.fromBufferAttribute(e,s),w0.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+S0.distanceTo(w0);t.setAttribute("lineDistance",new Qt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var io=class extends en{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=cn,this.minFilter=cn,this.generateMipmaps=!1,this.needsUpdate=!0}};var Xe=class extends en{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},so=class extends en{constructor(t,e,n=ts,s,r,o,a=cn,l=cn,c,h=Js,f=1){if(h!==Js&&h!==ur)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:f};super(p,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new tr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ro=class extends en{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var bn=class i extends le{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],p=[],d=[],g=0,v=[],m=n/2,u=0;_(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Qt(f,3)),this.setAttribute("normal",new Qt(p,3)),this.setAttribute("uv",new Qt(d,2));function _(){let y=new O,x=new O,b=0,w=(e-t)/n;for(let E=0;E<=r;E++){let S=[],T=E/r,R=T*(e-t)+t;for(let C=0;C<=s;C++){let N=C/s,D=N*l+a,L=Math.sin(D),U=Math.cos(D);x.x=R*L,x.y=-T*n+m,x.z=R*U,f.push(x.x,x.y,x.z),y.set(L,w,U).normalize(),p.push(y.x,y.y,y.z),d.push(N,1-T),S.push(g++)}v.push(S)}for(let E=0;E<s;E++)for(let S=0;S<r;S++){let T=v[S][E],R=v[S+1][E],C=v[S+1][E+1],N=v[S][E+1];(t>0||S!==0)&&(h.push(T,R,N),b+=3),(e>0||S!==r-1)&&(h.push(R,C,N),b+=3)}c.addGroup(u,b,0),u+=b}function M(y){let x=g,b=new Pt,w=new O,E=0,S=y===!0?t:e,T=y===!0?1:-1;for(let C=1;C<=s;C++)f.push(0,m*T,0),p.push(0,T,0),d.push(.5,.5),g++;let R=g;for(let C=0;C<=s;C++){let D=C/s*l+a,L=Math.cos(D),U=Math.sin(D);w.x=S*U,w.y=m*T,w.z=S*L,f.push(w.x,w.y,w.z),p.push(0,T,0),b.x=L*.5+.5,b.y=U*.5*T+.5,d.push(b.x,b.y),g++}for(let C=0;C<s;C++){let N=x+C,D=R+C;y===!0?h.push(D,D+1,N):h.push(D+1,D,N),E+=3}c.addGroup(u,E,y===!0?1:2),u+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var oo=class i extends le{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Qt(r,3)),this.setAttribute("normal",new Qt(r.slice(),3)),this.setAttribute("uv",new Qt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let M=new O,y=new O,x=new O;for(let b=0;b<e.length;b+=3)d(e[b+0],M),d(e[b+1],y),d(e[b+2],x),l(M,y,x,_)}function l(_,M,y,x){let b=x+1,w=[];for(let E=0;E<=b;E++){w[E]=[];let S=_.clone().lerp(y,E/b),T=M.clone().lerp(y,E/b),R=b-E;for(let C=0;C<=R;C++)C===0&&E===b?w[E][C]=S:w[E][C]=S.clone().lerp(T,C/R)}for(let E=0;E<b;E++)for(let S=0;S<2*(b-E)-1;S++){let T=Math.floor(S/2);S%2===0?(p(w[E][T+1]),p(w[E+1][T]),p(w[E][T])):(p(w[E][T+1]),p(w[E+1][T+1]),p(w[E+1][T]))}}function c(_){let M=new O;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(_),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){let _=new O;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];let y=m(_)/2/Math.PI+.5,x=u(_)/Math.PI+.5;o.push(y,1-x)}g(),f()}function f(){for(let _=0;_<o.length;_+=6){let M=o[_+0],y=o[_+2],x=o[_+4],b=Math.max(M,y,x),w=Math.min(M,y,x);b>.9&&w<.1&&(M<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),x<.2&&(o[_+4]+=1))}}function p(_){r.push(_.x,_.y,_.z)}function d(_,M){let y=_*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function g(){let _=new O,M=new O,y=new O,x=new O,b=new Pt,w=new Pt,E=new Pt;for(let S=0,T=0;S<r.length;S+=9,T+=6){_.set(r[S+0],r[S+1],r[S+2]),M.set(r[S+3],r[S+4],r[S+5]),y.set(r[S+6],r[S+7],r[S+8]),b.set(o[T+0],o[T+1]),w.set(o[T+2],o[T+3]),E.set(o[T+4],o[T+5]),x.copy(_).add(M).add(y).divideScalar(3);let R=m(x);v(b,T+0,_,R),v(w,T+2,M,R),v(E,T+4,y,R)}}function v(_,M,y,x){x<0&&_.x===1&&(o[M]=_.x-1),y.x===0&&y.z===0&&(o[M]=x/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function u(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},ao=class i extends oo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],p=n[s+1]-h,d=(o-h)/p;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Pt:new O);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new O,s=[],r=[],o=[],a=new O,l=new ae;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new O)}r[0]=new O,o[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ie(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ie(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},co=class extends Fn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Pt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=l-this.aX,d=c-this.aY;l=p*h-d*f+this.aX,c=p*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Da=class extends co{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function wh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let p=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;p*=h,d*=h,s(o,a,p,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var ma=new O,Kl=new wh,jl=new wh,Ql=new wh,Ji=class extends Fn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new O){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(ma.subVectors(s[0],s[1]).add(s[0]),c=ma);let f=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ma.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ma),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(p),d),m=Math.pow(p.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Kl.initNonuniformCatmullRom(c.x,f.x,p.x,h.x,g,v,m),jl.initNonuniformCatmullRom(c.y,f.y,p.y,h.y,g,v,m),Ql.initNonuniformCatmullRom(c.z,f.z,p.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Kl.initCatmullRom(c.x,f.x,p.x,h.x,this.tension),jl.initCatmullRom(c.y,f.y,p.y,h.y,this.tension),Ql.initCatmullRom(c.z,f.z,p.z,h.z,this.tension));return n.set(Kl.calc(l),jl.calc(l),Ql.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function T0(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function ym(i,t){let e=1-i;return e*e*t}function _m(i,t){return 2*(1-i)*i*t}function Mm(i,t){return i*i*t}function Vr(i,t,e,n){return ym(i,t)+_m(i,e)+Mm(i,n)}function bm(i,t){let e=1-i;return e*e*e*t}function Sm(i,t){let e=1-i;return 3*e*e*i*t}function wm(i,t){return 3*(1-i)*i*i*t}function Tm(i,t){return i*i*i*t}function Gr(i,t,e,n,s){return bm(i,t)+Sm(i,e)+wm(i,n)+Tm(i,s)}var La=class extends Fn{constructor(t=new Pt,e=new Pt,n=new Pt,s=new Pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Pt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Gr(t,s.x,r.x,o.x,a.x),Gr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ua=class extends Fn{constructor(t=new O,e=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Gr(t,s.x,r.x,o.x,a.x),Gr(t,s.y,r.y,o.y,a.y),Gr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Na=class extends Fn{constructor(t=new Pt,e=new Pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Pt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fa=class extends Fn{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ba=class extends Fn{constructor(t=new Pt,e=new Pt,n=new Pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Pt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Vr(t,s.x,r.x,o.x),Vr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},lo=class extends Fn{constructor(t=new O,e=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Vr(t,s.x,r.x,o.x),Vr(t,s.y,r.y,o.y),Vr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oa=class extends Fn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Pt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(T0(a,l.x,c.x,h.x,f.x),T0(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Pt().fromArray(s))}return this}},Em=Object.freeze({__proto__:null,ArcCurve:Da,CatmullRomCurve3:Ji,CubicBezierCurve:La,CubicBezierCurve3:Ua,EllipseCurve:co,LineCurve:Na,LineCurve3:Fa,QuadraticBezierCurve:Ba,QuadraticBezierCurve3:lo,SplineCurve:Oa});var ho=class i extends oo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},uo=class i extends le{constructor(t=[new Pt(0,-.5),new Pt(.5,0),new Pt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ie(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,f=new O,p=new Pt,d=new O,g=new O,v=new O,m=0,u=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,u=t[_+1].y-t[_].y,d.x=u*1,d.y=-m,d.z=u*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[_+1].x-t[_].x,u=t[_+1].y-t[_].y,d.x=u*1,d.y=-m,d.z=u*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(g)}for(let _=0;_<=e;_++){let M=n+_*h*s,y=Math.sin(M),x=Math.cos(M);for(let b=0;b<=t.length-1;b++){f.x=t[b].x*y,f.y=t[b].y,f.z=t[b].x*x,o.push(f.x,f.y,f.z),p.x=_/e,p.y=b/(t.length-1),a.push(p.x,p.y);let w=l[3*b+0]*y,E=l[3*b+1],S=l[3*b+0]*x;c.push(w,E,S)}}for(let _=0;_<e;_++)for(let M=0;M<t.length-1;M++){let y=M+_*t.length,x=y,b=y+t.length,w=y+t.length+1,E=y+1;r.push(x,b,E),r.push(w,E,b)}this.setIndex(r),this.setAttribute("position",new Qt(o,3)),this.setAttribute("uv",new Qt(a,2)),this.setAttribute("normal",new Qt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var pe=class i extends le{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,p=e/l,d=[],g=[],v=[],m=[];for(let u=0;u<h;u++){let _=u*p-o;for(let M=0;M<c;M++){let y=M*f-r;g.push(y,-_,0),v.push(0,0,1),m.push(M/a),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let _=0;_<a;_++){let M=_+c*u,y=_+c*(u+1),x=_+1+c*(u+1),b=_+1+c*u;d.push(M,y,b),d.push(y,x,b)}this.setIndex(d),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(v,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var $n=class i extends le{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new O,p=new O,d=[],g=[],v=[],m=[];for(let u=0;u<=n;u++){let _=[],M=u/n,y=0;u===0&&o===0?y=.5/e:u===n&&l===Math.PI&&(y=-.5/e);for(let x=0;x<=e;x++){let b=x/e;f.x=-t*Math.cos(s+b*r)*Math.sin(o+M*a),f.y=t*Math.cos(o+M*a),f.z=t*Math.sin(s+b*r)*Math.sin(o+M*a),g.push(f.x,f.y,f.z),p.copy(f).normalize(),v.push(p.x,p.y,p.z),m.push(b+y,1-M),_.push(c++)}h.push(_)}for(let u=0;u<n;u++)for(let _=0;_<e;_++){let M=h[u][_+1],y=h[u][_],x=h[u+1][_],b=h[u+1][_+1];(u!==0||o>0)&&d.push(M,y,b),(u!==n-1||l<Math.PI)&&d.push(y,x,b)}this.setIndex(d),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(v,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Pe=class i extends le{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new O,f=new O,p=new O;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let v=g/s*r,m=d/n*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(v),f.y=(t+e*Math.cos(m))*Math.sin(v),f.z=e*Math.sin(m),a.push(f.x,f.y,f.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),p.subVectors(f,h).normalize(),l.push(p.x,p.y,p.z),c.push(g/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let v=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,u=(s+1)*(d-1)+g,_=(s+1)*d+g;o.push(v,m,_),o.push(m,u,_)}this.setIndex(o),this.setAttribute("position",new Qt(a,3)),this.setAttribute("normal",new Qt(l,3)),this.setAttribute("uv",new Qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var fo=class i extends le{constructor(t=new lo(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new O,l=new O,c=new Pt,h=new O,f=[],p=[],d=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Qt(f,3)),this.setAttribute("normal",new Qt(p,3)),this.setAttribute("uv",new Qt(d,2));function v(){for(let M=0;M<e;M++)m(M);m(r===!1?e:0),_(),u()}function m(M){h=t.getPointAt(M/e,h);let y=o.normals[M],x=o.binormals[M];for(let b=0;b<=s;b++){let w=b/s*Math.PI*2,E=Math.sin(w),S=-Math.cos(w);l.x=S*y.x+E*x.x,l.y=S*y.y+E*x.y,l.z=S*y.z+E*x.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,f.push(a.x,a.y,a.z)}}function u(){for(let M=1;M<=e;M++)for(let y=1;y<=s;y++){let x=(s+1)*(M-1)+(y-1),b=(s+1)*M+(y-1),w=(s+1)*M+y,E=(s+1)*(M-1)+y;g.push(x,b,E),g.push(b,w,E)}}function _(){for(let M=0;M<=e;M++)for(let y=0;y<=s;y++)c.x=M/e,c.y=y/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Em[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Ve=class extends Zn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gc,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},po=class extends Ve{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Pt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ie(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ut(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ut(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ut(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var nn=class extends Zn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gc,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ka=class extends Zn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=of,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},za=class extends Zn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ga(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Am(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ds=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Va=class extends ds{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:eh,endingEnd:eh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case nh:r=t,a=2*e-n;break;case ih:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case nh:o=t,l=2*n-e;break;case ih:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),v=g*g,m=v*g,u=-p*m+2*p*v-p*g,_=(1+p)*m+(-1.5-2*p)*v+(-.5+p)*g+1,M=(-1-d)*m+(1.5+d)*v+.5*g,y=d*m-d*v;for(let x=0;x!==a;++x)r[x]=u*o[h+x]+_*o[c+x]+M*o[l+x]+y*o[f+x];return r}},Ga=class extends ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let p=0;p!==a;++p)r[p]=o[c+p]*f+o[l+p]*h;return r}},Ha=class extends ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Rn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ga(e,this.TimeBufferType),this.values=ga(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ga(t.times,Array),values:ga(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ha(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ga(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Va(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Hr:e=this.InterpolantFactoryMethodDiscrete;break;case Ma:e=this.InterpolantFactoryMethodLinear;break;case xa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hr;case this.InterpolantFactoryMethodLinear:return Ma;case this.InterpolantFactoryMethodSmooth:return xa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Am(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===xa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,p=f-n,d=f+n;for(let g=0;g!==n;++g){let v=e[f+g];if(v!==e[p+g]||v!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,p=o*n;for(let d=0;d!==n;++d)e[p+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Rn.prototype.ValueTypeName="";Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=Ma;var Ki=class extends Rn{constructor(t,e,n){super(t,e,n)}};Ki.prototype.ValueTypeName="bool";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=Hr;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Wa=class extends Rn{constructor(t,e,n,s){super(t,e,n,s)}};Wa.prototype.ValueTypeName="color";var Xa=class extends Rn{constructor(t,e,n,s){super(t,e,n,s)}};Xa.prototype.ValueTypeName="number";var qa=class extends ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)pn.slerpFlat(r,0,o,c-a,o,c,l);return r}},mo=class extends Rn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new qa(this.times,this.values,this.getValueSize(),t)}};mo.prototype.ValueTypeName="quaternion";mo.prototype.InterpolantFactoryMethodSmooth=void 0;var ji=class extends Rn{constructor(t,e,n){super(t,e,n)}};ji.prototype.ValueTypeName="string";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=Hr;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Ya=class extends Rn{constructor(t,e,n,s){super(t,e,n,s)}};Ya.prototype.ValueTypeName="vector";var va={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Za=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,p=c.length;f<p;f+=2){let d=c[f],g=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Mf=new Za,or=class{constructor(t){this.manager=t!==void 0?t:Mf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};or.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ys=new WeakMap,$a=class extends or{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=va.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let f=Ys.get(o);f===void 0&&(f=[],Ys.set(o,f)),f.push({onLoad:e,onError:s})}return o}let a=js("img");function l(){h(),e&&e(this);let f=Ys.get(this)||[];for(let p=0;p<f.length;p++){let d=f[p];d.onLoad&&d.onLoad(this)}Ys.delete(this),r.manager.itemEnd(t)}function c(f){h(),s&&s(f),va.remove(`image:${t}`);let p=Ys.get(this)||[];for(let d=0;d<p.length;d++){let g=p[d];g.onError&&g.onError(f)}Ys.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),va.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}};var go=class extends or{constructor(t){super(t)}load(t,e,n,s){let r=new en,o=new $a(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},xo=class extends Le{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ps=class extends xo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},th=new ae,E0=new O,A0=new O,rh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pt(512,512),this.mapType=Jn,this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sr,this._frameExtents=new Pt(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;E0.setFromMatrixPosition(t.matrixWorld),e.position.copy(E0),A0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(A0),e.updateMatrixWorld(),th.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(th,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(th)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ms=class extends Kr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},oh=class extends rh{constructor(){super(new ms(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ii=class extends xo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.target=new Le,this.shadow=new oh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var vo=class extends le{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ja=class extends He{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Th="\\[\\]\\.:\\/",Cm=new RegExp("["+Th+"]","g"),Eh="[^"+Th+"]",Rm="[^"+Th.replace("\\.","")+"]",Im=/((?:WC+[\/:])*)/.source.replace("WC",Eh),Pm=/(WCOD+)?/.source.replace("WCOD",Rm),Dm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Eh),Lm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Eh),Um=new RegExp("^"+Im+Pm+Dm+Lm+"$"),Nm=["material","materials","bones","map"],ah=class{constructor(t,e,n){let s=n||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ie=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Cm,"")}static parseTrackName(t){let e=Um.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Nm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ie.Composite=ah;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var uy=new Float32Array(1);function Ah(i,t,e,n){let s=Fm(n);switch(e){case gh:return i*t;case hc:return i*t/s.components*s.byteLength;case uc:return i*t/s.components*s.byteLength;case vh:return i*t*2/s.components*s.byteLength;case fc:return i*t*2/s.components*s.byteLength;case xh:return i*t*3/s.components*s.byteLength;case Bn:return i*t*4/s.components*s.byteLength;case dc:return i*t*4/s.components*s.byteLength;case bo:case So:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wo:case To:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case mc:case xc:return Math.max(i,16)*Math.max(t,8)/4;case pc:case gc:return Math.max(i,8)*Math.max(t,8)/2;case vc:case yc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case _c:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Mc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Sc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case wc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ec:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ac:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Cc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Rc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ic:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Pc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Dc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Lc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Uc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Nc:case Fc:case Bc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Oc:case kc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case zc:case Vc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Fm(i){switch(i){case Jn:case fh:return{byteLength:1,components:1};case cr:case dh:case lr:return{byteLength:2,components:1};case cc:case lc:return{byteLength:2,components:4};case ts:case ac:case Kn:return{byteLength:4,components:1};case ph:case mh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Xf(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Vm(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,g)=>d.start-g.start);let p=0;for(let d=1;d<f.length;d++){let g=f[p],v=f[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++p,f[p]=v)}f.length=p+1;for(let d=0,g=f.length;d<g;d++){let v=f[d];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Gm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Wm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ym=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,$m=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Km=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,t1=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,e1=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,n1=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,i1=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,s1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,r1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,o1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,a1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,c1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,l1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,h1=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,u1=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,f1=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,d1=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,p1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,m1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,g1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,x1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,v1="gl_FragColor = linearToOutputTexel( gl_FragColor );",y1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,M1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,b1=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,S1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,w1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,T1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,E1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,A1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,C1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,R1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,I1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,P1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,D1=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,L1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,U1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,N1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,F1=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,B1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,O1=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,k1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,z1=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,V1=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,G1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,H1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,W1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,X1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,q1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Y1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Z1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,J1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,K1=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,j1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Q1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,eg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ng=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ig=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,sg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,og=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,hg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,ug=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,xg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_g=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,wg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Tg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Eg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Ag=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Rg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ig=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Pg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ug=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ng=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Fg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,zg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Vg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Zg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,$g=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Jg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,tx=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ex=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,nx=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ix=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,sx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,ox=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ax=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,cx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,lx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,hx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ux=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,fx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,px=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,gx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,xx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,vx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,yx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,_x=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,se={alphahash_fragment:Gm,alphahash_pars_fragment:Hm,alphamap_fragment:Wm,alphamap_pars_fragment:Xm,alphatest_fragment:qm,alphatest_pars_fragment:Ym,aomap_fragment:Zm,aomap_pars_fragment:$m,batching_pars_vertex:Jm,batching_vertex:Km,begin_vertex:jm,beginnormal_vertex:Qm,bsdfs:t1,iridescence_fragment:e1,bumpmap_pars_fragment:n1,clipping_planes_fragment:i1,clipping_planes_pars_fragment:s1,clipping_planes_pars_vertex:r1,clipping_planes_vertex:o1,color_fragment:a1,color_pars_fragment:c1,color_pars_vertex:l1,color_vertex:h1,common:u1,cube_uv_reflection_fragment:f1,defaultnormal_vertex:d1,displacementmap_pars_vertex:p1,displacementmap_vertex:m1,emissivemap_fragment:g1,emissivemap_pars_fragment:x1,colorspace_fragment:v1,colorspace_pars_fragment:y1,envmap_fragment:_1,envmap_common_pars_fragment:M1,envmap_pars_fragment:b1,envmap_pars_vertex:S1,envmap_physical_pars_fragment:U1,envmap_vertex:w1,fog_vertex:T1,fog_pars_vertex:E1,fog_fragment:A1,fog_pars_fragment:C1,gradientmap_pars_fragment:R1,lightmap_pars_fragment:I1,lights_lambert_fragment:P1,lights_lambert_pars_fragment:D1,lights_pars_begin:L1,lights_toon_fragment:N1,lights_toon_pars_fragment:F1,lights_phong_fragment:B1,lights_phong_pars_fragment:O1,lights_physical_fragment:k1,lights_physical_pars_fragment:z1,lights_fragment_begin:V1,lights_fragment_maps:G1,lights_fragment_end:H1,logdepthbuf_fragment:W1,logdepthbuf_pars_fragment:X1,logdepthbuf_pars_vertex:q1,logdepthbuf_vertex:Y1,map_fragment:Z1,map_pars_fragment:$1,map_particle_fragment:J1,map_particle_pars_fragment:K1,metalnessmap_fragment:j1,metalnessmap_pars_fragment:Q1,morphinstance_vertex:tg,morphcolor_vertex:eg,morphnormal_vertex:ng,morphtarget_pars_vertex:ig,morphtarget_vertex:sg,normal_fragment_begin:rg,normal_fragment_maps:og,normal_pars_fragment:ag,normal_pars_vertex:cg,normal_vertex:lg,normalmap_pars_fragment:hg,clearcoat_normal_fragment_begin:ug,clearcoat_normal_fragment_maps:fg,clearcoat_pars_fragment:dg,iridescence_pars_fragment:pg,opaque_fragment:mg,packing:gg,premultiplied_alpha_fragment:xg,project_vertex:vg,dithering_fragment:yg,dithering_pars_fragment:_g,roughnessmap_fragment:Mg,roughnessmap_pars_fragment:bg,shadowmap_pars_fragment:Sg,shadowmap_pars_vertex:wg,shadowmap_vertex:Tg,shadowmask_pars_fragment:Eg,skinbase_vertex:Ag,skinning_pars_vertex:Cg,skinning_vertex:Rg,skinnormal_vertex:Ig,specularmap_fragment:Pg,specularmap_pars_fragment:Dg,tonemapping_fragment:Lg,tonemapping_pars_fragment:Ug,transmission_fragment:Ng,transmission_pars_fragment:Fg,uv_pars_fragment:Bg,uv_pars_vertex:Og,uv_vertex:kg,worldpos_vertex:zg,background_vert:Vg,background_frag:Gg,backgroundCube_vert:Hg,backgroundCube_frag:Wg,cube_vert:Xg,cube_frag:qg,depth_vert:Yg,depth_frag:Zg,distanceRGBA_vert:$g,distanceRGBA_frag:Jg,equirect_vert:Kg,equirect_frag:jg,linedashed_vert:Qg,linedashed_frag:tx,meshbasic_vert:ex,meshbasic_frag:nx,meshlambert_vert:ix,meshlambert_frag:sx,meshmatcap_vert:rx,meshmatcap_frag:ox,meshnormal_vert:ax,meshnormal_frag:cx,meshphong_vert:lx,meshphong_frag:hx,meshphysical_vert:ux,meshphysical_frag:fx,meshtoon_vert:dx,meshtoon_frag:px,points_vert:mx,points_frag:gx,shadow_vert:xx,shadow_frag:vx,sprite_vert:yx,sprite_frag:_x},Ct={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new Pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new Pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},hi={basic:{uniforms:hn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:hn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Ut(0)}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:hn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:hn([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:hn([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new Ut(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:hn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:hn([Ct.points,Ct.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:hn([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:hn([Ct.common,Ct.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:hn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:hn([Ct.sprite,Ct.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distanceRGBA:{uniforms:hn([Ct.common,Ct.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distanceRGBA_vert,fragmentShader:se.distanceRGBA_frag},shadow:{uniforms:hn([Ct.lights,Ct.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};hi.physical={uniforms:hn([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new Pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new Pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new Pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var Hc={r:0,b:0,g:0},ys=new Un,Mx=new ae;function bx(i,t,e,n,s,r,o){let a=new Ut(0),l=r===!0?0:1,c,h,f=null,p=0,d=null;function g(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?e:t).get(y)),y}function v(M){let y=!1,x=g(M);x===null?u(a,l):x&&x.isColor&&(u(x,1),y=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,y){let x=g(y);x&&(x.isCubeTexture||x.mapping===_o)?(h===void 0&&(h=new ze(new Nn(1,1,1),new $e({name:"BackgroundCubeMaterial",uniforms:vs(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,w,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ys.copy(y.backgroundRotation),ys.x*=-1,ys.y*=-1,ys.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ys.y*=-1,ys.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Mx.makeRotationFromEuler(ys)),h.material.toneMapped=he.getTransfer(x.colorSpace)!==ve,(f!==x||p!==x.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=x,p=x.version,d=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new ze(new pe(2,2),new $e({name:"BackgroundMaterial",uniforms:vs(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=he.getTransfer(x.colorSpace)!==ve,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||p!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=x,p=x.version,d=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function u(M,y){M.getRGB(Hc,Sh(i)),n.buffers.color.setClear(Hc.r,Hc.g,Hc.b,y,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,y=1){a.set(M),l=y,u(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,u(a,l)},render:v,addToRenderList:m,dispose:_}}function Sx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(T,R,C,N,D){let L=!1,U=f(N,C,R);r!==U&&(r=U,c(r.object)),L=d(T,N,C,D),L&&g(T,N,C,D),D!==null&&t.update(D,i.ELEMENT_ARRAY_BUFFER),(L||o)&&(o=!1,y(T,R,C,N),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return i.createVertexArray()}function c(T){return i.bindVertexArray(T)}function h(T){return i.deleteVertexArray(T)}function f(T,R,C){let N=C.wireframe===!0,D=n[T.id];D===void 0&&(D={},n[T.id]=D);let L=D[R.id];L===void 0&&(L={},D[R.id]=L);let U=L[N];return U===void 0&&(U=p(l()),L[N]=U),U}function p(T){let R=[],C=[],N=[];for(let D=0;D<e;D++)R[D]=0,C[D]=0,N[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:C,attributeDivisors:N,object:T,attributes:{},index:null}}function d(T,R,C,N){let D=r.attributes,L=R.attributes,U=0,z=C.getAttributes();for(let F in z)if(z[F].location>=0){let Y=D[F],it=L[F];if(it===void 0&&(F==="instanceMatrix"&&T.instanceMatrix&&(it=T.instanceMatrix),F==="instanceColor"&&T.instanceColor&&(it=T.instanceColor)),Y===void 0||Y.attribute!==it||it&&Y.data!==it.data)return!0;U++}return r.attributesNum!==U||r.index!==N}function g(T,R,C,N){let D={},L=R.attributes,U=0,z=C.getAttributes();for(let F in z)if(z[F].location>=0){let Y=L[F];Y===void 0&&(F==="instanceMatrix"&&T.instanceMatrix&&(Y=T.instanceMatrix),F==="instanceColor"&&T.instanceColor&&(Y=T.instanceColor));let it={};it.attribute=Y,Y&&Y.data&&(it.data=Y.data),D[F]=it,U++}r.attributes=D,r.attributesNum=U,r.index=N}function v(){let T=r.newAttributes;for(let R=0,C=T.length;R<C;R++)T[R]=0}function m(T){u(T,0)}function u(T,R){let C=r.newAttributes,N=r.enabledAttributes,D=r.attributeDivisors;C[T]=1,N[T]===0&&(i.enableVertexAttribArray(T),N[T]=1),D[T]!==R&&(i.vertexAttribDivisor(T,R),D[T]=R)}function _(){let T=r.newAttributes,R=r.enabledAttributes;for(let C=0,N=R.length;C<N;C++)R[C]!==T[C]&&(i.disableVertexAttribArray(C),R[C]=0)}function M(T,R,C,N,D,L,U){U===!0?i.vertexAttribIPointer(T,R,C,D,L):i.vertexAttribPointer(T,R,C,N,D,L)}function y(T,R,C,N){v();let D=N.attributes,L=C.getAttributes(),U=R.defaultAttributeValues;for(let z in L){let F=L[z];if(F.location>=0){let $=D[z];if($===void 0&&(z==="instanceMatrix"&&T.instanceMatrix&&($=T.instanceMatrix),z==="instanceColor"&&T.instanceColor&&($=T.instanceColor)),$!==void 0){let Y=$.normalized,it=$.itemSize,dt=t.get($);if(dt===void 0)continue;let It=dt.buffer,Dt=dt.type,Ft=dt.bytesPerElement,H=Dt===i.INT||Dt===i.UNSIGNED_INT||$.gpuType===ac;if($.isInterleavedBufferAttribute){let ut=$.data,at=ut.stride,Et=$.offset;if(ut.isInstancedInterleavedBuffer){for(let Mt=0;Mt<F.locationSize;Mt++)u(F.location+Mt,ut.meshPerAttribute);T.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Mt=0;Mt<F.locationSize;Mt++)m(F.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,It);for(let Mt=0;Mt<F.locationSize;Mt++)M(F.location+Mt,it/F.locationSize,Dt,Y,at*Ft,(Et+it/F.locationSize*Mt)*Ft,H)}else{if($.isInstancedBufferAttribute){for(let ut=0;ut<F.locationSize;ut++)u(F.location+ut,$.meshPerAttribute);T.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ut=0;ut<F.locationSize;ut++)m(F.location+ut);i.bindBuffer(i.ARRAY_BUFFER,It);for(let ut=0;ut<F.locationSize;ut++)M(F.location+ut,it/F.locationSize,Dt,Y,it*Ft,it/F.locationSize*ut*Ft,H)}}else if(U!==void 0){let Y=U[z];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(F.location,Y);break;case 3:i.vertexAttrib3fv(F.location,Y);break;case 4:i.vertexAttrib4fv(F.location,Y);break;default:i.vertexAttrib1fv(F.location,Y)}}}}_()}function x(){E();for(let T in n){let R=n[T];for(let C in R){let N=R[C];for(let D in N)h(N[D].object),delete N[D];delete R[C]}delete n[T]}}function b(T){if(n[T.id]===void 0)return;let R=n[T.id];for(let C in R){let N=R[C];for(let D in N)h(N[D].object),delete N[D];delete R[C]}delete n[T.id]}function w(T){for(let R in n){let C=n[R];if(C[T.id]===void 0)continue;let N=C[T.id];for(let D in N)h(N[D].object),delete N[D];delete C[T.id]}}function E(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:S,dispose:x,releaseStatesOfGeometry:b,releaseStatesOfProgram:w,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function wx(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function a(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let d=0;for(let g=0;g<f;g++)d+=h[g];e.update(d,n,1)}function l(c,h,f,p){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],p[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,p,0,f);let g=0;for(let v=0;v<f;v++)g+=h[v]*p[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Tx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==Bn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let E=w===lr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Jn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Kn&&!E)}function l(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),x=g>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:x,maxSamples:b}}function Ex(i){let t=this,e=null,n=0,s=!1,r=!1,o=new oi,a=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let d=f.length!==0||p||n!==0||s;return s=p,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){e=h(f,p,0)},this.setState=function(f,p,d){let g=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,u=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let _=r?0:n,M=_*4,y=u.clippingState||null;l.value=y,y=h(g,p,M,d);for(let x=0;x!==M;++x)y[x]=e[x];u.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,p,d,g){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let u=d+v*4,_=p.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<u)&&(m=new Float32Array(u));for(let M=0,y=d;M!==v;++M,y+=4)o.copy(f[M]).applyMatrix4(_,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Ax(i){let t=new WeakMap;function e(o,a){return a===ar?o.mapping=gs:a===rc&&(o.mapping=xs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ar||a===rc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Aa(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var dr=4,bf=[.125,.215,.35,.446,.526,.582],bs=20,Ch=new ms,Sf=new Ut,Rh=null,Ih=0,Ph=0,Dh=!1,Ms=(1+Math.sqrt(5))/2,fr=1/Ms,wf=[new O(-Ms,fr,0),new O(Ms,fr,0),new O(-fr,0,Ms),new O(fr,0,Ms),new O(0,Ms,-fr),new O(0,Ms,fr),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],Cx=new O,qc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Cx}=r;Rh=this._renderer.getRenderTarget(),Ih=this._renderer.getActiveCubeFace(),Ph=this._renderer.getActiveMipmapLevel(),Dh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Af(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ef(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Rh,Ih,Ph),this._renderer.xr.enabled=Dh,t.scissorTest=!1,Wc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===gs||t.mapping===xs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Rh=this._renderer.getRenderTarget(),Ih=this._renderer.getActiveCubeFace(),Ph=this._renderer.getActiveMipmapLevel(),Dh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:dn,minFilter:dn,generateMipmaps:!1,type:lr,format:Bn,colorSpace:fs,depthBuffer:!1},s=Tf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Tf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Rx(r)),this._blurMaterial=Ix(r,t,e)}return s}_compileMaterial(t){let e=new ze(this._lodPlanes[0],t);this._renderer.compile(e,Ch)}_sceneToCubeUV(t,e,n,s,r){let l=new He(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,p=f.autoClear,d=f.toneMapping;f.getClearColor(Sf),f.toneMapping=Li,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let v=new jt({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),m=new ze(new Nn,v),u=!1,_=t.background;_?_.isColor&&(v.color.copy(_),t.background=null,u=!0):(v.color.copy(Sf),u=!0);for(let M=0;M<6;M++){let y=M%3;y===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[M],r.y,r.z)):y===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[M]));let x=this._cubeSize;Wc(s,y*x,M>2?x:0,x,x),f.setRenderTarget(s),u&&f.render(m,l),f.render(t,l)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=d,f.autoClear=p,t.background=_}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===gs||t.mapping===xs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Af()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ef());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ze(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Wc(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Ch)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=wf[(s-r-1)%wf.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new ze(this._lodPlanes[s],c),p=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*bs-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):bs;m>bs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${bs}`);let u=[],_=0;for(let w=0;w<bs;++w){let E=w/v,S=Math.exp(-E*E/2);u.push(S),w===0?_+=S:w<m&&(_+=2*S)}for(let w=0;w<u.length;w++)u[w]=u[w]/_;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=u,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:M}=this;p.dTheta.value=g,p.mipInt.value=M-n;let y=this._sizeLods[s],x=3*y*(s>M-dr?s-M+dr:0),b=4*(this._cubeSize-y);Wc(e,x,b,3*y,2*y),l.setRenderTarget(e),l.render(f,Ch)}};function Rx(i){let t=[],e=[],n=[],s=i,r=i-dr+1+bf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-dr?l=bf[o-i+dr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,f=1+c,p=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,g=6,v=3,m=2,u=1,_=new Float32Array(v*g*d),M=new Float32Array(m*g*d),y=new Float32Array(u*g*d);for(let b=0;b<d;b++){let w=b%3*2/3-1,E=b>2?0:-1,S=[w,E,0,w+2/3,E,0,w+2/3,E+1,0,w,E,0,w+2/3,E+1,0,w,E+1,0];_.set(S,v*g*b),M.set(p,m*g*b);let T=[b,b,b,b,b,b];y.set(T,u*g*b)}let x=new le;x.setAttribute("position",new We(_,v)),x.setAttribute("uv",new We(M,m)),x.setAttribute("faceIndex",new We(y,u)),t.push(x),s>dr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Tf(i,t,e){let n=new Mn(i,t,e);return n.texture.mapping=_o,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Wc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Ix(i,t,e){let n=new Float32Array(bs),s=new O(0,1,0);return new $e({name:"SphericalGaussianBlur",defines:{n:bs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Gh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Ef(){return new $e({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Af(){return new $e({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Gh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Px(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===ar||l===rc,h=l===gs||l===xs;if(c||h){let f=t.get(a),p=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new qc(i)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new qc(i)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Dx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Qs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Lx(i,t,e,n){let s={},r=new WeakMap;function o(f){let p=f.target;p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id];let d=r.get(p);d&&(t.remove(d),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(f,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}function l(f){let p=f.attributes;for(let d in p)t.update(p[d],i.ARRAY_BUFFER)}function c(f){let p=[],d=f.index,g=f.attributes.position,v=0;if(d!==null){let _=d.array;v=d.version;for(let M=0,y=_.length;M<y;M+=3){let x=_[M+0],b=_[M+1],w=_[M+2];p.push(x,b,b,w,w,x)}}else if(g!==void 0){let _=g.array;v=g.version;for(let M=0,y=_.length/3-1;M<y;M+=3){let x=M+0,b=M+1,w=M+2;p.push(x,b,b,w,w,x)}}else return;let m=new(bh(p)?Jr:$r)(p,1);m.version=v;let u=r.get(f);u&&t.remove(u),r.set(f,m)}function h(f){let p=r.get(f);if(p){let d=f.index;d!==null&&p.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function Ux(i,t,e){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,d){i.drawElements(n,d,r,p*o),e.update(d,n,1)}function c(p,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,p*o,g),e.update(d,n,g))}function h(p,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,p,0,g);let m=0;for(let u=0;u<g;u++)m+=d[u];e.update(m,n,1)}function f(p,d,g,v){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<p.length;u++)c(p[u]/o,d[u],v[u]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,p,0,v,0,g);let u=0;for(let _=0;_<g;_++)u+=d[_]*v[_];e.update(u,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Nx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Fx(i,t,e){let n=new WeakMap,s=new ye;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,p=n.get(a);if(p===void 0||p.count!==f){let S=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",S)};p!==void 0&&p.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],M=0;d===!0&&(M=1),g===!0&&(M=2),v===!0&&(M=3);let y=a.attributes.position.count*M,x=1;y>t.maxTextureSize&&(x=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let b=new Float32Array(y*x*4*f),w=new qr(b,y,x,f);w.type=Kn,w.needsUpdate=!0;let E=M*4;for(let T=0;T<f;T++){let R=m[T],C=u[T],N=_[T],D=y*x*4*T;for(let L=0;L<R.count;L++){let U=L*E;d===!0&&(s.fromBufferAttribute(R,L),b[D+U+0]=s.x,b[D+U+1]=s.y,b[D+U+2]=s.z,b[D+U+3]=0),g===!0&&(s.fromBufferAttribute(C,L),b[D+U+4]=s.x,b[D+U+5]=s.y,b[D+U+6]=s.z,b[D+U+7]=0),v===!0&&(s.fromBufferAttribute(N,L),b[D+U+8]=s.x,b[D+U+9]=s.y,b[D+U+10]=s.z,b[D+U+11]=N.itemSize===4?s.w:1)}}p={count:f,texture:w,size:new Pt(y,x)},n.set(a,p),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function Bx(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var qf=new en,Cf=new so(1,1),Yf=new qr,Zf=new Ta,$f=new jr,Rf=[],If=[],Pf=new Float32Array(16),Df=new Float32Array(9),Lf=new Float32Array(4);function mr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Rf[s];if(r===void 0&&(r=new Float32Array(s),Rf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ke(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Zc(i,t){let e=If[t];e===void 0&&(e=new Int32Array(t),If[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ox(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function kx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2fv(this.addr,t),Ke(e,t)}}function zx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Je(e,t))return;i.uniform3fv(this.addr,t),Ke(e,t)}}function Vx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4fv(this.addr,t),Ke(e,t)}}function Gx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ke(e,t)}else{if(Je(e,n))return;Lf.set(n),i.uniformMatrix2fv(this.addr,!1,Lf),Ke(e,n)}}function Hx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ke(e,t)}else{if(Je(e,n))return;Df.set(n),i.uniformMatrix3fv(this.addr,!1,Df),Ke(e,n)}}function Wx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ke(e,t)}else{if(Je(e,n))return;Pf.set(n),i.uniformMatrix4fv(this.addr,!1,Pf),Ke(e,n)}}function Xx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2iv(this.addr,t),Ke(e,t)}}function Yx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3iv(this.addr,t),Ke(e,t)}}function Zx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4iv(this.addr,t),Ke(e,t)}}function $x(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Jx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2uiv(this.addr,t),Ke(e,t)}}function Kx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3uiv(this.addr,t),Ke(e,t)}}function jx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4uiv(this.addr,t),Ke(e,t)}}function Qx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Cf.compareFunction=yh,r=Cf):r=qf,e.setTexture2D(t||r,s)}function tv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Zf,s)}function ev(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||$f,s)}function nv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Yf,s)}function iv(i){switch(i){case 5126:return Ox;case 35664:return kx;case 35665:return zx;case 35666:return Vx;case 35674:return Gx;case 35675:return Hx;case 35676:return Wx;case 5124:case 35670:return Xx;case 35667:case 35671:return qx;case 35668:case 35672:return Yx;case 35669:case 35673:return Zx;case 5125:return $x;case 36294:return Jx;case 36295:return Kx;case 36296:return jx;case 35678:case 36198:case 36298:case 36306:case 35682:return Qx;case 35679:case 36299:case 36307:return tv;case 35680:case 36300:case 36308:case 36293:return ev;case 36289:case 36303:case 36311:case 36292:return nv}}function sv(i,t){i.uniform1fv(this.addr,t)}function rv(i,t){let e=mr(t,this.size,2);i.uniform2fv(this.addr,e)}function ov(i,t){let e=mr(t,this.size,3);i.uniform3fv(this.addr,e)}function av(i,t){let e=mr(t,this.size,4);i.uniform4fv(this.addr,e)}function cv(i,t){let e=mr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function lv(i,t){let e=mr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function hv(i,t){let e=mr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function uv(i,t){i.uniform1iv(this.addr,t)}function fv(i,t){i.uniform2iv(this.addr,t)}function dv(i,t){i.uniform3iv(this.addr,t)}function pv(i,t){i.uniform4iv(this.addr,t)}function mv(i,t){i.uniform1uiv(this.addr,t)}function gv(i,t){i.uniform2uiv(this.addr,t)}function xv(i,t){i.uniform3uiv(this.addr,t)}function vv(i,t){i.uniform4uiv(this.addr,t)}function yv(i,t,e){let n=this.cache,s=t.length,r=Zc(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||qf,r[o])}function _v(i,t,e){let n=this.cache,s=t.length,r=Zc(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Zf,r[o])}function Mv(i,t,e){let n=this.cache,s=t.length,r=Zc(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||$f,r[o])}function bv(i,t,e){let n=this.cache,s=t.length,r=Zc(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Yf,r[o])}function Sv(i){switch(i){case 5126:return sv;case 35664:return rv;case 35665:return ov;case 35666:return av;case 35674:return cv;case 35675:return lv;case 35676:return hv;case 5124:case 35670:return uv;case 35667:case 35671:return fv;case 35668:case 35672:return dv;case 35669:case 35673:return pv;case 5125:return mv;case 36294:return gv;case 36295:return xv;case 36296:return vv;case 35678:case 36198:case 36298:case 36306:case 35682:return yv;case 35679:case 36299:case 36307:return _v;case 35680:case 36300:case 36308:case 36293:return Mv;case 36289:case 36303:case 36311:case 36292:return bv}}var Uh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=iv(e.type)}},Nh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Sv(e.type)}},Fh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Lh=/(\w+)(\])?(\[|\.)?/g;function Uf(i,t){i.seq.push(t),i.map[t.id]=t}function wv(i,t,e){let n=i.name,s=n.length;for(Lh.lastIndex=0;;){let r=Lh.exec(n),o=Lh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Uf(e,c===void 0?new Uh(a,i,t):new Nh(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Fh(a),Uf(e,f)),e=f}}}var pr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);wv(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Nf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Tv=37297,Ev=0;function Av(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Ff=new ne;function Cv(i){he._getMatrix(Ff,he.workingColorSpace,i);let t=`mat3( ${Ff.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(i)){case Wr:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Bf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Av(i.getShaderSource(t),a)}else return r}function Rv(i,t){let e=Cv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Iv(i,t){let e;switch(t){case K0:e="Linear";break;case j0:e="Reinhard";break;case Q0:e="Cineon";break;case tf:e="ACESFilmic";break;case nf:e="AgX";break;case sf:e="Neutral";break;case ef:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Xc=new O;function Pv(){he.getLuminanceCoefficients(Xc);let i=Xc.x.toFixed(4),t=Xc.y.toFixed(4),e=Xc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ao).join(`
`)}function Lv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Uv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ao(i){return i!==""}function Of(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function kf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Nv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bh(i){return i.replace(Nv,Bv)}var Fv=new Map;function Bv(i,t){let e=se[t];if(e===void 0){let n=Fv.get(t);if(n!==void 0)e=se[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Bh(e)}var Ov=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zf(i){return i.replace(Ov,kv)}function kv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vf(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function zv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===yo?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===I0?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ci&&(t="SHADOWMAP_TYPE_VSM"),t}function Vv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case gs:case xs:t="ENVMAP_TYPE_CUBE";break;case _o:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Gv(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===xs&&(t="ENVMAP_MODE_REFRACTION"),t}function Hv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case sc:t="ENVMAP_BLENDING_MULTIPLY";break;case $0:t="ENVMAP_BLENDING_MIX";break;case J0:t="ENVMAP_BLENDING_ADD";break}return t}function Wv(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Xv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=zv(e),c=Vv(e),h=Gv(e),f=Hv(e),p=Wv(e),d=Dv(e),g=Lv(r),v=s.createProgram(),m,u,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ao).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ao).join(`
`),u.length>0&&(u+=`
`)):(m=[Vf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ao).join(`
`),u=[Vf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Li?"#define TONE_MAPPING":"",e.toneMapping!==Li?se.tonemapping_pars_fragment:"",e.toneMapping!==Li?Iv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,Rv("linearToOutputTexel",e.outputColorSpace),Pv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ao).join(`
`)),o=Bh(o),o=Of(o,e),o=kf(o,e),a=Bh(a),a=Of(a,e),a=kf(a,e),o=zf(o),a=zf(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",e.glslVersion===_h?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===_h?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let M=_+m+o,y=_+u+a,x=Nf(s,s.VERTEX_SHADER,M),b=Nf(s,s.FRAGMENT_SHADER,y);s.attachShader(v,x),s.attachShader(v,b),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function w(R){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(v)||"",N=s.getShaderInfoLog(x)||"",D=s.getShaderInfoLog(b)||"",L=C.trim(),U=N.trim(),z=D.trim(),F=!0,$=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,x,b);else{let Y=Bf(s,x,"vertex"),it=Bf(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+Y+`
`+it)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(U===""||z==="")&&($=!1);$&&(R.diagnostics={runnable:F,programLog:L,vertexShader:{log:U,prefix:m},fragmentShader:{log:z,prefix:u}})}s.deleteShader(x),s.deleteShader(b),E=new pr(s,v),S=Uv(s,v)}let E;this.getUniforms=function(){return E===void 0&&w(this),E};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(v,Tv)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ev++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=x,this.fragmentShader=b,this}var qv=0,Oh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new kh(t),e.set(t,n)),n}},kh=class{constructor(t){this.id=qv++,this.code=t,this.usedTimes=0}};function Yv(i,t,e,n,s,r,o){let a=new Zr,l=new Oh,c=new Set,h=[],f=s.logarithmicDepthBuffer,p=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,T,R,C,N){let D=C.fog,L=N.geometry,U=S.isMeshStandardMaterial?C.environment:null,z=(S.isMeshStandardMaterial?e:t).get(S.envMap||U),F=z&&z.mapping===_o?z.image.height:null,$=g[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let Y=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,it=Y!==void 0?Y.length:0,dt=0;L.morphAttributes.position!==void 0&&(dt=1),L.morphAttributes.normal!==void 0&&(dt=2),L.morphAttributes.color!==void 0&&(dt=3);let It,Dt,Ft,H;if($){let me=hi[$];It=me.vertexShader,Dt=me.fragmentShader}else It=S.vertexShader,Dt=S.fragmentShader,l.update(S),Ft=l.getVertexShaderID(S),H=l.getFragmentShaderID(S);let ut=i.getRenderTarget(),at=i.state.buffers.depth.getReversed(),Et=N.isInstancedMesh===!0,Mt=N.isBatchedMesh===!0,Jt=!!S.map,ue=!!S.matcap,B=!!z,k=!!S.aoMap,ot=!!S.lightMap,nt=!!S.bumpMap,ct=!!S.normalMap,bt=!!S.displacementMap,j=!!S.emissiveMap,lt=!!S.metalnessMap,yt=!!S.roughnessMap,mt=S.anisotropy>0,I=S.clearcoat>0,A=S.dispersion>0,V=S.iridescence>0,J=S.sheen>0,et=S.transmission>0,Z=mt&&!!S.anisotropyMap,St=I&&!!S.clearcoatMap,st=I&&!!S.clearcoatNormalMap,wt=I&&!!S.clearcoatRoughnessMap,gt=V&&!!S.iridescenceMap,rt=V&&!!S.iridescenceThicknessMap,ft=J&&!!S.sheenColorMap,Gt=J&&!!S.sheenRoughnessMap,Ot=!!S.specularMap,At=!!S.specularColorMap,te=!!S.specularIntensityMap,G=et&&!!S.transmissionMap,_t=et&&!!S.thicknessMap,Tt=!!S.gradientMap,Bt=!!S.alphaMap,xt=S.alphaTest>0,ht=!!S.alphaHash,zt=!!S.extensions,ee=Li;S.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(ee=i.toneMapping);let Ae={shaderID:$,shaderType:S.type,shaderName:S.name,vertexShader:It,fragmentShader:Dt,defines:S.defines,customVertexShaderID:Ft,customFragmentShaderID:H,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:Mt,batchingColor:Mt&&N._colorsTexture!==null,instancing:Et,instancingColor:Et&&N.instanceColor!==null,instancingMorph:Et&&N.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:ut===null?i.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:fs,alphaToCoverage:!!S.alphaToCoverage,map:Jt,matcap:ue,envMap:B,envMapMode:B&&z.mapping,envMapCubeUVHeight:F,aoMap:k,lightMap:ot,bumpMap:nt,normalMap:ct,displacementMap:p&&bt,emissiveMap:j,normalMapObjectSpace:ct&&S.normalMapType===cf,normalMapTangentSpace:ct&&S.normalMapType===Gc,metalnessMap:lt,roughnessMap:yt,anisotropy:mt,anisotropyMap:Z,clearcoat:I,clearcoatMap:St,clearcoatNormalMap:st,clearcoatRoughnessMap:wt,dispersion:A,iridescence:V,iridescenceMap:gt,iridescenceThicknessMap:rt,sheen:J,sheenColorMap:ft,sheenRoughnessMap:Gt,specularMap:Ot,specularColorMap:At,specularIntensityMap:te,transmission:et,transmissionMap:G,thicknessMap:_t,gradientMap:Tt,opaque:S.transparent===!1&&S.blending===hs&&S.alphaToCoverage===!1,alphaMap:Bt,alphaTest:xt,alphaHash:ht,combine:S.combine,mapUv:Jt&&v(S.map.channel),aoMapUv:k&&v(S.aoMap.channel),lightMapUv:ot&&v(S.lightMap.channel),bumpMapUv:nt&&v(S.bumpMap.channel),normalMapUv:ct&&v(S.normalMap.channel),displacementMapUv:bt&&v(S.displacementMap.channel),emissiveMapUv:j&&v(S.emissiveMap.channel),metalnessMapUv:lt&&v(S.metalnessMap.channel),roughnessMapUv:yt&&v(S.roughnessMap.channel),anisotropyMapUv:Z&&v(S.anisotropyMap.channel),clearcoatMapUv:St&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:st&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:wt&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:gt&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Gt&&v(S.sheenRoughnessMap.channel),specularMapUv:Ot&&v(S.specularMap.channel),specularColorMapUv:At&&v(S.specularColorMap.channel),specularIntensityMapUv:te&&v(S.specularIntensityMap.channel),transmissionMapUv:G&&v(S.transmissionMap.channel),thicknessMapUv:_t&&v(S.thicknessMap.channel),alphaMapUv:Bt&&v(S.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(ct||mt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!L.attributes.uv&&(Jt||Bt),fog:!!D,useFog:S.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:at,skinning:N.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:dt,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ee,decodeVideoTexture:Jt&&S.map.isVideoTexture===!0&&he.getTransfer(S.map.colorSpace)===ve,decodeVideoTextureEmissive:j&&S.emissiveMap.isVideoTexture===!0&&he.getTransfer(S.emissiveMap.colorSpace)===ve,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===re,flipSided:S.side===sn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:zt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&S.extensions.multiDraw===!0||Mt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ae.vertexUv1s=c.has(1),Ae.vertexUv2s=c.has(2),Ae.vertexUv3s=c.has(3),c.clear(),Ae}function u(S){let T=[];if(S.shaderID?T.push(S.shaderID):(T.push(S.customVertexShaderID),T.push(S.customFragmentShaderID)),S.defines!==void 0)for(let R in S.defines)T.push(R),T.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(_(T,S),M(T,S),T.push(i.outputColorSpace)),T.push(S.customProgramCacheKey),T.join()}function _(S,T){S.push(T.precision),S.push(T.outputColorSpace),S.push(T.envMapMode),S.push(T.envMapCubeUVHeight),S.push(T.mapUv),S.push(T.alphaMapUv),S.push(T.lightMapUv),S.push(T.aoMapUv),S.push(T.bumpMapUv),S.push(T.normalMapUv),S.push(T.displacementMapUv),S.push(T.emissiveMapUv),S.push(T.metalnessMapUv),S.push(T.roughnessMapUv),S.push(T.anisotropyMapUv),S.push(T.clearcoatMapUv),S.push(T.clearcoatNormalMapUv),S.push(T.clearcoatRoughnessMapUv),S.push(T.iridescenceMapUv),S.push(T.iridescenceThicknessMapUv),S.push(T.sheenColorMapUv),S.push(T.sheenRoughnessMapUv),S.push(T.specularMapUv),S.push(T.specularColorMapUv),S.push(T.specularIntensityMapUv),S.push(T.transmissionMapUv),S.push(T.thicknessMapUv),S.push(T.combine),S.push(T.fogExp2),S.push(T.sizeAttenuation),S.push(T.morphTargetsCount),S.push(T.morphAttributeCount),S.push(T.numDirLights),S.push(T.numPointLights),S.push(T.numSpotLights),S.push(T.numSpotLightMaps),S.push(T.numHemiLights),S.push(T.numRectAreaLights),S.push(T.numDirLightShadows),S.push(T.numPointLightShadows),S.push(T.numSpotLightShadows),S.push(T.numSpotLightShadowsWithMaps),S.push(T.numLightProbes),S.push(T.shadowMapType),S.push(T.toneMapping),S.push(T.numClippingPlanes),S.push(T.numClipIntersection),S.push(T.depthPacking)}function M(S,T){a.disableAll(),T.supportsVertexTextures&&a.enable(0),T.instancing&&a.enable(1),T.instancingColor&&a.enable(2),T.instancingMorph&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),T.dispersion&&a.enable(20),T.batchingColor&&a.enable(21),T.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){let T=g[S.type],R;if(T){let C=hi[T];R=yf.clone(C.uniforms)}else R=S.uniforms;return R}function x(S,T){let R;for(let C=0,N=h.length;C<N;C++){let D=h[C];if(D.cacheKey===T){R=D,++R.usedTimes;break}}return R===void 0&&(R=new Xv(i,T,S,r),h.push(R)),R}function b(S){if(--S.usedTimes===0){let T=h.indexOf(S);h[T]=h[h.length-1],h.pop(),S.destroy()}}function w(S){l.remove(S)}function E(){l.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:y,acquireProgram:x,releaseProgram:b,releaseShaderCache:w,programs:h,dispose:E}}function Zv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function $v(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Gf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Hf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,p,d,g,v,m){let u=i[t];return u===void 0?(u={id:f.id,object:f,geometry:p,material:d,groupOrder:g,renderOrder:f.renderOrder,z:v,group:m},i[t]=u):(u.id=f.id,u.object=f,u.geometry=p,u.material=d,u.groupOrder=g,u.renderOrder=f.renderOrder,u.z=v,u.group=m),t++,u}function a(f,p,d,g,v,m){let u=o(f,p,d,g,v,m);d.transmission>0?n.push(u):d.transparent===!0?s.push(u):e.push(u)}function l(f,p,d,g,v,m){let u=o(f,p,d,g,v,m);d.transmission>0?n.unshift(u):d.transparent===!0?s.unshift(u):e.unshift(u)}function c(f,p){e.length>1&&e.sort(f||$v),n.length>1&&n.sort(p||Gf),s.length>1&&s.sort(p||Gf)}function h(){for(let f=t,p=i.length;f<p;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Jv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Hf,i.set(n,[o])):s>=r.length?(o=new Hf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Kv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new Ut};break;case"SpotLight":e={position:new O,direction:new O,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function jv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Qv=0;function t2(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function e2(i){let t=new Kv,e=jv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);let s=new O,r=new ae,o=new ae;function a(c){let h=0,f=0,p=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,g=0,v=0,m=0,u=0,_=0,M=0,y=0,x=0,b=0,w=0;c.sort(t2);for(let S=0,T=c.length;S<T;S++){let R=c[S],C=R.color,N=R.intensity,D=R.distance,L=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=C.r*N,f+=C.g*N,p+=C.b*N;else if(R.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(R.sh.coefficients[U],N);w++}else if(R.isDirectionalLight){let U=t.get(R);if(U.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let z=R.shadow,F=e.get(R);F.shadowIntensity=z.intensity,F.shadowBias=z.bias,F.shadowNormalBias=z.normalBias,F.shadowRadius=z.radius,F.shadowMapSize=z.mapSize,n.directionalShadow[d]=F,n.directionalShadowMap[d]=L,n.directionalShadowMatrix[d]=R.shadow.matrix,_++}n.directional[d]=U,d++}else if(R.isSpotLight){let U=t.get(R);U.position.setFromMatrixPosition(R.matrixWorld),U.color.copy(C).multiplyScalar(N),U.distance=D,U.coneCos=Math.cos(R.angle),U.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),U.decay=R.decay,n.spot[v]=U;let z=R.shadow;if(R.map&&(n.spotLightMap[x]=R.map,x++,z.updateMatrices(R),R.castShadow&&b++),n.spotLightMatrix[v]=z.matrix,R.castShadow){let F=e.get(R);F.shadowIntensity=z.intensity,F.shadowBias=z.bias,F.shadowNormalBias=z.normalBias,F.shadowRadius=z.radius,F.shadowMapSize=z.mapSize,n.spotShadow[v]=F,n.spotShadowMap[v]=L,y++}v++}else if(R.isRectAreaLight){let U=t.get(R);U.color.copy(C).multiplyScalar(N),U.halfWidth.set(R.width*.5,0,0),U.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=U,m++}else if(R.isPointLight){let U=t.get(R);if(U.color.copy(R.color).multiplyScalar(R.intensity),U.distance=R.distance,U.decay=R.decay,R.castShadow){let z=R.shadow,F=e.get(R);F.shadowIntensity=z.intensity,F.shadowBias=z.bias,F.shadowNormalBias=z.normalBias,F.shadowRadius=z.radius,F.shadowMapSize=z.mapSize,F.shadowCameraNear=z.camera.near,F.shadowCameraFar=z.camera.far,n.pointShadow[g]=F,n.pointShadowMap[g]=L,n.pointShadowMatrix[g]=R.shadow.matrix,M++}n.point[g]=U,g++}else if(R.isHemisphereLight){let U=t.get(R);U.skyColor.copy(R.color).multiplyScalar(N),U.groundColor.copy(R.groundColor).multiplyScalar(N),n.hemi[u]=U,u++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ct.LTC_FLOAT_1,n.rectAreaLTC2=Ct.LTC_FLOAT_2):(n.rectAreaLTC1=Ct.LTC_HALF_1,n.rectAreaLTC2=Ct.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=p;let E=n.hash;(E.directionalLength!==d||E.pointLength!==g||E.spotLength!==v||E.rectAreaLength!==m||E.hemiLength!==u||E.numDirectionalShadows!==_||E.numPointShadows!==M||E.numSpotShadows!==y||E.numSpotMaps!==x||E.numLightProbes!==w)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=u,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=y+x-b,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=w,E.directionalLength=d,E.pointLength=g,E.spotLength=v,E.rectAreaLength=m,E.hemiLength=u,E.numDirectionalShadows=_,E.numPointShadows=M,E.numSpotShadows=y,E.numSpotMaps=x,E.numLightProbes=w,n.version=Qv++)}function l(c,h){let f=0,p=0,d=0,g=0,v=0,m=h.matrixWorldInverse;for(let u=0,_=c.length;u<_;u++){let M=c[u];if(M.isDirectionalLight){let y=n.directional[f];y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(M.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(M.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let y=n.point[p];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),p++}else if(M.isHemisphereLight){let y=n.hemi[v];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:n}}function Wf(i){let t=new e2(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function n2(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Wf(i),t.set(s,[a])):r>=o.length?(a=new Wf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var i2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,s2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function r2(i,t,e){let n=new sr,s=new Pt,r=new Pt,o=new ye,a=new ka({depthPacking:af}),l=new za,c={},h=e.maxTextureSize,f={[Ei]:sn,[sn]:Ei,[re]:re},p=new $e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pt},radius:{value:4}},vertexShader:i2,fragmentShader:s2}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let g=new le;g.setAttribute("position",new We(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ze(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yo;let u=this.type;this.render=function(b,w,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let S=i.getRenderTarget(),T=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),C=i.state;C.setBlending(Pi),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let N=u!==ci&&this.type===ci,D=u===ci&&this.type!==ci;for(let L=0,U=b.length;L<U;L++){let z=b[L],F=z.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let $=F.getFrameExtents();if(s.multiply($),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,F.mapSize.y=r.y)),F.map===null||N===!0||D===!0){let it=this.type!==ci?{minFilter:cn,magFilter:cn}:{};F.map!==null&&F.map.dispose(),F.map=new Mn(s.x,s.y,it),F.map.texture.name=z.name+".shadowMap",F.camera.updateProjectionMatrix()}i.setRenderTarget(F.map),i.clear();let Y=F.getViewportCount();for(let it=0;it<Y;it++){let dt=F.getViewport(it);o.set(r.x*dt.x,r.y*dt.y,r.x*dt.z,r.y*dt.w),C.viewport(o),F.updateMatrices(z,it),n=F.getFrustum(),y(w,E,F.camera,z,this.type)}F.isPointLightShadow!==!0&&this.type===ci&&_(F,E),F.needsUpdate=!1}u=this.type,m.needsUpdate=!1,i.setRenderTarget(S,T,R)};function _(b,w){let E=t.update(v);p.defines.VSM_SAMPLES!==b.blurSamples&&(p.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Mn(s.x,s.y)),p.uniforms.shadow_pass.value=b.map.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(w,null,E,p,v,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(w,null,E,d,v,null)}function M(b,w,E,S){let T=null,R=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(R!==void 0)T=R;else if(T=E.isPointLight===!0?l:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let C=T.uuid,N=w.uuid,D=c[C];D===void 0&&(D={},c[C]=D);let L=D[N];L===void 0&&(L=T.clone(),D[N]=L,w.addEventListener("dispose",x)),T=L}if(T.visible=w.visible,T.wireframe=w.wireframe,S===ci?T.side=w.shadowSide!==null?w.shadowSide:w.side:T.side=w.shadowSide!==null?w.shadowSide:f[w.side],T.alphaMap=w.alphaMap,T.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,T.map=w.map,T.clipShadows=w.clipShadows,T.clippingPlanes=w.clippingPlanes,T.clipIntersection=w.clipIntersection,T.displacementMap=w.displacementMap,T.displacementScale=w.displacementScale,T.displacementBias=w.displacementBias,T.wireframeLinewidth=w.wireframeLinewidth,T.linewidth=w.linewidth,E.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let C=i.properties.get(T);C.light=E}return T}function y(b,w,E,S,T){if(b.visible===!1)return;if(b.layers.test(w.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&T===ci)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);let N=t.update(b),D=b.material;if(Array.isArray(D)){let L=N.groups;for(let U=0,z=L.length;U<z;U++){let F=L[U],$=D[F.materialIndex];if($&&$.visible){let Y=M(b,$,S,T);b.onBeforeShadow(i,b,w,E,N,Y,F),i.renderBufferDirect(E,null,N,Y,b,F),b.onAfterShadow(i,b,w,E,N,Y,F)}}}else if(D.visible){let L=M(b,D,S,T);b.onBeforeShadow(i,b,w,E,N,L,null),i.renderBufferDirect(E,null,N,L,b,null),b.onAfterShadow(i,b,w,E,N,L,null)}}let C=b.children;for(let N=0,D=C.length;N<D;N++)y(C[N],w,E,S,T)}function x(b){b.target.removeEventListener("dispose",x);for(let E in c){let S=c[E],T=b.target.uuid;T in S&&(S[T].dispose(),delete S[T])}}}var o2={[Ka]:ja,[Qa]:nc,[tc]:ic,[us]:ec,[ja]:Ka,[nc]:Qa,[ic]:tc,[ec]:us};function a2(i,t){function e(){let G=!1,_t=new ye,Tt=null,Bt=new ye(0,0,0,0);return{setMask:function(xt){Tt!==xt&&!G&&(i.colorMask(xt,xt,xt,xt),Tt=xt)},setLocked:function(xt){G=xt},setClear:function(xt,ht,zt,ee,Ae){Ae===!0&&(xt*=ee,ht*=ee,zt*=ee),_t.set(xt,ht,zt,ee),Bt.equals(_t)===!1&&(i.clearColor(xt,ht,zt,ee),Bt.copy(_t))},reset:function(){G=!1,Tt=null,Bt.set(-1,0,0,0)}}}function n(){let G=!1,_t=!1,Tt=null,Bt=null,xt=null;return{setReversed:function(ht){if(_t!==ht){let zt=t.get("EXT_clip_control");ht?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT),_t=ht;let ee=xt;xt=null,this.setClear(ee)}},getReversed:function(){return _t},setTest:function(ht){ht?ut(i.DEPTH_TEST):at(i.DEPTH_TEST)},setMask:function(ht){Tt!==ht&&!G&&(i.depthMask(ht),Tt=ht)},setFunc:function(ht){if(_t&&(ht=o2[ht]),Bt!==ht){switch(ht){case Ka:i.depthFunc(i.NEVER);break;case ja:i.depthFunc(i.ALWAYS);break;case Qa:i.depthFunc(i.LESS);break;case us:i.depthFunc(i.LEQUAL);break;case tc:i.depthFunc(i.EQUAL);break;case ec:i.depthFunc(i.GEQUAL);break;case nc:i.depthFunc(i.GREATER);break;case ic:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Bt=ht}},setLocked:function(ht){G=ht},setClear:function(ht){xt!==ht&&(_t&&(ht=1-ht),i.clearDepth(ht),xt=ht)},reset:function(){G=!1,Tt=null,Bt=null,xt=null,_t=!1}}}function s(){let G=!1,_t=null,Tt=null,Bt=null,xt=null,ht=null,zt=null,ee=null,Ae=null;return{setTest:function(me){G||(me?ut(i.STENCIL_TEST):at(i.STENCIL_TEST))},setMask:function(me){_t!==me&&!G&&(i.stencilMask(me),_t=me)},setFunc:function(me,gi,ii){(Tt!==me||Bt!==gi||xt!==ii)&&(i.stencilFunc(me,gi,ii),Tt=me,Bt=gi,xt=ii)},setOp:function(me,gi,ii){(ht!==me||zt!==gi||ee!==ii)&&(i.stencilOp(me,gi,ii),ht=me,zt=gi,ee=ii)},setLocked:function(me){G=me},setClear:function(me){Ae!==me&&(i.clearStencil(me),Ae=me)},reset:function(){G=!1,_t=null,Tt=null,Bt=null,xt=null,ht=null,zt=null,ee=null,Ae=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},f={},p=new WeakMap,d=[],g=null,v=!1,m=null,u=null,_=null,M=null,y=null,x=null,b=null,w=new Ut(0,0,0),E=0,S=!1,T=null,R=null,C=null,N=null,D=null,L=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,z=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(F)[1]),U=z>=1):F.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),U=z>=2);let $=null,Y={},it=i.getParameter(i.SCISSOR_BOX),dt=i.getParameter(i.VIEWPORT),It=new ye().fromArray(it),Dt=new ye().fromArray(dt);function Ft(G,_t,Tt,Bt){let xt=new Uint8Array(4),ht=i.createTexture();i.bindTexture(G,ht),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let zt=0;zt<Tt;zt++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(_t,0,i.RGBA,1,1,Bt,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D(_t+zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return ht}let H={};H[i.TEXTURE_2D]=Ft(i.TEXTURE_2D,i.TEXTURE_2D,1),H[i.TEXTURE_CUBE_MAP]=Ft(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[i.TEXTURE_2D_ARRAY]=Ft(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),H[i.TEXTURE_3D]=Ft(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ut(i.DEPTH_TEST),o.setFunc(us),nt(!1),ct(ch),ut(i.CULL_FACE),k(Pi);function ut(G){h[G]!==!0&&(i.enable(G),h[G]=!0)}function at(G){h[G]!==!1&&(i.disable(G),h[G]=!1)}function Et(G,_t){return f[G]!==_t?(i.bindFramebuffer(G,_t),f[G]=_t,G===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=_t),G===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=_t),!0):!1}function Mt(G,_t){let Tt=d,Bt=!1;if(G){Tt=p.get(_t),Tt===void 0&&(Tt=[],p.set(_t,Tt));let xt=G.textures;if(Tt.length!==xt.length||Tt[0]!==i.COLOR_ATTACHMENT0){for(let ht=0,zt=xt.length;ht<zt;ht++)Tt[ht]=i.COLOR_ATTACHMENT0+ht;Tt.length=xt.length,Bt=!0}}else Tt[0]!==i.BACK&&(Tt[0]=i.BACK,Bt=!0);Bt&&i.drawBuffers(Tt)}function Jt(G){return g!==G?(i.useProgram(G),g=G,!0):!1}let ue={[Yi]:i.FUNC_ADD,[D0]:i.FUNC_SUBTRACT,[L0]:i.FUNC_REVERSE_SUBTRACT};ue[U0]=i.MIN,ue[N0]=i.MAX;let B={[F0]:i.ZERO,[B0]:i.ONE,[O0]:i.SRC_COLOR,[ya]:i.SRC_ALPHA,[W0]:i.SRC_ALPHA_SATURATE,[G0]:i.DST_COLOR,[z0]:i.DST_ALPHA,[k0]:i.ONE_MINUS_SRC_COLOR,[_a]:i.ONE_MINUS_SRC_ALPHA,[H0]:i.ONE_MINUS_DST_COLOR,[V0]:i.ONE_MINUS_DST_ALPHA,[X0]:i.CONSTANT_COLOR,[q0]:i.ONE_MINUS_CONSTANT_COLOR,[Y0]:i.CONSTANT_ALPHA,[Z0]:i.ONE_MINUS_CONSTANT_ALPHA};function k(G,_t,Tt,Bt,xt,ht,zt,ee,Ae,me){if(G===Pi){v===!0&&(at(i.BLEND),v=!1);return}if(v===!1&&(ut(i.BLEND),v=!0),G!==P0){if(G!==m||me!==S){if((u!==Yi||y!==Yi)&&(i.blendEquation(i.FUNC_ADD),u=Yi,y=Yi),me)switch(G){case hs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Di:i.blendFunc(i.ONE,i.ONE);break;case lh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Di:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case lh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}_=null,M=null,x=null,b=null,w.set(0,0,0),E=0,m=G,S=me}return}xt=xt||_t,ht=ht||Tt,zt=zt||Bt,(_t!==u||xt!==y)&&(i.blendEquationSeparate(ue[_t],ue[xt]),u=_t,y=xt),(Tt!==_||Bt!==M||ht!==x||zt!==b)&&(i.blendFuncSeparate(B[Tt],B[Bt],B[ht],B[zt]),_=Tt,M=Bt,x=ht,b=zt),(ee.equals(w)===!1||Ae!==E)&&(i.blendColor(ee.r,ee.g,ee.b,Ae),w.copy(ee),E=Ae),m=G,S=!1}function ot(G,_t){G.side===re?at(i.CULL_FACE):ut(i.CULL_FACE);let Tt=G.side===sn;_t&&(Tt=!Tt),nt(Tt),G.blending===hs&&G.transparent===!1?k(Pi):k(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let Bt=G.stencilWrite;a.setTest(Bt),Bt&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),j(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ut(i.SAMPLE_ALPHA_TO_COVERAGE):at(i.SAMPLE_ALPHA_TO_COVERAGE)}function nt(G){T!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),T=G)}function ct(G){G!==C0?(ut(i.CULL_FACE),G!==R&&(G===ch?i.cullFace(i.BACK):G===R0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):at(i.CULL_FACE),R=G}function bt(G){G!==C&&(U&&i.lineWidth(G),C=G)}function j(G,_t,Tt){G?(ut(i.POLYGON_OFFSET_FILL),(N!==_t||D!==Tt)&&(i.polygonOffset(_t,Tt),N=_t,D=Tt)):at(i.POLYGON_OFFSET_FILL)}function lt(G){G?ut(i.SCISSOR_TEST):at(i.SCISSOR_TEST)}function yt(G){G===void 0&&(G=i.TEXTURE0+L-1),$!==G&&(i.activeTexture(G),$=G)}function mt(G,_t,Tt){Tt===void 0&&($===null?Tt=i.TEXTURE0+L-1:Tt=$);let Bt=Y[Tt];Bt===void 0&&(Bt={type:void 0,texture:void 0},Y[Tt]=Bt),(Bt.type!==G||Bt.texture!==_t)&&($!==Tt&&(i.activeTexture(Tt),$=Tt),i.bindTexture(G,_t||H[G]),Bt.type=G,Bt.texture=_t)}function I(){let G=Y[$];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function A(){try{i.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function J(){try{i.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function et(){try{i.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Z(){try{i.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function St(){try{i.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function st(){try{i.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function wt(){try{i.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function gt(){try{i.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function rt(){try{i.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ft(G){It.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),It.copy(G))}function Gt(G){Dt.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),Dt.copy(G))}function Ot(G,_t){let Tt=c.get(_t);Tt===void 0&&(Tt=new WeakMap,c.set(_t,Tt));let Bt=Tt.get(G);Bt===void 0&&(Bt=i.getUniformBlockIndex(_t,G.name),Tt.set(G,Bt))}function At(G,_t){let Bt=c.get(_t).get(G);l.get(_t)!==Bt&&(i.uniformBlockBinding(_t,Bt,G.__bindingPointIndex),l.set(_t,Bt))}function te(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},$=null,Y={},f={},p=new WeakMap,d=[],g=null,v=!1,m=null,u=null,_=null,M=null,y=null,x=null,b=null,w=new Ut(0,0,0),E=0,S=!1,T=null,R=null,C=null,N=null,D=null,It.set(0,0,i.canvas.width,i.canvas.height),Dt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ut,disable:at,bindFramebuffer:Et,drawBuffers:Mt,useProgram:Jt,setBlending:k,setMaterial:ot,setFlipSided:nt,setCullFace:ct,setLineWidth:bt,setPolygonOffset:j,setScissorTest:lt,activeTexture:yt,bindTexture:mt,unbindTexture:I,compressedTexImage2D:A,compressedTexImage3D:V,texImage2D:gt,texImage3D:rt,updateUBOMapping:Ot,uniformBlockBinding:At,texStorage2D:st,texStorage3D:wt,texSubImage2D:J,texSubImage3D:et,compressedTexSubImage2D:Z,compressedTexSubImage3D:St,scissor:ft,viewport:Gt,reset:te}}function c2(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pt,h=new WeakMap,f,p=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,A){return d?new OffscreenCanvas(I,A):js("canvas")}function v(I,A,V){let J=1,et=mt(I);if((et.width>V||et.height>V)&&(J=V/Math.max(et.width,et.height)),J<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Z=Math.floor(J*et.width),St=Math.floor(J*et.height);f===void 0&&(f=g(Z,St));let st=A?g(Z,St):f;return st.width=Z,st.height=St,st.getContext("2d").drawImage(I,0,0,Z,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+Z+"x"+St+")."),st}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),I;return I}function m(I){return I.generateMipmaps}function u(I){i.generateMipmap(I)}function _(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(I,A,V,J,et=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Z=A;if(A===i.RED&&(V===i.FLOAT&&(Z=i.R32F),V===i.HALF_FLOAT&&(Z=i.R16F),V===i.UNSIGNED_BYTE&&(Z=i.R8)),A===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.R8UI),V===i.UNSIGNED_SHORT&&(Z=i.R16UI),V===i.UNSIGNED_INT&&(Z=i.R32UI),V===i.BYTE&&(Z=i.R8I),V===i.SHORT&&(Z=i.R16I),V===i.INT&&(Z=i.R32I)),A===i.RG&&(V===i.FLOAT&&(Z=i.RG32F),V===i.HALF_FLOAT&&(Z=i.RG16F),V===i.UNSIGNED_BYTE&&(Z=i.RG8)),A===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RG8UI),V===i.UNSIGNED_SHORT&&(Z=i.RG16UI),V===i.UNSIGNED_INT&&(Z=i.RG32UI),V===i.BYTE&&(Z=i.RG8I),V===i.SHORT&&(Z=i.RG16I),V===i.INT&&(Z=i.RG32I)),A===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),V===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),V===i.UNSIGNED_INT&&(Z=i.RGB32UI),V===i.BYTE&&(Z=i.RGB8I),V===i.SHORT&&(Z=i.RGB16I),V===i.INT&&(Z=i.RGB32I)),A===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),V===i.UNSIGNED_INT&&(Z=i.RGBA32UI),V===i.BYTE&&(Z=i.RGBA8I),V===i.SHORT&&(Z=i.RGBA16I),V===i.INT&&(Z=i.RGBA32I)),A===i.RGB&&(V===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),A===i.RGBA){let St=et?Wr:he.getTransfer(J);V===i.FLOAT&&(Z=i.RGBA32F),V===i.HALF_FLOAT&&(Z=i.RGBA16F),V===i.UNSIGNED_BYTE&&(Z=St===ve?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function y(I,A){let V;return I?A===null||A===ts||A===hr?V=i.DEPTH24_STENCIL8:A===Kn?V=i.DEPTH32F_STENCIL8:A===cr&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ts||A===hr?V=i.DEPTH_COMPONENT24:A===Kn?V=i.DEPTH_COMPONENT32F:A===cr&&(V=i.DEPTH_COMPONENT16),V}function x(I,A){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==cn&&I.minFilter!==dn?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function b(I){let A=I.target;A.removeEventListener("dispose",b),E(A),A.isVideoTexture&&h.delete(A)}function w(I){let A=I.target;A.removeEventListener("dispose",w),T(A)}function E(I){let A=n.get(I);if(A.__webglInit===void 0)return;let V=I.source,J=p.get(V);if(J){let et=J[A.__cacheKey];et.usedTimes--,et.usedTimes===0&&S(I),Object.keys(J).length===0&&p.delete(V)}n.remove(I)}function S(I){let A=n.get(I);i.deleteTexture(A.__webglTexture);let V=I.source,J=p.get(V);delete J[A.__cacheKey],o.memory.textures--}function T(I){let A=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(A.__webglFramebuffer[J]))for(let et=0;et<A.__webglFramebuffer[J].length;et++)i.deleteFramebuffer(A.__webglFramebuffer[J][et]);else i.deleteFramebuffer(A.__webglFramebuffer[J]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[J])}else{if(Array.isArray(A.__webglFramebuffer))for(let J=0;J<A.__webglFramebuffer.length;J++)i.deleteFramebuffer(A.__webglFramebuffer[J]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let J=0;J<A.__webglColorRenderbuffer.length;J++)A.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[J]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let V=I.textures;for(let J=0,et=V.length;J<et;J++){let Z=n.get(V[J]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(V[J])}n.remove(I)}let R=0;function C(){R=0}function N(){let I=R;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),R+=1,I}function D(I){let A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function L(I,A){let V=n.get(I);if(I.isVideoTexture&&lt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&V.__version!==I.version){let J=I.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H(V,I,A);return}}else I.isExternalTexture&&(V.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+A)}function U(I,A){let V=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){H(V,I,A);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+A)}function z(I,A){let V=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){H(V,I,A);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+A)}function F(I,A){let V=n.get(I);if(I.version>0&&V.__version!==I.version){ut(V,I,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+A)}let $={[Zi]:i.REPEAT,[qi]:i.CLAMP_TO_EDGE,[$s]:i.MIRRORED_REPEAT},Y={[cn]:i.NEAREST,[rf]:i.NEAREST_MIPMAP_NEAREST,[Mo]:i.NEAREST_MIPMAP_LINEAR,[dn]:i.LINEAR,[oc]:i.LINEAR_MIPMAP_NEAREST,[Qi]:i.LINEAR_MIPMAP_LINEAR},it={[lf]:i.NEVER,[mf]:i.ALWAYS,[hf]:i.LESS,[yh]:i.LEQUAL,[uf]:i.EQUAL,[pf]:i.GEQUAL,[ff]:i.GREATER,[df]:i.NOTEQUAL};function dt(I,A){if(A.type===Kn&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===dn||A.magFilter===oc||A.magFilter===Mo||A.magFilter===Qi||A.minFilter===dn||A.minFilter===oc||A.minFilter===Mo||A.minFilter===Qi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,$[A.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,$[A.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,$[A.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Y[A.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Y[A.minFilter]),A.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,it[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===cn||A.minFilter!==Mo&&A.minFilter!==Qi||A.type===Kn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function It(I,A){let V=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",b));let J=A.source,et=p.get(J);et===void 0&&(et={},p.set(J,et));let Z=D(A);if(Z!==I.__cacheKey){et[Z]===void 0&&(et[Z]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),et[Z].usedTimes++;let St=et[I.__cacheKey];St!==void 0&&(et[I.__cacheKey].usedTimes--,St.usedTimes===0&&S(A)),I.__cacheKey=Z,I.__webglTexture=et[Z].texture}return V}function Dt(I,A,V){return Math.floor(Math.floor(I/V)/A)}function Ft(I,A,V,J){let Z=I.updateRanges;if(Z.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,V,J,A.data);else{Z.sort((rt,ft)=>rt.start-ft.start);let St=0;for(let rt=1;rt<Z.length;rt++){let ft=Z[St],Gt=Z[rt],Ot=ft.start+ft.count,At=Dt(Gt.start,A.width,4),te=Dt(ft.start,A.width,4);Gt.start<=Ot+1&&At===te&&Dt(Gt.start+Gt.count-1,A.width,4)===At?ft.count=Math.max(ft.count,Gt.start+Gt.count-ft.start):(++St,Z[St]=Gt)}Z.length=St+1;let st=i.getParameter(i.UNPACK_ROW_LENGTH),wt=i.getParameter(i.UNPACK_SKIP_PIXELS),gt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let rt=0,ft=Z.length;rt<ft;rt++){let Gt=Z[rt],Ot=Math.floor(Gt.start/4),At=Math.ceil(Gt.count/4),te=Ot%A.width,G=Math.floor(Ot/A.width),_t=At,Tt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,te),i.pixelStorei(i.UNPACK_SKIP_ROWS,G),e.texSubImage2D(i.TEXTURE_2D,0,te,G,_t,Tt,V,J,A.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,st),i.pixelStorei(i.UNPACK_SKIP_PIXELS,wt),i.pixelStorei(i.UNPACK_SKIP_ROWS,gt)}}function H(I,A,V){let J=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(J=i.TEXTURE_3D);let et=It(I,A),Z=A.source;e.bindTexture(J,I.__webglTexture,i.TEXTURE0+V);let St=n.get(Z);if(Z.version!==St.__version||et===!0){e.activeTexture(i.TEXTURE0+V);let st=he.getPrimaries(he.workingColorSpace),wt=A.colorSpace===Ui?null:he.getPrimaries(A.colorSpace),gt=A.colorSpace===Ui||st===wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let rt=v(A.image,!1,s.maxTextureSize);rt=yt(A,rt);let ft=r.convert(A.format,A.colorSpace),Gt=r.convert(A.type),Ot=M(A.internalFormat,ft,Gt,A.colorSpace,A.isVideoTexture);dt(J,A);let At,te=A.mipmaps,G=A.isVideoTexture!==!0,_t=St.__version===void 0||et===!0,Tt=Z.dataReady,Bt=x(A,rt);if(A.isDepthTexture)Ot=y(A.format===ur,A.type),_t&&(G?e.texStorage2D(i.TEXTURE_2D,1,Ot,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,Ot,rt.width,rt.height,0,ft,Gt,null));else if(A.isDataTexture)if(te.length>0){G&&_t&&e.texStorage2D(i.TEXTURE_2D,Bt,Ot,te[0].width,te[0].height);for(let xt=0,ht=te.length;xt<ht;xt++)At=te[xt],G?Tt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,At.width,At.height,ft,Gt,At.data):e.texImage2D(i.TEXTURE_2D,xt,Ot,At.width,At.height,0,ft,Gt,At.data);A.generateMipmaps=!1}else G?(_t&&e.texStorage2D(i.TEXTURE_2D,Bt,Ot,rt.width,rt.height),Tt&&Ft(A,rt,ft,Gt)):e.texImage2D(i.TEXTURE_2D,0,Ot,rt.width,rt.height,0,ft,Gt,rt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){G&&_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,Ot,te[0].width,te[0].height,rt.depth);for(let xt=0,ht=te.length;xt<ht;xt++)if(At=te[xt],A.format!==Bn)if(ft!==null)if(G){if(Tt)if(A.layerUpdates.size>0){let zt=Ah(At.width,At.height,A.format,A.type);for(let ee of A.layerUpdates){let Ae=At.data.subarray(ee*zt/At.data.BYTES_PER_ELEMENT,(ee+1)*zt/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,ee,At.width,At.height,1,ft,Ae)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,At.width,At.height,rt.depth,ft,At.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xt,Ot,At.width,At.height,rt.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?Tt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,At.width,At.height,rt.depth,ft,Gt,At.data):e.texImage3D(i.TEXTURE_2D_ARRAY,xt,Ot,At.width,At.height,rt.depth,0,ft,Gt,At.data)}else{G&&_t&&e.texStorage2D(i.TEXTURE_2D,Bt,Ot,te[0].width,te[0].height);for(let xt=0,ht=te.length;xt<ht;xt++)At=te[xt],A.format!==Bn?ft!==null?G?Tt&&e.compressedTexSubImage2D(i.TEXTURE_2D,xt,0,0,At.width,At.height,ft,At.data):e.compressedTexImage2D(i.TEXTURE_2D,xt,Ot,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?Tt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,At.width,At.height,ft,Gt,At.data):e.texImage2D(i.TEXTURE_2D,xt,Ot,At.width,At.height,0,ft,Gt,At.data)}else if(A.isDataArrayTexture)if(G){if(_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,Ot,rt.width,rt.height,rt.depth),Tt)if(A.layerUpdates.size>0){let xt=Ah(rt.width,rt.height,A.format,A.type);for(let ht of A.layerUpdates){let zt=rt.data.subarray(ht*xt/rt.data.BYTES_PER_ELEMENT,(ht+1)*xt/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ht,rt.width,rt.height,1,ft,Gt,zt)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,ft,Gt,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ot,rt.width,rt.height,rt.depth,0,ft,Gt,rt.data);else if(A.isData3DTexture)G?(_t&&e.texStorage3D(i.TEXTURE_3D,Bt,Ot,rt.width,rt.height,rt.depth),Tt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,ft,Gt,rt.data)):e.texImage3D(i.TEXTURE_3D,0,Ot,rt.width,rt.height,rt.depth,0,ft,Gt,rt.data);else if(A.isFramebufferTexture){if(_t)if(G)e.texStorage2D(i.TEXTURE_2D,Bt,Ot,rt.width,rt.height);else{let xt=rt.width,ht=rt.height;for(let zt=0;zt<Bt;zt++)e.texImage2D(i.TEXTURE_2D,zt,Ot,xt,ht,0,ft,Gt,null),xt>>=1,ht>>=1}}else if(te.length>0){if(G&&_t){let xt=mt(te[0]);e.texStorage2D(i.TEXTURE_2D,Bt,Ot,xt.width,xt.height)}for(let xt=0,ht=te.length;xt<ht;xt++)At=te[xt],G?Tt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,ft,Gt,At):e.texImage2D(i.TEXTURE_2D,xt,Ot,ft,Gt,At);A.generateMipmaps=!1}else if(G){if(_t){let xt=mt(rt);e.texStorage2D(i.TEXTURE_2D,Bt,Ot,xt.width,xt.height)}Tt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft,Gt,rt)}else e.texImage2D(i.TEXTURE_2D,0,Ot,ft,Gt,rt);m(A)&&u(J),St.__version=Z.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function ut(I,A,V){if(A.image.length!==6)return;let J=It(I,A),et=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+V);let Z=n.get(et);if(et.version!==Z.__version||J===!0){e.activeTexture(i.TEXTURE0+V);let St=he.getPrimaries(he.workingColorSpace),st=A.colorSpace===Ui?null:he.getPrimaries(A.colorSpace),wt=A.colorSpace===Ui||St===st?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let gt=A.isCompressedTexture||A.image[0].isCompressedTexture,rt=A.image[0]&&A.image[0].isDataTexture,ft=[];for(let ht=0;ht<6;ht++)!gt&&!rt?ft[ht]=v(A.image[ht],!0,s.maxCubemapSize):ft[ht]=rt?A.image[ht].image:A.image[ht],ft[ht]=yt(A,ft[ht]);let Gt=ft[0],Ot=r.convert(A.format,A.colorSpace),At=r.convert(A.type),te=M(A.internalFormat,Ot,At,A.colorSpace),G=A.isVideoTexture!==!0,_t=Z.__version===void 0||J===!0,Tt=et.dataReady,Bt=x(A,Gt);dt(i.TEXTURE_CUBE_MAP,A);let xt;if(gt){G&&_t&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Bt,te,Gt.width,Gt.height);for(let ht=0;ht<6;ht++){xt=ft[ht].mipmaps;for(let zt=0;zt<xt.length;zt++){let ee=xt[zt];A.format!==Bn?Ot!==null?G?Tt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,zt,0,0,ee.width,ee.height,Ot,ee.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,zt,te,ee.width,ee.height,0,ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,zt,0,0,ee.width,ee.height,Ot,At,ee.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,zt,te,ee.width,ee.height,0,Ot,At,ee.data)}}}else{if(xt=A.mipmaps,G&&_t){xt.length>0&&Bt++;let ht=mt(ft[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Bt,te,ht.width,ht.height)}for(let ht=0;ht<6;ht++)if(rt){G?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,ft[ht].width,ft[ht].height,Ot,At,ft[ht].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,te,ft[ht].width,ft[ht].height,0,Ot,At,ft[ht].data);for(let zt=0;zt<xt.length;zt++){let Ae=xt[zt].image[ht].image;G?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,zt+1,0,0,Ae.width,Ae.height,Ot,At,Ae.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,zt+1,te,Ae.width,Ae.height,0,Ot,At,Ae.data)}}else{G?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Ot,At,ft[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,te,Ot,At,ft[ht]);for(let zt=0;zt<xt.length;zt++){let ee=xt[zt];G?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,zt+1,0,0,Ot,At,ee.image[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,zt+1,te,Ot,At,ee.image[ht])}}}m(A)&&u(i.TEXTURE_CUBE_MAP),Z.__version=et.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function at(I,A,V,J,et,Z){let St=r.convert(V.format,V.colorSpace),st=r.convert(V.type),wt=M(V.internalFormat,St,st,V.colorSpace),gt=n.get(A),rt=n.get(V);if(rt.__renderTarget=A,!gt.__hasExternalTextures){let ft=Math.max(1,A.width>>Z),Gt=Math.max(1,A.height>>Z);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,Z,wt,ft,Gt,A.depth,0,St,st,null):e.texImage2D(et,Z,wt,ft,Gt,0,St,st,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),j(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,et,rt.__webglTexture,0,bt(A)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,et,rt.__webglTexture,Z),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Et(I,A,V){if(i.bindRenderbuffer(i.RENDERBUFFER,I),A.depthBuffer){let J=A.depthTexture,et=J&&J.isDepthTexture?J.type:null,Z=y(A.stencilBuffer,et),St=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=bt(A);j(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st,Z,A.width,A.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,st,Z,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Z,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,I)}else{let J=A.textures;for(let et=0;et<J.length;et++){let Z=J[et],St=r.convert(Z.format,Z.colorSpace),st=r.convert(Z.type),wt=M(Z.internalFormat,St,st,Z.colorSpace),gt=bt(A);V&&j(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt,wt,A.width,A.height):j(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt,wt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,wt,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Mt(I,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(A.depthTexture);J.__renderTarget=A,(!J.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),L(A.depthTexture,0);let et=J.__webglTexture,Z=bt(A);if(A.depthTexture.format===Js)j(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0);else if(A.depthTexture.format===ur)j(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function Jt(I){let A=n.get(I),V=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){let J=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),J){let et=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,J.removeEventListener("dispose",et)};J.addEventListener("dispose",et),A.__depthDisposeCallback=et}A.__boundDepthTexture=J}if(I.depthTexture&&!A.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let J=I.texture.mipmaps;J&&J.length>0?Mt(A.__webglFramebuffer[0],I):Mt(A.__webglFramebuffer,I)}else if(V){A.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[J]),A.__webglDepthbuffer[J]===void 0)A.__webglDepthbuffer[J]=i.createRenderbuffer(),Et(A.__webglDepthbuffer[J],I,!1);else{let et=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=A.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,Z)}}else{let J=I.texture.mipmaps;if(J&&J.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),Et(A.__webglDepthbuffer,I,!1);else{let et=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,Z)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(I,A,V){let J=n.get(I);A!==void 0&&at(J.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Jt(I)}function B(I){let A=I.texture,V=n.get(I),J=n.get(A);I.addEventListener("dispose",w);let et=I.textures,Z=I.isWebGLCubeRenderTarget===!0,St=et.length>1;if(St||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=A.version,o.memory.textures++),Z){V.__webglFramebuffer=[];for(let st=0;st<6;st++)if(A.mipmaps&&A.mipmaps.length>0){V.__webglFramebuffer[st]=[];for(let wt=0;wt<A.mipmaps.length;wt++)V.__webglFramebuffer[st][wt]=i.createFramebuffer()}else V.__webglFramebuffer[st]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){V.__webglFramebuffer=[];for(let st=0;st<A.mipmaps.length;st++)V.__webglFramebuffer[st]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(St)for(let st=0,wt=et.length;st<wt;st++){let gt=n.get(et[st]);gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&j(I)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let st=0;st<et.length;st++){let wt=et[st];V.__webglColorRenderbuffer[st]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[st]);let gt=r.convert(wt.format,wt.colorSpace),rt=r.convert(wt.type),ft=M(wt.internalFormat,gt,rt,wt.colorSpace,I.isXRRenderTarget===!0),Gt=bt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt,ft,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,V.__webglColorRenderbuffer[st])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Et(V.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),dt(i.TEXTURE_CUBE_MAP,A);for(let st=0;st<6;st++)if(A.mipmaps&&A.mipmaps.length>0)for(let wt=0;wt<A.mipmaps.length;wt++)at(V.__webglFramebuffer[st][wt],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,wt);else at(V.__webglFramebuffer[st],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);m(A)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(St){for(let st=0,wt=et.length;st<wt;st++){let gt=et[st],rt=n.get(gt),ft=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ft=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,rt.__webglTexture),dt(ft,gt),at(V.__webglFramebuffer,I,gt,i.COLOR_ATTACHMENT0+st,ft,0),m(gt)&&u(ft)}e.unbindTexture()}else{let st=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(st=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,J.__webglTexture),dt(st,A),A.mipmaps&&A.mipmaps.length>0)for(let wt=0;wt<A.mipmaps.length;wt++)at(V.__webglFramebuffer[wt],I,A,i.COLOR_ATTACHMENT0,st,wt);else at(V.__webglFramebuffer,I,A,i.COLOR_ATTACHMENT0,st,0);m(A)&&u(st),e.unbindTexture()}I.depthBuffer&&Jt(I)}function k(I){let A=I.textures;for(let V=0,J=A.length;V<J;V++){let et=A[V];if(m(et)){let Z=_(I),St=n.get(et).__webglTexture;e.bindTexture(Z,St),u(Z),e.unbindTexture()}}}let ot=[],nt=[];function ct(I){if(I.samples>0){if(j(I)===!1){let A=I.textures,V=I.width,J=I.height,et=i.COLOR_BUFFER_BIT,Z=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(I),st=A.length>1;if(st)for(let gt=0;gt<A.length;gt++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer);let wt=I.texture.mipmaps;wt&&wt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let gt=0;gt<A.length;gt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),st){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[gt]);let rt=n.get(A[gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,rt,0)}i.blitFramebuffer(0,0,V,J,0,0,V,J,et,i.NEAREST),l===!0&&(ot.length=0,nt.length=0,ot.push(i.COLOR_ATTACHMENT0+gt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(ot.push(Z),nt.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,nt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ot))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),st)for(let gt=0;gt<A.length;gt++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,St.__webglColorRenderbuffer[gt]);let rt=n.get(A[gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,rt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let A=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function bt(I){return Math.min(s.maxSamples,I.samples)}function j(I){let A=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function lt(I){let A=o.render.frame;h.get(I)!==A&&(h.set(I,A),I.update())}function yt(I,A){let V=I.colorSpace,J=I.format,et=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||V!==fs&&V!==Ui&&(he.getTransfer(V)===ve?(J!==Bn||et!==Jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),A}function mt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=C,this.setTexture2D=L,this.setTexture2DArray=U,this.setTexture3D=z,this.setTextureCube=F,this.rebindTextures=ue,this.setupRenderTarget=B,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=Jt,this.setupFrameBufferTexture=at,this.useMultisampledRTT=j}function l2(i,t){function e(n,s=Ui){let r,o=he.getTransfer(s);if(n===Jn)return i.UNSIGNED_BYTE;if(n===cc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===lc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ph)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===mh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===fh)return i.BYTE;if(n===dh)return i.SHORT;if(n===cr)return i.UNSIGNED_SHORT;if(n===ac)return i.INT;if(n===ts)return i.UNSIGNED_INT;if(n===Kn)return i.FLOAT;if(n===lr)return i.HALF_FLOAT;if(n===gh)return i.ALPHA;if(n===xh)return i.RGB;if(n===Bn)return i.RGBA;if(n===Js)return i.DEPTH_COMPONENT;if(n===ur)return i.DEPTH_STENCIL;if(n===hc)return i.RED;if(n===uc)return i.RED_INTEGER;if(n===vh)return i.RG;if(n===fc)return i.RG_INTEGER;if(n===dc)return i.RGBA_INTEGER;if(n===bo||n===So||n===wo||n===To)if(o===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===bo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===bo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===To)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===pc||n===mc||n===gc||n===xc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===pc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===mc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===gc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vc||n===yc||n===_c)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===vc||n===yc)return o===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===_c)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Mc||n===bc||n===Sc||n===wc||n===Tc||n===Ec||n===Ac||n===Cc||n===Rc||n===Ic||n===Pc||n===Dc||n===Lc||n===Uc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Mc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Tc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ec)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ac)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Cc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Rc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ic)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Pc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Dc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Lc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Uc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Nc||n===Fc||n===Bc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Nc)return o===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Bc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Oc||n===kc||n===zc||n===Vc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Oc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===kc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Vc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var h2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,u2=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,zh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ro(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new $e({vertexShader:h2,fragmentShader:u2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ze(new pe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vh=class extends Ai{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,p=null,d=null,g=null,v=typeof XRWebGLBinding<"u",m=new zh,u={},_=e.getContextAttributes(),M=null,y=null,x=[],b=[],w=new Pt,E=null,S=new He;S.viewport=new ye;let T=new He;T.viewport=new ye;let R=[S,T],C=new Ja,N=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let ut=x[H];return ut===void 0&&(ut=new er,x[H]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(H){let ut=x[H];return ut===void 0&&(ut=new er,x[H]=ut),ut.getGripSpace()},this.getHand=function(H){let ut=x[H];return ut===void 0&&(ut=new er,x[H]=ut),ut.getHandSpace()};function L(H){let ut=b.indexOf(H.inputSource);if(ut===-1)return;let at=x[ut];at!==void 0&&(at.update(H.inputSource,H.frame,c||o),at.dispatchEvent({type:H.type,data:H.inputSource}))}function U(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",z);for(let H=0;H<x.length;H++){let ut=b[H];ut!==null&&(b[H]=null,x[H].disconnect(ut))}N=null,D=null,m.reset();for(let H in u)delete u[H];t.setRenderTarget(M),d=null,p=null,f=null,s=null,y=null,Ft.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",U),s.addEventListener("inputsourceschange",z),_.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(w),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let at=null,Et=null,Mt=null;_.depth&&(Mt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=_.stencil?ur:Js,Et=_.stencil?hr:ts);let Jt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(Jt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),y=new Mn(p.textureWidth,p.textureHeight,{format:Bn,type:Jn,depthTexture:new so(p.textureWidth,p.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let at={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,at),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Mn(d.framebufferWidth,d.framebufferHeight,{format:Bn,type:Jn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ft.setContext(s),Ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function z(H){for(let ut=0;ut<H.removed.length;ut++){let at=H.removed[ut],Et=b.indexOf(at);Et>=0&&(b[Et]=null,x[Et].disconnect(at))}for(let ut=0;ut<H.added.length;ut++){let at=H.added[ut],Et=b.indexOf(at);if(Et===-1){for(let Jt=0;Jt<x.length;Jt++)if(Jt>=b.length){b.push(at),Et=Jt;break}else if(b[Jt]===null){b[Jt]=at,Et=Jt;break}if(Et===-1)break}let Mt=x[Et];Mt&&Mt.connect(at)}}let F=new O,$=new O;function Y(H,ut,at){F.setFromMatrixPosition(ut.matrixWorld),$.setFromMatrixPosition(at.matrixWorld);let Et=F.distanceTo($),Mt=ut.projectionMatrix.elements,Jt=at.projectionMatrix.elements,ue=Mt[14]/(Mt[10]-1),B=Mt[14]/(Mt[10]+1),k=(Mt[9]+1)/Mt[5],ot=(Mt[9]-1)/Mt[5],nt=(Mt[8]-1)/Mt[0],ct=(Jt[8]+1)/Jt[0],bt=ue*nt,j=ue*ct,lt=Et/(-nt+ct),yt=lt*-nt;if(ut.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(yt),H.translateZ(lt),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),Mt[10]===-1)H.projectionMatrix.copy(ut.projectionMatrix),H.projectionMatrixInverse.copy(ut.projectionMatrixInverse);else{let mt=ue+lt,I=B+lt,A=bt-yt,V=j+(Et-yt),J=k*B/I*mt,et=ot*B/I*mt;H.projectionMatrix.makePerspective(A,V,J,et,mt,I),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function it(H,ut){ut===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(ut.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let ut=H.near,at=H.far;m.texture!==null&&(m.depthNear>0&&(ut=m.depthNear),m.depthFar>0&&(at=m.depthFar)),C.near=T.near=S.near=ut,C.far=T.far=S.far=at,(N!==C.near||D!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),N=C.near,D=C.far),C.layers.mask=H.layers.mask|6,S.layers.mask=C.layers.mask&3,T.layers.mask=C.layers.mask&5;let Et=H.parent,Mt=C.cameras;it(C,Et);for(let Jt=0;Jt<Mt.length;Jt++)it(Mt[Jt],Et);Mt.length===2?Y(C,S,T):C.projectionMatrix.copy(S.projectionMatrix),dt(H,C,Et)};function dt(H,ut,at){at===null?H.matrix.copy(ut.matrixWorld):(H.matrix.copy(at.matrixWorld),H.matrix.invert(),H.matrix.multiply(ut.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(ut.projectionMatrix),H.projectionMatrixInverse.copy(ut.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Ks*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(p===null&&d===null))return l},this.setFoveation=function(H){l=H,p!==null&&(p.fixedFoveation=H),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=H)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(H){return u[H]};let It=null;function Dt(H,ut){if(h=ut.getViewerPose(c||o),g=ut,h!==null){let at=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Et=!1;at.length!==C.cameras.length&&(C.cameras.length=0,Et=!0);for(let B=0;B<at.length;B++){let k=at[B],ot=null;if(d!==null)ot=d.getViewport(k);else{let ct=f.getViewSubImage(p,k);ot=ct.viewport,B===0&&(t.setRenderTargetTextures(y,ct.colorTexture,ct.depthStencilTexture),t.setRenderTarget(y))}let nt=R[B];nt===void 0&&(nt=new He,nt.layers.enable(B),nt.viewport=new ye,R[B]=nt),nt.matrix.fromArray(k.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(k.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(ot.x,ot.y,ot.width,ot.height),B===0&&(C.matrix.copy(nt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Et===!0&&C.cameras.push(nt)}let Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let B=f.getDepthInformation(at[0]);B&&B.isValid&&B.texture&&m.init(B,s.renderState)}if(Mt&&Mt.includes("camera-access")&&v){t.state.unbindTexture(),f=n.getBinding();for(let B=0;B<at.length;B++){let k=at[B].camera;if(k){let ot=u[k];ot||(ot=new ro,u[k]=ot);let nt=f.getCameraImage(k);ot.sourceTexture=nt}}}}for(let at=0;at<x.length;at++){let Et=b[at],Mt=x[at];Et!==null&&Mt!==void 0&&Mt.update(Et,ut,c||o)}It&&It(H,ut),ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ut}),g=null}let Ft=new Xf;Ft.setAnimationLoop(Dt),this.setAnimationLoop=function(H){It=H},this.dispose=function(){}}},_s=new Un,f2=new ae;function d2(i,t){function e(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,Sh(i)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,_,M,y){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),f(m,u)):u.isMeshPhongMaterial?(r(m,u),h(m,u)):u.isMeshStandardMaterial?(r(m,u),p(m,u),u.isMeshPhysicalMaterial&&d(m,u,y)):u.isMeshMatcapMaterial?(r(m,u),g(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),v(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(o(m,u),u.isLineDashedMaterial&&a(m,u)):u.isPointsMaterial?l(m,u,_,M):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,e(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===sn&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,e(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===sn&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,e(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,e(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let _=t.get(u),M=_.envMap,y=_.envMapRotation;M&&(m.envMap.value=M,_s.copy(y),_s.x*=-1,_s.y*=-1,_s.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(_s.y*=-1,_s.z*=-1),m.envMapRotation.value.setFromMatrix4(f2.makeRotationFromEuler(_s)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,m.aoMapTransform))}function o(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform))}function a(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,_,M){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*_,m.scale.value=M*.5,u.map&&(m.map.value=u.map,e(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function f(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function p(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function d(m,u,_){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===sn&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,u){u.matcap&&(m.matcap.value=u.matcap)}function v(m,u){let _=t.get(u).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function p2(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,M){let y=M.program;n.uniformBlockBinding(_,y)}function c(_,M){let y=s[_.id];y===void 0&&(g(_),y=h(_),s[_.id]=y,_.addEventListener("dispose",m));let x=M.program;n.updateUBOMapping(_,x);let b=t.render.frame;r[_.id]!==b&&(p(_),r[_.id]=b)}function h(_){let M=f();_.__bindingPointIndex=M;let y=i.createBuffer(),x=_.__size,b=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,x,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,y),y}function f(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(_){let M=s[_.id],y=_.uniforms,x=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let b=0,w=y.length;b<w;b++){let E=Array.isArray(y[b])?y[b]:[y[b]];for(let S=0,T=E.length;S<T;S++){let R=E[S];if(d(R,b,S,x)===!0){let C=R.__offset,N=Array.isArray(R.value)?R.value:[R.value],D=0;for(let L=0;L<N.length;L++){let U=N[L],z=v(U);typeof U=="number"||typeof U=="boolean"?(R.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,C+D,R.__data)):U.isMatrix3?(R.__data[0]=U.elements[0],R.__data[1]=U.elements[1],R.__data[2]=U.elements[2],R.__data[3]=0,R.__data[4]=U.elements[3],R.__data[5]=U.elements[4],R.__data[6]=U.elements[5],R.__data[7]=0,R.__data[8]=U.elements[6],R.__data[9]=U.elements[7],R.__data[10]=U.elements[8],R.__data[11]=0):(U.toArray(R.__data,D),D+=z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,C,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(_,M,y,x){let b=_.value,w=M+"_"+y;if(x[w]===void 0)return typeof b=="number"||typeof b=="boolean"?x[w]=b:x[w]=b.clone(),!0;{let E=x[w];if(typeof b=="number"||typeof b=="boolean"){if(E!==b)return x[w]=b,!0}else if(E.equals(b)===!1)return E.copy(b),!0}return!1}function g(_){let M=_.uniforms,y=0,x=16;for(let w=0,E=M.length;w<E;w++){let S=Array.isArray(M[w])?M[w]:[M[w]];for(let T=0,R=S.length;T<R;T++){let C=S[T],N=Array.isArray(C.value)?C.value:[C.value];for(let D=0,L=N.length;D<L;D++){let U=N[D],z=v(U),F=y%x,$=F%z.boundary,Y=F+$;y+=$,Y!==0&&x-Y<z.storage&&(y+=x-Y),C.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=y,y+=z.storage}}}let b=y%x;return b>0&&(y+=x-b),_.__size=y,_.__cache={},this}function v(_){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=48,M.storage=48):_.isMatrix4?(M.boundary=64,M.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),M}function m(_){let M=_.target;M.removeEventListener("dispose",m);let y=o.indexOf(M.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function u(){for(let _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:u}}var Yc=class{constructor(t={}){let{canvas:e=gf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),v=new Int32Array(4),m=null,u=null,_=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,x=!1;this._outputColorSpace=Ee;let b=0,w=0,E=null,S=-1,T=null,R=new ye,C=new ye,N=null,D=new Ut(0),L=0,U=e.width,z=e.height,F=1,$=null,Y=null,it=new ye(0,0,U,z),dt=new ye(0,0,U,z),It=!1,Dt=new sr,Ft=!1,H=!1,ut=new ae,at=new O,Et=new ye,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Jt=!1;function ue(){return E===null?F:1}let B=n;function k(P,W){return e.getContext(P,W)}try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",Tt,!1),e.addEventListener("webglcontextrestored",Bt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),B===null){let W="webgl2";if(B=k(W,P),B===null)throw k(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let ot,nt,ct,bt,j,lt,yt,mt,I,A,V,J,et,Z,St,st,wt,gt,rt,ft,Gt,Ot,At,te;function G(){ot=new Dx(B),ot.init(),Ot=new l2(B,ot),nt=new Tx(B,ot,t,Ot),ct=new a2(B,ot),nt.reversedDepthBuffer&&p&&ct.buffers.depth.setReversed(!0),bt=new Nx(B),j=new Zv,lt=new c2(B,ot,ct,j,nt,Ot,bt),yt=new Ax(y),mt=new Px(y),I=new Vm(B),At=new Sx(B,I),A=new Lx(B,I,bt,At),V=new Bx(B,A,I,bt),rt=new Fx(B,nt,lt),st=new Ex(j),J=new Yv(y,yt,mt,ot,nt,At,st),et=new d2(y,j),Z=new Jv,St=new n2(ot),gt=new bx(y,yt,mt,ct,V,d,l),wt=new r2(y,V,nt),te=new p2(B,bt,nt,ct),ft=new wx(B,ot,bt),Gt=new Ux(B,ot,bt),bt.programs=J.programs,y.capabilities=nt,y.extensions=ot,y.properties=j,y.renderLists=Z,y.shadowMap=wt,y.state=ct,y.info=bt}G();let _t=new Vh(y,B);this.xr=_t,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let P=ot.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=ot.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(P){P!==void 0&&(F=P,this.setSize(U,z,!1))},this.getSize=function(P){return P.set(U,z)},this.setSize=function(P,W,Q=!0){if(_t.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=P,z=W,e.width=Math.floor(P*F),e.height=Math.floor(W*F),Q===!0&&(e.style.width=P+"px",e.style.height=W+"px"),this.setViewport(0,0,P,W)},this.getDrawingBufferSize=function(P){return P.set(U*F,z*F).floor()},this.setDrawingBufferSize=function(P,W,Q){U=P,z=W,F=Q,e.width=Math.floor(P*Q),e.height=Math.floor(W*Q),this.setViewport(0,0,P,W)},this.getCurrentViewport=function(P){return P.copy(R)},this.getViewport=function(P){return P.copy(it)},this.setViewport=function(P,W,Q,tt){P.isVector4?it.set(P.x,P.y,P.z,P.w):it.set(P,W,Q,tt),ct.viewport(R.copy(it).multiplyScalar(F).round())},this.getScissor=function(P){return P.copy(dt)},this.setScissor=function(P,W,Q,tt){P.isVector4?dt.set(P.x,P.y,P.z,P.w):dt.set(P,W,Q,tt),ct.scissor(C.copy(dt).multiplyScalar(F).round())},this.getScissorTest=function(){return It},this.setScissorTest=function(P){ct.setScissorTest(It=P)},this.setOpaqueSort=function(P){$=P},this.setTransparentSort=function(P){Y=P},this.getClearColor=function(P){return P.copy(gt.getClearColor())},this.setClearColor=function(){gt.setClearColor(...arguments)},this.getClearAlpha=function(){return gt.getClearAlpha()},this.setClearAlpha=function(){gt.setClearAlpha(...arguments)},this.clear=function(P=!0,W=!0,Q=!0){let tt=0;if(P){let X=!1;if(E!==null){let vt=E.texture.format;X=vt===dc||vt===fc||vt===uc}if(X){let vt=E.texture.type,Rt=vt===Jn||vt===ts||vt===cr||vt===hr||vt===cc||vt===lc,kt=gt.getClearColor(),Lt=gt.getClearAlpha(),$t=kt.r,Kt=kt.g,Xt=kt.b;Rt?(g[0]=$t,g[1]=Kt,g[2]=Xt,g[3]=Lt,B.clearBufferuiv(B.COLOR,0,g)):(v[0]=$t,v[1]=Kt,v[2]=Xt,v[3]=Lt,B.clearBufferiv(B.COLOR,0,v))}else tt|=B.COLOR_BUFFER_BIT}W&&(tt|=B.DEPTH_BUFFER_BIT),Q&&(tt|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Tt,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),gt.dispose(),Z.dispose(),St.dispose(),j.dispose(),yt.dispose(),mt.dispose(),V.dispose(),At.dispose(),te.dispose(),J.dispose(),_t.dispose(),_t.removeEventListener("sessionstart",ii),_t.removeEventListener("sessionend",hu),es.stop()};function Tt(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function Bt(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;let P=bt.autoReset,W=wt.enabled,Q=wt.autoUpdate,tt=wt.needsUpdate,X=wt.type;G(),bt.autoReset=P,wt.enabled=W,wt.autoUpdate=Q,wt.needsUpdate=tt,wt.type=X}function xt(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function ht(P){let W=P.target;W.removeEventListener("dispose",ht),zt(W)}function zt(P){ee(P),j.remove(P)}function ee(P){let W=j.get(P).programs;W!==void 0&&(W.forEach(function(Q){J.releaseProgram(Q)}),P.isShaderMaterial&&J.releaseShaderCache(P))}this.renderBufferDirect=function(P,W,Q,tt,X,vt){W===null&&(W=Mt);let Rt=X.isMesh&&X.matrixWorld.determinant()<0,kt=Mp(P,W,Q,tt,X);ct.setMaterial(tt,Rt);let Lt=Q.index,$t=1;if(tt.wireframe===!0){if(Lt=A.getWireframeAttribute(Q),Lt===void 0)return;$t=2}let Kt=Q.drawRange,Xt=Q.attributes.position,ce=Kt.start*$t,Me=(Kt.start+Kt.count)*$t;vt!==null&&(ce=Math.max(ce,vt.start*$t),Me=Math.min(Me,(vt.start+vt.count)*$t)),Lt!==null?(ce=Math.max(ce,0),Me=Math.min(Me,Lt.count)):Xt!=null&&(ce=Math.max(ce,0),Me=Math.min(Me,Xt.count));let Ge=Me-ce;if(Ge<0||Ge===1/0)return;At.setup(X,tt,kt,Q,Lt);let Re,Te=ft;if(Lt!==null&&(Re=I.get(Lt),Te=Gt,Te.setIndex(Re)),X.isMesh)tt.wireframe===!0?(ct.setLineWidth(tt.wireframeLinewidth*ue()),Te.setMode(B.LINES)):Te.setMode(B.TRIANGLES);else if(X.isLine){let qt=tt.linewidth;qt===void 0&&(qt=1),ct.setLineWidth(qt*ue()),X.isLineSegments?Te.setMode(B.LINES):X.isLineLoop?Te.setMode(B.LINE_LOOP):Te.setMode(B.LINE_STRIP)}else X.isPoints?Te.setMode(B.POINTS):X.isSprite&&Te.setMode(B.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)Qs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Te.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(ot.get("WEBGL_multi_draw"))Te.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let qt=X._multiDrawStarts,Oe=X._multiDrawCounts,fe=X._multiDrawCount,wn=Lt?I.get(Lt).bytesPerElement:1,Cs=j.get(tt).currentProgram.getUniforms();for(let Tn=0;Tn<fe;Tn++)Cs.setValue(B,"_gl_DrawID",Tn),Te.render(qt[Tn]/wn,Oe[Tn])}else if(X.isInstancedMesh)Te.renderInstances(ce,Ge,X.count);else if(Q.isInstancedBufferGeometry){let qt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Oe=Math.min(Q.instanceCount,qt);Te.renderInstances(ce,Ge,Oe)}else Te.render(ce,Ge)};function Ae(P,W,Q){P.transparent===!0&&P.side===re&&P.forceSinglePass===!1?(P.side=sn,P.needsUpdate=!0,Oo(P,W,Q),P.side=Ei,P.needsUpdate=!0,Oo(P,W,Q),P.side=re):Oo(P,W,Q)}this.compile=function(P,W,Q=null){Q===null&&(Q=P),u=St.get(Q),u.init(W),M.push(u),Q.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(u.pushLight(X),X.castShadow&&u.pushShadow(X))}),P!==Q&&P.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(u.pushLight(X),X.castShadow&&u.pushShadow(X))}),u.setupLights();let tt=new Set;return P.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let vt=X.material;if(vt)if(Array.isArray(vt))for(let Rt=0;Rt<vt.length;Rt++){let kt=vt[Rt];Ae(kt,Q,X),tt.add(kt)}else Ae(vt,Q,X),tt.add(vt)}),u=M.pop(),tt},this.compileAsync=function(P,W,Q=null){let tt=this.compile(P,W,Q);return new Promise(X=>{function vt(){if(tt.forEach(function(Rt){j.get(Rt).currentProgram.isReady()&&tt.delete(Rt)}),tt.size===0){X(P);return}setTimeout(vt,10)}ot.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let me=null;function gi(P){me&&me(P)}function ii(){es.stop()}function hu(){es.start()}let es=new Xf;es.setAnimationLoop(gi),typeof self<"u"&&es.setContext(self),this.setAnimationLoop=function(P){me=P,_t.setAnimationLoop(P),P===null?es.stop():es.start()},_t.addEventListener("sessionstart",ii),_t.addEventListener("sessionend",hu),this.render=function(P,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(x===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(W),W=_t.getCamera()),P.isScene===!0&&P.onBeforeRender(y,P,W,E),u=St.get(P,M.length),u.init(W),M.push(u),ut.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),Dt.setFromProjectionMatrix(ut,Yn,W.reversedDepth),H=this.localClippingEnabled,Ft=st.init(this.clippingPlanes,H),m=Z.get(P,_.length),m.init(),_.push(m),_t.enabled===!0&&_t.isPresenting===!0){let vt=y.xr.getDepthSensingMesh();vt!==null&&dl(vt,W,-1/0,y.sortObjects)}dl(P,W,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort($,Y),Jt=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1,Jt&&gt.addToRenderList(m,P),this.info.render.frame++,Ft===!0&&st.beginShadows();let Q=u.state.shadowsArray;wt.render(Q,P,W),Ft===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();let tt=m.opaque,X=m.transmissive;if(u.setupLights(),W.isArrayCamera){let vt=W.cameras;if(X.length>0)for(let Rt=0,kt=vt.length;Rt<kt;Rt++){let Lt=vt[Rt];fu(tt,X,P,Lt)}Jt&&gt.render(P);for(let Rt=0,kt=vt.length;Rt<kt;Rt++){let Lt=vt[Rt];uu(m,P,Lt,Lt.viewport)}}else X.length>0&&fu(tt,X,P,W),Jt&&gt.render(P),uu(m,P,W);E!==null&&w===0&&(lt.updateMultisampleRenderTarget(E),lt.updateRenderTargetMipmap(E)),P.isScene===!0&&P.onAfterRender(y,P,W),At.resetDefaultState(),S=-1,T=null,M.pop(),M.length>0?(u=M[M.length-1],Ft===!0&&st.setGlobalState(y.clippingPlanes,u.state.camera)):u=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function dl(P,W,Q,tt){if(P.visible===!1)return;if(P.layers.test(W.layers)){if(P.isGroup)Q=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(W);else if(P.isLight)u.pushLight(P),P.castShadow&&u.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||Dt.intersectsSprite(P)){tt&&Et.setFromMatrixPosition(P.matrixWorld).applyMatrix4(ut);let Rt=V.update(P),kt=P.material;kt.visible&&m.push(P,Rt,kt,Q,Et.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||Dt.intersectsObject(P))){let Rt=V.update(P),kt=P.material;if(tt&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Et.copy(P.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),Et.copy(Rt.boundingSphere.center)),Et.applyMatrix4(P.matrixWorld).applyMatrix4(ut)),Array.isArray(kt)){let Lt=Rt.groups;for(let $t=0,Kt=Lt.length;$t<Kt;$t++){let Xt=Lt[$t],ce=kt[Xt.materialIndex];ce&&ce.visible&&m.push(P,Rt,ce,Q,Et.z,Xt)}}else kt.visible&&m.push(P,Rt,kt,Q,Et.z,null)}}let vt=P.children;for(let Rt=0,kt=vt.length;Rt<kt;Rt++)dl(vt[Rt],W,Q,tt)}function uu(P,W,Q,tt){let X=P.opaque,vt=P.transmissive,Rt=P.transparent;u.setupLightsView(Q),Ft===!0&&st.setGlobalState(y.clippingPlanes,Q),tt&&ct.viewport(R.copy(tt)),X.length>0&&Bo(X,W,Q),vt.length>0&&Bo(vt,W,Q),Rt.length>0&&Bo(Rt,W,Q),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function fu(P,W,Q,tt){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[tt.id]===void 0&&(u.state.transmissionRenderTarget[tt.id]=new Mn(1,1,{generateMipmaps:!0,type:ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float")?lr:Jn,minFilter:Qi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:he.workingColorSpace}));let vt=u.state.transmissionRenderTarget[tt.id],Rt=tt.viewport||R;vt.setSize(Rt.z*y.transmissionResolutionScale,Rt.w*y.transmissionResolutionScale);let kt=y.getRenderTarget(),Lt=y.getActiveCubeFace(),$t=y.getActiveMipmapLevel();y.setRenderTarget(vt),y.getClearColor(D),L=y.getClearAlpha(),L<1&&y.setClearColor(16777215,.5),y.clear(),Jt&&gt.render(Q);let Kt=y.toneMapping;y.toneMapping=Li;let Xt=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),u.setupLightsView(tt),Ft===!0&&st.setGlobalState(y.clippingPlanes,tt),Bo(P,Q,tt),lt.updateMultisampleRenderTarget(vt),lt.updateRenderTargetMipmap(vt),ot.has("WEBGL_multisampled_render_to_texture")===!1){let ce=!1;for(let Me=0,Ge=W.length;Me<Ge;Me++){let Re=W[Me],Te=Re.object,qt=Re.geometry,Oe=Re.material,fe=Re.group;if(Oe.side===re&&Te.layers.test(tt.layers)){let wn=Oe.side;Oe.side=sn,Oe.needsUpdate=!0,du(Te,Q,tt,qt,Oe,fe),Oe.side=wn,Oe.needsUpdate=!0,ce=!0}}ce===!0&&(lt.updateMultisampleRenderTarget(vt),lt.updateRenderTargetMipmap(vt))}y.setRenderTarget(kt,Lt,$t),y.setClearColor(D,L),Xt!==void 0&&(tt.viewport=Xt),y.toneMapping=Kt}function Bo(P,W,Q){let tt=W.isScene===!0?W.overrideMaterial:null;for(let X=0,vt=P.length;X<vt;X++){let Rt=P[X],kt=Rt.object,Lt=Rt.geometry,$t=Rt.group,Kt=Rt.material;Kt.allowOverride===!0&&tt!==null&&(Kt=tt),kt.layers.test(Q.layers)&&du(kt,W,Q,Lt,Kt,$t)}}function du(P,W,Q,tt,X,vt){P.onBeforeRender(y,W,Q,tt,X,vt),P.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),X.onBeforeRender(y,W,Q,tt,P,vt),X.transparent===!0&&X.side===re&&X.forceSinglePass===!1?(X.side=sn,X.needsUpdate=!0,y.renderBufferDirect(Q,W,tt,X,P,vt),X.side=Ei,X.needsUpdate=!0,y.renderBufferDirect(Q,W,tt,X,P,vt),X.side=re):y.renderBufferDirect(Q,W,tt,X,P,vt),P.onAfterRender(y,W,Q,tt,X,vt)}function Oo(P,W,Q){W.isScene!==!0&&(W=Mt);let tt=j.get(P),X=u.state.lights,vt=u.state.shadowsArray,Rt=X.state.version,kt=J.getParameters(P,X.state,vt,W,Q),Lt=J.getProgramCacheKey(kt),$t=tt.programs;tt.environment=P.isMeshStandardMaterial?W.environment:null,tt.fog=W.fog,tt.envMap=(P.isMeshStandardMaterial?mt:yt).get(P.envMap||tt.environment),tt.envMapRotation=tt.environment!==null&&P.envMap===null?W.environmentRotation:P.envMapRotation,$t===void 0&&(P.addEventListener("dispose",ht),$t=new Map,tt.programs=$t);let Kt=$t.get(Lt);if(Kt!==void 0){if(tt.currentProgram===Kt&&tt.lightsStateVersion===Rt)return mu(P,kt),Kt}else kt.uniforms=J.getUniforms(P),P.onBeforeCompile(kt,y),Kt=J.acquireProgram(kt,Lt),$t.set(Lt,Kt),tt.uniforms=kt.uniforms;let Xt=tt.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Xt.clippingPlanes=st.uniform),mu(P,kt),tt.needsLights=Sp(P),tt.lightsStateVersion=Rt,tt.needsLights&&(Xt.ambientLightColor.value=X.state.ambient,Xt.lightProbe.value=X.state.probe,Xt.directionalLights.value=X.state.directional,Xt.directionalLightShadows.value=X.state.directionalShadow,Xt.spotLights.value=X.state.spot,Xt.spotLightShadows.value=X.state.spotShadow,Xt.rectAreaLights.value=X.state.rectArea,Xt.ltc_1.value=X.state.rectAreaLTC1,Xt.ltc_2.value=X.state.rectAreaLTC2,Xt.pointLights.value=X.state.point,Xt.pointLightShadows.value=X.state.pointShadow,Xt.hemisphereLights.value=X.state.hemi,Xt.directionalShadowMap.value=X.state.directionalShadowMap,Xt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Xt.spotShadowMap.value=X.state.spotShadowMap,Xt.spotLightMatrix.value=X.state.spotLightMatrix,Xt.spotLightMap.value=X.state.spotLightMap,Xt.pointShadowMap.value=X.state.pointShadowMap,Xt.pointShadowMatrix.value=X.state.pointShadowMatrix),tt.currentProgram=Kt,tt.uniformsList=null,Kt}function pu(P){if(P.uniformsList===null){let W=P.currentProgram.getUniforms();P.uniformsList=pr.seqWithValue(W.seq,P.uniforms)}return P.uniformsList}function mu(P,W){let Q=j.get(P);Q.outputColorSpace=W.outputColorSpace,Q.batching=W.batching,Q.batchingColor=W.batchingColor,Q.instancing=W.instancing,Q.instancingColor=W.instancingColor,Q.instancingMorph=W.instancingMorph,Q.skinning=W.skinning,Q.morphTargets=W.morphTargets,Q.morphNormals=W.morphNormals,Q.morphColors=W.morphColors,Q.morphTargetsCount=W.morphTargetsCount,Q.numClippingPlanes=W.numClippingPlanes,Q.numIntersection=W.numClipIntersection,Q.vertexAlphas=W.vertexAlphas,Q.vertexTangents=W.vertexTangents,Q.toneMapping=W.toneMapping}function Mp(P,W,Q,tt,X){W.isScene!==!0&&(W=Mt),lt.resetTextureUnits();let vt=W.fog,Rt=tt.isMeshStandardMaterial?W.environment:null,kt=E===null?y.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:fs,Lt=(tt.isMeshStandardMaterial?mt:yt).get(tt.envMap||Rt),$t=tt.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Kt=!!Q.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Xt=!!Q.morphAttributes.position,ce=!!Q.morphAttributes.normal,Me=!!Q.morphAttributes.color,Ge=Li;tt.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Ge=y.toneMapping);let Re=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Te=Re!==void 0?Re.length:0,qt=j.get(tt),Oe=u.state.lights;if(Ft===!0&&(H===!0||P!==T)){let un=P===T&&tt.id===S;st.setState(tt,P,un)}let fe=!1;tt.version===qt.__version?(qt.needsLights&&qt.lightsStateVersion!==Oe.state.version||qt.outputColorSpace!==kt||X.isBatchedMesh&&qt.batching===!1||!X.isBatchedMesh&&qt.batching===!0||X.isBatchedMesh&&qt.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&qt.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&qt.instancing===!1||!X.isInstancedMesh&&qt.instancing===!0||X.isSkinnedMesh&&qt.skinning===!1||!X.isSkinnedMesh&&qt.skinning===!0||X.isInstancedMesh&&qt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&qt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&qt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&qt.instancingMorph===!1&&X.morphTexture!==null||qt.envMap!==Lt||tt.fog===!0&&qt.fog!==vt||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==st.numPlanes||qt.numIntersection!==st.numIntersection)||qt.vertexAlphas!==$t||qt.vertexTangents!==Kt||qt.morphTargets!==Xt||qt.morphNormals!==ce||qt.morphColors!==Me||qt.toneMapping!==Ge||qt.morphTargetsCount!==Te)&&(fe=!0):(fe=!0,qt.__version=tt.version);let wn=qt.currentProgram;fe===!0&&(wn=Oo(tt,W,X));let Cs=!1,Tn=!1,Mr=!1,ke=wn.getUniforms(),Pn=qt.uniforms;if(ct.useProgram(wn.program)&&(Cs=!0,Tn=!0,Mr=!0),tt.id!==S&&(S=tt.id,Tn=!0),Cs||T!==P){ct.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),ke.setValue(B,"projectionMatrix",P.projectionMatrix),ke.setValue(B,"viewMatrix",P.matrixWorldInverse);let xn=ke.map.cameraPosition;xn!==void 0&&xn.setValue(B,at.setFromMatrixPosition(P.matrixWorld)),nt.logarithmicDepthBuffer&&ke.setValue(B,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&ke.setValue(B,"isOrthographic",P.isOrthographicCamera===!0),T!==P&&(T=P,Tn=!0,Mr=!0)}if(X.isSkinnedMesh){ke.setOptional(B,X,"bindMatrix"),ke.setOptional(B,X,"bindMatrixInverse");let un=X.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),ke.setValue(B,"boneTexture",un.boneTexture,lt))}X.isBatchedMesh&&(ke.setOptional(B,X,"batchingTexture"),ke.setValue(B,"batchingTexture",X._matricesTexture,lt),ke.setOptional(B,X,"batchingIdTexture"),ke.setValue(B,"batchingIdTexture",X._indirectTexture,lt),ke.setOptional(B,X,"batchingColorTexture"),X._colorsTexture!==null&&ke.setValue(B,"batchingColorTexture",X._colorsTexture,lt));let Dn=Q.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&rt.update(X,Q,wn),(Tn||qt.receiveShadow!==X.receiveShadow)&&(qt.receiveShadow=X.receiveShadow,ke.setValue(B,"receiveShadow",X.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(Pn.envMap.value=Lt,Pn.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),tt.isMeshStandardMaterial&&tt.envMap===null&&W.environment!==null&&(Pn.envMapIntensity.value=W.environmentIntensity),Tn&&(ke.setValue(B,"toneMappingExposure",y.toneMappingExposure),qt.needsLights&&bp(Pn,Mr),vt&&tt.fog===!0&&et.refreshFogUniforms(Pn,vt),et.refreshMaterialUniforms(Pn,tt,F,z,u.state.transmissionRenderTarget[P.id]),pr.upload(B,pu(qt),Pn,lt)),tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(pr.upload(B,pu(qt),Pn,lt),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&ke.setValue(B,"center",X.center),ke.setValue(B,"modelViewMatrix",X.modelViewMatrix),ke.setValue(B,"normalMatrix",X.normalMatrix),ke.setValue(B,"modelMatrix",X.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){let un=tt.uniformsGroups;for(let xn=0,pl=un.length;xn<pl;xn++){let ns=un[xn];te.update(ns,wn),te.bind(ns,wn)}}return wn}function bp(P,W){P.ambientLightColor.needsUpdate=W,P.lightProbe.needsUpdate=W,P.directionalLights.needsUpdate=W,P.directionalLightShadows.needsUpdate=W,P.pointLights.needsUpdate=W,P.pointLightShadows.needsUpdate=W,P.spotLights.needsUpdate=W,P.spotLightShadows.needsUpdate=W,P.rectAreaLights.needsUpdate=W,P.hemisphereLights.needsUpdate=W}function Sp(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(P,W,Q){let tt=j.get(P);tt.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),j.get(P.texture).__webglTexture=W,j.get(P.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:Q,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,W){let Q=j.get(P);Q.__webglFramebuffer=W,Q.__useDefaultFramebuffer=W===void 0};let wp=B.createFramebuffer();this.setRenderTarget=function(P,W=0,Q=0){E=P,b=W,w=Q;let tt=!0,X=null,vt=!1,Rt=!1;if(P){let Lt=j.get(P);if(Lt.__useDefaultFramebuffer!==void 0)ct.bindFramebuffer(B.FRAMEBUFFER,null),tt=!1;else if(Lt.__webglFramebuffer===void 0)lt.setupRenderTarget(P);else if(Lt.__hasExternalTextures)lt.rebindTextures(P,j.get(P.texture).__webglTexture,j.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Xt=P.depthTexture;if(Lt.__boundDepthTexture!==Xt){if(Xt!==null&&j.has(Xt)&&(P.width!==Xt.image.width||P.height!==Xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");lt.setupDepthRenderbuffer(P)}}let $t=P.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(Rt=!0);let Kt=j.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Kt[W])?X=Kt[W][Q]:X=Kt[W],vt=!0):P.samples>0&&lt.useMultisampledRTT(P)===!1?X=j.get(P).__webglMultisampledFramebuffer:Array.isArray(Kt)?X=Kt[Q]:X=Kt,R.copy(P.viewport),C.copy(P.scissor),N=P.scissorTest}else R.copy(it).multiplyScalar(F).floor(),C.copy(dt).multiplyScalar(F).floor(),N=It;if(Q!==0&&(X=wp),ct.bindFramebuffer(B.FRAMEBUFFER,X)&&tt&&ct.drawBuffers(P,X),ct.viewport(R),ct.scissor(C),ct.setScissorTest(N),vt){let Lt=j.get(P.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+W,Lt.__webglTexture,Q)}else if(Rt){let Lt=W;for(let $t=0;$t<P.textures.length;$t++){let Kt=j.get(P.textures[$t]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+$t,Kt.__webglTexture,Q,Lt)}}else if(P!==null&&Q!==0){let Lt=j.get(P.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Lt.__webglTexture,Q)}S=-1},this.readRenderTargetPixels=function(P,W,Q,tt,X,vt,Rt,kt=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=j.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Rt!==void 0&&(Lt=Lt[Rt]),Lt){ct.bindFramebuffer(B.FRAMEBUFFER,Lt);try{let $t=P.textures[kt],Kt=$t.format,Xt=$t.type;if(!nt.textureFormatReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!nt.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=P.width-tt&&Q>=0&&Q<=P.height-X&&(P.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+kt),B.readPixels(W,Q,tt,X,Ot.convert(Kt),Ot.convert(Xt),vt))}finally{let $t=E!==null?j.get(E).__webglFramebuffer:null;ct.bindFramebuffer(B.FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(P,W,Q,tt,X,vt,Rt,kt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=j.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Rt!==void 0&&(Lt=Lt[Rt]),Lt)if(W>=0&&W<=P.width-tt&&Q>=0&&Q<=P.height-X){ct.bindFramebuffer(B.FRAMEBUFFER,Lt);let $t=P.textures[kt],Kt=$t.format,Xt=$t.type;if(!nt.textureFormatReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!nt.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ce=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,ce),B.bufferData(B.PIXEL_PACK_BUFFER,vt.byteLength,B.STREAM_READ),P.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+kt),B.readPixels(W,Q,tt,X,Ot.convert(Kt),Ot.convert(Xt),0);let Me=E!==null?j.get(E).__webglFramebuffer:null;ct.bindFramebuffer(B.FRAMEBUFFER,Me);let Ge=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await xf(B,Ge,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,ce),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,vt),B.deleteBuffer(ce),B.deleteSync(Ge),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,W=null,Q=0){let tt=Math.pow(2,-Q),X=Math.floor(P.image.width*tt),vt=Math.floor(P.image.height*tt),Rt=W!==null?W.x:0,kt=W!==null?W.y:0;lt.setTexture2D(P,0),B.copyTexSubImage2D(B.TEXTURE_2D,Q,0,0,Rt,kt,X,vt),ct.unbindTexture()};let Tp=B.createFramebuffer(),Ep=B.createFramebuffer();this.copyTextureToTexture=function(P,W,Q=null,tt=null,X=0,vt=null){vt===null&&(X!==0?(Qs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),vt=X,X=0):vt=0);let Rt,kt,Lt,$t,Kt,Xt,ce,Me,Ge,Re=P.isCompressedTexture?P.mipmaps[vt]:P.image;if(Q!==null)Rt=Q.max.x-Q.min.x,kt=Q.max.y-Q.min.y,Lt=Q.isBox3?Q.max.z-Q.min.z:1,$t=Q.min.x,Kt=Q.min.y,Xt=Q.isBox3?Q.min.z:0;else{let Dn=Math.pow(2,-X);Rt=Math.floor(Re.width*Dn),kt=Math.floor(Re.height*Dn),P.isDataArrayTexture?Lt=Re.depth:P.isData3DTexture?Lt=Math.floor(Re.depth*Dn):Lt=1,$t=0,Kt=0,Xt=0}tt!==null?(ce=tt.x,Me=tt.y,Ge=tt.z):(ce=0,Me=0,Ge=0);let Te=Ot.convert(W.format),qt=Ot.convert(W.type),Oe;W.isData3DTexture?(lt.setTexture3D(W,0),Oe=B.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(lt.setTexture2DArray(W,0),Oe=B.TEXTURE_2D_ARRAY):(lt.setTexture2D(W,0),Oe=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,W.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,W.unpackAlignment);let fe=B.getParameter(B.UNPACK_ROW_LENGTH),wn=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Cs=B.getParameter(B.UNPACK_SKIP_PIXELS),Tn=B.getParameter(B.UNPACK_SKIP_ROWS),Mr=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Re.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Re.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,$t),B.pixelStorei(B.UNPACK_SKIP_ROWS,Kt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Xt);let ke=P.isDataArrayTexture||P.isData3DTexture,Pn=W.isDataArrayTexture||W.isData3DTexture;if(P.isDepthTexture){let Dn=j.get(P),un=j.get(W),xn=j.get(Dn.__renderTarget),pl=j.get(un.__renderTarget);ct.bindFramebuffer(B.READ_FRAMEBUFFER,xn.__webglFramebuffer),ct.bindFramebuffer(B.DRAW_FRAMEBUFFER,pl.__webglFramebuffer);for(let ns=0;ns<Lt;ns++)ke&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,j.get(P).__webglTexture,X,Xt+ns),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,j.get(W).__webglTexture,vt,Ge+ns)),B.blitFramebuffer($t,Kt,Rt,kt,ce,Me,Rt,kt,B.DEPTH_BUFFER_BIT,B.NEAREST);ct.bindFramebuffer(B.READ_FRAMEBUFFER,null),ct.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(X!==0||P.isRenderTargetTexture||j.has(P)){let Dn=j.get(P),un=j.get(W);ct.bindFramebuffer(B.READ_FRAMEBUFFER,Tp),ct.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ep);for(let xn=0;xn<Lt;xn++)ke?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Dn.__webglTexture,X,Xt+xn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Dn.__webglTexture,X),Pn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,un.__webglTexture,vt,Ge+xn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,un.__webglTexture,vt),X!==0?B.blitFramebuffer($t,Kt,Rt,kt,ce,Me,Rt,kt,B.COLOR_BUFFER_BIT,B.NEAREST):Pn?B.copyTexSubImage3D(Oe,vt,ce,Me,Ge+xn,$t,Kt,Rt,kt):B.copyTexSubImage2D(Oe,vt,ce,Me,$t,Kt,Rt,kt);ct.bindFramebuffer(B.READ_FRAMEBUFFER,null),ct.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Pn?P.isDataTexture||P.isData3DTexture?B.texSubImage3D(Oe,vt,ce,Me,Ge,Rt,kt,Lt,Te,qt,Re.data):W.isCompressedArrayTexture?B.compressedTexSubImage3D(Oe,vt,ce,Me,Ge,Rt,kt,Lt,Te,Re.data):B.texSubImage3D(Oe,vt,ce,Me,Ge,Rt,kt,Lt,Te,qt,Re):P.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,vt,ce,Me,Rt,kt,Te,qt,Re.data):P.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,vt,ce,Me,Re.width,Re.height,Te,Re.data):B.texSubImage2D(B.TEXTURE_2D,vt,ce,Me,Rt,kt,Te,qt,Re);B.pixelStorei(B.UNPACK_ROW_LENGTH,fe),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,wn),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Cs),B.pixelStorei(B.UNPACK_SKIP_ROWS,Tn),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Mr),vt===0&&W.generateMipmaps&&B.generateMipmap(Oe),ct.unbindTexture()},this.initRenderTarget=function(P){j.get(P).__webglFramebuffer===void 0&&lt.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?lt.setTextureCube(P,0):P.isData3DTexture?lt.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?lt.setTexture2DArray(P,0):lt.setTexture2D(P,0),ct.unbindTexture()},this.resetState=function(){b=0,w=0,E=null,ct.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}};var Co=new O;function On(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Co.copy(t),Co[n]=0,Co.normalize();let c=.5*o/(o+a),h=1-Co.angleTo(i)/l;return Math.sign(Co[e])===1?h*c:a/(o+a)+c+c*(1-h)}var $c=class i extends Nn{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new O,c=new O,h=new O(t,e,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,p=this.attributes.normal.array,d=this.attributes.uv.array,g=f.length/6,v=new O,m=.5/o;for(let u=0,_=0;u<f.length;u+=3,_+=2)switch(l.fromArray(f,u),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),f[u+0]=h.x*Math.sign(l.x)+c.x*r,f[u+1]=h.y*Math.sign(l.y)+c.y*r,f[u+2]=h.z*Math.sign(l.z)+c.z*r,p[u+0]=c.x,p[u+1]=c.y,p[u+2]=c.z,Math.floor(u/g)){case 0:v.set(1,0,0),d[_+0]=On(v,c,"z","y",r,n),d[_+1]=1-On(v,c,"y","z",r,e);break;case 1:v.set(-1,0,0),d[_+0]=1-On(v,c,"z","y",r,n),d[_+1]=1-On(v,c,"y","z",r,e);break;case 2:v.set(0,1,0),d[_+0]=1-On(v,c,"x","z",r,t),d[_+1]=On(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),d[_+0]=1-On(v,c,"x","z",r,t),d[_+1]=1-On(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),d[_+0]=1-On(v,c,"x","y",r,t),d[_+1]=1-On(v,c,"y","x",r,e);break;case 5:v.set(0,0,-1),d[_+0]=On(v,c,"x","y",r,t),d[_+1]=1-On(v,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function Jc(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new le,c=0;for(let h=0;h<i.length;++h){let f=i[h],p=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,f=[];for(let p=0;p<i.length;++p){let d=i[p].index;for(let g=0;g<d.count;++g)f.push(d.getX(g)+h);h+=i[p].attributes.position.count}l.setIndex(f)}for(let h in r){let f=Jf(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<f;++p){let d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][p]);let g=Jf(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Jf(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new We(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let p=0,d=h.count;p<d;p++)for(let g=0;g<e;g++){let v=h.getComponent(p,g);a.setComponent(p+f,g,v)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var pt=(...i)=>new O(...i);function Ht(i,t,e,n=0,s=0,r=0){let o=new ze(t,e);return o.position.set(n,s,r),i.add(o),o}function q(i,t,e,n,s,r,o,a,l=0){return Ht(i,l?new $c(r,o,a,2,l):new Nn(r,o,a),t,e,n,s)}function be(i){let t=new Map;for(let e of[...i.children]){if(!e.isMesh||e.isInstancedMesh)continue;e.updateMatrix();let n=e.geometry.index?e.geometry.toNonIndexed():e.geometry;n.deleteAttribute("uv"),n.applyMatrix4(e.matrix),t.has(e.material)||t.set(e.material,[]),t.get(e.material).push(n),i.remove(e)}for(let[e,n]of t)Ht(i,Jc(n),e)}function Zt(i,t,e,n,s,r=8,o=s){let a=e.clone().lerp(n,.5),l=Ht(i,new bn(o,s,e.distanceTo(n),r),t,...a.toArray());return l.quaternion.setFromUnitVectors(pt(0,1,0),n.clone().sub(e).normalize()),l}function Wt(i,t,e,n=!1){let s=new le,r=e[0].length,o=[];for(let a=1;a<e.length;a++)for(let l=1;l<r;l++){let c=a*r+l;o.push(c-r-1,c-r,c,c-r-1,c,c-1)}if(n)for(let a of[0,(e.length-1)*r])for(let l=1;l<r-1;l++)o.push(a,a+l,a+l+1);return s.setAttribute("position",new Qt(e.flat(2),3)),s.setIndex(o),s.computeVertexNormals(),Ht(i,s,t)}function De(i,t=4){let e=[];for(let n=0;n<i.length-1;n++)for(let s=0;s<t;s++){let r=s/t;e.push(i[n].map((o,a)=>{let l=i[Math.max(n-1,0)][a],c=i[n+1][a],h=i[Math.min(n+2,i.length-1)][a];return o+.5*r*(c-l+r*(2*l-5*o+4*c-h+r*(3*(o-c)+h-l)))}))}return[...e,i.at(-1)]}function Kf(i,t,e,n,s=12){let r=new Ji(e.map(o=>pt(...o)));Ht(i,new fo(r,s,n,6,!1),t)}function Ni(i){return[...i.slice(1).reverse().map(([t,e,n])=>[-t,e,n]),...i]}function jf(i,t,e=[]){let n=new Yt,s=new Yt,r=[2,5,8,11].includes(i),o=[1,4,7,10].includes(i),a=(y,x=.58,b=.09)=>new Ve({color:y,roughness:x,metalness:b}),l=a(i===3?[11822901,4729116,15850412][e[6]||0]:[11363392,2839417,5718834,0,8870209,2505802,7813941,4611673,3167329,8992840,7426361,5458805][i]),c=a(1448997),h=a(2698808,.82),f=a(856602),p=a(15589565),d=a(t,.3,.43),g=a(12569039,.25,.74),v=new jt({color:7600109}),m=new jt({color:16756278}),u=(...y)=>q(n,...y),_=(y,x,b,w,E,S,T)=>Ht(y,new Pe(S,T,7,32),x,b,w,E);u(f,0,.038,0,1.51,.066,1.58,.025);for(let y of[-1,1]){let x=y*.387;u(c,x,.139,.23,.56,.153,.576,.061),u(l,x,.23,.184,.508,.125,.526,.059).rotation.x=.11,u(c,x,.539,.44,.515,.776,.124,.057).rotation.x=.153,u(l,x,.546,.364,.44,.608,.124,.061).rotation.x=.153,u(l,x,.923,.478,.319,.226,.149,.06).rotation.x=.155,u(f,x,.792,.467,.202,.071,.091,.02);for(let b of[-1,1]){let w=x+b*.218;u(h,w,.573,.302,.12,.574,.212,.058).rotation.x=.15,u(h,w,.268,.165,.125,.176,.54,.054),u(p,x+b*.154,.536,.292,.005,.48,.006).rotation.x=.15,u(p,x+b*.144,.264,.139,.005,.016,.39).rotation.x=.11,u(g,x+.084*b,.819,.479,.018,.122,.021),u(f,x+b*.084,.71,.328,.098,.052,.05,.019),(r||o)&&(u(d,x+b*.091,.508,.265,.05,.42,.017,.006).rotation.x=.17,u(g,x+b*.091,.59,.269,.063,.054,.02,.007))}for(let b=0;b<7;b++){let w=.368+b*.044;u(l,x,w,.299+(w-.54)*.15,.29,.039,.026,.008)}u(d,x,.916,.396,.122,.021,.009),u(c,y*.744,.35,.014,.065,.61,1.48,.032),u(l,y*.704,.48,.033,.036,.19,1.08,.015),u(g,y*.682,.532,-.054,.024,.021,.17),u(h,y*.669,.379,.031,.111,.073,.606,.032),u(d,y*.695,.611,0,.023,.013,1.21),u(m,y*.175,.328,.249,.025,.047,.073)}u(c,0,.235,-.032,.217,.317,1.18,.056),u(l,0,.402,.223,.191,.092,.382,.036),u(g,0,.394,-.137,.155,.016,.245,.008),u(f,0,.406,-.144,.111,.018,.185,.008),u(g,0,.467,-.115,.018,.14,.023),u(c,0,.53,-.115,.064,.056,.078,.022),u(g,.083,.448,.001,.019,.023,.207,.009).rotation.x=-.17,u(h,-.401,.079,-.434,.574,.015,.61,.006),u(f,-.401,.085,-.438,.554,.017,.591,.006);for(let y=-8;y<=8;y++)u(h,-.4+y*.03,.096,-.432,.011,.007,.526);u(g,-.628,.173,-.604,.092,.193,.019,.009).rotation.x=-.28;for(let y=-2;y<=2;y++)u(f,-.628,.171+y*.026,-.588-y*.007,.073,.013,.008).rotation.x=-.28;u(v,-.4,.43,-.701,.49,.007,.008);let M=[-.47,-.308].map((y,x)=>{let b=new Yt;b.position.set(y,.328,-.655),n.add(b),q(b,c,0,-.061,0,.021,.154,.022),q(b,g,0,-.15,.02,x?.069:.103,x?.154:.11,.025,.01);for(let w=-2;w<=2;w++)q(b,f,0,-.15+w*.018,.034,x?.048:.082,.006,.004);for(let w of[-1,1])for(let E of[-1,1])q(b,h,w*(x?.023:.039),-.15+E*(x?.065:.044),.034,.007,.007,.004);return be(b),b});u(c,0,.641,-.605,1.39,.24,.304,.068),u(h,0,.763,-.637,1.41,.132,.296,.052),u(d,0,.634,-.446,1.345,.018,.011),u(f,0,.661,-.433,.278,.163,.032,.014);for(let y=0;y<11;y++)u(y>8?m:v,(y-5)*.02,.654,-.415,.013,.046+.036*Math.sin(.76*y),.005);for(let y=0;y<3;y++)_(n,g,-.072+y*.072,.545,-.419,.023,.006);for(let y of[-1,1]){u(f,y*.598,.681,-.448,.15,.067,.03,.014);for(let x=-1;x<2;x++)u(g,y*.598,.68+.016*x,-.429,.136,.004,.005);_(n,g,-.386+y*.079,.714,-.432,.065,.006),_(n,v,-.386+y*.079,.714,-.426,.05,.002);for(let x=0;x<15;x++){let b=.68+x*.35;u(p,-.386+y*.079+.056*Math.sin(b),.714-.056*Math.cos(b),-.42,.002,.008,.004).rotation.z=b}u(m,-.386+y*.079,.721,-.42,.004,.055,.005).rotation.z=-.62}_(n,m,-.245,.619,-.429,.019,.003),u(f,-.245,.619,-.431,.024,.024,.009,.004),u(m,-.245,.619,-.424,.016,.004,.003);for(let y=0;y<4;y++)u(g,.315+y*.043,.597,-.442,.03,.017,.022,.004);Zt(n,h,pt(-.386,.6,-.49),pt(-.386,.685,-.244),.051),s.position.set(-.386,.69,-.24),s.rotation.x=-.22,n.add(s),_(s,h,0,0,0,.173,.022),_(s,p,0,0,.018,.17,.002);for(let y of[0,Math.PI,Math.PI*1.5]){let x=Math.cos(y),b=Math.sin(y);q(s,g,x*.098,b*.098,0,.138,.031,.024,.009).rotation.z=y}q(s,h,0,0,.017,.131,.102,.048,.022),q(s,d,0,.17,0,.019,.044,.047,.006),q(s,d,0,.004,.042,.044,.014,.005);for(let y of[-1,1])for(let x=-1;x<=1;x++)q(s,f,y*(.089+.016*x),0,.016,.011,.014,.008);return be(s),be(n),n.name="Passenger cell",n.scale.set(r?.77:1,[.965,1.126,.86,.93,1.235,.805,1.012,1.161,.821,1.035,1.248,.848][i],.92),n.position.y=[.221,.29,.18,.185,.383,.176,.215,.294,.166,.222,.35,.164][i],{root:n,move(y){s.rotation.z=-y.turn*1.28,M[0].rotation.x=y.brake?.36:.06,M[1].rotation.x=.07+y.throttle*.34}}}function Qf(i,t,e,n){let s=new Ri,r=new He(46,n,.015,22),o=t.cabin.clone();if(o.visible=!0,o.position.set(0,0,0),o.scale.set(1,1,1),s.background=new Ut(858409),e===0){let d=new ze(new bn(1.31,1.38,.086,64),new Ve({color:1452608,roughness:.4}));d.position.y=-.048,s.add(d);let g=new ze(new Pe(1.318,.007,5,80),new jt({color:5226414}));g.rotation.x=Math.PI/2,g.position.y=-.02,s.add(g)}let a=new Ii(16772567,3.3);a.position.set(2,4,-2);let l=new Ii(12376575,2.2);l.position.set(-2,2,3),s.add(o,a,l,new ps(15398399,8951726,1.45));let[c,h,f]=[[[1.74,2.7,-1.18],[0,.45,0],43],[[.06,1.09,-.524],[0,.626,.377],87],[[-.38,.262,-.031],[-.443,.19,-.62],43],[[-.246,.985,.241],[-.188,.656,-.385],76]][e],p=pt(...h);r.position.set(...c),e===0&&r.position.sub(p).multiplyScalar(Math.max(1,1.04/n)).add(p),r.fov=e===0?f:Math.min(139,2*li.radToDeg(Math.atan(Math.tan(li.degToRad(f/2))*Math.max(1,1/n)))),r.updateProjectionMatrix(),r.lookAt(p),i.setScissorTest(!1),i.setViewport(0,0,innerWidth,innerHeight),i.render(s,r);for(let d of s.children)d.isMesh&&(d.geometry.dispose(),d.material.dispose())}var td={alps:[158,292],mesa:[165,313],redgum:[172,342]};function ed(i,t){let e=td[i.scene];if(!e)return 0;let n=t%i.length;return Math.max(0,Math.min(1,(n-e[0])/16,(e[1]-n)/16))}function nd(i,t,e,n){let s=new Yt,r=new Yt;i.add(s,r);let o=(x,b=!1)=>b?new jt({color:x}):new nn({color:x,side:re}),a=o(1255741),l=o(360072),c=o(2181472),h=o(6583685),f=o(7897994),p=o(12895422),d=o(16251103,!0),g=o(16758825,!0),v=o(4653028,!0),m=o(15284274,!0);function u(x,b,w,E,S,T,R,C){let N=q(x,b,...t(w,E,S).toArray(),T,R,C);return N.quaternion.copy(e(w).q),N}function _(x,b,w,E,S,T,R,C){let N=document.createElement("canvas");N.width=512,N.height=128;let D=N.getContext("2d");D.fillStyle="#0a2031",D.fillRect(0,0,512,128),D.fillStyle="#ffca32",D.fillRect(0,116,512,12),D.font="900 italic 75px Arial",D.textAlign="center",D.fillText(T,256,88,488);let L=new Xe(N);L.colorSpace=Ee;let U=Ht(x,new pe(R,C),new jt({map:L,side:re}),...t(b,w,E).toArray());U.quaternion.copy(e(b).q),U.rotateY(S)}for(let x=-82;x<-17;x++)u(s,l,x+.5,4.62,.015,3.73,.021,1.12),u(s,d,x+.5,2.42,.032,.104,.029,1.15),u(s,x%6<-2?a:p,x+.5,2.71,.24,.29,.47,1.14),u(s,x%4?h:v,x+.5,2.71,.494,.31,.043,1.15),x%4===0&&u(s,d,x,6.24,.049,.133,.021,2.2);for(let x=-106;x<-82;x+=4)u(s,g,x,2.54,.043,.18,.05,2);for(let x of[-93,-71,-58,-22])for(let b of[-1,1])u(s,d,x,4.67+b*.4,.063,.19,.04,1.36).rotateY(b*.72);for(let x=0;x<7;x++){let b=-74+x*8;u(r,a,b,9.28,.33,3.77,2.78,7.88),u(r,h,b,9.28,3.3,3.72,3.4,7.9),u(r,c,b,7.38,4.47,.18,1.26,7.7),u(r,a,b,8.2,5.26,3.23,.22,8.04),u(r,p,b,7.15,3.72,.58,.34,7.91),u(r,x%2?l:a,b,7.28,3.04,.26,.98,7.78);for(let w=-3;w<=3;w++)u(r,p,b+w,7.24,4.51,.09,1.23,.074),u(r,h,b+w,7.34,1.41,.14,2.1,.915);u(r,v,b,7.17,2.42,.14,.06,6.97),u(r,a,b-3.64,7.16,1.2,.32,2.6,.48),u(r,g,b-3.64,6.97,.66,.071,.94,.45)}be(r),be(s);for(let x=0;x<7;x++)_(r,-74+x*8,7.125,3.02,-Math.PI/2,"BOX  0"+(7-x),3.46,.79);for(let[x,b]of[[-82,"PIT   50"],[-17,"EXIT \u2196"]])u(s,a,x,6.62,2.26,.18,4.58,.19),u(s,a,x,4.72,4.5,4.1,.23,.35),_(s,x,4.65,3.93,0,b,3.48,.95);let M=n.scene==="redgum"?n.gaps:n.scene==="dock"?n.gaps.slice(1,2):[];for(let[x,b]of M){let w=new Yt,E=n.scene==="redgum"?o(10962466):l;i.add(w);let S=Math.ceil((b-x)/9),T=(b-x)/S;for(let R=0;R<=S;R++){let C=x+R*T;u(w,E,C,0,7.23,16.5,.52,.46);for(let N of[-1,1]){let D=N*7.94;if(u(w,E,C,D,3.15,.47,8.25,.51),u(w,h,C,D,.28,.62,1.63,.71),u(w,v,C,D*.86,6.92,.73,.11,.36),R===S)continue;let L=(U,z,F,$)=>Zt(w,U,t(C,D,z),t(C+T,D,F),$);L(h,.69,.69,.18),L(E,7.19,7.19,.31),L(E,R%2?.5:7.2,R%2?7.2:.5,.24),Zt(w,h,t(C,D,7.21),t(C+T,-D,7.21),.091)}}be(w)}let y=td[n.scene];if(y){let x=new Yt;i.add(x);let[b,w]=y;for(let E=b;E<w;E+=2){for(let S of[-1,1])u(x,f,E,S*7.99,2.46,.89,5.64,2.68),u(x,a,E,S*7.5,1.47,.16,.69,2.72),u(x,E%8===0?g:p,E,S*7.39,1.59,.09,.13,2.76),u(x,f,E,S*6.75,5.47,2.94,.66,2.72).rotateZ(-S*.68),E%8===0&&(u(x,d,E,S*4.95,6.04,.39,.18,3.42),u(x,h,E,S*7.44,3.21,.14,2.68,.28));u(x,a,E,0,6.42,11.96,.64,2.85)}for(let E of[b-1,w-1]){u(x,f,E,0,7.35,18.5,1.98,1);for(let S of[-1,1])u(x,p,E,S*8.36,3.5,1.4,7,1.05)}for(let E of[-1,1])u(x,v,b-1.63,E*4.86,6.92,1.19,.24,.08);be(x),_(x,b-1.64,0,7.25,0,n.name.toUpperCase(),7.24,1.33)}return x=>{s.visible=x}}function id(i,t,e){let n=new Yt,s=new Yt;i.add(n),n.add(s),n.visible=!1,n.position.copy(t),n.quaternion.copy(e);let r=u=>new Ve({color:u,roughness:.39,metalness:.34}),o=r(1713200),a=r(12504019),l=r(16756248),c=new jt({color:6356939}),h=r(1119003);for(let u of[-1,1]){q(n,l,u*1.57,.035,0,.095,.03,6.5),q(n,l,0,.035,u*3.22,3.24,.03,.105);for(let _=0;_<7;_++)q(n,o,u*1.57,.055,_*.92-2.8,.102,.025,.41).rotation.y=.12;for(let _ of[-1.32,1.32])q(s,o,u*1.05,.087,_,.7,.16,.32,.03),q(s,l,u*.83,.2,_,.3,.36,.23,.03),q(s,a,u*.83,.4,_,.17,.19,.14,.01)}for(let u of[-2.8,2.8])q(n,l,1.84,1.61,u,.12,3.28,.12),q(n,o,1.84,.47,u,.25,.88,.25,.05),q(n,c,1.84,2.07,u,.14,.8,.14),q(n,o,.37,3.24,u,3.14,.16,.18),q(n,c,.37,3.14,u,2.96,.04,.14),Zt(n,a,pt(1.84,2.52,u),pt(.89,3.24,u),.044);q(n,o,1.84,3.24,0,.19,.22,5.6),q(n,l,1.84,3.38,0,.14,.09,5.6);for(let u=0;u<3;u++)Ht(n,new Pe(.29,.121,9,32),h,1.9,.17+u*.245,-1.92).rotation.x=1.571;q(n,o,1.88,.63,1.74,.52,1.25,1.35,.04);for(let u=0;u<5;u++)q(n,l,1.608,.27+u*.203,1.74,.04,.176,1.25),q(n,a,1.58,.302+u*.203,1.74,.04,.022,.8);q(n,o,2.04,1.31,0,.12,2.6,5.56);for(let u=-8;u<=8;u++)q(n,a,1.964,1.29,u*.31,.042,2.51,.028);q(n,l,1.924,.61,0,.072,.117,5.58),q(n,l,1.926,2.26,0,.072,.117,5.58),q(n,o,1.89,2.81,0,.17,.74,5.58);for(let u of[-1,1])for(let _=0;_<3;_++)q(n,l,1.78,2.81,u*(1.81+_*.29),.06,.45,.14).rotation.x=-.32;let f=[];for(let u of[-1.4,1.4]){q(n,o,0,3.28,u,3.62,.15,.19),q(n,c,0,3.195,u,3.06,.024,.06);for(let _ of[-1,1]){let M=new Yt;n.add(M);let y=new Yt;n.add(y),y.position.set(_*1.55,3.1,u),Zt(y,l,pt(0,0,-.146),pt(0,0,.146),.147,16),Zt(y,o,pt(0,0,-.158),pt(0,0,.158),.074,16);let x=q(n,h,0,0,0,.039,1,.039);q(M,l,0,0,0,.32,.152,.186,.031),q(M,o,.058,-.111,0,.085,.239,.111,.02).rotation.z=.18,Zt(M,a,pt(-.246,0,0),pt(-.114,0,0),.057,12),q(M,c,0,.034,.095,.159,.021,.006),be(M),be(y),f.push({gun:M,reel:y,cord:x,side:_,z:u})}}let p=new jt({color:16728865});q(n,o,0,3.04,-2.79,1.35,.27,.25);for(let u of[-.45,-.15,.15,.45])Zt(n,p,pt(u,3.04,-2.69),pt(u,3.04,-2.61),.093,14);be(n),be(s);let d=document.createElement("canvas");d.width=768,d.height=128;let g=d.getContext("2d");g.fillStyle="#102338",g.fillRect(0,0,768,128),g.fillStyle="#ffcd43",g.font="italic 900 78px Arial",g.textAlign="center",g.fillText("COASTLINE GP",384,94);let v=new Xe(d);v.colorSpace=Ee;let m=Ht(n,new pe(3.42,.57),new jt({map:v}),1.79,2.8,0);return m.rotation.y=-Math.PI/2,(u,_)=>{let M=u.pit;n.visible=!_&&!!M&&(M.phase==="in"||M.phase==="service"||M.exit>0||M.phase==="booked"&&M.target-u.d<250);let y=M?.phase==="service"?M.remaining:0,x=m2(y);p.color.set(M?.phase==="service"&&y<.63?4325267:16728865);for(let{gun:b,reel:w,cord:E,side:S,z:T}of f){let R=S*(1.56+.19*Math.sin(x*3.14)-x*.218);b.position.set(R,2.67-2.04*x,T),b.scale.x=S,b.rotation.x=x*Math.sin(y*37)*.16,w.position.x=R,w.rotation.z=x*12,E.position.set(R,(3.1+b.position.y)/2,T),E.scale.y=3.1-b.position.y}s.visible=M?.phase==="service",s.scale.y=s.visible?.23+.77*sd(M.remaining):1}}function m2(i){let t=Math.min(1,Math.max(0,(5-i)*1.05),Math.max(0,(i-.29)*1.28));return t*t*(3-2*t)*(1-.37*Math.max(0,1-Math.abs(i-2.65)/1.28))}var sd=i=>Math.min(1,(5-i)*1.6,i*1.65);function rd(i,t){var n;let e=t.pit?.phase==="service"?t.pit.remaining:0;e&&(i.root.position.y+=sd(e)*.25);for(let s of i.wheels){let r=(n=s.userData).mount??(n.mount=s.position.x),o=Math.max(0,1-Math.abs(e-2.65)/1.4);s.position.x=r+Math.sign(r)*.62*Math.sin(o*1.57),s.visible=!(e>2.41&&e<2.86)}}function od(i,t){let n=new We(new Float32Array(17280),3).setUsage(Eo),s=new le;s.setAttribute("position",n);let r=new jt({color:1249562,transparent:!0,opacity:.49,depthWrite:!1,side:re,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),o=new ze(s,r);o.frustumCulled=!1,o.renderOrder=2,i.add(o);let a,l,c;function h(){a=l=0,c=[],s.setDrawRange(0,0)}h();function f(p,d,g){let v=a;p.forEach((m,u)=>{if(m.done||m.v<7||!m.gear.sliding&&!(m.brake&&m.slip>.1)&&m.slip<.42){c[u]=null;return}let _=d[u].wheels.find(E=>E.position.z>0).position,M=-m.gear.yaw-m.dx*.019,y=m.x+Math.sin(M)*_.z,x=m.d-_.z*Math.cos(M),b=[-1,1].map(E=>{let S=E*Math.abs(_.x),T=y+S*Math.cos(M),R=x+S*Math.sin(M);return[t(R,T-.119,.029),t(R,T+.119,.029)]}),w=c[u];if(w&&m.d-w.d<21)for(let E=0;E<2;E++){let[S,T]=w.strip[E],[R,C]=b[E],N=a*6;for(let D of[S,T,R,T,C,R])n.setXYZ(N++,D.x,D.y,D.z);a=(a+1)%960,l=Math.min(960,l+1)}c[u]={d:m.d,strip:b}}),v!==a&&(n.needsUpdate=!0,s.setDrawRange(0,l*6)),r.opacity=g==="Rain"?.21:.48}return{update:f,reset:h}}function ad(i,t,e,n,s,r,o,a,l,c){let h=o(1779249),f=o(15785919),p=o(7684395),d=s*.5,g=(v,m,u,_,M,y,x)=>q(i,x,v,m,d+u,_,M,y);for(let v of[-1,1]){let m=v*(e/2-.16);g(m,n*.49,.17,.12,n,.17,h);for(let u of[r*.44,r+.48,n-.63])g(m,u,.16,.24,.07,.26,f);g(v*e*.47,r*.45,.55,.34,.64,.49,t<2?f:h),g(v*e*.47,r*.45,.813,.25,.49,.066,a)}if(t<2){let v=t?p:o(c?.scene==="span"?2066585:4157796);for(let m of[-1,0,1]){let u=m*e*.311,_=r+.5*(n*.86-r),M=n*.86-r;g(u,_,.067,e*.157,M,.11,o(t?3490384:3495271));for(let y of[-1,0,1])g(u+y*e*.079,_,.14,.086,M,.12,f);g(u,_+.24,.14,e*.158,.084,.12,f);for(let y of[-1,1])g(u+y*e*.108,_,.14,e*.046,M*.94,.14,v);g(u,r+.78,1.36,e*.136,.26,.36,o(10765874)),g(u,r+.97,1.36,e*.139,.19,.38,o(4481581));for(let y of[-1,0,1])g(u+y*e*.039,r+1.061,1.46,.34,.17,.22,o(t?16763735:14889826))}for(let m of[-1,1]){let u=n+(t?.246:.111)*e;q(i,h,0,u,m*s*.24,.31,.23,s*.6+.99)}}else{q(i,o(6648186),-.18*e,n+.78,-.4,e*.37,1.39,s*.51);for(let v=0;v<4;v++)q(i,h,-e*.18,n+.39+v*.237,s*.255-.35,e*.32,.12,.16);for(let v of[-1,1]){let m=e*.274*v;g(m,r+.78,.05,e*.362,1.39,.18,h);for(let u=-2;u<=2;u++)g(m+u*e*.069,r+.78,.184,e*.058,1.08,.1,t===3&&u!==v?a:o(5398121))}if(t===3){let v=c?.scene==="prism"?l:a;for(let m of[-1,1])g(m*e*.491,n*.67,.234,.13,n*.61,.14,v);g(0,n-.46,.22,e,.09,.16,v)}else for(let v=-2;v<=2;v++)g(v*e*.185,r-.43,.74,e*.165,.51,1.43,o(v%2?12074265:15583867))}}function cd(i,t,e,n,s,r){let o=[];for(let h=0;h<e;h+=4){let f=Math.abs(s(h));f>.013&&f>=Math.abs(s(h-4))&&f>Math.abs(s(h+4))&&o.push(h)}let a=[];for(let h of o.sort((f,p)=>Math.abs(s(p))-Math.abs(s(f))))a.every(f=>Math.min(Math.abs(h-f),e-Math.abs(h-f))>172)&&a.push(h);let l=r(1778480),c=r(7831431);for(let h of[50,100]){if(!a.length)continue;let f=document.createElement("canvas");f.width=256,f.height=144;let p=f.getContext("2d");p.fillStyle="#f5f3ec",p.fillRect(0,0,256,144),p.fillStyle=h===50?"#ef5125":"#207bd0",p.fillRect(0,0,256,17),p.fillStyle="#11203b",p.textAlign="center",p.font="900 119px Arial",p.fillText(String(h),128,123);let d=new Xe(f);d.colorSpace=Ee,d.anisotropy=4;let g=new ln(new pe(1.74,.98),new jt({map:d}),a.length),v=new Le;for(let[m,u]of a.entries()){let _=u-h,M=-Math.sign(s(u)),y=n(_,M*8.38,2.57),x=n(_-9).sub(n(_)).normalize();v.position.copy(y),v.rotation.y=Math.atan2(x.x,x.z)-M*.19,v.updateMatrix(),g.setMatrixAt(m,v.matrix);let b=q(i,l,...y.toArray(),1.86,1.11,.12);b.quaternion.copy(v.quaternion),b.translateZ(-.084),Zt(i,c,n(_,M*8.38,-.12),y,.069)}t.add(g)}}function ld(i,t,e,n){let s=new He,r=new Mn(1,1);s.layers.set(2);let o=new ae,a=new O,l=new O,c=e.userData.mirror={mirrorProjection:{value:o},mirrorFrame:{value:r.texture},mirrorGain:{value:0}},h=new Ut,f=0;return{dispose(){r.dispose()},render(p,d,g,v,m,u,_,M=!1){let y=g.weather==="Rain";if(!((y||u)&&!m&&g.quality!=="Economy"&&_>.81)){c.mirrorGain.value=0;return}if(!M&&!v&&g.quality!=="High"&&c.mirrorGain.value>0&&++f%2)return;let b=g.quality==="High"?768:384;r.setSize(b,Math.min(592,Math.round(b/p.aspect)));let w=n(d.d),E=n(d.d+1).sub(w);a.crossVectors(n(d.d,1).sub(w),E).normalize(),p.updateMatrixWorld(),s.position.copy(p.position).sub(w).reflect(a).add(w),p.getWorldDirection(l).reflect(a),s.up.set(0,1,0).applyQuaternion(p.quaternion).reflect(a),s.lookAt(l.add(s.position)),s.projectionMatrix.copy(p.projectionMatrix),s.projectionMatrixInverse.copy(p.projectionMatrixInverse),s.updateMatrixWorld(),o.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse);let S=i.getRenderTarget(),T=i.getClearAlpha();i.getClearColor(h),i.setRenderTarget(r),i.setClearColor(0,0),i.render(t,s),i.setRenderTarget(S),i.setClearColor(h,T),c.mirrorGain.value=y?.61:.27}}}function hd(i,t){Object.assign(i.uniforms,t.userData.mirror),i.vertexShader=`uniform mat4 mirrorProjection;varying vec4 mirrorCoord;
`+i.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
mirrorCoord=mirrorProjection*modelMatrix*vec4(transformed,1.);`),i.fragmentShader=`uniform float mirrorGain;uniform sampler2D mirrorFrame;varying vec4 mirrorCoord;
`+i.fragmentShader.replace("#include <opaque_fragment>",`
    if(mirrorGain>0. && mirrorCoord.w>.1){
     vec2 q=mirrorCoord.xy/mirrorCoord.w*.5+.5;
     q+=vec2(grain.r-.075,grain.g-.075)*vec2(.009,.041);
     vec2 bounds=smoothstep(vec2(.0),vec2(.026),min(q,1.-q));
     vec4 echo=texture2D(mirrorFrame,q);
     float weight=mirrorGain*bounds.x*bounds.y*clamp(.48+3.*(grain.r-.061)+1.4*cloudy,.18,1.);
     outgoingLight=outgoingLight*(1.-echo.a*weight)+echo.rgb*weight;
    }
    #include <opaque_fragment>`)}function gr(i,t){Object.assign(i.uniforms,t.userData.atmosphere),i.fragmentShader=`
 uniform vec3 skyTint, haze;
 uniform float wet, veil, amber, daylight;
 vec3 skyGrade(vec3 c){
   float l=dot(c,vec3(.22,.7,.08));
   c=mix(c,vec3(l),wet*.73)*skyTint;
   c+=vec3(.85,.21,.025)*amber*sqrt(l);
   c+=daylight*vec3(.15,.33,.51)*smoothstep(.012,.37,l+.05);
   return mix(c,haze,veil);
 }
 `+i.fragmentShader}function fd(i,t,e,n,s){var u;let r=e.material.map,o=i.children.find(_=>_.isHemisphereLight),a={color:t.color.clone(),fog:i.fog.color.clone(),density:i.fog.density},l=r.userData.atmosphere={skyTint:{value:new Ut},haze:{value:new Ut},wet:{value:0},veil:{value:0},amber:{value:0},daylight:{value:0},skyTime:{value:0}};e.material.onBeforeCompile=_=>{gr(_,r),_.fragmentShader=`
      uniform float skyTime;
      float skyHash(vec2 k){return fract(sin(dot(k,vec2(48.91,9.131)))*7431.71);}
      float skyMist(vec2 st){
        vec2 h=floor(st),t=fract(st);t=t*t*(3.-2.*t);
        return mix(mix(skyHash(h),skyHash(h+vec2(1,0)),t.x),
          mix(skyHash(h+vec2(0,1)),skyHash(h+vec2(1)),t.x),t.y);
      }
    `+_.fragmentShader,_.fragmentShader=_.fragmentShader.replace("#include <opaque_fragment>",`
        vec2 cloudUV=vec2(cos(vMapUv.x*6.283),sin(vMapUv.x*6.283))*2.1/max(.085,vMapUv.y-.49);
        cloudUV+=vec2(.073,.017)*skyTime;
        float vapor=skyMist(cloudUV)*.57+skyMist(cloudUV*2.4)*.29+skyMist(cloudUV*5.1)*.14;
        float band=smoothstep(.572,.68,vMapUv.y)*smoothstep(.14,.54,outgoingLight.b+.28*amber);
        outgoingLight=skyGrade(mix(outgoingLight,vec3(.94,.94,.95),band*.43*smoothstep(.46,.82,vapor)));
        vec2 solar=vec2(min(abs(vMapUv.x-.73),1.-abs(vMapUv.x-.73))*2.,vMapUv.y-.603+.068*amber);
        float disk=length(solar);
        float openSky=smoothstep(.514,.546,vMapUv.y);
        vec3 sunRadiance=mix(vec3(.8,.88,.99),vec3(1.,.42,.09),amber);
        outgoingLight+=sunRadiance*openSky*(.24*exp(-disk*12.)+1.8*exp(-disk*105.)+.8*(1.-smoothstep(.006,.007,disk)))*(1.-wet*.94)*(1.-veil)*smoothstep(.32,.89,skyTint.r);
        #include <opaque_fragment>`)};let c;function h(){return[t.color,o.color,o.groundColor,i.fog.color,l.skyTint.value,l.haze.value].map(_=>_.clone()).concat([t.intensity,o.intensity,i.environmentIntensity,i.fog.density,s.roughness,l.wet.value,l.amber.value,l.daylight.value,l.veil.value])}let f=(_,M,y)=>_.map((x,b)=>b<6?x.clone().lerp(M[b],y):x+(M[b]-x)*y);function p(_){[t.color,o.color,o.groundColor,i.fog.color,l.skyTint.value,l.haze.value].forEach((M,y)=>M.copy(_[y])),[t.intensity,o.intensity,i.environmentIntensity,i.fog.density,s.roughness,l.wet.value,l.amber.value,l.daylight.value,l.veil.value]=_.slice(6)}let d,g,v,m;return(u=i.userData).lamps??(u.lamps={value:0}),function _({time:M,weather:y,front:x},b=0,w=0){if(!x&&M==="Day to night"){v!==y&&(v=y,m=["Day","Sunset","Night"].map(Ft=>{let H=_({time:Ft,weather:y},b);return[h(),H]})),c=null,l.skyTime.value=b;let F=w<.5?0:1,$=2*w-F,Y=$*$*(3-2*$),[it,dt]=m[F],[It,Dt]=m[F+1];return p(f(it,It,Y)),dt+(Dt-dt)*Y}if(x){let{event:F,mix:$,sun:Y}=x;d!==F&&(d=F,g=[F.time,F.finish].flatMap(It=>[F.weather,F.front].map(Dt=>{let Ft=_({time:It,weather:Dt},b);return[h(),Ft]}))),c=null,l.skyTime.value=b;let it=It=>f(g[It][0],g[It+1][0],$);p(f(it(0),it(2),Y));let dt=It=>g[It][1]*(1-$)+g[It+1][1]*$;return dt(0)*(1-Y)+dt(2)*Y}l.skyTime.value=b;let E=n===3,S=M==="Night"||M==="Circuit"&&E,T=y==="Rain",R=y==="Dust",C=y==="Mist",N=M==="Sunset",D=S?1:T?.68:N||C?.39:0,L=M+y;if(L===c)return D;c=L,l.wet.value=+T,l.amber.value=N?E?.94:.54:0,l.daylight.value=E&&!S?1:0,l.veil.value=C?.91:R?.48:T?.39:0;let U=l.skyTint.value;U.set(S?E?16777215:4347788:N?16159352:16777215),T&&U.multiplyScalar(.64),E&&!S&&U.multiplyScalar(2.15),t.color.copy(a.color),M!=="Circuit"&&t.color.set(S?10337535:N?16755561:16774367),(T||C)&&t.color.lerp(new Ut(13822463),.72),t.intensity=(S?1.22:N?3.09:3.44)*(T?.49:C?.61:1),o.color.set(S?9018108:N?16762010:15070463),o.groundColor.set(S?5584995:13350560),o.intensity=S?E?1.22:.82:T?1.84:1.22,i.environmentIntensity=S?E?1.04:.51:T?1.05:1.59;let z=i.fog;return z.color.copy(a.fog),M!=="Circuit"&&z.color.set(S?1648975:N?16358518:12048098),(R||C||T)&&z.color.set(R?13998436:C?14016491:8821933).multiplyScalar(S?.115:1),l.haze.value.copy(z.color),z.density=C?.019:R?.0105:T?.008:a.density,s.roughness=T?.22:E?.27:.83,D}}function ud(i,t){let e=new vo,n=new pe(1,1);e.index=n.index,e.setAttribute("position",n.attributes.position);let s=new Float32Array(i*4);for(let a=0;a<s.length;a++)s[a]=Math.random();e.setAttribute("seed",new $i(s,4));let r=new $e({transparent:!0,depthWrite:!1,side:re,forceSinglePass:!0,uniforms:{seconds:{value:0},speed:{value:0},tint:{value:new Ut},opacity:{value:0}},vertexShader:`
   attribute vec4 seed;
   uniform float seconds,speed;
   varying vec2 uvp;varying float fade;
   void main(){
     uvp=position.xy*2.;
     ${t?`
     float z=1.+mod(31.*seed.z-seconds*4.,31.);
     float x=(seed.x-.5)*46.;
     float y=mod(seed.y*18.-seconds*(10.+6.*seed.w),18.)-9.;
     vec4 v=vec4(x+.075*y,y,-z,1.);
     v.xy+=vec2(position.x*(.009+z*.0009)+position.y*(.039+x*.015*speed),position.y*(.24+seed.w*.36));
     fade=(.32+.68*seed.w)*smoothstep(1.,4.,z);
     `:`
     float t=fract(seed.x+seconds*(1.09+.57*seed.z));
     vec3 local=vec3((seed.y<.5?-1.:1.)*(.9+t*(seed.z-.18)*1.4),.13+t*(.18+seed.w*.89),1.53+t*(2.+speed*7.4));
     local.x+=.65*t*sin(t*6.+seed.w*19.);local.y+=.63*t*t; vec4 v=modelViewMatrix*vec4(local,1.);
     v.xy+=position.xy*(.24+t*1.38)*(.55+seed.z);
     fade=smoothstep(0.,.15,t)*(1.-t);
     `}
     gl_Position=projectionMatrix*v;
   }`,fragmentShader:`
    uniform vec3 tint;uniform float opacity;
    varying vec2 uvp; varying float fade;
    void main(){
     float k=max(0.,1.-dot(uvp,uvp));
     gl_FragColor=vec4(tint,k*k*fade*opacity);
     #include <colorspace_fragment>
    }`}),o=new ze(e,r);return o.frustumCulled=!1,o.renderOrder=t?80:60,o}function dd(i,t){let e=ud(4100,!0),n=Array.from({length:4},()=>ud(108,!1));i.add(e,...n);let s=new Float32Array(144),r=new le,o=new We(s,3);r.setAttribute("position",o);let a=new no(r,new rr({color:16765817,transparent:!0,depthWrite:!1,blending:Di}));return a.frustumCulled=!1,i.add(a),(l,c,h,f,p,d,g)=>{let v=h.weather==="Rain",m=h.weather==="Dust",u=g.gear.shock;if(a.visible=!f&&h.motion&&u>.025&&h.camera!=="Cockpit",a.visible){let x=g.gear.zone,b=c[l.indexOf(g)].root;a.position.copy(b.position),a.quaternion.copy(b.quaternion),a.material.opacity=Math.min(1,u*2.8);for(let w=0;w<24;w++){let E=w*2.4,S=(p*4+w*.618)%1;for(let T=0;T<2;T++){let R=S+.07*T,C=x<2?.76*Math.sin(E):x===3?1.09:-1.09;o.setXYZ(2*w+T,C+R*.85*Math.cos(E),Math.max(.1,.34+R*(1.2+Math.sin(E))-1.6*R*R),(x===0?-2.1:x===1?2.1:0)+R*(2.72+.88*Math.sin(E)))}}o.needsUpdate=!0}let _={Economy:.32,Balanced:.68,High:1,Auto:.78}[h.quality],M=(x,b,w,E,S)=>{x.geometry.instanceCount=Math.round(b*_);let T=x.material.uniforms;T.seconds.value=p,T.speed.value=w,T.tint.value.set(E),T.opacity.value=S},y=h.front?.rain??Number(v);e.visible=y>.015,e.visible&&M(e,4100*y,g.v/65,14808319,(d?.49:.68)*Math.sqrt(y)),n.forEach((x,b)=>{let w=l[b],E=w&&!v&&!m&&(w.gear.sliding||w.slip>.41||w.tyres.rotor>460&&w.brake),S=w?.gear.shock||0;x.visible=!!w&&!f&&c[b].root.visible&&w.v>4&&(S>.18||E||v||m||Math.abs(w.x)>5.21||t===2&&w.brake),x.visible&&(x.position.copy(c[b].root.position),x.quaternion.copy(c[b].root.quaternion),M(x,108,w.v/65,S>.18?16757850:E?13159377:v?14478079:t===2||m?14129504:13218188,(E?Math.min(.49,.09+w.slip*.29+Math.abs(w.gear.yaw)):Math.min(.27,w.v*.005))*(d?.69:1)))})}}function pd(i){let t={clock:{value:0},wetness:{value:0},a:{value:1},blade:{value:0},pivot:{value:0},radius:{value:1}},e=new $e({uniforms:t,transparent:!0,depthWrite:!1,vertexShader:`varying vec2 st;
 void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 st;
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
 }`}),n=Ht(i,new pe(2,2),e,0,0,-1.02);return n.renderOrder=95,(s,r,o,a,l)=>{let c=r.front?.rain??+(r.weather==="Rain");n.visible=s.car!==3&&c>.015,n.scale.set(a*1.02,1.02,1),t.a.value=a,t.wetness.value=c,t.clock.value=o,t.blade.value=l.visible?1:0,t.pivot.value=l.position.x,t.radius.value=l.scale.x*1.086}}function md(i){let t=document.createElement("canvas");t.width=1440,t.height=450;let e=t.getContext("2d");e.scale(1.5,1.5);let n=new Xe(t);n.colorSpace=Ee,n.minFilter=dn,n.generateMipmaps=!1;let s=Ht(i,new pe(.78,.244),new jt({map:n,fog:!1}),0,-.517,-.853),r=["#ff6847","#62ccff","#f6c643","#f8af7c","#ffb849","#4fffff","#ff7840","#b0fa7a","#5af8e1","#ff86ad","#ffdb47","#cbb8ff"];function o(c,h,f,p,d="#f5f9ff"){e.font="bold "+p+"px Arial",e.fillStyle=d,e.fillText(f,c,h)}function a(c,h,f,p,d){e.save(),e.translate(c,150);let g=u=>(.76+1.48*u)*Math.PI;function v(u,_,M,y=0,x=1){e.strokeStyle=M,e.lineWidth=_,e.beginPath(),e.arc(0,0,u,g(y),g(x)),e.stroke()}v(127,4,"#5a6974"),v(118,9,"#273746"),v(118,9,d,0,Math.min(1,h)),v(125,7,"#ff4930",.84,1);let m=f===10?50:40;for(let u=0;u<=m;u++){let _=g(u/m),M=Math.cos(_),y=Math.sin(_);e.lineWidth=u%5?2:5,e.strokeStyle=u>m*.84?"#ff6657":"#dcf5ff",e.beginPath(),e.moveTo(110*M,110*y),e.lineTo((u%5?103:95)*M,(u%5?103:95)*y),e.stroke(),u%5||o(77*M,77*y+8,Math.round(f*u/m*10)/10,21)}o(0,95,p,21,"#93adbe"),e.rotate(g(Math.min(1,h))),e.fillStyle="#ff4b27",e.beginPath(),e.moveTo(-19,-6),e.lineTo(111,0),e.lineTo(-19,6),e.fill(),e.fillStyle="#9aaab3",e.beginPath(),e.arc(0,0,12,0,7),e.fill(),e.restore()}let l;return(c,h,f,p,d)=>{s.scale.setScalar(h);let g=Math.round(c.v*3.6),v=r[c.car],m=[g,Math.floor(c.tyres.temperature),Math.floor(c.tyres.rotor),Math.round(c.gear.damage*100),Math.round(c.tyres.plane*10),Math.round(c.throttle*10),c.pit?.tyre,c.car,p,Math.round(f/50),c.brake,c.gear.sliding,c.boost>0].join("-");if(m===l)return;l=m;let u=e.createLinearGradient(0,0,0,300);u.addColorStop(0,"#233344"),u.addColorStop(.55,"#08121e"),u.addColorStop(1,"#03060b"),e.fillStyle=u,e.fillRect(0,0,960,300),e.textAlign="center";let _=[2,5,8,11].includes(c.car),M=[1,4,7,10].includes(c.car);if(_){for(let[x,b,w,E]of[[153,f,d,"ENGINE RPM"],[807,Math.floor(c.tyres.temperature)+"\xB0",c.tyres.temperature/125,"TYRE TEMP"]]){o(x,79,E,30,v),o(x,166,b,64);for(let S=0;S<16;S++)e.fillStyle=S<w*16?S>13?"#ff6040":v:"#223f52",e.fillRect(x-111+S*14,200,10,32)}o(801,271,"BRAKES "+Math.round(c.tyres.rotor)+"\xB0",23),o(153,271,"BODY "+Math.round(100-100*c.gear.damage)+"%",23)}else a(158,f/1e4,10,"RPM \xD7 1000",v),M?(o(802,65,"TYRES",27,v),o(802,132,Math.floor(c.tyres.temperature)+"\xB0C",53),o(802,191,"BRAKES",27,v),o(802,252,Math.floor(c.tyres.rotor)+"\xB0C",53)):a(802,g/240,240,"KM/H",v);for(let x of[307,647]){let b=x===307?Number(c.brake):c.throttle;e.fillStyle="#192f46",e.fillRect(x,98,10,106),e.fillStyle=x===307?"#f85342":v,e.fillRect(x,204-106*b,10,106*b)}let y=c.tyres.plane>.15?"AQUAPLANING":c.tyres.rotor>500?"BRAKE TEMP":c.gear.damage>.58?"BODY DAMAGE":"";o(480,48,y||qe[c.car].name.toUpperCase(),30,y?"#ff9b54":v),c.pit&&o(568,274,c.pit.tyre.toUpperCase(),19,v);for(let x=0;x<24;x++)e.fillStyle=x>d*24?"#2e4053":x>19?"#ff4932":x>15?"#ffc400":v,e.fillRect(312+x*14,63,11,12);o(438,191,g,127),o(591,183,p,86,v),o(435,229,"KM/H",26),o(589,224,"GEAR",23),o(c.pit?427:480,275,c.gear.sliding?"DRIFT":c.brake?"BRAKE":c.boost?"BOOST":f+" RPM",26,c.brake?"#ff7c44":v),n.needsUpdate=!0}}function gd(i){let t=new He(27,4,.16,360),e=new Mn(352,88),n=new Yt;i.add(n),n.position.set(.16,.77,-.977);let s=new jt({color:658451,fog:!1});q(n,s,0,.15,-.021,.06,.21,.065),q(n,s,0,0,0,.68,.195,.051,.022);let r=new pe(.626,.156),o=r.attributes.uv;for(let l=0;l<o.count;l++)o.setX(l,1-o.getX(l));let a=new jt({map:e.texture,fog:!1});return Ht(n,r,a,0,0,.029),{render(l,c,h,f,p){if(n.visible=p,!p)return;t.position.copy(f(h.d-1.6,h.x,1.48)),t.lookAt(f(h.d-15,h.x*.94,1.03));let d=l.getRenderTarget();i.visible=!1,l.setRenderTarget(e),l.render(c,t),l.setRenderTarget(d),i.visible=!0},dispose(){e.dispose()}}}function xd(i){let t=new Yt,e=new Yt,n=new Yt;i.add(t),t.add(e,n);let s=x=>new jt({color:x,fog:!1}),r=new Ve({color:1581872,roughness:.67,fog:!1}),o=s(3423824),a=new Ve({color:9740461,metalness:.73,roughness:.28,fog:!1}),l=s(16767298),c=s(263954),h=s(16777215),f=[-1,1].map(x=>{let b=new Yt;return t.add(b),q(b,r,0,0,0,.133,2.6,.12,.035),q(b,o,-x*.069,0,0,.012,2.6,.04),b.rotation.z=x*.25,b}),p=q(t,r,0,.97,-1,8,.16,.08,.035);q(n,r,0,-.88,-1.03,9,.56,.26,.097),q(n,o,0,-.647,-.924,9,.029,.03),q(n,h,0,-.712,-.9,9,.018,.04),q(n,c,0,-.614,-.992,.93,.32,.19,.09),q(n,o,0,-.609,-.924,.806,.266,.097,.044);for(let x of[-1,1]){q(n,c,.83*x,-.74,-.898,.49,.135,.06,.029);for(let b=0;b<4;b++)q(n,o,.83*x,-.697-.026*b,-.864,.446,.012,.011);q(n,a,.856*x,-.735,-.858,.046,.055,.012)}for(let x of[-1,1]){for(let b=0;b<31;b++)q(n,a,x*(.49+b*.026),-.677,-.888,.016,.003,.004);q(n,a,x*.321,-.77,-.825,.103,.237,.032,.015).rotation.z=x*.29,q(n,c,x*.321,-.748,-.8,.046,.008,.003),x>0&&q(n,c,x*.321,-.748,-.8,.008,.046,.003)}q(n,c,0,-.539,-.921,.871,.322,.105,.046),q(n,a,0,-.541,-.872,.809,.273,.015,.007);let d=new Ve({color:1645603,roughness:.74});for(let x of[-1,1]){for(let b=0;b<22;b++)q(n,l,x*(.49+.031*b),-.675,-.915,.018,.0024,.003);for(let b=0;b<5;b++){let w=x*(.56+b*.051);q(n,d,w,-.838,-.841,.043,.044,.018,.005),q(n,b===0?l:a,w,-.835,-.83,.019,.004,.003)}q(n,a,x*.337,-.683,-.784,.063,.167,.027,.012).rotation.z=-x*.21,q(n,h,x*.337,-.676,-.768,.031,.006,.006),x>0&&q(n,h,.337,-.676,-.768,.006,.031,.006)}let g=[];for(let x of[-1,1]){let b=new Yt;t.add(b),g.push(b),b.position.set(x*.652,-.715,-.829),Ht(b,new bn(.076,.076,.018,32),c).rotation.x=Math.PI/2,Ht(b,new Pe(.078,.007,6,32),a,0,0,.011);for(let w=0;w<11;w++){let E=6.283*w/11;q(b,o,.041*Math.cos(E),.041*Math.sin(E),.012,.068,.008,.01).rotation.z=E+.43}Ht(b,new Pe(.016,.005,5,20),l,0,0,.02),be(b)}be(n);let v=(x,b,w,E)=>Ht(e,new Pe(b,w,12,72),x,0,0,E);v(c,.344,.051,0),v(o,.343,.041,.012),v(r,.342,.039,.018),v(a,.307,.004,.026),q(e,l,0,.341,.017,.026,.088,.092,.009);for(let x of[-1,1]){q(e,o,x*.18,.019,0,.306,.109,.044,.018).rotation.z=x*.11,q(e,a,x*.186,.057,.024,.29,.013,.01).rotation.z=x*.11;for(let b=0;b<3;b++)q(e,b?c:h,x*(.151+b*.044),.011,.028,.031,.034,.012,.005)}q(e,c,0,0,.029,.27,.19,.053,.042),q(e,r,0,0,.063,.237,.155,.032,.036);for(let x of[-1,1])q(e,l,x*.023,0,.081,.022,.078,.007).rotation.z=-.38;for(let x=0;x<80;x++){let b=Math.PI*x/40;q(e,l,.312*Math.cos(b),.312*Math.sin(b),.047,.011,.002,.003).rotation.z=b+1.57}be(e);let m=pd(t),u=md(t),_=gd(t),M=new Yt;return t.add(M),q(M,c,.294,0,0,.59,.018,.016),q(M,c,.767,.024,0,.63,.027,.017,.004).rotation.z=.116,q(M,o,.764,.029,.011,.56,.006,.008).rotation.z=.116,be(M),Object.assign((x,b,w,E)=>{if(t.visible=b,!b)return;let S=Math.tan(i.fov*Math.PI/360),T=i.aspect;t.scale.set(S,S,1);let R=Math.min(1,T*1.67),C=[1,4,7,10].includes(x.car),N=[0,3,6,9].includes(x.car);g.forEach(z=>z.visible=N||C),d.color.set(C?2831928:N?4797480:790811),e.scale.setScalar(R*(C?1.045:1)),e.position.set(0,-.559-.381*R,-.738),e.scale.y*=[2,5,8,11].includes(x.car)?.85:1,e.rotation.x=-.17,M.visible=w.weather==="Rain"&&w.motion&&x.car!==3,M.position.set(-Math.min(.39,T*.52),-.614,-1.01),M.rotation.z=.061+.88*(1-Math.cos(E*5.3)),M.scale.setScalar(Math.min(1,T*1.37)),m(x,w,E,T,M),l.color.set([15189146,7585791,16173927,16755312,16742473,5832687,13471350,13690286,9893628,16746157,16766276,13217791][x.car]),r.color.set(x.car===3?[7487527,2497819,9131833][x.kit?.[6]||0]:[3352609,1648963,1710882,7487527,3288363,1316897,4466475,2108456,1385523,4794170,3026999,2367036][x.car]),e.rotation.z=-x.turn*1.17+x.gear.yaw*1.52,h.color.set(ri[x.color]),p.visible=x.car!==3,f.forEach((z,F)=>{z.visible=T>1&&x.car!==3,z.position.set((F?1:-1)*(T-.019),0,-1)});let{rpm:D,gear:L,rev:U}=Al(x);u(x,Math.min(1,T*1.98),D,L,U)},{mirror:_})}function vd(i,t,e,n,s,r,o){let a=i.aspect,l=t.car===4,c=e.camera==="Cinematic",h=t.v/65;if(["Bonnet","Cockpit"].includes(e.camera)){let v=e.camera==="Cockpit",m=[1.15,1.34,1.06,1.12,1.69,1.03,1.18,1.43,1.04,1.17,1.54,1.03][t.car],u=t.x-(v?.27:0);i.fov=Qe(64/a,62,83)+h*4,i.position.copy(n(t.d+(v?.22:t.car===1?.91:1.11),u,m+(v?.04:.08))),i.lookAt(n(t.d+10,u*.89+t.dx*.065+t.gear.yaw*5.2,m-.93)),r.valid=!1;return}let f=Qe((1.2-a)*2.6,0,2.2)+(l?.65:0);if(i.fov=Qe(Math.max(c?41:45,63/a)+h*(c?9:6.5),41,84),!c){i.position.copy(n(t.d-7.15-f,t.x*.94,2.38+f*.38)),i.lookAt(n(t.d+8,t.x*.8,.34)),r.valid=!1;return}let p=r.valid?1-Math.exp(-o*6.5):1,d=e.motion?Math.sin(t.d*.009+.54):.66,g=Qe(t.x*.85+d*Math.min(2.48,a*1.64)-t.dx*.084,-5.45,5.45);r.x+=(g-r.x)*p,r.roll+=((e.motion?Qe(s(t.d+3)*h*2.3-t.turn*.029,-.072,.072):0)-r.roll)*p,r.valid=!0,i.position.copy(n(t.d-6.68-f,r.x,(l?2.08:1.49)+f*.49+Math.abs(d)*.52)),i.lookAt(n(t.d+1.7,t.x+(t.x-r.x)*.27,.77+(l?.28:0))),i.rotateZ(r.roll)}function yd(i){let t=new Ri,e=new ms(-1,1,1,-1,0,1),n={frame:{value:null},force:{value:0}},s=Ht(t,new pe(2,2),new $e({depthTest:!1,depthWrite:!1,uniforms:n,vertexShader:"varying vec2 p;void main(){p=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
    varying vec2 p;uniform sampler2D frame;uniform float force;
    void main(){
     vec2 v=p-vec2(.5,.53);
     vec2 stepUV=v*force*smoothstep(.27,.63,length(v));
     vec3 c=texture2D(frame,p).rgb*2.;
     for(int i=1;i<=4;i++) c+=texture2D(frame,p-stepUV*float(i)).rgb;
     gl_FragColor=vec4(c/6.,1.);
    }`})),r=new Pt;return{draw(o,a,l,c,h,f){if(!f.motion||f.quality==="Economy"||h.v<=31)return;let p=i.getPixelRatio(),d=Math.floor(l*p),g=Math.floor(c*p),v=n.frame.value;(!v||v.image.width!==d||v.image.height!==g)&&(v?.dispose(),v=n.frame.value=new io(d,g),v.minFilter=v.magFilter=dn),n.force.value=(h.v-31)*52e-5,i.copyFramebufferToTexture(v,r.set(Math.floor(o*p),Math.floor(a*p))),i.render(t,e)},dispose(){n.frame.value?.dispose(),s.geometry.dispose(),s.material.dispose()}}}function _d(i,t,e,n){let s=document.createElement("canvas");s.width=256,s.height=4096;let r=s.getContext("2d");r.fillStyle="white",r.fillRect(0,0,s.width,s.height);let o=2301+i,a=()=>(o=Math.imul(1664525,o)+1013904223>>>0)/4294967296;r.fillStyle="#161616";for(let[c,h,f,p]of t){let d=e(c),g=e(c,1).sub(d),v=e(c+1).sub(d).normalize(),m=n.clone().multiplyScalar(-f/n.y),u=h+m.dot(g),_=c+m.dot(v);if(!(Math.abs(u)>7+p))for(let M=0;M<32;M++){let y=a()*6.283,x=p*Math.sqrt(a()),b=u+Math.cos(y)*x,w=_+Math.sin(y)*x;if(!(Math.abs(b)>8))for(let E=0;E<65;E++){let S=b+(a()+a()-1)*1.65,R=1-(w+(a()+a()-1)*1.75+Vt)%Vt/Vt;r.globalAlpha=.18+a()*.42,r.beginPath(),r.ellipse((S/14+.5)*s.width,R*s.height,1+a()*3,.18+a()*.5,0,0,2*Math.PI),r.fill()}}}let l=new Xe(s);return l.wrapT=Zi,l}function Md(i,t,e,n,s,r){e.forEach((o,a)=>{let l=i[a];if(!l||!t[a].root.visible||r){o.set(100,0,0,0);return}let c=s(l.d),h=s(l.d,1).sub(c),f=s(l.d+1).sub(c).normalize(),p=[1.14,1.28,1.01,1.05,1.56,.94,1.17,1.42,.98,1.16,1.5,1.01][l.car]+(l.suspension?.heave??0);o.set(l.x,l.d,-n.dot(h)*p/n.y,-n.dot(f)*p/n.y)})}function bd(i,t,e){i.uniforms.footprints={value:t.userData.shadows},i.uniforms.canopy={value:t.userData.canopy},i.uniforms.breeze=t.userData.clock,i.fragmentShader=`
    uniform vec4 footprints[4];
    uniform sampler2D canopy;
    uniform float breeze;
    float softBody(vec2 p,vec2 size,float feather){
      vec2 q=abs(p)-size+.29;
      return 1.-smoothstep(.25-feather,.32+feather,length(max(q,vec2(0.))));
    }
    `+i.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      float polish=clamp(rubber+.27+striping*1.5,0.,1.);
      roughnessFactor=clamp(roughnessFactor+.09-.19*polish+(grain.r-.075)*.9,.12,.95);
    `).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      vec2 slope=vec2(dFdx(grain.r),dFdy(grain.r));
      normal=normalize(normal+vec3(slope,0.)*(.62-.35*polish));
    `).replace("#include <opaque_fragment>",`
      float shade=1.-.29*smoothstep(5.15,7.,abs(x));
      float wash=1.-wet*.46-veil*.18;
      for(int i=0;i<4;i++){
        vec4 car=footprints[i];
        vec2 p=vec2(x-car.x,mod(d-car.y+12.,${Vt.toFixed(1)})-12.);
        float base=softBody(p-car.zw*.31,vec2(1.02,2.23),.13);
        float cabin=softBody(p-car.zw*.84,vec2(.91,1.36),.24);
        float contact=softBody(p,vec2(1.09,2.28),.25);
        float contactPatch=softBody(abs(p)-vec2(.95,1.38),vec2(.23,.39),.14);
        float soft=softBody(p-car.zw*.65,vec2(1.04,1.97),.64);
        shade=min(shade,1.-max(max(.8*contact,.92*contactPatch),wash*max(.36*soft,${e===3?".34":".70"}*max(base,cabin))));
      }
      float leaf=texture2D(canopy,vec2((x+.056*sin(breeze*1.2+d))/14.+.5,(d+.09*cos(breeze+x)) / ${Vt.toFixed(1)})).r;
      vec3 foliage=mix(vec3(.27,.33,.42),vec3(1.),leaf);
      outgoingLight*=mix(vec3(1.),foliage,wash*${e===3?".23":".92"})*shade;
      #include <opaque_fragment>`)}function Kc(i,t,e=!1){let n=new Ve({color:i,side:re,metalness:e?.73:.04,roughness:e?.33:.69});return n.onBeforeCompile=s=>{s.uniforms.grit={value:t},s.vertexShader=`varying vec3 worldPos;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
worldPos=(modelMatrix*vec4(position,1.)).xyz;`),s.fragmentShader=`uniform sampler2D grit;varying vec3 worldPos;
`+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 p=worldPos.xz+worldPos.y*vec2(.68,1.);
      float dust=texture2D(grit,p*.38).g;
      float wear=texture2D(grit,p*.089).g;
      diffuseColor.rgb*=clamp(.52+2.9*dust+1.6*wear,.55,1.19);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.096,.085,.068),smoothstep(.13,.26,dust)*.67);
    `)},n}function Ss(i,t,e,n,s){var l;be(e);let r=e.children.map(({geometry:c,material:h})=>{let f=new ln(c,h,n);return f.name=t,f.instanceMatrix.setUsage(Eo),f.frustumCulled=!1,i.add(f),f}),o=new Le,a=c=>{for(let h=0;h<n;h++){s(o,c,h),o.updateMatrix();for(let f of r)f.setMatrixAt(h,o.matrix)}for(let h of r)h.instanceMatrix.needsUpdate=!0};((l=i.userData).machines??(l.machines=[])).push(a),a(0)}function jc(i,t,e){let n=new Yt,s=e(12239558),r=e(13056793),o=e(1584965);Zt(n,e(2568512),pt(0,0,0),pt(0,-1.78,0),.083),q(n,s,0,-.07,0,1.38,.27,.26),q(n,r,0,-3.48,0,3.08,.76,2.36,.16),q(n,o,0,-2.52,0,3.04,1.31,2.28,.12),q(n,s,0,-1.81,0,3.22,.21,2.49,.086);for(let a of[-1,1])q(n,s,a*.713,-2.57,0,.084,1.38,2.32),q(n,r,a*1.45,-2.57,0,.088,1.38,2.31),q(n,s,0,-3.22,a*1.18,2.99,.06,.048);Ss(i,"Cable car",n,t.length,(a,l,c)=>{let{at:h,heading:f}=t[c],p=l*.111+Math.floor(c/2)*.91+c%2*Math.PI,d=.5+.465*Math.cos(p);a.position.copy(h(d)),a.rotation.set(.022*Math.sin(p*3),f,.013*Math.sin(p*2),"YXZ")})}function Sd(i,t,e,n,s){let r=new Yt;for(let o=0;o<3;o++){let a=o*Math.PI*2/3,l=(h,f)=>[h*Math.cos(a)-f*Math.sin(a),h*Math.sin(a)+f*Math.cos(a),f*.45],c=[[0,.62],[5,1.31],[17,.73],[24,.38],[27,.08]].map(([h,f])=>[l(h,-f),l(h,f)]);Wt(r,e,c.slice(0,-1)),Wt(r,n,c.slice(-2))}Ht(r,new $n(1.41,12,8),s),Ss(i,"Rotor",r,t.length,(o,a,l)=>{o.position.copy(t[l]),o.rotation.z=l*2.431-a*(1.04+.055*Math.sin(l*4))})}function wd(i,t,e,n,s,r,o,a){let l=new Yt,c=new Yt,h=d=>d*Math.PI/16,f=(d,g)=>pt(28*Math.cos(h(d)),28*Math.sin(h(d)),g);for(let d of[-1,1])for(let g=0;g<32;g++)Zt(l,d>0?s:n,f(g,2*d),f(g+1,2*d),.25),Zt(l,r,pt(),f(g,d*2),.067),Zt(l,e,f(g,d*2),f(g+1,-d*2),.105);Ht(l,new $n(2.8,16,8),a),q(c,o,0,-.65,0,2.64,2.89,3.6,.34),q(c,n,0,-.36,0,2.68,1.18,3.67,.113),q(c,s,0,-1.71,0,2.64,.17,3.63);for(let d of[-.62,.62])q(c,o,d,-.36,0,.091,1.32,3.69);let p=d=>d*Math.PI/73;Ss(i,"Wheel rim",l,t.length,(d,g,v)=>{d.position.copy(t[v]),d.rotation.z=p(g)}),Ss(i,"Observation pod",c,t.length*32,(d,g,v)=>{let m=h(v%32)+p(g);d.position.set(28*Math.cos(m),28*Math.sin(m),0).add(t[Math.floor(v/32)])})}function Td(i,t,e,n,s,r,o,a){let l=n(16249564),c=n(1663643),h=n(3159881);if(t==="chalk"){for(let d of[72,824,1508]){let g=d===72?8:5;for(let v=0;v<=g;v++){let m=d+v*21;for(let u of[-1,1]){s(m,u*9.3,-1,1.65,18,2.2,l);for(let _ of[1.2,4.85,5.36])s(m,u*9.3,_,1.93,.24,2.6,c)}for(let u=0;u<18;u++){let _=(M,y)=>e(m,9.26*Math.cos(M*Math.PI/18),5.37+y*Math.sin(M*Math.PI/18));r(l,_(u,7.46),_(u+1,7.46),.81),r(c,_(u,6.68),_(u+1,6.68),.123)}if(v<g)for(let u of[-1,1])r(l,e(m,u*9.3,7.31),e(m+21,u*9.3,7.31),.52),r(c,e(m,u*9.3,7.89),e(m+21,u*9.3,7.89),.084)}}let f=new Yt;q(f,l,0,.32,0,3.25,1.6,11,.71),q(f,c,0,.76,0,3.34,.25,10.4,.1),Zt(f,h,pt(),pt(0,16,0),.081);for(let d of[-1,1]){let g=[];for(let v=0;v<=10;v++){let m=v/10;g.push([[0,2+13*m,d*.36],[.86*Math.sin(Math.PI*m),2+12.94*m,d*(.36+5.32*(1-m))]])}Wt(f,d===1?l:c,g)}let p=[113,162,219,251,842,903,1516,1577].map((d,g)=>{let v=e(d,23+10*(g%3));return v.y=-4.67,v});Ss(i,"Regatta",f,p.length,(d,g,v)=>{d.position.copy(p[v]),d.position.y+=Math.sin(v+1.5*g)*.18,d.rotation.set(.02*Math.sin(g+v),v*1.59+g*.013,.068*Math.sin(1.6*g+v))})}if(t==="ember"){let f=n(9191970),p=n(12282168),d=a(16764024);for(let g of[91,678,1368]){for(let v=0;v<=12;v++){let m=g+v*9;s(m,0,7.04,19,.39,.54,f);for(let u of[-1,1])s(m,9*u,2,.66,11,.64,f),r(p,e(m,9*u,4.03),e(m,4.46*u,7.1),.23),r(p,e(m,9*u,7.25),e(m,0,10.72),.37),v<12&&(r(f,e(m,u*9,1.1),e(m+9,u*9,6.89),.214),r(f,e(m,u*9,6.89),e(m+9,u*9,1.1),.21),s(m+4.5,u*9,1.08,.4,.68,9.15,p)),v%2===0&&s(m,4.85*u,6.68,1.21,.153,.49,d)}for(let v of[-1,1])o(h,g,g+108,0,10.76,v*10,7.1)}}if(t==="redgum"){let f=new Yt,p=n(12668199),d=[];for(let g=0;g<24;g++){let v=[];for(let _=0;_<=10;_++){let M=1.11*_,y=x=>[M*Math.cos(x*Math.PI/12),M*M*.029,M*Math.sin(x*Math.PI/12)];v.push([y(g),y(g+1)])}Wt(f,l,v);let m=g*Math.PI/12,u=pt(11*Math.cos(m),3.54,11*Math.sin(m));Zt(f,h,pt(0,-1.17,0),u,.088),g%8===0&&Zt(f,h,u,pt(0,8.53,0),.093)}q(f,p,0,8.62,0,1.32,1.72,1.32);for(let[g,v]of[146,224,352,894,972,1378,1832,1921].entries()){let m=g%2?32:25,u=e(v,m,12.8);d.push(u),r(l,e(v,m,-10),u,2.26,1.14),s(v,m,9.82,5.3,1.73,5.3,p)}Ss(i,"Dish",f,d.length,(g,v,m)=>{g.position.copy(d[m]),g.rotation.set(.66+Math.sin(m+v*.14)*.21,m*1.61+.35*Math.sin(.2*v),0,"YXZ")})}if(t==="dock"){let f=n(13659172),p=a(16756274),d=a(1894141),g=[n(3303812),n(11093049),n(2256231),n(14916150),n(10399408)];for(let v of[68,875,1736])for(let m=0;m<4;m++){let u=v+46*m;for(let _ of[-1,1]){let M=(y,x)=>e(u,y*_,x);r(f,M(10,-10),M(11,22),.96),r(f,M(11,27),M(32,16),.26),r(f,M(11,27),M(1,16),.21),s(u,_*10.6,26.98,1.53,2.04,1.95,p),s(u,_*10.6,20.39,1.46,12.85,1.61,f);for(let y=0;y<6;y++)r(f,M(y*5,13.6+y%2*2.4),M((y+1)*5,16-y%2*2.4),.26);s(u,_*10.12,6.57,.19,11.76,.22,d)}for(let _ of[13.5,16.02])s(u,0,_,66,.73,1.98,f);s(u,0,13.03,20,.18,1.28,p);for(let _=0;_<3;_++){let M=u+_*14;for(let y=0;y<2+(_+m)%3;y++){s(M,13,1.41+y*2.73,3.25,2.62,13.73,g[(m+_*2+y)%5]);for(let x=0;x<8;x++)s(M-5.87+x*1.66,11.37,1.41+y*2.73,.074,2.54,.09,h)}s(M,13,-2.45,4,5.08,14.1,h)}}}}function Ed(i,t,e,n){let s=n(16117472),r=n(4739169),o=n(1384493),a=n(12209449),l=n(359560),c=m=>new jt({color:m,side:re}),h=c(16774868),f=c(6155775),p=c(16733337),d=(m,u,_,M,y=M)=>Zt(i,m,u,_,M,8,y);function g(m,u,_,M,y,x,b){let w=e(m+1).sub(e(m-1)).normalize(),E=q(i,b,...e(m,u,_).toArray(),M,y,x);return E.rotation.order="YXZ",E.rotation.y=Math.atan2(-w.x,-w.z),E.rotation.x=Math.asin(w.y),E}function v(m,u,_,M,y,x,b){let w=[];for(let E=u;E<=_;E+=2)w.push([e(E,M,y).toArray(),e(E,x,b).toArray()]);Wt(i,m,w)}if(Td(i,t,e,n,g,d,v,c),t==="span"){for(let m of[84,174,970,1060]){for(let u of[-1,1]){let _=(y,x)=>e(m,u*y,x),M=_(8.75,38);d(s,_(9,-9),M,1.33,.54),d(l,_(9.73,1),_(9.12,39),.54,.18),d(a,_(8.75,37.6),_(8.75,39.1),.6);for(let y of[-1,1])for(let x=0;x<9;x++){let b=e(m+y*(12+3.88*x),u*8.24,.64);d(s,_(8.75,23+1.72*x),b,.076),d(l,b,b.clone().add(pt(0,1,0)),.17)}}for(let u of[16,31])g(m,0,u,18,1.3,1.56,s),g(m,0,u,17,.69,1.63,l)}for(let m of[42,926])for(let u of[-1,1])v(l,m,m+180,8.1*u,.1,8.1*u,1),v(s,m,m+180,8*u,.94,8.2*u,.94);for(let[m,u]of[268,326,406,491,540,634,801,895,1142,1240,1390,1520].entries()){let _=e(u,32+m%3*9);_.y=-4.9;let M=(x,b,w)=>_.clone().add(pt(x,b,w)),y=12+m%4*2;d(o,_,M(0,y,0),.09),Wt(i,s,[[-5,-4,-1,4,7].map(x=>M(x,.03,0).toArray()),[-5,-4,-1,4,7].map(x=>M(x,1.25,Math.sin(x)*.17).toArray())]);for(let x of[-1,1]){let b=[];for(let w=0;w<=9;w++){let E=w/9;b.push([M(.16*x,1.9+E*(y-2.4),0).toArray(),M((.16+(1-E)*5.6)*x,2.6+E*(y-3.1),1.4*(1-E)).toArray()])}Wt(i,x===1?s:[l,a,n(16759364)][m%3],b)}}}if(t==="cedar"){for(let[u,_]of[[112,190],[608,716],[1268,1364]]){for(let M of[-1,1])v(r,u,_,8.9*M,7.65,2*M,7.65),v(s,u,_,8.9*M,8.23,8.9*M,7.65),v(o,u,_,8.54*M,.65,8.54*M,1.14),v(h,u,_,6.44*M,7.56,6.69*M,7.56);for(let M=u;M<=_;M+=6){g(M,0,7.24,18,.8,1.02,r),g(M,0,6.84,16,.14,1.2,a);for(let y of[-1,1])g(M,8.52*y,3.56,.87,7.64,1.04,s),g(M,8.52*y,1.26,1,2.56,1.13,r),d(r,e(M,8.52*y,4.33),e(M,5.22*y,7.29),.31),g(M,y*8.03,1.52,.13,.43,.94,h)}}let m=[];for(let u of[62,394,865,1452]){let _=e(u,-48,13),M=e(u,43,33);for(let y of[_,M]){let x=y.clone();x.y=-7,d(r,x,y,1.4,.43),q(i,r,...y.toArray(),4.5,.69,4.5)}for(let y of[-1,1]){let x=b=>_.clone().lerp(M,b).add(pt(0,-4*Math.sin(Math.PI*b),y*1.95));for(let b=0;b<12;b++)d(o,x(b/12),x((b+1)/12),.058);m.push({at:x,heading:Math.atan2(_.z-M.z,M.x-_.x)})}}jc(i,m,n)}if(t==="sunstone"){let m=n(1592947),u=n(16757539);for(let M of[32,844,1462])for(let y=0;y<6;y++){let x=M+16*y;for(let b of[-1,1]){let E=e(x,b*18).clone();E.y=-7,d(r,E,e(x,b*18,11),.52),d(r,e(x,b*18,7.6),e(x,b*10,10.6),.25),g(x,b*14.4,10.74,11,.4,16.1,s).rotateZ(-b*.063),g(x,b*8.93,11.03,.19,.69,16.12,y%2?a:o),g(x,b*14,.52,10,2.02,16,r),g(x,b*8.95,1.24,.28,.86,16,o),g(x,b*8.81,1.68,.27,.094,16,h);for(let S=-6;S<=6;S+=3)g(x+S,b*8.71,.99,.13,1.27,.099,s);for(let S=-6;S<=6;S+=4)g(x+S,b*8.77,1.93,.066,.296,2.59,y%2?s:u).rotateX(.15);for(let S of[-1,1])d(s,e(x+S*7.21,b*8.61,2.43),e(x+S*7.21,b*8.61,4.01),.061);for(let S of[3.4,3.96])d(r,e(x-7.95,b*8.61,S),e(x+7.95,b*8.61,S),.041);for(let S=0;S<5;S++)g(x+S*3-6,b*9.2,10.66,.44,.12,1.94,h);g(x,b*8.9,2.36,.25,1.22,15.95,y%2?m:u);for(let S=0;S<7;S++)g(x,b*(10+S*1.31),3.16+S*.66,1.37,.64,15.94,(y+S)%4?m:u),g(x,b*(9.38+S*1.31),3.37+S*.66,.14,.15,16,s)}}let _=[];for(let M of[169,281,415,537,695,1020,1145,1316,1440,1694,1827]){let y=e(M,42,46+8*Math.sin(M)),x=y.clone();x.y=-7,d(s,x,y,1.71,.92);let b=y.clone().add(pt(0,0,2.61));d(r,y,b,1.62,1.14),_.push(b)}Sd(i,_,s,a,r)}if(t==="prism"){for(let[u,_]of[[50,164],[508,618],[986,1100],[1678,1768]]){for(let M of[-1,1])v(o,u,_,M*9,1,M*9,7.6),v(r,u,_,M*9,7.6,M*5.3,10.8),v(M===1?p:f,u,_,M*8.57,1.14,M*8.57,1.32);for(let M=u;M<=_;M+=6){let y=(M-u)%24===0?p:f;for(let x of[-1,1]){let b=[[8.6,.02],[8.6,7.55],[5.1,10.62],[0,10.62]].map(([w,E])=>e(M,x*w,E));for(let w=1;w<b.length;w++){let E=b[w-1],S=b[w];d(o,E,S,.36),d(y,E.clone().add(pt(0,-.15,.32)),S.clone().add(pt(0,-.15,.32)),.157),d(y,E.clone().add(pt(0,-.15,-.32)),S.clone().add(pt(0,-.15,-.32)),.157)}}}}let m=[250,1218].map(u=>e(u,-51,28));for(let u of m)for(let _ of[-1,1])for(let M of[-1,1])d(r,u.clone().add(pt(12*M,-39,_*7)),u,1.62,.86);wd(i,m,r,f,p,s,o,h);for(let u=18;u<2040;u+=24)g(u,-8.6,3.3,.19,6.68,.19,r),g(u,-8.6,4.79,.29,3.81,.28,u%48===18?p:f)}}var g2={chalk:[[52,277],[805,950],[1492,1634]],ember:[[80,209],[668,797],[1357,1488]],redgum:[[482,610],[1293,1409]],dock:[[48,259],[856,1061],[1718,1921]],span:[[33,229],[918,1116]],cedar:[[104,196],[600,722],[1260,1370]],sunstone:[[19,128],[828,944],[1448,1556]],prism:[[45,171],[501,625],[976,1110],[1668,1778]]};function jn(i,t,e=0){return i&&t>i.length-89-e&&t<i.length-14+e||["alps","mesa","redgum"].includes(i?.scene)&&t>=150-e&&t<=346+e?!0:g2[i?.scene]?.some(([n,s])=>t>=n-e&&t<=s+e)}function Ad(i,t,e,n,s,r){let o=new Set;for(let h of r)h.traverse(f=>{f.material&&o.add(f.material)});let a={value:new ye},l={value:new ye},c={value:0};for(let h of i.children){if(!h.isMesh)continue;let f=h.material,p=f===t,d=f===e,g=f===n,v=o.has(f)?h.material=f.clone():f,m=v.onBeforeCompile,u=v.customProgramCacheKey();v.customProgramCacheKey=()=>u+"-panels-"+[p,d,g].join("-"),v.onBeforeCompile=function(_,M){m.call(this,_,M),_.uniforms.dents=l,_.uniforms.strikes=a,_.uniforms.roadFilm=c,_.vertexShader=`varying vec3 panelXYZ; varying float bruise; uniform vec4 dents, strikes;
`+_.vertexShader.replace("#include <begin_vertex>",`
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
     `),_.fragmentShader=`varying vec3 panelXYZ; varying float bruise; uniform float roadFilm;
`+_.fragmentShader.replace("#include <opaque_fragment>",`
       vec3 pc=panelXYZ;
       float along=abs(pc.z)>1.6?pc.x:pc.z;
       float grit=fract(sin(dot(floor(vec2(along,pc.y)*vec2(138.,280.)),vec2(47.7,32.43)))*15218.);
       ${g?`
        vec2 weave = vec2(along+pc.y,along-pc.y)*156.;
        outgoingLight*=.76+.27*smoothstep(-.4,.5,sin(weave.x)*sin(weave.y));
       `:""}
       ${p||d?`
        float droplets=wet*smoothstep(.90,.99,grit)*smoothstep(.38,.84,pc.y);
        outgoingLight+=droplets*(.06+.22*angle);
        float film=roadFilm*(1.-smoothstep(.12,.74,pc.y+.11*grit));
        outgoingLight=mix(outgoingLight,vec3(.19,.116,.065)*(.65+grit),film*.48);
       `:""}
       ${p?`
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
       `:""}
       ${d?`
        vec2 hit=vec2(along+.26,pc.y-.84);
        float splitLine=abs(sin(atan(hit.y,hit.x)*6.+sin(length(hit)*36.)*.22+grit*.13));
        float fracture=(1.-smoothstep(.015,.063,splitLine))*(1.-smoothstep(.09,.38,length(hit)));
        outgoingLight+=vec3(.74,.88,.95)*fracture*smoothstep(.07,.26,bruise);
       `:""}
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
     `)}}return(h,f)=>{a.value.fromArray(h.gear.strikes),l.value.fromArray(h.gear.panels),c.value=Math.min(1,Math.max(0,h.d)/(f==="Dust"?300:3100)),s.emissive.setRGB(.87,.075,.005).multiplyScalar(Math.max(0,h.tyres.rotor-185)/360)}}var Cd={9:{base:.149,track:.969,radius:.368,axles:[-1.4,1.39],flare:[1.105,1.128],body:[[-2.44,.803,.572,.524],[-2.21,.982,.674,.704],[-1.78,1.044,.748,.829],[-1.39,1.074,.774,.89],[-.83,.98,.82,.849],[-.05,.951,.835,.842],[.88,1.017,.87,.95],[1.38,1.088,.916,1.057],[1.92,1.044,.959,.965],[2.334,.949,.921,.836]],cabin:[[-.868,.793,.806,.842,.597],[-.521,.825,.809,1.06,.633],[-.158,.853,.822,1.298,.662],[.247,.864,.834,1.392,.683],[.774,.869,.86,1.35,.661],[1.282,.851,.888,1.167,.629],[1.817,.787,.93,.973,.49]],optics:{head:[.67,.494,-2.441,.79,.27],tail:[.67,.69,2.348,.8,.36],pipe:[.663,.279,2.438,.47,.33]}},10:{base:.275,track:.971,radius:.429,axles:[-1.35,1.29],flare:[1.119,1.125],body:[[-2.217,.883,.922,.866],[-1.996,1.039,1.004,.978],[-1.352,1.083,1.092,1.117],[-.918,1.015,1.104,1.093],[-.384,.988,1.102,1.081],[.518,1.004,1.13,1.107],[1.308,1.088,1.155,1.16],[1.931,1.064,1.164,1.1],[2.163,.944,1.168,1.08]],cabin:[[-1.011,.863,1.032,1.13,.737],[-.827,.873,1.05,1.386,.744],[-.557,.904,1.071,1.678,.79],[-.292,.911,1.086,1.749,.79],[.528,.917,1.103,1.774,.784],[1.238,.92,1.126,1.737,.791],[1.623,.91,1.118,1.644,.776],[2.07,.877,1.108,1.124,.76]],optics:{head:[.691,.726,-2.226,.64,.49],tail:[.75,.954,2.174,.63,.375],pipe:[.714,.381,2.26,.42,.39]}},11:{base:.098,track:1.016,radius:.36,axles:[-1.52,1.42],flare:[1.156,1.166],body:[[-2.53,.737,.287,.381],[-2.315,.999,.361,.57],[-1.935,1.093,.444,.763],[-1.537,1.116,.473,.873],[-1.048,1.064,.532,.793],[-.685,.983,.612,.63],[-.103,.866,.633,.59],[.594,.934,.707,.644],[1.221,1.095,.786,.931],[1.63,1.136,.801,.976],[2.104,1.083,.818,.855],[2.463,.998,.819,.772]],cabin:[[-1.39,.569,.476,.511,.31],[-1.11,.701,.519,.744,.402],[-.736,.747,.568,.989,.491],[-.273,.751,.594,1.144,.553],[.29,.718,.666,1.183,.532],[.748,.623,.699,1.074,.427],[1.476,.453,.76,.822,.268]],optics:{head:[.739,.331,-2.526,.73,.249],tail:[.724,.644,2.494,.89,.241],pipe:[.33,.345,2.537,.46,.29]}}};function Rd({index:i,kit:t,b:e,line:n,tube:s,trace:r,front:o,rear:a,black:l,chrome:c,led:h,red:f,lip:p,enamel:d,glass:g,mat:v},m){let u=i===9,_=i===10,M=(y,x,b=.083)=>r(m,a,x,[[0,y],[.385,y+.013],[.64,y+.047],[.88,y+.025]],.014,b);if(u){M(.714,f);for(let[y,x,b]of[[.115,l,.045],[.097,f,.071],[.064,p,.09]]){let w=m*.696;s(x,[w,.64,a-.09],[w,.64,a+b-.048],y,32)}for(let y=0;y<7;y++)e(c,m*(.084+y*.048),.349,o-.048,.012,.201,.014);for(let y of[.437,.515])r(m,o,h,[[.429,y],[.599,y+.035],[.817,y+.08]],.015,.07);for(let y=0;y<3;y++)e(p,m*1.012,.642,-.944+.083*y,.022,.147,.036,.006).rotation.x=.37;e(c,m*.98,.281,.069,.043,.027,1.802),m===1&&e(f,0,.989,1.853,.529,.017,.051,.006)}else if(_){let y=v(11250337,.47,.49);for(let x of[.548,.79]){let b=o+.14*x*x;for(let[w,E,S]of[[c,.112,.057],[l,.099,.068],[h,.084,.079]])s(w,[x*m,.714,b],[x*m,.714,b-S],E,20)}for(let x=0;x<4;x++)e(p,m*(.066+x*.092),.656,o-.027,.067,.27,.047,.017);for(let x of[o,a]){e(y,m*.377,.32,x+Math.sign(x)*.043,.727,.142,.117,.04);for(let b=0;b<3;b++)e(l,m*(.16+b*.17),.304,x+Math.sign(x)*.106,.092,.082,.02)}for(let x of[.585,.794]){e(l,m*x,.92,a+.009-x*x*.12,.21,.308,.106,.037);for(let b=0;b<3;b++)e(f,m*x,.829+b*.093,a+.077-x*x*.12,.17,.048,.023,.01)}for(let x of[-.866,1.789])e(p,m*1.005,.307,x,.21,.343,.04);if(t[6]!==2&&(e(p,m*.639,1.799,.442,.068,.077,1.66,.023),!t[6])){e(l,m*.341,1.825,-.343,.696,.16,.204,.033);for(let x=0;x<6;x++)e(h,m*(.067+x*.11),1.828,-.452,.088,.098,.025,.012)}e(p,m*.425,1.711,1.542,.87,.077,.36,.029)}else{for(let y of[.292,.348])r(m,o,h,[[.441,y-.045],[.631,y],[.846,y+.08]],.012,.076);for(let y=0;y<7;y++){let x=.45+y*.073;r(m,a,f,[[x,.535+y*.012],[x+.059,.708+y*.002]],.023,.084)}M(.718,f,.088),n(p,[[m*.92,.72,.4],[m*.909,.964,.996],[m*.863,.94,1.63],[m*.825,.829,2.056]],.062);for(let y=0;y<3;y++)e(p,m*(.81+y*.091),.197,a-.155,.021,.177,.445).rotation.x=-.146;if(t[6]===2)e(g,m*.271,.813,1.729,.536,.024,.564,.009);else for(let y=0;y<6;y++)e(t[6]?d:p,m*.267,.85-y*.004,1.351+y*.132,.473,.04,.104,.009).rotation.x=.24}}var Qc={...Cd,6:{base:.178,track:.97,radius:.371,axles:[-1.412,1.36],flare:[1.1,1.12],body:[[-2.39,.9,.719,.734],[-2.19,1,.8,.824],[-1.47,1.053,.861,.913],[-.94,1,.9,.855],[-.57,.971,.883,.848],[.3,.981,.907,.92],[1.3,1.09,.946,1.046],[1.88,1.047,.973,.98],[2.28,.987,.924,.92]],cabin:[[-.98,.81,.81,.92,.64],[-.69,.851,.84,1.106,.671],[-.31,.861,.847,1.326,.704],[.05,.87,.854,1.381,.722],[.59,.87,.89,1.351,.731],[1.12,.852,.911,1.212,.716],[1.84,.78,.913,.96,.62]],optics:{head:[.706,.541,-2.39,.77,.39],tail:[.664,.686,2.29,.83,.46],pipe:[.693,.301,2.38,.5,.42]}},7:{base:.24,track:.94,radius:.39,axles:[-1.36,1.323],flare:[1.076,1.087],body:[[-2.25,.872,.73,.762],[-2.11,.988,.843,.895],[-1.39,1.018,.937,.995],[-1.04,.981,.963,.986],[-.51,.955,.974,.99],[.687,.964,.978,1.01],[1.36,1.045,1.02,1.048],[1.91,1.032,1.031,1.033],[2.238,.94,1.064,1.01]],cabin:[[-1.133,.846,.9,.97,.71],[-.84,.869,.91,1.238,.739],[-.443,.882,.92,1.55,.742],[-.093,.893,.919,1.611,.761],[.98,.905,.93,1.636,.766],[1.67,.902,.94,1.584,.783],[1.89,.883,.96,1.461,.795],[2.128,.856,.999,1.019,.798]],optics:{head:[.68,.626,-2.25,.94,.25],tail:[.78,.837,2.205,.56,.59],pipe:[.687,.366,2.34,.46,.38]}},8:{base:.111,track:1,radius:.363,axles:[-1.481,1.448],flare:[1.132,1.14],body:[[-2.51,.83,.407,.468],[-2.25,.986,.49,.572],[-1.944,1.07,.485,.74],[-1.48,1.102,.541,.88],[-1.08,1.046,.563,.771],[-.62,.924,.614,.675],[.22,.942,.627,.671],[.793,1.016,.689,.806],[1.41,1.112,.737,.935],[1.89,1.105,.704,.859],[2.368,1.01,.71,.737]],cabin:[[-1.435,.495,.502,.562,.281],[-1.05,.624,.538,.797,.449],[-.56,.69,.562,1.064,.498],[-.126,.693,.57,1.153,.509],[.513,.627,.587,1.094,.435],[.97,.55,.628,.949,.351],[1.834,.271,.68,.756,.186]],optics:{head:[.71,.372,-2.48,.84,.238],tail:[.669,.61,2.36,1.04,.255],pipe:[.141,.433,2.48,.51,.39]}}};function Id({body:i,index:t,glass:e,enamel:n,trim:s,lip:r,black:o,chrome:a,kit:l,b:c,line:h,tube:f,lamps:p,facet:d,trace:g,front:v,rear:m,zAt:u,base:_,red:M,led:y,mat:x}){let b=Qc[t],w=t===7||t===10,E=t===8||t===11,S=t===6,T=t===9?[r,n,x(12559731)][l[6]||0]:S?[n,r,x(16772551)][l[6]||0]:E?r:n,R=De(b.cabin,6).map(([F,$,Y,it,dt])=>Ni([[0,it],[.64*dt,it-.008],[.92*dt,it-.036],[dt,it-.082],[($+dt)/2,Y+(it-Y)*.45],[$,Y]].map(([It,Dt])=>[It,Dt,F+It*It*(F<0?.16:-.09)]))),C=14,N=w?30:24;Wt(i,e,R.slice(0,C+1)),Wt(i,e,R.slice(N)),Wt(i,T,R.slice(C,N+1).map(F=>F.slice(2,-2)));let D=b.body.at(-1)[2],L=l[2]>=2||!l[2]&&t===8,U=L?D+.37:D+.036,z=m-.122;if(L||l[2]||S)for(let F=0;F<(l[2]===3?2:1);F++){let $=Array.from({length:29},(Y,it)=>{let dt=(it-14)*(L?.074:.064),It=U+.043*dt*dt+F*.115,Dt=z-.133*dt*dt;return[[dt,It,Dt-.156],[dt,It+.039,Dt-.059],[dt,It+.064,Dt+.118],[dt,It+.019,Dt+.128],[dt,It,Dt-.156]]});Wt(i,r,$,!0)}if(t===8&&l[6]!==2){let F=l[6]?n:r;for(let $ of[-1,1])Wt(i,F,De([[.24,1.091,1.111],[.61,1.015,1.173],[1.28,.776,1.163],[2.09,.699,1.108]]).map(([Y,it,dt])=>[[$*.046,it,Y],[$*.015,dt,Y]]))}if(t===7&&(c(r,0,1.558,1.777,1.67,.073,.399,.033),c(M,0,1.543,1.978,.71,.022,.018),l[6]===1))for(let F=0;F<7;F++)c(s,0,1.735,-.061+F*.243,1.39,.046,.083,.012);for(let F of[-1,1]){let $=p[+(F>0)],Y=R.map(H=>F<0?H.slice(0,3).reverse():H.slice(-3));Wt(i,e,Y.slice(C,N+1)),h(n,Y.map(H=>H[0]),E?.022:.039,36),h(a,Y.map(H=>H[2]),.011,34);for(let H of w?[C,21,N]:[C,N])h(s,Y[H],.031);L&&(h(r,[[F*.577,D-.074,z-.14],[F*.535,U-.11,z-.07],[F*.532,U+.02,z]],.042),c(r,F*1.029,U+.042,z-.131,.038,.219,.39,.012));let it=t===10?1.286:w?1.12:E?.839:.989;f(r,[F*.76,it-.157,-.55],[F*1.065,it,-.69],.028),c(r,F*1.068,it,-.689,.257,.121,.177,.056),c(e,F*1.068,it,-.6,.206,.079,.012,.006),c($,F*1.068,it,-.781,.15,.012,.01),c(r,F*.963,_+.052,0,.135,.123,1.949,.042),c(a,F*1.033,_+.054,0,.012,.019,1.934),E||c(a,F*.966,w?.887:.749,.472,.043,.047,.207,.017),t===7&&l[6]!==2&&(h(s,[[F*.673,1.569,-.29],[F*.673,1.694,-.05],[F*.673,1.707,1.223],[F*.673,1.545,1.612]],.034),l[6]===1&&c(r,F*.674,1.789,.653,.052,.136,1.59,.017));let dt=t===9?.523:t===10?.902:w?.753:E?.401:.695;d(F,v,o,[[0,_+.043,dt],[.38,_+.053,dt],[.777,_+.071,dt-.014],[.865,_+.156,dt-.062]],.026);for(let H=0;H<4;H++)g(F,v,s,[[0,_+.069+H*.039],[.311,_+.069+H*.039],[.628,_+.084+H*.036]],.01,.042);if(S){for(let H of[.515,.745])for(let[ut,at,Et]of[[.112,a,.054],[.093,o,.062],[.081,y,.07]]){let Mt=u(H,v);f(at,[F*H,.548,Mt-.036],[F*H,.548,Mt-Et],ut,28)}for(let H=0;H<5;H++)c(r,F*.415,.864+H*.003,-1.52+H*.082,.353,.021,.049,.008);if(F===1)for(let H=0;H<6;H++)c(r,0,1.324-H*.054,.849+H*.16,1.429,.028,.103,.013).rotation.x=.312}else if(t<9)for(let H of[dt-.044,dt-.113])g(F,v,y,[[.407,H-.051],[.599,H-.024],[.751,H-.011],[.814,H]],.014,.065);if(g(F,v,$,[[.707,dt-.157],[.812,dt-.137]],.014,.059),d(F,m,o,[[0,_+.009,D-.079],[.448,_+.024,D-.081],[.839,_+.053,D-.113],[.922,_+.19,D-.157]],.039),t>=9)Rd({index:t,kit:l,b:c,line:h,tube:f,trace:g,front:v,rear:m,black:o,chrome:a,led:y,red:M,lip:r,enamel:n,glass:e,mat:x},F);else if(S){for(let H of[.415,.577,.739])g(F,m,a,[[H,.55],[H+.058,.801]],.058,.061),g(F,m,M,[[H,.556],[H+.058,.795]],.046,.089);g(F,m,a,[[0,.449],[.52,.447],[.865,.43]],.018,.066)}else if(w)h(M,[[F*.803,1.43,1.899],[F*.844,1.148,2.089],[F*.854,.897,2.227],[F*.732,.813,2.259],[F*.325,.79,2.301]],.036),g(F,m,M,[[.39,.719],[.753,.741],[.836,.797]],.016,.084),c(o,F*.99,.265,1.802,.246,.305,.053),c(a,F*.839,.367,2.213,.175,.108,.135,.023);else{for(let H of[.536,.602])g(F,m,M,[[0,H-.064],[.317,H+.012],[.721,H-.012],[.926,H+.042]],.016,.076);for(let H of[1.083,1.212,1.341,1.47,1.599])c(r,F*.689,.874+.016*Math.sin(H*5),H,.258,.046,.079,.016);d(F,v,s,[[.107,.166,.288],[.263,.159,.349],[.361,.172,.302]],.053)}g(F,m,$,[[.671,D-.447],[.824,D-.421]],.014,.076);for(let H of[.331,.46,.549])c(r,H*F,_+.076,m-.035,.024,.178,.25,.01).rotation.x=-.24;let[It,Dt,Ft]=b.optics.pipe;for(let[H,ut,at]of[[a,.084,.005],[o,.071,.01]])f(H,[F*It,Dt,Ft-.225],[F*It,Dt,Ft+at],ut,24)}}var Hh={...Qc,1:{base:.176,track:.939,radius:.35,axles:[-1.276,1.244],flare:[1.07,1.074],body:[[-2.084,.914,.667,.673],[-1.981,.981,.727,.759],[-1.674,1.035,.824,.893],[-1.282,1.048,.889,.955],[-1.04,1.022,.934,.933],[-.86,.97,.948,.927],[-.476,.942,.923,.918],[.451,.951,.921,.939],[.896,1.006,.953,.965],[1.244,1.058,.985,.996],[1.645,1.039,1.013,.98],[1.973,.967,1.061,.951]],optics:{head:[.734,.663,-2.062,.91,.29],tail:[.807,.976,1.941,.46,.94],pipe:[.099,.304,2.09,.49,.46]}},2:{base:.112,track:.988,radius:.366,axles:[-1.414,1.395],flare:[1.116,1.127],body:[[-2.438,.652,.298,.357],[-2.297,.922,.397,.514],[-2.019,1.055,.518,.728],[-1.691,1.081,.561,.846],[-1.413,1.074,.573,.896],[-1.104,1.027,.58,.839],[-.633,.942,.618,.714],[.125,.931,.622,.658],[.57,.968,.664,.708],[1.052,1.058,.705,.852],[1.398,1.107,.734,.961],[1.82,1.103,.73,.919],[2.249,1.05,.755,.846],[2.423,.954,.786,.782]],optics:{head:[.71,.515,-2.265,.823,.271],tail:[.552,.67,2.453,1.35,.329],pipe:[.11,.483,2.556,.51,.46]}},3:{base:.143,track:.947,radius:.354,axles:[-1.359,1.324],flare:[1.075,1.09],body:[[-2.224,.821,.535,.535],[-2.117,.953,.592,.636],[-1.867,1.012,.676,.786],[-1.407,1.048,.738,.89],[-1.06,1.007,.782,.838],[-.868,.975,.802,.807],[-.571,.966,.801,.802],[.151,.946,.817,.831],[.688,.992,.855,.889],[.888,1.026,.868,.92],[1.323,1.066,.87,.961],[1.74,1.034,.849,.899],[2.021,.985,.851,.854],[2.172,.896,.875,.811]],optics:{head:[.772,.561,-2.207,.984,.281],tail:[.674,.688,2.189,.818,.331],pipe:[.708,.267,2.249,.611,.45]}}},Ro=[-1,1];function x2({body:i,glass:t,lip:e,trim:n,enamel:s,line:r,index:o,b:a,black:l,kit:c}){let h=o===1,p=De(h?[[-1.076,.834,.87,.925,.741],[-.813,.872,.865,1.073,.749],[-.333,.879,.875,1.406,.727],[-.114,.879,.876,1.487,.728],[.532,.875,.88,1.521,.729],[1.16,.88,.913,1.51,.736],[1.491,.885,.92,1.469,.756],[1.701,.873,.94,1.316,.785],[1.879,.837,.95,1.026,.779]]:[[-1.36,.37,.51,.586,.23],[-1.085,.572,.538,.755,.406],[-.677,.699,.547,.987,.484],[-.222,.748,.55,1.137,.501],[.193,.716,.565,1.154,.482],[.635,.64,.6,1.077,.446],[1.17,.479,.623,.884,.353],[1.854,.302,.656,.725,.213]],6).map(([u,_,M,y,x])=>{let b=u<-.23?.226:u>.678?-.113:0;return Ni([[0,y],[x*.45,y-.009],[x*.805,y-.028],[x,y-.061],[x+.039,y-.108],[_-.054,M+(y-M)*.466],[_,M]].map(([w,E])=>[w,E,u+b*w*w]))}),d=h?15:19,g=h?36:30;Wt(i,t,p.slice(0,d+1)),Wt(i,t,p.slice(g)),Wt(i,e,p.slice(d,g+1).map(u=>u.slice(3,-3)));for(let u of Ro){let _=p.map(M=>u===1?M.slice(-4):M.slice(0,4).reverse());if(Wt(i,t,_.slice(d,g+1)),r(e,_.slice(d,g+1).map(M=>M[0]),.021),r(n,[_[2][3],_[7][2],_[11][1],_[d][0]],h?.036:.019),Wt(i,s,_.slice(g).map(M=>M.map(([y,x,b])=>[y+u*.008,x+.008,b+.006]))),h)r(n,_[25],.042),r(s,_[34],.045),Wt(i,s,_.slice(34,g+1).map(M=>M.map(([y,x,b])=>[y+u*.007,x+.004,b])));else{let M=De([[.44,.453,1.044,.038],[.792,.512,.973,.121],[1.16,.526,.894,.154],[1.491,.621,.844,.117],[1.81,.743,.821,.031]]);Wt(i,s,M.map(([y,x,b,w])=>[[u*(x-w),.676,y],[u*(x-.42*w),b-.012,y],[u*x,b,y],[u*(x+w),b-.029,y],[u*(x+1.23*w),.689,y]]))}}let v=h?.11:.196,m=h?1.512:1.15;if(!h||c[6]!==1){let u=De([[-.291,.19,.042],[-.244,.218,.083],[-.186,.225,.096],[.142,.172,.043],[.291,.084,.002]],5).map(([_,M,y])=>Ni([[0,m+y,_+v],[M*.862,m+y-.01,_+v],[M,m+y*.39,_+v],[M,m-.037,_+v]]));Wt(i,h&&c[6]===2?s:e,u,!0),a(l,0,m+.024,v-.3,.348,.059,.022,.011)}}function v2({body:i,b:t,line:e,tube:n,mat:s,kit:r,black:o,trim:a,lip:l,enamel:c,chrome:h}){let f=s([11889975,3813421,14340540][r[6]||0],.61,.033),p=s([14789738,12297880,10774847][r[6]||0],.44,.12),d=s(5538192,.091,.18);Object.assign(d,{transparent:!0,opacity:.252,depthWrite:!1});let g=Array.from({length:21},(m,u)=>{let _=(u-10)/10;return[[_*.852,.792,-.872+.154*_*_],[_*.801,1.02-.027*_*_,-.626+.089*_*_],[_*.745,1.247-.048*_*_,-.375+.064*_*_]]});Wt(i,d,g),e(l,g.map(m=>m[2]),.023,24),e(a,g.map(m=>m[0]),.034,24),t(o,0,.662,-.663,1.556,.252,.359,.105),t(a,0,.583,.012,.185,.216,1.3,.071),t(o,0,.503,.671,1.608,.634,.212,.094);for(let m of Ro){e(a,g[m<0?0:20],.028);let u=m*.406;t(o,u,.436,.018,.651,.13,.904,.062),t(f,u,.574,.103,.574,.153,.622,.072),t(f,u,.807,.371,.568,.597,.186,.092).rotation.x=.178,t(f,u,1.119,.434,.334,.277,.191,.084).rotation.x=.121;for(let y of Ro){e(f,[[u+y*.252,.621,.192],[u+y*.244,.817,.223],[u+y*.223,1.013,.292],[u+y*.115,1.082,.359]],.055),e(p,[[u+y*.195,.603,.215],[u+y*.19,.812,.236],[u+y*.178,1.013,.288],[u+y*.135,1.064,.321]],.006);for(let x=0;x<5;x++){let b=.73+x*.064;n(p,[u-.149*y,b-.057,.27+(b-.86)*.178],[u+.149*y,b+.057,.27+(b-.746)*.178],.0032,5)}}let _=Array.from({length:17},(y,x)=>[u+.226*Math.cos(x*Math.PI/16),.976+.363*Math.sin(x*Math.PI/16),.676]);e(h,[[u+.226,.749,.676],..._,[u-.226,.749,.676]],.04,28);let M=De([[.654,.234,1.073],[.737,.269,1.112],[.938,.287,1.043],[1.235,.244,.962],[1.588,.166,.869],[1.699,.109,.826]],6);Wt(i,c,M.map(([y,x,b])=>Ni([[0,b,y],[x*.461,b-.028,y],[x*.843,b-.088,y],[x,.768,y]]).map(([w,E,S])=>[u+w,E,S])),!0)}let v=Ht(i,new Pe(.163,.019,7,32),l,.401,.871,-.345);v.rotation.x=-.287,n(a,[.401,.817,-.605],[.401,.871,-.345],.05);for(let m=0;m<3;m++){let u=m*Math.PI*2/3;n(h,[.401,.871,-.345],[.401+.16*Math.cos(u),.871+.152*Math.sin(u),-.345-.048*Math.sin(u)],.011)}}function y2({index:i,kit:t,body:e,rear:n,lip:s,trim:r,enamel:o,line:a,b:l}){let c=t[2],h=i===1,f=i===2;if(i===3&&!c)return;let p=c!==1,d=p?(h?1.569:f?1.061:1.095)+(c===2?.06:0):h?1.058:f?.787:.875,g=n-(h&&p?.188:.139);if(p)for(let v of Ro)a(s,h?[[v*.488,1.339,1.391],[v*.506,1.505,1.551],[v*.521,d+.026,g]]:[[v*.613,.689,g-.076],[v*.551,d-.121,g-.012],[v*.518,d+.021,g]],.035),(!f||c)&&(l(r,v*.997,d+.029,g,.039,c===3?.228:.155,.418,.019).rotation.x=-.137);for(let v=0;v<(c===3?2:1);v++){let m=Array.from({length:29},(u,_)=>{let M=(_-14)*(p?1:.871)/14,y=d+.109*v+(f?-.054*M**4:.024*M*M),x=g-.101*M*M;return[[M,y,x-.171],[M,y+.025,x-.119],[M,y+.048,x+.102],[M,y+.044,x+.147],[M,y+.016,x+.151],[M,y-.009,x-.124],[M,y,x-.171]]});Wt(e,f&&!c?o:s,m,!0)}}function Pd(i){if(Qc[i.index])return Id(i);let{index:t,kit:e,body:n,trim:s,black:r,chrome:o,enamel:a,glass:l,lip:c,lamps:h,mat:f,b:p,tube:d,line:g,base:v}=i,m=t===1,u=t===2,_=f(m?15857919:u?[16761379,14740477,15882786][e[6]||0]:12883816,.259,.47),M={...i,accent:_};t===3?v2(M):x2(M),y2(M);for(let y of Ro){let x=h[+(y>0)],b=m?1.061:u?.934:.945,w=m?-.564:u?-.702:-.596,E=u?.936:1.063;d(c,[y*(u?.812:.836),u?.702:b-.119,w+.07],[y*E,b,w],u?.022:.033),p(m||u?c:a,y*E,b,w,.231,.114,.168,.057),p(l,y*E,b,w+.084,.188,.077,.012,.006),p(x,y*E,b-.014,w-.084,.153,.014,.009);let S=De([[-.995,.998,.022],[-.782,1.036,.003],[-.03,1.006,.011],[.611,1.02,.015],[.972,1.071,.098]]);Wt(n,c,S.map(([T,R,C])=>[[y*(R-.147),v+.088+C,T],[y*R,v+.044+C,T],[y*R,v-.012+C,T],[y*(R-.109),v-.01,T]])),g(m?s:_,S.map(([T,R,C])=>[y*R,v+.021+C,T]),u?.008:.013),m?_2(M,y,x):u?M2(M,y,x):b2(M,y,x)}}function _2({body:i,b:t,tube:e,line:n,facet:s,trace:r,front:o,rear:a,zAt:l,kit:c,trim:h,lip:f,black:p,chrome:d,led:g,red:v,enamel:m,accent:u,axles:_},M,y){s(M,o,p,[[0,.186,.509],[.349,.187,.502],[.508,.197,.389],[.573,.242,.269]],.032);for(let w=0;w<4;w++)for(let E=0;E<8;E++){let S=(E+.52*(w%2))*.068,T=.223+w*.077;if(S>.462-w*.032||!E&&M<0&&!(w%2))continue;let R=Ht(i,new Pe(.038,.0035,3,6),f,S*M,T,l(S,o)-.04);R.rotation.z=Math.PI/6}s(M,o,h,[[.558,.34,.384],[.65,.218,.512],[.828,.216,.519],[.904,.291,.442]],.029);let x=l(.732,o);for(let[w,E,S]of[[f,.136,.052],[d,.113,.063],[g,.091,.069]])e(w,[M*.732,.373,x-.018],[M*.732,.373,x-S],E,24);for(let w=-2;w<=2;w++)t(d,M*.732+w*.032,.373,x-.07,.008,.149,.006);s(M,o,p,[[.38,.589,.594],[.508,.577,.642],[.787,.592,.689],[.905,.668,.703]],.034),r(M,o,g,[[.414,.592],[.622,.609],[.766,.623],[.843,.676]],.014,.055),r(M,o,y,[[.772,.611],[.815,.621],[.886,.684]],.012,.056);for(let w of _)t(p,M*.948,.235,w+.466,.291,.326,.042,.02).rotation.x=-.081;c[1]||Wt(i,u,De([[.853,1.035,.631,.665],[1.029,1.062,.831,.889],[1.239,1.073,.907,.954],[1.462,1.069,.859,.906],[1.609,1.055,.768,.781]],6).map(([w,E,S,T])=>[[M*E,S,w],[M*(E-.012),T,w]]));for(let w of[.451,.622])t(p,M*.944,w,-.626,.049,.102,.257,.018).rotation.x=-.21;t(f,M*.941,.834,.487,.036,.044,.187,.016);let b=[[M*.715,1.413,1.523],[M*.798,1.178,1.776],[M*.855,1.009,1.884],[M*.789,.879,1.94],[M*.805,.661,1.94]];n(p,b,.071),n(v,b.map(([w,E,S])=>[w+M*.021,E,S+.064]),.028),n(y,[[M*.759,.623,1.937],[M*.821,.623,1.937]],.018),s(M,a,f,[[0,.169,.49],[.443,.17,.483],[.619,.174,.411],[.88,.221,.377],[.94,.239,.257]],.038),r(M,a,d,[[0,.472],[.476,.456],[.669,.337],[.869,.327]],.011,.06);for(let w of[.293,.434,.569])t(h,M*w,.23,2.012,.03,.174,.179,.009).rotation.x=-.27;M===1&&(n(h,[[-.063,1.112,1.854],[.09,1.132,1.855],[.508,1.124,1.847]],.016),e(p,[-.064,1.103,1.83],[-.064,1.103,1.879],.033)),Wh(i,.094*M,.311,2.067,.076,1,d,p)}function M2({body:i,rows:t,b:e,line:n,facet:s,trace:r,front:o,rear:a,chrome:l,lip:c,black:h,trim:f,led:p,red:d,enamel:g,accent:v},m,u){function _(x,b,w){let E=Math.floor(x),S=Math.floor(b),T=b-S,R=(F,$)=>t[F][16+$],C=F=>R(F,S).map(($,Y)=>$+(R(F,S+1)[Y]-$)*T),N=C(E),D=C(E+1),[L,U,z]=N.map((F,$)=>F+(D[$]-F)*(x-E));return[m*L,U+w,z-w*.55]}let M=De([[3,4.66,4.68],[5,4.231,6.301],[9,4.457,7.331],[12,4.942,7.293],[15,5.461,6.91],[17,6.313,6.341]],3);Wt(i,h,M.map(([x,b,w])=>Array.from({length:9},(E,S)=>_(x,b+(w-b)*S/8,.01))));for(let x=0;x<3;x++)n(p,Array.from({length:9},(b,w)=>_(6+x*2.2+w*.561,4.58+x*.545+w*.095,.022)),.014);n(u,[_(10,7.2,.021),_(12,7.1,.021),_(14,6.921,.021)],.009),s(m,o,h,[[0,.119,.267],[.359,.112,.286],[.57,.115,.32],[.648,.171,.285]],.04),Wt(i,h,De([[.54,.126,.257,-2.447],[.756,.119,.332,-2.363],[.926,.163,.308,-2.224],[1.034,.227,.234,-2.049]],5).map(([x,b,w,E])=>[[m*x,b,E],[m*x,w,E+.042]]));for(let x=0;x<4;x++){let b=-1.642+x*.074;e(f,m*.884,.859+.012*x,b,.168,.019,.041,.008).rotation.x=-.147}let y=De([[.128,.935,.294,.312],[.402,.966,.252,.411],[.678,1.011,.239,.608],[.891,1.066,.315,.701],[.995,1.093,.446,.65],[1.018,1.096,.548,.579]],5);Wt(i,h,y.map(([x,b,w,E])=>[[m*(b-.006),w,x],[m*(b+.002),E,x]])),n(g,y.map(([x,b,w,E])=>[m*(b+.005),E,x]),.018),Wt(i,g,De([[-.731,.942,.208,.222],[-.051,.933,.198,.267],[.328,.957,.195,.271],[.604,1.012,.192,.26],[.89,1.066,.317,.362]],4).map(([x,b,w,E])=>[[m*(b-.099),w,x],[m*b,w,x],[m*(b+.006),E,x],[m*(b-.091),E+.027,x]])),s(m,a,h,[[0,.113,.745],[.605,.116,.751],[.806,.157,.742],[.95,.262,.713],[.992,.609,.676]],.036),r(m,a,d,[[0,.588],[.228,.651],[.549,.669],[.856,.682],[.947,.706]],.013,.063),r(m,a,u,[[.742,.592],[.909,.615]],.013,.062),r(m,a,c,[[0,.342],[.451,.336],[.731,.294],[.915,.129]],.026,.129);for(let x of[.212,.483,.736])e(f,m*x,.203,2.419,.037,.258,.319,.015).rotation.x=-.221;n(v,[[m*.139,.111,-2.513],[m*.564,.109,-2.428],[m*.848,.132,-2.208]],.007),Wh(i,.111*m,.481,2.513,.093,1,l,h)}function Wh(i,t,e,n,s,r,o,a){let l=Ht(i,new bn(s,s,.171,28,1,!0),o,t,e,n-.085);l.rotation.x=Math.PI/2,l.scale.x=r;let c=Ht(i,new bn(s*.903,s*.91,.142,28),a,t,e,n-.08);c.rotation.x=Math.PI/2,c.scale.x=r;let h=Ht(i,new Pe(s,.007,6,32),o,t,e,n);h.scale.x=r}function b2({body:i,b:t,line:e,facet:n,trace:s,front:r,rear:o,zAt:a,black:l,lip:c,led:h,red:f,enamel:p,accent:d},g,v){let m=De([[.356,.503,-2.218,.003],[.554,.522,-2.194,.049],[.798,.557,-2.148,.078],[.883,.596,-2.11,.072],[.948,.667,-2.023,.003]],5);Wt(i,l,m.map(([_,M,y,x])=>[[g*_,M-x*.497,y],[g*_,M,y-.012],[g*_,M+x,y+.048]])),e(h,m.map(([_,M,y,x])=>[g*_,M-x*.283,y-.014]),.013,23),e(v,[[g*.794,.604,-2.122],[g*.886,.645,-2.082]],.011),n(g,r,l,[[0,.133,.309],[.431,.141,.302],[.597,.146,.228],[.667,.156,.171]],.033);for(let _=0;_<4;_++)s(g,r,c,[[0,.174+_*.032],[.214,.174+_*.032],[.56-_*.037,.174+_*.032]],.006,.044);n(g,r,l,[[.751,.359,.392],[.816,.208,.444],[.884,.182,.433],[.919,.215,.299]],.023);let u=De([[-.862,1.031,.463,.536],[-.784,1.014,.303,.649],[-.638,.988,.246,.688],[-.541,.974,.374,.684],[-.464,.961,.661,.682]]);Wt(i,c,u.map(([_,M,y,x])=>[[g*M,y,_],[g*M,x,_]])),e(p,[[g*.996,.72,-.808],[g*.958,.704,-.476],[g*.944,.707,.029],[g*.98,.763,.703]],.018),n(g,o,l,[[.351,.653,.666],[.502,.591,.759],[.721,.6,.77],[.893,.646,.742],[.936,.701,.722]],.031);for(let _ of[.556,.774]){let M=Ht(i,new Pe(.065,.011,7,32),f,g*_,.682,a(_,o)+.061);M.scale.set(1.441,.79,1),M.rotation.y=g*.169}s(g,o,v,[[.578,.565],[.794,.581]],.011,.046),n(g,o,c,[[0,.119,.387],[.434,.121,.389],[.729,.124,.382],[.884,.196,.306],[.912,.23,.257]],.036);for(let _ of[.171,.359])t(l,g*_,.207,2.19,.038,.182,.236,.012).rotation.x=-.281;Wh(i,.702*g,.259,2.158,.069,1.64,d,l)}var S2=[[-2.32,.86,.55,.51],[-2.19,.98,.63,.635],[-1.91,1.031,.692,.799],[-1.42,1.069,.754,.898],[-1.14,1.034,.799,.886],[-.88,.989,.846,.86],[-.36,.965,.85,.856],[.36,.98,.896,.905],[.87,1.033,.916,.986],[1.36,1.094,.96,1.036],[1.73,1.07,.979,1.02],[2.04,1.013,.984,.965],[2.22,.942,1.012,.878]],w2=[[-2.49,.953,1.035,1.01],[-2.35,1.055,1.134,1.115],[-1.67,1.08,1.19,1.196],[-1.12,1.028,1.196,1.184],[-.72,1.013,1.18,1.161],[.76,1.015,1.18,1.18],[1.49,1.098,1.15,1.205],[2.21,1.068,1.15,1.194],[2.43,1.01,1.158,1.17]],T2=[[-2.435,.59,.31,.32],[-2.31,.877,.381,.463],[-2.08,1.046,.46,.662],[-1.8,1.086,.503,.801],[-1.425,1.093,.538,.863],[-1.03,1.017,.59,.804],[-.52,.935,.64,.697],[.24,.925,.645,.647],[.73,1.023,.652,.782],[1.39,1.131,.677,.94],[1.86,1.112,.715,.912],[2.246,1.012,.767,.802]],ws=2*Math.PI,ui=[-1,1];function E2({wheels:i,root:t,index:e,tyre:n,rim:s,disc:r,lip:o,trim:a,kit:l},c,h,f,p){let d=l[5]||0,g=e===1,v=e===2;r.color.set(4475474);let m=new Ve({color:v?[16758812,13490921,15554856][l[6]||0]:e===3?13206059:h?51137:c?15110449:14096665}),u=g?.248:v?.289:c?.249:.267,_=c?.176:.147,M=new Yt,y=(S,T,R,C)=>{Ht(M,new Pe(T,R,6,40),S,C).rotation.y=Math.PI/2},x=(S,T,R,C)=>Zt(M,S,pt(R-C/2,0,0),pt(R+C/2,0,0),T,36),b=[[-_,u],[-_,f-.047],[-_+.012,f-.018],[-_+.036,f-.004],...[-.084,-.025,.034,.093].flatMap(S=>[[S-.007,f],[S-.004,f-.013],[S+.004,f-.013],[S+.007,f]]),[_-.028,f-.006],[_-.006,f-.031],[_+.004,f-.057],[_,u],[_-.018,u-.012]];Ht(M,new uo(b.map(([S,T])=>new Pt(T,S)),48),n).rotation.z=-Math.PI/2,y(n,u+.022,.007,_),y(o,u+.046,.003,_+.004),x(a,u,.015,.132);let w=r.clone();x(w,u*.81,.099,.021);for(let S=0;S<4;S++)y(w,u*(.54+S*.067),.0017,.11);for(let S=0;S<16;S++){let T=S*ws/16,R=q(M,o,.111,Math.cos(T)*u*.63,Math.sin(T)*u*.63,.003,.062,.005);R.rotation.x=T+.62;let C=q(M,n,_+.004,Math.cos(T)*(f-.034),Math.sin(T)*(f-.034),.004,.012,.043);C.rotation.x=T}q(M,o,_+.006,u*.93,.02,.019,.025,.012);for(let S=0;S<48;S++){let T=S*ws/48;for(let R of[-1,1]){let C=q(M,a,.059*R,(f-.001)*Math.cos(T),(f-.001)*Math.sin(T),.095,.003,.006);C.rotation.x=T,C.rotateY(R*.38)}}y(s,u,.012,_),y(r,u+.007,.0035,_+.009),y(r,u*.78,.0035,.111),y(o,u*.48,.006,.111),y(n,f-.048,.004,_+.003),y(o,u-.018,.008,_-.009);for(let S=0;S<32;S++){let T=S*ws/32,R=Math.cos(T),C=Math.sin(T);q(M,a,.112,R*u*.704,C*u*.704,.005,.012,.012);let N=T+.052;if(q(M,a,.111,Math.cos(N)*u*.605,Math.sin(N)*u*.605,.006,.011,.011),!c){let D=q(M,a,.117,R*(f-.003),C*(f-.003),.045,.003,.006);D.rotation.x=T,D.rotation.y=.38}if(c)for(let D of ui){let L=q(M,n,D*.092,R*(f-.004),C*(f-.004),.162,.029,.054);L.rotation.order="XYZ",L.rotation.x=T,L.rotation.y=D*.19}}v&&(y(m,u+.009,.004,_+.007),x(m,.046,.161,.014),x(o,.031,.171,.015));let E=[g?12:c?8:h?9:5,6,12,7,10,8,16][d];for(let S=0;S<E;S++){let T=S*ws/E;for(let R of d===1||d===3||d===4||d===6||!d&&(c||g)?[0]:ui){let C=(U,z,F)=>[F,Math.cos(z)*U,Math.sin(z)*U],N=d===6?-.24:d===5?.204:d===3?.37:d===2?.185:c?.09:.055,D=R?e===3?.017:v?.015:.012:d===3?.033:.022,L=[[.046,T,.12],[.12,T+N*.49+R*.02,_+.012],[u,T+N+R*.186,_]];Wt(M,s,L.map(([U,z,F])=>[C(U,z-D/U,F-.018),C(U,z-D/U,F),C(U,z,F+.005),C(U,z+D/U,F),C(U,z+D/U,F-.018)]))}}x(s,.067,.129,.039),x(o,.035,.153,.014);for(let S=0;S<5;S++){let T=S*ws/5;Zt(M,r,pt(.146,.05*Math.cos(T),.05*Math.sin(T)),pt(.159,.05*Math.cos(T),.05*Math.sin(T)),.008,6)}for(let S=0;S<56;S++){let T=ws*S/56;if(S%14<4)continue;let R=f-.062;q(M,a,_+.003,R*Math.cos(T),R*Math.sin(T),.003,.019,.005).rotation.x=T+.27}q(M,a,_-.005,-u+.019,0,.032,.029,.014,.004),q(M,r,_+.013,-u+.019,0,.011,.012,.013),be(M);for(let S of ui)for(let T of p){let R=Hh[e]?.track??(c?.985:h?1.004:.959),C=M.clone();C.scale.x=S,C.position.set(S*R,f,T),C.userData.radius=f,C.userData.rotor=w,t.add(C),i.push(C),C.userData.brake=q(t,m,S*(R+.119),f,T+.164,.032,.196,.069,.015)}}function Dd(i){let{body:t,index:e,enamel:n,glass:s,trim:r,tyre:o,rim:a,disc:l,lip:c,brass:h,led:f,red:p,mat:d,kit:g}=i,v=e===4,m=e===5,[,,u,,_]=g,M=Hh[e],y=M?.body??(v?w2:m?T2:S2),x=y[0][0],b=y.at(-1)[0],w=M?.radius??(v?.451:.359),E=M?.axles??(v?[-1.544,1.513]:[-1.412,1.401]),S=M?.base??(v?.325:m?.12:.148),T=d(395280,.54,.21),R=d(11384515,.21,.72),C=d(m?51914:16739850,.28,.46),N=new jt({color:16749583}),D=ui.map(()=>new jt({color:4462345})),L=(...k)=>q(t,...k),U=(...k)=>Kf(t,...k),z=(k,ot,nt,ct,bt=10)=>Zt(t,k,pt(...ot),pt(...nt),ct,bt),F=w+(v?.071:.046),$=(k,ot)=>ot+((v?.056:.14)*Math.exp(-((ot-x)**2)*3)-.126*Math.exp(-((ot-b)**2)*3))*k*k,Y=De(y,9),it=Y.map(([k,ot,nt,ct])=>{let bt=Math.min(...E.map(J=>Math.abs(J-k))),j=bt<=F?w+Math.sqrt(F**2-bt**2):S,lt=Math.max(S,j),yt=Math.max(ct,lt+.034),mt=J=>lt+(yt-lt)*J,I=Math.exp(-bt*bt*6),A=ot+.04*I,V=[[0,nt],[ot*.26,nt-.007],[ot*.485,nt-.025],[ot*.53,nt-.019],[ot*.61,nt+(yt-nt)*.24-.014],[ot*.722,nt+(yt-nt)*.79],[ot*.84,yt],[ot*.905,yt-.009],[ot*.96,mt(.925)],[ot*.985,mt(.832)],[A,mt(.712)],[A-.008,mt(.66)],[A-.026,mt(.57)],[A-.043,mt(.29)],[A-.029,mt(.17)],[A-.019,lt],[ot-.127,lt+.014]];if(e===3&&k>-.875&&k<.786){let J=Math.min(1,(k+.875)*10,(.786-k)*10);for(let et=0;et<=5;et++)V[et][1]-=.39*J;V[5][0]=.754,V[6][0]=.777}if(e!==3&&k>-.94&&k<.92){let J=Math.min(1,(k+.94)*5,(.92-k)*5);for(let et=0;et<=5;et++)V[et][1]+=(S+.079-V[et][1])*J}return Ni(V.map(([J,et])=>[J,et,$(J,k)]))});Wt(t,n,it);for(let k of[it[0],it.at(-1)]){let ot=k.slice(6,-6),nt=Math.sign(ot[0][2]),ct=[0,.09,.21,.49,.73,.89,1].map((bt,j)=>ot.map(([lt,yt,mt])=>[lt,yt+(S-yt)*bt,mt+nt*[0,.014,.017,.001,.017,.009,0][j]]));Wt(t,n,ct);for(let bt of ui){let j=bt<0?k.slice(0,7):k.slice(-7).reverse();Wt(t,n,[j,j.map(()=>[j.at(-1)[0],S,j.at(-1)[2]])])}}L(T,0,S+.028,0,1.62,.085,e===1?3.81:4.32,.035);let dt=v?d(16118761,.23,.4):m?c:n;if(!M){let ot=De(v?[[-1.186,.919,1.136,1.206,.88],[-.68,.94,1.12,1.71,.822],[-.553,.945,1.125,1.784,.817],[.33,.944,1.137,1.792,.807],[.669,.937,1.14,1.762,.813],[.762,.928,1.14,1.667,.84],[.791,.923,1.14,1.154,.88]]:m?[[-1.419,.437,.497,.564,.386],[-1.127,.567,.509,.701,.485],[-.68,.674,.545,.949,.532],[-.294,.706,.575,1.092,.537],[.18,.677,.57,1.119,.509],[.54,.602,.598,1.05,.449],[1.19,.407,.63,.796,.328],[1.58,.286,.65,.709,.26]]:[[-1.124,.805,.745,.807,.71],[-.942,.871,.753,.929,.735],[-.407,.87,.761,1.245,.679],[-.184,.861,.761,1.305,.668],[.232,.872,.78,1.337,.668],[.571,.883,.794,1.31,.677],[.911,.882,.829,1.225,.713],[1.38,.841,.882,1.051,.72],[1.742,.802,.903,.954,.725]],6).map(([bt,j,lt,yt,mt])=>{let I=bt<-.27?v?.134:.217:bt>.56?v?-.027:-.227:0,A=yt-lt;return Ni([[0,yt],[mt*.47,yt-.008],[mt*.81,yt-.022],[mt*.954,yt-.041],[mt,yt-.057],[mt+.033,yt-.079],[mt+(j-mt)*.57,lt+A*.568],[j-.017,lt+.082],[j,lt]].map(([V,J])=>[V,J,bt+I*V*V]))}),nt=v?10:m?18:16,ct=v?25:m?30:33;Wt(t,s,ot.slice(0,nt+1)),Wt(t,dt,ot.slice(nt,ct+1).map(bt=>bt.slice(4,-4))),Wt(t,s,ot.slice(ct));for(let bt of ui){let j=(I,A)=>bt<0?I[A]:I.at(-1-A);Wt(t,s,ot.slice(nt,ct+1).map(I=>bt<0?I.slice(0,5):I.slice(-5)));let lt=ot.slice(nt,ct+1).map(I=>j(I,4));U(m?c:n,lt,.022),((I,A,V,J)=>{let et=ot.slice(I,A+1).map((Z,St)=>{let st=St/(A-I)*4,wt=Math.floor(st);return pt(...j(Z,wt)).lerp(pt(...j(Z,wt+1)),st-wt).toArray()});U(J,et,V)})(v?1:2,nt,v?.045:.029,m?c:n);let mt=ot.slice(ct);if(Wt(t,m?c:n,mt.map((I,A)=>[j(I,4),j(I,3),j(I,2),j(I,1),j(I,0)].map(([V,J,et],Z)=>[V+bt*.009,J+.004,et+Z/4*.012]))),!m){let I=ot[v?16:27];U(r,[0,1,2,3,4].map(A=>j(I,A)),v?.041:.022)}}}for(let k of ui){let ot=st=>Y.reduce((wt,gt)=>Math.abs(wt[0]-st)<Math.abs(gt[0]-st)?wt:gt),nt=[2,5,8,11].includes(e),ct=[1,4,7,10].includes(e),bt=[.45,.27,.52,.41,.17,.52,.49,.18,.55,.38,.19,.51][e],[,j,,lt]=ot(bt),yt=S+(lt-S)*.714,mt=nt?c:R;if(L(T,k*j,yt,bt,.029,.053,.246,.013),L(mt,k*(j+.02),yt+.003,bt,.018,.026,.193,.009),ct&&e!==4){let[,st,,wt]=ot(.71);L(T,k*st,S+(wt-S)*.714,.71,.035,.05,.195,.012),L(R,k*(st+.02),S+(wt-S)*.714,.71,.018,.021,.156)}let I=[-.86,-.61,-.31,0,.31,.61,.86].map(st=>[k*(ot(st)[1]-.017),S+.087,st]);U(mt,I,.012);let A=nt?.726:-.746,[,V,,J]=ot(A),et=S+(J-S)*.52;L(c,k*(V-.024),et,A,.055,nt?.245:.134,.18,.014);for(let st=-1;st<=1;st++)L(nt?l:R,k*(V+.009),et+st*(nt?.067:.034),A,.019,.011,.136).rotation.x=nt?-.12:.08;L(N,k*(V+.006),et+.1,A,.012,.018,.081);for(let st of E){let wt=(ft,Gt)=>Array.from({length:33},(Ot,At)=>{let te=Math.PI*At/32;return[k*Gt,w+(F+ft)*Math.sin(te),st+(F+ft)*Math.cos(te)]}),gt=M?M.flare[st<0?0:1]:v?1.162:m?st<0?1.109:1.14:st<0?1.085:1.11;Wt(t,T,[wt(.012,.76),wt(0,gt-.02)]);let rt=[wt(-.003,gt-.027),wt(.012,gt),wt(v?.071:.028,gt-.008),wt(v?.104:.046,gt-.093)];for(let ft of rt){let[Gt,,Ot]=ft[0],At=ft.at(-1);ft.unshift([Gt-k*.028,S,Ot+.036]),ft.push([Gt-k*.028,S,At[2]-.036])}if(Wt(t,v?r:n,rt),v)for(let ft of[-1,1])L(T,k*1.058,.335,st+ft*.54,.206,.27,.062,.019)}if(M)continue;let Z=v?1.258:m?.799:.973,St=v?-.614:m?-.38:-.579;if(z(r,[k*(m?.625:.841),Z-.093,St+.046],[k*1.072,Z,St],.03),L(r,k*1.1,Z,St,.241,.119,.162,.055),L(v?C:m?c:n,k*1.1,Z+.032,St-.016,.245,.081,.16,.04),L(s,k*1.1,Z+.003,St+.083,.197,.075,.014,.007),L(D[k>0?1:0],k*1.105,Z-.008,St-.084,.16,.014,.01),L(c,k*(v?1.055:1.005),S+.039,0,v?.19:.119,.096,v?1.956:2.025,.03),L(m?C:v?l:n,k*(v?1.104:1.058),S+.073,0,.028,.018,1.913,.008),!m)for(let st of v?[-.135,.582]:[.413])L(c,k*(v?1.002:.975),v?1.064:.758,st,.043,.032,.141,.012)}E2(i,v,m,w,E);let It=(k,ot,nt,ct,bt=.018)=>{let j=(yt,mt)=>[k*yt,mt,$(yt,ot)+Math.sign(ot)*bt],lt=De(ct,4);Wt(t,nt,lt.map(([yt,mt,I])=>[j(yt,mt),j(yt,I)]))},Dt=(k,ot,nt,ct,bt,j=.035)=>U(nt,ct.map(([lt,yt])=>[k*lt,yt,$(lt,ot)+Math.sign(ot)*j]),bt),Ft={head:v?[.809,.935,-2.486,.89,.32]:m?[.876,.557,-2.141,.71,.31]:[.789,.551,-2.269,.864,.29],tail:v?[.887,.863,2.39,.62,.76]:m?[.729,.653,2.24,1.08,.32]:[.681,.747,2.22,.99,.3],pipe:v?[.799,.333,2.53,.51,.44]:m?[.11,.516,2.37,.51,.47]:[.711,.31,2.277,.73,.47],strength:.31,indicate(k,ot){D.forEach((nt,ct)=>nt.color.set(k*ui[ct]>.4&&ot<.45?16753180:3741459))}};M&&(Object.assign(Ft,M.optics),Pd({...i,rows:it,black:T,chrome:R,lamps:D,b:L,line:U,tube:z,facet:It,trace:Dt,base:S,front:x,rear:b,zAt:$,axles:E}));for(let k of ui){let ot=D[k>0?1:0];if(!M){if(v){It(k,x,r,[[0,.597,1.046],[.586,.6,1.044],[.721,.718,1.042],[.971,.747,1.024],[1.013,.84,.959]],.036);for(let j=0;j<6;j++)L(c,k*.281,.677+j*.057,-2.538,.569,.025,.027,.008);L(T,.806*k,.89,-2.516,.405,.269,.076,.038),Dt(k,x,f,[[.66,.958],[.795,.971],[.956,.971]],.017,.113),Dt(k,x,f,[[.677,.873],[.731,.819],[.928,.824],[.958,.868]],.016,.116),L(ot,.805*k,.763,-2.56,.245,.018,.014),L(r,k*.883,.843,2.36,.213,.591,.096,.044);for(let j=0;j<4;j++)L(p,k*.882,.646+j*.132,2.418,.133,.086,.02,.01);L(ot,k*.883,1.116,2.416,.146,.042,.018,.009),L(T,k*.876,1.249,1.543,.124,.126,1.573,.036),z(c,[k*.798,1.235,.913],[k*.798,1.691,.902],.057),z(c,[k*.798,1.691,.902],[k*.798,1.25,1.655],.058);for(let j of[-2.521,2.465])L(T,k*.802,.495,j,.513,.217,.187,.053),Ht(t,new Pe(.067,.022,8,18),C,k*.574,.454,j+Math.sign(j)*.132);for(let j=0;j<4;j++)L(N,k*(.073+j*.149),1.842,-.686,.115,.065,.035,.014);for(let j=0;j<4;j++)L(c,k*(.395+j*.052),1.178,-1.566,.031,.025,.618,.011);U(C,[[k*.188,1.188,1.034],[k*.188,1.44,1.149],[k*.188,1.464,1.591],[k*.188,1.44,1.964],[k*.188,1.187,2.13]],.024),L(R,k*.188,1.44,1.93,.063,.028,.099,.008),L(r,k*.972,.269,2.041,.274,.295,.049,.014),z(c,[k*.805,1.637,.808],[k*.847,1.191,.803],.054);for(let j=0;j<3;j++)L(c,k*.756,.516+j*.039,-2.621,.251,.021,.023,.01)}else if(m){let j=De([[-2.389,.047,.329,.286],[-2.241,.142,.404,.336],[-1.934,.264,.5,.415],[-1.408,.344,.556,.511],[-1.081,.339,.576,.547]],5);Wt(t,c,j.map(([I,A,V,J])=>[[0,V,I],[k*A*.69,V-.005,I],[k*A,J,I]])),g[1]||U(C,j.map(([I,A,V])=>[k*.94*A,V+.004,I]),.011,20);let lt=De([[.731,.446,.531],[.788,.358,.601],[.894,.287,.64],[.973,.286,.563],[1.003,.343,.411]],5);Wt(t,T,lt.map(([I,A,V])=>[[k*I,A,-2.284+.41*(I-.761)],[k*I,V,-2.202+.36*(I-.761)]]));for(let I=0;I<3;I++){let A=-2.235+I*.015;L(f,k*.867,.454+I*.078,A,.154,.022,.021,.01)}L(ot,k*.871,.406,-2.247,.134,.014,.022),It(k,x,T,[[0,.122,.267],[.226,.116,.26],[.517,.147,.217],[.563,.192,.201]]);let yt=De([[.506,.155,.183],[.751,.123,.296],[.947,.142,.313],[1.036,.182,.227]],4);Wt(t,T,yt.map(([I,A,V])=>[[k*I,A,-2.444+.498*(I-.49)],[k*I,V,-2.388+.461*(I-.49)]])),U(c,[[k*.5,.134,-2.421],[k*.824,.126,-2.292],[k*1.042,.165,-2.186],[k*1.079,.254,-1.961]],.036),U(C,[[0,.107,-2.487],[k*.642,.114,-2.413],[k*1.056,.119,-2.218],[k*1.091,.185,-1.844]],.013);for(let I=0;I<5;I++)L(c,k*.875,.871-I*.009,-1.433+I*.069,.212,.021,.034,.008);let mt=De([[-.51,.935,.24,.258],[.014,.974,.208,.432],[.591,1.039,.205,.675],[.866,1.077,.26,.731],[.969,1.09,.361,.588]],4);Wt(t,T,mt.map(([I,A,V,J])=>[[k*A,V,I],[k*(A+.019),J,I]])),U(n,mt.map(([I,A,V,J])=>[k*(A+.019),J,I]),.029),U(c,[[k*.531,1.041,.294],[k*.615,.921,.864],[k*.728,.864,1.432],[k*.841,.837,1.981]],.047),It(k,b,T,[[0,.332,.72],[.413,.314,.701],[.772,.36,.765],[.993,.439,.7],[1.018,.594,.639]],.042);for(let I of[.577,.637])Dt(k,b,p,[[.384,I-.047],[.552,I+.021],[.78,I+.055],[.918,I+.021],[.978,I-.036]],.014,.068);Dt(k,b,ot,[[.767,.53],[.883,.512],[.959,.482]],.013,.072);for(let I=0;I<4;I++)L(r,k*(.191+I*.22),.217,2.19,.039,.336,.469,.019).rotation.x=-.16;Dt(k,b,C,[[0,.087],[.473,.087],[.796,.12],[1.03,.306]],.013,.197)}else{It(k,x,T,[[.035,.17,.232],[.123,.164,.378],[.272,.167,.448],[.551,.169,.448],[.672,.176,.392],[.714,.192,.253]],.034);for(let lt=0;lt<11;lt++){let yt=.13+lt*.047,mt=.177+Math.sin(lt*.3)*.074;L(c,k*yt,.185+mt/2,$(yt,x)-.041,.011,mt,.016)}for(let lt of[.218,.267,.316,.365])Dt(k,x,c,[[.13,lt],[.368,lt],[.622,lt]],.006,.048);It(k,x,r,[[.744,.196,.227],[.812,.205,.366],[.881,.246,.427],[.938,.278,.304]],.019);let j=De([[.494,.51,-2.316,.004],[.664,.541,-2.279,.066],[.855,.572,-2.227,.083],[.938,.627,-2.134,.052],[.964,.697,-2.029,.004]],5);Wt(t,T,j.map(([lt,yt,mt,I])=>[[k*lt,yt-I*.61,mt],[k*lt,yt,mt-.016],[k*lt,yt+I*.77,mt+.044],[k*lt,yt+I,mt+.093]]));for(let lt of[.718,.826]){let yt=lt<.8?-2.29:-2.259,mt=lt<.8?.557:.58;z(R,[k*lt,mt,yt+.052],[k*lt,mt,yt],.04,16),z(f,[k*lt,mt,yt],[k*lt,mt,yt-.004],.024,16)}U(f,j.map(([lt,yt,mt,I])=>[k*lt,yt-I*.565,mt-.008]),.011),U(ot,[[k*.879,.548,-2.23],[k*.938,.598,-2.156],[k*.966,.67,-2.076]],.012),It(k,b,r,[[.291,.767,.774],[.535,.692,.796],[.812,.685,.815],[.965,.764,.821],[.981,.799,.806]],.027),Dt(k,b,p,[[.327,.752],[.543,.706],[.804,.705],[.949,.768]],.012,.043);for(let lt=0;lt<3;lt++){let yt=.579+lt*.101;Dt(k,b,p,[[yt,.727],[yt+.032,.75],[yt+.055,.792]],.015,.047)}Dt(k,b,ot,[[.704,.656],[.829,.67],[.941,.709]],.012,.049),It(k,b,r,[[0,.128,.401],[.321,.128,.425],[.639,.148,.47],[.861,.176,.419],[.938,.219,.311]],.023);for(let lt=0;lt<3;lt++)L(c,k*(.067+lt*.141),.19,2.204,.024,.169,.246,.011).rotation.x=-.22;U(n,[[0,1.007,2.212],[k*.445,1.005,2.187],[k*.733,.975,2.157],[k*.898,.917,2.103]],.022)}let[nt,ct,bt]=Ft.pipe;for(let[j,lt,yt]of[[R,v?.063:.099,.011],[T,v?.051:.082,.019]]){let mt=z(j,[k*nt,ct,bt-(m?.289:.175)],[k*nt,ct,bt-.054+yt],lt,28);mt.scale.x=m||v?1:1.34}}if(_===1)for(let nt of[x,b]){let ct=nt+Math.sign(nt)*(v?.195:.102),bt=k*.386,j=S+.124;z(T,[bt,j,nt-.15*Math.sign(nt)],[bt,j,ct],.026),Ht(t,new Pe(.053,.014,6,18),h,bt,j,ct)}if(_===2)for(let nt of[.142,.377]){let ct=v?.798:m?.303:.392;z(r,[k*nt,ct,x+.056],[k*nt,ct,x-.152],.104,20),z(f,[k*nt,ct,x-.152],[k*nt,ct,x-.161],.082,20)}if(_===4){for(let nt of[-.75,.75])L(c,k*1.039,S+.085,nt,.043,.169,.411,.018).rotation.x=nt*.33;L(h,k*1.04,S+.009,0,.045,.046,1.913,.015)}if(_===5){let nt=S+.108;L(r,k*.651,nt,x-.008,.377,.137,.179,.04);for(let ct=-1;ct<=1;ct++)L(f,k*.651+ct*.106,nt,x-.102,.083,.072,.017,.008)}if(_===3)for(let nt=0;nt<3;nt++)L(c,k*(.977+nt*.021),S+.08+nt*.072,x+.316,.225,.028,.462,.012).rotation.x=-.165}if(v){L(dt,0,1.759,.069,1.681,.088,1.412,.044),L(r,0,1.828,-.594,1.311,.132,.153,.044),L(T,0,1.175,1.567,1.796,.075,1.528,.018),L(n,0,1.197,2.363,1.786,.098,.149,.032),L(r,0,1.041,2.442,.384,.084,.036,.014),L(p,0,1.687,.789,.398,.036,.051,.016),z(c,[-.806,1.69,.9],[.806,1.69,.9],.056);for(let k=-5;k<=5;k++)L(r,k*.14,1.211,1.57,.048,.037,1.375,.012);z(o,[0,1.207,1.586],[0,1.442,1.586],.437,40),z(a,[0,1.438,1.586],[0,1.448,1.586],.243,32),z(T,[0,1.447,1.586],[0,1.452,1.586],.193,32);for(let k=0;k<32;k++){let ot=k*ws/32;L(o,.417*Math.cos(ot),1.333,1.586+.417*Math.sin(ot),.075,.225,.048).rotation.y=-ot}for(let k of[-2.522,2.436]){L(r,0,.493,k,1.959,.211,.157,.036),L(l,0,.391,k+Math.sign(k)*.067,.859,.209,.086,.031);for(let ot=-2;ot<=2;ot++)L(T,.123*ot,.379,k+Math.sign(k)*.114,.067,.087,.019,.007)}}else{for(let k of[x,b]){let ot=Array.from({length:37},(nt,ct)=>{let bt=(ct-18)*.056,j=bt*bt,lt=Math.sign(k),yt=k+lt*(.072-j*((m||e===2)&&k<0?.269:.175)-.209*j**6),mt=S-.031+j**3*.046;return[[bt,mt,yt-lt*.325],[bt,mt,yt],[bt,mt+.013,yt+lt*.008],[bt,mt+.045,yt],[bt,mt+.056,yt-lt*.281]]});Wt(t,c,ot,!0)}if(m){for(let k=0;k<8;k++)L(c,0,.833-k*.012,1.18+k*.117,.846,.038,.087,.016).rotation.x=.196;L(T,0,.263,2.251,1.584,.261,.141,.049)}}if(!M&&(u||m)){let k=u>=2||!u&&m,ot=v?1.246:m?.827:1.006,nt=ot+(k?m?.363:.265:.021),ct=b-.148;if(k)for(let bt of ui)U(c,[[bt*.633,ot-.165,ct+.03],[bt*.587,nt-.209,ct-.055],[bt*.547,nt,ct]],.043),L(r,bt*1.04,nt+.011,ct,.038,u===3?.245:.141,.396,.017).rotation.x=-.1;for(let bt=0;bt<(u===3?2:1);bt++){let j=Array.from({length:21},(lt,yt)=>{let mt=(yt-10)*(k?.105:.088),I=nt+.043*mt*mt+.105*bt,A=ct-.113*mt*mt;return[[mt,I,A-.156],[mt,I+.022,A-.112],[mt,I+.039,A+.145],[mt,I+.009,A+.158],[mt,I-.017,A-.092],[mt,I,A-.156]]});Wt(t,c,j,!0)}}let H=e===2||m,ut=H?.32:.462,at=H?-.538:0,Et=[.537,.724,.481,.468,.831,.476,.662,.586,.321,.483,.711,.548][e],Mt=$(at,b)+(H?.088:.037);L(c,at,Et,Mt-.038,ut+.053,.148,.102,.021),L(R,at,Et,Mt+.014,ut,.119,.006),L(T,at,Et,Mt+.019,ut-.012,.106,.006);for(let k=0;k<3;k++)L(k===2?R:h,at-.102+.026*k,Et,Mt+.026,.018,.071,.008).rotation.z=-.32;let Jt=["07","24","38","46","55","91","68","32","86","17","63","99"][e],ue=["abcdef","bc","abdeg","abcdg","bcfg","acdfg","acdefg","abc","abcdefg","abcdfg"];for(let k=0;k<2;k++){let ot=at+.004+k*.072;for(let nt of ue[Jt[k]]){let ct="abcdefg".indexOf(nt),bt=ct===0||ct===3||ct===6,j=[0,1,1,0,-1,-1,0][ct]*.022,lt=[2,1,-1,-2,-1,1,0][ct]*.018;L(f,ot+j+lt*.12,Et+lt,Mt+.026,bt?.05:.012,bt?.011:.036,.005)}}let B=y.at(-1)[2]-.055;L(c,0,B,b+.015,.352,.044,.042,.008);for(let k=-5;k<=5;k++)L(p,k*.029,B,b+.04,.025,.017,.008);return Ft}function Ld(i,t,e,n,s=0){let r=n===1&&!s,o=s===1||!s&&[2,3,4,7,8,9,11].includes(n),a=r?"vec3(.94,.97,1.)":n===5&&!s?"vec3(.0,.47,.50)":["vec3(.009,.013,.021)","vec3(0.)","vec3(.93,.95,1.)","vec3(1.,.19,.012)","vec3(.014,.69,.86)","vec3(.94,.016,.031)","vec3(.98,.60,.048)","vec3(.96,.94,.84)","vec3(.22,1.,.69)","vec3(1.,.37,.009)","vec3(.84,.97,1.)"][s];i.onBeforeCompile=l=>{gr(l,t),l.uniforms.scenery={value:t},l.vertexShader=`varying vec3 chassis;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
chassis=position;`),l.fragmentShader=`uniform sampler2D scenery; varying vec3 chassis;
`+l.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
  ${e?"":`
    float stripe=abs(chassis.x${r?"-.45":""});
    float topPanel=step(.24,chassis.y)*step(abs(chassis.x),.57);
    float width=${r?".054":n===2?".196":n===0?".208":".128"};
    ${n===5&&!s?"width=.038; stripe=abs(chassis.x+.13)+.023;":""}
    ${r?"topPanel*=step(chassis.z,-.72)*step(.661,chassis.y);":""}
    float centreBand=${r?"1.":"step(.021,stripe)"}*(1.-smoothstep(width-.003,width+.002,stripe))*topPanel;
    ${s===4?"centreBand=(1.-smoothstep(.034,.041,abs(stripe-.34)))*topPanel;":s===5?"centreBand=(1.-smoothstep(.08,.087,abs(chassis.x+.31)))*topPanel;":s===6?"centreBand=max(centreBand,(1.-smoothstep(.009,.013,abs(stripe-width-.033)))*topPanel);":""}
    ${s===7?"centreBand=step(.17,stripe)*step(stripe,.45)*mod(floor(stripe*14.)+floor(chassis.z*14.),2.)*topPanel;":s===8?"centreBand=(1.-smoothstep(.017,.021,abs(stripe-.15-.09*sin(chassis.z*2.3))))*topPanel;":""}
    ${s===9?"centreBand=(1.-smoothstep(.012,.023,abs(stripe-.27-.085*cos(1.13*chassis.z))))*topPanel;":s===10?"centreBand=(1.-smoothstep(.023,.027,abs(stripe-.35*abs(sin(1.26*chassis.z)))))*topPanel;":""}
    diffuseColor.rgb=mix(diffuseColor.rgb,${a},centreBand*${o?"0.":".96"});
    diffuseColor.rgb*=.67+.33*smoothstep(.19,.53,chassis.y);
  `}`).replace("#include <opaque_fragment>",`
  vec3 r=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
  float angle=pow(1.-abs(dot(normalize(vViewPosition),normal)),3.);
  vec2 coord=vec2(atan(r.z,r.x)*.15915494+.5,asin(clamp(r.y,-1.,1.))*.31831+.5);
  vec3 sceneryColor=skyGrade(texture2D(scenery,coord,1.).rgb);
  // The broad sky reflection breaks into narrower bands towards the horizon.
  vec3 horizon=skyGrade(texture2D(scenery,vec2(coord.x,.505+.05*r.y),.46).rgb);
  sceneryColor=mix(sceneryColor,horizon,.47*(1.-smoothstep(.07,.54,abs(r.y))));
  float shine=smoothstep(-.12,.055,r.y);
  vec3 reflected=mix(vec3(.018,.021,.025),sceneryColor,shine);
  ${e?`
    outgoingLight=vec3(.004,.009,.017)+reflected*(.53+angle*.62); diffuseColor.a=.31+.43*angle;
    outgoingLight*=.6+.4*smoothstep(0.,.83,r.y);
    outgoingLight+=vec3(.049,.063,.078)*smoothstep(.85,.99,r.y);
    outgoingLight*=.58+.42*smoothstep(.78,1.35,chassis.y);
  `:`

    float fleck=fract(sin(dot(floor(chassis*490.),vec3(21.43,37.61,47.02)))*17453.3);
    // Body-space microflakes use a derivative fade to avoid distant sparkle.
    float detail=1.-smoothstep(.0015,.016,length(fwidth(chassis)));
    float flake2=fract(sin(dot(floor(chassis*1100.),vec3(73.2,17.28,19.68)))*27143.);
    float glint=pow(max(0.,dot(r,normalize(vec3(-.33,.75,.48)))),42.);
    outgoingLight*=.982+.032*fleck+detail*(flake2-.5)*.056;
    outgoingLight+=vec3(1.,.91,.8)*glint*(.24+detail*.34*fleck);
    float ribbon=exp(-abs(r.y-.19-.042*sin(7.*r.x))*47.);
    outgoingLight+=ribbon*(.032+.12*angle)*skyGrade(vec3(.76,.87,.97));
    outgoingLight+=detail*pow(flake2,19.)*sceneryColor*.142;
    outgoingLight+=vec3(.078,.087,.091)*smoothstep(.976,1.,fleck)*max(r.y,0.);
    // The clear coat picks up narrow horizon highlights as the car turns.
    outgoingLight*=.51+.38*smoothstep(.19,.8,chassis.y);
    outgoingLight*=.71+.29*smoothstep(.13,.79,abs(normal.y)+.3);
    float sideStep=step(.894,abs(chassis.x));
    float doorLine=abs(abs(chassis.z+.083+(.49-chassis.y)*.13)-.766);
    ${n===4?"doorLine=min(doorLine,abs(chassis.z-.012));":""}
    float seal=sideStep*(1.-smoothstep(.002,.009,doorLine))*step(${n===4?".47":".26"},chassis.y)*step(chassis.y,${n===4?"1.18":".894"});
    outgoingLight*=1.-.89*seal;

    outgoingLight+=reflected*(.049+angle*.49)+horizon*.039;
    outgoingLight+=vec3(.13,.145,.17)*exp(-abs(r.y-.065)*65.);
    outgoingLight+=vec3(.032,.032,.034)*exp(-abs(r.y+.28)*35.);

    outgoingLight+=vec3(.17,.17,.155)*smoothstep(.97,1.,r.y);
  `}
  #include <opaque_fragment>`)},i.customProgramCacheKey=()=>e?"gp-glass":"gp-lacquer-"+n+"-"+s}var Xh;function A2(i){if(!Xh){let s=function(r,o,a,l,c,h){n.filter="blur("+h+"px)",n.fillStyle="rgba(3,6,13,"+c+")",n.beginPath(),n.roundRect(r-a/2,o-l/2,a,l,a*.21),n.fill()},e=document.createElement("canvas");e.width=256,e.height=512;let n=e.getContext("2d");s(128,256,148,342,.68,13),s(128,256,147,343,.91,4);for(let r of[52,204])for(let o of[149,363])s(r,o,28,46,.99,3);Xh=new Xe(e)}let t=new jt({map:Xh,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2});Ht(i,new pe(3.3,6.6),t,0,.033,0).rotation.x=-Math.PI/2}function Ud(i,t,e,n=[0,0,0,0,0,0]){let s=new Yt,r=new Yt,o=[];s.add(r);let[a,l,,c]=n,h=(L,U=.45,z=.12)=>new Ve({color:L,roughness:U,metalness:z,side:re}),f=new po({color:ri[t],roughness:.185,metalness:.55,clearcoat:.96,clearcoatRoughness:.088,side:re}),p=h(595487,.095,.54),d=h(1054241),g=h(921620,.91),v=h([12897493,4277842,14190160,16764231,14409963,7653887,14559302,2023588,16750190,16252159,15314262,1513249][a],.2,.67),m=h(5727339,.5,.6);Ld(f,e,!1,i,l),Ld(p,e,!0,i),p.transparent=!0,p.depthWrite=!1,p.opacity=.39,p.forceSinglePass=!0;let u=jf(i,ri[t],n);r.add(u.root),u.root.visible=i!==3;let _=h(1514529,.26,.49),M=h(14651443,.34,.45),y=new jt({color:[15400959,3464191,16757015,13597951,6684606,16742307,16774239,16750960,10205439][c]}),x=new jt({color:16721208});a||v.color.set([7897228,16448250,4539204,13867617,11893057,4542814,12832466,2634561,14733207,14267776,2238261,14542831][i]),i===1&&!a&&(v.metalness=.21);let b=Dd({body:r,root:s,wheels:o,index:i,enamel:f,glass:p,trim:d,tyre:g,rim:v,disc:m,lip:_,brass:M,led:y,red:x,mat:h,kit:n}),[w,E,S,T,R]=[[.711,.31,2.247,.095,1.34],[.094,.311,2.07,.074,1],[.111,.481,2.517,.09,1],[.702,.259,2.163,.067,1.64],[.799,.333,2.5,.061,1],[.11,.516,2.34,.095,1],[.693,.301,2.39,.084,1],[.687,.366,2.35,.084,1],[.141,.433,2.49,.084,1],[.663,.279,2.448,.084,1],[.714,.381,2.27,.084,1],[.33,.345,2.547,.084,1]][i];for(let L of[-1,1]){for(let[F,$,Y]of[[m,T,0],[_,T*.82,.004]])Ht(r,new Pe($,.006,6,32),F,L*w,E,S+Y).scale.x=R;let U=[.36,.43,.52,.39,.42,.46,.36,.35,.54,.34,.431,.535][i],z=i===4?.265:.142;for(let F of[U,U+.122]){let $=q(r,_,L*F,z,S-.395,.026,.109,.66,.01);$.rotation.x=-.13,q(r,m,L*F,z-.011,S-.068,.028,.088,.013).rotation.x=-.13}}be(r);let C=Ad(r,f,p,_,m,o);A2(s),s.traverse(L=>{L.isMesh&&!L.material.transparent&&(L.receiveShadow=!0)});let N=i===11&&!n[2]?new Yt:null;if(N){r.add(N),N.position.set(0,.826,2.18),q(N,_,0,.035,.123,1.873,.052,.304,.021),q(N,x,0,.045,.282,.721,.014,.012);for(let L of[-1,1])q(N,_,L*.9,.075,.12,.028,.102,.309,.01)}let D=C2(r,b,y.color);return{root:s,body:r,wheels:o,cabin:u.root,red:x,finish(L,U){u.move(L),C(L,U),N&&(N.rotation.x=-Math.min(1,L.v/38)*(.135+(L.brake?.787:0)))},lightColor:y.color,glow(L,U,z,F,$=0){D(L,U,$),b.indicate(z,F)}}}var qh;function C2(i,t,e){if(!qh){let a=document.createElement("canvas");a.width=a.height=96;let l=a.getContext("2d"),c=l.createRadialGradient(48,48,0,48,48,48);for(let[h,f]of[[0,1],[.12,.75],[.34,.28],[.7,.065],[1,0]])c.addColorStop(h,"rgba(255,255,255,"+f+")");l.fillStyle=c,l.fillRect(0,0,96,96),qh=new Xe(a)}let n=(a,l)=>new ir({map:qh,color:a,opacity:l,transparent:!0,blending:Di,depthWrite:!1}),s=n(e,t.strength),r=n(16717320,.47),o=n(6744831,0);for(let a of[-1,1])for(let[l,c,h,f,p,d]of[[s,...t.head],[r,...t.tail],[o,...t.pipe]]){let g=new eo(l);g.position.set(c*a,h,f),g.scale.set(p,d,1),i.add(g)}return(a,l,c)=>{s.opacity=t.strength+.34*c,r.opacity=a?1:.44+.28*c,o.opacity=l>0?.96:0}}var Ts=[126],Qn=i=>i%2?1:-1,R2=[[[350,399],[788,844]],[[430,527],[1086,1160]],[[312,422],[658,802],[1172,1332]],[[539,698],[1190,1341],[1665,1730]]],I2=[[48,217],[938,1102]];function tl(i,t,e){let n=e?.scene==="span"?I2:e?.gaps??R2[t],s=Math.min(...n.map(([r,o])=>Math.max(r-i,i-o)));return li.smoothstep(s,-12,29)}function kn(i,t,e){return tl(i,t,e)*([1.85,3.1,.85,.48][t]+[.66,1.3,.45,.08][t]*Math.sin(i/Vt*Math.round(Vt*.0075)*2*Math.PI))}function Nd(i,t,e,n,s){let r=Qn(n),o=new Map;function a(h){let f=2*Math.PI*h/Vt,p=kn(h,n,s),d=tl(h,n,s),g=.68*Math.sin(39*f)+.28*Math.cos(75*f),v=(x,b)=>e(h,r*x,b),m=11.9+g,u=[e(h,-r*8.12,-.06),e(h,-r*7.34,-.016),v(7.34,-.016),v(8.12,-.06),v(m,-.21),v(m+.17,p),v(14,p-.04)],_=Fi(h,n),M=([6,10,21,0][n]+[3,6,12,0][n]*Math.sin(f*5)+(n===3?.3:2.35)*Math.sin(17*f)+1.1*Math.cos(58*f)+g)*d;for(let x=1;x<=7;x++){let b=.49*Math.sin(117*f+x)+.82*Math.sin(f*39+x*.3),w=[0,.09,.24,.29,.56,.61,.94,1][x];u.push(v(14+x*1.28+b,p-.04+w*M*(_+(1-_)*li.smoothstep(x,5,7))+b*.5))}let y=u.at(-1).y-e(h).y;for(let x=1;x<=4;x++){let b=y-(y+e(h).y+6)*[0,.17,.52,.79,1][x];u.push(v(22.9+x*1.14+1.04*Math.sin(f*36+x)+g,b+Math.sin(77*f+x)*.92))}if(d<1)for(let x=4;x<u.length;x++){let b=v(8.11+(x-4)*.067,-1.65);b.y=Math.min(b.y,-5.3),u[x].lerp(b,1-d)}return u}function l(h,f,p,d,g,v,m,u,_,M){o.has(h)||o.set(h,{pos:[],uv:[]});let{pos:y,uv:x}=o.get(h);for(let b of[f,p,d,p,g,d])y.push(b.x,b.y,b.z);if(M)for(let b of[f,p,d,p,g,d])x.push(b===f||b===p?v:m,b.y/M+(b===f||b===d?u:_));else x.push(v,u,v,_,m,u,v,_,m,_,m,u)}let c=a(0);for(let h=0;h<Vt;h+=2){let f=a(h+2);for(let p=0;p<c.length-1;p++){if(p===1)continue;let d=p>=6&&n!==3,g=p===4||p>4&&n===3,v=g?"stone":d?n===2?"sandstone":"granite":"ground",m=d?n===2?27:13:g?4:5,u=d?(p-6)*.06:0,_=d?.06:g?.024:.73;l(v,c[p],c[p+1],f[p],f[p+1],h/m,(h+2)/m,u,u+_,d||g?m:0)}c=f}for(let[h,{pos:f,uv:p}]of o){let d=t[h];d.wrapS=d.wrapT=$s,d.anisotropy=4;let g=new le;g.setAttribute("position",new Qt(f,3)),g.setAttribute("uv",new Qt(p,2)),g.computeVertexNormals();let v=new nn({map:d,side:re,color:h==="ground"?[12571020,12570013,16759698,7829381][n]:16777215});h==="ground"&&(v.onBeforeCompile=u=>{u.fragmentShader=u.fragmentShader.replace("#include <map_fragment>",`
       vec3 grass=texture2D(map,vMapUv).rgb;
       vec3 soil=texture2D(map,vMapUv.yx*2.7+.45).rgb;
       float dry=smoothstep(.015,.26,texture2D(map,vMapUv*.29).r);
       diffuseColor.rgb*=mix(grass,soil,.28)*mix(vec3(.76,.88,.65),vec3(1.22,1.,.88),dry);
      `)}),(h==="granite"||h==="sandstone")&&(v.onBeforeCompile=u=>{u.fragmentShader=u.fragmentShader.replace("#include <map_fragment>",`
        vec2 uvRock=vMapUv;
        float mask=texture2D(map,uvRock*.41+.17).r;
        vec3 fine=texture2D(map,uvRock*1.13+mask*.09).rgb;
        vec3 coarse=texture2D(map,uvRock*vec2(-.61,.74)+.28).rgb;
        diffuseColor.rgb*=mix(fine,coarse,clamp(mask*2.4,.07,.77))*(.81+mask*.84);
        `)});let m=Ht(i,g,v);m.castShadow=m.receiveShadow=!0}}var Fd=[[44,72,156,246,275,463,567,681,758,889,981,1035,1144],[56,135,265,365,565,736,853,989,1197,1366],[51,82,284,447,537,851,955,1067,1126,1390,1552],[36,64,92,163,261,291,321,373,456,739,817,868,928,958,1037,1138,1164,1368,1440,1470,1543,1631,1755]];function Fi(i,t){let e=Math.min(...Fd[t].map(n=>Math.min(Math.abs(i-n),Vt-Math.abs(i-n))));return li.smoothstep(e,10,24)}function Bd(i,t,e,n,s,r,o){let a=s(2303788),l=s(5847080),c=s(15722452),h=_=>new jt({color:_,side:re}),f=h(16186111),p=h(16762232),d=new Ve({color:3232617,roughness:.14,metalness:.66,side:re});d.onBeforeCompile=_=>{var M;_.uniforms.dusk=(M=i.userData).lamps??(M.lamps={value:0}),_.vertexShader=`varying vec3 panePos;
`+_.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
panePos=position;`),_.fragmentShader=`uniform float dusk;varying vec3 panePos;
`+_.fragmentShader.replace("#include <opaque_fragment>",`
      float blind=sin(52.*panePos.y);
      float room=step(.37,fract(sin(dot(floor(panePos.xz*.25),vec2(12.99,17.52)))*12351.));
      outgoingLight+=vec3(1.,.59,.185)*smoothstep(.15,.84,dusk)*(.17+.83*room)*(.69+.15*blind);
      #include <opaque_fragment>`)};let g=[],v=r[["villa","lodge","workshop","warehouse"][e]];v.anisotropy=8;function m(_,M,y,x,b,w=e){let E=new Yt;E.position.copy(_),E.rotation.y=M,E.updateMatrix();let S=new Nn(y,x,b);S.translate(0,x/2,0),S.applyMatrix4(E.matrix),g.push(S);let T=[s(10044712),s(5328716),s(7879463),a][w];if(q(E,s(7234392),0,-1.36,0,y+.3,2.76,b+.32),q(E,a,0,x,0,y+.53,.26,b+.72),w<2){let D=w===1?.46:.22,L=y/2*Math.tan(D),U=new le().setFromPoints([pt(-y/2,x,0),pt(0,x+L,0),pt(y/2,x,0)]);U.computeVertexNormals();for(let z of[-1,1])Ht(E,U.clone(),w?l:c,0,0,z*b/2),q(E,T,z*y*.25,x+L*.5,0,(y*.5+1.2)/Math.cos(D),.32,b+1.5).rotation.z=-z*D,q(E,w?l:c,z*y*.25,x+L*.5,b/2+.76,(y*.5+1.2)/Math.cos(D),.22,.16).rotation.z=-z*D;q(E,s(7955541),-y*.29,x+L*.5,0,.92,L+1.6,.93)}let R=w===2?x*.68:x*.49,C=[c,l,a,a][w];q(E,C,0,R,b/2+.56,y+.6,.21,1.43);for(let D=0;D<=4;D++){let L=(D/4-.5)*y;q(E,C,L,R/2,b/2+1,.18,R,.18),w===3&&q(E,p,L,R*.69,b/2+1.12,.21,.47,.16)}if(w<2){for(let D=-9;D<=9;D++)q(E,C,y*D/19,R+.52,b/2+1.21,.069,1.01,.07);for(let D=-1;D<=1;D++){let L=q(E,w===0?c:l,D*y*.329,x*.88,b/2+.51,y*.276,.11,1.08);L.rotation.x=.23}}else for(let D=-2;D<=2;D++)q(E,w===3?p:a,D*y*.219,R-.25,b/2+1.17,1.28,.072,.32);if(w<2)for(let D of[.41,.97])q(E,a,0,R+D,b/2+1.23,y,.063,.07);w===3&&q(E,p,0,x-.27,b/2+.1,y,.072,.1);let N=s(8425883);for(let D of[-1,0,1]){let L=D*y*.316,U=R*.465,z=b*.5;q(E,d,L,U,z+.045,y*.256,R*.722,.076);for(let F of[-1,0,1])q(E,C,L+F*y*.128,U,z+.116,.084,R*.74,.102);for(let F of[.11,.69,.83])q(E,C,L,R*F,z+.13,y*.265,.074,.15);q(E,c,L,.12,z+.23,y*.27,.19,.48),D||q(E,N,L+.14,U,z+.207,.043,.45,.041)}for(let D of[-1,1]){q(E,N,D*(y*.5-.33),x*.498,b*.5+.244,.115,x,.126);for(let L=1;L<4;L++)q(E,C,D*(y*.5-.33),L*x*.24,b*.5+.244,.165,.078,.159);if(w>=2){q(E,N,D*y*.22,x+.49,0,1.8,.79,1.68);for(let L=0;L<6;L++)q(E,a,D*y*.22,x+.23+L*.102,.85,1.63,.048,.067)}}ad(E,w,y,x,b,R,s,p,f,o);for(let D of[...E.children])D.applyMatrix4(E.matrix),t.add(D)}for(let _ of Fd[e]){if(jn(o,_,12))continue;let M=Qn(e),y=n(_,-M).sub(n(_)),x=n(_,M*(18.25+Math.cos(_)*.68),kn(_,e,o)-.13);if(m(x,Math.atan2(y.x,y.z),[17,13,20,21][e]+2*Math.sin(_),[8,7,6,10][e]+Math.sin(_*3),8.5+Math.sin(_*1.6)),_%3!==0){let b=n(_+3,M*23,kn(_,e,o)+[3.7,3,1,6.7][e]);m(b,Math.atan2(y.x,y.z)+.16*Math.cos(_),[13,10,12,15][e],e===3?10+5*Math.sin(_):4.9,6.6)}}if(e===0&&o?.biome==null)for(let _ of Ts){let M=n(_-7,34,.33);m(M,_*.31,7.2,3.9,5)}let u=Ht(i,Jc(g),e===3?new jt({map:v}):new nn({map:v,emissive:2369322,emissiveMap:v}));if(u.castShadow=u.receiveShadow=!0,o?.biome!=null&&Ed(t,o.scene,n,s),e===1&&o?.biome==null){let _=[];for(let M of[115,365,739,1015,1355]){let y=n(M-27,-39,14),x=n(M+11,14,22);for(let b of[y,x])Zt(t,a,pt(b.x,-5,b.z),b,.41,8,.23),q(t,a,b.x,b.y,b.z,1,1,5);for(let b of[-2,2]){let w=y.clone().add(pt(0,0,b)),E=x.clone().add(pt(0,0,b));Zt(t,a,w,E,.048,5),_.push({at:S=>w.clone().lerp(E,S),heading:Math.atan2(w.z-E.z,E.x-w.x)})}}jc(t,_,s)}if(e===3){let _=s(5265510),M=[];for(let E=0;E<Vt;E+=20){if(jn(o,E))continue;let S=E%40===0,T=S?-7.99:8.14,R=n(E,T,-.23),C=n(E,T,S?9.3:5.2);Zt(t,_,R,C,.126,8,.081),M.push([C,S]);let N=new Yt;N.position.copy(C);let D=n(E-1).sub(n(E));if(N.rotation.y=Math.atan2(D.x,D.z)+(S?.63:-.8),N.rotation.x=.37,S){q(N,a,0,0,0,1.96,1.23,.19);for(let L=-2;L<3;L++)for(let U=-1;U<2;U++)q(N,f,L*.38,U*.39,.109,.315,.323,.06)}else q(N,_,0,0,0,.62,.14,.59),q(N,p,0,-.3,0,.39,.57,.38);N.updateMatrix();for(let L of[...N.children])L.applyMatrix4(N.matrix),t.add(L)}let y=new $e({transparent:!0,depthWrite:!1,blending:Di,vertexShader:`varying vec2 offset;varying vec3 tint;
      void main(){
        offset=uv-.5;tint=instanceColor;
        vec4 centre=viewMatrix*instanceMatrix[3];
        centre.xy+=position.xy*instanceMatrix[0].x;
        centre.z+=.57;
        gl_Position=projectionMatrix*centre;
      }`,fragmentShader:`varying vec2 offset;varying vec3 tint;
      void main(){
        float r=length(offset);
        float v=exp(-r*r*44.)*.28+exp(-r*r*210.)*.68;
        gl_FragColor=vec4(tint,v);
      }`}),x=new ln(new pe,y,M.length);M.forEach(([E,S],T)=>{x.setMatrixAt(T,new ae().makeScale(S?9:5,1,1).setPosition(E)),x.setColorAt(T,new Ut(S?13098239:16759915))}),i.add(x);let b=n(162,0,12),w=(E,S,T=0)=>b.clone().add(pt(E,S,T));q(t,_,...b.toArray(),527,2,12);for(let E of[-5.7,5.7]){Zt(t,f,w(-263,1,E),w(263,1,E),.13);for(let S of[-72,52,180,-199]){let T=w(S,39,E*.28);Zt(t,c,w(S,0,E),T,1.71,8,.74),Zt(t,f,w(S,0,E+Math.sign(E)*1.47),T,.19,6),Zt(t,_,w(S,-31,E),w(S,-.75,E),2.12);for(let R=1;R<=8;R++)for(let C of[-1,1])Zt(t,f,w(S,21+2*R,E*.33),w(S+C*(7+7*R),1,E),.086,4)}}}}function P2(i){let t=[],e=[],n=(o,a,l,c)=>[a*Math.cos(o)-c*Math.sin(o),l,a*Math.sin(o)+c*Math.cos(o)];function s(o,a,l,c){for(let h of[o,a,l]){t.push(...h);let f=(.39+.85*h[1])*c;e.push(f,f,f*.89)}}for(let o=0;o<(i?36:22);o++){let a=o*2.39996,l=Math.sqrt((o+.5)/(i?36:22)),c=.98-.48*l+.21*Math.sin(a*4),h=i?.075:.028,f=n(a,l*.27,0,0),p=n(a,l*.56,c*.67,h),d=n(a,l*.52,c*.71,0),g=n(a,l*.56,c*.67,-h),v=n(a,l*.94,c,0);s(f,p,d,.84),s(f,d,g,1.11),s(d,p,v,.98),s(d,v,g,1.23)}let r=new le;return r.setAttribute("position",new Qt(t,3)),r.setAttribute("color",new Qt(e,3)),r.computeVertexNormals(),r}function el(i,t,e){let n=i.onBeforeCompile,s=i.customProgramCacheKey();i.customProgramCacheKey=()=>s+"-gust-"+e,i.onBeforeCompile=function(r,o){n.call(this,r,o),r.uniforms.gust=t,r.vertexShader=`uniform float gust;
`+r.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   float phase=dot(instanceMatrix[3].xz,vec2(.24,.087));
   float tipWeight=${e<.1?"pow(clamp(position.y+.5,0.,1.),2.)":"position.y*position.y"};
   transformed.x+=${e.toFixed(3)}*tipWeight*(sin(phase+gust*1.74)+.37*sin(gust*3.73+phase*2.));
   `)}}function Od(i,t,e,n,s){let r=[],o=[],a=[[9020738,5797684,10008151],[10130734,7967319,11501864],[13935445,9663545,9998413],[3302994,3561539,4549462]][e];for(let l=0;l<Vt;l+=2){if(jn(n,l)||kn(l,e,n)<.39)continue;let c=Math.sin(l*.173)+.42*Math.cos(l*3.7);if(!(c<-.67))for(let h=0;h<3;h++){let f=l*1.761+h*2.38,p=h===2,d=(p?.97:.57)+.24*c+.14*Math.sin(f),g=Qn(e)*((p?9.85:8.84)+.3*Math.sin(f*3)),v=new ae().makeRotationY(f);v.scale(new O(d*(p?.95:.72),d*1.32,d*.76)),v.setPosition(t(l+h*.68,g,-.11)),(p?o:r).push([v,new Ut(a[(l+h)%3]).multiplyScalar(.83+.21*Math.cos(f))])}}for(let l of[r,o]){if(!l.length)continue;let c=new nn({vertexColors:!0,side:re});el(c,s,.175);let h=new ln(P2(l===o),c,l.length);l.forEach(([f,p],d)=>{h.setMatrixAt(d,f),h.setColorAt(d,p)}),h.name=l===o?"Roadside shrubs":"Grass",h.receiveShadow=!0,i.add(h)}}function kd(i,t,e,n,s){let r=[],o=[],a=[[16765826,16744814,16774111],[16036163,16046712,14970171],[16113303,14981192,15188858],[12298476,7570877,8435136]][e];function l(d,g,v,m){r.push(...d,...g,...v);for(let u of[.65,1,.86])o.push(...new Ut(m).multiplyScalar(u).toArray())}for(let d=0;d<10;d++){let g=.75*Math.cos(2.4*d),v=.52*Math.sin(3.8*d),m=.56+.36*Math.sin(d*1.3)**2,u=[g,m,v],_=[g+.18,m*.78,v+.05];l([g-.02,0,v],[g+.025,0,v],u,5862203),l([g,m*.34,v],_,[g+.06,m*.52,v+.04],9019461);let M=(y,x,b)=>[g+Math.cos(y)*x,m+b,v+Math.sin(y)*x];for(let y=0;y<5;y++){let x=y*1.257+d;l(u,M(x,.087,.03),M(x+.91,.102,.058),a[d%3]),l(u,M(x+.91,.102,.058),M(x+.35,.069,.096),a[(d+1)%3])}}let c=new le;c.setAttribute("position",new Qt(r,3)),c.setAttribute("color",new Qt(o,3)),c.computeVertexNormals();let h=new nn({side:re,vertexColors:!0});el(h,s,.14);let f=[];for(let d=7;d<Vt-3;d+=4)if(!(jn(n,d)||kn(d,e,n)<.45||Math.sin(.172*d)+Math.cos(.059*d)<(e===2?.56:0)))for(let g=0;g<3;g++){let v=d*1.237+g*1.72,m=new ae().makeRotationY(v);m.scale(new O(.82,1.16+.28*Math.sin(v),.76)),m.setPosition(t(d+g*1.18,Qn(e)*(9.35+.64*Math.cos(v)),-.14)),f.push(m)}if(!f.length){c.dispose(),h.dispose();return}let p=new ln(c,h,f.length);p.name="Wildflowers",p.receiveShadow=!0,f.forEach((d,g)=>p.setMatrixAt(g,d)),i.add(p)}function zd(i,t,e,n,s,r){let o=[],a=[],l=[],c=pt(0,1,0),h=Qn(n),f=17475+n,p=()=>(f=Math.imul(1664525,f)+1013904223>>>0)/4294967296,d=(R,C)=>R+p()*(C-R);function g(R,C,N,D,L){R.push([new ae().compose(C,D,N),L])}let v=R=>new pn().setFromAxisAngle(c,R);function m(R,C,N){let D=C.clone().sub(R);g(o,R.clone().lerp(C,.5),pt(N,D.length()+.04,N),new pn().setFromUnitVectors(c,D.normalize()),new Ut(5849397).multiplyScalar(d(.69,1.35)))}function u(R,C,N,D,L){for(let U of[D,D+1.571])g(a,R,pt(C,N,1),v(U),L)}function _(R,C,N,D){let L=e(R,C,N),U=e(R,0,N).sub(L).normalize(),z=($,Y=0)=>L.clone().addScaledVector(U,Y).addScaledVector(c,$*D),F=new Ut([13886127,13885899,16766110,10060904][n]).multiplyScalar(d(.58,1.08));if(n===1){m(L,z(.91),.02*D);for(let $=0;$<9;$++){let Y=R+$*2.4,it=.24+.064*$,dt=z(it-.045).addScaledVector(pt(Math.sin(Y),0,Math.cos(Y)),Math.min(Math.abs(C)-7.47,D*(.22-.015*$)));m(z(it),dt,D*(.007-$*44e-5)),u(dt,D*(.25-$*.013),D*.174,Y,F.clone().multiplyScalar(.8+.042*$))}u(z(.5),D*.57,D,p()*3,F)}else{let $=z(.26,.48);m(L,$,.037*D);for(let Y=0;Y<5;Y++){let it=Y*2.4+R,dt=pt(Math.cos(it),0,Math.sin(it)),It=z(d(.42,.54),.74).addScaledVector(dt,D*.145),Dt=z(d(.54,.73),.93).addScaledVector(dt,D*.255);m($,It,D*.022),m(It,Dt,D*.013);let Ft=Dt.clone().addScaledVector(pt(-dt.z,.53,dt.x),D*.123);m(It,Ft,D*.007),u(Ft,D*.274,D*.192,it+1.23,F.clone().multiplyScalar(1.21)),u(Dt,D*d(.47,.65),D*d(.42,.62),it,F.clone().multiplyScalar(d(.79,1.1)))}}s.push([R,C,D*.7,D*.46])}function M(R,C,N){let D=v(p()*6.28);D.multiply(new pn().setFromAxisAngle(pt(0,0,1),d(-.52,.52))),g(l,R,pt(C,N,C*d(.64,1.14)),D,new Ut(n===2?16763813:15064528).multiplyScalar(d(.56,1.14)))}for(let R=0;R<Vt;R+=4){if(jn(r,R))continue;let C=kn(R,n,r);if(!(C<.37)&&(n===1?(R%24===0&&Fi(R,n)>.42&&_(R,10.9,-.46,d(9,14)),R%12===0&&Fi(R,n)>.28&&_(R,22,C+d(-2,0),d(14,21)),R%84===8&&_(R,-8.05,-.68,d(8,13))):(n===0&&R%44===8||n===2&&R%40===0||n===3&&R%40===8)&&_(R,h*d(9.85,10.7),-.25,n===2?d(6,9):d(9.8,13.8)),n!==3&&p()>.26)){let N=d(.35,1.32);M(e(R,h*(9.69+.6*p()),-.27),N,N*d(.6,1.21)),Fi(R,n)>.4&&(M(e(R+1,h*14,C-.2),d(1.62,3.12),d(.91,3.3)),M(e(R+2,h*11.68,-.36),d(.62,1.26),d(.72,1.79)))}}if(n===0&&r?.biome==null)for(let R of[...Ts,442,878]){let C=e(R,34);for(let N=0;N<48;N++){let D=2.4*N,L=d(7,15.8);M(pt(C.x+L*Math.cos(D),-3.85,C.z+L*.84*Math.sin(D)),d(2.7,4.4),d(2.1,4.4)+(16-L)*.47)}}function y(R,C,N){let D=new ln(C,N,R.length);R.forEach(([L,U],z)=>{D.setMatrixAt(z,L),D.setColorAt(z,U)}),D.castShadow=!0,D.receiveShadow=!0,i.add(D)}for(let R=6;R<Vt;R+=8){if(jn(r,R,4)||kn(R,n,r)<.5||Fi(R,n)<.15)continue;let C=R+d(-1.4,1.4),N=e(C,h*d(8.5,9.6),.05),D=new Ut([9025384,9743478,12887666,8558704][n]);r?.scene==="ember"&&D.set(15505724);for(let L=0;L<3;L++){let U=N.clone().add(pt(d(-.49,.49),d(.1,.74),d(-.62,.62)));u(U,d(1.35,2.41),d(1.23,2.62),d(0,3.14),D.clone().multiplyScalar(d(.64,1.23)))}R%32===6&&n!==3&&Fi(R,n)>.4&&_(C,h*d(12.3,14.2),kn(C,n,r)*.57-.5,d(5.25,8.2))}let x=new nn;x.onBeforeCompile=R=>{R.vertexShader=`varying vec3 localBark;
`+R.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
localBark=position;`),R.fragmentShader=`varying vec3 localBark;
`+R.fragmentShader.replace("#include <color_fragment>",`
     #include <color_fragment>
     float theta=atan(localBark.x,localBark.z);
     float groove=sin(theta*27.+1.23*sin(localBark.y*15.+theta*3.));
     diffuseColor.rgb*=.86+.17*groove+.088*sin(theta*77.+localBark.y*17.)+.25*localBark.y;
   `)},y(o,new bn(.56,1,1,9),x);let b=new pe(1,1,2,3),w=b.attributes.uv,E=[.315,0,.36,.315][n];for(let R=0;R<w.count;R++)w.setY(R,E+(1-E)*w.getY(R));let S=new jt({map:t[["plane","fir","juniper","plane"][n]],side:re,alphaTest:.46,alphaToCoverage:!0});S.onBeforeCompile=R=>{var C;R.uniforms.evening=(C=i.userData).lamps??(C.lamps={value:0}),R.fragmentShader=`uniform float evening;
`+R.fragmentShader.replace("#include <alphatest_fragment>",`
      float feather=smoothstep(.0,.19,(vMapUv.y-${E.toFixed(3)})/(1.-${E.toFixed(3)}));
      vec2 ellipse=vec2(vMapUv.x-.5,(vMapUv.y-(.5+.5*${E.toFixed(3)}))/(1.-${E.toFixed(3)}));
      float edge=length(ellipse)+.11*(.21-diffuseColor.g)+.026*sin(vMapUv.x*62.);
      diffuseColor.a*=feather*${n===1?"1.":"(1.-smoothstep(.4,.55,edge))"};
      float crown=smoothstep(.2,.92,vMapUv.y);
      diffuseColor.rgb*=.45+.67*crown;
      diffuseColor.rgb*=mix(vec3(1.),vec3(.38,.49,.73),evening);
      diffuseColor.rgb+=vec3(.092,.075,.018)*crown*(1.-evening)*smoothstep(.29,.62,diffuseColor.g);
      #include <alphatest_fragment>`)};let T=i.userData.gust={value:0};if(el(S,T,.022),y(a,b,S),Od(i,e,n,r,T),kd(i,e,n,r,T),l.length){let R=new ho(1,1),C=R.attributes.position;for(let N=0;N<C.count;N++){let D=C.getX(N),L=C.getY(N),U=C.getZ(N),z=1+.16*Math.sin(5*D+2*L)*Math.cos(U*8);C.setXYZ(N,D*z,Math.min(.69,L*z),U*z)}R.computeVertexNormals(),y(l,R,new nn({map:t.granite||t.sandstone}))}}async function Vd(i,t){let e=[["bay","port","palm","bush","plane","flowers","villa","granite"],["alps","fir","lodge","granite"],["mesa","workshop","juniper","yucca","sandstone"],["night","warehouse","plane"]][i];t?.biome!=null&&e.splice(0,i===0?2:1,t.expanse?"expanse":"horizons"),e.push("track","stone","ground");let n=new go;return Object.fromEntries(await Promise.all(e.map(async s=>{let r=await n.loadAsync("art/gp-"+s+".webp");return r.colorSpace=Ee,[s,r]})))}function Gd(i,t,e){let n=document.createElement("canvas");n.width=4096,n.height=2048;let s=n.getContext("2d"),r=s.createLinearGradient(0,0,0,2048);for(let[d,g]of[[0,"#12356e"],[.27,"#2272c4"],[.5,"#e8fbff"],[.52,"#1783a8"],[.7,"#244561"],[1,"#282936"]])r.addColorStop(d,g);s.fillStyle=e===3?"#100f39":r,s.fillRect(0,0,4096,2048);function o(d,g,v,m,u){let _=document.createElement("canvas");_.width=2144,_.height=m;let M=_.getContext("2d");e===3&&(M.filter="saturate(.52) hue-rotate(-9deg)"),e===2&&(M.filter="saturate(.81)"),M.drawImage(d,0,0,2144,m),M.filter="none",M.globalCompositeOperation="destination-in";let y=M.createLinearGradient(0,0,0,m);for(let[x,b]of[[0,"transparent"],[.105,"black"],[.91,"black"],[1,"transparent"]])y.addColorStop(x,b);if(M.fillStyle=y,M.fillRect(0,0,2144,m),u){let x=M.createLinearGradient(0,0,2144,0);for(let[b,w]of[[0,"transparent"],[.044,"black"],[.956,"black"],[1,"transparent"]])x.addColorStop(b,w);M.fillStyle=x,M.fillRect(0,0,2144,m)}for(let x of[-4096,0,4096])s.drawImage(_,g+x,1024-m*v)}if(t.horizons||t.expanse){let d=(t.expanse??t.horizons).image,g=document.createElement("canvas"),v=[[2,308],[316,307],[630,306],[943,308]][e];g.width=d.width,g.height=v[1];let m=g.getContext("2d");m.drawImage(d,0,v[0],d.width,v[1],0,0,d.width,v[1]);let u=t.expanse?[.832,.85,.847,.66][e]:[.847,.89,.88,.812][e],_=[389,408,423,428][e];o(g,-48,u,_,!1),m.translate(g.width,0),m.scale(-1,1),m.drawImage(d,0,v[0],d.width,v[1],0,0,d.width,v[1]),o(g,2e3,u,_,!0)}else if(e){let d=[null,t.alps,t.mesa,t.night][e].image,g=[0,.7,.706,.64][e],v=document.createElement("canvas");v.width=d.width,v.height=d.height;let m=v.getContext("2d");m.translate(d.width,0),m.scale(-1,1),m.drawImage(d,0,0);let u=[0,424,452,472][e];for(let _ of[-390,1658,3706])s.save(),s.translate(_,0),s.scale(.5,1),o(d,-48,g,u,!1),o(v,2e3,g,u,!0),s.restore();e===3&&(s.fillStyle="rgba(3,12,29,.29)",s.fillRect(0,0,4096,2048))}else o(t.port.image,-48,.715,619,!1),o(t.bay.image,2e3,.627,647,!0);let a=new Xe(n);a.colorSpace=Ee;let l=Ht(i,new $n(610,88,44),new jt({side:sn,map:a,depthWrite:!1,fog:!1}));l.renderOrder=-100;let c=document.createElement("canvas");c.width=1024,c.height=512;let h=c.getContext("2d");h.drawImage(n,0,0,1024,512);let f=h.createLinearGradient(0,260,0,512);f.addColorStop(0,"#393a41"),f.addColorStop(.21,"#202329"),f.addColorStop(1,"#14161c"),h.fillStyle=f,h.fillRect(0,260,1024,252),h.fillStyle="#fff8da",h.fillRect(0,259,1024,2);let p=new Xe(c);return p.colorSpace=Ee,p.mapping=ar,i.environment=p,i.environmentIntensity=e===3?.98:1.52,l}function Hd(i,t,e,n){i.wrapS=i.wrapT=Zi,i.anisotropy=Math.min(8,t.capabilities.getMaxAnisotropy());let s=new Ve({map:i,color:[14866384,12960447,12498089,4737876][e],roughness:e===3?.27:.83,metalness:.03,side:re}),r=Array.from({length:4},()=>new ye);return s.userData.shadows=r.map(()=>new ye),s.userData.beams=r,s.userData.tints=r.map(()=>new Ut),s.customProgramCacheKey=()=>e===3?"night-asphalt":"day-asphalt",s.onBeforeCompile=o=>{o.vertexShader=`attribute float apex; varying float lineX;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
lineX=apex;`),o.fragmentShader=`varying float lineX;
`+o.fragmentShader,gr(o,n),o.uniforms.harbour={value:n},o.uniforms.beams={value:r},o.uniforms.tints={value:s.userData.tints},o.fragmentShader=`uniform float skyTime;uniform sampler2D harbour; uniform vec4 beams[4];uniform vec3 tints[4];
`+o.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
       // Broken highlights from the quay lamps and the lit warehouse frontage.
       float shimmer=clamp(.38+4.5*(grain.r-.065)+1.6*(cloudy-.08),.05,1.);
       if(wet>0. || ${e===3?"true":"false"}){
       float pool=wet*smoothstep(.23,.89,.51*sin(.168*d+sin(x*.83))+.32*cos(x*2.18-d*.24)+.17*sin(x*4.7+d*.42)+.21*smoothstep(3.5,5.4,abs(x)));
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
       totalEmissiveRadiance+=skyGrade(city)*(${e===3?"1.":".34"}+.22*wet)*(.19+.82*shimmer+.61*pool)*(1.-smoothstep(.09,.6,abs(reflected.y)));
       diffuseColor.rgb*=1.-wet*.42;
       }
       ${e===3?`float ripple=(grain.g-.08)*3.5;
       float span=mod(d+20.,40.)-20.;
       float ice=exp(-.013*span*span);
       float amber=exp(-.014*(abs(span)-20.)*(abs(span)-20.));
       float coldBand=abs(x+3.6+ripple+.65*sin(d*.09));
       float warmBand=abs(x-3.5+ripple*.75+.42*sin(d*.17));
       totalEmissiveRadiance+=shimmer*(
        vec3(.72,.84,1.)*ice*(.042+1.9*exp(-3.6*coldBand))+
        vec3(1.,.66,.28)*amber*(.025+1.4*exp(-3.5*warmBand)));
       `:""}
       for(int i=0;i<4;i++){
        vec4 car=beams[i];
        float ahead=mod(vMapUv.y-car.y+${Vt.toFixed(1)}+30.,${Vt.toFixed(1)})-30.;
        float sideway=abs(vMapUv.x-car.x);
        float cone=1.-smoothstep(.25,.92+max(0.,ahead)*.22,abs(sideway-.65));
        float light=cone*smoothstep(2.,4.,ahead)*(1.-smoothstep(5.,28.,ahead));
        float tail=(1.-smoothstep(0.,.84,abs(sideway-.68)))*smoothstep(-8.,-2.1,ahead)*(1.-smoothstep(-2.1,-1.,ahead));
        totalEmissiveRadiance+=car.z*(tints[i]*.185*light+vec3(.63,.008,.001)*tail*car.w*shimmer);
       }
     `),o.fragmentShader=o.fragmentShader.replace("#include <map_fragment>",`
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
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.84,.85,.82)*(.52+3.*grain.r),paint*clamp(.49+2.8*cloudy+striping,0.,1.));
  `),hd(o,s),bd(o,s,e)},s}function Wd(i,t,e){let n=new jt({color:1146780,fog:!1}),s={value:0};n.onBeforeCompile=o=>{gr(o,e),o.uniforms.waveTime=s,o.uniforms.horizonMap={value:e},o.vertexShader=`uniform float waveTime; varying vec3 coast;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
coast=(modelMatrix*vec4(position,1.)).xyz;float dy=.13*sin(.17*coast.x+.20*coast.z+waveTime*1.3)+.074*cos(.35*coast.z-waveTime*1.7);transformed.z+=dy;coast.y+=dy;`),o.fragmentShader=`varying vec3 coast;uniform float waveTime;uniform sampler2D horizonMap;
`+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   vec2 p=coast.xz;
   float dist=distance(coast,cameraPosition);
   float t=waveTime*.65;
   float swell=sin(.24*p.x+sin(p.y*.31+t)*1.3+t);
   float wave=sin(1.34*p.x+sin(p.y*.64+t)*2.+swell)*sin(p.y*2.84+p.x*.68-t);
   float sun=pow(max(0.,dot(normalize(coast.xz-cameraPosition.xz),vec2(-.981,.194))),22.);
   vec3 nearSea=mix(vec3(.004,.42,.42),vec3(.004,.135,.251),smoothstep(12.,98.,dist));
   diffuseColor.rgb=mix(nearSea,vec3(.045,.25,.49),smoothstep(120.,405.,dist))+
   vec3(.017*swell+.019*wave+(sun+.14)*smoothstep(.79,1.,wave)*1.25)*(1.-smoothstep(45.,160.,dist));
   ${t===3?"diffuseColor.rgb*=vec3(.15,.095,.26);diffuseColor.rgb+=vec3(.045,.014,.090)*pow(max(0.,wave),2.);":t===2?"diffuseColor.rgb=diffuseColor.rgb*vec3(.64,.55,.47)+vec3(.056,.02,.02);":t===1?"diffuseColor.rgb*=vec3(.84,.86,.82);":""}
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
   `)};let r=Ht(i,new pe(1760,1760,236,236),n,155,-4.65,0);return r.rotation.x=-Math.PI/2,s}function Xd(i,t,e,n,s){let r=new Map,o=[];function a(c,h,f,p,d=16777215){r.has(c)||r.set(c,[]),r.get(c).push([h,f,f*p,d])}let l=Qn(n);for(let c=0;c<Vt;c+=4){let h=Math.sin(c*71.31),f=Math.cos(c*4.34),p=kn(c,n,s);if(jn(s,c)||p<.42)continue;let d=Fi(c,n),g=(v,m=0)=>e(c,l*v,m);n===0?(c%24===0&&o.push([c,-9.85,9,3.8]),c%24===0&&a("palm",g(9.85),10.6+h*2,.69),f>-.63&&a(h>0?"flowers":"bush",g(9.2+.67*f,-.25),1.67+.74*h,1.91),c%8===0&&a("bush",g(14,p-.58),2.57+h,1.93)):n===1?(f>.15&&d>.72&&a("fir",g(10.3+.92*h,-.29),10+5*h,.58),c%8===0&&d>.64&&a("fir",g(14.4,p-.84),12+f*6,.64,f>.44?16757051:14544363),h>-.21&&d>.34&&a("fir",g(20,p-.3),14+6*h,.61)):n===2?(c%36===0&&d>.3&&a("juniper",g(10.86,-.13),7+h*2,1.24),f>-.83&&a("yucca",g(9.31+.71*f,-.15),1.7+.52*h,1.61),c%12===4&&a("yucca",g(14,p-.18),2+h,1.5)):c%40===28&&a("plane",g(10,.01),10.4+h*2,1.05,c%40===8?8621718:13343069)}if(n===0&&s?.biome==null)for(let c of Ts){let h=e(c,34,-7);for(let f=0;f<38;f++){let p=.52+.31*Math.cos(f*7.91),d=-7+(h.y+16.6)*Math.sqrt(1-p*p);a("bush",pt(h.x+17*p*Math.cos(f*2.4),d-.85,h.z+15*p*Math.sin(f*2.4)),2.5+.7*Math.sin(f),2)}}if(n===1){let c=Array.from({length:Vt/3|0},(h,f)=>e(f*3));for(let h=0;h<Vt;h+=4)for(let f of[0,1]){let p=Math.sin(h*33.256+f*1.82),d=e(h+f*2,26.5+4*f+1.6*p);if(c.some(v=>(d.x-v.x)**2+(d.z-v.z)**2<121))continue;d.y=f?-5.1:Math.max(-4.9,d.y-4.8);let g=(f?11:17)+4.8*p+3.2*Math.cos(h*.191);a("fir",d,g,.59,p>.77?11969113:f?7902597:10072233)}}for(let[c,h]of r){let f=t[c],p=new jt({map:f,alphaTest:.42,side:re,alphaToCoverage:!0}),d=new ln(new pe,p,h.length),g=new Le;h.forEach(([v,m,u,_],M)=>{g.position.copy(v),g.position.y+=m/2,g.scale.set(M%2?-u:u,m,1),g.rotation.y=M*.57,g.updateMatrix(),d.setMatrixAt(M,g.matrix);let y=.77+.21*(.5+.5*Math.sin(M*47.1));d.setColorAt(M,new Ut(_).multiplyScalar(y))}),d.material.onBeforeCompile=v=>{v.vertexShader=v.vertexShader.replace("#include <project_vertex>",`
    vec3 origin=instanceMatrix[3].xyz;
    vec3 across=normalize(vec3(cameraPosition.z-origin.z,0.,origin.x-cameraPosition.x));
    float flip=determinant(mat3(instanceMatrix))<0.?-1.:1.;
    vec3 world=origin+across*(position.x*length(instanceMatrix[0].xyz)*flip)+vec3(0.,position.y*instanceMatrix[1].y,0.);
    vec4 mvPosition=viewMatrix*vec4(world,1.);
    gl_Position=projectionMatrix*mvPosition;`)},d.castShadow=!0,d.frustumCulled=!1,i.add(d)}return zd(i,t,e,n,o,s),o}function qd(i,t,e){let n=e(16644583),s=e(598851),r=e(16738099),o=e(6648701);for(let[a,l,c]of[[18,-56,1],[127,-72,1.4],[175,-80,.65],[896,-62,.85],[1030,-56,1.1],[772,-96,1.5],[65,56,1.1],[950,63,.82]]){let h=t(a,l);h.y=-4.5;let f=(d,g,v)=>h.clone().add(pt(d,g,v).multiplyScalar(c)),p=new $n(1,16,6);p.scale(4.9*c,.86*c,1.4*c),Ht(i,p,n,h.x,h.y,h.z),Zt(i,o,h,f(0,13,0),.068),Zt(i,s,f(-3.8,.67,0),f(3.8,.67,0),.13),q(i,n,...f(-1,1.03,0).toArray(),c*2.85,.55*c,1.5*c);for(let d of[-1,1]){let g=new le().setFromPoints([f(d*.2,1.6,0),f(d*4.2,1.35,.6),f(d*.2,d>0?10:12.7,0)]);g.computeVertexNormals(),Ht(i,g,d===1?r:n)}}}function Yd(i,t,e,n,s){let r=t(2305853),o=t(10786944),a=t(16381413);for(let l=0;l<32;l++){let c=l*Math.PI/16,h=Math.cos(c),f=Math.sin(c),p=pt(e+h*2.78,n+17.6,s+f*2.78);if(Zt(i,r,p,p.clone().add(pt(0,1.02,0)),.042,4),l%4===0){let g=pt(e+h*1.98,n+17.57,s+f*1.98);Zt(i,r,g,g.clone().add(pt(0,2.78,0)),.102,6)}let d=new ao(1.1+Math.sin(l*49)*.5,1);d.scale(1.53,1.49,1.2),d.rotateZ(l*51.6),Ht(i,d,t([8091500,4672588,7761249,5987929][l%4]),e+h*14.15,-3+.87*Math.sin(l*71),s+f*11.79)}for(let l of[18.15,18.61])Ht(i,new Pe(2.78,.043,4,32),r,e,n+l,s).rotation.x=Math.PI/2;for(let l of[0,3.4,6.8,10.2,13.6,16.98]){let c=3.66-l*.103;if(Zt(i,l===0?o:a,pt(e,n+l,s),pt(e,n+l+.102,s),c,28),!(l>15))for(let h of[0,1,2,3]){let f=h*Math.PI/2+.6,p=q(i,r,e+Math.sin(f)*(c-.2),n+l+1.55,s+Math.cos(f)*(c-.2),.76,1.29,.227);p.rotation.y=f}}Zt(i,a,pt(e,n+22,s),pt(e,n+24.2,s),.071,6)}var Es,Io;function Zd(i,t){Er(i,t);let e=new Ji(_n[i].points.map(f=>pt(...f)),!0);e.arcLengthDivisions=e.points.length*512;let n=Vt/e.getLength(),s=f=>e.getPointAt((f%Vt+Vt)%Vt/Vt).multiplyScalar(n);Es=Array.from({length:Vt*2},(f,p)=>{let d=p*.5,g=s(d+.3).sub(s(d-.3)).normalize(),v=pt(-g.z,0,g.x).normalize();return{pos:s(d),t:g,right:v,up:v.clone().cross(g),q:new pn().setFromRotationMatrix(new ae().makeBasis(v,v.clone().cross(g),g.clone().negate()))}});let r=Es.map(f=>f.pos.x),o=Es.map(f=>f.pos.z),a=Math.min(...r),l=Math.max(...r),c=Math.min(...o),h=Math.max(...o);Io={x:(a+l)/2,z:(c+h)/2,scale:Math.min(250/(l-a),174/(h-c))}}Zd(0,2);function Yh(i){return[150+(i.x-Io.x)*Io.scale,110+(i.z-Io.z)*Io.scale]}function In(i){return Es[(Math.floor(i*2)%Es.length+Es.length)%Es.length]}function Se(i,t=0,e=0){let n=In(i);return n.pos.clone().lerp(In(i+.5).pos,i*2-Math.floor(i*2)).addScaledVector(n.right,t).addScaledVector(n.up,e)}function $d(i){return In(i).t.y}function Sn(i){let t=In(i-4).t,e=In(i+4).t;return(t.x*e.z-t.z*e.x)/8}function D2(i,t,e,n,s,r,o){let a=new Yt;i.add(a);let l=new Map,c=C=>(l.has(C)||l.set(C,new nn({color:C,side:re})),l.get(C)),h=c(16776433),f=c(15743528),p=c(1254977),d=c(16760345),g=[Kc(14735304,t.track),Kc(13316129,t.track)],v=Kc(12567237,t.track,!0),m=new jt({color:n===3?16764554:16729636,side:re}),u=Hd(t.track,e,n,s),_=[],M=[],y=new Map;function x(C,N,D,L,U,z=0,F=z){y.has(C)||y.set(C,[]);let $=y.get(C),Y=Se(N,L,z),it=Se(N,U,F),dt=Se(D,L,z),It=Se(D,U,F);for(let Dt of[Y,it,dt,it,It,dt])$.push(Dt.x,Dt.y,Dt.z)}for(let C=0;C<Vt;C+=2){x(u,C,C+2,-7,7),_.push(-7,C,7,C,-7,C+2,7,C,7,C+2,-7,C+2);let N=U=>3.5*Math.tanh(23*(Sn(U-12)+Sn(U)+Sn(U+12))),D=N(C),L=N(C+2);M.push(D,D,L,D,L,L);for(let U of[-1,1]){let z=C+2,F=U===Qn(n);if(U*(Sn(C-8)+Sn(C)+Sn(C+8))>.012){let $=g[C%4?1:0];x($,C,z,U*6.22,U*6.78,.012,.103),x($,C,z,U*6.78,U*7,.103,.018)}if(C%4===0&&Math.abs(Sn(C))>.011&&x(h,C,C+.46,U*5.72,U*6.01,.012),x(c(4539459),C,z,U*7,U*7.36,0,-.02),C%24===0&&x(p,C,C+1,U*7.04,U*7.32,.006),(!F||tl(C,n,o)<.93)&&(x(c(10788233),C,z,U*8.12,U*8.12,-.06,-.85),x(c(6578006),C,z,U*8.12,U*7.7,-.85,-1.3),x(c(9012343),C,z,U*7.7,U*7.7,-1.3,-1.82),C%20===0)){let $=Se(C,U*6.3,-1.28);Zt(a,c(8617844),pt($.x,-5,$.z),$,1.08,8,1.43),q(a,c(9012343),...$.toArray(),3.28,1.42,2.9)}if(!F&&(n===3||n===2)&&(x(c(9539206),C,z,U*7.31,U*7.52,0,.62),x(c(10722964),C,z,U*7.52,U*7.52,.62,.79),x(v,C,z,U*7.52,U*7.9,.79,.8)),n!==3||F){for(let[$,Y,it,dt]of[[7.52,.28,7.41,.37],[7.41,.37,7.41,.44],[7.41,.44,7.53,.52],[7.53,.52,7.41,.6],[7.41,.6,7.41,.67],[7.41,.67,7.52,.77],[7.52,.77,7.66,.77]])x(v,C,z,U*$,U*it,Y,dt);C%4===0&&q(a,c(5395286),...Se(C,U*7.62,.34).toArray(),.16,.91,.16)}C%8===0&&x(m,C,C+.21,U*7.38,U*7.38,.605,.68)}}for(let C=-10;C<10;C++)for(let N=0;N<3;N++)x((C+N)%2?h:p,3+N*.6,3+(N+1)*.6,C*.6,(C+1)*.6,.033);for(let[C,N]of ki){x(d,C-5,C+1,N-1.8,N+1.8,.05);for(let D=0;D<3;D++)for(let L of[-1,1]){let U=Se(C-4+D*1.64,N+L*1.51,.091),z=Se(C-3+D*1.64,N,.091);Zt(a,h,U,z,.159,5)}}for(let[C,N]of y){let D=new le;D.setAttribute("position",new Qt(N,3)),D.computeVertexNormals(),C===u?(D.setAttribute("apex",new Qt(M,1)),D.setAttribute("uv",new Qt(_,2)),Ht(i,D,C).receiveShadow=!0):Ht(a,D,C)}let b=Wd(i,n,s);u.userData.clock=b,Nd(i,t,Se,n,o);let w=Xd(i,t,Se,n,o);t.canopy=u.userData.canopy=_d(n,w,Se,r),Bd(i,a,n,Se,c,t,o),o.scene==="bay"&&qd(a,Se,c);for(let C of o.scene==="bay"?Ts:[]){let N=Se(C,34,-7),D=new $n(1,36,16);D.scale(17,N.y+16.6,15);let L=Ht(i,D,new nn({map:t.granite}),N.x,-7,N.z);L.receiveShadow=!0;let U=D.attributes.uv;for(let Y=0;Y<U.count;Y++)U.setXY(Y,U.getX(Y)*6,U.getY(Y)*3);let z=N.y+8.6,F=N.x,$=N.z;Yd(a,c,F,z,$);for(let Y=0;Y<5;Y++)Zt(a,h,pt(F,z+Y*3.4,$),pt(F,z+(Y+1)*3.4,$),3.6-Y*.35,20,3.25-Y*.35);for(let[Y,it,dt,It,Dt]of[[17,2.96,p,.67,2.96],[17.65,1.97,d,2.54,1.97],[20.2,2.8,f,2.29,0]])Zt(a,dt,pt(F,z+Y,$),pt(F,z+Y+It,$),it,20,Dt)}for(let C=0;C<Vt;C+=20){let N=Sn(C);if(Math.abs(N)<.008)continue;let D=Math.sign(N),L=Se(C,-D*8.24,1.42),U=new Yt;U.position.copy(L),U.quaternion.copy(In(C).q),q(U,n===2?d:h,0,0,0,1.53,1.03,.11);for(let z of[-.32,.32])for(let F of[-1,1])q(U,p,z,F*.201,.072,.65,.23,.032).rotation.z=-D*F*.76;q(U,p,0,-.94,0,.15,1,.16),U.updateMatrix();for(let z of[...U.children])z.applyMatrix4(U.matrix),a.add(z)}cd(a,i,Vt,Se,Sn,c);let E=document.createElement("canvas");E.width=1024,E.height=128;let S=E.getContext("2d");S.fillStyle="#102140",S.fillRect(0,0,1024,128),S.fillStyle="#fff",S.textAlign="center",S.font="italic 900 94px Arial",S.fillText("COASTLINE",432,98),S.fillStyle="#ffcd34",S.fillText("GP",795,98);for(let C of[0,896])for(let N=0;N<4;N++)for(let D=0;D<4;D++)(N+D)%2&&S.fillRect(C+N*32,D*32,32,32);let T=new Xe(E);T.colorSpace=Ee;let R=new Yt;i.add(R),R.position.copy(Se(9)),R.quaternion.copy(In(9).q);for(let C of[-1,1])q(R,p,C*7,3.1,0,.6,6.2,.69),q(R,d,C*7,2.4,0,.72,3.8,.74);return q(R,p,0,6,0,15.1,1.96,.63),Ht(R,new pe(15,1.87),new jt({map:T}),0,6,.33),be(a),a.traverse(C=>{C.isMesh&&!C.isInstancedMesh&&(C.castShadow=!0,C.receiveShadow=!0),C.material?.isMeshBasicMaterial&&!C.material.map&&C.layers.enable(2)}),R.traverse(C=>{C.isMesh&&(C.castShadow=!0)}),{machines:a.userData.machines??[],water:b,road:u,shadows:u.userData.shadows,beams:u.userData.beams,tints:u.userData.tints}}async function Zh(i,t=0,e=2,n=null,s=Cr(null)){let r=_n[t],o=r.biome??t,a=await Vd(o,r),l=n?.renderer??new Yc({canvas:i,antialias:!0,alpha:!1}),c=new Ri,h=new He(54,1,.12,850);n?.dispose(),Zd(t,e);let f=Gd(c,a,o);c.fog=new Qr([12048098,9808574,14787451,1648975][o],[.00275,.00235,.00295,.00235][o]);let p=new Ii([16769713,15661567,16760448,10207231][o],o===3?1.22:3.38);if(p.position.set(o===0?-168:495,o===2?211:301,-176),p.target.position.set(180,0,-4),c.add(p,p.target,new ps(o===3?9018108:15070463,o===3?5584995:13350560,1.22)),o===3){let at=new Ii(16775662,2.75);at.position.set(-4,8,-4),c.add(at)}let d=Math.min(l.capabilities.maxTextureSize,innerWidth<750?2048:3072);l.shadowMap.enabled=!0,l.shadowMap.type=yo,l.shadowMap.autoUpdate=!1,l.shadowMap.needsUpdate=!0,p.castShadow=!0,p.shadow.mapSize.set(d,d),Object.assign(p.shadow.camera,{left:-375,right:375,bottom:-320,top:320,near:5,far:900}),p.shadow.camera.updateProjectionMatrix(),p.shadow.normalBias=.061,p.shadow.bias=-22e-5,p.shadow.radius=1.5;let g=p.position.clone().sub(p.target.position),{machines:v,road:m,water:u,beams:_,tints:M,shadows:y}=D2(c,a,l,o,f.material.map,g,r),x=ld(l,c,m,Se);for(let at of c.children)at.isLight&&at.layers.enable(2);c.add(h);let b=xd(h),w=yd(l),E=fd(c,p,f,o,m),S=dd(c,o),T=od(c,Se),R=nd(c,Se,In,r),C=id(c,Se(-29,4.64,.012),In(-29).q),N=g.clone(),D=-1,L,U=[],z=0;function F(at){T.reset();for(let Et of U)c.remove(Et.root),Et.root.traverse(Mt=>{Mt.isSprite&&Mt.material.dispose(),Mt.isMesh&&(Mt.geometry.dispose(),Mt.material.map&&!Mt.material.transparent&&Mt.material.map.dispose(),Mt.material.dispose())});L=at.map(()=>({x:0,roll:0,valid:!1})),U=at.map(Et=>{let Mt=Ud(Et.car,Et.color,f.material.map,Et.kit);return Mt.root.traverse(Jt=>{Jt.isMesh&&!Jt.material.transparent&&Jt.layers.enable(2)}),c.add(Mt.root),Mt})}let $=0,Y=0,it=1,dt=0,It=c.getObjectByName("Grass"),Dt=c.getObjectByName("Wildflowers"),Ft;function H(){Ft=s.quality,It&&(It.visible=Ft!=="Economy"&&it>.81),Dt&&(Dt.visible=Ft!=="Economy");let at=Ft==="Economy"?1024:Ft==="Balanced"?Math.min(d,2048):d;p.shadow.mapSize.x!==at&&(p.shadow.map?.dispose(),p.shadow.map=null,p.shadow.mapSize.set(at,at),l.shadowMap.needsUpdate=!0);let Et={High:2,Auto:1.7,Economy:1,Balanced:1.35}[Ft],Mt=Ft==="High"?2304:Ft==="Economy"?1050:1800;l.setPixelRatio(Math.min(devicePixelRatio,Et,Mt/innerWidth,Mt*.74/innerHeight)*(Ft==="Auto"?it:Ft==="Balanced"?.91:Ft==="Economy"?.79:1)),l.setSize(innerWidth,innerHeight,!1)}H();function ut(at,Et,Mt,Jt=0,ue=null){if(ue){if(s.motion){$=ue.time;for(let A of v)A($)}Y=ue.time%.9}if(!Et&&Jt>0&&T.update(at,U,s.weather),Ft!==s.quality&&(it=1,dt=0,H()),!Et&&s.motion&&Jt>0){$+=Jt;for(let A of v)A($)}c.userData.gust.value=$;let B=ed(r,at[ue?.focus??0].d),ot=s.time==="Day to night"&&!s.front?Math.max(0,Math.min(1,at[0].d/(2*Vt))):s.front?.sun||0,nt=Math.max(.87*B,E(s,$,ot));c.userData.lamps.value=nt,R(!Et&&!!at[0].pit),C(at[0],Et);let ct=Math.round(ot*(Ft==="Economy"?8:36));ct!==D&&(D=ct,g.copy(N).applyAxisAngle(pt(0,1,0),ot*.83),g.y*=1-ot*.59,p.position.copy(p.target.position).add(g),l.shadowMap.needsUpdate=!0),Y=(Y+Jt)%.9,Et?(dt=0,it!==1&&(it=1,H())):Ft==="Auto"&&Jt>0&&(dt=Math.max(0,dt+(Jt>.043?1:-2)),dt>22&&it>.7&&(dt=0,it-=.16,H()));let bt=innerWidth,j=innerHeight,lt=Mt&&bt/j<1.38,yt=Mt&&!lt?bt/2:bt,mt=lt?j/2:j,I=yt/mt;at.forEach((A,V)=>{let J=U[V];J.root.position.copy(Se(A.d,A.x,.035)),J.root.quaternion.copy(In(A.d).q),rd(J,A),J.root.rotateY(Et?z:-A.gear.yaw+(s.motion?A.suspension.yaw:0)-A.dx*.019+A.slip*Sn(A.d)*1.1),J.finish(A,s.weather),J.glow(A.brake,A.boost,A.turn,Y,nt);let et=A.suspension,Z=Et?0:s.motion?1:.32;J.body.rotation.z=et.roll*Z,J.body.rotation.x=et.pitch*Z,J.body.position.y=et.heave*Z,J.red.color.set(A.brake?16752242:16715809);for(let St of J.wheels){let st=(St.position.z>0?2:0)+(St.position.x>0?1:0),wt=et.road[st],gt=st%2?1:-1,rt=et.stroke[st]-wt;St.rotation.z=gt*(.017+.29*rt+.055*A.gear.panels[gt<0?2:3])*Z;let ft=Math.min(1,Math.max(0,(A.tyres.rotor-195)/320));St.userData.rotor.emissive.setRGB(ft*1.25,.105*ft*ft,.007*ft),St.position.y=St.userData.radius+wt,St.userData.brake.position.y=St.position.y,St.rotation.order="YXZ",St.rotation.y=St.position.z<0?-A.turn*.24+A.gear.yaw*.61:0,St.rotation.x=(-A.d+(st>1?A.gear.rearSlipDistance:0))/St.userData.radius}}),l.setScissorTest(!0);for(let A=0;A<(Mt?2:1);A++){let V=ue?.focus??A,J=A*yt*(lt?0:1),et=lt&&V===0?mt:0;l.setViewport(J,et,yt,mt),l.setScissor(J,et,yt,mt),h.aspect=I,h.clearViewOffset();let Z=at[V],St=U[V].root.position;if(ue){h.fov=I<1?68:47;let gt=ue.range*Math.max(1,Math.min(1.76,.76/I)),rt=Math.max(-6.71-Z.x,Math.min(6.71-Z.x,gt*Math.sin(ue.yaw))),ft=gt*Math.cos(ue.yaw),Gt=Math.max(0,Math.min(gt,5.6)-Math.hypot(rt,ft)),Ot=Math.min(5.45,ue.y+Gt);h.position.copy(St).add(pt(rt,Ot,ft).applyQuaternion(In(Z.d).q)),h.lookAt(St.clone().add(pt(0,.74,0)))}else if(Et){let gt=(bt<=740||bt<j)&&j>525,rt=gt?Math.max(1.53,1.26/I):Math.max(1.02,2.07/I),ft=Math.min(1.32,rt);h.fov=2*li.radToDeg(Math.atan(Math.tan(Math.PI/10)*rt/ft)),h.position.copy(St).add(pt(4.32,Z.car===4?1.72:1.42,-5.43).applyAxisAngle(pt(0,1,0),Math.atan2(-In(Z.d).t.x,-In(Z.d).t.z)).multiplyScalar(ft*(Z.car===4?1.09:1))),h.lookAt(St.clone().add(pt(0,Z.car===4?.94:Z.car===5?.6:.72,0))),h.setViewOffset(yt,mt,gt?yt*.018:-yt*.165,gt?mt*(j<660?.242:j>960?.18:.199):0,yt,mt)}else if(Z.pit?.phase==="service"){let gt=I>1;h.fov=gt?48:56;let rt=s.motion?.6*(1-Z.pit.remaining/5):.3;h.position.copy(St).add(pt(-5.8,2.4,3.95).applyAxisAngle(pt(0,1,0),rt).multiplyScalar(gt?1.08:Math.max(1.35,.94/I)).applyQuaternion(U[V].root.quaternion)),h.lookAt(St.clone().add(pt(0,gt?1.13:1.5,0))),L[V].valid=!1}else vd(h,Z,s,Se,Sn,L[V],Jt);let st=!ue&&!Et&&Z.pit?.phase!=="service"&&s.camera==="Cockpit";b(Z,st,s,$),at.forEach((gt,rt)=>{let ft=Z.d-gt.d;U[rt].root.visible=V===rt?!st:ft<-3||ft>11||Math.abs(gt.x-Z.x)>2.05}),Md(at,U,y,g,Se,Et),f.position.copy(h.position),u.value=$,nt&&_.forEach((gt,rt)=>{let ft=at[rt];!ft||!U[rt].root.visible&&rt!==V||Et?gt.set(0,0,0,0):(gt.set(ft.x,ft.d,nt,ft.brake?1.7:.36),M[rt].copy(U[rt].lightColor))}),h.updateProjectionMatrix();let wt=s.motion?$:0;if(!nt)for(let gt of _)gt.z=0;if(S(at,U,s,Et,wt,nt===1,Z),st){let gt=I>1.32&&!Mt&&s.quality==="High";gt&&(U.forEach((rt,ft)=>rt.root.visible=V!==ft&&at[ft].d<Z.d),m.userData.mirror.mirrorGain.value=0),b.mirror.render(l,c,Z,Se,gt),gt&&at.forEach((rt,ft)=>{let Gt=Z.d-rt.d;U[ft].root.visible=V!==ft&&(Gt<-3||Gt>11||Math.abs(rt.x-Z.x)>2.05)})}x.render(h,Z,s,Mt,Et,nt>.72,it,!!ue),l.render(c,h),!ue&&!Et&&!st&&w.draw(J,et,yt,mt,Z,s)}}return{renderer:l,dispose(){b.mirror.dispose(),x.dispose(),w.dispose(),F([]),c.traverse(at=>{at.geometry?.dispose(),at.material?.map?.dispose(),at.material?.dispose(),at.isInstancedMesh&&at.dispose()}),p.shadow.dispose(),c.environment.dispose(),Object.values(a).forEach(at=>at.dispose()),l.renderLists.dispose()},reset:F,clearRubber:()=>T.reset(),draw:ut,inspect(at){Qf(l,U[0],at,innerWidth/innerHeight)},resize:H,turn(at){z=at}}}var K=i=>document.getElementById(i),L2=["Ruby red","Azure","Sunshine","Deep teal","Pearl silver","Violet","Tangerine","Lime","Lagoon","Berry","Solar yellow","Lavender"],Jd="shire.gp.cup.1",Kd,nl;try{Kd=localStorage.getItem(Jd),nl=Number(localStorage.getItem("shire.gp.best.1"))}catch{}var Fe=Xu(Kd);!Fe.times["0-2"]&&nl>0&&Number.isFinite(nl)&&(Fe.times["0-2"]=nl);var Ze=Fe.drivers,fi=0,Ne=-1,ti=!1,il=!0,Be=()=>br(Ne),_e=()=>Be()||si[Ne],zn=null,jd=()=>zn?.road||ss[mn.weather],xr=()=>_e()?.laps||2,eu=()=>Be()?"endurance-"+(-2-Ne):Sl(fi,xr(),mn.weather,Ne),sl=!1;function nu(){if(!de)try{localStorage.setItem(Jd,JSON.stringify(Fe)),il=!0}catch{il=!1}}function Qd(){let{car:i,kit:t}=Ze[je];K("kitName").textContent=qe[i].name,K("fittings").replaceChildren(),Xo(i).forEach(([e,...n],s)=>{let r=document.createElement("label");r.textContent=e;let o=document.createElement("select");o.id="part"+s,n.forEach((a,l)=>{let c=Tr(s,l),h=c>Fe.completed,f=new Option(a+(h?" \xB7 Level "+c:""),String(l));f.disabled=h,o.add(f)}),o.value=String(t[s]),o.onchange=()=>{let a=Number(o.value);Tr(s,a)>Fe.completed||(t[s]=a,nu(),di=[.8,0,Math.PI,0,0,.8,i===2?.68:.22][s],Ce.turn(di),tp())},r.append(o),K("fittings").append(r)})}function tp(){let{car:i,color:t,kit:e}=Ze[je];Nt=[Rs(i,t,0)],Object.assign(Nt[0],{kit:e,x:0,d:-21}),Ce.reset(Nt),Ce.draw(Nt,!0,!1)}function iu(){K("designs").hidden=de||ti,K("historyGP").hidden=de||ti,K("normal").hidden=ti,K("custom").hidden=!ti,K("modes").hidden=ti||de,K("toolbar").hidden=de||ti,K("record").hidden=ti,ti&&Qd()}K("factory").onclick=()=>{let i=Ze[je];Object.assign(i,wl(i.car)),di=0,Ce.turn(di),Qd(),mi()};K("fit").onclick=()=>{ti=!0,iu()};K("doneKit").onclick=()=>{ti=!1,iu(),di=0,Ce.turn(0),mi()};async function No(i,t=-1){if(oe==="loading"||t>Fe.completed||de)return;K("box").close(),oe="loading",K("race").hidden=!0,K("garage").hidden=!0,K("load").hidden=!1,K("loadingName").textContent="Loading "+_n[i].name+"\u2026",yr(),zn=null;let e=br(t)?.laps||si[t]?.laps||2;try{i!==fi?Ce=await Zh(K("road"),i,e,Ce,mn):Er(i,e),Ne=t,fi=i,_e()&&(ge=!1),ti=!1,je=0,di=0,Ce.turn(0),iu(),oe="garage",K("load").hidden=!0,K("garage").hidden=!1,mi()}catch(n){console.error(n),K("load").hidden=!0,oe="garage",gn("Track unavailable","Check your connection and try loading the circuit again.",[["Retry",()=>No(i,t)],["Reload",()=>location.reload()]])}}function ep(){let i=Fe.endurance;gn("Endurance \xB7 "+i.reduce((e,n)=>e+n,0)+"/40",(Vo(i)?"<b>Endurance champion!</b> ":"")+"Book a pit stop before the final lap. Finish each target to take the title. Best finishes earn 10, 7, 5 or 3 points.",[["Back to Cup",()=>su(!0)],["Garage",()=>{}]]);let t=document.createElement("div");t.className="courses events",zo.forEach((e,n)=>{let s=_n[e.track],r=document.createElement("button");r.id="stint"+n,r.innerHTML='<img alt="" src="art/gp-card-'+s.scene+'.webp?v=11"><div><b>'+e.title+"</b><small>"+s.name+" \xB7 "+e.laps+" laps</small><small>"+e.weather+" \u2192 "+e.front+" \u2192 "+e.weather+"</small><em>"+e.goal+"</em></div><strong>"+i[n]+" pts</strong>",r.onclick=()=>No(e.track,e.id),t.append(r)}),K("info").append(t)}function su(i){gn(i?"Coastline Cup":"Quick race",i?"Win parts in 32 levels or choose Endurance below for four longer races with pit stops.":"Pick a circuit for two laps. All tracks support split screen.",[...i?[["Endurance",ep]]:[],["Back",()=>{}]]);let t=document.createElement("div");if(t.className="courses",(i?si:_n).forEach((e,n)=>{let s=i?e.track:n,r=_n[s],o=i&&n>Fe.completed,a=i&&n<Fe.completed,l=document.createElement("button");l.id="route"+n,l.disabled=o,l.setAttribute("aria-pressed",i?Ne===n:Ne<0&&fi===s);let c=Fe.times[Sl(s,2,we.weather,-1)],h=c?" \xB7 "+Vn(c):"";l.innerHTML='<img alt="" src="art/gp-card-'+r.scene+'.webp?v=11"><div><b>'+(i?n+1+". "+e.title:r.name)+"</b><small>"+(i?r.name+(e.weather?" \xB7 "+e.weather:"")+" \xB7 "+e.laps+(e.laps===1?" lap":" laps"):r.tag+" \xB7 "+(r.length*2/1e3).toFixed(1)+" km"+h)+"</small>"+(i?"<em>"+e.goal+"</em>":"")+"</div><strong>"+(o?"Locked":a?"\u2713":"\u203A")+"</strong>",l.onclick=()=>No(s,i?n:-1),t.append(l)}),K("info").append(t),i){t.classList.add("events");let e=t.querySelector("#route"+Math.min(Fe.completed,si.length-1));e.classList.add("current"),Ne<0&&e.scrollIntoView({block:"center"})}t.querySelector("button:not(:disabled)[aria-pressed=true]")?.scrollIntoView({block:"nearest"})}K("routes").onclick=()=>su(!1);K("cup").onclick=()=>su(!0);var je=0,ge=!1,Nt=[],Ce,oe="garage",rn=0,vr,Fo,Oi=0,de=window.parent!==window&&new URLSearchParams(location.search).has("student"),np="shire.gp.options.1",ip=matchMedia("(prefers-reduced-motion: reduce)").matches,sp;try{sp=localStorage.getItem(np)}catch{}var we=Cr(sp,ip),pi=ju(),mn=Object.create(we,{weather:{get:()=>ol?.weather||zn?.weather||(_e()?_e().weather||"Clear":we.weather)},front:{get:()=>zn},time:{get:()=>ol?.time||zn?.time||(_e()?_e().time||"Circuit":we.time)}}),U2={Clear:"Dry road. Brake before tight bends and accelerate out.",Rain:"Wet road. Brake early and steer gently to avoid sliding.",Mist:"Damp road. Visibility is short, so watch the corner warning.",Dust:"Loose surface. Ease off before bends and leave room to stop."};function rp(){K("roadHint").textContent=(Be()?"Endurance weather changes during the race. ":_e()?"Cup conditions are fixed. ":"")+U2[K("weather").value]}K("weather").onchange=rp;var op=we.volume||35;function ll(){try{localStorage.setItem(np,JSON.stringify(we))}catch{}K("views").classList.toggle("cockpit",we.camera==="Cockpit"),K("camera").querySelector("span").textContent=we.camera,K("camera").setAttribute("aria-label","Switch camera, currently "+we.camera)}function ap(){oe==="race"&&(we.camera=Ar[(Ar.indexOf(we.camera)+1)%Ar.length],ll())}function cp(i){K("lens").value=i.camera;for(let t of["quality","weather","time","volume"])K(t).value=i[t];K("skill").value=i.skill,K("skill").parentElement.hidden=!!_e()||ge||de;for(let t of["weather","time"])K(t).disabled=!!_e(),_e()&&(K(t).value=mn[t]);rp(),K("motion").checked=i.motion,K("volume").oninput()}function lp(){!Ce||oe==="loading"||(cp(we),K("options").showModal())}K("camera").onclick=ap;K("settings").onclick=lp;K("volume").oninput=()=>{K("soundLevel").value=+K("volume").value?K("volume").value+"%":"Muted"};K("defaults").onclick=()=>cp(Cr(null,ip));K("options").querySelector("form").onsubmit=()=>{oe==="paused"&&mn.weather!==K("weather").value&&(sl=!0),we.camera=K("lens").value,!_e()&&!ge&&!de&&(we.skill=K("skill").value);for(let i of["quality","weather","time"])K(i).disabled||(we[i]=K(i).value);we.motion=K("motion").checked,we.volume=+K("volume").value,we.volume&&(op=we.volume),ll(),oe==="garage"?mi():Ce.draw(Nt,!1,ge)};K("options").onclose=()=>{oe==="paused"&&mp()};ll();var N2="https://acornandshine.com",Jh,As,Bi,hl=0,ru,hp,Lo=new Set,rl=new Map,up=["left","right","brake","gas","drift"],Kh=[["ArrowLeft","ArrowRight","ArrowDown","ArrowUp","Space"],["KeyA","KeyD","KeyS","KeyW","KeyF"]],Vn=i=>Math.floor(i/60)+":"+String(Math.floor(i%60)).padStart(2,"0")+"."+String(Math.floor(i*100)%100).padStart(2,"0");de&&Ze.forEach((i,t)=>{i.car=t,i.color=t,i.kit.fill(0)});function yr(){Lo.clear(),rl.clear(),document.querySelectorAll(".held").forEach(i=>i.classList.remove("held"))}function gn(i,t,e){yr();let n=K("box");n.querySelector("h2").textContent=i,K("info").innerHTML=t,K("actions").replaceChildren();for(let[s,r]of e){let o=document.createElement("button");o.textContent=s,K("actions").children.length||(o.className="go"),o.onclick=()=>{n.close(),r()},K("actions").append(o)}n.open||n.showModal()}K("box").oncancel=i=>{i.preventDefault(),oe==="paused"?au():oe==="garage"&&K("box").close()};K("help").onclick=()=>gn("How to race","<p>Choose <b>Tracks</b> for a quick race or <b>Cup</b> for 32 solo challenges. Choose <b>Cup \u2192 Endurance</b> for changing weather. Tap <b>Pit</b> or press B before the last 165 m of a lap to book repairs and fresh tyres. Tap Auto to choose Wet or Road. Service takes five seconds. Stops are optional in solo quick races. Select Interior for the seats, pedals and controls. After a local finish, select Replay &amp; photo to save a race or export a photo or video. Reopen saved races in My races. Use Accessories to fit parts. Progress stays in this browser. Your car cruises and follows the bends. Hold <b>GO</b> to accelerate. Steer into yellow strips for a boost and brake before tight turns.</p><p>Set rival skill in Settings. Rain and dust reduce grip. Slow before deep puddles to avoid aquaplaning. Brake when the red turn cue appears. Follow close behind another car for a slipstream. Avoid the rails. Leave room to overtake. Tyres gain grip as they warm up. Ease off the brakes between corners so the discs can cool. Hard hits dent panels and cancel boost. Heavy damage adds drag. Repairs are automatic at the next start.</p><p><b>Drift</b> above 60 km/h. Steer and briefly hold Drift (Space for P1, F for P2). Release and steer the other way to straighten up. Rain makes slides last longer.</p><p><b>Player 1</b> uses the arrow keys. <b>Player 2</b> uses W, A, S and D. On touchscreens, use the buttons in your view. Tap the camera or press C to change views. Pause for settings. Press M to mute or restore sound.</p>",[["Got it",()=>{}]]);function mi(){Oi=Fe.times[eu()]||0,K("where").textContent=_n[fi].name.toUpperCase()+"  /  "+xr()+(xr()===1?" LAP":" LAPS")+"  /  "+mn.weather.toUpperCase(),K("cup").textContent="Cup "+Fe.completed+"/"+si.length,K("cup").setAttribute("aria-pressed",!!_e()),K("routes").setAttribute("aria-pressed",!_e()),K("road").setAttribute("aria-label","3D race on "+_n[fi].name);let{car:i,color:t}=Ze[je],e=qe[i];K("driver").textContent=ge?"PLAYER "+(je+1)+"  /  CHOOSE YOUR CAR":"CAR "+(i+1)+" / "+(de?3:qe.length),K("name").textContent=e.name,K("type").textContent=e.type,K("specs").innerHTML=[["Top speed",e.max/65,Math.round(e.max*3.6)+" km/h"],["Acceleration",e.acc/13,e.acc+" m/s\xB2"],["Grip",e.grip/1.25,["Balanced","High","Sport","Precise","All-road","Race","Touring","Rally","Sport","Touring","All-road","Race"][i]]].map(([n,s,r])=>'<div class="stat">'+n+'<i style="--n:'+100*Math.min(1,s)+'%"></i><span>'+r+"</span></div>").join(""),K("paint").replaceChildren(),ri.forEach((n,s)=>{if(de&&s>=6)return;let r=document.createElement("button");r.style.backgroundColor=n,r.setAttribute("aria-label",L2[s]),r.setAttribute("aria-pressed",t===s),r.onclick=()=>{Ze[je].color=s,mi(),K("paint").children[s].focus({preventScroll:!0})},K("paint").append(r)}),K("solo").setAttribute("aria-pressed",!ge),K("split").setAttribute("aria-pressed",ge),K("go").textContent=de?"Find a racer":ge&&!je?"Choose Player 2\u2019s car":ge?"Start split-screen race":_e()?Be()?"Start endurance":"Start level "+(Ne+1):"Start race",K("record").textContent=ge?je?"Player 2 \xB7 W A S D or touch":"Player 1 \xB7 Arrows or touch":Oi?"Personal best  \xB7  "+Vn(Oi):(Gn/1e3).toFixed(1)+" km \xB7 3 computer rivals",Be()&&(K("where").textContent=_n[fi].name.toUpperCase()+" / "+xr()+" LAPS / "+Be().weather.toUpperCase()+" \u2192 "+Be().front.toUpperCase()),_e()&&(K("record").textContent=_e().goal+(Oi?" \xB7 Best "+Vn(Oi):"")),nu(),il||(K("record").textContent+=" \xB7 Session only"),tp()}function ou(i){de?Ze[je].car=i:qu(Ze[je],i),di=0,Ce.turn(0),mi()}K("prev").onclick=()=>{let i=de?3:qe.length;ou((Ze[je].car+i-1)%i)};K("next").onclick=()=>ou((Ze[je].car+1)%(de?3:qe.length));var jh=[[0,"marlin","Ruby red coup\xE9 with twin graphite stripes"],[1,"kestrel","Azure rally hatch with white wheels and a roof scoop"],[2,"skyrill","Sunburst gold long-tail with a full-width wing"],[3,"solara","Violet speedster with bronze wheels and caramel seats"],[4,"ridgeline","Teal pickup with an ivory roof and bronze rims"],[5,"vortex","Pearl silver prototype with teal accents and a carbon wing"],[6,"sable","Tangerine fastback with triple rear lamps"],[7,"tern","Lime estate with roof rails and rally wheels"],[8,"lucent","Lagoon prototype with a central fin and bridge wing"],[9,"brisa","Berry grand tourer with loop lamps and a contrast roof"],[10,"torren","Yellow all-terrain rally car with a roof light bar"],[11,"velune","Lavender ground-effect racer with an active air brake"]];function fp(i){let[t,e,n]=jh[i];gn("Design studio",'<div class="design-tabs">'+jh.map(([s],r)=>'<button aria-pressed="'+(r===i)+'">'+qe[s].name+"</button>").join("")+'</div><img id="concept" alt="'+n+', front and rear views" src="art/gp-'+e+'.webp">'+(t<6?"<p>Concept art \xB7 ":"<p>In-game model \xB7 ")+n+"</p>",[["Choose car",()=>ou(t)],["Back",()=>{}]]),K("info").querySelectorAll("button").forEach((s,r)=>{s.onclick=()=>{fp(r),K("info").querySelectorAll("button")[r].focus({preventScroll:!0})}})}K("designs").onclick=()=>fp(Math.max(0,jh.findIndex(([i])=>i===Ze[je].car)));K("solo").onclick=()=>{ge=!1,je=0,mi()};K("split").onclick=()=>{ge=!0,Ne=-1,zn=null,Er(fi,2),je=0,mi()};K("go").onclick=()=>{if(de)return z2();if(ge&&!je){je=1,Ze[1].car===Ze[0].car&&Ze[1].color===Ze[0].color&&(Ze[1].color=(Ze[1].color+1)%ri.length),mi();return}ul()};function dp(){let i=Nt[0],t=i?.pit;!t||oe!=="race"||(t.phase==="booked"?t.phase="road":yl(i,Vt,Gn),Uo[0](i))}function F2(i,t){let e=document.createElement("div");e.className="pitPanel",e.innerHTML='<button class="pitCall" aria-label="Book or cancel pit stop"></button><button class="compound" aria-label="Next tyres"></button><small></small>',i.append(e);let n=document.createElement("div");n.className="serviceCard",n.hidden=!0,n.innerHTML="<b></b><strong></strong><i></i><span></span>",i.append(n);let[s,r,o]=e.children,a=matchMedia("(pointer:coarse)").matches?"Pit stop":"Pit \xB7 B";return s.onclick=dp,r.onclick=()=>{let l=t.pit;l.choice={Auto:"Wet",Wet:"Road",Road:"Auto"}[l.choice],Uo[0](t)},()=>{let l=t.pit,c=l.phase==="booked",h=l.phase==="service",f=l.phase==="in"||l.phase==="out",p=Vt*(Math.floor((t.d+165)/Vt)+1)>=Gn;if(s.disabled=h||f||!c&&p,r.hidden=!c,s.textContent=f?"PIT IN":h?"SERVICE":c?"Cancel":p?"Closed":a,s.setAttribute("aria-label",c?"Cancel pit stop":"Book pit stop"),s.classList.toggle("booked",c),o.textContent=c?Math.ceil(l.target-t.d)+" m":l.tyre+" \xB7 "+Math.round(100*l.wear)+"% wear",r.textContent=l.choice+" \u21BB",n.hidden=!h,h){let[d,g,v,m]=n.children;d.textContent="PIT SERVICE  /  "+l.fit.toUpperCase(),g.textContent=l.remaining.toFixed(1)+" s",v.style.setProperty("--done",100-l.remaining*20+"%"),m.textContent=l.remaining>3.8?"Lifting car":l.remaining>2?"Changing tyres":l.remaining>.75?"Repairing panels":"Lowering car"}if(!h){let d=i.querySelector(".note");f?d.textContent=l.phase==="out"?"Pit exit \xB7 merging":"Pit entry \xB7 auto braking":l.exit>0?d.textContent="Repaired \xB7 fresh "+l.tyre.toLowerCase()+" tyres":Be()&&(d.textContent=(l.stops?"\u2713 Stop complete":c?"Pit booked":p?"Stop missed":"Book a pit stop")+" \xB7 "+(Be().place===1?"Win":"Top "+Be().place))}}}function $h(i){let t=document.createElement("section");t.className="view",t.innerHTML='<div class="hud"><strong></strong><span></span><time></time></div><div class="telemetry"><div><b></b><span></span></div><div class="grip"><i></i></div><small></small><div class="tyre"></div><em></em></div><canvas width="300" height="220" class="map"></canvas><div class="speed"><b></b>KM/H</div><div class="note"></div><div class="keys"></div>';let e=Nt[i].pit?F2(t,Nt[i]):null,n=t.querySelector(".keys");up.forEach((l,c)=>{let h=document.createElement("button");h.className=l,h.setAttribute("aria-label","Player "+(i+1)+" "+l),h.innerHTML=["\u2039","\u203A","Brake","GO","Drift"][c]+"<small>"+(i?["A","D","S","W","F"]:["\u2190","\u2192","\u2193","\u2191","Space"])[c]+"</small>",h.onpointerdown=f=>{f.preventDefault(),h.setPointerCapture(f.pointerId),rl.set(f.pointerId,{i,key:l}),h.classList.add("held")},h.onlostpointercapture=h.onpointerup=h.onpointercancel=f=>{rl.delete(f.pointerId),h.classList.remove("held")},h.oncontextmenu=f=>f.preventDefault(),n.append(h)}),K("views").append(t);let s=t.querySelector("canvas").getContext("2d"),r=new Path2D;for(let l=0;l<Vt;l+=5){let c=Se(l);r.lineTo(...Yh(c))}r.closePath();let o=new Map,a=l=>(o.has(l)||o.set(l,t.querySelector(l)),o.get(l));return l=>{let c=1+Nt.filter(g=>g.d>l.d||g.done&&(l.done?g.done<l.done:!1)).length;a("strong").textContent=(ge?"P"+(i+1)+" \xB7 ":"")+c+"/"+Nt.length,a("span").textContent="LAP "+Math.min(xr(),1+Math.floor(l.d/Vt))+"/"+xr(),a("time").textContent=Vn(l.done||Math.max(0,rn));let h=jd(),f=El(l,h,Sn),p=l.v>f.speed*1.08+1&&!l.done,d=p?"brake":l.slip>.18?"slide":l.draft>.18?"draft":"normal";a(".telemetry").dataset.state=d,a(".telemetry b").textContent=mn.weather.toUpperCase(),a(".telemetry span").textContent=_e()?Be()?"E"+(-Ne-1):"LV "+(Ne+1):ge||de?"DUEL":we.skill.toUpperCase(),a(".grip i").style.width=Math.max(5,Math.round(h.grip*(1-.68*l.slip)*100))+"%",a(".telemetry small").textContent=l.done?"Finish":l.contact>0?"Contact":p?f.curve>0?"Brake  \u21B1":"\u21B0  Brake":d==="slide"?"Sliding":d==="draft"?"Slipstream":l.splits.length&&rn-l.last<4?"Lap "+Vn(l.splits.at(-1)):"Grip "+Math.round(h.grip*100)+"%",a(".tyre").textContent=l.tyres.fade>.03?"Brake fade":Math.round(l.tyres.temperature)+"\xB0C tyres",a(".telemetry em").textContent=l.gear.damage>0?"Damage "+Math.ceil(l.gear.damage*100)+"%":"",l.tyres.plane>.15&&(a(".telemetry small").textContent="Aquaplaning"),l.gear.sliding&&(a(".telemetry small").textContent="Drift "+Math.floor(l.gear.chain)+" m"),a(".speed b").textContent=Math.round(l.v*3.6),a(".speed").style.setProperty("--power",l.v/65*100+"%"),a(".speed").classList.toggle("turbo",l.boost>0),a(".hud").style.setProperty("--progress",Math.max(0,l.d/Gn*100)+"%"),a(".note").textContent=l.done?"Finished \xB7 "+Vn(l.done):l.hit?"Rail hit":l.gear.sliding?"Drifting \xB7 "+Math.floor(l.gear.chain)+" m":l.boost?"Turbo!":rn>0&&rn<4&&!gp(i).gas?"Hold GO to speed up":_e()?bl(_e(),l,rn):"",e?.(),s.clearRect(0,0,300,220),s.lineWidth=7,s.strokeStyle="#adccdb",s.stroke(r);for(let g of[...Nt.filter(v=>v!==l),l]){let v=Se(g.d,g.x);s.beginPath(),s.arc(...Yh(v),g===l?13:9,0,7),s.fillStyle=ri[g.color],s.fill(),s.strokeStyle=g===l?"white":"#152337",s.lineWidth=4,s.stroke()}}}var Uo=[],ei,Qh,ol,al;async function Po(){if(de||oe!=="garage")return;gn("My races",Su(Fe,Vo(Fe.endurance)),[["Garage",()=>{}]]);let i=K("savedFilms");try{let t=await yu();if(!i.isConnected)return;i.textContent=t.length?"":"After a finish, open Replay & photo and select Save replay.";for(let e of t.reverse()){let n=document.createElement("div"),s=document.createElement("button"),r=document.createElement("button");s.className="watchRace";let o=document.createElement("b"),a=document.createElement("small");o.textContent="\u25B6  "+_n[e.track].name+" \xB7 "+qe[e.car].name,a.textContent=new Date(e.id).toLocaleDateString("en-AU")+"  \xB7  "+Vn(e.duration)+"  \xB7  "+(e.bytes/1048576).toFixed(1)+" MB",s.append(o,a),s.onclick=async()=>{s.disabled=!0,o.textContent="Loading replay\u2026";try{let l=await xu(e.id);if(!s.isConnected||!K("box").open)return;if(!l?.length||!l[0].players?.length)throw Error("Missing frames");if(await No(e.track,e.level),fi!==e.track||Ne!==e.level||K("box").open)return;ei=xl(3600,l),Nt=l[0].players.map((c,h)=>({...c,kit:e.kits[h]||void 0})),Ce.reset(Nt),K("garage").hidden=!0,pp(!0)}catch{s.disabled=!1,o.textContent="Replay unavailable",K("box").open||ni()}},r.textContent="Delete",r.onclick=()=>gn("Delete replay?","This removes the saved race from this browser. Your points and trophies stay.",[["Keep",Po],["Delete",async()=>{try{await vu(e.id),Po()}catch{gn("Could not delete","Browser storage is unavailable.",[["Back",Po]])}}]]),n.append(s,r),i.append(n)}}catch{i.textContent="Replay storage is unavailable in this browser."}}K("historyGP").onclick=Po;function pp(i=!1){Ce.clearRubber(),oe="replay",K("race").hidden=!0,Qh=Au(ei,(t,e)=>{let n=zn;ol=t;try{Be()&&(zn=Go(Be(),e.time,ss)),Ce.draw(t.players,!1,!1,0,e)}finally{zn=n,ol=null}},()=>{if(Qh=null,i){ni(),Po();return}oe="result",K("race").hidden=!1,Ce.draw(Nt,!1,ge),K("box").showModal()},we.motion,Vn,i||al?.saved?null:((t,e)=>async()=>{await gu(t,e),t.saved=!0})(al,ei.frames),i)}function ul(i){zn=Be()?Go(Be(),0,ss):null,yr(),sl=!1,Oi=Fe.times[eu()]||0,pi.start(we.volume),oe="race",rn=i?i.ms/1e3:-3,K("box").close(),K("garage").hidden=!0,K("race").hidden=!1;let t=Ze[0],e=Ze[1];if(Nt=[{...Rs(t.car,t.color,i?.slot||0),kit:t.kit}],i)Nt.push(Rs(i.car,i.color,1-i.slot));else if(ge)Nt.push({...Rs(e.car,e.color,1),kit:e.kit});else for(let n=0;n<3;n++){let s=Rs((t.car+n+1)%qe.length,(t.color+n+1)%ri.length,n!==1);s.d=n===0?0:-6.4,Nt.push(s)}!ge&&!de&&Ne<0&&(Nt[0].pit=vl(),Nt.slice(1).forEach((n,s)=>{n.pit=vl(),Be()&&(yl(n,Vt,Gn,s+1),s===1&&(n.pit.target+=Vt))})),al=null,ei=de?null:xl(),ei?.capture(0,Nt,mn.weather,mn.time),K("views").replaceChildren(),K("views").classList.toggle("two",ge),Uo=ge?[$h(0),$h(1)]:[$h(0)],Ce.reset(Nt),vr=performance.now(),cu(vr)}function ni(){ei=null,zn=null,pi.quiet(),_r(),cancelAnimationFrame(Fo),oe="garage",je=0,yr(),K("box").close(),K("garage").hidden=!1,K("race").hidden=!0,mi(),de&&k2()}function fl(){if(oe==="race"){if(de){gn("Online race","The clock keeps running for both racers.",[["Keep racing",()=>{}],["Leave",ni],["Block racer",()=>{_r("block"),ni()}]]);return}oe="paused",cancelAnimationFrame(Fo),pi.quiet(),mp()}}function mp(){gn("Race paused","Resume from this bend or choose a different car.",[["Resume",au],["Settings",lp],["Restart",()=>ul()],["Garage",ni]])}function au(){K("box").close(),pi.start(we.volume),oe="race",vr=performance.now(),cu(vr)}K("pause").onclick=fl;addEventListener("blur",()=>{yr(),de||fl()});document.addEventListener("visibilitychange",()=>{document.hidden&&(yr(),de||fl())});addEventListener("keydown",i=>{if(oe==="inspection"&&i.code==="Escape"&&K("closeStudio").click(),!K("options").open){if(oe==="race"&&!i.repeat&&!i.metaKey&&!i.ctrlKey&&!i.altKey&&(i.code==="KeyB"&&dp(),i.code==="KeyC"&&ap(),i.code==="KeyM"&&(we.volume=we.volume?0:op,we.volume?pi.start(we.volume):pi.quiet(),ll())),oe==="paused"&&i.code==="KeyP"){au();return}if(oe==="race"){if(["Escape","KeyP"].includes(i.code)&&!K("box").open){i.preventDefault(),fl();return}Kh.flat().includes(i.code)&&(i.preventDefault(),Lo.add(i.code))}}});addEventListener("keyup",i=>Lo.delete(i.code));function gp(i){let t={};up.forEach((e,n)=>t[e]=Lo.has(Kh[i][n])||!ge&&Lo.has(Kh[1][n]));for(let e of rl.values())e.i===i&&(t[e.key]=!0);return t}function cu(i){if(oe!=="race")return;let t=de?Math.max(0,(i-hp)/1e3-rn):Math.min(.3,(i-vr)/1e3);vr=i;let e=Uo.map((s,r)=>gp(r)),n=Math.min(t,de?2:.3);for(;n>0;){let s=Math.min(n,.011111111111111112);n-=s,rn+=s,!(rn<=0)&&(Be()&&(zn=Go(Be(),rn,ss)),Ku(Nt,e,Sn,$d,Math.min(s,rn),rn,jd(),Zu(Be()?16:Ne,we.skill),de),ei?.capture(rn,Nt,mn.weather,mn.time))}if(de&&Bi){let s=Nt[1];s.d=Math.min(Gn,Bi.d+Bi.v*Math.min(1.3,Bi.age+(i-Bi.at)/1e3)),s.x+=(Bi.x-s.x)*Math.min(1,t*5),s.done=Bi.peerTime/1e3}if(pi.update(Nt,e,mn),Ce.draw(Nt,!1,ge,t),Uo.forEach((s,r)=>s(Nt[r])),K("count").textContent=rn<0?Math.ceil(-rn):rn<.8?"GO!":"",!de&&Nt[0].done&&(!ge||Nt[1].done))return B2();de&&Nt[0].done&&!Jh&&(Jh=!0,xp()),Fo=requestAnimationFrame(cu)}function B2(){ei?.capture(rn,Nt,mn.weather,mn.time,!0),pi.quiet(),oe="result";let i=Nt[0].done,t=Nt.slice().sort((o,a)=>(o.done||1/0)-(a.done||1/0)||a.d-o.d);!de&&ei&&(ge||bu(Nt[0],t.indexOf(Nt[0])+1),al={id:Date.now(),track:fi,level:Ne,car:Nt[0].car,duration:ei.duration,kits:Nt.map(o=>o.kit?.slice()||null)});let e=Be()?Ru(Fe.endurance,Ne,t.indexOf(Nt[0])+1,Nt[0]):_e()&&Hu(_e(),Nt[0],t.indexOf(Nt[0])+1),n=e&&Fe.completed===Ne;n&&Fe.completed++;let s=(!Be()||Nt[0].pit.stops>0)&&!sl&&!ge&&(!Oi||i<Oi);s&&(Oi=i,Fe.times[eu()]=i),nu();let r=Be()?e?Vo(Fe.endurance)?"Endurance champion!":"Round complete!":"Try again":_e()?e?Ne===si.length-1?"Cup champion!":"Level complete!":"Try again":ge?Nt[0].done===Nt[1].done?"Dead heat!":(t[0]===Nt[0]?"Player 1":"Player 2")+" wins!":t[0]===Nt[0]?"You won!":"Race complete";gn(r,t.map((o,a)=>"<p><b>"+(a+1)+". "+(ge?"Player "+(Nt.indexOf(o)+1):o===Nt[0]?"You":Tl[Nt.indexOf(o)-1].name)+"</b> \xB7 "+qe[o.car].name+" \xB7 "+(o.done?Vn(o.done):Math.ceil(Gn-o.d)+" m left")+"</p>").join("")+(ge?"":'<div class="raceStats"><span>Best lap<b>'+Vn(Nt[0].fastest)+"</b></span><span>Peak<b>"+Nt[0].peak+" km/h</b></span><span>Boosts<b>"+Nt[0].boosts+"</b></span><span>Rail hits<b>"+Nt[0].hits+"</b></span><span>Contacts<b>"+Nt[0].contacts+"</b></span></div><p>Longest drift <b>"+Math.floor(Nt[0].gear.best)+" m</b> \xB7 Damage <b>"+Math.ceil(Nt[0].gear.damage*100)+"%</b> \xB7 Repaired for next race</p>")+(sl&&!ge?"<p>Weather changed mid-race. Best time unchanged.</p>":"")+(s?"<p><b>New personal best!</b></p>":"")+(_e()?"<p>"+_e().goal+(_e().boosts||_e().hits!=null||_e().fast||_e().peak?" \xB7 "+bl(_e(),Nt[0],i):"")+"</p>":"")+(Be()?"<p>"+(Nt[0].pit.stops?Nt[0].pit.stops+" stops \xB7 "+Fe.endurance[-2-Ne]+" best points":"Pit stop missed \xB7 no points")+" \xB7 Series "+Fe.endurance.reduce((o,a)=>o+a,0)+"/40</p>":"")+(n?"<p><b>Unlocked "+Wu(Ne+1)+"</b></p>":"")+(il?"":"<p>Storage unavailable. Progress lasts for this session.</p>"),[...Be()?[["Endurance",()=>{ni(),ep()}]]:e&&Ne<si.length-1?[["Next level",()=>No(si[Ne+1].track,Ne+1)]]:[],["Race again",()=>ul()],...ei?[["Replay & photo",pp]]:[],["Garage",ni]])}addEventListener("resize",()=>{if(Ce&&oe!=="loading"){if(Ce.resize(),oe==="replay")return Qh?.();if(oe==="inspection")return lu(yp);Ce.draw(Nt,oe==="garage",ge&&oe!=="garage")}});function cl(i){return new Promise((t,e)=>{let n=new MessageChannel,s=setTimeout(()=>{n.port1.close(),e(Error("timeout"))},9e3);n.port1.onmessage=r=>{clearTimeout(s),n.port1.close(),t(r.data)},parent.postMessage({game:"coastline",req:i},N2,[n.port2])})}function _r(i="leave"){hl++,clearTimeout(ru),As&&cl({op:i,id:As}).catch(()=>{}),As=null,Bi=null,Jh=!1}function O2(i){pi.quiet(),oe="result",cancelAnimationFrame(Fo),_r(),gn("Race unavailable",i,[["Garage",ni]])}async function k2(){K("record").textContent="Checking Play Together permissions\u2026",K("go").disabled=!0;try{let{modes:i}=await cl({op:"modes"});K("scope").replaceChildren(...i.map(t=>new Option({class:"My class",quick:"My year",family:"My family"}[t],t))),K("go").disabled=!i.length,K("record").textContent=i.length?"Only approved, available racers can join.":"Ask a parent or teacher to enable Play Together."}catch{K("record").textContent="Online racing isn\u2019t available yet."}}async function z2(){_r();let i=hl;oe="waiting",gn("Finding a racer","Waiting for another approved student to choose the same group.",[["Cancel",ni]]);let t=Ze[0];await vp({op:"join",mode:K("scope").value,car:t.car,color:t.color},i)}var tu=!1;function xp(){if(tu||!As)return;clearTimeout(ru);let{d:i,x:t,v:e}=Nt[0];vp(oe==="waiting"?{op:"tick",id:As}:{op:"tick",id:As,d:i,x:t,v:e},hl)}async function vp(i,t){let e=performance.now();tu=!0;let n;try{n=await cl(i)}catch{}if(t!==hl){n?.id&&i.op==="join"&&cl({op:"leave",id:n.id}).catch(()=>{});return}if(tu=!1,!n||!["race","waiting"].includes(n.state))return O2({denied:"Play Together permission is required.",busy:"An earlier race is still open. Close it or wait a few seconds.",closed:"The session ended. Check your group and try again."}[n?.state]||"Connection lost. Please try again.");if(As=n.id,n.state==="race"){let s=performance.now();if(Bi={...n,at:s},oe==="waiting"&&(hp=(e+s)/2-n.ms,ul(n)),n.win!==null){pi.quiet(),oe="result",cancelAnimationFrame(Fo),_r(),gn(n.win===0?"Dead heat!":n.win>0?"You won!":"Race complete","You \xB7 "+Vn(n.time/1e3)+"<br>Rival \xB7 "+Vn(n.peerTime/1e3),[["Garage",ni]]);return}}ru=setTimeout(xp,n.state==="waiting"?1600:550)}addEventListener("pagehide",()=>_r());async function V2(){try{Ce=await Zh(K("road"),0,2,null,mn),K("load").hidden=!0,K("garage").hidden=!1,de&&(K("designs").hidden=!0,K("modes").hidden=!0,K("toolbar").hidden=!0,K("online").hidden=!1,K("pause").textContent="\u22EF",K("pause").setAttribute("aria-label","Race options")),ni()}catch(i){K("load").hidden=!0,console.error(i),gn("3D graphics unavailable","Open the game in a browser with WebGL 2 enabled.",[["Acorn Shire",()=>{location.href="./"}]])}}V2();var di=0,Do,yp=0;function lu(i){yp=i,oe="inspection",K("garage").hidden=!0,K("inspection").hidden=!1,K("inspected").textContent=qe[Nt[0].car].name,Array.from(K("presets").children).forEach((t,e)=>t.setAttribute("aria-pressed",e===i)),Ce.inspect(i)}K("insideCar").onclick=()=>lu(0);Array.from(K("presets").children).forEach((i,t)=>i.onclick=()=>lu(t));K("closeStudio").onclick=()=>{K("inspection").hidden=!0,oe="garage",K("garage").hidden=!1,Ce.draw(Nt,!0,!1)};function _p(i){oe!=="garage"||!Ce||(di=(di+i)%(2*Math.PI),Ce.turn(di),Ce.draw(Nt,!0,!1))}K("turnCar").onclick=()=>_p(Math.PI/4);K("garage").addEventListener("pointerdown",i=>{i.target!==K("garage")||!i.isPrimary||(Do=i.clientX,K("garage").setPointerCapture(i.pointerId))});K("garage").addEventListener("pointermove",i=>{if(Do==null||!i.isPrimary||!K("garage").hasPointerCapture(i.pointerId))return;let t=i.clientX-Do;Do=i.clientX,_p(t*6/Math.min(innerWidth,950))});K("garage").addEventListener("lostpointercapture",()=>{Do=null});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
