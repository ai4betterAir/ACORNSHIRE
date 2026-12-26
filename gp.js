(()=>{function cu(i=3600){let t=[],e=.08;function n(r,o,a,l,c=!1){let u=t[t.length-1];u&&r-u.t<e&&!c||(u?.t===r&&t.pop(),t.length>=i&&(t=t.filter((f,m)=>!(m%2)),e*=2),t.push({t:r,weather:a,time:l,players:o.map(({splits:f,lapBoosts:m,kit:d,...g})=>({...g,gear:{...g.gear,panels:[...g.gear.panels]},tyres:{...g.tyres},suspension:{...g.suspension,road:[...g.suspension.road]},pit:g.pit&&{...g.pit}}))}))}function s(r){let o=0,a=t.length-1;for(;a-o>1;){let d=a+o>>1;t[d].t<=r?o=d:a=d}let l=t[o],c=t[a];if(r<=l.t)return l;if(r>=c.t)return c;let u=(r-l.t)/(c.t-l.t),f=(d,g)=>d+u*(g-d),m=l.players.map((d,g)=>{let x=c.players[g],p={...d,suspension:{...d.suspension},gear:{...d.gear}};for(let h of["x","d","v","dx","turn","throttle","slip"])p[h]=f(d[h],x[h]);for(let h of["roll","pitch","heave","yaw"])p.suspension[h]=f(d.suspension[h],x.suspension[h]);p.suspension.road=d.suspension.road.map((h,b)=>f(h,x.suspension.road[b]));for(let h of["yaw","rearSlipDistance"])p.gear[h]=f(d.gear[h],x.gear[h]);return p});return{...l,t:r,players:m}}return{capture:n,read:s,get duration(){return t[t.length-1]?.t||0},get size(){return t.length}}}function lu(i,t,e,n,s){let r=D=>document.getElementById(D),o=i.duration,a=Math.max(0,o-8),l=["Cinema","Chase","Front","High"],c=0,u=a,f=0,m=.5,d=!1,g=!1,x,p,h=r("scrub"),b=r("playFilm"),y=r("filmCam"),_=r("filmSpeed");r("replay").hidden=!1,h.max=o;let v=r("orbit"),M=r("elevation"),w=r("distance");function T(){let D=n?Math.max(0,Math.min(1,(u-a)/8)):0,L=g?[+v.value,+M.value,+w.value]:[[.46+2.15*D*D*(3-2*D),1.67+.87*Math.cos(D*Math.PI),6.32],[.04,2.49,7.34],[2.83,1.31,6.72],[.31,5.27,5.35]][f],[N,G,F]=L,q=i.read(u);return t(q,{yaw:N,y:G,range:F,time:u,focus:c}),r("filmDriver").textContent="Car "+(c+1)+" / "+q.players.length,h.value=u,r("filmTime").textContent=s(u)+" / "+s(o),r("filmSpeedo").textContent=Math.round(q.players[c].v*3.6)+" km/h",_.textContent=m+"\xD7",y.textContent=l[f],L}function S(D){cancelAnimationFrame(x),d=D,p=performance.now(),b.textContent=D?"Pause":"Play",D&&(x=requestAnimationFrame(E))}function E(D){u=Math.min(o,u+m*Math.max(0,D-p)/1e3),p=D,T(),u>=o?S(!1):x=requestAnimationFrame(E)}function R(D){if(D){S(!1);let L=T();v.value=L[0],M.value=L[1],w.value=L[2]}g=D,r("photoTools").hidden=!D,r("filmTools").hidden=D,r("filmLabel").textContent=D?"PHOTO MODE":"RACE REPLAY",T()}function C(){S(!1),r("replay").hidden=!0,removeEventListener("keydown",U);for(let D of r("replay").querySelectorAll("input,button"))D.onclick=D.oninput=null;e()}function U(D){D.code==="Escape"&&(D.preventDefault(),g?R(!1):C())}addEventListener("keydown",U),r("results").onclick=C,r("filmDriver").onclick=()=>{c=(c+1)%i.read(0).players.length,T()},b.onclick=()=>{u>=o&&(u=0),S(!d)},h.oninput=()=>{S(!1),u=+h.value,T()},_.onclick=()=>{m=m===2?.25:m*2,T()},y.onclick=()=>{f=(f+1)%l.length,T()},r("whole").onclick=()=>{u=0,m=1,f=1,T(),S(!0)},r("finale").onclick=()=>{u=a,m=.5,f=0,T(),S(!0)},r("photo").onclick=()=>R(!0),r("backFilm").onclick=()=>R(!1);for(let D of[v,M,w])D.oninput=T;return r("saveShot").onclick=()=>{T(),r("road").toBlob(D=>{if(!D)return;let L=document.createElement("a");L.download="Coastline-GP-"+Math.round(u*1e3)+".png",L.href=URL.createObjectURL(D),L.click(),setTimeout(()=>URL.revokeObjectURL(L.href),3e4)},"image/png")},R(!1),S(n),T}var No=[{track:0,title:"Beacon relay",laps:4,place:3,weather:"Clear",front:"Rain",time:"Day",finish:"Sunset"},{track:9,title:"Autumn ascent",laps:4,place:3,weather:"Mist",front:"Clear",time:"Day",finish:"Sunset"},{track:10,title:"Redgum marathon",laps:5,place:2,weather:"Clear",front:"Dust",time:"Sunset",finish:"Night"},{track:11,title:"Harbour six",laps:6,place:1,weather:"Clear",front:"Rain",time:"Sunset",finish:"Night"}].map((i,t)=>({...i,id:-2-t,goal:(i.place===1?"Win":i.place===2?"Top two":"Podium")+" \xB7 1 pit stop"})),_r=i=>No[-2-i],hu=i=>[0,10,7,5,3][i]||0;function uu(i,t,e,n){if(!_r(t)||!n.done||!n.pit?.stops)return!1;let s=-t-2;return i[s]=Math.max(i[s],hu(e)),e<=_r(t).place}function ll(i){return No.every((t,e)=>i[e]>=hu(t.place))}var ji=i=>(i=Math.max(0,Math.min(1,i)),i*i*(3-2*i));function Fo(i,t,e){let n=i.front==="Rain",s=ji((t-14)/14)*(1-ji((t-i.laps*21)/22)),r={},o=e[i.weather],a=e[i.front];for(let c in o)r[c]=o[c]+(a[c]-o[c])*s;r.rain=n?s:0,r.dust=i.front==="Dust"?s:0;let l=ji(t/(i.laps*29));return{mix:s,road:r,sun:l,rain:r.rain,weather:s>.5?i.front:i.weather,time:l>.63?i.finish:i.time,event:i}}function hl(){return{stops:0,phase:"road",remaining:0,target:0,wear:0,tyre:"Road",choice:"Auto",exit:0}}function ul(i,t,e,n=0){let s=i.pit;if(!s||s.phase!=="road"||i.done)return!1;let r=t*(Math.floor((i.d+165+n*8)/t)+1);return r>=e?!1:(s.target=r-29-n*8,s.line=r,s.slot=n,s.phase="booked",!0)}function fu(i,t,e){let n=i.pit;if(!n||i.done)return!1;if(n.exit=Math.max(0,n.exit-e),n.phase==="road"||n.phase==="booked"){if(n.wear=Math.min(1,n.wear+i.v*e*(1+.9*i.slip+(i.brake?.45:0))/12500),n.phase==="road"||n.target-i.d>126)return!1;n.phase="in",n.v=i.v,n.x=i.x,n.distance=n.target-i.d,n.line=n.target+29+n.slot*8,n.entry=i.d,n.approach=Math.min(66,n.distance-28),n.duration=2*n.approach/(Math.max(14,i.v)+14),n.clock=0,i.accel=0,i.boost=i.hit=i.turn=i.dx=i.slip=i.contact=0,i.gear.yaw=i.gear.rate=i.gear.pressure=i.gear.chain=0,i.gear.sliding=!1}if(n.phase==="in"){if(n.clock+=e,i.throttle=0,i.brake=!0,n.clock<n.duration){let a=n.clock/n.duration;return i.v=Math.max(n.v,14)*(1-a)+14*a,i.d=n.entry+n.clock*(Math.max(n.v,14)+i.v)*.5,i.x=n.x+(4.64-n.x)*ji((i.d-n.entry)/n.approach),!0}i.x=4.64;let s=(n.distance-n.approach-14)/14,r=n.clock-n.duration,o=Math.min(2,Math.max(0,r-s));return i.v=14-7*o,i.d=n.entry+n.approach+14*Math.min(s,r)+o*(14-3.5*o),o>=2&&(i.d=n.target,n.phase="service",n.remaining=5,n.fit=n.choice==="Auto"?t.rain>.35||t.grip<=.75?"Wet":"Road":n.choice),!0}return n.phase==="out"?(i.v=Math.min(14,i.v+8*e),i.d+=i.v*e,i.x=4.64-2.82*ji((i.d-n.line+17)/13),i.throttle=.5,i.d>=n.line-4&&(n.phase="road",n.exit=2),!0):(n.remaining=Math.max(0,n.remaining-e),n.remaining||(n.phase="out",n.exit=2,n.stops++,n.wear=0,n.tyre=n.fit,i.gear.damage=0,i.gear.panels.fill(0),i.gear.shock=0,i.tyres.temperature=55,i.tyres.rotor=75,i.tyres.fade=0,i.tyres.ratio=1,i.brake=!1,i.accel=0),!0)}function du(i,t){let e=i.pit;if(!e)return 1;let n=t.rain??(t.grip<=.75?1:0);return(1-.165*e.wear**1.6)*(e.tyre==="Wet"?.93+.185*n:1-.038*n)}function pu(i,t){let e=t-i.d%t;if(e>112||e<7||i.d<0)return;let n=5.8-4.57*ji((112-e)/26)*ji((e-7)/10);i.x>n&&(i.x=n,i.dx=Math.min(0,i.dx))}var fl=i=>{let t=Math.max(0,Math.min(1,i));return t*t*(3-2*t)};function mu(i,t){let e=.51*Math.sin(.168*t+Math.sin(i*.83))+.32*Math.cos(i*2.18-t*.24)+.17*Math.sin(i*4.7+t*.42)+.21*fl((Math.abs(i)-3.5)/1.9);return fl((e-.23)/.66)}function gu(i,t,e=1/0){let n=t.rain??(t.grip<.75?1:0);if(!n||i.v<26)return 0;let s=e===1/0?i.d:(i.d%e+e)%e;return .5*(mu(i.x-.81,s)+mu(i.x+.81,s))*n*fl((i.v-26)/29)*(i.pit?.tyre==="Wet"?.36:1)}var cp=new Set([2,5,8,11]),lp=new Set([1,4,7,10]);function xu(){return{temperature:46,plane:0,rotor:40,grip:1,fade:0,water:0,downforce:0,ratio:1,shift:0}}var yr=(i,t,e)=>Math.max(t,Math.min(e,i));function vu(i,t,e,n,s,r){let o=i.tyres,a=cp.has(i.car),l=lp.has(i.car),c=t.rain!=null?t.rain>.4:t.grip<.75,u=t.dust!=null?t.dust>.55:t.grip>.8&&t.grip<.85,f=i.v,m=f*f,d=Math.min(1.4,Math.abs(e*m+1.5*i.dx)/25),g=i.brake?Math.min(1,f/15):0,x=(g*.84+d*.78+Math.min(1,i.slip)*2.2+.29*i.throttle)*Math.min(1,f/19),p=c?15:u?31:21,h=(.013+26e-5*f)*(c?1.8:1);o.temperature=yr(o.temperature+n*(x*2.37-(o.temperature-p)*h),p,127),o.rotor=yr(o.rotor+n*(g*f*3.2-(o.rotor-p)*(.059+f*.002)*(c?1.37:1)),p,821),o.fade=yr((o.rotor-(a?520:382))/790,0,.24);let b=a?74:l?54:64,y=yr(Math.abs(o.temperature-b)-13,0,69)*.0019;o.downforce=m*(a?3e-5:l?6e-6:16e-6),o.water=c?yr((f-23)/42,0,1)*(Math.abs(i.x)>5.12?.138:.043)*(l?.65:1):0,o.grip=1-y-o.water+o.downforce+(u&&l?.042:0);let _=gu(i,t,r);o.plane+=(_-o.plane)*(1-Math.exp(-n*(_>o.plane?12:4.2))),o.grip*=du(i,t)*(1-o.plane*.34);let v=[.205,.352,.51,.68,.843,1.12].findIndex(w=>f<=s*w),M=v<0?6:v+1;o.shift=Math.max(0,o.shift-n),M>o.ratio&&i.throttle>.4&&(o.shift=a?.046:.092),o.ratio=M}var Ts=(i,t,e)=>Math.min(e,Math.max(t,i));function _u(){return{yaw:0,rate:0,pressure:0,sliding:!1,chain:0,best:0,damage:0,shock:0,zone:0,panels:[0,0,0,0],heat:0,rearSlipDistance:0}}function yu(i,t,e,n,s,r){let o=i.gear;o.shock=Math.max(0,o.shock-s*2.2);let a=Ts((i.v-9)/14,0,1),l=t.drift&&!i.brake&&!i.hit?a:0;o.pressure+=(l-o.pressure)*(1-Math.exp(-s*(l?11:5.8*n))),o.pressure<.001&&(o.pressure=0);let c=Ts(i.turn+e*i.v*i.v*.023,-1,1),u=c*o.yaw<0,f=u?0:Ts(c*o.pressure*(.44+.13/n)*2.78/r,-.62,.62),m=6.7*n+(u?5:0);return o.rate+=((f-o.yaw)*m*m-1.64*m*o.rate)*s,o.yaw=Ts(o.yaw+o.rate*s,-.64,.64),Math.abs(o.rate)+Math.abs(o.yaw)<1e-4&&!o.pressure&&(o.yaw=o.rate=0),o.sliding=Math.abs(o.yaw)>.115&&i.v>11&&!i.hit&&!i.contact,o.sliding?(o.chain+=i.v*s,o.best=Math.max(o.best,o.chain)):o.chain=0,o.heat+=s*((i.brake?1.15:0)+o.pressure*.68-o.heat*.63),o.heat=Ts(o.heat,0,1),o.rearSlipDistance+=i.v*s*o.pressure*(t.gas?-.48:.84),Math.max(o.pressure*.73,Math.abs(o.yaw)*1.48)}function Bo(i,t,e){if(!i.gear||e<=1.5||i.done)return;let n=i.gear,s=Ts((e-1.5)*.052,.05,.68);n.shock=Math.min(1,s*1.8),n.zone=t,n.panels[t]+=s*(1-n.panels[t]),n.damage=Math.min(1,n.panels.reduce((r,o)=>r+o,0)*.7),n.rate*=.35,n.yaw*=.68,n.chain=0,n.sliding=!1}var Mr=[[2.81,.96,13,1430,4.54],[2.52,.94,12,1200,4.06],[2.81,.99,16,1110,4.86],[2.68,.95,14,1230,4.4],[3.06,.99,10,2190,4.98],[2.86,1,18,980,4.65],[2.77,.97,12,1620,4.67],[2.68,.94,11,1505,4.49],[2.93,1,17,1040,4.88],[2.79,.97,13.6,1485,4.78],[2.64,.96,11.4,1700,4.38],[2.94,1.03,18.6,1025,4.99]],bn=(i,t,e)=>Math.min(e,Math.max(t,i));function Mu(){return{pitch:0,roll:0,heave:0,load:1,stroke:[0,0,0,0],velocity:[0,0,0,0],road:[0,0,0,0],yaw:0,yawRate:0}}function bu(i,t,e,n=0){let[s,r,o]=Mr[i.car],a=i.suspension,l=i.v,c=bn(i.accel,-22,21),u=bn(t*l*l+1.3*i.dx,-32,32),f=13/o,m=bn(n*l*l,-6,6),d=0,g=0,x=0,p=0;for(let h=0;h<4;h++){let b=h%2?1:-1,y=h<2?-1:1,_=i.d-y*s/2,v=bn((Math.abs(i.x+b*r)-6.17)*5,0,1),M=.003*Math.sin(_*1.14+b)+v*(.058+.025*Math.cos(Math.PI*_));a.road[h]=M;let T=M+f*(b*u*.00155-y*c*.0022-m*.004)-a.stroke[h],S=o*o*T-1.43*o*a.velocity[h];a.velocity[h]+=S*e;let E=a.stroke[h]=bn(a.stroke[h]+a.velocity[h]*e,-.107,.122);g+=b*E,x-=y*E,d+=E,p+=Math.max(0,E-M-.024)}a.roll=g/(4*r),a.pitch=x/(2*s),a.heave=d/4,a.load=bn(1+m*.019-p*.46-.35*Math.abs(a.roll),.79,1.09),a.yawRate+=(-97*a.yaw-13*a.yawRate)*e,a.yaw=bn(a.yaw+a.yawRate*e,-.115,.115)}function Su(i,t,e){for(let n=0;n<i.length;n++)for(let s=n+1;s<i.length;s++){let r=i[n],o=i[s];if(r.done||o.done)continue;let a=o.d-r.d-Math.round((o.d-r.d)/t)*t;if(Math.abs(a)>5.8)continue;let l=o.x-r.x,c=Mr[r.car],u=Mr[o.car],f=c[1]+u[1]+.13,m=(c[4]+u[4])*.5,d=f-Math.abs(l),g=m-Math.abs(a),x=Math.sign(l)||1,p=Math.sign(a)||1,h=(r.v-o.v)*p;if(d<=0||g+Math.max(0,h*e)<=0)continue;let b=u[3]/(c[3]+u[3]),y=1-b,_=g>d,v;if(_){let M=Math.max(0,(r.dx-o.dx)*x),w=M*1.18;r.dx-=x*w*b,o.dx+=x*w*y;let T=Math.min(.32,d+.012);r.x=bn(r.x-x*T*b,-5.8,5.8),o.x=bn(o.x+x*T*y,-5.8,5.8);let S=Math.min(1.8,M*.28);r.v=Math.max(0,r.v-S*b),o.v=Math.max(0,o.v-S*y),v=M}else{if(h<=0)continue;let M=h*1.14;r.v=bn(r.v-p*M*b,0,65),o.v=bn(o.v+p*M*y,0,65);let w=bn(l*h*.17,-3.8,3.8);r.dx-=w*b,o.dx+=w*y,v=h}if(v>1.1)for(let M of[r,o]){if(M.contact<=0){M.contacts++;let T=M===r?1:-1;Bo(M,_?x*T>0?3:2:p*T>0?0:1,v)}M.contact=.39;let w=bn(v*.135,0,1.65);M.suspension.yawRate+=(M===r?-1:1)*x*p*w,v>5&&(M.boost=0)}}}var Sn=[{name:"Lighthouse Loop",scene:"bay",length:1200,tag:"Coastal bends",points:[[0,0,0],[0,0,-95],[45,3,-166],[153,8,-169],[208,10,-84],[302,5,-59],[360,2,18],[307,0,95],[207,1,99],[114,4,163],[14,2,114]]},{name:"Alpine Crest",scene:"alps",length:1400,tag:"Mountain switchbacks",points:[[0,1,0],[12,6,-97],[80,14,-159],[152,19,-126],[157,14,-44],[234,9,-39],[293,13,-116],[361,15,-95],[370,9,12],[301,4,85],[218,1,92],[138,2,48],[62,0,103],[4,0,75]]},{name:"Copper Canyon",scene:"mesa",length:1600,tag:"Sweeping desert turns",points:[[0,0,0],[-54,3,-123],[-9,6,-196],[104,3,-173],[199,2,-206],[261,6,-158],[217,11,-47],[275,12,15],[373,8,25],[388,3,104],[298,0,173],[162,5,189],[47,7,147],[41,4,67]]},{name:"Midnight Quay",scene:"night",length:1800,tag:"City lights and chicanes",points:[[0,0,0],[0,0,-132],[50,2,-182],[212,2,-182],[265,1,-126],[240,0,-48],[289,1,0],[405,5,0],[457,4,54],[450,0,161],[380,0,206],[300,1,145],[221,0,148],[151,1,205],[55,0,205],[0,0,149],[51,2,78]]},{name:"Skyspan Bay",scene:"span",biome:0,length:1680,tag:"Cable bridges and marinas",points:[[0,2,0],[0,5,-175],[37,5,-260],[155,1,-284],[225,0,-208],[306,2,-163],[415,4,-202],[502,7,-127],[488,5,-7],[396,4,53],[222,4,53],[147,0,126],[44,1,116],[0,2,62]]},{name:"Cedar Pass",scene:"cedar",biome:1,length:1840,tag:"Forest climbs and galleries",points:[[0,1,0],[0,10,-146],[55,17,-214],[145,24,-189],[172,27,-93],[220,23,-32],[308,17,-82],[360,15,-195],[444,9,-205],[508,4,-127],[486,1,-15],[394,6,81],[284,12,92],[196,9,167],[111,4,149],[48,2,84]]},{name:"Sunstone Circuit",scene:"sunstone",biome:2,length:1960,tag:"Pit straight and desert esses",points:[[0,0,0],[0,0,-212],[64,3,-283],[205,5,-272],[266,10,-192],[358,15,-178],[439,11,-247],[536,8,-207],[594,5,-98],[564,1,66],[480,4,124],[400,5,74],[332,2,13],[194,0,61],[75,0,123],[0,0,76]]},{name:"Prism Marina",scene:"prism",biome:3,length:2040,tag:"Illuminated waterfront",points:[[0,3,0],[0,3,-183],[69,3,-257],[162,4,-231],[237,6,-123],[356,2,-116],[440,3,-215],[562,3,-184],[615,1,-90],[592,2,38],[518,5,87],[387,5,92],[286,2,173],[200,2,162],[154,2,80],[60,3,80]]},{name:"Chalkwater Run",scene:"chalk",biome:0,expanse:!0,length:1880,tag:"Sea arches and sailboats",gaps:[[40,287],[807,955],[1492,1646]],points:[[0,0,0],[0,0,-163],[68,1,-242],[187,2,-220],[256,6,-145],[354,8,-155],[475,3,-239],[579,1,-212],[602,0,-110],[487,2,-20],[427,6,89],[331,8,100],[230,3,32],[117,1,90],[21,0,72]]},{name:"Emberleaf Ridge",scene:"ember",biome:1,expanse:!0,length:2090,tag:"Autumn climbs and timber spans",gaps:[[321,448],[1120,1230],[1694,1804]],points:[[0,4,0],[0,9,-187],[61,20,-270],[148,25,-222],[189,22,-102],[254,17,-62],[330,16,-115],[396,24,-270],[491,29,-283],[562,23,-180],[533,17,-48],[577,13,68],[484,8,173],[350,4,152],[229,2,80],[95,1,149],[11,3,96]]},{name:"Redgum Range",scene:"redgum",biome:2,expanse:!0,length:2210,tag:"Radio dishes and fast sweepers",gaps:[[485,607],[1296,1406]],points:[[0,1,0],[0,2,-230],[89,3,-336],[237,10,-322],[327,13,-224],[425,5,-239],[564,3,-339],[692,6,-250],[661,10,-102],[522,5,-28],[524,3,105],[414,7,185],[293,9,109],[195,5,50],[83,3,114],[11,2,71]]},{name:"Docklight GP",scene:"dock",biome:3,expanse:!0,length:2380,tag:"Freight cranes and floodlights",gaps:[[57,268],[891,1026],[1728,1962]],points:[[0,0,0],[0,0,-219],[79,1,-309],[259,1,-324],[351,3,-207],[473,2,-186],[579,1,-284],[732,0,-272],[797,0,-149],[744,2,-35],[601,2,-9],[539,3,71],[419,2,169],[263,0,150],[144,0,226],[34,0,176]]}],dl=[["Wheels","Factory","Graphite","Bronze","Champion gold","Silver","Glacier blue","Crimson","Emerald","Copper rose","Polar white","Burnished brass","Obsidian"],["Stripes","Factory","Clean","Ice white","Sunset","Ocean","Ember","Crown gold","Circuit checks","Aurora","Sunflare","Diamond twin"],["Rear aero","Factory","Carbon lip","Race wing","Twin wing"],["Lights","Clear","Ice blue","Amber","Violet","Mint","Rose","Lemon","Apricot","Arctic"],["Trim","Standard","Tow loops","Rally lamps","Carbon fins","Aero fences","Pod lamps"],["Spokes","Original","Six spoke","Cross mesh","Turbine","Star ten","Split eight","Fan sixteen"]],wu={9:["Roof panel","Obsidian","Body colour","Champagne"],10:["Expedition","Roof lights","Twin rails","Smooth"],11:["Engine cover","Louvres","Painted vents","Glass"],6:["Roof","Body colour","Black lacquer","Ivory"],7:["Roof rack","Rails","Touring basket","Clean"],8:["Dorsal fin","Carbon","Body colour","Smooth"],1:["Roof","Rally scoop","Smooth","Painted scoop"],2:["Accents","Sunburst","Ice white","Copper"],3:["Seats","Caramel","Espresso","Ivory"]};function ko(i){return wu[i]?[...dl,wu[i]]:dl}var hp=[[0,2],[3,2],[2,2],[1,2],[4,2],[3,3],[4,3],[0,3],[0,5],[1,4],[3,4],[0,6],[1,5],[3,5],[0,7],[1,6],[5,4],[0,8],[4,4],[1,7],[3,6],[4,5],[0,9],[1,8],[0,10],[3,7],[5,5],[1,9],[0,11],[3,8],[5,6],[1,10]],Kn=[{track:0,laps:1,title:"First flag",goal:"Finish one lap"},{track:1,laps:1,title:"Peak boost",goal:"Hit one boost strip",boosts:1},{track:2,laps:1,title:"Desert sprint",goal:"Finish within 49 seconds",limit:49},{track:3,laps:1,title:"City podium",goal:"Finish in the top three",place:3},{track:0,laps:2,title:"Clean coast",goal:"Hit the rails at most twice",hits:2},{track:1,laps:2,title:"Summit run",goal:"Collect four boosts",boosts:4},{track:2,laps:2,title:"Copper chase",goal:"Finish in the top two",place:2},{track:3,laps:2,title:"Harbour final",goal:"Win the night race",place:1},{track:0,laps:1,title:"Coastal shower",weather:"Rain",time:"Day",goal:"Finish with no rail hits",hits:0},{track:1,laps:2,title:"Cloud line",weather:"Mist",time:"Day",goal:"Set a lap under 36 s",fast:36},{track:2,laps:2,title:"Dust runner",weather:"Dust",time:"Sunset",goal:"Reach 185 km/h and finish",peak:185},{track:3,laps:2,title:"Neon spray",weather:"Rain",time:"Night",goal:"Top three with four boosts",place:3,boosts:4},{track:0,laps:3,title:"Golden hour",weather:"Clear",time:"Sunset",goal:"Three laps within 88 s",limit:88},{track:1,laps:3,title:"Mountain storm",weather:"Rain",time:"Day",goal:"Six boosts, at most four hits",boosts:6,hits:4},{track:2,laps:3,title:"Canyon rally",weather:"Dust",time:"Day",goal:"Top two and a lap under 43 s",place:2,fast:43},{track:3,laps:3,title:"Midnight crown",weather:"Rain",time:"Night",goal:"Win \xB7 6 boosts \xB7 max 3 hits",place:1,boosts:6,hits:3},{track:4,title:"Bridge sprint",weather:"Clear",time:"Day",laps:2,goal:"Top three \xB7 195 km/h",place:3,peak:195},{track:5,title:"Forest ascent",weather:"Clear",time:"Day",laps:2,goal:"Two laps \xB7 max one rail hit",hits:1},{track:6,title:"Slipstream cup",weather:"Clear",time:"Sunset",laps:2,goal:"Top two \xB7 6 boosts",place:2,boosts:6},{track:7,title:"Prism pursuit",weather:"Clear",time:"Night",laps:2,goal:"Podium \xB7 lap under 48 s",place:3,fast:48},{track:4,title:"Crosswind",weather:"Rain",time:"Sunset",laps:3,goal:"At least 2 boosts each lap",each:2},{track:5,title:"Cloud forest",weather:"Mist",time:"Day",laps:3,goal:"Top two \xB7 max 3 rail hits",place:2,hits:3},{track:6,title:"Dust endurance",weather:"Dust",time:"Day",laps:3,goal:"Beat 143 s \xB7 8 boosts",limit:143,boosts:8},{track:7,title:"Marina masters",weather:"Rain",time:"Night",laps:3,goal:"Win \xB7 8 boosts \xB7 max 3 hits",place:1,boosts:8,hits:3},{track:8,title:"Cliff sprint",weather:"Clear",time:"Day",laps:2,goal:"Podium \xB7 4 boosts",place:3,boosts:4},{track:9,title:"Copper leaves",weather:"Clear",time:"Day",laps:2,goal:"Lap under 55 s \xB7 max 2 hits",fast:55,hits:2},{track:10,title:"Signal chase",weather:"Clear",time:"Sunset",laps:2,goal:"Reach 210 km/h \xB7 top two",peak:210,place:2},{track:11,title:"Freight lights",weather:"Clear",time:"Night",laps:2,goal:"Top two \xB7 3 boosts per lap",place:2,each:3},{track:8,title:"Rising tide",weather:"Rain",time:"Day",laps:3,goal:"Podium \xB7 no rail hits",place:3,hits:0},{track:9,title:"Ridge pursuit",weather:"Mist",time:"Day",laps:3,goal:"Top two \xB7 lap under 53 s",place:2,fast:53},{track:10,title:"Red horizon",weather:"Dust",time:"Day",laps:3,goal:"Beat 160 s \xB7 3 boosts per lap",limit:160,each:3},{track:11,title:"Docklight crown",weather:"Rain",time:"Night",laps:3,goal:"Win \xB7 10 boosts \xB7 max 2 hits",place:1,boosts:10,hits:2}];function Tu(i,t,e){return t.done>0&&(!i.each||t.lapBoosts?.length===i.laps&&t.lapBoosts.every(n=>n>=i.each))&&e<=(i.place??4)&&t.done<=(i.limit??1/0)&&t.boosts>=(i.boosts??0)&&t.hits<=(i.hits??1/0)&&(!i.fast||t.fastest<i.fast)&&(!i.peak||t.peak>=i.peak)}function br(i,t){if(i===6||t<2||i===0&&t===4)return 0;if(i===5&&t<4)return t===2?2:5;let e=hp.findIndex(([n,s])=>i===n&&t===s);return e<0?i===1?3:6:e+1}function Eu(i){let t=[];return dl.forEach(([e,...n],s)=>n.forEach((r,o)=>{i>0&&br(s,o)===i&&t.push(e.toLowerCase()+" \xB7 "+r)})),t.join(" and ")}function pl(i,t,e){let n=[];return i.each&&n.push(t.lapBoosts.some(s=>s<i.each)?"Lap target missed":"Lap boosts "+(t.boosts-t.lastBoosts)+"/"+i.each),i.place&&n.push(i.place===1?"Win":"Top "+i.place),i.boosts&&n.push("Boosts "+t.boosts+"/"+i.boosts),i.hits===0?n.push(t.hits?"Rail touched":"Keep clear of rails"):i.hits!=null&&n.push("Hits "+t.hits+"/"+i.hits),i.peak&&n.push("Peak "+t.peak+"/"+i.peak+" km/h"),i.fast&&n.push("Lap "+(Number.isFinite(t.fastest)?t.fastest.toFixed(2):"\u2013")+" / "+i.fast+" s"),i.limit&&n.push(Math.max(0,i.limit-Math.max(0,e)).toFixed(1)+" s left"),n.join(" \xB7 ")||i.goal}function ml(i,t,e,n){return n>=0?"cup-"+n:i+"-"+t+(e==="Clear"?"":"-"+e)}function Au(i){let t={completed:0,times:{},drivers:[]},e={};try{e=JSON.parse(i)||{}}catch{}Number.isInteger(e.completed)&&e.completed>=0&&e.completed<=Kn.length&&(t.completed=e.completed),t.endurance=Array.from({length:4},(r,o)=>[3,5,7,10].includes(e.endurance?.[o])?e.endurance[o]:0);for(let[r,o]of Object.entries(e.times||{}))/^(?:(?:[0-9]|1[01])-[12](?:-Rain|-Dust|-Mist)?|endurance-[0-3]|cup-(?:[0-9]|[12][0-9]|3[01]))$/.test(r)&&Number.isFinite(o)&&o>0&&(t.times[r]=o);let n=r=>Number.isInteger(r)&&r>=0&&r<Oo.length;function s(r,o){return{color:n(r?.color)?r.color:Oo[o],kit:ko(o).map((a,l)=>{let c=r?.kit?.[l];return Number.isInteger(c)&&c>=0&&c<a.length-1&&br(l,c)<=t.completed?c:0})}}for(let r=0;r<2;r++){let o=e.drivers?.[r],a=n(o?.car)?o.car:r,l={};for(let c=0;c<Oo.length;c++)c!==a&&o?.setups?.[c]&&(l[c]=s(o.setups[c],c));t.drivers.push({car:a,...s(o,a),setups:l})}return t}var Oo=[0,1,2,5,3,4,6,7,8,9,10,11];function gl(i){return{color:Oo[i],kit:ko(i).map(()=>0)}}function Cu(i,t){i.car!==t&&(i.setups[i.car]={color:i.color,kit:i.kit},Object.assign(i,{car:t},i.setups[t]??gl(t)),delete i.setups[t])}var Ze=[{name:"Marlin GT",type:"All-round coup\xE9",max:53,acc:11,grip:1.02},{name:"Kestrel R",type:"Agile rally hatch",max:49,acc:13,grip:1.22},{name:"Skyrill S",type:"Long-tail racer",max:57,acc:9,grip:.88},{name:"Solara RS",type:"Open speedster",max:54,acc:12,grip:1.08},{name:"Ridgeline X",type:"4\xD74 rally truck",max:48,acc:14,grip:1.31},{name:"Vortex P1",type:"Track prototype",max:60,acc:8,grip:.93},{name:"Sable V8",type:"Heritage fastback",max:56,acc:11.5,grip:.97},{name:"Tern XR",type:"Rally estate",max:51,acc:13.4,grip:1.24},{name:"Lucent LM",type:"Endurance prototype",max:61,acc:8.8,grip:.95},{name:"Brisa GT",type:"Grand tourer",max:58,acc:10.8,grip:1.06},{name:"Torren RX",type:"All-terrain rally",max:52,acc:13.6,grip:1.19},{name:"Velune X",type:"Ground-effect racer",max:63,acc:9.6,grip:.96}],jn=["#be1026","#1262c8","#ffb91c","#007774","#e2e5eb","#812894","#ff591b","#90cc22","#14dce5","#c42367","#ffda31","#a694ff"],Vt=1200,On=Vt*2,Li=[[88,-3],[271,3],[492,-2.8],[698,3],[901,-3],[1082,2.5]],Ru=Li;function Sr(i,t=2){Vt=Sn[i].length,On=Vt*t,Li=i===0?Ru:Ru.map(([e,n],s)=>[Math.round((e+s*4)*Vt/1200),n*(i%2?-1:1)])}var Qe=(i,t,e)=>Math.max(t,Math.min(e,i));function Es(i,t,e){return{car:i,color:t,x:e?2.6:-2.6,d:0,v:0,dx:0,boost:0,hit:0,turn:0,done:0,brake:!1,boosts:0,hits:0,throttle:0,slip:0,accel:0,draft:0,contacts:0,contact:0,suspension:Mu(),gear:_u(),tyres:xu(),peak:0,splits:[],lapBoosts:[],lastBoosts:0,last:0,fastest:1/0,passLane:0,passUntil:-1/0}}var Qi={Clear:{grip:1,drive:1,stop:1,sight:115,pace:1},Rain:{grip:.72,drive:.81,stop:.71,sight:83,pace:.916},Mist:{grip:.91,drive:.95,stop:.91,sight:58,pace:.962},Dust:{grip:.81,drive:.86,stop:.82,sight:75,pace:.944}},xl=[{name:"Apex",pace:48.8,line:1.1,vision:1,attack:.95,pads:[0,2,3,5]},{name:"Comet",pace:47.5,line:-1.9,vision:.84,attack:1.12,pads:[1,2,4]},{name:"Reef",pace:44.6,line:2.3,vision:1.1,attack:.86,pads:[0,3,4]}];function Iu(i,t="Club"){return i<0?{Rookie:-10,Club:0,Expert:7}[t]??0:i<8?-8+i*1.3:i<16?-4+(i-8)*1.35:i<24?1.6+(i-16)*.65:2.4+(i-24)*.56}function Pu(i,t){return t.grip*i.suspension.load*i.tyres.grip*(1+(Ze[i.car].grip-1)*.55)*(Math.abs(i.x)>5.19?.8:1)}function Du(i,t,e){return Math.sqrt(31*Pu(i,e)/Math.max(.001,Math.abs(t)))}function vl(i,t,e,n=1){let s=72,r=0,o=0,a=Math.min(t.sight,14+i.v*1.72*n);for(let l=0;l<=a;l+=9){let c=e(i.d+l),u=Du(i,c,t),f=Math.sqrt(u*u+28*t.stop*Math.max(0,l-i.v*.19));f<s&&(s=f,r=c,o=l)}return{speed:s,curve:r,distance:o}}function up(i,t){if(i.v<16)return 0;let e=0;for(let n of t){let s=n.d-i.d;n.done||s<4.6||s>22||(e=Math.max(e,(1-Math.abs(n.x-i.x)/1.65)*(1-(s-4.6)/17.4)))}return e}function fp(i,t,e,n,s,r=Qi.Clear,o=0,a=0){if(i.done)return;vu(i,r,e,n,Ze[i.car].max,Vt);let l=Ze[i.car],c=i.v,u=Pu(i,r);i.draft=a,i.contact=Math.max(0,i.contact-n),i.boost=Math.max(0,i.boost-n),i.hit=Math.max(0,i.hit-n),i.brake=!!t.brake,i.brake&&(i.boost=0);let f=t.steer??+!!t.right-+!!t.left;i.turn+=(f-i.turn)*(1-Math.exp(-n*(12-c*.085)*r.grip));let m=yu(i,t,e,u,n,Mr[i.car][0]);i.gear.pressure>.1&&(i.boost=0);let d=Du(i,e,r),g=c/d,x=Qe(.59*g*g+.18*Math.abs(i.turn),0,.93),p=Math.sqrt(1-x*x),h=i.boost?65:l.max*r.pace*(t.gas?1:.6),b=t.gas||i.boost?1:.59;i.throttle=i.brake?0:i.throttle+(b-i.throttle)*(1-Math.exp(-n*10));let y=.34+c*c*.00131*(1-.55*a),_=l.acc*i.throttle*(i.tyres.shift>0?.48:1)*(1-.16*c/l.max)+(i.boost?11:0)+a*1.55,v=Math.min(_,(i.boost?24:14)*r.drive*p),M=(1-.32*i.tyres.plane)*20.5*r.stop*(1-i.tyres.fade)*(.42+.58*p),w=Qe((g-1)*1.4,0,1),T=Math.abs(i.x)>5.19,S=(i.brake?-M:c>h+.01?-4.8:v)-y-o*9.81-w*9-m*(t.gas?9:15)-Math.max(0,i.gear.damage-.48)*c*.058-(T?2.65:0);i.v=Qe(c+(i.hit>0?Math.min(-3,S):S)*n,0,Math.max(c,h)),i.accel=(i.v-c)/n,i.slip=Math.max(w,m),i.peak=Math.max(i.peak,Math.round(i.v*3.6));let E=Qe(-e*c*c*(.063+.039*w)/u,-8,8),R=(1-.39*w)*(i.brake?.81:1),C=Math.abs(f)<.01?Qe(i.x*(c<35?.89:.43),-4,4):0,U=(i.turn*9.9*u*R-C)*Math.min(1,i.v/7)+E;if(i.dx+=(U*(1-m*.63)+3.1*i.gear.yaw-i.dx)*(1-Math.exp(-n*7.8*u*(1-m*.74))),i.x+=i.dx*n,Math.abs(i.x)>5.8){if(!i.hit){let N=Math.abs(i.dx);i.v*=Qe(.965-.049*N-.25*N/Math.max(12,c),.49,.935),i.suspension.yawRate+=Math.sign(i.x)*Math.min(1.8,N*.28),Bo(i,i.x>0?3:2,N+c*.115),i.hits++,i.hit=.29+.06*Math.min(9,N)}i.x=Math.sign(i.x)*5.64,i.dx=-Math.sign(i.x)*Math.min(4,1.9+Math.abs(i.dx)*.22),i.boost=0}let D=i.d;i.d+=n*(i.v+c)*.5;for(let[N,G]of Li){let F=N+Math.floor(D/Vt)*Vt;D<F&&i.d>=F&&Math.abs(G-i.x)<1.85&&(!i.brake&&!t.drift&&(i.boost=2.15),i.boosts++)}let L=(i.splits.length+1)*Vt;if(i.d>=L){let N=s-(i.d-L)/Math.max(.1,(c+i.v)*.5),G=N-i.last;i.splits.push(G),i.lapBoosts.push(i.boosts-i.lastBoosts),i.lastBoosts=i.boosts,i.fastest=Math.min(i.fastest,G),i.last=N,i.d>=On&&(i.done=N,i.d=On,i.v=0)}}function dp(i,t,e,n=0,s=Qi.Clear,r=()=>e,o=[]){let a=xl[t],l=vl(i,s,r,a.vision),c=(i.d%Vt+Vt)%Vt,u=Li.findIndex(([w])=>w>c),f=u<0?0:u,m=Li[f][0]-c+(u<0?Vt:0),d=Qe(r(i.d+9)*115,-2.65,2.65),g=a.line*.58+d;l.distance>30&&(g=a.line*.42-Math.sign(l.curve)*2.3),m<62&&(a.pads.includes(f)||n>2&&t===0)&&l.speed>24&&(g=Li[f][1]);let x=Vt>=1880&&o.length?Ze[o[0].car].max:65,p=Math.min(a.pace+n,Ze[i.car].max,x-1)*s.pace,h=null,b=1/0;for(let w of o){if(w===i||w.done)continue;let T=w.d-i.d;T>0&&T<b&&T<22&&Math.abs(w.x-i.x)<2.45&&(h=w,b=T)}if(h&&i.d>=i.passUntil&&(i.v>h.v-.8||b<10)){let w=[h.x-2.93,h.x+2.93].filter(T=>Math.abs(T)<4.83&&!o.some(S=>S!==i&&!S.done&&Math.abs(S.d-i.d)<13&&Math.abs(T-S.x)<2.32));w.length?(i.passLane=w.sort((T,S)=>Math.abs(g-T)-Math.abs(g-S))[0],i.passUntil=i.d+Math.max(25,i.v*1.24)):p=Math.min(p,Math.max(0,h.v+(b-8)*.73))}i.d<i.passUntil&&(g=i.passLane);for(let w of o)w===i||w.done||Math.abs(w.d-i.d)>5.3||Math.abs(w.x-g)>2.42||(g=Qe(w.x+(i.x>=w.x?2.55:-2.55),-4.85,4.85));let y=g-i.x-i.dx*.23+e*i.v*i.v*.016/s.grip,_=l.speed*(a.attack+.17+n*.026),v=Math.min(p,_),M=i.v>_+2.1||h&&b<7&&i.v>p+2;return{steer:Qe(y*.56,-1,1),gas:!M&&i.v<v,brake:M}}function Lu(i,t,e,n,s,r,o,a,l=!1){let c=l?i.slice(0,1):i,u=c.map((d,g)=>t[g]||dp(d,g-1,e(d.d),a,o,e,i)),f=c.map(d=>fu(d,o,s));l||Su(f.some(Boolean)?c.filter((d,g)=>!f[g]):c,Vt,s);let m=c.map(d=>l?0:up(d,i));c.forEach((d,g)=>{f[g]||(fp(d,u[g],e(d.d),s,r,o,n(d.d),m[g]),d.pit&&pu(d,Vt),bu(d,e(d.d),s,(n(d.d+2)-n(d.d-2))/4))})}var wr=["Chase","Cinematic","Bonnet","Cockpit"];function Tr(i,t=!1){let e={camera:"Chase",skill:"Club",quality:"Auto",weather:"Clear",time:"Circuit",volume:35,motion:!t},n;try{n=JSON.parse(i)}catch{return e}if(!n)return e;for(let[s,r]of Object.entries({camera:wr,skill:["Rookie","Club","Expert"],quality:["Auto","Economy","Balanced","High"],weather:["Clear","Rain","Mist","Dust"],time:["Circuit","Day","Sunset","Night"],motion:[!0,!1]}))r.includes(n[s])&&(e[s]=n[s]);return Number.isInteger(n.volume)&&(e.volume=Qe(n.volume,0,100)),e}var pp=[[860,7300,6,.43],[1050,7950,4,.71],[1130,8950,10,.35],[920,8100,8,.53],[680,5400,8,.84],[1240,9700,6,.26],[760,6950,8,.66],[975,7850,5,.53],[1160,9390,10,.31],[725,7650,8,1.07],[920,7180,5,.94],[1080,9480,10,1.24]];function _l(i){let[t,e,n,s]=pp[i.car],r=i.v/Ze[i.car].max,o=[.205,.352,.51,.68,.843,1.12],a=o.findIndex(f=>r<f),l=a<0?5:a,c=Qe(r/o[l],0,1),u=Math.round(t+(e-t)*c);return{rpm:u,gear:l+1,rev:c,frequency:u*n/120,edge:s}}function Uu(){let i,t,e=[],n,s;function r(){i=new AudioContext,t=i.createGain(),t.gain.value=0,t.connect(i.destination);let a=i.createBuffer(1,i.sampleRate*2,i.sampleRate),l=a.getChannelData(0);for(let f=0;f<l.length;f++)l[f]=Math.random()*2-1;function c(f,m,d){let g=i.createBiquadFilter(),x=i.createGain();return g.type=m,g.frequency.value=d,x.gain.value=0,f.connect(g).connect(x).connect(t),f.start(),{source:f,level:x.gain,hz:g.frequency}}let u=f=>{let m=i.createBufferSource();return m.buffer=a,m.loop=!0,c(m,"bandpass",f)};n=u(3100),e=[0,1].map(()=>{let f=i.createOscillator(),m=i.createOscillator();return f.setPeriodicWave(i.createPeriodicWave(new Float32Array(9),new Float32Array([0,1,.56,.31,.2,.3,.1,.11,.04]))),m.type="triangle",{high:c(f,"lowpass",800),low:c(m,"lowpass",360),tyre:u(1600)}})}function o(a,l,c=.045){a.setTargetAtTime(l,i.currentTime,c)}return{start(a){if(clearTimeout(s),!!a)try{i||r(),i.state==="suspended"&&i.resume().catch(()=>{})}catch{t=null}},quiet(){t&&(o(t.gain,0,.012),clearTimeout(s),s=setTimeout(()=>i.suspend().catch(()=>{}),320))},update(a,l,c){if(!t)return;let u=document.hidden||!document.hasFocus()?0:c.volume;o(t.gain,u/(l.length===2?160:100),.025),o(n.level,(c.front?.rain??+(c.weather==="Rain"))*.068),e.forEach(({high:f,low:m,tyre:d},g)=>{let x=l[g],p=a[g];if(!x||p.done){for(let v of[f,m,d])o(v.level,0);return}let{frequency:h,edge:b,rev:y}=_l(p),_=p.brake?.13:p.boost?1.1:x.gas?1:.55;o(f.source.frequency,h),o(m.source.frequency,h*.5),o(f.hz,200+y*1150+_*b*1650),o(f.level,.042+_*(.07+.09*y)),o(m.level,.12*b+.085*_),o(d.hz,p.gear?.sliding?1350+y*870:p.brake?1170+y*470:p.boost?2700:630),o(d.level,Math.min(1,p.v/11)*(p.gear?.sliding?.22+.23*Math.abs(p.gear.yaw):p.brake?.31:p.hit?.27:p.boost?.18:.03+Math.abs(p.turn)*.08+p.slip*.13))})}}}var uf=0,th=1,ff=2;var go=1,df=2,ei=3,yi=0,sn=1,oe=2,Ti=0,rs=1,Ei=2,eh=3,nh=4,pf=5,Vi=100,mf=101,gf=102,xf=103,vf=104,_f=200,yf=201,Mf=202,bf=203,da=204,pa=205,Sf=206,wf=207,Tf=208,Ef=209,Af=210,Cf=211,Rf=212,If=213,Pf=214,Xa=0,qa=1,Ya=2,os=3,Za=4,$a=5,Ja=6,Ka=7,ja=0,Df=1,Lf=2,Ai=0,Uf=1,Nf=2,Ff=3,Bf=4,Of=5,kf=6,zf=7;var ih=300,us=301,fs=302,sr=303,Qa=304,xo=306,Gi=1e3,zi=1001,qs=1002,cn=1003,Vf=1004;var vo=1005;var dn=1006,tc=1007;var Yi=1008;var qn=1009,sh=1010,rh=1011,rr=1012,ec=1013,Zi=1014,Yn=1015,or=1016,nc=1017,ic=1018,ar=1020,oh=35902,ah=35899,ch=1021,lh=1022,Un=1023,Ys=1026,cr=1027,sc=1028,rc=1029,hh=1030,oc=1031;var ac=1033,_o=33776,yo=33777,Mo=33778,bo=33779,cc=35840,lc=35841,hc=35842,uc=35843,fc=36196,dc=37492,pc=37496,mc=37808,gc=37809,xc=37810,vc=37811,_c=37812,yc=37813,Mc=37814,bc=37815,Sc=37816,wc=37817,Tc=37818,Ec=37819,Ac=37820,Cc=37821,Rc=36492,Ic=36494,Pc=36495,Dc=36283,Lc=36284,Uc=36285,Nc=36286;var zr=2300,ma=2301,ua=2302,Yl=2400,Zl=2401,$l=2402;var Gf=3200,Hf=3201;var Fc=0,Wf=1,Ci="",Te="srgb",as="srgb-linear",Vr="linear",ge="srgb";var ss=7680;var Jl=519,Xf=512,qf=513,Yf=514,uh=515,Zf=516,$f=517,Jf=518,Kf=519,ga=35044,So=35048;var fh="300 es",Hn=2e3,Gr=2001;var Mi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nu=1234567,Fr=Math.PI/180,Zs=180/Math.PI;function vi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[t&255]+on[t>>8&255]+"-"+on[t>>16&15|64]+on[t>>24&255]+"-"+on[e&63|128]+on[e>>8&255]+"-"+on[e>>16&255]+on[e>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function ie(i,t,e){return Math.max(t,Math.min(e,i))}function dh(i,t){return(i%t+t)%t}function mp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function gp(i,t,e){return i!==t?(e-i)/(t-i):0}function Br(i,t,e){return(1-e)*i+e*t}function xp(i,t,e,n){return Br(i,t,1-Math.exp(-e*n))}function vp(i,t=1){return t-Math.abs(dh(i,t*2)-t)}function _p(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function yp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Mp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function bp(i,t){return i+Math.random()*(t-i)}function Sp(i){return i*(.5-Math.random())}function wp(i){i!==void 0&&(Nu=i);let t=Nu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Tp(i){return i*Fr}function Ep(i){return i*Zs}function Ap(i){return(i&i-1)===0&&i!==0}function Cp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Rp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ip(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),u=o((t+n)/2),f=r((t-n)/2),m=o((t-n)/2),d=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*u,l*f,l*m,a*c);break;case"YZY":i.set(l*m,a*u,l*f,a*c);break;case"ZXZ":i.set(l*f,l*m,a*u,a*c);break;case"XZX":i.set(a*u,l*g,l*d,a*c);break;case"YXY":i.set(l*d,a*u,l*g,a*c);break;case"ZYZ":i.set(l*g,l*d,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Gn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function me(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ni={DEG2RAD:Fr,RAD2DEG:Zs,generateUUID:vi,clamp:ie,euclideanModulo:dh,mapLinear:mp,inverseLerp:gp,lerp:Br,damp:xp,pingpong:vp,smoothstep:_p,smootherstep:yp,randInt:Mp,randFloat:bp,randFloatSpread:Sp,seededRandom:wp,degToRad:Tp,radToDeg:Ep,isPowerOfTwo:Ap,ceilPowerOfTwo:Cp,floorPowerOfTwo:Rp,setQuaternionFromProperEuler:Ip,normalize:me,denormalize:Gn},It=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],m=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f;return}if(a===1){t[e+0]=m,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(f!==x||l!==m||c!==d||u!==g){let p=1-a,h=l*m+c*d+u*g+f*x,b=h>=0?1:-1,y=1-h*h;if(y>Number.EPSILON){let v=Math.sqrt(y),M=Math.atan2(v,h*b);p=Math.sin(p*M)/v,a=Math.sin(a*M)/v}let _=a*b;if(l=l*p+m*_,c=c*p+d*_,u=u*p+g*_,f=f*p+x*_,p===1-a){let v=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=v,c*=v,u*=v,f*=v}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[o],m=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+u*f+l*d-c*m,t[e+1]=l*g+u*m+c*f-a*d,t[e+2]=c*g+u*d+a*m-l*f,t[e+3]=u*g-a*f-l*m-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),f=a(r/2),m=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=m*u*f+c*d*g,this._y=c*d*f-m*u*g,this._z=c*u*g+m*d*f,this._w=c*u*f-m*d*g;break;case"YXZ":this._x=m*u*f+c*d*g,this._y=c*d*f-m*u*g,this._z=c*u*g-m*d*f,this._w=c*u*f+m*d*g;break;case"ZXY":this._x=m*u*f-c*d*g,this._y=c*d*f+m*u*g,this._z=c*u*g+m*d*f,this._w=c*u*f-m*d*g;break;case"ZYX":this._x=m*u*f-c*d*g,this._y=c*d*f+m*u*g,this._z=c*u*g-m*d*f,this._w=c*u*f+m*d*g;break;case"YZX":this._x=m*u*f+c*d*g,this._y=c*d*f+m*u*g,this._z=c*u*g-m*d*f,this._w=c*u*f-m*d*g;break;case"XZY":this._x=m*u*f-c*d*g,this._y=c*d*f-m*u*g,this._z=c*u*g+m*d*f,this._w=c*u*f+m*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],f=e[10],m=n+a+f;if(m>0){let d=.5/Math.sqrt(m+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-e)*u)/c,m=Math.sin(e*u)/c;return this._w=o*f+this._w*m,this._x=n*f+this._x*m,this._y=s*f+this._y*m,this._z=r*f+this._z*m,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Fu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Fu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*u,this.y=n+l*u+a*c-r*f,this.z=s+l*f+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return yl.copy(this).projectOnVector(t),this.sub(yl)}reflect(t){return this.sub(yl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yl=new k,Fu=new pn,ne=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],m=n[2],d=n[5],g=n[8],x=s[0],p=s[3],h=s[6],b=s[1],y=s[4],_=s[7],v=s[2],M=s[5],w=s[8];return r[0]=o*x+a*b+l*v,r[3]=o*p+a*y+l*M,r[6]=o*h+a*_+l*w,r[1]=c*x+u*b+f*v,r[4]=c*p+u*y+f*M,r[7]=c*h+u*_+f*w,r[2]=m*x+d*b+g*v,r[5]=m*p+d*y+g*M,r[8]=m*h+d*_+g*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=u*o-a*c,m=a*l-u*r,d=c*r-o*l,g=e*f+n*m+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=f*x,t[1]=(s*c-u*n)*x,t[2]=(a*n-s*o)*x,t[3]=m*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ml.makeScale(t,e)),this}rotate(t){return this.premultiply(Ml.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ml.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ml=new ne;function ph(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function $s(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function jf(){let i=$s("canvas");return i.style.display="block",i}var Bu={};function Js(i){i in Bu||(Bu[i]=!0,console.warn(i))}function Qf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ou=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ku=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pp(){let i={enabled:!0,workingColorSpace:as,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ge&&(s.r=_i(s.r),s.g=_i(s.g),s.b=_i(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ge&&(s.r=Xs(s.r),s.g=Xs(s.g),s.b=Xs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ci?Vr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Js("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Js("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[as]:{primaries:t,whitePoint:n,transfer:Vr,toXYZ:Ou,fromXYZ:ku,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Te},outputColorSpaceConfig:{drawingBufferColorSpace:Te}},[Te]:{primaries:t,whitePoint:n,transfer:ge,toXYZ:Ou,fromXYZ:ku,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Te}}}),i}var he=Pp();function _i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var As,xa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{As===void 0&&(As=$s("canvas")),As.width=t.width,As.height=t.height;let s=As.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=As}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=$s("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=_i(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(_i(e[n]/255)*255):e[n]=_i(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Dp=0,Ks=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=vi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(bl(s[o].image)):r.push(bl(s[o]))}else r=bl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function bl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Lp=0,Sl=new k,en=class i extends Mi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=zi,s=zi,r=dn,o=Yi,a=Un,l=qn,c=i.DEFAULT_ANISOTROPY,u=Ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=vi(),this.name="",this.source=new Ks(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new It(0,0),this.repeat=new It(1,1),this.center=new It(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Sl).x}get height(){return this.source.getSize(Sl).y}get depth(){return this.source.getSize(Sl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ih)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gi:t.x=t.x-Math.floor(t.x);break;case zi:t.x=t.x<0?0:1;break;case qs:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gi:t.y=t.y-Math.floor(t.y);break;case zi:t.y=t.y<0?0:1;break;case qs:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=ih;en.DEFAULT_ANISOTROPY=1;var Me=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],f=l[8],m=l[1],d=l[5],g=l[9],x=l[2],p=l[6],h=l[10];if(Math.abs(u-m)<.01&&Math.abs(f-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+m)<.1&&Math.abs(f+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,_=(d+1)/2,v=(h+1)/2,M=(u+m)/4,w=(f+x)/4,T=(g+p)/4;return y>_&&y>v?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=M/n,r=w/n):_>v?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=M/s,r=T/s):v<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(v),n=w/r,s=T/r),this.set(n,s,r,e),this}let b=Math.sqrt((p-g)*(p-g)+(f-x)*(f-x)+(m-u)*(m-u));return Math.abs(b)<.001&&(b=1),this.x=(p-g)/b,this.y=(f-x)/b,this.z=(m-u)/b,this.w=Math.acos((c+d+h-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},va=class extends Mi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new en(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:dn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ks(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends va{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Hr=class extends en{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var _a=class extends en{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ti=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,kn):kn.fromBufferAttribute(r,o),kn.applyMatrix4(t.matrixWorld),this.expandByPoint(kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),zo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zo.copy(n.boundingBox)),zo.applyMatrix4(t.matrixWorld),this.union(zo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,kn),kn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Er),Vo.subVectors(this.max,Er),Cs.subVectors(t.a,Er),Rs.subVectors(t.b,Er),Is.subVectors(t.c,Er),Ui.subVectors(Rs,Cs),Ni.subVectors(Is,Rs),ts.subVectors(Cs,Is);let e=[0,-Ui.z,Ui.y,0,-Ni.z,Ni.y,0,-ts.z,ts.y,Ui.z,0,-Ui.x,Ni.z,0,-Ni.x,ts.z,0,-ts.x,-Ui.y,Ui.x,0,-Ni.y,Ni.x,0,-ts.y,ts.x,0];return!wl(e,Cs,Rs,Is,Vo)||(e=[1,0,0,0,1,0,0,0,1],!wl(e,Cs,Rs,Is,Vo))?!1:(Go.crossVectors(Ui,Ni),e=[Go.x,Go.y,Go.z],wl(e,Cs,Rs,Is,Vo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},fi=[new k,new k,new k,new k,new k,new k,new k,new k],kn=new k,zo=new ti,Cs=new k,Rs=new k,Is=new k,Ui=new k,Ni=new k,ts=new k,Er=new k,Vo=new k,Go=new k,es=new k;function wl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){es.fromArray(i,r);let a=s.x*Math.abs(es.x)+s.y*Math.abs(es.y)+s.z*Math.abs(es.z),l=t.dot(es),c=e.dot(es),u=n.dot(es);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Up=new ti,Ar=new k,Tl=new k,bi=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Up.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ar.subVectors(t,this.center);let e=Ar.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ar,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Tl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ar.copy(t.center).add(Tl)),this.expandByPoint(Ar.copy(t.center).sub(Tl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},di=new k,El=new k,Ho=new k,Fi=new k,Al=new k,Wo=new k,Cl=new k,Wr=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(di.copy(this.origin).addScaledVector(this.direction,e),di.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){El.copy(t).add(e).multiplyScalar(.5),Ho.copy(e).sub(t).normalize(),Fi.copy(this.origin).sub(El);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ho),a=Fi.dot(this.direction),l=-Fi.dot(Ho),c=Fi.lengthSq(),u=Math.abs(1-o*o),f,m,d,g;if(u>0)if(f=o*l-a,m=o*a-l,g=r*u,f>=0)if(m>=-g)if(m<=g){let x=1/u;f*=x,m*=x,d=f*(f+o*m+2*a)+m*(o*f+m+2*l)+c}else m=r,f=Math.max(0,-(o*m+a)),d=-f*f+m*(m+2*l)+c;else m=-r,f=Math.max(0,-(o*m+a)),d=-f*f+m*(m+2*l)+c;else m<=-g?(f=Math.max(0,-(-o*r+a)),m=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+m*(m+2*l)+c):m<=g?(f=0,m=Math.min(Math.max(-r,-l),r),d=m*(m+2*l)+c):(f=Math.max(0,-(o*r+a)),m=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+m*(m+2*l)+c);else m=o>0?-r:r,f=Math.max(0,-(o*m+a)),d=-f*f+m*(m+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(El).addScaledVector(Ho,m),d}intersectSphere(t,e){di.subVectors(t.center,this.origin);let n=di.dot(this.direction),s=di.dot(di)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,m=this.origin;return c>=0?(n=(t.min.x-m.x)*c,s=(t.max.x-m.x)*c):(n=(t.max.x-m.x)*c,s=(t.min.x-m.x)*c),u>=0?(r=(t.min.y-m.y)*u,o=(t.max.y-m.y)*u):(r=(t.max.y-m.y)*u,o=(t.min.y-m.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-m.z)*f,l=(t.max.z-m.z)*f):(a=(t.max.z-m.z)*f,l=(t.min.z-m.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,di)!==null}intersectTriangle(t,e,n,s,r){Al.subVectors(e,t),Wo.subVectors(n,t),Cl.crossVectors(Al,Wo);let o=this.direction.dot(Cl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Fi.subVectors(this.origin,t);let l=a*this.direction.dot(Wo.crossVectors(Fi,Wo));if(l<0)return null;let c=a*this.direction.dot(Al.cross(Fi));if(c<0||l+c>o)return null;let u=-a*Fi.dot(Cl);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},re=class i{constructor(t,e,n,s,r,o,a,l,c,u,f,m,d,g,x,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,f,m,d,g,x,p)}set(t,e,n,s,r,o,a,l,c,u,f,m,d,g,x,p){let h=this.elements;return h[0]=t,h[4]=e,h[8]=n,h[12]=s,h[1]=r,h[5]=o,h[9]=a,h[13]=l,h[2]=c,h[6]=u,h[10]=f,h[14]=m,h[3]=d,h[7]=g,h[11]=x,h[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ps.setFromMatrixColumn(t,0).length(),r=1/Ps.setFromMatrixColumn(t,1).length(),o=1/Ps.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let m=o*u,d=o*f,g=a*u,x=a*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=d+g*c,e[5]=m-x*c,e[9]=-a*l,e[2]=x-m*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let m=l*u,d=l*f,g=c*u,x=c*f;e[0]=m+x*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=d*a-g,e[6]=x+m*a,e[10]=o*l}else if(t.order==="ZXY"){let m=l*u,d=l*f,g=c*u,x=c*f;e[0]=m-x*a,e[4]=-o*f,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*u,e[9]=x-m*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let m=o*u,d=o*f,g=a*u,x=a*f;e[0]=l*u,e[4]=g*c-d,e[8]=m*c+x,e[1]=l*f,e[5]=x*c+m,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let m=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*u,e[4]=x-m*f,e[8]=g*f+d,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=d*f+g,e[10]=m-x*f}else if(t.order==="XZY"){let m=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=m*f+x,e[5]=o*u,e[9]=d*f-g,e[2]=g*f-d,e[6]=a*u,e[10]=x*f+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Np,t,Fp)}lookAt(t,e,n){let s=this.elements;return wn.subVectors(t,e),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Bi.crossVectors(n,wn),Bi.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Bi.crossVectors(n,wn)),Bi.normalize(),Xo.crossVectors(wn,Bi),s[0]=Bi.x,s[4]=Xo.x,s[8]=wn.x,s[1]=Bi.y,s[5]=Xo.y,s[9]=wn.y,s[2]=Bi.z,s[6]=Xo.z,s[10]=wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],m=n[9],d=n[13],g=n[2],x=n[6],p=n[10],h=n[14],b=n[3],y=n[7],_=n[11],v=n[15],M=s[0],w=s[4],T=s[8],S=s[12],E=s[1],R=s[5],C=s[9],U=s[13],D=s[2],L=s[6],N=s[10],G=s[14],F=s[3],q=s[7],et=s[11],ut=s[15];return r[0]=o*M+a*E+l*D+c*F,r[4]=o*w+a*R+l*L+c*q,r[8]=o*T+a*C+l*N+c*et,r[12]=o*S+a*U+l*G+c*ut,r[1]=u*M+f*E+m*D+d*F,r[5]=u*w+f*R+m*L+d*q,r[9]=u*T+f*C+m*N+d*et,r[13]=u*S+f*U+m*G+d*ut,r[2]=g*M+x*E+p*D+h*F,r[6]=g*w+x*R+p*L+h*q,r[10]=g*T+x*C+p*N+h*et,r[14]=g*S+x*U+p*G+h*ut,r[3]=b*M+y*E+_*D+v*F,r[7]=b*w+y*R+_*L+v*q,r[11]=b*T+y*C+_*N+v*et,r[15]=b*S+y*U+_*G+v*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],f=t[6],m=t[10],d=t[14],g=t[3],x=t[7],p=t[11],h=t[15];return g*(+r*l*f-s*c*f-r*a*m+n*c*m+s*a*d-n*l*d)+x*(+e*l*d-e*c*m+r*o*m-s*o*d+s*c*u-r*l*u)+p*(+e*c*f-e*a*d-r*o*f+n*o*d+r*a*u-n*c*u)+h*(-s*a*u-e*l*f+e*a*m+s*o*f-n*o*m+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=t[9],m=t[10],d=t[11],g=t[12],x=t[13],p=t[14],h=t[15],b=f*p*c-x*m*c+x*l*d-a*p*d-f*l*h+a*m*h,y=g*m*c-u*p*c-g*l*d+o*p*d+u*l*h-o*m*h,_=u*x*c-g*f*c+g*a*d-o*x*d-u*a*h+o*f*h,v=g*f*l-u*x*l-g*a*m+o*x*m+u*a*p-o*f*p,M=e*b+n*y+s*_+r*v;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/M;return t[0]=b*w,t[1]=(x*m*r-f*p*r-x*s*d+n*p*d+f*s*h-n*m*h)*w,t[2]=(a*p*r-x*l*r+x*s*c-n*p*c-a*s*h+n*l*h)*w,t[3]=(f*l*r-a*m*r-f*s*c+n*m*c+a*s*d-n*l*d)*w,t[4]=y*w,t[5]=(u*p*r-g*m*r+g*s*d-e*p*d-u*s*h+e*m*h)*w,t[6]=(g*l*r-o*p*r-g*s*c+e*p*c+o*s*h-e*l*h)*w,t[7]=(o*m*r-u*l*r+u*s*c-e*m*c-o*s*d+e*l*d)*w,t[8]=_*w,t[9]=(g*f*r-u*x*r-g*n*d+e*x*d+u*n*h-e*f*h)*w,t[10]=(o*x*r-g*a*r+g*n*c-e*x*c-o*n*h+e*a*h)*w,t[11]=(u*a*r-o*f*r-u*n*c+e*f*c+o*n*d-e*a*d)*w,t[12]=v*w,t[13]=(u*x*s-g*f*s+g*n*m-e*x*m-u*n*p+e*f*p)*w,t[14]=(g*a*s-o*x*s-g*n*l+e*x*l+o*n*p-e*a*p)*w,t[15]=(o*f*s-u*a*s+u*n*l-e*f*l-o*n*m+e*a*m)*w,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,f=a+a,m=r*c,d=r*u,g=r*f,x=o*u,p=o*f,h=a*f,b=l*c,y=l*u,_=l*f,v=n.x,M=n.y,w=n.z;return s[0]=(1-(x+h))*v,s[1]=(d+_)*v,s[2]=(g-y)*v,s[3]=0,s[4]=(d-_)*M,s[5]=(1-(m+h))*M,s[6]=(p+b)*M,s[7]=0,s[8]=(g+y)*w,s[9]=(p-b)*w,s[10]=(1-(m+x))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ps.set(s[0],s[1],s[2]).length(),o=Ps.set(s[4],s[5],s[6]).length(),a=Ps.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],zn.copy(this);let c=1/r,u=1/o,f=1/a;return zn.elements[0]*=c,zn.elements[1]*=c,zn.elements[2]*=c,zn.elements[4]*=u,zn.elements[5]*=u,zn.elements[6]*=u,zn.elements[8]*=f,zn.elements[9]*=f,zn.elements[10]*=f,e.setFromRotationMatrix(zn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Hn,l=!1){let c=this.elements,u=2*r/(e-t),f=2*r/(n-s),m=(e+t)/(e-t),d=(n+s)/(n-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===Hn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Gr)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=m,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Hn,l=!1){let c=this.elements,u=2/(e-t),f=2/(n-s),m=-(e+t)/(e-t),d=-(n+s)/(n-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===Hn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Gr)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=m,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ps=new k,zn=new re,Np=new k(0,0,0),Fp=new k(1,1,1),Bi=new k,Xo=new k,wn=new k,zu=new re,Vu=new pn,Pn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],f=s[2],m=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ie(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(m,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return zu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vu.setFromEuler(this),this.setFromQuaternion(Vu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pn.DEFAULT_ORDER="XYZ";var Xr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Bp=0,Gu=new k,Ds=new pn,pi=new re,qo=new k,Cr=new k,Op=new k,kp=new pn,Hu=new k(1,0,0),Wu=new k(0,1,0),Xu=new k(0,0,1),qu={type:"added"},zp={type:"removed"},Ls={type:"childadded",child:null},Rl={type:"childremoved",child:null},Le=class i extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new k,e=new Pn,n=new pn,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new ne}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ds.setFromAxisAngle(t,e),this.quaternion.multiply(Ds),this}rotateOnWorldAxis(t,e){return Ds.setFromAxisAngle(t,e),this.quaternion.premultiply(Ds),this}rotateX(t){return this.rotateOnAxis(Hu,t)}rotateY(t){return this.rotateOnAxis(Wu,t)}rotateZ(t){return this.rotateOnAxis(Xu,t)}translateOnAxis(t,e){return Gu.copy(t).applyQuaternion(this.quaternion),this.position.add(Gu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hu,t)}translateY(t){return this.translateOnAxis(Wu,t)}translateZ(t){return this.translateOnAxis(Xu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?qo.copy(t):qo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(Cr,qo,this.up):pi.lookAt(qo,Cr,this.up),this.quaternion.setFromRotationMatrix(pi),s&&(pi.extractRotation(s.matrixWorld),Ds.setFromRotationMatrix(pi),this.quaternion.premultiply(Ds.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(qu),Ls.child=t,this.dispatchEvent(Ls),Ls.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(zp),Rl.child=t,this.dispatchEvent(Rl),Rl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(qu),Ls.child=t,this.dispatchEvent(Ls),Ls.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,t,Op),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,kp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),f=o(t.shapes),m=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),m.length>0&&(n.skeletons=m),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Le.DEFAULT_UP=new k(0,1,0);Le.DEFAULT_MATRIX_AUTO_UPDATE=!0;Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Vn=new k,mi=new k,Il=new k,gi=new k,Us=new k,Ns=new k,Yu=new k,Pl=new k,Dl=new k,Ll=new k,Ul=new Me,Nl=new Me,Fl=new Me,xi=class i{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Vn.subVectors(t,e),s.cross(Vn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Vn.subVectors(s,e),mi.subVectors(n,e),Il.subVectors(t,e);let o=Vn.dot(Vn),a=Vn.dot(mi),l=Vn.dot(Il),c=mi.dot(mi),u=mi.dot(Il),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let m=1/f,d=(c*l-a*u)*m,g=(o*u-a*l)*m;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,gi.x),l.addScaledVector(o,gi.y),l.addScaledVector(a,gi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ul.setScalar(0),Nl.setScalar(0),Fl.setScalar(0),Ul.fromBufferAttribute(t,e),Nl.fromBufferAttribute(t,n),Fl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ul,r.x),o.addScaledVector(Nl,r.y),o.addScaledVector(Fl,r.z),o}static isFrontFacing(t,e,n,s){return Vn.subVectors(n,e),mi.subVectors(t,e),Vn.cross(mi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),Vn.cross(mi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Us.subVectors(s,n),Ns.subVectors(r,n),Pl.subVectors(t,n);let l=Us.dot(Pl),c=Ns.dot(Pl);if(l<=0&&c<=0)return e.copy(n);Dl.subVectors(t,s);let u=Us.dot(Dl),f=Ns.dot(Dl);if(u>=0&&f<=u)return e.copy(s);let m=l*f-u*c;if(m<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(Us,o);Ll.subVectors(t,r);let d=Us.dot(Ll),g=Ns.dot(Ll);if(g>=0&&d<=g)return e.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Ns,a);let p=u*g-d*f;if(p<=0&&f-u>=0&&d-g>=0)return Yu.subVectors(r,s),a=(f-u)/(f-u+(d-g)),e.copy(s).addScaledVector(Yu,a);let h=1/(p+x+m);return o=x*h,a=m*h,e.copy(n).addScaledVector(Us,o).addScaledVector(Ns,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},t0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oi={h:0,s:0,l:0},Yo={h:0,s:0,l:0};function Bl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Dt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Te){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=he.workingColorSpace){return this.r=t,this.g=e,this.b=n,he.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=he.workingColorSpace){if(t=dh(t,1),e=ie(e,0,1),n=ie(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Bl(o,r,t+1/3),this.g=Bl(o,r,t),this.b=Bl(o,r,t-1/3)}return he.colorSpaceToWorking(this,s),this}setStyle(t,e=Te){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Te){let n=t0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_i(t.r),this.g=_i(t.g),this.b=_i(t.b),this}copyLinearToSRGB(t){return this.r=Xs(t.r),this.g=Xs(t.g),this.b=Xs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Te){return he.workingToColorSpace(an.copy(this),t),Math.round(ie(an.r*255,0,255))*65536+Math.round(ie(an.g*255,0,255))*256+Math.round(ie(an.b*255,0,255))}getHexString(t=Te){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(an.copy(this),e);let n=an.r,s=an.g,r=an.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(an.copy(this),e),t.r=an.r,t.g=an.g,t.b=an.b,t}getStyle(t=Te){he.workingToColorSpace(an.copy(this),t);let e=an.r,n=an.g,s=an.b;return t!==Te?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Oi),this.setHSL(Oi.h+t,Oi.s+e,Oi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Oi),t.getHSL(Yo);let n=Br(Oi.h,Yo.h,e),s=Br(Oi.s,Yo.s,e),r=Br(Oi.l,Yo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new Dt;Dt.NAMES=t0;var Vp=0,Wn=class extends Mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=vi(),this.name="",this.type="Material",this.blending=rs,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=da,this.blendDst=pa,this.blendEquation=Vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ss,this.stencilZFail=ss,this.stencilZPass=ss,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==rs&&(n.blending=this.blending),this.side!==yi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==da&&(n.blendSrc=this.blendSrc),this.blendDst!==pa&&(n.blendDst=this.blendDst),this.blendEquation!==Vi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==os&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ss&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ss&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ss&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Kt=class extends Wn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=ja,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var qe=new k,Zo=new It,Gp=0,He=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ga,this.updateRanges=[],this.gpuType=Yn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Zo.fromBufferAttribute(this,e),Zo.applyMatrix3(t),this.setXY(e,Zo.x,Zo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Gn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=me(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Gn(e,this.array)),e}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Gn(e,this.array)),e}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Gn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Gn(e,this.array)),e}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array),s=me(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array),s=me(s,this.array),r=me(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ga&&(t.usage=this.usage),t}};var qr=class extends He{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Yr=class extends He{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Qt=class extends He{constructor(t,e,n){super(new Float32Array(t),e,n)}},Hp=0,In=new re,Ol=new Le,Fs=new k,Tn=new ti,Rr=new ti,tn=new k,le=class i extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ph(t)?Yr:qr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ne().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return In.makeRotationFromQuaternion(t),this.applyMatrix4(In),this}rotateX(t){return In.makeRotationX(t),this.applyMatrix4(In),this}rotateY(t){return In.makeRotationY(t),this.applyMatrix4(In),this}rotateZ(t){return In.makeRotationZ(t),this.applyMatrix4(In),this}translate(t,e,n){return In.makeTranslation(t,e,n),this.applyMatrix4(In),this}scale(t,e,n){return In.makeScale(t,e,n),this.applyMatrix4(In),this}lookAt(t){return Ol.lookAt(t),Ol.updateMatrix(),this.applyMatrix4(Ol.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fs).negate(),this.translate(Fs.x,Fs.y,Fs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Qt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Rr.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(Tn.min,Rr.min),Tn.expandByPoint(tn),tn.addVectors(Tn.max,Rr.max),Tn.expandByPoint(tn)):(Tn.expandByPoint(Rr.min),Tn.expandByPoint(Rr.max))}Tn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)tn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(tn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)tn.fromBufferAttribute(a,c),l&&(Fs.fromBufferAttribute(t,c),tn.add(Fs)),s=Math.max(s,n.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new He(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let T=0;T<n.count;T++)a[T]=new k,l[T]=new k;let c=new k,u=new k,f=new k,m=new It,d=new It,g=new It,x=new k,p=new k;function h(T,S,E){c.fromBufferAttribute(n,T),u.fromBufferAttribute(n,S),f.fromBufferAttribute(n,E),m.fromBufferAttribute(r,T),d.fromBufferAttribute(r,S),g.fromBufferAttribute(r,E),u.sub(c),f.sub(c),d.sub(m),g.sub(m);let R=1/(d.x*g.y-g.x*d.y);isFinite(R)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(R),p.copy(f).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(R),a[T].add(x),a[S].add(x),a[E].add(x),l[T].add(p),l[S].add(p),l[E].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let T=0,S=b.length;T<S;++T){let E=b[T],R=E.start,C=E.count;for(let U=R,D=R+C;U<D;U+=3)h(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let y=new k,_=new k,v=new k,M=new k;function w(T){v.fromBufferAttribute(s,T),M.copy(v);let S=a[T];y.copy(S),y.sub(v.multiplyScalar(v.dot(S))).normalize(),_.crossVectors(M,S);let R=_.dot(l[T])<0?-1:1;o.setXYZW(T,y.x,y.y,y.z,R)}for(let T=0,S=b.length;T<S;++T){let E=b[T],R=E.start,C=E.count;for(let U=R,D=R+C;U<D;U+=3)w(t.getX(U+0)),w(t.getX(U+1)),w(t.getX(U+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new He(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let m=0,d=n.count;m<d;m++)n.setXYZ(m,0,0,0);let s=new k,r=new k,o=new k,a=new k,l=new k,c=new k,u=new k,f=new k;if(t)for(let m=0,d=t.count;m<d;m+=3){let g=t.getX(m+0),x=t.getX(m+1),p=t.getX(m+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let m=0,d=e.count;m<d;m+=3)s.fromBufferAttribute(e,m+0),r.fromBufferAttribute(e,m+1),o.fromBufferAttribute(e,m+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(m+0,u.x,u.y,u.z),n.setXYZ(m+1,u.x,u.y,u.z),n.setXYZ(m+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)tn.fromBufferAttribute(t,e),tn.normalize(),t.setXYZ(e,tn.x,tn.y,tn.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,f=a.normalized,m=new c.constructor(l.length*u),d=0,g=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*u;for(let h=0;h<u;h++)m[g++]=c[d++]}return new He(m,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,f=c.length;u<f;u++){let m=c[u],d=t(m,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,m=c.length;f<m;f++){let d=c[f];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],f=r[c];for(let m=0,d=f.length;m<d;m++)u.push(f[m].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zu=new re,ns=new Wr,$o=new bi,$u=new k,Jo=new k,Ko=new k,jo=new k,kl=new k,Qo=new k,Ju=new k,ta=new k,Oe=class extends Le{constructor(t=new le,e=new Kt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Qo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],f=r[l];u!==0&&(kl.fromBufferAttribute(f,t),o?Qo.addScaledVector(kl,u):Qo.addScaledVector(kl.sub(e),u))}e.add(Qo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$o.copy(n.boundingSphere),$o.applyMatrix4(r),ns.copy(t.ray).recast(t.near),!($o.containsPoint(ns.origin)===!1&&(ns.intersectSphere($o,$u)===null||ns.origin.distanceToSquared($u)>(t.far-t.near)**2))&&(Zu.copy(r).invert(),ns.copy(t.ray).applyMatrix4(Zu),!(n.boundingBox!==null&&ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ns)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,m=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=m.length;g<x;g++){let p=m[g],h=o[p.materialIndex],b=Math.max(p.start,d.start),y=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let _=b,v=y;_<v;_+=3){let M=a.getX(_),w=a.getX(_+1),T=a.getX(_+2);s=ea(this,h,t,n,c,u,f,M,w,T),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let p=g,h=x;p<h;p+=3){let b=a.getX(p),y=a.getX(p+1),_=a.getX(p+2);s=ea(this,o,t,n,c,u,f,b,y,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=m.length;g<x;g++){let p=m[g],h=o[p.materialIndex],b=Math.max(p.start,d.start),y=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let _=b,v=y;_<v;_+=3){let M=_,w=_+1,T=_+2;s=ea(this,h,t,n,c,u,f,M,w,T),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let p=g,h=x;p<h;p+=3){let b=p,y=p+1,_=p+2;s=ea(this,o,t,n,c,u,f,b,y,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Wp(i,t,e,n,s,r,o,a){let l;if(t.side===sn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===yi,a),l===null)return null;ta.copy(a),ta.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ta);return c<e.near||c>e.far?null:{distance:c,point:ta.clone(),object:i}}function ea(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Jo),i.getVertexPosition(l,Ko),i.getVertexPosition(c,jo);let u=Wp(i,t,e,n,Jo,Ko,jo,Ju);if(u){let f=new k;xi.getBarycoord(Ju,Jo,Ko,jo,f),s&&(u.uv=xi.getInterpolatedAttribute(s,a,l,c,f,new It)),r&&(u.uv1=xi.getInterpolatedAttribute(r,a,l,c,f,new It)),o&&(u.normal=xi.getInterpolatedAttribute(o,a,l,c,f,new k),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let m={a,b:l,c,normal:new k,materialIndex:0};xi.getNormal(Jo,Ko,jo,m.normal),u.face=m,u.barycoord=f}return u}var Dn=class i extends le{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],f=[],m=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(u,3)),this.setAttribute("uv",new Qt(f,2));function g(x,p,h,b,y,_,v,M,w,T,S){let E=_/w,R=v/T,C=_/2,U=v/2,D=M/2,L=w+1,N=T+1,G=0,F=0,q=new k;for(let et=0;et<N;et++){let ut=et*R-U;for(let gt=0;gt<L;gt++){let Bt=gt*E-C;q[x]=Bt*b,q[p]=ut*y,q[h]=D,c.push(q.x,q.y,q.z),q[x]=0,q[p]=0,q[h]=M>0?1:-1,u.push(q.x,q.y,q.z),f.push(gt/w),f.push(1-et/T),G+=1}}for(let et=0;et<T;et++)for(let ut=0;ut<w;ut++){let gt=m+ut+L*et,Bt=m+ut+L*(et+1),Ot=m+(ut+1)+L*(et+1),Ht=m+(ut+1)+L*et;l.push(gt,Bt,Ht),l.push(Bt,Ot,Ht),F+=6}a.addGroup(d,F,S),d+=F,m+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ds(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function hn(i){let t={};for(let e=0;e<i.length;e++){let n=ds(i[e]);for(let s in n)t[s]=n[s]}return t}function Xp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function mh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var e0={clone:ds,merge:hn},qp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$e=class extends Wn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qp,this.fragmentShader=Yp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ds(t.uniforms),this.uniformsGroups=Xp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Zr=class extends Le{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=Hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ki=new k,Ku=new It,ju=new It,ze=class extends Zr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Zs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Fr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Zs*2*Math.atan(Math.tan(Fr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ki.x,ki.y).multiplyScalar(-t/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ki.x,ki.y).multiplyScalar(-t/ki.z)}getViewSize(t,e){return this.getViewBounds(t,Ku,ju),e.subVectors(ju,Ku)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Fr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Bs=-90,Os=1,ya=class extends Le{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ze(Bs,Os,t,e);s.layers=this.layers,this.add(s);let r=new ze(Bs,Os,t,e);r.layers=this.layers,this.add(r);let o=new ze(Bs,Os,t,e);o.layers=this.layers,this.add(o);let a=new ze(Bs,Os,t,e);a.layers=this.layers,this.add(a);let l=new ze(Bs,Os,t,e);l.layers=this.layers,this.add(l);let c=new ze(Bs,Os,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Hn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Gr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,f=t.getRenderTarget(),m=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(f,m,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},$r=class extends en{constructor(t=[],e=us,n,s,r,o,a,l,c,u){super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ma=class extends xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new $r(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Dn(5,5,5),r=new $e({name:"CubemapFromEquirect",uniforms:ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:Ti});r.uniforms.tEquirect.value=e;let o=new Oe(s,r),a=e.minFilter;return e.minFilter===Yi&&(e.minFilter=dn),new ya(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Zt=class extends Le{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zp={type:"move"},js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),h=this._getHandJoint(c,x);p!==null&&(h.matrix.fromArray(p.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=p.radius),h.visible=p!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],m=u.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&m>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&m<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Zp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Zt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Jr=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Dt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Si=class extends Le{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentIntensity=1,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Kr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ga,this.updateRanges=[],this.version=0,this.uuid=vi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},fn=new k,Qs=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix4(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyNormalMatrix(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.transformDirection(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Gn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=me(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Gn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Gn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Gn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Gn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array),s=me(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array),s=me(s,this.array),r=me(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new He(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},tr=class extends Wn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ks,Ir=new k,zs=new k,Vs=new k,Gs=new It,Pr=new It,n0=new re,na=new k,Dr=new k,ia=new k,Qu=new It,zl=new It,tf=new It,jr=class extends Le{constructor(t=new tr){if(super(),this.isSprite=!0,this.type="Sprite",ks===void 0){ks=new le;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Kr(e,5);ks.setIndex([0,1,2,0,2,3]),ks.setAttribute("position",new Qs(n,3,0,!1)),ks.setAttribute("uv",new Qs(n,2,3,!1))}this.geometry=ks,this.material=t,this.center=new It(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),zs.setFromMatrixScale(this.matrixWorld),n0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Vs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&zs.multiplyScalar(-Vs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;sa(na.set(-.5,-.5,0),Vs,o,zs,s,r),sa(Dr.set(.5,-.5,0),Vs,o,zs,s,r),sa(ia.set(.5,.5,0),Vs,o,zs,s,r),Qu.set(0,0),zl.set(1,0),tf.set(1,1);let a=t.ray.intersectTriangle(na,Dr,ia,!1,Ir);if(a===null&&(sa(Dr.set(-.5,.5,0),Vs,o,zs,s,r),zl.set(0,1),a=t.ray.intersectTriangle(na,ia,Dr,!1,Ir),a===null))return;let l=t.ray.origin.distanceTo(Ir);l<t.near||l>t.far||e.push({distance:l,point:Ir.clone(),uv:xi.getInterpolation(Ir,na,Dr,ia,Qu,zl,tf,new It),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function sa(i,t,e,n,s,r){Gs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Pr.x=r*Gs.x-s*Gs.y,Pr.y=s*Gs.x+r*Gs.y):Pr.copy(Gs),i.copy(t),i.x+=Pr.x,i.y+=Pr.y,i.applyMatrix4(n0)}var ba=class extends en{constructor(t=null,e=1,n=1,s,r,o,a,l,c=cn,u=cn,f,m){super(null,o,a,l,c,u,s,r,f,m),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hi=class extends He{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Hs=new re,ef=new re,ra=[],nf=new ti,$p=new re,Lr=new Oe,Ur=new bi,ln=class extends Oe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Hi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,$p)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Hs),nf.copy(t.boundingBox).applyMatrix4(Hs),this.boundingBox.union(nf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new bi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Hs),Ur.copy(t.boundingSphere).applyMatrix4(Hs),this.boundingSphere.union(Ur)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Lr.geometry=this.geometry,Lr.material=this.material,Lr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ur.copy(this.boundingSphere),Ur.applyMatrix4(n),t.ray.intersectsSphere(Ur)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Hs),ef.multiplyMatrices(n,Hs),Lr.matrixWorld=ef,Lr.raycast(t,ra);for(let o=0,a=ra.length;o<a;o++){let l=ra[o];l.instanceId=r,l.object=this,e.push(l)}ra.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Hi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ba(new Float32Array(s*this.count),s,this.count,sc,Yn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Vl=new k,Jp=new k,Kp=new ne,Qn=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Vl.subVectors(n,e).cross(Jp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Vl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Kp.getNormalMatrix(t),s=this.coplanarPoint(Vl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},is=new bi,jp=new It(.5,.5),oa=new k,er=class{constructor(t=new Qn,e=new Qn,n=new Qn,s=new Qn,r=new Qn,o=new Qn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Hn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],f=r[5],m=r[6],d=r[7],g=r[8],x=r[9],p=r[10],h=r[11],b=r[12],y=r[13],_=r[14],v=r[15];if(s[0].setComponents(c-o,d-u,h-g,v-b).normalize(),s[1].setComponents(c+o,d+u,h+g,v+b).normalize(),s[2].setComponents(c+a,d+f,h+x,v+y).normalize(),s[3].setComponents(c-a,d-f,h-x,v-y).normalize(),n)s[4].setComponents(l,m,p,_).normalize(),s[5].setComponents(c-l,d-m,h-p,v-_).normalize();else if(s[4].setComponents(c-l,d-m,h-p,v-_).normalize(),e===Hn)s[5].setComponents(c+l,d+m,h+p,v+_).normalize();else if(e===Gr)s[5].setComponents(l,m,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(t){is.center.set(0,0,0);let e=jp.distanceTo(t.center);return is.radius=.7071067811865476+e,is.applyMatrix4(t.matrixWorld),this.intersectsSphere(is)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(oa.x=s.normal.x>0?t.max.x:t.min.x,oa.y=s.normal.y>0?t.max.y:t.min.y,oa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(oa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var nr=class extends Wn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Dt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Sa=new k,wa=new k,sf=new re,Nr=new Wr,aa=new bi,Gl=new k,rf=new k,Ta=class extends Le{constructor(t=new le,e=new nr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Sa.fromBufferAttribute(e,s-1),wa.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Sa.distanceTo(wa);t.setAttribute("lineDistance",new Qt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),aa.copy(n.boundingSphere),aa.applyMatrix4(s),aa.radius+=r,t.ray.intersectsSphere(aa)===!1)return;sf.copy(s).invert(),Nr.copy(t.ray).applyMatrix4(sf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,m=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=d,p=g-1;x<p;x+=c){let h=u.getX(x),b=u.getX(x+1),y=ca(this,t,Nr,l,h,b,x);y&&e.push(y)}if(this.isLineLoop){let x=u.getX(g-1),p=u.getX(d),h=ca(this,t,Nr,l,x,p,g-1);h&&e.push(h)}}else{let d=Math.max(0,o.start),g=Math.min(m.count,o.start+o.count);for(let x=d,p=g-1;x<p;x+=c){let h=ca(this,t,Nr,l,x,x+1,x);h&&e.push(h)}if(this.isLineLoop){let x=ca(this,t,Nr,l,g-1,d,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ca(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Sa.fromBufferAttribute(a,s),wa.fromBufferAttribute(a,r),e.distanceSqToSegment(Sa,wa,Gl,rf)>n)return;Gl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Gl);if(!(c<t.near||c>t.far))return{distance:c,point:rf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var of=new k,af=new k,Qr=class extends Ta{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)of.fromBufferAttribute(e,s),af.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+of.distanceTo(af);t.setAttribute("lineDistance",new Qt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var to=class extends en{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=cn,this.minFilter=cn,this.generateMipmaps=!1,this.needsUpdate=!0}};var We=class extends en{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},eo=class extends en{constructor(t,e,n=Zi,s,r,o,a=cn,l=cn,c,u=Ys,f=1){if(u!==Ys&&u!==cr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:t,height:e,depth:f};super(m,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ks(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},no=class extends en{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var vn=class i extends le{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],m=[],d=[],g=0,x=[],p=n/2,h=0;b(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Qt(f,3)),this.setAttribute("normal",new Qt(m,3)),this.setAttribute("uv",new Qt(d,2));function b(){let _=new k,v=new k,M=0,w=(e-t)/n;for(let T=0;T<=r;T++){let S=[],E=T/r,R=E*(e-t)+t;for(let C=0;C<=s;C++){let U=C/s,D=U*l+a,L=Math.sin(D),N=Math.cos(D);v.x=R*L,v.y=-E*n+p,v.z=R*N,f.push(v.x,v.y,v.z),_.set(L,w,N).normalize(),m.push(_.x,_.y,_.z),d.push(U,1-E),S.push(g++)}x.push(S)}for(let T=0;T<s;T++)for(let S=0;S<r;S++){let E=x[S][T],R=x[S+1][T],C=x[S+1][T+1],U=x[S][T+1];(t>0||S!==0)&&(u.push(E,R,U),M+=3),(e>0||S!==r-1)&&(u.push(R,C,U),M+=3)}c.addGroup(h,M,0),h+=M}function y(_){let v=g,M=new It,w=new k,T=0,S=_===!0?t:e,E=_===!0?1:-1;for(let C=1;C<=s;C++)f.push(0,p*E,0),m.push(0,E,0),d.push(.5,.5),g++;let R=g;for(let C=0;C<=s;C++){let D=C/s*l+a,L=Math.cos(D),N=Math.sin(D);w.x=S*N,w.y=p*E,w.z=S*L,f.push(w.x,w.y,w.z),m.push(0,E,0),M.x=L*.5+.5,M.y=N*.5*E+.5,d.push(M.x,M.y),g++}for(let C=0;C<s;C++){let U=v+C,D=R+C;_===!0?u.push(D,D+1,U):u.push(D+1,D,U),T+=3}c.addGroup(h,T,_===!0?1:2),h+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var io=class i extends le{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new Qt(r,3)),this.setAttribute("normal",new Qt(r.slice(),3)),this.setAttribute("uv",new Qt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let y=new k,_=new k,v=new k;for(let M=0;M<e.length;M+=3)d(e[M+0],y),d(e[M+1],_),d(e[M+2],v),l(y,_,v,b)}function l(b,y,_,v){let M=v+1,w=[];for(let T=0;T<=M;T++){w[T]=[];let S=b.clone().lerp(_,T/M),E=y.clone().lerp(_,T/M),R=M-T;for(let C=0;C<=R;C++)C===0&&T===M?w[T][C]=S:w[T][C]=S.clone().lerp(E,C/R)}for(let T=0;T<M;T++)for(let S=0;S<2*(M-T)-1;S++){let E=Math.floor(S/2);S%2===0?(m(w[T][E+1]),m(w[T+1][E]),m(w[T][E])):(m(w[T][E+1]),m(w[T+1][E+1]),m(w[T+1][E]))}}function c(b){let y=new k;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(b),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function u(){let b=new k;for(let y=0;y<r.length;y+=3){b.x=r[y+0],b.y=r[y+1],b.z=r[y+2];let _=p(b)/2/Math.PI+.5,v=h(b)/Math.PI+.5;o.push(_,1-v)}g(),f()}function f(){for(let b=0;b<o.length;b+=6){let y=o[b+0],_=o[b+2],v=o[b+4],M=Math.max(y,_,v),w=Math.min(y,_,v);M>.9&&w<.1&&(y<.2&&(o[b+0]+=1),_<.2&&(o[b+2]+=1),v<.2&&(o[b+4]+=1))}}function m(b){r.push(b.x,b.y,b.z)}function d(b,y){let _=b*3;y.x=t[_+0],y.y=t[_+1],y.z=t[_+2]}function g(){let b=new k,y=new k,_=new k,v=new k,M=new It,w=new It,T=new It;for(let S=0,E=0;S<r.length;S+=9,E+=6){b.set(r[S+0],r[S+1],r[S+2]),y.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),M.set(o[E+0],o[E+1]),w.set(o[E+2],o[E+3]),T.set(o[E+4],o[E+5]),v.copy(b).add(y).add(_).divideScalar(3);let R=p(v);x(M,E+0,b,R),x(w,E+2,y,R),x(T,E+4,_,R)}}function x(b,y,_,v){v<0&&b.x===1&&(o[y]=b.x-1),_.x===0&&_.z===0&&(o[y]=v/2/Math.PI+.5)}function p(b){return Math.atan2(b.z,-b.x)}function h(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},so=class i extends io{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],m=n[s+1]-u,d=(o-u)/m;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new It:new k);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new k,s=[],r=[],o=[],a=new k,l=new re;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new k)}r[0]=new k,o[0]=new k;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),m=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),m<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ie(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ie(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ro=class extends Ln{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new It){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),m=l-this.aX,d=c-this.aY;l=m*u-d*f+this.aX,c=m*f+d*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ea=class extends ro{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function gh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,f){let m=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+f)+(l-a)/f;m*=u,d*=u,s(o,a,m,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var la=new k,Hl=new gh,Wl=new gh,Xl=new gh,Wi=class extends Ln{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new k){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(la.subVectors(s[0],s[1]).add(s[0]),c=la);let f=s[a%r],m=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(la.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=la),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(m),d),p=Math.pow(m.distanceToSquared(u),d);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),Hl.initNonuniformCatmullRom(c.x,f.x,m.x,u.x,g,x,p),Wl.initNonuniformCatmullRom(c.y,f.y,m.y,u.y,g,x,p),Xl.initNonuniformCatmullRom(c.z,f.z,m.z,u.z,g,x,p)}else this.curveType==="catmullrom"&&(Hl.initCatmullRom(c.x,f.x,m.x,u.x,this.tension),Wl.initCatmullRom(c.y,f.y,m.y,u.y,this.tension),Xl.initCatmullRom(c.z,f.z,m.z,u.z,this.tension));return n.set(Hl.calc(l),Wl.calc(l),Xl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function cf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Qp(i,t){let e=1-i;return e*e*t}function tm(i,t){return 2*(1-i)*i*t}function em(i,t){return i*i*t}function Or(i,t,e,n){return Qp(i,t)+tm(i,e)+em(i,n)}function nm(i,t){let e=1-i;return e*e*e*t}function im(i,t){let e=1-i;return 3*e*e*i*t}function sm(i,t){return 3*(1-i)*i*i*t}function rm(i,t){return i*i*i*t}function kr(i,t,e,n,s){return nm(i,t)+im(i,e)+sm(i,n)+rm(i,s)}var Aa=class extends Ln{constructor(t=new It,e=new It,n=new It,s=new It){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new It){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(kr(t,s.x,r.x,o.x,a.x),kr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ca=class extends Ln{constructor(t=new k,e=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new k){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(kr(t,s.x,r.x,o.x,a.x),kr(t,s.y,r.y,o.y,a.y),kr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ra=class extends Ln{constructor(t=new It,e=new It){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new It){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new It){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ia=class extends Ln{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pa=class extends Ln{constructor(t=new It,e=new It,n=new It){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new It){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Or(t,s.x,r.x,o.x),Or(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oo=class extends Ln{constructor(t=new k,e=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new k){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Or(t,s.x,r.x,o.x),Or(t,s.y,r.y,o.y),Or(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Da=class extends Ln{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new It){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(cf(a,l.x,c.x,u.x,f.x),cf(a,l.y,c.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new It().fromArray(s))}return this}},om=Object.freeze({__proto__:null,ArcCurve:Ea,CatmullRomCurve3:Wi,CubicBezierCurve:Aa,CubicBezierCurve3:Ca,EllipseCurve:ro,LineCurve:Ra,LineCurve3:Ia,QuadraticBezierCurve:Pa,QuadraticBezierCurve3:oo,SplineCurve:Da});var ao=class i extends io{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},co=class i extends le{constructor(t=[new It(0,-.5),new It(.5,0),new It(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ie(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/e,f=new k,m=new It,d=new k,g=new k,x=new k,p=0,h=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:p=t[b+1].x-t[b].x,h=t[b+1].y-t[b].y,d.x=h*1,d.y=-p,d.z=h*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:p=t[b+1].x-t[b].x,h=t[b+1].y-t[b].y,d.x=h*1,d.y=-p,d.z=h*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(g)}for(let b=0;b<=e;b++){let y=n+b*u*s,_=Math.sin(y),v=Math.cos(y);for(let M=0;M<=t.length-1;M++){f.x=t[M].x*_,f.y=t[M].y,f.z=t[M].x*v,o.push(f.x,f.y,f.z),m.x=b/e,m.y=M/(t.length-1),a.push(m.x,m.y);let w=l[3*M+0]*_,T=l[3*M+1],S=l[3*M+0]*v;c.push(w,T,S)}}for(let b=0;b<e;b++)for(let y=0;y<t.length-1;y++){let _=y+b*t.length,v=_,M=_+t.length,w=_+t.length+1,T=_+1;r.push(v,M,T),r.push(w,T,M)}this.setIndex(r),this.setAttribute("position",new Qt(o,3)),this.setAttribute("uv",new Qt(a,2)),this.setAttribute("normal",new Qt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var de=class i extends le{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,f=t/a,m=e/l,d=[],g=[],x=[],p=[];for(let h=0;h<u;h++){let b=h*m-o;for(let y=0;y<c;y++){let _=y*f-r;g.push(_,-b,0),x.push(0,0,1),p.push(y/a),p.push(1-h/l)}}for(let h=0;h<l;h++)for(let b=0;b<a;b++){let y=b+c*h,_=b+c*(h+1),v=b+1+c*(h+1),M=b+1+c*h;d.push(y,_,M),d.push(_,v,M)}this.setIndex(d),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(x,3)),this.setAttribute("uv",new Qt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Xn=class i extends le{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new k,m=new k,d=[],g=[],x=[],p=[];for(let h=0;h<=n;h++){let b=[],y=h/n,_=0;h===0&&o===0?_=.5/e:h===n&&l===Math.PI&&(_=-.5/e);for(let v=0;v<=e;v++){let M=v/e;f.x=-t*Math.cos(s+M*r)*Math.sin(o+y*a),f.y=t*Math.cos(o+y*a),f.z=t*Math.sin(s+M*r)*Math.sin(o+y*a),g.push(f.x,f.y,f.z),m.copy(f).normalize(),x.push(m.x,m.y,m.z),p.push(M+_,1-y),b.push(c++)}u.push(b)}for(let h=0;h<n;h++)for(let b=0;b<e;b++){let y=u[h][b+1],_=u[h][b],v=u[h+1][b],M=u[h+1][b+1];(h!==0||o>0)&&d.push(y,_,M),(h!==n-1||l<Math.PI)&&d.push(_,v,M)}this.setIndex(d),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(x,3)),this.setAttribute("uv",new Qt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ie=class i extends le{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new k,f=new k,m=new k;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let x=g/s*r,p=d/n*Math.PI*2;f.x=(t+e*Math.cos(p))*Math.cos(x),f.y=(t+e*Math.cos(p))*Math.sin(x),f.z=e*Math.sin(p),a.push(f.x,f.y,f.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),m.subVectors(f,u).normalize(),l.push(m.x,m.y,m.z),c.push(g/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let x=(s+1)*d+g-1,p=(s+1)*(d-1)+g-1,h=(s+1)*(d-1)+g,b=(s+1)*d+g;o.push(x,p,b),o.push(p,h,b)}this.setIndex(o),this.setAttribute("position",new Qt(a,3)),this.setAttribute("normal",new Qt(l,3)),this.setAttribute("uv",new Qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var lo=class i extends le{constructor(t=new oo(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new k,l=new k,c=new It,u=new k,f=[],m=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Qt(f,3)),this.setAttribute("normal",new Qt(m,3)),this.setAttribute("uv",new Qt(d,2));function x(){for(let y=0;y<e;y++)p(y);p(r===!1?e:0),b(),h()}function p(y){u=t.getPointAt(y/e,u);let _=o.normals[y],v=o.binormals[y];for(let M=0;M<=s;M++){let w=M/s*Math.PI*2,T=Math.sin(w),S=-Math.cos(w);l.x=S*_.x+T*v.x,l.y=S*_.y+T*v.y,l.z=S*_.z+T*v.z,l.normalize(),m.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,f.push(a.x,a.y,a.z)}}function h(){for(let y=1;y<=e;y++)for(let _=1;_<=s;_++){let v=(s+1)*(y-1)+(_-1),M=(s+1)*y+(_-1),w=(s+1)*y+_,T=(s+1)*(y-1)+_;g.push(v,M,T),g.push(M,w,T)}}function b(){for(let y=0;y<=e;y++)for(let _=0;_<=s;_++)c.x=y/e,c.y=_/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new om[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Xe=class extends Wn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fc,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ho=class extends Xe{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new It(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ie(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Dt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Dt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Dt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var nn=class extends Wn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fc,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=ja,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},La=class extends Wn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ua=class extends Wn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ha(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function am(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var cs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Na=class extends cs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yl,endingEnd:Yl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Zl:r=t,a=2*e-n;break;case $l:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Zl:o=t,l=2*n-e;break;case $l:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,m=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),x=g*g,p=x*g,h=-m*p+2*m*x-m*g,b=(1+m)*p+(-1.5-2*m)*x+(-.5+m)*g+1,y=(-1-d)*p+(1.5+d)*x+.5*g,_=d*p-d*x;for(let v=0;v!==a;++v)r[v]=h*o[u+v]+b*o[c+v]+y*o[l+v]+_*o[f+v];return r}},Fa=class extends cs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(s-e),f=1-u;for(let m=0;m!==a;++m)r[m]=o[c+m]*f+o[l+m]*u;return r}},Ba=class extends cs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},En=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ha(e,this.TimeBufferType),this.values=ha(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ha(t.times,Array),values:ha(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ba(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Na(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case zr:e=this.InterpolantFactoryMethodDiscrete;break;case ma:e=this.InterpolantFactoryMethodLinear;break;case ua:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zr;case this.InterpolantFactoryMethodLinear:return ma;case this.InterpolantFactoryMethodSmooth:return ua}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&am(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ua,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,m=f-n,d=f+n;for(let g=0;g!==n;++g){let x=e[f+g];if(x!==e[m+g]||x!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,m=o*n;for(let d=0;d!==n;++d)e[m+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=ma;var Xi=class extends En{constructor(t,e,n){super(t,e,n)}};Xi.prototype.ValueTypeName="bool";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=zr;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Oa=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};Oa.prototype.ValueTypeName="color";var ka=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};ka.prototype.ValueTypeName="number";var za=class extends cs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)pn.slerpFlat(r,0,o,c-a,o,c,l);return r}},uo=class extends En{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new za(this.times,this.values,this.getValueSize(),t)}};uo.prototype.ValueTypeName="quaternion";uo.prototype.InterpolantFactoryMethodSmooth=void 0;var qi=class extends En{constructor(t,e,n){super(t,e,n)}};qi.prototype.ValueTypeName="string";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=zr;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Va=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};Va.prototype.ValueTypeName="vector";var fa={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Ga=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,m=c.length;f<m;f+=2){let d=c[f],g=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},i0=new Ga,ir=class{constructor(t){this.manager=t!==void 0?t:i0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};ir.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ws=new WeakMap,Ha=class extends ir{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=fa.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let f=Ws.get(o);f===void 0&&(f=[],Ws.set(o,f)),f.push({onLoad:e,onError:s})}return o}let a=$s("img");function l(){u(),e&&e(this);let f=Ws.get(this)||[];for(let m=0;m<f.length;m++){let d=f[m];d.onLoad&&d.onLoad(this)}Ws.delete(this),r.manager.itemEnd(t)}function c(f){u(),s&&s(f),fa.remove(`image:${t}`);let m=Ws.get(this)||[];for(let d=0;d<m.length;d++){let g=m[d];g.onError&&g.onError(f)}Ws.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),fa.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}};var fo=class extends ir{constructor(t){super(t)}load(t,e,n,s){let r=new en,o=new Ha(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},po=class extends Le{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Dt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ls=class extends po{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ql=new re,lf=new k,hf=new k,Kl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new It(512,512),this.mapType=qn,this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new er,this._frameExtents=new It(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;lf.setFromMatrixPosition(t.matrixWorld),e.position.copy(lf),hf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(hf),e.updateMatrixWorld(),ql.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ql,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ql)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var hs=class extends Zr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},jl=class extends Kl{constructor(){super(new hs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wi=class extends po{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.target=new Le,this.shadow=new jl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var mo=class extends le{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Wa=class extends ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var xh="\\[\\]\\.:\\/",cm=new RegExp("["+xh+"]","g"),vh="[^"+xh+"]",lm="[^"+xh.replace("\\.","")+"]",hm=/((?:WC+[\/:])*)/.source.replace("WC",vh),um=/(WCOD+)?/.source.replace("WCOD",lm),fm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vh),dm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vh),pm=new RegExp("^"+hm+um+fm+dm+"$"),mm=["material","materials","bones","map"],Ql=class{constructor(t,e,n){let s=n||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Re=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(cm,"")}static parseTrackName(t){let e=pm.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);mm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=Ql;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var z_=new Float32Array(1);function _h(i,t,e,n){let s=gm(n);switch(e){case ch:return i*t;case sc:return i*t/s.components*s.byteLength;case rc:return i*t/s.components*s.byteLength;case hh:return i*t*2/s.components*s.byteLength;case oc:return i*t*2/s.components*s.byteLength;case lh:return i*t*3/s.components*s.byteLength;case Un:return i*t*4/s.components*s.byteLength;case ac:return i*t*4/s.components*s.byteLength;case _o:case yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Mo:case bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case lc:case uc:return Math.max(i,16)*Math.max(t,8)/4;case cc:case hc:return Math.max(i,8)*Math.max(t,8)/2;case fc:case dc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case pc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case mc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case xc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case vc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case _c:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case yc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Mc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case bc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Sc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case wc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Tc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ec:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ac:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Cc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Rc:case Ic:case Pc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Dc:case Lc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Uc:case Nc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function gm(i){switch(i){case qn:case sh:return{byteLength:1,components:1};case rr:case rh:case or:return{byteLength:2,components:1};case nc:case ic:return{byteLength:2,components:4};case Zi:case ec:case Yn:return{byteLength:4,components:1};case oh:case ah:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function A0(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Mm(i){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,f=c.byteLength,m=i.createBuffer();i.bindBuffer(l,m),i.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:m,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let u=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,u);else{f.sort((d,g)=>d.start-g.start);let m=0;for(let d=1;d<f.length;d++){let g=f[m],x=f[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++m,f[m]=x)}f.length=m+1;for(let d=0,g=f.length;d<g;d++){let x=f[d];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var bm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sm=`#ifdef USE_ALPHAHASH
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
#endif`,wm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Em=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Am=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cm=`#ifdef USE_AOMAP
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
#endif`,Rm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Im=`#ifdef USE_BATCHING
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
#endif`,Pm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Um=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nm=`#ifdef USE_IRIDESCENCE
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
#endif`,Fm=`#ifdef USE_BUMPMAP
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
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Gm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Hm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Wm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Xm=`#define PI 3.141592653589793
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
} // validated`,qm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ym=`vec3 transformedNormal = objectNormal;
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
#endif`,Zm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$m=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Km=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,t1=`#ifdef USE_ENVMAP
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
#endif`,e1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,n1=`#ifdef USE_ENVMAP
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
#endif`,i1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,s1=`#ifdef USE_ENVMAP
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
#endif`,r1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,o1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,a1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,c1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,l1=`#ifdef USE_GRADIENTMAP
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
}`,h1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,u1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,f1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,d1=`uniform bool receiveShadow;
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
#endif`,p1=`#ifdef USE_ENVMAP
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
#endif`,m1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,g1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,x1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,v1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_1=`PhysicalMaterial material;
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
#endif`,y1=`struct PhysicalMaterial {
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
}`,M1=`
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
#endif`,b1=`#if defined( RE_IndirectDiffuse )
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
#endif`,S1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,w1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,T1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,C1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,R1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,I1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,P1=`#if defined( USE_POINTS_UV )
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
#endif`,D1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,L1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,U1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,N1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,F1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B1=`#ifdef USE_MORPHTARGETS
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
#endif`,O1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,z1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,V1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,W1=`#ifdef USE_NORMALMAP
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
#endif`,X1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,q1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Y1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Z1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,J1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,K1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,j1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Q1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,eg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ng=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ig=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,og=`float getShadowMask() {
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
}`,ag=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cg=`#ifdef USE_SKINNING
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
#endif`,lg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hg=`#ifdef USE_SKINNING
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
#endif`,ug=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mg=`#ifdef USE_TRANSMISSION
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
#endif`,gg=`#ifdef USE_TRANSMISSION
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
#endif`,xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Mg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bg=`uniform sampler2D t2D;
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
}`,Sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Eg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ag=`#include <common>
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
}`,Cg=`#if DEPTH_PACKING == 3200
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
}`,Rg=`#define DISTANCE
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
}`,Ig=`#define DISTANCE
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
}`,Pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lg=`uniform float scale;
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
}`,Ug=`uniform vec3 diffuse;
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
}`,Ng=`#include <common>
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
}`,Fg=`uniform vec3 diffuse;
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
}`,Bg=`#define LAMBERT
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
}`,Og=`#define LAMBERT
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
}`,kg=`#define MATCAP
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
}`,zg=`#define MATCAP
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
}`,Vg=`#define NORMAL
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
}`,Gg=`#define NORMAL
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
}`,Hg=`#define PHONG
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
}`,Wg=`#define PHONG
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
}`,Xg=`#define STANDARD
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
}`,qg=`#define STANDARD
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
}`,Yg=`#define TOON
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
}`,Zg=`#define TOON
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
}`,$g=`uniform float size;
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
}`,Jg=`uniform vec3 diffuse;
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
}`,Kg=`#include <common>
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
}`,jg=`uniform vec3 color;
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
}`,Qg=`uniform float rotation;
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
}`,tx=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:bm,alphahash_pars_fragment:Sm,alphamap_fragment:wm,alphamap_pars_fragment:Tm,alphatest_fragment:Em,alphatest_pars_fragment:Am,aomap_fragment:Cm,aomap_pars_fragment:Rm,batching_pars_vertex:Im,batching_vertex:Pm,begin_vertex:Dm,beginnormal_vertex:Lm,bsdfs:Um,iridescence_fragment:Nm,bumpmap_pars_fragment:Fm,clipping_planes_fragment:Bm,clipping_planes_pars_fragment:Om,clipping_planes_pars_vertex:km,clipping_planes_vertex:zm,color_fragment:Vm,color_pars_fragment:Gm,color_pars_vertex:Hm,color_vertex:Wm,common:Xm,cube_uv_reflection_fragment:qm,defaultnormal_vertex:Ym,displacementmap_pars_vertex:Zm,displacementmap_vertex:$m,emissivemap_fragment:Jm,emissivemap_pars_fragment:Km,colorspace_fragment:jm,colorspace_pars_fragment:Qm,envmap_fragment:t1,envmap_common_pars_fragment:e1,envmap_pars_fragment:n1,envmap_pars_vertex:i1,envmap_physical_pars_fragment:p1,envmap_vertex:s1,fog_vertex:r1,fog_pars_vertex:o1,fog_fragment:a1,fog_pars_fragment:c1,gradientmap_pars_fragment:l1,lightmap_pars_fragment:h1,lights_lambert_fragment:u1,lights_lambert_pars_fragment:f1,lights_pars_begin:d1,lights_toon_fragment:m1,lights_toon_pars_fragment:g1,lights_phong_fragment:x1,lights_phong_pars_fragment:v1,lights_physical_fragment:_1,lights_physical_pars_fragment:y1,lights_fragment_begin:M1,lights_fragment_maps:b1,lights_fragment_end:S1,logdepthbuf_fragment:w1,logdepthbuf_pars_fragment:T1,logdepthbuf_pars_vertex:E1,logdepthbuf_vertex:A1,map_fragment:C1,map_pars_fragment:R1,map_particle_fragment:I1,map_particle_pars_fragment:P1,metalnessmap_fragment:D1,metalnessmap_pars_fragment:L1,morphinstance_vertex:U1,morphcolor_vertex:N1,morphnormal_vertex:F1,morphtarget_pars_vertex:B1,morphtarget_vertex:O1,normal_fragment_begin:k1,normal_fragment_maps:z1,normal_pars_fragment:V1,normal_pars_vertex:G1,normal_vertex:H1,normalmap_pars_fragment:W1,clearcoat_normal_fragment_begin:X1,clearcoat_normal_fragment_maps:q1,clearcoat_pars_fragment:Y1,iridescence_pars_fragment:Z1,opaque_fragment:$1,packing:J1,premultiplied_alpha_fragment:K1,project_vertex:j1,dithering_fragment:Q1,dithering_pars_fragment:tg,roughnessmap_fragment:eg,roughnessmap_pars_fragment:ng,shadowmap_pars_fragment:ig,shadowmap_pars_vertex:sg,shadowmap_vertex:rg,shadowmask_pars_fragment:og,skinbase_vertex:ag,skinning_pars_vertex:cg,skinning_vertex:lg,skinnormal_vertex:hg,specularmap_fragment:ug,specularmap_pars_fragment:fg,tonemapping_fragment:dg,tonemapping_pars_fragment:pg,transmission_fragment:mg,transmission_pars_fragment:gg,uv_pars_fragment:xg,uv_pars_vertex:vg,uv_vertex:_g,worldpos_vertex:yg,background_vert:Mg,background_frag:bg,backgroundCube_vert:Sg,backgroundCube_frag:wg,cube_vert:Tg,cube_frag:Eg,depth_vert:Ag,depth_frag:Cg,distanceRGBA_vert:Rg,distanceRGBA_frag:Ig,equirect_vert:Pg,equirect_frag:Dg,linedashed_vert:Lg,linedashed_frag:Ug,meshbasic_vert:Ng,meshbasic_frag:Fg,meshlambert_vert:Bg,meshlambert_frag:Og,meshmatcap_vert:kg,meshmatcap_frag:zg,meshnormal_vert:Vg,meshnormal_frag:Gg,meshphong_vert:Hg,meshphong_frag:Wg,meshphysical_vert:Xg,meshphysical_frag:qg,meshtoon_vert:Yg,meshtoon_frag:Zg,points_vert:$g,points_frag:Jg,shadow_vert:Kg,shadow_frag:jg,sprite_vert:Qg,sprite_frag:tx},At={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new It(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new It(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},ii={basic:{uniforms:hn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:hn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Dt(0)}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:hn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:hn([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:hn([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Dt(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:hn([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:hn([At.points,At.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:hn([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:hn([At.common,At.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:hn([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:hn([At.sprite,At.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distanceRGBA:{uniforms:hn([At.common,At.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distanceRGBA_vert,fragmentShader:se.distanceRGBA_frag},shadow:{uniforms:hn([At.lights,At.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};ii.physical={uniforms:hn([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new It(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new It},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new It},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var Bc={r:0,b:0,g:0},ps=new Pn,ex=new re;function nx(i,t,e,n,s,r,o){let a=new Dt(0),l=r===!0?0:1,c,u,f=null,m=0,d=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function x(y){let _=!1,v=g(y);v===null?h(a,l):v&&v.isColor&&(h(v,1),_=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(y,_){let v=g(_);v&&(v.isCubeTexture||v.mapping===xo)?(u===void 0&&(u=new Oe(new Dn(1,1,1),new $e({name:"BackgroundCubeMaterial",uniforms:ds(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(M,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),ps.copy(_.backgroundRotation),ps.x*=-1,ps.y*=-1,ps.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ps.y*=-1,ps.z*=-1),u.material.uniforms.envMap.value=v,u.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(ex.makeRotationFromEuler(ps)),u.material.toneMapped=he.getTransfer(v.colorSpace)!==ge,(f!==v||m!==v.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,f=v,m=v.version,d=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Oe(new de(2,2),new $e({name:"BackgroundMaterial",uniforms:ds(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=he.getTransfer(v.colorSpace)!==ge,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||m!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=v,m=v.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function h(y,_){y.getRGB(Bc,mh(i)),n.buffers.color.setClear(Bc.r,Bc.g,Bc.b,_,o)}function b(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),l=_,h(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,h(a,l)},render:x,addToRenderList:p,dispose:b}}function ix(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=m(null),r=s,o=!1;function a(E,R,C,U,D){let L=!1,N=f(U,C,R);r!==N&&(r=N,c(r.object)),L=d(E,U,C,D),L&&g(E,U,C,D),D!==null&&t.update(D,i.ELEMENT_ARRAY_BUFFER),(L||o)&&(o=!1,_(E,R,C,U),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return i.createVertexArray()}function c(E){return i.bindVertexArray(E)}function u(E){return i.deleteVertexArray(E)}function f(E,R,C){let U=C.wireframe===!0,D=n[E.id];D===void 0&&(D={},n[E.id]=D);let L=D[R.id];L===void 0&&(L={},D[R.id]=L);let N=L[U];return N===void 0&&(N=m(l()),L[U]=N),N}function m(E){let R=[],C=[],U=[];for(let D=0;D<e;D++)R[D]=0,C[D]=0,U[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:C,attributeDivisors:U,object:E,attributes:{},index:null}}function d(E,R,C,U){let D=r.attributes,L=R.attributes,N=0,G=C.getAttributes();for(let F in G)if(G[F].location>=0){let et=D[F],ut=L[F];if(ut===void 0&&(F==="instanceMatrix"&&E.instanceMatrix&&(ut=E.instanceMatrix),F==="instanceColor"&&E.instanceColor&&(ut=E.instanceColor)),et===void 0||et.attribute!==ut||ut&&et.data!==ut.data)return!0;N++}return r.attributesNum!==N||r.index!==U}function g(E,R,C,U){let D={},L=R.attributes,N=0,G=C.getAttributes();for(let F in G)if(G[F].location>=0){let et=L[F];et===void 0&&(F==="instanceMatrix"&&E.instanceMatrix&&(et=E.instanceMatrix),F==="instanceColor"&&E.instanceColor&&(et=E.instanceColor));let ut={};ut.attribute=et,et&&et.data&&(ut.data=et.data),D[F]=ut,N++}r.attributes=D,r.attributesNum=N,r.index=U}function x(){let E=r.newAttributes;for(let R=0,C=E.length;R<C;R++)E[R]=0}function p(E){h(E,0)}function h(E,R){let C=r.newAttributes,U=r.enabledAttributes,D=r.attributeDivisors;C[E]=1,U[E]===0&&(i.enableVertexAttribArray(E),U[E]=1),D[E]!==R&&(i.vertexAttribDivisor(E,R),D[E]=R)}function b(){let E=r.newAttributes,R=r.enabledAttributes;for(let C=0,U=R.length;C<U;C++)R[C]!==E[C]&&(i.disableVertexAttribArray(C),R[C]=0)}function y(E,R,C,U,D,L,N){N===!0?i.vertexAttribIPointer(E,R,C,D,L):i.vertexAttribPointer(E,R,C,U,D,L)}function _(E,R,C,U){x();let D=U.attributes,L=C.getAttributes(),N=R.defaultAttributeValues;for(let G in L){let F=L[G];if(F.location>=0){let q=D[G];if(q===void 0&&(G==="instanceMatrix"&&E.instanceMatrix&&(q=E.instanceMatrix),G==="instanceColor"&&E.instanceColor&&(q=E.instanceColor)),q!==void 0){let et=q.normalized,ut=q.itemSize,gt=t.get(q);if(gt===void 0)continue;let Bt=gt.buffer,Ot=gt.type,Ht=gt.bytesPerElement,W=Ot===i.INT||Ot===i.UNSIGNED_INT||q.gpuType===ec;if(q.isInterleavedBufferAttribute){let ht=q.data,at=ht.stride,Tt=q.offset;if(ht.isInstancedInterleavedBuffer){for(let Mt=0;Mt<F.locationSize;Mt++)h(F.location+Mt,ht.meshPerAttribute);E.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Mt=0;Mt<F.locationSize;Mt++)p(F.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,Bt);for(let Mt=0;Mt<F.locationSize;Mt++)y(F.location+Mt,ut/F.locationSize,Ot,et,at*Ht,(Tt+ut/F.locationSize*Mt)*Ht,W)}else{if(q.isInstancedBufferAttribute){for(let ht=0;ht<F.locationSize;ht++)h(F.location+ht,q.meshPerAttribute);E.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ht=0;ht<F.locationSize;ht++)p(F.location+ht);i.bindBuffer(i.ARRAY_BUFFER,Bt);for(let ht=0;ht<F.locationSize;ht++)y(F.location+ht,ut/F.locationSize,Ot,et,ut*Ht,ut/F.locationSize*ht*Ht,W)}}else if(N!==void 0){let et=N[G];if(et!==void 0)switch(et.length){case 2:i.vertexAttrib2fv(F.location,et);break;case 3:i.vertexAttrib3fv(F.location,et);break;case 4:i.vertexAttrib4fv(F.location,et);break;default:i.vertexAttrib1fv(F.location,et)}}}}b()}function v(){T();for(let E in n){let R=n[E];for(let C in R){let U=R[C];for(let D in U)u(U[D].object),delete U[D];delete R[C]}delete n[E]}}function M(E){if(n[E.id]===void 0)return;let R=n[E.id];for(let C in R){let U=R[C];for(let D in U)u(U[D].object),delete U[D];delete R[C]}delete n[E.id]}function w(E){for(let R in n){let C=n[R];if(C[E.id]===void 0)continue;let U=C[E.id];for(let D in U)u(U[D].object),delete U[D];delete C[E.id]}}function T(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:S,dispose:v,releaseStatesOfGeometry:M,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:p,disableUnusedAttributes:b}}function sx(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,f){f!==0&&(i.drawArraysInstanced(n,c,u,f),e.update(u,n,f))}function a(c,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,f);let d=0;for(let g=0;g<f;g++)d+=u[g];e.update(d,n,1)}function l(c,u,f,m){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],u[g],m[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,m,0,f);let g=0;for(let x=0;x<f;x++)g+=u[x]*m[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function rx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==Un&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let T=w===or&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==qn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Yn&&!T)}function l(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.logarithmicDepthBuffer===!0,m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=g>0,M=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:m,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:h,maxVertexUniforms:b,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:v,maxSamples:M}}function ox(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Qn,a=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,m){let d=f.length!==0||m||n!==0||s;return s=m,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,m){e=u(f,m,0)},this.setState=function(f,m,d){let g=f.clippingPlanes,x=f.clipIntersection,p=f.clipShadows,h=i.get(f);if(!s||g===null||g.length===0||r&&!p)r?u(null):c();else{let b=r?0:n,y=b*4,_=h.clippingState||null;l.value=_,_=u(g,m,y,d);for(let v=0;v!==y;++v)_[v]=e[v];h.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,m,d,g){let x=f!==null?f.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let h=d+x*4,b=m.matrixWorldInverse;a.getNormalMatrix(b),(p===null||p.length<h)&&(p=new Float32Array(h));for(let y=0,_=d;y!==x;++y,_+=4)o.copy(f[y]).applyMatrix4(b,a),o.normal.toArray(p,_),p[_+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function ax(i){let t=new WeakMap;function e(o,a){return a===sr?o.mapping=us:a===Qa&&(o.mapping=fs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===sr||a===Qa)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ma(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var hr=4,s0=[.125,.215,.35,.446,.526,.582],xs=20,yh=new hs,r0=new Dt,Mh=null,bh=0,Sh=0,wh=!1,gs=(1+Math.sqrt(5))/2,lr=1/gs,o0=[new k(-gs,lr,0),new k(gs,lr,0),new k(-lr,0,gs),new k(lr,0,gs),new k(0,gs,-lr),new k(0,gs,lr),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],cx=new k,zc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=cx}=r;Mh=this._renderer.getRenderTarget(),bh=this._renderer.getActiveCubeFace(),Sh=this._renderer.getActiveMipmapLevel(),wh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=l0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=c0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Mh,bh,Sh),this._renderer.xr.enabled=wh,t.scissorTest=!1,Oc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===us||t.mapping===fs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Mh=this._renderer.getRenderTarget(),bh=this._renderer.getActiveCubeFace(),Sh=this._renderer.getActiveMipmapLevel(),wh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:dn,minFilter:dn,generateMipmaps:!1,type:or,format:Un,colorSpace:as,depthBuffer:!1},s=a0(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=a0(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=lx(r)),this._blurMaterial=hx(r,t,e)}return s}_compileMaterial(t){let e=new Oe(this._lodPlanes[0],t);this._renderer.compile(e,yh)}_sceneToCubeUV(t,e,n,s,r){let l=new ze(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,m=f.autoClear,d=f.toneMapping;f.getClearColor(r0),f.toneMapping=Ai,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let x=new Kt({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),p=new Oe(new Dn,x),h=!1,b=t.background;b?b.isColor&&(x.color.copy(b),t.background=null,h=!0):(x.color.copy(r0),h=!0);for(let y=0;y<6;y++){let _=y%3;_===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[y],r.y,r.z)):_===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[y]));let v=this._cubeSize;Oc(s,_*v,y>2?v:0,v,v),f.setRenderTarget(s),h&&f.render(p,l),f.render(t,l)}p.geometry.dispose(),p.material.dispose(),f.toneMapping=d,f.autoClear=m,t.background=b}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===us||t.mapping===fs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=l0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=c0());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Oe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Oc(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,yh)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=o0[(s-r-1)%o0.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new Oe(this._lodPlanes[s],c),m=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*xs-1),x=r/g,p=isFinite(r)?1+Math.floor(u*x):xs;p>xs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${xs}`);let h=[],b=0;for(let w=0;w<xs;++w){let T=w/x,S=Math.exp(-T*T/2);h.push(S),w===0?b+=S:w<p&&(b+=2*S)}for(let w=0;w<h.length;w++)h[w]=h[w]/b;m.envMap.value=t.texture,m.samples.value=p,m.weights.value=h,m.latitudinal.value=o==="latitudinal",a&&(m.poleAxis.value=a);let{_lodMax:y}=this;m.dTheta.value=g,m.mipInt.value=y-n;let _=this._sizeLods[s],v=3*_*(s>y-hr?s-y+hr:0),M=4*(this._cubeSize-_);Oc(e,v,M,3*_,2*_),l.setRenderTarget(e),l.render(f,yh)}};function lx(i){let t=[],e=[],n=[],s=i,r=i-hr+1+s0.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-hr?l=s0[o-i+hr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,f=1+c,m=[u,u,f,u,f,f,u,u,f,f,u,f],d=6,g=6,x=3,p=2,h=1,b=new Float32Array(x*g*d),y=new Float32Array(p*g*d),_=new Float32Array(h*g*d);for(let M=0;M<d;M++){let w=M%3*2/3-1,T=M>2?0:-1,S=[w,T,0,w+2/3,T,0,w+2/3,T+1,0,w,T,0,w+2/3,T+1,0,w,T+1,0];b.set(S,x*g*M),y.set(m,p*g*M);let E=[M,M,M,M,M,M];_.set(E,h*g*M)}let v=new le;v.setAttribute("position",new He(b,x)),v.setAttribute("uv",new He(y,p)),v.setAttribute("faceIndex",new He(_,h)),t.push(v),s>hr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function a0(i,t,e){let n=new xn(i,t,e);return n.texture.mapping=xo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Oc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function hx(i,t,e){let n=new Float32Array(xs),s=new k(0,1,0);return new $e({name:"SphericalGaussianBlur",defines:{n:xs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Uh(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function c0(){return new $e({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uh(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function l0(){return new $e({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function Uh(){return`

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
	`}function ux(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===sr||l===Qa,u=l===us||l===fs;if(c||u){let f=t.get(a),m=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==m)return e===null&&(e=new zc(i)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return c&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new zc(i)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function fx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Js("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function dx(i,t,e,n){let s={},r=new WeakMap;function o(f){let m=f.target;m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id];let d=r.get(m);d&&(t.remove(d),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function a(f,m){return s[m.id]===!0||(m.addEventListener("dispose",o),s[m.id]=!0,e.memory.geometries++),m}function l(f){let m=f.attributes;for(let d in m)t.update(m[d],i.ARRAY_BUFFER)}function c(f){let m=[],d=f.index,g=f.attributes.position,x=0;if(d!==null){let b=d.array;x=d.version;for(let y=0,_=b.length;y<_;y+=3){let v=b[y+0],M=b[y+1],w=b[y+2];m.push(v,M,M,w,w,v)}}else if(g!==void 0){let b=g.array;x=g.version;for(let y=0,_=b.length/3-1;y<_;y+=3){let v=y+0,M=y+1,w=y+2;m.push(v,M,M,w,w,v)}}else return;let p=new(ph(m)?Yr:qr)(m,1);p.version=x;let h=r.get(f);h&&t.remove(h),r.set(f,p)}function u(f){let m=r.get(f);if(m){let d=f.index;d!==null&&m.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function px(i,t,e){let n;function s(m){n=m}let r,o;function a(m){r=m.type,o=m.bytesPerElement}function l(m,d){i.drawElements(n,d,r,m*o),e.update(d,n,1)}function c(m,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,m*o,g),e.update(d,n,g))}function u(m,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,m,0,g);let p=0;for(let h=0;h<g;h++)p+=d[h];e.update(p,n,1)}function f(m,d,g,x){if(g===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let h=0;h<m.length;h++)c(m[h]/o,d[h],x[h]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,r,m,0,x,0,g);let h=0;for(let b=0;b<g;b++)h+=d[b]*x[b];e.update(h,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function mx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function gx(i,t,e){let n=new WeakMap,s=new Me;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,m=n.get(a);if(m===void 0||m.count!==f){let S=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",S)};m!==void 0&&m.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],y=0;d===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let _=a.attributes.position.count*y,v=1;_>t.maxTextureSize&&(v=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let M=new Float32Array(_*v*4*f),w=new Hr(M,_,v,f);w.type=Yn,w.needsUpdate=!0;let T=y*4;for(let E=0;E<f;E++){let R=p[E],C=h[E],U=b[E],D=_*v*4*E;for(let L=0;L<R.count;L++){let N=L*T;d===!0&&(s.fromBufferAttribute(R,L),M[D+N+0]=s.x,M[D+N+1]=s.y,M[D+N+2]=s.z,M[D+N+3]=0),g===!0&&(s.fromBufferAttribute(C,L),M[D+N+4]=s.x,M[D+N+5]=s.y,M[D+N+6]=s.z,M[D+N+7]=0),x===!0&&(s.fromBufferAttribute(U,L),M[D+N+8]=s.x,M[D+N+9]=s.y,M[D+N+10]=s.z,M[D+N+11]=U.itemSize===4?s.w:1)}}m={count:f,texture:w,size:new It(_,v)},n.set(a,m),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",m.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:r}}function xx(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,f=t.get(l,u);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let m=l.skeleton;s.get(m)!==c&&(m.update(),s.set(m,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var C0=new en,h0=new eo(1,1),R0=new Hr,I0=new _a,P0=new $r,u0=[],f0=[],d0=new Float32Array(16),p0=new Float32Array(9),m0=new Float32Array(4);function fr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=u0[s];if(r===void 0&&(r=new Float32Array(s),u0[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ke(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Gc(i,t){let e=f0[t];e===void 0&&(e=new Int32Array(t),f0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function vx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function _x(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2fv(this.addr,t),Ke(e,t)}}function yx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Je(e,t))return;i.uniform3fv(this.addr,t),Ke(e,t)}}function Mx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4fv(this.addr,t),Ke(e,t)}}function bx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ke(e,t)}else{if(Je(e,n))return;m0.set(n),i.uniformMatrix2fv(this.addr,!1,m0),Ke(e,n)}}function Sx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ke(e,t)}else{if(Je(e,n))return;p0.set(n),i.uniformMatrix3fv(this.addr,!1,p0),Ke(e,n)}}function wx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ke(e,t)}else{if(Je(e,n))return;d0.set(n),i.uniformMatrix4fv(this.addr,!1,d0),Ke(e,n)}}function Tx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Ex(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2iv(this.addr,t),Ke(e,t)}}function Ax(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3iv(this.addr,t),Ke(e,t)}}function Cx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4iv(this.addr,t),Ke(e,t)}}function Rx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ix(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2uiv(this.addr,t),Ke(e,t)}}function Px(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3uiv(this.addr,t),Ke(e,t)}}function Dx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4uiv(this.addr,t),Ke(e,t)}}function Lx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(h0.compareFunction=uh,r=h0):r=C0,e.setTexture2D(t||r,s)}function Ux(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||I0,s)}function Nx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||P0,s)}function Fx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||R0,s)}function Bx(i){switch(i){case 5126:return vx;case 35664:return _x;case 35665:return yx;case 35666:return Mx;case 35674:return bx;case 35675:return Sx;case 35676:return wx;case 5124:case 35670:return Tx;case 35667:case 35671:return Ex;case 35668:case 35672:return Ax;case 35669:case 35673:return Cx;case 5125:return Rx;case 36294:return Ix;case 36295:return Px;case 36296:return Dx;case 35678:case 36198:case 36298:case 36306:case 35682:return Lx;case 35679:case 36299:case 36307:return Ux;case 35680:case 36300:case 36308:case 36293:return Nx;case 36289:case 36303:case 36311:case 36292:return Fx}}function Ox(i,t){i.uniform1fv(this.addr,t)}function kx(i,t){let e=fr(t,this.size,2);i.uniform2fv(this.addr,e)}function zx(i,t){let e=fr(t,this.size,3);i.uniform3fv(this.addr,e)}function Vx(i,t){let e=fr(t,this.size,4);i.uniform4fv(this.addr,e)}function Gx(i,t){let e=fr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Hx(i,t){let e=fr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Wx(i,t){let e=fr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Xx(i,t){i.uniform1iv(this.addr,t)}function qx(i,t){i.uniform2iv(this.addr,t)}function Yx(i,t){i.uniform3iv(this.addr,t)}function Zx(i,t){i.uniform4iv(this.addr,t)}function $x(i,t){i.uniform1uiv(this.addr,t)}function Jx(i,t){i.uniform2uiv(this.addr,t)}function Kx(i,t){i.uniform3uiv(this.addr,t)}function jx(i,t){i.uniform4uiv(this.addr,t)}function Qx(i,t,e){let n=this.cache,s=t.length,r=Gc(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||C0,r[o])}function tv(i,t,e){let n=this.cache,s=t.length,r=Gc(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||I0,r[o])}function ev(i,t,e){let n=this.cache,s=t.length,r=Gc(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||P0,r[o])}function nv(i,t,e){let n=this.cache,s=t.length,r=Gc(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||R0,r[o])}function iv(i){switch(i){case 5126:return Ox;case 35664:return kx;case 35665:return zx;case 35666:return Vx;case 35674:return Gx;case 35675:return Hx;case 35676:return Wx;case 5124:case 35670:return Xx;case 35667:case 35671:return qx;case 35668:case 35672:return Yx;case 35669:case 35673:return Zx;case 5125:return $x;case 36294:return Jx;case 36295:return Kx;case 36296:return jx;case 35678:case 36198:case 36298:case 36306:case 35682:return Qx;case 35679:case 36299:case 36307:return tv;case 35680:case 36300:case 36308:case 36293:return ev;case 36289:case 36303:case 36311:case 36292:return nv}}var Eh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Bx(e.type)}},Ah=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=iv(e.type)}},Ch=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Th=/(\w+)(\])?(\[|\.)?/g;function g0(i,t){i.seq.push(t),i.map[t.id]=t}function sv(i,t,e){let n=i.name,s=n.length;for(Th.lastIndex=0;;){let r=Th.exec(n),o=Th.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){g0(e,c===void 0?new Eh(a,i,t):new Ah(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Ch(a),g0(e,f)),e=f}}}var ur=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);sv(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function x0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var rv=37297,ov=0;function av(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var v0=new ne;function cv(i){he._getMatrix(v0,he.workingColorSpace,i);let t=`mat3( ${v0.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(i)){case Vr:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function _0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+av(i.getShaderSource(t),a)}else return r}function lv(i,t){let e=cv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function hv(i,t){let e;switch(t){case Uf:e="Linear";break;case Nf:e="Reinhard";break;case Ff:e="Cineon";break;case Bf:e="ACESFilmic";break;case kf:e="AgX";break;case zf:e="Neutral";break;case Of:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var kc=new k;function uv(){he.getLuminanceCoefficients(kc);let i=kc.x.toFixed(4),t=kc.y.toFixed(4),e=kc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wo).join(`
`)}function dv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function pv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function wo(i){return i!==""}function y0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function M0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var mv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rh(i){return i.replace(mv,xv)}var gv=new Map;function xv(i,t){let e=se[t];if(e===void 0){let n=gv.get(t);if(n!==void 0)e=se[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Rh(e)}var vv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function b0(i){return i.replace(vv,_v)}function _v(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function S0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function yv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===go?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===df?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ei&&(t="SHADOWMAP_TYPE_VSM"),t}function Mv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case us:case fs:t="ENVMAP_TYPE_CUBE";break;case xo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function bv(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===fs&&(t="ENVMAP_MODE_REFRACTION"),t}function Sv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ja:t="ENVMAP_BLENDING_MULTIPLY";break;case Df:t="ENVMAP_BLENDING_MIX";break;case Lf:t="ENVMAP_BLENDING_ADD";break}return t}function wv(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Tv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=yv(e),c=Mv(e),u=bv(e),f=Sv(e),m=wv(e),d=fv(e),g=dv(r),x=s.createProgram(),p,h,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(wo).join(`
`),p.length>0&&(p+=`
`),h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(wo).join(`
`),h.length>0&&(h+=`
`)):(p=[S0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wo).join(`
`),h=[S0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ai?"#define TONE_MAPPING":"",e.toneMapping!==Ai?se.tonemapping_pars_fragment:"",e.toneMapping!==Ai?hv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,lv("linearToOutputTexel",e.outputColorSpace),uv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(wo).join(`
`)),o=Rh(o),o=y0(o,e),o=M0(o,e),a=Rh(a),a=y0(a,e),a=M0(a,e),o=b0(o),a=b0(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,h=["#define varying in",e.glslVersion===fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let y=b+p+o,_=b+h+a,v=x0(s,s.VERTEX_SHADER,y),M=x0(s,s.FRAGMENT_SHADER,_);s.attachShader(x,v),s.attachShader(x,M),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(R){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(x)||"",U=s.getShaderInfoLog(v)||"",D=s.getShaderInfoLog(M)||"",L=C.trim(),N=U.trim(),G=D.trim(),F=!0,q=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,v,M);else{let et=_0(s,v,"vertex"),ut=_0(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+et+`
`+ut)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(N===""||G==="")&&(q=!1);q&&(R.diagnostics={runnable:F,programLog:L,vertexShader:{log:N,prefix:p},fragmentShader:{log:G,prefix:h}})}s.deleteShader(v),s.deleteShader(M),T=new ur(s,x),S=pv(s,x)}let T;this.getUniforms=function(){return T===void 0&&w(this),T};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(x,rv)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ov++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=v,this.fragmentShader=M,this}var Ev=0,Ih=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ph(t),e.set(t,n)),n}},Ph=class{constructor(t){this.id=Ev++,this.code=t,this.usedTimes=0}};function Av(i,t,e,n,s,r,o){let a=new Xr,l=new Ih,c=new Set,u=[],f=s.logarithmicDepthBuffer,m=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function p(S,E,R,C,U){let D=C.fog,L=U.geometry,N=S.isMeshStandardMaterial?C.environment:null,G=(S.isMeshStandardMaterial?e:t).get(S.envMap||N),F=G&&G.mapping===xo?G.image.height:null,q=g[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let et=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ut=et!==void 0?et.length:0,gt=0;L.morphAttributes.position!==void 0&&(gt=1),L.morphAttributes.normal!==void 0&&(gt=2),L.morphAttributes.color!==void 0&&(gt=3);let Bt,Ot,Ht,W;if(q){let pe=ii[q];Bt=pe.vertexShader,Ot=pe.fragmentShader}else Bt=S.vertexShader,Ot=S.fragmentShader,l.update(S),Ht=l.getVertexShaderID(S),W=l.getFragmentShaderID(S);let ht=i.getRenderTarget(),at=i.state.buffers.depth.getReversed(),Tt=U.isInstancedMesh===!0,Mt=U.isBatchedMesh===!0,$t=!!S.map,fe=!!S.matcap,B=!!G,O=!!S.aoMap,rt=!!S.lightMap,it=!!S.bumpMap,st=!!S.normalMap,xt=!!S.displacementMap,Q=!!S.emissiveMap,nt=!!S.metalnessMap,yt=!!S.roughnessMap,dt=S.anisotropy>0,I=S.clearcoat>0,A=S.dispersion>0,z=S.iridescence>0,Z=S.sheen>0,J=S.transmission>0,Y=dt&&!!S.anisotropyMap,Ct=I&&!!S.clearcoatMap,ct=I&&!!S.clearcoatNormalMap,ft=I&&!!S.clearcoatRoughnessMap,vt=z&&!!S.iridescenceMap,ot=z&&!!S.iridescenceThicknessMap,bt=Z&&!!S.sheenColorMap,Wt=Z&&!!S.sheenRoughnessMap,Nt=!!S.specularMap,Et=!!S.specularColorMap,te=!!S.specularIntensityMap,V=J&&!!S.transmissionMap,_t=J&&!!S.thicknessMap,wt=!!S.gradientMap,Lt=!!S.alphaMap,pt=S.alphaTest>0,lt=!!S.alphaHash,Ft=!!S.extensions,ee=Ai;S.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(ee=i.toneMapping);let Ee={shaderID:q,shaderType:S.type,shaderName:S.name,vertexShader:Bt,fragmentShader:Ot,defines:S.defines,customVertexShaderID:Ht,customFragmentShaderID:W,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:Mt,batchingColor:Mt&&U._colorsTexture!==null,instancing:Tt,instancingColor:Tt&&U.instanceColor!==null,instancingMorph:Tt&&U.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:ht===null?i.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:as,alphaToCoverage:!!S.alphaToCoverage,map:$t,matcap:fe,envMap:B,envMapMode:B&&G.mapping,envMapCubeUVHeight:F,aoMap:O,lightMap:rt,bumpMap:it,normalMap:st,displacementMap:m&&xt,emissiveMap:Q,normalMapObjectSpace:st&&S.normalMapType===Wf,normalMapTangentSpace:st&&S.normalMapType===Fc,metalnessMap:nt,roughnessMap:yt,anisotropy:dt,anisotropyMap:Y,clearcoat:I,clearcoatMap:Ct,clearcoatNormalMap:ct,clearcoatRoughnessMap:ft,dispersion:A,iridescence:z,iridescenceMap:vt,iridescenceThicknessMap:ot,sheen:Z,sheenColorMap:bt,sheenRoughnessMap:Wt,specularMap:Nt,specularColorMap:Et,specularIntensityMap:te,transmission:J,transmissionMap:V,thicknessMap:_t,gradientMap:wt,opaque:S.transparent===!1&&S.blending===rs&&S.alphaToCoverage===!1,alphaMap:Lt,alphaTest:pt,alphaHash:lt,combine:S.combine,mapUv:$t&&x(S.map.channel),aoMapUv:O&&x(S.aoMap.channel),lightMapUv:rt&&x(S.lightMap.channel),bumpMapUv:it&&x(S.bumpMap.channel),normalMapUv:st&&x(S.normalMap.channel),displacementMapUv:xt&&x(S.displacementMap.channel),emissiveMapUv:Q&&x(S.emissiveMap.channel),metalnessMapUv:nt&&x(S.metalnessMap.channel),roughnessMapUv:yt&&x(S.roughnessMap.channel),anisotropyMapUv:Y&&x(S.anisotropyMap.channel),clearcoatMapUv:Ct&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:ct&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ft&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:vt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Wt&&x(S.sheenRoughnessMap.channel),specularMapUv:Nt&&x(S.specularMap.channel),specularColorMapUv:Et&&x(S.specularColorMap.channel),specularIntensityMapUv:te&&x(S.specularIntensityMap.channel),transmissionMapUv:V&&x(S.transmissionMap.channel),thicknessMapUv:_t&&x(S.thicknessMap.channel),alphaMapUv:Lt&&x(S.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(st||dt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!L.attributes.uv&&($t||Lt),fog:!!D,useFog:S.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:at,skinning:U.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:gt,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ee,decodeVideoTexture:$t&&S.map.isVideoTexture===!0&&he.getTransfer(S.map.colorSpace)===ge,decodeVideoTextureEmissive:Q&&S.emissiveMap.isVideoTexture===!0&&he.getTransfer(S.emissiveMap.colorSpace)===ge,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===oe,flipSided:S.side===sn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ft&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&S.extensions.multiDraw===!0||Mt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ee.vertexUv1s=c.has(1),Ee.vertexUv2s=c.has(2),Ee.vertexUv3s=c.has(3),c.clear(),Ee}function h(S){let E=[];if(S.shaderID?E.push(S.shaderID):(E.push(S.customVertexShaderID),E.push(S.customFragmentShaderID)),S.defines!==void 0)for(let R in S.defines)E.push(R),E.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(b(E,S),y(E,S),E.push(i.outputColorSpace)),E.push(S.customProgramCacheKey),E.join()}function b(S,E){S.push(E.precision),S.push(E.outputColorSpace),S.push(E.envMapMode),S.push(E.envMapCubeUVHeight),S.push(E.mapUv),S.push(E.alphaMapUv),S.push(E.lightMapUv),S.push(E.aoMapUv),S.push(E.bumpMapUv),S.push(E.normalMapUv),S.push(E.displacementMapUv),S.push(E.emissiveMapUv),S.push(E.metalnessMapUv),S.push(E.roughnessMapUv),S.push(E.anisotropyMapUv),S.push(E.clearcoatMapUv),S.push(E.clearcoatNormalMapUv),S.push(E.clearcoatRoughnessMapUv),S.push(E.iridescenceMapUv),S.push(E.iridescenceThicknessMapUv),S.push(E.sheenColorMapUv),S.push(E.sheenRoughnessMapUv),S.push(E.specularMapUv),S.push(E.specularColorMapUv),S.push(E.specularIntensityMapUv),S.push(E.transmissionMapUv),S.push(E.thicknessMapUv),S.push(E.combine),S.push(E.fogExp2),S.push(E.sizeAttenuation),S.push(E.morphTargetsCount),S.push(E.morphAttributeCount),S.push(E.numDirLights),S.push(E.numPointLights),S.push(E.numSpotLights),S.push(E.numSpotLightMaps),S.push(E.numHemiLights),S.push(E.numRectAreaLights),S.push(E.numDirLightShadows),S.push(E.numPointLightShadows),S.push(E.numSpotLightShadows),S.push(E.numSpotLightShadowsWithMaps),S.push(E.numLightProbes),S.push(E.shadowMapType),S.push(E.toneMapping),S.push(E.numClippingPlanes),S.push(E.numClipIntersection),S.push(E.depthPacking)}function y(S,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),E.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){let E=g[S.type],R;if(E){let C=ii[E];R=e0.clone(C.uniforms)}else R=S.uniforms;return R}function v(S,E){let R;for(let C=0,U=u.length;C<U;C++){let D=u[C];if(D.cacheKey===E){R=D,++R.usedTimes;break}}return R===void 0&&(R=new Tv(i,E,S,r),u.push(R)),R}function M(S){if(--S.usedTimes===0){let E=u.indexOf(S);u[E]=u[u.length-1],u.pop(),S.destroy()}}function w(S){l.remove(S)}function T(){l.dispose()}return{getParameters:p,getProgramCacheKey:h,getUniforms:_,acquireProgram:v,releaseProgram:M,releaseShaderCache:w,programs:u,dispose:T}}function Cv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Rv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function w0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function T0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,m,d,g,x,p){let h=i[t];return h===void 0?(h={id:f.id,object:f,geometry:m,material:d,groupOrder:g,renderOrder:f.renderOrder,z:x,group:p},i[t]=h):(h.id=f.id,h.object=f,h.geometry=m,h.material=d,h.groupOrder=g,h.renderOrder=f.renderOrder,h.z=x,h.group=p),t++,h}function a(f,m,d,g,x,p){let h=o(f,m,d,g,x,p);d.transmission>0?n.push(h):d.transparent===!0?s.push(h):e.push(h)}function l(f,m,d,g,x,p){let h=o(f,m,d,g,x,p);d.transmission>0?n.unshift(h):d.transparent===!0?s.unshift(h):e.unshift(h)}function c(f,m){e.length>1&&e.sort(f||Rv),n.length>1&&n.sort(m||w0),s.length>1&&s.sort(m||w0)}function u(){for(let f=t,m=i.length;f<m;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function Iv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new T0,i.set(n,[o])):s>=r.length?(o=new T0,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Pv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new Dt};break;case"SpotLight":e={position:new k,direction:new k,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":e={color:new Dt,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function Dv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Lv=0;function Uv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Nv(i){let t=new Pv,e=Dv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);let s=new k,r=new re,o=new re;function a(c){let u=0,f=0,m=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,g=0,x=0,p=0,h=0,b=0,y=0,_=0,v=0,M=0,w=0;c.sort(Uv);for(let S=0,E=c.length;S<E;S++){let R=c[S],C=R.color,U=R.intensity,D=R.distance,L=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=C.r*U,f+=C.g*U,m+=C.b*U;else if(R.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(R.sh.coefficients[N],U);w++}else if(R.isDirectionalLight){let N=t.get(R);if(N.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let G=R.shadow,F=e.get(R);F.shadowIntensity=G.intensity,F.shadowBias=G.bias,F.shadowNormalBias=G.normalBias,F.shadowRadius=G.radius,F.shadowMapSize=G.mapSize,n.directionalShadow[d]=F,n.directionalShadowMap[d]=L,n.directionalShadowMatrix[d]=R.shadow.matrix,b++}n.directional[d]=N,d++}else if(R.isSpotLight){let N=t.get(R);N.position.setFromMatrixPosition(R.matrixWorld),N.color.copy(C).multiplyScalar(U),N.distance=D,N.coneCos=Math.cos(R.angle),N.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),N.decay=R.decay,n.spot[x]=N;let G=R.shadow;if(R.map&&(n.spotLightMap[v]=R.map,v++,G.updateMatrices(R),R.castShadow&&M++),n.spotLightMatrix[x]=G.matrix,R.castShadow){let F=e.get(R);F.shadowIntensity=G.intensity,F.shadowBias=G.bias,F.shadowNormalBias=G.normalBias,F.shadowRadius=G.radius,F.shadowMapSize=G.mapSize,n.spotShadow[x]=F,n.spotShadowMap[x]=L,_++}x++}else if(R.isRectAreaLight){let N=t.get(R);N.color.copy(C).multiplyScalar(U),N.halfWidth.set(R.width*.5,0,0),N.halfHeight.set(0,R.height*.5,0),n.rectArea[p]=N,p++}else if(R.isPointLight){let N=t.get(R);if(N.color.copy(R.color).multiplyScalar(R.intensity),N.distance=R.distance,N.decay=R.decay,R.castShadow){let G=R.shadow,F=e.get(R);F.shadowIntensity=G.intensity,F.shadowBias=G.bias,F.shadowNormalBias=G.normalBias,F.shadowRadius=G.radius,F.shadowMapSize=G.mapSize,F.shadowCameraNear=G.camera.near,F.shadowCameraFar=G.camera.far,n.pointShadow[g]=F,n.pointShadowMap[g]=L,n.pointShadowMatrix[g]=R.shadow.matrix,y++}n.point[g]=N,g++}else if(R.isHemisphereLight){let N=t.get(R);N.skyColor.copy(R.color).multiplyScalar(U),N.groundColor.copy(R.groundColor).multiplyScalar(U),n.hemi[h]=N,h++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=m;let T=n.hash;(T.directionalLength!==d||T.pointLength!==g||T.spotLength!==x||T.rectAreaLength!==p||T.hemiLength!==h||T.numDirectionalShadows!==b||T.numPointShadows!==y||T.numSpotShadows!==_||T.numSpotMaps!==v||T.numLightProbes!==w)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=p,n.point.length=g,n.hemi.length=h,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+v-M,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=w,T.directionalLength=d,T.pointLength=g,T.spotLength=x,T.rectAreaLength=p,T.hemiLength=h,T.numDirectionalShadows=b,T.numPointShadows=y,T.numSpotShadows=_,T.numSpotMaps=v,T.numLightProbes=w,n.version=Lv++)}function l(c,u){let f=0,m=0,d=0,g=0,x=0,p=u.matrixWorldInverse;for(let h=0,b=c.length;h<b;h++){let y=c[h];if(y.isDirectionalLight){let _=n.directional[f];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),f++}else if(y.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),d++}else if(y.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(p),o.identity(),r.copy(y.matrixWorld),r.premultiply(p),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let _=n.point[m];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(p),m++}else if(y.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(p),x++}}}return{setup:a,setupView:l,state:n}}function E0(i){let t=new Nv(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Fv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new E0(i),t.set(s,[a])):r>=o.length?(a=new E0(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Bv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ov=`uniform sampler2D shadow_pass;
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
}`;function kv(i,t,e){let n=new er,s=new It,r=new It,o=new Me,a=new La({depthPacking:Hf}),l=new Ua,c={},u=e.maxTextureSize,f={[yi]:sn,[sn]:yi,[oe]:oe},m=new $e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new It},radius:{value:4}},vertexShader:Bv,fragmentShader:Ov}),d=m.clone();d.defines.HORIZONTAL_PASS=1;let g=new le;g.setAttribute("position",new He(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Oe(g,m),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=go;let h=this.type;this.render=function(M,w,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;let S=i.getRenderTarget(),E=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),C=i.state;C.setBlending(Ti),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let U=h!==ei&&this.type===ei,D=h===ei&&this.type!==ei;for(let L=0,N=M.length;L<N;L++){let G=M[L],F=G.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let q=F.getFrameExtents();if(s.multiply(q),r.copy(F.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/q.x),s.x=r.x*q.x,F.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/q.y),s.y=r.y*q.y,F.mapSize.y=r.y)),F.map===null||U===!0||D===!0){let ut=this.type!==ei?{minFilter:cn,magFilter:cn}:{};F.map!==null&&F.map.dispose(),F.map=new xn(s.x,s.y,ut),F.map.texture.name=G.name+".shadowMap",F.camera.updateProjectionMatrix()}i.setRenderTarget(F.map),i.clear();let et=F.getViewportCount();for(let ut=0;ut<et;ut++){let gt=F.getViewport(ut);o.set(r.x*gt.x,r.y*gt.y,r.x*gt.z,r.y*gt.w),C.viewport(o),F.updateMatrices(G,ut),n=F.getFrustum(),_(w,T,F.camera,G,this.type)}F.isPointLightShadow!==!0&&this.type===ei&&b(F,T),F.needsUpdate=!1}h=this.type,p.needsUpdate=!1,i.setRenderTarget(S,E,R)};function b(M,w){let T=t.update(x);m.defines.VSM_SAMPLES!==M.blurSamples&&(m.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,m.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new xn(s.x,s.y)),m.uniforms.shadow_pass.value=M.map.texture,m.uniforms.resolution.value=M.mapSize,m.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(w,null,T,m,x,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(w,null,T,d,x,null)}function y(M,w,T,S){let E=null,R=T.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(R!==void 0)E=R;else if(E=T.isPointLight===!0?l:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let C=E.uuid,U=w.uuid,D=c[C];D===void 0&&(D={},c[C]=D);let L=D[U];L===void 0&&(L=E.clone(),D[U]=L,w.addEventListener("dispose",v)),E=L}if(E.visible=w.visible,E.wireframe=w.wireframe,S===ei?E.side=w.shadowSide!==null?w.shadowSide:w.side:E.side=w.shadowSide!==null?w.shadowSide:f[w.side],E.alphaMap=w.alphaMap,E.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,E.map=w.map,E.clipShadows=w.clipShadows,E.clippingPlanes=w.clippingPlanes,E.clipIntersection=w.clipIntersection,E.displacementMap=w.displacementMap,E.displacementScale=w.displacementScale,E.displacementBias=w.displacementBias,E.wireframeLinewidth=w.wireframeLinewidth,E.linewidth=w.linewidth,T.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let C=i.properties.get(E);C.light=T}return E}function _(M,w,T,S,E){if(M.visible===!1)return;if(M.layers.test(w.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&E===ei)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,M.matrixWorld);let U=t.update(M),D=M.material;if(Array.isArray(D)){let L=U.groups;for(let N=0,G=L.length;N<G;N++){let F=L[N],q=D[F.materialIndex];if(q&&q.visible){let et=y(M,q,S,E);M.onBeforeShadow(i,M,w,T,U,et,F),i.renderBufferDirect(T,null,U,et,M,F),M.onAfterShadow(i,M,w,T,U,et,F)}}}else if(D.visible){let L=y(M,D,S,E);M.onBeforeShadow(i,M,w,T,U,L,null),i.renderBufferDirect(T,null,U,L,M,null),M.onAfterShadow(i,M,w,T,U,L,null)}}let C=M.children;for(let U=0,D=C.length;U<D;U++)_(C[U],w,T,S,E)}function v(M){M.target.removeEventListener("dispose",v);for(let T in c){let S=c[T],E=M.target.uuid;E in S&&(S[E].dispose(),delete S[E])}}}var zv={[Xa]:qa,[Ya]:Ja,[Za]:Ka,[os]:$a,[qa]:Xa,[Ja]:Ya,[Ka]:Za,[$a]:os};function Vv(i,t){function e(){let V=!1,_t=new Me,wt=null,Lt=new Me(0,0,0,0);return{setMask:function(pt){wt!==pt&&!V&&(i.colorMask(pt,pt,pt,pt),wt=pt)},setLocked:function(pt){V=pt},setClear:function(pt,lt,Ft,ee,Ee){Ee===!0&&(pt*=ee,lt*=ee,Ft*=ee),_t.set(pt,lt,Ft,ee),Lt.equals(_t)===!1&&(i.clearColor(pt,lt,Ft,ee),Lt.copy(_t))},reset:function(){V=!1,wt=null,Lt.set(-1,0,0,0)}}}function n(){let V=!1,_t=!1,wt=null,Lt=null,pt=null;return{setReversed:function(lt){if(_t!==lt){let Ft=t.get("EXT_clip_control");lt?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT),_t=lt;let ee=pt;pt=null,this.setClear(ee)}},getReversed:function(){return _t},setTest:function(lt){lt?ht(i.DEPTH_TEST):at(i.DEPTH_TEST)},setMask:function(lt){wt!==lt&&!V&&(i.depthMask(lt),wt=lt)},setFunc:function(lt){if(_t&&(lt=zv[lt]),Lt!==lt){switch(lt){case Xa:i.depthFunc(i.NEVER);break;case qa:i.depthFunc(i.ALWAYS);break;case Ya:i.depthFunc(i.LESS);break;case os:i.depthFunc(i.LEQUAL);break;case Za:i.depthFunc(i.EQUAL);break;case $a:i.depthFunc(i.GEQUAL);break;case Ja:i.depthFunc(i.GREATER);break;case Ka:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Lt=lt}},setLocked:function(lt){V=lt},setClear:function(lt){pt!==lt&&(_t&&(lt=1-lt),i.clearDepth(lt),pt=lt)},reset:function(){V=!1,wt=null,Lt=null,pt=null,_t=!1}}}function s(){let V=!1,_t=null,wt=null,Lt=null,pt=null,lt=null,Ft=null,ee=null,Ee=null;return{setTest:function(pe){V||(pe?ht(i.STENCIL_TEST):at(i.STENCIL_TEST))},setMask:function(pe){_t!==pe&&!V&&(i.stencilMask(pe),_t=pe)},setFunc:function(pe,ui,Jn){(wt!==pe||Lt!==ui||pt!==Jn)&&(i.stencilFunc(pe,ui,Jn),wt=pe,Lt=ui,pt=Jn)},setOp:function(pe,ui,Jn){(lt!==pe||Ft!==ui||ee!==Jn)&&(i.stencilOp(pe,ui,Jn),lt=pe,Ft=ui,ee=Jn)},setLocked:function(pe){V=pe},setClear:function(pe){Ee!==pe&&(i.clearStencil(pe),Ee=pe)},reset:function(){V=!1,_t=null,wt=null,Lt=null,pt=null,lt=null,Ft=null,ee=null,Ee=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,u={},f={},m=new WeakMap,d=[],g=null,x=!1,p=null,h=null,b=null,y=null,_=null,v=null,M=null,w=new Dt(0,0,0),T=0,S=!1,E=null,R=null,C=null,U=null,D=null,L=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,G=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(F)[1]),N=G>=1):F.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),N=G>=2);let q=null,et={},ut=i.getParameter(i.SCISSOR_BOX),gt=i.getParameter(i.VIEWPORT),Bt=new Me().fromArray(ut),Ot=new Me().fromArray(gt);function Ht(V,_t,wt,Lt){let pt=new Uint8Array(4),lt=i.createTexture();i.bindTexture(V,lt),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ft=0;Ft<wt;Ft++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(_t,0,i.RGBA,1,1,Lt,0,i.RGBA,i.UNSIGNED_BYTE,pt):i.texImage2D(_t+Ft,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pt);return lt}let W={};W[i.TEXTURE_2D]=Ht(i.TEXTURE_2D,i.TEXTURE_2D,1),W[i.TEXTURE_CUBE_MAP]=Ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[i.TEXTURE_2D_ARRAY]=Ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),W[i.TEXTURE_3D]=Ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ht(i.DEPTH_TEST),o.setFunc(os),it(!1),st(th),ht(i.CULL_FACE),O(Ti);function ht(V){u[V]!==!0&&(i.enable(V),u[V]=!0)}function at(V){u[V]!==!1&&(i.disable(V),u[V]=!1)}function Tt(V,_t){return f[V]!==_t?(i.bindFramebuffer(V,_t),f[V]=_t,V===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=_t),V===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=_t),!0):!1}function Mt(V,_t){let wt=d,Lt=!1;if(V){wt=m.get(_t),wt===void 0&&(wt=[],m.set(_t,wt));let pt=V.textures;if(wt.length!==pt.length||wt[0]!==i.COLOR_ATTACHMENT0){for(let lt=0,Ft=pt.length;lt<Ft;lt++)wt[lt]=i.COLOR_ATTACHMENT0+lt;wt.length=pt.length,Lt=!0}}else wt[0]!==i.BACK&&(wt[0]=i.BACK,Lt=!0);Lt&&i.drawBuffers(wt)}function $t(V){return g!==V?(i.useProgram(V),g=V,!0):!1}let fe={[Vi]:i.FUNC_ADD,[mf]:i.FUNC_SUBTRACT,[gf]:i.FUNC_REVERSE_SUBTRACT};fe[xf]=i.MIN,fe[vf]=i.MAX;let B={[_f]:i.ZERO,[yf]:i.ONE,[Mf]:i.SRC_COLOR,[da]:i.SRC_ALPHA,[Af]:i.SRC_ALPHA_SATURATE,[Tf]:i.DST_COLOR,[Sf]:i.DST_ALPHA,[bf]:i.ONE_MINUS_SRC_COLOR,[pa]:i.ONE_MINUS_SRC_ALPHA,[Ef]:i.ONE_MINUS_DST_COLOR,[wf]:i.ONE_MINUS_DST_ALPHA,[Cf]:i.CONSTANT_COLOR,[Rf]:i.ONE_MINUS_CONSTANT_COLOR,[If]:i.CONSTANT_ALPHA,[Pf]:i.ONE_MINUS_CONSTANT_ALPHA};function O(V,_t,wt,Lt,pt,lt,Ft,ee,Ee,pe){if(V===Ti){x===!0&&(at(i.BLEND),x=!1);return}if(x===!1&&(ht(i.BLEND),x=!0),V!==pf){if(V!==p||pe!==S){if((h!==Vi||_!==Vi)&&(i.blendEquation(i.FUNC_ADD),h=Vi,_=Vi),pe)switch(V){case rs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ei:i.blendFunc(i.ONE,i.ONE);break;case eh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ei:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case eh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}b=null,y=null,v=null,M=null,w.set(0,0,0),T=0,p=V,S=pe}return}pt=pt||_t,lt=lt||wt,Ft=Ft||Lt,(_t!==h||pt!==_)&&(i.blendEquationSeparate(fe[_t],fe[pt]),h=_t,_=pt),(wt!==b||Lt!==y||lt!==v||Ft!==M)&&(i.blendFuncSeparate(B[wt],B[Lt],B[lt],B[Ft]),b=wt,y=Lt,v=lt,M=Ft),(ee.equals(w)===!1||Ee!==T)&&(i.blendColor(ee.r,ee.g,ee.b,Ee),w.copy(ee),T=Ee),p=V,S=!1}function rt(V,_t){V.side===oe?at(i.CULL_FACE):ht(i.CULL_FACE);let wt=V.side===sn;_t&&(wt=!wt),it(wt),V.blending===rs&&V.transparent===!1?O(Ti):O(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let Lt=V.stencilWrite;a.setTest(Lt),Lt&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Q(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?ht(i.SAMPLE_ALPHA_TO_COVERAGE):at(i.SAMPLE_ALPHA_TO_COVERAGE)}function it(V){E!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),E=V)}function st(V){V!==uf?(ht(i.CULL_FACE),V!==R&&(V===th?i.cullFace(i.BACK):V===ff?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):at(i.CULL_FACE),R=V}function xt(V){V!==C&&(N&&i.lineWidth(V),C=V)}function Q(V,_t,wt){V?(ht(i.POLYGON_OFFSET_FILL),(U!==_t||D!==wt)&&(i.polygonOffset(_t,wt),U=_t,D=wt)):at(i.POLYGON_OFFSET_FILL)}function nt(V){V?ht(i.SCISSOR_TEST):at(i.SCISSOR_TEST)}function yt(V){V===void 0&&(V=i.TEXTURE0+L-1),q!==V&&(i.activeTexture(V),q=V)}function dt(V,_t,wt){wt===void 0&&(q===null?wt=i.TEXTURE0+L-1:wt=q);let Lt=et[wt];Lt===void 0&&(Lt={type:void 0,texture:void 0},et[wt]=Lt),(Lt.type!==V||Lt.texture!==_t)&&(q!==wt&&(i.activeTexture(wt),q=wt),i.bindTexture(V,_t||W[V]),Lt.type=V,Lt.texture=_t)}function I(){let V=et[q];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function A(){try{i.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function z(){try{i.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Z(){try{i.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function J(){try{i.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ct(){try{i.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ct(){try{i.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ft(){try{i.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function vt(){try{i.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ot(){try{i.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function bt(V){Bt.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),Bt.copy(V))}function Wt(V){Ot.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),Ot.copy(V))}function Nt(V,_t){let wt=c.get(_t);wt===void 0&&(wt=new WeakMap,c.set(_t,wt));let Lt=wt.get(V);Lt===void 0&&(Lt=i.getUniformBlockIndex(_t,V.name),wt.set(V,Lt))}function Et(V,_t){let Lt=c.get(_t).get(V);l.get(_t)!==Lt&&(i.uniformBlockBinding(_t,Lt,V.__bindingPointIndex),l.set(_t,Lt))}function te(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},q=null,et={},f={},m=new WeakMap,d=[],g=null,x=!1,p=null,h=null,b=null,y=null,_=null,v=null,M=null,w=new Dt(0,0,0),T=0,S=!1,E=null,R=null,C=null,U=null,D=null,Bt.set(0,0,i.canvas.width,i.canvas.height),Ot.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ht,disable:at,bindFramebuffer:Tt,drawBuffers:Mt,useProgram:$t,setBlending:O,setMaterial:rt,setFlipSided:it,setCullFace:st,setLineWidth:xt,setPolygonOffset:Q,setScissorTest:nt,activeTexture:yt,bindTexture:dt,unbindTexture:I,compressedTexImage2D:A,compressedTexImage3D:z,texImage2D:vt,texImage3D:ot,updateUBOMapping:Nt,uniformBlockBinding:Et,texStorage2D:ct,texStorage3D:ft,texSubImage2D:Z,texSubImage3D:J,compressedTexSubImage2D:Y,compressedTexSubImage3D:Ct,scissor:bt,viewport:Wt,reset:te}}function Gv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new It,u=new WeakMap,f,m=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,A){return d?new OffscreenCanvas(I,A):$s("canvas")}function x(I,A,z){let Z=1,J=dt(I);if((J.width>z||J.height>z)&&(Z=z/Math.max(J.width,J.height)),Z<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Y=Math.floor(Z*J.width),Ct=Math.floor(Z*J.height);f===void 0&&(f=g(Y,Ct));let ct=A?g(Y,Ct):f;return ct.width=Y,ct.height=Ct,ct.getContext("2d").drawImage(I,0,0,Y,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+Y+"x"+Ct+")."),ct}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),I;return I}function p(I){return I.generateMipmaps}function h(I){i.generateMipmap(I)}function b(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(I,A,z,Z,J=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Y=A;if(A===i.RED&&(z===i.FLOAT&&(Y=i.R32F),z===i.HALF_FLOAT&&(Y=i.R16F),z===i.UNSIGNED_BYTE&&(Y=i.R8)),A===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.R8UI),z===i.UNSIGNED_SHORT&&(Y=i.R16UI),z===i.UNSIGNED_INT&&(Y=i.R32UI),z===i.BYTE&&(Y=i.R8I),z===i.SHORT&&(Y=i.R16I),z===i.INT&&(Y=i.R32I)),A===i.RG&&(z===i.FLOAT&&(Y=i.RG32F),z===i.HALF_FLOAT&&(Y=i.RG16F),z===i.UNSIGNED_BYTE&&(Y=i.RG8)),A===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.RG8UI),z===i.UNSIGNED_SHORT&&(Y=i.RG16UI),z===i.UNSIGNED_INT&&(Y=i.RG32UI),z===i.BYTE&&(Y=i.RG8I),z===i.SHORT&&(Y=i.RG16I),z===i.INT&&(Y=i.RG32I)),A===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),z===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),z===i.UNSIGNED_INT&&(Y=i.RGB32UI),z===i.BYTE&&(Y=i.RGB8I),z===i.SHORT&&(Y=i.RGB16I),z===i.INT&&(Y=i.RGB32I)),A===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),z===i.UNSIGNED_INT&&(Y=i.RGBA32UI),z===i.BYTE&&(Y=i.RGBA8I),z===i.SHORT&&(Y=i.RGBA16I),z===i.INT&&(Y=i.RGBA32I)),A===i.RGB&&(z===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),A===i.RGBA){let Ct=J?Vr:he.getTransfer(Z);z===i.FLOAT&&(Y=i.RGBA32F),z===i.HALF_FLOAT&&(Y=i.RGBA16F),z===i.UNSIGNED_BYTE&&(Y=Ct===ge?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function _(I,A){let z;return I?A===null||A===Zi||A===ar?z=i.DEPTH24_STENCIL8:A===Yn?z=i.DEPTH32F_STENCIL8:A===rr&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Zi||A===ar?z=i.DEPTH_COMPONENT24:A===Yn?z=i.DEPTH_COMPONENT32F:A===rr&&(z=i.DEPTH_COMPONENT16),z}function v(I,A){return p(I)===!0||I.isFramebufferTexture&&I.minFilter!==cn&&I.minFilter!==dn?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function M(I){let A=I.target;A.removeEventListener("dispose",M),T(A),A.isVideoTexture&&u.delete(A)}function w(I){let A=I.target;A.removeEventListener("dispose",w),E(A)}function T(I){let A=n.get(I);if(A.__webglInit===void 0)return;let z=I.source,Z=m.get(z);if(Z){let J=Z[A.__cacheKey];J.usedTimes--,J.usedTimes===0&&S(I),Object.keys(Z).length===0&&m.delete(z)}n.remove(I)}function S(I){let A=n.get(I);i.deleteTexture(A.__webglTexture);let z=I.source,Z=m.get(z);delete Z[A.__cacheKey],o.memory.textures--}function E(I){let A=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(A.__webglFramebuffer[Z]))for(let J=0;J<A.__webglFramebuffer[Z].length;J++)i.deleteFramebuffer(A.__webglFramebuffer[Z][J]);else i.deleteFramebuffer(A.__webglFramebuffer[Z]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[Z])}else{if(Array.isArray(A.__webglFramebuffer))for(let Z=0;Z<A.__webglFramebuffer.length;Z++)i.deleteFramebuffer(A.__webglFramebuffer[Z]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let Z=0;Z<A.__webglColorRenderbuffer.length;Z++)A.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[Z]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let z=I.textures;for(let Z=0,J=z.length;Z<J;Z++){let Y=n.get(z[Z]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),o.memory.textures--),n.remove(z[Z])}n.remove(I)}let R=0;function C(){R=0}function U(){let I=R;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),R+=1,I}function D(I){let A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function L(I,A){let z=n.get(I);if(I.isVideoTexture&&nt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&z.__version!==I.version){let Z=I.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(z,I,A);return}}else I.isExternalTexture&&(z.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+A)}function N(I,A){let z=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&z.__version!==I.version){W(z,I,A);return}e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+A)}function G(I,A){let z=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&z.__version!==I.version){W(z,I,A);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+A)}function F(I,A){let z=n.get(I);if(I.version>0&&z.__version!==I.version){ht(z,I,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+A)}let q={[Gi]:i.REPEAT,[zi]:i.CLAMP_TO_EDGE,[qs]:i.MIRRORED_REPEAT},et={[cn]:i.NEAREST,[Vf]:i.NEAREST_MIPMAP_NEAREST,[vo]:i.NEAREST_MIPMAP_LINEAR,[dn]:i.LINEAR,[tc]:i.LINEAR_MIPMAP_NEAREST,[Yi]:i.LINEAR_MIPMAP_LINEAR},ut={[Xf]:i.NEVER,[Kf]:i.ALWAYS,[qf]:i.LESS,[uh]:i.LEQUAL,[Yf]:i.EQUAL,[Jf]:i.GEQUAL,[Zf]:i.GREATER,[$f]:i.NOTEQUAL};function gt(I,A){if(A.type===Yn&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===dn||A.magFilter===tc||A.magFilter===vo||A.magFilter===Yi||A.minFilter===dn||A.minFilter===tc||A.minFilter===vo||A.minFilter===Yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,q[A.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,q[A.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,q[A.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,et[A.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,et[A.minFilter]),A.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,ut[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===cn||A.minFilter!==vo&&A.minFilter!==Yi||A.type===Yn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Bt(I,A){let z=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",M));let Z=A.source,J=m.get(Z);J===void 0&&(J={},m.set(Z,J));let Y=D(A);if(Y!==I.__cacheKey){J[Y]===void 0&&(J[Y]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),J[Y].usedTimes++;let Ct=J[I.__cacheKey];Ct!==void 0&&(J[I.__cacheKey].usedTimes--,Ct.usedTimes===0&&S(A)),I.__cacheKey=Y,I.__webglTexture=J[Y].texture}return z}function Ot(I,A,z){return Math.floor(Math.floor(I/z)/A)}function Ht(I,A,z,Z){let Y=I.updateRanges;if(Y.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,z,Z,A.data);else{Y.sort((ot,bt)=>ot.start-bt.start);let Ct=0;for(let ot=1;ot<Y.length;ot++){let bt=Y[Ct],Wt=Y[ot],Nt=bt.start+bt.count,Et=Ot(Wt.start,A.width,4),te=Ot(bt.start,A.width,4);Wt.start<=Nt+1&&Et===te&&Ot(Wt.start+Wt.count-1,A.width,4)===Et?bt.count=Math.max(bt.count,Wt.start+Wt.count-bt.start):(++Ct,Y[Ct]=Wt)}Y.length=Ct+1;let ct=i.getParameter(i.UNPACK_ROW_LENGTH),ft=i.getParameter(i.UNPACK_SKIP_PIXELS),vt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let ot=0,bt=Y.length;ot<bt;ot++){let Wt=Y[ot],Nt=Math.floor(Wt.start/4),Et=Math.ceil(Wt.count/4),te=Nt%A.width,V=Math.floor(Nt/A.width),_t=Et,wt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,te),i.pixelStorei(i.UNPACK_SKIP_ROWS,V),e.texSubImage2D(i.TEXTURE_2D,0,te,V,_t,wt,z,Z,A.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ct),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ft),i.pixelStorei(i.UNPACK_SKIP_ROWS,vt)}}function W(I,A,z){let Z=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Z=i.TEXTURE_3D);let J=Bt(I,A),Y=A.source;e.bindTexture(Z,I.__webglTexture,i.TEXTURE0+z);let Ct=n.get(Y);if(Y.version!==Ct.__version||J===!0){e.activeTexture(i.TEXTURE0+z);let ct=he.getPrimaries(he.workingColorSpace),ft=A.colorSpace===Ci?null:he.getPrimaries(A.colorSpace),vt=A.colorSpace===Ci||ct===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);let ot=x(A.image,!1,s.maxTextureSize);ot=yt(A,ot);let bt=r.convert(A.format,A.colorSpace),Wt=r.convert(A.type),Nt=y(A.internalFormat,bt,Wt,A.colorSpace,A.isVideoTexture);gt(Z,A);let Et,te=A.mipmaps,V=A.isVideoTexture!==!0,_t=Ct.__version===void 0||J===!0,wt=Y.dataReady,Lt=v(A,ot);if(A.isDepthTexture)Nt=_(A.format===cr,A.type),_t&&(V?e.texStorage2D(i.TEXTURE_2D,1,Nt,ot.width,ot.height):e.texImage2D(i.TEXTURE_2D,0,Nt,ot.width,ot.height,0,bt,Wt,null));else if(A.isDataTexture)if(te.length>0){V&&_t&&e.texStorage2D(i.TEXTURE_2D,Lt,Nt,te[0].width,te[0].height);for(let pt=0,lt=te.length;pt<lt;pt++)Et=te[pt],V?wt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,Et.width,Et.height,bt,Wt,Et.data):e.texImage2D(i.TEXTURE_2D,pt,Nt,Et.width,Et.height,0,bt,Wt,Et.data);A.generateMipmaps=!1}else V?(_t&&e.texStorage2D(i.TEXTURE_2D,Lt,Nt,ot.width,ot.height),wt&&Ht(A,ot,bt,Wt)):e.texImage2D(i.TEXTURE_2D,0,Nt,ot.width,ot.height,0,bt,Wt,ot.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){V&&_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,Nt,te[0].width,te[0].height,ot.depth);for(let pt=0,lt=te.length;pt<lt;pt++)if(Et=te[pt],A.format!==Un)if(bt!==null)if(V){if(wt)if(A.layerUpdates.size>0){let Ft=_h(Et.width,Et.height,A.format,A.type);for(let ee of A.layerUpdates){let Ee=Et.data.subarray(ee*Ft/Et.data.BYTES_PER_ELEMENT,(ee+1)*Ft/Et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,ee,Et.width,Et.height,1,bt,Ee)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,Et.width,Et.height,ot.depth,bt,Et.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pt,Nt,Et.width,Et.height,ot.depth,0,Et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?wt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,Et.width,Et.height,ot.depth,bt,Wt,Et.data):e.texImage3D(i.TEXTURE_2D_ARRAY,pt,Nt,Et.width,Et.height,ot.depth,0,bt,Wt,Et.data)}else{V&&_t&&e.texStorage2D(i.TEXTURE_2D,Lt,Nt,te[0].width,te[0].height);for(let pt=0,lt=te.length;pt<lt;pt++)Et=te[pt],A.format!==Un?bt!==null?V?wt&&e.compressedTexSubImage2D(i.TEXTURE_2D,pt,0,0,Et.width,Et.height,bt,Et.data):e.compressedTexImage2D(i.TEXTURE_2D,pt,Nt,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?wt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,Et.width,Et.height,bt,Wt,Et.data):e.texImage2D(i.TEXTURE_2D,pt,Nt,Et.width,Et.height,0,bt,Wt,Et.data)}else if(A.isDataArrayTexture)if(V){if(_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,Nt,ot.width,ot.height,ot.depth),wt)if(A.layerUpdates.size>0){let pt=_h(ot.width,ot.height,A.format,A.type);for(let lt of A.layerUpdates){let Ft=ot.data.subarray(lt*pt/ot.data.BYTES_PER_ELEMENT,(lt+1)*pt/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,lt,ot.width,ot.height,1,bt,Wt,Ft)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,bt,Wt,ot.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Nt,ot.width,ot.height,ot.depth,0,bt,Wt,ot.data);else if(A.isData3DTexture)V?(_t&&e.texStorage3D(i.TEXTURE_3D,Lt,Nt,ot.width,ot.height,ot.depth),wt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,bt,Wt,ot.data)):e.texImage3D(i.TEXTURE_3D,0,Nt,ot.width,ot.height,ot.depth,0,bt,Wt,ot.data);else if(A.isFramebufferTexture){if(_t)if(V)e.texStorage2D(i.TEXTURE_2D,Lt,Nt,ot.width,ot.height);else{let pt=ot.width,lt=ot.height;for(let Ft=0;Ft<Lt;Ft++)e.texImage2D(i.TEXTURE_2D,Ft,Nt,pt,lt,0,bt,Wt,null),pt>>=1,lt>>=1}}else if(te.length>0){if(V&&_t){let pt=dt(te[0]);e.texStorage2D(i.TEXTURE_2D,Lt,Nt,pt.width,pt.height)}for(let pt=0,lt=te.length;pt<lt;pt++)Et=te[pt],V?wt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,bt,Wt,Et):e.texImage2D(i.TEXTURE_2D,pt,Nt,bt,Wt,Et);A.generateMipmaps=!1}else if(V){if(_t){let pt=dt(ot);e.texStorage2D(i.TEXTURE_2D,Lt,Nt,pt.width,pt.height)}wt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,bt,Wt,ot)}else e.texImage2D(i.TEXTURE_2D,0,Nt,bt,Wt,ot);p(A)&&h(Z),Ct.__version=Y.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function ht(I,A,z){if(A.image.length!==6)return;let Z=Bt(I,A),J=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+z);let Y=n.get(J);if(J.version!==Y.__version||Z===!0){e.activeTexture(i.TEXTURE0+z);let Ct=he.getPrimaries(he.workingColorSpace),ct=A.colorSpace===Ci?null:he.getPrimaries(A.colorSpace),ft=A.colorSpace===Ci||Ct===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let vt=A.isCompressedTexture||A.image[0].isCompressedTexture,ot=A.image[0]&&A.image[0].isDataTexture,bt=[];for(let lt=0;lt<6;lt++)!vt&&!ot?bt[lt]=x(A.image[lt],!0,s.maxCubemapSize):bt[lt]=ot?A.image[lt].image:A.image[lt],bt[lt]=yt(A,bt[lt]);let Wt=bt[0],Nt=r.convert(A.format,A.colorSpace),Et=r.convert(A.type),te=y(A.internalFormat,Nt,Et,A.colorSpace),V=A.isVideoTexture!==!0,_t=Y.__version===void 0||Z===!0,wt=J.dataReady,Lt=v(A,Wt);gt(i.TEXTURE_CUBE_MAP,A);let pt;if(vt){V&&_t&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,te,Wt.width,Wt.height);for(let lt=0;lt<6;lt++){pt=bt[lt].mipmaps;for(let Ft=0;Ft<pt.length;Ft++){let ee=pt[Ft];A.format!==Un?Nt!==null?V?wt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ft,0,0,ee.width,ee.height,Nt,ee.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ft,te,ee.width,ee.height,0,ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ft,0,0,ee.width,ee.height,Nt,Et,ee.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ft,te,ee.width,ee.height,0,Nt,Et,ee.data)}}}else{if(pt=A.mipmaps,V&&_t){pt.length>0&&Lt++;let lt=dt(bt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,te,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(ot){V?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,bt[lt].width,bt[lt].height,Nt,Et,bt[lt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,te,bt[lt].width,bt[lt].height,0,Nt,Et,bt[lt].data);for(let Ft=0;Ft<pt.length;Ft++){let Ee=pt[Ft].image[lt].image;V?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ft+1,0,0,Ee.width,Ee.height,Nt,Et,Ee.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ft+1,te,Ee.width,Ee.height,0,Nt,Et,Ee.data)}}else{V?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Nt,Et,bt[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,te,Nt,Et,bt[lt]);for(let Ft=0;Ft<pt.length;Ft++){let ee=pt[Ft];V?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ft+1,0,0,Nt,Et,ee.image[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ft+1,te,Nt,Et,ee.image[lt])}}}p(A)&&h(i.TEXTURE_CUBE_MAP),Y.__version=J.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function at(I,A,z,Z,J,Y){let Ct=r.convert(z.format,z.colorSpace),ct=r.convert(z.type),ft=y(z.internalFormat,Ct,ct,z.colorSpace),vt=n.get(A),ot=n.get(z);if(ot.__renderTarget=A,!vt.__hasExternalTextures){let bt=Math.max(1,A.width>>Y),Wt=Math.max(1,A.height>>Y);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?e.texImage3D(J,Y,ft,bt,Wt,A.depth,0,Ct,ct,null):e.texImage2D(J,Y,ft,bt,Wt,0,Ct,ct,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),Q(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,J,ot.__webglTexture,0,xt(A)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,J,ot.__webglTexture,Y),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Tt(I,A,z){if(i.bindRenderbuffer(i.RENDERBUFFER,I),A.depthBuffer){let Z=A.depthTexture,J=Z&&Z.isDepthTexture?Z.type:null,Y=_(A.stencilBuffer,J),Ct=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=xt(A);Q(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct,Y,A.width,A.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,Y,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Y,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ct,i.RENDERBUFFER,I)}else{let Z=A.textures;for(let J=0;J<Z.length;J++){let Y=Z[J],Ct=r.convert(Y.format,Y.colorSpace),ct=r.convert(Y.type),ft=y(Y.internalFormat,Ct,ct,Y.colorSpace),vt=xt(A);z&&Q(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt,ft,A.width,A.height):Q(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt,ft,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ft,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Mt(I,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(A.depthTexture);Z.__renderTarget=A,(!Z.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),L(A.depthTexture,0);let J=Z.__webglTexture,Y=xt(A);if(A.depthTexture.format===Ys)Q(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0);else if(A.depthTexture.format===cr)Q(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function $t(I){let A=n.get(I),z=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){let Z=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Z){let J=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Z.removeEventListener("dispose",J)};Z.addEventListener("dispose",J),A.__depthDisposeCallback=J}A.__boundDepthTexture=Z}if(I.depthTexture&&!A.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");let Z=I.texture.mipmaps;Z&&Z.length>0?Mt(A.__webglFramebuffer[0],I):Mt(A.__webglFramebuffer,I)}else if(z){A.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[Z]),A.__webglDepthbuffer[Z]===void 0)A.__webglDepthbuffer[Z]=i.createRenderbuffer(),Tt(A.__webglDepthbuffer[Z],I,!1);else{let J=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=A.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,Y)}}else{let Z=I.texture.mipmaps;if(Z&&Z.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),Tt(A.__webglDepthbuffer,I,!1);else{let J=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,Y)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(I,A,z){let Z=n.get(I);A!==void 0&&at(Z.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&$t(I)}function B(I){let A=I.texture,z=n.get(I),Z=n.get(A);I.addEventListener("dispose",w);let J=I.textures,Y=I.isWebGLCubeRenderTarget===!0,Ct=J.length>1;if(Ct||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=A.version,o.memory.textures++),Y){z.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(A.mipmaps&&A.mipmaps.length>0){z.__webglFramebuffer[ct]=[];for(let ft=0;ft<A.mipmaps.length;ft++)z.__webglFramebuffer[ct][ft]=i.createFramebuffer()}else z.__webglFramebuffer[ct]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){z.__webglFramebuffer=[];for(let ct=0;ct<A.mipmaps.length;ct++)z.__webglFramebuffer[ct]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(Ct)for(let ct=0,ft=J.length;ct<ft;ct++){let vt=n.get(J[ct]);vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&Q(I)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ct=0;ct<J.length;ct++){let ft=J[ct];z.__webglColorRenderbuffer[ct]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[ct]);let vt=r.convert(ft.format,ft.colorSpace),ot=r.convert(ft.type),bt=y(ft.internalFormat,vt,ot,ft.colorSpace,I.isXRRenderTarget===!0),Wt=xt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Wt,bt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,z.__webglColorRenderbuffer[ct])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Tt(z.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),gt(i.TEXTURE_CUBE_MAP,A);for(let ct=0;ct<6;ct++)if(A.mipmaps&&A.mipmaps.length>0)for(let ft=0;ft<A.mipmaps.length;ft++)at(z.__webglFramebuffer[ct][ft],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,ft);else at(z.__webglFramebuffer[ct],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);p(A)&&h(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ct){for(let ct=0,ft=J.length;ct<ft;ct++){let vt=J[ct],ot=n.get(vt),bt=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(bt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(bt,ot.__webglTexture),gt(bt,vt),at(z.__webglFramebuffer,I,vt,i.COLOR_ATTACHMENT0+ct,bt,0),p(vt)&&h(bt)}e.unbindTexture()}else{let ct=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ct=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ct,Z.__webglTexture),gt(ct,A),A.mipmaps&&A.mipmaps.length>0)for(let ft=0;ft<A.mipmaps.length;ft++)at(z.__webglFramebuffer[ft],I,A,i.COLOR_ATTACHMENT0,ct,ft);else at(z.__webglFramebuffer,I,A,i.COLOR_ATTACHMENT0,ct,0);p(A)&&h(ct),e.unbindTexture()}I.depthBuffer&&$t(I)}function O(I){let A=I.textures;for(let z=0,Z=A.length;z<Z;z++){let J=A[z];if(p(J)){let Y=b(I),Ct=n.get(J).__webglTexture;e.bindTexture(Y,Ct),h(Y),e.unbindTexture()}}}let rt=[],it=[];function st(I){if(I.samples>0){if(Q(I)===!1){let A=I.textures,z=I.width,Z=I.height,J=i.COLOR_BUFFER_BIT,Y=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=n.get(I),ct=A.length>1;if(ct)for(let vt=0;vt<A.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer);let ft=I.texture.mipmaps;ft&&ft.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let vt=0;vt<A.length;vt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),ct){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[vt]);let ot=n.get(A[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ot,0)}i.blitFramebuffer(0,0,z,Z,0,0,z,Z,J,i.NEAREST),l===!0&&(rt.length=0,it.length=0,rt.push(i.COLOR_ATTACHMENT0+vt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(rt.push(Y),it.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,it)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,rt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ct)for(let vt=0;vt<A.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[vt]);let ot=n.get(A[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,ot,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let A=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function xt(I){return Math.min(s.maxSamples,I.samples)}function Q(I){let A=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function nt(I){let A=o.render.frame;u.get(I)!==A&&(u.set(I,A),I.update())}function yt(I,A){let z=I.colorSpace,Z=I.format,J=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||z!==as&&z!==Ci&&(he.getTransfer(z)===ge?(Z!==Un||J!==qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),A}function dt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=C,this.setTexture2D=L,this.setTexture2DArray=N,this.setTexture3D=G,this.setTextureCube=F,this.rebindTextures=fe,this.setupRenderTarget=B,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=$t,this.setupFrameBufferTexture=at,this.useMultisampledRTT=Q}function Hv(i,t){function e(n,s=Ci){let r,o=he.getTransfer(s);if(n===qn)return i.UNSIGNED_BYTE;if(n===nc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ic)return i.UNSIGNED_SHORT_5_5_5_1;if(n===oh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ah)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===sh)return i.BYTE;if(n===rh)return i.SHORT;if(n===rr)return i.UNSIGNED_SHORT;if(n===ec)return i.INT;if(n===Zi)return i.UNSIGNED_INT;if(n===Yn)return i.FLOAT;if(n===or)return i.HALF_FLOAT;if(n===ch)return i.ALPHA;if(n===lh)return i.RGB;if(n===Un)return i.RGBA;if(n===Ys)return i.DEPTH_COMPONENT;if(n===cr)return i.DEPTH_STENCIL;if(n===sc)return i.RED;if(n===rc)return i.RED_INTEGER;if(n===hh)return i.RG;if(n===oc)return i.RG_INTEGER;if(n===ac)return i.RGBA_INTEGER;if(n===_o||n===yo||n===Mo||n===bo)if(o===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===_o)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===_o)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===yo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===bo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===cc||n===lc||n===hc||n===uc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===cc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===lc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===hc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===uc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fc||n===dc||n===pc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===fc||n===dc)return o===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===pc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===mc||n===gc||n===xc||n===vc||n===_c||n===yc||n===Mc||n===bc||n===Sc||n===wc||n===Tc||n===Ec||n===Ac||n===Cc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===mc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===gc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_c)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Mc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Sc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Tc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ec)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ac)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Cc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Rc||n===Ic||n===Pc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Rc)return o===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ic)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Pc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Dc||n===Lc||n===Uc||n===Nc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Dc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Lc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Uc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Nc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ar?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Wv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xv=`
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

}`,Dh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new no(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new $e({vertexShader:Wv,fragmentShader:Xv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Oe(new de(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lh=class extends Mi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,m=null,d=null,g=null,x=typeof XRWebGLBinding<"u",p=new Dh,h={},b=e.getContextAttributes(),y=null,_=null,v=[],M=[],w=new It,T=null,S=new ze;S.viewport=new Me;let E=new ze;E.viewport=new Me;let R=[S,E],C=new Wa,U=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let ht=v[W];return ht===void 0&&(ht=new js,v[W]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(W){let ht=v[W];return ht===void 0&&(ht=new js,v[W]=ht),ht.getGripSpace()},this.getHand=function(W){let ht=v[W];return ht===void 0&&(ht=new js,v[W]=ht),ht.getHandSpace()};function L(W){let ht=M.indexOf(W.inputSource);if(ht===-1)return;let at=v[ht];at!==void 0&&(at.update(W.inputSource,W.frame,c||o),at.dispatchEvent({type:W.type,data:W.inputSource}))}function N(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",G);for(let W=0;W<v.length;W++){let ht=M[W];ht!==null&&(M[W]=null,v[W].disconnect(ht))}U=null,D=null,p.reset();for(let W in h)delete h[W];t.setRenderTarget(y),d=null,m=null,f=null,s=null,_=null,Ht.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return m!==null?m:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",N),s.addEventListener("inputsourceschange",G),b.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(w),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let at=null,Tt=null,Mt=null;b.depth&&(Mt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=b.stencil?cr:Ys,Tt=b.stencil?ar:Zi);let $t={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};f=this.getBinding(),m=f.createProjectionLayer($t),s.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),_=new xn(m.textureWidth,m.textureHeight,{format:Un,type:qn,depthTexture:new eo(m.textureWidth,m.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}else{let at={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,at),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new xn(d.framebufferWidth,d.framebufferHeight,{format:Un,type:qn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ht.setContext(s),Ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function G(W){for(let ht=0;ht<W.removed.length;ht++){let at=W.removed[ht],Tt=M.indexOf(at);Tt>=0&&(M[Tt]=null,v[Tt].disconnect(at))}for(let ht=0;ht<W.added.length;ht++){let at=W.added[ht],Tt=M.indexOf(at);if(Tt===-1){for(let $t=0;$t<v.length;$t++)if($t>=M.length){M.push(at),Tt=$t;break}else if(M[$t]===null){M[$t]=at,Tt=$t;break}if(Tt===-1)break}let Mt=v[Tt];Mt&&Mt.connect(at)}}let F=new k,q=new k;function et(W,ht,at){F.setFromMatrixPosition(ht.matrixWorld),q.setFromMatrixPosition(at.matrixWorld);let Tt=F.distanceTo(q),Mt=ht.projectionMatrix.elements,$t=at.projectionMatrix.elements,fe=Mt[14]/(Mt[10]-1),B=Mt[14]/(Mt[10]+1),O=(Mt[9]+1)/Mt[5],rt=(Mt[9]-1)/Mt[5],it=(Mt[8]-1)/Mt[0],st=($t[8]+1)/$t[0],xt=fe*it,Q=fe*st,nt=Tt/(-it+st),yt=nt*-it;if(ht.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(yt),W.translateZ(nt),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),Mt[10]===-1)W.projectionMatrix.copy(ht.projectionMatrix),W.projectionMatrixInverse.copy(ht.projectionMatrixInverse);else{let dt=fe+nt,I=B+nt,A=xt-yt,z=Q+(Tt-yt),Z=O*B/I*dt,J=rt*B/I*dt;W.projectionMatrix.makePerspective(A,z,Z,J,dt,I),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function ut(W,ht){ht===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(ht.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let ht=W.near,at=W.far;p.texture!==null&&(p.depthNear>0&&(ht=p.depthNear),p.depthFar>0&&(at=p.depthFar)),C.near=E.near=S.near=ht,C.far=E.far=S.far=at,(U!==C.near||D!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),U=C.near,D=C.far),C.layers.mask=W.layers.mask|6,S.layers.mask=C.layers.mask&3,E.layers.mask=C.layers.mask&5;let Tt=W.parent,Mt=C.cameras;ut(C,Tt);for(let $t=0;$t<Mt.length;$t++)ut(Mt[$t],Tt);Mt.length===2?et(C,S,E):C.projectionMatrix.copy(S.projectionMatrix),gt(W,C,Tt)};function gt(W,ht,at){at===null?W.matrix.copy(ht.matrixWorld):(W.matrix.copy(at.matrixWorld),W.matrix.invert(),W.matrix.multiply(ht.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(ht.projectionMatrix),W.projectionMatrixInverse.copy(ht.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Zs*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(m===null&&d===null))return l},this.setFoveation=function(W){l=W,m!==null&&(m.fixedFoveation=W),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=W)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(C)},this.getCameraTexture=function(W){return h[W]};let Bt=null;function Ot(W,ht){if(u=ht.getViewerPose(c||o),g=ht,u!==null){let at=u.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let Tt=!1;at.length!==C.cameras.length&&(C.cameras.length=0,Tt=!0);for(let B=0;B<at.length;B++){let O=at[B],rt=null;if(d!==null)rt=d.getViewport(O);else{let st=f.getViewSubImage(m,O);rt=st.viewport,B===0&&(t.setRenderTargetTextures(_,st.colorTexture,st.depthStencilTexture),t.setRenderTarget(_))}let it=R[B];it===void 0&&(it=new ze,it.layers.enable(B),it.viewport=new Me,R[B]=it),it.matrix.fromArray(O.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(O.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(rt.x,rt.y,rt.width,rt.height),B===0&&(C.matrix.copy(it.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Tt===!0&&C.cameras.push(it)}let Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let B=f.getDepthInformation(at[0]);B&&B.isValid&&B.texture&&p.init(B,s.renderState)}if(Mt&&Mt.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let B=0;B<at.length;B++){let O=at[B].camera;if(O){let rt=h[O];rt||(rt=new no,h[O]=rt);let it=f.getCameraImage(O);rt.sourceTexture=it}}}}for(let at=0;at<v.length;at++){let Tt=M[at],Mt=v[at];Tt!==null&&Mt!==void 0&&Mt.update(Tt,ht,c||o)}Bt&&Bt(W,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),g=null}let Ht=new A0;Ht.setAnimationLoop(Ot),this.setAnimationLoop=function(W){Bt=W},this.dispose=function(){}}},ms=new Pn,qv=new re;function Yv(i,t){function e(p,h){p.matrixAutoUpdate===!0&&p.updateMatrix(),h.value.copy(p.matrix)}function n(p,h){h.color.getRGB(p.fogColor.value,mh(i)),h.isFog?(p.fogNear.value=h.near,p.fogFar.value=h.far):h.isFogExp2&&(p.fogDensity.value=h.density)}function s(p,h,b,y,_){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(p,h):h.isMeshToonMaterial?(r(p,h),f(p,h)):h.isMeshPhongMaterial?(r(p,h),u(p,h)):h.isMeshStandardMaterial?(r(p,h),m(p,h),h.isMeshPhysicalMaterial&&d(p,h,_)):h.isMeshMatcapMaterial?(r(p,h),g(p,h)):h.isMeshDepthMaterial?r(p,h):h.isMeshDistanceMaterial?(r(p,h),x(p,h)):h.isMeshNormalMaterial?r(p,h):h.isLineBasicMaterial?(o(p,h),h.isLineDashedMaterial&&a(p,h)):h.isPointsMaterial?l(p,h,b,y):h.isSpriteMaterial?c(p,h):h.isShadowMaterial?(p.color.value.copy(h.color),p.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(p,h){p.opacity.value=h.opacity,h.color&&p.diffuse.value.copy(h.color),h.emissive&&p.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(p.map.value=h.map,e(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,e(h.alphaMap,p.alphaMapTransform)),h.bumpMap&&(p.bumpMap.value=h.bumpMap,e(h.bumpMap,p.bumpMapTransform),p.bumpScale.value=h.bumpScale,h.side===sn&&(p.bumpScale.value*=-1)),h.normalMap&&(p.normalMap.value=h.normalMap,e(h.normalMap,p.normalMapTransform),p.normalScale.value.copy(h.normalScale),h.side===sn&&p.normalScale.value.negate()),h.displacementMap&&(p.displacementMap.value=h.displacementMap,e(h.displacementMap,p.displacementMapTransform),p.displacementScale.value=h.displacementScale,p.displacementBias.value=h.displacementBias),h.emissiveMap&&(p.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,p.emissiveMapTransform)),h.specularMap&&(p.specularMap.value=h.specularMap,e(h.specularMap,p.specularMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest);let b=t.get(h),y=b.envMap,_=b.envMapRotation;y&&(p.envMap.value=y,ms.copy(_),ms.x*=-1,ms.y*=-1,ms.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ms.y*=-1,ms.z*=-1),p.envMapRotation.value.setFromMatrix4(qv.makeRotationFromEuler(ms)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=h.reflectivity,p.ior.value=h.ior,p.refractionRatio.value=h.refractionRatio),h.lightMap&&(p.lightMap.value=h.lightMap,p.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,p.lightMapTransform)),h.aoMap&&(p.aoMap.value=h.aoMap,p.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,p.aoMapTransform))}function o(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,h.map&&(p.map.value=h.map,e(h.map,p.mapTransform))}function a(p,h){p.dashSize.value=h.dashSize,p.totalSize.value=h.dashSize+h.gapSize,p.scale.value=h.scale}function l(p,h,b,y){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.size.value=h.size*b,p.scale.value=y*.5,h.map&&(p.map.value=h.map,e(h.map,p.uvTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,e(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function c(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.rotation.value=h.rotation,h.map&&(p.map.value=h.map,e(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,e(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function u(p,h){p.specular.value.copy(h.specular),p.shininess.value=Math.max(h.shininess,1e-4)}function f(p,h){h.gradientMap&&(p.gradientMap.value=h.gradientMap)}function m(p,h){p.metalness.value=h.metalness,h.metalnessMap&&(p.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,p.metalnessMapTransform)),p.roughness.value=h.roughness,h.roughnessMap&&(p.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,p.roughnessMapTransform)),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)}function d(p,h,b){p.ior.value=h.ior,h.sheen>0&&(p.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),p.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(p.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,p.sheenColorMapTransform)),h.sheenRoughnessMap&&(p.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,p.sheenRoughnessMapTransform))),h.clearcoat>0&&(p.clearcoat.value=h.clearcoat,p.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(p.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,p.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(p.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===sn&&p.clearcoatNormalScale.value.negate())),h.dispersion>0&&(p.dispersion.value=h.dispersion),h.iridescence>0&&(p.iridescence.value=h.iridescence,p.iridescenceIOR.value=h.iridescenceIOR,p.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(p.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,p.iridescenceMapTransform)),h.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),h.transmission>0&&(p.transmission.value=h.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),h.transmissionMap&&(p.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,p.transmissionMapTransform)),p.thickness.value=h.thickness,h.thicknessMap&&(p.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=h.attenuationDistance,p.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(p.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(p.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=h.specularIntensity,p.specularColor.value.copy(h.specularColor),h.specularColorMap&&(p.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,p.specularColorMapTransform)),h.specularIntensityMap&&(p.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,h){h.matcap&&(p.matcap.value=h.matcap)}function x(p,h){let b=t.get(h).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Zv(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,y){let _=y.program;n.uniformBlockBinding(b,_)}function c(b,y){let _=s[b.id];_===void 0&&(g(b),_=u(b),s[b.id]=_,b.addEventListener("dispose",p));let v=y.program;n.updateUBOMapping(b,v);let M=t.render.frame;r[b.id]!==M&&(m(b),r[b.id]=M)}function u(b){let y=f();b.__bindingPointIndex=y;let _=i.createBuffer(),v=b.__size,M=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,v,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function f(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(b){let y=s[b.id],_=b.uniforms,v=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let M=0,w=_.length;M<w;M++){let T=Array.isArray(_[M])?_[M]:[_[M]];for(let S=0,E=T.length;S<E;S++){let R=T[S];if(d(R,M,S,v)===!0){let C=R.__offset,U=Array.isArray(R.value)?R.value:[R.value],D=0;for(let L=0;L<U.length;L++){let N=U[L],G=x(N);typeof N=="number"||typeof N=="boolean"?(R.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,C+D,R.__data)):N.isMatrix3?(R.__data[0]=N.elements[0],R.__data[1]=N.elements[1],R.__data[2]=N.elements[2],R.__data[3]=0,R.__data[4]=N.elements[3],R.__data[5]=N.elements[4],R.__data[6]=N.elements[5],R.__data[7]=0,R.__data[8]=N.elements[6],R.__data[9]=N.elements[7],R.__data[10]=N.elements[8],R.__data[11]=0):(N.toArray(R.__data,D),D+=G.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,C,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(b,y,_,v){let M=b.value,w=y+"_"+_;if(v[w]===void 0)return typeof M=="number"||typeof M=="boolean"?v[w]=M:v[w]=M.clone(),!0;{let T=v[w];if(typeof M=="number"||typeof M=="boolean"){if(T!==M)return v[w]=M,!0}else if(T.equals(M)===!1)return T.copy(M),!0}return!1}function g(b){let y=b.uniforms,_=0,v=16;for(let w=0,T=y.length;w<T;w++){let S=Array.isArray(y[w])?y[w]:[y[w]];for(let E=0,R=S.length;E<R;E++){let C=S[E],U=Array.isArray(C.value)?C.value:[C.value];for(let D=0,L=U.length;D<L;D++){let N=U[D],G=x(N),F=_%v,q=F%G.boundary,et=F+q;_+=q,et!==0&&v-et<G.storage&&(_+=v-et),C.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=_,_+=G.storage}}}let M=_%v;return M>0&&(_+=v-M),b.__size=_,b.__cache={},this}function x(b){let y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=48,y.storage=48):b.isMatrix4?(y.boundary=64,y.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),y}function p(b){let y=b.target;y.removeEventListener("dispose",p);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function h(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:h}}var Vc=class{constructor(t={}){let{canvas:e=jf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:m=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),p=null,h=null,b=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,v=!1;this._outputColorSpace=Te;let M=0,w=0,T=null,S=-1,E=null,R=new Me,C=new Me,U=null,D=new Dt(0),L=0,N=e.width,G=e.height,F=1,q=null,et=null,ut=new Me(0,0,N,G),gt=new Me(0,0,N,G),Bt=!1,Ot=new er,Ht=!1,W=!1,ht=new re,at=new k,Tt=new Me,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$t=!1;function fe(){return T===null?F:1}let B=n;function O(P,H){return e.getContext(P,H)}try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",wt,!1),e.addEventListener("webglcontextrestored",Lt,!1),e.addEventListener("webglcontextcreationerror",pt,!1),B===null){let H="webgl2";if(B=O(H,P),B===null)throw O(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let rt,it,st,xt,Q,nt,yt,dt,I,A,z,Z,J,Y,Ct,ct,ft,vt,ot,bt,Wt,Nt,Et,te;function V(){rt=new fx(B),rt.init(),Nt=new Hv(B,rt),it=new rx(B,rt,t,Nt),st=new Vv(B,rt),it.reversedDepthBuffer&&m&&st.buffers.depth.setReversed(!0),xt=new mx(B),Q=new Cv,nt=new Gv(B,rt,st,Q,it,Nt,xt),yt=new ax(_),dt=new ux(_),I=new Mm(B),Et=new ix(B,I),A=new dx(B,I,xt,Et),z=new xx(B,A,I,xt),ot=new gx(B,it,nt),ct=new ox(Q),Z=new Av(_,yt,dt,rt,it,Et,ct),J=new Yv(_,Q),Y=new Iv,Ct=new Fv(rt),vt=new nx(_,yt,dt,st,z,d,l),ft=new kv(_,z,it),te=new Zv(B,xt,it,st),bt=new sx(B,rt,xt),Wt=new px(B,rt,xt),xt.programs=Z.programs,_.capabilities=it,_.extensions=rt,_.properties=Q,_.renderLists=Y,_.shadowMap=ft,_.state=st,_.info=xt}V();let _t=new Lh(_,B);this.xr=_t,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let P=rt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=rt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(P){P!==void 0&&(F=P,this.setSize(N,G,!1))},this.getSize=function(P){return P.set(N,G)},this.setSize=function(P,H,j=!0){if(_t.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=P,G=H,e.width=Math.floor(P*F),e.height=Math.floor(H*F),j===!0&&(e.style.width=P+"px",e.style.height=H+"px"),this.setViewport(0,0,P,H)},this.getDrawingBufferSize=function(P){return P.set(N*F,G*F).floor()},this.setDrawingBufferSize=function(P,H,j){N=P,G=H,F=j,e.width=Math.floor(P*j),e.height=Math.floor(H*j),this.setViewport(0,0,P,H)},this.getCurrentViewport=function(P){return P.copy(R)},this.getViewport=function(P){return P.copy(ut)},this.setViewport=function(P,H,j,tt){P.isVector4?ut.set(P.x,P.y,P.z,P.w):ut.set(P,H,j,tt),st.viewport(R.copy(ut).multiplyScalar(F).round())},this.getScissor=function(P){return P.copy(gt)},this.setScissor=function(P,H,j,tt){P.isVector4?gt.set(P.x,P.y,P.z,P.w):gt.set(P,H,j,tt),st.scissor(C.copy(gt).multiplyScalar(F).round())},this.getScissorTest=function(){return Bt},this.setScissorTest=function(P){st.setScissorTest(Bt=P)},this.setOpaqueSort=function(P){q=P},this.setTransparentSort=function(P){et=P},this.getClearColor=function(P){return P.copy(vt.getClearColor())},this.setClearColor=function(){vt.setClearColor(...arguments)},this.getClearAlpha=function(){return vt.getClearAlpha()},this.setClearAlpha=function(){vt.setClearAlpha(...arguments)},this.clear=function(P=!0,H=!0,j=!0){let tt=0;if(P){let X=!1;if(T!==null){let mt=T.texture.format;X=mt===ac||mt===oc||mt===rc}if(X){let mt=T.texture.type,Rt=mt===qn||mt===Zi||mt===rr||mt===ar||mt===nc||mt===ic,Ut=vt.getClearColor(),Pt=vt.getClearAlpha(),Yt=Ut.r,Jt=Ut.g,Xt=Ut.b;Rt?(g[0]=Yt,g[1]=Jt,g[2]=Xt,g[3]=Pt,B.clearBufferuiv(B.COLOR,0,g)):(x[0]=Yt,x[1]=Jt,x[2]=Xt,x[3]=Pt,B.clearBufferiv(B.COLOR,0,x))}else tt|=B.COLOR_BUFFER_BIT}H&&(tt|=B.DEPTH_BUFFER_BIT),j&&(tt|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",wt,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),vt.dispose(),Y.dispose(),Ct.dispose(),Q.dispose(),yt.dispose(),dt.dispose(),z.dispose(),Et.dispose(),te.dispose(),Z.dispose(),_t.dispose(),_t.removeEventListener("sessionstart",Jn),_t.removeEventListener("sessionend",nu),Ji.stop()};function wt(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function Lt(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;let P=xt.autoReset,H=ft.enabled,j=ft.autoUpdate,tt=ft.needsUpdate,X=ft.type;V(),xt.autoReset=P,ft.enabled=H,ft.autoUpdate=j,ft.needsUpdate=tt,ft.type=X}function pt(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function lt(P){let H=P.target;H.removeEventListener("dispose",lt),Ft(H)}function Ft(P){ee(P),Q.remove(P)}function ee(P){let H=Q.get(P).programs;H!==void 0&&(H.forEach(function(j){Z.releaseProgram(j)}),P.isShaderMaterial&&Z.releaseShaderCache(P))}this.renderBufferDirect=function(P,H,j,tt,X,mt){H===null&&(H=Mt);let Rt=X.isMesh&&X.matrixWorld.determinant()<0,Ut=np(P,H,j,tt,X);st.setMaterial(tt,Rt);let Pt=j.index,Yt=1;if(tt.wireframe===!0){if(Pt=A.getWireframeAttribute(j),Pt===void 0)return;Yt=2}let Jt=j.drawRange,Xt=j.attributes.position,ce=Jt.start*Yt,ye=(Jt.start+Jt.count)*Yt;mt!==null&&(ce=Math.max(ce,mt.start*Yt),ye=Math.min(ye,(mt.start+mt.count)*Yt)),Pt!==null?(ce=Math.max(ce,0),ye=Math.min(ye,Pt.count)):Xt!=null&&(ce=Math.max(ce,0),ye=Math.min(ye,Xt.count));let ke=ye-ce;if(ke<0||ke===1/0)return;Et.setup(X,tt,Ut,j,Pt);let Ce,we=bt;if(Pt!==null&&(Ce=I.get(Pt),we=Wt,we.setIndex(Ce)),X.isMesh)tt.wireframe===!0?(st.setLineWidth(tt.wireframeLinewidth*fe()),we.setMode(B.LINES)):we.setMode(B.TRIANGLES);else if(X.isLine){let qt=tt.linewidth;qt===void 0&&(qt=1),st.setLineWidth(qt*fe()),X.isLineSegments?we.setMode(B.LINES):X.isLineLoop?we.setMode(B.LINE_LOOP):we.setMode(B.LINE_STRIP)}else X.isPoints?we.setMode(B.POINTS):X.isSprite&&we.setMode(B.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)Js("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),we.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(rt.get("WEBGL_multi_draw"))we.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let qt=X._multiDrawStarts,Fe=X._multiDrawCounts,ue=X._multiDrawCount,yn=Pt?I.get(Pt).bytesPerElement:1,ws=Q.get(tt).currentProgram.getUniforms();for(let Mn=0;Mn<ue;Mn++)ws.setValue(B,"_gl_DrawID",Mn),we.render(qt[Mn]/yn,Fe[Mn])}else if(X.isInstancedMesh)we.renderInstances(ce,ke,X.count);else if(j.isInstancedBufferGeometry){let qt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Fe=Math.min(j.instanceCount,qt);we.renderInstances(ce,ke,Fe)}else we.render(ce,ke)};function Ee(P,H,j){P.transparent===!0&&P.side===oe&&P.forceSinglePass===!1?(P.side=sn,P.needsUpdate=!0,Uo(P,H,j),P.side=yi,P.needsUpdate=!0,Uo(P,H,j),P.side=oe):Uo(P,H,j)}this.compile=function(P,H,j=null){j===null&&(j=P),h=Ct.get(j),h.init(H),y.push(h),j.traverseVisible(function(X){X.isLight&&X.layers.test(H.layers)&&(h.pushLight(X),X.castShadow&&h.pushShadow(X))}),P!==j&&P.traverseVisible(function(X){X.isLight&&X.layers.test(H.layers)&&(h.pushLight(X),X.castShadow&&h.pushShadow(X))}),h.setupLights();let tt=new Set;return P.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let mt=X.material;if(mt)if(Array.isArray(mt))for(let Rt=0;Rt<mt.length;Rt++){let Ut=mt[Rt];Ee(Ut,j,X),tt.add(Ut)}else Ee(mt,j,X),tt.add(mt)}),h=y.pop(),tt},this.compileAsync=function(P,H,j=null){let tt=this.compile(P,H,j);return new Promise(X=>{function mt(){if(tt.forEach(function(Rt){Q.get(Rt).currentProgram.isReady()&&tt.delete(Rt)}),tt.size===0){X(P);return}setTimeout(mt,10)}rt.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let pe=null;function ui(P){pe&&pe(P)}function Jn(){Ji.stop()}function nu(){Ji.start()}let Ji=new A0;Ji.setAnimationLoop(ui),typeof self<"u"&&Ji.setContext(self),this.setAnimationLoop=function(P){pe=P,_t.setAnimationLoop(P),P===null?Ji.stop():Ji.start()},_t.addEventListener("sessionstart",Jn),_t.addEventListener("sessionend",nu),this.render=function(P,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(H),H=_t.getCamera()),P.isScene===!0&&P.onBeforeRender(_,P,H,T),h=Ct.get(P,y.length),h.init(H),y.push(h),ht.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Ot.setFromProjectionMatrix(ht,Hn,H.reversedDepth),W=this.localClippingEnabled,Ht=ct.init(this.clippingPlanes,W),p=Y.get(P,b.length),p.init(),b.push(p),_t.enabled===!0&&_t.isPresenting===!0){let mt=_.xr.getDepthSensingMesh();mt!==null&&al(mt,H,-1/0,_.sortObjects)}al(P,H,0,_.sortObjects),p.finish(),_.sortObjects===!0&&p.sort(q,et),$t=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1,$t&&vt.addToRenderList(p,P),this.info.render.frame++,Ht===!0&&ct.beginShadows();let j=h.state.shadowsArray;ft.render(j,P,H),Ht===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();let tt=p.opaque,X=p.transmissive;if(h.setupLights(),H.isArrayCamera){let mt=H.cameras;if(X.length>0)for(let Rt=0,Ut=mt.length;Rt<Ut;Rt++){let Pt=mt[Rt];su(tt,X,P,Pt)}$t&&vt.render(P);for(let Rt=0,Ut=mt.length;Rt<Ut;Rt++){let Pt=mt[Rt];iu(p,P,Pt,Pt.viewport)}}else X.length>0&&su(tt,X,P,H),$t&&vt.render(P),iu(p,P,H);T!==null&&w===0&&(nt.updateMultisampleRenderTarget(T),nt.updateRenderTargetMipmap(T)),P.isScene===!0&&P.onAfterRender(_,P,H),Et.resetDefaultState(),S=-1,E=null,y.pop(),y.length>0?(h=y[y.length-1],Ht===!0&&ct.setGlobalState(_.clippingPlanes,h.state.camera)):h=null,b.pop(),b.length>0?p=b[b.length-1]:p=null};function al(P,H,j,tt){if(P.visible===!1)return;if(P.layers.test(H.layers)){if(P.isGroup)j=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(H);else if(P.isLight)h.pushLight(P),P.castShadow&&h.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||Ot.intersectsSprite(P)){tt&&Tt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(ht);let Rt=z.update(P),Ut=P.material;Ut.visible&&p.push(P,Rt,Ut,j,Tt.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||Ot.intersectsObject(P))){let Rt=z.update(P),Ut=P.material;if(tt&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Tt.copy(P.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),Tt.copy(Rt.boundingSphere.center)),Tt.applyMatrix4(P.matrixWorld).applyMatrix4(ht)),Array.isArray(Ut)){let Pt=Rt.groups;for(let Yt=0,Jt=Pt.length;Yt<Jt;Yt++){let Xt=Pt[Yt],ce=Ut[Xt.materialIndex];ce&&ce.visible&&p.push(P,Rt,ce,j,Tt.z,Xt)}}else Ut.visible&&p.push(P,Rt,Ut,j,Tt.z,null)}}let mt=P.children;for(let Rt=0,Ut=mt.length;Rt<Ut;Rt++)al(mt[Rt],H,j,tt)}function iu(P,H,j,tt){let X=P.opaque,mt=P.transmissive,Rt=P.transparent;h.setupLightsView(j),Ht===!0&&ct.setGlobalState(_.clippingPlanes,j),tt&&st.viewport(R.copy(tt)),X.length>0&&Lo(X,H,j),mt.length>0&&Lo(mt,H,j),Rt.length>0&&Lo(Rt,H,j),st.buffers.depth.setTest(!0),st.buffers.depth.setMask(!0),st.buffers.color.setMask(!0),st.setPolygonOffset(!1)}function su(P,H,j,tt){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[tt.id]===void 0&&(h.state.transmissionRenderTarget[tt.id]=new xn(1,1,{generateMipmaps:!0,type:rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float")?or:qn,minFilter:Yi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:he.workingColorSpace}));let mt=h.state.transmissionRenderTarget[tt.id],Rt=tt.viewport||R;mt.setSize(Rt.z*_.transmissionResolutionScale,Rt.w*_.transmissionResolutionScale);let Ut=_.getRenderTarget(),Pt=_.getActiveCubeFace(),Yt=_.getActiveMipmapLevel();_.setRenderTarget(mt),_.getClearColor(D),L=_.getClearAlpha(),L<1&&_.setClearColor(16777215,.5),_.clear(),$t&&vt.render(j);let Jt=_.toneMapping;_.toneMapping=Ai;let Xt=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),h.setupLightsView(tt),Ht===!0&&ct.setGlobalState(_.clippingPlanes,tt),Lo(P,j,tt),nt.updateMultisampleRenderTarget(mt),nt.updateRenderTargetMipmap(mt),rt.has("WEBGL_multisampled_render_to_texture")===!1){let ce=!1;for(let ye=0,ke=H.length;ye<ke;ye++){let Ce=H[ye],we=Ce.object,qt=Ce.geometry,Fe=Ce.material,ue=Ce.group;if(Fe.side===oe&&we.layers.test(tt.layers)){let yn=Fe.side;Fe.side=sn,Fe.needsUpdate=!0,ru(we,j,tt,qt,Fe,ue),Fe.side=yn,Fe.needsUpdate=!0,ce=!0}}ce===!0&&(nt.updateMultisampleRenderTarget(mt),nt.updateRenderTargetMipmap(mt))}_.setRenderTarget(Ut,Pt,Yt),_.setClearColor(D,L),Xt!==void 0&&(tt.viewport=Xt),_.toneMapping=Jt}function Lo(P,H,j){let tt=H.isScene===!0?H.overrideMaterial:null;for(let X=0,mt=P.length;X<mt;X++){let Rt=P[X],Ut=Rt.object,Pt=Rt.geometry,Yt=Rt.group,Jt=Rt.material;Jt.allowOverride===!0&&tt!==null&&(Jt=tt),Ut.layers.test(j.layers)&&ru(Ut,H,j,Pt,Jt,Yt)}}function ru(P,H,j,tt,X,mt){P.onBeforeRender(_,H,j,tt,X,mt),P.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),X.onBeforeRender(_,H,j,tt,P,mt),X.transparent===!0&&X.side===oe&&X.forceSinglePass===!1?(X.side=sn,X.needsUpdate=!0,_.renderBufferDirect(j,H,tt,X,P,mt),X.side=yi,X.needsUpdate=!0,_.renderBufferDirect(j,H,tt,X,P,mt),X.side=oe):_.renderBufferDirect(j,H,tt,X,P,mt),P.onAfterRender(_,H,j,tt,X,mt)}function Uo(P,H,j){H.isScene!==!0&&(H=Mt);let tt=Q.get(P),X=h.state.lights,mt=h.state.shadowsArray,Rt=X.state.version,Ut=Z.getParameters(P,X.state,mt,H,j),Pt=Z.getProgramCacheKey(Ut),Yt=tt.programs;tt.environment=P.isMeshStandardMaterial?H.environment:null,tt.fog=H.fog,tt.envMap=(P.isMeshStandardMaterial?dt:yt).get(P.envMap||tt.environment),tt.envMapRotation=tt.environment!==null&&P.envMap===null?H.environmentRotation:P.envMapRotation,Yt===void 0&&(P.addEventListener("dispose",lt),Yt=new Map,tt.programs=Yt);let Jt=Yt.get(Pt);if(Jt!==void 0){if(tt.currentProgram===Jt&&tt.lightsStateVersion===Rt)return au(P,Ut),Jt}else Ut.uniforms=Z.getUniforms(P),P.onBeforeCompile(Ut,_),Jt=Z.acquireProgram(Ut,Pt),Yt.set(Pt,Jt),tt.uniforms=Ut.uniforms;let Xt=tt.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Xt.clippingPlanes=ct.uniform),au(P,Ut),tt.needsLights=sp(P),tt.lightsStateVersion=Rt,tt.needsLights&&(Xt.ambientLightColor.value=X.state.ambient,Xt.lightProbe.value=X.state.probe,Xt.directionalLights.value=X.state.directional,Xt.directionalLightShadows.value=X.state.directionalShadow,Xt.spotLights.value=X.state.spot,Xt.spotLightShadows.value=X.state.spotShadow,Xt.rectAreaLights.value=X.state.rectArea,Xt.ltc_1.value=X.state.rectAreaLTC1,Xt.ltc_2.value=X.state.rectAreaLTC2,Xt.pointLights.value=X.state.point,Xt.pointLightShadows.value=X.state.pointShadow,Xt.hemisphereLights.value=X.state.hemi,Xt.directionalShadowMap.value=X.state.directionalShadowMap,Xt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Xt.spotShadowMap.value=X.state.spotShadowMap,Xt.spotLightMatrix.value=X.state.spotLightMatrix,Xt.spotLightMap.value=X.state.spotLightMap,Xt.pointShadowMap.value=X.state.pointShadowMap,Xt.pointShadowMatrix.value=X.state.pointShadowMatrix),tt.currentProgram=Jt,tt.uniformsList=null,Jt}function ou(P){if(P.uniformsList===null){let H=P.currentProgram.getUniforms();P.uniformsList=ur.seqWithValue(H.seq,P.uniforms)}return P.uniformsList}function au(P,H){let j=Q.get(P);j.outputColorSpace=H.outputColorSpace,j.batching=H.batching,j.batchingColor=H.batchingColor,j.instancing=H.instancing,j.instancingColor=H.instancingColor,j.instancingMorph=H.instancingMorph,j.skinning=H.skinning,j.morphTargets=H.morphTargets,j.morphNormals=H.morphNormals,j.morphColors=H.morphColors,j.morphTargetsCount=H.morphTargetsCount,j.numClippingPlanes=H.numClippingPlanes,j.numIntersection=H.numClipIntersection,j.vertexAlphas=H.vertexAlphas,j.vertexTangents=H.vertexTangents,j.toneMapping=H.toneMapping}function np(P,H,j,tt,X){H.isScene!==!0&&(H=Mt),nt.resetTextureUnits();let mt=H.fog,Rt=tt.isMeshStandardMaterial?H.environment:null,Ut=T===null?_.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:as,Pt=(tt.isMeshStandardMaterial?dt:yt).get(tt.envMap||Rt),Yt=tt.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Jt=!!j.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Xt=!!j.morphAttributes.position,ce=!!j.morphAttributes.normal,ye=!!j.morphAttributes.color,ke=Ai;tt.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(ke=_.toneMapping);let Ce=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,we=Ce!==void 0?Ce.length:0,qt=Q.get(tt),Fe=h.state.lights;if(Ht===!0&&(W===!0||P!==E)){let un=P===E&&tt.id===S;ct.setState(tt,P,un)}let ue=!1;tt.version===qt.__version?(qt.needsLights&&qt.lightsStateVersion!==Fe.state.version||qt.outputColorSpace!==Ut||X.isBatchedMesh&&qt.batching===!1||!X.isBatchedMesh&&qt.batching===!0||X.isBatchedMesh&&qt.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&qt.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&qt.instancing===!1||!X.isInstancedMesh&&qt.instancing===!0||X.isSkinnedMesh&&qt.skinning===!1||!X.isSkinnedMesh&&qt.skinning===!0||X.isInstancedMesh&&qt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&qt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&qt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&qt.instancingMorph===!1&&X.morphTexture!==null||qt.envMap!==Pt||tt.fog===!0&&qt.fog!==mt||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==ct.numPlanes||qt.numIntersection!==ct.numIntersection)||qt.vertexAlphas!==Yt||qt.vertexTangents!==Jt||qt.morphTargets!==Xt||qt.morphNormals!==ce||qt.morphColors!==ye||qt.toneMapping!==ke||qt.morphTargetsCount!==we)&&(ue=!0):(ue=!0,qt.__version=tt.version);let yn=qt.currentProgram;ue===!0&&(yn=Uo(tt,H,X));let ws=!1,Mn=!1,vr=!1,Be=yn.getUniforms(),Cn=qt.uniforms;if(st.useProgram(yn.program)&&(ws=!0,Mn=!0,vr=!0),tt.id!==S&&(S=tt.id,Mn=!0),ws||E!==P){st.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Be.setValue(B,"projectionMatrix",P.projectionMatrix),Be.setValue(B,"viewMatrix",P.matrixWorldInverse);let gn=Be.map.cameraPosition;gn!==void 0&&gn.setValue(B,at.setFromMatrixPosition(P.matrixWorld)),it.logarithmicDepthBuffer&&Be.setValue(B,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&Be.setValue(B,"isOrthographic",P.isOrthographicCamera===!0),E!==P&&(E=P,Mn=!0,vr=!0)}if(X.isSkinnedMesh){Be.setOptional(B,X,"bindMatrix"),Be.setOptional(B,X,"bindMatrixInverse");let un=X.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),Be.setValue(B,"boneTexture",un.boneTexture,nt))}X.isBatchedMesh&&(Be.setOptional(B,X,"batchingTexture"),Be.setValue(B,"batchingTexture",X._matricesTexture,nt),Be.setOptional(B,X,"batchingIdTexture"),Be.setValue(B,"batchingIdTexture",X._indirectTexture,nt),Be.setOptional(B,X,"batchingColorTexture"),X._colorsTexture!==null&&Be.setValue(B,"batchingColorTexture",X._colorsTexture,nt));let Rn=j.morphAttributes;if((Rn.position!==void 0||Rn.normal!==void 0||Rn.color!==void 0)&&ot.update(X,j,yn),(Mn||qt.receiveShadow!==X.receiveShadow)&&(qt.receiveShadow=X.receiveShadow,Be.setValue(B,"receiveShadow",X.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(Cn.envMap.value=Pt,Cn.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),tt.isMeshStandardMaterial&&tt.envMap===null&&H.environment!==null&&(Cn.envMapIntensity.value=H.environmentIntensity),Mn&&(Be.setValue(B,"toneMappingExposure",_.toneMappingExposure),qt.needsLights&&ip(Cn,vr),mt&&tt.fog===!0&&J.refreshFogUniforms(Cn,mt),J.refreshMaterialUniforms(Cn,tt,F,G,h.state.transmissionRenderTarget[P.id]),ur.upload(B,ou(qt),Cn,nt)),tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(ur.upload(B,ou(qt),Cn,nt),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&Be.setValue(B,"center",X.center),Be.setValue(B,"modelViewMatrix",X.modelViewMatrix),Be.setValue(B,"normalMatrix",X.normalMatrix),Be.setValue(B,"modelMatrix",X.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){let un=tt.uniformsGroups;for(let gn=0,cl=un.length;gn<cl;gn++){let Ki=un[gn];te.update(Ki,yn),te.bind(Ki,yn)}}return yn}function ip(P,H){P.ambientLightColor.needsUpdate=H,P.lightProbe.needsUpdate=H,P.directionalLights.needsUpdate=H,P.directionalLightShadows.needsUpdate=H,P.pointLights.needsUpdate=H,P.pointLightShadows.needsUpdate=H,P.spotLights.needsUpdate=H,P.spotLightShadows.needsUpdate=H,P.rectAreaLights.needsUpdate=H,P.hemisphereLights.needsUpdate=H}function sp(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(P,H,j){let tt=Q.get(P);tt.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),Q.get(P.texture).__webglTexture=H,Q.get(P.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:j,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,H){let j=Q.get(P);j.__webglFramebuffer=H,j.__useDefaultFramebuffer=H===void 0};let rp=B.createFramebuffer();this.setRenderTarget=function(P,H=0,j=0){T=P,M=H,w=j;let tt=!0,X=null,mt=!1,Rt=!1;if(P){let Pt=Q.get(P);if(Pt.__useDefaultFramebuffer!==void 0)st.bindFramebuffer(B.FRAMEBUFFER,null),tt=!1;else if(Pt.__webglFramebuffer===void 0)nt.setupRenderTarget(P);else if(Pt.__hasExternalTextures)nt.rebindTextures(P,Q.get(P.texture).__webglTexture,Q.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Xt=P.depthTexture;if(Pt.__boundDepthTexture!==Xt){if(Xt!==null&&Q.has(Xt)&&(P.width!==Xt.image.width||P.height!==Xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");nt.setupDepthRenderbuffer(P)}}let Yt=P.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(Rt=!0);let Jt=Q.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Jt[H])?X=Jt[H][j]:X=Jt[H],mt=!0):P.samples>0&&nt.useMultisampledRTT(P)===!1?X=Q.get(P).__webglMultisampledFramebuffer:Array.isArray(Jt)?X=Jt[j]:X=Jt,R.copy(P.viewport),C.copy(P.scissor),U=P.scissorTest}else R.copy(ut).multiplyScalar(F).floor(),C.copy(gt).multiplyScalar(F).floor(),U=Bt;if(j!==0&&(X=rp),st.bindFramebuffer(B.FRAMEBUFFER,X)&&tt&&st.drawBuffers(P,X),st.viewport(R),st.scissor(C),st.setScissorTest(U),mt){let Pt=Q.get(P.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+H,Pt.__webglTexture,j)}else if(Rt){let Pt=H;for(let Yt=0;Yt<P.textures.length;Yt++){let Jt=Q.get(P.textures[Yt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Yt,Jt.__webglTexture,j,Pt)}}else if(P!==null&&j!==0){let Pt=Q.get(P.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Pt.__webglTexture,j)}S=-1},this.readRenderTargetPixels=function(P,H,j,tt,X,mt,Rt,Ut=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=Q.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Rt!==void 0&&(Pt=Pt[Rt]),Pt){st.bindFramebuffer(B.FRAMEBUFFER,Pt);try{let Yt=P.textures[Ut],Jt=Yt.format,Xt=Yt.type;if(!it.textureFormatReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!it.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=P.width-tt&&j>=0&&j<=P.height-X&&(P.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ut),B.readPixels(H,j,tt,X,Nt.convert(Jt),Nt.convert(Xt),mt))}finally{let Yt=T!==null?Q.get(T).__webglFramebuffer:null;st.bindFramebuffer(B.FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(P,H,j,tt,X,mt,Rt,Ut=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=Q.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Rt!==void 0&&(Pt=Pt[Rt]),Pt)if(H>=0&&H<=P.width-tt&&j>=0&&j<=P.height-X){st.bindFramebuffer(B.FRAMEBUFFER,Pt);let Yt=P.textures[Ut],Jt=Yt.format,Xt=Yt.type;if(!it.textureFormatReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!it.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ce=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,ce),B.bufferData(B.PIXEL_PACK_BUFFER,mt.byteLength,B.STREAM_READ),P.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ut),B.readPixels(H,j,tt,X,Nt.convert(Jt),Nt.convert(Xt),0);let ye=T!==null?Q.get(T).__webglFramebuffer:null;st.bindFramebuffer(B.FRAMEBUFFER,ye);let ke=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Qf(B,ke,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,ce),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,mt),B.deleteBuffer(ce),B.deleteSync(ke),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,H=null,j=0){let tt=Math.pow(2,-j),X=Math.floor(P.image.width*tt),mt=Math.floor(P.image.height*tt),Rt=H!==null?H.x:0,Ut=H!==null?H.y:0;nt.setTexture2D(P,0),B.copyTexSubImage2D(B.TEXTURE_2D,j,0,0,Rt,Ut,X,mt),st.unbindTexture()};let op=B.createFramebuffer(),ap=B.createFramebuffer();this.copyTextureToTexture=function(P,H,j=null,tt=null,X=0,mt=null){mt===null&&(X!==0?(Js("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),mt=X,X=0):mt=0);let Rt,Ut,Pt,Yt,Jt,Xt,ce,ye,ke,Ce=P.isCompressedTexture?P.mipmaps[mt]:P.image;if(j!==null)Rt=j.max.x-j.min.x,Ut=j.max.y-j.min.y,Pt=j.isBox3?j.max.z-j.min.z:1,Yt=j.min.x,Jt=j.min.y,Xt=j.isBox3?j.min.z:0;else{let Rn=Math.pow(2,-X);Rt=Math.floor(Ce.width*Rn),Ut=Math.floor(Ce.height*Rn),P.isDataArrayTexture?Pt=Ce.depth:P.isData3DTexture?Pt=Math.floor(Ce.depth*Rn):Pt=1,Yt=0,Jt=0,Xt=0}tt!==null?(ce=tt.x,ye=tt.y,ke=tt.z):(ce=0,ye=0,ke=0);let we=Nt.convert(H.format),qt=Nt.convert(H.type),Fe;H.isData3DTexture?(nt.setTexture3D(H,0),Fe=B.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(nt.setTexture2DArray(H,0),Fe=B.TEXTURE_2D_ARRAY):(nt.setTexture2D(H,0),Fe=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,H.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,H.unpackAlignment);let ue=B.getParameter(B.UNPACK_ROW_LENGTH),yn=B.getParameter(B.UNPACK_IMAGE_HEIGHT),ws=B.getParameter(B.UNPACK_SKIP_PIXELS),Mn=B.getParameter(B.UNPACK_SKIP_ROWS),vr=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Ce.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ce.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Yt),B.pixelStorei(B.UNPACK_SKIP_ROWS,Jt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Xt);let Be=P.isDataArrayTexture||P.isData3DTexture,Cn=H.isDataArrayTexture||H.isData3DTexture;if(P.isDepthTexture){let Rn=Q.get(P),un=Q.get(H),gn=Q.get(Rn.__renderTarget),cl=Q.get(un.__renderTarget);st.bindFramebuffer(B.READ_FRAMEBUFFER,gn.__webglFramebuffer),st.bindFramebuffer(B.DRAW_FRAMEBUFFER,cl.__webglFramebuffer);for(let Ki=0;Ki<Pt;Ki++)Be&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Q.get(P).__webglTexture,X,Xt+Ki),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Q.get(H).__webglTexture,mt,ke+Ki)),B.blitFramebuffer(Yt,Jt,Rt,Ut,ce,ye,Rt,Ut,B.DEPTH_BUFFER_BIT,B.NEAREST);st.bindFramebuffer(B.READ_FRAMEBUFFER,null),st.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(X!==0||P.isRenderTargetTexture||Q.has(P)){let Rn=Q.get(P),un=Q.get(H);st.bindFramebuffer(B.READ_FRAMEBUFFER,op),st.bindFramebuffer(B.DRAW_FRAMEBUFFER,ap);for(let gn=0;gn<Pt;gn++)Be?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Rn.__webglTexture,X,Xt+gn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Rn.__webglTexture,X),Cn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,un.__webglTexture,mt,ke+gn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,un.__webglTexture,mt),X!==0?B.blitFramebuffer(Yt,Jt,Rt,Ut,ce,ye,Rt,Ut,B.COLOR_BUFFER_BIT,B.NEAREST):Cn?B.copyTexSubImage3D(Fe,mt,ce,ye,ke+gn,Yt,Jt,Rt,Ut):B.copyTexSubImage2D(Fe,mt,ce,ye,Yt,Jt,Rt,Ut);st.bindFramebuffer(B.READ_FRAMEBUFFER,null),st.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Cn?P.isDataTexture||P.isData3DTexture?B.texSubImage3D(Fe,mt,ce,ye,ke,Rt,Ut,Pt,we,qt,Ce.data):H.isCompressedArrayTexture?B.compressedTexSubImage3D(Fe,mt,ce,ye,ke,Rt,Ut,Pt,we,Ce.data):B.texSubImage3D(Fe,mt,ce,ye,ke,Rt,Ut,Pt,we,qt,Ce):P.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,mt,ce,ye,Rt,Ut,we,qt,Ce.data):P.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,mt,ce,ye,Ce.width,Ce.height,we,Ce.data):B.texSubImage2D(B.TEXTURE_2D,mt,ce,ye,Rt,Ut,we,qt,Ce);B.pixelStorei(B.UNPACK_ROW_LENGTH,ue),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,yn),B.pixelStorei(B.UNPACK_SKIP_PIXELS,ws),B.pixelStorei(B.UNPACK_SKIP_ROWS,Mn),B.pixelStorei(B.UNPACK_SKIP_IMAGES,vr),mt===0&&H.generateMipmaps&&B.generateMipmap(Fe),st.unbindTexture()},this.initRenderTarget=function(P){Q.get(P).__webglFramebuffer===void 0&&nt.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?nt.setTextureCube(P,0):P.isData3DTexture?nt.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?nt.setTexture2DArray(P,0):nt.setTexture2D(P,0),st.unbindTexture()},this.resetState=function(){M=0,w=0,T=null,st.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}};var To=new k;function Nn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;To.copy(t),To[n]=0,To.normalize();let c=.5*o/(o+a),u=1-To.angleTo(i)/l;return Math.sign(To[e])===1?u*c:a/(o+a)+c+c*(1-u)}var Hc=class i extends Dn{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new k,c=new k,u=new k(t,e,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,m=this.attributes.normal.array,d=this.attributes.uv.array,g=f.length/6,x=new k,p=.5/o;for(let h=0,b=0;h<f.length;h+=3,b+=2)switch(l.fromArray(f,h),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),f[h+0]=u.x*Math.sign(l.x)+c.x*r,f[h+1]=u.y*Math.sign(l.y)+c.y*r,f[h+2]=u.z*Math.sign(l.z)+c.z*r,m[h+0]=c.x,m[h+1]=c.y,m[h+2]=c.z,Math.floor(h/g)){case 0:x.set(1,0,0),d[b+0]=Nn(x,c,"z","y",r,n),d[b+1]=1-Nn(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),d[b+0]=1-Nn(x,c,"z","y",r,n),d[b+1]=1-Nn(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),d[b+0]=1-Nn(x,c,"x","z",r,t),d[b+1]=Nn(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),d[b+0]=1-Nn(x,c,"x","z",r,t),d[b+1]=1-Nn(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),d[b+0]=1-Nn(x,c,"x","y",r,t),d[b+1]=1-Nn(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),d[b+0]=Nn(x,c,"x","y",r,t),d[b+1]=1-Nn(x,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function Wc(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new le,c=0;for(let u=0;u<i.length;++u){let f=i[u],m=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),m++}if(m!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(e){let u=0,f=[];for(let m=0;m<i.length;++m){let d=i[m].index;for(let g=0;g<d.count;++g)f.push(d.getX(g)+u);u+=i[m].attributes.position.count}l.setIndex(f)}for(let u in r){let f=D0(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let m=0;m<f;++m){let d=[];for(let x=0;x<o[u].length;++x)d.push(o[u][x][m]);let g=D0(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function D0(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),a=new He(o,e,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let f=l/e;for(let m=0,d=u.count;m<d;m++)for(let g=0;g<e;g++){let x=u.getComponent(m,g);a.setComponent(m+f,g,x)}}else o.set(u.array,l);l+=u.count*e}return s!==void 0&&(a.gpuType=s),a}var St=(...i)=>new k(...i);function zt(i,t,e,n=0,s=0,r=0){let o=new Oe(t,e);return o.position.set(n,s,r),i.add(o),o}function $(i,t,e,n,s,r,o,a,l=0){return zt(i,l?new Hc(r,o,a,2,l):new Dn(r,o,a),t,e,n,s)}function Ae(i){let t=new Map;for(let e of[...i.children]){if(!e.isMesh||e.isInstancedMesh)continue;e.updateMatrix();let n=e.geometry.index?e.geometry.toNonIndexed():e.geometry;n.deleteAttribute("uv"),n.applyMatrix4(e.matrix),t.has(e.material)||t.set(e.material,[]),t.get(e.material).push(n),i.remove(e)}for(let[e,n]of t)zt(i,Wc(n),e)}function jt(i,t,e,n,s,r=8,o=s){let a=e.clone().lerp(n,.5),l=zt(i,new vn(o,s,e.distanceTo(n),r),t,...a.toArray());return l.quaternion.setFromUnitVectors(St(0,1,0),n.clone().sub(e).normalize()),l}function Gt(i,t,e,n=!1){let s=new le,r=e[0].length,o=[];for(let a=1;a<e.length;a++)for(let l=1;l<r;l++){let c=a*r+l;o.push(c-r-1,c-r,c,c-r-1,c,c-1)}if(n)for(let a of[0,(e.length-1)*r])for(let l=1;l<r-1;l++)o.push(a,a+l,a+l+1);return s.setAttribute("position",new Qt(e.flat(2),3)),s.setIndex(o),s.computeVertexNormals(),zt(i,s,t)}function Pe(i,t=4){let e=[];for(let n=0;n<i.length-1;n++)for(let s=0;s<t;s++){let r=s/t;e.push(i[n].map((o,a)=>{let l=i[Math.max(n-1,0)][a],c=i[n+1][a],u=i[Math.min(n+2,i.length-1)][a];return o+.5*r*(c-l+r*(2*l-5*o+4*c-u+r*(3*(o-c)+u-l)))}))}return[...e,i.at(-1)]}function L0(i,t,e,n,s=12){let r=new Wi(e.map(o=>St(...o)));zt(i,new lo(r,s,n,6,!1),t)}function Ri(i){return[...i.slice(1).reverse().map(([t,e,n])=>[-t,e,n]),...i]}function U0(i,t,e=[]){let n=new Zt,s=new Zt,r=[2,5,8,11].includes(i),o=[1,4,7,10].includes(i),a=(_,v=.58,M=.09)=>new Xe({color:_,roughness:v,metalness:M}),l=a(i===3?[11822901,4729116,15850412][e[6]||0]:[11363392,2839417,5718834,0,8870209,2505802,7813941,4611673,3167329,8992840,7426361,5458805][i]),c=a(1448997),u=a(2698808,.82),f=a(856602),m=a(15589565),d=a(t,.3,.43),g=a(12569039,.25,.74),x=new Kt({color:7600109}),p=new Kt({color:16756278}),h=(..._)=>$(n,..._),b=(_,v,M,w,T,S,E)=>zt(_,new Ie(S,E,7,32),v,M,w,T);h(f,0,.038,0,1.51,.066,1.58,.025);for(let _ of[-1,1]){let v=_*.387;h(c,v,.139,.23,.56,.153,.576,.061),h(l,v,.23,.184,.508,.125,.526,.059).rotation.x=.11,h(c,v,.539,.44,.515,.776,.124,.057).rotation.x=.153,h(l,v,.546,.364,.44,.608,.124,.061).rotation.x=.153,h(l,v,.923,.478,.319,.226,.149,.06).rotation.x=.155,h(f,v,.792,.467,.202,.071,.091,.02);for(let M of[-1,1]){let w=v+M*.218;h(u,w,.573,.302,.12,.574,.212,.058).rotation.x=.15,h(u,w,.268,.165,.125,.176,.54,.054),h(m,v+M*.154,.536,.292,.005,.48,.006).rotation.x=.15,h(m,v+M*.144,.264,.139,.005,.016,.39).rotation.x=.11,h(g,v+.084*M,.819,.479,.018,.122,.021),h(f,v+M*.084,.71,.328,.098,.052,.05,.019),(r||o)&&(h(d,v+M*.091,.508,.265,.05,.42,.017,.006).rotation.x=.17,h(g,v+M*.091,.59,.269,.063,.054,.02,.007))}for(let M=0;M<7;M++){let w=.368+M*.044;h(l,v,w,.299+(w-.54)*.15,.29,.039,.026,.008)}h(d,v,.916,.396,.122,.021,.009),h(c,_*.744,.35,.014,.065,.61,1.48,.032),h(l,_*.704,.48,.033,.036,.19,1.08,.015),h(g,_*.682,.532,-.054,.024,.021,.17),h(u,_*.669,.379,.031,.111,.073,.606,.032),h(d,_*.695,.611,0,.023,.013,1.21),h(p,_*.175,.328,.249,.025,.047,.073)}h(c,0,.235,-.032,.217,.317,1.18,.056),h(l,0,.402,.223,.191,.092,.382,.036),h(g,0,.394,-.137,.155,.016,.245,.008),h(f,0,.406,-.144,.111,.018,.185,.008),h(g,0,.467,-.115,.018,.14,.023),h(c,0,.53,-.115,.064,.056,.078,.022),h(g,.083,.448,.001,.019,.023,.207,.009).rotation.x=-.17,h(u,-.401,.079,-.434,.574,.015,.61,.006),h(f,-.401,.085,-.438,.554,.017,.591,.006);for(let _=-8;_<=8;_++)h(u,-.4+_*.03,.096,-.432,.011,.007,.526);h(g,-.628,.173,-.604,.092,.193,.019,.009).rotation.x=-.28;for(let _=-2;_<=2;_++)h(f,-.628,.171+_*.026,-.588-_*.007,.073,.013,.008).rotation.x=-.28;h(x,-.4,.43,-.701,.49,.007,.008);let y=[-.47,-.308].map((_,v)=>{let M=new Zt;M.position.set(_,.328,-.655),n.add(M),$(M,c,0,-.061,0,.021,.154,.022),$(M,g,0,-.15,.02,v?.069:.103,v?.154:.11,.025,.01);for(let w=-2;w<=2;w++)$(M,f,0,-.15+w*.018,.034,v?.048:.082,.006,.004);for(let w of[-1,1])for(let T of[-1,1])$(M,u,w*(v?.023:.039),-.15+T*(v?.065:.044),.034,.007,.007,.004);return Ae(M),M});h(c,0,.641,-.605,1.39,.24,.304,.068),h(u,0,.763,-.637,1.41,.132,.296,.052),h(d,0,.634,-.446,1.345,.018,.011),h(f,0,.661,-.433,.278,.163,.032,.014);for(let _=0;_<11;_++)h(_>8?p:x,(_-5)*.02,.654,-.415,.013,.046+.036*Math.sin(.76*_),.005);for(let _=0;_<3;_++)b(n,g,-.072+_*.072,.545,-.419,.023,.006);for(let _ of[-1,1]){h(f,_*.598,.681,-.448,.15,.067,.03,.014);for(let v=-1;v<2;v++)h(g,_*.598,.68+.016*v,-.429,.136,.004,.005);b(n,g,-.386+_*.079,.714,-.432,.065,.006),b(n,x,-.386+_*.079,.714,-.426,.05,.002);for(let v=0;v<15;v++){let M=.68+v*.35;h(m,-.386+_*.079+.056*Math.sin(M),.714-.056*Math.cos(M),-.42,.002,.008,.004).rotation.z=M}h(p,-.386+_*.079,.721,-.42,.004,.055,.005).rotation.z=-.62}b(n,p,-.245,.619,-.429,.019,.003),h(f,-.245,.619,-.431,.024,.024,.009,.004),h(p,-.245,.619,-.424,.016,.004,.003);for(let _=0;_<4;_++)h(g,.315+_*.043,.597,-.442,.03,.017,.022,.004);jt(n,u,St(-.386,.6,-.49),St(-.386,.685,-.244),.051),s.position.set(-.386,.69,-.24),s.rotation.x=-.22,n.add(s),b(s,u,0,0,0,.173,.022),b(s,m,0,0,.018,.17,.002);for(let _ of[0,Math.PI,Math.PI*1.5]){let v=Math.cos(_),M=Math.sin(_);$(s,g,v*.098,M*.098,0,.138,.031,.024,.009).rotation.z=_}$(s,u,0,0,.017,.131,.102,.048,.022),$(s,d,0,.17,0,.019,.044,.047,.006),$(s,d,0,.004,.042,.044,.014,.005);for(let _ of[-1,1])for(let v=-1;v<=1;v++)$(s,f,_*(.089+.016*v),0,.016,.011,.014,.008);return Ae(s),Ae(n),n.name="Passenger cell",n.scale.set(r?.77:1,[.965,1.126,.86,.93,1.235,.805,1.012,1.161,.821,1.035,1.248,.848][i],.92),n.position.y=[.221,.29,.18,.185,.383,.176,.215,.294,.166,.222,.35,.164][i],{root:n,move(_){s.rotation.z=-_.turn*1.28,y[0].rotation.x=_.brake?.36:.06,y[1].rotation.x=.07+_.throttle*.34}}}function N0(i,t,e,n){let s=new Si,r=new ze(46,n,.015,22),o=t.cabin.clone();if(o.visible=!0,o.position.set(0,0,0),o.scale.set(1,1,1),s.background=new Dt(858409),e===0){let d=new Oe(new vn(1.31,1.38,.086,64),new Xe({color:1452608,roughness:.4}));d.position.y=-.048,s.add(d);let g=new Oe(new Ie(1.318,.007,5,80),new Kt({color:5226414}));g.rotation.x=Math.PI/2,g.position.y=-.02,s.add(g)}let a=new wi(16772567,3.3);a.position.set(2,4,-2);let l=new wi(12376575,2.2);l.position.set(-2,2,3),s.add(o,a,l,new ls(15398399,8951726,1.45));let[c,u,f]=[[[1.74,2.7,-1.18],[0,.45,0],43],[[.06,1.09,-.524],[0,.626,.377],87],[[-.38,.262,-.031],[-.443,.19,-.62],43],[[-.246,.985,.241],[-.188,.656,-.385],76]][e],m=St(...u);r.position.set(...c),e===0&&r.position.sub(m).multiplyScalar(Math.max(1,1.04/n)).add(m),r.fov=e===0?f:Math.min(139,2*ni.radToDeg(Math.atan(Math.tan(ni.degToRad(f/2))*Math.max(1,1/n)))),r.updateProjectionMatrix(),r.lookAt(m),i.setScissorTest(!1),i.setViewport(0,0,innerWidth,innerHeight),i.render(s,r);for(let d of s.children)d.isMesh&&(d.geometry.dispose(),d.material.dispose())}var F0={alps:[158,292],mesa:[165,313],redgum:[172,342]};function B0(i,t){let e=F0[i.scene];if(!e)return 0;let n=t%i.length;return Math.max(0,Math.min(1,(n-e[0])/16,(e[1]-n)/16))}function O0(i,t,e,n){let s=new Zt,r=new Zt;i.add(s,r);let o=(v,M=!1)=>M?new Kt({color:v}):new nn({color:v,side:oe}),a=o(1255741),l=o(360072),c=o(2181472),u=o(6583685),f=o(7897994),m=o(12895422),d=o(16251103,!0),g=o(16758825,!0),x=o(4653028,!0),p=o(15284274,!0);function h(v,M,w,T,S,E,R,C){let U=$(v,M,...t(w,T,S).toArray(),E,R,C);return U.quaternion.copy(e(w).q),U}function b(v,M,w,T,S,E,R,C){let U=document.createElement("canvas");U.width=512,U.height=128;let D=U.getContext("2d");D.fillStyle="#0a2031",D.fillRect(0,0,512,128),D.fillStyle="#ffca32",D.fillRect(0,116,512,12),D.font="900 italic 75px Arial",D.textAlign="center",D.fillText(E,256,88,488);let L=new We(U);L.colorSpace=Te;let N=zt(v,new de(R,C),new Kt({map:L,side:oe}),...t(M,w,T).toArray());N.quaternion.copy(e(M).q),N.rotateY(S)}for(let v=-82;v<-17;v++)h(s,l,v+.5,4.62,.015,3.73,.021,1.12),h(s,d,v+.5,2.42,.032,.104,.029,1.15),h(s,v%6<-2?a:m,v+.5,2.71,.24,.29,.47,1.14),h(s,v%4?u:x,v+.5,2.71,.494,.31,.043,1.15),v%4===0&&h(s,d,v,6.24,.049,.133,.021,2.2);for(let v=-106;v<-82;v+=4)h(s,g,v,2.54,.043,.18,.05,2);for(let v of[-93,-71,-58,-22])for(let M of[-1,1])h(s,d,v,4.67+M*.4,.063,.19,.04,1.36).rotateY(M*.72);for(let v=0;v<7;v++){let M=-74+v*8;h(r,a,M,9.28,.33,3.77,2.78,7.88),h(r,u,M,9.28,3.3,3.72,3.4,7.9),h(r,c,M,7.38,4.47,.18,1.26,7.7),h(r,a,M,8.2,5.26,3.23,.22,8.04),h(r,m,M,7.15,3.72,.58,.34,7.91),h(r,v%2?l:a,M,7.28,3.04,.26,.98,7.78);for(let w=-3;w<=3;w++)h(r,m,M+w,7.24,4.51,.09,1.23,.074),h(r,u,M+w,7.34,1.41,.14,2.1,.915);h(r,x,M,7.17,2.42,.14,.06,6.97),h(r,a,M-3.64,7.16,1.2,.32,2.6,.48),h(r,g,M-3.64,6.97,.66,.071,.94,.45)}Ae(r),Ae(s);for(let v=0;v<7;v++)b(r,-74+v*8,7.125,3.02,-Math.PI/2,"BOX  0"+(7-v),3.46,.79);for(let[v,M]of[[-82,"PIT   50"],[-17,"EXIT \u2196"]])h(s,a,v,6.62,2.26,.18,4.58,.19),h(s,a,v,4.72,4.5,4.1,.23,.35),b(s,v,4.65,3.93,0,M,3.48,.95);let y=n.scene==="redgum"?n.gaps:n.scene==="dock"?n.gaps.slice(1,2):[];for(let[v,M]of y){let w=new Zt,T=n.scene==="redgum"?o(10962466):l;i.add(w);let S=Math.ceil((M-v)/9),E=(M-v)/S;for(let R=0;R<=S;R++){let C=v+R*E;h(w,T,C,0,7.23,16.5,.52,.46);for(let U of[-1,1]){let D=U*7.94;if(h(w,T,C,D,3.15,.47,8.25,.51),h(w,u,C,D,.28,.62,1.63,.71),h(w,x,C,D*.86,6.92,.73,.11,.36),R===S)continue;let L=(N,G,F,q)=>jt(w,N,t(C,D,G),t(C+E,D,F),q);L(u,.69,.69,.18),L(T,7.19,7.19,.31),L(T,R%2?.5:7.2,R%2?7.2:.5,.24),jt(w,u,t(C,D,7.21),t(C+E,-D,7.21),.091)}}Ae(w)}let _=F0[n.scene];if(_){let v=new Zt;i.add(v);let[M,w]=_;for(let T=M;T<w;T+=2){for(let S of[-1,1])h(v,f,T,S*7.99,2.46,.89,5.64,2.68),h(v,a,T,S*7.5,1.47,.16,.69,2.72),h(v,T%8===0?g:m,T,S*7.39,1.59,.09,.13,2.76),h(v,f,T,S*6.75,5.47,2.94,.66,2.72).rotateZ(-S*.68),T%8===0&&(h(v,d,T,S*4.95,6.04,.39,.18,3.42),h(v,u,T,S*7.44,3.21,.14,2.68,.28));h(v,a,T,0,6.42,11.96,.64,2.85)}for(let T of[M-1,w-1]){h(v,f,T,0,7.35,18.5,1.98,1);for(let S of[-1,1])h(v,m,T,S*8.36,3.5,1.4,7,1.05)}for(let T of[-1,1])h(v,x,M-1.63,T*4.86,6.92,1.19,.24,.08);Ae(v),b(v,M-1.64,0,7.25,0,n.name.toUpperCase(),7.24,1.33)}return v=>{s.visible=v}}function k0(i,t,e){let n=new Zt,s=new Zt;i.add(n),n.add(s),n.visible=!1,n.position.copy(t),n.quaternion.copy(e);let r=x=>new Xe({color:x,roughness:.39,metalness:.34}),o=r(1713200),a=r(12504019),l=r(16756248),c=new Kt({color:6356939}),u=r(1119003);for(let x of[-1,1]){$(n,l,x*1.57,.035,0,.095,.03,6.5),$(n,l,0,.035,x*3.22,3.24,.03,.105);for(let p=0;p<7;p++)$(n,o,x*1.57,.055,p*.92-2.8,.102,.025,.41).rotation.y=.12;for(let p of[-1.32,1.32])$(s,o,x*1.05,.087,p,.7,.16,.32,.03),$(s,l,x*.83,.2,p,.3,.36,.23,.03),$(s,a,x*.83,.4,p,.17,.19,.14,.01)}for(let x of[-2.8,2.8])$(n,l,1.84,1.61,x,.12,3.28,.12),$(n,o,1.84,.47,x,.25,.88,.25,.05),$(n,c,1.84,2.07,x,.14,.8,.14),$(n,o,.37,3.24,x,3.14,.16,.18),$(n,c,.37,3.14,x,2.96,.04,.14),jt(n,a,St(1.84,2.52,x),St(.89,3.24,x),.044);$(n,o,1.84,3.24,0,.19,.22,5.6),$(n,l,1.84,3.38,0,.14,.09,5.6);for(let x=0;x<3;x++)zt(n,new Ie(.29,.121,9,32),u,1.9,.17+x*.245,-1.92).rotation.x=1.571;$(n,o,1.88,.63,1.74,.52,1.25,1.35,.04);for(let x=0;x<5;x++)$(n,l,1.608,.27+x*.203,1.74,.04,.176,1.25),$(n,a,1.58,.302+x*.203,1.74,.04,.022,.8);$(n,o,2.04,1.31,0,.12,2.6,5.56);for(let x=-8;x<=8;x++)$(n,a,1.964,1.29,x*.31,.042,2.51,.028);$(n,l,1.924,.61,0,.072,.117,5.58),$(n,l,1.926,2.26,0,.072,.117,5.58),$(n,o,1.89,2.81,0,.17,.74,5.58);for(let x of[-1,1])for(let p=0;p<3;p++)$(n,l,1.78,2.81,x*(1.81+p*.29),.06,.45,.14).rotation.x=-.32;Ae(n),Ae(s);let f=document.createElement("canvas");f.width=768,f.height=128;let m=f.getContext("2d");m.fillStyle="#102338",m.fillRect(0,0,768,128),m.fillStyle="#ffcd43",m.font="italic 900 78px Arial",m.textAlign="center",m.fillText("COASTLINE GP",384,94);let d=new We(f);d.colorSpace=Te;let g=zt(n,new de(3.42,.57),new Kt({map:d}),1.79,2.8,0);return g.rotation.y=-Math.PI/2,(x,p)=>{let h=x.pit;n.visible=!p&&!!h&&(h.phase==="in"||h.phase==="service"||h.exit>0||h.phase==="booked"&&h.target-x.d<250),s.visible=h?.phase==="service",s.scale.y=s.visible?.23+.77*z0(h.remaining):1}}var z0=i=>Math.min(1,(5-i)*1.6,i*1.65);function V0(i,t){var n;let e=t.pit?.phase==="service"?t.pit.remaining:0;e&&(i.root.position.y+=z0(e)*.25);for(let s of i.wheels){let r=(n=s.userData).mount??(n.mount=s.position.x),o=Math.max(0,1-Math.abs(e-2.65)/1.4);s.position.x=r+Math.sign(r)*.62*Math.sin(o*1.57),s.visible=!(e>2.41&&e<2.86)}}function G0(i,t){let n=new He(new Float32Array(17280),3).setUsage(So),s=new le;s.setAttribute("position",n);let r=new Kt({color:1249562,transparent:!0,opacity:.49,depthWrite:!1,side:oe,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),o=new Oe(s,r);o.frustumCulled=!1,o.renderOrder=2,i.add(o);let a,l,c;function u(){a=l=0,c=[],s.setDrawRange(0,0)}u();function f(m,d,g){let x=a;m.forEach((p,h)=>{if(p.done||p.v<7||!p.gear.sliding&&!(p.brake&&p.slip>.1)&&p.slip<.42){c[h]=null;return}let b=d[h].wheels.find(T=>T.position.z>0).position,y=-p.gear.yaw-p.dx*.019,_=p.x+Math.sin(y)*b.z,v=p.d-b.z*Math.cos(y),M=[-1,1].map(T=>{let S=T*Math.abs(b.x),E=_+S*Math.cos(y),R=v+S*Math.sin(y);return[t(R,E-.119,.029),t(R,E+.119,.029)]}),w=c[h];if(w&&p.d-w.d<21)for(let T=0;T<2;T++){let[S,E]=w.strip[T],[R,C]=M[T],U=a*6;for(let D of[S,E,R,E,C,R])n.setXYZ(U++,D.x,D.y,D.z);a=(a+1)%960,l=Math.min(960,l+1)}c[h]={d:p.d,strip:M}}),x!==a&&(n.needsUpdate=!0,s.setDrawRange(0,l*6)),r.opacity=g==="Rain"?.21:.48}return{update:f,reset:u}}function H0(i,t,e,n,s,r,o,a,l,c){let u=o(1779249),f=o(15785919),m=o(7684395),d=s*.5,g=(x,p,h,b,y,_,v)=>$(i,v,x,p,d+h,b,y,_);for(let x of[-1,1]){let p=x*(e/2-.16);g(p,n*.49,.17,.12,n,.17,u);for(let h of[r*.44,r+.48,n-.63])g(p,h,.16,.24,.07,.26,f);g(x*e*.47,r*.45,.55,.34,.64,.49,t<2?f:u),g(x*e*.47,r*.45,.813,.25,.49,.066,a)}if(t<2){let x=t?m:o(c?.scene==="span"?2066585:4157796);for(let p of[-1,0,1]){let h=p*e*.311,b=r+.5*(n*.86-r),y=n*.86-r;g(h,b,.067,e*.157,y,.11,o(t?3490384:3495271));for(let _ of[-1,0,1])g(h+_*e*.079,b,.14,.086,y,.12,f);g(h,b+.24,.14,e*.158,.084,.12,f);for(let _ of[-1,1])g(h+_*e*.108,b,.14,e*.046,y*.94,.14,x);g(h,r+.78,1.36,e*.136,.26,.36,o(10765874)),g(h,r+.97,1.36,e*.139,.19,.38,o(4481581));for(let _ of[-1,0,1])g(h+_*e*.039,r+1.061,1.46,.34,.17,.22,o(t?16763735:14889826))}for(let p of[-1,1]){let h=n+(t?.246:.111)*e;$(i,u,0,h,p*s*.24,.31,.23,s*.6+.99)}}else{$(i,o(6648186),-.18*e,n+.78,-.4,e*.37,1.39,s*.51);for(let x=0;x<4;x++)$(i,u,-e*.18,n+.39+x*.237,s*.255-.35,e*.32,.12,.16);for(let x of[-1,1]){let p=e*.274*x;g(p,r+.78,.05,e*.362,1.39,.18,u);for(let h=-2;h<=2;h++)g(p+h*e*.069,r+.78,.184,e*.058,1.08,.1,t===3&&h!==x?a:o(5398121))}if(t===3){let x=c?.scene==="prism"?l:a;for(let p of[-1,1])g(p*e*.491,n*.67,.234,.13,n*.61,.14,x);g(0,n-.46,.22,e,.09,.16,x)}else for(let x=-2;x<=2;x++)g(x*e*.185,r-.43,.74,e*.165,.51,1.43,o(x%2?12074265:15583867))}}function W0(i,t,e,n,s,r){let o=[];for(let u=0;u<e;u+=4){let f=Math.abs(s(u));f>.013&&f>=Math.abs(s(u-4))&&f>Math.abs(s(u+4))&&o.push(u)}let a=[];for(let u of o.sort((f,m)=>Math.abs(s(m))-Math.abs(s(f))))a.every(f=>Math.min(Math.abs(u-f),e-Math.abs(u-f))>172)&&a.push(u);let l=r(1778480),c=r(7831431);for(let u of[50,100]){if(!a.length)continue;let f=document.createElement("canvas");f.width=256,f.height=144;let m=f.getContext("2d");m.fillStyle="#f5f3ec",m.fillRect(0,0,256,144),m.fillStyle=u===50?"#ef5125":"#207bd0",m.fillRect(0,0,256,17),m.fillStyle="#11203b",m.textAlign="center",m.font="900 119px Arial",m.fillText(String(u),128,123);let d=new We(f);d.colorSpace=Te,d.anisotropy=4;let g=new ln(new de(1.74,.98),new Kt({map:d}),a.length),x=new Le;for(let[p,h]of a.entries()){let b=h-u,y=-Math.sign(s(h)),_=n(b,y*8.38,2.57),v=n(b-9).sub(n(b)).normalize();x.position.copy(_),x.rotation.y=Math.atan2(v.x,v.z)-y*.19,x.updateMatrix(),g.setMatrixAt(p,x.matrix);let M=$(i,l,..._.toArray(),1.86,1.11,.12);M.quaternion.copy(x.quaternion),M.translateZ(-.084),jt(i,c,n(b,y*8.38,-.12),_,.069)}t.add(g)}}function X0(i,t,e,n){let s=new ze,r=new xn(1,1);s.layers.set(2);let o=new re,a=new k,l=new k,c=e.userData.mirror={mirrorProjection:{value:o},mirrorFrame:{value:r.texture},mirrorGain:{value:0}},u=new Dt,f=0;return{dispose(){r.dispose()},render(m,d,g,x,p,h,b){let y=g.weather==="Rain";if(!((y||h)&&!p&&g.quality!=="Economy"&&b>.81)){c.mirrorGain.value=0;return}if(!x&&g.quality!=="High"&&c.mirrorGain.value>0&&++f%2)return;let v=g.quality==="High"?512:320;r.setSize(v,Math.min(592,Math.round(v/m.aspect)));let M=n(d.d),w=n(d.d+1).sub(M);a.crossVectors(n(d.d,1).sub(M),w).normalize(),m.updateMatrixWorld(),s.position.copy(m.position).sub(M).reflect(a).add(M),m.getWorldDirection(l).reflect(a),s.up.set(0,1,0).applyQuaternion(m.quaternion).reflect(a),s.lookAt(l.add(s.position)),s.projectionMatrix.copy(m.projectionMatrix),s.projectionMatrixInverse.copy(m.projectionMatrixInverse),s.updateMatrixWorld(),o.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse);let T=i.getRenderTarget(),S=i.getClearAlpha();i.getClearColor(u),i.setRenderTarget(r),i.setClearColor(0,0),i.render(t,s),i.setRenderTarget(T),i.setClearColor(u,S),c.mirrorGain.value=y?.61:.27}}}function q0(i,t){Object.assign(i.uniforms,t.userData.mirror),i.vertexShader=`uniform mat4 mirrorProjection;varying vec4 mirrorCoord;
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
    #include <opaque_fragment>`)}function dr(i,t){Object.assign(i.uniforms,t.userData.atmosphere),i.fragmentShader=`
 uniform vec3 skyTint, haze;
 uniform float wet, veil, amber, daylight;
 vec3 skyGrade(vec3 c){
   float l=dot(c,vec3(.22,.7,.08));
   c=mix(c,vec3(l),wet*.73)*skyTint;
   c+=vec3(.85,.21,.025)*amber*sqrt(l);
   c+=daylight*vec3(.15,.33,.51)*smoothstep(.012,.37,l+.05);
   return mix(c,haze,veil);
 }
 `+i.fragmentShader}function Z0(i,t,e,n,s){let r=e.material.map,o=i.children.find(x=>x.isHemisphereLight),a={color:t.color.clone(),fog:i.fog.color.clone(),density:i.fog.density},l=r.userData.atmosphere={skyTint:{value:new Dt},haze:{value:new Dt},wet:{value:0},veil:{value:0},amber:{value:0},daylight:{value:0},skyTime:{value:0}};e.material.onBeforeCompile=x=>{dr(x,r),x.fragmentShader=`
      uniform float skyTime;
      float skyHash(vec2 k){return fract(sin(dot(k,vec2(48.91,9.131)))*7431.71);}
      float skyMist(vec2 st){
        vec2 h=floor(st),t=fract(st);t=t*t*(3.-2.*t);
        return mix(mix(skyHash(h),skyHash(h+vec2(1,0)),t.x),
          mix(skyHash(h+vec2(0,1)),skyHash(h+vec2(1)),t.x),t.y);
      }
    `+x.fragmentShader,x.fragmentShader=x.fragmentShader.replace("#include <opaque_fragment>",`
        vec2 cloudUV=vec2(cos(vMapUv.x*6.283),sin(vMapUv.x*6.283))*2.1/max(.085,vMapUv.y-.49);
        cloudUV+=vec2(.073,.017)*skyTime;
        float vapor=skyMist(cloudUV)*.57+skyMist(cloudUV*2.4)*.29+skyMist(cloudUV*5.1)*.14;
        float band=smoothstep(.572,.68,vMapUv.y)*smoothstep(.14,.54,outgoingLight.b+.28*amber);
        outgoingLight=skyGrade(mix(outgoingLight,vec3(.94,.94,.95),band*.43*smoothstep(.46,.82,vapor)));
        #include <opaque_fragment>`)};let c;function u(){return[t.color,o.color,o.groundColor,i.fog.color,l.skyTint.value,l.haze.value].map(x=>x.clone()).concat([t.intensity,o.intensity,i.environmentIntensity,i.fog.density,s.roughness,l.wet.value,l.amber.value,l.daylight.value,l.veil.value])}let f=(x,p,h)=>x.map((b,y)=>y<6?b.clone().lerp(p[y],h):b+(p[y]-b)*h);function m(x){[t.color,o.color,o.groundColor,i.fog.color,l.skyTint.value,l.haze.value].forEach((p,h)=>p.copy(x[h])),[t.intensity,o.intensity,i.environmentIntensity,i.fog.density,s.roughness,l.wet.value,l.amber.value,l.daylight.value,l.veil.value]=x.slice(6)}let d,g;return function x({time:p,weather:h,front:b},y=0){if(b){let{event:D,mix:L,sun:N}=b;d!==D&&(d=D,g=[D.time,D.finish].flatMap(q=>[D.weather,D.front].map(et=>{let ut=x({time:q,weather:et},y);return[u(),ut]}))),c=null,l.skyTime.value=y;let G=q=>f(g[q][0],g[q+1][0],L);m(f(G(0),G(2),N));let F=q=>g[q][1]*(1-L)+g[q+1][1]*L;return F(0)*(1-N)+F(2)*N}l.skyTime.value=y;let _=n===3,v=p==="Night"||p==="Circuit"&&_,M=h==="Rain",w=h==="Dust",T=h==="Mist",S=p==="Sunset",E=v?1:M?.68:S||T?.39:0,R=p+h;if(R===c)return E;c=R,l.wet.value=+M,l.amber.value=S?_?.94:.54:0,l.daylight.value=_&&!v?1:0,l.veil.value=T?.91:w?.48:M?.39:0;let C=l.skyTint.value;C.set(v?_?16777215:4347788:S?16159352:16777215),M&&C.multiplyScalar(.64),_&&!v&&C.multiplyScalar(2.15),t.color.copy(a.color),p!=="Circuit"&&t.color.set(v?10337535:S?16755561:16774367),(M||T)&&t.color.lerp(new Dt(13822463),.72),t.intensity=(v?1.22:S?3.09:3.44)*(M?.49:T?.61:1),o.color.set(v?9018108:S?16762010:15070463),o.groundColor.set(v?5584995:13350560),o.intensity=v?_?1.22:.82:M?1.84:1.22,i.environmentIntensity=v?_?1.04:.51:M?1.05:1.59;let U=i.fog;return U.color.copy(a.fog),p!=="Circuit"&&U.color.set(v?1648975:S?16358518:12048098),(w||T||M)&&U.color.set(w?13998436:T?14016491:8821933).multiplyScalar(v?.115:1),l.haze.value.copy(U.color),U.density=T?.019:w?.0105:M?.008:a.density,s.roughness=M?.22:_?.27:.83,E}}function Y0(i,t){let e=new mo,n=new de(1,1);e.index=n.index,e.setAttribute("position",n.attributes.position);let s=new Float32Array(i*4);for(let a=0;a<s.length;a++)s[a]=Math.random();e.setAttribute("seed",new Hi(s,4));let r=new $e({transparent:!0,depthWrite:!1,side:oe,forceSinglePass:!0,uniforms:{seconds:{value:0},speed:{value:0},tint:{value:new Dt},opacity:{value:0}},vertexShader:`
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
    }`}),o=new Oe(e,r);return o.frustumCulled=!1,o.renderOrder=t?80:60,o}function $0(i,t){let e=Y0(4100,!0),n=Array.from({length:4},()=>Y0(108,!1));i.add(e,...n);let s=new Float32Array(144),r=new le,o=new He(s,3);r.setAttribute("position",o);let a=new Qr(r,new nr({color:16765817,transparent:!0,depthWrite:!1,blending:Ei}));return a.frustumCulled=!1,i.add(a),(l,c,u,f,m,d,g)=>{let x=u.weather==="Rain",p=u.weather==="Dust",h=g.gear.shock;if(a.visible=!f&&u.motion&&h>.025&&u.camera!=="Cockpit",a.visible){let v=g.gear.zone,M=c[l.indexOf(g)].root;a.position.copy(M.position),a.quaternion.copy(M.quaternion),a.material.opacity=Math.min(1,h*2.8);for(let w=0;w<24;w++){let T=w*2.4,S=(m*4+w*.618)%1;for(let E=0;E<2;E++){let R=S+.07*E,C=v<2?.76*Math.sin(T):v===3?1.09:-1.09;o.setXYZ(2*w+E,C+R*.85*Math.cos(T),Math.max(.1,.34+R*(1.2+Math.sin(T))-1.6*R*R),(v===0?-2.1:v===1?2.1:0)+R*(2.72+.88*Math.sin(T)))}}o.needsUpdate=!0}let b={Economy:.32,Balanced:.68,High:1,Auto:.78}[u.quality],y=(v,M,w,T,S)=>{v.geometry.instanceCount=Math.round(M*b);let E=v.material.uniforms;E.seconds.value=m,E.speed.value=w,E.tint.value.set(T),E.opacity.value=S},_=u.front?.rain??Number(x);e.visible=_>.015,e.visible&&y(e,4100*_,g.v/65,14808319,(d?.49:.68)*Math.sqrt(_)),n.forEach((v,M)=>{let w=l[M],T=w&&!x&&!p&&(w.gear.sliding||w.slip>.41||w.tyres.rotor>460&&w.brake),S=w?.gear.shock||0;v.visible=!!w&&!f&&c[M].root.visible&&w.v>4&&(S>.18||T||x||p||Math.abs(w.x)>5.21||t===2&&w.brake),v.visible&&(v.position.copy(c[M].root.position),v.quaternion.copy(c[M].root.quaternion),y(v,108,w.v/65,S>.18?16757850:T?13159377:x?14478079:t===2||p?14129504:13218188,(T?Math.min(.49,.09+w.slip*.29+Math.abs(w.gear.yaw)):Math.min(.27,w.v*.005))*(d?.69:1)))})}}function J0(i){let t={clock:{value:0},wetness:{value:0},a:{value:1},blade:{value:0},pivot:{value:0},radius:{value:1}},e=new $e({uniforms:t,transparent:!0,depthWrite:!1,vertexShader:`varying vec2 st;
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
 }`}),n=zt(i,new de(2,2),e,0,0,-1.02);return n.renderOrder=95,(s,r,o,a,l)=>{let c=r.front?.rain??+(r.weather==="Rain");n.visible=s.car!==3&&c>.015,n.scale.set(a*1.02,1.02,1),t.a.value=a,t.wetness.value=c,t.clock.value=o,t.blade.value=l.visible?1:0,t.pivot.value=l.position.x,t.radius.value=l.scale.x*1.086}}function K0(i){let t=document.createElement("canvas");t.width=960,t.height=300;let e=t.getContext("2d"),n=new We(t);n.colorSpace=Te,n.minFilter=dn,n.generateMipmaps=!1;let s=zt(i,new de(.78,.244),new Kt({map:n,fog:!1}),0,-.517,-.853),r=["#ff6847","#62ccff","#f6c643","#f8af7c","#ffb849","#4fffff","#ff7840","#b0fa7a","#5af8e1","#ff86ad","#ffdb47","#cbb8ff"];function o(c,u,f,m,d="#f5f9ff"){e.font="bold "+m+"px Arial",e.fillStyle=d,e.fillText(f,c,u)}function a(c,u,f,m,d){e.save(),e.translate(c,150);let g=h=>(.76+1.48*h)*Math.PI;function x(h,b,y,_=0,v=1){e.strokeStyle=y,e.lineWidth=b,e.beginPath(),e.arc(0,0,h,g(_),g(v)),e.stroke()}x(127,4,"#5a6974"),x(118,9,"#273746"),x(118,9,d,0,Math.min(1,u)),x(125,7,"#ff4930",.84,1);let p=f===10?50:40;for(let h=0;h<=p;h++){let b=g(h/p),y=Math.cos(b),_=Math.sin(b);e.lineWidth=h%5?2:5,e.strokeStyle=h>p*.84?"#ff6657":"#dcf5ff",e.beginPath(),e.moveTo(110*y,110*_),e.lineTo((h%5?103:95)*y,(h%5?103:95)*_),e.stroke(),h%5||o(77*y,77*_+8,Math.round(f*h/p*10)/10,21)}o(0,95,m,21,"#93adbe"),e.rotate(g(Math.min(1,u))),e.fillStyle="#ff4b27",e.beginPath(),e.moveTo(-19,-6),e.lineTo(111,0),e.lineTo(-19,6),e.fill(),e.fillStyle="#9aaab3",e.beginPath(),e.arc(0,0,12,0,7),e.fill(),e.restore()}let l;return(c,u,f,m,d)=>{s.scale.setScalar(u);let g=Math.round(c.v*3.6),x=r[c.car],p=[g,Math.floor(c.tyres.temperature),Math.floor(c.tyres.rotor),Math.round(c.gear.damage*100),c.car,m,Math.round(f/50),c.brake,c.gear.sliding,c.boost>0].join("-");if(p===l)return;l=p;let h=e.createLinearGradient(0,0,0,300);h.addColorStop(0,"#233344"),h.addColorStop(.55,"#08121e"),h.addColorStop(1,"#03060b"),e.fillStyle=h,e.fillRect(0,0,960,300),e.textAlign="center";let b=[2,5,8,11].includes(c.car),y=[1,4,7,10].includes(c.car);if(b){for(let[_,v,M,w]of[[153,f,d,"ENGINE RPM"],[807,Math.floor(c.tyres.temperature)+"\xB0",c.tyres.temperature/125,"TYRE TEMP"]]){o(_,79,w,30,x),o(_,166,v,64);for(let T=0;T<16;T++)e.fillStyle=T<M*16?T>13?"#ff6040":x:"#223f52",e.fillRect(_-111+T*14,200,10,32)}o(801,271,"BRAKES "+Math.round(c.tyres.rotor)+"\xB0",23),o(153,271,"BODY "+Math.round(100-100*c.gear.damage)+"%",23)}else a(158,f/1e4,10,"RPM \xD7 1000",x),y?(o(802,65,"TYRES",27,x),o(802,132,Math.floor(c.tyres.temperature)+"\xB0C",53),o(802,191,"BRAKES",27,x),o(802,252,Math.floor(c.tyres.rotor)+"\xB0C",53)):a(802,g/240,240,"KM/H",x);o(480,48,Ze[c.car].name.toUpperCase(),30,x);for(let _=0;_<24;_++)e.fillStyle=_>d*24?"#2e4053":_>19?"#ff4932":_>15?"#ffc400":x,e.fillRect(312+_*14,63,11,12);o(438,191,g,127),o(591,183,m,86,x),o(435,229,"KM/H",26),o(589,224,"GEAR",23),o(480,275,c.gear.sliding?"DRIFT":c.brake?"BRAKE":c.boost?"BOOST":f+" RPM",26,c.brake?"#ff7c44":x),n.needsUpdate=!0}}function j0(i){let t=new ze(27,4,.16,360),e=new xn(352,88),n=new Zt;i.add(n),n.position.set(.16,.77,-.977);let s=new Kt({color:658451,fog:!1});$(n,s,0,.15,-.021,.06,.21,.065),$(n,s,0,0,0,.68,.195,.051,.022);let r=new de(.626,.156),o=r.attributes.uv;for(let l=0;l<o.count;l++)o.setX(l,1-o.getX(l));let a=new Kt({map:e.texture,fog:!1});return zt(n,r,a,0,0,.029),{render(l,c,u,f,m){if(n.visible=m,!m)return;t.position.copy(f(u.d-1.6,u.x,1.48)),t.lookAt(f(u.d-15,u.x*.94,1.03));let d=l.getRenderTarget();i.visible=!1,l.setRenderTarget(e),l.render(c,t),l.setRenderTarget(d),i.visible=!0},dispose(){e.dispose()}}}function Q0(i){let t=new Zt,e=new Zt,n=new Zt;i.add(t),t.add(e,n);let s=v=>new Kt({color:v,fog:!1}),r=new Xe({color:1581872,roughness:.67,fog:!1}),o=s(3423824),a=new Xe({color:9740461,metalness:.73,roughness:.28,fog:!1}),l=s(16767298),c=s(263954),u=s(16777215),f=[-1,1].map(v=>{let M=new Zt;return t.add(M),$(M,r,0,0,0,.133,2.6,.12,.035),$(M,o,-v*.069,0,0,.012,2.6,.04),M.rotation.z=v*.25,M}),m=$(t,r,0,.97,-1,8,.16,.08,.035);$(n,r,0,-.88,-1.03,9,.56,.26,.097),$(n,o,0,-.647,-.924,9,.029,.03),$(n,u,0,-.712,-.9,9,.018,.04),$(n,c,0,-.614,-.992,.93,.32,.19,.09),$(n,o,0,-.609,-.924,.806,.266,.097,.044);for(let v of[-1,1]){$(n,c,.83*v,-.74,-.898,.49,.135,.06,.029);for(let M=0;M<4;M++)$(n,o,.83*v,-.697-.026*M,-.864,.446,.012,.011);$(n,a,.856*v,-.735,-.858,.046,.055,.012)}for(let v of[-1,1]){for(let M=0;M<31;M++)$(n,a,v*(.49+M*.026),-.677,-.888,.016,.003,.004);$(n,a,v*.321,-.77,-.825,.103,.237,.032,.015).rotation.z=v*.29,$(n,c,v*.321,-.748,-.8,.046,.008,.003),v>0&&$(n,c,v*.321,-.748,-.8,.008,.046,.003)}$(n,c,0,-.539,-.921,.871,.322,.105,.046),$(n,a,0,-.541,-.872,.809,.273,.015,.007);let d=new Xe({color:1645603,roughness:.74});for(let v of[-1,1]){for(let M=0;M<22;M++)$(n,l,v*(.49+.031*M),-.675,-.915,.018,.0024,.003);for(let M=0;M<5;M++){let w=v*(.56+M*.051);$(n,d,w,-.838,-.841,.043,.044,.018,.005),$(n,M===0?l:a,w,-.835,-.83,.019,.004,.003)}$(n,a,v*.337,-.683,-.784,.063,.167,.027,.012).rotation.z=-v*.21,$(n,u,v*.337,-.676,-.768,.031,.006,.006),v>0&&$(n,u,.337,-.676,-.768,.006,.031,.006)}let g=[];for(let v of[-1,1]){let M=new Zt;t.add(M),g.push(M),M.position.set(v*.652,-.715,-.829),zt(M,new vn(.076,.076,.018,32),c).rotation.x=Math.PI/2,zt(M,new Ie(.078,.007,6,32),a,0,0,.011);for(let w=0;w<11;w++){let T=6.283*w/11;$(M,o,.041*Math.cos(T),.041*Math.sin(T),.012,.068,.008,.01).rotation.z=T+.43}zt(M,new Ie(.016,.005,5,20),l,0,0,.02),Ae(M)}Ae(n);let x=(v,M,w,T)=>zt(e,new Ie(M,w,12,72),v,0,0,T);x(c,.344,.051,0),x(o,.343,.041,.012),x(r,.342,.039,.018),x(a,.307,.004,.026),$(e,l,0,.341,.017,.026,.088,.092,.009);for(let v of[-1,1]){$(e,o,v*.18,.019,0,.306,.109,.044,.018).rotation.z=v*.11,$(e,a,v*.186,.057,.024,.29,.013,.01).rotation.z=v*.11;for(let M=0;M<3;M++)$(e,M?c:u,v*(.151+M*.044),.011,.028,.031,.034,.012,.005)}$(e,c,0,0,.029,.27,.19,.053,.042),$(e,r,0,0,.063,.237,.155,.032,.036);for(let v of[-1,1])$(e,l,v*.023,0,.081,.022,.078,.007).rotation.z=-.38;for(let v=0;v<80;v++){let M=Math.PI*v/40;$(e,l,.312*Math.cos(M),.312*Math.sin(M),.047,.011,.002,.003).rotation.z=M+1.57}Ae(e);let p=J0(t),h=K0(t),b=j0(t),y=new Zt;return t.add(y),$(y,c,.294,0,0,.59,.018,.016),$(y,c,.767,.024,0,.63,.027,.017,.004).rotation.z=.116,$(y,o,.764,.029,.011,.56,.006,.008).rotation.z=.116,Ae(y),Object.assign((v,M,w,T)=>{if(t.visible=M,!M)return;let S=Math.tan(i.fov*Math.PI/360),E=i.aspect;t.scale.set(S,S,1);let R=Math.min(1,E*1.67),C=[1,4,7,10].includes(v.car),U=[0,3,6,9].includes(v.car);g.forEach(G=>G.visible=U||C),d.color.set(C?2831928:U?4797480:790811),e.scale.setScalar(R*(C?1.045:1)),e.position.set(0,-.559-.381*R,-.738),e.scale.y*=[2,5,8,11].includes(v.car)?.85:1,e.rotation.x=-.17,y.visible=w.weather==="Rain"&&w.motion&&v.car!==3,y.position.set(-Math.min(.39,E*.52),-.614,-1.01),y.rotation.z=.061+.88*(1-Math.cos(T*5.3)),y.scale.setScalar(Math.min(1,E*1.37)),p(v,w,T,E,y),l.color.set([15189146,7585791,16173927,16755312,16742473,5832687,13471350,13690286,9893628,16746157,16766276,13217791][v.car]),r.color.set(v.car===3?[7487527,2497819,9131833][v.kit?.[6]||0]:[3352609,1648963,1710882,7487527,3288363,1316897,4466475,2108456,1385523,4794170,3026999,2367036][v.car]),e.rotation.z=-v.turn*1.17+v.gear.yaw*1.52,u.color.set(jn[v.color]),m.visible=v.car!==3,f.forEach((G,F)=>{G.visible=E>1&&v.car!==3,G.position.set((F?1:-1)*(E-.019),0,-1)});let{rpm:D,gear:L,rev:N}=_l(v);h(v,Math.min(1,E*1.98),D,L,N)},{mirror:b})}function td(i,t,e,n,s,r,o){let a=i.aspect,l=t.car===4,c=e.camera==="Cinematic",u=t.v/65;if(["Bonnet","Cockpit"].includes(e.camera)){let x=e.camera==="Cockpit",p=[1.15,1.34,1.06,1.12,1.69,1.03,1.18,1.43,1.04,1.17,1.54,1.03][t.car],h=t.x-(x?.27:0);i.fov=Qe(64/a,62,83)+u*4,i.position.copy(n(t.d+(x?.22:t.car===1?.91:1.11),h,p+(x?.04:.08))),i.lookAt(n(t.d+10,h*.89+t.dx*.065+t.gear.yaw*5.2,p-.93)),r.valid=!1;return}let f=Qe((1.2-a)*2.6,0,2.2)+(l?.65:0);if(i.fov=Qe(Math.max(c?41:45,63/a)+u*(c?9:6.5),41,84),!c){i.position.copy(n(t.d-7.15-f,t.x*.94,2.38+f*.38)),i.lookAt(n(t.d+8,t.x*.8,.34)),r.valid=!1;return}let m=r.valid?1-Math.exp(-o*6.5):1,d=e.motion?Math.sin(t.d*.009+.54):.66,g=Qe(t.x*.85+d*Math.min(2.48,a*1.64)-t.dx*.084,-5.45,5.45);r.x+=(g-r.x)*m,r.roll+=((e.motion?Qe(s(t.d+3)*u*2.3-t.turn*.029,-.072,.072):0)-r.roll)*m,r.valid=!0,i.position.copy(n(t.d-6.68-f,r.x,(l?2.08:1.49)+f*.49+Math.abs(d)*.52)),i.lookAt(n(t.d+1.7,t.x+(t.x-r.x)*.27,.77+(l?.28:0))),i.rotateZ(r.roll)}function ed(i){let t=new Si,e=new hs(-1,1,1,-1,0,1),n={frame:{value:null},force:{value:0}},s=zt(t,new de(2,2),new $e({depthTest:!1,depthWrite:!1,uniforms:n,vertexShader:"varying vec2 p;void main(){p=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
    varying vec2 p;uniform sampler2D frame;uniform float force;
    void main(){
     vec2 v=p-vec2(.5,.53);
     vec2 stepUV=v*force*smoothstep(.27,.63,length(v));
     vec3 c=texture2D(frame,p).rgb*2.;
     for(int i=1;i<=4;i++) c+=texture2D(frame,p-stepUV*float(i)).rgb;
     gl_FragColor=vec4(c/6.,1.);
    }`})),r=new It;return{draw(o,a,l,c,u,f){if(!f.motion||f.quality==="Economy"||u.v<=31)return;let m=i.getPixelRatio(),d=Math.floor(l*m),g=Math.floor(c*m),x=n.frame.value;(!x||x.image.width!==d||x.image.height!==g)&&(x?.dispose(),x=n.frame.value=new to(d,g),x.minFilter=x.magFilter=dn),n.force.value=(u.v-31)*52e-5,i.copyFramebufferToTexture(x,r.set(Math.floor(o*m),Math.floor(a*m))),i.render(t,e)},dispose(){n.frame.value?.dispose(),s.geometry.dispose(),s.material.dispose()}}}function nd(i,t,e,n){let s=document.createElement("canvas");s.width=256,s.height=4096;let r=s.getContext("2d");r.fillStyle="white",r.fillRect(0,0,s.width,s.height);let o=2301+i,a=()=>(o=Math.imul(1664525,o)+1013904223>>>0)/4294967296;r.fillStyle="#161616";for(let[c,u,f,m]of t){let d=e(c),g=e(c,1).sub(d),x=e(c+1).sub(d).normalize(),p=n.clone().multiplyScalar(-f/n.y),h=u+p.dot(g),b=c+p.dot(x);if(!(Math.abs(h)>7+m))for(let y=0;y<32;y++){let _=a()*6.283,v=m*Math.sqrt(a()),M=h+Math.cos(_)*v,w=b+Math.sin(_)*v;if(!(Math.abs(M)>8))for(let T=0;T<65;T++){let S=M+(a()+a()-1)*1.65,R=1-(w+(a()+a()-1)*1.75+Vt)%Vt/Vt;r.globalAlpha=.18+a()*.42,r.beginPath(),r.ellipse((S/14+.5)*s.width,R*s.height,1+a()*3,.18+a()*.5,0,0,2*Math.PI),r.fill()}}}let l=new We(s);return l.wrapT=Gi,l}function id(i,t,e,n,s,r){e.forEach((o,a)=>{let l=i[a];if(!l||!t[a].root.visible||r){o.set(100,0,0,0);return}let c=s(l.d),u=s(l.d,1).sub(c),f=s(l.d+1).sub(c).normalize(),m=[1.14,1.28,1.01,1.05,1.56,.94,1.17,1.42,.98,1.16,1.5,1.01][l.car]+(l.suspension?.heave??0);o.set(l.x,l.d,-n.dot(u)*m/n.y,-n.dot(f)*m/n.y)})}function sd(i,t,e){i.uniforms.footprints={value:t.userData.shadows},i.uniforms.canopy={value:t.userData.canopy},i.uniforms.breeze=t.userData.clock,i.fragmentShader=`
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
      #include <opaque_fragment>`)}function Xc(i,t,e=!1){let n=new Xe({color:i,side:oe,metalness:e?.73:.04,roughness:e?.33:.69});return n.onBeforeCompile=s=>{s.uniforms.grit={value:t},s.vertexShader=`varying vec3 worldPos;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
worldPos=(modelMatrix*vec4(position,1.)).xyz;`),s.fragmentShader=`uniform sampler2D grit;varying vec3 worldPos;
`+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 p=worldPos.xz+worldPos.y*vec2(.68,1.);
      float dust=texture2D(grit,p*.38).g;
      float wear=texture2D(grit,p*.089).g;
      diffuseColor.rgb*=clamp(.52+2.9*dust+1.6*wear,.55,1.19);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.096,.085,.068),smoothstep(.13,.26,dust)*.67);
    `)},n}function vs(i,t,e,n,s){var l;Ae(e);let r=e.children.map(({geometry:c,material:u})=>{let f=new ln(c,u,n);return f.name=t,f.instanceMatrix.setUsage(So),f.frustumCulled=!1,i.add(f),f}),o=new Le,a=c=>{for(let u=0;u<n;u++){s(o,c,u),o.updateMatrix();for(let f of r)f.setMatrixAt(u,o.matrix)}for(let u of r)u.instanceMatrix.needsUpdate=!0};((l=i.userData).machines??(l.machines=[])).push(a),a(0)}function qc(i,t,e){let n=new Zt,s=e(12239558),r=e(13056793),o=e(1584965);jt(n,e(2568512),St(0,0,0),St(0,-1.78,0),.083),$(n,s,0,-.07,0,1.38,.27,.26),$(n,r,0,-3.48,0,3.08,.76,2.36,.16),$(n,o,0,-2.52,0,3.04,1.31,2.28,.12),$(n,s,0,-1.81,0,3.22,.21,2.49,.086);for(let a of[-1,1])$(n,s,a*.713,-2.57,0,.084,1.38,2.32),$(n,r,a*1.45,-2.57,0,.088,1.38,2.31),$(n,s,0,-3.22,a*1.18,2.99,.06,.048);vs(i,"Cable car",n,t.length,(a,l,c)=>{let{at:u,heading:f}=t[c],m=l*.111+Math.floor(c/2)*.91+c%2*Math.PI,d=.5+.465*Math.cos(m);a.position.copy(u(d)),a.rotation.set(.022*Math.sin(m*3),f,.013*Math.sin(m*2),"YXZ")})}function rd(i,t,e,n,s){let r=new Zt;for(let o=0;o<3;o++){let a=o*Math.PI*2/3,l=(u,f)=>[u*Math.cos(a)-f*Math.sin(a),u*Math.sin(a)+f*Math.cos(a),f*.45],c=[[0,.62],[5,1.31],[17,.73],[24,.38],[27,.08]].map(([u,f])=>[l(u,-f),l(u,f)]);Gt(r,e,c.slice(0,-1)),Gt(r,n,c.slice(-2))}zt(r,new Xn(1.41,12,8),s),vs(i,"Rotor",r,t.length,(o,a,l)=>{o.position.copy(t[l]),o.rotation.z=l*2.431-a*(1.04+.055*Math.sin(l*4))})}function od(i,t,e,n,s,r,o,a){let l=new Zt,c=new Zt,u=d=>d*Math.PI/16,f=(d,g)=>St(28*Math.cos(u(d)),28*Math.sin(u(d)),g);for(let d of[-1,1])for(let g=0;g<32;g++)jt(l,d>0?s:n,f(g,2*d),f(g+1,2*d),.25),jt(l,r,St(),f(g,d*2),.067),jt(l,e,f(g,d*2),f(g+1,-d*2),.105);zt(l,new Xn(2.8,16,8),a),$(c,o,0,-.65,0,2.64,2.89,3.6,.34),$(c,n,0,-.36,0,2.68,1.18,3.67,.113),$(c,s,0,-1.71,0,2.64,.17,3.63);for(let d of[-.62,.62])$(c,o,d,-.36,0,.091,1.32,3.69);let m=d=>d*Math.PI/73;vs(i,"Wheel rim",l,t.length,(d,g,x)=>{d.position.copy(t[x]),d.rotation.z=m(g)}),vs(i,"Observation pod",c,t.length*32,(d,g,x)=>{let p=u(x%32)+m(g);d.position.set(28*Math.cos(p),28*Math.sin(p),0).add(t[Math.floor(x/32)])})}function ad(i,t,e,n,s,r,o,a){let l=n(16249564),c=n(1663643),u=n(3159881);if(t==="chalk"){for(let d of[72,824,1508]){let g=d===72?8:5;for(let x=0;x<=g;x++){let p=d+x*21;for(let h of[-1,1]){s(p,h*9.3,-1,1.65,18,2.2,l);for(let b of[1.2,4.85,5.36])s(p,h*9.3,b,1.93,.24,2.6,c)}for(let h=0;h<18;h++){let b=(y,_)=>e(p,9.26*Math.cos(y*Math.PI/18),5.37+_*Math.sin(y*Math.PI/18));r(l,b(h,7.46),b(h+1,7.46),.81),r(c,b(h,6.68),b(h+1,6.68),.123)}if(x<g)for(let h of[-1,1])r(l,e(p,h*9.3,7.31),e(p+21,h*9.3,7.31),.52),r(c,e(p,h*9.3,7.89),e(p+21,h*9.3,7.89),.084)}}let f=new Zt;$(f,l,0,.32,0,3.25,1.6,11,.71),$(f,c,0,.76,0,3.34,.25,10.4,.1),jt(f,u,St(),St(0,16,0),.081);for(let d of[-1,1]){let g=[];for(let x=0;x<=10;x++){let p=x/10;g.push([[0,2+13*p,d*.36],[.86*Math.sin(Math.PI*p),2+12.94*p,d*(.36+5.32*(1-p))]])}Gt(f,d===1?l:c,g)}let m=[113,162,219,251,842,903,1516,1577].map((d,g)=>{let x=e(d,23+10*(g%3));return x.y=-4.67,x});vs(i,"Regatta",f,m.length,(d,g,x)=>{d.position.copy(m[x]),d.position.y+=Math.sin(x+1.5*g)*.18,d.rotation.set(.02*Math.sin(g+x),x*1.59+g*.013,.068*Math.sin(1.6*g+x))})}if(t==="ember"){let f=n(9191970),m=n(12282168),d=a(16764024);for(let g of[91,678,1368]){for(let x=0;x<=12;x++){let p=g+x*9;s(p,0,7.04,19,.39,.54,f);for(let h of[-1,1])s(p,9*h,2,.66,11,.64,f),r(m,e(p,9*h,4.03),e(p,4.46*h,7.1),.23),r(m,e(p,9*h,7.25),e(p,0,10.72),.37),x<12&&(r(f,e(p,h*9,1.1),e(p+9,h*9,6.89),.214),r(f,e(p,h*9,6.89),e(p+9,h*9,1.1),.21),s(p+4.5,h*9,1.08,.4,.68,9.15,m)),x%2===0&&s(p,4.85*h,6.68,1.21,.153,.49,d)}for(let x of[-1,1])o(u,g,g+108,0,10.76,x*10,7.1)}}if(t==="redgum"){let f=new Zt,m=n(12668199),d=[];for(let g=0;g<24;g++){let x=[];for(let b=0;b<=10;b++){let y=1.11*b,_=v=>[y*Math.cos(v*Math.PI/12),y*y*.029,y*Math.sin(v*Math.PI/12)];x.push([_(g),_(g+1)])}Gt(f,l,x);let p=g*Math.PI/12,h=St(11*Math.cos(p),3.54,11*Math.sin(p));jt(f,u,St(0,-1.17,0),h,.088),g%8===0&&jt(f,u,h,St(0,8.53,0),.093)}$(f,m,0,8.62,0,1.32,1.72,1.32);for(let[g,x]of[146,224,352,894,972,1378,1832,1921].entries()){let p=g%2?32:25,h=e(x,p,12.8);d.push(h),r(l,e(x,p,-10),h,2.26,1.14),s(x,p,9.82,5.3,1.73,5.3,m)}vs(i,"Dish",f,d.length,(g,x,p)=>{g.position.copy(d[p]),g.rotation.set(.66+Math.sin(p+x*.14)*.21,p*1.61+.35*Math.sin(.2*x),0,"YXZ")})}if(t==="dock"){let f=n(13659172),m=a(16756274),d=a(1894141),g=[n(3303812),n(11093049),n(2256231),n(14916150),n(10399408)];for(let x of[68,875,1736])for(let p=0;p<4;p++){let h=x+46*p;for(let b of[-1,1]){let y=(_,v)=>e(h,_*b,v);r(f,y(10,-10),y(11,22),.96),r(f,y(11,27),y(32,16),.26),r(f,y(11,27),y(1,16),.21),s(h,b*10.6,26.98,1.53,2.04,1.95,m),s(h,b*10.6,20.39,1.46,12.85,1.61,f);for(let _=0;_<6;_++)r(f,y(_*5,13.6+_%2*2.4),y((_+1)*5,16-_%2*2.4),.26);s(h,b*10.12,6.57,.19,11.76,.22,d)}for(let b of[13.5,16.02])s(h,0,b,66,.73,1.98,f);s(h,0,13.03,20,.18,1.28,m);for(let b=0;b<3;b++){let y=h+b*14;for(let _=0;_<2+(b+p)%3;_++){s(y,13,1.41+_*2.73,3.25,2.62,13.73,g[(p+b*2+_)%5]);for(let v=0;v<8;v++)s(y-5.87+v*1.66,11.37,1.41+_*2.73,.074,2.54,.09,u)}s(y,13,-2.45,4,5.08,14.1,u)}}}}function cd(i,t,e,n){let s=n(16117472),r=n(4739169),o=n(1384493),a=n(12209449),l=n(359560),c=p=>new Kt({color:p,side:oe}),u=c(16774868),f=c(6155775),m=c(16733337),d=(p,h,b,y,_=y)=>jt(i,p,h,b,y,8,_);function g(p,h,b,y,_,v,M){let w=e(p+1).sub(e(p-1)).normalize(),T=$(i,M,...e(p,h,b).toArray(),y,_,v);return T.rotation.order="YXZ",T.rotation.y=Math.atan2(-w.x,-w.z),T.rotation.x=Math.asin(w.y),T}function x(p,h,b,y,_,v,M){let w=[];for(let T=h;T<=b;T+=2)w.push([e(T,y,_).toArray(),e(T,v,M).toArray()]);Gt(i,p,w)}if(ad(i,t,e,n,g,d,x,c),t==="span"){for(let p of[84,174,970,1060]){for(let h of[-1,1]){let b=(_,v)=>e(p,h*_,v),y=b(8.75,38);d(s,b(9,-9),y,1.33,.54),d(l,b(9.73,1),b(9.12,39),.54,.18),d(a,b(8.75,37.6),b(8.75,39.1),.6);for(let _ of[-1,1])for(let v=0;v<9;v++){let M=e(p+_*(12+3.88*v),h*8.24,.64);d(s,b(8.75,23+1.72*v),M,.076),d(l,M,M.clone().add(St(0,1,0)),.17)}}for(let h of[16,31])g(p,0,h,18,1.3,1.56,s),g(p,0,h,17,.69,1.63,l)}for(let p of[42,926])for(let h of[-1,1])x(l,p,p+180,8.1*h,.1,8.1*h,1),x(s,p,p+180,8*h,.94,8.2*h,.94);for(let[p,h]of[268,326,406,491,540,634,801,895,1142,1240,1390,1520].entries()){let b=e(h,32+p%3*9);b.y=-4.9;let y=(v,M,w)=>b.clone().add(St(v,M,w)),_=12+p%4*2;d(o,b,y(0,_,0),.09),Gt(i,s,[[-5,-4,-1,4,7].map(v=>y(v,.03,0).toArray()),[-5,-4,-1,4,7].map(v=>y(v,1.25,Math.sin(v)*.17).toArray())]);for(let v of[-1,1]){let M=[];for(let w=0;w<=9;w++){let T=w/9;M.push([y(.16*v,1.9+T*(_-2.4),0).toArray(),y((.16+(1-T)*5.6)*v,2.6+T*(_-3.1),1.4*(1-T)).toArray()])}Gt(i,v===1?s:[l,a,n(16759364)][p%3],M)}}}if(t==="cedar"){for(let[h,b]of[[112,190],[608,716],[1268,1364]]){for(let y of[-1,1])x(r,h,b,8.9*y,7.65,2*y,7.65),x(s,h,b,8.9*y,8.23,8.9*y,7.65),x(o,h,b,8.54*y,.65,8.54*y,1.14),x(u,h,b,6.44*y,7.56,6.69*y,7.56);for(let y=h;y<=b;y+=6){g(y,0,7.24,18,.8,1.02,r),g(y,0,6.84,16,.14,1.2,a);for(let _ of[-1,1])g(y,8.52*_,3.56,.87,7.64,1.04,s),g(y,8.52*_,1.26,1,2.56,1.13,r),d(r,e(y,8.52*_,4.33),e(y,5.22*_,7.29),.31),g(y,_*8.03,1.52,.13,.43,.94,u)}}let p=[];for(let h of[62,394,865,1452]){let b=e(h,-48,13),y=e(h,43,33);for(let _ of[b,y]){let v=_.clone();v.y=-7,d(r,v,_,1.4,.43),$(i,r,..._.toArray(),4.5,.69,4.5)}for(let _ of[-1,1]){let v=M=>b.clone().lerp(y,M).add(St(0,-4*Math.sin(Math.PI*M),_*1.95));for(let M=0;M<12;M++)d(o,v(M/12),v((M+1)/12),.058);p.push({at:v,heading:Math.atan2(b.z-y.z,y.x-b.x)})}}qc(i,p,n)}if(t==="sunstone"){let p=n(1592947),h=n(16757539);for(let y of[32,844,1462])for(let _=0;_<6;_++){let v=y+16*_;for(let M of[-1,1]){let T=e(v,M*18).clone();T.y=-7,d(r,T,e(v,M*18,11),.52),d(r,e(v,M*18,7.6),e(v,M*10,10.6),.25),g(v,M*14.4,10.74,11,.4,16.1,s).rotateZ(-M*.063),g(v,M*8.93,11.03,.19,.69,16.12,_%2?a:o),g(v,M*14,.52,10,2.02,16,r),g(v,M*8.95,1.24,.28,.86,16,o),g(v,M*8.81,1.68,.27,.094,16,u);for(let S=-6;S<=6;S+=3)g(v+S,M*8.71,.99,.13,1.27,.099,s);for(let S=-6;S<=6;S+=4)g(v+S,M*8.77,1.93,.066,.296,2.59,_%2?s:h).rotateX(.15);for(let S of[-1,1])d(s,e(v+S*7.21,M*8.61,2.43),e(v+S*7.21,M*8.61,4.01),.061);for(let S of[3.4,3.96])d(r,e(v-7.95,M*8.61,S),e(v+7.95,M*8.61,S),.041);for(let S=0;S<5;S++)g(v+S*3-6,M*9.2,10.66,.44,.12,1.94,u);g(v,M*8.9,2.36,.25,1.22,15.95,_%2?p:h);for(let S=0;S<7;S++)g(v,M*(10+S*1.31),3.16+S*.66,1.37,.64,15.94,(_+S)%4?p:h),g(v,M*(9.38+S*1.31),3.37+S*.66,.14,.15,16,s)}}let b=[];for(let y of[169,281,415,537,695,1020,1145,1316,1440,1694,1827]){let _=e(y,42,46+8*Math.sin(y)),v=_.clone();v.y=-7,d(s,v,_,1.71,.92);let M=_.clone().add(St(0,0,2.61));d(r,_,M,1.62,1.14),b.push(M)}rd(i,b,s,a,r)}if(t==="prism"){for(let[h,b]of[[50,164],[508,618],[986,1100],[1678,1768]]){for(let y of[-1,1])x(o,h,b,y*9,1,y*9,7.6),x(r,h,b,y*9,7.6,y*5.3,10.8),x(y===1?m:f,h,b,y*8.57,1.14,y*8.57,1.32);for(let y=h;y<=b;y+=6){let _=(y-h)%24===0?m:f;for(let v of[-1,1]){let M=[[8.6,.02],[8.6,7.55],[5.1,10.62],[0,10.62]].map(([w,T])=>e(y,v*w,T));for(let w=1;w<M.length;w++){let T=M[w-1],S=M[w];d(o,T,S,.36),d(_,T.clone().add(St(0,-.15,.32)),S.clone().add(St(0,-.15,.32)),.157),d(_,T.clone().add(St(0,-.15,-.32)),S.clone().add(St(0,-.15,-.32)),.157)}}}}let p=[250,1218].map(h=>e(h,-51,28));for(let h of p)for(let b of[-1,1])for(let y of[-1,1])d(r,h.clone().add(St(12*y,-39,b*7)),h,1.62,.86);od(i,p,r,f,m,s,o,u);for(let h=18;h<2040;h+=24)g(h,-8.6,3.3,.19,6.68,.19,r),g(h,-8.6,4.79,.29,3.81,.28,h%48===18?m:f)}}var $v={chalk:[[52,277],[805,950],[1492,1634]],ember:[[80,209],[668,797],[1357,1488]],redgum:[[482,610],[1293,1409]],dock:[[48,259],[856,1061],[1718,1921]],span:[[33,229],[918,1116]],cedar:[[104,196],[600,722],[1260,1370]],sunstone:[[19,128],[828,944],[1448,1556]],prism:[[45,171],[501,625],[976,1110],[1668,1778]]};function si(i,t,e=0){return i&&t>i.length-89-e&&t<i.length-14+e||["alps","mesa","redgum"].includes(i?.scene)&&t>=150-e&&t<=346+e?!0:$v[i?.scene]?.some(([n,s])=>t>=n-e&&t<=s+e)}function ld(i,t,e,n,s,r){let o=new Set;for(let c of r)c.traverse(u=>{u.material&&o.add(u.material)});let a={value:new Me},l={value:0};for(let c of i.children){if(!c.isMesh)continue;let u=c.material,f=u===t,m=u===e,d=u===n,g=o.has(u)?c.material=u.clone():u,x=g.onBeforeCompile,p=g.customProgramCacheKey();g.customProgramCacheKey=()=>p+"-panels-"+[f,m,d].join("-"),g.onBeforeCompile=function(h,b){x.call(this,h,b),h.uniforms.dents=a,h.uniforms.roadFilm=l,h.vertexShader=`varying vec3 panelXYZ; varying float bruise; uniform vec4 dents;
`+h.vertexShader.replace("#include <begin_vertex>",`
       #include <begin_vertex>
       panelXYZ=position;
       float endDent=(position.z>0.?dents.y:dents.x)*smoothstep(1.51,2.22,abs(position.z));
       float sideDent=(position.x>0.?dents.w:dents.z)*smoothstep(.72,1.,abs(position.x))*(1.-smoothstep(.62,1.41,abs(position.z)));
       float fold=1.-smoothstep(.61,1.24,position.y);
       float crumple=sin(36.*position.y+7.*position.x)*sin(position.z*16.+position.x*3.);
       transformed.y+=endDent*endDent*(.051+.044*crumple)*smoothstep(.43,.8,position.y);
       transformed.x-=sign(position.x)*sideDent*sideDent*.045*crumple;
       float crease=.72+.25*cos(position.y*23.+position.x*4.+position.z*6.);
       transformed.x-=sign(position.x)*sideDent*.142*fold*crease;
       transformed.z-=sign(position.z)*endDent*.245*fold*crease;
       transformed.y+=.041*fold*(sideDent+endDent)*sin(12.*position.x+position.z*5.);
       bruise=max(endDent,sideDent)*fold;
     `),h.fragmentShader=`varying vec3 panelXYZ; varying float bruise; uniform float roadFilm;
`+h.fragmentShader.replace("#include <opaque_fragment>",`
       vec3 pc=panelXYZ;
       float along=abs(pc.z)>1.6?pc.x:pc.z;
       float grit=fract(sin(dot(floor(vec2(along,pc.y)*vec2(138.,280.)),vec2(47.7,32.43)))*15218.);
       ${d?`
        vec2 weave = vec2(along+pc.y,along-pc.y)*156.;
        outgoingLight*=.76+.27*smoothstep(-.4,.5,sin(weave.x)*sin(weave.y));
       `:""}
       ${f||m?`
        float droplets=wet*smoothstep(.90,.99,grit)*smoothstep(.38,.84,pc.y);
        outgoingLight+=droplets*(.06+.22*angle);
        float film=roadFilm*(1.-smoothstep(.12,.74,pc.y+.11*grit));
        outgoingLight=mix(outgoingLight,vec3(.19,.116,.065)*(.65+grit),film*.48);
       `:""}
       ${f?`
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
       ${m?`
        vec2 hit=vec2(along+.26,pc.y-.84);
        float splitLine=abs(sin(atan(hit.y,hit.x)*6.+sin(length(hit)*36.)*.22+grit*.13));
        float fracture=(1.-smoothstep(.015,.063,splitLine))*(1.-smoothstep(.09,.38,length(hit)));
        outgoingLight+=vec3(.74,.88,.95)*fracture*smoothstep(.07,.26,bruise);
       `:""}
       if(bruise>.008){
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
     `)}}return(c,u)=>{a.value.fromArray(c.gear.panels),l.value=Math.min(1,Math.max(0,c.d)/(u==="Dust"?300:3100)),s.emissive.setRGB(.87,.075,.005).multiplyScalar(Math.max(0,c.tyres.rotor-185)/360)}}var hd={9:{base:.149,track:.969,radius:.368,axles:[-1.4,1.39],flare:[1.105,1.128],body:[[-2.44,.803,.572,.524],[-2.21,.982,.674,.704],[-1.78,1.044,.748,.829],[-1.39,1.074,.774,.89],[-.83,.98,.82,.849],[-.05,.951,.835,.842],[.88,1.017,.87,.95],[1.38,1.088,.916,1.057],[1.92,1.044,.959,.965],[2.334,.949,.921,.836]],cabin:[[-.868,.793,.806,.842,.597],[-.521,.825,.809,1.06,.633],[-.158,.853,.822,1.298,.662],[.247,.864,.834,1.392,.683],[.774,.869,.86,1.35,.661],[1.282,.851,.888,1.167,.629],[1.817,.787,.93,.973,.49]],optics:{head:[.67,.494,-2.441,.79,.27],tail:[.67,.69,2.348,.8,.36],pipe:[.663,.279,2.438,.47,.33]}},10:{base:.275,track:.971,radius:.429,axles:[-1.35,1.29],flare:[1.119,1.125],body:[[-2.217,.883,.922,.866],[-1.996,1.039,1.004,.978],[-1.352,1.083,1.092,1.117],[-.918,1.015,1.104,1.093],[-.384,.988,1.102,1.081],[.518,1.004,1.13,1.107],[1.308,1.088,1.155,1.16],[1.931,1.064,1.164,1.1],[2.163,.944,1.168,1.08]],cabin:[[-1.011,.863,1.032,1.13,.737],[-.827,.873,1.05,1.386,.744],[-.557,.904,1.071,1.678,.79],[-.292,.911,1.086,1.749,.79],[.528,.917,1.103,1.774,.784],[1.238,.92,1.126,1.737,.791],[1.623,.91,1.118,1.644,.776],[2.07,.877,1.108,1.124,.76]],optics:{head:[.691,.726,-2.226,.64,.49],tail:[.75,.954,2.174,.63,.375],pipe:[.714,.381,2.26,.42,.39]}},11:{base:.098,track:1.016,radius:.36,axles:[-1.52,1.42],flare:[1.156,1.166],body:[[-2.53,.737,.287,.381],[-2.315,.999,.361,.57],[-1.935,1.093,.444,.763],[-1.537,1.116,.473,.873],[-1.048,1.064,.532,.793],[-.685,.983,.612,.63],[-.103,.866,.633,.59],[.594,.934,.707,.644],[1.221,1.095,.786,.931],[1.63,1.136,.801,.976],[2.104,1.083,.818,.855],[2.463,.998,.819,.772]],cabin:[[-1.39,.569,.476,.511,.31],[-1.11,.701,.519,.744,.402],[-.736,.747,.568,.989,.491],[-.273,.751,.594,1.144,.553],[.29,.718,.666,1.183,.532],[.748,.623,.699,1.074,.427],[1.476,.453,.76,.822,.268]],optics:{head:[.739,.331,-2.526,.73,.249],tail:[.724,.644,2.494,.89,.241],pipe:[.33,.345,2.537,.46,.29]}}};function ud({index:i,kit:t,b:e,line:n,tube:s,trace:r,front:o,rear:a,black:l,chrome:c,led:u,red:f,lip:m,enamel:d,glass:g,mat:x},p){let h=i===9,b=i===10,y=(_,v,M=.083)=>r(p,a,v,[[0,_],[.385,_+.013],[.64,_+.047],[.88,_+.025]],.014,M);if(h){y(.714,f);for(let[_,v,M]of[[.115,l,.045],[.097,f,.071],[.064,m,.09]]){let w=p*.696;s(v,[w,.64,a-.09],[w,.64,a+M-.048],_,32)}for(let _=0;_<7;_++)e(c,p*(.084+_*.048),.349,o-.048,.012,.201,.014);for(let _ of[.437,.515])r(p,o,u,[[.429,_],[.599,_+.035],[.817,_+.08]],.015,.07);for(let _=0;_<3;_++)e(m,p*1.012,.642,-.944+.083*_,.022,.147,.036,.006).rotation.x=.37;e(c,p*.98,.281,.069,.043,.027,1.802),p===1&&e(f,0,.989,1.853,.529,.017,.051,.006)}else if(b){let _=x(11250337,.47,.49);for(let v of[.548,.79]){let M=o+.14*v*v;for(let[w,T,S]of[[c,.112,.057],[l,.099,.068],[u,.084,.079]])s(w,[v*p,.714,M],[v*p,.714,M-S],T,20)}for(let v=0;v<4;v++)e(m,p*(.066+v*.092),.656,o-.027,.067,.27,.047,.017);for(let v of[o,a]){e(_,p*.377,.32,v+Math.sign(v)*.043,.727,.142,.117,.04);for(let M=0;M<3;M++)e(l,p*(.16+M*.17),.304,v+Math.sign(v)*.106,.092,.082,.02)}for(let v of[.585,.794]){e(l,p*v,.92,a+.009-v*v*.12,.21,.308,.106,.037);for(let M=0;M<3;M++)e(f,p*v,.829+M*.093,a+.077-v*v*.12,.17,.048,.023,.01)}for(let v of[-.866,1.789])e(m,p*1.005,.307,v,.21,.343,.04);if(t[6]!==2&&(e(m,p*.639,1.799,.442,.068,.077,1.66,.023),!t[6])){e(l,p*.341,1.825,-.343,.696,.16,.204,.033);for(let v=0;v<6;v++)e(u,p*(.067+v*.11),1.828,-.452,.088,.098,.025,.012)}e(m,p*.425,1.711,1.542,.87,.077,.36,.029)}else{for(let _ of[.292,.348])r(p,o,u,[[.441,_-.045],[.631,_],[.846,_+.08]],.012,.076);for(let _=0;_<7;_++){let v=.45+_*.073;r(p,a,f,[[v,.535+_*.012],[v+.059,.708+_*.002]],.023,.084)}y(.718,f,.088),n(m,[[p*.92,.72,.4],[p*.909,.964,.996],[p*.863,.94,1.63],[p*.825,.829,2.056]],.062);for(let _=0;_<3;_++)e(m,p*(.81+_*.091),.197,a-.155,.021,.177,.445).rotation.x=-.146;if(t[6]===2)e(g,p*.271,.813,1.729,.536,.024,.564,.009);else for(let _=0;_<6;_++)e(t[6]?d:m,p*.267,.85-_*.004,1.351+_*.132,.473,.04,.104,.009).rotation.x=.24}}var Yc={...hd,6:{base:.178,track:.97,radius:.371,axles:[-1.412,1.36],flare:[1.1,1.12],body:[[-2.39,.9,.719,.734],[-2.19,1,.8,.824],[-1.47,1.053,.861,.913],[-.94,1,.9,.855],[-.57,.971,.883,.848],[.3,.981,.907,.92],[1.3,1.09,.946,1.046],[1.88,1.047,.973,.98],[2.28,.987,.924,.92]],cabin:[[-.98,.81,.81,.92,.64],[-.69,.851,.84,1.106,.671],[-.31,.861,.847,1.326,.704],[.05,.87,.854,1.381,.722],[.59,.87,.89,1.351,.731],[1.12,.852,.911,1.212,.716],[1.84,.78,.913,.96,.62]],optics:{head:[.706,.541,-2.39,.77,.39],tail:[.664,.686,2.29,.83,.46],pipe:[.693,.301,2.38,.5,.42]}},7:{base:.24,track:.94,radius:.39,axles:[-1.36,1.323],flare:[1.076,1.087],body:[[-2.25,.872,.73,.762],[-2.11,.988,.843,.895],[-1.39,1.018,.937,.995],[-1.04,.981,.963,.986],[-.51,.955,.974,.99],[.687,.964,.978,1.01],[1.36,1.045,1.02,1.048],[1.91,1.032,1.031,1.033],[2.238,.94,1.064,1.01]],cabin:[[-1.133,.846,.9,.97,.71],[-.84,.869,.91,1.238,.739],[-.443,.882,.92,1.55,.742],[-.093,.893,.919,1.611,.761],[.98,.905,.93,1.636,.766],[1.67,.902,.94,1.584,.783],[1.89,.883,.96,1.461,.795],[2.128,.856,.999,1.019,.798]],optics:{head:[.68,.626,-2.25,.94,.25],tail:[.78,.837,2.205,.56,.59],pipe:[.687,.366,2.34,.46,.38]}},8:{base:.111,track:1,radius:.363,axles:[-1.481,1.448],flare:[1.132,1.14],body:[[-2.51,.83,.407,.468],[-2.25,.986,.49,.572],[-1.944,1.07,.485,.74],[-1.48,1.102,.541,.88],[-1.08,1.046,.563,.771],[-.62,.924,.614,.675],[.22,.942,.627,.671],[.793,1.016,.689,.806],[1.41,1.112,.737,.935],[1.89,1.105,.704,.859],[2.368,1.01,.71,.737]],cabin:[[-1.435,.495,.502,.562,.281],[-1.05,.624,.538,.797,.449],[-.56,.69,.562,1.064,.498],[-.126,.693,.57,1.153,.509],[.513,.627,.587,1.094,.435],[.97,.55,.628,.949,.351],[1.834,.271,.68,.756,.186]],optics:{head:[.71,.372,-2.48,.84,.238],tail:[.669,.61,2.36,1.04,.255],pipe:[.141,.433,2.48,.51,.39]}}};function fd({body:i,index:t,glass:e,enamel:n,trim:s,lip:r,black:o,chrome:a,kit:l,b:c,line:u,tube:f,lamps:m,facet:d,trace:g,front:x,rear:p,zAt:h,base:b,red:y,led:_,mat:v}){let M=Yc[t],w=t===7||t===10,T=t===8||t===11,S=t===6,E=t===9?[r,n,v(12559731)][l[6]||0]:S?[n,r,v(16772551)][l[6]||0]:T?r:n,R=Pe(M.cabin,6).map(([F,q,et,ut,gt])=>Ri([[0,ut],[.64*gt,ut-.008],[.92*gt,ut-.036],[gt,ut-.082],[(q+gt)/2,et+(ut-et)*.45],[q,et]].map(([Bt,Ot])=>[Bt,Ot,F+Bt*Bt*(F<0?.16:-.09)]))),C=14,U=w?30:24;Gt(i,e,R.slice(0,C+1)),Gt(i,e,R.slice(U)),Gt(i,E,R.slice(C,U+1).map(F=>F.slice(2,-2)));let D=M.body.at(-1)[2],L=l[2]>=2||!l[2]&&t===8,N=L?D+.37:D+.036,G=p-.122;if(L||l[2]||S)for(let F=0;F<(l[2]===3?2:1);F++){let q=Array.from({length:29},(et,ut)=>{let gt=(ut-14)*(L?.074:.064),Bt=N+.043*gt*gt+F*.115,Ot=G-.133*gt*gt;return[[gt,Bt,Ot-.156],[gt,Bt+.039,Ot-.059],[gt,Bt+.064,Ot+.118],[gt,Bt+.019,Ot+.128],[gt,Bt,Ot-.156]]});Gt(i,r,q,!0)}if(t===8&&l[6]!==2){let F=l[6]?n:r;for(let q of[-1,1])Gt(i,F,Pe([[.24,1.091,1.111],[.61,1.015,1.173],[1.28,.776,1.163],[2.09,.699,1.108]]).map(([et,ut,gt])=>[[q*.046,ut,et],[q*.015,gt,et]]))}if(t===7&&(c(r,0,1.558,1.777,1.67,.073,.399,.033),c(y,0,1.543,1.978,.71,.022,.018),l[6]===1))for(let F=0;F<7;F++)c(s,0,1.735,-.061+F*.243,1.39,.046,.083,.012);for(let F of[-1,1]){let q=m[+(F>0)],et=R.map(W=>F<0?W.slice(0,3).reverse():W.slice(-3));Gt(i,e,et.slice(C,U+1)),u(n,et.map(W=>W[0]),T?.022:.039,36),u(a,et.map(W=>W[2]),.011,34);for(let W of w?[C,21,U]:[C,U])u(s,et[W],.031);L&&(u(r,[[F*.577,D-.074,G-.14],[F*.535,N-.11,G-.07],[F*.532,N+.02,G]],.042),c(r,F*1.029,N+.042,G-.131,.038,.219,.39,.012));let ut=t===10?1.286:w?1.12:T?.839:.989;f(r,[F*.76,ut-.157,-.55],[F*1.065,ut,-.69],.028),c(r,F*1.068,ut,-.689,.257,.121,.177,.056),c(e,F*1.068,ut,-.6,.206,.079,.012,.006),c(q,F*1.068,ut,-.781,.15,.012,.01),c(r,F*.963,b+.052,0,.135,.123,1.949,.042),c(a,F*1.033,b+.054,0,.012,.019,1.934),T||c(a,F*.966,w?.887:.749,.472,.043,.047,.207,.017),t===7&&l[6]!==2&&(u(s,[[F*.673,1.569,-.29],[F*.673,1.694,-.05],[F*.673,1.707,1.223],[F*.673,1.545,1.612]],.034),l[6]===1&&c(r,F*.674,1.789,.653,.052,.136,1.59,.017));let gt=t===9?.523:t===10?.902:w?.753:T?.401:.695;d(F,x,o,[[0,b+.043,gt],[.38,b+.053,gt],[.777,b+.071,gt-.014],[.865,b+.156,gt-.062]],.026);for(let W=0;W<4;W++)g(F,x,s,[[0,b+.069+W*.039],[.311,b+.069+W*.039],[.628,b+.084+W*.036]],.01,.042);if(S){for(let W of[.515,.745])for(let[ht,at,Tt]of[[.112,a,.054],[.093,o,.062],[.081,_,.07]]){let Mt=h(W,x);f(at,[F*W,.548,Mt-.036],[F*W,.548,Mt-Tt],ht,28)}for(let W=0;W<5;W++)c(r,F*.415,.864+W*.003,-1.52+W*.082,.353,.021,.049,.008);if(F===1)for(let W=0;W<6;W++)c(r,0,1.324-W*.054,.849+W*.16,1.429,.028,.103,.013).rotation.x=.312}else if(t<9)for(let W of[gt-.044,gt-.113])g(F,x,_,[[.407,W-.051],[.599,W-.024],[.751,W-.011],[.814,W]],.014,.065);if(g(F,x,q,[[.707,gt-.157],[.812,gt-.137]],.014,.059),d(F,p,o,[[0,b+.009,D-.079],[.448,b+.024,D-.081],[.839,b+.053,D-.113],[.922,b+.19,D-.157]],.039),t>=9)ud({index:t,kit:l,b:c,line:u,tube:f,trace:g,front:x,rear:p,black:o,chrome:a,led:_,red:y,lip:r,enamel:n,glass:e,mat:v},F);else if(S){for(let W of[.415,.577,.739])g(F,p,a,[[W,.55],[W+.058,.801]],.058,.061),g(F,p,y,[[W,.556],[W+.058,.795]],.046,.089);g(F,p,a,[[0,.449],[.52,.447],[.865,.43]],.018,.066)}else if(w)u(y,[[F*.803,1.43,1.899],[F*.844,1.148,2.089],[F*.854,.897,2.227],[F*.732,.813,2.259],[F*.325,.79,2.301]],.036),g(F,p,y,[[.39,.719],[.753,.741],[.836,.797]],.016,.084),c(o,F*.99,.265,1.802,.246,.305,.053),c(a,F*.839,.367,2.213,.175,.108,.135,.023);else{for(let W of[.536,.602])g(F,p,y,[[0,W-.064],[.317,W+.012],[.721,W-.012],[.926,W+.042]],.016,.076);for(let W of[1.083,1.212,1.341,1.47,1.599])c(r,F*.689,.874+.016*Math.sin(W*5),W,.258,.046,.079,.016);d(F,x,s,[[.107,.166,.288],[.263,.159,.349],[.361,.172,.302]],.053)}g(F,p,q,[[.671,D-.447],[.824,D-.421]],.014,.076);for(let W of[.331,.46,.549])c(r,W*F,b+.076,p-.035,.024,.178,.25,.01).rotation.x=-.24;let[Bt,Ot,Ht]=M.optics.pipe;for(let[W,ht,at]of[[a,.084,.005],[o,.071,.01]])f(W,[F*Bt,Ot,Ht-.225],[F*Bt,Ot,Ht+at],ht,24)}}var Nh={...Yc,1:{base:.176,track:.939,radius:.35,axles:[-1.276,1.244],flare:[1.07,1.074],body:[[-2.084,.914,.667,.673],[-1.981,.981,.727,.759],[-1.674,1.035,.824,.893],[-1.282,1.048,.889,.955],[-1.04,1.022,.934,.933],[-.86,.97,.948,.927],[-.476,.942,.923,.918],[.451,.951,.921,.939],[.896,1.006,.953,.965],[1.244,1.058,.985,.996],[1.645,1.039,1.013,.98],[1.973,.967,1.061,.951]],optics:{head:[.734,.663,-2.062,.91,.29],tail:[.807,.976,1.941,.46,.94],pipe:[.099,.304,2.09,.49,.46]}},2:{base:.112,track:.988,radius:.366,axles:[-1.414,1.395],flare:[1.116,1.127],body:[[-2.438,.652,.298,.357],[-2.297,.922,.397,.514],[-2.019,1.055,.518,.728],[-1.691,1.081,.561,.846],[-1.413,1.074,.573,.896],[-1.104,1.027,.58,.839],[-.633,.942,.618,.714],[.125,.931,.622,.658],[.57,.968,.664,.708],[1.052,1.058,.705,.852],[1.398,1.107,.734,.961],[1.82,1.103,.73,.919],[2.249,1.05,.755,.846],[2.423,.954,.786,.782]],optics:{head:[.71,.515,-2.265,.823,.271],tail:[.552,.67,2.453,1.35,.329],pipe:[.11,.483,2.556,.51,.46]}},3:{base:.143,track:.947,radius:.354,axles:[-1.359,1.324],flare:[1.075,1.09],body:[[-2.224,.821,.535,.535],[-2.117,.953,.592,.636],[-1.867,1.012,.676,.786],[-1.407,1.048,.738,.89],[-1.06,1.007,.782,.838],[-.868,.975,.802,.807],[-.571,.966,.801,.802],[.151,.946,.817,.831],[.688,.992,.855,.889],[.888,1.026,.868,.92],[1.323,1.066,.87,.961],[1.74,1.034,.849,.899],[2.021,.985,.851,.854],[2.172,.896,.875,.811]],optics:{head:[.772,.561,-2.207,.984,.281],tail:[.674,.688,2.189,.818,.331],pipe:[.708,.267,2.249,.611,.45]}}},Eo=[-1,1];function Jv({body:i,glass:t,lip:e,trim:n,enamel:s,line:r,index:o,b:a,black:l,kit:c}){let u=o===1,m=Pe(u?[[-1.076,.834,.87,.925,.741],[-.813,.872,.865,1.073,.749],[-.333,.879,.875,1.406,.727],[-.114,.879,.876,1.487,.728],[.532,.875,.88,1.521,.729],[1.16,.88,.913,1.51,.736],[1.491,.885,.92,1.469,.756],[1.701,.873,.94,1.316,.785],[1.879,.837,.95,1.026,.779]]:[[-1.36,.37,.51,.586,.23],[-1.085,.572,.538,.755,.406],[-.677,.699,.547,.987,.484],[-.222,.748,.55,1.137,.501],[.193,.716,.565,1.154,.482],[.635,.64,.6,1.077,.446],[1.17,.479,.623,.884,.353],[1.854,.302,.656,.725,.213]],6).map(([h,b,y,_,v])=>{let M=h<-.23?.226:h>.678?-.113:0;return Ri([[0,_],[v*.45,_-.009],[v*.805,_-.028],[v,_-.061],[v+.039,_-.108],[b-.054,y+(_-y)*.466],[b,y]].map(([w,T])=>[w,T,h+M*w*w]))}),d=u?15:19,g=u?36:30;Gt(i,t,m.slice(0,d+1)),Gt(i,t,m.slice(g)),Gt(i,e,m.slice(d,g+1).map(h=>h.slice(3,-3)));for(let h of Eo){let b=m.map(y=>h===1?y.slice(-4):y.slice(0,4).reverse());if(Gt(i,t,b.slice(d,g+1)),r(e,b.slice(d,g+1).map(y=>y[0]),.021),r(n,[b[2][3],b[7][2],b[11][1],b[d][0]],u?.036:.019),Gt(i,s,b.slice(g).map(y=>y.map(([_,v,M])=>[_+h*.008,v+.008,M+.006]))),u)r(n,b[25],.042),r(s,b[34],.045),Gt(i,s,b.slice(34,g+1).map(y=>y.map(([_,v,M])=>[_+h*.007,v+.004,M])));else{let y=Pe([[.44,.453,1.044,.038],[.792,.512,.973,.121],[1.16,.526,.894,.154],[1.491,.621,.844,.117],[1.81,.743,.821,.031]]);Gt(i,s,y.map(([_,v,M,w])=>[[h*(v-w),.676,_],[h*(v-.42*w),M-.012,_],[h*v,M,_],[h*(v+w),M-.029,_],[h*(v+1.23*w),.689,_]]))}}let x=u?.11:.196,p=u?1.512:1.15;if(!u||c[6]!==1){let h=Pe([[-.291,.19,.042],[-.244,.218,.083],[-.186,.225,.096],[.142,.172,.043],[.291,.084,.002]],5).map(([b,y,_])=>Ri([[0,p+_,b+x],[y*.862,p+_-.01,b+x],[y,p+_*.39,b+x],[y,p-.037,b+x]]));Gt(i,u&&c[6]===2?s:e,h,!0),a(l,0,p+.024,x-.3,.348,.059,.022,.011)}}function Kv({body:i,b:t,line:e,tube:n,mat:s,kit:r,black:o,trim:a,lip:l,enamel:c,chrome:u}){let f=s([11889975,3813421,14340540][r[6]||0],.61,.033),m=s([14789738,12297880,10774847][r[6]||0],.44,.12),d=s(5538192,.091,.18);Object.assign(d,{transparent:!0,opacity:.252,depthWrite:!1});let g=Array.from({length:21},(p,h)=>{let b=(h-10)/10;return[[b*.852,.792,-.872+.154*b*b],[b*.801,1.02-.027*b*b,-.626+.089*b*b],[b*.745,1.247-.048*b*b,-.375+.064*b*b]]});Gt(i,d,g),e(l,g.map(p=>p[2]),.023,24),e(a,g.map(p=>p[0]),.034,24),t(o,0,.662,-.663,1.556,.252,.359,.105),t(a,0,.583,.012,.185,.216,1.3,.071),t(o,0,.503,.671,1.608,.634,.212,.094);for(let p of Eo){e(a,g[p<0?0:20],.028);let h=p*.406;t(o,h,.436,.018,.651,.13,.904,.062),t(f,h,.574,.103,.574,.153,.622,.072),t(f,h,.807,.371,.568,.597,.186,.092).rotation.x=.178,t(f,h,1.119,.434,.334,.277,.191,.084).rotation.x=.121;for(let _ of Eo){e(f,[[h+_*.252,.621,.192],[h+_*.244,.817,.223],[h+_*.223,1.013,.292],[h+_*.115,1.082,.359]],.055),e(m,[[h+_*.195,.603,.215],[h+_*.19,.812,.236],[h+_*.178,1.013,.288],[h+_*.135,1.064,.321]],.006);for(let v=0;v<5;v++){let M=.73+v*.064;n(m,[h-.149*_,M-.057,.27+(M-.86)*.178],[h+.149*_,M+.057,.27+(M-.746)*.178],.0032,5)}}let b=Array.from({length:17},(_,v)=>[h+.226*Math.cos(v*Math.PI/16),.976+.363*Math.sin(v*Math.PI/16),.676]);e(u,[[h+.226,.749,.676],...b,[h-.226,.749,.676]],.04,28);let y=Pe([[.654,.234,1.073],[.737,.269,1.112],[.938,.287,1.043],[1.235,.244,.962],[1.588,.166,.869],[1.699,.109,.826]],6);Gt(i,c,y.map(([_,v,M])=>Ri([[0,M,_],[v*.461,M-.028,_],[v*.843,M-.088,_],[v,.768,_]]).map(([w,T,S])=>[h+w,T,S])),!0)}let x=zt(i,new Ie(.163,.019,7,32),l,.401,.871,-.345);x.rotation.x=-.287,n(a,[.401,.817,-.605],[.401,.871,-.345],.05);for(let p=0;p<3;p++){let h=p*Math.PI*2/3;n(u,[.401,.871,-.345],[.401+.16*Math.cos(h),.871+.152*Math.sin(h),-.345-.048*Math.sin(h)],.011)}}function jv({index:i,kit:t,body:e,rear:n,lip:s,trim:r,enamel:o,line:a,b:l}){let c=t[2],u=i===1,f=i===2;if(i===3&&!c)return;let m=c!==1,d=m?(u?1.569:f?1.061:1.095)+(c===2?.06:0):u?1.058:f?.787:.875,g=n-(u&&m?.188:.139);if(m)for(let x of Eo)a(s,u?[[x*.488,1.339,1.391],[x*.506,1.505,1.551],[x*.521,d+.026,g]]:[[x*.613,.689,g-.076],[x*.551,d-.121,g-.012],[x*.518,d+.021,g]],.035),(!f||c)&&(l(r,x*.997,d+.029,g,.039,c===3?.228:.155,.418,.019).rotation.x=-.137);for(let x=0;x<(c===3?2:1);x++){let p=Array.from({length:29},(h,b)=>{let y=(b-14)*(m?1:.871)/14,_=d+.109*x+(f?-.054*y**4:.024*y*y),v=g-.101*y*y;return[[y,_,v-.171],[y,_+.025,v-.119],[y,_+.048,v+.102],[y,_+.044,v+.147],[y,_+.016,v+.151],[y,_-.009,v-.124],[y,_,v-.171]]});Gt(e,f&&!c?o:s,p,!0)}}function dd(i){if(Yc[i.index])return fd(i);let{index:t,kit:e,body:n,trim:s,black:r,chrome:o,enamel:a,glass:l,lip:c,lamps:u,mat:f,b:m,tube:d,line:g,base:x}=i,p=t===1,h=t===2,b=f(p?15857919:h?[16761379,14740477,15882786][e[6]||0]:12883816,.259,.47),y={...i,accent:b};t===3?Kv(y):Jv(y),jv(y);for(let _ of Eo){let v=u[+(_>0)],M=p?1.061:h?.934:.945,w=p?-.564:h?-.702:-.596,T=h?.936:1.063;d(c,[_*(h?.812:.836),h?.702:M-.119,w+.07],[_*T,M,w],h?.022:.033),m(p||h?c:a,_*T,M,w,.231,.114,.168,.057),m(l,_*T,M,w+.084,.188,.077,.012,.006),m(v,_*T,M-.014,w-.084,.153,.014,.009);let S=Pe([[-.995,.998,.022],[-.782,1.036,.003],[-.03,1.006,.011],[.611,1.02,.015],[.972,1.071,.098]]);Gt(n,c,S.map(([E,R,C])=>[[_*(R-.147),x+.088+C,E],[_*R,x+.044+C,E],[_*R,x-.012+C,E],[_*(R-.109),x-.01,E]])),g(p?s:b,S.map(([E,R,C])=>[_*R,x+.021+C,E]),h?.008:.013),p?Qv(y,_,v):h?t_(y,_,v):e_(y,_,v)}}function Qv({body:i,b:t,tube:e,line:n,facet:s,trace:r,front:o,rear:a,zAt:l,kit:c,trim:u,lip:f,black:m,chrome:d,led:g,red:x,enamel:p,accent:h,axles:b},y,_){s(y,o,m,[[0,.186,.509],[.349,.187,.502],[.508,.197,.389],[.573,.242,.269]],.032);for(let w=0;w<4;w++)for(let T=0;T<8;T++){let S=(T+.52*(w%2))*.068,E=.223+w*.077;if(S>.462-w*.032||!T&&y<0&&!(w%2))continue;let R=zt(i,new Ie(.038,.0035,3,6),f,S*y,E,l(S,o)-.04);R.rotation.z=Math.PI/6}s(y,o,u,[[.558,.34,.384],[.65,.218,.512],[.828,.216,.519],[.904,.291,.442]],.029);let v=l(.732,o);for(let[w,T,S]of[[f,.136,.052],[d,.113,.063],[g,.091,.069]])e(w,[y*.732,.373,v-.018],[y*.732,.373,v-S],T,24);for(let w=-2;w<=2;w++)t(d,y*.732+w*.032,.373,v-.07,.008,.149,.006);s(y,o,m,[[.38,.589,.594],[.508,.577,.642],[.787,.592,.689],[.905,.668,.703]],.034),r(y,o,g,[[.414,.592],[.622,.609],[.766,.623],[.843,.676]],.014,.055),r(y,o,_,[[.772,.611],[.815,.621],[.886,.684]],.012,.056);for(let w of b)t(m,y*.948,.235,w+.466,.291,.326,.042,.02).rotation.x=-.081;c[1]||Gt(i,h,Pe([[.853,1.035,.631,.665],[1.029,1.062,.831,.889],[1.239,1.073,.907,.954],[1.462,1.069,.859,.906],[1.609,1.055,.768,.781]],6).map(([w,T,S,E])=>[[y*T,S,w],[y*(T-.012),E,w]]));for(let w of[.451,.622])t(m,y*.944,w,-.626,.049,.102,.257,.018).rotation.x=-.21;t(f,y*.941,.834,.487,.036,.044,.187,.016);let M=[[y*.715,1.413,1.523],[y*.798,1.178,1.776],[y*.855,1.009,1.884],[y*.789,.879,1.94],[y*.805,.661,1.94]];n(m,M,.071),n(x,M.map(([w,T,S])=>[w+y*.021,T,S+.064]),.028),n(_,[[y*.759,.623,1.937],[y*.821,.623,1.937]],.018),s(y,a,f,[[0,.169,.49],[.443,.17,.483],[.619,.174,.411],[.88,.221,.377],[.94,.239,.257]],.038),r(y,a,d,[[0,.472],[.476,.456],[.669,.337],[.869,.327]],.011,.06);for(let w of[.293,.434,.569])t(u,y*w,.23,2.012,.03,.174,.179,.009).rotation.x=-.27;y===1&&(n(u,[[-.063,1.112,1.854],[.09,1.132,1.855],[.508,1.124,1.847]],.016),e(m,[-.064,1.103,1.83],[-.064,1.103,1.879],.033)),Fh(i,.094*y,.311,2.067,.076,1,d,m)}function t_({body:i,rows:t,b:e,line:n,facet:s,trace:r,front:o,rear:a,chrome:l,lip:c,black:u,trim:f,led:m,red:d,enamel:g,accent:x},p,h){function b(v,M,w){let T=Math.floor(v),S=Math.floor(M),E=M-S,R=(F,q)=>t[F][16+q],C=F=>R(F,S).map((q,et)=>q+(R(F,S+1)[et]-q)*E),U=C(T),D=C(T+1),[L,N,G]=U.map((F,q)=>F+(D[q]-F)*(v-T));return[p*L,N+w,G-w*.55]}let y=Pe([[3,4.66,4.68],[5,4.231,6.301],[9,4.457,7.331],[12,4.942,7.293],[15,5.461,6.91],[17,6.313,6.341]],3);Gt(i,u,y.map(([v,M,w])=>Array.from({length:9},(T,S)=>b(v,M+(w-M)*S/8,.01))));for(let v=0;v<3;v++)n(m,Array.from({length:9},(M,w)=>b(6+v*2.2+w*.561,4.58+v*.545+w*.095,.022)),.014);n(h,[b(10,7.2,.021),b(12,7.1,.021),b(14,6.921,.021)],.009),s(p,o,u,[[0,.119,.267],[.359,.112,.286],[.57,.115,.32],[.648,.171,.285]],.04),Gt(i,u,Pe([[.54,.126,.257,-2.447],[.756,.119,.332,-2.363],[.926,.163,.308,-2.224],[1.034,.227,.234,-2.049]],5).map(([v,M,w,T])=>[[p*v,M,T],[p*v,w,T+.042]]));for(let v=0;v<4;v++){let M=-1.642+v*.074;e(f,p*.884,.859+.012*v,M,.168,.019,.041,.008).rotation.x=-.147}let _=Pe([[.128,.935,.294,.312],[.402,.966,.252,.411],[.678,1.011,.239,.608],[.891,1.066,.315,.701],[.995,1.093,.446,.65],[1.018,1.096,.548,.579]],5);Gt(i,u,_.map(([v,M,w,T])=>[[p*(M-.006),w,v],[p*(M+.002),T,v]])),n(g,_.map(([v,M,w,T])=>[p*(M+.005),T,v]),.018),Gt(i,g,Pe([[-.731,.942,.208,.222],[-.051,.933,.198,.267],[.328,.957,.195,.271],[.604,1.012,.192,.26],[.89,1.066,.317,.362]],4).map(([v,M,w,T])=>[[p*(M-.099),w,v],[p*M,w,v],[p*(M+.006),T,v],[p*(M-.091),T+.027,v]])),s(p,a,u,[[0,.113,.745],[.605,.116,.751],[.806,.157,.742],[.95,.262,.713],[.992,.609,.676]],.036),r(p,a,d,[[0,.588],[.228,.651],[.549,.669],[.856,.682],[.947,.706]],.013,.063),r(p,a,h,[[.742,.592],[.909,.615]],.013,.062),r(p,a,c,[[0,.342],[.451,.336],[.731,.294],[.915,.129]],.026,.129);for(let v of[.212,.483,.736])e(f,p*v,.203,2.419,.037,.258,.319,.015).rotation.x=-.221;n(x,[[p*.139,.111,-2.513],[p*.564,.109,-2.428],[p*.848,.132,-2.208]],.007),Fh(i,.111*p,.481,2.513,.093,1,l,u)}function Fh(i,t,e,n,s,r,o,a){let l=zt(i,new vn(s,s,.171,28,1,!0),o,t,e,n-.085);l.rotation.x=Math.PI/2,l.scale.x=r;let c=zt(i,new vn(s*.903,s*.91,.142,28),a,t,e,n-.08);c.rotation.x=Math.PI/2,c.scale.x=r;let u=zt(i,new Ie(s,.007,6,32),o,t,e,n);u.scale.x=r}function e_({body:i,b:t,line:e,facet:n,trace:s,front:r,rear:o,zAt:a,black:l,lip:c,led:u,red:f,enamel:m,accent:d},g,x){let p=Pe([[.356,.503,-2.218,.003],[.554,.522,-2.194,.049],[.798,.557,-2.148,.078],[.883,.596,-2.11,.072],[.948,.667,-2.023,.003]],5);Gt(i,l,p.map(([b,y,_,v])=>[[g*b,y-v*.497,_],[g*b,y,_-.012],[g*b,y+v,_+.048]])),e(u,p.map(([b,y,_,v])=>[g*b,y-v*.283,_-.014]),.013,23),e(x,[[g*.794,.604,-2.122],[g*.886,.645,-2.082]],.011),n(g,r,l,[[0,.133,.309],[.431,.141,.302],[.597,.146,.228],[.667,.156,.171]],.033);for(let b=0;b<4;b++)s(g,r,c,[[0,.174+b*.032],[.214,.174+b*.032],[.56-b*.037,.174+b*.032]],.006,.044);n(g,r,l,[[.751,.359,.392],[.816,.208,.444],[.884,.182,.433],[.919,.215,.299]],.023);let h=Pe([[-.862,1.031,.463,.536],[-.784,1.014,.303,.649],[-.638,.988,.246,.688],[-.541,.974,.374,.684],[-.464,.961,.661,.682]]);Gt(i,c,h.map(([b,y,_,v])=>[[g*y,_,b],[g*y,v,b]])),e(m,[[g*.996,.72,-.808],[g*.958,.704,-.476],[g*.944,.707,.029],[g*.98,.763,.703]],.018),n(g,o,l,[[.351,.653,.666],[.502,.591,.759],[.721,.6,.77],[.893,.646,.742],[.936,.701,.722]],.031);for(let b of[.556,.774]){let y=zt(i,new Ie(.065,.011,7,32),f,g*b,.682,a(b,o)+.061);y.scale.set(1.441,.79,1),y.rotation.y=g*.169}s(g,o,x,[[.578,.565],[.794,.581]],.011,.046),n(g,o,c,[[0,.119,.387],[.434,.121,.389],[.729,.124,.382],[.884,.196,.306],[.912,.23,.257]],.036);for(let b of[.171,.359])t(l,g*b,.207,2.19,.038,.182,.236,.012).rotation.x=-.281;Fh(i,.702*g,.259,2.158,.069,1.64,d,l)}var n_=[[-2.32,.86,.55,.51],[-2.19,.98,.63,.635],[-1.91,1.031,.692,.799],[-1.42,1.069,.754,.898],[-1.14,1.034,.799,.886],[-.88,.989,.846,.86],[-.36,.965,.85,.856],[.36,.98,.896,.905],[.87,1.033,.916,.986],[1.36,1.094,.96,1.036],[1.73,1.07,.979,1.02],[2.04,1.013,.984,.965],[2.22,.942,1.012,.878]],i_=[[-2.49,.953,1.035,1.01],[-2.35,1.055,1.134,1.115],[-1.67,1.08,1.19,1.196],[-1.12,1.028,1.196,1.184],[-.72,1.013,1.18,1.161],[.76,1.015,1.18,1.18],[1.49,1.098,1.15,1.205],[2.21,1.068,1.15,1.194],[2.43,1.01,1.158,1.17]],s_=[[-2.435,.59,.31,.32],[-2.31,.877,.381,.463],[-2.08,1.046,.46,.662],[-1.8,1.086,.503,.801],[-1.425,1.093,.538,.863],[-1.03,1.017,.59,.804],[-.52,.935,.64,.697],[.24,.925,.645,.647],[.73,1.023,.652,.782],[1.39,1.131,.677,.94],[1.86,1.112,.715,.912],[2.246,1.012,.767,.802]],Ao=2*Math.PI,ri=[-1,1];function r_({wheels:i,root:t,index:e,tyre:n,rim:s,disc:r,lip:o,trim:a,kit:l},c,u,f,m){let d=l[5]||0,g=e===1,x=e===2;r.color.set(4475474);let p=new Xe({color:x?[16758812,13490921,15554856][l[6]||0]:e===3?13206059:u?51137:c?15110449:14096665}),h=g?.248:x?.289:c?.249:.267,b=c?.176:.147,y=new Zt,_=(T,S,E,R)=>{zt(y,new Ie(S,E,6,40),T,R).rotation.y=Math.PI/2},v=(T,S,E,R)=>jt(y,T,St(E-R/2,0,0),St(E+R/2,0,0),S,36),M=[[-b,h],[-b,f-.047],[-b+.012,f-.018],[-b+.036,f-.004],...[-.084,-.025,.034,.093].flatMap(T=>[[T-.007,f],[T-.004,f-.013],[T+.004,f-.013],[T+.007,f]]),[b-.028,f-.006],[b-.006,f-.031],[b+.004,f-.057],[b,h],[b-.018,h-.012]];zt(y,new co(M.map(([T,S])=>new It(S,T)),48),n).rotation.z=-Math.PI/2,_(n,h+.022,.007,b),_(o,h+.046,.003,b+.004),v(a,h,.015,.132),v(r,h*.81,.099,.021),_(s,h,.012,b),_(r,h+.007,.0035,b+.009),_(r,h*.78,.0035,.111),_(o,h*.48,.006,.111),_(n,f-.048,.004,b+.003),_(o,h-.018,.008,b-.009);for(let T=0;T<32;T++){let S=T*Ao/32,E=Math.cos(S),R=Math.sin(S);$(y,a,.112,E*h*.704,R*h*.704,.005,.012,.012);let C=S+.052;if($(y,a,.111,Math.cos(C)*h*.605,Math.sin(C)*h*.605,.006,.011,.011),!c){let U=$(y,a,.117,E*(f-.003),R*(f-.003),.045,.003,.006);U.rotation.x=S,U.rotation.y=.38}if(c)for(let U of ri){let D=$(y,n,U*.092,E*(f-.004),R*(f-.004),.162,.029,.054);D.rotation.order="XYZ",D.rotation.x=S,D.rotation.y=U*.19}}x&&(_(p,h+.009,.004,b+.007),v(p,.046,.161,.014),v(o,.031,.171,.015));let w=[g?12:c?8:u?9:5,6,12,7,10,8,16][d];for(let T=0;T<w;T++){let S=T*Ao/w;for(let E of d===1||d===3||d===4||d===6||!d&&(c||g)?[0]:ri){let R=(L,N,G)=>[G,Math.cos(N)*L,Math.sin(N)*L],C=d===6?-.24:d===5?.204:d===3?.37:d===2?.185:c?.09:.055,U=E?e===3?.017:x?.015:.012:d===3?.033:.022,D=[[.046,S,.12],[.12,S+C*.49+E*.02,b+.012],[h,S+C+E*.186,b]];Gt(y,s,D.map(([L,N,G])=>[R(L,N-U/L,G-.018),R(L,N-U/L,G),R(L,N,G+.005),R(L,N+U/L,G),R(L,N+U/L,G-.018)]))}}v(s,.067,.129,.039),v(o,.035,.153,.014);for(let T=0;T<5;T++){let S=T*Ao/5;jt(y,r,St(.146,.05*Math.cos(S),.05*Math.sin(S)),St(.159,.05*Math.cos(S),.05*Math.sin(S)),.008,6)}for(let T=0;T<56;T++){let S=Ao*T/56;if(T%14<4)continue;let E=f-.062;$(y,a,b+.003,E*Math.cos(S),E*Math.sin(S),.003,.019,.005).rotation.x=S+.27}$(y,a,b-.005,-h+.019,0,.032,.029,.014,.004),$(y,r,b+.013,-h+.019,0,.011,.012,.013),Ae(y);for(let T of ri)for(let S of m){let E=Nh[e]?.track??(c?.985:u?1.004:.959),R=y.clone();R.scale.x=T,R.position.set(T*E,f,S),R.userData.radius=f,t.add(R),i.push(R),R.userData.brake=$(t,p,T*(E+.119),f,S+.164,.032,.196,.069,.015)}}function pd(i){let{body:t,index:e,enamel:n,glass:s,trim:r,tyre:o,rim:a,disc:l,lip:c,brass:u,led:f,red:m,mat:d,kit:g}=i,x=e===4,p=e===5,[,,h,,b]=g,y=Nh[e],_=y?.body??(x?i_:p?s_:n_),v=_[0][0],M=_.at(-1)[0],w=y?.radius??(x?.451:.359),T=y?.axles??(x?[-1.544,1.513]:[-1.412,1.401]),S=y?.base??(x?.325:p?.12:.148),E=d(395280,.54,.21),R=d(11384515,.21,.72),C=d(p?51914:16739850,.28,.46),U=new Kt({color:16749583}),D=ri.map(()=>new Kt({color:4462345})),L=(...O)=>$(t,...O),N=(...O)=>L0(t,...O),G=(O,rt,it,st,xt=10)=>jt(t,O,St(...rt),St(...it),st,xt),F=w+(x?.071:.046),q=(O,rt)=>rt+((x?.056:.14)*Math.exp(-((rt-v)**2)*3)-.126*Math.exp(-((rt-M)**2)*3))*O*O,et=Pe(_,9),ut=et.map(([O,rt,it,st])=>{let xt=Math.min(...T.map(Z=>Math.abs(Z-O))),Q=xt<=F?w+Math.sqrt(F**2-xt**2):S,nt=Math.max(S,Q),yt=Math.max(st,nt+.034),dt=Z=>nt+(yt-nt)*Z,I=Math.exp(-xt*xt*6),A=rt+.04*I,z=[[0,it],[rt*.26,it-.007],[rt*.485,it-.025],[rt*.53,it-.019],[rt*.61,it+(yt-it)*.24-.014],[rt*.722,it+(yt-it)*.79],[rt*.84,yt],[rt*.905,yt-.009],[rt*.96,dt(.925)],[rt*.985,dt(.832)],[A,dt(.712)],[A-.008,dt(.66)],[A-.026,dt(.57)],[A-.043,dt(.29)],[A-.029,dt(.17)],[A-.019,nt],[rt-.127,nt+.014]];if(e===3&&O>-.875&&O<.786){let Z=Math.min(1,(O+.875)*10,(.786-O)*10);for(let J=0;J<=5;J++)z[J][1]-=.39*Z;z[5][0]=.754,z[6][0]=.777}if(e!==3&&O>-.94&&O<.92){let Z=Math.min(1,(O+.94)*5,(.92-O)*5);for(let J=0;J<=5;J++)z[J][1]+=(S+.079-z[J][1])*Z}return Ri(z.map(([Z,J])=>[Z,J,q(Z,O)]))});Gt(t,n,ut);for(let O of[ut[0],ut.at(-1)]){let rt=O.slice(6,-6),it=Math.sign(rt[0][2]),st=[0,.09,.21,.49,.73,.89,1].map((xt,Q)=>rt.map(([nt,yt,dt])=>[nt,yt+(S-yt)*xt,dt+it*[0,.014,.017,.001,.017,.009,0][Q]]));Gt(t,n,st);for(let xt of ri){let Q=xt<0?O.slice(0,7):O.slice(-7).reverse();Gt(t,n,[Q,Q.map(()=>[Q.at(-1)[0],S,Q.at(-1)[2]])])}}L(E,0,S+.028,0,1.62,.085,e===1?3.81:4.32,.035);let gt=x?d(16118761,.23,.4):p?c:n;if(!y){let rt=Pe(x?[[-1.186,.919,1.136,1.206,.88],[-.68,.94,1.12,1.71,.822],[-.553,.945,1.125,1.784,.817],[.33,.944,1.137,1.792,.807],[.669,.937,1.14,1.762,.813],[.762,.928,1.14,1.667,.84],[.791,.923,1.14,1.154,.88]]:p?[[-1.419,.437,.497,.564,.386],[-1.127,.567,.509,.701,.485],[-.68,.674,.545,.949,.532],[-.294,.706,.575,1.092,.537],[.18,.677,.57,1.119,.509],[.54,.602,.598,1.05,.449],[1.19,.407,.63,.796,.328],[1.58,.286,.65,.709,.26]]:[[-1.124,.805,.745,.807,.71],[-.942,.871,.753,.929,.735],[-.407,.87,.761,1.245,.679],[-.184,.861,.761,1.305,.668],[.232,.872,.78,1.337,.668],[.571,.883,.794,1.31,.677],[.911,.882,.829,1.225,.713],[1.38,.841,.882,1.051,.72],[1.742,.802,.903,.954,.725]],6).map(([xt,Q,nt,yt,dt])=>{let I=xt<-.27?x?.134:.217:xt>.56?x?-.027:-.227:0,A=yt-nt;return Ri([[0,yt],[dt*.47,yt-.008],[dt*.81,yt-.022],[dt*.954,yt-.041],[dt,yt-.057],[dt+.033,yt-.079],[dt+(Q-dt)*.57,nt+A*.568],[Q-.017,nt+.082],[Q,nt]].map(([z,Z])=>[z,Z,xt+I*z*z]))}),it=x?10:p?18:16,st=x?25:p?30:33;Gt(t,s,rt.slice(0,it+1)),Gt(t,gt,rt.slice(it,st+1).map(xt=>xt.slice(4,-4))),Gt(t,s,rt.slice(st));for(let xt of ri){let Q=(I,A)=>xt<0?I[A]:I.at(-1-A);Gt(t,s,rt.slice(it,st+1).map(I=>xt<0?I.slice(0,5):I.slice(-5)));let nt=rt.slice(it,st+1).map(I=>Q(I,4));N(p?c:n,nt,.022),((I,A,z,Z)=>{let J=rt.slice(I,A+1).map((Y,Ct)=>{let ct=Ct/(A-I)*4,ft=Math.floor(ct);return St(...Q(Y,ft)).lerp(St(...Q(Y,ft+1)),ct-ft).toArray()});N(Z,J,z)})(x?1:2,it,x?.045:.029,p?c:n);let dt=rt.slice(st);if(Gt(t,p?c:n,dt.map((I,A)=>[Q(I,4),Q(I,3),Q(I,2),Q(I,1),Q(I,0)].map(([z,Z,J],Y)=>[z+xt*.009,Z+.004,J+Y/4*.012]))),!p){let I=rt[x?16:27];N(r,[0,1,2,3,4].map(A=>Q(I,A)),x?.041:.022)}}}for(let O of ri){let rt=ct=>et.reduce((ft,vt)=>Math.abs(ft[0]-ct)<Math.abs(vt[0]-ct)?ft:vt),it=[2,5,8,11].includes(e),st=[1,4,7,10].includes(e),xt=[.45,.27,.52,.41,.17,.52,.49,.18,.55,.38,.19,.51][e],[,Q,,nt]=rt(xt),yt=S+(nt-S)*.714,dt=it?c:R;if(L(E,O*Q,yt,xt,.029,.053,.246,.013),L(dt,O*(Q+.02),yt+.003,xt,.018,.026,.193,.009),st&&e!==4){let[,ct,,ft]=rt(.71);L(E,O*ct,S+(ft-S)*.714,.71,.035,.05,.195,.012),L(R,O*(ct+.02),S+(ft-S)*.714,.71,.018,.021,.156)}let I=[-.86,-.61,-.31,0,.31,.61,.86].map(ct=>[O*(rt(ct)[1]-.017),S+.087,ct]);N(dt,I,.012);let A=it?.726:-.746,[,z,,Z]=rt(A),J=S+(Z-S)*.52;L(c,O*(z-.024),J,A,.055,it?.245:.134,.18,.014);for(let ct=-1;ct<=1;ct++)L(it?l:R,O*(z+.009),J+ct*(it?.067:.034),A,.019,.011,.136).rotation.x=it?-.12:.08;L(U,O*(z+.006),J+.1,A,.012,.018,.081);for(let ct of T){let ft=(bt,Wt)=>Array.from({length:33},(Nt,Et)=>{let te=Math.PI*Et/32;return[O*Wt,w+(F+bt)*Math.sin(te),ct+(F+bt)*Math.cos(te)]}),vt=y?y.flare[ct<0?0:1]:x?1.162:p?ct<0?1.109:1.14:ct<0?1.085:1.11;Gt(t,E,[ft(.012,.76),ft(0,vt-.02)]);let ot=[ft(-.003,vt-.027),ft(.012,vt),ft(x?.071:.028,vt-.008),ft(x?.104:.046,vt-.093)];for(let bt of ot){let[Wt,,Nt]=bt[0],Et=bt.at(-1);bt.unshift([Wt-O*.028,S,Nt+.036]),bt.push([Wt-O*.028,S,Et[2]-.036])}if(Gt(t,x?r:n,ot),x)for(let bt of[-1,1])L(E,O*1.058,.335,ct+bt*.54,.206,.27,.062,.019)}if(y)continue;let Y=x?1.258:p?.799:.973,Ct=x?-.614:p?-.38:-.579;if(G(r,[O*(p?.625:.841),Y-.093,Ct+.046],[O*1.072,Y,Ct],.03),L(r,O*1.1,Y,Ct,.241,.119,.162,.055),L(x?C:p?c:n,O*1.1,Y+.032,Ct-.016,.245,.081,.16,.04),L(s,O*1.1,Y+.003,Ct+.083,.197,.075,.014,.007),L(D[O>0?1:0],O*1.105,Y-.008,Ct-.084,.16,.014,.01),L(c,O*(x?1.055:1.005),S+.039,0,x?.19:.119,.096,x?1.956:2.025,.03),L(p?C:x?l:n,O*(x?1.104:1.058),S+.073,0,.028,.018,1.913,.008),!p)for(let ct of x?[-.135,.582]:[.413])L(c,O*(x?1.002:.975),x?1.064:.758,ct,.043,.032,.141,.012)}r_(i,x,p,w,T);let Bt=(O,rt,it,st,xt=.018)=>{let Q=(yt,dt)=>[O*yt,dt,q(yt,rt)+Math.sign(rt)*xt],nt=Pe(st,4);Gt(t,it,nt.map(([yt,dt,I])=>[Q(yt,dt),Q(yt,I)]))},Ot=(O,rt,it,st,xt,Q=.035)=>N(it,st.map(([nt,yt])=>[O*nt,yt,q(nt,rt)+Math.sign(rt)*Q]),xt),Ht={head:x?[.809,.935,-2.486,.89,.32]:p?[.876,.557,-2.141,.71,.31]:[.789,.551,-2.269,.864,.29],tail:x?[.887,.863,2.39,.62,.76]:p?[.729,.653,2.24,1.08,.32]:[.681,.747,2.22,.99,.3],pipe:x?[.799,.333,2.53,.51,.44]:p?[.11,.516,2.37,.51,.47]:[.711,.31,2.277,.73,.47],strength:.31,indicate(O,rt){D.forEach((it,st)=>it.color.set(O*ri[st]>.4&&rt<.45?16753180:3741459))}};y&&(Object.assign(Ht,y.optics),dd({...i,rows:ut,black:E,chrome:R,lamps:D,b:L,line:N,tube:G,facet:Bt,trace:Ot,base:S,front:v,rear:M,zAt:q,axles:T}));for(let O of ri){let rt=D[O>0?1:0];if(!y){if(x){Bt(O,v,r,[[0,.597,1.046],[.586,.6,1.044],[.721,.718,1.042],[.971,.747,1.024],[1.013,.84,.959]],.036);for(let Q=0;Q<6;Q++)L(c,O*.281,.677+Q*.057,-2.538,.569,.025,.027,.008);L(E,.806*O,.89,-2.516,.405,.269,.076,.038),Ot(O,v,f,[[.66,.958],[.795,.971],[.956,.971]],.017,.113),Ot(O,v,f,[[.677,.873],[.731,.819],[.928,.824],[.958,.868]],.016,.116),L(rt,.805*O,.763,-2.56,.245,.018,.014),L(r,O*.883,.843,2.36,.213,.591,.096,.044);for(let Q=0;Q<4;Q++)L(m,O*.882,.646+Q*.132,2.418,.133,.086,.02,.01);L(rt,O*.883,1.116,2.416,.146,.042,.018,.009),L(E,O*.876,1.249,1.543,.124,.126,1.573,.036),G(c,[O*.798,1.235,.913],[O*.798,1.691,.902],.057),G(c,[O*.798,1.691,.902],[O*.798,1.25,1.655],.058);for(let Q of[-2.521,2.465])L(E,O*.802,.495,Q,.513,.217,.187,.053),zt(t,new Ie(.067,.022,8,18),C,O*.574,.454,Q+Math.sign(Q)*.132);for(let Q=0;Q<4;Q++)L(U,O*(.073+Q*.149),1.842,-.686,.115,.065,.035,.014);for(let Q=0;Q<4;Q++)L(c,O*(.395+Q*.052),1.178,-1.566,.031,.025,.618,.011);N(C,[[O*.188,1.188,1.034],[O*.188,1.44,1.149],[O*.188,1.464,1.591],[O*.188,1.44,1.964],[O*.188,1.187,2.13]],.024),L(R,O*.188,1.44,1.93,.063,.028,.099,.008),L(r,O*.972,.269,2.041,.274,.295,.049,.014),G(c,[O*.805,1.637,.808],[O*.847,1.191,.803],.054);for(let Q=0;Q<3;Q++)L(c,O*.756,.516+Q*.039,-2.621,.251,.021,.023,.01)}else if(p){let Q=Pe([[-2.389,.047,.329,.286],[-2.241,.142,.404,.336],[-1.934,.264,.5,.415],[-1.408,.344,.556,.511],[-1.081,.339,.576,.547]],5);Gt(t,c,Q.map(([I,A,z,Z])=>[[0,z,I],[O*A*.69,z-.005,I],[O*A,Z,I]])),g[1]||N(C,Q.map(([I,A,z])=>[O*.94*A,z+.004,I]),.011,20);let nt=Pe([[.731,.446,.531],[.788,.358,.601],[.894,.287,.64],[.973,.286,.563],[1.003,.343,.411]],5);Gt(t,E,nt.map(([I,A,z])=>[[O*I,A,-2.284+.41*(I-.761)],[O*I,z,-2.202+.36*(I-.761)]]));for(let I=0;I<3;I++){let A=-2.235+I*.015;L(f,O*.867,.454+I*.078,A,.154,.022,.021,.01)}L(rt,O*.871,.406,-2.247,.134,.014,.022),Bt(O,v,E,[[0,.122,.267],[.226,.116,.26],[.517,.147,.217],[.563,.192,.201]]);let yt=Pe([[.506,.155,.183],[.751,.123,.296],[.947,.142,.313],[1.036,.182,.227]],4);Gt(t,E,yt.map(([I,A,z])=>[[O*I,A,-2.444+.498*(I-.49)],[O*I,z,-2.388+.461*(I-.49)]])),N(c,[[O*.5,.134,-2.421],[O*.824,.126,-2.292],[O*1.042,.165,-2.186],[O*1.079,.254,-1.961]],.036),N(C,[[0,.107,-2.487],[O*.642,.114,-2.413],[O*1.056,.119,-2.218],[O*1.091,.185,-1.844]],.013);for(let I=0;I<5;I++)L(c,O*.875,.871-I*.009,-1.433+I*.069,.212,.021,.034,.008);let dt=Pe([[-.51,.935,.24,.258],[.014,.974,.208,.432],[.591,1.039,.205,.675],[.866,1.077,.26,.731],[.969,1.09,.361,.588]],4);Gt(t,E,dt.map(([I,A,z,Z])=>[[O*A,z,I],[O*(A+.019),Z,I]])),N(n,dt.map(([I,A,z,Z])=>[O*(A+.019),Z,I]),.029),N(c,[[O*.531,1.041,.294],[O*.615,.921,.864],[O*.728,.864,1.432],[O*.841,.837,1.981]],.047),Bt(O,M,E,[[0,.332,.72],[.413,.314,.701],[.772,.36,.765],[.993,.439,.7],[1.018,.594,.639]],.042);for(let I of[.577,.637])Ot(O,M,m,[[.384,I-.047],[.552,I+.021],[.78,I+.055],[.918,I+.021],[.978,I-.036]],.014,.068);Ot(O,M,rt,[[.767,.53],[.883,.512],[.959,.482]],.013,.072);for(let I=0;I<4;I++)L(r,O*(.191+I*.22),.217,2.19,.039,.336,.469,.019).rotation.x=-.16;Ot(O,M,C,[[0,.087],[.473,.087],[.796,.12],[1.03,.306]],.013,.197)}else{Bt(O,v,E,[[.035,.17,.232],[.123,.164,.378],[.272,.167,.448],[.551,.169,.448],[.672,.176,.392],[.714,.192,.253]],.034);for(let nt=0;nt<11;nt++){let yt=.13+nt*.047,dt=.177+Math.sin(nt*.3)*.074;L(c,O*yt,.185+dt/2,q(yt,v)-.041,.011,dt,.016)}for(let nt of[.218,.267,.316,.365])Ot(O,v,c,[[.13,nt],[.368,nt],[.622,nt]],.006,.048);Bt(O,v,r,[[.744,.196,.227],[.812,.205,.366],[.881,.246,.427],[.938,.278,.304]],.019);let Q=Pe([[.494,.51,-2.316,.004],[.664,.541,-2.279,.066],[.855,.572,-2.227,.083],[.938,.627,-2.134,.052],[.964,.697,-2.029,.004]],5);Gt(t,E,Q.map(([nt,yt,dt,I])=>[[O*nt,yt-I*.61,dt],[O*nt,yt,dt-.016],[O*nt,yt+I*.77,dt+.044],[O*nt,yt+I,dt+.093]]));for(let nt of[.718,.826]){let yt=nt<.8?-2.29:-2.259,dt=nt<.8?.557:.58;G(R,[O*nt,dt,yt+.052],[O*nt,dt,yt],.04,16),G(f,[O*nt,dt,yt],[O*nt,dt,yt-.004],.024,16)}N(f,Q.map(([nt,yt,dt,I])=>[O*nt,yt-I*.565,dt-.008]),.011),N(rt,[[O*.879,.548,-2.23],[O*.938,.598,-2.156],[O*.966,.67,-2.076]],.012),Bt(O,M,r,[[.291,.767,.774],[.535,.692,.796],[.812,.685,.815],[.965,.764,.821],[.981,.799,.806]],.027),Ot(O,M,m,[[.327,.752],[.543,.706],[.804,.705],[.949,.768]],.012,.043);for(let nt=0;nt<3;nt++){let yt=.579+nt*.101;Ot(O,M,m,[[yt,.727],[yt+.032,.75],[yt+.055,.792]],.015,.047)}Ot(O,M,rt,[[.704,.656],[.829,.67],[.941,.709]],.012,.049),Bt(O,M,r,[[0,.128,.401],[.321,.128,.425],[.639,.148,.47],[.861,.176,.419],[.938,.219,.311]],.023);for(let nt=0;nt<3;nt++)L(c,O*(.067+nt*.141),.19,2.204,.024,.169,.246,.011).rotation.x=-.22;N(n,[[0,1.007,2.212],[O*.445,1.005,2.187],[O*.733,.975,2.157],[O*.898,.917,2.103]],.022)}let[it,st,xt]=Ht.pipe;for(let[Q,nt,yt]of[[R,x?.063:.099,.011],[E,x?.051:.082,.019]]){let dt=G(Q,[O*it,st,xt-(p?.289:.175)],[O*it,st,xt-.054+yt],nt,28);dt.scale.x=p||x?1:1.34}}if(b===1)for(let it of[v,M]){let st=it+Math.sign(it)*(x?.195:.102),xt=O*.386,Q=S+.124;G(E,[xt,Q,it-.15*Math.sign(it)],[xt,Q,st],.026),zt(t,new Ie(.053,.014,6,18),u,xt,Q,st)}if(b===2)for(let it of[.142,.377]){let st=x?.798:p?.303:.392;G(r,[O*it,st,v+.056],[O*it,st,v-.152],.104,20),G(f,[O*it,st,v-.152],[O*it,st,v-.161],.082,20)}if(b===4){for(let it of[-.75,.75])L(c,O*1.039,S+.085,it,.043,.169,.411,.018).rotation.x=it*.33;L(u,O*1.04,S+.009,0,.045,.046,1.913,.015)}if(b===5){let it=S+.108;L(r,O*.651,it,v-.008,.377,.137,.179,.04);for(let st=-1;st<=1;st++)L(f,O*.651+st*.106,it,v-.102,.083,.072,.017,.008)}if(b===3)for(let it=0;it<3;it++)L(c,O*(.977+it*.021),S+.08+it*.072,v+.316,.225,.028,.462,.012).rotation.x=-.165}if(x){L(gt,0,1.759,.069,1.681,.088,1.412,.044),L(r,0,1.828,-.594,1.311,.132,.153,.044),L(E,0,1.175,1.567,1.796,.075,1.528,.018),L(n,0,1.197,2.363,1.786,.098,.149,.032),L(r,0,1.041,2.442,.384,.084,.036,.014),L(m,0,1.687,.789,.398,.036,.051,.016),G(c,[-.806,1.69,.9],[.806,1.69,.9],.056);for(let O=-5;O<=5;O++)L(r,O*.14,1.211,1.57,.048,.037,1.375,.012);G(o,[0,1.207,1.586],[0,1.442,1.586],.437,40),G(a,[0,1.438,1.586],[0,1.448,1.586],.243,32),G(E,[0,1.447,1.586],[0,1.452,1.586],.193,32);for(let O=0;O<32;O++){let rt=O*Ao/32;L(o,.417*Math.cos(rt),1.333,1.586+.417*Math.sin(rt),.075,.225,.048).rotation.y=-rt}for(let O of[-2.522,2.436]){L(r,0,.493,O,1.959,.211,.157,.036),L(l,0,.391,O+Math.sign(O)*.067,.859,.209,.086,.031);for(let rt=-2;rt<=2;rt++)L(E,.123*rt,.379,O+Math.sign(O)*.114,.067,.087,.019,.007)}}else{for(let O of[v,M]){let rt=Array.from({length:37},(it,st)=>{let xt=(st-18)*.056,Q=xt*xt,nt=Math.sign(O),yt=O+nt*(.072-Q*((p||e===2)&&O<0?.269:.175)-.209*Q**6),dt=S-.031+Q**3*.046;return[[xt,dt,yt-nt*.325],[xt,dt,yt],[xt,dt+.013,yt+nt*.008],[xt,dt+.045,yt],[xt,dt+.056,yt-nt*.281]]});Gt(t,c,rt,!0)}if(p){for(let O=0;O<8;O++)L(c,0,.833-O*.012,1.18+O*.117,.846,.038,.087,.016).rotation.x=.196;L(E,0,.263,2.251,1.584,.261,.141,.049)}}if(!y&&(h||p)){let O=h>=2||!h&&p,rt=x?1.246:p?.827:1.006,it=rt+(O?p?.363:.265:.021),st=M-.148;if(O)for(let xt of ri)N(c,[[xt*.633,rt-.165,st+.03],[xt*.587,it-.209,st-.055],[xt*.547,it,st]],.043),L(r,xt*1.04,it+.011,st,.038,h===3?.245:.141,.396,.017).rotation.x=-.1;for(let xt=0;xt<(h===3?2:1);xt++){let Q=Array.from({length:21},(nt,yt)=>{let dt=(yt-10)*(O?.105:.088),I=it+.043*dt*dt+.105*xt,A=st-.113*dt*dt;return[[dt,I,A-.156],[dt,I+.022,A-.112],[dt,I+.039,A+.145],[dt,I+.009,A+.158],[dt,I-.017,A-.092],[dt,I,A-.156]]});Gt(t,c,Q,!0)}}let W=e===2||p,ht=W?.32:.462,at=W?-.538:0,Tt=[.537,.724,.481,.468,.831,.476,.662,.586,.321,.483,.711,.548][e],Mt=q(at,M)+(W?.088:.037);L(c,at,Tt,Mt-.038,ht+.053,.148,.102,.021),L(R,at,Tt,Mt+.014,ht,.119,.006),L(E,at,Tt,Mt+.019,ht-.012,.106,.006);for(let O=0;O<3;O++)L(O===2?R:u,at-.102+.026*O,Tt,Mt+.026,.018,.071,.008).rotation.z=-.32;let $t=["07","24","38","46","55","91","68","32","86","17","63","99"][e],fe=["abcdef","bc","abdeg","abcdg","bcfg","acdfg","acdefg","abc","abcdefg","abcdfg"];for(let O=0;O<2;O++){let rt=at+.004+O*.072;for(let it of fe[$t[O]]){let st="abcdefg".indexOf(it),xt=st===0||st===3||st===6,Q=[0,1,1,0,-1,-1,0][st]*.022,nt=[2,1,-1,-2,-1,1,0][st]*.018;L(f,rt+Q+nt*.12,Tt+nt,Mt+.026,xt?.05:.012,xt?.011:.036,.005)}}let B=_.at(-1)[2]-.055;L(c,0,B,M+.015,.352,.044,.042,.008);for(let O=-5;O<=5;O++)L(m,O*.029,B,M+.04,.025,.017,.008);return Ht}function md(i,t,e,n,s=0){let r=n===1&&!s,o=s===1||!s&&[2,3,4,7,8,9,11].includes(n),a=r?"vec3(.94,.97,1.)":n===5&&!s?"vec3(.0,.47,.50)":["vec3(.009,.013,.021)","vec3(0.)","vec3(.93,.95,1.)","vec3(1.,.19,.012)","vec3(.014,.69,.86)","vec3(.94,.016,.031)","vec3(.98,.60,.048)","vec3(.96,.94,.84)","vec3(.22,1.,.69)","vec3(1.,.37,.009)","vec3(.84,.97,1.)"][s];i.onBeforeCompile=l=>{dr(l,t),l.uniforms.scenery={value:t},l.vertexShader=`varying vec3 chassis;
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
    outgoingLight*=.978+.045*fleck;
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
  #include <opaque_fragment>`)},i.customProgramCacheKey=()=>e?"gp-glass":"gp-lacquer-"+n+"-"+s}var Bh;function o_(i){if(!Bh){let s=function(r,o,a,l,c,u){n.filter="blur("+u+"px)",n.fillStyle="rgba(3,6,13,"+c+")",n.beginPath(),n.roundRect(r-a/2,o-l/2,a,l,a*.21),n.fill()},e=document.createElement("canvas");e.width=256,e.height=512;let n=e.getContext("2d");s(128,256,148,342,.68,13),s(128,256,147,343,.91,4);for(let r of[52,204])for(let o of[149,363])s(r,o,28,46,.99,3);Bh=new We(e)}let t=new Kt({map:Bh,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2});zt(i,new de(3.3,6.6),t,0,.033,0).rotation.x=-Math.PI/2}function gd(i,t,e,n=[0,0,0,0,0,0]){let s=new Zt,r=new Zt,o=[];s.add(r);let[a,l,,c]=n,u=(L,N=.45,G=.12)=>new Xe({color:L,roughness:N,metalness:G,side:oe}),f=new ho({color:jn[t],roughness:.185,metalness:.55,clearcoat:.96,clearcoatRoughness:.088,side:oe}),m=u(595487,.095,.54),d=u(1054241),g=u(921620,.91),x=u([12897493,4277842,14190160,16764231,14409963,7653887,14559302,2023588,16750190,16252159,15314262,1513249][a],.2,.67),p=u(5727339,.5,.6);md(f,e,!1,i,l),md(m,e,!0,i),m.transparent=!0,m.depthWrite=!1,m.opacity=.39,m.forceSinglePass=!0;let h=U0(i,jn[t],n);s.add(h.root),h.root.visible=i!==3;let b=u(1514529,.26,.49),y=u(14651443,.34,.45),_=new Kt({color:[15400959,3464191,16757015,13597951,6684606,16742307,16774239,16750960,10205439][c]}),v=new Kt({color:16721208});a||x.color.set([7897228,16448250,4539204,13867617,11893057,4542814,12832466,2634561,14733207,14267776,2238261,14542831][i]),i===1&&!a&&(x.metalness=.21);let M=pd({body:r,root:s,wheels:o,index:i,enamel:f,glass:m,trim:d,tyre:g,rim:x,disc:p,lip:b,brass:y,led:_,red:v,mat:u,kit:n}),[w,T,S,E,R]=[[.711,.31,2.247,.095,1.34],[.094,.311,2.07,.074,1],[.111,.481,2.517,.09,1],[.702,.259,2.163,.067,1.64],[.799,.333,2.5,.061,1],[.11,.516,2.34,.095,1],[.693,.301,2.39,.084,1],[.687,.366,2.35,.084,1],[.141,.433,2.49,.084,1],[.663,.279,2.448,.084,1],[.714,.381,2.27,.084,1],[.33,.345,2.547,.084,1]][i];for(let L of[-1,1]){for(let[F,q,et]of[[p,E,0],[b,E*.82,.004]])zt(r,new Ie(q,.006,6,32),F,L*w,T,S+et).scale.x=R;let N=[.36,.43,.52,.39,.42,.46,.36,.35,.54,.34,.431,.535][i],G=i===4?.265:.142;for(let F of[N,N+.122]){let q=$(r,b,L*F,G,S-.395,.026,.109,.66,.01);q.rotation.x=-.13,$(r,p,L*F,G-.011,S-.068,.028,.088,.013).rotation.x=-.13}}Ae(r);let C=ld(r,f,m,b,p,o);o_(s),s.traverse(L=>{L.isMesh&&!L.material.transparent&&(L.receiveShadow=!0)});let U=i===11&&!n[2]?new Zt:null;if(U){r.add(U),U.position.set(0,.826,2.18),$(U,b,0,.035,.123,1.873,.052,.304,.021),$(U,v,0,.045,.282,.721,.014,.012);for(let L of[-1,1])$(U,b,L*.9,.075,.12,.028,.102,.309,.01)}let D=a_(r,M,_.color);return{root:s,body:r,wheels:o,cabin:h.root,red:v,finish(L,N){h.move(L),C(L,N),U&&(U.rotation.x=-Math.min(1,L.v/38)*(.135+(L.brake?.787:0)))},lightColor:_.color,glow(L,N,G,F,q=0){D(L,N,q),M.indicate(G,F)}}}var Oh;function a_(i,t,e){if(!Oh){let a=document.createElement("canvas");a.width=a.height=96;let l=a.getContext("2d"),c=l.createRadialGradient(48,48,0,48,48,48);for(let[u,f]of[[0,1],[.12,.75],[.34,.28],[.7,.065],[1,0]])c.addColorStop(u,"rgba(255,255,255,"+f+")");l.fillStyle=c,l.fillRect(0,0,96,96),Oh=new We(a)}let n=(a,l)=>new tr({map:Oh,color:a,opacity:l,transparent:!0,blending:Ei,depthWrite:!1}),s=n(e,t.strength),r=n(16717320,.47),o=n(6744831,0);for(let a of[-1,1])for(let[l,c,u,f,m,d]of[[s,...t.head],[r,...t.tail],[o,...t.pipe]]){let g=new jr(l);g.position.set(c*a,u,f),g.scale.set(m,d,1),i.add(g)}return(a,l,c)=>{s.opacity=t.strength+.34*c,r.opacity=a?1:.44+.28*c,o.opacity=l>0?.96:0}}var _s=[126],Zn=i=>i%2?1:-1,c_=[[[350,399],[788,844]],[[430,527],[1086,1160]],[[312,422],[658,802],[1172,1332]],[[539,698],[1190,1341],[1665,1730]]],l_=[[48,217],[938,1102]];function Zc(i,t,e){let n=e?.scene==="span"?l_:e?.gaps??c_[t],s=Math.min(...n.map(([r,o])=>Math.max(r-i,i-o)));return ni.smoothstep(s,-12,29)}function oi(i,t,e){return Zc(i,t,e)*([1.85,3.1,.85,.48][t]+[.66,1.3,.45,.08][t]*Math.sin(i/Vt*Math.round(Vt*.0075)*2*Math.PI))}function xd(i,t,e,n,s){let r=Zn(n),o=new Map;function a(u){let f=2*Math.PI*u/Vt,m=oi(u,n,s),d=Zc(u,n,s),g=.68*Math.sin(39*f)+.28*Math.cos(75*f),x=(v,M)=>e(u,r*v,M),p=11.9+g,h=[e(u,-r*8.12,-.06),e(u,-r*7.34,-.016),x(7.34,-.016),x(8.12,-.06),x(p,-.21),x(p+.17,m),x(14,m-.04)],b=ys(u,n),y=([6,10,21,0][n]+[3,6,12,0][n]*Math.sin(f*5)+(n===3?.3:2.35)*Math.sin(17*f)+1.1*Math.cos(58*f)+g)*d;for(let v=1;v<=7;v++){let M=.49*Math.sin(117*f+v)+.82*Math.sin(f*39+v*.3),w=[0,.09,.24,.29,.56,.61,.94,1][v];h.push(x(14+v*1.28+M,m-.04+w*y*(b+(1-b)*ni.smoothstep(v,5,7))+M*.5))}let _=h.at(-1).y-e(u).y;for(let v=1;v<=4;v++){let M=_-(_+e(u).y+6)*[0,.17,.52,.79,1][v];h.push(x(22.9+v*1.14+1.04*Math.sin(f*36+v)+g,M+Math.sin(77*f+v)*.92))}if(d<1)for(let v=4;v<h.length;v++){let M=x(8.11+(v-4)*.067,-1.65);M.y=Math.min(M.y,-5.3),h[v].lerp(M,1-d)}return h}function l(u,f,m,d,g,x,p,h,b,y){o.has(u)||o.set(u,{pos:[],uv:[]});let{pos:_,uv:v}=o.get(u);for(let M of[f,m,d,m,g,d])_.push(M.x,M.y,M.z);if(y)for(let M of[f,m,d,m,g,d])v.push(M===f||M===m?x:p,M.y/y+(M===f||M===d?h:b));else v.push(x,h,x,b,p,h,x,b,p,b,p,h)}let c=a(0);for(let u=0;u<Vt;u+=2){let f=a(u+2);for(let m=0;m<c.length-1;m++){if(m===1)continue;let d=m>=6&&n!==3,g=m===4||m>4&&n===3,x=g?"stone":d?n===2?"sandstone":"granite":"ground",p=d?n===2?27:13:g?4:5,h=d?(m-6)*.06:0,b=d?.06:g?.024:.73;l(x,c[m],c[m+1],f[m],f[m+1],u/p,(u+2)/p,h,h+b,d||g?p:0)}c=f}for(let[u,{pos:f,uv:m}]of o){let d=t[u];d.wrapS=d.wrapT=qs,d.anisotropy=4;let g=new le;g.setAttribute("position",new Qt(f,3)),g.setAttribute("uv",new Qt(m,2)),g.computeVertexNormals();let x=new nn({map:d,side:oe,color:u==="ground"?[12571020,12570013,16759698,7829381][n]:16777215});u==="ground"&&(x.onBeforeCompile=h=>{h.fragmentShader=h.fragmentShader.replace("#include <map_fragment>",`
       vec3 grass=texture2D(map,vMapUv).rgb;
       vec3 soil=texture2D(map,vMapUv.yx*2.7+.45).rgb;
       float dry=smoothstep(.015,.26,texture2D(map,vMapUv*.29).r);
       diffuseColor.rgb*=mix(grass,soil,.28)*mix(vec3(.76,.88,.65),vec3(1.22,1.,.88),dry);
      `)}),(u==="granite"||u==="sandstone")&&(x.onBeforeCompile=h=>{h.fragmentShader=h.fragmentShader.replace("#include <map_fragment>",`
        vec2 uvRock=vMapUv;
        float mask=texture2D(map,uvRock*.41+.17).r;
        vec3 fine=texture2D(map,uvRock*1.13+mask*.09).rgb;
        vec3 coarse=texture2D(map,uvRock*vec2(-.61,.74)+.28).rgb;
        diffuseColor.rgb*=mix(fine,coarse,clamp(mask*2.4,.07,.77))*(.81+mask*.84);
        `)});let p=zt(i,g,x);p.castShadow=p.receiveShadow=!0}}var vd=[[44,72,156,246,275,463,567,681,758,889,981,1035,1144],[56,135,265,365,565,736,853,989,1197,1366],[51,82,284,447,537,851,955,1067,1126,1390,1552],[36,64,92,163,261,291,321,373,456,739,817,868,928,958,1037,1138,1164,1368,1440,1470,1543,1631,1755]];function ys(i,t){let e=Math.min(...vd[t].map(n=>Math.min(Math.abs(i-n),Vt-Math.abs(i-n))));return ni.smoothstep(e,10,24)}function _d(i,t,e,n,s,r,o){let a=s(2303788),l=s(5847080),c=s(15722452),u=h=>new Kt({color:h,side:oe}),f=u(16186111),m=u(16762232),d=[],g=r[["villa","lodge","workshop","warehouse"][e]];g.anisotropy=8;function x(h,b,y,_,v,M=e){let w=new Zt;w.position.copy(h),w.rotation.y=b,w.updateMatrix();let T=new Dn(y,_,v);T.translate(0,_/2,0),T.applyMatrix4(w.matrix),d.push(T);let S=[s(10044712),s(5328716),s(7879463),a][M];if($(w,s(7234392),0,-1.36,0,y+.3,2.76,v+.32),$(w,a,0,_,0,y+.53,.26,v+.72),M<2){let C=M===1?.46:.22,U=y/2*Math.tan(C),D=new le().setFromPoints([St(-y/2,_,0),St(0,_+U,0),St(y/2,_,0)]);D.computeVertexNormals();for(let L of[-1,1])zt(w,D.clone(),M?l:c,0,0,L*v/2),$(w,S,L*y*.25,_+U*.5,0,(y*.5+1.2)/Math.cos(C),.32,v+1.5).rotation.z=-L*C,$(w,M?l:c,L*y*.25,_+U*.5,v/2+.76,(y*.5+1.2)/Math.cos(C),.22,.16).rotation.z=-L*C;$(w,s(7955541),-y*.29,_+U*.5,0,.92,U+1.6,.93)}let E=M===2?_*.68:_*.49,R=[c,l,a,a][M];$(w,R,0,E,v/2+.56,y+.6,.21,1.43);for(let C=0;C<=4;C++){let U=(C/4-.5)*y;$(w,R,U,E/2,v/2+1,.18,E,.18),M===3&&$(w,m,U,E*.69,v/2+1.12,.21,.47,.16)}if(M<2){for(let C=-9;C<=9;C++)$(w,R,y*C/19,E+.52,v/2+1.21,.069,1.01,.07);for(let C=-1;C<=1;C++){let U=$(w,M===0?c:l,C*y*.329,_*.88,v/2+.51,y*.276,.11,1.08);U.rotation.x=.23}}else for(let C=-2;C<=2;C++)$(w,M===3?m:a,C*y*.219,E-.25,v/2+1.17,1.28,.072,.32);if(M<2)for(let C of[.41,.97])$(w,a,0,E+C,v/2+1.23,y,.063,.07);M===3&&$(w,m,0,_-.27,v/2+.1,y,.072,.1),H0(w,M,y,_,v,E,s,m,f,o);for(let C of[...w.children])C.applyMatrix4(w.matrix),t.add(C)}for(let h of vd[e]){if(si(o,h,12))continue;let b=Zn(e),y=n(h,-b).sub(n(h)),_=n(h,b*(18.25+Math.cos(h)*.68),oi(h,e,o)-.13);if(x(_,Math.atan2(y.x,y.z),[17,13,20,21][e]+2*Math.sin(h),[8,7,6,10][e]+Math.sin(h*3),8.5+Math.sin(h*1.6)),h%3!==0){let v=n(h+3,b*23,oi(h,e,o)+[3.7,3,1,6.7][e]);x(v,Math.atan2(y.x,y.z)+.16*Math.cos(h),[13,10,12,15][e],e===3?10+5*Math.sin(h):4.9,6.6)}}if(e===0&&o?.biome==null)for(let h of _s){let b=n(h-7,34,.33);x(b,h*.31,7.2,3.9,5)}let p=zt(i,Wc(d),e===3?new Kt({map:g}):new nn({map:g,emissive:2369322,emissiveMap:g}));if(p.castShadow=p.receiveShadow=!0,o?.biome!=null&&cd(t,o.scene,n,s),e===1&&o?.biome==null){let h=[];for(let b of[115,365,739,1015,1355]){let y=n(b-27,-39,14),_=n(b+11,14,22);for(let v of[y,_])jt(t,a,St(v.x,-5,v.z),v,.41,8,.23),$(t,a,v.x,v.y,v.z,1,1,5);for(let v of[-2,2]){let M=y.clone().add(St(0,0,v)),w=_.clone().add(St(0,0,v));jt(t,a,M,w,.048,5),h.push({at:T=>M.clone().lerp(w,T),heading:Math.atan2(M.z-w.z,w.x-M.x)})}}qc(t,h,s)}if(e===3){let h=s(5265510),b=[];for(let w=0;w<Vt;w+=20){if(si(o,w))continue;let T=w%40===0,S=T?-7.99:8.14,E=n(w,S,-.23),R=n(w,S,T?9.3:5.2);jt(t,h,E,R,.126,8,.081),b.push([R,T]);let C=new Zt;C.position.copy(R);let U=n(w-1).sub(n(w));if(C.rotation.y=Math.atan2(U.x,U.z)+(T?.63:-.8),C.rotation.x=.37,T){$(C,a,0,0,0,1.96,1.23,.19);for(let D=-2;D<3;D++)for(let L=-1;L<2;L++)$(C,f,D*.38,L*.39,.109,.315,.323,.06)}else $(C,h,0,0,0,.62,.14,.59),$(C,m,0,-.3,0,.39,.57,.38);C.updateMatrix();for(let D of[...C.children])D.applyMatrix4(C.matrix),t.add(D)}let y=new $e({transparent:!0,depthWrite:!1,blending:Ei,vertexShader:`varying vec2 offset;varying vec3 tint;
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
      }`}),_=new ln(new de,y,b.length);b.forEach(([w,T],S)=>{_.setMatrixAt(S,new re().makeScale(T?9:5,1,1).setPosition(w)),_.setColorAt(S,new Dt(T?13098239:16759915))}),i.add(_);let v=n(162,0,12),M=(w,T,S=0)=>v.clone().add(St(w,T,S));$(t,h,...v.toArray(),527,2,12);for(let w of[-5.7,5.7]){jt(t,f,M(-263,1,w),M(263,1,w),.13);for(let T of[-72,52,180,-199]){let S=M(T,39,w*.28);jt(t,c,M(T,0,w),S,1.71,8,.74),jt(t,f,M(T,0,w+Math.sign(w)*1.47),S,.19,6),jt(t,h,M(T,-31,w),M(T,-.75,w),2.12);for(let E=1;E<=8;E++)for(let R of[-1,1])jt(t,f,M(T,21+2*E,w*.33),M(T+R*(7+7*E),1,w),.086,4)}}}}function h_(i){let t=[],e=[],n=(o,a,l,c)=>[a*Math.cos(o)-c*Math.sin(o),l,a*Math.sin(o)+c*Math.cos(o)];function s(o,a,l,c){for(let u of[o,a,l]){t.push(...u);let f=(.39+.85*u[1])*c;e.push(f,f,f*.89)}}for(let o=0;o<(i?36:22);o++){let a=o*2.39996,l=Math.sqrt((o+.5)/(i?36:22)),c=.98-.48*l+.21*Math.sin(a*4),u=i?.075:.028,f=n(a,l*.27,0,0),m=n(a,l*.56,c*.67,u),d=n(a,l*.52,c*.71,0),g=n(a,l*.56,c*.67,-u),x=n(a,l*.94,c,0);s(f,m,d,.84),s(f,d,g,1.11),s(d,m,x,.98),s(d,x,g,1.23)}let r=new le;return r.setAttribute("position",new Qt(t,3)),r.setAttribute("color",new Qt(e,3)),r.computeVertexNormals(),r}function $c(i,t,e){let n=i.onBeforeCompile,s=i.customProgramCacheKey();i.customProgramCacheKey=()=>s+"-gust-"+e,i.onBeforeCompile=function(r,o){n.call(this,r,o),r.uniforms.gust=t,r.vertexShader=`uniform float gust;
`+r.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   float phase=dot(instanceMatrix[3].xz,vec2(.24,.087));
   float tipWeight=${e<.1?"pow(clamp(position.y+.5,0.,1.),2.)":"position.y*position.y"};
   transformed.x+=${e.toFixed(3)}*tipWeight*(sin(phase+gust*1.74)+.37*sin(gust*3.73+phase*2.));
   `)}}function yd(i,t,e,n,s){let r=[],o=[],a=[[9020738,5797684,10008151],[10130734,7967319,11501864],[13935445,9663545,9998413],[3302994,3561539,4549462]][e];for(let l=0;l<Vt;l+=2){if(si(n,l)||oi(l,e,n)<.39)continue;let c=Math.sin(l*.173)+.42*Math.cos(l*3.7);if(!(c<-.67))for(let u=0;u<3;u++){let f=l*1.761+u*2.38,m=u===2,d=(m?.97:.57)+.24*c+.14*Math.sin(f),g=Zn(e)*((m?9.85:8.84)+.3*Math.sin(f*3)),x=new re().makeRotationY(f);x.scale(new k(d*(m?.95:.72),d*1.32,d*.76)),x.setPosition(t(l+u*.68,g,-.11)),(m?o:r).push([x,new Dt(a[(l+u)%3]).multiplyScalar(.83+.21*Math.cos(f))])}}for(let l of[r,o]){if(!l.length)continue;let c=new nn({vertexColors:!0,side:oe});$c(c,s,.175);let u=new ln(h_(l===o),c,l.length);l.forEach(([f,m],d)=>{u.setMatrixAt(d,f),u.setColorAt(d,m)}),u.name=l===o?"Roadside shrubs":"Grass",u.receiveShadow=!0,i.add(u)}}function Md(i,t,e,n,s){let r=[],o=[],a=[[16765826,16744814,16774111],[16036163,16046712,14970171],[16113303,14981192,15188858],[12298476,7570877,8435136]][e];function l(d,g,x,p){r.push(...d,...g,...x);for(let h of[.65,1,.86])o.push(...new Dt(p).multiplyScalar(h).toArray())}for(let d=0;d<10;d++){let g=.75*Math.cos(2.4*d),x=.52*Math.sin(3.8*d),p=.56+.36*Math.sin(d*1.3)**2,h=[g,p,x],b=[g+.18,p*.78,x+.05];l([g-.02,0,x],[g+.025,0,x],h,5862203),l([g,p*.34,x],b,[g+.06,p*.52,x+.04],9019461);let y=(_,v,M)=>[g+Math.cos(_)*v,p+M,x+Math.sin(_)*v];for(let _=0;_<5;_++){let v=_*1.257+d;l(h,y(v,.087,.03),y(v+.91,.102,.058),a[d%3]),l(h,y(v+.91,.102,.058),y(v+.35,.069,.096),a[(d+1)%3])}}let c=new le;c.setAttribute("position",new Qt(r,3)),c.setAttribute("color",new Qt(o,3)),c.computeVertexNormals();let u=new nn({side:oe,vertexColors:!0});$c(u,s,.14);let f=[];for(let d=7;d<Vt-3;d+=4)if(!(si(n,d)||oi(d,e,n)<.45||Math.sin(.172*d)+Math.cos(.059*d)<(e===2?.56:0)))for(let g=0;g<3;g++){let x=d*1.237+g*1.72,p=new re().makeRotationY(x);p.scale(new k(.82,1.16+.28*Math.sin(x),.76)),p.setPosition(t(d+g*1.18,Zn(e)*(9.35+.64*Math.cos(x)),-.14)),f.push(p)}if(!f.length){c.dispose(),u.dispose();return}let m=new ln(c,u,f.length);m.name="Wildflowers",m.receiveShadow=!0,f.forEach((d,g)=>m.setMatrixAt(g,d)),i.add(m)}function bd(i,t,e,n,s,r){let o=[],a=[],l=[],c=St(0,1,0),u=Zn(n),f=17475+n,m=()=>(f=Math.imul(1664525,f)+1013904223>>>0)/4294967296,d=(R,C)=>R+m()*(C-R);function g(R,C,U,D,L){R.push([new re().compose(C,D,U),L])}let x=R=>new pn().setFromAxisAngle(c,R);function p(R,C,U){let D=C.clone().sub(R);g(o,R.clone().lerp(C,.5),St(U,D.length()+.04,U),new pn().setFromUnitVectors(c,D.normalize()),new Dt(5849397).multiplyScalar(d(.69,1.35)))}function h(R,C,U,D,L){for(let N of[D,D+1.571])g(a,R,St(C,U,1),x(N),L)}function b(R,C,U,D){let L=e(R,C,U),N=e(R,0,U).sub(L).normalize(),G=(q,et=0)=>L.clone().addScaledVector(N,et).addScaledVector(c,q*D),F=new Dt([13886127,13885899,16766110,10060904][n]).multiplyScalar(d(.58,1.08));if(n===1){p(L,G(.91),.02*D);for(let q=0;q<9;q++){let et=R+q*2.4,ut=.24+.064*q,gt=G(ut-.045).addScaledVector(St(Math.sin(et),0,Math.cos(et)),Math.min(Math.abs(C)-7.47,D*(.22-.015*q)));p(G(ut),gt,D*(.007-q*44e-5)),h(gt,D*(.25-q*.013),D*.174,et,F.clone().multiplyScalar(.8+.042*q))}h(G(.5),D*.57,D,m()*3,F)}else{let q=G(.26,.48);p(L,q,.037*D);for(let et=0;et<5;et++){let ut=et*2.4+R,gt=St(Math.cos(ut),0,Math.sin(ut)),Bt=G(d(.42,.54),.74).addScaledVector(gt,D*.145),Ot=G(d(.54,.73),.93).addScaledVector(gt,D*.255);p(q,Bt,D*.022),p(Bt,Ot,D*.013);let Ht=Ot.clone().addScaledVector(St(-gt.z,.53,gt.x),D*.123);p(Bt,Ht,D*.007),h(Ht,D*.274,D*.192,ut+1.23,F.clone().multiplyScalar(1.21)),h(Ot,D*d(.47,.65),D*d(.42,.62),ut,F.clone().multiplyScalar(d(.79,1.1)))}}s.push([R,C,D*.7,D*.46])}function y(R,C,U){let D=x(m()*6.28);D.multiply(new pn().setFromAxisAngle(St(0,0,1),d(-.52,.52))),g(l,R,St(C,U,C*d(.64,1.14)),D,new Dt(n===2?16763813:15064528).multiplyScalar(d(.56,1.14)))}for(let R=0;R<Vt;R+=4){if(si(r,R))continue;let C=oi(R,n,r);if(!(C<.37)&&(n===1?(R%24===0&&ys(R,n)>.42&&b(R,10.9,-.46,d(9,14)),R%12===0&&ys(R,n)>.28&&b(R,22,C+d(-2,0),d(14,21)),R%84===8&&b(R,-8.05,-.68,d(8,13))):(n===0&&R%44===8||n===2&&R%40===0||n===3&&R%40===8)&&b(R,u*d(9.85,10.7),-.25,n===2?d(6,9):d(9.8,13.8)),n!==3&&m()>.26)){let U=d(.35,1.32);y(e(R,u*(9.69+.6*m()),-.27),U,U*d(.6,1.21)),ys(R,n)>.4&&(y(e(R+1,u*14,C-.2),d(1.62,3.12),d(.91,3.3)),y(e(R+2,u*11.68,-.36),d(.62,1.26),d(.72,1.79)))}}if(n===0&&r?.biome==null)for(let R of[..._s,442,878]){let C=e(R,34);for(let U=0;U<48;U++){let D=2.4*U,L=d(7,15.8);y(St(C.x+L*Math.cos(D),-3.85,C.z+L*.84*Math.sin(D)),d(2.7,4.4),d(2.1,4.4)+(16-L)*.47)}}function _(R,C,U){let D=new ln(C,U,R.length);R.forEach(([L,N],G)=>{D.setMatrixAt(G,L),D.setColorAt(G,N)}),D.castShadow=!0,D.receiveShadow=!0,i.add(D)}let v=new nn;v.onBeforeCompile=R=>{R.vertexShader=`varying vec3 localBark;
`+R.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
localBark=position;`),R.fragmentShader=`varying vec3 localBark;
`+R.fragmentShader.replace("#include <color_fragment>",`
     #include <color_fragment>
     float theta=atan(localBark.x,localBark.z);
     float groove=sin(theta*27.+1.23*sin(localBark.y*15.+theta*3.));
     diffuseColor.rgb*=.86+.17*groove+.088*sin(theta*77.+localBark.y*17.)+.25*localBark.y;
   `)},_(o,new vn(.56,1,1,9),v);let M=new de(1,1,2,3),w=M.attributes.uv,T=[.315,0,.36,.315][n];for(let R=0;R<w.count;R++)w.setY(R,T+(1-T)*w.getY(R));let S=new Kt({map:t[["plane","fir","juniper","plane"][n]],side:oe,alphaTest:.46,alphaToCoverage:!0});S.onBeforeCompile=R=>{R.fragmentShader=R.fragmentShader.replace("#include <alphatest_fragment>",`
      float feather=smoothstep(.0,.19,(vMapUv.y-${T.toFixed(3)})/(1.-${T.toFixed(3)}));
      vec2 ellipse=vec2(vMapUv.x-.5,(vMapUv.y-(.5+.5*${T.toFixed(3)}))/(1.-${T.toFixed(3)}));
      float edge=length(ellipse)+.11*(.21-diffuseColor.g)+.026*sin(vMapUv.x*62.);
      diffuseColor.a*=feather*${n===1?"1.":"(1.-smoothstep(.4,.55,edge))"};
      diffuseColor.rgb*=.53+.56*smoothstep(.2,.9,vMapUv.y);
      #include <alphatest_fragment>`)};let E=i.userData.gust={value:0};if($c(S,E,.022),_(a,M,S),yd(i,e,n,r,E),Md(i,e,n,r,E),l.length){let R=new ao(1,1),C=R.attributes.position;for(let U=0;U<C.count;U++){let D=C.getX(U),L=C.getY(U),N=C.getZ(U),G=1+.16*Math.sin(5*D+2*L)*Math.cos(N*8);C.setXYZ(U,D*G,Math.min(.69,L*G),N*G)}R.computeVertexNormals(),_(l,R,new nn({map:t.granite||t.sandstone}))}}async function Sd(i,t){let e=[["bay","port","palm","bush","plane","flowers","villa","granite"],["alps","fir","lodge","granite"],["mesa","workshop","juniper","yucca","sandstone"],["night","warehouse","plane"]][i];t?.biome!=null&&e.splice(0,i===0?2:1,t.expanse?"expanse":"horizons"),e.push("track","stone","ground");let n=new fo;return Object.fromEntries(await Promise.all(e.map(async s=>{let r=await n.loadAsync("art/gp-"+s+".webp");return r.colorSpace=Te,[s,r]})))}function wd(i,t,e){let n=document.createElement("canvas");n.width=4096,n.height=2048;let s=n.getContext("2d"),r=s.createLinearGradient(0,0,0,2048);for(let[d,g]of[[0,"#12356e"],[.27,"#2272c4"],[.5,"#e8fbff"],[.52,"#1783a8"],[.7,"#244561"],[1,"#282936"]])r.addColorStop(d,g);s.fillStyle=e===3?"#100f39":r,s.fillRect(0,0,4096,2048);function o(d,g,x,p,h){let b=document.createElement("canvas");b.width=2144,b.height=p;let y=b.getContext("2d");e===3&&(y.filter="saturate(.52) hue-rotate(-9deg)"),e===2&&(y.filter="saturate(.81)"),y.drawImage(d,0,0,2144,p),y.filter="none",y.globalCompositeOperation="destination-in";let _=y.createLinearGradient(0,0,0,p);for(let[v,M]of[[0,"transparent"],[.105,"black"],[.91,"black"],[1,"transparent"]])_.addColorStop(v,M);if(y.fillStyle=_,y.fillRect(0,0,2144,p),h){let v=y.createLinearGradient(0,0,2144,0);for(let[M,w]of[[0,"transparent"],[.044,"black"],[.956,"black"],[1,"transparent"]])v.addColorStop(M,w);y.fillStyle=v,y.fillRect(0,0,2144,p)}for(let v of[-4096,0,4096])s.drawImage(b,g+v,1024-p*x)}if(t.horizons||t.expanse){let d=(t.expanse??t.horizons).image,g=document.createElement("canvas"),x=[[2,308],[316,307],[630,306],[943,308]][e];g.width=d.width,g.height=x[1];let p=g.getContext("2d");p.drawImage(d,0,x[0],d.width,x[1],0,0,d.width,x[1]);let h=t.expanse?[.832,.85,.847,.66][e]:[.847,.89,.88,.812][e],b=[389,408,423,428][e];o(g,-48,h,b,!1),p.translate(g.width,0),p.scale(-1,1),p.drawImage(d,0,x[0],d.width,x[1],0,0,d.width,x[1]),o(g,2e3,h,b,!0)}else if(e){let d=[null,t.alps,t.mesa,t.night][e].image,g=[0,.7,.706,.64][e],x=document.createElement("canvas");x.width=d.width,x.height=d.height;let p=x.getContext("2d");p.translate(d.width,0),p.scale(-1,1),p.drawImage(d,0,0);let h=[0,424,452,472][e];for(let b of[-390,1658,3706])s.save(),s.translate(b,0),s.scale(.5,1),o(d,-48,g,h,!1),o(x,2e3,g,h,!0),s.restore();e===3&&(s.fillStyle="rgba(3,12,29,.29)",s.fillRect(0,0,4096,2048))}else o(t.port.image,-48,.715,619,!1),o(t.bay.image,2e3,.627,647,!0);let a=new We(n);a.colorSpace=Te;let l=zt(i,new Xn(610,88,44),new Kt({side:sn,map:a,depthWrite:!1,fog:!1}));l.renderOrder=-100;let c=document.createElement("canvas");c.width=1024,c.height=512;let u=c.getContext("2d");u.drawImage(n,0,0,1024,512);let f=u.createLinearGradient(0,260,0,512);f.addColorStop(0,"#393a41"),f.addColorStop(.21,"#202329"),f.addColorStop(1,"#14161c"),u.fillStyle=f,u.fillRect(0,260,1024,252),u.fillStyle="#fff8da",u.fillRect(0,259,1024,2);let m=new We(c);return m.colorSpace=Te,m.mapping=sr,i.environment=m,i.environmentIntensity=e===3?.98:1.52,l}function Td(i,t,e,n){i.wrapS=i.wrapT=Gi,i.anisotropy=Math.min(8,t.capabilities.getMaxAnisotropy());let s=new Xe({map:i,color:[14866384,12960447,12498089,4737876][e],roughness:e===3?.27:.83,metalness:.03,side:oe}),r=Array.from({length:4},()=>new Me);return s.userData.shadows=r.map(()=>new Me),s.userData.beams=r,s.userData.tints=r.map(()=>new Dt),s.customProgramCacheKey=()=>e===3?"night-asphalt":"day-asphalt",s.onBeforeCompile=o=>{o.vertexShader=`attribute float apex; varying float lineX;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
lineX=apex;`),o.fragmentShader=`varying float lineX;
`+o.fragmentShader,dr(o,n),o.uniforms.harbour={value:n},o.uniforms.beams={value:r},o.uniforms.tints={value:s.userData.tints},o.fragmentShader=`uniform float skyTime;uniform sampler2D harbour; uniform vec4 beams[4];uniform vec3 tints[4];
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
  `),q0(o,s),sd(o,s,e)},s}function Ed(i,t,e){let n=new Kt({color:1146780,fog:!1}),s={value:0};n.onBeforeCompile=o=>{dr(o,e),o.uniforms.waveTime=s,o.uniforms.horizonMap={value:e},o.vertexShader=`uniform float waveTime; varying vec3 coast;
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
   `)};let r=zt(i,new de(1760,1760,236,236),n,155,-4.65,0);return r.rotation.x=-Math.PI/2,s}function Ad(i,t,e,n,s){let r=new Map,o=[];function a(c,u,f,m,d=16777215){r.has(c)||r.set(c,[]),r.get(c).push([u,f,f*m,d])}let l=Zn(n);for(let c=0;c<Vt;c+=4){let u=Math.sin(c*71.31),f=Math.cos(c*4.34),m=oi(c,n,s);if(si(s,c)||m<.42)continue;let d=ys(c,n),g=(x,p=0)=>e(c,l*x,p);n===0?(c%24===0&&o.push([c,-9.85,9,3.8]),c%24===0&&a("palm",g(9.85),10.6+u*2,.69),f>-.63&&a(u>0?"flowers":"bush",g(9.2+.67*f,-.25),1.67+.74*u,1.91),c%8===0&&a("bush",g(14,m-.58),2.57+u,1.93)):n===1?(f>.15&&d>.72&&a("fir",g(10.3+.92*u,-.29),10+5*u,.58),c%8===0&&d>.64&&a("fir",g(14.4,m-.84),12+f*6,.64,f>.44?16757051:14544363),u>-.21&&d>.34&&a("fir",g(20,m-.3),14+6*u,.61)):n===2?(c%36===0&&d>.3&&a("juniper",g(10.86,-.13),7+u*2,1.24),f>-.83&&a("yucca",g(9.31+.71*f,-.15),1.7+.52*u,1.61),c%12===4&&a("yucca",g(14,m-.18),2+u,1.5)):c%40===28&&a("plane",g(10,.01),10.4+u*2,1.05,c%40===8?8621718:13343069)}if(n===0&&s?.biome==null)for(let c of _s){let u=e(c,34,-7);for(let f=0;f<38;f++){let m=.52+.31*Math.cos(f*7.91),d=-7+(u.y+16.6)*Math.sqrt(1-m*m);a("bush",St(u.x+17*m*Math.cos(f*2.4),d-.85,u.z+15*m*Math.sin(f*2.4)),2.5+.7*Math.sin(f),2)}}if(n===1){let c=Array.from({length:Vt/3|0},(u,f)=>e(f*3));for(let u=0;u<Vt;u+=4)for(let f of[0,1]){let m=Math.sin(u*33.256+f*1.82),d=e(u+f*2,26.5+4*f+1.6*m);if(c.some(x=>(d.x-x.x)**2+(d.z-x.z)**2<121))continue;d.y=f?-5.1:Math.max(-4.9,d.y-4.8);let g=(f?11:17)+4.8*m+3.2*Math.cos(u*.191);a("fir",d,g,.59,m>.77?11969113:f?7902597:10072233)}}for(let[c,u]of r){let f=t[c],m=new Kt({map:f,alphaTest:.42,side:oe,alphaToCoverage:!0}),d=new ln(new de,m,u.length),g=new Le;u.forEach(([x,p,h,b],y)=>{g.position.copy(x),g.position.y+=p/2,g.scale.set(y%2?-h:h,p,1),g.rotation.y=y*.57,g.updateMatrix(),d.setMatrixAt(y,g.matrix);let _=.77+.21*(.5+.5*Math.sin(y*47.1));d.setColorAt(y,new Dt(b).multiplyScalar(_))}),d.material.onBeforeCompile=x=>{x.vertexShader=x.vertexShader.replace("#include <project_vertex>",`
    vec3 origin=instanceMatrix[3].xyz;
    vec3 across=normalize(vec3(cameraPosition.z-origin.z,0.,origin.x-cameraPosition.x));
    float flip=determinant(mat3(instanceMatrix))<0.?-1.:1.;
    vec3 world=origin+across*(position.x*length(instanceMatrix[0].xyz)*flip)+vec3(0.,position.y*instanceMatrix[1].y,0.);
    vec4 mvPosition=viewMatrix*vec4(world,1.);
    gl_Position=projectionMatrix*mvPosition;`)},d.castShadow=!0,d.frustumCulled=!1,i.add(d)}return bd(i,t,e,n,o,s),o}function Cd(i,t,e){let n=e(16644583),s=e(598851),r=e(16738099),o=e(6648701);for(let[a,l,c]of[[18,-56,1],[127,-72,1.4],[175,-80,.65],[896,-62,.85],[1030,-56,1.1],[772,-96,1.5],[65,56,1.1],[950,63,.82]]){let u=t(a,l);u.y=-4.5;let f=(d,g,x)=>u.clone().add(St(d,g,x).multiplyScalar(c)),m=new Xn(1,16,6);m.scale(4.9*c,.86*c,1.4*c),zt(i,m,n,u.x,u.y,u.z),jt(i,o,u,f(0,13,0),.068),jt(i,s,f(-3.8,.67,0),f(3.8,.67,0),.13),$(i,n,...f(-1,1.03,0).toArray(),c*2.85,.55*c,1.5*c);for(let d of[-1,1]){let g=new le().setFromPoints([f(d*.2,1.6,0),f(d*4.2,1.35,.6),f(d*.2,d>0?10:12.7,0)]);g.computeVertexNormals(),zt(i,g,d===1?r:n)}}}function Rd(i,t,e,n,s){let r=t(2305853),o=t(10786944),a=t(16381413);for(let l=0;l<32;l++){let c=l*Math.PI/16,u=Math.cos(c),f=Math.sin(c),m=St(e+u*2.78,n+17.6,s+f*2.78);if(jt(i,r,m,m.clone().add(St(0,1.02,0)),.042,4),l%4===0){let g=St(e+u*1.98,n+17.57,s+f*1.98);jt(i,r,g,g.clone().add(St(0,2.78,0)),.102,6)}let d=new so(1.1+Math.sin(l*49)*.5,1);d.scale(1.53,1.49,1.2),d.rotateZ(l*51.6),zt(i,d,t([8091500,4672588,7761249,5987929][l%4]),e+u*14.15,-3+.87*Math.sin(l*71),s+f*11.79)}for(let l of[18.15,18.61])zt(i,new Ie(2.78,.043,4,32),r,e,n+l,s).rotation.x=Math.PI/2;for(let l of[0,3.4,6.8,10.2,13.6,16.98]){let c=3.66-l*.103;if(jt(i,l===0?o:a,St(e,n+l,s),St(e,n+l+.102,s),c,28),!(l>15))for(let u of[0,1,2,3]){let f=u*Math.PI/2+.6,m=$(i,r,e+Math.sin(f)*(c-.2),n+l+1.55,s+Math.cos(f)*(c-.2),.76,1.29,.227);m.rotation.y=f}}jt(i,a,St(e,n+22,s),St(e,n+24.2,s),.071,6)}var Ms,Co;function Id(i,t){Sr(i,t);let e=new Wi(Sn[i].points.map(f=>St(...f)),!0);e.arcLengthDivisions=e.points.length*512;let n=Vt/e.getLength(),s=f=>e.getPointAt((f%Vt+Vt)%Vt/Vt).multiplyScalar(n);Ms=Array.from({length:Vt*2},(f,m)=>{let d=m*.5,g=s(d+.3).sub(s(d-.3)).normalize(),x=St(-g.z,0,g.x).normalize();return{pos:s(d),t:g,right:x,up:x.clone().cross(g),q:new pn().setFromRotationMatrix(new re().makeBasis(x,x.clone().cross(g),g.clone().negate()))}});let r=Ms.map(f=>f.pos.x),o=Ms.map(f=>f.pos.z),a=Math.min(...r),l=Math.max(...r),c=Math.min(...o),u=Math.max(...o);Co={x:(a+l)/2,z:(c+u)/2,scale:Math.min(250/(l-a),174/(u-c))}}Id(0,2);function kh(i){return[150+(i.x-Co.x)*Co.scale,110+(i.z-Co.z)*Co.scale]}function An(i){return Ms[(Math.floor(i*2)%Ms.length+Ms.length)%Ms.length]}function be(i,t=0,e=0){let n=An(i);return n.pos.clone().lerp(An(i+.5).pos,i*2-Math.floor(i*2)).addScaledVector(n.right,t).addScaledVector(n.up,e)}function Pd(i){return An(i).t.y}function _n(i){let t=An(i-4).t,e=An(i+4).t;return(t.x*e.z-t.z*e.x)/8}function u_(i,t,e,n,s,r,o){let a=new Zt;i.add(a);let l=new Map,c=C=>(l.has(C)||l.set(C,new nn({color:C,side:oe})),l.get(C)),u=c(16776433),f=c(15743528),m=c(1254977),d=c(16760345),g=[Xc(14735304,t.track),Xc(13316129,t.track)],x=Xc(12567237,t.track,!0),p=new Kt({color:n===3?16764554:16729636,side:oe}),h=Td(t.track,e,n,s),b=[],y=[],_=new Map;function v(C,U,D,L,N,G=0,F=G){_.has(C)||_.set(C,[]);let q=_.get(C),et=be(U,L,G),ut=be(U,N,F),gt=be(D,L,G),Bt=be(D,N,F);for(let Ot of[et,ut,gt,ut,Bt,gt])q.push(Ot.x,Ot.y,Ot.z)}for(let C=0;C<Vt;C+=2){v(h,C,C+2,-7,7),b.push(-7,C,7,C,-7,C+2,7,C,7,C+2,-7,C+2);let U=N=>3.5*Math.tanh(23*(_n(N-12)+_n(N)+_n(N+12))),D=U(C),L=U(C+2);y.push(D,D,L,D,L,L);for(let N of[-1,1]){let G=C+2,F=N===Zn(n);if(N*(_n(C-8)+_n(C)+_n(C+8))>.012){let q=g[C%4?1:0];v(q,C,G,N*6.22,N*6.78,.012,.103),v(q,C,G,N*6.78,N*7,.103,.018)}if(C%4===0&&Math.abs(_n(C))>.011&&v(u,C,C+.46,N*5.72,N*6.01,.012),v(c(4539459),C,G,N*7,N*7.36,0,-.02),C%24===0&&v(m,C,C+1,N*7.04,N*7.32,.006),(!F||Zc(C,n,o)<.93)&&(v(c(10788233),C,G,N*8.12,N*8.12,-.06,-.85),v(c(6578006),C,G,N*8.12,N*7.7,-.85,-1.3),v(c(9012343),C,G,N*7.7,N*7.7,-1.3,-1.82),C%20===0)){let q=be(C,N*6.3,-1.28);jt(a,c(8617844),St(q.x,-5,q.z),q,1.08,8,1.43),$(a,c(9012343),...q.toArray(),3.28,1.42,2.9)}if(!F&&(n===3||n===2)&&(v(c(9539206),C,G,N*7.31,N*7.52,0,.62),v(c(10722964),C,G,N*7.52,N*7.52,.62,.79),v(x,C,G,N*7.52,N*7.9,.79,.8)),n!==3||F){for(let[q,et,ut,gt]of[[7.52,.28,7.41,.37],[7.41,.37,7.41,.44],[7.41,.44,7.53,.52],[7.53,.52,7.41,.6],[7.41,.6,7.41,.67],[7.41,.67,7.52,.77],[7.52,.77,7.66,.77]])v(x,C,G,N*q,N*ut,et,gt);C%4===0&&$(a,c(5395286),...be(C,N*7.62,.34).toArray(),.16,.91,.16)}C%8===0&&v(p,C,C+.21,N*7.38,N*7.38,.605,.68)}}for(let C=-10;C<10;C++)for(let U=0;U<3;U++)v((C+U)%2?u:m,3+U*.6,3+(U+1)*.6,C*.6,(C+1)*.6,.033);for(let[C,U]of Li){v(d,C-5,C+1,U-1.8,U+1.8,.05);for(let D=0;D<3;D++)for(let L of[-1,1]){let N=be(C-4+D*1.64,U+L*1.51,.091),G=be(C-3+D*1.64,U,.091);jt(a,u,N,G,.159,5)}}for(let[C,U]of _){let D=new le;D.setAttribute("position",new Qt(U,3)),D.computeVertexNormals(),C===h?(D.setAttribute("apex",new Qt(y,1)),D.setAttribute("uv",new Qt(b,2)),zt(i,D,C).receiveShadow=!0):zt(a,D,C)}let M=Ed(i,n,s);h.userData.clock=M,xd(i,t,be,n,o);let w=Ad(i,t,be,n,o);t.canopy=h.userData.canopy=nd(n,w,be,r),_d(i,a,n,be,c,t,o),o.scene==="bay"&&Cd(a,be,c);for(let C of o.scene==="bay"?_s:[]){let U=be(C,34,-7),D=new Xn(1,36,16);D.scale(17,U.y+16.6,15);let L=zt(i,D,new nn({map:t.granite}),U.x,-7,U.z);L.receiveShadow=!0;let N=D.attributes.uv;for(let et=0;et<N.count;et++)N.setXY(et,N.getX(et)*6,N.getY(et)*3);let G=U.y+8.6,F=U.x,q=U.z;Rd(a,c,F,G,q);for(let et=0;et<5;et++)jt(a,u,St(F,G+et*3.4,q),St(F,G+(et+1)*3.4,q),3.6-et*.35,20,3.25-et*.35);for(let[et,ut,gt,Bt,Ot]of[[17,2.96,m,.67,2.96],[17.65,1.97,d,2.54,1.97],[20.2,2.8,f,2.29,0]])jt(a,gt,St(F,G+et,q),St(F,G+et+Bt,q),ut,20,Ot)}for(let C=0;C<Vt;C+=20){let U=_n(C);if(Math.abs(U)<.008)continue;let D=Math.sign(U),L=be(C,-D*8.24,1.42),N=new Zt;N.position.copy(L),N.quaternion.copy(An(C).q),$(N,n===2?d:u,0,0,0,1.53,1.03,.11);for(let G of[-.32,.32])for(let F of[-1,1])$(N,m,G,F*.201,.072,.65,.23,.032).rotation.z=-D*F*.76;$(N,m,0,-.94,0,.15,1,.16),N.updateMatrix();for(let G of[...N.children])G.applyMatrix4(N.matrix),a.add(G)}W0(a,i,Vt,be,_n,c);let T=document.createElement("canvas");T.width=1024,T.height=128;let S=T.getContext("2d");S.fillStyle="#102140",S.fillRect(0,0,1024,128),S.fillStyle="#fff",S.textAlign="center",S.font="italic 900 94px Arial",S.fillText("COASTLINE",432,98),S.fillStyle="#ffcd34",S.fillText("GP",795,98);for(let C of[0,896])for(let U=0;U<4;U++)for(let D=0;D<4;D++)(U+D)%2&&S.fillRect(C+U*32,D*32,32,32);let E=new We(T);E.colorSpace=Te;let R=new Zt;i.add(R),R.position.copy(be(9)),R.quaternion.copy(An(9).q);for(let C of[-1,1])$(R,m,C*7,3.1,0,.6,6.2,.69),$(R,d,C*7,2.4,0,.72,3.8,.74);return $(R,m,0,6,0,15.1,1.96,.63),zt(R,new de(15,1.87),new Kt({map:E}),0,6,.33),Ae(a),a.traverse(C=>{C.isMesh&&!C.isInstancedMesh&&(C.castShadow=!0,C.receiveShadow=!0),C.material?.isMeshBasicMaterial&&!C.material.map&&C.layers.enable(2)}),R.traverse(C=>{C.isMesh&&(C.castShadow=!0)}),{machines:a.userData.machines??[],water:M,road:h,shadows:h.userData.shadows,beams:h.userData.beams,tints:h.userData.tints}}async function zh(i,t=0,e=2,n=null,s=Tr(null)){let r=Sn[t],o=r.biome??t,a=await Sd(o,r),l=n?.renderer??new Vc({canvas:i,antialias:!0,alpha:!1}),c=new Si,u=new ze(54,1,.12,850);n?.dispose(),Id(t,e);let f=wd(c,a,o);c.fog=new Jr([12048098,9808574,14787451,1648975][o],[.00275,.00235,.00295,.00235][o]);let m=new wi([16769713,15661567,16760448,10207231][o],o===3?1.22:3.38);if(m.position.set(o===0?-168:495,o===2?211:301,-176),m.target.position.set(180,0,-4),c.add(m,m.target,new ls(o===3?9018108:15070463,o===3?5584995:13350560,1.22)),o===3){let at=new wi(16775662,2.75);at.position.set(-4,8,-4),c.add(at)}let d=Math.min(l.capabilities.maxTextureSize,innerWidth<750?2048:3072);l.shadowMap.enabled=!0,l.shadowMap.type=go,l.shadowMap.autoUpdate=!1,l.shadowMap.needsUpdate=!0,m.castShadow=!0,m.shadow.mapSize.set(d,d),Object.assign(m.shadow.camera,{left:-375,right:375,bottom:-320,top:320,near:5,far:900}),m.shadow.camera.updateProjectionMatrix(),m.shadow.normalBias=.061,m.shadow.bias=-22e-5,m.shadow.radius=1.5;let g=m.position.clone().sub(m.target.position),{machines:x,road:p,water:h,beams:b,tints:y,shadows:_}=u_(c,a,l,o,f.material.map,g,r),v=X0(l,c,p,be);for(let at of c.children)at.isLight&&at.layers.enable(2);c.add(u);let M=Q0(u),w=ed(l),T=Z0(c,m,f,o,p),S=$0(c,o),E=G0(c,be),R=O0(c,be,An,r),C=k0(c,be(-29,4.64,.012),An(-29).q),U=g.clone(),D=-1,L,N=[],G=0;function F(at){E.reset();for(let Tt of N)c.remove(Tt.root),Tt.root.traverse(Mt=>{Mt.isSprite&&Mt.material.dispose(),Mt.isMesh&&(Mt.geometry.dispose(),Mt.material.map&&!Mt.material.transparent&&Mt.material.map.dispose(),Mt.material.dispose())});L=at.map(()=>({x:0,roll:0,valid:!1})),N=at.map(Tt=>{let Mt=gd(Tt.car,Tt.color,f.material.map,Tt.kit);return Mt.root.traverse($t=>{$t.isMesh&&!$t.material.transparent&&$t.layers.enable(2)}),c.add(Mt.root),Mt})}let q=0,et=0,ut=1,gt=0,Bt=c.getObjectByName("Grass"),Ot=c.getObjectByName("Wildflowers"),Ht;function W(){Ht=s.quality,Bt&&(Bt.visible=Ht!=="Economy"&&ut>.81),Ot&&(Ot.visible=Ht!=="Economy");let at=Ht==="Economy"?1024:Ht==="Balanced"?Math.min(d,2048):d;m.shadow.mapSize.x!==at&&(m.shadow.map?.dispose(),m.shadow.map=null,m.shadow.mapSize.set(at,at),l.shadowMap.needsUpdate=!0);let Tt={High:2,Auto:1.7,Economy:1,Balanced:1.35}[Ht],Mt=Ht==="High"?2304:Ht==="Economy"?1050:1800;l.setPixelRatio(Math.min(devicePixelRatio,Tt,Mt/innerWidth,Mt*.74/innerHeight)*(Ht==="Auto"?ut:Ht==="Balanced"?.91:Ht==="Economy"?.79:1)),l.setSize(innerWidth,innerHeight,!1)}W();function ht(at,Tt,Mt,$t=0,fe=null){if(fe){if(s.motion){q=fe.time;for(let I of x)I(q)}et=fe.time%.9}if(!Tt&&$t>0&&E.update(at,N,s.weather),Ht!==s.quality&&(ut=1,gt=0,W()),!Tt&&s.motion&&$t>0){q+=$t;for(let I of x)I(q)}c.userData.gust.value=q;let B=B0(r,at[fe?.focus??0].d),O=Math.max(.87*B,T(s,q));R(!Tt&&!!at[0].pit),C(at[0],Tt);let rt=s.front?.sun||0,it=Math.round(rt*(Ht==="Economy"?8:36));it!==D&&(D=it,g.copy(U).applyAxisAngle(St(0,1,0),rt*.83),g.y*=1-rt*.48,m.position.copy(m.target.position).add(g),l.shadowMap.needsUpdate=!0),et=(et+$t)%.9,Tt?(gt=0,ut!==1&&(ut=1,W())):Ht==="Auto"&&$t>0&&(gt=Math.max(0,gt+($t>.043?1:-2)),gt>22&&ut>.7&&(gt=0,ut-=.16,W()));let st=innerWidth,xt=innerHeight,Q=Mt&&st/xt<1.38,nt=Mt&&!Q?st/2:st,yt=Q?xt/2:xt,dt=nt/yt;at.forEach((I,A)=>{let z=N[A];z.root.position.copy(be(I.d,I.x,.035)),z.root.quaternion.copy(An(I.d).q),V0(z,I),z.root.rotateY(Tt?G:-I.gear.yaw+(s.motion?I.suspension.yaw:0)-I.dx*.019+I.slip*_n(I.d)*1.1),z.finish(I,s.weather),z.glow(I.brake,I.boost,I.turn,et,O);let Z=I.suspension,J=Tt?0:s.motion?1:.32;z.body.rotation.z=Z.roll*J,z.body.rotation.x=Z.pitch*J,z.body.position.y=Z.heave*J,z.red.color.set(I.brake?16752242:16715809);for(let Y of z.wheels){let Ct=(Y.position.z>0?2:0)+(Y.position.x>0?1:0),ct=Z.road[Ct];Y.position.y=Y.userData.radius+ct,Y.userData.brake.position.y=Y.position.y,Y.rotation.order="YXZ",Y.rotation.y=Y.position.z<0?-I.turn*.24+I.gear.yaw*.61:0,Y.rotation.x=(-I.d+(Ct>1?I.gear.rearSlipDistance:0))/Y.userData.radius}}),l.setScissorTest(!0);for(let I=0;I<(Mt?2:1);I++){let A=fe?.focus??I,z=I*nt*(Q?0:1),Z=Q&&A===0?yt:0;l.setViewport(z,Z,nt,yt),l.setScissor(z,Z,nt,yt),u.aspect=dt,u.clearViewOffset();let J=at[A],Y=N[A].root.position;if(fe){u.fov=dt<1?68:47;let ft=fe.range*Math.max(1,Math.min(1.76,.76/dt)),vt=Math.max(-6.71-J.x,Math.min(6.71-J.x,ft*Math.sin(fe.yaw))),ot=ft*Math.cos(fe.yaw),bt=Math.max(0,Math.min(ft,5.6)-Math.hypot(vt,ot)),Wt=Math.min(5.45,fe.y+bt);u.position.copy(Y).add(St(vt,Wt,ot).applyQuaternion(An(J.d).q)),u.lookAt(Y.clone().add(St(0,.74,0)))}else if(Tt){let ft=(st<=740||st<xt)&&xt>525,vt=ft?Math.max(1.53,1.26/dt):Math.max(1.02,2.07/dt),ot=Math.min(1.32,vt);u.fov=2*ni.radToDeg(Math.atan(Math.tan(Math.PI/10)*vt/ot)),u.position.copy(Y).add(St(4.32,J.car===4?1.72:1.42,-5.43).applyAxisAngle(St(0,1,0),Math.atan2(-An(J.d).t.x,-An(J.d).t.z)).multiplyScalar(ot*(J.car===4?1.09:1))),u.lookAt(Y.clone().add(St(0,J.car===4?.94:J.car===5?.6:.72,0))),u.setViewOffset(nt,yt,ft?nt*.018:-nt*.165,ft?yt*(xt<660?.242:xt>960?.18:.199):0,nt,yt)}else if(J.pit?.phase==="service"){let ft=dt>1;u.fov=ft?48:56;let vt=s.motion?.6*(1-J.pit.remaining/5):.3;u.position.copy(Y).add(St(-5.8,2.4,3.95).applyAxisAngle(St(0,1,0),vt).multiplyScalar(ft?1.08:Math.max(1.35,.94/dt)).applyQuaternion(N[A].root.quaternion)),u.lookAt(Y.clone().add(St(0,ft?1.13:1.5,0))),L[A].valid=!1}else td(u,J,s,be,_n,L[A],$t);let Ct=!fe&&!Tt&&J.pit?.phase!=="service"&&s.camera==="Cockpit";M(J,Ct,s,q),at.forEach((ft,vt)=>{let ot=J.d-ft.d;N[vt].root.visible=A===vt?!Ct:ot<-3||ot>11||Math.abs(ft.x-J.x)>2.05}),id(at,N,_,g,be,Tt),f.position.copy(u.position),h.value=q,O&&b.forEach((ft,vt)=>{let ot=at[vt];!ot||!N[vt].root.visible&&vt!==A||Tt?ft.set(0,0,0,0):(ft.set(ot.x,ot.d,O,ot.brake?1.7:.36),y[vt].copy(N[vt].lightColor))}),u.updateProjectionMatrix();let ct=s.motion?q:0;if(!O)for(let ft of b)ft.z=0;if(S(at,N,s,Tt,ct,O===1,J),Ct){let ft=dt>1.32&&!Mt&&s.quality==="High";ft&&(N.forEach((vt,ot)=>vt.root.visible=A!==ot&&at[ot].d<J.d),p.userData.mirror.mirrorGain.value=0),M.mirror.render(l,c,J,be,ft),ft&&at.forEach((vt,ot)=>{let bt=J.d-vt.d;N[ot].root.visible=A!==ot&&(bt<-3||bt>11||Math.abs(vt.x-J.x)>2.05)})}v.render(u,J,s,Mt,Tt,O===1,ut),l.render(c,u),!fe&&!Tt&&!Ct&&w.draw(z,Z,nt,yt,J,s)}}return{renderer:l,dispose(){M.mirror.dispose(),v.dispose(),w.dispose(),F([]),c.traverse(at=>{at.geometry?.dispose(),at.material?.map?.dispose(),at.material?.dispose(),at.isInstancedMesh&&at.dispose()}),m.shadow.dispose(),c.environment.dispose(),Object.values(a).forEach(at=>at.dispose()),l.renderLists.dispose()},reset:F,clearRubber:()=>E.reset(),draw:ht,inspect(at){N0(l,N[0],at,innerWidth/innerHeight)},resize:W,turn(at){G=at}}}var K=i=>document.getElementById(i),f_=["Ruby red","Azure","Sunshine","Deep teal","Pearl silver","Violet","Tangerine","Lime","Lagoon","Berry","Solar yellow","Lavender"],Dd="shire.gp.cup.1",Ld,Jc;try{Ld=localStorage.getItem(Dd),Jc=Number(localStorage.getItem("shire.gp.best.1"))}catch{}var Ge=Au(Ld);!Ge.times["0-2"]&&Jc>0&&Number.isFinite(Jc)&&(Ge.times["0-2"]=Jc);var Ye=Ge.drivers,$i=0,Ve=-1,ai=!1,Kc=!0,Ne=()=>_r(Ve),xe=()=>Ne()||Kn[Ve],Fn=null,Ud=()=>Fn?.road||Qi[mn.weather],pr=()=>xe()?.laps||2,Yh=()=>Ne()?"endurance-"+(-2-Ve):ml($i,pr(),mn.weather,Ve),jc=!1;function Zh(){if(!_e)try{localStorage.setItem(Dd,JSON.stringify(Ge)),Kc=!0}catch{Kc=!1}}function Nd(){let{car:i,kit:t}=Ye[je];K("kitName").textContent=Ze[i].name,K("fittings").replaceChildren(),ko(i).forEach(([e,...n],s)=>{let r=document.createElement("label");r.textContent=e;let o=document.createElement("select");o.id="part"+s,n.forEach((a,l)=>{let c=br(s,l),u=c>Ge.completed,f=new Option(a+(u?" \xB7 Level "+c:""),String(l));f.disabled=u,o.add(f)}),o.value=String(t[s]),o.onchange=()=>{let a=Number(o.value);br(s,a)>Ge.completed||(t[s]=a,Zh(),ci=[.8,0,Math.PI,0,0,.8,i===2?.68:.22][s],De.turn(ci),Fd())},r.append(o),K("fittings").append(r)})}function Fd(){let{car:i,color:t,kit:e}=Ye[je];kt=[Es(i,t,0)],Object.assign(kt[0],{kit:e,x:0,d:-21}),De.reset(kt),De.draw(kt,!0,!1)}function $h(){K("designs").hidden=_e||ai,K("normal").hidden=ai,K("custom").hidden=!ai,K("modes").hidden=ai||_e,K("toolbar").hidden=_e||ai,K("record").hidden=ai,ai&&Nd()}K("factory").onclick=()=>{let i=Ye[je];Object.assign(i,gl(i.car)),ci=0,De.turn(ci),Nd(),hi()};K("fit").onclick=()=>{ai=!0,$h()};K("doneKit").onclick=()=>{ai=!1,$h(),ci=0,De.turn(0),hi()};async function nl(i,t=-1){if(ae==="loading"||t>Ge.completed||_e)return;K("box").close(),ae="loading",K("race").hidden=!0,K("garage").hidden=!0,K("load").hidden=!1,K("loadingName").textContent="Loading "+Sn[i].name+"\u2026",gr(),Fn=null;let e=_r(t)?.laps||Kn[t]?.laps||2;try{i!==$i?De=await zh(K("road"),i,e,De,mn):Sr(i,e),Ve=t,$i=i,xe()&&(ve=!1),ai=!1,je=0,ci=0,De.turn(0),$h(),ae="garage",K("load").hidden=!0,K("garage").hidden=!1,hi()}catch(n){console.error(n),K("load").hidden=!0,ae="garage",Bn("Track unavailable","Check your connection and try loading the circuit again.",[["Retry",()=>nl(i,t)],["Reload",()=>location.reload()]])}}function Bd(){let i=Ge.endurance;Bn("Endurance \xB7 "+i.reduce((e,n)=>e+n,0)+"/40",(ll(i)?"<b>Endurance champion!</b> ":"")+"Book a pit stop before the final lap. Finish each target to take the title. Best finishes earn 10, 7, 5 or 3 points.",[["Back to Cup",()=>Jh(!0)],["Garage",()=>{}]]);let t=document.createElement("div");t.className="courses events",No.forEach((e,n)=>{let s=Sn[e.track],r=document.createElement("button");r.id="stint"+n,r.innerHTML='<img alt="" src="art/gp-card-'+s.scene+'.webp?v=11"><div><b>'+e.title+"</b><small>"+s.name+" \xB7 "+e.laps+" laps</small><small>"+e.weather+" \u2192 "+e.front+" \u2192 "+e.weather+"</small><em>"+e.goal+"</em></div><strong>"+i[n]+" pts</strong>",r.onclick=()=>nl(e.track,e.id),t.append(r)}),K("info").append(t)}function Jh(i){Bn(i?"Coastline Cup":"Quick race",i?"Win parts in 32 levels or choose Endurance below for four longer races with pit stops.":"Pick a circuit for two laps. All tracks support split screen.",[...i?[["Endurance",Bd]]:[],["Back",()=>{}]]);let t=document.createElement("div");if(t.className="courses",(i?Kn:Sn).forEach((e,n)=>{let s=i?e.track:n,r=Sn[s],o=i&&n>Ge.completed,a=i&&n<Ge.completed,l=document.createElement("button");l.id="route"+n,l.disabled=o,l.setAttribute("aria-pressed",i?Ve===n:Ve<0&&$i===s);let c=Ge.times[ml(s,2,Se.weather,-1)],u=c?" \xB7 "+$n(c):"";l.innerHTML='<img alt="" src="art/gp-card-'+r.scene+'.webp?v=11"><div><b>'+(i?n+1+". "+e.title:r.name)+"</b><small>"+(i?r.name+(e.weather?" \xB7 "+e.weather:"")+" \xB7 "+e.laps+(e.laps===1?" lap":" laps"):r.tag+" \xB7 "+(r.length*2/1e3).toFixed(1)+" km"+u)+"</small>"+(i?"<em>"+e.goal+"</em>":"")+"</div><strong>"+(o?"Locked":a?"\u2713":"\u203A")+"</strong>",l.onclick=()=>nl(s,i?n:-1),t.append(l)}),K("info").append(t),i){t.classList.add("events");let e=t.querySelector("#route"+Math.min(Ge.completed,Kn.length-1));e.classList.add("current"),Ve<0&&e.scrollIntoView({block:"center"})}t.querySelector("button:not(:disabled)[aria-pressed=true]")?.scrollIntoView({block:"nearest"})}K("routes").onclick=()=>Jh(!1);K("cup").onclick=()=>Jh(!0);var je=0,ve=!1,kt=[],De,ae="garage",rn=0,mr,Do,Pi=0,_e=window.parent!==window&&new URLSearchParams(location.search).has("student"),Od="shire.gp.options.1",kd=matchMedia("(prefers-reduced-motion: reduce)").matches,zd;try{zd=localStorage.getItem(Od)}catch{}var Se=Tr(zd,kd),li=Uu(),mn=Object.create(Se,{weather:{get:()=>tl?.weather||Fn?.weather||(xe()?xe().weather||"Clear":Se.weather)},front:{get:()=>Fn},time:{get:()=>tl?.time||Fn?.time||(xe()?xe().time||"Circuit":Se.time)}}),d_={Clear:"Dry road. Brake before tight bends and accelerate out.",Rain:"Wet road. Brake early and steer gently to avoid sliding.",Mist:"Damp road. Visibility is short, so watch the corner warning.",Dust:"Loose surface. Ease off before bends and leave room to stop."};function Vd(){K("roadHint").textContent=(Ne()?"Endurance weather changes during the race. ":xe()?"Cup conditions are fixed. ":"")+d_[K("weather").value]}K("weather").onchange=Vd;var Gd=Se.volume||35;function il(){try{localStorage.setItem(Od,JSON.stringify(Se))}catch{}K("views").classList.toggle("cockpit",Se.camera==="Cockpit"),K("camera").querySelector("span").textContent=Se.camera,K("camera").setAttribute("aria-label","Switch camera, currently "+Se.camera)}function Hd(){ae==="race"&&(Se.camera=wr[(wr.indexOf(Se.camera)+1)%wr.length],il())}function Wd(i){K("lens").value=i.camera;for(let t of["quality","weather","time","volume"])K(t).value=i[t];K("skill").value=i.skill,K("skill").parentElement.hidden=!!xe()||ve||_e;for(let t of["weather","time"])K(t).disabled=!!xe(),xe()&&(K(t).value=mn[t]);Vd(),K("motion").checked=i.motion,K("volume").oninput()}function Xd(){!De||ae==="loading"||(Wd(Se),K("options").showModal())}K("camera").onclick=Hd;K("settings").onclick=Xd;K("volume").oninput=()=>{K("soundLevel").value=+K("volume").value?K("volume").value+"%":"Muted"};K("defaults").onclick=()=>Wd(Tr(null,kd));K("options").querySelector("form").onsubmit=()=>{ae==="paused"&&mn.weather!==K("weather").value&&(jc=!0),Se.camera=K("lens").value,!xe()&&!ve&&!_e&&(Se.skill=K("skill").value);for(let i of["quality","weather","time"])K(i).disabled||(Se[i]=K(i).value);Se.motion=K("motion").checked,Se.volume=+K("volume").value,Se.volume&&(Gd=Se.volume),il(),ae==="garage"?hi():De.draw(kt,!1,ve)};K("options").onclose=()=>{ae==="paused"&&Jd()};il();var p_="https://acornandshine.com",Gh,bs,Ii,sl=0,Kh,qd,Io=new Set,Qc=new Map,Yd=["left","right","brake","gas","drift"],Hh=[["ArrowLeft","ArrowRight","ArrowDown","ArrowUp","Space"],["KeyA","KeyD","KeyS","KeyW","KeyF"]],$n=i=>Math.floor(i/60)+":"+String(Math.floor(i%60)).padStart(2,"0")+"."+String(Math.floor(i*100)%100).padStart(2,"0");_e&&Ye.forEach((i,t)=>{i.car=t,i.color=t,i.kit.fill(0)});function gr(){Io.clear(),Qc.clear(),document.querySelectorAll(".held").forEach(i=>i.classList.remove("held"))}function Bn(i,t,e){gr();let n=K("box");n.querySelector("h2").textContent=i,K("info").innerHTML=t,K("actions").replaceChildren();for(let[s,r]of e){let o=document.createElement("button");o.textContent=s,K("actions").children.length||(o.className="go"),o.onclick=()=>{n.close(),r()},K("actions").append(o)}n.open||n.showModal()}K("box").oncancel=i=>{i.preventDefault(),ae==="paused"?Qh():ae==="garage"&&K("box").close()};K("help").onclick=()=>Bn("How to race","<p>Choose <b>Tracks</b> for a quick race or <b>Cup</b> for 32 solo challenges. Choose <b>Cup \u2192 Endurance</b> for changing weather. Tap <b>Pit</b> or press B before the last 165 m of a lap to book repairs and fresh tyres. Tap Auto to choose Wet or Road. Service takes five seconds. Stops are optional in solo quick races. Select Interior for the seats, pedals and controls. After a local finish, select Replay &amp; photo for film controls and PNG export. Use Accessories to fit parts. Progress stays in this browser. Your car cruises and follows the bends. Hold <b>GO</b> to accelerate. Steer into yellow strips for a boost and brake before tight turns.</p><p>Set rival skill in Settings. Rain and dust reduce grip. Slow before deep puddles to avoid aquaplaning. Brake when the red turn cue appears. Follow close behind another car for a slipstream. Avoid the rails. Leave room to overtake. Tyres gain grip as they warm up. Ease off the brakes between corners so the discs can cool. Hard hits dent panels and cancel boost. Heavy damage adds drag. Repairs are automatic at the next start.</p><p><b>Drift</b> above 60 km/h. Steer and briefly hold Drift (Space for P1, F for P2). Release and steer the other way to straighten up. Rain makes slides last longer.</p><p><b>Player 1</b> uses the arrow keys. <b>Player 2</b> uses W, A, S and D. On touchscreens, use the buttons in your view. Tap the camera or press C to change views. Pause for settings. Press M to mute or restore sound.</p>",[["Got it",()=>{}]]);function hi(){Pi=Ge.times[Yh()]||0,K("where").textContent=Sn[$i].name.toUpperCase()+"  /  "+pr()+(pr()===1?" LAP":" LAPS")+"  /  "+mn.weather.toUpperCase(),K("cup").textContent="Cup "+Ge.completed+"/"+Kn.length,K("cup").setAttribute("aria-pressed",!!xe()),K("routes").setAttribute("aria-pressed",!xe()),K("road").setAttribute("aria-label","3D race on "+Sn[$i].name);let{car:i,color:t}=Ye[je],e=Ze[i];K("driver").textContent=ve?"PLAYER "+(je+1)+"  /  CHOOSE YOUR CAR":"CAR "+(i+1)+" / "+(_e?3:Ze.length),K("name").textContent=e.name,K("type").textContent=e.type,K("specs").innerHTML=[["Top speed",e.max/65,Math.round(e.max*3.6)+" km/h"],["Acceleration",e.acc/13,e.acc+" m/s\xB2"],["Grip",e.grip/1.25,["Balanced","High","Sport","Precise","All-road","Race","Touring","Rally","Sport","Touring","All-road","Race"][i]]].map(([n,s,r])=>'<div class="stat">'+n+'<i style="--n:'+100*Math.min(1,s)+'%"></i><span>'+r+"</span></div>").join(""),K("paint").replaceChildren(),jn.forEach((n,s)=>{if(_e&&s>=6)return;let r=document.createElement("button");r.style.backgroundColor=n,r.setAttribute("aria-label",f_[s]),r.setAttribute("aria-pressed",t===s),r.onclick=()=>{Ye[je].color=s,hi(),K("paint").children[s].focus({preventScroll:!0})},K("paint").append(r)}),K("solo").setAttribute("aria-pressed",!ve),K("split").setAttribute("aria-pressed",ve),K("go").textContent=_e?"Find a racer":ve&&!je?"Choose Player 2\u2019s car":ve?"Start split-screen race":xe()?Ne()?"Start endurance":"Start level "+(Ve+1):"Start race",K("record").textContent=ve?je?"Player 2 \xB7 W A S D or touch":"Player 1 \xB7 Arrows or touch":Pi?"Personal best  \xB7  "+$n(Pi):(On/1e3).toFixed(1)+" km \xB7 3 computer rivals",Ne()&&(K("where").textContent=Sn[$i].name.toUpperCase()+" / "+pr()+" LAPS / "+Ne().weather.toUpperCase()+" \u2192 "+Ne().front.toUpperCase()),xe()&&(K("record").textContent=xe().goal+(Pi?" \xB7 Best "+$n(Pi):"")),Zh(),Kc||(K("record").textContent+=" \xB7 Session only"),Fd()}function jh(i){_e?Ye[je].car=i:Cu(Ye[je],i),ci=0,De.turn(0),hi()}K("prev").onclick=()=>{let i=_e?3:Ze.length;jh((Ye[je].car+i-1)%i)};K("next").onclick=()=>jh((Ye[je].car+1)%(_e?3:Ze.length));var Wh=[[0,"marlin","Ruby red coup\xE9 with twin graphite stripes"],[1,"kestrel","Azure rally hatch with white wheels and a roof scoop"],[2,"skyrill","Sunburst gold long-tail with a full-width wing"],[3,"solara","Violet speedster with bronze wheels and caramel seats"],[4,"ridgeline","Teal pickup with an ivory roof and bronze rims"],[5,"vortex","Pearl silver prototype with teal accents and a carbon wing"],[6,"sable","Tangerine fastback with triple rear lamps"],[7,"tern","Lime estate with roof rails and rally wheels"],[8,"lucent","Lagoon prototype with a central fin and bridge wing"],[9,"brisa","Berry grand tourer with loop lamps and a contrast roof"],[10,"torren","Yellow all-terrain rally car with a roof light bar"],[11,"velune","Lavender ground-effect racer with an active air brake"]];function Zd(i){let[t,e,n]=Wh[i];Bn("Design studio",'<div class="design-tabs">'+Wh.map(([s],r)=>'<button aria-pressed="'+(r===i)+'">'+Ze[s].name+"</button>").join("")+'</div><img id="concept" alt="'+n+', front and rear views" src="art/gp-'+e+'.webp">'+(t<6?"<p>Concept art \xB7 ":"<p>In-game model \xB7 ")+n+"</p>",[["Choose car",()=>jh(t)],["Back",()=>{}]]),K("info").querySelectorAll("button").forEach((s,r)=>{s.onclick=()=>{Zd(r),K("info").querySelectorAll("button")[r].focus({preventScroll:!0})}})}K("designs").onclick=()=>Zd(Math.max(0,Wh.findIndex(([i])=>i===Ye[je].car)));K("solo").onclick=()=>{ve=!1,je=0,hi()};K("split").onclick=()=>{ve=!0,Ve=-1,Fn=null,Sr($i,2),je=0,hi()};K("go").onclick=()=>{if(_e)return y_();if(ve&&!je){je=1,Ye[1].car===Ye[0].car&&Ye[1].color===Ye[0].color&&(Ye[1].color=(Ye[1].color+1)%jn.length),hi();return}rl()};function $d(){let i=kt[0],t=i?.pit;!t||ae!=="race"||(t.phase==="booked"?t.phase="road":ul(i,Vt,On),Po[0](i))}function m_(i,t){let e=document.createElement("div");e.className="pitPanel",e.innerHTML='<button class="pitCall" aria-label="Book or cancel pit stop"></button><button class="compound" aria-label="Next tyres"></button><small></small>',i.append(e);let n=document.createElement("div");n.className="serviceCard",n.hidden=!0,n.innerHTML="<b></b><strong></strong><i></i><span></span>",i.append(n);let[s,r,o]=e.children,a=matchMedia("(pointer:coarse)").matches?"Pit stop":"Pit \xB7 B";return s.onclick=$d,r.onclick=()=>{let l=t.pit;l.choice={Auto:"Wet",Wet:"Road",Road:"Auto"}[l.choice],Po[0](t)},()=>{let l=t.pit,c=l.phase==="booked",u=l.phase==="service",f=l.phase==="in"||l.phase==="out",m=Vt*(Math.floor((t.d+165)/Vt)+1)>=On;if(s.disabled=u||f||!c&&m,r.hidden=!c,s.textContent=f?"PIT IN":u?"SERVICE":c?"Cancel":m?"Closed":a,s.setAttribute("aria-label",c?"Cancel pit stop":"Book pit stop"),s.classList.toggle("booked",c),o.textContent=c?Math.ceil(l.target-t.d)+" m":l.tyre+" \xB7 "+Math.round(100*l.wear)+"% wear",r.textContent=l.choice+" \u21BB",n.hidden=!u,u){let[d,g,x,p]=n.children;d.textContent="PIT SERVICE  /  "+l.fit.toUpperCase(),g.textContent=l.remaining.toFixed(1)+" s",x.style.setProperty("--done",100-l.remaining*20+"%"),p.textContent=l.remaining>3.8?"Lifting car":l.remaining>2?"Changing tyres":l.remaining>.75?"Repairing panels":"Lowering car"}if(!u){let d=i.querySelector(".note");f?d.textContent=l.phase==="out"?"Pit exit \xB7 merging":"Pit entry \xB7 auto braking":l.exit>0?d.textContent="Repaired \xB7 fresh "+l.tyre.toLowerCase()+" tyres":Ne()&&(d.textContent=(l.stops?"\u2713 Stop complete":c?"Pit booked":m?"Stop missed":"Book a pit stop")+" \xB7 "+(Ne().place===1?"Win":"Top "+Ne().place))}}}function Vh(i){let t=document.createElement("section");t.className="view",t.innerHTML='<div class="hud"><strong></strong><span></span><time></time></div><div class="telemetry"><div><b></b><span></span></div><div class="grip"><i></i></div><small></small><div class="tyre"></div><em></em></div><canvas width="300" height="220" class="map"></canvas><div class="speed"><b></b>KM/H</div><div class="note"></div><div class="keys"></div>';let e=kt[i].pit?m_(t,kt[i]):null,n=t.querySelector(".keys");Yd.forEach((l,c)=>{let u=document.createElement("button");u.className=l,u.setAttribute("aria-label","Player "+(i+1)+" "+l),u.innerHTML=["\u2039","\u203A","Brake","GO","Drift"][c]+"<small>"+(i?["A","D","S","W","F"]:["\u2190","\u2192","\u2193","\u2191","Space"])[c]+"</small>",u.onpointerdown=f=>{f.preventDefault(),u.setPointerCapture(f.pointerId),Qc.set(f.pointerId,{i,key:l}),u.classList.add("held")},u.onlostpointercapture=u.onpointerup=u.onpointercancel=f=>{Qc.delete(f.pointerId),u.classList.remove("held")},u.oncontextmenu=f=>f.preventDefault(),n.append(u)}),K("views").append(t);let s=t.querySelector("canvas").getContext("2d"),r=new Path2D;for(let l=0;l<Vt;l+=5){let c=be(l);r.lineTo(...kh(c))}r.closePath();let o=new Map,a=l=>(o.has(l)||o.set(l,t.querySelector(l)),o.get(l));return l=>{let c=1+kt.filter(g=>g.d>l.d||g.done&&(l.done?g.done<l.done:!1)).length;a("strong").textContent=(ve?"P"+(i+1)+" \xB7 ":"")+c+"/"+kt.length,a("span").textContent="LAP "+Math.min(pr(),1+Math.floor(l.d/Vt))+"/"+pr(),a("time").textContent=$n(l.done||Math.max(0,rn));let u=Ud(),f=vl(l,u,_n),m=l.v>f.speed*1.08+1&&!l.done,d=m?"brake":l.slip>.18?"slide":l.draft>.18?"draft":"normal";a(".telemetry").dataset.state=d,a(".telemetry b").textContent=mn.weather.toUpperCase(),a(".telemetry span").textContent=xe()?Ne()?"E"+(-Ve-1):"LV "+(Ve+1):ve||_e?"DUEL":Se.skill.toUpperCase(),a(".grip i").style.width=Math.max(5,Math.round(u.grip*(1-.68*l.slip)*100))+"%",a(".telemetry small").textContent=l.done?"Finish":l.contact>0?"Contact":m?f.curve>0?"Brake  \u21B1":"\u21B0  Brake":d==="slide"?"Sliding":d==="draft"?"Slipstream":l.splits.length&&rn-l.last<4?"Lap "+$n(l.splits.at(-1)):"Grip "+Math.round(u.grip*100)+"%",a(".tyre").textContent=l.tyres.fade>.03?"Brake fade":Math.round(l.tyres.temperature)+"\xB0C tyres",a(".telemetry em").textContent=l.gear.damage>0?"Damage "+Math.ceil(l.gear.damage*100)+"%":"",l.tyres.plane>.15&&(a(".telemetry small").textContent="Aquaplaning"),l.gear.sliding&&(a(".telemetry small").textContent="Drift "+Math.floor(l.gear.chain)+" m"),a(".speed b").textContent=Math.round(l.v*3.6),a(".speed").style.setProperty("--power",l.v/65*100+"%"),a(".speed").classList.toggle("turbo",l.boost>0),a(".hud").style.setProperty("--progress",Math.max(0,l.d/On*100)+"%"),a(".note").textContent=l.done?"Finished \xB7 "+$n(l.done):l.hit?"Rail hit":l.gear.sliding?"Drifting \xB7 "+Math.floor(l.gear.chain)+" m":l.boost?"Turbo!":rn>0&&rn<4&&!Kd(i).gas?"Hold GO to speed up":xe()?pl(xe(),l,rn):"",e?.(),s.clearRect(0,0,300,220),s.lineWidth=7,s.strokeStyle="#adccdb",s.stroke(r);for(let g of[...kt.filter(x=>x!==l),l]){let x=be(g.d,g.x);s.beginPath(),s.arc(...kh(x),g===l?13:9,0,7),s.fillStyle=jn[g.color],s.fill(),s.strokeStyle=g===l?"white":"#152337",s.lineWidth=4,s.stroke()}}}var Po=[],Ss,Xh,tl;function g_(){De.clearRubber(),ae="replay",K("race").hidden=!0,Xh=lu(Ss,(i,t)=>{let e=Fn;tl=i;try{Ne()&&(Fn=Fo(Ne(),t.time,Qi)),De.draw(i.players,!1,!1,0,t)}finally{Fn=e,tl=null}},()=>{Xh=null,ae="result",K("race").hidden=!1,De.draw(kt,!1,ve),K("box").showModal()},Se.motion,$n)}function rl(i){Fn=Ne()?Fo(Ne(),0,Qi):null,gr(),jc=!1,Pi=Ge.times[Yh()]||0,li.start(Se.volume),ae="race",rn=i?i.ms/1e3:-3,K("box").close(),K("garage").hidden=!0,K("race").hidden=!1;let t=Ye[0],e=Ye[1];if(kt=[{...Es(t.car,t.color,i?.slot||0),kit:t.kit}],i)kt.push(Es(i.car,i.color,1-i.slot));else if(ve)kt.push({...Es(e.car,e.color,1),kit:e.kit});else for(let n=0;n<3;n++){let s=Es((t.car+n+1)%Ze.length,(t.color+n+1)%jn.length,n!==1);s.d=n===0?0:-6.4,kt.push(s)}!ve&&!_e&&Ve<0&&(kt[0].pit=hl(),kt.slice(1).forEach((n,s)=>{n.pit=hl(),Ne()&&(ul(n,Vt,On,s+1),s===1&&(n.pit.target+=Vt))})),Ss=_e?null:cu(),Ss?.capture(0,kt,mn.weather,mn.time),K("views").replaceChildren(),K("views").classList.toggle("two",ve),Po=ve?[Vh(0),Vh(1)]:[Vh(0)],De.reset(kt),mr=performance.now(),tu(mr)}function Di(){Ss=null,Fn=null,li.quiet(),xr(),cancelAnimationFrame(Do),ae="garage",je=0,gr(),K("box").close(),K("garage").hidden=!1,K("race").hidden=!0,hi(),_e&&__()}function ol(){if(ae==="race"){if(_e){Bn("Online race","The clock keeps running for both racers.",[["Keep racing",()=>{}],["Leave",Di],["Block racer",()=>{xr("block"),Di()}]]);return}ae="paused",cancelAnimationFrame(Do),li.quiet(),Jd()}}function Jd(){Bn("Race paused","Resume from this bend or choose a different car.",[["Resume",Qh],["Settings",Xd],["Restart",()=>rl()],["Garage",Di]])}function Qh(){K("box").close(),li.start(Se.volume),ae="race",mr=performance.now(),tu(mr)}K("pause").onclick=ol;addEventListener("blur",()=>{gr(),_e||ol()});document.addEventListener("visibilitychange",()=>{document.hidden&&(gr(),_e||ol())});addEventListener("keydown",i=>{if(ae==="inspection"&&i.code==="Escape"&&K("closeStudio").click(),!K("options").open){if(ae==="race"&&!i.repeat&&!i.metaKey&&!i.ctrlKey&&!i.altKey&&(i.code==="KeyB"&&$d(),i.code==="KeyC"&&Hd(),i.code==="KeyM"&&(Se.volume=Se.volume?0:Gd,Se.volume?li.start(Se.volume):li.quiet(),il())),ae==="paused"&&i.code==="KeyP"){Qh();return}if(ae==="race"){if(["Escape","KeyP"].includes(i.code)&&!K("box").open){i.preventDefault(),ol();return}Hh.flat().includes(i.code)&&(i.preventDefault(),Io.add(i.code))}}});addEventListener("keyup",i=>Io.delete(i.code));function Kd(i){let t={};Yd.forEach((e,n)=>t[e]=Io.has(Hh[i][n])||!ve&&Io.has(Hh[1][n]));for(let e of Qc.values())e.i===i&&(t[e.key]=!0);return t}function tu(i){if(ae!=="race")return;let t=_e?Math.max(0,(i-qd)/1e3-rn):Math.min(.3,(i-mr)/1e3);mr=i;let e=Po.map((s,r)=>Kd(r)),n=Math.min(t,_e?2:.3);for(;n>0;){let s=Math.min(n,.011111111111111112);n-=s,rn+=s,!(rn<=0)&&(Ne()&&(Fn=Fo(Ne(),rn,Qi)),Lu(kt,e,_n,Pd,Math.min(s,rn),rn,Ud(),Iu(Ne()?16:Ve,Se.skill),_e),Ss?.capture(rn,kt,mn.weather,mn.time))}if(_e&&Ii){let s=kt[1];s.d=Math.min(On,Ii.d+Ii.v*Math.min(1.3,Ii.age+(i-Ii.at)/1e3)),s.x+=(Ii.x-s.x)*Math.min(1,t*5),s.done=Ii.peerTime/1e3}if(li.update(kt,e,mn),De.draw(kt,!1,ve,t),Po.forEach((s,r)=>s(kt[r])),K("count").textContent=rn<0?Math.ceil(-rn):rn<.8?"GO!":"",!_e&&kt[0].done&&(!ve||kt[1].done))return x_();_e&&kt[0].done&&!Gh&&(Gh=!0,jd()),Do=requestAnimationFrame(tu)}function x_(){Ss?.capture(rn,kt,mn.weather,mn.time,!0),li.quiet(),ae="result";let i=kt[0].done,t=kt.slice().sort((o,a)=>(o.done||1/0)-(a.done||1/0)||a.d-o.d),e=Ne()?uu(Ge.endurance,Ve,t.indexOf(kt[0])+1,kt[0]):xe()&&Tu(xe(),kt[0],t.indexOf(kt[0])+1),n=e&&Ge.completed===Ve;n&&Ge.completed++;let s=(!Ne()||kt[0].pit.stops>0)&&!jc&&!ve&&(!Pi||i<Pi);s&&(Pi=i,Ge.times[Yh()]=i),Zh();let r=Ne()?e?ll(Ge.endurance)?"Endurance champion!":"Round complete!":"Try again":xe()?e?Ve===Kn.length-1?"Cup champion!":"Level complete!":"Try again":ve?kt[0].done===kt[1].done?"Dead heat!":(t[0]===kt[0]?"Player 1":"Player 2")+" wins!":t[0]===kt[0]?"You won!":"Race complete";Bn(r,t.map((o,a)=>"<p><b>"+(a+1)+". "+(ve?"Player "+(kt.indexOf(o)+1):o===kt[0]?"You":xl[kt.indexOf(o)-1].name)+"</b> \xB7 "+Ze[o.car].name+" \xB7 "+(o.done?$n(o.done):Math.ceil(On-o.d)+" m left")+"</p>").join("")+(ve?"":'<div class="raceStats"><span>Best lap<b>'+$n(kt[0].fastest)+"</b></span><span>Peak<b>"+kt[0].peak+" km/h</b></span><span>Boosts<b>"+kt[0].boosts+"</b></span><span>Rail hits<b>"+kt[0].hits+"</b></span><span>Contacts<b>"+kt[0].contacts+"</b></span></div><p>Longest drift <b>"+Math.floor(kt[0].gear.best)+" m</b> \xB7 Damage <b>"+Math.ceil(kt[0].gear.damage*100)+"%</b> \xB7 Repaired for next race</p>")+(jc&&!ve?"<p>Weather changed mid-race. Best time unchanged.</p>":"")+(s?"<p><b>New personal best!</b></p>":"")+(xe()?"<p>"+xe().goal+(xe().boosts||xe().hits!=null||xe().fast||xe().peak?" \xB7 "+pl(xe(),kt[0],i):"")+"</p>":"")+(Ne()?"<p>"+(kt[0].pit.stops?kt[0].pit.stops+" stops \xB7 "+Ge.endurance[-2-Ve]+" best points":"Pit stop missed \xB7 no points")+" \xB7 Series "+Ge.endurance.reduce((o,a)=>o+a,0)+"/40</p>":"")+(n?"<p><b>Unlocked "+Eu(Ve+1)+"</b></p>":"")+(Kc?"":"<p>Storage unavailable. Progress lasts for this session.</p>"),[...Ne()?[["Endurance",()=>{Di(),Bd()}]]:e&&Ve<Kn.length-1?[["Next level",()=>nl(Kn[Ve+1].track,Ve+1)]]:[],["Race again",()=>rl()],...Ss?[["Replay & photo",g_]]:[],["Garage",Di]])}addEventListener("resize",()=>{if(De&&ae!=="loading"){if(De.resize(),ae==="replay")return Xh?.();if(ae==="inspection")return eu(tp);De.draw(kt,ae==="garage",ve&&ae!=="garage")}});function el(i){return new Promise((t,e)=>{let n=new MessageChannel,s=setTimeout(()=>{n.port1.close(),e(Error("timeout"))},9e3);n.port1.onmessage=r=>{clearTimeout(s),n.port1.close(),t(r.data)},parent.postMessage({game:"coastline",req:i},p_,[n.port2])})}function xr(i="leave"){sl++,clearTimeout(Kh),bs&&el({op:i,id:bs}).catch(()=>{}),bs=null,Ii=null,Gh=!1}function v_(i){li.quiet(),ae="result",cancelAnimationFrame(Do),xr(),Bn("Race unavailable",i,[["Garage",Di]])}async function __(){K("record").textContent="Checking Play Together permissions\u2026",K("go").disabled=!0;try{let{modes:i}=await el({op:"modes"});K("scope").replaceChildren(...i.map(t=>new Option({class:"My class",quick:"My year",family:"My family"}[t],t))),K("go").disabled=!i.length,K("record").textContent=i.length?"Only approved, available racers can join.":"Ask a parent or teacher to enable Play Together."}catch{K("record").textContent="Online racing isn\u2019t available yet."}}async function y_(){xr();let i=sl;ae="waiting",Bn("Finding a racer","Waiting for another approved student to choose the same group.",[["Cancel",Di]]);let t=Ye[0];await Qd({op:"join",mode:K("scope").value,car:t.car,color:t.color},i)}var qh=!1;function jd(){if(qh||!bs)return;clearTimeout(Kh);let{d:i,x:t,v:e}=kt[0];Qd(ae==="waiting"?{op:"tick",id:bs}:{op:"tick",id:bs,d:i,x:t,v:e},sl)}async function Qd(i,t){let e=performance.now();qh=!0;let n;try{n=await el(i)}catch{}if(t!==sl){n?.id&&i.op==="join"&&el({op:"leave",id:n.id}).catch(()=>{});return}if(qh=!1,!n||!["race","waiting"].includes(n.state))return v_({denied:"Play Together permission is required.",busy:"An earlier race is still open. Close it or wait a few seconds.",closed:"The session ended. Check your group and try again."}[n?.state]||"Connection lost. Please try again.");if(bs=n.id,n.state==="race"){let s=performance.now();if(Ii={...n,at:s},ae==="waiting"&&(qd=(e+s)/2-n.ms,rl(n)),n.win!==null){li.quiet(),ae="result",cancelAnimationFrame(Do),xr(),Bn(n.win===0?"Dead heat!":n.win>0?"You won!":"Race complete","You \xB7 "+$n(n.time/1e3)+"<br>Rival \xB7 "+$n(n.peerTime/1e3),[["Garage",Di]]);return}}Kh=setTimeout(jd,n.state==="waiting"?1600:550)}addEventListener("pagehide",()=>xr());async function M_(){try{De=await zh(K("road"),0,2,null,mn),K("load").hidden=!0,K("garage").hidden=!1,_e&&(K("designs").hidden=!0,K("modes").hidden=!0,K("toolbar").hidden=!0,K("online").hidden=!1,K("pause").textContent="\u22EF",K("pause").setAttribute("aria-label","Race options")),Di()}catch(i){K("load").hidden=!0,console.error(i),Bn("3D graphics unavailable","Open the game in a browser with WebGL 2 enabled.",[["Acorn Shire",()=>{location.href="./"}]])}}M_();var ci=0,Ro,tp=0;function eu(i){tp=i,ae="inspection",K("garage").hidden=!0,K("inspection").hidden=!1,K("inspected").textContent=Ze[kt[0].car].name,Array.from(K("presets").children).forEach((t,e)=>t.setAttribute("aria-pressed",e===i)),De.inspect(i)}K("insideCar").onclick=()=>eu(0);Array.from(K("presets").children).forEach((i,t)=>i.onclick=()=>eu(t));K("closeStudio").onclick=()=>{K("inspection").hidden=!0,ae="garage",K("garage").hidden=!1,De.draw(kt,!0,!1)};function ep(i){ae!=="garage"||!De||(ci=(ci+i)%(2*Math.PI),De.turn(ci),De.draw(kt,!0,!1))}K("turnCar").onclick=()=>ep(Math.PI/4);K("garage").addEventListener("pointerdown",i=>{i.target!==K("garage")||!i.isPrimary||(Ro=i.clientX,K("garage").setPointerCapture(i.pointerId))});K("garage").addEventListener("pointermove",i=>{if(Ro==null||!i.isPrimary||!K("garage").hasPointerCapture(i.pointerId))return;let t=i.clientX-Ro;Ro=i.clientX,ep(t*6/Math.min(innerWidth,950))});K("garage").addEventListener("lostpointercapture",()=>{Ro=null});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
